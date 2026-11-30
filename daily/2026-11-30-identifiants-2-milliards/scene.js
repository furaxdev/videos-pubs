// 2 milliards d'identifiants exposés (ExpressVPN Research / Jeremiah Fowler, 24 nov. 2026) — 31,4 s, sans voix.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 31.4;
const X = 90, CX = 540, CY = 800, SAFE_K = 840 / 900;
const NARR = [[0, 3.0, "2 milliards d'identifiants, en accès libre.", C.red], [3.0, 5.8, "Trouvés par Jeremiah Fowler, rapport du 24 novembre.", C.amber], [5.8, 8.6, "Base ni protégée par mot de passe, ni chiffrée.", C.red],
  [8.6, 11.8, "8 471 dossiers d'identifiants en clair.", C.red], [11.8, 14.6, "~400 000 documents semblent venir de malwares.", C.red], [14.6, 17.6, "Reset seul inutile si le malware reste actif.", C.amber],
  [17.6, 20.4, "Attention : pas 2 milliards de victimes, doublons.", C.amber], [20.4, 23.2, "Accès fermé après alerte. Propriétaire inconnu.", C.amber], [23.2, 25.6, "Nettoie l'appareil, puis change tout.", C.green],
  [25.6, 27.4, "Source : ExpressVPN Research, sur Hacker News.", C.blue], [27.4, 31.4, "Commente « LEAK » et je t'envoie la ressource en DM.", C.blue]];
function subtitles(t) {
  const n = NARR.find(([a, b]) => t >= a && t < b); if (!n) return; const [a, b, s, hc] = n, ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = a + .1, t1 = b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
// bot = tête seule (y = bas de la tête)
function bot(x, y, s, o = {}) {
  const { fill = '#fff', stroke = C.ink, t = 0, alpha = 1, look = 0, blink = true } = o, lw = Math.max(2.5, s * .045); ctx.save(); ctx.globalAlpha *= alpha; ctx.lineWidth = lw; ctx.lineJoin = ctx.lineCap = 'round'; ctx.strokeStyle = stroke; ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x - .5 * s, y - .8 * s, s, .8 * s, .24 * s); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - .8 * s); ctx.lineTo(x, y - 1.0 * s); ctx.stroke(); ctx.fillStyle = stroke === C.ink ? C.blue : stroke; ctx.beginPath(); ctx.arc(x, y - 1.04 * s, .07 * s, 0, 7); ctx.fill();
  const bl = blink && (t % 3.2) < .12 ? .25 : 1; ctx.fillStyle = stroke === C.ink ? C.ink : '#fff'; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.ellipse(x + sd * .2 * s + look * .06 * s, y - .42 * s, .075 * s, .075 * s * bl, 0, 0, 7); ctx.fill(); });
  ctx.restore();
}
// paquets rouges qui descendent d'un point à un autre (données volées)
function packets(t, x, y0, y1, color = C.red, n = 3, period = .9) { for (let k = 0; k < n; k++) { const ph = (((t) / period - k / n) % 1 + 1) % 1, y = y0 + (y1 - y0) * ph; ctx.save(); ctx.globalAlpha = Math.min(1, ph * 6) * Math.min(1, (1 - ph) * 6); ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x - 11, y - 11, 22, 22, 6); ctx.fill(); ctx.restore(); } }
function packetsH(t, x0, x1, y, color = C.red, n = 3, period = .9) { for (let k = 0; k < n; k++) { const ph = (((t) / period - k / n) % 1 + 1) % 1, x = x0 + (x1 - x0) * ph; ctx.save(); ctx.globalAlpha = Math.min(1, ph * 6) * Math.min(1, (1 - ph) * 6); ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x - 11, y - 11, 22, 22, 6); ctx.fill(); ctx.restore(); } }
// une scène [a,b) en temps local lt, fondu de sortie 0,35 s
function scene(t, a, b, fn) { if (t < a || t >= b) return; ctx.save(); ctx.globalAlpha = 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }

