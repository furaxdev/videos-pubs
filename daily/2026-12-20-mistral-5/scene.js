// Mistral 5 Nano et Flash (17 déc. 2026) — voix de secours Chatterbox, sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 42.03;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 3.64, "Mistral vient de sortir deux modèles à poids ouverts, Nano et Flash, et ça buzze sur Hacker News.", C.blue],
  [3.64, 7.97, "Annoncés le 17 décembre en préversion, ils ont été développés avec Nvidia.", C.amber],
  [7.97, 13.19, "Nano a 95 milliards de paramètres, dont 7 actifs, et tient sur une seule carte Nvidia Hopper, selon Mistral.", C.blue],
  [13.19, 16.52, "Flash est plus gros : 422 milliards de paramètres, dont 24 actifs.", C.blue],
  [16.52, 19.31, "Tous deux lisent texte et images, avec un million de jetons de contexte.", C.blue],
  [19.31, 24.6, "Flash coûte 0,21 $ le million de jetons en entrée, et Nano moitié moins.", C.blue],
  [24.6, 28.78, "Sur un test interne de code, Flash résout 77 % des tâches, contre 60 % pour Mistral Large 4.", C.green],
  [28.78, 31.61, "Mais ces chiffres viennent surtout de Mistral, et ce ne sont que des préversions.", C.amber],
  [31.61, 34.27, "Commente « NANO », et je t'envoie la ressource en message privé.", C.blue],
  [34.27, 37.42, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [37.42, 42.03, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[2][0], NARR[5][0], NARR[7][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }



function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }
function notif2(ctx, t, { app, title, body, logo, delay = 0, hold = 1.6, y = 420 }) {
  const p = ease.out(seg(t, delay, delay + .45)), o = 1 - ease.in(seg(t, delay + .45 + hold, delay + .45 + hold + .35)); if (p <= 0 || o <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p * 2) * o; ctx.translate(0, (1 - p) * -50); const x = 120, w = 840, h = 150;
  ctx.fillStyle = C.ink; ctx.globalAlpha *= .12; ctx.beginPath(); ctx.roundRect(x + 6, y + 14, w, h, 34); ctx.fill(); ctx.globalAlpha = clamp(p * 2) * o; ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, 34); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(x + 22, y + 26, 98, 98, 24); ctx.fill(); const im = logo && logoImg(logo, brandCol(logo)); if (im && im.complete) drawLogo(ctx, im, x + 71, y + 75, 50);
  txt(ctx, app, x + 142, y + 54, 22, C.grey, { font: 'JetBrains Mono', weight: 600, ls: 0 }); txt(ctx, title, x + 142, y + 92, 32, C.ink, { weight: 700 }); txt(ctx, body, x + 142, y + 126, 26, C.grey, { weight: 500, ls: -.01 }); ctx.restore();
}
function experts(ctx, lt, { x, y, cols = 19, rows = 5, cell = 38, active, delay = 0, color = C.blue }) {
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c, q = ease.out(seg(lt, delay + (c + r) * .02, delay + (c + r) * .02 + .3)); if (q <= 0) continue; const k = active.indexOf(i), on = k >= 0 ? ease.out(seg(lt, delay + 1.0 + k * .12, delay + 1.3 + k * .12)) : 0;
    ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.fillStyle = on > 0 ? color : C.mist; ctx.beginPath(); ctx.roundRect(x + c * (cell + 6), y + r * (cell + 6), cell, cell, 9); ctx.fill(); ctx.restore(); } }
