// Mots de passe et clés d'API exposés : comment ça fuite (explication intemporelle, sources GitHub Docs + OWASP) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 57.75;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 3.2, "Un mot de passe ou une clé d'API peut fuiter sans que tu t'en rendes compte.", C.red],
  [3.2, 6.12, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [6.12, 10.23, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [10.23, 13.88, "Premier piège : la clé écrite en dur dans le code, puis envoyée sur GitHub.", C.red],
  [13.88, 16.95, "Ou le fichier .env, oublié dans un commit.", C.red],
  [16.95, 20.82, "Attention : le .gitignore n'agit pas sur un fichier que Git suit déjà.", C.amber],
  [20.82, 25.02, "Il faut d'abord le retirer du suivi, avec git rm --cached.", C.green],
  [25.02, 28.57, "Et effacer la clé dans un nouveau commit ne suffit pas : elle reste dans l'historique.", C.red],
  [28.57, 33.38, "Deuxième piège : les logs. OWASP conseille de ne jamais y écrire un secret en clair.", C.red],
  [33.38, 37.37, "Même les variables d'environnement peuvent finir dans des logs, selon OWASP.", C.amber],
  [37.37, 41.52, "Bonne nouvelle : sur un dépôt public, GitHub scanne tout l'historique, gratuitement.", C.green],
  [41.52, 45.45, "Et sa protection bloque un secret reconnu au moment de l'envoi, avant qu'il arrive sur le dépôt.", C.green],
  [45.45, 50.66, "Limite : le scan repère surtout des formats de clés connus, donc un mot de passe banal peut passer inaperçu.", C.amber],
  [50.66, 54.36, "Si ta clé a fuité, GitHub conseille d'abord de la révoquer ou de la changer.", C.blue],
  [54.36, 57.75, "Commente « JETON », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[8][0], NARR[10][0], NARR[13][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function cloudIn(ctx, t, { cx, cy, size, color, delay, name = 'cloud' }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
window.SFX = [[42.9, "thud", -18], [27.0, "error", -22]];
function mainFrame(t) {
  // 0. accroche : une clé quitte le code et part sur Internet
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    codeBlock(ctx, lt, { x: 150, y: 470, w: 780, delay: .05, lines: [[['// config.js', C.grey]], 'const API_KEY =', [['  "cle-secrete-exemple";', '#ff8a96']]] });
    const k = ease.inout(seg(lt, .9, 1.9)); if (lt > .9) { ctx.save(); ctx.globalAlpha = clamp((lt - .9) * 4) * (1 - ease.in(seg(lt, 1.6, 1.9))); icon2(ctx, 'key', 760 - 220 * k, 640 + 380 * k, 90, C.red); ctx.restore(); }
    arrow(ctx, lt, { x0: 700, y0: 720, x1: 590, y1: 930, bend: 60, color: C.red, delay: .8 });
    pulse(ctx, lt, { cx: CX, cy: 1080, r: 90, color: C.red, delay: 1.9 });
    cloudIn(ctx, lt, { name: 'globe', cx: CX, cy: 1080, size: 150, color: C.red, delay: 1.6 });
  });
  // 1. FuraxDev
  sc(t, 1, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    orbit(ctx, lt, { cx: CX, cy: 620, r: 110, n: 3, color: C.blue, delay: .05 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 620, size: 90, color: C.amber, delay: .2 });
    textFx(ctx, lt, { style: 'letters', text: 'FuraxDev', x: 285, y: 900, size: 120, color: C.blue, delay: .2, hold: 2.0, weight: 800, font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 1010, color: C.ink, delay: .7 });
  });
  // 2. like + abonne-toi
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 760, delay: .1 });
    stars(ctx, lt, { cx: CX, cy: 990, value: 5, size: 60, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1130, size: 34, color: C.grey, delay: 2.2, hold: 1.4, weight: 600, align: 'center' });
  });
  // 3. clé en dur dans le code, envoyée sur GitHub
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'slideLeft', text: 'écrite en dur', x: 150, y: 470, size: 44, color: C.red, delay: .05, hold: 3.0, weight: 800 });
    codeBlock(ctx, lt, { x: 150, y: 520, w: 780, delay: .2, lines: [[['fetch(url, {', '#e6ebff']], [['  headers: { key: ', '#e6ebff'], ['"cle-secrete"', '#ff8a96'], [' }', '#e6ebff']], '})'] });
    arrow(ctx, lt, { x0: CX, y0: 770, x1: CX, y1: 870, bend: 0, color: C.ink, delay: 1.0 });
    logoTile(ctx, lt, { name: 'github', cx: CX, cy: 990, size: 150, delay: 1.3, label: 'GitHub' });
  });
  // 4. le fichier .env oublié dans un commit
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    fileTree(ctx, lt, { x: 300, y: 540, size: 34, gap: 64, delay: .05, items: [{ name: 'mon-projet/', dir: true }, { name: 'src/', dir: true, depth: 1 }, { name: 'app.js', depth: 1 }, { name: '.env', depth: 1 }, { name: 'README.md', depth: 1 }] });
    highlightBox(ctx, lt, { x: 320, y: 694, w: 300, h: 64, color: C.red, delay: .8 });
    iconIn(ctx, lt, { name: 'warning', cx: 700, cy: 724, size: 64, color: C.red, delay: 1.0 });
    badge(ctx, lt, { text: 'oublié dans un commit', cx: CX, cy: 1000, color: C.red, delay: 1.4 });
  });
  // 5. .gitignore n'agit pas sur un fichier déjà suivi
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 200, y: 470, w: 680, h: 250, title: '.gitignore', delay: .05, draw: (xx, yy, ww) => { txt(ctx, '.env', xx + 40, yy + 90, 48, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); logoTile(ctx, lt, { name: 'git', cx: xx + ww - 100, cy: yy + 95, size: 110, delay: .4 }); } });
    callout(ctx, lt, { x: 150, y: 810, w: 780, text: 'sans effet si Git suit déjà le fichier', color: C.amber, delay: 1.0, size: 32 });
    iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 1060, size: 80, color: C.grey, delay: 1.8 });
  });
  // 6. git rm --cached
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 150, y: 480, w: 780, h: 300, title: 'terminal', delay: .05, draw: (xx, yy) => {
      typing(ctx, lt, { text: 'git rm --cached .env', x: xx + 36, y: yy + 80, size: 34, prompt: '$ ', delay: .5, cps: 16, last: false });
      textFx(ctx, lt, { style: 'fade', text: "rm '.env'", x: xx + 36, y: yy + 150, size: 32, color: C.grey, delay: 2.0, hold: 1.6, weight: 600, font: 'JetBrains Mono' });
    } });
    badge(ctx, lt, { text: 'retiré du suivi', cx: CX, cy: 930, color: C.green, delay: 2.5 });
  });
  // 7. effacer dans un nouveau commit ne suffit pas
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    timeline(ctx, lt, { x: 240, y: 500, step: 170, delay: .05, events: [{ date: 'commit 1', label: 'ajoute la clé', color: C.red }, { date: 'commit 2', label: 'efface la clé', color: C.grey }, { date: 'historique', label: 'la clé est encore là', color: C.red }] });
    circle(ctx, lt, { cx: 400, cy: 522, rx: 260, ry: 84, color: C.red, delay: 1.9 });
  });
  // 8. logs : jamais un secret en clair
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    diff(ctx, lt, { x: 130, y: 480, w: 820, delay: .1, lines: [{ k: '-', s: 'log: key=cle-secrete' }, { k: '+', s: 'log: key=**********' }] });
    textFx(ctx, lt, { style: 'blurWords', text: 'jamais en clair', x: CX - width(ctx, 'jamais en clair', 52, { weight: 800 }) / 2, y: 860, size: 52, color: C.ink, delay: 1.6, hold: 2.4, weight: 800 });
    badge(ctx, lt, { text: 'conseil OWASP', cx: CX, cy: 970, color: C.grey, delay: 2.2 });
  });
  // 9. variables d'environnement → logs
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'type', text: 'API_KEY=…', x: CX, y: 540, size: 56, color: C.ink, delay: .05, hold: 3.0, weight: 700, align: 'center', font: 'JetBrains Mono' });
    flow(ctx, lt, { x: 165, y: 660, w: 210, h: 90, gap: 60, delay: .6, color: C.amber, nodes: ['variable', 'processus', 'logs'] });
    tooltip(ctx, lt, { x: CX, y: 920, text: 'selon OWASP', delay: 2.0, color: C.ink });
  });
  // 10. GitHub scanne tout l'historique, gratuit sur un dépôt public
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'github', cx: CX, cy: 560, size: 160, delay: .1 });
    checklist(ctx, lt, { x: 230, y: 820, gap: 96, delay: .6, items: ["tout l'historique", 'toutes les branches', 'gratuit si public'] });
    scan(ctx, lt, { x: 180, y: 740, w: 720, h: 320, color: C.green, delay: .4, cycle: 2.2 });
  });
  // 11. protection : bloque avant le dépôt
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'tracking', text: 'git push', x: CX, y: 520, size: 52, color: C.ink, delay: .05, hold: 3.0, weight: 700, align: 'center', font: 'JetBrains Mono' });
    iconIn(ctx, lt, { name: 'upload', cx: 250, cy: 740, size: 110, color: C.ink, delay: .3 });
    arrow(ctx, lt, { x0: 330, y0: 740, x1: 440, y1: 740, bend: 0, color: C.grey, delay: .6 });
    iconIn(ctx, lt, { name: 'shield', cx: CX, cy: 740, size: 140, color: C.green, delay: .8 });
    iconIn(ctx, lt, { name: 'server', cx: 830, cy: 740, size: 110, color: C.grey, delay: 1.1 });
    stamp(ctx, lt, { text: 'BLOQUÉ', cx: CX, cy: 990, color: C.green, delay: 1.4 });
  });
  // 12. limite : formats connus
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    table(ctx, lt, { x: 150, y: 480, colW: 390, rowH: 84, delay: .1, cols: ['secret', 'repéré ?'], rows: [['clé au format connu', 'oui'], ['mot de passe banal', 'pas forcément']] });
    callout(ctx, lt, { x: 150, y: 820, w: 780, title: 'Limite', text: 'surtout des formats de clés connus', color: C.amber, delay: 1.6, size: 32 });
  });
  // 13. révoquer ou changer la clé
  sc(t, 13, lt => {
    ctx.translate(0, lt * 6);
    stepper(ctx, lt, { x: 300, y: 560, gap: 480, delay: .2, per: 1.4, color: C.blue, steps: ['révoquer', 'nouvelle clé'] });
    cloudIn(ctx, lt, { name: 'key', cx: 330, cy: 850, size: 120, color: C.red, delay: .6 });
    strike(ctx, lt, { x: 260, y: 866, w: 140, size: 40, delay: 1.2 });
    arrow(ctx, lt, { x0: 420, y0: 850, x1: 640, y1: 850, bend: 40, color: C.grey, delay: 1.5 });
    cloudIn(ctx, lt, { name: 'key', cx: 740, cy: 850, size: 120, color: C.green, delay: 1.8 });
    textFx(ctx, lt, { style: 'slideDown', text: 'le conseil de GitHub', x: CX, y: 1050, size: 36, color: C.grey, delay: 2.0, hold: 1.2, weight: 700, align: 'center' });
  });

  // appel à l'action
  if (t >= NARR[14][0] && t < NARR[14][1]) { const k = t - NARR[14][0], WORD = 'JETON', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[14][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['github', null], ['git', null]]), loadImages([])]);
