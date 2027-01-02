// Raspberry Pi : 3 projets utiles (PiAware, timelapse rpicam-still, MagicMirror²) — vidéo intemporelle, voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 57.18;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 3.7, "Ton Raspberry Pi dort dans un tiroir ? Voici trois projets utiles à lui confier.", C.blue],
  [3.7, 6.59, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [6.59, 10.97, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [10.97, 16.4, "Premier projet : suivre les avions au-dessus de chez toi, avec PiAware, le logiciel libre de FlightAware.", C.blue],
  [16.4, 21.09, "Avec une clé radio USB et une antenne, ton Pi capte les signaux des avions, et tu les vois sur une carte.", C.blue],
  [21.09, 24.73, "En échange des données partagées, FlightAware offre un compte Entreprise gratuit.", C.green],
  [24.73, 30.29, "Deuxième projet : un timelapse avec le module caméra. La commande rpicam-still a une option prévue pour ça.", C.blue],
  [30.29, 34.36, "Dans l'exemple de la doc officielle, elle prend une photo toutes les 2 secondes pendant 30 secondes.", C.amber],
  [34.36, 39.24, "Troisième projet : un miroir connecté avec MagicMirror, un logiciel libre conçu pour le Raspberry Pi.", C.blue],
  [39.24, 44.62, "C'est un écran placé derrière un miroir sans tain : l'heure, l'agenda ou la météo apparaissent à travers le verre.", C.blue],
  [44.62, 49.69, "Limite : chaque projet demande du matériel en plus, comme une antenne, un module caméra ou un écran.", C.amber],
  [49.69, 54.0, "Et vérifie les modèles compatibles : MagicMirror, par exemple, ne prend pas en charge le Pi Zéro.", C.amber],
  [54.0, 57.18, "Commente « RASPBERRY », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[6][0], NARR[8][0], NARR[10][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
const M = (s, x, y, size, col = C.ink, w = 600, al) => txt(ctx, s, x, y, size, col, { font: 'JetBrains Mono', weight: w, ls: 0, align: al });
const icon2In = (ctx, t, { name, cx, cy, size = 90, color = C.ink, delay = 0 }) => { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); };
// petit avion (triangle) orienté selon a
function plane(ctx, x, y, a, s, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s * .7, -s * .6); ctx.lineTo(-s * .35, 0); ctx.lineTo(-s * .7, s * .6); ctx.closePath(); ctx.fill(); ctx.restore(); }
// panneau arrondi (apparition)
function panel(ctx, t, { x, y, w, h, delay = 0, fill = '#fff', stroke = C.ink, r = 24 }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - q) * 24); ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.stroke(); ctx.restore(); return q; }

