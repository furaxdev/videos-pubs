// Terminal : 5 commandes qu'on sous-estime (watch, du -sh, mkdir -p, less, tee) — vidéo intemporelle, voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 53.36;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0, 3.66, "Tu utilises le terminal ? Voici cinq commandes qu'on sous-estime beaucoup trop.", C.blue],
  [3.66, 5.44, "Et elles tiennent toutes en quelques lettres.", C.blue],
  [5.44, 8.37, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [8.37, 12.7, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [12.7, 17.53, "Un : watch. Il relance une commande toutes les 2 secondes, et tu vois le résultat bouger en direct.", C.blue],
  [17.53, 20.08, "Avec -n 5, c'est toutes les 5 secondes.", C.amber],
  [20.08, 25.36, "Deux : du -sh, suivi d'une étoile. Tu vois d'un coup combien pèse chaque dossier.", C.blue],
  [25.36, 31.15, "Trois : mkdir -p. Il crée tous les dossiers d'un chemin d'un coup, et ne râle pas s'ils existent déjà.", C.green],
  [31.15, 34.44, "Quatre : less. Il ouvre un gros fichier sans le lire en entier d'abord.", C.blue],
  [34.44, 37.72, "Tu tapes / et un mot pour le chercher, puis n pour passer au suivant.", C.blue],
  [37.72, 43.16, "Cinq : tee. Après une barre verticale, il affiche le résultat à l'écran et l'enregistre aussi dans un fichier.", C.blue],
  [43.16, 47.54, "Limite : ce sont les versions Linux. Sur macOS, certaines options peuvent changer.", C.amber],
  [47.54, 50.39, "Dans le doute, tape man, suivi du nom de la commande.", C.green],
  [50.39, 53.36, "Commente « TERMINAL », et je t'envoie la ressource en message privé.", C.blue]
];
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 - Math.max(0, lines.length - 3) * 62 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
const WIPES = [NARR[6][0], NARR[8][0], NARR[11][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
const M = (s, x, y, size, col = C.ink, w = 600, al) => txt(ctx, s, x, y, size, col, { font: 'JetBrains Mono', weight: w, ls: 0, align: al });
// touche de clavier
function key(ctx, t, { k, cx, cy, delay = 0, press, color = C.ink }) { const q = ease.out(seg(t, delay, delay + .4)); if (q <= 0) return; const dn = press !== undefined && t >= press && t < press + .18 ? 6 : 0; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 20); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(-44, -38, 96, 96, 18); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-48 + dn * .5, -46 + dn, 92, 92, 18); ctx.fill(); ctx.stroke(); txt(ctx, k, dn * .5, 16 + dn, 44, color, { font: 'JetBrains Mono', weight: 700, align: 'center', ls: 0 }); ctx.restore(); }

function mainFrame(t) {
  // 0. accroche : un terminal qui tape les 5 commandes
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 130, y: 400, w: 820, h: 500, title: 'bash', delay: .05, draw: (x, y) => {
      const cmds = ['watch', 'du -sh *', 'mkdir -p', 'less', 'tee'];
      cmds.forEach((c, i) => lt >= .45 + i * .5 && typing(ctx, lt, { text: c, x: x + 44, y: y + 76 + i * 76, size: 40, prompt: '$ ', delay: .45 + i * .5, cps: 24, last: i === cmds.length - 1 }));
    } });
    logoTile(ctx, lt, { name: 'linux', cx: 830, cy: 1040, size: 120, delay: 1.0 });
    textFx(ctx, lt, { style: 'slideLeft', text: '5 commandes', x: 140, y: 1060, size: 56, color: C.ink, delay: 1.2, hold: 2.2, weight: 800 });
  });
  // 1. quelques lettres : 5 tuiles
  sc(t, 1, lt => {
    ctx.translate(0, lt * 8);
    ['watch', 'du', 'mkdir', 'less', 'tee'].forEach((c, i) => tile(ctx, lt, { x: 120 + i * 172, y: 560, s: 150, i, delay: .05, fill: i % 2 === 1, inner: (cx, cy, f) => M(c, cx, cy + 12, c.length > 4 ? 30 : 36, f ? '#fff' : C.ink, 700, 'center') }));
    textFx(ctx, lt, { style: 'letters', text: 'quelques lettres', x: CX - width(ctx, 'quelques lettres', 54, { weight: 800 }) / 2, y: 880, size: 54, color: C.blue, delay: .45, hold: 1.2, weight: 800 });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    iconIn(ctx, lt, { name: 'terminal', cx: CX, cy: 620, size: 120, color: C.blue, delay: .1 });
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 840, size: 130, color: C.blue, delay: .15, hold: 2.3, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 950, color: C.ink, delay: .6 });
    spinner(ctx, lt, { cx: CX, cy: 1100, r: 40, color: C.blue, delay: .9, lw: 10 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1210, size: 34, color: C.grey, delay: 2.0, hold: 1.8, weight: 600, align: 'center' });
  });
  // 4. watch : relance toutes les 2 s
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    const k = Math.floor(Math.max(0, lt - 1.2) / 2), vals = [[41, 58], [43, 61], [44, 63]][Math.min(2, k)];
    windowBox(ctx, lt, { x: 130, y: 380, w: 820, h: 460, title: 'watch df -h', delay: .05, draw: (x, y) => {
      typing(ctx, lt, { text: 'watch df -h', x: x + 40, y: y + 70, size: 36, prompt: '$ ', delay: .35, cps: 22, last: false });
      if (lt > 1.2) { M('Toutes les 2,0 s : df -h', x + 40, y + 150, 28, C.grey, 600);
        [['/', vals[0]], ['/home', vals[1]]].forEach(([m, v], i) => { M(m, x + 40, y + 225 + i * 80, 32, C.ink, 700); ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(x + 230, y + 200 + i * 80, 400, 30, 15); ctx.fill(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(x + 230, y + 200 + i * 80, 4 * v, 30, 15); ctx.fill(); M(v + ' %', x + 660, y + 225 + i * 80, 30, C.blue, 700); }); }
    } });
    const f = lt > 1.2 ? ((lt - 1.2) % 2) / 2 : 0;
    if (lt > 1.2) ring(ctx, 99, { cx: 330, cy: 1050, r: 80, value: f, color: C.blue, label: '2 s' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'en direct', x: 470, y: 1068, size: 52, color: C.ink, delay: 1.6, hold: 2.5, weight: 800 });
  });
  // 5. watch -n 5
  sc(t, 5, lt => {
    ctx.translate(0, lt * 8);
    typing(ctx, lt, { text: 'watch -n 5 df -h', x: 150, y: 600, size: 50, prompt: '$ ', delay: .1, cps: 26 });
    countdown(ctx, lt, { cx: CX, cy: 800, from: 5, size: 230, color: C.amber, delay: .6 });
    badge(ctx, lt, { text: 'toutes les 5 s', cx: CX, cy: 1120, color: C.amber, delay: .9 });
  });
  // 6. du -sh * : poids de chaque dossier
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    typing(ctx, lt, { text: 'du -sh *', x: 150, y: 470, size: 50, prompt: '$ ', delay: .3, cps: 18 });
    bars(ctx, lt, { x: 150, y: 590, w: 760, delay: 1.2, gap: 110, max: 2.1, items: [
      { label: 'videos/', value: 2.1, fmt: v => v.toFixed(1) + ' G', color: C.red }, { label: 'photos/', value: .86, fmt: v => Math.round(v * 1000) + ' M' }, { label: 'projets/', value: .41, fmt: v => Math.round(v * 1000) + ' M' }, { label: 'notes/', value: .02, fmt: v => '24 K', color: C.grey }] });
    highlightBox(ctx, lt, { x: 125, y: 550, w: 810, h: 105, color: C.red, delay: 2.6, lw: 4 });
    tooltip(ctx, lt, { x: CX, y: 1120, text: 'exemple fictif', delay: 3.2, color: C.grey });
  });
  // 7. mkdir -p : tout le chemin d'un coup
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    typing(ctx, lt, { text: 'mkdir -p projet/src/img', x: 130, y: 470, size: 44, prompt: '$ ', delay: .3, cps: 20 });
    fileTree(ctx, lt, { x: 160, y: 600, delay: 1.6, gap: 64, size: 36, items: [{ name: 'projet/', dir: true }, { name: 'src/', dir: true, depth: 1 }, { name: 'img/', dir: true, depth: 2 }] });
    checklist(ctx, lt, { x: 150, y: 900, delay: 2.8, gap: 96, items: ['crée les parents', 'pas d\u2019erreur si ça existe'] });
    stamp(ctx, lt, { text: 'OK', cx: 780, cy: 680, color: C.green, delay: 3.6, size: 54 });
  });
  // 8. less : ouvre sans tout lire
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 130, y: 380, w: 820, h: 440, title: 'less journal.log', delay: .05, draw: (x, y, w, h) => {
      const off = (lt * 60) % 56;
      for (let i = 0; i < 9; i++) { const yy = y + 60 + i * 56 - off, n = Math.floor(lt * 60 / 56) + i; if (yy < y + 44 || yy > y + h - 20) continue; ctx.save(); ctx.globalAlpha = clamp((yy - y - 44) / 40) * clamp((y + h - 20 - yy) / 40); ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(x + 130, yy - 20, 200 + (n * 97) % 420, 22, 11); ctx.fill(); M(String(1200 + n), x + 30, yy, 22, C.grey, 600); ctx.restore(); }
      } });
    progressBar(ctx, lt, { x: 240, y: 1040, w: 600, value: .04, color: C.blue, label: 'lu pour l\u2019instant', delay: 1.6 });
    textFx(ctx, lt, { style: 'focus', text: 'sans tout charger', x: CX, y: 950, size: 56, color: C.ink, delay: 1.0, hold: 1.8, weight: 800, align: 'center' });
  });
  // 9. / pour chercher, n pour le suivant
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    const hit = lt < 2.2 ? 1 : 4;
    windowBox(ctx, lt, { x: 130, y: 380, w: 820, h: 520, title: 'less journal.log', delay: 0, draw: (x, y, w, h) => {
      const L = ['démarrage du service', 'connexion ok', 'erreur : disque plein', 'nouvelle requête', 'erreur : délai dépassé', 'fin'];
      L.forEach((s, i) => M(s, x + 40, y + 56 + i * 58, 28, (i === 2 || i === 4) && lt > 1.1 ? C.red : C.ink, 600));
      ctx.strokeStyle = C.mist; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 20, y + h - 90); ctx.lineTo(x + w - 20, y + h - 90); ctx.stroke();
      typing(ctx, lt, { text: 'erreur', x: x + 40, y: y + h - 32, size: 34, prompt: '/', delay: .2, cps: 14 });
      if (lt > 1.1) highlightBox(ctx, lt, { x: x + 20, y: y + 56 + (hit === 1 ? 2 : 4) * 58 - 40, w: 540, h: 56, color: C.blue, delay: hit === 1 ? 1.1 : 2.2, lw: 4 });
    } });
    key(ctx, lt, { k: 'n', cx: 800, cy: 1040, delay: 1.5, press: 2.15 });
    textFx(ctx, lt, { style: 'fade', text: 'suivant', x: 700, y: 1058, size: 44, color: C.ink, delay: 1.7, hold: 1.2, weight: 700, align: 'right' });
  });
  // 10. tee : à l'écran ET dans un fichier
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    codeBlock(ctx, lt, { x: 130, y: 400, w: 820, delay: .1, size: 40, gap: 60, lines: [[['$ ', C.sky], ['ls -l ', '#e6ebff'], ['| tee liste.txt', '#ffb020']]] });
    flow(ctx, lt, { x: 150, y: 620, w: 230, h: 96, gap: 60, delay: 1.0, nodes: ['ls -l', 'tee'] });
    arrow(ctx, lt, { x0: 680, y0: 668, x1: 800, y1: 610, bend: 30, color: C.blue, delay: 2.0, lw: 6 });
    arrow(ctx, lt, { x0: 680, y0: 668, x1: 800, y1: 790, bend: -40, color: C.green, delay: 2.5, lw: 6 });
    iconIn(ctx, lt, { name: 'terminal', cx: 870, cy: 600, size: 88, color: C.blue, delay: 2.2 });
    { const q = ease.out(seg(lt, 2.7, 3.15)); if (q > 0) { ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, 'file', 870, 810 + (1 - q) * 24, 96, C.green); ctx.restore(); } }
    textFx(ctx, lt, { style: 'wipe', text: 'écran + fichier', x: CX - width(ctx, 'écran + fichier', 54, { weight: 800 }) / 2, y: 1040, size: 54, color: C.ink, delay: 3.2, hold: 1.5, weight: 800 });
  });
  // 11. limite : Linux vs macOS
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'linux', cx: 320, cy: 600, size: 190, delay: .1, label: 'Linux' });
    logoTile(ctx, lt, { name: 'apple', cx: 760, cy: 600, size: 190, delay: .5, label: 'macOS' });
    textFx(ctx, lt, { style: 'tracking', text: '≠', x: CX, y: 630, size: 90, color: C.amber, delay: 1.2, hold: 2.6, weight: 800, align: 'center' });
    callout(ctx, lt, { x: 140, y: 900, w: 800, text: 'certaines options peuvent changer', color: C.amber, delay: 1.8, title: 'Limite', size: 34 });
  });
  // 12. man <commande>
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 130, y: 400, w: 820, h: 440, title: 'man du', delay: .05, draw: (x, y) => {
      typing(ctx, lt, { text: 'man du', x: x + 40, y: y + 70, size: 38, prompt: '$ ', delay: .3, cps: 14, last: false });
      if (lt > 1.0) { M('DU(1)', x + 40, y + 150, 30, C.blue, 700); M('-s, --summarize', x + 40, y + 220, 30, C.ink, 700); M('-h, --human-readable', x + 40, y + 285, 30, C.ink, 700); }
    } });
    lowerThird(ctx, lt, { x: 140, y: 930, text: 'man = le manuel', sub: 'intégré à ta machine', delay: 1.2, color: C.green });
  });
  // 13. appel à l'action
  if (t >= NARR[13][0] && t < NARR[13][1]) { const k = t - NARR[13][0], WORD = 'TERMINAL', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[13][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.SFX = [[NARR[5][0] + .65, 'tick_clock', -22], [NARR[7][0] + 3.6, 'stamp', -20], [NARR[9][0] + 2.15, 'key2', -20], [NARR[6][0] + 2.6, 'select', -24]];
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['linux', null], ['apple', null]])]);
