// Comment fonctionne un agent IA : observe, réfléchit, agit — voix Fish « Unique » (modèle gratuit), sous-titres = voix. Généré par identite/queue/evergreen.py (ne pas éditer : éditer beats.js / spec.json).
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 57.17;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 4.1, "Tu demandes à un agent IA de réparer un test qui plante. Regarde ce qui se passe vraiment.", C.red],
  [4.1, 6.95, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [6.95, 11.15, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [11.15, 15.31, "Il tourne en boucle sur trois étapes : il observe, il réfléchit, puis il agit.", C.blue],
  [15.31, 18.83, "Premier tour, il observe : il lance les tests, et il lit le message d'erreur.", C.blue],
  [18.83, 22.45, "Il réfléchit : l'erreur vient sûrement de la fonction qui calcule le total.", C.amber],
  [22.45, 25.67, "Puis il agit : il modifie le fichier avec un outil d'édition.", C.green],
  [25.67, 29.95, "Deuxième tour : il relance les tests pour voir le résultat. Cette fois, tout passe.", C.green],
  [29.95, 35.76, "Des chercheurs ont décrit cette méthode en 2022, dans un papier appelé ReAct : alterner une réflexion et une action.", C.blue],
  [35.76, 41.25, "Selon Anthropic, un agent, c'est souvent juste un modèle qui utilise des outils en boucle, guidé par ce que son environnement lui renvoie.", C.blue],
  [41.25, 45.75, "Pour qu'il ne tourne pas à l'infini, on fixe une condition d'arrêt, par exemple un nombre maximum de tours.", C.amber],
  [45.75, 50.14, "La limite : plus la boucle est longue, plus ça coûte cher, et plus une petite erreur peut s'accumuler.", C.red],
  [50.14, 54.3, "C'est pour ça qu'Anthropic conseille de tester les agents dans un bac à sable, avec des garde-fous.", C.green],
  [54.3, 57.17, "Commente « CYCLE », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[8][0],NARR[11][0],NARR[13][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }
function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }

// Comment fonctionne un agent IA — une scène par phrase de spec.json (accroche + contenu).
const PH = [['search', 'observe', C.blue], ['bulb', 'réfléchit', C.amber], ['bolt', 'agit', C.green]];
// pastilles des 3 étapes, l'étape k en couleur (les autres en gris)
function phases(lt, k, y = 420) { PH.forEach(([ic, s, col], i) => { const q = ease.out(seg(lt, .05 + i * .06, .5 + i * .06)); if (q <= 0) return; const on = i === k, x = 150 + i * 270; ctx.save(); ctx.globalAlpha = clamp(q * 2) * (on ? 1 : .45); ctx.translate(0, (1 - q) * 20);
  ctx.fillStyle = on ? col : C.mist; ctx.beginPath(); ctx.roundRect(x, y - 44, 240, 76, 38); ctx.fill(); icon3(ctx, ic, x + 50, y - 6, 40, on ? '#fff' : C.grey); txt(ctx, s, x + 86, y + 6, 30, on ? '#fff' : C.grey, { weight: 800, ls: 0 }); ctx.restore(); }); }
// terminal : commande tapée puis lignes de sortie
function term(lt, { y = 560, h = 300, out = [], delay = .1, at = 1.0 }) { windowBox(ctx, lt, { x: 130, y, w: 820, h, title: 'terminal', delay, draw: (xx, yy) => {
  typing(ctx, lt, { text: 'pytest', prompt: '$ ', x: xx + 40, y: yy + 70, size: 36, delay: delay + .4, last: false });
  out.forEach(([s, col], i) => { const q = ease.out(seg(lt, at + i * .35, at + i * .35 + .3)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; txt(ctx, s, xx + 40, yy + 136 + i * 60, 32, col, { font: 'JetBrains Mono', weight: 700, ls: 0 }); ctx.restore(); }); } }); }
// boucle à 3 nœuds : un point fait le tour, l'étape active s'allume
function loop3(lt, { cx = CX, cy = 700, r = 230, delay = .1 }) { const q = ease.out(seg(lt, delay, delay + .6)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2);
  const ang = i => -Math.PI / 2 + i * 2 * Math.PI / 3, p = ease.inout(seg(lt, delay + .3, delay + 1.3));
  ctx.strokeStyle = C.mist; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = C.blue; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + p * 2 * Math.PI); ctx.stroke();
  const run = Math.max(0, lt - delay - 1.3), a = -Math.PI / 2 + run * 2.1, act = Math.floor(((a + Math.PI / 2) / (2 * Math.PI / 3)) + .5) % 3;
  if (p >= 1) { ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 16, 0, 7); ctx.fill(); }
  PH.forEach(([ic, s, col], i) => { const k = ease.out(seg(lt, delay + .4 + i * .35, delay + .8 + i * .35)); if (k <= 0) return; const x = cx + Math.cos(ang(i)) * r, y = cy + Math.sin(ang(i)) * r, on = p >= 1 && act === i; ctx.save(); ctx.globalAlpha = clamp(q * 2) * k;
    ctx.fillStyle = on ? col : '#fff'; ctx.strokeStyle = on ? col : C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 70, 0, 7); ctx.fill(); ctx.stroke(); icon3(ctx, ic, x, y, 60, on ? '#fff' : col);
    txt(ctx, s, x, y + (i === 0 ? -96 : 118), 34, C.ink, { weight: 800, align: 'center', ls: 0 }); ctx.restore(); });
  ctx.restore(); }