const fcount = (ctx, lt, o) => { const v = Math.round(o.to * ease.out(seg(lt, o.delay, o.delay + o.dur))); txt(ctx, v.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' '), o.x, o.y, o.size, o.color, { font: 'Inter Display', weight: 700 }); };
function mainFrame(t) {
  // 1. intro (0–3,0) : une grille de dossiers se remplit, le compteur grimpe vers 2 milliards
  scene(t, 0, 3.0, lt => {
    textFx(ctx, lt, { style: 'letters', text: 'Base de données ouverte', x: X, y: 400, size: 54, color: C.ink, delay: .05, hold: 2.3, font: 'Inter Display' });
    const cols = 5, rows = 5, s = 130, gap = 26, x0 = 120 + (840 - (cols * s + (cols - 1) * gap)) / 2 + 0, y0 = 620;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c, d = .15 + i * .05, red = lt > 1.6 + i * .02 && (i % 3 === 0);
      tile(ctx, lt, { x: x0 + c * (s + gap), y: y0 + r * (s + gap), s, i: 0, delay: d, inner: (cx, cy) => icon2(ctx, i % 2 ? 'file' : 'key', cx, cy, 64, red ? C.red : C.ink, 3.4) }); }
    counter(ctx, lt, { to: 2, x: X, y: 540, size: 72, color: C.red, delay: .1, dur: .9, suffix: ' milliards' });
  });
  // 2. notification : le rapport (3,0–5,8)
  scene(t, 3.0, 5.8, lt => {
    notification(ctx, lt, { app: 'EXPRESSVPN · RESEARCH', title: 'Rapport du 24 novembre', body: '~2 milliards d\'identifiants exposés', delay: .1, hold: 1.8, y: 600 });
    textFx(ctx, lt, { style: 'blurWords', text: 'Jeremiah Fowler', x: X, y: 440, size: 64, color: C.ink, delay: .2, hold: 2, font: 'Inter Display' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'chercheur en sécurité', x: X, y: 500, size: 34, color: C.grey, delay: .5, hold: 1.8, weight: 600 });
    rise(ctx, lt, { text: 'non téléchargé : il a estimé les comptes', x: X, y: 940, size: 30, color: C.grey, delay: 1.3, weight: 600 });
  });
  // 3. ni mot de passe, ni chiffrement (5,8–8,6)
  scene(t, 5.8, 8.6, lt => {
    textFx(ctx, lt, { style: 'tracking', text: 'ni mot de passe', x: 540, y: 480, size: 56, color: C.ink, delay: .05, hold: 2.4, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'focus', text: 'ni chiffrement', x: 540, y: 560, size: 56, color: C.red, delay: .45, hold: 2.0, align: 'center', font: 'Inter Display' });
    icon2(ctx, lt < 1.0 ? 'lock' : 'unlock', 540, 860, 280, lt < 1.0 ? C.ink : C.red, 3.4);
    pulse(ctx, lt, { cx: 540, cy: 860, r: 100, color: C.red, delay: 1.1, n: 2, period: 1.0 });
    mouse(ctx, lt, { from: [820, 1160], to: [600, 960], delay: .2, click: true, color: C.ink, s: 2.4 });
    stamp(ctx, lt, { text: 'ACCÈS LIBRE', cx: 540, cy: 1190, color: C.red, delay: 1.6, size: 38, rot: -.1 });
  });
  // 4. 8 471 dossiers (8,6–11,8)
  scene(t, 8.6, 11.8, lt => {
    fcount(ctx, lt, { to: 8471, x: X, y: 520, size: 84, color: C.red, delay: .1, dur: .8 }); textFx(ctx, lt, { style: 'slideDown', text: 'dossiers', x: 400, y: 520, size: 44, color: C.grey, delay: .3, hold: 2.4, weight: 600 });
    [['applications', 'file'], ['cookies', 'globe'], ['passwords', 'key'], ['clipboard', 'eye']].forEach(([lb, ic], i) => { const y = 650 + i * 150, d = .5 + i * .3;
      tile(ctx, lt, { x: X, y, s: 110, delay: d, inner: (cx, cy) => icon2(ctx, ic, cx, cy, 56, C.red, 3.4) });
      textFx(ctx, lt, { style: ['wipe', 'fade', 'type', 'blur'][i], text: lb + '/', x: X + 150, y: y + 70, size: 38, color: C.ink, delay: d + .15, hold: 1.4, font: 'JetBrains Mono', weight: 600 }); });
    stamp(ctx, lt, { text: 'EN CLAIR', cx: 760, cy: 1000, color: C.red, delay: 1.9, size: 40, rot: -.12 });
  });
  // 5. logs de malware (11,8–14,6)
  scene(t, 11.8, 14.6, lt => {
    fcount(ctx, lt, { to: 400000, x: X, y: 500, size: 80, color: C.red, delay: .1, dur: .9 }); textFx(ctx, lt, { style: 'blurWords', text: 'documents de malwares', x: X, y: 580, size: 40, color: C.grey, delay: .3, hold: 2, weight: 600 });
    logoTile(ctx, lt, { name: 'googlechrome', cx: 270, cy: 860, size: 190, state: 'alert', delay: .5, label: 'cookies, sessions' });
    logoTile(ctx, lt, { name: 'telegram', cx: 600, cy: 860, size: 190, delay: .75, label: 'captures Telegram' });
    textFx(ctx, lt, { style: 'wipe', text: 'un dossier par victime', x: X, y: 1150, size: 34, color: C.ink, delay: 1.7, hold: .8, weight: 600 });
  });
  // 6. changer le mot de passe ne suffit pas (14,6–17,6)
  scene(t, 14.6, 17.6, lt => {
    textFx(ctx, lt, { style: 'slideLeft', text: 'illustration', x: X, y: 470, size: 30, color: C.grey, delay: .05, hold: 2.6, font: 'JetBrains Mono', weight: 600 });
    chat(ctx, lt, { x: 120, y: 560, w: 840, delay: .3, msgs: [{ text: 'mot de passe changé', me: true }, { text: 'malware toujours actif', me: false }] });
    textFx(ctx, lt, { style: 'blur', text: 'ça ne suffit pas', x: X, y: 880, size: 44, color: C.amber, delay: 1.7, hold: 1.0, weight: 700 });
  });
  // 7. pas 2 milliards de victimes (17,6–20,4)
  scene(t, 17.6, 20.4, lt => {
    textFx(ctx, lt, { style: 'tracking', text: '2 milliards', x: X, y: 560, size: 72, color: C.ink, delay: .05, hold: 2.3, font: 'Inter Display' });
    textFx(ctx, lt, { style: 'blurWords', text: 'de victimes ?', x: X, y: 650, size: 56, color: C.grey, delay: .3, hold: 2.1, font: 'Inter Display' });
    strike(ctx, lt, { x: X, y: 650, w: 330, size: 56, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'doublons et comptes qui se recoupent', x: X, y: 800, size: 38, color: C.amber, delay: 1.3, hold: 1.2, weight: 700 });
  });
  // 8. accès restreint (20,4–23,2)
  scene(t, 20.4, 23.2, lt => {
    checklist(ctx, lt, { x: X, y: 600, delay: .2, gap: 130, items: ['Fowler alerte l\'hébergeur', 'Accès restreint, quelques jours après'] });
    textFx(ctx, lt, { style: 'focus', text: 'propriétaire : inconnu', x: X, y: 1000, size: 44, color: C.amber, delay: 1.5, hold: 1.0, weight: 700 });
    stamp(ctx, lt, { text: 'INCONNU', cx: 780, cy: 990, color: C.amber, delay: 1.9, size: 38, rot: -.12 });
  });
  // 9. que faire (23,2–25,6)
  scene(t, 23.2, 25.6, lt => {
    checklist(ctx, lt, { x: X, y: 560, delay: .1, gap: 130, items: ['Supprime le malware', 'Change tout, appareil sain', 'Active la double authentification'] });
  });
  // 10. source (25,6–27,4)
  scene(t, 25.6, 27.4, lt => {
    textFx(ctx, lt, { style: 'focus', text: 'ExpressVPN Research', x: X, y: 560, size: 60, color: C.ink, delay: .05, hold: 1.2, font: 'Inter Display' });
    rise(ctx, lt, { text: 'rapport · 24 novembre 2026', x: X, y: 625, size: 30, color: C.grey, delay: .25, font: 'JetBrains Mono', weight: 600 });
    counter(ctx, lt, { to: 225, x: X, y: 860, size: 84, color: C.blue, delay: .3, dur: .9 }); textFx(ctx, lt, { style: 'slideLeft', text: 'points sur Hacker News', x: X, y: 930, size: 38, color: C.grey, delay: .5, hold: .6, weight: 600 });
  });
  // 11. appel à l'action : commenter LEAK → ressource en DM (27,4–31,4)
  if (t >= 27.4) { const k = t - 27.4, WORD = 'LEAK', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .7) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.95 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 2.1) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 27.4 + 2.1, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.8, 3.1)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['googlechrome', null], ['googlechrome', brandCol('googlechrome')], ['googlechrome', '#ff3b4e'], ['googlechrome', '#12b76a'], ['telegram', null], ['telegram', brandCol('telegram')], ['telegram', '#ff3b4e']])]);
