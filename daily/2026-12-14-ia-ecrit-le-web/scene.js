// L'IA écrit le web public tous les 15 jours (SID Research, HN 13 déc. 2026) — voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 40.41;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 4.31, "Selon une étude qui buzze sur Hacker News, l'IA écrirait l'équivalent du web public tous les 15 jours.", C.red],
  [4.31, 10.33, "Leur estimation : environ 15 quadrillions de tokens produits en 2026, contre 600 000 milliards pour le web public indexé.", C.blue],
  [10.33, 13.82, "La production des modèles aurait dépassé le web public dès début février.", C.red],
  [13.82, 17.19, "Elle représenterait déjà 1,7 fois tout ce que les humains ont écrit en numérique.", C.blue],
  [17.19, 21.52, "Pour 2027, ils projettent un web public tous les 5 jours, puis tous les 2 jours en 2028.", C.amber],
  [21.52, 25.63, "Mais ce sont des estimations : la Chine est une grande inconnue, et la taille du web public reste incertaine.", C.amber],
  [25.63, 30.04, "Dans les commentaires, on note que beaucoup de tokens sont des raisonnements internes jamais lus.", C.amber],
  [30.04, 33.32, "Commente « VOLUME », et je t'envoie la ressource en message privé.", C.blue],
  [33.32, 36.34, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [36.34, 40.41, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[2][0], NARR[5][0], NARR[7][0]];   // wipe du kit aux grands changements de partie ; ailleurs : fondu
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }
function mainFrame(t) {
  // 0. intro : notification Hacker News + calendrier « 15 jours » (0–5,0)
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    notification(ctx, lt, { app: 'HACKER NEWS', title: '404 points · 256 commentaires', body: 'L\'IA écrit le web public tous les 15 jours', logo: 'ycombinator', delay: .2, hold: 3.6, y: 380 });
    textFx(ctx, lt, { style: 'tracking', text: 'une fois tous les', x: CX, y: 690, size: 36, color: C.grey, delay: 1.3, hold: 3.0, weight: 700, align: 'center' });
    calendar(ctx, lt, { x: 390, y: 730, month: 'JOURS', day: 15, w: 300, color: C.blue, delay: 1.1 });
    badge(ctx, lt, { text: 'estimation d\'une étude', cx: CX, cy: 1150, color: C.amber, delay: 2.9, size: 28 });
  });
  // 1. 15 Q de tokens contre 602 T pour le web public (5–10,4)
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'openai', cx: 270, cy: 450, size: 110, delay: .1 });
    logoTile(ctx, lt, { name: 'anthropic', cx: 540, cy: 450, size: 110, delay: .25 });
    logoTile(ctx, lt, { name: 'googlegemini', cx: 810, cy: 450, size: 110, delay: .4 });
    textFx(ctx, lt, { style: 'slideDown', text: 'tokens en 2026', x: CX, y: 610, size: 40, color: C.ink, delay: .7, hold: 4.2, weight: 800, align: 'center', font: 'Inter Display' });
    const fq = v => v >= 1000 ? (v / 1000).toFixed(v >= 15000 ? 0 : 1).replace('.', ',') + ' Q' : Math.round(v) + ' T';
    bars(ctx, lt, { x: 150, y: 690, w: 780, max: 15000, gap: 120, delay: 1.0, items: [{ label: 'Sortie des modèles', value: 15000, color: C.blue, fmt: fq }, { label: 'Web public indexé', value: 602, color: C.grey, fmt: fq }] });
    callout(ctx, lt, { x: 120, y: 990, w: 840, text: 'Q = quadrillion · T = mille milliards', color: C.blue, delay: 3.0, size: 30 });
  });
  // 2. dépassé début février (10,4–14)
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    timeline(ctx, lt, { x: 220, y: 520, step: 190, delay: .2, events: [{ date: 'début févr. 2026', label: 'sortie > web public', color: C.red }, { date: 'fin d\'été 2026', label: 'sortie > textes privés', color: C.amber }] });
    stamp(ctx, lt, { text: 'DÉPASSÉ', cx: 700, cy: 1000, color: C.red, delay: 1.9 });
  });
  // 3. 1,7 fois tout ce que les humains ont écrit (14–18,2)
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    const stack = (cx, n, col, d) => { for (let i = 0; i < n; i++) { const q = ease.out(seg(lt, d + i * .07, d + i * .07 + .3)); if (q <= 0) continue; const part = i === n - 1 && n === 9 ? .7 : 1; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(cx - 80, 1040 - (i + 1) * 36 + 36 * (1 - part) - (1 - q) * 20, 160, 30 * part + (part < 1 ? 0 : 0), 8); ctx.fill(); ctx.restore(); } };
    stack(250, 9, C.grey, .2); stack(830, 15, C.blue, .5);
    textFx(ctx, lt, { style: 'focus', text: '1,7×', x: CX, y: 770, size: 76, color: C.blue, delay: 1.4, hold: 2.6, weight: 800, align: 'center', font: 'Inter Display' });
    circle(ctx, lt, { cx: CX, cy: 750, rx: 130, ry: 66, color: C.blue, delay: 2.3 });
    txt(ctx, 'texte humain', 250, 1100, 30, C.ink, { weight: 700, align: 'center' }); txt(ctx, '8,7 Q', 250, 1148, 32, C.grey, { font: 'JetBrains Mono', weight: 700, align: 'center', ls: 0 });
    txt(ctx, 'sortie des modèles', 830, 1100, 30, C.ink, { weight: 700, align: 'center' }); txt(ctx, '15 Q', 830, 1148, 32, C.blue, { font: 'JetBrains Mono', weight: 700, align: 'center', ls: 0 });
  });
  // 4. projection 2027 : tous les 5 jours, 2028 : tous les 2 jours (18,2–23,2)
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    sparkline(ctx, lt, { x: 170, y: 470, w: 740, h: 240, data: [15, 44, 130], color: C.red, delay: .2 });
    txt(ctx, '15 Q', 170, 790, 30, C.grey, { font: 'JetBrains Mono', weight: 700, ls: 0 }); txt(ctx, '130 Q', 910, 790, 30, C.red, { font: 'JetBrains Mono', weight: 700, align: 'right', ls: 0 });
    textFx(ctx, lt, { style: 'slideLeft', text: '2027 : tous les 5 jours', x: CX, y: 920, size: 46, color: C.ink, delay: 1.2, hold: 3.4, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'blur', text: '2028 : tous les 2 jours', x: CX, y: 1010, size: 46, color: C.red, delay: 2.8, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'projection', cx: CX, cy: 1120, color: C.amber, delay: 3.4 });
  });
  // 5. estimations : Chine inconnue, web public incertain (23,2–28,2)
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    ctx.save(); ctx.globalAlpha = ease.out(seg(lt, .1, .5)); icon2(ctx, 'globe', 300, 500, 150, C.ink); ctx.restore();
    iconIn(ctx, lt, { name: 'question', cx: 440, cy: 450, size: 70, color: C.amber, delay: .6 });
    textFx(ctx, lt, { style: 'wipe', text: 'Chine : grande inconnue', x: 540, y: 520, size: 34, color: C.ink, delay: .5, hold: 4.0, weight: 800, align: 'left' });
    const px = v => 170 + 740 * ((Math.log10(v) - 2) / (Math.log10(3000) - 2)), q = ease.out(seg(lt, 2.2, 2.9));
    txt(ctx, 'web public indexé : fourchette à 95 %', CX, 820, 30, C.ink, { weight: 700, align: 'center' });
    ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(170, 890, 740, 24, 12); ctx.fill();
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.roundRect(px(130), 890, (px(2100) - px(130)) * q, 24, 12); ctx.fill();
    if (q > .95) { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(px(602), 902, 18, 0, 7); ctx.fill(); }
    txt(ctx, '130 T', px(130), 970, 26, C.grey, { font: 'JetBrains Mono', weight: 700, align: 'center', ls: 0 }); txt(ctx, '2 100 T', px(2100), 970, 26, C.grey, { font: 'JetBrains Mono', weight: 700, align: 'center', ls: 0 });
    txt(ctx, '602 T', px(602), 970, 26, C.ink, { font: 'JetBrains Mono', weight: 700, align: 'center', ls: 0 }); ctx.restore();
    badge(ctx, lt, { text: 'estimations, pas des mesures', cx: CX, cy: 1100, color: C.amber, delay: 3.3, size: 28 });
  });
  // 6. commentaires HN : beaucoup de tokens jamais lus (28,2–33)
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    waveform(ctx, lt, { x: 240, y: 440, w: 600, h: 110, color: C.blue, delay: .1 });
    badge(ctx, lt, { text: 'raisonnements internes', cx: CX, cy: 680, color: C.grey, delay: .9 });
    badge(ctx, lt, { text: 'appels d\'outils', cx: CX, cy: 780, color: C.grey, delay: 1.5 });
    iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 950, size: 110, color: C.red, delay: 2.2 });
    lowerThird(ctx, lt, { x: 120, y: 1080, text: 'Commentaires de Hacker News', sub: 'pas de mesure, un avis', delay: 3.0, color: C.amber });
  });
  // 7. appel à l'action
  if (t >= NARR[7][0] && t < NARR[7][1]) { const k = t - NARR[7][0], WORD = 'VOLUME', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[7][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[8][0] - .3, NARR[8][0])); if (f > 0 && f < 1 || (t >= NARR[8][0] - .3 && t < NARR[8][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 8, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 9, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['ycombinator', null], ['openai', null], ['anthropic', null], ['googlegemini', null]])]);
