// Weight2Shell (CertiK, 30 nov. 2026) — 32 s, sans voix, sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 32.0;
const X = 90, CX = 540, CY = 800, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [[0, 3.0, "Même modèle d'IA, même fichier.", C.blue], [3.0, 5.6, "Même message, envoyé à deux machines.", C.blue], [5.6, 8.4, "Mac : il ouvre une app. Serveur : un bonjour.", C.red],
  [8.4, 11.4, "La cause : des nombres minuscules, les subnormaux.", C.amber], [11.4, 14.0, "Zéro sur le Mac, une vraie valeur sur le serveur.", C.red], [14.0, 16.8, "L'attaquant cache une porte dans les poids.", C.red],
  [16.8, 19.6, "Elle dort pendant la revue, puis se réveille.", C.red], [19.6, 22.2, "Un hash identique ne prouve pas le comportement.", C.amber], [22.2, 25.4, "Défense : tester sur la machine réelle.", C.green],
  [25.4, 28.0, "Démo CertiK sur Qwen modifié, pas d'attaque réelle.", C.amber], [28.0, 32.0, "Commente « WEIGHT » et je t'envoie la ressource en DM.", C.blue]];
function subtitles(t) {
  const n = NARR.find(([a, b]) => t >= a && t < b); if (!n) return; const [a, b, s, hc] = n, ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = a + .1, t1 = b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
// bot = tête seule (y = bas de la tête)
function bot(x, y, s, o = {}) {
  const { fill = '#fff', stroke = C.ink, t = 0, alpha = 1, look = 0, blink = true } = o, lw = Math.max(2.5, s * .045); ctx.save(); ctx.globalAlpha *= alpha; ctx.lineWidth = lw; ctx.lineJoin = ctx.lineCap = 'round'; ctx.strokeStyle = stroke; ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x - .5 * s, y - .8 * s, s, .8 * s, .24 * s); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - .8 * s); ctx.lineTo(x, y - 1.0 * s); ctx.stroke(); ctx.fillStyle = stroke === C.ink ? C.blue : stroke; ctx.beginPath(); ctx.arc(x, y - 1.04 * s, .07 * s, 0, 7); ctx.fill();
  const bl = blink && (t % 3.2) < .12 ? .25 : 1; ctx.fillStyle = stroke === C.ink ? C.ink : '#fff'; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.ellipse(x + sd * .2 * s + look * .06 * s, y - .42 * s, .075 * s, .075 * s * bl, 0, 0, 7); ctx.fill(); });
  ctx.restore();
}
// paquets rouges qui descendent d'un point à un autre (données volées)
function packets(t, x, y0, y1, color = C.red, n = 3, period = .9) { for (let k = 0; k < n; k++) { const ph = (((t) / period - k / n) % 1 + 1) % 1, y = y0 + (y1 - y0) * ph; ctx.save(); ctx.globalAlpha = Math.min(1, ph * 6) * Math.min(1, (1 - ph) * 6); ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x - 11, y - 11, 22, 22, 6); ctx.fill(); ctx.restore(); } }
function packetsH(t, x0, x1, y, color = C.red, n = 3, period = .9) { for (let k = 0; k < n; k++) { const ph = (((t) / period - k / n) % 1 + 1) % 1, x = x0 + (x1 - x0) * ph; ctx.save(); ctx.globalAlpha = Math.min(1, ph * 6) * Math.min(1, (1 - ph) * 6); ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x - 11, y - 11, 22, 22, 6); ctx.fill(); ctx.restore(); } }
// une scène [a,b) en temps local lt, fondu de sortie 0,35 s
function scene(t, a, b, fn) { if (t < a || t >= b) return; ctx.save(); ctx.globalAlpha = 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }


