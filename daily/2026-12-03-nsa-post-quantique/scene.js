// NSA × post-quantique (2 déc. 2026) — 30,6 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 30.6;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 2.4, "La NSA presse de passer au post-quantique.", C.blue],
  [2.4, 5.5, "Tout part de 4 articles d'Anthropic, le 30 novembre.", C.amber],
  [5.5, 8.1, "Des modèles Claude inédits ont aidé à les écrire.", C.blue],
  [8.1, 10.8, "Un algo quantique vise deux standards de chiffrement.", C.blue],
  [10.8, 13.2, "Mais il est « galactique » : pas praticable en vrai.", C.amber],
  [13.2, 15.7, "Anthropic : aucune conséquence réelle aujourd'hui.", C.green],
  [15.7, 18.6, "La NSA : des adversaires collectent déjà du chiffré.", C.red],
  [18.6, 21.0, "Huit géants de la tech soutiennent ce conseil.", C.green],
  [21.0, 23.6, "Première étape : lister où la crypto est utilisée.", C.blue],
  [23.6, 27.0, "Sources : NSA, Anthropic, communiqué commun.", C.blue],
  [27.0, 30.6, "Commente « QUANTUM » et je t'envoie la ressource en DM.", C.blue]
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
  // 0. intro (0–2,4) : une notification d'alerte arrive, le cadenas se déverrouille
  scene(t, 0, 2.4, lt => {
    textFx(ctx, lt, { style: 'blur', text: 'Le chiffrement va changer', x: X, y: 330, size: 56, color: C.ink, delay: .05, hold: 2.3, out: false, font: 'Inter Display' });
    notification(ctx, lt, { app: 'AVIS · NSA', title: 'Passez au post-quantique', body: 'Transition immédiate conseillée', delay: .3, hold: 1.5, y: 470 });
    { const p = ease.out(seg(lt, .3, .75)), o = 1 - ease.in(seg(lt, .3 + .45 + 1.5, .3 + .45 + 1.85)); if (p > 0 && o > 0) { ctx.save(); ctx.globalAlpha = clamp(p * 2) * o; icon2(ctx, 'lock', 191 + (1 - p) * 260, 519, 56, C.blue, 3.6); ctx.restore(); } }
    icon2(ctx, lt < 1.3 ? 'lock' : 'unlock', CX, 1180, 260, lt < 1.3 ? C.blue : C.red, 3.6);
    pulse(ctx, lt, { cx: CX, cy: 1180, r: 160, color: C.red, delay: 1.3, n: 2, period: .9 });
  });
  // 1. chronologie (2,4–5,5)
  scene(t, 2.4, 5.5, lt => {
    timeline(ctx, lt, { x: 150, y: 520, step: 170, delay: .05, events: [{ date: '30 nov.', label: 'Anthropic : 4 articles', color: C.amber }, { date: '1er déc.', label: 'Avis de la NSA', color: C.amber }, { date: '2 déc.', label: 'Déclaration commune', color: C.amber }] });
    logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 1180, size: 220, delay: .4, label: 'Anthropic' });
    pulse(ctx, lt, { cx: CX, cy: 1180, r: 130, color: C.amber, delay: 1.3, n: 2, period: 1.0 });
  });
  // 2. modèles inédits (5,5–8,1)
  scene(t, 5.5, 8.1, lt => {
    logoTile(ctx, lt, { name: 'claude', cx: 260, cy: 720, size: 220, delay: .1, label: 'Claude (non publié)' });
    icon2(ctx, 'file', 820, 720, 200, C.blue, 3.6);
    arrow(ctx, lt, { x0: 380, y0: 720, x1: 700, y1: 720, bend: -80, color: C.blue, delay: .6 });
    textFx(ctx, lt, { style: 'tracking', text: '4 articles de théorie', x: X, y: 1090, size: 44, color: C.ink, delay: .8, hold: .7, font: 'Inter Display' });
    stamp(ctx, lt, { text: 'MODÈLES INÉDITS', cx: 540, cy: 1290, color: C.amber, delay: 1.3, size: 40, rot: -.08 });
  });
  // 3. deux standards visés (8,1–10,8)
  scene(t, 8.1, 10.8, lt => {
    icon2(ctx, 'chip', CX, 560, 190, C.blue, 3.6); textFx(ctx, lt, { style: 'fade', text: 'algorithme quantique', x: CX, y: 720, size: 34, color: C.grey, delay: .2, hold: 1.8, weight: 600, align: 'center' });
    [[120, 'ML-KEM', 'échange de clés', 'key', .45], [540, 'ML-DSA', 'signatures', 'file', .65]].forEach(([x0, n, sub, ic, d]) => { card(ctx, lt, { x: x0 + 0, y: 880, w: 380, h: 330, delay: d }); if (lt > d + .2) { icon2(ctx, ic, x0 + 190, 990, 100, C.blue, 3.6); textFx(ctx, lt, { style: 'tracking', text: n, x: x0 + 190, y: 1120, size: 40, color: C.ink, delay: d + .2, hold: 1.3, font: 'JetBrains Mono', weight: 700, align: 'center' }); textFx(ctx, lt, { style: 'fade', text: sub, x: x0 + 190, y: 1170, size: 28, color: C.grey, delay: d + .3, hold: 1.2, weight: 600, align: 'center' }); } });
    arrow(ctx, lt, { x0: 440, y0: 770, x1: 340, y1: 860, bend: -30, color: C.blue, delay: .35 });
    arrow(ctx, lt, { x0: 640, y0: 770, x1: 740, y1: 860, bend: 30, color: C.blue, delay: .55 });
  });
  // 4. « galactique » (10,8–13,2)
  scene(t, 10.8, 13.2, lt => {
    const sp = ease.out(seg(lt, .1, 1.3)), rot = lt * .5; ctx.save(); ctx.translate(CX, 640); ctx.rotate(rot); ctx.strokeStyle = C.blue; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); const N = 160 * sp; for (let i = 0; i <= N; i++) { const th = i / 160 * 5.2 * Math.PI, r = 14 + th * 17; i ? ctx.lineTo(Math.cos(th) * r, Math.sin(th) * r) : ctx.moveTo(Math.cos(th) * r, Math.sin(th) * r); } ctx.stroke();
    [[2.2, 120], [3.7, 190], [5.1, 250]].forEach(([th, r], i) => { const q = ease.out(seg(lt, .9 + i * .25, 1.3 + i * .25)); ctx.fillStyle = [C.amber, C.ink, C.blue][i]; ctx.beginPath(); ctx.arc(Math.cos(th + 1) * r, Math.sin(th + 1) * r, 14 * q, 0, 7); ctx.fill(); }); ctx.restore();
    textFx(ctx, lt, { style: 'focus', text: '« galactique »', x: CX, y: 1060, size: 64, color: C.amber, delay: .5, hold: 1.4, font: 'Inter Display', align: 'center' });
    stamp(ctx, lt, { text: 'PAS PRATICABLE', cx: 540, cy: 1250, color: C.amber, delay: 1.2, size: 42, rot: -.08 });
  });
  // 5. aucune conséquence réelle (13,2–15,7)
  scene(t, 13.2, 15.7, lt => {
    logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 560, size: 200, delay: .05, flip: { at: .6, to: 'ok' } });
    checklist(ctx, lt, { x: 150, y: 900, items: ['ML-KEM : toujours solide', 'ML-DSA : toujours solide'], delay: .5, gap: 130 });
    textFx(ctx, lt, { style: 'letters', text: 'selon Anthropic', x: CX, y: 1260, size: 32, color: C.grey, delay: .9, hold: .9, weight: 600, align: 'center' });
  });
  // 6. « récolter maintenant, déchiffrer plus tard » (15,7–18,6)
  scene(t, 15.7, 18.6, lt => {
    icon2(ctx, 'db', 250, 700, 190, C.blue, 3.6); icon2(ctx, 'eye', 830, 700, 190, C.red, 3.6);
    for (let i = 0; i < 4; i++) { const u = ((lt * .9 - i * .25 + 10) % 1), qx = 360 + u * 360; ctx.save(); ctx.globalAlpha = clamp(lt * 3) * Math.sin(Math.PI * u); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(qx, 680 + (i % 2) * 28 - 14, 44, 30, 8); ctx.fill(); ctx.restore(); }
    pulse(ctx, lt, { cx: 830, cy: 700, r: 100, color: C.red, delay: .6, n: 2, period: 1.0 });
    textFx(ctx, lt, { style: 'wipe', text: 'collecter maintenant', x: CX, y: 1000, size: 40, color: C.red, delay: .5, hold: 1.8, font: 'JetBrains Mono', weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'slideDown', text: 'déchiffrer plus tard', x: CX, y: 1070, size: 40, color: C.ink, delay: 1.1, hold: 1.2, font: 'JetBrains Mono', weight: 700, align: 'center' });
    ticker(ctx, lt, { y: 1260, items: ['NSA : « collecte déjà en cours »', 'données chiffrées volées aujourd’hui'], speed: 150, color: C.ink });
  });
  // 7. déclaration commune : huit géants (18,6–21,0)
  scene(t, 18.6, 21.0, lt => {
    [['anthropic', 250, 600], ['openai', 540, 600], ['google', 830, 600], ['apple', 250, 900], ['cloudflare', 540, 900], ['amazonwebservices', 830, 900]].forEach(([n, cx, cy], i) => logoTile(ctx, lt, { name: n, cx, cy, size: 180, delay: .05 + i * .1, flip: { at: .9 + i * .1, to: 'ok' } }));
    textFx(ctx, lt, { style: 'fade', text: '+ Microsoft, Oracle', x: CX, y: 1140, size: 34, color: C.grey, delay: 1.3, hold: .8, weight: 600, align: 'center', font: 'JetBrains Mono' });
  });
  // 8. première étape : lister (21,0–23,6)
  scene(t, 21.0, 23.6, lt => {
    diff(ctx, lt, { x: X, y: 520, w: 900, delay: .05, lines: [{ k: ' ', s: '# où sert la crypto ?' }, { k: '-', s: 'TLS 1.2' }, { k: '+', s: 'TLS 1.3 + profil approuvé' }] });
    textFx(ctx, lt, { style: 'type', text: 'inventaire → TLS → certificats', x: CX, y: 1010, size: 32, color: C.grey, delay: 1.2, hold: .5, font: 'JetBrains Mono', weight: 600, align: 'center' });
    textFx(ctx, lt, { style: 'fade', text: 'exemple illustratif', x: CX, y: 1080, size: 26, color: C.grey, delay: 1.5, hold: .4, font: 'JetBrains Mono', weight: 500, align: 'center' });
  });
  // 9. sources + buzz (23,6–27,0)
  scene(t, 23.6, 27.0, lt => {
    [['NSA — avis', 'lock', null, 520], ['Anthropic — 4 articles', null, 'anthropic', 700], ['OpenAI — déclaration commune', null, 'openai', 880]].forEach(([lab, ic, lg, y], i) => { const d = .1 + i * .35; card(ctx, lt, { x: X, y, w: 900, h: 130, delay: d });
      if (lg) logoTile(ctx, lt, { name: lg, cx: 190, cy: y + 65, size: 90, delay: d + .1 }); else if (lt > d + .2) icon2(ctx, ic, 190, y + 65, 70, C.blue, 3.6);
      textFx(ctx, lt, { style: i === 1 ? 'slideLeft' : 'fade', text: lab, x: 270, y: y + 80, size: 34, color: C.ink, delay: d + .25, hold: 2.2, font: 'Inter Display' }); });
    draw(ctx, lt, { path: STAR, cx: 190, cy: 1180, size: 90, delay: 1.4, color: C.amber, len: 200 }); counter(ctx, lt, { to: 1915, x: 270, y: 1205, size: 76, color: C.amber, suffix: ' +', delay: 1.5, dur: 1 });
    textFx(ctx, lt, { style: 'fade', text: 'points sur Hacker News', x: 270, y: 1270, size: 30, color: C.grey, delay: 2.0, hold: 1.0, weight: 600 });
  });
  // 10. appel à l'action : commenter LINUX → ressource en DM (27,7–31,7)
  if (t >= 27.0) { const k = t - 27.0, WORD = 'QUANTUM', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['anthropic', null], ['claude', null], ['openai', null], ['google', null], ['apple', null], ['cloudflare', null], ['amazonwebservices', null], ...['anthropic','openai','google','apple','cloudflare','amazonwebservices'].map(n => [n, C.green])])]);