const ACTIVE = [4, 17, 25, 41, 52, 66, 83];
function mainFrame(t) {
  // 0. accroche : notification HN + logo Mistral, Nano et Flash (intro « notification »)
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    notif2(ctx, lt, { app: 'Hacker News', title: 'Mistral 5 : Nano et Flash', body: 'poids ouverts · préversion', logo: 'ycombinator', delay: .15, hold: 2.2, y: 430 });
    logoTile(ctx, lt, { name: 'mistral', cx: CX, cy: 820, size: 230, delay: .6, label: 'Mistral' });
    pulse(ctx, lt, { cx: CX, cy: 820, r: 150, color: C.blue, delay: 1.2 });
    badge(ctx, lt, { text: 'Nano', cx: 340, cy: 1110, color: C.blue, delay: 1.4 });
    badge(ctx, lt, { text: 'Flash', cx: 740, cy: 1110, color: C.blue, delay: 1.65 });
  });
  // 1. annoncés le 17 décembre, préversion, avec Nvidia
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    calendar(ctx, lt, { x: 150, y: 440, w: 320, month: 'DÉC', day: 17, color: C.amber, delay: .1 });
    logoTile(ctx, lt, { name: 'nvidia', cx: 750, cy: 560, size: 210, delay: .7, label: 'avec Nvidia' });
    badge(ctx, lt, { text: 'préversion', cx: 340, cy: 930, color: C.amber, delay: 1.3 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'poids ouverts', x: CX, y: 1090, size: 52, color: C.ink, delay: 1.8, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 2. Nano : 95 Md de paramètres, 7 actifs, une seule carte
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    experts(ctx, lt, { x: 122, y: 420, active: ACTIVE, delay: .1 });
    textFx(ctx, lt, { style: 'fade', text: '95 milliards au total', x: CX, y: 760, size: 44, color: C.grey, delay: .5, hold: 3.4, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'focus', text: '7 milliards actifs', x: CX, y: 850, size: 56, color: C.blue, delay: 1.3, hold: 2.6, weight: 800, align: 'center', font: 'Inter Display' });
    iconIn(ctx, lt, { name: 'chip', cx: 250, cy: 1040, size: 110, color: C.ink, delay: 2.4 });
    badge(ctx, lt, { text: 'une seule carte Hopper', cx: 650, cy: 1040, color: C.green, delay: 2.7, size: 30 });
  });
  // 3. Flash : 422 Md, 24 actifs
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    bars(ctx, lt, { x: 150, y: 470, w: 660, max: 422, gap: 120, delay: .2, items: [
      { label: 'Nano · total', value: 95, color: C.grey, fmt: v => Math.round(v) + ' Md' }, { label: 'Nano · actifs', value: 7, color: C.blue, fmt: v => Math.round(v) + ' Md' },
      { label: 'Flash · total', value: 422, color: C.grey, fmt: v => Math.round(v) + ' Md' }, { label: 'Flash · actifs', value: 24, color: C.blue, fmt: v => Math.round(v) + ' Md' }] });
    circle(ctx, lt, { cx: 770, cy: 706, rx: 100, ry: 40, color: C.blue, delay: 1.5 });
    textFx(ctx, lt, { style: 'tracking', text: 'Md = milliards de paramètres', x: CX, y: 1100, size: 32, color: C.grey, delay: 1.9, hold: 1.2, weight: 700, align: 'center' });
  });
  // 4. texte + images, un million de jetons de contexte
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    tabs(ctx, lt, { x: 210, y: 430, items: ['Texte', 'Images'], active: 0, to: 1, at: 1.1, delay: .1, w: 320 });
    iconIn(ctx, lt, { name: 'book', cx: 380, cy: 640, size: 100, color: C.blue, delay: .5 });
    iconIn(ctx, lt, { name: 'image', cx: 700, cy: 640, size: 100, color: C.blue, delay: .8 });
    ring(ctx, lt, { cx: CX, cy: 930, r: 120, value: 1, color: C.blue, delay: .9, label: '1 M' });
    textFx(ctx, lt, { style: 'focus', text: 'jetons de contexte', x: CX, y: 1150, size: 40, color: C.ink, delay: 1.5, hold: 1.2, weight: 700, align: 'center' });
  });
  // 5. prix (par million de jetons)
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    kanban(ctx, lt, { x: 200, y: 440, colW: 330, delay: .1, cols: [{ title: 'FLASH', cards: ['entrée 0,21 $', 'sortie 0,60 $'] }, { title: 'NANO', cards: ['entrée 0,105 $', 'sortie 0,30 $'] }] });
    badge(ctx, lt, { text: 'par million de jetons', cx: CX, cy: 860, color: C.grey, delay: 1.5, size: 28 });
    textFx(ctx, lt, { style: 'blur', text: 'Nano : moitié moins', x: CX, y: 990, size: 52, color: C.green, delay: 2.0, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 6. test interne de code : 77 % contre 60 %
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    ring(ctx, lt, { cx: 330, cy: 620, r: 120, value: .77, color: C.green, delay: .2, label: '77 %' });
    ring(ctx, lt, { cx: 750, cy: 620, r: 120, value: .60, color: C.grey, delay: .5, label: '60 %' });
    textFx(ctx, lt, { style: 'slideDown', text: 'Flash', x: 330, y: 840, size: 40, color: C.ink, delay: .8, hold: 3.0, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'blur', text: 'Mistral Large 4', x: 750, y: 840, size: 34, color: C.grey, delay: 1.0, hold: 2.8, weight: 700, align: 'center' });
    pulse(ctx, lt, { cx: 330, cy: 620, r: 150, color: C.green, delay: 1.6 });
    badge(ctx, lt, { text: 'test interne : 200 tâches du dépôt', cx: CX, cy: 990, color: C.amber, delay: 1.9, size: 28 });
  });
  // 7. limite : chiffres de Mistral, préversions
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 520, size: 150, color: C.amber, delay: .1 });
    callout(ctx, lt, { x: 170, y: 680, w: 740, title: 'Chiffres annoncés par Mistral', text: 'surtout des tests internes', color: C.amber, delay: .6 });
    stamp(ctx, lt, { text: 'PRÉVERSION', cx: CX, cy: 1000, color: C.amber, delay: 1.5, rot: -.12 });
  });
  // 7. appel à l'action
  if (t >= NARR[8][0] && t < NARR[8][1]) { const k = t - NARR[8][0], WORD = 'NANO', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[8][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[9][0] - .3, NARR[9][0])); if (f > 0 && f < 1 || (t >= NARR[9][0] - .3 && t < NARR[9][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 9, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 10, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['mistral', null], ['ycombinator', null], ['nvidia', null]])]);
