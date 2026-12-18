// Mistral 5 Nano & Flash (annonce du 17 déc. 2026) — voix de secours Chatterbox (crédit Fish épuisé), sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 49.07;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 4.83, "Mistral sort deux modèles ouverts, Nano et Flash, et Hacker News s'emballe.", C.blue],
  [4.83, 9.49, "Flash a 422 milliards de paramètres, mais seulement 24 milliards actifs à la fois.", C.blue],
  [9.49, 14.35, "Nano en a 95 milliards, dont 7 actifs, et tient sur une seule carte NVIDIA Hopper.", C.blue],
  [14.35, 19.9, "Selon Mistral, Flash résout 77 % de ses tâches de code internes, contre 60 % pour Large 4.", C.amber],
  [19.9, 26.86, "Côté prix : 0,21 $ le million de jetons en entrée pour Flash, 0,105 $ pour Nano.", C.amber],
  [26.86, 31.43, "Les poids sont ouverts, sous une licence maison à lire de près : gratuite, sauf gros revenus.", C.green],
  [31.43, 36.75, "Limite : c'est une préversion, et la plupart des scores viennent de Mistral, pas de tests indépendants.", C.amber],
  [36.75, 40.1, "Commente « MISTRAL », et je t'envoie la ressource en message privé.", C.blue],
  [40.1, 43.98, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [43.98, 49.07, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[3][0], NARR[6][0], NARR[7][0]];   // wipe du kit aux grands changements de partie ; ailleurs : fondu
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }



function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }

