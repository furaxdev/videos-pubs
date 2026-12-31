// Ladybird : le navigateur indépendant arrive en alpha sur Windows (billet du 30/12/2026) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 50.5;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 2.98, "Le navigateur Ladybird arrive enfin sur Windows.", C.blue],
  [2.98, 6.63, "Le billet date du 30 décembre, et il dépasse 1 000 points sur Hacker News.", C.amber],
  [6.63, 9.74, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [9.74, 14.03, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [14.03, 18.15, "C'est une alpha, à partir de la version 2026.53.0.", C.amber],
  [18.15, 22.11, "C'est une version native de Windows, avec le même moteur que sur macOS et Linux.", C.blue],
  [22.11, 28.73, "Selon le projet, les pages sont dessinées avec Direct3D, la vidéo est décodée par la carte graphique, et le contenu web tourne dans un bac à sable.", C.green],
  [28.73, 32.2, "L'équipe comptait la sortir bien plus tard, mais beaucoup de gens la réclamaient.", C.blue],
  [32.2, 35.79, "Limite : pour l'instant, seulement les PC x64.", C.amber],
  [35.79, 39.88, "C'est la plus jeune des trois versions : attends-toi à des bugs absents de macOS et Linux.", C.red],
  [39.88, 42.59, "Et en alpha, le projet ne promet rien sur la sécurité.", C.red],
  [42.59, 47.22, "Tu peux signaler un site cassé depuis le navigateur, et choisir d'envoyer ou non un rapport de plantage.", C.blue],
  [47.22, 50.5, "Commente « LADYBIRD », et je t'envoie la ressource en message privé.", C.blue]
];
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 - Math.max(0, lines.length - 3) * 62 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
const WIPES = [NARR[6][0], NARR[8][0], NARR[12][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);


function cloudIn(ctx, t, { cx, cy, size, color, delay, name = 'cloud' }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }

function emblem(ctx, cx, cy, s) { const im = IMG_CACHE['ladybird']; if (im) ctx.drawImage(im, cx - s / 2, cy - s / 2, s, s); }
function mainFrame(t) {
  // 0. accroche : navigateur Ladybird + tuile Windows
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 170, y: 460, w: 740, h: 360, url: 'ladybird.org', delay: .05, draw: (xx, yy, ww, hh) => { emblem(ctx, xx + ww / 2, yy + hh / 2 - 30, 170); txt(ctx, 'Ladybird', xx + ww / 2, yy + hh / 2 + 120, 44, C.ink, { font: 'Inter Display', weight: 800, align: 'center', ls: 0 }); } });
    logoTile(ctx, lt, { name: 'microsoft', cx: CX, cy: 1030, size: 150, delay: .9, label: 'Windows' });
    arrow(ctx, lt, { x0: CX, y0: 860, x1: CX, y1: 920, bend: 0, color: C.blue, delay: .7 });
  });
  // 1. billet du 30 décembre + Hacker News
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    calendar(ctx, lt, { x: 150, y: 500, month: 'DÉC', day: 30, w: 300, color: C.amber, delay: .1 });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 740, cy: 640, size: 170, delay: .8 });
    counter(ctx, lt, { to: 1000, x: 580, y: 940, size: 92, color: C.blue, suffix: '+', delay: 1.2, dur: 1.2 });
    textFx(ctx, lt, { style: 'fade', text: 'points', x: 580, y: 1010, size: 40, color: C.grey, delay: 1.5, hold: 1.8, weight: 700 });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1210, size: 34, color: C.grey, delay: 2.0, hold: 1.8, weight: 600, align: 'center' });
  });
  // 4. alpha, version 2026.53.0
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: 'ALPHA', cx: CX, cy: 540, color: C.amber, delay: .1, size: 36 });
    textFx(ctx, lt, { style: 'type', text: '2026.53.0', x: CX, y: 790, size: 88, color: C.ink, delay: .6, hold: 2.6, weight: 700, align: 'center', font: 'JetBrains Mono' });
    progressBar(ctx, lt, { x: 240, y: 960, w: 600, value: .3, color: C.amber, label: 'version en test', delay: 1.4 });
  });
  // 5. version native, même moteur que macOS et Linux
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'apple', cx: 270, cy: 640, size: 150, delay: .1, label: 'macOS' });
    logoTile(ctx, lt, { name: 'linux', cx: 540, cy: 640, size: 150, delay: .3, label: 'Linux' });
    logoTile(ctx, lt, { name: 'microsoft', cx: 810, cy: 640, size: 150, delay: .5, label: 'Windows' });
    highlightBox(ctx, lt, { x: 130, y: 520, w: 820, h: 300, color: C.blue, delay: 1.2 });
    textFx(ctx, lt, { style: 'tracking', text: 'même moteur', x: CX, y: 960, size: 52, color: C.ink, delay: 1.6, hold: 2, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'version native', cx: CX, cy: 1090, color: C.green, delay: 2.4 });
  });
  // 6. Direct3D, GPU, bac à sable
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    const rows = [['image', 'pages dessinées avec Direct3D', .4, C.blue], ['video', 'vidéo décodée par le GPU', 2.3, C.blue], ['shieldcheck', 'contenu web en bac à sable', 4.0, C.green]];
    rows.forEach(([ic, s, d, col], i) => {
      iconIn(ctx, lt, { name: ic, cx: 200, cy: 580 + i * 150, size: 84, color: col, delay: d });
      textFx(ctx, lt, { style: ['slideLeft', 'blurWords', 'letters'][i], text: s, x: 290, y: 596 + i * 150, size: 36, color: C.ink, delay: d + .15, hold: 6.5 - d, weight: 700 });
    });
    tooltip(ctx, lt, { x: CX, y: 1190, text: 'selon le projet', delay: 5.0, color: C.ink });
  });
  // 7. prévue plus tard, beaucoup de demandes
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    avatars(ctx, lt, { cx: CX, cy: 560, n: 5, delay: .1 });
    textFx(ctx, lt, { style: 'wipe', text: 'beaucoup de demandes', x: CX, y: 720, size: 44, color: C.ink, delay: .4, hold: 2.2, weight: 800, align: 'center' });
    slider(ctx, lt, { x: 240, y: 880, w: 600, value: .9, label: 'sortie prévue : plus tard', color: C.grey, delay: 1.0 });
    slider(ctx, lt, { x: 240, y: 1020, w: 600, value: .15, label: 'sortie réelle : maintenant', color: C.blue, delay: 1.7 });
  });
  // 8. limite : x64 seulement
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    cloudIn(ctx, lt, { name: 'chip', cx: CX, cy: 640, size: 220, color: C.amber, delay: .1 });
    textFx(ctx, lt, { style: 'focus', text: 'x64', x: CX, y: 960, size: 110, color: C.ink, delay: .5, hold: 2.4, weight: 800, align: 'center', font: 'JetBrains Mono' });
    badge(ctx, lt, { text: 'pour l\u2019instant', cx: CX, cy: 1070, color: C.amber, delay: 1.3 });
  });
  // 9. la plus jeune des trois, bugs
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    tabs(ctx, lt, { x: 130, y: 520, items: ['macOS', 'Linux', 'Windows'], active: 0, to: 2, at: 1.2, delay: .1, w: 260 });
    cloudIn(ctx, lt, { name: 'bug', cx: CX, cy: 800, size: 170, color: C.red, delay: 1.5 });
    textFx(ctx, lt, { style: 'slideDown', text: 'la plus jeune des trois', x: CX, y: 1010, size: 42, color: C.ink, delay: 1.0, hold: 2.6, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'bugs en plus', cx: CX, cy: 1110, color: C.red, delay: 2.0 });
  });
  // 10. aucune promesse de sécurité
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    shieldCheck(ctx, lt, { cx: CX, cy: 640, size: 240, state: 'ko', delay: .1 });
    callout(ctx, lt, { x: 150, y: 880, w: 780, text: 'aucune promesse de sécurité en alpha', color: C.red, delay: 1.0, size: 32 });
  });
  // 11. signaler un site cassé, rapport de plantage au choix
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 170, y: 480, w: 740, h: 330, url: 'site-casse.example', delay: .05, draw: (xx, yy, ww, hh) => {
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(xx + ww / 2 - 190, yy + hh / 2 - 36, 380, 72, 36); ctx.fill(); txt(ctx, 'Signaler un site cassé', xx + ww / 2, yy + hh / 2 + 10, 28, '#fff', { weight: 700, align: 'center', ls: 0 }); } });
    mouse(ctx, lt, { from: [820, 840], to: [690, 700], delay: .7, click: true });
    textFx(ctx, lt, { style: 'slideLeft', text: 'rapport de plantage', x: 170, y: 1020, size: 38, color: C.ink, delay: 2.2, hold: 2.2, weight: 700 });
    toggle(ctx, lt, { cx: 820, cy: 1008, from: false, at: 3.4, delay: 2.3, color: C.blue });
    textFx(ctx, lt, { style: 'fade', text: 'tu décides de l\u2019envoyer', x: 170, y: 1100, size: 30, color: C.grey, delay: 2.8, hold: 1.4, weight: 600 });
  });
  // 9. appel à l'action
  if (t >= NARR[12][0] && t < NARR[12][1]) { const k = t - NARR[12][0], WORD = 'LADYBIRD', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[12][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['microsoft', null], ['apple', null], ['linux', null], ['ycombinator', null]]), loadImages(['ladybird'])]);

