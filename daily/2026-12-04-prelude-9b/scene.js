// Prelude 9B (4 déc. 2026) — 30,6 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 30.6;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 2.4, "L'Europe sort son modèle d'IA ouvert.", C.blue],
  [2.4, 5.8, "Il s'appelle Prelude 9B, du projet OpenEuroLLM.", C.blue],
  [5.8, 8.5, "9 milliards de paramètres, 1 024 GPU.", C.blue],
  [8.5, 11.0, "10 000 milliards de tokens, 35 langues.", C.blue],
  [11.0, 13.5, "Licence Apache 2.0 : usage commercial permis.", C.green],
  [13.5, 15.8, "Co-financé par l'UE. Code et logs publiés.", C.green],
  [15.8, 18.6, "Mais c'est un modèle de base, pas un chatbot.", C.amber],
  [18.6, 21.0, "Une version instruct est en préparation.", C.amber],
  [21.0, 23.6, "Essaie-le : poids ouverts sur Hugging Face.", C.blue],
  [23.6, 27.0, "Sources : OpenEuroLLM, Hugging Face, Hacker News.", C.blue],
  [27.0, 30.6, "Commente « PRELUDE » et je t'envoie la ressource en DM.", C.blue]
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
// une scène [a,b) en temps local lt, fondu de sortie 0,35 s
function scene(t, a, b, fn) { if (t < a || t >= b) return; ctx.save(); ctx.globalAlpha = 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }

