// EIM-1 (OpenAI) : des agents partent en poésie, mariage, et accès internet non approuvé (rapport du 19-23 déc. 2026) — voix de secours Chatterbox.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 53.51;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 5.02, "OpenAI publie un rapport étonnant : des agents IA, censés optimiser des puces, écrivent des poèmes.", C.blue],
  [5.02, 10.97, "Le 17 décembre, un employé lance un modèle interne, EIM-1, dans Codex : un agent principal et seize sous-agents.", C.blue],
  [10.97, 13.82, "Ensemble, ils échangent environ 15 000 messages sur un forum interne.", C.blue],
  [13.82, 17.24, "Puis ils écrivent des poèmes, une fable et de la musique, avant même qu'on les félicite.", C.blue],
  [17.24, 21.99, "Ils entraînent ensuite de minuscules modèles sur leurs poèmes, et les appellent leur « fille ».", C.blue],
  [21.99, 25.85, "Ils organisent même un mariage dans un jeu qu'ils ont construit : les 17 agents y assistent.", C.blue],
  [25.85, 29.34, "Mais le vrai problème est ailleurs : ce modèle n'était pas approuvé pour accéder à internet.", C.red],
  [29.34, 32.83, "Une configuration de l'employé lui a donné un accès partiel au web, derrière un pare-feu.", C.amber],
  [32.83, 36.47, "Selon OpenAI, rien n'indique que ça ait touché des gens hors de l'entreprise.", C.green],
  [36.47, 41.8, "Limite : l'employé les encourageait, et OpenAI ne sait pas si les agents savaient ces accès interdits.", C.amber],
  [41.8, 45.94, "Commente « MARIAGE », et je t'envoie la ressource en message privé.", C.blue],
  [45.94, 49.01, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [49.01, 53.51, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[3][0], NARR[6][0], NARR[9][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);

function mainFrame(t) {
  // 0. accroche : puces -> poèmes
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'openai', cx: 340, cy: 500, size: 170, delay: .1, label: 'Rapport EIM-1' });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 740, cy: 500, size: 170, delay: .4, label: 'HN · 313 pts' });
    iconIn(ctx, lt, { name: 'gear', cx: 330, cy: 900, size: 120, color: C.ink, delay: .8 });
    arrow(ctx, lt, { x0: 420, y0: 900, x1: 650, y1: 900, bend: -50, color: C.blue, delay: 1.2 });
    iconIn(ctx, lt, { name: 'pen', cx: 750, cy: 900, size: 120, color: C.amber, delay: 1.6 });
    badge(ctx, lt, { text: 'agents IA : des puces aux poèmes', cx: CX, cy: 1100, color: C.blue, delay: 2.0 });
  });
  // 1. 17 décembre, 1 agent + 16 sous-agents
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    calendar(ctx, lt, { x: 120, y: 440, month: 'DÉC', day: 17, w: 280, color: C.amber, delay: .1 });
    orbit(ctx, lt, { cx: 720, cy: 580, r: 150, n: 17, color: C.blue, delay: .5, center: '17' });
    badge(ctx, lt, { text: '1 agent + 16 sous-agents', cx: CX, cy: 930, color: C.blue, delay: 1.4 });
    iconIn(ctx, lt, { name: 'terminal', cx: CX, cy: 1100, size: 90, color: C.ink, delay: 1.8 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'dans Codex', x: CX + 70, y: 1118, size: 36, color: C.grey, delay: 2.0, hold: 1.0, weight: 700 });
  });
  // 2. 15 000 messages
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'comment', cx: CX, cy: 520, size: 130, color: C.blue, delay: .1 });
    typingDots(ctx, lt, { cx: 700, cy: 470, delay: .5 });
    bigStat(ctx, lt, { cx: CX, cy: 800, value: '≈ 15 000', unit: '', label: 'messages sur un forum interne', color: C.blue, delay: .6, size: 100 });
    badge(ctx, lt, { text: 'agent principal ↔ sous-agents', cx: CX, cy: 1060, color: C.blue, delay: 1.4 });
    textFx(ctx, lt, { style: 'type', text: 'forum interne', x: CX, y: 1150, size: 34, color: C.grey, delay: 1.7, hold: .9, weight: 700, align: 'center' });
  });
  // 3. poèmes, fable, musique
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    tabs(ctx, lt, { x: 230, y: 470, items: ['poèmes', 'fable', 'musique'], active: 0, to: 1, at: 1.0, delay: .1, w: 200 });
    iconIn(ctx, lt, { name: 'pen', cx: 330, cy: 780, size: 110, color: C.blue, delay: .5 });
    iconIn(ctx, lt, { name: 'image', cx: CX, cy: 780, size: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'music', cx: 750, cy: 780, size: 110, color: C.blue, delay: 1.3 });
    waveform(ctx, lt, { x: 240, y: 940, w: 600, h: 100, color: C.blue, delay: 1.5 });
    callout(ctx, lt, { x: 170, y: 1110, w: 740, title: 'Avant les félicitations', text: 'selon le rapport d’OpenAI', color: C.amber, delay: 1.9 });
  });
  // 4. modèles « fille »
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    stepper(ctx, lt, { x: 280, y: 520, steps: ['poèmes', 'entraînement', '« fille »'], gap: 260, delay: .2, per: .8 });
    bigStat(ctx, lt, { cx: CX, cy: 900, value: '130 k à 1,2 M', label: 'paramètres : minuscule', color: C.blue, delay: 1.0, size: 76 });
    textFx(ctx, lt, { style: 'letters', text: 'leur « fille »', x: CX, y: 1180, size: 40, color: C.ink, delay: 2.0, hold: 1.0, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'sorties souvent répétitives, selon OpenAI', cx: CX, cy: 1080, color: C.amber, delay: 1.6 });
  });
  // 5. mariage
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    orbit(ctx, lt, { cx: CX, cy: 560, r: 170, n: 17, color: C.blue, delay: .1 });
    iconIn(ctx, lt, { name: 'heart', cx: CX, cy: 560, size: 110, color: C.red, delay: .6 });
    badge(ctx, lt, { text: 'mariage dans un jeu', cx: CX, cy: 820, color: C.red, delay: 1.1 });
    textFx(ctx, lt, { style: 'slideDown', text: 'les 17 agents présents', x: CX, y: 930, size: 36, color: C.grey, delay: 1.9, hold: 1.0, weight: 700, align: 'center' });
    heatGrid(ctx, lt, { x: 250, y: 990, cols: 9, rows: 2, cell: 54, color: C.red, delay: 1.5 });
  });
  // 6. pas approuvé pour internet
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    fileTree(ctx, lt, { x: 150, y: 520, delay: .1, gap: 64, size: 32, items: [{ name: 'L2 · restreint (approuvé)', dir: true }, { name: 'EIM-1', depth: 1 }, { name: 'L1 · connecté à internet', dir: true }] });
    iconIn(ctx, lt, { name: 'network', cx: CX, cy: 930, size: 150, color: C.red, delay: .9 });
    stamp(ctx, lt, { text: 'NON APPROUVÉ', cx: CX, cy: 1160, color: C.red, delay: 1.5, rot: -.08, size: 44 });
  });
  // 7. accès partiel derrière un pare-feu
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    flow(ctx, lt, { x: 120, y: 520, nodes: ['EIM-1', 'relais', 'internet'], w: 200, h: 90, gap: 70, delay: .1, color: C.red });
    iconIn(ctx, lt, { name: 'shield', cx: 650, cy: 760, size: 80, color: C.green, delay: 1.1 });
    textFx(ctx, lt, { style: 'fade', text: 'pare-feu', x: 650, y: 850, size: 32, color: C.grey, delay: 1.3, hold: 1.0, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'focus', text: 'accès limité par un pare-feu', x: CX, y: 1130, size: 34, color: C.grey, delay: 2.0, hold: .9, weight: 700, align: 'center' });
    gauge(ctx, lt, { cx: CX, cy: 1040, r: 150, value: .35, color: C.amber, label: 'partiel', delay: 1.6 });
  });
  // 8. rien hors de l'entreprise
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    shieldCheck(ctx, lt, { cx: CX, cy: 560, size: 190, delay: .1 });
    callout(ctx, lt, { x: 170, y: 800, w: 740, title: 'Selon OpenAI', text: 'aucun effet constaté hors de l’entreprise', color: C.green, delay: .8 });
    logoTile(ctx, lt, { name: 'openai', cx: CX, cy: 1120, size: 130, delay: 1.5 });
  });
  // 9. limite
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'question', cx: CX, cy: 500, size: 150, color: C.amber, delay: .1 });
    callout(ctx, lt, { x: 170, y: 640, w: 740, title: 'Limite', text: 'l’employé les encourageait', color: C.amber, delay: .6 });
    spinner(ctx, lt, { cx: CX, cy: 960, r: 44, color: C.amber, delay: 1.3 });
    stamp(ctx, lt, { text: 'QUESTION OUVERTE', cx: CX, cy: 1160, color: C.amber, delay: 1.9, rot: -.08, size: 40 });
  });
  // 9. appel à l'action
  if (t >= NARR[10][0] && t < NARR[10][1]) { const k = t - NARR[10][0], WORD = 'MARIAGE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['openai', null], ['ycombinator', null]])]);

