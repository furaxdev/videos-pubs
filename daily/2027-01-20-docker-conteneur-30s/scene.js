// Docker en 30 s : un conteneur expliqué (processus isolé, image, docker run -p, volume) — vidéo intemporelle, voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 36.29;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 3.11, "Docker en 30 secondes : c'est quoi, un conteneur ?", C.blue],
  [3.11, 6.19, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [6.19, 10.25, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [10.25, 14.01, "Un conteneur, c'est un programme normal de ton ordinateur, mais qui tourne isolé.", C.blue],
  [14.01, 17.37, "Il ne voit pas tes fichiers, et il part d'une image qui contient tout ce qu'il lui faut.", C.blue],
  [17.37, 22.5, "Exemple : docker run -p 8080:80 nginx.", C.blue],
  [22.5, 28.24, "Docker télécharge l'image si tu ne l'as pas, puis relie le port 8080 de ta machine au port 80 du conteneur.", C.blue],
  [28.24, 33.08, "Limite : si tu supprimes le conteneur, ses fichiers disparaissent. Pour garder tes données, il faut un volume.", C.red],
  [33.08, 36.29, "Commente « DOCKER », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[5][0], NARR[7][0], NARR[8][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
const M = (s, x, y, size, col = C.ink, w = 600, al) => txt(ctx, s, x, y, size, col, { font: 'JetBrains Mono', weight: w, ls: 0, align: al });
const icon2In = (ctx, t, { name, cx, cy, size = 90, color = C.ink, delay = 0 }) => { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); };
// boîte « conteneur » : rectangle bleu à couvercle qui se ferme (close 0→1)
function box(ctx, t, { cx, cy, w = 300, h = 220, delay = 0, close = 1, color = C.blue, label }) {
  const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 30);
  ctx.fillStyle = C.mist; ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 20); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(-w / 2, -h / 2); ctx.rotate(-(1 - close) * 1.2); ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(-8, -30, w + 16, 34, 12); ctx.fill(); ctx.restore();
  if (label) txt(ctx, label, 0, h / 2 + 56, 30, C.ink, { weight: 700, align: 'center' }); ctx.restore();
}
// pastille de processus
function proc(ctx, t, { x, y, s, delay = 0, color = C.ink, dash = false }) { const q = ease.out(seg(t, delay, delay + .4)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - q) * 20); ctx.fillStyle = '#fff'; ctx.strokeStyle = color; ctx.lineWidth = 4; if (dash) ctx.setLineDash([12, 8]); ctx.beginPath(); ctx.roundRect(x, y, 300, 80, 18); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); txt(ctx, s, x + 150, y + 52, 30, color, { weight: 700, align: 'center' }); ctx.restore(); }