const BEATS = [
  // 0 accroche : un test qui plante, l'agent arrive
  lt => { term(lt, { y: 430, h: 280, out: [['FAILED test_total', C.red], ['1 failed', C.red]], at: 1.0 });
    logoTile(ctx, lt, { name: 'python', cx: 780, cy: 960, size: 120, delay: .6 });
    bot(ctx, 330, 960, 170, '#fff', lt, 1.9);
    textFx(ctx, lt, { style: 'slideDown', text: 'répare ce test', x: CX, y: 1150, size: 40, color: C.ink, delay: 2.3, hold: 1.2, weight: 800, align: 'center' }); },
  // 1 trois étapes en boucle
  lt => { loop3(lt, { cx: CX, cy: 730, r: 240, delay: .1 }); bot(ctx, CX, 730, 110, '#fff', lt, .3); },
  // 2 observe : il lance les tests, lit l'erreur
  lt => { phases(lt, 0); term(lt, { y: 540, h: 330, out: [['FAILED test_total', C.red], ['assert 90 == 100', C.ink]], at: 1.0 });
    scan(ctx, lt, { x: 150, y: 605, w: 790, h: 250, color: C.blue, delay: 1.6, cycle: 1.4 });
    textFx(ctx, lt, { style: 'letters', text: 'il lit l\u2019erreur', x: CX, y: 1010, size: 42, color: C.ink, delay: 1.9, hold: 1.2, weight: 800, align: 'center' }); },
  // 3 réfléchit : la fonction total
  lt => { phases(lt, 1);
    codeBlock(ctx, lt, { x: 150, y: 540, w: 780, size: 34, gap: 64, delay: .2, lines: [[['def ', '#8fb0ff'], ['total', '#ffd37a'], ['(prix):', '#e6ebff']], [['    return ', '#8fb0ff'], ['sum(prix) - 10', '#ff8a96']]] });
    circle(ctx, lt, { cx: 556, cy: 647, rx: 190, ry: 46, color: C.amber, delay: 1.2 });
    typingDots(ctx, lt, { cx: 220, cy: 860, delay: .6, color: C.amber });
    textFx(ctx, lt, { style: 'slideLeft', text: 'sûrement ici', x: 340, y: 875, size: 40, color: C.ink, delay: 1.5, hold: 1.4, weight: 800 }); },
  // 4 agit : il modifie le fichier
  lt => { phases(lt, 2); diff(ctx, lt, { x: 130, y: 530, w: 820, delay: .2, lines: [{ k: ' ', s: 'def total(prix):' }, { k: '-', s: '    return sum(prix) - 10' }, { k: '+', s: '    return sum(prix)' }] });
    iconIn(ctx, lt, { name: 'pen', cx: 200, cy: 930, size: 76, color: C.green, delay: 1.5 });
    badge(ctx, lt, { text: 'outil d\u2019édition', cx: 420, cy: 930, color: C.green, delay: 1.7 }); },
  // 5 deuxième tour : tout passe
  lt => { badge(ctx, lt, { text: '2e tour', cx: CX, cy: 440, color: C.blue, delay: .05 });
    term(lt, { y: 520, h: 280, out: [['1 passed', C.green]], at: 1.1 });
    stamp(ctx, lt, { text: 'RÉUSSI', cx: 700, cy: 960, color: C.green, delay: 2.0 });
    bot(ctx, 330, 970, 130, '#fff', lt, 1.4); },
  // 6 ReAct (2022) : réflexion → action → observation
  lt => { lowerThird(ctx, lt, { x: 130, y: 420, text: 'ReAct (2022)', sub: 'papier de recherche, Princeton et Google', delay: .1 });
    logoTile(ctx, lt, { name: 'google', cx: 850, cy: 470, size: 120, delay: .5 });
    flow(ctx, lt, { x: 135, y: 680, w: 240, h: 96, gap: 50, delay: 1.2, nodes: ['réflexion', 'action', 'observation'] });
    arrow(ctx, lt, { x0: 835, y0: 800, x1: 255, y1: 800, bend: -150, color: C.blue, delay: 2.6 });
    textFx(ctx, lt, { style: 'blurWords', text: 'on alterne', x: 440, y: 1080, size: 44, color: C.ink, delay: 3.2, hold: 1.4, weight: 800 }); },
  // 7 Anthropic : des outils en boucle
  lt => { logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 500, size: 150, delay: .1 });
    quote(ctx, lt, { x: 150, y: 640, w: 780, size: 38, delay: .7, text: 'un modèle qui utilise des outils en boucle, guidé par ce que son environnement lui renvoie', author: 'Anthropic (traduit)' }); },
  // 8 condition d'arrêt
  lt => { ring(ctx, lt, { cx: CX, cy: 640, r: 150, value: 1, color: C.amber, delay: .2, label: 'max' });
    textFx(ctx, lt, { style: 'tracking', text: 'condition d\u2019arrêt', x: CX, y: 920, size: 50, color: C.ink, delay: .9, hold: 2.6, weight: 800, align: 'center' });
    counter(ctx, lt, { to: 10, x: 470, y: 1060, size: 64, color: C.amber, delay: 1.7, dur: 1.2 });
    textFx(ctx, lt, { style: 'fade', text: 'tours, par exemple', x: 560, y: 1052, size: 34, color: C.grey, delay: 2.1, hold: 1.8, weight: 700 }); },
  // 9 limite : coût et erreurs qui s'accumulent
  lt => { sparkline(ctx, lt, { x: 170, y: 480, w: 740, h: 260, color: C.red, delay: .2, data: [1, 1.3, 1.9, 2.4, 3.3, 4.1, 5.4, 6.8] });
    iconIn(ctx, lt, { name: 'coin', cx: 220, cy: 860, size: 80, color: C.amber, delay: 1.2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'plus cher', x: 290, y: 875, size: 40, color: C.ink, delay: 1.35, hold: 2.4, weight: 800 });
    iconIn(ctx, lt, { name: 'warning', cx: 220, cy: 1000, size: 80, color: C.red, delay: 2.2 });
    textFx(ctx, lt, { style: 'focus', text: 'erreurs qui s\u2019accumulent', x: 290, y: 1015, size: 40, color: C.ink, delay: 2.35, hold: 1.6, weight: 800 }); },
  // 10 bac à sable + garde-fous
  lt => { highlightBox(ctx, lt, { x: 200, y: 430, w: 680, h: 360, color: C.green, delay: .1 });
    textFx(ctx, lt, { style: 'fade', text: 'bac à sable', x: 230, y: 480, size: 28, color: C.green, delay: .6, hold: 3.2, weight: 800 });
    bot(ctx, CX, 640, 150, '#fff', lt, .5);
    checklist(ctx, lt, { x: 250, y: 920, gap: 96, delay: 1.3, items: ['tester à part', 'poser des garde-fous'] }); }
];

const BEAT_OF = [0, -1, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, -1];
function mainFrame(t) {
  BEAT_OF.forEach((bi, i) => { if (bi >= 0) sc(t, i, lt => { ctx.translate(0, lt * 6); BEATS[bi](lt, t); }); });
  // FuraxDev (fondu d'entrée/sortie)
  sc(t, 1, lt => {
    ctx.globalAlpha *= ease.out(seg(lt, 0, .3)); ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  // like + abonne-toi
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1210, size: 34, color: C.grey, delay: 2.0, hold: 1.8, weight: 600, align: 'center' });
  });
  // 7. appel à l'action
  if (t >= NARR[13][0] && t < NARR[13][1]) { const k = t - NARR[13][0], WORD = 'CYCLE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos(["anthropic", "google", "python"].map(n => [n, null])), loadImages([])]);
