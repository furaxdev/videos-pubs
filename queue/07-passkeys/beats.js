const LOGOS = ['apple', 'google'];
const BEATS = [
  // 0 intro : mot de passe barré → paire de clés
  lt => { textFx(ctx, lt, { style: 'type', text: 'motdepasse123', x: 330, y: 560, size: 46, color: C.ink, delay: .1, hold: 3, weight: 700, font: 'JetBrains Mono' });
    strike(ctx, lt, { x: 330, y: 548, w: 400, size: 46, delay: 1.2 });
    iconIn(ctx, lt, { name: 'lock', cx: 380, cy: 860, size: 120, color: C.blue, delay: 1.8 }); iconIn(ctx, lt, { name: 'key', cx: 700, cy: 860, size: 120, color: C.green, delay: 2.1 }); },
  // 1 clé privée / publique
  lt => { flow(ctx, lt, { x: 120, y: 480, nodes: ['Appareil', 'Site'], w: 330, gap: 100, delay: .2 });
    icon2(ctx, 'lock', 285, 760, 110, C.red); icon2(ctx, 'key', 755, 760, 110, C.green);
    badge(ctx, lt, { text: 'clé privée', cx: 285, cy: 900, color: C.red, delay: 1.0, size: 28 }); badge(ctx, lt, { text: 'clé publique', cx: 755, cy: 900, color: C.green, delay: 1.4, size: 28 }); },
  // 2 déverrouiller
  lt => { ring(ctx, lt, { cx: CX, cy: 600, r: 120, value: 1, color: C.blue, delay: .2, label: '' });
    iconIn(ctx, lt, { name: 'user', cx: CX, cy: 600, size: 120, color: C.blue, delay: .3 });
    scan(ctx, lt, { x: 420, y: 480, w: 240, h: 240, color: C.blue, delay: .8, cycle: 1.3 });
    stepper(ctx, lt, { x: 210, y: 880, steps: ['Défi', 'Signature', 'Connecté'], gap: 330, delay: 1.6, per: .9, color: C.green }); },
  // 3 rien de secret
  lt => { table(ctx, lt, { x: 120, y: 450, cols: ['', 'Mot de passe', 'Passkey'], rows: [['Secret envoyé', 'oui', 'non'], ['Volable sur le site', 'oui', 'non'], ['Tapé sur une page', 'oui', 'non']], colW: 280, rowH: 100, delay: .2 });
    stamp(ctx, lt, { text: 'RIEN À VOLER', cx: 760, cy: 1000, color: C.green, delay: 2.2, size: 40 }); },
  // 4 phishing
  lt => { browser(ctx, lt, { x: 120, y: 430, w: 840, h: 380, url: 'banque-securite.example', delay: .1 });
    textFx(ctx, lt, { style: 'fade', text: 'fausse page', x: 300, y: 540, size: 40, color: C.red, delay: .2, hold: 3.2, weight: 800 });
    stamp(ctx, lt, { text: 'REFUSÉ', cx: 700, cy: 660, color: C.red, delay: 1.0, size: 50 });
    shieldCheck(ctx, lt, { cx: CX, cy: 980, size: 160, state: 'ok', delay: 1.8 }); },
  // 5 limites
  lt => { logoTile(ctx, lt, { name: 'apple', cx: 330, cy: 540, size: 150, delay: .2, label: 'Trousseau' });
    logoTile(ctx, lt, { name: 'google', cx: 750, cy: 540, size: 150, delay: .5, label: 'Gestionnaire Google' });
    textFx(ctx, lt, { style: 'slideDown', text: 'sauvegarde des passkeys', x: CX, y: 760, size: 38, color: C.ink, delay: .9, hold: 3, weight: 800, align: 'center', font: 'Inter Display' });
    callout(ctx, lt, { x: 130, y: 860, w: 820, title: 'Limite', text: 'dépend de la sauvegarde choisie', color: C.amber, size: 30, delay: 1.2 }); },
  // 6 activer
  lt => { toggle(ctx, lt, { cx: CX, cy: 560, at: .8, from: false, delay: 0, color: C.green });
    textFx(ctx, lt, { style: 'focus', text: 'passkey activée', x: CX, y: 720, size: 48, color: C.green, delay: .2, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' });
    iconIn(ctx, lt, { name: 'shieldcheck', cx: CX, cy: 900, size: 120, color: C.green, delay: 1.0 }); }
];
