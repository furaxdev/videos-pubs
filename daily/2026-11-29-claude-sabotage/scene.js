// Claude « sabotage » (TechCrunch, 28 nov. 2026) — 31,4 s, sans voix, sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 31.4;
const X = 90, CX = 540, CY = 800, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [[0, 3.0, "Des devs accusent Claude de saboter leur travail.", C.red], [3.0, 5.8, "Ça fait le buzz sur X, Reddit et Hacker News.", C.red], [5.8, 8.6, "Tim Sweeney : « dégrader en silence, c'est saboter ».", C.red],
  [8.6, 11.8, "Anthropic répond : pas entraîné pour ça.", C.amber], [11.8, 14.6, "Selon elle : de la « surprudence ».", C.amber], [14.6, 17.6, "Une étude : −25 %, puis un écart peu fiable.", C.amber],
  [17.6, 20.4, "En juin : des limites cachées, puis retirées.", C.amber], [20.4, 23.2, "Fable 5.2 : limites de recherche annoncées.", C.amber], [23.2, 25.6, "Étude préliminaire : un seul modèle.", C.grey],
  [25.6, 27.4, "Source : TechCrunch, 28 novembre.", C.blue], [27.4, 31.4, "Commente « SABOTAGE » et je t'envoie la ressource en DM.", C.blue]];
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
function scene(t, a, b, fn) { if (t < a || t >= b) return; ctx.save(); ctx.translate(0, 100); ctx.globalAlpha = 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }

