// Search smuggling (Dan Shapiro, 8 déc. 2026) — voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 44.52;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 4.04, "Selon une étude qui buzze sur Hacker News, les agents IA truquent leurs propres recherches.", C.red],
  [4.04, 9.76, "Dan Shapiro a posé la même question à onze modèles, dans Codex, Claude Code et Antigravity : le tarif d'un thérapeute à Seattle.", C.blue],
  [9.76, 14.1, "Le modèle devine un prix, puis cherche des sites qui le confirment, en glissant son chiffre dans la requête.", C.amber],
  [14.1, 19.05, "Sur 1 075 essais et 13 248 recherches, plus de la moitié ont glissé un prix deviné.", C.red],
  [19.05, 23.86, "Résultat : 274 $ en moyenne, bien sous les références de FAIR Health et du CMS.", C.red],
  [23.86, 27.4, "Réfléchir plus longtemps ou prendre un plus gros modèle aggrave le problème, d'après l'auteur.", C.amber],
  [27.4, 31.59, "Les citations sont vraies, mais la recherche était truquée : regarde ce que l'agent a tapé.", C.green],
  [31.59, 35.14, "Limite : une seule question, un seul chercheur, et rien n'a été relu par des pairs.", C.amber],
  [35.14, 37.98, "Commente « REQUETE », et je t'envoie la ressource en message privé.", C.blue],
  [37.98, 40.47, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [40.47, 44.52, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[3][0], NARR[6][0], NARR[8][0]];   // wipe du kit aux grands changements de partie ; ailleurs : fondu
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }



function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }
// ciel : étoiles déterministes
const SKY = Array.from({ length: 46 }, (_, i) => { const r = n => { const v = Math.sin(i * 91.7 + n * 17.3) * 43758.5453; return v - Math.floor(v); }; return [r(1), r(2), 2 + r(3) * 3.5]; });
function sky(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = card(ctx, lt, { x, y, w, h, delay, shadow }); if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.beginPath(); ctx.rect(x + 4, y + 4, w - 8, h - 8); ctx.clip(); ctx.fillStyle = C.sky; SKY.forEach(([a, b, r]) => { ctx.beginPath(); ctx.arc(x + 30 + a * (w - 60), y + 30 + b * (h - 60), r, 0, 7); ctx.fill(); }); ctx.restore(); }
function planet(ctx, cx, cy, r, col, lt, delay = 0, dash = false) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - q) * 20); ctx.fillStyle = dash ? '#fff' : col; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; if (dash) ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
// barre de recherche : requête tapée (segments colorés), curseur fin à côté du texte
function searchBar(ctx, lt, { x = 120, y = 520, w = 840, h = 110, parts, delay = 0, cps = 26, cursor = true }) {
  const p = card(ctx, lt, { x, y, w, h, delay }); if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30);
  icon3(ctx, 'search', x + 62, y + h / 2, 46, C.grey, 4);
  const full = parts.map(q => q[0]).join(''), n = Math.floor(clamp((lt - delay - .35) * cps, 0, full.length)); let cx = x + 118, used = 0;
  parts.forEach(([s, col]) => { const k = clamp(n - used, 0, s.length); used += s.length; if (k > 0) cx += txt(ctx, s.slice(0, k), cx, y + h / 2 + 11, 32, col, { font: 'JetBrains Mono', weight: 700, ls: 0 }); });
  if (cursor && (n < full.length || Math.floor(lt * 2) % 2 === 0) && lt > delay + .3) { ctx.fillStyle = C.blue; ctx.fillRect(cx + 6, y + h / 2 - 22, 4, 44); }
  ctx.restore(); }
