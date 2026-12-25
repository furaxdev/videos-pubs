// Porte dérobée dans anacron (Debian), signalée par Google le 24/12/2026 — voix de secours Chatterbox (crédits Fish épuisés).
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 66.07;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 6.93, "Des chercheurs de Google ont trouvé une porte dérobée dans anacron, un outil Linux qui lance des tâches planifiées.", C.blue],
  [6.93, 11.4, "Le message est paru hier, et il dépasse déjà 450 points sur Hacker News.", C.blue],
  [11.4, 17.59, "Elle touche les versions 2.3-46 à 2.3-53 du paquet Debian.", C.red],
  [17.59, 22.34, "Elle vient d'un gros correctif proposé en novembre 2025, pour ajouter une vérification d'empreintes.", C.amber],
  [22.34, 26.79, "Mais ce correctif cachait un autre code, qui lance un fichier de /tmp.", C.red],
  [26.79, 31.5, "Si ce fichier fait 4 Ko et a la bonne empreinte, son contenu s'exécute en root.", C.red],
  [31.5, 36.01, "L'empreinte est cachée dans un message d'erreur, et la tâche piégée disparaît des journaux.", C.red],
  [36.01, 40.27, "Google l'a testé avec sa propre commande, et elle s'est exécutée en root.", C.red],
  [40.27, 43.76, "Mais la vraie charge reste inconnue : on connaît seulement son empreinte.", C.amber],
  [43.76, 49.95, "D'après les listes de paquets Debian, la version stable, Trixie, est en 2.3-43 : avant les versions touchées.", C.green],
  [49.95, 53.54, "Et je n'ai pas trouvé de réponse officielle de Debian à ce stade.", C.amber],
  [53.54, 57.4, "Commente « ROOT », et je t'envoie la ressource en message privé.", C.blue],
  [57.4, 60.83, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [60.83, 66.07, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[2][0], NARR[6][0], NARR[9][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);

function mainFrame(t) {
  // 0. accroche : Google → Debian fissuré + fenêtre anacron avec une ligne cachée
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'google', cx: 300, cy: 440, size: 170, delay: .1 });
    arrow(ctx, lt, { x0: 400, y0: 420, x1: 620, y1: 420, bend: -30, color: C.grey, delay: .5 });
    logoTile(ctx, lt, { name: 'debian', cx: 740, cy: 440, size: 170, delay: .3, flip: { at: 1.5, to: 'alert' } });
    windowBox(ctx, lt, { x: 140, y: 680, w: 800, h: 330, title: 'anacron', delay: .8, draw: (x, y, w, h) => {
      txt(ctx, 'daily     tâches du jour', x + 40, y + 84, 30, C.ink, { font: 'JetBrains Mono', weight: 600, ls: 0 });
      txt(ctx, 'weekly    tâches de la semaine', x + 40, y + 154, 30, C.ink, { font: 'JetBrains Mono', weight: 600, ls: 0 });
      if (lt > 2.0) txt(ctx, '???       tâche cachée', x + 40, y + 224, 30, C.red, { font: 'JetBrains Mono', weight: 700, ls: 0 }); } });
    pulse(ctx, lt, { cx: 215, cy: 902, r: 60, color: C.red, delay: 2.1 });
    badge(ctx, lt, { text: 'porte dérobée', cx: CX, cy: 1160, color: C.red, delay: 1.8 });
  });
  // 1. message d'hier + HN
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    calendar(ctx, lt, { x: 150, y: 450, month: 'DÉC', day: 24, w: 300, color: C.amber, delay: .1 });
    logoTile(ctx, lt, { name: 'ycombinator', cx: 700, cy: 540, size: 150, delay: .6 });
    bigStat(ctx, lt, { cx: 700, cy: 830, value: 452, unit: ' pts', label: 'sur Hacker News', color: C.amber, delay: 1.0, size: 76 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'message publié hier', x: CX, y: 1100, size: 36, color: C.grey, delay: 1.7, hold: 1.2, weight: 700, align: 'center' });
  });
  // 2. versions touchées
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'debian', cx: CX, cy: 470, size: 170, delay: .1 });
    badge(ctx, lt, { text: '2.3-46', cx: 330, cy: 820, color: C.red, delay: .7, size: 38 });
    iconIn(ctx, lt, { name: 'arrowright', cx: CX, cy: 820, size: 60, color: C.red, delay: 1.0 });
    badge(ctx, lt, { text: '2.3-53', cx: 750, cy: 820, color: C.red, delay: 1.2, size: 38 });
    highlightBox(ctx, lt, { x: 190, y: 750, w: 700, h: 140, color: C.red, delay: 1.6 });
    progressBar(ctx, lt, { x: 240, y: 1040, w: 600, value: 1, color: C.red, label: 'paquet Debian', delay: 2.0 });
  });
  // 3. gros correctif de novembre 2025
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    calendar(ctx, lt, { x: 140, y: 440, month: 'NOV', day: 18, w: 280, color: C.amber, delay: .1 });
    fileTree(ctx, lt, { x: 500, y: 520, delay: .6, items: [{ name: 'anacron/', dir: true }, { name: 'readtab.c', depth: 1 }, { name: 'main.c', depth: 1 }, { name: '… gros changement', depth: 1 }] });
    badge(ctx, lt, { text: "vérification d'empreintes", cx: CX, cy: 980, color: C.blue, delay: 1.8 });
    textFx(ctx, lt, { style: 'fade', text: 'correctif proposé en 2025', x: CX, y: 1120, size: 36, color: C.grey, delay: 2.2, hold: 1.2, weight: 700, align: 'center' });
  });
  // 4. code caché → fichier du dossier temporaire
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    fileTree(ctx, lt, { x: 260, y: 540, delay: .1, size: 36, gap: 70, items: [{ name: '/tmp', dir: true }, { name: 'anacron-XXXXXXX', depth: 1 }] });
    scan(ctx, lt, { x: 270, y: 560, w: 560, h: 110, color: C.red, delay: .9 });
    iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 900, size: 110, color: C.red, delay: 1.4 });
    textFx(ctx, lt, { style: 'tracking', text: 'code caché dans le correctif', x: CX, y: 1060, size: 36, color: C.ink, delay: 1.8, hold: 1.2, weight: 700, align: 'center' });
  });
  // 5. 4 Ko + bonne empreinte → root
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    checklist(ctx, lt, { x: 180, y: 520, delay: .2, gap: 110, items: ['fichier de 4 Ko', 'bonne empreinte', 'contenu lancé en root'] });
    circle(ctx, lt, { cx: 560, cy: 740, rx: 330, ry: 62, color: C.red, delay: 2.2 });
    iconIn(ctx, lt, { name: 'terminal', cx: CX, cy: 1000, size: 110, color: C.red, delay: 2.0 });
  });
  // 6. empreinte cachée dans un message d'erreur, tâche masquée des journaux
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    tabs(ctx, lt, { x: 150, y: 440, items: ["message d'erreur", 'journaux'], active: 0, to: 1, at: 1.9, delay: .1, w: 380 });
    textFx(ctx, lt, { style: 'type', text: 'AAAAAAABKCDX8ts7Ik86X-', x: CX, y: 620, size: 34, color: C.red, delay: .5, hold: 1.4, weight: 700, align: 'center', font: 'JetBrains Mono' });
    textFx(ctx, lt, { style: 'type', text: 'Q2VTTTxku_iT9TKb6r1pjTxl', x: CX, y: 690, size: 34, color: C.red, delay: 1.0, hold: 1.0, weight: 700, align: 'center', font: 'JetBrains Mono' });
    iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 900, size: 110, color: C.red, delay: 2.0 });
    badge(ctx, lt, { text: 'tâche masquée', cx: CX, cy: 1040, color: C.red, delay: 2.4 });
  });
  // 7. test de Google : commande → root
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'google', cx: CX, cy: 440, size: 150, delay: .1 });
    windowBox(ctx, lt, { x: 140, y: 650, w: 800, h: 300, title: 'test de Google', delay: .5, draw: (x, y, w, h) => {
      typing(ctx, lt, { text: 'id > /tmp/backdoor', x: x + 40, y: y + 90, size: 30, delay: 1.1, cps: 16, prompt: '$ ', last: lt < 2.4 });
      if (lt > 2.4) txt(ctx, 'uid=0(root) gid=0(root)', x + 40, y + 190, 30, C.red, { font: 'JetBrains Mono', weight: 700, ls: 0 }); } });
    stamp(ctx, lt, { text: 'EXÉCUTÉ EN ROOT', cx: CX, cy: 1100, color: C.red, delay: 2.6, rot: -.08, size: 40 });
  });
  // 8. charge inconnue
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    heatGrid(ctx, lt, { x: 192, y: 450, cols: 12, rows: 4, cell: 52, color: C.red, delay: .1, seed: 11 });
    textFx(ctx, lt, { style: 'type', text: 'sha256 : d7f2db3b…64d01d', x: CX, y: 860, size: 34, color: C.ink, delay: 1.0, hold: 1.6, weight: 700, align: 'center', font: 'JetBrains Mono' });
    callout(ctx, lt, { x: 170, y: 960, w: 740, title: 'Charge inconnue', text: 'on connaît seulement son empreinte', color: C.amber, delay: 1.8 });
    iconIn(ctx, lt, { name: 'question', cx: CX, cy: 1230, size: 90, color: C.amber, delay: 2.4 });
  });
  // 9. stable Trixie en 2.3-43
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'debian', cx: CX, cy: 440, size: 150, delay: .1 });
    badge(ctx, lt, { text: 'stable (Trixie) : 2.3-43', cx: CX, cy: 740, color: C.green, delay: .8, size: 36 });
    iconIn(ctx, lt, { name: 'arrowdown', cx: CX, cy: 860, size: 60, color: C.grey, delay: 1.3 });
    badge(ctx, lt, { text: 'touchées : 2.3-46 à 2.3-53', cx: CX, cy: 980, color: C.red, delay: 1.7, size: 36 });
    stamp(ctx, lt, { text: 'ANTÉRIEURE', cx: CX, cy: 1180, color: C.green, delay: 2.8, rot: -.08, size: 42 });
  });
  // 10. pas de réponse officielle trouvée
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'hourglass', cx: CX, cy: 520, size: 140, color: C.amber, delay: .1 });
    callout(ctx, lt, { x: 170, y: 690, w: 740, title: 'Limite', text: 'pas de réponse officielle de Debian trouvée', color: C.amber, delay: .6 });
    spinner(ctx, lt, { cx: CX, cy: 1010, r: 44, color: C.amber, delay: 1.2 });
  });
  // 9. appel à l'action
  if (t >= NARR[11][0] && t < NARR[11][1]) { const k = t - NARR[11][0], WORD = 'ROOT', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'R', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[11][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[12][0] - .3, NARR[12][0])); if (f > 0 && f < 1 || (t >= NARR[12][0] - .3 && t < NARR[12][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 12, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 13, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['google', null], ['debian', null], ['ycombinator', null]])]);