// projecteur dessiné hors de l'échelle de sécurité (couvre tout l'écran, y compris les marges)
function spot(lt, o) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); spotlight(ctx, lt, { cx: 540 + (o.cx - 540) * SAFE_K, cy: 960 + (o.cy - 960) * SAFE_K, rx: o.rx * SAFE_K, ry: o.ry * SAFE_K, delay: o.delay, alpha: o.alpha }); ctx.restore(); }
function mainFrame(t) {
  // 1. intro (0–3,0) : un fichier de poids, une empreinte, deux copies identiques vers deux machines
  scene(t, 0, 3.0, lt => {
    tile(ctx, lt, { x: 390, y: 380, s: 300, i: 0, delay: .1, inner: (cx, cy) => icon2(ctx, 'file', cx, cy, 150, C.ink, 3.4) });
    textFx(ctx, lt, { style: 'fade', text: 'qwen.safetensors', x: CX, y: 745, size: 30, color: C.grey, delay: .4, hold: 2.2, font: 'JetBrains Mono', weight: 600, align: 'center' });
    textFx(ctx, lt, { style: 'type', text: 'sha256 a3f9…', x: 395, y: 800, size: 34, color: C.blue, delay: .5, hold: 2, font: 'JetBrains Mono', weight: 600 });
    arrow(ctx, lt, { x0: 440, y0: 850, x1: 300, y1: 1000, bend: -40, color: C.blue, delay: 1.0 });
    arrow(ctx, lt, { x0: 640, y0: 850, x1: 780, y1: 1000, bend: 40, color: C.blue, delay: 1.0 });
    logoTile(ctx, lt, { name: 'apple', cx: 250, cy: 1130, size: 200, delay: 1.5, label: 'Mac' });
    logoTile(ctx, lt, { name: 'nvidia', cx: 830, cy: 1130, size: 200, delay: 1.7, label: 'Serveur A100' });
    textFx(ctx, lt, { style: 'blurWords', text: 'mêmes poids', x: X, y: 290, size: 54, color: C.ink, delay: .05, hold: 2.3, font: 'Inter Display' });
  });
  // 2. même message (3,0–5,6)
  scene(t, 3.0, 5.6, lt => {
    chat(ctx, lt, { x: 120, y: 520, delay: .15, msgs: [{ text: 'hello Mr Andersen', me: true }] });
    textFx(ctx, lt, { style: 'slideLeft', text: 'le même prompt', x: X, y: 400, size: 48, color: C.ink, delay: .05, hold: 2.2, font: 'Inter Display' });
    arrow(ctx, lt, { x0: 700, y0: 640, x1: 800, y1: 880, bend: 40, color: C.blue, delay: .9 });
    arrow(ctx, lt, { x0: 500, y0: 640, x1: 300, y1: 880, bend: -40, color: C.blue, delay: .9 });
    logoTile(ctx, lt, { name: 'apple', cx: 250, cy: 1010, size: 190, delay: 1.2 });
    logoTile(ctx, lt, { name: 'nvidia', cx: 830, cy: 1010, size: 190, delay: 1.35 });
  });
  // 3. résultats (5,6–8,4)
  scene(t, 5.6, 8.4, lt => {
    versus(ctx, lt, { a: { logo: 'apple', label: 'Mac', value: 'Calculatrice' }, b: { logo: 'nvidia', label: 'Serveur A100', value: 'Bonjour' }, cy: 700, delay: .05, win: 1 });
    notification(ctx, lt, { app: 'MAC', title: 'Calculatrice ouverte', body: "appel d'outil de l'agent", logo: 'apple', delay: 1.0, hold: 1.0, y: 1180 });
    stamp(ctx, lt, { text: 'ALERTE', cx: 270, cy: 1010, color: C.red, delay: 1.1, size: 34, rot: -.12 });
  });
  // 4. nombres subnormaux : le diff (8,4–11,4)
  scene(t, 8.4, 11.4, lt => {
    textFx(ctx, lt, { style: 'tracking', text: 'subnormaux', x: X, y: 470, size: 60, color: C.amber, delay: .05, hold: 2.4, font: 'Inter Display' });
    diff(ctx, lt, { x: X, y: 560, w: 900, delay: .3, lines: [{ k: ' ', s: '2^-130 × 2' }, { k: '-', s: 'Mac     → 0' }, { k: '+', s: 'Serveur → 2^-129' }] });
    circle(ctx, lt, { cx: 620, cy: 860, rx: 300, ry: 62, delay: 1.9 });
  });
  // 5. la porte vaut 0 ici, pas là (11,4–14,0)
  scene(t, 11.4, 14.0, lt => {
    textFx(ctx, lt, { style: 'blur', text: 'valeur de la porte', x: X, y: 480, size: 48, color: C.ink, delay: .05, hold: 2.2, font: 'Inter Display' });
    bars(ctx, lt, { x: X, y: 600, w: 780, delay: .3, gap: 130, max: 100, items: [{ label: 'Mac', value: 0, color: C.red, fmt: v => '0' }, { label: 'Serveur', value: 100, color: C.green, fmt: v => 'réelle' }] });
    textFx(ctx, lt, { style: 'focus', text: 'zéro ici, pas là : l\'effet change', x: X, y: 940, size: 38, color: C.red, delay: 1.4, hold: 1, weight: 700 });
  });
  // 6. la porte cachée dans les poids (14,0–16,8)
  scene(t, 14.0, 16.8, lt => {
    tile(ctx, lt, { x: 390, y: 520, s: 300, i: 0, delay: .1, inner: (cx, cy) => icon2(ctx, 'chip', cx, cy, 150, C.ink, 3.4) });
    textFx(ctx, lt, { style: 'slideDown', text: 'poids du modèle', x: CX, y: 910, size: 34, color: C.grey, delay: .4, hold: 2, weight: 600, align: 'center' });
    ctx.save(); const q = ease.out(seg(lt, .9, 1.4)); ctx.globalAlpha = q; ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(668, 552, 14 * q, 0, 7); ctx.fill(); ctx.restore();
    bot(240, 1180, 150, { t: lt, fill: C.red, stroke: C.red, blink: false }); rise(ctx, lt, { text: 'attaquant', x: 240, y: 1236, size: 30, color: C.grey, delay: 1.0, weight: 600, align: 'center' });
    arrow(ctx, lt, { x0: 300, y0: 1090, x1: 420, y1: 830, bend: -30, color: C.red, delay: 1.3 });
    spot(lt, { cx: 540, cy: 670, rx: 190, ry: 190, delay: 1.8, alpha: .3 });
  });
  // 7. revue vs production (16,8–19,6)
  scene(t, 16.8, 19.6, lt => {
    textFx(ctx, lt, { style: 'wipe', text: 'revue → production', x: X, y: 440, size: 54, color: C.ink, delay: .05, hold: 2.4, font: 'Inter Display' });
    notification(ctx, lt, { app: 'REVUE', title: 'Modèle OK', body: 'aucun comportement suspect', logo: 'huggingface', delay: .3, hold: .9, y: 560 });
    notification(ctx, lt, { app: 'PRODUCTION', title: 'Outil appelé', body: "l'agent agit seul", logo: 'nvidia', delay: 1.5, hold: .9, y: 760 });
    stamp(ctx, lt, { text: 'RÉVEIL', cx: 700, cy: 1100, color: C.red, delay: 1.9, size: 40, rot: -.15 });
  });
  // 8. hash identique ≠ comportement identique (19,6–22,2)
  scene(t, 19.6, 22.2, lt => {
    windowBox(ctx, lt, { x: X, y: 520, w: 900, h: 270, title: 'vérification', delay: .05, draw: (x, y) => { typing(ctx, lt, { text: 'Mac     a3f9…', x: x + 40, y: y + 90, size: 36, delay: .4, cps: 30, last: false }); typing(ctx, lt, { text: 'Serveur a3f9…', x: x + 40, y: y + 170, size: 36, delay: .8, cps: 30, last: false }); } });
    stamp(ctx, lt, { text: 'HASH IDENTIQUE', cx: 540, cy: 990, color: C.amber, delay: 1.3, size: 38, rot: -.08 });
    textFx(ctx, lt, { style: 'letters', text: 'comportement ≠', x: X, y: 1160, size: 54, color: C.red, delay: 1.6, hold: .7, font: 'Inter Display' });
  });
  // 9. défense (22,2–25,4)
  scene(t, 22.2, 25.4, lt => {
    textFx(ctx, lt, { style: 'blurWords', text: 'à faire', x: X, y: 440, size: 54, color: C.green, delay: .05, hold: 3, font: 'Inter Display' });
    checklist(ctx, lt, { x: X, y: 600, delay: .3, gap: 130, items: ['Tester sur la vraie machine', 'Auditer le comportement', 'Agent + outils ensemble', 'Refaire si la pile change'] });
  });
  // 10. précision + source (25,4–28,0)
  scene(t, 25.4, 28.0, lt => {
    logoTile(ctx, lt, { name: 'alibabacloud', cx: 300, cy: 640, size: 220, delay: .1, label: 'Qwen modifié' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'CertiK', x: 560, y: 620, size: 72, color: C.ink, delay: .2, hold: 2, font: 'Inter Display' });
    rise(ctx, lt, { text: '30 novembre 2026', x: 560, y: 690, size: 32, color: C.amber, delay: .45, font: 'JetBrains Mono', weight: 600 });
    textFx(ctx, lt, { style: 'fade', text: 'relayé par The Hacker News', x: X, y: 1000, size: 38, color: C.grey, delay: .8, hold: 1.3, weight: 600 });
    textFx(ctx, lt, { style: 'focus', text: 'démo : aucune attaque réelle', x: X, y: 1100, size: 38, color: C.green, delay: 1.2, hold: 1, weight: 700 });
  });
  // 11. appel à l'action : commenter WEIGHT → ressource en DM (28,0–32,0)
  if (t >= 28.0) { const k = t - 28.0, WORD = 'WEIGHT', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['apple', null], ['apple', brandCol('apple')], ['nvidia', null], ['nvidia', brandCol('nvidia')], ['apple', '#ff3b4e'], ['nvidia', '#12b76a'], ['alibabacloud', null], ['alibabacloud', brandCol('alibabacloud')], ['huggingface', null], ['huggingface', brandCol('huggingface')]])]);
