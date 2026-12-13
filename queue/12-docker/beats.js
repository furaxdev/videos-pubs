const LOGOS = ['docker', 'python'];
const BEATS = [
  // 0 boîte
  lt => { logoTile(ctx, lt, { name: 'docker', cx: CX, cy: 520, size: 190, delay: .2, label: 'Docker' });
    fileTree(ctx, lt, { x: 300, y: 820, gap: 60, size: 32, items: [{ name: 'application', dir: 1 }, { name: 'dépendances', depth: 1 }, { name: 'configuration', depth: 1 }], delay: 1.0 });
    bracket(ctx, lt, { x: 700, y: 780, h: 190, side: 'right', color: C.blue, delay: 1.8 }); },
  // 1 Dockerfile
  lt => { badge(ctx, lt, { text: 'Dockerfile', cx: CX, cy: 470, color: C.blue, delay: .1, size: 36 });
    iconIn(ctx, lt, { name: 'list', cx: CX, cy: 700, size: 150, color: C.blue, delay: .5 });
    textFx(ctx, lt, { style: 'slideDown', text: 'un fichier texte', x: CX, y: 960, size: 46, color: C.ink, delay: 1.2, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 2 contenu
  lt => { codeBlock(ctx, lt, { x: 120, y: 450, w: 840, size: 32, gap: 64, lines: [[['FROM ', '#ffb020'], ['python:3.12', '#e6ebff']], [['COPY ', '#ffb020'], ['. /app', '#e6ebff']], [['RUN ', '#ffb020'], ['pip install -r requirements.txt', '#e6ebff']], [['CMD ', '#ffb020'], ['["python", "app.py"]', '#e6ebff']]], delay: .2 });
    logoTile(ctx, lt, { name: 'python', cx: CX, cy: 940, size: 120, delay: 1.8 });
    textFx(ctx, lt, { style: 'wipe', text: 'image de base', x: CX, y: 1100, size: 36, color: C.grey, delay: 2.2, hold: 1.2, weight: 700, align: 'center' }); },
  // 3 build / run
  lt => { flow(ctx, lt, { x: 120, y: 520, nodes: ['Dockerfile', 'Image', 'Conteneur'], w: 230, gap: 80, delay: .2 });
    codeBlock(ctx, lt, { x: 150, y: 720, w: 780, size: 30, gap: 56, lines: [[['$ ', '#ffb020'], ['docker build -t app .', '#e6ebff']], [['$ ', '#ffb020'], ['docker run app', '#12b76a']]], delay: 1.2 }); },
  // 4 pareil partout
  lt => { ['phone', 'globe', 'db'].forEach((n, i) => icon2(ctx, n, 230 + i * 310, 560, 110, C.blue));
    textFx(ctx, lt, { style: 'fade', text: 'ordi · collègue · serveur', x: CX, y: 760, size: 34, color: C.grey, delay: .5, hold: 3.2, weight: 700, align: 'center' });
    checklist(ctx, lt, { x: 220, y: 880, items: ['Même résultat partout'], gap: 90, delay: 1.2 });
    pulse(ctx, lt, { cx: 540, cy: 560, r: 130, color: C.green, delay: 1.6 }); },
  // 5 pas une VM
  lt => { table(ctx, lt, { x: 120, y: 470, cols: ['', 'Machine virtuelle', 'Conteneur'], rows: [['Système complet', 'oui', 'non'], ['Noyau', 'propre', 'partagé'], ['Isolation', 'plus forte', 'plus légère']], colW: 280, rowH: 100, delay: .2 });
    badge(ctx, lt, { text: 'plus léger, moins isolé', cx: CX, cy: 1000, color: C.amber, delay: 2.2 }); },
  // 6 image vs conteneur
  lt => { flow(ctx, lt, { x: 200, y: 520, nodes: ['Image', 'Conteneur'], w: 280, gap: 120, delay: .2, color: C.green });
    textFx(ctx, lt, { style: 'tracking', text: 'recette → en marche', x: CX, y: 780, size: 42, color: C.ink, delay: 1.2, hold: 2.4, weight: 800, align: 'center' });
    spinner(ctx, lt, { cx: CX, cy: 940, r: 44, color: C.green, delay: 1.6 }); }
];
