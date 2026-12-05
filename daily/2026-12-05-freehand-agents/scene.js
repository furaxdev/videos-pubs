// Freehand (Microsoft Research & co) — 32,2 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 32.2;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 3.2, "Des chercheurs, avec Microsoft, allègent les agents IA.", C.blue],
  [3.2, 5.2, "Leur projet s'appelle Freehand.", C.blue],
  [5.2, 8.45, "Les agents actuels fixent prompts, outils et règles.", C.amber],
  [8.45, 11.3, "Freehand : un shell, une mémoire, un compteur.", C.blue],
  [11.3, 14.35, "Un prompt de 200 mots, un seul outil : bash.", C.blue],
  [14.35, 17.2, "Le modèle règle lui-même ses délais et son contexte.", C.blue],
  [17.2, 20.6, "Il bat Codex, Claude Code et Gemini CLI, dit l'étude.", C.green],
  [20.6, 24.2, "+5,1 points en moyenne, pour 49 % de coût en moins.", C.green],
  [24.2, 26.4, "Avec des modèles plus faibles, c'est l'inverse.", C.red],
  [26.4, 29.1, "Source : préprint arXiv du 1er décembre.", C.amber],
  [29.1, 32.2, "Commente « HARNESS » et je t'envoie la ressource en DM.", C.blue]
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
function scene(t, a, b, fn) { if (t < a || t >= b) return; ctx.save(); ctx.globalAlpha = 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }
// pastille (étiquette de réglage) qui entre par la gauche et peut sortir vers la droite
function pill(ctx, lt, { label, x, y, w = 560, h = 76, delay = 0, exit = 99, color = C.ink }) {
  const pin = ease.out(seg(lt, delay, delay + .45)), pout = ease.in(seg(lt, exit, exit + .45)); if (pin <= 0 || pout >= 1) return;
  ctx.save(); ctx.globalAlpha = clamp(pin * 2) * (1 - pout); ctx.translate((1 - pin) * -80 + pout * 160, 0);
  ctx.fillStyle = C.mist; ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill(); ctx.stroke();
  txt(ctx, label, x + 36, y + h * .66, 32, color, { font: 'JetBrains Mono', weight: 700, ls: 0 }); ctx.restore(); }

