// Comment fonctionne un agent IA — voix Fish « Unique », sous-titres de narration en bas. (file d'attente, non publié)
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 40.34;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 3.8, "Un agent IA, ce n'est pas magique : c'est un modèle de langage qui tourne en boucle.", C.blue],
  [3.8, 7.88, "D'abord, il observe : il lit ta demande et ce qu'il a sous les yeux, par exemple un dossier de code.", C.blue],
  [7.88, 12.53, "Ensuite, il réfléchit : il choisit la prochaine action, lancer une commande, ouvrir un fichier ou faire une recherche.", C.amber],
  [12.53, 16.23, "Puis il agit : un outil exécute l'action, comme un terminal ou un navigateur.", C.green],
  [16.23, 19.79, "Le résultat revient dans la boucle, et le modèle le relit avant de choisir la suite.", C.blue],
  [19.79, 23.02, "Ça recommence jusqu'à ce que la tâche soit finie, ou qu'une limite l'arrête.", C.blue],
  [23.02, 27.33, "Le point important : le modèle ne fait rien tout seul, ce sont les outils qui touchent vraiment à ta machine.", C.amber],
  [27.33, 30.89, "C'est pour ça qu'on limite ses droits, et qu'on garde un humain pour valider les actions sensibles.", C.green],
  [30.89, 33.42, "Commente « BOUCLE », et je t'envoie la ressource en message privé.", C.blue],
  [33.42, 36.41, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [36.41, 40.34, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
];
const WIPES = [NARR[3][0],NARR[6][0],NARR[8][0]];
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }
function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }

const LOGOS = ['anthropic', 'openai'];
// flèche en U sous une rangée de boîtes : de xa vers xb, trait qui se dessine puis pointe
function uArrow(ctx, t, { xa, xb, y0, y1, delay = 0, color = C.blue, lw = 7 }) { const p = ease.inout(seg(t, delay, delay + .9)); if (p <= 0) return; const L1 = y1 - y0, L2 = xa - xb, tot = 2 * L1 + L2; let d = p * tot; ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(xa, y0);
  const pts = [[xa, y1, L1], [xb, y1, L2], [xb, y0 + 14, L1 - 14]]; let cx = xa, cy = y0; for (const [px, py, l] of pts) { const k = Math.min(1, d / l); ctx.lineTo(cx + (px - cx) * k, cy + (py - cy) * k); if (d < l) break; d -= l; cx = px; cy = py; } ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.moveTo(xb, y0 + 2); ctx.lineTo(xb - 20, y0 + 34); ctx.lineTo(xb + 20, y0 + 34); ctx.closePath(); ctx.fill(); } ctx.restore(); }
