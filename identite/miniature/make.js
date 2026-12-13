// Miniatures fond bleu foncé 1080×1920 (zone sûre x 120–960).
// usage : node make.js <dossier> "<titre avec *mot clé*>" "<kicker>" [logo1,logo2] [couleur-accent]
// → <dossier>/miniature.jpg. Logos = noms de identite/assets/logos/*.svg (rendus en blanc).
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [dir, titre, kicker = 'IA · CYBERSÉCURITÉ', logos = '', accent = '#5B86FF'] = process.argv.slice(2);
if (!dir || !titre) { console.error('usage: node make.js <dossier> "<titre *clé*>" "<kicker>" [logos] [accent]'); process.exit(1); }
const L = path.join(__dirname, '..', 'assets', 'logos');
const logo = n => { const p = path.join(L, n + '.svg'); if (!fs.existsSync(p)) { console.error('logo inconnu ' + n); return ''; } let s = fs.readFileSync(p, 'utf8').replace(/<svg/, '<svg fill="#fff" style="width:100%;height:100%"').replace(/fill="(?!#fff)[^"]*"/g, (m, i) => m); return `<div class="lg">${s}</div>`; };
const lines = titre.split('|').map(l => l.replace(/\*(.+?)\*/g, '<b>$1</b>'));
const html = `<!doctype html><meta charset=utf-8><style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;background:radial-gradient(900px 700px at 50% 38%,#16276b 0%,#0B1544 55%,#070D2E 100%);font-family:Inter,sans-serif;color:#fff;position:relative;overflow:hidden}
.bar{position:absolute;left:120px;top:0;width:120px;height:10px;background:${accent}}
.k{position:absolute;left:120px;top:520px;font-size:34px;font-weight:700;letter-spacing:.14em;color:${accent};text-transform:uppercase}
.t{position:absolute;left:120px;top:590px;width:840px;font-size:96px;line-height:1.08;font-weight:800;letter-spacing:-.02em}
.t b{color:${accent}}
.logos{position:absolute;left:120px;top:1230px;display:flex;gap:28px}
.lg{width:150px;height:150px;padding:34px;border-radius:34px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.18)}
.f{position:absolute;left:120px;bottom:300px;font-size:38px;font-weight:700;display:flex;align-items:center;gap:16px}
.f i{display:block;width:14px;height:14px;border-radius:50%;background:${accent}}
.f span{font-weight:500;color:#9FB0E8;font-size:30px;margin-left:8px}
</style><div class=bar></div><div class=k>${kicker}</div><div class=t>${lines.join('<br>')}</div>
<div class=logos>${logos.split(',').filter(Boolean).map(logo).join('')}</div>
<div class=f><i></i>FuraxDev<span>IA, tous les jours</span></div>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); await p.setContent(html); await p.waitForTimeout(300);
  const out = path.join(dir, 'miniature.jpg'); await p.screenshot({ path: out, type: 'jpeg', quality: 92 }); await b.close(); console.log(out); })();
