const LOGOS = ['proton'];
const BEATS = [
  // 0 tunnel chiffré
  lt => { flow(ctx, lt, { x: 120, y: 520, nodes: ['Toi', 'VPN', 'Internet'], w: 220, gap: 90, delay: .2 });
    iconIn(ctx, lt, { name: 'lock', cx: 340, cy: 700, size: 70, color: C.green, delay: 1.2 }); iconIn(ctx, lt, { name: 'lock', cx: 650, cy: 700, size: 70, color: C.green, delay: 1.4 });
    textFx(ctx, lt, { style: 'tracking', text: 'tunnel chiffré', x: CX, y: 900, size: 44, color: C.blue, delay: 1.8, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 le FAI ne voit plus
  lt => { iconIn(ctx, lt, { name: 'wifi', cx: 300, cy: 540, size: 130, color: C.blue, delay: .2 });
    iconIn(ctx, lt, { name: 'eyeoff', cx: 780, cy: 540, size: 130, color: C.red, delay: .8 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'Wi-Fi public · fournisseur', x: CX, y: 760, size: 38, color: C.ink, delay: 1.2, hold: 2.4, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'sites visités : masqués', cx: CX, cy: 900, color: C.green, delay: 2.0 }); },
  // 2 l'adresse change
  lt => { table(ctx, lt, { x: 120, y: 470, cols: ['', 'Sans VPN', 'Avec VPN'], rows: [['Adresse vue', 'la tienne', 'celle du VPN']], colW: 280, rowH: 110, delay: .2 });
    iconIn(ctx, lt, { name: 'pin', cx: CX, cy: 800, size: 110, color: C.blue, delay: 1.2 });
    textFx(ctx, lt, { style: 'wipe', text: 'adresse masquée', x: CX, y: 980, size: 44, color: C.green, delay: 1.6, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 3 pas anonyme
  lt => { iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 520, size: 120, color: C.grey, delay: .1 });
    callout(ctx, lt, { x: 130, y: 700, w: 820, title: 'Pas anonyme', text: 'le VPN voit ton trafic', color: C.amber, size: 32, delay: .6 });
    stamp(ctx, lt, { text: 'CONFIANCE', cx: 760, cy: 1000, color: C.amber, delay: 2.0, size: 40 }); },
  // 4 ne protège pas
  lt => { checklist(ctx, lt, { x: 130, y: 470, items: ['Phishing : non bloqué', 'Virus : non bloqués', 'HTTPS : déjà là'], gap: 120, delay: .3 });
    shieldCheck(ctx, lt, { cx: CX, cy: 960, size: 160, state: 'ok', delay: 2.2 }); },
  // 5 utile
  lt => { iconIn(ctx, lt, { name: 'wifi', cx: 330, cy: 540, size: 140, color: C.blue, delay: .2 });
    textFx(ctx, lt, { style: 'fade', text: 'Wi-Fi public', x: 330, y: 700, size: 32, color: C.grey, delay: .5, hold: 3, weight: 700, align: 'center' });
    iconIn(ctx, lt, { name: 'compass', cx: 750, cy: 540, size: 140, color: C.blue, delay: .6 });
    textFx(ctx, lt, { style: 'fade', text: 'autre pays', x: 750, y: 700, size: 32, color: C.grey, delay: .9, hold: 3, weight: 700, align: 'center' });
    callout(ctx, lt, { x: 130, y: 850, w: 820, title: 'Pas de miracle', text: 'ne remplace pas de bonnes habitudes', color: C.blue, size: 28, delay: 1.5 }); },
  // 6 choisir
  lt => { logoTile(ctx, lt, { name: 'proton', cx: CX, cy: 520, size: 150, delay: .2, label: 'Exemple de service' });
    stars(ctx, lt, { cx: CX, cy: 800, value: 4, size: 70, delay: 1.0 });
    textFx(ctx, lt, { style: 'letters', text: 'vérifie la réputation', x: CX, y: 960, size: 42, color: C.ink, delay: 1.6, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); }
];
