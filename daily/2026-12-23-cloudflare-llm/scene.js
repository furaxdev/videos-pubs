// Cloudflare : la phrase « on n'entraîne pas de LLM » a disparu — voix Fish « Unique », sous-titres de narration en bas. (file d'attente, non publié)
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 50.46;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 4.5, "Sur Hacker News, on a remarqué que Cloudflare a retiré une phrase de sa page sur l'IA responsable.", C.amber],
  [4.5, 9.69, "Le huit décembre, d'après une archive, elle disait que Cloudflare n'entraîne pas de grands modèles de langage lui-même.", C.blue],
  [9.69, 13.15, "Dans la copie suivante, du quinze décembre, la phrase avait disparu.", C.red],
  [13.15, 18.27, "La page actuelle explique pourquoi : Cloudflare a commencé à publier des modèles, Clef et Clairic.", C.blue],
  [18.27, 21.46, "Ils sont ajustés à partir de modèles Qwen d'un tiers.", C.blue],
  [21.46, 26.15, "Ils servent à classer des données, avec une puissance de calcul bien sous les seuils européens, selon la page.", C.green],
  [26.15, 30.81, "Elle précise aussi que les données du réseau, comme les menaces repérées, servent à entraîner ses modèles de sécurité.", C.amber],
  [30.81, 35.34, "En revanche, pour son assistant Agent Lee, elle dit ne pas stocker tes requêtes ni entraîner de modèle avec.", C.green],
  [35.34, 39.06, "Ce que la page ne dit pas clairement : sur quelles données Clef et Clairic ont été entraînés.", C.amber],
  [39.06, 42.19, "Commente « PHRASE », et je t'envoie la ressource en message privé.", C.blue],
  [42.19, 46.1, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [46.1, 50.46, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
];
const WIPES = [NARR[2][0],NARR[6][0],NARR[9][0]];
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

const LOGOS = ['cloudflare', 'ycombinator'];
const BEATS = [
  // 0 intro : notification Hacker News + logo Cloudflare
  lt => { notification(ctx, lt, { app: 'Hacker News', logo: 'ycombinator', title: 'Une phrase a disparu', body: 'page « IA responsable » · 572 points', delay: .1, hold: 2.6, y: 450 });
    logoTile(ctx, lt, { name: 'cloudflare', cx: CX, cy: 940, size: 220, delay: 1.0, label: 'Cloudflare' });
    pulse(ctx, lt, { cx: CX, cy: 940, r: 170, color: C.amber, delay: 2.2 }); },
  // 1 la phrase du 8 décembre
  lt => { calendar(ctx, lt, { x: 390, y: 400, month: 'DÉC', day: 8, w: 300, color: C.amber, delay: .1 });
    quote(ctx, lt, { x: 120, y: 760, w: 840, text: 'we do not train large language models (LLMs) ourselves', delay: .7, size: 38 });
    tooltip(ctx, lt, { x: CX, y: 1130, text: 'via une archive citée sur HN', delay: 1.8, color: C.grey, size: 26 }); },
  // 2 le 15 décembre : disparue (wipe)
  lt => { calendar(ctx, lt, { x: 390, y: 400, month: 'DÉC', day: 15, w: 300, color: C.red, delay: .1 });
    quote(ctx, lt, { x: 120, y: 760, w: 840, text: 'we do not train large language models (LLMs) ourselves', delay: .3, size: 38 });
    strike(ctx, lt, { x: 150, y: 860, w: 780, size: 38, delay: 1.0 });
    stamp(ctx, lt, { text: 'DISPARUE', cx: CX, cy: 1100, color: C.red, delay: 1.6, rot: -.12 }); },
  // 3 Clef et Clairic publiés
  lt => { logoTile(ctx, lt, { name: 'cloudflare', cx: CX, cy: 520, size: 190, delay: .2 });
    badge(ctx, lt, { text: 'Clef', cx: 340, cy: 800, color: C.blue, delay: .9, size: 34 });
    badge(ctx, lt, { text: 'Clairic', cx: 740, cy: 800, color: C.blue, delay: 1.3, size: 34 });
    textFx(ctx, lt, { style: 'letters', text: 'deux modèles publiés', x: CX, y: 960, size: 40, color: C.ink, delay: 1.7, hold: 1.2, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 4 ajustés à partir de Qwen
  lt => { flow(ctx, lt, { x: 130, y: 540, w: 230, h: 100, gap: 60, nodes: ['Qwen', 'ajustement', 'Clef'], delay: .2 });
    badge(ctx, lt, { text: 'modèles d\'un tiers', cx: 245, cy: 720, color: C.grey, delay: 1.1, size: 24 });
    highlightBox(ctx, lt, { x: 130, y: 520, w: 230, h: 140, color: C.amber, delay: 1.6 }); },
  // 5 classification, calcul sous les seuils
  lt => { checklist(ctx, lt, { x: 130, y: 520, items: ['classer des données', 'sorties structurées', 'calcul sous les seuils UE'], delay: .35, gap: 130 });
    tooltip(ctx, lt, { x: CX, y: 1050, text: 'selon la page de Cloudflare', delay: 1.8, color: C.grey, size: 26 }); },
  // 6 données du réseau → modèles de sécurité (wipe)
  lt => { network(ctx, lt, { cx: CX, cy: 620, r: 190, n: 7, delay: .1, alertAt: 1.4 });
    badge(ctx, lt, { text: 'menaces repérées', cx: 340, cy: 960, color: C.red, delay: 1.0 });
    badge(ctx, lt, { text: 'modèles de sécurité', cx: 740, cy: 960, color: C.blue, delay: 1.4 });
    arrow(ctx, lt, { x0: 340, y0: 1010, x1: 740, y1: 1010, bend: 40, color: C.blue, delay: 1.8 }); },
  // 7 Agent Lee : rien stocké, rien entraîné
  lt => { chat(ctx, lt, { x: 120, y: 440, w: 840, msgs: [{ text: 'Quelle règle WAF bloque ce trafic ?', me: true }, { text: 'Voici une règle…', me: false }], delay: .2 });
    toggle(ctx, lt, { cx: 810, cy: 880, at: 99, from: false, delay: .8 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'stocker tes requêtes', x: 150, y: 900, size: 38, color: C.ink, delay: .9, hold: 2.4, weight: 800, font: 'Inter Display' });
    toggle(ctx, lt, { cx: 810, cy: 1010, at: 99, from: false, delay: 1.3 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'entraîner un modèle', x: 150, y: 1030, size: 38, color: C.ink, delay: 1.4, hold: 2.0, weight: 800, font: 'Inter Display' }); },
  // 8 limite : données d'entraînement non précisées
  lt => { iconIn(ctx, lt, { name: 'question', cx: CX, cy: 520, size: 150, color: C.amber, delay: .1 });
    callout(ctx, lt, { x: 170, y: 660, w: 740, title: 'Limite', text: 'données d\'entraînement non précisées', color: C.amber, delay: .6 });
    textFx(ctx, lt, { style: 'tracking', text: 'à suivre', x: CX, y: 1250, size: 36, color: C.grey, delay: 2.2, hold: 1.0, weight: 700, align: 'center' });
    stamp(ctx, lt, { text: 'NON PRÉCISÉ', cx: CX, cy: 1050, color: C.amber, delay: 1.6, rot: -.12 }); }
];

function mainFrame(t) {
  BEATS.forEach((fn, i) => sc(t, i, lt => { ctx.translate(0, lt * 6); fn(lt, t); }));
  // 7. appel à l'action
  if (t >= NARR[9][0] && t < NARR[9][1]) { const k = t - NARR[9][0], WORD = 'PHRASE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos(LOGOS.map(n => [n, null]))]);
