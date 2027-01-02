// Quantique : récolter maintenant, déchiffrer plus tard (explication intemporelle, sources NIST / NCSC / Signal / Apple) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 66.28;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 3.96, "Quelqu'un peut copier tes messages chiffrés aujourd'hui, et attendre de pouvoir les lire demain.", C.red],
  [3.96, 7.05, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [7.05, 11.23, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [11.23, 14.5, "Ça a un nom : « récolter maintenant, déchiffrer plus tard ».", C.amber],
  [14.5, 20.32, "Selon le NIST, des attaquants collectent des données chiffrées maintenant, pour les déchiffrer quand la technologie quantique sera prête.", C.red],
  [20.32, 25.24, "Ce qui est visé : la cryptographie à clé publique d'aujourd'hui, comme RSA ou les courbes elliptiques.", C.red],
  [25.24, 29.02, "Ça compte surtout pour les données qui doivent rester secrètes longtemps, comme les secrets d'État.", C.amber],
  [29.02, 34.51, "La parade existe : en août 2024, le NIST a publié ses trois premiers standards post-quantiques.", C.green],
  [34.51, 40.49, "ML-KEM sert à échanger des clés, ML-DSA et SLH-DSA servent à signer.", C.blue],
  [40.49, 45.35, "Des messageries s'y mettent déjà : Signal en 2023, puis iMessage d'Apple en 2024.", C.green],
  [45.35, 52.22, "Le NIST prévoit de déprécier RSA et les courbes elliptiques après 2030, puis de les interdire après 2035.", C.amber],
  [52.22, 58.18, "Limite : personne ne sait quand un tel ordinateur existera ; le NCSC britannique juge ça difficile à prédire.", C.amber],
  [58.18, 62.98, "Mais les migrations passées ont pris dix à vingt ans, alors le NIST conseille de commencer dès maintenant.", C.green],
  [62.98, 66.28, "Commente « RECOLTE », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[5][0], NARR[7][0], NARR[11][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function cloudIn(ctx, t, { cx, cy, size, color, delay, name = 'cloud' }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
window.SFX = [[30.0, "chime", -20], [53.0, "radar_ping", -22]];
function mainFrame(t) {
  // 0. accroche : des messages chiffrés copiés et stockés
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    chat(ctx, lt, { x: 150, y: 440, w: 780, delay: .05, msgs: [{ text: 'On se voit à 18 h ?', me: false }, { text: 'Ok, à tout à l\u2019heure', me: true }] });
    cloudIn(ctx, lt, { name: 'lock', cx: 860, cy: 480, size: 80, color: C.green, delay: .9 });
    arrow(ctx, lt, { x0: CX, y0: 760, x1: CX, y1: 880, bend: 0, color: C.red, delay: 1.3 });
    cloudIn(ctx, lt, { name: 'db', cx: CX, cy: 1010, size: 150, color: C.red, delay: 1.6 });
    iconIn(ctx, lt, { name: 'hourglass', cx: 760, cy: 1010, size: 90, color: C.amber, delay: 2.3 });
  });
  // 1. FuraxDev
  sc(t, 1, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'focus', text: 'FuraxDev', x: CX, y: 800, size: 130, color: C.blue, delay: .1, hold: 2.3, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 920, color: C.ink, delay: .6 });
    typingDots(ctx, lt, { cx: CX, cy: 1040, delay: 1.0, color: C.grey });
    iconIn(ctx, lt, { name: 'bulb', cx: CX, cy: 600, size: 110, color: C.amber, delay: .2 });
  });
  // 2. like + abonne-toi
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 780, delay: .1 });
    iconIn(ctx, lt, { name: 'bell', cx: CX, cy: 560, size: 90, color: C.blue, delay: 1.3 });
    textFx(ctx, lt, { style: 'slideDown', text: 'sinon, laisse la place aux autres', x: CX, y: 1010, size: 34, color: C.grey, delay: 2.2, hold: 1.4, weight: 600, align: 'center' });
  });
  // 3. le nom de la menace
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'hourglass', cx: CX, cy: 560, size: 120, color: C.amber, delay: .05 });
    textFx(ctx, lt, { style: 'slideDown', text: 'récolter maintenant', x: CX, y: 790, size: 60, color: C.red, delay: .4, hold: 2.2, weight: 800, align: 'center' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'déchiffrer plus tard', x: CX, y: 890, size: 60, color: C.amber, delay: 1.3, hold: 1.4, weight: 800, align: 'center' });
  });
  // 4. selon le NIST : collecter maintenant
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    heatGrid(ctx, lt, { x: 210, y: 470, cols: 10, rows: 4, cell: 60, color: C.red, delay: .1 });
    arrow(ctx, lt, { x0: CX, y0: 740, x1: CX, y1: 840, bend: 0, color: C.red, delay: 1.2 });
    pulse(ctx, lt, { cx: CX, cy: 930, r: 80, color: C.red, delay: 1.9 });
    iconIn(ctx, lt, { name: 'server', cx: CX, cy: 930, size: 120, color: C.red, delay: 1.5 });
    badge(ctx, lt, { text: 'selon le NIST', cx: CX, cy: 1090, color: C.grey, delay: 2.4 });
  });
  // 5. cible : cryptographie à clé publique
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    network(ctx, lt, { cx: CX, cy: 700, r: 190, n: 7, delay: .1, alertAt: 1.6 });
    textFx(ctx, lt, { style: 'tracking', text: 'RSA · courbes elliptiques', x: CX, y: 1010, size: 42, color: C.ink, delay: 1.2, hold: 3.0, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'clé publique', cx: CX, cy: 1100, color: C.red, delay: 2.0 });
  });
  // 6. données qui doivent rester secrètes longtemps
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    gauge(ctx, lt, { cx: CX, cy: 760, r: 210, value: .92, color: C.amber, delay: .1, label: 'longue durée' });
    badge(ctx, lt, { text: 'secrets d\u2019État', cx: CX, cy: 1000, color: C.amber, delay: 1.4 });
  });
  // 7. août 2024 : 3 standards
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: 'août 2024', cx: CX, cy: 500, color: C.amber, delay: .1, size: 34 });
    bigStat(ctx, lt, { cx: CX, cy: 760, value: '3', label: 'standards post-quantiques', color: C.green, delay: .5 });
    iconIn(ctx, lt, { name: 'shieldcheck', cx: CX, cy: 1040, size: 90, color: C.green, delay: 2.0 });
  });
  // 8. leurs noms
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    kanban(ctx, lt, { x: 150, y: 470, colW: 380, delay: .1, cols: [{ title: 'échanger des clés', cards: ['ML-KEM'] }, { title: 'signer', cards: ['ML-DSA', 'SLH-DSA'] }] });
    tooltip(ctx, lt, { x: CX, y: 1050, text: 'FIPS 203 · 204 · 205', delay: 2.6, color: C.ink });
  });
  // 9. Signal (2023) et iMessage (2024)
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'signal', cx: 330, cy: 620, size: 170, delay: .1, label: 'Signal' });
    logoTile(ctx, lt, { name: 'apple', cx: 750, cy: 620, size: 170, delay: 1.9, label: 'iMessage' });
    textFx(ctx, lt, { style: 'focus', text: '2023', x: 330, y: 880, size: 52, color: C.ink, delay: .9, hold: 3.2, weight: 700, align: 'center', font: 'JetBrains Mono' });
    textFx(ctx, lt, { style: 'focus', text: '2024', x: 750, y: 880, size: 52, color: C.ink, delay: 2.6, hold: 1.6, weight: 700, align: 'center', font: 'JetBrains Mono' });
    badge(ctx, lt, { text: 'post-quantique', cx: CX, cy: 1010, color: C.green, delay: 3.2 });
  });
  // 10. calendrier du NIST : 2030 / 2035
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    const p = ease.inout(seg(lt, .1, 1.2)), x0 = 200, x1 = 880, y = 760; ctx.save(); ctx.strokeStyle = C.mist; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + (x1 - x0) * p, y); ctx.stroke(); ctx.restore();
    [[2024, 'standards', C.green, .3], [2030, 'déprécié', C.amber, 1.7], [2035, 'interdit', C.red, 3.6]].forEach(([yr, lab, col, d]) => { const xx = x0 + (x1 - x0) * (yr - 2024) / 11, q = ease.out(seg(lt, d, d + .4)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xx, y, 20 * q, 0, 7); ctx.fill(); txt(ctx, String(yr), xx, y - 50, 40, C.ink, { font: 'JetBrains Mono', weight: 700, align: 'center', ls: 0 }); ctx.restore(); badge(ctx, lt, { text: lab, cx: xx, cy: y + 80, color: col, delay: d + .2, size: 26 }); });
    circle(ctx, lt, { cx: 875, cy: 780, rx: 92, ry: 118, color: C.red, delay: 4.3 });
    textFx(ctx, lt, { style: 'fade', text: 'RSA · courbes elliptiques', x: CX, y: 560, size: 38, color: C.grey, delay: .5, hold: 5.6, weight: 700, align: 'center' });
  });
  // 11. limite : date inconnue
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    radar(ctx, lt, { cx: CX, cy: 690, r: 190, color: C.amber, delay: 0 });
    textFx(ctx, lt, { style: 'blur', text: 'date inconnue', x: CX, y: 990, size: 56, color: C.ink, delay: .3, hold: 4.2, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'difficile à prédire, selon le NCSC', cx: CX, cy: 1090, color: C.grey, delay: 2.6 });
  });
  // 12. 10 à 20 ans de migration → commencer maintenant
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'hourglass', cx: CX, cy: 540, size: 100, color: C.amber, delay: .05 });
    bigStat(ctx, lt, { cx: CX, cy: 780, value: '10–20', unit: ' ans', label: 'par migration, jusqu\u2019ici', color: C.ink, delay: .3, size: 130 });
    textFx(ctx, lt, { style: 'blurWords', text: 'commence maintenant', x: CX - width(ctx, 'commence maintenant', 50, { weight: 800 }) / 2, y: 1060, size: 50, color: C.green, delay: 2.4, hold: 1.8, weight: 800 });
  });

  // appel à l'action
  if (t >= NARR[13][0] && t < NARR[13][1]) { const k = t - NARR[13][0], WORD = 'RECOLTE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['signal', null], ['apple', null]]), loadImages([])]);
