// Modèles ouverts de portable : le retard sur les modèles de pointe (étude Epoch AI, 22/12/2026) — voix de secours Chatterbox (crédits Fish épuisés).
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = NARR_DURATION;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NCOL = [C.blue, C.amber, C.blue, C.amber, C.red, C.green, C.red, C.green, C.blue, C.blue, C.amber, C.blue, C.blue, C.blue];
const NARR = NARR_T.map((r, i) => [r[0], r[1], r[2], NCOL[i]]);
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
// ordinateur portable minimal (écran + base), texte optionnel sur l'écran
function laptop(ctx, t, { cx, cy, w = 320, delay = 0, color = C.blue, text }) { const q = ease.out(seg(t, delay, delay + .5)); if (q <= 0) return; const h = w * .62; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - q) * 24);
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(cx - w / 2 + 12, cy - h / 2 + 12, w, h, 18); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 18); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.roundRect(cx - w * .62, cy + h / 2 + 4, w * 1.24, 18, 9); ctx.fill();
  if (text) txt(ctx, text, cx, cy + 14, w * .2, color, { font: 'Inter Display', align: 'center', weight: 800, ls: -.02 }); else icon2(ctx, 'chip', cx, cy, w * .3, color);
  ctx.restore(); }
const WIPES = [NARR[2][0], NARR[6][0], NARR[9][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);

function mainFrame(t) {
  // 0. accroche : IA de pointe (nuage) → ordinateur portable, point d'interrogation sur le délai
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'server', cx: 250, cy: 470, size: 150, color: C.blue, delay: .1 });
    badge(ctx, lt, { text: 'IA de pointe', cx: 250, cy: 610, color: C.blue, delay: .4, size: 30 });
    arrow(ctx, lt, { x0: 360, y0: 470, x1: 620, y1: 520, bend: -50, color: C.grey, delay: .8 });
    laptop(ctx, lt, { cx: 740, cy: 600, w: 320, delay: .5, color: C.blue });
    pulse(ctx, lt, { cx: 740, cy: 555, r: 60, color: C.amber, delay: 1.6 });
    textFx(ctx, lt, { style: 'tracking', text: 'combien de temps ?', x: CX, y: 960, size: 56, color: C.ink, delay: 1.9, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' });
    logoTile(ctx, lt, { name: 'apple', cx: CX, cy: 1160, size: 110, delay: 2.4 });
  });
  // 1. étude du 22/12 + Hacker News (notification)
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: 'étude du 22 décembre', cx: CX, cy: 440, color: C.amber, delay: .1, size: 32 });
    notification(ctx, lt, { app: 'Hacker News', title: 'Epoch AI : modèles de portable', body: '900+ points · étude en tête de page', logo: 'ycombinator', delay: .6, hold: 2.2, y: 560 });
    ring(ctx, lt, { cx: CX, cy: 1000, r: 110, value: .9, color: C.amber, delay: 1.4, label: '900+' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'points sur Hacker News', x: CX, y: 1200, size: 36, color: C.grey, delay: 2.0, hold: 1.2, weight: 700, align: 'center' });
  });
  // 2. critères : < 40 Md de paramètres, MacBook Pro 48 Go
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    slider(ctx, lt, { x: 190, y: 540, w: 700, value: .96, delay: .2, color: C.blue, label: 'moins de 40 milliards de paramètres' });
    laptop(ctx, lt, { cx: CX, cy: 810, w: 360, delay: .9, color: C.blue, text: '48 Go' });
    logoTile(ctx, lt, { name: 'apple', cx: CX, cy: 1070, size: 120, delay: 1.5 });
    badge(ctx, lt, { text: 'MacBook Pro', cx: 760, cy: 1070, color: C.ink, delay: 1.8, size: 30 });
    bracket(ctx, lt, { x: 900, y: 650, h: 300, side: 'right', color: C.blue, delay: 2.2 });
  });
  // 3. ~11 mois de retard (timeline)
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    timeline(ctx, lt, { x: 230, y: 470, step: 200, delay: .1, events: [{ date: 'jour 0', label: 'une IA de pointe sort', color: C.blue }, { date: '+ 11 mois', label: 'même niveau sur portable', color: C.amber }] });
    textFx(ctx, lt, { style: 'fade', text: 'même niveau, plus tard', x: CX, y: 860, size: 34, color: C.grey, delay: .9, hold: 1.5, weight: 700, align: 'center' });
    bigStat(ctx, lt, { cx: CX, cy: 1040, value: 11, unit: ' mois', label: 'de retard en moyenne', color: C.amber, delay: 1.4, size: 120 });
  });
  // 4. l'écart grandit : 6,3 → 16,2 mois
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    bars(ctx, lt, { x: 160, y: 500, w: 680, max: 18, delay: .2, gap: 130, items: [{ label: 'janvier 2024', value: 6.3, color: C.amber, fmt: v => String(v).replace('.', ',') + ' mois' }, { label: 'décembre 2026', value: 16.2, color: C.red, fmt: v => String(v).replace('.', ',') + ' mois' }] });
    arrow(ctx, lt, { x0: 540, y0: 880, x1: 540, y1: 1040, bend: 0, color: C.red, delay: 1.6 });
    textFx(ctx, lt, { style: 'slideDown', text: "l'écart grandit", x: CX, y: 1130, size: 44, color: C.red, delay: 2.0, hold: 1.5, weight: 800, align: 'center' });
  });
  // 5. code en terminal : ~6 mois
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 140, y: 470, w: 800, h: 270, title: 'Terminal-Bench 4.1', delay: .1, draw: (x, y, w, h) => {
      typing(ctx, lt, { text: 'agent --tâche code', x: x + 40, y: y + 100, size: 30, delay: .6, cps: 16, prompt: '$ ', last: lt < 2.0 });
      if (lt > 2.0) txt(ctx, 'OK', x + 40, y + 170, 30, C.green, { font: 'JetBrains Mono', weight: 700, ls: 0 }); } });
    gauge(ctx, lt, { cx: CX, cy: 1000, r: 190, value: .4, color: C.green, delay: 1.2, label: '6,4 mois' });
    iconIn(ctx, lt, { name: 'code', cx: CX, cy: 1120, size: 80, color: C.green, delay: 1.8 });
  });
  // 6. connaissances brutes : 28 mois
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'book', cx: CX, cy: 470, size: 140, color: C.red, delay: .1 });
    bigStat(ctx, lt, { cx: CX, cy: 780, value: 28, unit: ' mois', label: 'pour retenir des faits', color: C.red, delay: .5, size: 120 });
    slider(ctx, lt, { x: 190, y: 1030, w: 700, value: .85, delay: 1.6, color: C.red, label: 'taille du modèle' });
    tooltip(ctx, lt, { x: 540, y: 1150, text: 'dépend surtout de la taille', delay: 2.4, color: C.ink, size: 30 });
  });
  // 7. agent de code d'une heure, trois modèles réussissent
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'clock', cx: 330, cy: 480, size: 110, color: C.blue, delay: .1 });
    badge(ctx, lt, { text: 'environ 1 h', cx: 650, cy: 480, color: C.blue, delay: .4, size: 34 });
    checklist(ctx, lt, { x: 200, y: 640, delay: .9, gap: 110, items: ['Muse Glimmer 1.5', 'Inkling 2 Mini', 'Qwen4 35B-A3B'] });
    stamp(ctx, lt, { text: 'TÂCHE RÉUSSIE', cx: CX, cy: 1110, color: C.green, delay: 2.4, rot: -.08, size: 40 });
  });
  // 8. vitesse : 157 tokens/s contre 75 en médiane
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'anthropic', cx: 780, cy: 470, size: 110, delay: .2 });
    counter(ctx, lt, { to: 157, x: 190, y: 520, size: 110, color: C.blue, suffix: '', delay: .2, dur: 1.2 });
    txt(ctx, 'tokens par seconde', 190, 590, 34, C.grey, { weight: 700 });
    table(ctx, lt, { x: 120, y: 700, cols: ['modèle', 'tokens/s'], rows: [['Qwen4 35B (portable)', '157'], ['Fable 5.2 (médiane)', '75']], colW: 420, rowH: 90, delay: 1.0 });
  });
  // 9. prévision : vers mi-2027
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    orbit(ctx, lt, { cx: CX, cy: 560, r: 170, n: 2, color: C.blue, delay: .1 });
    laptop(ctx, lt, { cx: CX, cy: 580, w: 200, delay: .3, color: C.blue });
    slider(ctx, lt, { x: 190, y: 880, w: 700, value: .75, delay: .9, color: C.blue, label: 'mi-2027 (mai à novembre)' });
    badge(ctx, lt, { text: 'selon Epoch AI', cx: CX, cy: 1000, color: C.grey, delay: 1.8, size: 30 });
    logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 1130, size: 100, delay: 2.4 });
  });
  // 10. limites
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 480, size: 130, color: C.amber, delay: 0 });
    tooltip(ctx, lt, { x: 400, y: 740, text: 'une seule tâche testée', delay: .3, color: C.ink, size: 32 });
    tooltip(ctx, lt, { x: 540, y: 880, text: 'peu de modèles record', delay: 1.4, color: C.ink, size: 32 });
    textFx(ctx, lt, { style: 'focus', text: 'à prendre avec recul', x: CX, y: 1000, size: 34, color: C.grey, delay: 1.8, hold: 1.2, weight: 700, align: 'center' });
    stamp(ctx, lt, { text: 'À NUANCER', cx: CX, cy: 1100, color: C.amber, delay: 2.2, rot: -.08, size: 42 });
  });
  // 9. appel à l'action
  if (t >= NARR[11][0] && t < NARR[11][1]) { const k = t - NARR[11][0], WORD = 'LAPTOP', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'L', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['apple', null], ['ycombinator', null], ['anthropic', null]])]);

