// Poincaré 4D lisse × OpenAI (5 déc. 2026) — 30,6 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 30.6;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 3.0, "OpenAI dit avoir réfuté une conjecture de maths.", C.blue],
  [3.0, 6.0, "La conjecture de Poincaré lisse, en dimension 4.", C.blue],
  [6.0, 8.2, "Elle restait ouverte depuis des décennies.", C.amber],
  [8.2, 11.1, "Le 4 décembre, OpenAI publie six manuscrits.", C.blue],
  [11.1, 13.25, "Elle y construit des « sphères exotiques ».", C.amber],
  [13.25, 16.0, "Un modèle interne, non publié, les aurait écrits.", C.blue],
  [16.0, 18.5, "Une preuve Lean est publiée, mais pas vérifiée.", C.amber],
  [18.5, 21.25, "Aucun expert n'a encore confirmé, à ce jour.", C.red],
  [21.25, 24.6, "En octobre, OpenAI avait déjà retiré 3 manuscrits.", C.amber],
  [24.6, 27.7, "Sources : dépôt OpenAI, Hacker News, presse.", C.blue],
  [27.7, 30.6, "Commente « EXOTIC » et je t'envoie la ressource en DM.", C.blue]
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
function scene(t, a, b, fn) { if (t < a || t >= b) return; ctx.save(); ctx.globalAlpha = 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }


// sphère de type globe (cercle + méridien + équateur) ; wob > 0 la déforme (« exotique »)
function globe(ctx, lt, cx, cy, r, color, { wob = 0, delay = 0, rot = 0 } = {}) {
  const p = ease.out(seg(lt, delay, delay + .6)); if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, k = 1 + wob * (.09 * Math.sin(3 * a + rot) + .06 * Math.sin(5 * a - rot * 1.3)), x = cx + Math.cos(a) * r * k * p, y = cy + Math.sin(a) * r * k * p; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  ctx.lineWidth = 4; ctx.globalAlpha *= .6; ctx.beginPath(); ctx.ellipse(cx, cy, r * p, r * .32 * p, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, cy, r * .42 * p, r * p, 0, 0, 7); ctx.stroke(); ctx.restore(); }
function miniCard(ctx, lt, { x, y, w, h, delay, big, sub, color }) { const p = card(ctx, lt, { x, y, w, h, delay, shadow: color }); if (p > .6) { textFx(ctx, lt, { style: 'fade', text: big, x: x + w / 2, y: y + h * .56, size: 84, color, delay: delay + .25, hold: 1.6, font: 'Inter Display', weight: 800, align: 'center' }); textFx(ctx, lt, { style: 'fade', text: sub, x: x + w / 2, y: y + h * .82, size: 26, color: C.grey, delay: delay + .35, hold: 1.5, weight: 600, align: 'center' }); } }

