// Forma (wrong-nebula/forma, repo qui cartonne — 5 déc. 2026) — 31,3 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 36.8;
const X = 90, CX = 540, CY = 800, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0.0, 3.8, "Imagine un Blender qui tient dans 1,7 Mo, fait pour les agents IA.", C.blue],
  [3.8, 7.7, "Il s'appelle Forma, et il a pris plus de 8 500 étoiles en seulement 3 jours !", C.amber],
  [7.7, 10.6, "C'est un moteur 3D écrit en Rust, et il est sur GitHub.", C.blue],
  [10.6, 15.1, "Pour comparer : Blender pèse 953 Mo, alors que Forma fait 1,7 Mo.", C.green],
  [15.1, 18.7, "Il démarre en 15 millisecondes, contre 1,3 seconde pour Blender.", C.green],
  [18.7, 22.3, "Toujours selon le projet, ça consomme 3,5 fois moins de tokens.", C.green],
  [22.3, 26.4, "Pour l'essayer, tape npx forma-3d, ou branche-le comme serveur MCP.", C.blue],
  [26.4, 29.9, "Petite limite : ces tests viennent du projet lui-même, pas d'un labo indépendant.", C.amber],
  [29.9, 32.4, "Il est open source, sous licence GPL-3.0.", C.green],
  [32.4, 34.2, "Le code est sur GitHub : wrong-nebula/forma.", C.blue],
  [34.2, 36.8, "Commente FORMA, et je t'envoie la ressource en DM.", C.blue]
];
const OLDW = [[0, 3.4], [3.4, 5.9], [5.9, 8.3], [8.3, 11.7], [11.7, 14.5], [14.5, 17.3], [17.3, 20.8], [20.8, 23.3], [23.3, 26.0], [26.0, 28.1], [28.1, 31.3]];   // fenêtres d'origine des scènes : le temps est déformé par ligne vers NARR
function warp(t) { for (let i = 0; i < NARR.length; i++) { const [A, B] = NARR[i], [a, b] = OLDW[i]; if (t < B || i === NARR.length - 1) return a + (t - A) / (B - A) * (b - a); } return t; }
let REAL_T = 0;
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
function scene(t, a, b, fn) {   // transition « wipe » : un balayage gauche → droite remplace la scène sortante par l'entrante (0,35 s)
  const W = .35, first = a <= .001, last = b >= DURATION - .01; if (t < (first ? a : a - W) || t >= b) return;
  const edge = p => -100 + 1280 * p, ein = first ? 1 : ease.inout(seg(t, a - W, a)), eout = last ? 0 : ease.inout(seg(t, b - W, b));
  const lo = eout > 0 ? edge(eout) : -2000, hi = ein < 1 ? edge(ein) : 5000;
  ctx.save(); ctx.beginPath(); ctx.rect(lo, 0, hi - lo, 1920); ctx.clip(); fn(Math.max(t - a, 0), b - a); ctx.restore();
  if (ein > 0 && ein < 1) { ctx.fillStyle = C.blue; ctx.fillRect(edge(ein) - 4, 0, 8, 1920); }
}
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');

