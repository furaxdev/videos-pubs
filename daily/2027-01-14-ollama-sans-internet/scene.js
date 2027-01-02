// Lancer une IA sans internet avec Ollama (modèle local) — voix Fish « Unique » (modèle gratuit), sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 49.62;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 3.36, "Et si ton IA tournait sur ton ordinateur, même sans internet ?", C.blue],
  [3.36, 6.63, "C'est possible avec Ollama, un outil gratuit et open source.", C.green],
  [6.63, 9.49, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [9.49, 13.93, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [13.93, 17.72, "Tu l'installes sur macOS, Windows ou Linux, avec une commande du site officiel.", C.blue],
  [17.72, 21.42, "Ensuite, tu tapes ollama run, puis le nom d'un modèle, par exemple gemma4.", C.blue],
  [21.42, 24.87, "La première fois, il télécharge le modèle, et ça pèse plusieurs gigaoctets.", C.amber],
  [24.87, 28.7, "Après, le modèle tourne sur ta machine : plus besoin d'internet pour discuter avec lui.", C.green],
  [28.7, 32.9, "Et selon Ollama, quand tu l'utilises en local, ils ne voient ni tes questions ni tes données.", C.green],
  [32.9, 38.13, "Attention : Ollama propose aussi des modèles dans le cloud. Pour rester 100 % local, tu peux les désactiver.", C.amber],
  [38.13, 43.42, "Limite : le modèle doit tenir dans la mémoire de ton ordinateur. Sur une petite machine, prends une petite version.", C.red],
  [43.42, 46.62, "Et la commande ollama list te montre tous les modèles déjà téléchargés.", C.blue],
  [46.62, 49.62, "Commente « OLLAMA », et je t'envoie la ressource en message privé.", C.blue]
];
const CTA = 12, WORD = 'OLLAMA';
const WIPES = [NARR[7][0], NARR[10][0], NARR[12][0]];
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 - Math.max(0, lines.length - 3) * 62 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);