function mTile(ctx, lt, { cx, cy, size = 150, delay = 0, label }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(cx, cy + (1 - p) * 40); const x = -size / 2, y = -size / 2; ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, size, size, size * .2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, size, size, size * .2); ctx.fill(); ctx.stroke(); txt(ctx, 'M', 0, size * .17, size * .52, C.amber, { font: 'Inter Display', weight: 800, align: 'center', ls: 0 }); if (label) txt(ctx, label, 0, size / 2 + 50, 28, C.grey, { weight: 700, align: 'center', ls: 0 }); ctx.restore(); }
function sbox(ctx, lt, { x, y, w, h, delay = 0, col = C.blue }) { return card(ctx, lt, { x, y, w, h, delay, shadow: col }); }
function mainFrame(t) {
  // 0. intro : notification + points HN (0–)
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    notification(ctx, lt, { app: 'MISTRAL · 17 DÉC.', title: 'Mistral 5 : Nano et Flash', body: 'poids ouverts · préversion', delay: .15, hold: 1.6, y: 420 });
    mTile(ctx, lt, { cx: 300, cy: 760, size: 150, delay: .3, label: 'Mistral' });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 780, cy: 760, size: 150, delay: .6, label: 'Hacker News' });
    pulse(ctx, lt, { cx: 780, cy: 760, r: 130, color: C.amber, delay: 1.1 });
    bigNum(lt, 1183, ' pts', CX, 1070, C.ink, 1.1, 1.0);
  });
  // 1. Flash : 422 Md de paramètres, 24 Md actifs
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'slideLeft', text: 'Flash', x: CX, y: 440, size: 64, color: C.ink, delay: .1, hold: 3.2, weight: 800, align: 'center', font: 'Inter Display' });
    heatGrid(ctx, lt, { x: 150, y: 500, cols: 11, rows: 5, cell: 54, color: C.blue, delay: .3 });
    bars(ctx, lt, { x: 150, y: 900, w: 780, items: [{ label: 'paramètres', value: 422, color: C.grey, fmt: v => Math.round(v) + ' Md' }, { label: 'actifs à la fois', value: 24, color: C.blue, fmt: v => Math.round(v) + ' Md' }], max: 422, delay: 1.2, gap: 110 });
  });
  // 2. Nano : 95 Md dont 7 actifs, 1 carte Hopper
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'blurWords', text: 'Nano', x: CX, y: 440, size: 64, color: C.ink, delay: .1, hold: 3.0, weight: 800, align: 'center', font: 'Inter Display' });
    ring(ctx, lt, { cx: 320, cy: 700, r: 120, value: 7 / 95 * 2.2, color: C.blue, delay: .3, label: '7 / 95 Md' });
    logoTile(ctx, lt, { name: 'nvidia', cx: 760, cy: 700, size: 170, delay: .7 });
    badge(ctx, lt, { text: '1 seule carte Hopper', cx: 760, cy: 880, color: C.green, delay: 1.5, size: 28 });
    textFx(ctx, lt, { style: 'tracking', text: 'poids actifs / total', x: 320, y: 930, size: 30, color: C.grey, delay: 1.2, hold: 1.8, weight: 700, align: 'center' });
  });
  // 3. benchmark interne : 77 % contre 60 % (wipe)
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    bars(ctx, lt, { x: 150, y: 520, w: 780, items: [{ label: 'Flash', value: 77, color: C.blue, fmt: v => Math.round(v) + ' %' }, { label: 'Large 4', value: 60, color: C.grey, fmt: v => Math.round(v) + ' %' }], max: 100, delay: .3, gap: 120 });
    textFx(ctx, lt, { style: 'wipe', text: 'tâches de code internes', x: CX, y: 440, size: 36, color: C.ink, delay: .1, hold: 3.0, weight: 700, align: 'center' });
    highlightBox(ctx, lt, { x: 126, y: 474, w: 828, h: 116, color: C.blue, delay: 1.6 });
    badge(ctx, lt, { text: 'selon Mistral', cx: CX, cy: 860, color: C.amber, delay: 2.0 });
    tooltip(ctx, lt, { x: 560, y: 1010, text: 'test interne, 200 PR', delay: 2.6 });
  });
  // 4. prix par million de jetons (entrée)
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    sbox(ctx, lt, { x: 130, y: 470, w: 380, h: 300, delay: .1 });
    sbox(ctx, lt, { x: 570, y: 470, w: 380, h: 300, delay: .35 });
    txt(ctx, 'Flash', 320, 560, 38, C.grey, { weight: 700, align: 'center', ls: 0 }); txt(ctx, 'Nano', 760, 560, 38, C.grey, { weight: 700, align: 'center', ls: 0 });
    textFx(ctx, lt, { style: 'blur', text: '0,21 $', x: 320, y: 690, size: 58, color: C.ink, delay: .6, hold: 3.0, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'slideDown', text: '0,105 $', x: 760, y: 690, size: 58, color: C.blue, delay: .9, hold: 2.7, weight: 800, align: 'center', font: 'Inter Display' });
    iconIn(ctx, lt, { name: 'coin', cx: CX, cy: 900, size: 80, color: C.amber, delay: 1.5 });
    textFx(ctx, lt, { style: 'fade', text: 'par million de jetons en entrée', x: CX, y: 1030, size: 34, color: C.grey, delay: 1.8, hold: 1.8, weight: 700, align: 'center' });
  });
  // 5. poids ouverts + licence maison
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    toggle(ctx, lt, { cx: 380, cy: 520, at: 1.0, delay: .2, color: C.green });
    textFx(ctx, lt, { style: 'slideDown', text: 'poids ouverts', x: 520, y: 540, size: 44, color: C.ink, delay: .4, hold: 3.0, weight: 800, align: 'left', font: 'Inter Display' });
    logoTile(ctx, lt, { name: 'huggingface', cx: CX, cy: 790, size: 150, delay: .9 });
    callout(ctx, lt, { x: 140, y: 930, w: 800, text: 'gratuite, sauf gros revenus', title: 'Licence maison', color: C.amber, delay: 1.6, size: 32 });
  });
  // 6. limite : préversion, scores du vendeur (wipe)
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'search', cx: CX, cy: 520, size: 140, color: C.ink, delay: .2 });
    stamp(ctx, lt, { text: 'PRÉVERSION', cx: CX, cy: 760, color: C.amber, delay: .9, size: 52 });
    badge(ctx, lt, { text: 'scores publiés par Mistral', cx: CX, cy: 930, color: C.amber, delay: 1.7, size: 28 });
    badge(ctx, lt, { text: 'pas de test indépendant', cx: CX, cy: 1030, color: C.red, delay: 2.3, size: 28 });
  });
  // 7. appel à l'action
  if (t >= NARR[7][0] && t < NARR[7][1]) { const k = t - NARR[7][0], WORD = 'MISTRAL', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['ycombinator', null], ['nvidia', null], ['huggingface', null]])]);
