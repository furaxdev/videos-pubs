let LASTCHIPS = [];
const MONO = 'JetBrains Mono', TC = ['#DCE4FF', '#D3F3E4', '#FFEBC4', '#FFDDE1', '#E6DEFF'];
function fadeQ(t, d) { return clamp(ease.out(seg(t, d, d + .4)) * 1.6); }
// rangée de jetons colorés (comme un « tokenizer ») ; ids = numéros affichés sous chaque jeton
function chips(ctx, t, { x, y, toks, size = 40, delay = 0, st = .12, ids, maxW = 840, center = true, gap = 10, hide }) {
  ctx.font = `600 ${size}px "${MONO}"`; const pad = size * .32, h = size * 1.5, ws = toks.map(s => ctx.measureText(s).width + pad * 2);
  const rows = [[]]; let lw = 0; LASTCHIPS = []; ws.forEach((w, i) => { if (lw + w > maxW && rows[rows.length - 1].length) { rows.push([]); lw = 0; } rows[rows.length - 1].push(i); lw += w + gap; });
  rows.forEach((r, ri) => { const tw = r.reduce((q, i) => q + ws[i] + gap, -gap); let xx = center ? x - tw / 2 : x; const yy = y + ri * (h + (ids ? 60 : 16));
    r.forEach(i => { LASTCHIPS[i] = [xx, yy, ws[i], h]; const q = ease.out(seg(t, delay + i * st, delay + i * st + .35)); if (q > 0) { ctx.save(); ctx.globalAlpha = clamp(q * 1.6); ctx.translate(0, (1 - q) * 18); ctx.fillStyle = hide ? '#E3E7F2' : TC[i % TC.length]; ctx.beginPath(); ctx.roundRect(xx, yy, ws[i], h, 12); ctx.fill(); if (!hide) txt(ctx, toks[i], xx + pad, yy + h * .68, size, C.ink, { font: MONO, weight: 600, ls: 0 }); if (ids) txt(ctx, String(ids[i]), xx + ws[i] / 2, yy + h + 40, size * .62, C.blue, { font: MONO, weight: 700, align: 'center', ls: 0 }); ctx.restore(); } xx += ws[i] + gap; }); });
  return rows.length; }