function mainFrame(t) {
  // 0. intro (0–3,2) : une pile de réglages qui s'envolent, il ne reste qu'un terminal
  scene(t, 0, 3.2, lt => {
    ['prompt', 'outils', 'règles', 'délais', 'compaction', 'rappels'].forEach((s, i) => pill(ctx, lt, { label: s, x: 260, y: 360 + i * 104, w: 560, delay: .05 + i * .1, exit: .9 + i * .1, color: i % 2 ? C.blue : C.ink }));
    windowBox(ctx, lt, { x: 140, y: 1010, w: 800, h: 250, title: 'freehand', delay: 1.9, draw: (xx, yy) => { typing(ctx, lt, { text: 'bash', x: xx + 40, y: yy + 110, size: 46, delay: 2.3, cps: 12, prompt: '$ ' }); } });
  });
  // 1. Freehand : la page du projet (3,2–5,2)
  scene(t, 3.2, 5.2, lt => {
    textFx(ctx, lt, { style: 'letters', text: 'Freehand', x: X, y: 420, size: 76, color: C.blue, delay: .05, hold: 1.7, font: 'Inter Display' });
    browser(ctx, lt, { x: 90, y: 560, w: 900, h: 560, url: 'microsoft.github.io/FreeHand', delay: .25, draw: (xx, yy, ww, hh) => {
      txt(ctx, 'The Bitter Lesson', xx + 40, yy + 110, 44, C.ink, { font: 'Inter Display', weight: 800 }); txt(ctx, 'comes to Agent Harnesses', xx + 40, yy + 170, 44, C.blue, { font: 'Inter Display', weight: 800 });
      icon2(ctx, 'chip', xx + 110, yy + 330, 130, C.blue, 3.6); txt(ctx, 'Microsoft Research', xx + 220, yy + 320, 30, C.ink, { weight: 700, ls: -.02 }); txt(ctx, '+ 3 universités', xx + 220, yy + 366, 28, C.grey, { weight: 600, ls: -.02 }); } });
    textFx(ctx, lt, { style: 'fade', text: 'préprint · 1er déc. 2026', x: CX, y: 1310, size: 30, color: C.grey, delay: .9, hold: .9, weight: 600, align: 'center', font: 'JetBrains Mono' });
  });
  // 2. les agents actuels fixent tout (5,2–8,45)
  scene(t, 5.2, 8.45, lt => {
    [{ name: 'openai', l: 'Codex' }, { name: 'anthropic', l: 'Claude Code' }, { name: 'googlegemini', l: 'Gemini CLI' }].forEach(({ name: n, l }, i) => logoTile(ctx, lt, { name: n, cx: 240 + i * 300, cy: 560, size: 170, delay: .05 + i * .15, label: l }));
    [['prompt fixe', 'lock'], ['outils fixes', 'lock'], ['délais fixes', 'lock']].forEach(([s, ic], i) => { const d = 1.0 + i * .35; card(ctx, lt, { x: 120, y: 880 + i * 150, w: 840, h: 112, delay: d, shadow: C.amber }); if (lt > d + .2) icon2(ctx, ic, 200, 936 + i * 150, 60, C.amber, 3.6); textFx(ctx, lt, { style: i === 1 ? 'slideLeft' : 'fade', text: s, x: 270, y: 950 + i * 150, size: 38, color: C.ink, delay: d + .2, hold: 1.8, font: 'Inter Display' }); });
  });
  // 3. un shell, une mémoire, un compteur (8,45–11,3)
  scene(t, 8.45, 11.3, lt => {
    card(ctx, lt, { x: 120, y: 480, w: 840, h: 220, delay: .05 });
    windowBox(ctx, lt, { x: 160, y: 510, w: 240, h: 160, title: '', delay: .15, draw: (xx, yy) => txt(ctx, '$', xx + 36, yy + 76, 44, C.blue, { font: 'JetBrains Mono' }) });
    textFx(ctx, lt, { style: 'slideLeft', text: 'un shell', x: 450, y: 610, size: 54, color: C.ink, delay: .3, hold: 2.2, font: 'Inter Display' });
    card(ctx, lt, { x: 120, y: 780, w: 840, h: 220, delay: .55, shadow: C.green });
    if (lt > .7) icon2(ctx, 'db', 280, 890, 120, C.green, 3.6);
    textFx(ctx, lt, { style: 'blur', text: 'une mémoire', x: 450, y: 910, size: 54, color: C.ink, delay: .75, hold: 1.8, font: 'Inter Display' });
    card(ctx, lt, { x: 120, y: 1080, w: 840, h: 220, delay: 1.05, shadow: C.amber });
    ring(ctx, lt, { cx: 280, cy: 1190, r: 62, value: .7, color: C.amber, delay: 1.25, label: '' });
    textFx(ctx, lt, { style: 'tracking', text: 'un compteur', x: 450, y: 1210, size: 54, color: C.ink, delay: 1.3, hold: 1.3, font: 'Inter Display' });
  });
  // 4. prompt de 200 mots, un seul outil (11,3–14,35)
  scene(t, 11.3, 14.35, lt => {
    counter(ctx, lt, { to: 200, x: X, y: 560, size: 130, color: C.blue, suffix: '', delay: .1, dur: .9 });
    textFx(ctx, lt, { style: 'slideDown', text: 'mots de prompt', x: 420, y: 560, size: 44, color: C.ink, delay: .35, hold: 2.5, font: 'Inter Display', weight: 700 });
    textFx(ctx, lt, { style: 'fade', text: 'décrit seulement le fonctionnement', x: X, y: 640, size: 30, color: C.grey, delay: .7, hold: 2.0, weight: 600 });
    windowBox(ctx, lt, { x: 140, y: 800, w: 800, h: 300, title: 'un seul outil', delay: 1.0, draw: (xx, yy) => { typing(ctx, lt, { text: 'bash', x: xx + 40, y: yy + 130, size: 62, delay: 1.5, cps: 9, prompt: '$ ' }); } });
  });
  // 5. le modèle règle délais et contexte (14,35–17,2)
  scene(t, 14.35, 17.2, lt => {
    card(ctx, lt, { x: 120, y: 480, w: 840, h: 250, delay: .05 });
    txt(ctx, 'délai de la commande', 170, 560, 34, C.ink, { font: 'Inter Display', weight: 700 });
    const kp = ease.inout(seg(lt, .9, 1.7)); ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(170, 620, 740, 20, 10); ctx.fill(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(170, 620, 40 + 700 * kp * .7, 20, 10); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(210 + 700 * kp * .7, 630, 24, 0, 7); ctx.fill(); ctx.stroke();
    card(ctx, lt, { x: 120, y: 820, w: 840, h: 330, delay: .45, shadow: C.green });
    txt(ctx, 'historique = un fichier', 170, 900, 34, C.ink, { font: 'Inter Display', weight: 700 });
    [0, 1, 2].forEach(i => { const rm = i === 1 ? 0 : ease.inout(seg(lt, 1.5 + i * .35, 1.9 + i * .35)); if (rm < 1) { ctx.save(); ctx.globalAlpha = 1 - rm; ctx.fillStyle = i === 1 ? C.grey : C.sky; ctx.beginPath(); ctx.roundRect(170 + rm * 60, 940 + i * 60, 620 * (i === 1 ? .8 : 1), 28, 14); ctx.fill(); ctx.restore(); } });
    mouse(ctx, lt, { from: [860, 560], to: [708, 640], delay: .4, color: C.blue, s: 2.6 });
  });
  // 6. il bat les trois harnesses : 11 / 11 (17,2–20,6)
  scene(t, 17.2, 20.6, lt => {
    ring(ctx, lt, { cx: CX, cy: 640, r: 150, value: 1, color: C.green, delay: .1, label: '11/11' });
    textFx(ctx, lt, { style: 'fade', text: 'configurations testées', x: CX, y: 900, size: 34, color: C.grey, delay: .6, hold: 2.3, weight: 600, align: 'center' });
    [{ name: 'openai', l: 'Codex' }, { name: 'anthropic', l: 'Claude Code' }, { name: 'googlegemini', l: 'Gemini CLI' }].forEach(({ name: n, l }, i) => logoTile(ctx, lt, { name: n, cx: 240 + i * 300, cy: 1130, size: 150, delay: .9 + i * .15, label: l, flip: { at: 1.7 + i * .2, to: 'dead' } }));
    stamp(ctx, lt, { text: 'SELON L\'ÉTUDE', cx: 540, cy: 1390, color: C.amber, delay: 2.4, size: 36, rot: -.08 });
  });
  // 7. +5,1 points, 49 % moins cher (20,6–24,2)
  scene(t, 20.6, 24.2, lt => {
    textFx(ctx, lt, { style: 'focus', text: '+5,1 pts', x: X, y: 560, size: 110, color: C.green, delay: .1, hold: 3.1, font: 'Inter Display', weight: 800 });
    textFx(ctx, lt, { style: 'fade', text: 'de score moyen', x: X, y: 630, size: 32, color: C.grey, delay: .5, hold: 2.7, weight: 600 });
    bars(ctx, lt, { x: X, y: 800, w: 760, max: 100, delay: .9, gap: 120, items: [{ label: 'Coût des autres harnesses', value: 100, color: C.grey, fmt: v => '100' }, { label: 'Coût de Freehand', value: 51, color: C.green, fmt: v => Math.round(v) }] });
    textFx(ctx, lt, { style: 'wipe', text: '−49 % de coût', x: X, y: 1130, size: 64, color: C.green, delay: 1.9, hold: 1.2, font: 'Inter Display', weight: 800 });
    textFx(ctx, lt, { style: 'fade', text: 'moyenne, aux prix catalogue', x: X, y: 1195, size: 28, color: C.grey, delay: 2.2, hold: 0.9, weight: 600 });
  });
  // 8. limite : modèles plus faibles (24,2–26,4)
  scene(t, 24.2, 26.4, lt => {
    card(ctx, lt, { x: 120, y: 520, w: 840, h: 200, delay: .05, shadow: C.green });
    textFx(ctx, lt, { style: 'slideLeft', text: 'modèles de pointe', x: 170, y: 610, size: 40, color: C.ink, delay: .2, hold: 1.8, font: 'Inter Display' }); textFx(ctx, lt, { style: 'fade', text: 'Freehand devant', x: 170, y: 670, size: 30, color: C.green, delay: .35, hold: 1.6, weight: 700 });
    card(ctx, lt, { x: 120, y: 800, w: 840, h: 200, delay: .4, shadow: C.red });
    textFx(ctx, lt, { style: 'slideLeft', text: 'modèles plus faibles', x: 170, y: 890, size: 40, color: C.ink, delay: .6, hold: 1.5, font: 'Inter Display' }); textFx(ctx, lt, { style: 'fade', text: 'harness d\'origine devant', x: 170, y: 950, size: 30, color: C.red, delay: .75, hold: 1.3, weight: 700 });
    circle(ctx, lt, { cx: 540, cy: 900, rx: 450, ry: 130, color: C.red, delay: 1.1 });
    stamp(ctx, lt, { text: 'LIMITE', cx: 540, cy: 1200, color: C.red, delay: 1.4, size: 40, rot: -.08 });
  });
  // 9. source : arXiv + page du projet (26,4–29,1)
  scene(t, 26.4, 29.1, lt => {
    [['arXiv 2612.02442', null, 'arxiv', 520], ['Page du projet Freehand', 'globe', null, 700], ['Microsoft Research + 3 univ.', 'chip', null, 880]].forEach(([lab, ic, lg, y], i) => { const d = .1 + i * .3; card(ctx, lt, { x: X, y, w: 900, h: 130, delay: d, shadow: i === 0 ? C.amber : C.blue });
      if (lg) logoTile(ctx, lt, { name: lg, cx: 190, cy: y + 65, size: 90, delay: d + .1 }); else if (lt > d + .2) icon2(ctx, ic, 190, y + 65, 70, C.blue, 3.6);
      textFx(ctx, lt, { style: i === 1 ? 'slideLeft' : 'fade', text: lab, x: 270, y: y + 80, size: 34, color: C.ink, delay: d + .25, hold: 2.0, font: 'Inter Display' }); });
    stamp(ctx, lt, { text: 'PRÉPRINT', cx: 540, cy: 1160, color: C.amber, delay: 1.3, size: 40, rot: -.08 });
    textFx(ctx, lt, { style: 'fade', text: '1er décembre 2026', x: CX, y: 1260, size: 30, color: C.grey, delay: 1.7, hold: .8, weight: 600, align: 'center', font: 'JetBrains Mono' });
  });
  // 10. appel à l'action : commenter HARNESS → ressource en DM (29,1–32,2)
  if (t >= 29.1) { const k = t - 29.1, WORD = 'HARNESS', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .6) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.95 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 2.1) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 29.1 + 2.1, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.7, 3.0)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['openai', null], ['anthropic', null], ['googlegemini', null], ['arxiv', null], ['openai', C.grey], ['anthropic', C.grey], ['googlegemini', C.grey]])]);
