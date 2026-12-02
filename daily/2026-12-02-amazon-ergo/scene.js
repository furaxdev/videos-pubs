// Amazon Ergo (annoncé le 1er déc. 2026) — 32 s, sans voix, sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 32.0;
const X = 90, CX = 540, CY = 800, SAFE_K = 840 / 900;
const NARR = [[0, 3.0, "Amazon lance Ergo, un modèle à poids ouverts.", C.blue], [3.0, 5.8, "1 100 milliards de paramètres, taillé pour coder.", C.blue], [5.8, 8.6, "Les poids se téléchargent sur Hugging Face.", C.blue],
  [8.6, 11.4, "Télécharger, modifier, héberger, même en commercial.", C.green], [11.4, 14.4, "Sur Bedrock : 1 $ l'entrée, 3 $ la sortie.", C.blue], [14.4, 17.4, "Plus de 400 tokens/s, jusqu'à 2 200 en Turbo.", C.blue],
  [17.4, 20.4, "Selon Amazon : 50 % plus rapide que Kimi K3.1 Pro.", C.blue], [20.4, 23.2, "Chiffres d'Amazon, pas un test indépendant.", C.amber], [23.2, 26.0, "Clients inquiets pour les modèles non américains.", C.amber],
  [26.0, 28.0, "Sources : Amazon, TechCrunch, CNBC.", C.blue], [28.0, 32.0, "Commente « ERGO » et je t'envoie la ressource en DM.", C.blue]];
