// Planche de démonstration du kit3 : window.drawPage(n, t) → n = 0 (icônes), 1–4 (composants). t en secondes.
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
function bg() { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); }
function lab(s, x, y) { txt(ctx, s, x, y, 22, C.grey, { weight: 600, align: 'center' }); }
window.drawPage = function (n, t) {
  bg();
  if (n === 0) {
    txt(ctx, 'kit3 — ' + ICON3_NAMES.length + ' icônes', 540, 90, 44, C.ink, { align: 'center', weight: 800 });
    ICON3_NAMES.forEach((nm, i) => { const c = i % 7, r = Math.floor(i / 7), x = 135 + c * 135, y = 190 + r * 150; icon3(ctx, nm, x, y, 64, [C.ink, C.blue, C.red, C.green, C.amber, C.grey][i % 6]); lab(nm, x, y + 60); });
    return;
  }
  txt(ctx, 'kit3 — composants ' + n, 540, 80, 40, C.ink, { align: 'center', weight: 800 });
  const T = t;
  if (n === 1) {
    badge(ctx, T, { text: 'NOUVEAU', cx: 300, cy: 200 }); lab('badge', 300, 260);
    progressBar(ctx, T, { x: 480, y: 210, w: 480, value: .72, label: 'Progression' }); lab('progressBar', 720, 260);
    toggle(ctx, T, { cx: 250, cy: 400, at: 1 }); lab('toggle', 250, 460);
    slider(ctx, T, { x: 420, y: 400, w: 540, value: .6, label: 'Volume' }); lab('slider', 690, 460);
    tabs(ctx, T, { x: 130, y: 540, items: ['Code', 'Aperçu', 'Logs'], active: 0, to: 1, at: 1.2, w: 260 }); lab('tabs', 540, 640);
    tooltip(ctx, T, { x: 300, y: 780, text: 'Clique ici' }); lab('tooltip', 300, 810);
    callout(ctx, T, { x: 430, y: 700, w: 530, text: 'Limite : pas confirmé', color: C.amber }); lab('callout', 700, 830);
    bracket(ctx, T, { x: 200, y: 880, h: 240 }); lab('bracket', 230, 1150);
    highlightBox(ctx, T, { x: 400, y: 880, w: 540, h: 200 }); txt(ctx, 'highlightBox', 670, 995, 32, C.ink, { align: 'center', weight: 700 });
    donut(ctx, T, { cx: 280, cy: 1330, parts: [{ v: 5, color: C.blue }, { v: 3, color: C.red }, { v: 2, color: C.amber }] }); lab('donut', 280, 1500);
    sparkline(ctx, T, { x: 500, y: 1240, w: 420, h: 150, data: [3, 5, 4, 8, 6, 11, 9, 14] }); lab('sparkline', 710, 1500);
    gauge(ctx, T, { cx: 540, cy: 1740, value: .68 }); lab('gauge', 540, 1790);
  }
  if (n === 2) {
    stepper(ctx, T, { x: 200, y: 210, steps: ['Lire', 'Tester', 'Publier'], gap: 340 }); lab('stepper', 540, 330);
    heatGrid(ctx, T, { x: 150, y: 400, cols: 11, rows: 4, cell: 62 }); lab('heatGrid', 540, 690);
    fileTree(ctx, T, { x: 160, y: 790, items: [{ name: 'src/', dir: 1 }, { name: 'main.py', depth: 1 }, { name: 'tests/', dir: 1 }, { name: 'test_a.py', depth: 1 }] }); lab('fileTree', 330, 1010);
    stars(ctx, T, { cx: 740, cy: 820, value: 4.5, size: 52 }); lab('stars', 740, 880);
    avatars(ctx, T, { cx: 740, cy: 990, n: 5 }); lab('avatars', 740, 1060);
    radar(ctx, T + 1, { cx: 300, cy: 1250, r: 140 }); lab('radar', 300, 1430);
    waveform(ctx, T, { x: 480, y: 1180, w: 440, h: 110 }); lab('waveform', 700, 1330);
    orbit(ctx, T, { cx: 700, cy: 1460, r: 80, center: '' }); lab('orbit', 700, 1570);
    countdown(ctx, T * .8, { cx: 260, cy: 1640, from: 3, size: 160 }); lab('countdown', 260, 1790);
    calendar(ctx, T, { x: 480, y: 1580, w: 220 }); lab('calendar', 590, 1850);
    spinner(ctx, T, { cx: 800, cy: 1640 }); lab('spinner', 800, 1730); typingDots(ctx, T, { cx: 930, cy: 1740 });
  }
  if (n === 3) {
    podium(ctx, T, { cx: 540, y: 450, items: [{ label: 'Claude' }, { label: 'GPT' }, { label: 'Gemini' }] }); lab('podium', 540, 500);
    flow(ctx, T, { x: 130, y: 580, nodes: ['Texte', 'Voix', 'Vidéo'], w: 200, gap: 110 }); lab('flow', 540, 710);
    table(ctx, T, { x: 130, y: 760, cols: ['Modèle', 'Prix', 'Vitesse'], rows: [['A', '3 €', 'rapide'], ['B', '9 €', 'lent']], colW: 280 }); lab('table', 540, 1060);
    quote(ctx, T, { x: 120, y: 1100, w: 800, text: 'Ton contexte te suit d\'un agent à l\'autre.', author: 'La lettre' }); lab('quote', 540, 1330);
    lowerThird(ctx, T, { x: 130, y: 1380, text: 'FuraxDev', sub: 'IA, chaque jour' }); lab('lowerThird', 400, 1520);
    qrBox(ctx, T, { cx: 740, cy: 1450, size: 190 }); lab('qrBox', 740, 1570);
    likeSubscribe(ctx, T + 1.2, { cx: 540, cy: 1740 }); lab('likeSubscribe', 540, 1860);
  }
  if (n === 4) {
    codeBlock(ctx, T, { x: 130, y: 150, w: 820, lines: [[['npx ', '#ffb020'], ['forma', '#e6ebff']], [['claude ', '#8fb0ff'], ['mcp add', '#e6ebff']], '# prêt'] }); lab('codeBlock', 540, 440);
    kanban(ctx, T, { x: 130, y: 500, cols: [{ title: 'À faire', cards: ['Idée', 'Test'] }, { title: 'En cours', cards: ['Vidéo'] }, { title: 'Fait', cards: ['Site'] }], colW: 260 }); lab('kanban', 540, 860);
    network(ctx, T, { cx: 300, cy: 1100, r: 130, alertAt: 2 }); lab('network', 300, 1290);
    shieldCheck(ctx, T, { cx: 640, cy: 1070, size: 170 }); shieldCheck(ctx, T, { cx: 860, cy: 1070, size: 170, state: 'alert' }); lab('shieldCheck', 750, 1190);
    scan(ctx, T, { x: 500, y: 1240, w: 420, h: 180 }); lab('scan', 710, 1460);
    bigStat(ctx, T, { cx: 300, cy: 1570, value: 25, unit: ' 000', label: 'trajectoires', size: 100 }); lab('bigStat', 300, 1680);
    marquee(ctx, T, { y: 1780, text: 'FuraxDev · IA tous les jours' }); lab('marquee', 540, 1840);
    iconIn(ctx, T, { name: 'rocket', cx: 700, cy: 1590, size: 90, color: C.blue }); lab('iconIn', 700, 1670);
  }
};
window.ready = Promise.resolve();
