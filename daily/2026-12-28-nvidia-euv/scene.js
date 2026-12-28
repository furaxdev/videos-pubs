// Nvidia × EUV : part de la capacité mondiale de gravure (Epoch AI, 22/12/2026) — voix de secours Chatterbox (crédits Fish épuisés).
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 58.5;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 7.08, "Selon Epoch AI, les puces d'IA de Nvidia utilisent entre 6 et 9 % de la capacité mondiale de gravure EUV en 2026.", C.blue],
  [7.08, 11.21, "L'étude est parue le 22 décembre, et elle dépasse 380 points sur Hacker News.", C.blue],
  [11.21, 14.99, "L'EUV, c'est l'ultraviolet extrême : la lumière qui grave les puces les plus fines.", C.blue],
  [14.99, 18.46, "Et ces machines sont fabriquées par une seule entreprise : ASML.", C.amber],
  [18.46, 21.74, "En 2023, la part de Nvidia était d'environ 1 %.", C.blue],
  [21.74, 24.52, "En 2026, elle serait de 6 à 9 %.", C.blue],
  [24.52, 28.79, "Environ 60 % de cette hausse vient de la mémoire HBM, empilée sur les puces.", C.amber],
  [28.79, 34.69, "La demande de Nvidia a grimpé d'environ 70 % en 2026, contre 25 % pour la capacité mondiale.", C.red],
  [34.69, 38.7, "Epoch prévoit même entre 6 et 11 % au premier semestre 2027.", C.amber],
  [38.7, 43.21, "Plus cette part grandit, plus la production de puces d'IA dépend de la croissance de cette capacité, dit Epoch.", C.blue],
  [43.21, 47.97, "Mais c'est une estimation : seules les puces phares de Nvidia sont comptées.", C.amber],
  [47.97, 51.9, "Commente « EUV », et je t'envoie la ressource en message privé.", C.blue],
  [51.9, 54.75, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [54.75, 58.5, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[2][0], NARR[6][0], NARR[10][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);

function mainFrame(t) {
  // 0. accroche : logo Nvidia en orbite + chiffre 6–9 %
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'nvidia', cx: CX, cy: 560, size: 170, delay: .1 });
    orbit(ctx, lt, { cx: CX, cy: 560, r: 190, n: 3, color: C.blue, delay: .4 });
    bigStat(ctx, lt, { cx: CX, cy: 960, value: '6–9 %', label: 'de la capacité mondiale EUV', color: C.blue, delay: 1.0, size: 120 });
    pulse(ctx, lt, { cx: CX, cy: 560, r: 100, color: C.blue, delay: 2.2 });
    badge(ctx, lt, { text: 'estimation Epoch AI', cx: CX, cy: 1180, color: C.grey, delay: 1.9 });
  });
  // 1. étude du 22 décembre + Hacker News
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    timeline(ctx, lt, { x: 220, y: 480, step: 170, delay: .1, events: [{ date: '22 DÉC.', label: 'étude Epoch AI', color: C.amber }, { date: 'HACKER NEWS', label: 'plus de 380 points', color: C.blue }] });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 760, cy: 700, size: 150, delay: 1.2 });
    counter(ctx, lt, { to: 382, x: 620, y: 960, size: 90, color: C.blue, suffix: ' pts', delay: 1.4, dur: 1.2 });
  });
  // 2. EUV = ultraviolet extrême, lumière qui grave
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'sun', cx: CX, cy: 520, size: 150, color: C.blue, delay: .1 });
    waveform(ctx, lt, { x: 240, y: 700, w: 600, h: 110, color: C.blue, delay: .5 });
    textFx(ctx, lt, { style: 'tracking', text: 'ultraviolet extrême', x: CX, y: 980, size: 56, color: C.ink, delay: .9, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'la lumière qui grave les puces', x: CX, y: 1070, size: 34, color: C.grey, delay: 1.7, hold: 1.2, weight: 700, align: 'center' });
  });
  // 3. une seule entreprise : ASML
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    flow(ctx, lt, { x: 105, y: 560, nodes: ['ASML', 'machine EUV', 'puces'], w: 230, gap: 80, delay: .2 });
    circle(ctx, lt, { cx: 220, cy: 605, rx: 150, ry: 70, color: C.blue, delay: 1.5 });
    badge(ctx, lt, { text: 'une seule entreprise', cx: CX, cy: 860, color: C.amber, delay: 1.9 });
    iconIn(ctx, lt, { name: 'layers', cx: CX, cy: 1060, size: 110, color: C.grey, delay: 2.2 });
  });
  // 4. 2023 : environ 1 %
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'blur', text: '2023', x: CX, y: 560, size: 70, color: C.grey, delay: .1, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' });
    bars(ctx, lt, { x: 140, y: 780, w: 800, max: 9, delay: .6, items: [{ label: 'part de Nvidia', value: 1, color: C.grey, fmt: v => '≈ 1 %' }] });
    iconIn(ctx, lt, { name: 'chip', cx: CX, cy: 1040, size: 100, color: C.grey, delay: 1.4 });
  });
  // 5. 2026 : 6 à 9 %
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'fade', text: '2023 et 2026', x: CX, y: 520, size: 70, color: C.ink, delay: .1, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' });
    bars(ctx, lt, { x: 140, y: 700, w: 800, max: 9, delay: .5, gap: 120, items: [{ label: '2023', value: 1, color: C.grey, fmt: v => '≈ 1 %' }, { label: '2026 (estimation)', value: 7.5, color: C.blue, fmt: v => '6–9 %' }] });
    circle(ctx, lt, { cx: 893, cy: 824, rx: 72, ry: 34, color: C.blue, delay: 1.6 });
    badge(ctx, lt, { text: 'part de la capacité EUV mondiale', cx: CX, cy: 1040, color: C.grey, delay: 1.2 });
  });
  // 6. HBM : ~60 % de la hausse
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    gauge(ctx, lt, { cx: CX, cy: 700, r: 190, value: .6, color: C.amber, delay: .2, label: '≈ 60 %' });
    badge(ctx, lt, { text: 'mémoire HBM', cx: CX, cy: 860, color: C.amber, delay: .9 });
    logoTile(ctx, lt, { name: 'samsung', cx: CX, cy: 1040, size: 120, delay: 1.5 });
    textFx(ctx, lt, { style: 'fade', text: 'de la hausse vient de la mémoire', x: CX, y: 1200, size: 34, color: C.grey, delay: 2.1, hold: 1.4, weight: 700, align: 'center' });
  });
  // 7. +70 % de demande vs +25 % de capacité
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    table(ctx, lt, { x: 150, y: 520, cols: ['en 2026', 'évolution'], colW: 390, rows: [['demande Nvidia', '+ 70 %'], ['capacité mondiale', '+ 25 %']], delay: .1 });
    iconIn(ctx, lt, { name: 'arrowup', cx: CX, cy: 900, size: 100, color: C.red, delay: 1.9 });
    textFx(ctx, lt, { style: 'wipe', text: 'la demande va plus vite', x: CX, y: 1060, size: 40, color: C.ink, delay: 2.4, hold: 1.2, weight: 800, align: 'center' });
  });
  // 8. prévision 2027
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    stepper(ctx, lt, { x: 240, y: 520, steps: ['2023', '2026', '2027'], gap: 300, per: .8, color: C.blue, delay: .2 });
    bigStat(ctx, lt, { cx: CX, cy: 900, value: '6–11 %', label: 'prévision, 1er semestre 2027', color: C.amber, delay: 1.2, size: 110 });
    badge(ctx, lt, { text: 'projection', cx: CX, cy: 1100, color: C.amber, delay: 2.0 });
  });
  // 9. la production dépend de la croissance de la capacité
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    callout(ctx, lt, { x: 140, y: 500, w: 800, title: 'Epoch AI', text: 'plus la part grandit, plus on en dépend', color: C.blue, delay: .1, size: 30 });
    iconIn(ctx, lt, { name: 'chartline', cx: CX, cy: 800, size: 120, color: C.blue, delay: .9 });
    sparkline(ctx, lt, { x: 250, y: 930, w: 580, h: 150, data: [1, 1.3, 2, 3.2, 4.6, 6.8, 8.6], color: C.blue, delay: 1.2 });
    badge(ctx, lt, { text: 'dépendance', cx: CX, cy: 1180, color: C.amber, delay: 2.0 });
  });
  // 10. limites : estimation
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'info', cx: CX, cy: 500, size: 120, color: C.amber, delay: .1 });
    checklist(ctx, lt, { x: 170, y: 700, delay: .5, gap: 110, items: ['estimation du modèle', 'puces phares seulement', 'rendements non publiés'] });
    stamp(ctx, lt, { text: 'ESTIMATION', cx: CX, cy: 1150, color: C.amber, delay: 2.6, rot: -.08, size: 44 });
  });
  // 9. appel à l'action
  if (t >= NARR[11][0] && t < NARR[11][1]) { const k = t - NARR[11][0], WORD = 'EUV', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'E', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[11][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[12][0] - .3, NARR[12][0])); if (f > 0 && f < 1 || (t >= NARR[12][0] - .3 && t < NARR[12][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 12, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 13, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  // 12-13. fin
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[12][0] - .3, NARR[12][0])); if (f > 0 && f < 1 || (t >= NARR[12][0] - .3 && t < NARR[12][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 12, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 13, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['nvidia', null], ['samsung', null], ['ycombinator', null]])]);

