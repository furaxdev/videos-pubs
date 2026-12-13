const LOGOS = ['github', 'bitwarden'];
const BEATS = [
  // 0 intro : clé qui s'échappe
  lt => { { const q = ease.out(seg(lt, .05, .6)); ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 40 + Math.sin(lt * 4) * 6); icon2(ctx, 'key', CX, 540, 190, C.amber); ctx.restore(); } iconIn(ctx, lt, { name: 'cloud', cx: CX, cy: 840, size: 130, color: C.blue, delay: .8 });
    arrow(ctx, lt, { x0: 590, y0: 600, x1: 590, y1: 760, bend: 60, color: C.red, delay: .5 });
    textFx(ctx, lt, { style: 'blur', text: 'en ligne, par accident', x: CX, y: 1040, size: 42, color: C.red, delay: 1.4, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 fichier de config → GitHub
  lt => { codeBlock(ctx, lt, { x: 120, y: 460, w: 500, size: 28, gap: 58, lines: [[['.env', '#8fb0ff']], [['API_KEY=', '#ffb020'], ['••••••••', '#e6ebff']]], delay: .2 });
    arrow(ctx, lt, { x0: 640, y0: 560, x1: 790, y1: 600, bend: 30, color: C.blue, delay: 1.0 });
    logoTile(ctx, lt, { name: 'github', cx: 840, cy: 640, size: 140, delay: 1.3, label: 'dépôt public' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'git push', x: CX, y: 960, size: 46, color: C.ink, delay: 1.8, hold: 1.6, weight: 800, align: 'center', font: 'JetBrains Mono' }); },
  // 2 robots
  lt => { radar(ctx, lt, { cx: CX, cy: 640, r: 220, color: C.red, delay: .2 });
    textFx(ctx, lt, { style: 'tracking', text: 'robots de surveillance', x: CX, y: 960, size: 40, color: C.ink, delay: 1.0, hold: 2.4, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'clé repérée', cx: CX, cy: 1060, color: C.red, delay: 2.0 }); },
  // 3 historique
  lt => { diff(ctx, lt, { x: 120, y: 450, w: 840, lines: [{ k: '-', s: '.env supprimé' }, { k: ' ', s: 'commit 3f9a : API_KEY=••••' }], delay: .2 });
    iconIn(ctx, lt, { name: 'clock', cx: CX, cy: 800, size: 110, color: C.amber, delay: 1.0 });
    textFx(ctx, lt, { style: 'wipe', text: 'toujours dans l\'historique', x: CX, y: 980, size: 42, color: C.amber, delay: 1.5, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 4 révoquer
  lt => { stepper(ctx, lt, { x: 210, y: 520, steps: ['Révoquer', 'Recréer', 'Remplacer'], gap: 330, delay: .3, per: 1.0, color: C.green });
    stamp(ctx, lt, { text: 'TOUT DE SUITE', cx: CX, cy: 840, color: C.green, delay: 2.0, size: 42 }); },
  // 5 prévention
  lt => { checklist(ctx, lt, { x: 130, y: 470, items: ['.env ignoré par Git', 'Gestionnaire de secrets', 'Scan avant l\'envoi'], gap: 120, delay: .3 });
    logoTile(ctx, lt, { name: 'bitwarden', cx: CX, cy: 960, size: 130, delay: 2.0, label: 'Bitwarden' }); },
  // 6 règle
  lt => { callout(ctx, lt, { x: 140, y: 470, w: 800, title: 'Règle simple', text: 'Clé publiée = clé perdue', color: C.red, size: 36, delay: .2 });
    stamp(ctx, lt, { text: 'PERDUE', cx: 760, cy: 800, color: C.red, delay: 1.2, size: 52 });
    iconIn(ctx, lt, { name: 'power', cx: 320, cy: 800, size: 100, color: C.grey, delay: 1.6 }); }
];
