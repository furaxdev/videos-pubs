// Google : intrusion dans un environnement de test Gemini (billet du 29/12/2026) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 55;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 3.3, "Google reconnaît qu'un pirate a copié du code de deux modèles Gemini.", C.blue],
  [3.3, 7.23, "Le billet date du 29 décembre, et il dépasse 1 600 points sur Hacker News.", C.blue],
  [7.23, 11.46, "L'intrusion a eu lieu les 24 et 25 décembre, dans un environnement de test isolé.", C.amber],
  [11.46, 15.48, "Les modèles concernés : Gemini 4 Hydrogen et Gemini 4 Carbon.", C.red],
  [15.48, 19.43, "Selon Google, le pirate a exploité une faille liée à l'identifiant d'un employé.", C.red],
  [19.43, 21.47, "Google dit avoir bloqué son accès.", C.green],
  [21.47, 27.64, "Toujours selon Google : aucune trace de modification des modèles, de complicité interne, ni d'accès aux données de clients ou d'entraînement.", C.green],
  [27.64, 31.85, "Les modèles de prochaine génération, pas encore sortis, n'auraient pas été touchés, dit Google.", C.blue],
  [31.85, 34.96, "Google travaille avec les forces de l'ordre pour identifier le pirate.", C.blue],
  [34.96, 39.29, "Google dit aussi voir d'autres tentatives de copier des modèles d'IA, chez lui et chez d'autres.", C.amber],
  [39.29, 44.16, "Limites : le billet ne dit ni comment l'identifiant a été compromis, ni combien de code a été copié.", C.amber],
  [44.16, 47.28, "Commente « COPIE », et je t'envoie la ressource en message privé.", C.blue],
  [47.28, 50.63, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [50.63, 55.0, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[2][0], NARR[6][0], NARR[10][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);


function cloudIn(ctx, t, { cx, cy, size, color, delay, name = 'cloud' }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
function mainFrame(t) {
  // 0. accroche : logo Gemini qui passe en alerte + notification
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'googlegemini', cx: CX, cy: 540, size: 190, delay: .1, flip: { at: 1.0, to: 'alert' } });
    pulse(ctx, lt, { cx: CX, cy: 540, r: 120, color: C.red, delay: 1.0 });
    notification(ctx, lt, { app: 'BLOG GOOGLE · 29 DÉC.', title: 'Intrusion dans un test Gemini', body: 'du code a été copié', logo: 'google', delay: 1.2, hold: 1.4, y: 860 });
    badge(ctx, lt, { text: 'code copié', cx: CX, cy: 1120, color: C.red, delay: 1.9 });
  });
  // 1. billet du 29 décembre + Hacker News
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    lowerThird(ctx, lt, { x: 150, y: 480, text: 'Hacker News', sub: 'billet de Google · 29 décembre', delay: .1, color: C.amber });
    logoTile(ctx, lt, { name: 'ycombinator', cx: CX, cy: 800, size: 170, delay: .8 });
    counter(ctx, lt, { to: 1620, x: 400, y: 1110, size: 96, color: C.blue, suffix: ' pts', delay: 1.2, dur: 1.2 });
  });
  // 2. 24 et 25 décembre, environnement de test isolé
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: '24 et 25 décembre', cx: CX, cy: 520, color: C.amber, delay: .1 });
    cloudIn(ctx, lt, { cx: CX, cy: 780, size: 200, color: C.grey, delay: .5 });
    highlightBox(ctx, lt, { x: 340, y: 640, w: 400, h: 280, color: C.blue, delay: 1.0 });
    textFx(ctx, lt, { style: 'tracking', text: 'environnement de test isolé', x: CX, y: 1080, size: 44, color: C.ink, delay: 1.5, hold: 1.4, weight: 800, align: 'center' });
  });
  // 3. Gemini 4 Hydrogen et Gemini 4 Carbon
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'googlegemini', cx: 310, cy: 640, size: 190, delay: .2, label: 'Gemini 4 Hydrogen', flip: { at: 1.6, to: 'alert' } });
    logoTile(ctx, lt, { name: 'googlegemini', cx: 770, cy: 640, size: 190, delay: .5, label: 'Gemini 4 Carbon', flip: { at: 1.9, to: 'alert' } });
    iconIn(ctx, lt, { name: 'code', cx: CX, cy: 1000, size: 110, color: C.red, delay: 2.0 });
    badge(ctx, lt, { text: 'copies de code', cx: CX, cy: 1140, color: C.red, delay: 2.2 });
  });
  // 4. faille liée à l'identifiant d'un employé
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'user', cx: 270, cy: 640, size: 150, color: C.grey, delay: .1 });
    cloudIn(ctx, lt, { name: 'key', cx: CX, cy: 640, size: 150, color: C.red, delay: .6 });
    cloudIn(ctx, lt, { cx: 810, cy: 640, size: 150, color: C.blue, delay: 1.1 });
    arrow(ctx, lt, { x0: 330, y0: 760, x1: 470, y1: 760, bend: .25, color: C.grey, delay: 1.0 });
    arrow(ctx, lt, { x0: 610, y0: 760, x1: 750, y1: 760, bend: .25, color: C.red, delay: 1.5 });
    tooltip(ctx, lt, { x: CX, y: 1010, text: 'identifiant d\u2019un employé', delay: 1.9, color: C.red });
  });
  // 5. accès bloqué
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    shieldCheck(ctx, lt, { cx: CX, cy: 700, size: 260, state: 'ok', delay: .1 });
    badge(ctx, lt, { text: 'accès bloqué', cx: CX, cy: 960, color: C.green, delay: .8 });
  });
  // 6. aucune trace de modification, complicité, données
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    const rows = ['modèles modifiés', 'complicité interne', 'données de clients touchées', 'données d\u2019entraînement touchées'];
    rows.forEach((s, i) => {
      textFx(ctx, lt, { style: i % 2 ? 'slideLeft' : 'fade', text: s, x: 150, y: 560 + i * 130, size: 36, color: C.ink, delay: .2 + i * .35, hold: 4.5, weight: 700 });
      toggle(ctx, lt, { cx: 850, cy: 548 + i * 130, from: true, at: 1.4 + i * .6, delay: .3 + i * .35, color: C.red });
    });
    stamp(ctx, lt, { text: 'SELON GOOGLE', cx: CX, cy: 1180, color: C.amber, delay: 4.2, rot: -.08, size: 44 });
  });
  // 7. modèles de prochaine génération : citation de Google
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    quote(ctx, lt, { x: 150, y: 470, w: 780, text: 'Aucun signe que le pirate ait accédé à nos autres modèles, y compris ceux pas encore sortis.', author: 'Google, billet du 29 déc. (traduit)', delay: .1, size: 40 });
    iconIn(ctx, lt, { name: 'rocket', cx: CX, cy: 1100, size: 110, color: C.grey, delay: 1.6 });
  });
  // 8. forces de l'ordre
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'search', cx: 400, cy: 640, size: 190, color: C.blue, delay: .1 });
    iconIn(ctx, lt, { name: 'user', cx: 700, cy: 660, size: 150, color: C.grey, delay: .5 });
    iconIn(ctx, lt, { name: 'question', cx: 700, cy: 500, size: 70, color: C.amber, delay: 1.0 });
    lowerThird(ctx, lt, { x: 150, y: 960, text: 'Google + forces de l\u2019ordre', sub: 'pour identifier le pirate', delay: 1.1 });
  });
  // 9. autres tentatives de copie de modèles
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    radar(ctx, lt, { cx: CX, cy: 700, r: 230, color: C.amber, delay: 0, blips: [[.5, .3], [.7, 2.2], [.35, 4], [.8, 5.1]] });
    textFx(ctx, lt, { style: 'wipe', text: 'd\u2019autres tentatives', x: CX, y: 1060, size: 48, color: C.ink, delay: 0, hold: 1.8, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'copier des modèles d\u2019IA', cx: CX, cy: 1170, color: C.amber, delay: 1.5 });
  });
  // 10. limites
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'question', cx: 250, cy: 560, size: 90, color: C.amber, delay: .1 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'comment l\u2019identifiant a fuité', x: 340, y: 585, size: 36, color: C.ink, delay: .3, hold: 2.2, weight: 700 });
    iconIn(ctx, lt, { name: 'question', cx: 250, cy: 760, size: 90, color: C.amber, delay: 1.3 });
    textFx(ctx, lt, { style: 'blurWords', text: 'quantité de code copié', x: 340, y: 785, size: 36, color: C.ink, delay: 1.5, hold: 2.2, weight: 700 });
    stamp(ctx, lt, { text: 'NON PRÉCISÉ', cx: CX, cy: 1050, color: C.amber, delay: 2.7, rot: -.08, size: 44 });
  });
  // 9. appel à l'action
  if (t >= NARR[11][0] && t < NARR[11][1]) { const k = t - NARR[11][0], WORD = 'COPIE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['google', null], ['googlegemini', null], ['googlegemini', '#ff3b4e'], ['ycombinator', null]])]);

