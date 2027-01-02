// Open source vs payant : ce que les outils gratuits remplacent (explication intemporelle, sources OSI + sites officiels) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 53.32;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 3.31, "Tu paies peut-être pour un logiciel qui a un équivalent libre et gratuit.", C.amber],
  [3.31, 6.23, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [6.23, 10.97, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [10.97, 15.83, "D'abord, open source ne veut pas juste dire « code visible » : l'OSI fixe dix critères.", C.blue],
  [15.83, 20.1, "Par exemple, la licence ne doit pas t'empêcher de redistribuer le logiciel, gratuitement ou non.", C.green],
  [20.1, 24.88, "Pour la bureautique, LibreOffice te donne traitement de texte, tableur et présentations, sans payer.", C.green],
  [24.88, 28.97, "Pour retoucher tes photos, il y a GIMP, distribué librement sous licence GPL.", C.green],
  [28.97, 32.31, "Pour dessiner, Krita se dit gratuit et open source, pour toujours.", C.green],
  [32.31, 36.7, "Pour filmer ton écran ou faire un direct, OBS Studio, gratuit et open source.", C.green],
  [36.7, 40.59, "Pour lire presque toutes les vidéos, VLC, sans pub ni pistage, selon l'équipe.", C.green],
  [40.59, 44.49, "Et pour tes mots de passe, KeePassXC, qui a même reçu un visa de sécurité de l'ANSSI.", C.green],
  [44.49, 50.02, "Limite : gratuit ne veut pas dire identique ; vérifie que tes fichiers et tes habitudes suivent avant de tout changer.", C.amber],
  [50.02, 53.32, "Commente « GRATUIT », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[5][0], NARR[8][0], NARR[11][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function cloudIn(ctx, t, { cx, cy, size, color, delay, name = 'cloud' }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
window.SFX = [[43.0, "stamp", -18], [34.2, "beep", -24]];
function mainFrame(t) {
  // 0. accroche : portefeuille → cadeau, puis les logos des outils libres
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'wallet', cx: 300, cy: 560, size: 120, color: C.red, delay: .05 });
    arrow(ctx, lt, { x0: 390, y0: 560, x1: 680, y1: 560, bend: 50, color: C.grey, delay: .5 });
    iconIn(ctx, lt, { name: 'gift', cx: 780, cy: 560, size: 120, color: C.green, delay: .9 });
    ['libreoffice', 'gimp', 'krita', 'obsstudio', 'vlcmediaplayer', 'keepassxc'].forEach((n, i) => logoTile(ctx, lt, { name: n, cx: 225 + (i % 3) * 315, cy: 810 + Math.floor(i / 3) * 190, size: 130, delay: 1.3 + i * .15 }));
  });
  // 1. FuraxDev
  sc(t, 1, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    spinner(ctx, lt, { cx: CX, cy: 600, r: 56, color: C.blue, delay: .05 });
    textFx(ctx, lt, { style: 'slideDown', text: 'FuraxDev', x: CX, y: 860, size: 130, color: C.blue, delay: .15, hold: 2.1, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 980, color: C.ink, delay: .6 });
  });
  // 2. like + abonne-toi
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 720, delay: .1 });
    toggle(ctx, lt, { cx: CX, cy: 940, from: false, at: 1.8, delay: 1.2, color: C.blue });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1080, size: 34, color: C.grey, delay: 2.4, hold: 1.6, weight: 600, align: 'center' });
  });
  // 3. open source ≠ code visible : 10 critères (OSI)
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    quote(ctx, lt, { x: 160, y: 480, w: 760, text: 'Open source ne veut pas seulement dire accès au code source.', author: 'Open Source Initiative (traduit)', delay: .05, size: 38 });
    for (let i = 0; i < 10; i++) { const q = ease.out(seg(lt, 1.8 + i * .12, 2.1 + i * .12)); if (q <= 0) continue; const x = 215 + i * 72, y = 990; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = C.green; ctx.beginPath(); ctx.arc(x, y, 24 * q, 0, 7); ctx.fill(); txt(ctx, String(i + 1), x, y + 9, 24, '#fff', { weight: 800, align: 'center', ls: 0 }); ctx.restore(); }
    textFx(ctx, lt, { style: 'fade', text: '10 critères', x: CX, y: 1090, size: 36, color: C.grey, delay: 2.6, hold: 1.6, weight: 700, align: 'center' });
  });
  // 4. redistribution libre
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'share', cx: CX, cy: 540, size: 120, color: C.ink, delay: .05 });
    [230, CX, 850].forEach((x, i) => { arrow(ctx, lt, { x0: CX, y0: 620, x1: x, y1: 770, bend: 0, color: C.grey, delay: .5 + i * .15 }); iconIn(ctx, lt, { name: 'user', cx: x, cy: 840, size: 90, color: C.blue, delay: .8 + i * .15 }); });
    badge(ctx, lt, { text: 'redistribuer : autorisé', cx: CX, cy: 1000, color: C.green, delay: 1.6 });
    textFx(ctx, lt, { style: 'blurWords', text: 'gratuitement ou non', x: CX - width(ctx, 'gratuitement ou non', 36, { weight: 700 }) / 2, y: 1100, size: 36, color: C.grey, delay: 2.3, hold: 1.4, weight: 700 });
  });
  // 5. LibreOffice
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'libreoffice', cx: CX, cy: 560, size: 170, delay: .05, label: 'LibreOffice' });
    [['Writer', 'texte', 250], ['Calc', 'tableur', CX], ['Impress', 'présentations', 830]].forEach(([a, b, x], i) => { badge(ctx, lt, { text: a, cx: x, cy: 800, color: C.blue, delay: .9 + i * .3, size: 32 }); textFx(ctx, lt, { style: 'fade', text: b, x, y: 880, size: 30, color: C.grey, delay: 1.0 + i * .3, hold: 2.6, weight: 600, align: 'center' }); });
    lowerThird(ctx, lt, { x: 180, y: 980, text: 'sans payer', sub: 'selon le projet', delay: 2.3, color: C.green });
  });
  // 6. GIMP
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'gimp', cx: CX, cy: 560, size: 170, delay: .05, label: 'GIMP' });
    slider(ctx, lt, { x: 240, y: 800, w: 600, value: .75, label: 'luminosité', color: C.amber, delay: .6 });
    slider(ctx, lt, { x: 240, y: 930, w: 600, value: .4, label: 'contraste', color: C.blue, delay: 1.0 });
    badge(ctx, lt, { text: 'licence GNU GPL', cx: CX, cy: 1070, color: C.green, delay: 1.8 });
  });
  // 7. Krita
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'krita', cx: CX, cy: 560, size: 170, delay: .05, label: 'Krita' });
    sparkline(ctx, lt, { x: 240, y: 770, w: 600, h: 150, data: [2, 5, 3, 7, 4, 8, 6, 9, 5, 7], color: C.blue, delay: .5, dot: false });
    badge(ctx, lt, { text: 'gratuit, pour toujours', cx: CX, cy: 1030, color: C.green, delay: 1.5 });
  });
  // 8. OBS Studio
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'obsstudio', cx: 330, cy: 620, size: 170, delay: .05, label: 'OBS Studio' });
    countdown(ctx, lt, { cx: 760, cy: 620, from: 3, size: 180, color: C.red, delay: .5 });
    badge(ctx, lt, { text: 'enregistrer', cx: 330, cy: 880, color: C.blue, delay: 1.2 });
    badge(ctx, lt, { text: 'direct', cx: 760, cy: 880, color: C.red, delay: 1.5 });
    textFx(ctx, lt, { style: 'letters', text: 'gratuit et open source', x: CX - width(ctx, 'gratuit et open source', 38, { weight: 700 }) / 2, y: 1010, size: 38, color: C.ink, delay: 2.0, hold: 1.6, weight: 700 });
  });
  // 9. VLC
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'vlcmediaplayer', cx: CX, cy: 560, size: 170, delay: .05, label: 'VLC' });
    ['MP4', 'MKV', 'WebM', 'MP3'].forEach((f, i) => badge(ctx, lt, { text: f, cx: 240 + i * 200, cy: 800, color: C.ink, delay: .6 + i * .15, size: 30 }));
    iconIn(ctx, lt, { name: 'eyeoff', cx: 420, cy: 960, size: 80, color: C.green, delay: 1.6 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'sans pub ni pistage', x: 490, y: 975, size: 34, color: C.ink, delay: 1.8, hold: 1.6, weight: 700 });
  });
  // 10. KeePassXC + visa ANSSI
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'keepassxc', cx: 330, cy: 620, size: 170, delay: .05, label: 'KeePassXC' });
    shieldCheck(ctx, lt, { cx: 760, cy: 620, size: 200, state: 'ok', delay: .8 });
    stamp(ctx, lt, { text: 'VISA ANSSI', cx: CX, cy: 930, color: C.green, delay: 2.2 });
  });
  // 11. limite : gratuit ≠ identique
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    callout(ctx, lt, { x: 150, y: 480, w: 780, title: 'Limite', text: 'gratuit ne veut pas dire identique', color: C.amber, delay: .1, size: 34 });
    checklist(ctx, lt, { x: 260, y: 780, gap: 110, delay: 1.6, items: ['tes fichiers', 'tes habitudes'] });
    textFx(ctx, lt, { style: 'tracking', text: 'à vérifier avant', x: CX, y: 1060, size: 40, color: C.grey, delay: 3.2, hold: 1.6, weight: 700, align: 'center' });
  });

  // appel à l'action
  if (t >= NARR[12][0] && t < NARR[12][1]) { const k = t - NARR[12][0], WORD = 'GRATUIT', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['libreoffice', null], ['gimp', null], ['krita', null], ['obsstudio', null], ['vlcmediaplayer', null], ['keepassxc', null]]), loadImages([])]);
