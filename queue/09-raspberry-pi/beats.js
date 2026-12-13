const LOGOS = ['raspberrypi', 'pihole', 'homeassistant', 'jellyfin'];
const BEATS = [
  // 0 intro : carte bancaire vs Pi
  lt => { logoTile(ctx, lt, { name: 'raspberrypi', cx: 330, cy: 560, size: 190, delay: .2, label: 'Raspberry Pi' });
    iconIn(ctx, lt, { name: 'card', cx: 760, cy: 560, size: 170, color: C.grey, delay: .6 });
    textFx(ctx, lt, { style: 'fade', text: 'taille d\'une carte bancaire', x: CX, y: 860, size: 36, color: C.grey, delay: 1.2, hold: 2.6, weight: 700, align: 'center' });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 980, size: 90, color: C.amber, delay: 1.8 });
    pulse(ctx, lt, { cx: 330, cy: 560, r: 130, color: C.red, delay: 1.2 }); },
  // 1 Pi-hole
  lt => { logoTile(ctx, lt, { name: 'pihole', cx: CX, cy: 540, size: 180, delay: .2, label: 'Pi-hole' });
    ['Pub', 'Traqueur', 'Pub'].forEach((s, i) => { badge(ctx, lt, { text: s, cx: 220 + i * 320, cy: 860, color: C.red, delay: 1.0 + i * .3, size: 28 }); });
    stamp(ctx, lt, { text: 'BLOQUÉ', cx: 780, cy: 1000, color: C.green, delay: 2.2, size: 44 }); },
  // 2 Home Assistant
  lt => { logoTile(ctx, lt, { name: 'homeassistant', cx: CX, cy: 520, size: 180, delay: .2, label: 'Home Assistant' });
    ['bulb', 'power', 'sun'].forEach((n, i) => iconIn(ctx, lt, { name: n, cx: 230 + i * 310, cy: 880, size: 100, color: C.blue, delay: 1.0 + i * .3 }));
    textFx(ctx, lt, { style: 'slideDown', text: 'une seule appli', x: CX, y: 1060, size: 42, color: C.ink, delay: 2.0, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 3 Jellyfin
  lt => { logoTile(ctx, lt, { name: 'jellyfin', cx: CX, cy: 520, size: 180, delay: .2, label: 'Jellyfin' });
    ['video', 'music', 'image'].forEach((n, i) => iconIn(ctx, lt, { name: n, cx: 230 + i * 310, cy: 880, size: 100, color: C.green, delay: 1.0 + i * .3 }));
    waveform(ctx, lt, { x: 240, y: 1040, w: 600, h: 90, color: C.green, delay: 2.0 }); },
  // 4 démarrer
  lt => { stepper(ctx, lt, { x: 210, y: 500, steps: ['Pi', 'Carte SD', 'Imager'], gap: 330, delay: .3, per: 1.0, color: C.blue });
    progressBar(ctx, lt, { x: 170, y: 800, w: 740, value: 1, color: C.green, label: 'Installation', delay: 2.0 }); },
  // 5 limites
  lt => { gauge(ctx, lt, { cx: CX, cy: 620, r: 190, value: .45, color: C.amber, delay: .2, label: 'modeste' });
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 940, size: 100, color: C.amber, delay: 1.2 });
    textFx(ctx, lt, { style: 'tracking', text: 'la carte SD s\'use', x: CX, y: 1100, size: 42, color: C.ink, delay: 1.6, hold: 1.8, weight: 800, align: 'center' }); },
  // 6 un projet à la fois
  lt => { kanban(ctx, lt, { x: 130, y: 460, cols: [{ title: 'À faire', cards: ['Projet 2'] }, { title: 'En cours', cards: ['Pi-hole'] }, { title: 'Fait', cards: [] }], colW: 260, delay: .2 });
    textFx(ctx, lt, { style: 'focus', text: 'un projet à la fois', x: CX, y: 960, size: 44, color: C.green, delay: 1.6, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); }
];
