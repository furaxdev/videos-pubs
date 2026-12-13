const LOGOS = ['anthropic', 'github', 'openai'];
const BEATS = [
  // 0 intégrations sur mesure
  lt => { bot(ctx, 220, 640, 130, '#fff', lt, .1);
    ['folder', 'mail', 'calendar'].forEach((n, i) => { iconIn(ctx, lt, { name: n, cx: 800, cy: 470 + i * 170, size: 90, color: C.blue, delay: .5 + i * .3 }); arrow(ctx, lt, { x0: 310, y0: 640, x1: 720, y1: 470 + i * 170, bend: 0, color: C.amber, delay: .9 + i * .3, lw: 5 }); });
    textFx(ctx, lt, { style: 'fade', text: 'un branchement par outil', x: CX, y: 1050, size: 40, color: C.ink, delay: 1.8, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 MCP standard
  lt => { logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 520, size: 160, delay: .2, label: 'Anthropic, fin 2024' });
    badge(ctx, lt, { text: 'Model Context Protocol', cx: CX, cy: 800, color: C.blue, delay: 1.0, size: 32 });
    textFx(ctx, lt, { style: 'slideDown', text: 'standard ouvert', x: CX, y: 960, size: 50, color: C.ink, delay: 1.6, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 2 client / serveur
  lt => { flow(ctx, lt, { x: 120, y: 500, nodes: ['Application IA', 'Serveur MCP', 'Outil'], w: 230, gap: 80, delay: .2 });
    textFx(ctx, lt, { style: 'tracking', text: 'client', x: 235, y: 680, size: 30, color: C.grey, delay: 1.2, hold: 2.8, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'tracking', text: 'expose des outils', x: 540, y: 680, size: 30, color: C.grey, delay: 1.5, hold: 2.5, weight: 700, align: 'center' });
    codeBlock(ctx, lt, { x: 150, y: 780, w: 780, size: 30, gap: 56, lines: [[['outil : ', '#8fb0ff'], ['lire_fichier(chemin)', '#e6ebff']]], delay: 2.0 }); },
  // 3 n'importe quelle app compatible
  lt => { network(ctx, lt, { cx: CX, cy: 640, r: 200, n: 6, delay: .2 });
    textFx(ctx, lt, { style: 'wipe', text: 'un serveur, plusieurs applis', x: CX, y: 1000, size: 42, color: C.green, delay: 1.4, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 4 adoption
  lt => { logoTile(ctx, lt, { name: 'github', cx: 230, cy: 540, size: 140, delay: .2, label: 'Éditeurs de code' });
    logoTile(ctx, lt, { name: 'openai', cx: 540, cy: 540, size: 140, delay: .5, label: 'Autres fournisseurs' });
    logoTile(ctx, lt, { name: 'anthropic', cx: 850, cy: 540, size: 140, delay: .8 });
    ring(ctx, lt, { cx: CX, cy: 920, r: 90, value: 1, color: C.green, delay: 1.4, label: '' }); },
  // 5 attention
  lt => { toggle(ctx, lt, { cx: CX, cy: 500, at: 1.2, from: true, delay: .2, color: C.red });
    callout(ctx, lt, { x: 130, y: 650, w: 820, title: 'Pouvoirs donnés à l\'agent', text: 'serveurs de confiance, droits limités', color: C.red, size: 30, delay: .8 });
    stamp(ctx, lt, { text: 'DE CONFIANCE', cx: 740, cy: 1000, color: C.red, delay: 2.0, size: 40 }); },
  // 6 prise commune
  lt => { iconIn(ctx, lt, { name: 'link', cx: CX, cy: 520, size: 140, color: C.blue, delay: .2 });
    textFx(ctx, lt, { style: 'letters', text: 'la prise commune', x: CX, y: 780, size: 52, color: C.blue, delay: .8, hold: 2.6, weight: 800, align: 'center', font: 'Inter Display' });
    pulse(ctx, lt, { cx: CX, cy: 520, r: 100, color: C.blue, delay: 1.4 }); }
];