const BEATS = [
  // 0 intro : un bot au centre d'une orbite
  lt => { orbit(ctx, lt, { cx: CX, cy: 620, r: 210, n: 3, delay: .2 }); bot(ctx, CX, 620, 150, '#fff', lt, .1);
    textFx(ctx, lt, { style: 'blur', text: 'observe · réfléchit · agit', x: CX, y: 960, size: 40, color: C.ink, delay: 1.0, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'une boucle', cx: CX, cy: 1040, color: C.blue, delay: 1.6, size: 30 }); },
  // 1 observe
  lt => { fileTree(ctx, lt, { x: 220, y: 480, gap: 74, size: 40, items: [{ name: 'projet/', dir: 1 }, { name: 'main.py', depth: 1 }, { name: 'tests/', dir: 1 }, { name: 'test_main.py', depth: 1 }], delay: .3 });
    scan(ctx, lt, { x: 170, y: 410, w: 740, h: 330, color: C.blue, delay: 1.0, cycle: 1.4 });
    iconIn(ctx, lt, { name: 'search', cx: CX, cy: 880, size: 100, color: C.blue, delay: 1.4 });
    badge(ctx, lt, { text: 'observe', cx: CX, cy: 1020, color: C.blue, delay: 1.7 }); },
  // 2 réfléchit
  lt => { spinner(ctx, lt, { cx: CX, cy: 520, r: 70, color: C.amber, delay: .05 });
    codeBlock(ctx, lt, { x: 150, y: 680, w: 780, size: 36, gap: 66, lines: [[['choix : ', '#8fb0ff'], ['ouvrir main.py', '#e6ebff']], [['ou : ', '#8fb0ff'], ['lancer les tests', '#e6ebff']]], delay: .3 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'quelle action ensuite ?', x: CX, y: 1000, size: 44, color: C.ink, delay: 1.2, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' });
    pulse(ctx, lt, { cx: CX, cy: 520, r: 110, color: C.amber, delay: .6 }); },
  // 3 agit
  lt => { codeBlock(ctx, lt, { x: 150, y: 460, w: 780, lines: [[['$ ', '#ffb020'], ['pytest', '#e6ebff']], [['2 tests échoués', '#ff6b7a']]], delay: .2 });
    iconIn(ctx, lt, { name: 'terminal', cx: CX, cy: 780, size: 100, color: C.green, delay: 1.0 });
    logoTile(ctx, lt, { name: 'anthropic', cx: 330, cy: 940, size: 130, delay: 1.3, label: 'Claude Code' });
    logoTile(ctx, lt, { name: 'openai', cx: 750, cy: 940, size: 130, delay: 1.5, label: 'Codex' });
    textFx(ctx, lt, { style: 'tracking', text: 'des outils réels', x: CX, y: 1200, size: 40, color: C.green, delay: 1.9, hold: 1.6, weight: 800, align: 'center' }); },
  // 4 le résultat revient
  lt => { flow(ctx, lt, { x: 120, y: 520, nodes: ['Observe', 'Réfléchit', 'Agit'], w: 220, gap: 90, delay: .2 });
    uArrow(ctx, lt, { xa: 830, xb: 230, y0: 630, y1: 780, delay: 1.5 });
    textFx(ctx, lt, { style: 'wipe', text: 'le résultat revient', x: CX, y: 960, size: 44, color: C.blue, delay: 2.0, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 5 jusqu'à la fin ou une limite
  lt => { progressBar(ctx, lt, { x: 170, y: 520, w: 740, value: .85, color: C.green, label: 'Tâche', delay: .2 });
    progressBar(ctx, lt, { x: 170, y: 700, w: 740, value: .6, color: C.amber, label: 'Étapes autorisées', delay: .6 });
    textFx(ctx, lt, { style: 'letters', text: 'fini, ou limite atteinte', x: CX, y: 940, size: 40, color: C.ink, delay: 1.5, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' });
    stamp(ctx, lt, { text: 'LIMITE', cx: 820, cy: 1080, color: C.amber, delay: 2.4, size: 40 }); },
  // 6 les outils touchent la machine
  lt => { flow(ctx, lt, { x: 120, y: 500, nodes: ['Modèle', 'Outils', 'Ta machine'], w: 220, gap: 90, delay: .2 });
    highlightBox(ctx, lt, { x: 410, y: 480, w: 260, h: 130, color: C.amber, delay: 1.6 });
    textFx(ctx, lt, { style: 'focus', text: 'les outils agissent', x: CX, y: 800, size: 44, color: C.amber, delay: 2.0, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 7 droits limités + humain
  lt => { shieldCheck(ctx, lt, { cx: CX, cy: 560, size: 230, state: 'ok', delay: .2 });
    toggle(ctx, lt, { cx: CX, cy: 800, at: 1.4, from: false, delay: .8, color: C.green });
    badge(ctx, lt, { text: 'validation humaine', cx: CX, cy: 940, color: C.green, delay: 1.8 }); }
];

function mainFrame(t) {
  BEATS.forEach((fn, i) => sc(t, i, lt => { ctx.translate(0, lt * 6); fn(lt, t); }));
  // 7. appel à l'action
  if (t >= NARR[8][0] && t < NARR[8][1]) { const k = t - NARR[8][0], WORD = 'BOUCLE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos(LOGOS.map(n => [n, null]))]);
