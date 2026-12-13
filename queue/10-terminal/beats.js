const LOGOS = ['linux', 'ubuntu'];
const BEATS = [
  // 0 intro : terminal + 5
  lt => { codeBlock(ctx, lt, { x: 150, y: 460, w: 780, size: 36, gap: 66, lines: [[['$ ', '#ffb020'], ['ls', '#e6ebff']], [['projet  notes  scripts', '#8fb0ff']]], delay: .2 });
    logoTile(ctx, lt, { name: 'linux', cx: 330, cy: 860, size: 130, delay: 1.0 }); logoTile(ctx, lt, { name: 'ubuntu', cx: 750, cy: 860, size: 130, delay: 1.3 });
    textFx(ctx, lt, { style: 'slideLeft', text: '5 commandes', x: CX, y: 1080, size: 50, color: C.blue, delay: 1.8, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 Ctrl+R
  lt => { badge(ctx, lt, { text: 'Ctrl + R', cx: CX, cy: 470, color: C.blue, delay: .1, size: 40 });
    codeBlock(ctx, lt, { x: 150, y: 560, w: 780, size: 34, gap: 64, lines: [[['(recherche) ', '#8fb0ff'], ['dock', '#e6ebff']], [['docker compose up', '#12b76a']]], delay: .4 });
    iconIn(ctx, lt, { name: 'clock', cx: CX, cy: 900, size: 100, color: C.blue, delay: 1.4 });
    textFx(ctx, lt, { style: 'tracking', text: 'tout l\'historique', x: CX, y: 1060, size: 40, color: C.ink, delay: 1.9, hold: 1.6, weight: 800, align: 'center' }); },
  // 2 !!
  lt => { badge(ctx, lt, { text: '!!', cx: CX, cy: 470, color: C.amber, delay: .1, size: 44 });
    codeBlock(ctx, lt, { x: 150, y: 560, w: 780, size: 34, gap: 64, lines: [[['$ ', '#ffb020'], ['apt install git', '#e6ebff']], [['refusé : droits', '#ff6b7a']], [['$ ', '#ffb020'], ['sudo !!', '#12b76a']]], delay: .4 });
    mouse(ctx, lt, { from: [760, 1000], to: [520, 800], delay: 1.2, click: true, name: 'Toi', color: C.ink }); },
  // 3 cd -
  lt => { badge(ctx, lt, { text: 'cd -', cx: CX, cy: 470, color: C.green, delay: .1, size: 44 });
    flow(ctx, lt, { x: 120, y: 600, nodes: ['~/projet', '~/notes'], w: 330, gap: 100, delay: .4, color: C.green });
    arrow(ctx, lt, { x0: 800, y0: 700, x1: 280, y1: 700, bend: -150, color: C.green, delay: 1.4 });
    textFx(ctx, lt, { style: 'wipe', text: 'dossier précédent', x: CX, y: 960, size: 42, color: C.green, delay: 2.0, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 4 grep -r
  lt => { badge(ctx, lt, { text: 'grep -r', cx: CX, cy: 470, color: C.blue, delay: .1, size: 40 });
    fileTree(ctx, lt, { x: 220, y: 600, gap: 66, size: 34, items: [{ name: 'src/', dir: 1 }, { name: 'app.js', depth: 1 }, { name: 'notes.txt', depth: 1 }], delay: .4 });
    highlightBox(ctx, lt, { x: 200, y: 700, w: 600, h: 70, color: C.blue, delay: 1.6 });
    scan(ctx, lt, { x: 200, y: 560, w: 600, h: 260, color: C.blue, delay: 1.0, cycle: 1.2 }); },
  // 5 tail -f
  lt => { badge(ctx, lt, { text: 'tail -f', cx: CX, cy: 470, color: C.amber, delay: .1, size: 40 });
    codeBlock(ctx, lt, { x: 150, y: 560, w: 780, size: 30, gap: 60, lines: ['12:01 requête ok', '12:02 requête ok', [['12:03 erreur', '#ff6b7a']], '12:04 requête ok'], delay: .4 });
    spinner(ctx, lt, { cx: CX, cy: 1000, r: 40, color: C.amber, delay: 1.4 });
    textFx(ctx, lt, { style: 'focus', text: 'en direct', x: CX, y: 1120, size: 40, color: C.ink, delay: 1.8, hold: 1.4, weight: 800, align: 'center' }); },
  // 6 conclusion
  lt => { checklist(ctx, lt, { x: 140, y: 470, items: ['Ctrl + R', 'sudo !!', 'cd -', 'grep -r', 'tail -f'], gap: 100, delay: .2 });
    textFx(ctx, lt, { style: 'blur', text: 'moins intimidant', x: CX, y: 1100, size: 44, color: C.green, delay: 2.0, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' }); }
];
