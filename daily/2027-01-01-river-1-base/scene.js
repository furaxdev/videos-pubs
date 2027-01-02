// River-1-Base : modèle ouvert de 2,66 T de paramètres (River AI, 31/12/2026) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 53.4;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 4.99, "River-1-Base, un modèle ouvert de 2 660 milliards de paramètres, vient de sortir.", C.blue],
  [4.99, 8.38, "Il date du 31 décembre et dépasse 700 points sur Hacker News.", C.amber],
  [8.38, 11.46, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [11.46, 15.55, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [15.55, 19.36, "River AI dit l'avoir entraîné à quatre personnes, en 60 jours environ.", C.blue],
  [19.36, 24.14, "Selon le projet : plus de 15 000 milliards de jetons, sur 2 304 cartes Nvidia.", C.blue],
  [24.14, 29.7, "À chaque jeton, seuls 52,8 milliards de paramètres travaillent, avec un contexte d'un million de jetons.", C.green],
  [29.7, 37.84, "Selon River, sur SWE-bench Verified : 59,9 % contre 44,4 % pour DeepSeek V4 Pro Base.", C.blue],
  [37.84, 42.63, "Ces chiffres viennent de River, et il reste derrière DeepSeek sur SimpleQA et TriviaQA.", C.red],
  [42.63, 45.9, "Attention : c'est un modèle de base, pas un assistant prêt à discuter.", C.amber],
  [45.9, 50.18, "Les poids sont sur Hugging Face, usage commercial permis, avec River dans le nom des dérivés.", C.blue],
  [50.18, 53.2, "Commente « RIVER », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[5][0], NARR[8][0], NARR[11][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);



function mainFrame(t) {
  // 0. intro : grille de paramètres + 2,66 T
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'tracking', text: 'River-1-Base', x: CX, y: 500, size: 56, color: C.ink, delay: .1, hold: 4.6, weight: 700, align: 'center', font: 'JetBrains Mono' });
    heatGrid(ctx, lt, { x: 216, y: 570, cols: 12, rows: 6, cell: 54, color: C.blue, delay: .3, seed: 11 });
    bigStat(ctx, lt, { cx: CX, cy: 1075, value: '2,66 T', label: 'paramètres', color: C.blue, delay: 1.2, size: 120 });
    badge(ctx, lt, { text: 'poids ouverts', cx: CX, cy: 1225, color: C.green, delay: 2.4 });
  });
  // 1. 31 décembre + Hacker News
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    timeline(ctx, lt, { x: 230, y: 540, step: 150, delay: .1, events: [{ date: '31 DÉC.', label: 'River-1-Base publié', color: C.amber }, { date: 'HACKER NEWS', label: 'plus de 700 points', color: C.blue }] });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 330, cy: 960, size: 170, delay: 1.5 });
    counter(ctx, lt, { to: 700, x: 480, y: 990, size: 92, color: C.blue, suffix: '+', delay: 1.7, dur: 1.0 });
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
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1210, size: 34, color: C.grey, delay: 1.9, hold: 1.8, weight: 600, align: 'center' });
  });
  // 4. équipe de 4, 60 jours
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    avatars(ctx, lt, { cx: CX, cy: 560, n: 4, delay: .1 });
    bigStat(ctx, lt, { cx: CX, cy: 850, value: 60, unit: ' jours', label: 'équipe de 4 personnes', color: C.blue, delay: .7, size: 130 });
    iconIn(ctx, lt, { name: 'hourglass', cx: CX, cy: 1060, size: 100, color: C.amber, delay: 1.5 });
    tooltip(ctx, lt, { x: CX, y: 1200, text: 'selon River AI', delay: 2.2, color: C.ink });
  });
  // 5. 15 000 Md de jetons, 2 304 cartes Nvidia
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'nvidia', cx: 300, cy: 600, size: 170, delay: .1 });
    counter(ctx, lt, { to: 2304, x: 470, y: 620, size: 88, color: C.ink, delay: .4, dur: 1.2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'cartes', x: 470, y: 690, size: 40, color: C.grey, delay: .9, hold: 3.6, weight: 700 });
    bigStat(ctx, lt, { cx: CX, cy: 960, value: '15 000+', unit: ' Md', label: 'de jetons d\u2019entraînement', color: C.blue, delay: 1.6, size: 110 });
    tooltip(ctx, lt, { x: CX, y: 1150, text: 'selon le projet', delay: 3.0, color: C.ink });
  });
  // 6. 52,8 Md actifs, contexte 1 M
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    donut(ctx, lt, { cx: 300, cy: 650, r: 130, parts: [{ v: 52.8, color: C.green }, { v: 2607.2, color: C.mist }], delay: 0 });
    bigStat(ctx, lt, { cx: 700, cy: 650, value: '52,8 Md', label: 'actifs par jeton', color: C.green, delay: .1, size: 72 });
    textFx(ctx, lt, { style: 'slideDown', text: 'sur 2 660 Md au total', x: CX, y: 920, size: 40, color: C.ink, delay: .3, hold: 3.2, weight: 700, align: 'center' });
    progressBar(ctx, lt, { x: 240, y: 1070, w: 600, value: 1, color: C.blue, label: 'contexte : 1 M de jetons', delay: 2.4 });
  });
  // 7. SWE-bench Verified
  sc(t, 7, lt => {
    ctx.translate(0, lt * 5);
    textFx(ctx, lt, { style: 'tracking', text: 'SWE-bench Verified', x: CX, y: 500, size: 40, color: C.grey, delay: .1, hold: 7, weight: 700, align: 'center', font: 'JetBrains Mono' });
    bars(ctx, lt, { x: 170, y: 600, w: 740, max: 100, delay: .5, gap: 120, items: [
      { label: 'River-1-Base', value: 59.9, color: C.green, fmt: v => String(v).replace('.', ',') + ' %' },
      { label: 'DeepSeek V4 Pro Base', value: 44.4, color: C.grey, fmt: v => String(v).replace('.', ',') + ' %' }] });
    bigStat(ctx, lt, { cx: CX, cy: 960, value: '+15,5 pts', color: C.green, delay: 2.2, size: 96 });
    circle(ctx, lt, { cx: 540, cy: 925, rx: 270, ry: 78, color: C.amber, delay: 3.6 });
    tooltip(ctx, lt, { x: CX, y: 1140, text: 'chiffres de River', delay: 4.6, color: C.ink });
    textFx(ctx, lt, { style: 'fade', text: 'à comparer avec prudence', x: CX, y: 1230, size: 32, color: C.grey, delay: 5.8, hold: 1.8, weight: 600, align: 'center' });
  });
  // 8. limites : derrière DeepSeek
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: 'chiffres du constructeur', cx: CX, cy: 520, color: C.amber, delay: .1 });
    table(ctx, lt, { x: 240, y: 620, cols: ['Test', 'face à DeepSeek'], rows: [['SimpleQA', 'derrière'], ['TriviaQA', 'derrière']], colW: 300, delay: .8 });
    stamp(ctx, lt, { text: 'RETARD', cx: CX, cy: 1000, color: C.red, delay: 2.8, size: 52 });
  });
  // 9. modèle de base, pas un assistant
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    flow(ctx, lt, { x: 130, y: 600, w: 240, h: 100, gap: 50, nodes: ['Base', 'Post-entraîné', 'Assistant'], delay: .1 });
    circle(ctx, lt, { cx: 250, cy: 650, rx: 160, ry: 80, color: C.amber, delay: 1.2 });
    badge(ctx, lt, { text: 'River-1-Base', cx: 250, cy: 800, color: C.amber, delay: 1.6 });
    callout(ctx, lt, { x: 150, y: 920, w: 780, text: 'pas encore post-entraîné', color: C.amber, delay: 2.0, size: 32 });
  });
  // 10. Hugging Face, licence
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'huggingface', cx: CX, cy: 600, size: 170, delay: .1 });
    codeBlock(ctx, lt, { x: 130, y: 800, w: 820, size: 28, delay: .9, lines: [
      [['riverai-org/', '#A9BCFF'], ['River-1-Base', '#ffffff']],
      [['usage commercial : ', '#8A93B8'], ['oui', '#12B76A']],
      [['dérivés : ', '#8A93B8'], ['« River » dans le nom', '#FFB020']]] });
  });
  // 9. appel à l'action
  if (t >= NARR[11][0] && t < NARR[11][1]) { const k = t - NARR[11][0], WORD = 'RIVER', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[11][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['nvidia', null], ['huggingface', null], ['ycombinator', null]])]);

