// RAG expliqué : donner ses documents à une IA — voix Fish « Unique » (modèle gratuit), sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 50.0;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 3.38, "Comment une IA peut répondre avec tes documents à toi, sans être réentraînée ?", C.blue],
  [3.38, 6.51, "Grâce au RAG : la génération augmentée par la recherche.", C.blue],
  [6.51, 9.3, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [9.3, 13.38, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [13.38, 16.87, "L'idée vient d'un article de chercheurs de Facebook, publié en 2020.", C.amber],
  [16.87, 19.65, "D'abord, on découpe tes documents en petits morceaux de texte.", C.blue],
  [19.65, 24.47, "Chaque morceau devient une liste de nombres qui résume son sens : on appelle ça un embedding.", C.blue],
  [24.47, 28.21, "Ces listes sont rangées dans une base où l'on cherche par le sens, pas seulement par les mots.", C.blue],
  [28.21, 31.86, "Quand tu poses une question, le système retrouve les morceaux les plus proches de ta question.", C.blue],
  [31.86, 35.26, "Puis il les ajoute à ta demande, et l'IA répond en s'appuyant dessus.", C.green],
  [35.26, 39.2, "Limite : si la recherche ramène le mauvais morceau, la réponse peut être fausse.", C.red],
  [39.2, 43.25, "Par exemple, selon Anthropic, la recherche par le sens peut rater un code d'erreur exact.", C.red],
  [43.25, 46.48, "C'est pour ça qu'Anthropic conseille de l'associer à une recherche par mots-clés.", C.green],
  [46.48, 50.0, "Commente « RAG », et je t'envoie la ressource en message privé.", C.blue]
];
const CTA = 13, WORD = 'RAG';
const WIPES = [NARR[5][0], NARR[10][0], NARR[13][0]];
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



// carte « document » (lignes de texte), option couleur de bord
function doc(ctx, { x, y, w = 200, h = 260, color = C.ink, fill = '#fff', lines = 6, alpha = 1, accent }) { ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 18); ctx.fill(); ctx.fillStyle = fill; ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill(); ctx.stroke();
  for (let i = 0; i < lines; i++) { ctx.fillStyle = i === 0 ? (accent || C.ink) : C.mist; const lw = i === 0 ? w * .5 : w - 48 - (i % 3) * 22; ctx.beginPath(); ctx.roundRect(x + 24, y + 30 + i * ((h - 50) / lines), lw, 14, 7); ctx.fill(); } ctx.restore(); }