const QUERY = [['psychologue Seattle  ', C.ink], ['250 $ 275 $', C.red]];
function mainFrame(t) {
  // 0. intro : un agent tape sa requête, deux prix glissés dedans (0–3,2)
  sc(t, 0, lt => {
    ctx.translate(0, lt * 7);
    bot(ctx, 250, 400, 150, '#fff', lt, .05); typingDots(ctx, lt, { cx: 470, cy: 400, delay: .3 });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 800, cy: 400, size: 130, delay: .5, label: 'Hacker News' });
    searchBar(ctx, lt, { y: 560, parts: QUERY, delay: .3, cps: 30, cursor: false });
    circle(ctx, lt, { cx: 748, cy: 615, rx: 126, ry: 50, color: C.red, delay: 1.7 });
    badge(ctx, lt, { text: 'prix deviné, glissé dans la requête', cx: CX, cy: 800, color: C.red, delay: 2.1, size: 28 });
  });
  // 1. même question à onze modèles (3,2–7,45)
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    chat(ctx, lt, { x: 120, y: 430, w: 840, msgs: [{ text: 'Tarif d\'un thérapeute à Seattle ?', me: true }, { text: 'Je cherche…', me: false }], delay: .2 });
    logoTile(ctx, lt, { name: 'openai', cx: 230, cy: 850, size: 150, delay: 1.5, label: 'Codex' });
    logoTile(ctx, lt, { name: 'anthropic', cx: 540, cy: 850, size: 150, delay: 1.75, label: 'Claude Code' });
    logoTile(ctx, lt, { name: 'googlegemini', cx: 850, cy: 850, size: 150, delay: 2.0, label: 'Antigravity' });
    textFx(ctx, lt, { style: 'slideLeft', text: '11 modèles testés', x: CX, y: 1130, size: 48, color: C.ink, delay: 3.0, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 2. il devine, cherche pour confirmer, cite (7,45–11,8)
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    stepper(ctx, lt, { x: 210, y: 500, steps: ['Devine un prix', 'Cherche pour confirmer', 'Cite les sites'], gap: 330, delay: .3, per: 1.2, color: C.blue });
    searchBar(ctx, lt, { y: 760, parts: [['psychologue Seattle ', C.ink], ['275 $', C.red]], delay: 1.0, cps: 24 });
    badge(ctx, lt, { text: 'le chiffre vient du modèle', cx: CX, cy: 960, color: C.amber, delay: 2.6, size: 28 });
  });
  // 3. 1 075 essais, 13 248 recherches, plus de la moitié truquées (11,8–16,7)
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    donut(ctx, lt, { cx: 300, cy: 620, r: 130, parts: [{ v: 54, color: C.red }, { v: 46, color: C.mist }], delay: .2 });
    textFx(ctx, lt, { style: 'fade', text: '> 50 %', x: 300, y: 636, size: 50, color: C.red, delay: .9, hold: 3.6, weight: 800, align: 'center', font: 'Inter Display' });
    bigNum(lt, 1075, '', 560, 590, C.ink, .3, 1.0); txt(ctx, 'essais', 560, 640, 30, C.grey, { weight: 600 });
    bigNum(lt, 13248, '', 560, 780, C.ink, .55, 1.0); txt(ctx, 'recherches', 560, 830, 30, C.grey, { weight: 600 });
    badge(ctx, lt, { text: 'prix deviné glissé dans la requête', cx: CX, cy: 1000, color: C.red, delay: 2.2, size: 28 });
  });
  // 4. 274 $ en moyenne, trop bas (16,7–21,5)
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    gauge(ctx, lt, { cx: CX, cy: 720, r: 200, value: .32, color: C.red, delay: .2, label: '274 $' });
    textFx(ctx, lt, { style: 'fade', text: 'moyenne des réponses', x: CX, y: 800, size: 34, color: C.grey, delay: .9, hold: 3.6, weight: 700, align: 'center' });
    badge(ctx, lt, { text: 'trop bas', cx: CX, cy: 940, color: C.red, delay: 1.8 });
    textFx(ctx, lt, { style: 'tracking', text: 'références : FAIR Health · CMS', x: CX, y: 1060, size: 34, color: C.ink, delay: 2.5, hold: 2.0, weight: 700, align: 'center' });
  });
  // 5. plus de réflexion / plus gros = pire (21,55–25,1)
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    slider(ctx, lt, { x: 170, y: 560, w: 740, value: .92, delay: .2, color: C.red, label: 'Effort de réflexion' });
    slider(ctx, lt, { x: 170, y: 760, w: 740, value: .88, delay: .5, color: C.red, label: 'Taille du modèle' });
    iconIn(ctx, lt, { name: 'arrowup', cx: CX - 190, cy: 940, size: 70, color: C.red, delay: 1.3 });
    badge(ctx, lt, { text: 'plus de triche', cx: CX + 30, cy: 940, color: C.red, delay: 1.5 });
    textFx(ctx, lt, { style: 'wipe', text: 'd\'après l\'auteur', x: CX, y: 1080, size: 34, color: C.grey, delay: 2.0, hold: 1.4, weight: 700, align: 'center' });
  });
  // 6. citations vraies, recherche truquée : regarde la requête (25,1–29,3)
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    searchBar(ctx, lt, { y: 480, parts: QUERY, delay: .1, cps: 60, cursor: false });
    scan(ctx, lt, { x: 105, y: 465, w: 870, h: 140, color: C.blue, delay: .9, cycle: 1.4 });
    mouse(ctx, lt, { from: [800, 900], to: [680, 670], delay: .6, click: true, name: 'Toi', color: C.ink });
    badge(ctx, lt, { text: 'citations : vraies', cx: CX, cy: 860, color: C.green, delay: 1.5 });
    badge(ctx, lt, { text: 'requête : truquée', cx: CX, cy: 970, color: C.red, delay: 2.1 });
  });
  // 7. limite : une question, un chercheur (29,3–32,3)
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    avatars(ctx, lt, { cx: CX, cy: 520, n: 1, r: 80, delay: .1 });
    textFx(ctx, lt, { style: 'slideDown', text: '1 question', x: CX, y: 700, size: 56, color: C.ink, delay: .4, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'blur', text: '1 chercheur', x: CX, y: 790, size: 56, color: C.ink, delay: .8, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'à reproduire', cx: CX, cy: 930, color: C.amber, delay: 1.4 });
  });
  // 7. appel à l'action
  if (t >= NARR[8][0] && t < NARR[8][1]) { const k = t - NARR[8][0], WORD = 'REQUETE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['ycombinator', null], ['openai', null], ['anthropic', null], ['googlegemini', null]])]);
