// unkernel (pithings/unkernel, repo qui cartonne — 2 déc. 2026) — 31,7 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 29.1;
const X = 90, CX = 540, CY = 800, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 2.3, "Un vrai Linux tourne dans ton navigateur.", C.blue],
  [2.3, 5.3, "unkernel : 5 600 étoiles en 3 semaines.", C.amber],
  [5.3, 7.9, "C'est un noyau Linux compilé en WebAssembly.", C.blue],
  [7.9, 9.9, "Il démarre en moins d'une seconde.", C.green],
  [9.9, 12.5, "10 Mo à charger, rien à installer.", C.blue],
  [12.5, 15.1, "Alpine et Debian y tournent tels quels.", C.green],
  [15.1, 18.5, "Un fork : 60 µs, contre 1,2 ms sous qemu.", C.green],
  [18.5, 20.9, "Mais le code très lourd reste bien plus lent.", C.amber],
  [20.9, 23.4, "Tout est open source, licence GPL-2.0.", C.green],
  [23.4, 25.5, "Source : GitHub, pithings/unkernel.", C.blue],
  [25.5, 29.1, "Commente « LINUX » et je t'envoie la ressource en DM.", C.blue]
];
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;   // [[début parlé, fin parlée], …] mesuré sur la voix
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

function mainFrame(t) {
  // 0. intro (0–3,0) : un onglet de navigateur démarre Linux sous nos yeux (journal de démarrage, invite alpine)
  scene(t, 0, 2.3, lt => {
    textFx(ctx, lt, { style: 'blur', text: 'Linux, dans un onglet', x: X, y: 380, size: 56, color: C.ink, delay: .05, hold: 2.3, out: false, font: 'Inter Display' });
    browser(ctx, lt, { x: X, y: 480, w: 900, h: 700, url: 'unkernel.dev', delay: .1, draw: (xx, yy, ww, hh) => {
      [['[ 0.07 ] kernel : /init', .5], ['[ 0.12 ] mount : ext4, overlayfs', .9], ['[ 0.21 ] réseau : DHCP ok', 1.3]].forEach(([s, d], i) => typing(ctx, lt, { text: s, x: xx + 40, y: yy + 90 + i * 70, size: 30, delay: d, cps: 60, color: C.grey, last: false }));
      typing(ctx, lt, { text: 'uname -s', x: xx + 40, y: yy + 350, size: 34, delay: 1.2, cps: 18, prompt: 'alpine:~# ', last: lt < 1.75 });
      if (lt > 1.75) txt(ctx, 'Linux', xx + 40, yy + 420, 34, C.green, { font: 'JetBrains Mono', weight: 700, ls: 0 }); } });
    logoTile(ctx, lt, { name: 'linux', cx: CX, cy: 1370, size: 170, delay: 1.0 });
  });
  // 1. le repo qui cartonne (3,0–5,9) : GitHub + compteur d'étoiles + anneau « 3 semaines »
  scene(t, 2.3, 5.3, lt => {
    logoTile(ctx, lt, { name: 'github', cx: 240, cy: 640, size: 200, delay: .1 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'pithings / unkernel', x: 400, y: 640, size: 44, color: C.ink, delay: .25, hold: 2, font: 'JetBrains Mono', weight: 700 });
    draw(ctx, lt, { path: STAR, cx: 190, cy: 960, size: 130, delay: .5, color: C.amber, len: 200 });
    counter(ctx, lt, { to: 5600, x: 300, y: 995, size: 96, color: C.amber, suffix: ' +', delay: .6, dur: 1.2 });
    textFx(ctx, lt, { style: 'blurWords', text: 'étoiles', x: 300, y: 1060, size: 40, color: C.grey, delay: 1.0, hold: 1.4, weight: 600 });
    ring(ctx, lt, { cx: 540, cy: 1290, r: 100, value: .75, color: C.amber, delay: 1.0, label: '3 sem.' });
    pulse(ctx, lt, { cx: 190, cy: 960, r: 70, color: C.amber, delay: 1.9, n: 2, period: 1.0 });
  });
  // 2. noyau Linux → WebAssembly (5,9–8,7)
  scene(t, 5.3, 7.9, lt => {
    logoTile(ctx, lt, { name: 'linux', cx: 230, cy: 720, size: 200, delay: .1, label: 'noyau Linux' });
    logoTile(ctx, lt, { name: 'webassembly', cx: 850, cy: 720, size: 200, delay: .45, label: 'WebAssembly' });
    arrow(ctx, lt, { x0: 350, y0: 720, x1: 730, y1: 720, bend: -90, color: C.blue, delay: .9 });
    textFx(ctx, lt, { style: 'wipe', text: 'un seul module .wasm', x: 330, y: 1130, size: 40, color: C.ink, delay: 1.1, hold: .9, font: 'JetBrains Mono', weight: 700 });
    pulse(ctx, lt, { cx: 850, cy: 720, r: 110, color: C.blue, delay: 1.5, n: 2, period: 1.0 });
  });
  // 3. démarrage < 1 s (8,7–11,7)
  scene(t, 7.9, 9.9, lt => {
    windowBox(ctx, lt, { x: X, y: 480, w: 900, h: 330, title: 'terminal', delay: .05, draw: (x, y) => { typing(ctx, lt, { text: 'npx unkernel', x: x + 40, y: y + 100, size: 36, delay: .35, cps: 24, prompt: '$ ', last: lt < .95 });
      if (lt > .95) typing(ctx, lt, { text: '', x: x + 40, y: y + 190, size: 36, delay: .95, prompt: 'alpine:~# ', last: true }); } });
    ring(ctx, lt, { cx: 540, cy: 1170, r: 120, value: 1, color: C.green, delay: .6, label: '< 1 s' });
    textFx(ctx, lt, { style: 'tracking', text: 'du lancement au terminal', x: CX, y: 1380, size: 32, color: C.grey, delay: 1.0, hold: .8, weight: 600, align: 'center' });
  });
  // 4. léger et local (11,7–14,5)
  scene(t, 9.9, 12.5, lt => {
    textFx(ctx, lt, { style: 'letters', text: 'Sur ton appareil', x: X, y: 500, size: 56, color: C.ink, delay: .05, hold: 2.2, font: 'Inter Display' });
    checklist(ctx, lt, { x: 130, y: 720, items: ['≈ 10 Mo à charger', 'Rien à installer', 'Aucun serveur'], delay: .35, gap: 130 });
    icon2(ctx, 'cloud', 800, 1180, 200, C.grey, 3.6); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.lineCap = 'round'; const q = ease.out(seg(lt, 1.4, 1.8)); ctx.globalAlpha = q; ctx.beginPath(); ctx.moveTo(700, 1280); ctx.lineTo(700 + 200 * q, 1280 - 200 * q); ctx.stroke(); ctx.restore();
  });
  // 5. Alpine et Debian tels quels (14,5–17,5)
  scene(t, 12.5, 15.1, lt => {
    logoTile(ctx, lt, { name: 'alpinelinux', cx: 280, cy: 700, size: 220, delay: .1, label: 'Alpine' });
    logoTile(ctx, lt, { name: 'debian', cx: 800, cy: 700, size: 220, delay: .3, label: 'Debian' });
    mouse(ctx, lt, { from: [150, 1050], to: [800, 760], delay: .4, click: true, color: C.ink });
    textFx(ctx, lt, { style: 'fade', text: 'programmes arm64, sans modification', x: CX, y: 1010, size: 30, color: C.grey, delay: .5, hold: 2, font: 'JetBrains Mono', weight: 600, align: 'center' });
    stamp(ctx, lt, { text: 'TELS QUELS', cx: 540, cy: 1230, color: C.green, delay: 1.3, size: 42, rot: -.1 });
  });
  // 6. performances : fork (17,5–20,8)
  scene(t, 15.1, 18.5, lt => {
    textFx(ctx, lt, { style: 'slideDown', text: 'fork + exit + wait', x: X, y: 470, size: 38, color: C.grey, delay: .05, hold: 2.3, font: 'JetBrains Mono', weight: 700 });
    bars(ctx, lt, { x: 120, y: 620, w: 700, max: 1200, delay: .3, gap: 130, items: [{ label: 'Linux natif', value: 70, color: C.grey, fmt: v => Math.round(v) + ' µs' }, { label: 'unkernel', value: 60, color: C.green, fmt: v => Math.round(v) + ' µs' }, { label: 'qemu', value: 1200, color: C.red, fmt: v => (v >= 1000 ? (v / 1000).toFixed(1).replace('.', ',') + ' ms' : Math.round(v) + ' µs') }] });
    circle(ctx, lt, { cx: 270, cy: 745, rx: 180, ry: 58, color: C.green, delay: 1.5 });
  });
  // 7. la limite : code lourd (20,5–23,3)
  scene(t, 18.5, 20.9, lt => {
    windowBox(ctx, lt, { x: X, y: 480, w: 900, h: 260, title: 'terminal', delay: .05, draw: (x, y) => { typing(ctx, lt, { text: 'apk add python3', x: x + 40, y: y + 110, size: 36, delay: .3, cps: 24, prompt: '# ', last: lt < 1.0 }); if (lt > 1.0) txt(ctx, '≈ 3,4 s', x + 40, y + 190, 36, C.amber, { font: 'JetBrains Mono', weight: 700, ls: 0 }); } });
    textFx(ctx, lt, { style: 'focus', text: 'bien derrière le natif', x: X, y: 920, size: 54, color: C.amber, delay: .7, hold: 1.0, font: 'Inter Display' });
    stamp(ctx, lt, { text: 'PLUS LENT', cx: 700, cy: 1150, color: C.amber, delay: 1.1, size: 46, rot: -.12 });
  });
  // 8. open source (23,3–25,7)
  scene(t, 20.9, 23.4, lt => {
    icon2(ctx, 'unlock', 540, 760, 320, C.green, 3.6);
    textFx(ctx, lt, { style: 'letters', text: 'GPL-2.0', x: CX, y: 1060, size: 64, color: C.ink, delay: .4, hold: 1.5, font: 'JetBrains Mono', align: 'center' });
    stamp(ctx, lt, { text: 'OPEN SOURCE', cx: 540, cy: 1250, color: C.green, delay: .9, size: 40, rot: -.1 });
  });
  // 9. source (25,7–27,7)
  scene(t, 23.4, 25.5, lt => {
    browser(ctx, lt, { x: X, y: 520, w: 900, h: 460, url: 'github.com/pithings/unkernel', delay: .05, draw: (xx, yy) => {
      txt(ctx, 'pithings / unkernel', xx + 40, yy + 100, 40, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 });
      rise(ctx, lt, { text: 'A real Linux kernel, compiled to WebAssembly.', x: xx + 40, y: yy + 170, size: 26, color: C.grey, delay: .3, font: 'JetBrains Mono', weight: 600 });
      draw(ctx, lt, { path: STAR, cx: xx + 80, cy: yy + 290, size: 70, delay: .5, color: C.amber, len: 150 }); counter(ctx, lt, { to: 5658, x: xx + 140, y: yy + 312, size: 56, color: C.amber, delay: .55, dur: .8 }); } });
    textFx(ctx, lt, { style: 'fade', text: 'données du 2 décembre 2026', x: X, y: 1060, size: 28, color: C.grey, delay: .8, hold: .8, font: 'JetBrains Mono', weight: 600 });
  });
  // 10. appel à l'action : commenter LINUX → ressource en DM (27,7–31,7)
  if (t >= 25.5) { const k = t - 25.5, WORD = 'LINUX', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .7) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.95 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 2.1) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 25.5 + 2.1, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.8, 3.1)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['linux', null], ['webassembly', null], ['github', null], ['alpinelinux', null], ['debian', null]])]);