function subtitles(t) {
  const n = NARR.find(([a, b]) => t >= a && t < b); if (!n) return; const [a, b, s, hc] = n, ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = a + .1, t1 = b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
// une scène [a,b) en temps local lt, fondu de sortie 0,35 s
function scene(t, a, b, fn) { if (t < a || t >= b) return; ctx.save(); ctx.globalAlpha = 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }


function mainFrame(t) {
  // 1. intro : une notification arrive, le logo AWS se pose (0–3,0)
  scene(t, 0, 3.0, lt => {
    textFx(ctx, lt, { style: 'blur', text: 'AWS re:Invent · 1er décembre', x: X, y: 400, size: 44, color: C.amber, delay: .05, hold: 2.3, out: false, weight: 700 });
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 990, 1920); ctx.clip(); notification(ctx, lt, { app: 'AWS · À LA UNE', title: 'Amazon Ergo', body: 'poids ouverts, pour coder', logo: 'amazonwebservices', delay: .3, hold: 1.9, y: 520 }); ctx.restore();
    logoTile(ctx, lt, { name: 'amazonwebservices', cx: CX, cy: 1000, size: 240, delay: 1.0, label: 'Amazon' });
  });
  // 2. 1 100 milliards de paramètres (3,0–5,8)
  scene(t, 3.0, 5.8, lt => {
    { const v = Math.round(1100 * ease.out(seg(lt, .1, 1.0))); txt(ctx, v >= 1000 ? '1\u202f' + String(v % 1000).padStart(3, '0') : String(v), X, 560, 96, C.blue, { font: 'Inter Display', weight: 700 }); } textFx(ctx, lt, { style: 'slideLeft', text: 'milliards de paramètres', x: X, y: 640, size: 40, color: C.grey, delay: .3, hold: 2, weight: 600 });
    ['chip', 'bug', 'cloud'].forEach((ic, i) => { const x = 120 + i * 320; tile(ctx, lt, { x, y: 800, s: 240, i, delay: .6, inner: (cx, cy) => icon2(ctx, ic, cx, cy, 110, C.ink, 3.6) });
      textFx(ctx, lt, { style: ['fade', 'tracking', 'slideDown'][i], text: ['code', 'agents', 'tâches longues'][i], x: x + 120, y: 1120, size: 30, color: C.grey, delay: 1.0 + i * .15, hold: 1.2, weight: 600, align: 'center' }); });
  });
  // 3. Hugging Face : téléchargement (5,8–8,6)
  scene(t, 5.8, 8.6, lt => {
    logoTile(ctx, lt, { name: 'huggingface', cx: CX, cy: 700, size: 240, delay: .1, label: 'Hugging Face' });
    const bq = ease.out(seg(lt, .7, 1.2)); ctx.save(); ctx.globalAlpha = clamp(bq * 2); ctx.translate(0, (1 - bq) * 30); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(270, 1010, 540, 100, 50); ctx.fill(); txt(ctx, 'télécharger', 440, 1074, 36, '#fff', { weight: 700, align: 'center' }); ctx.restore();
    mouse(ctx, lt, { from: [820, 1380], to: [740, 1080], delay: 1.2 });
    textFx(ctx, lt, { style: 'fade', text: 'vLLM · SGLang · Bedrock · SageMaker', x: CX, y: 1250, size: 30, color: C.grey, delay: 1.9, hold: .7, font: 'JetBrains Mono', weight: 600, align: 'center' });
  });
  // 4. licence (8,6–11,4)
  scene(t, 8.6, 11.4, lt => {
    textFx(ctx, lt, { style: 'letters', text: 'licence Amazon', x: X, y: 470, size: 60, color: C.ink, delay: .05, hold: 2.2, font: 'Inter Display' });
    checklist(ctx, lt, { x: 130, y: 640, items: ['télécharger', 'modifier', 'héberger soi-même', 'usage commercial'], delay: .5, gap: 120 });
    textFx(ctx, lt, { style: 'fade', text: 'avec une charte d\'usage acceptable', x: 130, y: 1220, size: 30, color: C.grey, delay: 1.6, hold: 1, weight: 600 });
  });
  // 5. prix (11,4–14,4)
  scene(t, 11.4, 14.4, lt => {
    textFx(ctx, lt, { style: 'blurWords', text: 'Prix sur Bedrock', x: X, y: 470, size: 54, color: C.ink, delay: .05, hold: 2.4, font: 'Inter Display' });
    bars(ctx, lt, { x: 130, y: 700, w: 720, max: 3, delay: .3, gap: 150, items: [{ label: 'entrée', value: 1, color: C.blue, fmt: v => v.toFixed(0) + ' $' }, { label: 'sortie', value: 3, color: C.blue, fmt: v => v.toFixed(0) + ' $' }] });
    textFx(ctx, lt, { style: 'slideDown', text: 'par million de tokens', x: 130, y: 1080, size: 34, color: C.grey, delay: 1.1, hold: 1.5, weight: 600 });
    circle(ctx, lt, { cx: 770, cy: 1000, rx: 110, ry: 60, color: C.blue, delay: 1.6 }); pulse(ctx, lt, { cx: 770, cy: 1000, r: 50, color: C.blue, delay: 2.2, n: 2, period: .8 });
  });
  // 6. vitesse (14,4–17,4)
  scene(t, 14.4, 17.4, lt => {
    textFx(ctx, lt, { style: 'tracking', text: 'tokens par seconde', x: X, y: 470, size: 54, color: C.ink, delay: .05, hold: 2.5, font: 'Inter Display' });
    bars(ctx, lt, { x: 130, y: 700, w: 700, max: 2200, delay: .3, gap: 150, items: [{ label: 'Trainium3 seul', value: 400, color: C.grey, fmt: v => '400+' }, { label: 'Ergo Turbo', value: 2200, color: C.blue, fmt: v => { const n = Math.round(v / 10) * 10; return n >= 1000 ? '2\u202f' + String(n % 1000).padStart(3, '0') : n; } }] });
    textFx(ctx, lt, { style: 'focus', text: '× 5 plus vite avec Trainium3SR', x: 130, y: 1080, size: 34, color: C.ink, delay: 1.4, hold: 1, weight: 600 });
  });
  // 7. comparaison Kimi (17,4–20,4)
  scene(t, 17.4, 20.4, lt => {
    textFx(ctx, lt, { style: 'slideLeft', text: 'minutes par tâche', x: X, y: 470, size: 54, color: C.ink, delay: .05, hold: 2.4, font: 'Inter Display' });
    bars(ctx, lt, { x: 130, y: 700, w: 700, max: 21.7, delay: .3, gap: 150, items: [{ label: 'Ergo', value: 14.3, color: C.blue, fmt: v => v.toFixed(1) + ' min' }, { label: 'Kimi K3.1 Pro', value: 21.7, color: C.grey, fmt: v => v.toFixed(1) + ' min' }] });
    rise(ctx, lt, { text: '1,41 $ contre 1,58 $ par tâche', x: 130, y: 1080, size: 34, color: C.grey, delay: 1.4, weight: 600 });
  });
  // 8. prudence : chiffres d'Amazon (20,4–23,2)
  scene(t, 20.4, 23.2, lt => {
    ticker(ctx, lt, { y: 520, items: ['DeepSWE 74,2', 'GDPval 86,2', 'ProgramBench 23,5', 'FrontierML 24,5'], speed: 120, gap: 40 });
    textFx(ctx, lt, { style: 'blur', text: 'benchmarks publiés par Amazon', x: CX, y: 650, size: 34, color: C.grey, delay: .3, hold: 1.8, weight: 600, align: 'center' });
    stamp(ctx, lt, { text: 'À VÉRIFIER', cx: CX, cy: 900, color: C.amber, delay: .9, size: 52, rot: -.1 });
    textFx(ctx, lt, { style: 'blur', text: 'pas de test indépendant', x: CX, y: 1100, size: 36, color: C.ink, delay: 1.5, hold: .9, weight: 600, align: 'center' });
  });
  // 9. pourquoi : l'accès aux modèles (23,2–26,0)
  scene(t, 23.2, 26.0, lt => {
    textFx(ctx, lt, { style: 'letters', text: 'pourquoi ?', x: X, y: 470, size: 60, color: C.ink, delay: .05, hold: 2.2, font: 'Inter Display' });
    [['globe', 'accès', C.amber], ['lock', 'sécurité', C.ink], ['file', 'règles', C.ink]].forEach(([ic, lb, col], i) => { const x = 120 + i * 320;
      tile(ctx, lt, { x, y: 640, s: 240, i, delay: .2, inner: (cx, cy) => icon2(ctx, ic, cx, cy, 110, col, 3.6) });
      textFx(ctx, lt, { style: ['slideDown', 'fade', 'tracking'][i], text: lb, x: x + 120, y: 960, size: 30, color: C.grey, delay: .6 + i * .12, hold: 1.4, weight: 600, align: 'center' }); });
    pulse(ctx, lt, { cx: 240, cy: 760, r: 64, color: C.amber, delay: 1.0, n: 2, period: 1.0 });
    textFx(ctx, lt, { style: 'blur', text: 'des clients craignent de perdre l\'accès', x: CX, y: 1090, size: 32, color: C.ink, delay: 1.4, hold: .9, weight: 600, align: 'center' });
    textFx(ctx, lt, { style: 'tracking', text: 'aux modèles non américains', x: CX, y: 1140, size: 32, color: C.ink, delay: 1.7, hold: .6, weight: 600, align: 'center' });
  });
  // 10. sources (26,0–28,0)
  scene(t, 26.0, 28.0, lt => {
    logoTile(ctx, lt, { name: 'amazonwebservices', cx: 250, cy: 640, size: 150, delay: .05 }); textFx(ctx, lt, { style: 'focus', text: 'Amazon · TechCrunch · CNBC', x: 380, y: 660, size: 36, color: C.ink, delay: .15, hold: 1.2, weight: 700 });
    { const v = Math.round(1256 * ease.out(seg(lt, .3, 1.2))); txt(ctx, v >= 1000 ? '1\u202f' + String(v % 1000).padStart(3, '0') : String(v), X, 960, 84, C.blue, { font: 'Inter Display', weight: 700 }); } textFx(ctx, lt, { style: 'fade', text: 'points sur Hacker News', x: X, y: 1030, size: 38, color: C.grey, delay: .5, hold: .6, weight: 600 });
  });
  // 11. appel à l'action : commenter ERGO → ressource en DM (27,4–31,4)
  if (t >= 28.0) { const k = t - 28.0, WORD = 'ERGO', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .7) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.95 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 2.1) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 28.0 + 2.1, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.8, 3.1)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['amazonwebservices', null], ['amazonwebservices', brandCol('amazonwebservices')], ['huggingface', null], ['huggingface', brandCol('huggingface')]])]);
