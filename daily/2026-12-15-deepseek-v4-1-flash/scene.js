
// DeepSeek V4.1 Flash 1214 (14 déc. 2026) — voix de secours, sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 54.63;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 4.12, "DeepSeek vient de sortir un modèle capable d'utiliser un ordinateur tout seul.", C.blue],
  [4.12, 8.97, "Il s'appelle V4.1 Flash 1214, et Hacker News lui a donné plus de 2 000 points.", C.blue],
  [8.97, 13.19, "D'après DeepSeek, il peut piloter un ordinateur seul sur de longues tâches.", C.blue],
  [13.19, 16.81, "Il lance aussi plusieurs outils en même temps, au lieu d'attendre chaque résultat.", C.green],
  [16.81, 23.06, "Sur OSWorld, un test de pilotage d'ordinateur, il passe de 74,9 à 83,3.", C.blue],
  [23.06, 28.36, "Sur Terminal Bench, un test en ligne de commande, de 39,2 à 61,1.", C.blue],
  [28.36, 33.07, "Le prix de l'API ne change pas, et les poids sont sous licence MIT, d'après la presse.", C.green],
  [33.07, 37.54, "Limite : ces chiffres viennent de DeepSeek, et rien n'est encore confirmé de façon indépendante.", C.amber],
  [37.54, 41.82, "Et sur Hacker News, certains s'inquiètent de la confidentialité de l'API.", C.amber],
  [41.82, 45.64, "Commente « DEEPSEEK », et je t'envoie la ressource en message privé.", C.blue],
  [45.64, 49.03, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [49.03, 54.33, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[4][0], NARR[7][0], NARR[9][0]];   // wipe du kit aux grands changements de partie ; ailleurs : fondu
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }




// lanes : appels d'outils l'un après l'autre (avant) ou en parallèle (maintenant)
function lanes(ctx, lt, { x = 150, y = 560, w = 780, parallel, delay = 0, label }) {
  const q = ease.out(seg(lt, delay, delay + .4)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; const names = ['outil A', 'outil B', 'outil C'], bw = w * (parallel ? .34 : .3);
  names.forEach((s, i) => { const yy = y + i * 90, st = parallel ? 0 : i * (w * .3), k = ease.out(seg(lt, delay + .3 + (parallel ? 0 : i * .45), delay + 1.1 + (parallel ? 0 : i * .45)));
    ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(x, yy, w, 56, 16); ctx.fill();
    ctx.fillStyle = parallel ? C.green : C.amber; ctx.beginPath(); ctx.roundRect(x + 6 + st, yy + 6, Math.max(10, bw * k), 44, 12); ctx.fill();
    txt(ctx, s, x + 24 + st, yy + 38, 26, '#fff', { weight: 700, ls: 0 }); });
  ctx.restore(); }
function mainFrame(t) {
  // 0. intro : un curseur agit seul sur un bureau (0–4)
  sc(t, 0, lt => {
    ctx.translate(0, lt * 7);
    logoTile(ctx, lt, { name: 'deepseek', cx: CX, cy: 440, size: 150, delay: .05 });
    browser(ctx, lt, { x: 140, y: 610, w: 800, h: 460, url: 'mon-ordinateur', delay: .3, draw: (xx, yy, ww, hh) => {
      [['folder', 'Docs', 0], ['mail', 'Mails', 1], ['terminal', 'Terminal', 2]].forEach(([ic, nm, i]) => { const cx = xx + 150 + i * 250, cy = yy + 150, a = ease.out(seg(lt, .7 + i * .12, 1.1 + i * .12)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(cx - 70, cy - 70, 140, 140, 28); ctx.fill(); icon3(ctx, ic, cx, cy, 70, C.blue, 4); txt(ctx, nm, cx, cy + 112, 26, C.grey, { align: 'center', weight: 700, ls: 0 }); ctx.restore(); }); } });
    mouse(ctx, lt, { from: [760, 760], to: [545, 770], delay: 1.0, click: true, name: null, color: C.blue });
    mouse(ctx, lt, { from: [545, 770], to: [312, 770], delay: 2.3, click: true, name: null, color: C.blue });
    badge(ctx, lt, { text: 'personne aux commandes', cx: CX, cy: 1160, color: C.blue, delay: 2.9, size: 28 });
  });
  // 1. nom du modèle + points Hacker News (4–8,5)
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    callout(ctx, lt, { x: 120, y: 450, w: 840, title: 'Nouveau modèle · 14 décembre', text: 'DeepSeek-V4.1-Flash-1214', color: C.blue, delay: .2, size: 36 });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 250, cy: 800, size: 130, delay: 1.0, label: 'Hacker News' });
    bigStat(ctx, lt, { cx: 700, cy: 840, value: 2029, unit: '', label: 'points sur Hacker News', color: C.amber, delay: 1.3, size: 120 });
  });
  // 2. pilote un ordinateur seul sur de longues tâches (8,5–12,5)
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    checklist(ctx, lt, { x: 170, y: 520, items: ['Ouvre le navigateur', 'Cherche l\'information', 'Remplit le formulaire', 'Envoie le résultat'], delay: .3, gap: 100 });
    iconIn(ctx, lt, { name: 'hourglass', cx: 800, cy: 700, size: 130, color: C.blue, delay: .5 });
    badge(ctx, lt, { text: 'tâches longues', cx: 800, cy: 840, color: C.blue, delay: 1.2, size: 26 });
    badge(ctx, lt, { text: 'd\'après DeepSeek', cx: CX, cy: 1040, color: C.amber, delay: 2.4, size: 28 });
  });
  // 3. plusieurs outils en même temps (12,5–17)
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    tabs(ctx, lt, { x: 120, y: 440, items: ['Avant', 'Maintenant'], active: 0, to: 1, at: 2.2, delay: .1, w: 250 });
    if (lt < 2.2) lanes(ctx, lt, { y: 600, parallel: false, delay: .3 }); else lanes(ctx, lt - 2.2, { y: 600, parallel: true, delay: 0 });
    badge(ctx, lt, { text: 'on attend chaque résultat', cx: CX, cy: 940, color: C.amber, delay: 1.5, size: 28 });
    if (lt > 2.4) badge(ctx, lt, { text: 'moins d\'attente', cx: CX, cy: 1040, color: C.green, delay: 2.9, size: 28 });
  });
  // 4. OSWorld 74,9 -> 83,3 (17–21,5)
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'slideLeft', text: 'OSWorld', x: CX, y: 500, size: 60, color: C.ink, delay: .1, hold: 3.4, weight: 800, align: 'center', font: 'Inter Display' });
    bars(ctx, lt, { x: 140, y: 620, w: 640, max: 100, items: [{ label: 'V4.1 Flash 1017', value: 74.9, color: C.grey }, { label: 'V4.1 Flash 1214', value: 83.3, color: C.blue }], delay: .5, gap: 120 });
    badge(ctx, lt, { text: 'selon DeepSeek', cx: CX, cy: 960, color: C.amber, delay: 2.0, size: 28 });
  });
  // 5. Terminal Bench 39,2 -> 61,1 (21,5–25,5)
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    ring(ctx, lt, { cx: 300, cy: 640, r: 120, value: .392, color: C.grey, delay: .2, label: '39,2' });
    ring(ctx, lt, { cx: 780, cy: 640, r: 120, value: .611, color: C.blue, delay: .7, label: '61,1' });
    arrow(ctx, lt, { x0: 440, y0: 640, x1: 640, y1: 640, bend: -60, color: C.blue, delay: 1.2 });
    textFx(ctx, lt, { style: 'tracking', text: 'Terminal Bench', x: CX, y: 880, size: 48, color: C.ink, delay: .3, hold: 3.2, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'tâches en ligne de commande', x: CX, y: 950, size: 32, color: C.grey, delay: 1.1, hold: 2.4, weight: 600, align: 'center' });
  });
  // 6. prix inchangé, poids en licence MIT (25,5–30)
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'tag', cx: 300, cy: 560, size: 130, color: C.green, delay: .2 });
    textFx(ctx, lt, { style: 'blurWords', text: 'prix de l\'API inchangé', x: 540, y: 575, size: 40, color: C.ink, delay: .5, hold: 3.2, weight: 800, align: 'left', font: 'Inter Display' });
    logoTile(ctx, lt, { name: 'huggingface', cx: 300, cy: 880, size: 140, delay: 1.3, label: 'poids' });
    badge(ctx, lt, { text: 'licence MIT', cx: 700, cy: 880, color: C.green, delay: 1.7, size: 34 });
    badge(ctx, lt, { text: 'd\'après la presse', cx: CX, cy: 1100, color: C.amber, delay: 2.5, size: 26 });
  });
  // 7. limite : chiffres du constructeur (30–34,5)
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    callout(ctx, lt, { x: 120, y: 470, w: 840, title: 'Limite', text: 'Chiffres publiés par DeepSeek', color: C.amber, delay: .2, size: 36 });
    highlightBox(ctx, lt, { x: 105, y: 455, w: 870, h: 180, color: C.amber, delay: .9 });
    stamp(ctx, lt, { text: 'PAS ENCORE VÉRIFIÉ', cx: CX, cy: 860, color: C.amber, delay: 1.6, size: 44 });
    iconIn(ctx, lt, { name: 'search', cx: CX, cy: 1040, size: 100, color: C.grey, delay: 2.2 });
  });
  // 8. HN : confidentialité de l'API (34,5–38)
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'ycombinator', cx: 300, cy: 600, size: 130, delay: .1 });
    iconIn(ctx, lt, { name: 'eyeoff', cx: 700, cy: 600, size: 130, color: C.red, delay: .5 });
    toggle(ctx, lt, { cx: CX, cy: 820, at: 1.8, from: true, delay: .9, color: C.red });
    textFx(ctx, lt, { style: 'wipe', text: 'confidentialité de l\'API', x: CX, y: 960, size: 44, color: C.ink, delay: 1.1, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 7. appel à l'action
  if (t >= NARR[9][0] && t < NARR[9][1]) { const k = t - NARR[9][0], WORD = 'DEEPSEEK', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[9][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[10][0] - .3, NARR[10][0])); if (f > 0 && f < 1 || (t >= NARR[10][0] - .3 && t < NARR[10][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 10, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 11, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['deepseek', null], ['ycombinator', null], ['huggingface', null]])]);