function scenes(t) {
  // 0. accroche : logo Docker, la boîte se ferme sur l'appli, 30 s
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'docker', cx: CX, cy: 440, size: 140, delay: .05 });
    box(ctx, lt, { cx: CX, cy: 720, w: 320, h: 200, delay: .5, close: ease.inout(seg(lt, 1.1, 1.7)) });
    iconIn(ctx, lt, { name: 'code', cx: CX, cy: 730, size: 90, color: C.ink, delay: .4 });
    bigStat(ctx, lt, { cx: CX, cy: 1060, value: 30, unit: ' s', color: C.amber, delay: 1.6, size: 110 });
  });
  // 1. FuraxDev
  sc(t, 1, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    orbit(ctx, lt, { cx: CX, cy: 560, r: 90, n: 3, color: C.blue, delay: .1 });
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 850, size: 130, color: C.blue, delay: .15, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 960, color: C.ink, delay: .6 });
  });
  // 2. like + abonne-toi
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1210, size: 34, color: C.grey, delay: 2.0, hold: 1.4, weight: 600, align: 'center' });
  });
  // 3. un programme normal, mais isolé
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    const q = ease.out(seg(lt, .05, .5)); ctx.save(); ctx.globalAlpha = q; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(120, 400, 840, 520, 28); ctx.stroke(); icon3(ctx, 'server', 175, 455, 48, C.ink, 3.4); txt(ctx, 'ton ordinateur', 220, 468, 32, C.ink, { weight: 700 }); ctx.restore();
    proc(ctx, lt, { x: 170, y: 540, s: 'navigateur', delay: .4, color: C.grey });
    proc(ctx, lt, { x: 170, y: 660, s: 'musique', delay: .6, color: C.grey });
    proc(ctx, lt, { x: 590, y: 600, s: 'conteneur', delay: 1.0, color: C.blue, dash: true });
    pulse(ctx, lt, { cx: 740, cy: 640, r: 90, color: C.blue, delay: 1.5, n: 2 });
    textFx(ctx, lt, { style: 'tracking', text: 'isolé', x: CX, y: 1060, size: 64, color: C.blue, delay: 1.8, hold: 1.3, weight: 800, align: 'center' });
  });
  // 4. ne voit pas tes fichiers + image en couches
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'folder', cx: 230, cy: 520, size: 100, color: C.grey, delay: .05 });
    iconIn(ctx, lt, { name: 'eyeoff', cx: 380, cy: 520, size: 90, color: C.red, delay: .4 });
    const L = ['commande à lancer', 'ton code', 'dépendances', 'fichiers système'];
    L.forEach((s, i) => { const k = 3 - i, q = ease.out(seg(lt, 1.0 + k * .3, 1.4 + k * .3)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - q) * -30); const y = 660 + i * 92; ctx.fillStyle = k === 0 ? C.blue : '#fff'; ctx.strokeStyle = C.blue; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(260, y, 560, 74, 16); ctx.fill(); ctx.stroke(); txt(ctx, s, 540, y + 48, 30, k === 0 ? '#fff' : C.ink, { weight: 700, align: 'center' }); ctx.restore(); });
    bracket(ctx, lt, { x: 840, y: 660, h: 350, side: 'right', color: C.blue, delay: 2.3 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'image', x: 590, y: 540, size: 56, color: C.blue, delay: 2.5, hold: .6, weight: 800 });
  });
  // 5. docker run -p 8080:80 nginx
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 110, y: 420, w: 860, h: 420, title: 'terminal', delay: .05, draw: (x, y) => {
      typing(ctx, lt, { text: 'docker run -p 8080:80 nginx', x: x + 36, y: y + 74, size: 34, prompt: '$ ', delay: .4, cps: 16, last: lt < 2.6 });
      if (lt > 2.6) M("Unable to find image 'nginx:latest'", x + 36, y + 160, 26, C.grey, 600);
      if (lt > 3.0) M('locally', x + 36, y + 204, 26, C.grey, 600);
      if (lt > 3.4) M('latest: Pulling from library/nginx', x + 36, y + 270, 26, C.blue, 700);
    } });
    logoTile(ctx, lt, { name: 'nginx', cx: 380, cy: 1000, size: 120, delay: 1.6, label: 'image nginx' });
    spinner(ctx, lt, { cx: 700, cy: 1000, r: 46, color: C.blue, delay: 3.4, lw: 12 });
  });
  // 6. téléchargement puis port 8080 → 80
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    progressBar(ctx, lt, { x: 140, y: 440, w: 800, value: 1, color: C.blue, label: 'image téléchargée', delay: .1 });
    const node = (x, a, b, d, col) => { const q = ease.out(seg(lt, d, d + .4)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = '#fff'; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, 580, 330, 150, 22); ctx.fill(); ctx.stroke(); txt(ctx, a, x + 165, 638, 30, C.ink, { weight: 700, align: 'center' }); M(b, x + 165, 696, 38, col, 700, 'center'); ctx.restore(); };
    node(130, 'ta machine', ':8080', 1.6, C.ink); node(620, 'conteneur', ':80', 2.0, C.blue);
    arrow(ctx, lt, { x0: 470, y0: 655, x1: 605, y1: 655, bend: 0, color: C.blue, delay: 2.4, lw: 7 });
    browser(ctx, lt, { x: 240, y: 820, w: 600, h: 250, url: 'localhost:8080', delay: 3.2, draw: (xx, yy, ww, hh) => { txt(ctx, 'Welcome to nginx!', xx + ww / 2, yy + hh / 2 + 14, 38, C.ink, { weight: 800, align: 'center' }); } });
    if (lt > 3.9) mouse(ctx, lt, { from: [900, 1130], to: [790, 1030], delay: 4.0, click: true });
  });
  // 7. limite : supprimé = fichiers perdus ; volume = gardés
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    const gone = ease.in(seg(lt, 1.2, 1.8));
    box(ctx, lt, { cx: 300, cy: 620, w: 300, h: 200, delay: .05, label: 'conteneur' });
    if (gone < 1) { ctx.save(); ctx.globalAlpha = 1 - gone; icon2(ctx, 'file', 250, 630 - gone * 40, 70, C.ink); icon2(ctx, 'file', 350, 630 - gone * 40, 70, C.ink); ctx.restore(); }
    stamp(ctx, lt, { text: 'SUPPRIMÉ', cx: 300, cy: 625, color: C.red, delay: 1.0, size: 28 });
    const q = ease.out(seg(lt, 2.2, 2.7)); if (q > 0) { ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 30); icon2(ctx, 'db', 780, 620, 190, C.green); ctx.restore(); }
    textFx(ctx, lt, { style: 'letters', text: 'volume', x: 780 - width(ctx, 'volume', 34, { weight: 800 }) / 2, y: 776, size: 34, color: C.green, delay: 2.5, hold: 2, weight: 800 });
    checklist(ctx, lt, { x: 200, y: 1010, delay: 3.0, gap: 90, items: ['tes données restent'] });
  });
}
window.SFX = [[NARR[0][0] + 1.5, 'lock', -22], [NARR[6][0] + 4.1, 'mouse_click', -22], [NARR[7][0] + 1.0, 'stamp', -19], [NARR[7][0] + 3.3, 'success', -24]];

function mainFrame(t) {
  scenes(t);
  // 8. appel à l'action
  if (t >= NARR[8][0] && t < NARR[8][1]) { const k = t - NARR[8][0], WORD = 'DOCKER', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[8][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['docker', null], ['nginx', null]])]);
