// Bot Instagram FuraxDev : quand quelqu'un COMMENTE le mot d'appel d'une vidéo, il reçoit la ressource en DM (réponse privée).
// Webhook Meta (Instagram) — variables d'environnement Vercel : IG_VERIFY_TOKEN, IG_APP_SECRET, IG_ACCESS_TOKEN (+ IG_USER_ID, SITE_URL facultatifs).
const crypto = require('crypto');
const SITE = (process.env.SITE_URL || 'https://furaxdev-ressources.vercel.app').replace(/\/$/, '');
const GRAPH = 'https://graph.instagram.com/v21.0';
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();

async function readRaw(req) { const chunks = []; for await (const c of req) chunks.push(c); return Buffer.concat(chunks); }

function validSignature(raw, header) {
  const secret = process.env.IG_APP_SECRET; if (!secret) return false;   // sans secret : on refuse (sécurité)
  const want = 'sha256=' + crypto.createHmac('sha256', secret).update(raw).digest('hex');
  const a = Buffer.from(want), b = Buffer.from(String(header || ''));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// mot d'appel trouvé dans le commentaire → ressource du site (resources.json est généré par site/build.py)
async function findResource(text) {
  const words = norm(text).split(/[^A-Z0-9]+/).filter(Boolean);
  const list = await (await fetch(SITE + '/resources.json', { cache: 'no-store' })).json();
  return list.find(r => words.includes(norm(r.mot))) || null;
}

async function privateReply(commentId, message) {
  const r = await fetch(`${GRAPH}/${process.env.IG_USER_ID || 'me'}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.IG_ACCESS_TOKEN },
    body: JSON.stringify({ recipient: { comment_id: commentId }, message: { text: message } })
  });
  const body = await r.text(); if (!r.ok) console.error('DM refusé', r.status, body); else console.log('DM envoyé pour le commentaire', commentId);
  return r.ok;
}

module.exports = async (req, res) => {
  if (req.method === 'GET') {   // vérification du webhook par Meta
    const q = req.query || {};
    if (q['hub.mode'] === 'subscribe' && process.env.IG_VERIFY_TOKEN && q['hub.verify_token'] === process.env.IG_VERIFY_TOKEN) return res.status(200).send(q['hub.challenge']);
    return res.status(403).send('forbidden');
  }
  if (req.method !== 'POST') return res.status(405).send('method not allowed');
  const raw = await readRaw(req);
  if (!validSignature(raw, req.headers['x-hub-signature-256'])) return res.status(401).send('bad signature');
  let payload; try { payload = JSON.parse(raw.toString('utf8')); } catch { return res.status(400).send('bad json'); }
  try {
    for (const entry of payload.entry || []) for (const ch of entry.changes || []) {
      if (ch.field !== 'comments') continue;
      const v = ch.value || {}; if (!v.id || !v.text) continue;
      if (v.from && String(v.from.id) === String(entry.id)) continue;   // nos propres commentaires
      const r = await findResource(v.text); if (!r) continue;
      await privateReply(v.id, `Salut ! Voici la ressource « ${r.titre} » : ${SITE}/r/${r.slug}/\n(Réponse automatique — voix générée par IA dans la vidéo.)`);
    }
  } catch (e) { console.error(e); }
  return res.status(200).send('ok');   // toujours 200 : Meta ne doit pas rejouer en boucle
};
