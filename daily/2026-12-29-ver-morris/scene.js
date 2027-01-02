// Ver Morris : code source original retrouvé (Sebastian Garcia, Stratosphere Lab, 40C3 ; Internet Archive) — voix de secours Chatterbox (crédits Fish épuisés).
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 75.1;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 5.09, "Le code original du ver Morris, le premier ver d'Internet, vient d'être retrouvé après 38 ans.", C.blue],
  [5.09, 10.81, "Le chercheur Sebastian Garcia l'a présenté au congrès 40 C3, et l'article dépasse 170 points sur Hacker News.", C.blue],
  [10.81, 16.1, "Jusqu'ici, on n'avait qu'une version décompilée, gardée à l'université Purdue, et toutes les copies en venaient.", C.amber],
  [16.1, 20.84, "Elle était incomplète : des fonctions vidées, et les mots de passe supprimés.", C.red],
  [20.84, 26.22, "Il a écrit à plus de 30 personnes liées à l'affaire de 1988, mais aucune n'avait le code complet.", C.blue],
  [26.22, 31.37, "Finalement, une organisation dont le nom n'est pas public détenait deux bandes magnétiques, et en a partagé une copie.", C.amber],
  [31.37, 37.66, "L'archive fait environ 300 fichiers, dont six versions du ver, datées du 15 octobre au 2 novembre 1988.", C.blue],
  [37.66, 41.86, "Il y a aussi des fichiers jamais vus hors de l'enquête, et six binaires cachés dans des données masquées.", C.amber],
  [41.86, 48.48, "Des sauvegardes chiffrées avaient été cassées en 1988 à Cornell, et le mot de passe, révélé au procès, était « simple ».", C.green],
  [48.48, 54.24, "Dans une simulation de 60 000 machines, le réseau s'effondre même sans la fameuse règle du un sur sept.", C.blue],
  [54.24, 58.89, "Selon l'auteur, le vrai problème : le ver en faisait trop, et trop lentement.", C.amber],
  [58.89, 63.57, "Mais l'organisation n'est pas nommée, et la simulation est calée sur l'événement connu, sans validation indépendante.", C.amber],
  [63.57, 66.89, "Commente « BANDE », et je t'envoie la ressource en message privé.", C.blue],
  [66.89, 70.04, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [70.04, 75.1, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[2][0], NARR[6][0], NARR[9][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);

function bobine(ctx, t, cx, cy, r, color, dir = 1) { ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.rotate(t * 1.6 * dir); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.moveTo(r * .22, 0); ctx.lineTo(r * .72, 0); ctx.stroke(); } ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, 0, r * .14, 0, 7); ctx.fill(); ctx.restore(); }
function tape(ctx, lt, cx, cy, delay, color, label) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 30); bobine(ctx, lt, cx - 110, cy, 70, color, 1); bobine(ctx, lt, cx + 110, cy, 70, color, 1); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 110, cy + 70); ctx.lineTo(cx + 110, cy + 70); ctx.stroke(); if (label) txt(ctx, label, cx, cy + 140, 28, C.grey, { weight: 700, align: 'center', ls: 0 }); ctx.restore(); }
function mainFrame(t) {
  // 0. intro : deux bobines de bande qui tournent + 38 ans
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    tape(ctx, lt, CX, 560, .1, C.blue);
    bigStat(ctx, lt, { cx: CX, cy: 940, value: '38', unit: ' ans', label: 'après 1988, le code original', color: C.blue, delay: .8, size: 130 });
    badge(ctx, lt, { text: 'ver Morris', cx: CX, cy: 1180, color: C.amber, delay: 1.8 });
  });
  // 1. Garcia, congrès, Hacker News
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    lowerThird(ctx, lt, { x: 140, y: 480, text: 'Sebastian Garcia', sub: 'Stratosphere Lab · congrès 40C3', delay: .1 });
    logoTile(ctx, lt, { name: 'ycombinator', cx: CX, cy: 860, size: 150, delay: 1.4 });
    counter(ctx, lt, { to: 178, x: CX + 120, y: 1080, size: 90, color: C.blue, suffix: ' pts', delay: 1.9, dur: 1.2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'Hacker News', x: CX - 150, y: 1080, size: 40, color: C.grey, delay: 1.7, hold: 1.2, weight: 700, align: 'center' });
  });
  // 2. version décompilée de Purdue
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 120, y: 560, w: 840, h: 420, url: 'cerias.purdue.edu', delay: .1, draw: (xx, yy, ww, hh) => { txt(ctx, 'worm.c', xx + 40, yy + 80, 40, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); textFx(ctx, lt, { style: 'fade', text: 'version décompilée', x: xx + 40, y: yy + 150, size: 32, color: C.grey, delay: 1.2, hold: 1.4, weight: 700 }); } });
    badge(ctx, lt, { text: 'toutes les copies en viennent', cx: CX, cy: 1120, color: C.amber, delay: 1.8 });
  });
  // 3. incomplète
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    codeBlock(ctx, lt, { x: 140, y: 520, w: 800, size: 28, gap: 70, delay: .1, lines: [[['// crypt()', '#8a93b8']], [['   fonction vidée', '#ffb020']], [['// mots de passe', '#8a93b8']], [['   supprimés', '#ff3b4e']]] });
    stamp(ctx, lt, { text: 'INCOMPLET', cx: CX, cy: 1000, color: C.red, delay: 1.8, rot: -.08, size: 44 });
    textFx(ctx, lt, { style: 'focus', text: 'version censurée', x: CX, y: 1120, size: 34, color: C.grey, delay: 2.4, hold: 1.2, weight: 700, align: 'center' });
  });
  // 4. écrit à 30+ personnes
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    counter(ctx, lt, { to: 30, x: CX - 75, y: 570, size: 100, color: C.blue, suffix: '+', delay: .1, dur: 1 });
    textFx(ctx, lt, { style: 'tracking', text: 'personnes contactées', x: CX, y: 630, size: 36, color: C.grey, delay: .5, hold: 1.4, weight: 700, align: 'center' });
    chat(ctx, lt, { x: 140, y: 700, w: 800, delay: .9, msgs: [{ text: 'Tu as le code du ver ?', me: true }, { text: 'Ma bande est illisible', me: false }, { text: 'Je n\'ai que des dumps', me: false }] });
  });
  // 5. deux bandes
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    tape(ctx, lt, 300, 560, .1, C.blue, 'bande 9 pistes');
    tape(ctx, lt, 780, 560, .4, C.grey, 'cartouche 8 mm');
    badge(ctx, lt, { text: 'organisation non nommée', cx: CX, cy: 860, color: C.amber, delay: 1.2 });
    iconIn(ctx, lt, { name: 'download', cx: CX, cy: 1040, size: 110, color: C.blue, delay: 2.0 });
    textFx(ctx, lt, { style: 'wipe', text: 'copie partagée par lien', x: CX, y: 1180, size: 34, color: C.grey, delay: 2.4, hold: 1.0, weight: 700, align: 'center' });
  });
  // 6. archive : 300 fichiers, 6 versions
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'internetarchive', cx: CX, cy: 560, size: 150, delay: .1 });
    bigStat(ctx, lt, { cx: CX, cy: 860, value: '≈ 300', unit: ' fichiers', label: 'dans l\'archive', color: C.blue, delay: .7, size: 100 });
    calendar(ctx, lt, { x: 220, y: 1000, month: 'OCT.', day: 15, w: 200, color: C.blue, delay: 1.5 });
    calendar(ctx, lt, { x: 660, y: 1000, month: 'NOV.', day: 2, w: 200, color: C.red, delay: 1.8 });
    arrow(ctx, lt, { x0: 440, y0: 1100, x1: 640, y1: 1100, bend: -30, color: C.grey, delay: 2.1 });
  });
  // 7. fichiers jamais vus + binaires cachés
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'blur', text: 'Makefile · mkwds.c · zs.c', x: CX, y: 540, size: 40, color: C.ink, delay: .1, hold: 1.6, weight: 800, align: 'center', font: 'JetBrains Mono' });
    badge(ctx, lt, { text: 'jamais vus hors de l\'enquête', cx: CX, cy: 620, color: C.amber, delay: .9 });
    codeBlock(ctx, lt, { x: 140, y: 740, w: 800, size: 28, gap: 62, delay: 1.5, lines: [[['3f a9 c1 07 e2 5b 90 4d', '#a9bcff']], [['b8 12 6e f4 21 d7 0a 93', '#a9bcff']], [['5c e0 37 8a 4f b1 dc 26', '#a9bcff']]] });
    scan(ctx, lt, { x: 140, y: 740, w: 800, h: 236, color: C.blue, delay: 1.9 });
    tooltip(ctx, lt, { x: 420, y: 1090, text: '6 binaires cachés (XOR)', delay: 2.3, color: C.blue });
    badge(ctx, lt, { text: 'illustration', cx: 800, cy: 1200, color: C.grey, delay: 2.3, size: 24 });
  });
  // 8. mot de passe « simple »
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 140, y: 520, w: 800, h: 240, title: 'sauvegarde chiffrée', delay: .1, draw: (xx, yy) => { typing(ctx, lt, { text: 'simple', x: xx + 40, y: yy + 90, size: 44, color: C.ink, delay: 1.0, cps: 6, prompt: 'mot de passe : ' }); } });
    calendar(ctx, lt, { x: 140, y: 860, month: 'JANV', day: 1990, w: 250, color: C.amber, delay: 1.2 });
    stamp(ctx, lt, { text: 'RÉVÉLÉ AU PROCÈS', cx: 700, cy: 1000, color: C.green, delay: 2.2, rot: -.08, size: 36 });
  });
  // 9. simulation 60 000 machines
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    network(ctx, lt, { cx: CX, cy: 660, r: 170, n: 9, delay: .1, alertAt: 1.6 });
    counter(ctx, lt, { to: 60, x: CX - 160, y: 1000, size: 90, color: C.blue, suffix: ' 000', delay: .6, dur: 1.4 });
    textFx(ctx, lt, { style: 'slideDown', text: 'machines simulées', x: CX, y: 1060, size: 34, color: C.grey, delay: 1.2, hold: 1.4, weight: 700, align: 'center' });
    slider(ctx, lt, { x: 240, y: 1160, w: 600, value: 0, delay: 2.0, color: C.amber, label: 'règle du 1 sur 7 : 0' });
  });
  // 10. trop de choses, trop lentement
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'hourglass', cx: CX, cy: 520, size: 130, color: C.amber, delay: 0 });
    slider(ctx, lt, { x: 240, y: 760, w: 600, value: .9, delay: .15, color: C.red, label: 'tâches du ver' });
    slider(ctx, lt, { x: 240, y: 930, w: 600, value: .2, delay: .5, color: C.blue, label: 'vitesse' });
    callout(ctx, lt, { x: 140, y: 1050, w: 800, title: 'Selon l\'auteur', text: 'trop de choses, trop lentement', color: C.amber, delay: 1.9, size: 30 });
  });
  // 11. limites
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'info', cx: CX, cy: 500, size: 120, color: C.amber, delay: .1 });
    checklist(ctx, lt, { x: 170, y: 700, delay: .5, gap: 110, items: ['organisation non nommée', 'simulation calée sur 1988', 'pas de validation indépendante'] });
    stamp(ctx, lt, { text: 'À NUANCER', cx: CX, cy: 1180, color: C.amber, delay: 2.6, rot: -.08, size: 44 });
  });
  // 9. appel à l'action
  if (t >= NARR[12][0] && t < NARR[12][1]) { const k = t - NARR[12][0], WORD = 'BANDE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'B', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[12][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[13][0] - .3, NARR[13][0])); if (f > 0 && f < 1 || (t >= NARR[13][0] - .3 && t < NARR[13][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 13, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 14, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['internetarchive', null], ['ycombinator', null]])]);
