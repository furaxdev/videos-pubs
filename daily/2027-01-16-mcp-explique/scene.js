// MCP expliqué : brancher une IA à ses outils — voix Fish « Unique » (modèle gratuit), sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 54.35;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 4.48, "Et si ton IA pouvait utiliser ton agenda, tes fichiers ou ton code, avec une seule prise ?", C.blue],
  [4.48, 7.58, "C'est l'idée du MCP, le Model Context Protocol.", C.blue],
  [7.58, 10.6, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [10.6, 14.45, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [14.45, 17.9, "Anthropic l'a publié en open source en novembre 2024.", C.amber],
  [17.9, 22.05, "Sa documentation le compare à une prise USB-C pour les applications d'IA.", C.blue],
  [22.05, 26.29, "Avant, selon Anthropic, chaque nouvelle source de données demandait son propre branchement.", C.red],
  [26.29, 31.14, "Avec MCP, l'application d'IA est le client, et chaque outil passe par un serveur MCP.", C.blue],
  [31.14, 36.11, "Un serveur peut proposer trois choses : des outils à lancer, des ressources à lire, et des modèles de messages.", C.blue],
  [36.11, 41.02, "Par exemple, un serveur pour ton agenda, un autre pour tes fichiers, et la même IA utilise les deux.", C.green],
  [41.02, 44.14, "Limite : un outil, c'est du code qui peut agir pour toi.", C.red],
  [44.14, 47.45, "La spécification demande donc ton accord avant chaque appel d'outil.", C.green],
  [47.45, 50.97, "Et selon elle, la description d'un outil n'est fiable que si le serveur l'est.", C.amber],
  [50.97, 54.35, "Commente « MCP », et je t'envoie la ressource en message privé.", C.blue]
];
const CTA = 13, WORD = 'MCP';
const WIPES = [NARR[6][0], NARR[10][0], NARR[13][0]];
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



const MONO = 'JetBrains Mono';
function fadeQ(t, d) { return clamp(ease.out(seg(t, d, d + .45)) * 1.6); }
// boîte arrondie avec texte
function box(ctx, t, { x, y, w, h, text, sub, color = C.ink, fill = '#fff', tc = C.ink, delay = 0, size = 30 }) { const q = fadeQ(t, delay); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - ease.out(seg(t, delay, delay + .45))) * 20); ctx.fillStyle = fill; ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill(); ctx.stroke(); txt(ctx, text, x + w / 2, y + h / 2 + (sub ? -4 : 11), size, tc, { weight: 800, align: 'center', ls: 0 }); if (sub) txt(ctx, sub, x + w / 2, y + h / 2 + 34, 24, C.grey, { weight: 600, align: 'center', ls: 0 }); ctx.restore(); }
// prise USB-C (port) dessinée
function usbc(ctx, t, { cx, cy, w = 300, delay = 0 }) { const q = fadeQ(t, delay); if (q <= 0) return; const h = w * .36; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx - w / 2 + 14, cy - h / 2 + 14, w, h, h / 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.roundRect(cx - w * .32, cy - h * .12, w * .64, h * .24, h * .12); ctx.fill(); ctx.restore(); }
function line(ctx, t, { x0, y0, x1, y1, delay = 0, color = C.grey, lw = 4 }) { const p = ease.inout(seg(t, delay, delay + .4)); if (p <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p); ctx.stroke(); ctx.restore(); }
function scenes(t) {
  // 0. accroche : agenda, fichiers, code → une seule prise
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    [['calendar', 260, C.amber], ['folder', 540, C.blue], ['code', 820, C.green]].forEach(([n, x, c], i) => iconIn(ctx, lt, { name: n, cx: x, cy: 540, size: 110, color: c, delay: .1 + i * .25 }));
    [260, 540, 820].forEach((x, i) => line(ctx, lt, { x0: x, y0: 620, x1: 540 + (x - 540) * .35, y1: 838, delay: 1.2 + i * .15, color: C.grey }));
    usbc(ctx, lt, { cx: CX, cy: 900, w: 300, delay: 1.0 });
    pulse(ctx, lt, { cx: CX, cy: 900, r: 90, color: C.blue, delay: 2.6, n: 2 });
  });
  // 1. MCP = Model Context Protocol
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'tracking', text: 'MCP', x: CX, y: 720, size: 150, color: C.blue, delay: .05, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' });
    lowerThird(ctx, lt, { x: 230, y: 830, text: 'Model Context Protocol', sub: 'un protocole ouvert', delay: .9 });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'wipe', text: 'FuraxDev', x: 240, y: 800, size: 130, color: C.blue, delay: .1, hold: 2.2, weight: 800, font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 920, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 290, y: 1010, w: 500, h: 90, color: C.blue, delay: .9 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 760, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 960, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1100, size: 34, color: C.grey, delay: 2.0, hold: 1.4, weight: 600, align: 'center' });
  });
  // 4. publié par Anthropic, novembre 2024, open source
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'anthropic', cx: 330, cy: 640, size: 190, delay: .05, label: 'Anthropic' });
    calendar(ctx, lt, { x: 600, y: 500, month: 'NOV', day: 25, w: 280, color: C.amber, delay: .5 });
    badge(ctx, lt, { text: '2024', cx: 740, cy: 880, color: C.amber, delay: 1.2, size: 34 });
    badge(ctx, lt, { text: 'open source', cx: CX, cy: 1010, color: C.green, delay: 1.8, size: 34 });
  });
  // 5. comme une prise USB-C
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    usbc(ctx, lt, { cx: CX, cy: 860, w: 340, delay: .05 });
    [['github', 280], ['slack', 540], ['notion', 800]].forEach(([n, x], i) => { logoTile(ctx, lt, { name: n, cx: x, cy: 560, size: 130, delay: .5 + i * .2 }); arrow(ctx, lt, { x0: x, y0: 650, x1: x + (540 - x) * .55, y1: 780, bend: 0, color: C.blue, delay: 1.3 + i * .2 }); });
    tooltip(ctx, lt, { x: CX, y: 1050, text: 'selon la documentation officielle', delay: 2.4, color: C.ink });
  });
  // 6. avant : un branchement par source (illustration)
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    ['app 1', 'app 2', 'app 3'].forEach((s, i) => box(ctx, lt, { x: 140, y: 500 + i * 150, w: 220, h: 100, text: s, delay: .1 + i * .1 }));
    ['agenda', 'fichiers', 'code'].forEach((s, i) => box(ctx, lt, { x: 720, y: 500 + i * 150, w: 220, h: 100, text: s, delay: .3 + i * .1 }));
    let k = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) line(ctx, lt, { x0: 372, y0: 550 + a * 150, x1: 708, y1: 550 + b * 150, delay: .9 + (k++) * .12, color: C.red });
    badge(ctx, lt, { text: 'un branchement par source', cx: CX, cy: 1040, color: C.red, delay: 2.4, size: 32 });
  });
  // 7. client ↔ serveur MCP
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    box(ctx, lt, { x: 140, y: 560, w: 330, h: 170, text: 'application d\u2019IA', sub: 'le client', delay: .1, size: 32 });
    box(ctx, lt, { x: 610, y: 560, w: 330, h: 170, text: 'serveur MCP', sub: 'un outil', delay: 1.9, size: 32, color: C.blue });
    arrow(ctx, lt, { x0: 480, y0: 620, x1: 600, y1: 620, bend: 0, color: C.blue, delay: 2.4 });
    arrow(ctx, lt, { x0: 600, y0: 680, x1: 480, y1: 680, bend: 0, color: C.grey, delay: 2.7 });
    logoTile(ctx, lt, { name: 'claudeicon', cx: 305, cy: 880, size: 110, delay: .6, label: 'ex. Claude' });
    iconIn(ctx, lt, { name: 'server', cx: 775, cy: 880, size: 100, color: C.blue, delay: 2.2 });
  });
  // 8. trois choses : outils, ressources, modèles de messages
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    kanban(ctx, lt, { x: 130, y: 540, colW: 260, delay: .8, cols: [{ title: 'outils', cards: ['à lancer'] }, { title: 'ressources', cards: ['à lire'] }, { title: 'prompts', cards: ['modèles'] }] });
    iconIn(ctx, lt, { name: 'gear', cx: 260, cy: 860, size: 80, color: C.blue, delay: 1.9 });
    iconIn(ctx, lt, { name: 'book', cx: 540, cy: 860, size: 80, color: C.blue, delay: 2.9 });
    iconIn(ctx, lt, { name: 'comment', cx: 820, cy: 860, size: 80, color: C.blue, delay: 3.6 });
    textFx(ctx, lt, { style: 'blur', text: 'trois choses', x: CX, y: 480, size: 44, color: C.ink, delay: .05, hold: 4, weight: 800, align: 'center' });
  });
  // 9. exemple : agenda + fichiers, la même IA
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    calendar(ctx, lt, { x: 150, y: 500, month: 'JAN', day: 16, w: 220, color: C.amber, delay: .1 });
    box(ctx, lt, { x: 150, y: 800, w: 220, h: 80, text: 'serveur agenda', delay: .4, size: 24 });
    iconIn(ctx, lt, { name: 'folder', cx: 820, cy: 620, size: 160, color: C.blue, delay: 1.4 });
    box(ctx, lt, { x: 710, y: 800, w: 220, h: 80, text: 'serveur fichiers', delay: 1.7, size: 24 });
    logoTile(ctx, lt, { name: 'claudeicon', cx: CX, cy: 1010, size: 130, delay: 2.6 });
    arrow(ctx, lt, { x0: 300, y0: 900, x1: 450, y1: 990, bend: -30, color: C.green, delay: 3.0 });
    arrow(ctx, lt, { x0: 780, y0: 900, x1: 630, y1: 990, bend: 30, color: C.green, delay: 3.3 });
  });
  // 10. limite : du code qui agit pour toi
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'terminal', cx: CX, cy: 620, size: 170, color: C.red, delay: .05 });
    pulse(ctx, lt, { cx: CX, cy: 620, r: 130, color: C.red, delay: .6 });
    callout(ctx, lt, { x: 170, y: 850, w: 740, text: 'un outil = du code qui agit pour toi', color: C.red, delay: 1.0, size: 32 });
  });
  // 11. ton accord avant chaque appel d'outil
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    const q = fadeQ(lt, .05); if (q > 0) { ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(164, 534, 760, 340, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(150, 520, 760, 340, 26); ctx.fill(); ctx.stroke();
      txt(ctx, 'Autoriser l\u2019outil', 190, 600, 36, C.ink, { weight: 800, ls: 0 }); txt(ctx, '« créer_evenement » ?', 190, 660, 34, C.grey, { font: MONO, weight: 600, ls: 0 });
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(300, 730, 250, 80, 40); ctx.stroke(); txt(ctx, 'Refuser', 425, 782, 30, C.ink, { weight: 700, align: 'center', ls: 0 });
      const ok = lt > 2.0; ctx.fillStyle = ok ? C.green : C.blue; ctx.beginPath(); ctx.roundRect(580, 730, 290, 80, 40); ctx.fill(); txt(ctx, ok ? 'Autorisé' : 'Autoriser', 725, 782, 30, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore(); }
    mouse(ctx, lt, { from: [900, 1080], to: [850, 792], delay: .8, click: true });
    badge(ctx, lt, { text: 'avant chaque appel', cx: CX, cy: 1000, color: C.green, delay: 2.2 });
  });
  // 12. description fiable seulement si le serveur l'est
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    box(ctx, lt, { x: 150, y: 520, w: 360, h: 150, text: 'serveur fiable', sub: 'description crédible', delay: .1, color: C.green, size: 30 });
    box(ctx, lt, { x: 570, y: 520, w: 360, h: 150, text: 'serveur inconnu', sub: 'à ne pas croire', delay: .8, color: C.red, size: 30 });
    shieldCheck(ctx, lt, { cx: 330, cy: 840, size: 150, state: 'ok', delay: .5 });
    iconIn(ctx, lt, { name: 'warning', cx: 750, cy: 840, size: 130, color: C.red, delay: 1.2 });
    textFx(ctx, lt, { style: 'slideDown', text: 'selon la spécification', x: CX, y: 1040, size: 34, color: C.grey, delay: 1.8, hold: 1.1, weight: 600, align: 'center' });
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['anthropic', null],['claudeicon', null],['github', null],['slack', null],['notion', null]]), loadImages([])]);