function bubble(ctx, t, { x, y, w, text, delay = 0, out = 99 }) { const q = fadeQ(t, delay) * (1 - ease.in(seg(t, out, out + .3))); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(x, y, w, 96, 30); ctx.fill(); txt(ctx, text, x + 34, y + 60, 38, '#fff', { weight: 600, ls: 0 }); ctx.restore(); }
function scenes(t) {
  // 0. accroche : un message qui se découpe en jetons
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    bubble(ctx, lt, { x: 240, y: 520, w: 600, text: 'Bonjour, comment ça va ?', delay: .05, out: 1.5 });
    chips(ctx, lt, { x: CX, y: 530, toks: ['Bonjour', ',', ' comment', ' ça', ' va', ' ?'], size: 40, delay: 1.85, st: .1 });
    iconIn(ctx, lt, { name: 'eyeoff', cx: 380, cy: 820, size: 90, color: C.grey, delay: .8 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'pas des mots', x: 450, y: 836, size: 40, color: C.grey, delay: .9, hold: 2.2, weight: 700 });
    badge(ctx, lt, { text: 'des tokens', cx: CX, cy: 980, color: C.blue, delay: 2.6, size: 36 });
  });
  // 1. un token : un mot, un bout de mot, une ponctuation
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'focus', text: 'token = jeton', x: CX, y: 560, size: 60, color: C.ink, delay: .05, hold: 4.2, weight: 800, align: 'center' });
    [['Bonjour', 'un mot', 2.0], ['lement', 'un bout de mot', 2.6], [',', 'une ponctuation', 3.5]].forEach(([tk, lab, d], i) => {
      chips(ctx, lt, { x: 200, y: 660 + i * 130, toks: [tk], size: 40, delay: d, center: false });
      textFx(ctx, lt, { style: 'fade', text: lab, x: 470, y: 712 + i * 130, size: 36, color: C.grey, delay: d + .15, hold: 4.6 - d, weight: 700 });
    });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    chips(ctx, lt, { x: CX, y: 600, toks: ['F', 'ur', 'ax', 'Dev'], size: 44, delay: .1, st: .1 });
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 860, size: 130, color: C.blue, delay: .5, hold: 1.9, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 970, color: C.ink, delay: .9 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 740, delay: .1 });
    iconIn(ctx, lt, { name: 'thumbup', cx: 400, cy: 940, size: 80, color: C.blue, delay: .9 }); iconIn(ctx, lt, { name: 'bell', cx: 540, cy: 940, size: 80, color: C.blue, delay: 1.1 }); iconIn(ctx, lt, { name: 'heart', cx: 680, cy: 940, size: 80, color: C.red, delay: 1.3 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1100, size: 34, color: C.grey, delay: 2.2, hold: 1.6, weight: 600, align: 'center' });
  });
  // 4. « Bonjour, comment ça va ? » = 6 tokens pour GPT-4o (encodage o200k_base)
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'openai', cx: CX, cy: 540, size: 120, delay: .05, label: 'GPT-4o' });
    chips(ctx, lt, { x: CX, y: 720, toks: ['Bonjour', ',', ' comment', ' ça', ' va', ' ?'], size: 40, delay: .9, st: .15 });
    counter(ctx, lt, { to: 6, x: CX - 110, y: 980, size: 110, color: C.blue, delay: 1.0, dur: 1.2 });
    textFx(ctx, lt, { style: 'tracking', text: 'tokens', x: CX - 30, y: 970, size: 48, color: C.ink, delay: 1.6, hold: 2, weight: 800 });
  });
  // 5. anticonstitutionnellement → 5 morceaux
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    const sp = seg(lt, 1.2, 1.3) >= 1;
    if (!sp) textFx(ctx, lt, { style: 'fade', text: 'anticonstitutionnellement', x: CX, y: 700, size: 50, color: C.ink, delay: .05, hold: 5, weight: 700, align: 'center', font: MONO });
    else chips(ctx, lt, { x: CX, y: 650, toks: ['ant', 'icon', 'stitution', 'nel', 'lement'], size: 38, delay: 1.2, st: .14, gap: 14 });
    ring(ctx, lt, { cx: CX, cy: 930, r: 90, value: 1, color: C.amber, delay: 1.9, label: '5' });
  });
  // 6. chaque token = un numéro (vrais numéros de l'encodage o200k_base)
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    chips(ctx, lt, { x: CX, y: 560, toks: ['Bonjour', ',', ' comment', ' ça', ' va', ' ?'], ids: [45751, 11, 5375, 13590, 3423, 1423], size: 38, delay: .1, st: .12, maxW: 860 });
    codeBlock(ctx, lt, { x: 150, y: 800, w: 780, delay: 1.9, size: 30, lines: [[['[45751, 11, 5375,', '#A9BCFF']], [[' 13590, 3423, 1423]', '#A9BCFF']]] });
    textFx(ctx, lt, { style: 'slideDown', text: 'ce que le modèle voit', x: CX, y: 1040, size: 36, color: C.grey, delay: 2.6, hold: 1.1, weight: 700, align: 'center' });
  });
  // 7. ça dépend du modèle : 9 tokens (GPT-4) vs 7 (GPT-4o)
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'fade', text: '« Le chat dort sur le canapé »', x: CX, y: 500, size: 40, color: C.ink, delay: .05, hold: 6.5, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'GPT-4 : 9', x: 150, y: 620, size: 36, color: C.amber, delay: 2.2, hold: 4.5, weight: 800 });
    chips(ctx, lt, { x: 150, y: 650, toks: ['Le', ' chat', ' dort', ' sur', ' le', ' can', 'ap', 'é', '.'], size: 30, delay: 2.4, st: .08, center: false, maxW: 800, gap: 8 });
    { const A = LASTCHIPS[5], B = LASTCHIPS[7]; if (A && B) { const x0 = A[0], x1 = B[0] + B[2]; const p = ease.out(seg(lt, 3.5, 4.0)); if (p > 0) { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.roundRect(x0, A[1] + A[3] + 12, (x1 - x0) * p, 8, 4); ctx.fill(); } textFx(ctx, lt, { style: 'fade', text: '« canapé » = 3 tokens', x: x0, y: A[1] + A[3] + 64, size: 28, color: C.amber, delay: 3.7, hold: 3, weight: 700 }); } }
    textFx(ctx, lt, { style: 'slideLeft', text: 'GPT-4o : 7', x: 150, y: 860, size: 36, color: C.green, delay: 4.6, hold: 2.2, weight: 800 });
    chips(ctx, lt, { x: 150, y: 890, toks: ['Le', ' chat', ' dort', ' sur', ' le', ' canapé', '.'], size: 30, delay: 4.8, st: .08, center: false, maxW: 800, gap: 8 });
  });
  // 8. facturé en tokens : entrée et sortie
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'coin', cx: CX, cy: 540, size: 120, color: C.amber, delay: 0 });
    flow(ctx, lt, { x: 130, y: 700, nodes: ['entrée', 'modèle', 'sortie'], w: 230, gap: 65, delay: .4, color: C.blue });
    chips(ctx, lt, { x: 245, y: 860, toks: ['tokens'], size: 32, delay: 2.6 });
    chips(ctx, lt, { x: 835, y: 860, toks: ['tokens'], size: 32, delay: 3.2 });
    checklist(ctx, lt, { x: 300, y: 1060, items: ['compté et facturé'], delay: 3.6 });
  });
  // 9. fenêtre de contexte : une limite en tokens
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    const q = fadeQ(lt, .05); if (q > 0) { ctx.save(); ctx.globalAlpha = q; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.setLineDash([18, 12]); ctx.beginPath(); ctx.roundRect(150, 500, 780, 380, 26); ctx.stroke(); ctx.restore(); }
    const n = Math.floor(clamp((lt - .5) * 7, 0, 24)); for (let i = 0; i < n; i++) { const r = Math.floor(i / 6), c = i % 6; ctx.fillStyle = TC[i % 5]; ctx.beginPath(); ctx.roundRect(185 + c * 120, 535 + r * 82, 104, 62, 12); ctx.fill(); }
    progressBar(ctx, lt, { x: 240, y: 960, w: 600, value: .95, color: C.blue, label: 'fenêtre de contexte', delay: .5 });
    logoTile(ctx, lt, { name: 'openai', cx: 360, cy: 1100, size: 90, delay: 1.8 }); logoTile(ctx, lt, { name: 'anthropic', cx: 540, cy: 1100, size: 90, delay: 2.0 }); logoTile(ctx, lt, { name: 'googlegemini', cx: 720, cy: 1100, size: 90, delay: 2.2 });
  });
  // 10. attention : tokens de raisonnement invisibles, facturés comme la réponse
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    typingDots(ctx, lt, { cx: CX, cy: 520, delay: .05 });
    ctx.save(); ctx.globalAlpha = .65 + .35 * Math.sin(lt * 5); chips(ctx, lt, { x: CX, y: 620, toks: ['xxxxx', 'xxx', 'xxxxxxx', 'xxxx', 'xxxxxx', 'xxx', 'xxxxx'], size: 34, delay: .15, st: .08, hide: true, maxW: 760 }); ctx.restore();
    iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 860, size: 100, color: C.red, delay: .7 });
    badge(ctx, lt, { text: 'facturés comme la réponse', cx: CX, cy: 1010, color: C.red, delay: 2.2, size: 32 });
  });
  // 11. le Tokenizer d'OpenAI
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 140, y: 480, w: 800, h: 420, url: 'platform.openai.com/tokenizer', delay: .05, draw: (xx, yy, ww, hh) => { chips(ctx, lt, { x: xx + ww / 2, y: yy + 70, toks: ['Salut', ' toi', ',', ' ça', ' va', ' ?'], size: 34, delay: 1.0, st: .1, maxW: ww - 60 }); txt(ctx, 'Tokens : 6', xx + 40, yy + hh - 50, 30, C.grey, { weight: 700, ls: 0 }); } });
    logoTile(ctx, lt, { name: 'openai', cx: 360, cy: 1040, size: 100, delay: 1.8 });
    badge(ctx, lt, { text: 'gratuit, en ligne', cx: 640, cy: 1040, color: C.green, delay: 2.2 });
  });
}
