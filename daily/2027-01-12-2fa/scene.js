// 2FA : SMS vs application vs clé physique (vidéo intemporelle) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 69.64;
const X = 90, CX = 540, SAFE_K = 840 / 900;
// NARR-BEGIN
const NARR = [
  [0.0, 5.61, "SMS, appli ou clé physique : ta double authentification n'est pas aussi solide selon la méthode.", C.blue],
  [5.61, 6.97, "On compare les trois.", C.blue],
  [6.97, 10.08, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [10.08, 14.33, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [14.33, 18.76, "Le principe : ton mot de passe, plus une preuve que tu as un objet sur toi, souvent ton téléphone.", C.blue],
  [18.76, 22.14, "Un : le code par SMS. C'est le plus fragile des trois.", C.amber],
  [22.14, 26.85, "Un escroc peut convaincre ton opérateur de transférer ton numéro sur sa carte SIM, et recevoir tes codes.", C.red],
  [26.85, 31.56, "Le NIST, l'organisme américain des normes, classe d'ailleurs le SMS comme une méthode « restreinte ».", C.amber],
  [31.56, 37.26, "Deux : l'application d'authentification. Elle calcule le code avec un secret et l'heure, toutes les 30 secondes par défaut.", C.blue],
  [37.26, 40.61, "Ça marche même sans réseau, et détourner ton numéro ne sert plus à rien.", C.green],
  [40.61, 44.27, "Mais si tu tapes ce code sur une fausse page, le pirate peut s'en servir aussitôt.", C.red],
  [44.27, 47.17, "Trois : la clé de sécurité, un petit objet physique.", C.blue],
  [47.17, 51.75, "Elle utilise le standard FIDO et vérifie le nom du site : sur une fausse page, elle ne répond pas.", C.green],
  [51.75, 57.43, "Pour la CISA, l'agence américaine de cybersécurité, c'est la seule méthode résistante au phishing largement disponible.", C.green],
  [57.43, 62.66, "Limite : une clé, ça se perd, et la récupération du compte devient le point faible. Prévois des codes de secours.", C.amber],
  [62.66, 66.43, "Et selon la CISA, n'importe quelle double authentification vaut mieux que rien.", C.green],
  [66.43, 69.64, "Commente « CODE », et je t'envoie la ressource en message privé.", C.blue]
];
// NARR-END
const TIM = (typeof TIMING !== 'undefined' && TIMING.length) ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 - Math.max(0, lines.length - 3) * 62 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
const WIPES = [NARR[8][0], NARR[11][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = (hard ? 1 : 1 - ease.in(seg(t, b - .35, b))) * (WIPES.some(x => Math.abs(x - a) < .01) ? 1 : ease.out(seg(t, a, a + .25))); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function pop2(ctx, t, { name, cx, cy, size, color, delay }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
function card(x, y, w, h, col = C.ink, sh = C.blue) { ctx.fillStyle = sh; ctx.beginPath(); ctx.roundRect(x + 14, y + 14, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); }
const fade = (lt, a, d = .4) => ease.out(seg(lt, a, a + d));

function secKey(cx, cy, s, q, col = C.ink) { if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); ctx.translate(cx, cy + (1 - q) * 24); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(-s * .5 + 12, -s * .2 + 12, s, s * .4, s * .12); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-s * .5, -s * .2, s, s * .4, s * .12); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-s * .3, 0, s * .07, 0, 7); ctx.stroke(); ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(s * .12, 0, s * .1, 0, 7); ctx.fill(); ctx.fillStyle = C.mist; ctx.strokeStyle = col; ctx.beginPath(); ctx.roundRect(s * .5, -s * .11, s * .22, s * .22, 6); ctx.fill(); ctx.stroke(); ctx.restore(); }
function timer30(cx, cy, r, lt, delay) { const q = fade(lt, delay); if (q <= 0) return; const f = ((lt - delay) / 4) % 1; ctx.save(); ctx.globalAlpha = q; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.strokeStyle = C.mist; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.strokeStyle = C.blue; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (1 - f) * Math.PI * 2); ctx.stroke(); ctx.restore(); }
function pill(x, y, w, text, col, ic, q) { if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.translate((1 - q) * 30, 0); ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(x, y, w, 90, 45); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke(); icon3(ctx, ic, x + 52, y + 45, 46, col, 4); txt(ctx, text, x + 100, y + 57, 32, C.ink, { font: 'JetBrains Mono', weight: 600, ls: 0 }); ctx.restore(); }
function notif(ctx, lt, o) { const p = ease.out(seg(lt, o.delay, o.delay + .45)); ctx.save(); ctx.translate(-(1 - p) * 260, (1 - p) * 20); notification(ctx, lt, o); ctx.restore(); }
function mainFrame(t) {
  // 0. accroche : un code arrive par SMS… puis l'appli, puis la clé
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    notif(ctx, lt, { app: 'MESSAGES', title: 'Code de vérification', body: '482 913 (exemple fictif)', delay: .05, hold: 1.2, y: 420 });
    pop2(ctx, lt, { name: 'phone', cx: 300, cy: 860, size: 150, color: C.amber, delay: .5 });
    iconIn(ctx, lt, { name: 'clock', cx: 540, cy: 860, size: 130, color: C.blue, delay: 1.2 });
    secKey(790, 860, 200, fade(lt, 1.9), C.ink);
    textFx(ctx, lt, { style: 'fade', text: 'lequel est le plus solide ?', x: CX, y: 1060, size: 38, color: C.grey, delay: 2.4, hold: 2, weight: 700, align: 'center' });
  });
  // 1. on compare les trois
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    tabs(ctx, lt, { x: 150, y: 560, items: ['SMS', 'appli', 'clé'], active: 0, to: 2, at: .9, delay: .05, w: 260 });
    textFx(ctx, lt, { style: 'slideDown', text: 'comparatif', x: CX, y: 820, size: 60, color: C.ink, delay: .3, hold: 1.2, weight: 800, align: 'center' });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3) * 7);
    textFx(ctx, lt, { style: 'slideLeft', text: 'FuraxDev', x: CX, y: 800, size: 124, color: C.blue, delay: .1, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 920, color: C.ink, delay: .7 });
    waveform(ctx, lt, { x: 290, y: 1000, w: 500, h: 90, color: C.blue, delay: .9 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 800, delay: .1 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1010, size: 34, color: C.grey, delay: 2.0, hold: 1.8, weight: 600, align: 'center' });
  });
  // 4. mot de passe + objet que tu as
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: 'mot de passe', cx: 300, cy: 640, color: C.ink, delay: .05, size: 38 });
    textFx(ctx, lt, { style: 'focus', text: '+', x: 530, y: 668, size: 90, color: C.blue, delay: .6, hold: 3, weight: 800, align: 'center' });
    pop2(ctx, lt, { name: 'phone', cx: 760, cy: 640, size: 170, color: C.blue, delay: 1.0 });
    textFx(ctx, lt, { style: 'blurWords', text: 'ce que tu sais + ce que tu as', x: 200, y: 930, size: 40, color: C.ink, delay: 1.7, hold: 2, weight: 700 });
  });
  // 5. le SMS : le plus fragile
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    gauge(ctx, lt, { cx: CX, cy: 760, r: 220, value: .2, color: C.red, delay: .1, label: 'SMS' });
    textFx(ctx, lt, { style: 'letters', text: 'le plus fragile', x: 370, y: 900, size: 48, color: C.red, delay: .8, hold: 1.6, weight: 800 });
  });
  // 6. échange de carte SIM : le numéro part chez l'escroc
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    pop2(ctx, lt, { name: 'phone', cx: 240, cy: 620, size: 160, color: C.grey, delay: .05 });
    iconIn(ctx, lt, { name: 'card', cx: 540, cy: 470, size: 100, color: C.amber, delay: .4 });
    arrow(ctx, lt, { x0: 330, y0: 600, x1: 750, y1: 600, bend: -90, color: C.red, delay: .8 });
    pop2(ctx, lt, { name: 'phone', cx: 840, cy: 620, size: 160, color: C.red, delay: 1.2 });
    textFx(ctx, lt, { style: 'fade', text: 'toi', x: 240, y: 760, size: 32, color: C.grey, delay: .3, hold: 4, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'fade', text: 'l\u2019escroc', x: 840, y: 760, size: 32, color: C.red, delay: 1.4, hold: 3, weight: 700, align: 'center' });
    notif(ctx, lt, { app: 'MESSAGES', title: 'Ton code arrive… chez lui', body: 'transfert de numéro (carte SIM)', delay: 2.2, hold: 1.8, y: 880 });
  });
  // 7. le NIST : méthode « restreinte »
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'tracking', text: 'NIST', x: CX, y: 620, size: 110, color: C.ink, delay: .05, hold: 3.6, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'normes américaines', x: CX, y: 690, size: 32, color: C.grey, delay: .4, hold: 3.2, weight: 600, align: 'center' });
    stamp(ctx, lt, { text: 'SMS : RESTREINT', cx: CX, cy: 900, color: C.amber, delay: 1.4 });
  });
  // 8. l'appli : code calculé (secret + heure), toutes les 30 s
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'google', cx: 330, cy: 560, size: 150, delay: .05, label: 'ex. : Google Authenticator' });
    timer30(760, 560, 90, lt, .4);
    textFx(ctx, lt, { style: 'fade', text: '30 s', x: 760, y: 578, size: 46, color: C.blue, delay: .6, hold: 5, weight: 800, align: 'center' });
    typing(ctx, lt, { text: '482 913', x: 340, y: 860, size: 90, delay: 1.4, cps: 8, last: lt < 3.2 });
    textFx(ctx, lt, { style: 'blurWords', text: 'secret + heure = code', x: 300, y: 1010, size: 40, color: C.blue, delay: 2.6, hold: 3, weight: 800 });
  });
  // 9. sans réseau, et le numéro détourné ne sert à rien
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'wifi', cx: 300, cy: 620, size: 140, color: C.grey, delay: .05 });
    iconIn(ctx, lt, { name: 'cross', cx: 380, cy: 700, size: 60, color: C.red, delay: .4 });
    iconIn(ctx, lt, { name: 'check', cx: 780, cy: 620, size: 150, color: C.green, delay: .8 });
    toggle(ctx, lt, { cx: 780, cy: 800, from: false, at: 1.4, delay: .9, color: C.green });
    textFx(ctx, lt, { style: 'slideLeft', text: 'marche hors ligne', x: 200, y: 950, size: 46, color: C.green, delay: 1.2, hold: 2, weight: 800 });
  });
  // 10. mais un code tapé sur une fausse page est réutilisable
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 150, y: 420, w: 780, h: 360, title: 'fausse-page.example', delay: .05, draw: (x, y, w, h) => { txt(ctx, 'Entre ton code', x + 50, y + 80, 36, C.ink, { weight: 800 }); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x + 50, y + 120, 440, 100, 18); ctx.stroke(); } });
    typing(ctx, lt, { text: '482913', x: 230, y: 672, size: 56, delay: .7, cps: 8, last: lt < 1.9 });
    mouse(ctx, lt, { from: [900, 900], to: [760, 640], delay: 1.2 });
    arrow(ctx, lt, { x0: 600, y0: 820, x1: 760, y1: 960, bend: 60, color: C.red, delay: 2.0 });
    iconIn(ctx, lt, { name: 'user', cx: 830, cy: 990, size: 100, color: C.red, delay: 2.4 });
    textFx(ctx, lt, { style: 'fade', text: 'réutilisé aussitôt', x: 200, y: 1000, size: 40, color: C.red, delay: 2.6, hold: 1.6, weight: 800 });
  });
  // 11. la clé de sécurité
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    secKey(CX, 640, 380, fade(lt, .05, .5));
    logoTile(ctx, lt, { name: 'yubico', cx: CX, cy: 930, size: 120, delay: .8, label: 'ex. : YubiKey' });
  });
  // 12. FIDO : vérifie le nom du site
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'fidoalliance', cx: CX, cy: 470, size: 130, delay: .05 });
    pill(150, 620, 780, 'ta-banque.fr', C.green, 'check', fade(lt, .6));
    pill(150, 750, 780, 'ta-banque.fr.arnaque.example', C.red, 'cross', fade(lt, 1.3));
    stamp(ctx, lt, { text: 'PAS DE RÉPONSE', cx: CX, cy: 960, color: C.red, delay: 2.4, size: 40 });
  });
  // 13. CISA : la seule méthode résistante au phishing largement disponible
  sc(t, 13, lt => {
    ctx.translate(0, lt * 6);
    podium(ctx, lt, { cx: CX, y: 860, delay: .1, w: 220, items: [{ label: 'clé (FIDO)' }, { label: 'appli' }, { label: 'SMS' }] });
    badge(ctx, lt, { text: 'résiste au phishing', cx: CX, cy: 960, color: C.green, delay: 1.6, size: 34 });
    textFx(ctx, lt, { style: 'fade', text: 'selon la CISA', x: CX, y: 1060, size: 30, color: C.grey, delay: 2.2, hold: 2.6, weight: 600, align: 'center' });
  });
  // 14. limite : une clé se perd → codes de secours
  sc(t, 14, lt => {
    ctx.translate(0, lt * 6);
    secKey(300, 560, 240, fade(lt, .05) * (1 - .6 * ease.out(seg(lt, 1.0, 1.6))), C.grey);
    iconIn(ctx, lt, { name: 'warning', cx: 760, cy: 560, size: 130, color: C.amber, delay: .8 });
    ['8342-1197', '5503-2864', '7718-0425'].forEach((c, i) => textFx(ctx, lt, { style: 'wipe', text: c, x: 360, y: 820 + i * 80, size: 48, color: C.ink, delay: 2.4 + i * .3, hold: 2.2, weight: 700, font: 'JetBrains Mono' }));
    textFx(ctx, lt, { style: 'fade', text: 'codes de secours (exemples)', x: CX, y: 1100, size: 28, color: C.grey, delay: 3.2, hold: 1.8, weight: 600, align: 'center' });
  });
  // 15. n'importe quelle 2FA vaut mieux que rien
  sc(t, 15, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'shieldcheck', cx: 380, cy: 600, size: 170, color: C.green, delay: .05 });
    toggle(ctx, lt, { cx: 700, cy: 600, from: false, at: .9, delay: .2, color: C.green });
    textFx(ctx, lt, { style: 'blur', text: 'mieux que rien', x: CX, y: 860, size: 70, color: C.green, delay: .6, hold: 2, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 16. appel à l'action
  if (t >= NARR[16][0] && t < NARR[16][1]) { const k = t - NARR[16][0], WORD = 'CODE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[16][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['google', null], ['fidoalliance', null], ['yubico', null]])]);
