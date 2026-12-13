const LOGOS = ['libreoffice', 'gimp', 'blender', 'obsstudio', 'vlcmediaplayer', 'github'];
const BEATS = [
  // 0 intro : payant → gratuit, code public
  lt => { codeBlock(ctx, lt, { x: 150, y: 460, w: 780, size: 36, gap: 66, lines: [[['# code public', '#8fb0ff']], [['open', '#e6ebff'], [' source', '#12b76a']]], delay: .2 });
    iconIn(ctx, lt, { name: 'gift', cx: CX, cy: 760, size: 120, color: C.green, delay: 1.0 });
    textFx(ctx, lt, { style: 'slideDown', text: 'gratuit', x: CX, y: 960, size: 56, color: C.green, delay: 1.4, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 LibreOffice + GIMP
  lt => { logoTile(ctx, lt, { name: 'libreoffice', cx: 330, cy: 560, size: 170, delay: .2, label: 'LibreOffice' });
    logoTile(ctx, lt, { name: 'gimp', cx: 750, cy: 560, size: 170, delay: .6, label: 'GIMP' });
    badge(ctx, lt, { text: 'bureautique', cx: 330, cy: 800, color: C.blue, delay: 1.2, size: 26 });
    badge(ctx, lt, { text: 'retouche d\'images', cx: 750, cy: 800, color: C.blue, delay: 1.6, size: 26 }); },
  // 2 Blender, OBS, VLC
  lt => { logoTile(ctx, lt, { name: 'blender', cx: 230, cy: 560, size: 150, delay: .2, label: 'Blender' });
    logoTile(ctx, lt, { name: 'obsstudio', cx: 540, cy: 560, size: 150, delay: .6, label: 'OBS Studio' });
    logoTile(ctx, lt, { name: 'vlcmediaplayer', cx: 850, cy: 560, size: 150, delay: 1.0, label: 'VLC' });
    pulse(ctx, lt, { cx: 540, cy: 560, r: 110, color: C.green, delay: 1.4 });
    textFx(ctx, lt, { style: 'letters', text: '3D · stream · vidéo', x: CX, y: 860, size: 44, color: C.ink, delay: 1.6, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 3 pas au rabais
  lt => { logoTile(ctx, lt, { name: 'blender', cx: CX, cy: 540, size: 180, delay: .2 });
    callout(ctx, lt, { x: 130, y: 760, w: 820, title: 'Gratuit ≠ au rabais', text: 'utilisé sur de vraies productions', color: C.green, size: 30, delay: .9 });
    stamp(ctx, lt, { text: 'PRO', cx: 780, cy: 480, color: C.green, delay: 1.8, size: 40 }); },
  // 4 code relisible
  lt => { logoTile(ctx, lt, { name: 'github', cx: CX, cy: 520, size: 160, delay: .2, label: 'code consultable' });
    fileTree(ctx, lt, { x: 300, y: 800, gap: 64, size: 34, items: [{ name: 'src/', dir: 1 }, { name: 'main.c', depth: 1 }, { name: 'LICENSE', depth: 1 }], delay: .8 });
    scan(ctx, lt, { x: 250, y: 740, w: 580, h: 250, color: C.blue, delay: 1.8, cycle: 1.5 }); },
  // 5 limites
  lt => { table(ctx, lt, { x: 120, y: 470, cols: ['Avantage', 'Limite'], rows: [['Gratuit', 'support communautaire'], ['Code public', 'formats à convertir']], colW: 420, rowH: 100, delay: .2 });
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 860, size: 100, color: C.amber, delay: 1.6 });
    textFx(ctx, lt, { style: 'focus', text: 'à vérifier avant de migrer', x: CX, y: 1030, size: 40, color: C.ink, delay: 2.0, hold: 1.2, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 6 site officiel
  lt => { browser(ctx, lt, { x: 120, y: 420, w: 840, h: 360, url: 'site-officiel.org', delay: .1 });
    shieldCheck(ctx, lt, { cx: CX, cy: 940, size: 170, state: 'ok', delay: 1.0 });
    tooltip(ctx, lt, { x: 340, y: 1090, text: 'télécharge ici', delay: 1.6, color: C.red }); }
];