// barre rouge qui raye un élément (se trace de gauche à droite)
function slash(ctx, t, { x0, y0, x1, y1, delay = 0, color = C.red }) { const p = ease.inout(seg(t, delay, delay + .35)); if (p <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p); ctx.stroke(); ctx.restore(); }
function icon2In(ctx, t, { name, cx, cy, size, color, delay = 0 }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
const MONO = 'JetBrains Mono';
function scenes(t) {
  // 0. accroche : wifi coupé, l'IA répond quand même (illustration)
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'wifi', cx: CX, cy: 560, size: 170, color: C.grey, delay: .05 });
    slash(ctx, lt, { x0: CX - 100, y0: 470, x1: CX + 100, y1: 650, delay: .6 });
    chat(ctx, lt, { x: 140, y: 760, w: 800, delay: 1.0, msgs: [{ text: 'Tu marches sans internet ?', me: true }, { text: 'Oui, je tourne sur ton ordi.', me: false }] });
  });
  // 1. Ollama, gratuit et open source
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'ollama', cx: CX, cy: 620, size: 240, delay: .05 });
    textFx(ctx, lt, { style: 'slideDown', text: 'Ollama', x: CX, y: 880, size: 64, color: C.ink, delay: .4, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'gratuit', cx: CX - 125, cy: 1000, color: C.green, delay: 1.5 });
    badge(ctx, lt, { text: 'open source', cx: CX + 85, cy: 1000, color: C.blue, delay: 1.9 });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    iconIn(ctx, lt, { name: 'rocket', cx: CX, cy: 620, size: 120, color: C.blue, delay: .15 });
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 840, size: 130, color: C.blue, delay: .1, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 950, color: C.ink, delay: .6 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 760, delay: .1 });
    stars(ctx, lt, { cx: CX, cy: 980, value: 5, size: 70, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1120, size: 34, color: C.grey, delay: 2.2, hold: 1.6, weight: 600, align: 'center' });
  });
  // 4. installation : macOS, Windows, Linux + commande
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'apple', cx: 300, cy: 540, size: 120, delay: .05, label: 'macOS' });
    logoTile(ctx, lt, { name: 'microsoft', cx: 540, cy: 540, size: 120, delay: .2, label: 'Windows' });
    logoTile(ctx, lt, { name: 'linux', cx: 780, cy: 540, size: 120, delay: .35, label: 'Linux' });
    windowBox(ctx, lt, { x: 130, y: 720, w: 820, h: 170, title: 'terminal', delay: 1.0, draw: (xx, yy) => typing(ctx, lt, { text: 'curl -fsSL https://ollama.com/install.sh | sh', x: xx + 30, y: yy + 70, size: 23, delay: 1.5, cps: 30, prompt: '$ ' }) });
    textFx(ctx, lt, { style: 'slideDown', text: 'commande du site officiel', x: CX, y: 1010, size: 34, color: C.grey, delay: 2.2, hold: 1.2, weight: 600, align: 'center' });
  });
  // 5. ollama run gemma4
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 130, y: 500, w: 820, h: 400, title: 'terminal', delay: .05, draw: (xx, yy) => {
      typing(ctx, lt, { text: 'ollama run gemma4', x: xx + 40, y: yy + 90, size: 40, delay: .45, cps: 12, prompt: '$ ', last: lt < 2.2 });
      if (lt > 2.2) { txt(ctx, '>>>', xx + 40, yy + 200, 40, C.blue, { font: MONO, weight: 700, ls: 0 }); typing(ctx, lt, { text: 'Bonjour !', x: xx + 150, y: yy + 200, size: 40, delay: 2.5, cps: 10 }); }
    } });
    circle(ctx, lt, { cx: 555, cy: 634, rx: 88, ry: 46, color: C.blue, delay: 1.9 });
    textFx(ctx, lt, { style: 'blur', text: 'le nom du modèle', x: CX, y: 1010, size: 38, color: C.ink, delay: 2.0, hold: 1.1, weight: 700, align: 'center' });
  });
  // 6. téléchargement : plusieurs gigaoctets, la première fois
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: 'la première fois', cx: CX, cy: 500, color: C.amber, delay: .05 });
    ring(ctx, lt, { cx: CX, cy: 720, r: 120, value: 1, color: C.blue, delay: .4 });
    iconIn(ctx, lt, { name: 'download', cx: 800, cy: 640, size: 90, color: C.blue, delay: .3 });
    textFx(ctx, lt, { style: 'tracking', text: 'plusieurs gigaoctets', x: CX, y: 990, size: 52, color: C.ink, delay: 1.5, hold: 1.4, weight: 800, align: 'center' });
  });
  // 7. ensuite tout se passe en local
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    flow(ctx, lt, { x: 130, y: 520, nodes: ['question', 'ton ordi', 'réponse'], w: 230, gap: 65, delay: .2, color: C.green });
    iconIn(ctx, lt, { name: 'wifi', cx: CX, cy: 800, size: 130, color: C.grey, delay: 1.3 });
    slash(ctx, lt, { x0: CX - 80, y0: 730, x1: CX + 80, y1: 870, delay: 1.9 });
    badge(ctx, lt, { text: 'plus besoin d\u2019internet', cx: CX, cy: 990, color: C.green, delay: 2.3 });
  });
  // 8. selon Ollama : en local, ils ne voient ni tes questions ni tes données
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 580, size: 170, color: C.green, delay: .1 });
    textFx(ctx, lt, { style: 'tracking', text: 'en local', x: CX, y: 780, size: 48, color: C.ink, delay: .6, hold: 2.9, weight: 800, align: 'center' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'ni tes questions', x: 250, y: 890, size: 40, color: C.ink, delay: 2.0, hold: 1.5, weight: 700 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'ni tes données', x: 250, y: 960, size: 40, color: C.ink, delay: 2.6, hold: .9, weight: 700 });
    badge(ctx, lt, { text: 'selon Ollama', cx: CX, cy: 1070, color: C.grey, delay: 1.0 });
  });
  // 9. modèles cloud : désactivables
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    icon2In(ctx, lt, { name: 'cloud', cx: CX, cy: 580 + Math.sin(lt * 2.4) * 14, size: 180, color: C.amber, delay: .1 });
    badge(ctx, lt, { text: 'modèles dans le cloud', cx: CX, cy: 740, color: C.amber, delay: .8 });
    slash(ctx, lt, { x0: CX - 110, y0: 490, x1: CX + 110, y1: 670, delay: 3.0 });
    codeBlock(ctx, lt, { x: 190, y: 830, w: 700, delay: 2.6, size: 36, lines: [[['OLLAMA_NO_CLOUD', '#A9BCFF'], ['=1', '#ffffff']]] });
    badge(ctx, lt, { text: '100 % local', cx: CX, cy: 1040, color: C.green, delay: 3.6 });
  });
  // 10. limite : la mémoire
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    gauge(ctx, lt, { cx: CX, cy: 720, r: 190, value: .9, color: C.red, delay: .2, label: 'mémoire' });
    bars(ctx, lt, { x: 160, y: 870, w: 760, delay: 2.6, items: [{ label: 'gemma4:31b', value: 20, color: C.red, fmt: () => '19–20 Go' }, { label: 'gemma4:e2b', value: 4.6, color: C.green, fmt: () => '4,6–7,5 Go' }] });
    badge(ctx, lt, { text: 'petite version', cx: CX, cy: 1120, color: C.green, delay: 3.6 });
  });
  // 11. ollama list
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 130, y: 500, w: 820, h: 420, title: 'terminal', delay: .05, draw: (xx, yy) => {
      typing(ctx, lt, { text: 'ollama list', x: xx + 40, y: yy + 90, size: 40, delay: .35, cps: 14, prompt: '$ ', last: false });
      fileTree(ctx, lt, { x: xx + 40, y: yy + 190, size: 34, gap: 70, delay: 1.4, items: [{ name: 'gemma4:latest' }, { name: 'gemma4:e2b' }, { name: 'embeddinggemma' }] });
    } });
    textFx(ctx, lt, { style: 'focus', text: 'tes modèles téléchargés', x: CX, y: 1030, size: 38, color: C.ink, delay: 1.8, hold: .8, weight: 700, align: 'center' });
  });
}

function mainFrame(t) {
  scenes(t);
  // 9. appel à l'action
  if (t >= NARR[CTA][0] && t < NARR[CTA][1]) { const k = t - NARR[CTA][0], inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[CTA][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }

  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['ollama', null],['apple', null],['microsoft', null],['linux', null]]), loadImages([])]);