function mainFrame(t) {
  // 0. intro (0–3,0) : une sphère standard, et une sphère qui se déforme
  scene(t, 0, 3.0, lt => {
    textFx(ctx, lt, { style: 'blur', text: 'Une sphère…', x: X, y: 330, size: 56, color: C.ink, delay: .05, hold: 2.6, out: false, font: 'Inter Display' });
    globe(ctx, lt, 290, 820, 170, C.blue, { delay: .2 });
    globe(ctx, lt, 790, 820, 170, C.amber, { delay: .5, wob: ease.inout(seg(lt, 1.1, 2.0)), rot: lt * 1.5 });
    textFx(ctx, lt, { style: 'fade', text: 'standard', x: 290, y: 1090, size: 32, color: C.grey, delay: .7, hold: 2, weight: 600, align: 'center' });
    textFx(ctx, lt, { style: 'tracking', text: '« exotique » ?', x: 790, y: 1090, size: 32, color: C.amber, delay: 1.5, hold: 1.2, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'fade', text: '≠', x: CX, y: 850, size: 90, color: C.ink, delay: 1.7, hold: 1, weight: 800, align: 'center', font: 'Inter Display' });
    logoTile(ctx, lt, { name: 'openai', cx: CX, cy: 1330, size: 170, delay: 1.1, label: 'OpenAI' });
  });
  // 1. conjecture de Poincaré lisse, dimension 4 (3,0–6,0)
  scene(t, 3.0, 6.0, lt => {
    textFx(ctx, lt, { style: 'slideLeft', text: 'Conjecture de Poincaré', x: X, y: 520, size: 60, color: C.ink, delay: .05, hold: 2.5, font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'version lisse', x: X, y: 600, size: 38, color: C.grey, delay: .4, hold: 2.1, weight: 600 });
    textFx(ctx, lt, { style: 'letters', text: 'dimension 4', x: X, y: 760, size: 76, color: C.blue, delay: .7, hold: 1.8, font: 'Inter Display' });
    circle(ctx, lt, { cx: 330, cy: 735, rx: 290, ry: 70, color: C.amber, delay: 1.4 });
    globe(ctx, lt, CX, 1150, 150, C.blue, { delay: .9 });
    globe(ctx, lt, CX, 1150, 150, C.amber, { delay: 1.9, wob: .8, rot: lt * 1.3 });
  });
  // 2. ouverte depuis des décennies (6,0–8,2)
  scene(t, 6.0, 8.2, lt => {
    miniCard(ctx, lt, { x: 120, y: 560, w: 380, h: 330, delay: .05, big: '3', sub: 'dimension 3 : prouvée', color: C.green });
    miniCard(ctx, lt, { x: 580, y: 560, w: 380, h: 330, delay: .25, big: '4 ?', sub: 'version lisse : ouverte', color: C.amber });
    pulse(ctx, lt, { cx: 770, cy: 725, r: 150, color: C.amber, delay: .9, n: 2, period: 1.0 });
    textFx(ctx, lt, { style: 'wipe', text: 'ouverte depuis des décennies', x: 280, y: 1090, size: 38, color: C.ink, delay: .8, hold: 1.2, font: 'Inter Display', weight: 700 });
  });
  // 3. 4 décembre, six manuscrits (8,2–11,1)
  scene(t, 8.2, 11.1, lt => {
    logoTile(ctx, lt, { name: 'github', cx: 250, cy: 560, size: 180, delay: .05 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'openai/math', x: 400, y: 575, size: 48, color: C.ink, delay: .25, hold: 2.4, font: 'JetBrains Mono', weight: 700 });
    for (let i = 0; i < 6; i++) { const c = i % 3, r = Math.floor(i / 3), q = ease.out(seg(lt, .6 + i * .15, 1.0 + i * .15)); if (q > 0) { ctx.save(); ctx.globalAlpha = q; icon2(ctx, 'file', 240 + c * 300, 880 + r * 210 - (1 - q) * 40, 130, C.blue, 3.6); ctx.restore(); } }
    counter(ctx, lt, { to: 6, x: 150, y: 1340, size: 76, color: C.blue, suffix: ' manuscrits', delay: .6, dur: .9 });
    stamp(ctx, lt, { text: '4 DÉCEMBRE', cx: 780, cy: 1320, color: C.amber, delay: 1.7, size: 36, rot: -.08 });
  });
  // 4. sphères exotiques (11,1–13,25)
  scene(t, 11.1, 13.25, lt => {
    globe(ctx, lt, 300, 760, 140, C.blue, { delay: .05 });
    globe(ctx, lt, 780, 760, 140, C.amber, { delay: .2, wob: 1, rot: lt * 1.6 });
    arrow(ctx, lt, { x0: 440, y0: 760, x1: 640, y1: 760, bend: -70, color: C.ink, delay: .5 });
    textFx(ctx, lt, { style: 'focus', text: 'sphères exotiques', x: CX, y: 1070, size: 60, color: C.amber, delay: .4, hold: 1.5, font: 'Inter Display', align: 'center' });
    stamp(ctx, lt, { text: 'REVENDIQUÉ', cx: 540, cy: 1250, color: C.amber, delay: 1.2, size: 40, rot: -.08 });
  });
  // 5. modèle interne non publié (13,25–16,0)
  scene(t, 13.25, 16.0, lt => {
    logoTile(ctx, lt, { name: 'openai', cx: CX, cy: 560, size: 210, delay: .05, label: 'modèle interne' });
    textFx(ctx, lt, { style: 'tracking', text: 'non publié · sans nom', x: CX, y: 880, size: 36, color: C.ink, delay: .6, hold: 1.8, font: 'JetBrains Mono', weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'fade', text: 'auteur indiqué : « OpenAI »', x: CX, y: 1010, size: 32, color: C.grey, delay: 1.0, hold: 1.3, weight: 600, align: 'center' });
    stamp(ctx, lt, { text: 'NON PUBLIÉ', cx: 540, cy: 1230, color: C.amber, delay: 1.5, size: 40, rot: .08 });
  });
  // 6. Lean : publiée, pas vérifiée (16,0–18,5)
  scene(t, 16.0, 18.5, lt => {
    card(ctx, lt, { x: 120, y: 520, w: 840, h: 220, delay: .05, shadow: C.green });
    icon2(ctx, 'file', 230, 630, 100, C.green, 3.6); textFx(ctx, lt, { style: 'slideLeft', text: 'Preuve Lean', x: 340, y: 620, size: 44, color: C.ink, delay: .25, hold: 2, font: 'Inter Display' }); textFx(ctx, lt, { style: 'fade', text: 'publiée', x: 340, y: 680, size: 32, color: C.green, delay: .4, hold: 1.9, weight: 700 });
    card(ctx, lt, { x: 120, y: 820, w: 840, h: 220, delay: .45, shadow: C.amber });
    icon2(ctx, 'eye', 230, 930, 100, C.amber, 3.6); textFx(ctx, lt, { style: 'slideLeft', text: 'Vérif. publique', x: 340, y: 920, size: 44, color: C.ink, delay: .65, hold: 1.8, font: 'Inter Display' }); textFx(ctx, lt, { style: 'fade', text: 'pas encore (selon i10x)', x: 340, y: 980, size: 30, color: C.amber, delay: .8, hold: 1.5, weight: 700 });
    circle(ctx, lt, { cx: 540, cy: 930, rx: 440, ry: 130, color: C.amber, delay: 1.0 });
    spotlight(ctx, lt, { cx: 540, cy: 930, rx: 470, ry: 150, delay: 1.7, alpha: .55 });
  });
  // 7. aucun expert n'a confirmé (18,5–21,25)
  scene(t, 18.5, 21.25, lt => {
    chat(ctx, lt, { x: 120, y: 520, w: 840, delay: .1, msgs: [{ text: 'Un expert a relu ?' }, { text: 'Pas à ce jour.', me: true }, { text: 'Alors on attend.' }] });
    textFx(ctx, lt, { style: 'fade', text: 'illustration', x: CX, y: 1000, size: 26, color: C.grey, delay: .4, hold: 2, weight: 500, align: 'center', font: 'JetBrains Mono' });
    textFx(ctx, lt, { style: 'wipe', text: 'à vérifier', x: 385, y: 1200, size: 72, color: C.red, delay: 1.2, hold: 1.3, font: 'Inter Display', weight: 800 });
  });
  // 8. octobre : retraits (21,25–24,6)
  scene(t, 21.25, 24.6, lt => {
    versus(ctx, lt, { a: { logo: 'openai', label: 'octobre', value: '3 retirés' }, b: { logo: 'openai', label: 'décembre', value: '6 nouveaux' }, cy: 700, delay: .1 });
    textFx(ctx, lt, { style: 'slideDown', text: '14 autres révisés en octobre', x: CX, y: 1130, size: 32, color: C.grey, delay: 1.5, hold: 1.5, weight: 600, align: 'center' });
    pulse(ctx, lt, { cx: 300, cy: 700, r: 130, color: C.amber, delay: 1.2, n: 2, period: 1.0 });
    stamp(ctx, lt, { text: 'RETRAITS', cx: 540, cy: 1290, color: C.amber, delay: 2.1, size: 38, rot: -.08 });
  });
  // 9. sources + buzz (24,6–27,7)
  scene(t, 24.6, 27.7, lt => {
    [['Dépôt openai/math', null, 'github', 520], ['OpenAI — manuscrits', null, 'openai', 700], ['Hacker News', 'globe', null, 880]].forEach(([lab, ic, lg, y], i) => { const d = .1 + i * .35; card(ctx, lt, { x: X, y, w: 900, h: 130, delay: d });
      if (lg) logoTile(ctx, lt, { name: lg, cx: 190, cy: y + 65, size: 90, delay: d + .1 }); else if (lt > d + .2) icon2(ctx, ic, 190, y + 65, 70, C.blue, 3.6);
      textFx(ctx, lt, { style: i === 1 ? 'slideLeft' : 'fade', text: lab, x: 270, y: y + 80, size: 34, color: C.ink, delay: d + .25, hold: 2.2, font: 'Inter Display' }); });
    draw(ctx, lt, { path: STAR, cx: 190, cy: 1180, size: 90, delay: 1.4, color: C.amber, len: 200 }); counter(ctx, lt, { to: 149, x: 270, y: 1205, size: 76, color: C.amber, suffix: ' pts', delay: 1.5, dur: 1 });
    textFx(ctx, lt, { style: 'fade', text: 'sur Hacker News (5 déc.)', x: 270, y: 1270, size: 30, color: C.grey, delay: 2.0, hold: .9, weight: 600 });
  });
  // 10. appel à l'action : commenter LINUX → ressource en DM (27,7–31,7)
  if (t >= 27.7) { const k = t - 27.7, WORD = 'EXOTIC', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .7) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.95 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 2.1) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 27.7 + 2.1, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.8, 3.1)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['openai', null], ['github', null]])]);