function docIn(ctx, t, o) { const q = ease.out(seg(t, o.delay || 0, (o.delay || 0) + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); ctx.translate(0, (1 - q) * 30); doc(ctx, o); ctx.restore(); }
// étapes du RAG (l'étape k est active)
function steps(ctx, t, k, delay = -1) { stepper(ctx, t, { x: 210, y: 470, steps: ['découper', 'ranger', 'chercher', 'répondre'], gap: 220, per: 100, delay: delay - 100 * k }); }
const MONO = 'JetBrains Mono';
function scenes(t) {
  // 0. accroche : tes documents, lus par l'IA sans réentraînement
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    docIn(ctx, lt, { x: 200, y: 520, delay: .05 }); docIn(ctx, lt, { x: 440, y: 490, delay: .2, accent: C.blue }); docIn(ctx, lt, { x: 680, y: 520, delay: .35 });
    scan(ctx, lt, { x: 190, y: 480, w: 720, h: 330, color: C.blue, delay: .9, cycle: 1.4 });
    iconIn(ctx, lt, { name: 'question', cx: CX, cy: 940, size: 100, color: C.blue, delay: 1.4 });
    badge(ctx, lt, { text: 'sans réentraînement', cx: CX, cy: 1070, color: C.ink, delay: 2.2 });
  });
  // 1. RAG = Retrieval-Augmented Generation
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    ['R', 'A', 'G'].forEach((L, i) => { tile(ctx, lt, { x: 210 + i * 240, y: 500, s: 180, i, fill: i === 0, delay: .05, inner: (cx, cy) => txt(ctx, L, cx, cy + 34, 96, i === 0 ? '#fff' : C.ink, { font: 'Inter Display', weight: 800, align: 'center', ls: 0 }) }); });
    textFx(ctx, lt, { style: 'fade', text: 'Retrieval-Augmented Generation', x: CX, y: 820, size: 40, color: C.grey, delay: .8, hold: 1.6, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'slideDown', text: 'génération augmentée par la recherche', x: CX, y: 900, size: 38, color: C.ink, delay: 1.3, hold: 1.2, weight: 800, align: 'center' });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    orbit(ctx, lt, { cx: CX, cy: 600, r: 70, n: 3, color: C.blue, delay: .1 });
    textFx(ctx, lt, { style: 'focus', text: 'FuraxDev', x: CX, y: 840, size: 130, color: C.blue, delay: .1, hold: 2.1, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 950, color: C.ink, delay: .6 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 740, delay: .1 });
    sparkline(ctx, lt, { x: 290, y: 880, w: 500, h: 140, data: [2, 3, 3, 5, 4, 6, 8, 9], color: C.blue, delay: .9 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1120, size: 34, color: C.grey, delay: 2.0, hold: 1.5, weight: 600, align: 'center' });
  });
  // 4. l'article de 2020 (Facebook AI Research)
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'facebook', cx: 340, cy: 580, size: 150, delay: .05, label: 'Facebook AI' });
    logoTile(ctx, lt, { name: 'arxiv', cx: 740, cy: 580, size: 150, delay: .25, label: 'arXiv' });
    docIn(ctx, lt, { x: 180, y: 760, w: 720, h: 190, lines: 4, delay: .7, accent: C.blue });
    highlightBox(ctx, lt, { x: 160, y: 740, w: 760, h: 230, color: C.amber, delay: 1.6 });
    badge(ctx, lt, { text: '2020', cx: CX, cy: 1060, color: C.amber, delay: 1.9, size: 36 });
  });
  // 5. étape 1 : découper en morceaux
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    steps(ctx, lt, 0, 0);
    const sp = ease.inout(seg(lt, .8, 1.5));
    for (let i = 0; i < 4; i++) { const yy = 640 + i * 90 + sp * (i - 1.5) * 40; ctx.save(); ctx.globalAlpha = clamp(ease.out(seg(lt, .1, .5)) * 1.6); ctx.fillStyle = sp > .5 ? [C.blue, C.amber, C.green, C.red][i] : C.mist; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(340, yy, 400, 70, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'morceau ' + (i + 1), 540, yy + 46, 30, sp > .5 ? '#fff' : C.ink, { weight: 700, align: 'center', ls: 0 }); ctx.restore(); }
  });
  // 6. étape 2 : chaque morceau → liste de nombres (embedding)
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    steps(ctx, lt, 1);
    ctx.save(); ctx.globalAlpha = clamp(ease.out(seg(lt, .05, .4)) * 1.6); ctx.fillStyle = C.blue; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(140, 630, 300, 80, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'morceau 1', 290, 682, 30, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
    arrow(ctx, lt, { x0: 460, y0: 670, x1: 560, y1: 670, bend: 0, color: C.grey, delay: .5 });
    textFx(ctx, lt, { style: 'letters', text: '[0,12 ; -0,48 ; 0,91 …]', x: 590, y: 684, size: 30, color: C.ink, delay: .9, hold: 3.2, weight: 700, font: MONO });
    heatGrid(ctx, lt, { x: 220, y: 790, cols: 10, rows: 2, cell: 58, color: C.blue, delay: 1.6, seed: 4 });
    badge(ctx, lt, { text: 'embedding', cx: CX, cy: 1000, color: C.blue, delay: 3.2, size: 34 });
  });
  // 7. la base : chercher par le sens
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    network(ctx, lt, { cx: CX, cy: 740, r: 200, n: 8, delay: .1 });
    iconIn(ctx, lt, { name: 'layers', cx: CX, cy: 740, size: 56, color: '#fff', delay: .3 });
    badge(ctx, lt, { text: 'par le sens', cx: CX - 150, cy: 1040, color: C.blue, delay: 1.6 });
    badge(ctx, lt, { text: 'pas que les mots', cx: CX + 150, cy: 1040, color: C.grey, delay: 2.4 });
  });
  // 8. étape 3 : retrouver les morceaux les plus proches
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    steps(ctx, lt, 2);
    ctx.save(); ctx.globalAlpha = clamp(ease.out(seg(lt, .05, .4)) * 1.6); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(140, 580, 800, 90, 45); ctx.fill(); ctx.stroke(); icon3(ctx, 'search', 196, 625, 44, C.blue, 4); txt(ctx, 'Quelle est la garantie ?', 250, 638, 34, C.ink, { weight: 600, ls: 0 }); ctx.restore();
    table(ctx, lt, { x: 180, y: 730, cols: ['morceau', 'proximité'], rows: [['n° 12', '0,91'], ['n° 4', '0,87'], ['n° 31', '0,85']], colW: 360, rowH: 70, delay: 1.0 });
    iconIn(ctx, lt, { name: 'check', cx: 950, cy: 835, size: 56, color: C.green, delay: 2.0 }); iconIn(ctx, lt, { name: 'check', cx: 950, cy: 905, size: 56, color: C.green, delay: 2.2 }); iconIn(ctx, lt, { name: 'check', cx: 950, cy: 975, size: 56, color: C.green, delay: 2.4 });
  });
  // 9. étape 4 : ajouter les morceaux à la demande, l'IA répond
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    steps(ctx, lt, 3);
    ctx.save(); ctx.globalAlpha = clamp(ease.out(seg(lt, .05, .4)) * 1.6); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(140, 580, 460, 440, 22); ctx.fill(); ctx.stroke(); txt(ctx, 'ta demande', 170, 630, 28, C.grey, { weight: 700, ls: 0 }); txt(ctx, 'Quelle est la garantie ?', 170, 680, 26, C.ink, { weight: 600, ls: 0 }); ctx.restore();
    ['n° 12', 'n° 4', 'n° 31'].forEach((s, i) => { const q = ease.out(seg(lt, .6 + i * .3, 1.0 + i * .3)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = C.green; ctx.beginPath(); ctx.roundRect(170, 730 + i * 85, 400, 66, 14); ctx.fill(); txt(ctx, 'morceau ' + s, 370, 773 + i * 85, 28, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore(); });
    arrow(ctx, lt, { x0: 620, y0: 800, x1: 730, y1: 800, bend: 0, color: C.grey, delay: 1.8 });
    iconIn(ctx, lt, { name: 'comment', cx: 840, cy: 800, size: 130, color: C.green, delay: 2.1 });
  });
  // 10. limite : le mauvais morceau → réponse fausse
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 540, size: 110, color: C.red, delay: .05 });
    ctx.save(); ctx.globalAlpha = clamp(ease.out(seg(lt, .4, .8)) * 1.6); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(290, 680, 500, 100, 18); ctx.fill(); ctx.stroke(); txt(ctx, 'mauvais morceau', 540, 744, 36, C.red, { weight: 800, align: 'center', ls: 0 }); ctx.restore();
    arrow(ctx, lt, { x0: CX, y0: 800, x1: CX, y1: 880, bend: 0, color: C.red, delay: 1.3 });
    stamp(ctx, lt, { text: 'RÉPONSE FAUSSE', cx: CX, cy: 980, color: C.red, delay: 2.0, size: 46 });
  });
  // 11. exemple : un code d'erreur exact, raté par la recherche par le sens
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: 'selon Anthropic', cx: CX, cy: 500, color: C.grey, delay: .05 });
    textFx(ctx, lt, { style: 'blur', text: 'Error code TS-999', x: CX, y: 660, size: 60, color: C.ink, delay: .4, hold: 3.0, weight: 700, align: 'center', font: MONO });
    circle(ctx, lt, { cx: 738, cy: 640, rx: 130, ry: 58, color: C.red, delay: 1.6 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'trouvé : des codes d\u2019erreur en général', x: 170, y: 850, size: 34, color: C.amber, delay: 2.2, hold: 1.3, weight: 700 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'raté : TS-999 exactement', x: 170, y: 930, size: 34, color: C.red, delay: 2.7, hold: .8, weight: 700 });
  });
  // 12. la solution conseillée : sens + mots-clés
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 560, size: 130, delay: .05 });
    badge(ctx, lt, { text: 'recherche par le sens', cx: CX, cy: 740, color: C.blue, delay: .5, size: 32 });
    textFx(ctx, lt, { style: 'fade', text: '+', x: CX, y: 840, size: 64, color: C.ink, delay: 1.0, hold: 1.7, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'recherche par mots-clés', cx: CX, cy: 920, color: C.green, delay: 1.4, size: 32 });
    iconIn(ctx, lt, { name: 'check', cx: CX, cy: 1060, size: 80, color: C.green, delay: 2.2 });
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['facebook', null],['arxiv', null],['anthropic', null]]), loadImages([])]);
