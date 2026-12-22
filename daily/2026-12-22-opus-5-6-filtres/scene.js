// Opus 5.6 / Sonnet 5.6 : filtres de sécurité qui bloquent aussi des recherches légitimes (21 déc. 2026) — voix de secours Chatterbox.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 48.7;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 4.93, "Claude Opus 5.6 est sorti hier, et ses nouveaux filtres de sécurité font déjà polémique sur Hacker News.", C.blue],
  [4.93, 8.63, "Anthropic l'a publié le 21 décembre, avec Sonnet 5.6, aux mêmes prix qu'avant.", C.blue],
  [8.63, 12.02, "Nouveauté : quand un filtre se déclenche, ta demande part vers un modèle plus ancien.", C.amber],
  [12.02, 16.13, "Ça vise la cryptographie, la théorie des nombres, et certains travaux de biologie.", C.red],
  [16.13, 19.18, "Et, pour Opus seulement, la recherche sur le pré-entraînement des modèles.", C.red],
  [19.18, 22.98, "Un post à 360 points sur Hacker News dénonce un blocage en théorie des nombres.", C.amber],
  [22.98, 26.12, "Un autre dit qu'un simple arbre généalogique déclenche aussi le filtre.", C.amber],
  [26.12, 30.23, "Anthropic admet que ça peut bloquer du travail utile, et promet de réduire les faux positifs.", C.amber],
  [30.23, 34.63, "Selon l'entreprise, cyber et biologie touchent moins de 0,5 % des sessions.", C.blue],
  [34.63, 37.64, "Mais ce chiffre vient d'Anthropic, et je n'ai pas trouvé de mesure indépendante.", C.amber],
  [37.64, 41.69, "Commente « FILTRE », et je t'envoie la ressource en message privé.", C.blue],
  [41.69, 44.4, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [44.4, 48.73, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[2][0], NARR[5][0], NARR[8][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);

function mainFrame(t) {
  // 0. accroche : logo Anthropic + version + polémique HN
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 520, size: 210, delay: .1, label: 'Opus 5.6' });
    badge(ctx, lt, { text: 'nouveaux filtres de sécurité', cx: CX, cy: 780, color: C.red, delay: .8 });
    iconIn(ctx, lt, { name: 'flame', cx: CX, cy: 960, size: 100, color: C.amber, delay: 1.3 });
    badge(ctx, lt, { text: 'polémique sur Hacker News', cx: CX, cy: 1140, color: C.amber, delay: 1.6 });
    pulse(ctx, lt, { cx: CX, cy: 960, r: 50, color: C.amber, delay: 1.8 });
  });
  // 1. sortie + prix
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    versus(ctx, lt, { a: { logo: 'anthropic', label: 'Opus 5.6', value: '4 $ / 20 $' }, b: { logo: 'anthropic', label: 'Sonnet 5.6', value: '2 $ / 10 $' }, cy: 620, delay: .1 });
    badge(ctx, lt, { text: 'sortis le 21 décembre', cx: CX, cy: 1000, color: C.amber, delay: 1.3 });
    textFx(ctx, lt, { style: 'fade', text: 'prix par million de tokens, inchangés', x: CX, y: 1130, size: 34, color: C.grey, delay: 1.8, hold: 1.0, weight: 700, align: 'center' });
  });
  // 2. un filtre se déclenche → modèle plus ancien
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    chat(ctx, lt, { x: 120, y: 480, delay: .1, msgs: [{ text: 'Démontre ce lemme.', me: true }, { text: 'Redirigé vers un modèle plus ancien', me: false }] });
    iconIn(ctx, lt, { name: 'shieldcheck', cx: 330, cy: 1000, size: 110, color: C.amber, delay: 1.4 });
    toggle(ctx, lt, { cx: 540, cy: 1000, at: 1.8, delay: 1.4, color: C.amber });
    textFx(ctx, lt, { style: 'slideLeft', text: 'filtre', x: 640, y: 1018, size: 40, color: C.ink, delay: 1.6, hold: 1.2, weight: 700 });
  });
  // 3. domaines visés
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    radar(ctx, lt, { cx: CX, cy: 640, r: 210, color: C.red, delay: .1 });
    badge(ctx, lt, { text: 'cryptographie', cx: 340, cy: 960, color: C.red, delay: .8 });
    badge(ctx, lt, { text: 'théorie des nombres', cx: 740, cy: 960, color: C.red, delay: 1.2 });
    badge(ctx, lt, { text: 'biologie', cx: CX, cy: 1060, color: C.red, delay: 1.6 });
    textFx(ctx, lt, { style: 'tracking', text: 'selon Anthropic', x: CX, y: 1190, size: 34, color: C.grey, delay: 2.0, hold: 0.9, weight: 700, align: 'center' });
  });
  // 4. pré-entraînement (Opus seulement)
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    codeBlock(ctx, lt, { x: 140, y: 520, w: 800, delay: .1, lines: ['pré-entraînement', '  données · tokenizers', '  architectures · optimiseurs'] });
    badge(ctx, lt, { text: 'Opus 5.6 seulement', cx: CX, cy: 930, color: C.red, delay: 1.2 });
    arrow(ctx, lt, { x0: 760, y0: 1040, x1: 600, y1: 960, bend: 40, color: C.red, delay: 1.7 });
    textFx(ctx, lt, { style: 'focus', text: 'redirigé vers Opus 5.5', x: CX, y: 1160, size: 36, color: C.grey, delay: 2.0, hold: 0.9, weight: 700, align: 'center' });
  });
  // 5. post HN théorie des nombres
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    quote(ctx, lt, { x: 140, y: 440, w: 800, text: 'Opus 5.6 blocks any research in number theory and algebraic geometry', author: 'titre du post · Hacker News', delay: .1, size: 40 });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 330, cy: 1060, size: 150, delay: 1.2 });
    bigStat(ctx, lt, { cx: 700, cy: 1090, value: 360, unit: ' pts', label: 'sur Hacker News', color: C.amber, delay: 1.5, size: 80 });
  });
  // 6. arbre généalogique
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    network(ctx, lt, { cx: CX, cy: 640, r: 190, n: 7, delay: .1, alertAt: 1.6 });
    textFx(ctx, lt, { style: 'slideDown', text: 'arbre généalogique', x: CX, y: 1010, size: 40, color: C.ink, delay: .9, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' });
    callout(ctx, lt, { x: 170, y: 1090, w: 740, title: 'Selon son auteur', text: 'le filtre se déclenche aussi', color: C.amber, delay: 1.7 });
  });
  // 7. Anthropic admet
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 500, size: 170, delay: .1 });
    callout(ctx, lt, { x: 170, y: 680, w: 740, title: 'Anthropic reconnaît', text: 'du travail utile peut être bloqué', color: C.amber, delay: .7 });
    sparkline(ctx, lt, { x: 270, y: 960, w: 540, h: 150, data: [9, 8, 8.5, 6, 5, 3.5, 2], color: C.green, delay: 1.5 });
    tooltip(ctx, lt, { x: CX, y: 1200, text: 'objectif annoncé : moins de faux positifs', delay: 2.0, color: C.grey, size: 26 });
  });
  // 8. moins de 0,5 %
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    donut(ctx, lt, { cx: CX, cy: 600, r: 170, parts: [{ v: 0.5, color: C.red }, { v: 99.5, color: C.mist }], delay: .1 });
    bigStat(ctx, lt, { cx: CX, cy: 600, value: '< 0,5', unit: ' %', color: C.red, delay: .5, size: 80 });
    badge(ctx, lt, { text: 'des sessions : cyber et biologie', cx: CX, cy: 920, color: C.ink, delay: 1.2 });
    textFx(ctx, lt, { style: 'fade', text: 'chiffre annoncé par l’entreprise', x: CX, y: 1040, size: 34, color: C.grey, delay: 1.8, hold: 1.0, weight: 700, align: 'center' });
  });
  // 9. limite
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'question', cx: CX, cy: 520, size: 150, color: C.amber, delay: .1 });
    callout(ctx, lt, { x: 170, y: 660, w: 740, title: 'Limite', text: 'chiffre fourni par Anthropic elle-même', color: C.amber, delay: .6 });
    stamp(ctx, lt, { text: 'PAS DE MESURE INDÉPENDANTE', cx: CX, cy: 1060, color: C.amber, delay: 1.5, rot: -.08, size: 36 });
  });
  // 9. appel à l'action
  if (t >= NARR[10][0] && t < NARR[10][1]) { const k = t - NARR[10][0], WORD = 'FILTRE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[10][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[11][0] - .3, NARR[11][0])); if (f > 0 && f < 1 || (t >= NARR[11][0] - .3 && t < NARR[11][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 11, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 12, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['anthropic', null], ['ycombinator', null]])]);

