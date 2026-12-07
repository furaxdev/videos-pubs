// Perplexity × agent IA autonome (2 déc. 2026) — 34,2 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 39.72;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 2.54, "Un attaquant a lancé un agent IA contre Perplexity.", C.red],
  [2.54, 5.94, "Son but, c'est de récupérer des identifiants pour Amazon Bedrock.", C.amber],
  [5.94, 9.45, "Le 2 novembre, son agent a envoyé 48 000 requêtes en seulement 13 minutes.", C.red],
  [9.45, 13.75, "Il utilisait plus de 40 comptes jetables et 290 adresses IP différentes.", C.red],
  [13.75, 16.99, "Mais selon Perplexity, ses contrôles ont tout bloqué.", C.green],
  [16.99, 19.72, "Et aucune donnée client, ni aucun secret, n'a été touché.", C.green],
  [19.72, 23.53, "Le serveur de l'attaquant, lui, était resté ouvert, avec plus de 10 000 fichiers dedans.", C.amber],
  [23.53, 26.55, "On y voit deux autres cibles, qui ont été prévenues le 4 novembre.", C.amber],
  [26.55, 30.46, "L'outil s'appelle Cairn, il est libre, et il sert à piloter des agents IA.", C.blue],
  [30.46, 33.33, "Une petite limite quand même, ces détails viennent des résumés de l'agent.", C.amber],
  [33.33, 37.01, "Les sources, c'est Perplexity et BleepingComputer.", C.blue],
  [37.01, 39.72, "Commente « AGENT », et je t'envoie la ressource en message privé.", C.blue]
];
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
// une scène [a,b) en temps local lt, fondu de sortie 0,35 s
const WIPES = [5.94, 16.99, 33.33];   // wipe du kit (panneau bleu) seulement aux grands changements de partie ; ailleurs : fondu
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }



function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -1 }); }
function mainFrame(t) {
  // 0. intro : une rafale de requêtes rouges converge vers Perplexity (0–3,06)
  scene(t, 0, 2.54, lt => {
    logoTile(ctx, lt, { name: 'perplexity', cx: CX, cy: 720, size: 230, delay: .05, label: 'Perplexity' });
    for (let i = 0; i < 18; i++) { const side = i % 2 ? 1 : -1, row = Math.floor(i / 2), yy = 380 + row * 80, d = .35 + row * .1, q = ease.in(seg(lt, d, d + .8)), x0 = CX + side * 430, x1 = CX + side * 150; if (q <= 0 || q >= 1) continue; const xx = x0 + (x1 - x0) * q; ctx.save(); ctx.globalAlpha = .9 * (1 - q * .4); ctx.fillStyle = C.red; ctx.beginPath(); ctx.roundRect(xx - 18, yy - 7, 36, 14, 7); ctx.fill(); ctx.restore(); }
    pulse(ctx, lt, { cx: CX, cy: 720, r: 130, color: C.red, delay: .8 });
    bot(ctx, lt === 0 ? 0 : CX, 1180, 150, C.red, lt, 1.1);
    textFx(ctx, lt, { style: 'tracking', text: 'agent IA autonome', x: CX, y: 1330, size: 40, color: C.red, delay: 1.5, hold: 1.2, weight: 700, align: 'center', font: 'Inter Display' });
  });
  // 1. objectif : identifiants Bedrock (3,06–6,31)
  scene(t, 2.54, 5.94, lt => {
    ctx.translate(0, lt * 8);
    logoTile(ctx, lt, { name: 'amazonwebservices', cx: CX, cy: 640, size: 220, delay: .05, label: 'AWS' });
    icon2(ctx, 'key', 270, 1000, 150, C.amber, 4); arrow(ctx, lt, { x0: 340, y0: 960, x1: 450, y1: 800, bend: -40, color: C.amber, delay: .6 });
    textFx(ctx, lt, { style: 'blur', text: 'Amazon Bedrock', x: CX, y: 1010, size: 46, color: C.ink, delay: .4, hold: 2.3, weight: 700, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: '2 modèles IA visés', x: CX, y: 1085, size: 32, color: C.grey, delay: 1.1, hold: 1.8, weight: 600, align: 'center' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'identifiants cloud', x: CX, y: 1190, size: 36, color: C.amber, delay: 1.6, hold: 1.4, weight: 700, align: 'center', font: 'Inter Display' });
  });
  // 2. 48 000 requêtes en 13 minutes (6,31–9,04)
  scene(t, 5.94, 9.45, lt => {
    ctx.translate(0, lt * 8);
    pulse(ctx, lt, { cx: CX, cy: 700, r: 150, color: C.red, delay: .1 });
    bigNum(lt, 48000, '', CX, 730, C.red, .1, 1.3);
    textFx(ctx, lt, { style: 'fade', text: 'requêtes', x: CX, y: 810, size: 38, color: C.ink, delay: .5, hold: 2, weight: 700, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: '13 minutes', x: CX, y: 1010, size: 54, color: C.ink, delay: 1.0, hold: 1.5, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: '2 novembre', x: CX, y: 1090, size: 32, color: C.amber, delay: 1.3, hold: 1.2, weight: 700, align: 'center' });
  });
  // 3. 40 comptes jetables, 290 IP (9,04–12,24)
  scene(t, 9.45, 13.75, lt => {
    ctx.translate(0, lt * 8);
    for (let i = 0; i < 40; i++) { const c = i % 8, r = Math.floor(i / 8), q = ease.out(seg(lt, .1 + i * .03, .45 + i * .03)); if (q <= 0) continue; ctx.save(); ctx.globalAlpha = q; ctx.translate(150 + c * 100, 520 + r * 100 + (1 - q) * 14); ctx.fillStyle = C.mist; ctx.strokeStyle = C.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-34, -34, 68, 68, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(0, -8, 9, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, 26, 17, Math.PI, 0); ctx.fill(); ctx.restore(); }
    counter(ctx, lt, { to: 40, x: 150, y: 1130, size: 72, color: C.red, suffix: '+', delay: .4, dur: .9 }); textFx(ctx, lt, { style: 'fade', text: 'comptes jetables', x: 150, y: 1190, size: 30, color: C.ink, delay: .8, hold: 2, weight: 700 });
    counter(ctx, lt, { to: 290, x: 600, y: 1130, size: 72, color: C.amber, delay: 1.1, dur: 1 }); textFx(ctx, lt, { style: 'fade', text: 'adresses IP', x: 600, y: 1190, size: 30, color: C.ink, delay: 1.5, hold: 1.6, weight: 700 });
  });
  // 4. contrôles : tout bloqué (12,24–15,16)
  scene(t, 13.75, 16.99, lt => {
    ctx.translate(0, lt * 8);
    logoTile(ctx, lt, { name: 'perplexity', cx: CX, cy: 600, size: 200, delay: .05, flip: { at: 1.1, to: 'ok' } });
    checklist(ctx, lt, { x: 190, y: 960, delay: .5, gap: 100, items: ['validation des URL sortantes', 'contrôles d\'accès'] });
    stamp(ctx, lt, { text: 'BLOQUÉ', cx: 540, cy: 1290, color: C.green, delay: 1.7, size: 42, rot: -.08 });
    textFx(ctx, lt, { style: 'fade', text: 'selon Perplexity', x: CX, y: 1400, size: 28, color: C.grey, delay: 1.9, hold: .8, weight: 600, align: 'center' });
  });
  // 5. rien d'atteint (15,16–17,48)
  scene(t, 16.99, 19.72, lt => {
    [['db', 'données client', 240], ['key', 'secrets', 540], ['cloud', 'services internes', 840]].forEach(([ic, lab, cx], i) => { const d = .1 + i * .25; card(ctx, lt, { x: cx - 120, y: 560, w: 240, h: 300, delay: d, shadow: C.green }); if (lt > d + .3) icon2(ctx, ic, cx, 680, 100, C.green, 4); textFx(ctx, lt, { style: i === 1 ? 'slideDown' : 'fade', text: lab, x: cx, y: 810, size: 26, color: C.ink, delay: d + .3, hold: 1.4, weight: 700, align: 'center' }); });
    textFx(ctx, lt, { style: 'focus', text: 'aucun accès', x: CX, y: 1040, size: 48, color: C.green, delay: .9, hold: 1.2, weight: 700, align: 'center', font: 'Inter Display' });
    ring(ctx, lt, { cx: CX, cy: 1230, r: 90, value: 1, color: C.green, delay: 1.0, label: '' });
  });
  // 6. serveur ouvert : 10 000 fichiers (17,48–19,99)
  scene(t, 19.72, 23.53, lt => {
    windowBox(ctx, lt, { x: 130, y: 480, w: 820, h: 440, title: 'serveur de l\'attaquant', delay: .05, draw: (xx, yy) => {
      ['scripts/', 'journaux/', 'espaces d\'attaque/', '…'].forEach((s, i) => { const q = ease.out(seg(lt, .5 + i * .25, .8 + i * .25)); ctx.save(); ctx.globalAlpha = q; txt(ctx, s, xx + 40, yy + 80 + i * 74, 36, i === 3 ? C.grey : C.ink, { font: 'JetBrains Mono', weight: 600, ls: 0 }); ctx.restore(); }); } });
    bigNum(lt, 10000, '+', 190, 1130, C.amber, .9, 1, 'left'); textFx(ctx, lt, { style: 'fade', text: 'fichiers visibles', x: 150, y: 1195, size: 32, color: C.ink, delay: 1.3, hold: 1.0, weight: 700 });
    mouse(ctx, lt, { from: [820, 1250], to: [790, 800], delay: .7, name: null, color: C.amber, style: 'figma' });
  });
  // 7. deux autres cibles, prévenues le 4 nov. (19,99–22,67)
  scene(t, 23.53, 26.55, lt => {
    timeline(ctx, lt, { x: 200, y: 520, step: 150, delay: .05, events: [{ date: '24 octobre', label: 'premiers comptes', color: C.grey }, { date: '2 novembre', label: 'pic d\'attaque', color: C.red }, { date: '4 novembre', label: '2 entreprises prévenues', color: C.amber }, { date: '8 novembre', label: 'fin des sondes', color: C.green }] });
    pulse(ctx, lt, { cx: 200, cy: 820, r: 26, color: C.amber, delay: 1.3, n: 2 });
  });
  // 8. Cairn pilote des agents (22,67–25,91)
  scene(t, 26.55, 30.46, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    card(ctx, lt, { x: 300, y: 480, w: 480, h: 170, delay: .05, shadow: C.blue });
    textFx(ctx, lt, { style: 'type', text: 'objectif', x: CX, y: 555, size: 30, color: C.grey, delay: .3, hold: 2.6, weight: 600, align: 'center', font: 'JetBrains Mono' });
    textFx(ctx, lt, { style: 'blur', text: 'Cairn', x: CX, y: 615, size: 56, color: C.blue, delay: .5, hold: 2.5, weight: 800, align: 'center', font: 'Inter Display' });
    [210, 410, 670, 870].forEach((bx, i) => { arrow(ctx, lt, { x0: CX + (bx - CX) * .25, y0: 690, x1: bx + (CX - bx) * .08, y1: 860, bend: (i % 2 ? -1 : 1) * 30, color: C.ink, delay: .9 + i * .1, lw: 5 }); bot(ctx, bx, 960, 120, i === 1 ? C.red : '#fff', lt, 1.2 + i * .12); });
    textFx(ctx, lt, { style: 'wipe', text: 'outil libre', x: CX, y: 1180, size: 38, color: C.ink, delay: 1.9, hold: 1.0, weight: 700, align: 'center', font: 'Inter Display' });
  });
  // 9. limite : résumés de l'agent (25,91–28,36)
  scene(t, 30.46, 33.33, lt => {
    card(ctx, lt, { x: 120, y: 500, w: 840, h: 220, delay: .1, shadow: C.amber });
    logoTile(ctx, lt, { name: 'perplexity', cx: 230, cy: 610, size: 100, delay: .25 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'Résumés de l\'agent', x: 310, y: 600, size: 38, color: C.ink, delay: .4, hold: 2, weight: 700, font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'peuvent mal lire ou exagérer', x: 310, y: 660, size: 28, color: C.grey, delay: .7, hold: 1.7, weight: 600 });
    icon2(ctx, 'eye', CX, 880, 130, C.amber, 4);
    textFx(ctx, lt, { style: 'focus', text: 'à prendre avec prudence', x: CX, y: 1110, size: 40, color: C.amber, delay: 1.0, hold: 1.2, weight: 700, align: 'center', font: 'Inter Display' });
  });
  // 10. sources (28,36–31,34)
  scene(t, 33.33, 37.01, lt => {
    [['Perplexity — blog (2 déc.)', null, 'perplexity', 520], ['BleepingComputer (2 déc.)', 'globe', null, 700]].forEach(([lab, ic, lg, y], i) => { const d = .1 + i * .35; card(ctx, lt, { x: X, y, w: 900, h: 130, delay: d });
      if (lg) logoTile(ctx, lt, { name: lg, cx: 190, cy: y + 65, size: 90, delay: d + .1 }); else if (lt > d + .2) icon2(ctx, ic, 190, y + 65, 70, C.blue, 3.6);
      textFx(ctx, lt, { style: i === 1 ? 'slideLeft' : 'fade', text: lab, x: 270, y: y + 80, size: 34, color: C.ink, delay: d + .25, hold: 2.2, font: 'Inter Display' }); });
    pulse(ctx, lt, { cx: CX, cy: 1040, r: 40, color: C.blue, delay: 1.0 });
    textFx(ctx, lt, { style: 'tracking', text: 'liens dans la ressource', x: CX, y: 1060, size: 30, color: C.grey, delay: 1.0, hold: 1.8, weight: 600, align: 'center' });
  });
  // 10. appel à l'action : commenter AGENT → ressource en DM (27,7–31,7)
  if (t >= 37.01) { const k = t - 37.01, WORD = 'AGENT', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .7) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.95 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 2.1) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 37.01 + 2.1, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.8, 3.1)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['perplexity', null], ['perplexity', C.green], ['amazonwebservices', null]])]);
