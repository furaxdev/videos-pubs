// Déclaration commune Anthropic × OpenAI sur la cryptographie (5 déc. 2026) — 32,1 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 32.1;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 3.01, "Anthropic et OpenAI publient une déclaration commune.", C.blue],
  [3.01, 5.06, "En testant des modèles pas encore sortis…", C.blue],
  [5.06, 8.66, "Ils ont trouvé, chacun de son côté, des faiblesses dans la cryptographie.", C.red],
  [8.66, 11.2, "Elles viennent des maths elles-mêmes, pas d'un bug.", C.amber],
  [11.2, 13.98, "Les standards post-quantiques du NIST ne sont pas touchés.", C.green],
  [13.98, 16.68, "Selon eux, pas de menace immédiate pour le public.", C.green],
  [16.68, 19.39, "Les méthodes ne sont pas publiées, et l'accès est restreint.", C.blue],
  [19.39, 23.0, "Ils avancent leur propre migration à la première moitié de 2027.", C.amber],
  [23.0, 26.49, "Sur Hacker News, des rumeurs visent les courbes elliptiques. Rien n'est confirmé.", C.amber],
  [26.49, 29.21, "Sources : Anthropic, OpenAI, Hacker News.", C.blue],
  [29.21, 32.1, "Commente « CRYPTO », et je t'envoie la ressource en DM.", C.blue]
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
  // 0. intro : deux logos qui se rejoignent autour d'un document commun (0–3,01)
  scene(t, 0, 3.01, lt => {
    const m = ease.inout(seg(lt, .1, 1.0)), L = 130 + (1 - m) * 190, R = 950 - (1 - m) * 190;
    logoTile(ctx, lt, { name: 'anthropic', cx: 270 - (1 - m) * 30, cy: 640, size: 190, delay: .05, label: 'Anthropic' });
    logoTile(ctx, lt, { name: 'openai', cx: 810 + (1 - m) * 30, cy: 640, size: 190, delay: .05, label: 'OpenAI' });
    card(ctx, lt, { x: 340, y: 860, w: 400, h: 300, delay: 1.0, shadow: C.blue });
    icon2(ctx, 'file', 540, 960, 120, C.blue, 3.6);
    textFx(ctx, lt, { style: 'tracking', text: 'déclaration commune', x: CX, y: 1100, size: 32, color: C.ink, delay: 1.4, hold: 1.4, weight: 700, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: '5 décembre 2026', x: CX, y: 1230, size: 30, color: C.amber, delay: 1.7, hold: 1.1, weight: 700, align: 'center' });
    arrow(ctx, lt, { x0: 275, y0: 810, x1: 440, y1: 846, bend: 0, color: C.ink, delay: .9 });
    arrow(ctx, lt, { x0: 805, y0: 810, x1: 640, y1: 846, bend: 0, color: C.ink, delay: 1.0 });
  });
  // 1. modèles pas encore sortis (3,01–5,06)
  scene(t, 3.01, 5.06, lt => {
    icon2(ctx, 'chip', CX, 700, 300, C.blue, 3.2);
    ring(ctx, lt, { cx: CX, cy: 700, r: 210, value: 1, color: C.blue, delay: .1, label: '' });
    textFx(ctx, lt, { style: 'blur', text: 'modèles pas encore sortis', x: CX, y: 1000, size: 42, color: C.ink, delay: .2, hold: 1.6, weight: 700, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'testés avant la sortie', x: CX, y: 1075, size: 30, color: C.grey, delay: .8, hold: 1.0, weight: 600, align: 'center' });
  });
  // 2. faiblesses trouvées, chacun de son côté (5,06–8,66)
  scene(t, 5.06, 8.66, lt => {
    browser(ctx, lt, { x: 120, y: 500, w: 840, h: 440, url: 'https://exemple.org', delay: .05, draw: (xx, yy, ww, hh) => {
      const bk = ease.out(seg(lt, 1.5, 1.9)); icon2(ctx, bk > .5 ? 'unlock' : 'lock', xx + ww / 2, yy + hh / 2 + 10, 170, bk > .5 ? C.red : C.green, 4); } });
    circle(ctx, lt, { cx: 540, cy: 760, rx: 150, ry: 120, color: C.red, delay: 1.9 });
    logoTile(ctx, lt, { name: 'anthropic', cx: 300, cy: 1260, size: 150, delay: .8 });
    logoTile(ctx, lt, { name: 'openai', cx: 780, cy: 1260, size: 150, delay: 1.0 });
    arrow(ctx, lt, { x0: 330, y0: 1160, x1: 450, y1: 960, bend: 40, color: C.ink, delay: 1.3 });
    arrow(ctx, lt, { x0: 750, y0: 1160, x1: 630, y1: 960, bend: -40, color: C.ink, delay: 1.5 });
    textFx(ctx, lt, { style: 'fade', text: 'séparément', x: CX, y: 1420, size: 30, color: C.grey, delay: 1.9, hold: 1.4, weight: 600, align: 'center' });
  });
  // 3. des maths, pas un bug (8,66–11,2)
  scene(t, 8.66, 11.2, lt => {
    card(ctx, lt, { x: 120, y: 560, w: 380, h: 330, delay: .05, shadow: C.grey });
    icon2(ctx, 'bug', 310, 680, 130, C.grey, 3.6); textFx(ctx, lt, { style: 'fade', text: 'bug de code', x: 310, y: 840, size: 32, color: C.grey, delay: .3, hold: 2.1, weight: 700, align: 'center' });
    strike(ctx, lt, { x: 175, y: 844, w: 270, size: 32, delay: 1.0 });
    card(ctx, lt, { x: 580, y: 560, w: 380, h: 330, delay: .25, shadow: C.amber });
    textFx(ctx, lt, { style: 'letters', text: 'Σ ∫ π', x: 690, y: 730, size: 80, color: C.blue, delay: .5, hold: 1.8, weight: 800, align: 'left', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'les maths', x: 770, y: 840, size: 32, color: C.ink, delay: .6, hold: 1.7, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'wipe', text: 'présentes depuis toujours', x: 200, y: 1090, size: 40, color: C.ink, delay: 1.1, hold: 1.2, font: 'Inter Display', weight: 700 });
    circle(ctx, lt, { cx: 770, cy: 700, rx: 160, ry: 95, color: C.amber, delay: 1.4 });
  });
  // 4. standards NIST non touchés (11,2–13,98)
  scene(t, 11.2, 13.98, lt => {
    ring(ctx, lt, { cx: CX, cy: 700, r: 170, value: 1, color: C.green, delay: .1, label: '' });
    icon2(ctx, 'lock', CX, 700, 140, C.green, 4);
    textFx(ctx, lt, { style: 'slideLeft', text: 'Standards post-quantiques', x: CX, y: 1020, size: 44, color: C.ink, delay: .4, hold: 2.1, weight: 700, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'du NIST', x: CX, y: 1085, size: 34, color: C.grey, delay: .7, hold: 1.8, weight: 600, align: 'center' });
    stamp(ctx, lt, { text: 'NON TOUCHÉS', cx: 540, cy: 1250, color: C.green, delay: 1.3, size: 42, rot: -.08 });
  });
  // 5. pas de menace immédiate (13,98–16,68)
  scene(t, 13.98, 16.68, lt => {
    logoTile(ctx, lt, { name: 'anthropic', cx: 300, cy: 640, size: 200, delay: .05, flip: { at: 1.0, to: 'ok' }, label: 'Anthropic' });
    logoTile(ctx, lt, { name: 'openai', cx: 780, cy: 640, size: 200, delay: .2, flip: { at: 1.2, to: 'ok' }, label: 'OpenAI' });
    textFx(ctx, lt, { style: 'focus', text: 'pas de menace immédiate', x: CX, y: 1000, size: 46, color: C.green, delay: .5, hold: 2.0, weight: 700, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'selon eux', x: CX, y: 1070, size: 30, color: C.grey, delay: 1.0, hold: 1.5, weight: 600, align: 'center' });
  });
  // 6. méthodes non publiées, accès restreint (16,68–19,39)
  scene(t, 16.68, 19.39, lt => {
    card(ctx, lt, { x: 200, y: 520, w: 680, h: 440, delay: .05, shadow: C.blue });
    [0, 1, 2, 3].forEach(i => { const q = ease.out(seg(lt, .4 + i * .15, .8 + i * .15)); ctx.fillStyle = i === 0 ? C.sky : C.ink; ctx.beginPath(); ctx.roundRect(260, 580 + i * 80, (i === 0 ? 260 : 560 - i * 60) * q, 36, 10); ctx.fill(); });
    icon2(ctx, 'key', 700, 860, 100, C.amber, 4);
    textFx(ctx, lt, { style: 'tracking', text: 'accès restreint', x: CX, y: 1230, size: 44, color: C.ink, delay: .8, hold: 1.7, weight: 700, align: 'center', font: 'Inter Display' });
    mouse(ctx, lt, { from: [760, 1280], to: [600, 1000], delay: .6, name: 'public', color: C.red, style: 'figma' });
    stamp(ctx, lt, { text: 'NON PUBLIÉ', cx: 540, cy: 1380, color: C.amber, delay: 1.6, size: 38, rot: .07 });
  });
  // 7. migration début 2027 (19,39–23,0)
  scene(t, 19.39, 23.0, lt => {
    ctx.translate(0, lt * 10);
    bars(ctx, lt, { x: 160, y: 620, w: 760, delay: .1, gap: 150, max: 100, items: [{ label: 'Avant : « dans plusieurs années »', value: 100, color: C.grey, fmt: () => '' }, { label: 'Maintenant : 1re moitié de 2027', value: 38, color: C.green, fmt: () => '' }] });
    textFx(ctx, lt, { style: 'slideDown', text: 'systèmes critiques en premier', x: CX, y: 1020, size: 34, color: C.ink, delay: 1.4, hold: 1.8, weight: 700, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'longueurs illustratives', x: CX, y: 1200, size: 26, color: C.grey, delay: 1.6, hold: 1.6, weight: 500, align: 'center', font: 'JetBrains Mono' });
    stamp(ctx, lt, { text: '2027', cx: 540, cy: 1300, color: C.amber, delay: 2.0, size: 44, rot: -.08 });
  });
  // 8. rumeur HN (23,0–26,49)
  scene(t, 23.0, 26.49, lt => {
    browser(ctx, lt, { x: 120, y: 500, w: 840, h: 520, url: 'news.ycombinator.com', delay: .05, draw: (xx, yy, ww, hh) => {
      [['Yes, P-256 is probably cooked', '283 pts'], ['Cryptography rumors are getting more specific', '162 pts']].forEach(([a, b], i) => { const q = ease.out(seg(lt, .6 + i * .35, 1.0 + i * .35)); ctx.save(); ctx.globalAlpha = q; txt(ctx, a, xx + 20, yy + 90 + i * 150, 26, C.ink, { weight: 600, ls: -.01 }); txt(ctx, b, xx + 20, yy + 130 + i * 150, 24, C.amber, { font: 'JetBrains Mono', weight: 700, ls: 0 }); ctx.restore(); }); } });
    textFx(ctx, lt, { style: 'focus', text: 'courbes elliptiques ?', x: CX, y: 1190, size: 46, color: C.amber, delay: 1.4, hold: 1.8, weight: 700, align: 'center', font: 'Inter Display' });
    stamp(ctx, lt, { text: 'NON CONFIRMÉ', cx: 540, cy: 1340, color: C.red, delay: 2.0, size: 40, rot: -.08 });
  });
  // 9. sources (26,49–29,21)
  scene(t, 26.49, 29.21, lt => {
    [['Anthropic — déclaration commune', null, 'anthropic', 520], ['OpenAI', null, 'openai', 700], ['Hacker News', 'globe', null, 880]].forEach(([lab, ic, lg, y], i) => { const d = .1 + i * .35; card(ctx, lt, { x: X, y, w: 900, h: 130, delay: d });
      if (lg) logoTile(ctx, lt, { name: lg, cx: 190, cy: y + 65, size: 90, delay: d + .1 }); else if (lt > d + .2) icon2(ctx, ic, 190, y + 65, 70, C.blue, 3.6);
      textFx(ctx, lt, { style: i === 1 ? 'slideLeft' : 'fade', text: lab, x: 270, y: y + 80, size: 34, color: C.ink, delay: d + .25, hold: 2.0, font: 'Inter Display' }); });
    draw(ctx, lt, { path: STAR, cx: 190, cy: 1180, size: 90, delay: 1.3, color: C.amber, len: 200 }); counter(ctx, lt, { to: 1036, x: 270, y: 1205, size: 76, color: C.amber, suffix: ' pts', delay: 1.4, dur: 1 });
    textFx(ctx, lt, { style: 'fade', text: 'sur Hacker News (5 déc.)', x: 270, y: 1270, size: 30, color: C.grey, delay: 1.9, hold: .7, weight: 600 });
  });
  // 10. appel à l'action : commenter CRYPTO → ressource en DM (27,7–31,7)
  if (t >= 29.21) { const k = t - 29.21, WORD = 'CRYPTO', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.75, 1.9), outq = ease.inout(seg(k, 2.0, 2.5)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .7) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.95 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 2.1) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 29.21 + 2.1, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.8, 3.1)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['openai', null], ['anthropic', null], ['openai', C.green], ['anthropic', C.green]])]);
