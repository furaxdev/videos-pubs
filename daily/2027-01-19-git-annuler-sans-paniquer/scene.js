// Git : annuler une erreur sans paniquer (status, restore --staged, reset --soft, stash, clean -n) — vidéo intemporelle, voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 56.56;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 4.03, "Tu as fait une bêtise avec Git ? Respire : beaucoup d'erreurs se rattrapent en une commande.", C.blue],
  [4.03, 6.72, "Voici cinq réflexes pour annuler sans paniquer.", C.blue],
  [6.72, 9.56, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [9.56, 13.75, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [13.75, 18.51, "Un : git status. Il te dit où tu en es, et souvent quelle commande taper pour revenir en arrière.", C.amber],
  [18.51, 26.19, "Deux : un fichier ajouté par erreur ? git restore --staged, suivi du nom du fichier, le retire sans toucher à tes modifications.", C.blue],
  [26.19, 33.26, "Trois : commité trop tôt ? git reset --soft HEAD~1 annule le dernier commit, mais garde tes fichiers tels quels.", C.blue],
  [33.26, 38.41, "Quatre : tu dois changer de tâche ? git stash met tes modifications de côté, et git stash pop les remet.", C.amber],
  [38.41, 43.73, "Cinq : des fichiers en trop ? git clean -n te montre ce qui serait supprimé, sans rien effacer.", C.green],
  [43.73, 48.6, "Limite : git clean -f supprime pour de vrai, et souvent, impossible de récupérer ces fichiers.", C.red],
  [48.6, 53.77, "Et ne modifie pas un commit déjà poussé : selon le livre officiel de Git, ça pose problème à tes collaborateurs.", C.red],
  [53.77, 56.56, "Commente « OUPS », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[6][0], NARR[9][0], NARR[11][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
const M = (s, x, y, size, col = C.ink, w = 600, al) => txt(ctx, s, x, y, size, col, { font: 'JetBrains Mono', weight: w, ls: 0, align: al });
const icon2In = (ctx, t, { name, cx, cy, size = 90, color = C.ink, delay = 0 }) => { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); };
// graphe de commits horizontal : pastilles reliées ; opts.last = couleur du dernier, opts.lift = décollage (0–1) du dernier
function commits(ctx, t, { x, y, n = 4, gap = 170, delay = 0, last = C.blue, lift = 0, labels = [] }) {
  for (let i = 0; i < n; i++) { const q = ease.out(seg(t, delay + i * .18, delay + i * .18 + .4)); if (q <= 0) continue; const isL = i === n - 1, xx = x + i * gap, yy = y - (isL ? lift * 150 : 0);
    ctx.save(); ctx.globalAlpha = clamp(q * 2) * (isL ? 1 - lift * .6 : 1);
    if (i > 0 && !(isL && lift > 0)) { ctx.strokeStyle = C.sky; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(xx - gap + 30, y); ctx.lineTo(xx - 30, y); ctx.stroke(); }
    ctx.fillStyle = '#fff'; ctx.strokeStyle = isL ? last : C.blue; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(xx, yy, 28, 0, 7); ctx.fill(); ctx.stroke();
    if (labels[i]) M(labels[i], xx, yy + 76, 24, C.grey, 600, 'center'); ctx.restore(); }
}
// zone (boîte titrée)
function zone(ctx, t, { x, y, w, h, title, ic, delay = 0, color = C.ink }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - q) * 20); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.stroke(); ctx.setLineDash([]); icon3(ctx, ic, x + 50, y + 50, 44, color, 3.4); txt(ctx, title, x + 90, y + 62, 30, color, { weight: 700 }); ctx.restore(); }
// carte fichier
function chip(ctx, x, y, s, col = C.ink, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#fff'; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, 230, 64, 16); ctx.fill(); ctx.stroke(); M(s, x + 115, y + 42, 26, col, 700, 'center'); ctx.restore(); }

// saut d'une zone à l'autre : glisse de 70 px et s'efface, puis réapparaît dans l'autre zone
function hop(p, a, b) { const sg = Math.sign(b - a); return p < .5 ? [a + p * 2 * 70 * sg, 1 - p * 2] : [b - (1 - (p - .5) * 2) * 70 * sg, (p - .5) * 2]; }
function scenes(t) {
  // 0. accroche : un commit rouge « oups » puis une flèche qui revient
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'git', cx: CX, cy: 470, size: 150, delay: .05 });
    commits(ctx, lt, { x: 240, y: 780, n: 4, gap: 200, delay: .4, last: C.red });
    pulse(ctx, lt, { cx: 840, cy: 780, r: 50, color: C.red, delay: 1.3, n: 2 });
    textFx(ctx, lt, { style: 'slideDown', text: 'oups', x: 840, y: 700, size: 44, color: C.red, delay: 1.4, hold: 1.6, weight: 800, align: 'center', font: 'JetBrains Mono' });
    arrow(ctx, lt, { x0: 820, y0: 860, x1: 660, y1: 860, bend: -60, color: C.green, delay: 2.4, lw: 7 });
    textFx(ctx, lt, { style: 'fade', text: 'ça se rattrape', x: CX, y: 1050, size: 48, color: C.green, delay: 2.8, hold: .8, weight: 800, align: 'center' });
  });
  // 1. cinq réflexes
  sc(t, 1, lt => {
    ctx.translate(0, lt * 8);
    stepper(ctx, lt, { x: 180, y: 640, steps: ['status', 'restore', 'reset', 'stash', 'clean'], gap: 180, delay: .1, per: .45, color: C.blue });
    textFx(ctx, lt, { style: 'tracking', text: 'sans paniquer', x: CX, y: 930, size: 56, color: C.ink, delay: .5, hold: 1.5, weight: 800, align: 'center' });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    logoTile(ctx, lt, { name: 'git', cx: CX, cy: 600, size: 110, delay: .1 });
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 850, size: 130, color: C.blue, delay: .15, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 960, color: C.ink, delay: .6 });
    typingDots(ctx, lt, { cx: CX, cy: 1100, delay: .9 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1210, size: 34, color: C.grey, delay: 2.0, hold: 1.5, weight: 600, align: 'center' });
  });
  // 4. git status : l'indice
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    codeBlock(ctx, lt, { x: 110, y: 420, w: 860, delay: .1, size: 25, gap: 50, lines: [[['$ ', C.sky], ['git status', '#e6ebff']], [['On branch main', '#8a93b8']], [['Changes to be committed:', '#e6ebff']], [['  (use "git restore --staged', '#ffb020']], [['   <file>..." to unstage)', '#ffb020']], [['    modified:   notes.txt', '#12b76a']]] });
    highlightBox(ctx, lt, { x: 124, y: 590, w: 620, h: 104, color: C.amber, delay: 1.6, lw: 4 });
    tooltip(ctx, lt, { x: CX, y: 860, text: 'Git te souffle la commande', delay: 2.2, color: C.ink });
    iconIn(ctx, lt, { name: 'bulb', cx: CX, cy: 1040, size: 100, color: C.amber, delay: 2.6 });
  });
  // 5. git restore --staged : le fichier sort de l'index, les modifs restent
  sc(t, 5, lt => {
    ctx.translate(0, lt * 5);
    typing(ctx, lt, { text: 'git restore --staged notes.txt', x: 110, y: 430, size: 34, prompt: '$ ', delay: .3, cps: 22 });
    zone(ctx, lt, { x: 110, y: 520, w: 400, h: 330, title: 'modifiés', ic: 'folder', delay: .6 });
    zone(ctx, lt, { x: 570, y: 520, w: 400, h: 330, title: 'prêts (index)', ic: 'layers', delay: .8, color: C.blue });
    const mv = ease.inout(seg(lt, 2.6, 3.4)), [cx0, al] = hop(mv, 655, 195);
    if (lt > 1.0) chip(ctx, cx0, 680, 'notes.txt', mv > .5 ? C.ink : C.blue, clamp((lt - 1) * 3) * al);
    arrow(ctx, lt, { x0: 600, y0: 800, x1: 470, y1: 800, bend: 40, color: C.blue, delay: 2.5, lw: 6 });
    badge(ctx, lt, { text: 'modifications gardées', cx: CX, cy: 990, color: C.green, delay: 4.0 });
    textFx(ctx, lt, { style: 'fade', text: 'retiré du prochain commit', x: CX, y: 1120, size: 40, color: C.ink, delay: 4.6, hold: 1.8, weight: 700, align: 'center' });
  });
  // 6. git reset --soft HEAD~1 : le commit s'en va, les fichiers restent
  sc(t, 6, lt => {
    ctx.translate(0, lt * 5);
    typing(ctx, lt, { text: 'git reset --soft HEAD~1', x: 110, y: 430, size: 38, prompt: '$ ', delay: .3, cps: 20 });
    const lift = ease.inout(seg(lt, 2.2, 3.2));
    commits(ctx, lt, { x: 230, y: 720, n: 4, gap: 200, delay: .6, last: C.red, lift, labels: ['', '', '', 'trop tôt'] });
    if (lt > 3.4) { chip(ctx, 140, 900, 'notes.txt', C.green, clamp((lt - 3.4) * 3)); chip(ctx, 400, 900, 'app.js', C.green, clamp((lt - 3.6) * 3)); }
    badge(ctx, lt, { text: 'fichiers intacts', cx: 800, cy: 932, color: C.green, delay: 4.2 });
    textFx(ctx, lt, { style: 'blurWords', text: 'dernier commit annulé', x: 140, y: 1120, size: 42, color: C.ink, delay: 4.8, hold: 1.2, weight: 700 });
  });
  // 7. git stash / git stash pop
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    zone(ctx, lt, { x: 110, y: 430, w: 400, h: 300, title: 'ton travail', ic: 'folder', delay: .1 });
    zone(ctx, lt, { x: 570, y: 430, w: 400, h: 300, title: 'stash', ic: 'download', delay: .3, color: C.amber });
    const go = ease.inout(seg(lt, 1.0, 1.7)), back = ease.inout(seg(lt, 3.3, 4.0)), [hx, ha] = back > 0 ? hop(back, 655, 195) : hop(go, 195, 655);
    chip(ctx, hx, 560, 'en cours…', (back > 0 ? back < .5 : go > .5) ? C.amber : C.ink, clamp(lt * 3) * ha);
    badge(ctx, lt, { text: 'git stash', cx: 770, cy: 830, color: C.amber, delay: .9 });
    badge(ctx, lt, { text: 'git stash pop', cx: 310, cy: 830, color: C.blue, delay: 3.1 });
    textFx(ctx, lt, { style: 'wipe', text: 'de côté, puis de retour', x: 140, y: 1010, size: 46, color: C.ink, delay: 1.6, hold: 2.6, weight: 800 });
  });
  // 8. git clean -n : aperçu sans rien effacer
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 110, y: 400, w: 860, h: 360, title: 'git clean -n', delay: .05, draw: (x, y) => {
      typing(ctx, lt, { text: 'git clean -n', x: x + 40, y: y + 70, size: 34, prompt: '$ ', delay: .35, cps: 18, last: false });
      ['brouillon.tmp', 'test.log', 'vieux/'].forEach((f, i) => { if (lt > 1.3 + i * .3) M('Would remove ' + f, x + 40, y + 150 + i * 58, 28, C.ink, 600); });
    } });
    shieldCheck(ctx, lt, { cx: 300, cy: 990, size: 170, state: 'ok', delay: 2.6 });
    textFx(ctx, lt, { style: 'focus', text: 'rien effacé', x: 420, y: 1010, size: 56, color: C.green, delay: 3.0, hold: 1.5, weight: 800 });
  });
  // 9. limite : git clean -f, définitif
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    typing(ctx, lt, { text: 'git clean -f', x: 110, y: 450, size: 46, prompt: '$ ', delay: .2, cps: 16 });
    ['brouillon.tmp', 'test.log'].forEach((f, i) => { const q = 1 - ease.in(seg(lt, 1.6 + i * .3, 2.2 + i * .3)); if (q > 0) chip(ctx, 140 + i * 280, 580, f, C.red, q); });
    iconIn(ctx, lt, { name: 'trash', cx: 830, cy: 612, size: 110, color: C.red, delay: 1.0 });
    stamp(ctx, lt, { text: 'DÉFINITIF', cx: CX, cy: 860, color: C.red, delay: 2.6, size: 54 });
    callout(ctx, lt, { x: 110, y: 1000, w: 860, text: 'souvent impossible à récupérer', color: C.red, delay: 3.2, size: 34 });
  });
  // 10. commit déjà poussé : ne pas le modifier
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    commits(ctx, lt, { x: 180, y: 520, n: 3, gap: 150, delay: .1 });
    arrow(ctx, lt, { x0: 520, y0: 520, x1: 690, y1: 520, bend: 0, color: C.blue, delay: .6, lw: 6 });
    logoTile(ctx, lt, { name: 'github', cx: 810, cy: 520, size: 140, delay: .8, label: 'poussé' });
    quote(ctx, lt, { x: 110, y: 700, w: 860, text: 'Ne modifie que des commits encore locaux, jamais poussés.', author: 'Pro Git, le livre officiel', delay: 1.6, size: 38 });
  });
}
window.SFX = [[NARR[0][0] + 1.3, 'alert', -24], [NARR[6][0] + 2.2, 'swoosh_up', -22], [NARR[7][0] + 1.0, 'slide', -22], [NARR[7][0] + 3.3, 'slide', -22], [NARR[9][0] + 2.6, 'stamp', -19], [NARR[8][0] + 2.6, 'success', -24]];

function mainFrame(t) {
  scenes(t);
  // 11. appel à l'action
  if (t >= NARR[11][0] && t < NARR[11][1]) { const k = t - NARR[11][0], WORD = 'OUPS', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['git', null], ['github', null]])]);