function scenes(t) {
  // 0. accroche : le tiroir s'ouvre, le Pi en sort, 3 projets
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    const op = ease.inout(seg(lt, .3, .9)), up = ease.out(seg(lt, .8, 1.4));
    logoTile(ctx, lt, { name: 'raspberrypi', cx: CX, cy: 630 - up * 130, size: 150, delay: .8 });
    ctx.save(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(260 + op * 0, 720, 560, 190, 22); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.roundRect(470, 800, 140, 20, 10); ctx.fill(); ctx.restore();
    [['wifi', 'avions'], ['camera', 'timelapse'], ['image', 'miroir']].forEach(([ic, s], i) => { iconIn(ctx, lt, { name: ic, cx: 250 + i * 290, cy: 1010, size: 76, color: C.blue, delay: 1.6 + i * .25 }); textFx(ctx, lt, { style: 'fade', text: s, x: 250 + i * 290, y: 1110, size: 32, color: C.ink, delay: 1.7 + i * .25, hold: 1.2, weight: 700, align: 'center' }); });
  });
  // 1. FuraxDev
  sc(t, 1, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    iconIn(ctx, lt, { name: 'chartbar', cx: CX, cy: 620, size: 100, color: C.blue, delay: .1 });
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 850, size: 130, color: C.blue, delay: .15, hold: 2.1, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 960, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 290, y: 1040, w: 500, h: 90, color: C.blue, delay: .9 });
  });
  // 2. like + abonne-toi
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1210, size: 34, color: C.grey, delay: 2.0, hold: 1.6, weight: 600, align: 'center' });
  });
  // 3. PiAware : suivre les avions
  sc(t, 3, lt => {
    ctx.translate(0, lt * 5);
    radar(ctx, lt, { cx: 330, cy: 680, r: 200, color: C.blue, delay: .1, blips: [[.5, .6], [.75, 2.4], [.3, 4.1]] });
    logoTile(ctx, lt, { name: 'raspberrypi', cx: 780, cy: 600, size: 150, delay: .6 });
    textFx(ctx, lt, { style: 'focus', text: 'PiAware', x: 780, y: 800, size: 54, color: C.ink, delay: 1.4, hold: 3.2, weight: 800, align: 'center', font: 'JetBrains Mono' });
    badge(ctx, lt, { text: 'logiciel libre', cx: 780, cy: 880, color: C.green, delay: 2.2 });
    logoTile(ctx, lt, { name: 'flightaware', cx: 250, cy: 1030, size: 110, delay: 2.6 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'par FlightAware', x: 340, y: 1048, size: 42, color: C.grey, delay: 2.8, hold: 2, weight: 700 });
  });
  // 4. antenne + clé radio → Pi → carte
  sc(t, 4, lt => {
    ctx.translate(0, lt * 5);
    flow(ctx, lt, { x: 150, y: 420, w: 230, h: 90, gap: 50, delay: .1, nodes: ['antenne', 'clé USB', 'Pi'] });
    if (panel(ctx, lt, { x: 150, y: 580, w: 780, h: 420, delay: 1.4, fill: C.mist, stroke: C.blue })) {
      ctx.save(); ctx.globalAlpha = clamp((lt - 1.4) * 2); ctx.strokeStyle = '#d9e0ff'; ctx.lineWidth = 3; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(150 + i * 130, 600); ctx.lineTo(150 + i * 130, 980); ctx.stroke(); } for (let j = 1; j < 4; j++) { ctx.beginPath(); ctx.moveTo(170, 580 + j * 105); ctx.lineTo(910, 580 + j * 105); ctx.stroke(); }
      [[220, 900, -.5, .9], [860, 680, 2.8, .7], [400, 640, .3, .8]].forEach(([x0, y0, a, v], i) => { const d = (lt - 1.6) * 60 * v; plane(ctx, x0 + Math.cos(a) * d, y0 + Math.sin(a) * d, a, 22, i === 1 ? C.amber : C.blue); });
      ctx.restore(); }
    textFx(ctx, lt, { style: 'blurWords', text: 'sur une carte', x: CX - width(ctx, 'sur une carte', 44, { weight: 800 }) / 2, y: 1100, size: 44, color: C.ink, delay: 2.6, hold: 1.5, weight: 800 });
  });
  // 5. compte Entreprise offert
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'raspberrypi', cx: 260, cy: 600, size: 140, delay: .05 });
    arrow(ctx, lt, { x0: 360, y0: 600, x1: 690, y1: 600, bend: -50, color: C.blue, delay: .4, lw: 6 });
    logoTile(ctx, lt, { name: 'flightaware', cx: 800, cy: 600, size: 140, delay: .6 });
    textFx(ctx, lt, { style: 'fade', text: 'données partagées', x: CX, y: 500, size: 30, color: C.grey, delay: .8, hold: 2, weight: 700, align: 'center' });
    iconIn(ctx, lt, { name: 'gift', cx: CX, cy: 860, size: 120, color: C.green, delay: 1.4 });
    badge(ctx, lt, { text: 'compte Entreprise gratuit', cx: CX, cy: 1040, color: C.green, delay: 1.9, size: 34 });
  });
  // 6. timelapse : module caméra + rpicam-still
  sc(t, 6, lt => {
    ctx.translate(0, lt * 5);
    iconIn(ctx, lt, { name: 'camera', cx: 250, cy: 520, size: 120, color: C.blue, delay: .1 });
    textFx(ctx, lt, { style: 'tracking', text: 'timelapse', x: 360, y: 545, size: 60, color: C.ink, delay: .4, hold: 4.2, weight: 800 });
    codeBlock(ctx, lt, { x: 110, y: 680, w: 860, delay: 2.4, size: 27, gap: 52, lines: [[['$ ', C.sky], ['rpicam-still --timeout 30000', '#e6ebff']], [['  ', '#e6ebff'], ['--timelapse 2000', '#ffb020']], [['  -o timelapse/image%04d.jpg', '#e6ebff']]] });
    tooltip(ctx, lt, { x: CX, y: 1010, text: 'exemple de la doc officielle', delay: 3.6, color: C.ink });
  });
  // 7. une photo toutes les 2 s pendant 30 s → 14 images
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    const n = Math.min(14, Math.floor(clamp((lt - .3) / 2.6) * 14) + (lt > .3 ? 1 : 0));
    for (let i = 0; i < n; i++) { const x = 140 + (i % 7) * 116, y = 450 + Math.floor(i / 7) * 130; ctx.fillStyle = i === n - 1 ? C.blue : C.mist; ctx.strokeStyle = C.blue; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, 96, 100, 12); ctx.fill(); ctx.stroke(); icon3(ctx, 'sun', x + 48, y + 50, 40, i === n - 1 ? '#fff' : C.amber, 3); }
    if (n > 0) M('image' + String(n - 1).padStart(4, '0') + '.jpg', CX, 800, 40, C.ink, 700, 'center');
    ring(ctx, 99, { cx: 330, cy: 1000, r: 76, value: (lt % 1), color: C.amber, label: '2 s' });
    bigStat(ctx, lt, { cx: 730, cy: 1030, value: 30, unit: ' s', color: C.ink, delay: .4, size: 96 });
  });
  // 8. MagicMirror : miroir connecté
  sc(t, 8, lt => {
    ctx.translate(0, lt * 5);
    if (panel(ctx, lt, { x: 330, y: 380, w: 420, h: 600, delay: .1, fill: C.deep, stroke: C.ink, r: 30 })) {
      ctx.save(); ctx.globalAlpha = clamp((lt - .4) * 2); txt(ctx, '08:30', CX, 520, 84, '#fff', { weight: 800, align: 'center', font: 'Inter Display' }); txt(ctx, 'lundi', CX, 580, 30, C.sky, { weight: 600, align: 'center' }); ctx.restore(); }
    logoTile(ctx, lt, { name: 'raspberrypi', cx: 870, cy: 880, size: 110, delay: 1.0 });
    textFx(ctx, lt, { style: 'letters', text: 'MagicMirror²', x: CX - width(ctx, 'MagicMirror²', 56, { weight: 800 }) / 2, y: 1100, size: 56, color: C.ink, delay: 1.5, hold: 2.5, weight: 800 });
    badge(ctx, lt, { text: 'logiciel libre', cx: CX, cy: 1190, color: C.green, delay: 2.3 });
  });
  // 9. écran derrière un miroir sans tain : heure, agenda, météo
  sc(t, 9, lt => {
    ctx.translate(0, lt * 5);
    panel(ctx, lt, { x: 140, y: 420, w: 150, h: 500, delay: .1, fill: C.deep, stroke: C.ink, r: 18 });
    panel(ctx, lt, { x: 340, y: 420, w: 30, h: 500, delay: .4, fill: C.mist, stroke: C.grey, r: 10 });
    textFx(ctx, lt, { style: 'fade', text: 'écran', x: 215, y: 990, size: 30, color: C.ink, delay: .4, hold: 4, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'fade', text: 'miroir sans tain', x: 355, y: 1050, size: 30, color: C.ink, delay: .7, hold: 3.7, weight: 700, align: 'center' });
    [0, 1, 2].forEach(i => arrow(ctx, lt, { x0: 300, y0: 540 + i * 130, x1: 520, y1: 540 + i * 130, bend: 0, color: C.amber, delay: 1.2 + i * .15, lw: 5 }));
    [['clock', "l'heure"], ['calendar', "l'agenda"], ['sun', 'la météo']].forEach(([ic, s], i) => { iconIn(ctx, lt, { name: ic, cx: 610, cy: 530 + i * 130, size: 70, color: C.blue, delay: 1.8 + i * .5 }); textFx(ctx, lt, { style: 'slideLeft', text: s, x: 670, y: 544 + i * 130, size: 36, color: C.ink, delay: 1.9 + i * .5, hold: 3, weight: 700 }); });
  });
  // 10. limite : matériel en plus
  sc(t, 10, lt => {
    ctx.translate(0, lt * 5);
    kanban(ctx, lt, { x: 110, y: 400, colW: 270, delay: .1, cols: [{ title: 'Avions', cards: ['antenne', 'clé radio'] }, { title: 'Timelapse', cards: ['caméra'] }, { title: 'Miroir', cards: ['écran', 'miroir'] }] });
    callout(ctx, lt, { x: 110, y: 830, w: 860, title: 'Limite', text: 'du matériel en plus à acheter', color: C.amber, delay: 2.2, size: 34 });
  });
  // 11. modèles compatibles
  sc(t, 11, lt => {
    ctx.translate(0, lt * 5);
    table(ctx, lt, { x: 150, y: 430, colW: 390, rowH: 90, delay: .1, cols: ['Modèle', 'MagicMirror²'], rows: [['Pi 2, 3, 4, 5', 'oui'], ['Pi Zéro, Pi 1', 'non']] });
    circle(ctx, lt, { cx: 540, cy: 655, rx: 420, ry: 62, color: C.red, delay: 1.6 });
    stamp(ctx, lt, { text: 'VÉRIFIE', cx: CX, cy: 960, color: C.amber, delay: 2.4, size: 48 });
  });
}
window.SFX = [[NARR[0][0] + .35, 'slide', -22], [NARR[3][0] + .5, 'radar_ping', -24], [NARR[5][0] + 1.4, 'success', -24], [NARR[7][0] + .4, 'camera', -24], [NARR[11][0] + 2.4, 'stamp', -20]];

function mainFrame(t) {
  scenes(t);
  // 12. appel à l'action
  if (t >= NARR[12][0] && t < NARR[12][1]) { const k = t - NARR[12][0], WORD = 'RASPBERRY', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['raspberrypi', null], ['flightaware', null]])]);
