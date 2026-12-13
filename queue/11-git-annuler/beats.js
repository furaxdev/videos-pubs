const LOGOS = ['git', 'github'];
const BEATS = [
  // 0 intro
  lt => { logoTile(ctx, lt, { name: 'git', cx: 330, cy: 520, size: 170, state: 'alert', delay: .2 });
    logoTile(ctx, lt, { name: 'github', cx: 750, cy: 520, size: 170, delay: .5 });
    textFx(ctx, lt, { style: 'blur', text: 'ça se rattrape', x: CX, y: 860, size: 52, color: C.green, delay: 1.2, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    iconIn(ctx, lt, { name: 'refresh', cx: CX, cy: 1000, size: 100, color: C.green, delay: 1.8 }); },
  // 1 restore
  lt => { diff(ctx, lt, { x: 120, y: 450, w: 840, lines: [{ k: '-', s: 'prix = 20' }, { k: '+', s: 'prix = 2000' }], delay: .2 });
    codeBlock(ctx, lt, { x: 150, y: 700, w: 780, size: 32, gap: 60, lines: [[['$ ', '#ffb020'], ['git restore app.py', '#e6ebff']]], delay: 1.0 });
    stamp(ctx, lt, { text: 'ANNULÉ', cx: 770, cy: 940, color: C.green, delay: 2.0, size: 42 }); },
  // 2 amend
  lt => { fileTree(ctx, lt, { x: 220, y: 500, gap: 66, size: 34, items: [{ name: 'commit : ajout login', dir: 1 }, { name: 'login.py', depth: 1 }, { name: 'config.py (oublié)', depth: 1 }], delay: .2 });
    codeBlock(ctx, lt, { x: 150, y: 780, w: 780, size: 30, gap: 60, lines: [[['$ ', '#ffb020'], ['git add config.py', '#e6ebff']], [['$ ', '#ffb020'], ['git commit --amend', '#e6ebff']]], delay: 1.0 }); },
  // 3 revert
  lt => { timeline(ctx, lt, { x: 140, y: 560, events: [{ date: 'A', label: 'commit', color: C.blue }, { date: 'B', label: 'bug', color: C.red }, { date: 'C', label: 'revert B', color: C.green }], step: 280, delay: .2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'l\'historique reste intact', x: CX, y: 900, size: 40, color: C.ink, delay: 1.8, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 4 reset --hard
  lt => { codeBlock(ctx, lt, { x: 150, y: 470, w: 780, size: 32, gap: 60, lines: [[['$ ', '#ffb020'], ['git reset --hard', '#ff6b7a']]], delay: .2 });
    iconIn(ctx, lt, { name: 'trash', cx: CX, cy: 760, size: 120, color: C.red, delay: 1.0 });
    stamp(ctx, lt, { text: 'SANS RETOUR', cx: CX, cy: 1000, color: C.red, delay: 1.6, size: 46 });
    pulse(ctx, lt, { cx: CX, cy: 760, r: 100, color: C.red, delay: 1.8 }); },
  // 5 reflog
  lt => { codeBlock(ctx, lt, { x: 150, y: 460, w: 780, size: 30, gap: 60, lines: [[['$ ', '#ffb020'], ['git reflog', '#e6ebff']], [['a1b2c3 HEAD@{0} reset', '#8fb0ff']], [['9f8e7d HEAD@{1} commit', '#12b76a']]], delay: .2 });
    highlightBox(ctx, lt, { x: 140, y: 690, w: 800, h: 70, color: C.green, delay: 1.6 });
    textFx(ctx, lt, { style: 'tracking', text: 'retrouver un commit', x: CX, y: 960, size: 40, color: C.ink, delay: 2.0, hold: 1.4, weight: 800, align: 'center' }); },
  // 6 mémo
  lt => { table(ctx, lt, { x: 120, y: 470, cols: ['Quand', 'Commande'], rows: [['Avant le commit', 'restore'], ['Juste après', 'amend'], ['Déjà partagé', 'revert']], colW: 420, rowH: 100, delay: .2 });
    textFx(ctx, lt, { style: 'letters', text: 'à retenir', x: CX, y: 1000, size: 44, color: C.green, delay: 2.0, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' }); }
];
