// Gemini : titres de chats exposés dans un flux en direct (Paul Koeck, 19 déc. 2026) — voix de secours Chatterbox.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 42.6;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 4.49, "Un chercheur a pu lire en direct les titres de chats Gemini d'inconnus, et ça buzze sur Hacker News.", C.blue],
  [4.49, 7.56, "C'est Paul Koeck, qui a publié son récit le 19 décembre.", C.blue],
  [7.56, 11.99, "En testant Gemini, il a retiré son identifiant d'une requête, et le flux s'est ouvert quand même.", C.amber],
  [11.99, 15.77, "Même déconnecté, sans cookie ni jeton, quatre requêtes suffisaient.", C.red],
  [15.77, 19.26, "Il recevait les titres des conversations d'autres comptes, avec leurs identifiants.", C.red],
  [19.26, 22.5, "Mais pas les messages ni les réponses, et il dit n'avoir lu aucun chat.", C.green],
  [22.5, 26.21, "Signalé à Google le 7 septembre, corrigé le 19 novembre, selon lui.", C.amber],
  [26.21, 29.74, "Google lui a versé 31 337 dollars de récompense.", C.green],
  [29.74, 32.56, "Mais il ne sait pas comment Google a corrigé, et son test ne le prouve pas.", C.amber],
  [32.56, 35.58, "Commente « TITRES », et je t'envoie la ressource en message privé.", C.blue],
  [35.58, 38.68, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [38.68, 42.6, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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

// lignes de « titres de chats » (exemples inventés, pas de vraies données)
function titleRows(ctx, lt, { x = 150, y = 700, rows, delay = 0, gap = 108 }) {
  const cols = [C.blue, C.red, C.green, C.amber];
  rows.forEach((s, i) => { const q = ease.out(seg(lt, delay + i * .35, delay + i * .35 + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate((1 - q) * 120, 0); const yy = y + i * gap;
    ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(x + 8, yy + 8, 780, 84, 22); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, yy, 780, 84, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = cols[i % 4]; ctx.beginPath(); ctx.arc(x + 52, yy + 42, 20, 0, 7); ctx.fill(); txt(ctx, s, x + 100, yy + 55, 34, C.ink, { weight: 700, ls: -.01 }); ctx.restore(); });
}
function mainFrame(t) {
  // 0. accroche : logo Gemini + des titres de chats qui arrivent en flux (exemples fictifs)
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'googlegemini', cx: CX, cy: 520, size: 210, delay: .1, label: 'Gemini' });
    titleRows(ctx, lt, { rows: ['Idée de cadeau', 'Plan de voyage', 'Lettre de motivation', 'Question de santé'], delay: .9, y: 740 });
    tooltip(ctx, lt, { x: CX, y: 1250, text: 'exemples fictifs', delay: 2.4, color: C.grey, size: 26 });
  });
  // 1. Paul Koeck, son récit (HN)
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 120, y: 470, w: 840, h: 330, url: 'paul.koeck.dev', delay: .1, draw: (xx, yy) => {
      textFx(ctx, lt, { style: 'slideLeft', text: 'I got a live feed of', x: xx + 40, y: yy + 90, size: 38, color: C.ink, delay: .7, hold: 2.2, weight: 800, font: 'Inter Display' });
      textFx(ctx, lt, { style: 'slideLeft', text: "everyone's Gemini chat titles", x: xx + 40, y: yy + 150, size: 38, color: C.blue, delay: .9, hold: 2.0, weight: 800, font: 'Inter Display' }); } });
    lowerThird(ctx, lt, { x: 150, y: 880, text: 'Paul Koeck', sub: 'chercheur · récit du 19 décembre', delay: 1.1 });
    bigStat(ctx, lt, { cx: CX, cy: 1140, value: 619, unit: ' pts', label: 'sur Hacker News', color: C.amber, delay: 1.7, size: 90 });
  });
  // 2. il retire son identifiant, le flux s'ouvre quand même
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    diff(ctx, lt, { x: 120, y: 500, w: 840, delay: .1, lines: [{ k: ' ', s: 'abonnement aux mises à jour' }, { k: '-', s: 'filtre : identifiant de mon compte' }, { k: '+', s: 'filtre : (aucun)' }] });
    arrow(ctx, lt, { x0: 330, y0: 880, x1: 330, y1: 1000, bend: 60, color: C.red, delay: 1.7 });
    badge(ctx, lt, { text: 'le flux s’ouvre quand même', cx: CX, cy: 1090, color: C.red, delay: 2.0 });
    badge(ctx, lt, { text: 'schéma simplifié', cx: CX, cy: 1200, color: C.grey, delay: 2.5, size: 24 });
  });
  // 3. déconnecté : 4 requêtes
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'user', cx: CX, cy: 520, size: 120, color: C.grey, delay: .1 });
    badge(ctx, lt, { text: 'sans cookie', cx: 340, cy: 700, color: C.red, delay: .5 });
    badge(ctx, lt, { text: 'sans jeton', cx: 740, cy: 700, color: C.red, delay: .8 });
    flow(ctx, lt, { x: 130, y: 820, w: 170, h: 90, gap: 40, nodes: ['session', 'canal', 'écoute', 'lecture'], delay: 1.1 });
    bigStat(ctx, lt, { cx: CX, cy: 1120, value: 4, unit: ' requêtes', color: C.blue, delay: 2.0, size: 90 });
    textFx(ctx, lt, { style: 'focus', text: 'aucune authentification', x: CX, y: 1210, size: 36, color: C.grey, delay: 2.4, hold: 0.9, weight: 700, align: 'center' });
  });
  // 4. ce qui arrivait dans le flux
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    table(ctx, lt, { x: 120, y: 480, colW: 420, delay: .1, cols: ['Dans le flux', 'Reçu'], rows: [['titre du chat', 'oui'], ['id de conversation', 'oui'], ['id anonyme par compte', 'oui']] });
    stamp(ctx, lt, { text: 'EXPOSÉ', cx: CX, cy: 920, color: C.red, delay: 1.5, rot: -.12 });
    textFx(ctx, lt, { style: 'tracking', text: 'un titre peut révéler un sujet', x: CX, y: 1100, size: 36, color: C.grey, delay: 2.1, hold: 1.2, weight: 700, align: 'center' });
  });
  // 5. mais pas les messages
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    shieldCheck(ctx, lt, { cx: CX, cy: 600, size: 220, state: 'ok', delay: .1 });
    badge(ctx, lt, { text: 'pas de messages', cx: 340, cy: 820, color: C.green, delay: .7 });
    badge(ctx, lt, { text: 'pas de réponses', cx: 740, cy: 820, color: C.green, delay: 1.0 });
    callout(ctx, lt, { x: 170, y: 930, w: 740, title: 'Selon l’auteur', text: 'il n’a lu aucun chat', color: C.green, delay: 1.5 });
  });
  // 6. calendrier du signalement
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    timeline(ctx, lt, { x: 200, y: 520, step: 190, delay: .1, events: [{ date: '7 SEPT.', label: 'signalé à Google', color: C.amber }, { date: '10 SEPT.', label: 'rapport accepté', color: C.blue }, { date: '19 NOV.', label: 'marqué corrigé', color: C.green }] });
    badge(ctx, lt, { text: '70 jours', cx: 800, cy: 710, color: C.amber, delay: 2.0 });
    textFx(ctx, lt, { style: 'fade', text: 'selon l’auteur', x: CX, y: 1050, size: 32, color: C.grey, delay: 2.4, hold: 1.0, weight: 700, align: 'center' });
  });
  // 7. récompense
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'coin', cx: CX, cy: 480, size: 110, color: C.amber, delay: .1 });
    bigStat(ctx, lt, { cx: CX, cy: 740, value: '31 337', unit: ' $', label: 'récompense', color: C.green, delay: .3, size: 120 });
    logoTile(ctx, lt, { name: 'google', cx: CX, cy: 1040, size: 170, delay: 1.0, label: 'programme de récompenses' });
  });
  // 8. limite
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'question', cx: CX, cy: 520, size: 150, color: C.amber, delay: .1 });
    callout(ctx, lt, { x: 170, y: 660, w: 740, title: 'Limite', text: 'le retest ne prouve pas le correctif', color: C.amber, delay: .6 });
    stamp(ctx, lt, { text: 'NON PROUVÉ', cx: CX, cy: 1040, color: C.amber, delay: 1.5, rot: -.12 });
  });
  // 9. appel à l'action
  if (t >= NARR[9][0] && t < NARR[9][1]) { const k = t - NARR[9][0], WORD = 'TITRES', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[9][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[10][0] - .3, NARR[10][0])); if (f > 0 && f < 1 || (t >= NARR[10][0] - .3 && t < NARR[10][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 10, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 11, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['googlegemini', null], ['google', null]])]);

