// Freenet 1.0 (annoncée le 25/12/2026) — voix de secours Chatterbox (crédits Fish épuisés).
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 53.97;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 5.11, "Freenet, un réseau qui veut remplacer le web, vient de sortir en version 1.0.", C.blue],
  [5.11, 8.24, "Son fondateur l'a annoncée hier, et le billet dépasse 900 points sur Hacker News.", C.blue],
  [8.24, 12.14, "L'idée : des applications qui tournent sans aucun serveur.", C.blue],
  [12.14, 17.04, "Chaque personne qui lance un nœud prête un peu de bande passante, de stockage et de calcul.", C.blue],
  [17.04, 20.52, "Et plus une application est utilisée, plus il y a de machines pour la servir.", C.green],
  [20.52, 24.46, "Le réseau tourne depuis un an, et l'annuaire Atlas liste plus de 180 applications.", C.blue],
  [24.46, 28.57, "Par exemple River, une messagerie de groupe, ou FreeChess, pour jouer aux échecs.", C.blue],
  [28.57, 32.14, "La version 1.0 promet que les applications déjà publiées resteront compatibles.", C.green],
  [32.14, 35.67, "Mais le projet l'admet : à bien des égards, Freenet reste expérimental.", C.amber],
  [35.67, 39.36, "Le code est en Rust, sous licence A G P L, et le projet existe depuis 2001.", C.blue],
  [39.36, 43.78, "Pour l'essayer : une passerelle dans ton navigateur, ou ton propre nœud.", C.blue],
  [43.78, 47.14, "Commente « FREENET », et je t'envoie la ressource en message privé.", C.blue],
  [47.14, 49.73, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [49.73, 53.97, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[2][0], NARR[5][0], NARR[9][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);

function mainFrame(t) {
  // 0. accroche : des serveurs barrés → Freenet 1.0
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    [300, 540, 780].forEach((x, i) => { iconIn(ctx, lt, { name: 'server', cx: x, cy: 480, size: 120, color: C.grey, delay: .1 + i * .12 });
      strike(ctx, lt, { x: x - 62, y: 520, w: 124, size: 60, delay: 1.0 + i * .15 }); });
    logoTile(ctx, lt, { name: 'freenet', cx: CX, cy: 860, size: 190, delay: 1.5 });
    pulse(ctx, lt, { cx: CX, cy: 860, r: 120, color: C.blue, delay: 2.1 });
    stamp(ctx, lt, { text: 'VERSION 1.0', cx: CX, cy: 1160, color: C.blue, delay: 2.6, rot: -.08, size: 42 });
  });
  // 1. annoncée hier, HN 920 pts
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'ycombinator', cx: CX, cy: 480, size: 150, delay: .1 });
    bigStat(ctx, lt, { cx: CX, cy: 800, value: 920, unit: ' pts', label: 'sur Hacker News', color: C.amber, delay: .5, size: 96 });
    badge(ctx, lt, { text: 'annoncée le 25 décembre', cx: CX, cy: 1040, color: C.amber, delay: 1.5, size: 34 });
    lowerThird(ctx, lt, { x: 150, y: 1150, text: 'Ian Clarke', sub: 'fondateur de Freenet', delay: 2.0 });
  });
  // 2. sans aucun serveur
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 140, y: 440, w: 800, h: 420, url: 'une application Freenet', delay: .1, draw: (x, y, w, h) => {
      iconIn(ctx, lt, { name: 'grid', cx: x + w / 2, cy: y + 150, size: 110, color: C.blue, delay: .7 });
      textFx(ctx, lt, { style: 'letters', text: 'app', x: x + w / 2, y: y + 290, size: 40, color: C.ink, delay: 1.0, hold: 1.4, weight: 700, align: 'center' }); } });
    iconIn(ctx, lt, { name: 'server', cx: 330, cy: 1100, size: 110, color: C.grey, delay: 1.3 });
    strike(ctx, lt, { x: 262, y: 1140, w: 136, size: 60, delay: 1.8 });
    badge(ctx, lt, { text: 'aucun serveur', cx: 700, cy: 1100, color: C.green, delay: 2.1, size: 36 });
  });
  // 3. chaque nœud prête bande passante, stockage, calcul
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    orbit(ctx, lt, { cx: CX, cy: 600, r: 150, n: 4, color: C.blue, delay: .1, center: 'nœud' });
    [['wifi', 'bande passante'], ['folder', 'stockage'], ['gear', 'calcul']].forEach(([ic, lab], i) => {
      iconIn(ctx, lt, { name: ic, cx: 250, cy: 960 + i * 130, size: 70, color: C.blue, delay: .9 + i * .5 });
      badge(ctx, lt, { text: lab, cx: 580, cy: 960 + i * 130, color: C.blue, delay: 1.0 + i * .5, size: 36 }); });
  });
  // 4. plus d'usage → plus de machines → capacité
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    slider(ctx, lt, { x: 200, y: 520, w: 680, value: .9, delay: .2, color: C.blue, label: "utilisation de l'application" });
    iconIn(ctx, lt, { name: 'arrowdown', cx: CX, cy: 680, size: 70, color: C.grey, delay: 1.0 });
    avatars(ctx, lt, { cx: CX, cy: 820, n: 6, delay: 1.3, colors: [C.blue, C.green, C.blue, C.amber, C.blue, C.green] });
    gauge(ctx, lt, { cx: CX, cy: 1150, r: 170, value: .88, color: C.green, delay: 2.0, label: 'capacité' });
  });
  // 5. un an de réseau, 180 applications (Atlas)
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'clock', cx: 300, cy: 500, size: 110, color: C.blue, delay: .1 });
    badge(ctx, lt, { text: '1 an de réseau', cx: 680, cy: 500, color: C.blue, delay: .4, size: 38 });
    bigStat(ctx, lt, { cx: CX, cy: 900, value: 180, unit: '+', label: 'applications listées sur Atlas', color: C.blue, delay: 1.2, size: 130 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'chiffres du projet', x: CX, y: 1150, size: 34, color: C.grey, delay: 2.2, hold: 1.2, weight: 700, align: 'center' });
  });
  // 6. exemples : River, FreeChess
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    table(ctx, lt, { x: 120, y: 480, cols: ['application', 'sert à'], colW: 420, rowH: 90, delay: .1, rows: [['River', 'messagerie de groupe'], ['FreeChess', 'jouer aux échecs'], ['FreePlace', 'canevas de pixels']] });
    mouse(ctx, lt, { from: [820, 1050], to: [800, 700], delay: 1.2, click: true });
    highlightBox(ctx, lt, { x: 120, y: 660, w: 840, h: 90, color: C.blue, delay: 2.0 });
  });
  // 7. 1.0 = compatibilité
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    shieldCheck(ctx, lt, { cx: CX, cy: 560, size: 230, delay: .1 });
    badge(ctx, lt, { text: 'applications déjà publiées', cx: CX, cy: 860, color: C.ink, delay: .9, size: 34 });
    iconIn(ctx, lt, { name: 'arrowdown', cx: CX, cy: 960, size: 60, color: C.grey, delay: 1.3 });
    badge(ctx, lt, { text: 'restent compatibles', cx: CX, cy: 1070, color: C.green, delay: 1.7, size: 38 });
  });
  // 8. limite : encore expérimental
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 520, size: 140, color: C.amber, delay: .1 });
    callout(ctx, lt, { x: 170, y: 690, w: 740, title: 'Limite', text: 'le projet le dit : encore expérimental', color: C.amber, delay: .6 });
    typingDots(ctx, lt, { cx: CX, cy: 1030, delay: 1.4, color: C.amber });
  });
  // 9. Rust, AGPL, 2001
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'rust', cx: CX, cy: 480, size: 150, delay: .1 });
    stepper(ctx, lt, { x: 180, y: 820, steps: ['2001', 'AGPL', 'Rust'], gap: 300, delay: .8, per: .8, color: C.blue });
    textFx(ctx, lt, { style: 'tracking', text: 'projet fondé en 2001', x: CX, y: 1060, size: 36, color: C.grey, delay: 2.0, hold: 1.2, weight: 700, align: 'center' });
  });
  // 10. l'essayer : navigateur ou nœud
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 140, y: 440, w: 800, h: 380, url: 'freenet.org', delay: .1, draw: (x, y, w, h) => {
      iconIn(ctx, lt, { name: 'link', cx: x + w / 2, cy: y + 140, size: 100, color: C.blue, delay: .6 });
      badge(ctx, lt, { text: 'essayer dans le navigateur', cx: x + w / 2, cy: y + 270, color: C.blue, delay: .9, size: 30 }); } });
    mouse(ctx, lt, { from: [820, 1000], to: [760, 770], delay: 1.0, click: true });
    badge(ctx, lt, { text: 'ou ton propre nœud', cx: CX, cy: 1040, color: C.ink, delay: 2.0, size: 36 });
    iconIn(ctx, lt, { name: 'download', cx: CX, cy: 1160, size: 80, color: C.blue, delay: 2.4 });
  });
  // 9. appel à l'action
  if (t >= NARR[11][0] && t < NARR[11][1]) { const k = t - NARR[11][0], WORD = 'FREENET', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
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
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['freenet', null], ['ycombinator', null], ['rust', null]])]);

