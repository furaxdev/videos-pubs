const LOGOS = [];
const BEATS = [
  // 0 le modèle ne connaît pas tes documents
  lt => { bot(ctx, 330, 560, 150, '#fff', lt, .1); iconIn(ctx, lt, { name: 'book', cx: 750, cy: 560, size: 140, color: C.blue, delay: .5 });
    iconIn(ctx, lt, { name: 'question', cx: CX, cy: 560, size: 90, color: C.amber, delay: 1.0 });
    textFx(ctx, lt, { style: 'blur', text: 'tes documents : inconnus', x: CX, y: 860, size: 44, color: C.red, delay: 1.5, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 chercher d'abord
  lt => { fileTree(ctx, lt, { x: 200, y: 480, gap: 64, size: 34, items: [{ name: 'documents/', dir: 1 }, { name: 'contrat.pdf', depth: 1 }, { name: 'notes.md', depth: 1 }, { name: 'guide.txt', depth: 1 }], delay: .2 });
    pulse(ctx, lt, { cx: 880, cy: 560, r: 70, color: C.green, delay: 1.4 });
    iconIn(ctx, lt, { name: 'search', cx: 880, cy: 560, size: 100, color: C.blue, delay: .8 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'passages utiles', x: CX, y: 960, size: 44, color: C.ink, delay: 1.8, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 2 ajoutés à la question
  lt => { flow(ctx, lt, { x: 90, y: 520, nodes: ['Question', '+ passages', 'Modèle'], w: 240, gap: 60, delay: .2 });
    textFx(ctx, lt, { style: 'tracking', text: 'il répond avec ça sous les yeux', x: CX, y: 800, size: 38, color: C.green, delay: 1.6, hold: 2.0, weight: 800, align: 'center' }); },
  // 3 embeddings
  lt => { heatGrid(ctx, lt, { x: 150, y: 460, cols: 14, rows: 6, cell: 55, color: C.blue, delay: .2, seed: 5 });
    iconIn(ctx, lt, { name: 'layers', cx: CX, cy: 920, size: 100, color: C.blue, delay: 1.2 });
    badge(ctx, lt, { text: 'morceaux → nombres → base', cx: CX, cy: 1060, color: C.amber, delay: 1.6 }); },
  // 4 sources citées
  lt => { quote(ctx, lt, { x: 130, y: 450, w: 820, text: 'D\'après la section 3 du guide, le délai est de 30 jours.', author: 'réponse + passage cité', delay: .2, size: 34 });
    checklist(ctx, lt, { x: 220, y: 760, items: ['Source citée'], gap: 90, delay: 1.2 });
    stamp(ctx, lt, { text: 'VÉRIFIABLE', cx: 760, cy: 980, color: C.green, delay: 2.0, size: 40 }); },
  // 5 limites
  lt => { gauge(ctx, lt, { cx: CX, cy: 600, r: 190, value: .6, color: C.amber, delay: .2, label: 'réduit' });
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 920, size: 100, color: C.red, delay: 1.2 });
    textFx(ctx, lt, { style: 'focus', text: 'mauvais passages = mauvaise réponse', x: CX, y: 1070, size: 34, color: C.red, delay: 1.6, hold: 2.0, weight: 800, align: 'center' }); },
  // 6 chercher puis répondre
  lt => { stepper(ctx, lt, { x: 250, y: 520, steps: ['Chercher', 'Répondre'], gap: 580, delay: .2, per: 1.2, color: C.blue });
    textFx(ctx, lt, { style: 'letters', text: 'dans cet ordre', x: CX, y: 800, size: 46, color: C.green, delay: 1.8, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' }); }
];
