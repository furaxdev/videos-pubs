// Codex Desktop : diffs Git envoyés malgré l'analytics désactivée (issue openai/codex #71902, 31/12/2026) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 56.05;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 4.37, "L'appli Codex d'OpenAI envoyait ton code modifié, même avec l'analytics coupée.", C.blue],
  [4.37, 9.17, "Le signalement date du 31 décembre, et la discussion dépasse 1 400 points sur Hacker News.", C.amber],
  [9.17, 11.98, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [11.98, 16.13, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [16.13, 21.42, "Selon le signalement sur GitHub, même avec l'analytics désactivée, l'appli envoyait les différences Git du dossier.", C.red],
  [21.42, 25.42, "Ça inclut des fichiers modifiés ou créés en dehors de Codex, avant même la tâche.", C.red],
  [25.42, 29.51, "Les testeurs avaient mis de faux identifiants dans ces fichiers : ils se sont retrouvés dans les requêtes.", C.red],
  [29.51, 32.91, "Un autre test évoque jusqu'à un méga-octet envoyé à chaque message.", C.amber],
  [32.91, 37.57, "Côté OpenAI, un responsable de Codex, cité sur Hacker News, reconnaît un bug dans l'appli.", C.blue],
  [37.57, 40.98, "Selon lui, la fonction est coupée, et le serveur écarte maintenant ces données.", C.green],
  [40.98, 44.24, "OpenAI affirme aussi ne pas entraîner ses modèles avec tes données.", C.green],
  [44.24, 48.25, "Limite : les testeurs ne peuvent pas prouver ce qui a été conservé avant la correction.", C.amber],
  [48.25, 53.04, "Leur conseil : bien ignorer tes fichiers secrets avec .gitignore, ou passer par la ligne de commande.", C.blue],
  [53.04, 56.05, "Commente « CODEX », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[4][0], NARR[8][0], NARR[13][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function cloudIn(ctx, t, { cx, cy, size, color, delay, name = 'cloud' }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
function mainFrame(t) {
  // 0. accroche : logo OpenAI en alerte -> flèche -> nuage, analytics coupée
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'openai', cx: 290, cy: 640, size: 170, delay: .05, state: 'alert', label: 'Codex' });
    arrow(ctx, lt, { x0: 400, y0: 640, x1: 650, y1: 640, bend: 0, color: C.red, delay: .6 });
    cloudIn(ctx, lt, { name: 'cloud', cx: 790, cy: 640, size: 190, color: C.red, delay: .9 });
    badge(ctx, lt, { text: 'analytics : désactivée', cx: CX, cy: 960, color: C.green, delay: 1.6, size: 34 });
    textFx(ctx, lt, { style: 'slideDown', text: 'ton code modifié part quand même', x: CX, y: 1070, size: 40, color: C.ink, delay: 2.1, hold: 1.8, weight: 800, align: 'center' });
  });
  // 1. signalement du 31 décembre + Hacker News
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'github', cx: 300, cy: 600, size: 160, delay: .1, label: 'signalement' });
    badge(ctx, lt, { text: '31 déc. 2026', cx: 300, cy: 790, color: C.amber, delay: .5, size: 32 });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 780, cy: 600, size: 160, delay: .9 });
    bigStat(ctx, lt, { cx: 780, cy: 930, value: 1400, unit: '+', label: 'points Hacker News', color: C.blue, delay: 1.5, size: 96 });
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
  // 4. réglage analytics coupé dans un terminal + flux dossier -> Codex -> serveurs
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 150, y: 470, w: 780, h: 250, title: 'config.toml', delay: .05, draw: (xx, yy) => {
      typing(ctx, lt, { text: '[analytics]', x: xx + 40, y: yy + 80, size: 34, color: C.ink, delay: .5, cps: 18, last: false });
      typing(ctx, lt, { text: 'enabled = false', x: xx + 40, y: yy + 150, size: 34, color: C.green, delay: 1.3, cps: 18, last: true }); } });
    flow(ctx, lt, { x: 145, y: 880, nodes: ['dossier Git', 'Codex', 'serveurs'], w: 230, h: 90, gap: 50, delay: 2.0, color: C.red });
    textFx(ctx, lt, { style: 'fade', text: 'les différences de code sont envoyées', x: CX, y: 1110, size: 34, color: C.grey, delay: 3.6, hold: 1.6, weight: 700, align: 'center' });
  });
  // 5. fichiers modifiés / créés hors de Codex, avant la tâche
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    fileTree(ctx, lt, { x: 200, y: 600, gap: 70, size: 36, delay: .2, items: [{ name: 'mon-projet', dir: true }, { name: 'app.py', depth: 1 }, { name: 'notes.txt', depth: 1 }, { name: '.env.local', depth: 1 }] });
    scan(ctx, lt, { x: 160, y: 540, w: 760, h: 330, color: C.red, delay: 1.1 });
    badge(ctx, lt, { text: 'modifiés hors de Codex', cx: CX, cy: 990, color: C.amber, delay: 1.6, size: 32 });
    textFx(ctx, lt, { style: 'wipe', text: 'avant même la tâche', x: CX, y: 1100, size: 42, color: C.ink, delay: 2.2, hold: 1.4, weight: 800, align: 'center' });
  });
  // 6. faux identifiants retrouvés dans les requêtes
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    codeBlock(ctx, lt, { x: 150, y: 480, w: 780, size: 30, gap: 60, delay: .1, lines: [[['# .env.local', '#8A93B8']], [['API_KEY=', '#A9BCFF'], ['sk-FAUX-0000', '#FFB020']], [['DB_PASS=', '#A9BCFF'], ['faux-mot-de-passe', '#FFB020']]] });
    arrow(ctx, lt, { x0: CX, y0: 770, x1: CX, y1: 900, bend: 0, color: C.red, delay: 1.4 });
    cloudIn(ctx, lt, { name: 'cloud', cx: CX, cy: 1030, size: 170, color: C.red, delay: 1.8 });
    badge(ctx, lt, { text: 'identifiants fictifs (test)', cx: CX, cy: 1190, color: C.grey, delay: 2.4, size: 30 });
  });
  // 7. jusqu'à 1 Mo par message
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'upload', cx: CX, cy: 660, size: 230, color: C.red, delay: .2 });
    bigStat(ctx, lt, { cx: CX, cy: 930, value: '1 Mo', label: 'jusqu\u2019à, à chaque message', color: C.ink, delay: .9, size: 100 });
  });
  // 8. OpenAI reconnaît un bug (citation traduite)
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'openai', cx: CX, cy: 560, size: 130, delay: .05 });
    quote(ctx, lt, { x: 150, y: 700, w: 780, text: 'On a livré un bug dans l\u2019appli Codex.', author: 'responsable de Codex, cité sur Hacker News', delay: .7, size: 44 });
  });
  // 9. fonction coupée, serveur écarte les données
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    stepper(ctx, lt, { x: 240, y: 640, steps: ['bug', 'fonction coupée', 'données écartées'], gap: 300, delay: .2, per: .9, color: C.green });
    textFx(ctx, lt, { style: 'fade', text: 'côté serveur, selon lui', x: CX, y: 900, size: 42, color: C.ink, delay: 1.6, hold: 1.4, weight: 800, align: 'center' });
  });
  // 10. pas d'entraînement, selon OpenAI
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    shieldCheck(ctx, lt, { cx: CX, cy: 640, size: 240, state: 'ok', delay: .1 });
    callout(ctx, lt, { x: 150, y: 880, w: 780, text: 'pas d\u2019entraînement avec tes données, selon OpenAI', color: C.green, delay: .9, size: 32 });
  });
  // 11. limite : impossible de prouver ce qui a été conservé
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'search', cx: CX, cy: 620, size: 200, color: C.amber, delay: .1 });
    iconIn(ctx, lt, { name: 'hourglass', cx: 800, cy: 760, size: 90, color: C.grey, delay: .7 });
    textFx(ctx, lt, { style: 'focus', text: 'conservé ?', x: CX, y: 900, size: 72, color: C.ink, delay: .5, hold: 2.4, weight: 800, align: 'center' });
    stamp(ctx, lt, { text: 'NON PROUVÉ', cx: CX, cy: 1050, color: C.amber, delay: 1.5, size: 44 });
  });
  // 12. conseil : .gitignore / ligne de commande
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'tracking', text: '.gitignore', x: CX, y: 620, size: 84, color: C.ink, delay: .2, hold: 3.6, weight: 700, align: 'center', font: 'JetBrains Mono' });
    checklist(ctx, lt, { x: 170, y: 800, items: ['ignorer les fichiers secrets', 'ou passer par la ligne de commande'], delay: 1.3 });
    circle(ctx, lt, { cx: CX, cy: 600, rx: 345, ry: 100, color: C.blue, delay: 3.0 });
  });
  // 13. appel à l'action
  if (t >= NARR[13][0] && t < NARR[13][1]) { const k = t - NARR[13][0], WORD = 'CODEX', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[13][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['openai', null], ['openai', '#FF3B4E'], ['github', null], ['ycombinator', null]])]);