function mainFrame(t) {
  ctx.save(); ctx.translate(0, Math.sin(REAL_T * 1.3 + 1) * 7);   // dérive lente : rien n'est jamais figé
  // 0. intro (0–3,4) : un cube filaire se trace, le poids de Blender fond jusqu'à 1,7 Mo
  scene(t, 0, 3.4, lt => {
    textFx(ctx, lt, { style: 'letters', text: 'Un Blender de poche', x: X, y: 400, size: 56, color: C.ink, delay: .05, hold: 3.2, out: false, font: 'Inter Display' });
    draw(ctx, lt, { path: new Path2D('M24 4l18 10v20L24 44 6 34V14zM6 14l18 10 18-10M24 24v20'), cx: CX, cy: 800, size: 340, delay: .2, color: C.blue, len: 260 });
    logoTile(ctx, lt, { name: 'blender', cx: 270, cy: 1200, size: 150, delay: 1.0 });
    textFx(ctx, lt, { style: 'slideLeft', text: '953 Mo', x: 400, y: 1215, size: 48, color: C.grey, delay: 1.2, hold: 2.2, out: false, font: 'JetBrains Mono', weight: 700 });
    if (lt > 2.1) { const q = ease.out(seg(lt, 2.1, 2.5)); ctx.save(); ctx.globalAlpha = q; txt(ctx, '→ 1,7 Mo', 400, 1285, 48, C.green, { font: 'JetBrains Mono', weight: 700, ls: 0 }); ctx.restore(); }
  });
  // 1. le repo qui cartonne (3,4–5,9) : page GitHub, étoiles, forks, anneau « 3 jours »
  scene(t, 3.4, 5.9, lt => {
    browser(ctx, lt, { x: X, y: 460, w: 900, h: 560, url: 'github.com/wrong-nebula/forma', delay: .05, draw: (xx, yy) => {
      logoTile(ctx, lt, { name: 'github', cx: xx + 80, cy: yy + 100, size: 90, delay: .2 });
      txt(ctx, 'wrong-nebula / forma', xx + 150, yy + 112, 38, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 });
      draw(ctx, lt, { path: STAR, cx: xx + 80, cy: yy + 260, size: 80, delay: .4, color: C.amber, len: 150 });
      counter(ctx, lt, { to: 8512, x: xx + 150, y: yy + 288, size: 64, color: C.amber, delay: .45, dur: 1.0 });
      txt(ctx, 'étoiles', xx + 150, yy + 340, 28, C.grey, { weight: 600, ls: 0 });
      txt(ctx, '686 forks', xx + 150, yy + 420, 32, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); } });
    ring(ctx, lt, { cx: 540, cy: 1320, r: 100, value: .5, color: C.amber, delay: .9, label: '3 j.' });
  });
  // 2. moteur 3D en Rust (5,9–8,3) : rendu du dépôt + logo Rust
  scene(t, 5.9, 8.3, lt => {
    photo(ctx, lt, { name: 'formaquad', x: 120, y: 480, w: 840, h: 560, delay: .05, credit: 'wrong-nebula/forma (GPL-3.0)' });
    logoTile(ctx, lt, { name: 'rust', cx: 270, cy: 1280, size: 170, delay: .6, label: 'Rust' });
    textFx(ctx, lt, { style: 'blurWords', text: 'moteur 3D sans GPU', x: 440, y: 1290, size: 40, color: C.ink, delay: .9, hold: 1.2, weight: 700 });
  });
  // 3. poids (8,3–11,7) : barres Blender / Forma
  scene(t, 8.3, 11.7, lt => {
    textFx(ctx, lt, { style: 'slideDown', text: 'poids installé (selon le projet)', x: X, y: 470, size: 34, color: C.grey, delay: .05, hold: 3.1, font: 'JetBrains Mono', weight: 700 });
    bars(ctx, lt, { x: 120, y: 620, w: 700, max: 953, delay: .3, gap: 150, items: [{ label: 'Blender headless', value: 953, color: C.red, fmt: v => Math.round(v) + ' Mo' }, { label: 'Forma', value: 1.7, color: C.green, fmt: v => v.toFixed(1).replace('.', ',') + ' Mo' }] });
    logoTile(ctx, lt, { name: 'blender', cx: 270, cy: 1130, size: 130, delay: 1.0 });
    textFx(ctx, lt, { style: 'tracking', text: '≈ 530× plus petit', x: 400, y: 1145, size: 40, color: C.green, delay: 1.6, hold: 1.2, weight: 700 });
  });
  // 4. démarrage (11,7–14,5) : terminal + anneau ×85
  scene(t, 11.7, 14.5, lt => {
    windowBox(ctx, lt, { x: X, y: 480, w: 900, h: 370, title: 'terminal', delay: .05, draw: (x, y) => { typing(ctx, lt, { text: 'forma eval --strict', x: x + 40, y: y + 100, size: 36, delay: .3, cps: 24, prompt: '$ ', last: lt < 1.0 });
      if (lt > 1.0) txt(ctx, '15,3 ms', x + 40, y + 200, 40, C.green, { font: 'JetBrains Mono', weight: 700, ls: 0 });
      if (lt > 1.2) txt(ctx, 'bpy : 1 306,8 ms', x + 40, y + 275, 30, C.red, { font: 'JetBrains Mono', weight: 600, ls: 0 }); } });
    ring(ctx, lt, { cx: 540, cy: 1230, r: 120, value: .93, color: C.green, delay: 1.0, label: '≈ 85×' });
    textFx(ctx, lt, { style: 'fade', text: 'même export .glb', x: CX, y: 1440, size: 32, color: C.grey, delay: 1.4, hold: .9, weight: 600, align: 'center' });
  });
  // 5. tokens (14,5–17,3)
  scene(t, 14.5, 17.3, lt => {
    textFx(ctx, lt, { style: 'focus', text: 'tokens pour l’agent', x: X, y: 480, size: 50, color: C.ink, delay: .05, hold: 2.6, font: 'Inter Display' });
    counter(ctx, lt, { to: 294661, x: X, y: 700, size: 76, color: C.grey, delay: .3, dur: .9 }); txt(ctx, 'bpy', 700, 696, 34, C.grey, { font: 'JetBrains Mono', weight: 700, ls: 0 });
    strike(ctx, lt, { x: X, y: 700, w: 245, size: 76, delay: 1.1 });
    counter(ctx, lt, { to: 84551, x: X, y: 900, size: 88, color: C.green, delay: .8, dur: .9 }); txt(ctx, 'Forma', 700, 896, 34, C.green, { font: 'JetBrains Mono', weight: 700, ls: 0 });
    underline(ctx, lt, { x: X, y: 925, w: 250, delay: 1.5 });
    icon2(ctx, 'chip', 540, 1250, 200, C.blue, 3.6);
  });
  // 6. l'essayer (17,3–20,8) : npx + MCP + souris
  scene(t, 17.3, 20.8, lt => {
    windowBox(ctx, lt, { x: X, y: 480, w: 900, h: 260, title: 'terminal', delay: .05, draw: (x, y) => { typing(ctx, lt, { text: 'npx -y forma-3d eval', x: x + 40, y: y + 110, size: 34, delay: .35, cps: 22, prompt: '$ ', last: true }); } });
    logoTile(ctx, lt, { name: 'npm', cx: 250, cy: 960, size: 150, delay: .8, label: 'npm' });
    const pw = ease.out(seg(lt, 1.2, 1.7)); ctx.save(); ctx.globalAlpha = pw; ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(574, 880, 380, 140, 30); ctx.fill(); txt(ctx, 'serveur MCP', 764, 965, 38, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); ctx.restore();
    mouse(ctx, lt, { from: [300, 1350], to: [820, 990], delay: 1.5, click: true, color: C.ink });
    textFx(ctx, lt, { style: 'fade', text: '4 outils : eval · inspect · tx · export', x: CX, y: 1220, size: 28, color: C.grey, delay: 2.3, hold: .9, font: 'JetBrains Mono', weight: 600, align: 'center' });
  });
  // 7. limite (20,8–23,3)
  scene(t, 20.8, 23.3, lt => {
    icon2(ctx, 'eye', 540, 640, 260, C.amber, 3.6);
    textFx(ctx, lt, { style: 'blur', text: 'Tests faits par le projet', x: CX, y: 920, size: 52, color: C.ink, delay: .3, hold: 1.8, font: 'Inter Display', align: 'center' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'pas vérifiés indépendamment', x: CX, y: 1010, size: 34, color: C.amber, delay: .8, hold: 1.4, weight: 700, align: 'center' });
    stamp(ctx, lt, { text: 'À RECOUPER', cx: 540, cy: 1230, color: C.amber, delay: 1.2, size: 44, rot: -.1 });
  });
  // 8. licence (23,3–26,0)
  scene(t, 23.3, 26.0, lt => {
    logoTile(ctx, lt, { name: 'github', cx: 540, cy: 700, size: 230, delay: .1 });
    textFx(ctx, lt, { style: 'type', text: 'GPL-3.0-or-later', x: 290, y: 1000, size: 56, color: C.ink, delay: .5, hold: 1.8, font: 'JetBrains Mono' });
    icon2(ctx, 'unlock', 540, 1220, 150, C.green, 3.6);
  });
  // 9. source (26,0–28,1)
  scene(t, 26.0, 28.1, lt => {
    logoTile(ctx, lt, { name: 'github', cx: 300, cy: 700, size: 190, delay: .05, label: 'GitHub' });
    logoTile(ctx, lt, { name: 'npm', cx: 780, cy: 700, size: 190, delay: .25, label: 'forma-3d 0.4.5' });
    textFx(ctx, lt, { style: 'fade', text: 'wrong-nebula/forma', x: CX, y: 1010, size: 36, color: C.ink, delay: .5, hold: 1.2, font: 'JetBrains Mono', weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'fade', text: 'données du 5 décembre 2026', x: CX, y: 1080, size: 28, color: C.grey, delay: .8, hold: .9, font: 'JetBrains Mono', weight: 600, align: 'center' });
  });
  // 10. appel à l'action : commenter LINUX → ressource en DM (27,7–31,7)
  if (t >= 28.1) { const k = t - 28.1, WORD = 'FORMA', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .7) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.95 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 2.1) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 28.1 + 2.1, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.8, 3.1)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  ctx.restore(); subtitles(REAL_T);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); REAL_T = t; mainFrame(warp(t)); ctx.restore(); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['blender', null], ['github', null], ['rust', null], ['npm', null]]), loadImages(['formaquad'])]);
