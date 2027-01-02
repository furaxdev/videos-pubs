// barre rouge qui raye un élément (se trace de gauche à droite)
function slash(ctx, t, { x0, y0, x1, y1, delay = 0, color = C.red }) { const p = ease.inout(seg(t, delay, delay + .35)); if (p <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p); ctx.stroke(); ctx.restore(); }
function icon2In(ctx, t, { name, cx, cy, size, color, delay = 0 }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
const MONO = 'JetBrains Mono';
function scenes(t) {
  // 0. accroche : wifi coupé, l'IA répond quand même (illustration)
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'wifi', cx: CX, cy: 560, size: 170, color: C.grey, delay: .05 });
    slash(ctx, lt, { x0: CX - 100, y0: 470, x1: CX + 100, y1: 650, delay: .6 });
    chat(ctx, lt, { x: 140, y: 760, w: 800, delay: 1.0, msgs: [{ text: 'Tu marches sans internet ?', me: true }, { text: 'Oui, je tourne sur ton ordi.', me: false }] });
  });
  // 1. Ollama, gratuit et open source
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'ollama', cx: CX, cy: 620, size: 240, delay: .05 });
    textFx(ctx, lt, { style: 'slideDown', text: 'Ollama', x: CX, y: 880, size: 64, color: C.ink, delay: .4, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'gratuit', cx: CX - 125, cy: 1000, color: C.green, delay: 1.5 });
    badge(ctx, lt, { text: 'open source', cx: CX + 85, cy: 1000, color: C.blue, delay: 1.9 });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    iconIn(ctx, lt, { name: 'rocket', cx: CX, cy: 620, size: 120, color: C.blue, delay: .15 });
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 840, size: 130, color: C.blue, delay: .1, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 950, color: C.ink, delay: .6 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 760, delay: .1 });
    stars(ctx, lt, { cx: CX, cy: 980, value: 5, size: 70, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1120, size: 34, color: C.grey, delay: 2.2, hold: 1.6, weight: 600, align: 'center' });
  });
  // 4. installation : macOS, Windows, Linux + commande
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'apple', cx: 300, cy: 540, size: 120, delay: .05, label: 'macOS' });
    logoTile(ctx, lt, { name: 'microsoft', cx: 540, cy: 540, size: 120, delay: .2, label: 'Windows' });
    logoTile(ctx, lt, { name: 'linux', cx: 780, cy: 540, size: 120, delay: .35, label: 'Linux' });
    windowBox(ctx, lt, { x: 130, y: 720, w: 820, h: 170, title: 'terminal', delay: 1.0, draw: (xx, yy) => typing(ctx, lt, { text: 'curl -fsSL https://ollama.com/install.sh | sh', x: xx + 30, y: yy + 70, size: 23, delay: 1.5, cps: 30, prompt: '$ ' }) });
    textFx(ctx, lt, { style: 'slideDown', text: 'commande du site officiel', x: CX, y: 1010, size: 34, color: C.grey, delay: 2.2, hold: 1.2, weight: 600, align: 'center' });
  });
  // 5. ollama run gemma4
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 130, y: 500, w: 820, h: 400, title: 'terminal', delay: .05, draw: (xx, yy) => {
      typing(ctx, lt, { text: 'ollama run gemma4', x: xx + 40, y: yy + 90, size: 40, delay: .45, cps: 12, prompt: '$ ', last: lt < 2.2 });
      if (lt > 2.2) { txt(ctx, '>>>', xx + 40, yy + 200, 40, C.blue, { font: MONO, weight: 700, ls: 0 }); typing(ctx, lt, { text: 'Bonjour !', x: xx + 150, y: yy + 200, size: 40, delay: 2.5, cps: 10 }); }
    } });
    circle(ctx, lt, { cx: 555, cy: 634, rx: 88, ry: 46, color: C.blue, delay: 1.9 });
    textFx(ctx, lt, { style: 'blur', text: 'le nom du modèle', x: CX, y: 1010, size: 38, color: C.ink, delay: 2.0, hold: 1.1, weight: 700, align: 'center' });
  });
  // 6. téléchargement : plusieurs gigaoctets, la première fois
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: 'la première fois', cx: CX, cy: 500, color: C.amber, delay: .05 });
    ring(ctx, lt, { cx: CX, cy: 720, r: 120, value: 1, color: C.blue, delay: .4 });
    iconIn(ctx, lt, { name: 'download', cx: 800, cy: 640, size: 90, color: C.blue, delay: .3 });
    textFx(ctx, lt, { style: 'tracking', text: 'plusieurs gigaoctets', x: CX, y: 990, size: 52, color: C.ink, delay: 1.5, hold: 1.4, weight: 800, align: 'center' });
  });
  // 7. ensuite tout se passe en local
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    flow(ctx, lt, { x: 130, y: 520, nodes: ['question', 'ton ordi', 'réponse'], w: 230, gap: 65, delay: .2, color: C.green });
    iconIn(ctx, lt, { name: 'wifi', cx: CX, cy: 800, size: 130, color: C.grey, delay: 1.3 });
    slash(ctx, lt, { x0: CX - 80, y0: 730, x1: CX + 80, y1: 870, delay: 1.9 });
    badge(ctx, lt, { text: 'plus besoin d\u2019internet', cx: CX, cy: 990, color: C.green, delay: 2.3 });
  });
  // 8. selon Ollama : en local, ils ne voient ni tes questions ni tes données
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 580, size: 170, color: C.green, delay: .1 });
    textFx(ctx, lt, { style: 'tracking', text: 'en local', x: CX, y: 780, size: 48, color: C.ink, delay: .6, hold: 2.9, weight: 800, align: 'center' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'ni tes questions', x: 250, y: 890, size: 40, color: C.ink, delay: 2.0, hold: 1.5, weight: 700 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'ni tes données', x: 250, y: 960, size: 40, color: C.ink, delay: 2.6, hold: .9, weight: 700 });
    badge(ctx, lt, { text: 'selon Ollama', cx: CX, cy: 1070, color: C.grey, delay: 1.0 });
  });
  // 9. modèles cloud : désactivables
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    icon2In(ctx, lt, { name: 'cloud', cx: CX, cy: 580 + Math.sin(lt * 2.4) * 14, size: 180, color: C.amber, delay: .1 });
    badge(ctx, lt, { text: 'modèles dans le cloud', cx: CX, cy: 740, color: C.amber, delay: .8 });
    slash(ctx, lt, { x0: CX - 110, y0: 490, x1: CX + 110, y1: 670, delay: 3.0 });
    codeBlock(ctx, lt, { x: 190, y: 830, w: 700, delay: 2.6, size: 36, lines: [[['OLLAMA_NO_CLOUD', '#A9BCFF'], ['=1', '#ffffff']]] });
    badge(ctx, lt, { text: '100 % local', cx: CX, cy: 1040, color: C.green, delay: 3.6 });
  });
  // 10. limite : la mémoire
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    gauge(ctx, lt, { cx: CX, cy: 720, r: 190, value: .9, color: C.red, delay: .2, label: 'mémoire' });
    bars(ctx, lt, { x: 160, y: 870, w: 760, delay: 2.6, items: [{ label: 'gemma4:31b', value: 20, color: C.red, fmt: () => '19–20 Go' }, { label: 'gemma4:e2b', value: 4.6, color: C.green, fmt: () => '4,6–7,5 Go' }] });
    badge(ctx, lt, { text: 'petite version', cx: CX, cy: 1120, color: C.green, delay: 3.6 });
  });
  // 11. ollama list
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    windowBox(ctx, lt, { x: 130, y: 500, w: 820, h: 420, title: 'terminal', delay: .05, draw: (xx, yy) => {
      typing(ctx, lt, { text: 'ollama list', x: xx + 40, y: yy + 90, size: 40, delay: .35, cps: 14, prompt: '$ ', last: false });
      fileTree(ctx, lt, { x: xx + 40, y: yy + 190, size: 34, gap: 70, delay: 1.4, items: [{ name: 'gemma4:latest' }, { name: 'gemma4:e2b' }, { name: 'embeddinggemma' }] });
    } });
    textFx(ctx, lt, { style: 'focus', text: 'tes modèles téléchargés', x: CX, y: 1030, size: 38, color: C.ink, delay: 1.8, hold: .8, weight: 700, align: 'center' });
  });
}