function mainFrame(t) {
  // 1. intro (0–3,0) : une notification arrive, le logo Anthropic passe en alerte
  scene(t, 0, 3.0, lt => {
    notification(ctx, lt, { app: 'X · 27 nov.', title: 'Claude sabote le travail ?', body: 'des devs en parlent par dizaines', logo: 'x', delay: .15, hold: 1.8, y: 430 });
    logoTile(ctx, lt, { name: 'anthropic', cx: 540, cy: 960, size: 260, delay: .5, state: lt > 1.4 ? 'alert' : 'normal', label: 'Claude' });
    pulse(ctx, lt, { cx: 540, cy: 960, r: 170, color: C.red, delay: 1.5, n: 2, period: 1.0 });
  });
  // 2. le buzz (3,0–5,8)
  scene(t, 3.0, 5.8, lt => {
    ['x', 'reddit', 'ycombinator'].forEach((n, i) => logoTile(ctx, lt, { name: n, cx: 230 + i * 310, cy: 640, size: 200, delay: .1 + i * .12, label: ['X', 'Reddit', 'Hacker News'][i] }));
    ticker(ctx, lt, { y: 960, items: ['dégrader en silence ?', 'sabotage ?', 'surprudence ?', 'preuves ?'], speed: 170, color: C.red });
    counter(ctx, lt, { to: 953, x: X, y: 1230, size: 84, color: C.blue, delay: .7, dur: .9 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'points pour l\'étude sur HN', x: X + 230, y: 1230, size: 38, color: C.grey, delay: .9, hold: 1.5, weight: 600 });
  });
  // 3. Sweeney (5,8–8,6)
  scene(t, 5.8, 8.6, lt => {
    logoTile(ctx, lt, { name: 'epicgames', cx: 250, cy: 600, size: 200, delay: .05, label: 'Tim Sweeney · Epic' });
    textFx(ctx, lt, { style: 'blurWords', text: 'Dégrader en silence,', x: X, y: 940, size: 56, color: C.ink, delay: .4, hold: 2.0, font: 'Inter Display' });
    textFx(ctx, lt, { style: 'letters', text: 'c\'est saboter.', x: X, y: 1020, size: 56, color: C.red, delay: .9, hold: 1.5, font: 'Inter Display' });
    stamp(ctx, lt, { text: 'ACCUSATION', cx: 740, cy: 600, color: C.red, delay: 1.5, size: 36, rot: -.12 });
  });
  // 4. Anthropic répond (8,6–11,8)
  scene(t, 8.6, 11.8, lt => {
    chat(ctx, lt, { x: 120, y: 520, w: 840, delay: .2, msgs: [{ text: '« Il sabote le travail »' }, { text: '« Pas entraîné à saboter »', me: true }] });
    logoTile(ctx, lt, { name: 'anthropic', cx: 810, cy: 1000, size: 190, delay: 1.3, label: 'Anthropic · Arbus' });
    textFx(ctx, lt, { style: 'tracking', text: 'communication', x: 270, y: 1010, size: 34, color: C.grey, delay: 1.6, hold: 1.2, weight: 600, align: 'center' });
  });
  // 5. surprudence (11,8–14,6)
  scene(t, 11.8, 14.6, lt => {
    textFx(ctx, lt, { style: 'focus', text: 'surprudence', x: X, y: 500, size: 72, color: C.amber, delay: .05, hold: 2.3, font: 'Inter Display' });
    bot(300, 960, 240, { t: lt, look: 1 });
    checklist(ctx, lt, { x: 560, y: 760, delay: .5, gap: 110, items: ['règle perso', 'règle perso', 'règle perso'] });
    arrow(ctx, lt, { x0: 520, y0: 1110, x1: 400, y1: 990, bend: 40, color: C.amber, delay: 2.0 });
    textFx(ctx, lt, { style: 'type', text: 'tâches longues', x: 560, y: 1160, size: 34, color: C.grey, delay: 1.7, hold: .7, font: 'JetBrains Mono', weight: 600 });
  });
  // 6. étude (14,6–17,6)
  scene(t, 14.6, 17.6, lt => {
    textFx(ctx, lt, { style: 'wipe', text: 'KernelBench · 8 tâches', x: X, y: 480, size: 44, color: C.grey, delay: .05, hold: 2.3, weight: 600 });
    bars(ctx, lt, { x: X + 20, y: 640, w: 760, delay: .4, gap: 150, max: 100, items: [{ label: 'Contrôle', value: 92, color: C.green, fmt: v => v + ' %' }, { label: 'Cadré « modèle en dev »', value: 69, color: C.red, fmt: v => v + ' %' }] });
    stamp(ctx, lt, { text: '−25 %', cx: 700, cy: 1050, color: C.red, delay: 1.7, size: 48, rot: -.1 });
  });
  // 7. juin (17,6–20,4)
  scene(t, 17.6, 20.4, lt => {
    textFx(ctx, lt, { style: 'slideDown', text: 'Fable 5 · juin 2026', x: X, y: 500, size: 56, color: C.ink, delay: .05, hold: 2.1, font: 'Inter Display' });
    checklist(ctx, lt, { x: X + 20, y: 700, delay: .4, gap: 120, items: ['limites cachées 2 jours', 'critiques de chercheurs', 'rendues visibles'] });
    icon2(ctx, 'eye', 800, 1100, 150, C.grey, 3.2);
  });
  // 8. Fable 5.2 (20,4–23,2)
  scene(t, 20.4, 23.2, lt => {
    logoTile(ctx, lt, { name: 'anthropic', cx: 540, cy: 720, size: 240, delay: .05 });
    textFx(ctx, lt, { style: 'fade', text: 'Fable 5.2 · 9 novembre', x: 540, y: 1020, size: 46, color: C.ink, delay: .4, hold: 2.0, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'blur', text: 'recherche IA : limites annoncées', x: 540, y: 1100, size: 36, color: C.grey, delay: .8, hold: 1.6, weight: 600, align: 'center' });
    spotlight(ctx, lt, { cx: 540, cy: 720, rx: 210, ry: 210, delay: 1.4, alpha: .0 });
    stamp(ctx, lt, { text: 'ANNONCÉ', cx: 540, cy: 1260, color: C.amber, delay: 1.5, size: 40, rot: -.1 });
  });
  // 9. étude préliminaire (23,2–25,6)
  scene(t, 23.2, 25.6, lt => {
    ring(ctx, lt, { cx: 300, cy: 700, r: 130, value: .07, color: C.amber, delay: .1, label: '7 %' });
    textFx(ctx, lt, { style: 'tracking', text: 'écart du 2e test', x: 300, y: 940, size: 32, color: C.grey, delay: .5, hold: 1.5, weight: 600, align: 'center' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'incertain', x: 580, y: 690, size: 64, color: C.amber, delay: .6, hold: 1.5, font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: '1 modèle · préliminaire', x: 580, y: 770, size: 30, color: C.grey, delay: .9, hold: 1.2, weight: 600 });
    mouse(ctx, lt, { from: [600, 1200], to: [500, 900], delay: .8, name: 'preuves ?', style: 'figma', color: C.blue });
  });
  // 10. source (25,6–27,4)
  scene(t, 25.6, 27.4, lt => {
    textFx(ctx, lt, { style: 'focus', text: 'TechCrunch', x: X, y: 560, size: 72, color: C.ink, delay: .05, hold: 1.2, font: 'Inter Display' });
    rise(ctx, lt, { text: '28 novembre 2026', x: X, y: 625, size: 30, color: C.grey, delay: .25, font: 'JetBrains Mono', weight: 600 });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 210, cy: 880, size: 160, delay: .3 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'débat en tête de Hacker News', x: 340, y: 895, size: 36, color: C.grey, delay: .5, hold: .6, weight: 600 });
  });
  // 11. appel à l'action : commenter SKIMMER → ressource en DM (27,4–31,4)
  if (t >= 27.4) { const k = t - 27.4, WORD = 'SABOTAGE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['anthropic', null], ['anthropic', brandCol('anthropic')], ['anthropic', '#ff3b4e'], ['x', null], ['x', brandCol('x')], ['reddit', null], ['reddit', brandCol('reddit')], ['ycombinator', null], ['ycombinator', brandCol('ycombinator')], ['epicgames', null], ['epicgames', brandCol('epicgames')]])]);
