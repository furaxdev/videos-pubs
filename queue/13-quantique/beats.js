const LOGOS = [];
const BEATS = [
  // 0 copie des messages chiffrés
  lt => { iconIn(ctx, lt, { name: 'mail', cx: 240, cy: 560, size: 120, color: C.blue, delay: .2 }); iconIn(ctx, lt, { name: 'lock', cx: 240, cy: 560, size: 50, color: C.green, delay: .6 });
    arrow(ctx, lt, { x0: 340, y0: 560, x1: 700, y1: 560, bend: 0, color: C.red, delay: .8 });
    bot(ctx, 800, 560, 130, C.red, lt, 1.2);
    textFx(ctx, lt, { style: 'blur', text: 'copié aujourd\'hui', x: CX, y: 860, size: 48, color: C.red, delay: 1.6, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 slogan
  lt => { calendar(ctx, lt, { x: 140, y: 460, month: 'AUJ.', day: 'J', w: 300, color: C.red, delay: .2 });
    arrow(ctx, lt, { x0: 470, y0: 580, x1: 600, y1: 580, bend: 0, color: C.grey, delay: .8 });
    calendar(ctx, lt, { x: 640, y: 460, month: 'PLUS TARD', day: '?', w: 300, color: C.amber, delay: 1.1 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'récolter · attendre · ouvrir', x: CX, y: 960, size: 40, color: C.ink, delay: 1.6, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 2 Shor
  lt => { icon2(ctx, 'chip', CX, 540, 190, C.blue);
    badge(ctx, lt, { text: 'ordinateur quantique', cx: CX, cy: 740, color: C.blue, delay: .6 });
    arrow(ctx, lt, { x0: 540, y0: 790, x1: 540, y1: 900, bend: 0, color: C.red, delay: 1.2 });
    stamp(ctx, lt, { text: 'RSA CASSÉ ?', cx: CX, cy: 1040, color: C.red, delay: 1.8, size: 42 });
    textFx(ctx, lt, { style: 'type', text: 'algorithme de Shor', x: 300, y: 1160, size: 34, color: C.ink, delay: 2.3, hold: 1.0, weight: 700, font: 'JetBrains Mono' }); },
  // 3 pas encore
  lt => { gauge(ctx, lt, { cx: CX, cy: 620, r: 190, value: .2, color: C.amber, delay: .2, label: 'pas encore' });
    textFx(ctx, lt, { style: 'tracking', text: 'secrets à garder 10–20 ans', x: CX, y: 920, size: 40, color: C.ink, delay: 1.0, hold: 2.4, weight: 800, align: 'center' });
    iconIn(ctx, lt, { name: 'hourglass', cx: CX, cy: 1040, size: 90, color: C.amber, delay: 1.8 }); },
  // 4 NIST
  lt => { table(ctx, lt, { x: 120, y: 470, cols: ['Norme (NIST, 2024)', 'Rôle'], rows: [['FIPS 203 · ML-KEM', 'échange de clés'], ['FIPS 204 · ML-DSA', 'signatures'], ['FIPS 205 · SLH-DSA', 'signatures']], colW: 420, rowH: 100, delay: .2 });
    stamp(ctx, lt, { text: 'STANDARDS', cx: 760, cy: 1000, color: C.green, delay: 2.2, size: 40 }); },
  // 5 symétrique
  lt => { iconIn(ctx, lt, { name: 'lock', cx: CX, cy: 430, size: 80, color: C.blue, delay: 0 }); table(ctx, lt, { x: 120, y: 540, cols: ['Chiffrement', 'Menace quantique'], rows: [['Échange de clés (RSA…)', 'forte'], ['AES-256', 'bien moindre']], colW: 420, rowH: 100, delay: 0 });
    textFx(ctx, lt, { style: 'focus', text: 'priorité : les clés', x: CX, y: 950, size: 44, color: C.red, delay: 1.6, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 6 mises à jour
  lt => { toggle(ctx, lt, { cx: CX, cy: 520, at: 1.0, from: false, delay: .2, color: C.green });
    progressBar(ctx, lt, { x: 170, y: 700, w: 740, value: 1, color: C.blue, label: 'Mise à jour', delay: .6 });
    shieldCheck(ctx, lt, { cx: CX, cy: 960, size: 160, state: 'ok', delay: 1.8 }); }
];
