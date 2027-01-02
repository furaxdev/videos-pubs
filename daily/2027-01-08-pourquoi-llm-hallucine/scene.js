// Pourquoi un LLM hallucine — voix Fish « Unique » (modèle gratuit), sous-titres = voix. Généré par identite/queue/evergreen.py (ne pas éditer : éditer beats.js / spec.json).
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 59.17;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 4.59, "Pourquoi une IA invente des réponses avec autant d'assurance ? OpenAI a publié une explication.", C.red],
  [4.59, 7.44, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [7.44, 11.7, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [11.7, 17.85, "Imagine un examen à choix multiples : si tu ne sais pas, deviner peut te rapporter des points, alors que ne rien répondre n'en rapporte jamais.", C.blue],
  [17.85, 22.34, "Selon OpenAI, la plupart des tests notent les modèles comme ça, seulement sur les bonnes réponses.", C.amber],
  [22.34, 26.42, "Du coup, un modèle qui devine a l'air meilleur au classement qu'un modèle qui avoue qu'il ne sait pas.", C.red],
  [26.42, 31.99, "Exemple : une date d'anniversaire. En devinant au hasard, le modèle a une chance sur 365 d'avoir juste.", C.amber],
  [31.99, 38.62, "Dans un test cité par OpenAI, l'ancien modèle o4-mini se trompait dans 75 % des cas, et ne s'abstenait presque jamais.", C.red],
  [38.62, 43.43, "Un modèle plus récent s'abstenait dans 52 % des cas, et ne se trompait plus que dans 26 %.", C.green],
  [43.43, 48.05, "La solution proposée : noter les tests autrement, en pénalisant une erreur plus qu'un « je ne sais pas ».", C.green],
  [48.05, 51.5, "Limite : le modèle prudent donnait aussi un peu moins de bonnes réponses.", C.amber],
  [51.5, 56.04, "Et selon OpenAI, les hallucinations restent un défi de fond pour tous les grands modèles de langage.", C.amber],
  [56.04, 59.17, "Commente « MIRAGE », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[6][0],NARR[7][0],NARR[10][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }
function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }

// Pourquoi un LLM hallucine (analyse d'OpenAI, sept. 2025) — une scène par phrase de spec.json (accroche + contenu).
// légende : pastille de couleur + texte + valeur
function legend(lt, x, y, col, s, v, d) { const q = ease.out(seg(lt, d, d + .4)); if (q <= 0) return; ctx.save(); ctx.globalAlpha *= q; ctx.translate((1 - q) * -20, 0); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y - 26, 30, 30, 8); ctx.fill();
  txt(ctx, s, x + 48, y, 32, C.ink, { weight: 700, ls: 0 }); txt(ctx, v, x + 420, y, 34, col, { font: 'JetBrains Mono', weight: 700, align: 'right', ls: 0 }); ctx.restore(); }
// case d'examen A/B/C/D, cochée ou non
function opt(lt, x, y, L, d, on) { const q = ease.out(seg(lt, d, d + .4)); if (q <= 0) return; ctx.save(); ctx.globalAlpha *= q; ctx.translate(0, (1 - q) * 20); const k = on ? ease.out(seg(lt, on, on + .3)) : 0;
  ctx.fillStyle = k > 0 ? C.blue : '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, 150, 120, 22); ctx.fill(); ctx.stroke(); txt(ctx, L, x + 75, y + 78, 54, k > 0 ? '#fff' : C.ink, { font: 'Inter Display', weight: 800, align: 'center', ls: 0 }); ctx.restore(); }
const BEATS = [
  // 0 accroche : une réponse sûre d'elle… et fausse
  lt => { chat(ctx, lt, { x: 150, y: 430, w: 780, delay: .1, msgs: [{ text: 'Sa date de naissance ?', me: true }, { text: 'Le 10 septembre.', me: false }] });
    strike(ctx, lt, { x: 178, y: 630, w: 250, size: 30, delay: 2.2 });
    logoTile(ctx, lt, { name: 'openai', cx: 800, cy: 900, size: 130, delay: 1.4 }); pulse(ctx, lt, { cx: 800, cy: 900, r: 90, color: C.red, delay: 2.0 });
    textFx(ctx, lt, { style: 'blurWords', text: 'avec aplomb', x: 160, y: 915, size: 44, color: C.red, delay: 1.6, hold: 2.0, weight: 800 }); },
  // 1 examen à choix multiples : deviner peut rapporter
  lt => { textFx(ctx, lt, { style: 'fade', text: 'Question 7', x: 150, y: 450, size: 34, color: C.grey, delay: .05, hold: 5.6, weight: 700 });
    ['A', 'B', 'C', 'D'].forEach((L, i) => opt(lt, 150 + i * 205, 500, L, .2 + i * .08, L === 'C' ? 1.3 : 0));
    iconIn(ctx, lt, { name: 'check', cx: 200, cy: 800, size: 64, color: C.green, delay: 1.7 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'deviner : peut rapporter 1 point', x: 260, y: 815, size: 36, color: C.ink, delay: 1.8, hold: 3.4, weight: 700 });
    iconIn(ctx, lt, { name: 'minus', cx: 200, cy: 930, size: 64, color: C.grey, delay: 3.2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'ne rien répondre : 0', x: 260, y: 945, size: 36, color: C.grey, delay: 3.3, hold: 2.0, weight: 700 }); },
  // 2 les tests ne comptent que les bonnes réponses
  lt => { kanban(ctx, lt, { x: 130, y: 460, colW: 260, delay: .1, cols: [{ title: 'juste', cards: ['+ 1 point'] }, { title: 'faux', cards: ['0 point'] }, { title: 'abstention', cards: ['0 point'] }] });
    textFx(ctx, lt, { style: 'letters', text: 'seules les bonnes réponses comptent', x: 150, y: 860, size: 38, color: C.ink, delay: 1.4, hold: 2.2, weight: 800 }); },
  // 3 au classement, celui qui devine passe devant
  lt => { podium(ctx, lt, { cx: CX, y: 1000, w: 230, delay: .2, items: [{ label: 'celui qui devine' }, { label: 'le prudent' }] });
    bot(ctx, CX, 560, 110, '#fff', lt, .9); bot(ctx, CX - 242, 700, 110, '#fff', lt, 1.1);
    circle(ctx, lt, { cx: CX, cy: 555, rx: 100, ry: 90, color: C.red, delay: 1.8 }); },
  // 4 anniversaire : 1 chance sur 365
  lt => { calendar(ctx, lt, { x: 150, y: 450, month: 'SEPT', day: 10, w: 260, color: C.amber, delay: .1 });
    heatGrid(ctx, lt, { x: 470, y: 450, cols: 8, rows: 5, cell: 48, color: C.amber, delay: .5, seed: 4 });
    textFx(ctx, lt, { style: 'tracking', text: '1 chance sur', x: 150, y: 900, size: 46, color: C.ink, delay: 1.5, hold: 3.0, weight: 800 });
    counter(ctx, lt, { to: 365, x: 480, y: 906, size: 70, color: C.amber, delay: 1.9, dur: 1.2 }); },
  // 5 o4-mini : 75 % d'erreurs, 1 % d'abstention
  lt => { logoTile(ctx, lt, { name: 'openai', cx: 250, cy: 500, size: 120, delay: .05 });
    textFx(ctx, lt, { style: 'fade', text: 'o4-mini (ancien)', x: 350, y: 512, size: 40, color: C.ink, delay: .3, hold: 6.5, weight: 800 });
    bars(ctx, lt, { x: 150, y: 660, w: 780, gap: 110, delay: .8, max: 100, items: [{ label: 'erreurs', value: 75, color: C.red, fmt: v => Math.round(v) + ' %' }, { label: 'bonnes réponses', value: 24, color: C.blue, fmt: v => Math.round(v) + ' %' }, { label: 'abstentions', value: 1, color: C.grey, fmt: v => Math.round(v) + ' %' }] });
    textFx(ctx, lt, { style: 'fade', text: 'test SimpleQA, cité par OpenAI', x: 150, y: 1060, size: 28, color: C.grey, delay: 1.6, hold: 5.0, weight: 600 }); },
  // 6 modèle plus récent : 52 % d'abstentions, 26 % d'erreurs
  lt => { donut(ctx, lt, { cx: 300, cy: 700, r: 140, lw: 50, delay: .2, parts: [{ v: 52, color: C.green }, { v: 26, color: C.red }, { v: 22, color: C.blue }] });
    textFx(ctx, lt, { style: 'focus', text: 'plus récent', x: 300, y: 714, size: 34, color: C.ink, delay: .6, hold: 3.6, weight: 800, align: 'center' });
    legend(lt, 500, 620, C.green, 'abstentions', '52 %', .9); legend(lt, 500, 720, C.red, 'erreurs', '26 %', 1.6); legend(lt, 500, 820, C.blue, 'justes', '22 %', 2.3); },
  // 7 la solution : pénaliser l'erreur plus que « je ne sais pas »
  lt => { const rows = [['check', C.green, 'juste', '+ 1', .2], ['question', C.amber, '« je ne sais pas »', '0', .6], ['cross', C.red, 'erreur sûre d\u2019elle', '− 1', 1.0]];
    rows.forEach(([ic, col, s, v, d], i) => { iconIn(ctx, lt, { name: ic, cx: 200, cy: 520 + i * 140, size: 72, color: col, delay: d });
      textFx(ctx, lt, { style: 'slideLeft', text: s, x: 270, y: 535 + i * 140, size: 38, color: C.ink, delay: d + .1, hold: 4.2 - d, weight: 700 });
      textFx(ctx, lt, { style: 'blur', text: v, x: 920, y: 535 + i * 140, size: 44, color: col, delay: d + .3, hold: 4.0 - d, weight: 800, align: 'right', font: 'JetBrains Mono' }); });
    badge(ctx, lt, { text: 'exemple de notation', cx: CX, cy: 990, color: C.grey, delay: 1.8 }); },
  // 8 limite : un peu moins de bonnes réponses
  lt => { progressBar(ctx, lt, { x: 150, y: 560, w: 780, value: .24, color: C.blue, label: 'o4-mini · bonnes réponses', delay: .1 });
    progressBar(ctx, lt, { x: 150, y: 740, w: 780, value: .22, color: C.amber, label: 'plus récent · bonnes réponses', delay: .6 });
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 950, size: 90, color: C.amber, delay: 1.3 }); },
  // 9 un défi de fond pour tous les grands modèles
  lt => { logoTile(ctx, lt, { name: 'openai', cx: 270, cy: 560, size: 130, delay: .1 });
    logoTile(ctx, lt, { name: 'anthropic', cx: 450, cy: 560, size: 130, delay: .25 });
    logoTile(ctx, lt, { name: 'googlegemini', cx: 630, cy: 560, size: 130, delay: .4 });
    logoTile(ctx, lt, { name: 'meta', cx: 810, cy: 560, size: 130, delay: .55 });
    orbit(ctx, lt, { cx: CX, cy: 840, r: 80, n: 3, color: C.amber, delay: .8 });
    textFx(ctx, lt, { style: 'tracking', text: 'un défi de fond', x: CX, y: 1040, size: 48, color: C.ink, delay: 1.0, hold: 3.2, weight: 800, align: 'center' }); }
];

const BEAT_OF = [0, -1, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, -1];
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
  if (t >= NARR[12][0] && t < NARR[12][1]) { const k = t - NARR[12][0], WORD = 'MIRAGE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[12][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos(["openai", "anthropic", "googlegemini", "meta"].map(n => [n, null])), loadImages([])]);
