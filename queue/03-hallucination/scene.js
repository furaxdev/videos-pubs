// Pourquoi une IA hallucine — voix Fish « Unique », sous-titres de narration en bas. (file d'attente, non publié)
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 37.06;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 4.71, "Une IA te répond avec aplomb, et pourtant elle peut se tromper complètement : on appelle ça une hallucination.", C.amber],
  [4.71, 8.78, "Un modèle de langage ne cherche pas la vérité : il prédit le mot le plus probable après les précédents.", C.blue],
  [8.78, 12.25, "Il ne vérifie rien dans une base de faits, il produit un texte qui a l'air juste.", C.amber],
  [12.25, 16.66, "Résultat : une citation, un chiffre ou une source peuvent être inventés, avec un ton parfaitement sûr.", C.red],
  [16.66, 20.57, "Et quand il ne sait pas, il a plutôt tendance à répondre quelque chose qu'à dire qu'il ne sait pas.", C.red],
  [20.57, 25.07, "Pour réduire le risque : demande les sources, branche le modèle sur de vrais documents, et vérifie les points clés.", C.green],
  [25.07, 27.88, "Retiens ça : un texte plausible n'est pas un fait vérifié.", C.blue],
  [27.88, 30.44, "Commente « HALLU », et je t'envoie la ressource en message privé.", C.blue],
  [30.44, 32.77, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [32.77, 37.06, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
];
const WIPES = [NARR[3][0],NARR[5][0],NARR[7][0]];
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

const LOGOS = ['openai', 'googlegemini'];
const BEATS = [
  // 0 intro : réponse sûre d'elle
  lt => { chat(ctx, lt, { x: 120, y: 420, w: 840, msgs: [{ text: 'Qui a écrit ce livre ?', me: true }, { text: 'Sans aucun doute : Jean Moreau, en 1987.', me: false }], delay: .2 });
    bot(ctx, 300, 860, 130, '#fff', lt, 1.6); badge(ctx, lt, { text: 'très sûr de lui', cx: 700, cy: 860, color: C.amber, delay: 2.0 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'hallucination', x: CX, y: 1060, size: 48, color: C.amber, delay: 2.6, hold: 1.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 prédit le mot suivant
  lt => { codeBlock(ctx, lt, { x: 150, y: 440, w: 780, size: 36, gap: 66, lines: [[['Le chat mange la ', '#e6ebff'], ['…', '#ffb020']]], delay: .2 });
    bars(ctx, lt, { x: 150, y: 640, w: 780, items: [{ label: 'souris', value: 62, color: C.blue, fmt: '' }, { label: 'pâtée', value: 25, color: C.sky, fmt: '' }, { label: 'lune', value: 3, color: C.grey, fmt: '' }], delay: .9, gap: 100 });
    badge(ctx, lt, { text: 'exemple illustratif', cx: CX, cy: 1000, color: C.grey, delay: 1.5, size: 26 });
    textFx(ctx, lt, { style: 'tracking', text: 'mot le plus probable', x: CX, y: 1100, size: 42, color: C.ink, delay: 2.0, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 2 ne vérifie rien
  lt => { toggle(ctx, lt, { cx: CX, cy: 520, at: 1.2, from: true, delay: .3, color: C.green });
    textFx(ctx, lt, { style: 'slideDown', text: 'vérifier les faits', x: CX, y: 640, size: 44, color: C.ink, delay: .5, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    quote(ctx, lt, { x: 130, y: 760, w: 820, text: 'Un texte qui a l\'air juste.', author: 'le modèle', delay: 1.5, size: 36 }); },
  // 3 inventé
  lt => { quote(ctx, lt, { x: 130, y: 440, w: 820, text: 'Selon une étude de 2019, 87 % des dev l\'utilisent.', author: 'source : introuvable', delay: .2, size: 34 });
    stamp(ctx, lt, { text: 'INVENTÉ', cx: 700, cy: 780, color: C.red, delay: 1.6, size: 52 });
    iconIn(ctx, lt, { name: 'warning', cx: 300, cy: 780, size: 110, color: C.red, delay: 1.0 }); },
  // 4 préfère répondre
  lt => { table(ctx, lt, { x: 120, y: 500, cols: ['Comportement', 'Tendance'], rows: [['Donner une réponse', 'fréquent'], ['« Je ne sais pas »', 'plus rare']], colW: 420, rowH: 90, delay: .2 });
    textFx(ctx, lt, { style: 'letters', text: 'une tendance', x: CX, y: 920, size: 44, color: C.amber, delay: 1.8, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 5 remèdes
  lt => { checklist(ctx, lt, { x: 140, y: 470, items: ['Demander les sources', 'Brancher de vrais documents', 'Vérifier à la main'], gap: 120, delay: .3 });
    logoTile(ctx, lt, { name: 'googlegemini', cx: 330, cy: 960, size: 120, delay: 2.2, label: 'Gemini' });
    logoTile(ctx, lt, { name: 'openai', cx: 750, cy: 960, size: 120, delay: 2.4, label: 'ChatGPT' }); },
  // 6 à retenir
  lt => { callout(ctx, lt, { x: 140, y: 480, w: 800, title: 'À retenir', text: 'Plausible ≠ vérifié', color: C.green, size: 36, delay: .2 });
    scan(ctx, lt, { x: 120, y: 700, w: 840, h: 110, color: C.green, delay: .9, cycle: 1.4 });
    iconIn(ctx, lt, { name: 'shieldcheck', cx: CX, cy: 940, size: 110, color: C.green, delay: 1.5 });
    textFx(ctx, lt, { style: 'blur', text: 'toujours vérifier', x: CX, y: 1100, size: 44, color: C.ink, delay: 1.9, hold: 1.2, weight: 800, align: 'center', font: 'Inter Display' }); }
];

function mainFrame(t) {
  BEATS.forEach((fn, i) => sc(t, i, lt => { ctx.translate(0, lt * 6); fn(lt, t); }));
  // 7. appel à l'action
  if (t >= NARR[7][0] && t < NARR[7][1]) { const k = t - NARR[7][0], WORD = 'HALLU', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[7][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[8][0] - .3, NARR[8][0])); if (f > 0 && f < 1 || (t >= NARR[8][0] - .3 && t < NARR[8][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 8, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 9, lt => {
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