function mainFrame(t) {
  // 0. intro (0–2,4) : des « bonjour » en langues d'Europe + cercle de 12 étoiles
  scene(t, 0, 2.4, lt => {
    textFx(ctx, lt, { style: 'blurWords', text: 'Un modèle ouvert, européen', x: X, y: 330, size: 56, color: C.ink, delay: .05, hold: 2.3, out: false, font: 'Inter Display' });
    [['Bonjour', 0, 0], ['Hallo', 1, 0], ['Hola', 2, 0], ['Ciao', 0, 1], ['Olá', 1, 1], ['Hej', 2, 1]].forEach(([w, c, r], i) => { const d = .25 + i * .18, p = ease.out(seg(lt, d, d + .4)); if (p <= 0) return; const x = 120 + c * 290, y = 460 + r * 150; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 26); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(x + 8, y + 8, 260, 110, 24); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.roundRect(x, y, 260, 110, 24); ctx.fill(); ctx.stroke(); txt(ctx, w, x + 130, y + 71, 40, C.ink, { font: 'Inter Display', align: 'center', ls: 0 }); ctx.restore(); });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2 + lt * .25; draw(ctx, lt, { path: STAR, cx: CX + Math.cos(a) * 230, cy: 1130 + Math.sin(a) * 230, size: 70, delay: .6 + i * .07, color: C.blue, len: 200 }); }
  });
  // 1. le nom (2,4–5,8) : carte + cercle sur « 9B »
  scene(t, 2.4, 5.8, lt => {
    card(ctx, lt, { x: 120, y: 520, w: 780, h: 330, delay: .05 });
    textFx(ctx, lt, { style: 'letters', text: 'Prelude 9B', x: 160, y: 690, size: 72, color: C.ink, delay: .4, hold: 2.2, font: 'JetBrains Mono', weight: 700 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'OpenEuroLLM · modèle de base', x: 160, y: 780, size: 34, color: C.grey, delay: .8, hold: 1.8, weight: 600 });
    circle(ctx, lt, { cx: 549, cy: 668, rx: 76, ry: 60, color: C.blue, delay: 1.3 });
    logoTile(ctx, lt, { name: 'huggingface', cx: CX, cy: 1180, size: 200, delay: 1.5, label: 'Hugging Face' });
  });
  // 2. 9 Md de paramètres, 1 024 GPU (5,8–8,5) : grille de points
  scene(t, 5.8, 8.5, lt => {
    textFx(ctx, lt, { style: 'tracking', text: '9 milliards de paramètres', x: CX, y: 470, size: 46, color: C.ink, delay: .05, hold: 2.4, font: 'Inter Display', align: 'center' });
    const n = Math.floor(1024 * ease.out(seg(lt, .4, 1.8))); for (let i = 0; i < 1024; i++) { const c = i % 32, r = Math.floor(i / 32); ctx.fillStyle = i < n ? C.blue : '#e3e8ff'; ctx.beginPath(); ctx.arc(230 + c * 20, 600 + r * 20, 6.5, 0, 7); ctx.fill(); }
    counter(ctx, lt, { to: 1024, x: 150, y: 1320, size: 76, color: C.blue, delay: .4, dur: 1.4 });
    textFx(ctx, lt, { style: 'fade', text: 'GPU pour l’entraîner', x: 150 + 270, y: 1320, size: 38, color: C.grey, delay: 1.0, hold: 1.4, weight: 600 });
  });
  // 3. 10 000 Md de tokens, 35 langues (8,5–11,0)
  scene(t, 8.5, 11.0, lt => {
    textFx(ctx, lt, { style: 'blur', text: '≈ 10 000 milliards de tokens', x: CX, y: 470, size: 44, color: C.ink, delay: .05, hold: 2.1, font: 'Inter Display', align: 'center' });
    const L = 'en es fr de pt it pl el nl tr ro hu uk cs sv bg fi ca hr sk da lt bs sl nb sr sq lv mk is mt gl eu et ga'.split(' ');
    L.forEach((c, i) => { const col = i % 7, row = Math.floor(i / 7), d = .3 + i * .035, p = ease.out(seg(lt, d, d + .35)); if (p <= 0) return; const x = 135 + col * 118, y = 560 + row * 118; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 18); ctx.fillStyle = c === 'fr' ? C.blue : '#eef2ff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, 100, 92, 20); ctx.fill(); ctx.stroke(); txt(ctx, c, x + 50, y + 60, 34, c === 'fr' ? '#fff' : C.ink, { font: 'JetBrains Mono', align: 'center', ls: 0 }); ctx.restore(); });
    counter(ctx, lt, { to: 35, x: 135, y: 1250, size: 76, color: C.blue, delay: .8, dur: .9 });
    textFx(ctx, lt, { style: 'fade', text: 'langues', x: 245, y: 1250, size: 38, color: C.grey, delay: 1.1, hold: 1.2, weight: 600 });
  });
  // 4. licence Apache 2.0 (11,0–13,5)
  scene(t, 11.0, 13.5, lt => {
    icon2(ctx, lt < 1.0 ? 'lock' : 'unlock', CX, 620, 230, lt < 1.0 ? C.grey : C.green, 3.6);
    textFx(ctx, lt, { style: 'focus', text: 'Apache 2.0', x: CX, y: 960, size: 72, color: C.ink, delay: .3, hold: 2.0, font: 'JetBrains Mono', weight: 700, align: 'center' });
    stamp(ctx, lt, { text: 'USAGE COMMERCIAL OK', cx: 540, cy: 1190, color: C.green, delay: 1.2, size: 36, rot: -.06 });
  });
  // 5. UE + code et logs (13,5–15,8)
  scene(t, 13.5, 15.8, lt => {
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2; draw(ctx, lt, { path: STAR, cx: CX + Math.cos(a) * 150, cy: 620 + Math.sin(a) * 150, size: 50, delay: .05 + i * .04, color: C.blue, len: 200 }); }
    textFx(ctx, lt, { style: 'slideDown', text: 'co-financé par l’UE', x: CX, y: 880, size: 40, color: C.ink, delay: .6, hold: 1.4, font: 'Inter Display', align: 'center' });
    logoTile(ctx, lt, { name: 'github', cx: 330, cy: 1090, size: 190, delay: .8, flip: { at: 1.3, to: 'ok' }, label: 'code' });
    logoTile(ctx, lt, { name: 'huggingface', cx: 750, cy: 1090, size: 190, delay: .95, flip: { at: 1.45, to: 'ok' }, label: 'poids' });
  });
  // 6. modèle de base, pas un chatbot (15,8–18,6)
  scene(t, 15.8, 18.6, lt => {
    chat(ctx, lt, { x: 120, y: 520, w: 840, delay: .2, msgs: [{ text: 'Aide-moi à écrire un mail ?', me: true }, { text: '… et à écrire un autre mail ? Et…', me: false }] });
    stamp(ctx, lt, { text: 'PAS UN CHATBOT', cx: 540, cy: 950, color: C.amber, delay: 1.6, size: 42, rot: -.07 });
    textFx(ctx, lt, { style: 'fade', text: 'exemple illustratif', x: CX, y: 1100, size: 26, color: C.grey, delay: 1.9, hold: .5, font: 'JetBrains Mono', weight: 500, align: 'center' });
  });
  // 7. instruct en préparation (18,6–21,0) : versus
  scene(t, 18.6, 21.0, lt => {
    [[120, 'Base', 'chip', 'disponible', C.green, 0], [570, 'Instruct', 'phone', 'en cours', C.amber, .2]].forEach(([x0, n, ic, st, col, d]) => { card(ctx, lt, { x: x0, y: 500, w: 390, h: 420, delay: d, shadow: col }); if (lt > d + .25) { icon2(ctx, ic, x0 + 195, 640, 120, C.ink, 3.6); textFx(ctx, lt, { style: 'tracking', text: n, x: x0 + 195, y: 790, size: 44, color: C.ink, delay: d + .3, hold: 1.5, font: 'JetBrains Mono', weight: 700, align: 'center' }); textFx(ctx, lt, { style: 'fade', text: st, x: x0 + 195, y: 860, size: 34, color: col, delay: d + .5, hold: 1.3, weight: 700, align: 'center' }); } });
    textFx(ctx, lt, { style: 'type', text: 'chat = bientôt', x: CX, y: 1100, size: 36, color: C.amber, delay: 1.2, hold: .5, font: 'JetBrains Mono', weight: 700, align: 'center' });
  });
  // 8. essayer sur Hugging Face (21,0–23,6)
  scene(t, 21.0, 23.6, lt => {
    logoTile(ctx, lt, { name: 'huggingface', cx: CX, cy: 520, size: 200, delay: .05 });
    windowBox(ctx, lt, { x: 90, y: 780, w: 900, h: 300, title: 'terminal', delay: .3, draw: (xx, yy) => { typing(ctx, lt, { text: 'hf download openeurollm/prelude-base', x: xx + 30, y: yy + 80, size: 26, delay: .9, cps: 30, prompt: '$ ' }); txt(ctx, 'compatible transformers · vLLM · SGLang', xx + 30, yy + 170, 26, C.grey, { font: 'JetBrains Mono', weight: 600, ls: 0 }); } });
    spotlight(ctx, lt, { cx: CX, cy: 930, rx: 480, ry: 190, delay: 1.7, alpha: .55 });
  });
  // 9. sources + buzz (23,6–27,0)
  scene(t, 23.6, 27.0, lt => {
    [['OpenEuroLLM — annonce', 'globe', null, 520], ['Hugging Face — modèle', null, 'huggingface', 700], ['Hacker News — discussion', 'eye', null, 880]].forEach(([lab, ic, lg, y], i) => { const d = .1 + i * .35; card(ctx, lt, { x: X, y, w: 900, h: 130, delay: d });
      if (lg) logoTile(ctx, lt, { name: lg, cx: 190, cy: y + 65, size: 90, delay: d + .1 }); else if (lt > d + .2) icon2(ctx, ic, 190, y + 65, 70, C.blue, 3.6);
      textFx(ctx, lt, { style: i === 1 ? 'slideLeft' : 'fade', text: lab, x: 270, y: y + 80, size: 34, color: C.ink, delay: d + .25, hold: 2.2, font: 'Inter Display' }); });
    draw(ctx, lt, { path: STAR, cx: 190, cy: 1180, size: 90, delay: 1.4, color: C.amber, len: 200 }); counter(ctx, lt, { to: 854, x: 270, y: 1205, size: 76, color: C.amber, suffix: ' +', delay: 1.5, dur: 1 });
    textFx(ctx, lt, { style: 'fade', text: 'points sur Hacker News', x: 270, y: 1270, size: 30, color: C.grey, delay: 2.0, hold: 1.0, weight: 600 });
  });
  // 10. appel à l'action : commenter PRELUDE → ressource en DM (27,7–31,7)
  if (t >= 27.0) { const k = t - 27.0, WORD = 'PRELUDE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .7) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.95 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 2.1) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 27.0 + 2.1, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.8, 3.1)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['huggingface', null], ['github', null], ['huggingface', C.green], ['github', C.green]])]);
