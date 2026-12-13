const LOGOS = ['apple', 'linux'];
const BEATS = [
  // 0 intro : IA dans l'ordinateur, wifi barré
  lt => { iconIn(ctx, lt, { name: 'wifi', cx: 300, cy: 560, size: 140, color: C.grey, delay: .2 }); strike(ctx, lt, { x: 230, y: 560, w: 140, size: 60, delay: .8 });
    bot(ctx, 760, 560, 150, '#fff', lt, .5);
    textFx(ctx, lt, { style: 'slideLeft', text: 'chez toi, sans internet', x: CX, y: 860, size: 46, color: C.green, delay: 1.4, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 Ollama
  lt => { card(ctx, lt, { x: 300, y: 430, w: 480, h: 190, delay: .2 });
    textFx(ctx, lt, { style: 'fade', text: 'Ollama', x: CX, y: 555, size: 72, color: C.ink, delay: .5, hold: 3.6, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'gratuit', cx: 300, cy: 860, color: C.green, delay: 1.0 }); badge(ctx, lt, { text: 'open source', cx: 700, cy: 860, color: C.blue, delay: 1.3 });
    textFx(ctx, lt, { style: 'wipe', text: 'une commande', x: CX, y: 1020, size: 46, color: C.ink, delay: 1.8, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 2 commande
  lt => { codeBlock(ctx, lt, { x: 130, y: 470, w: 820, size: 34, gap: 66, lines: [[['$ ', '#ffb020'], ['ollama run ', '#e6ebff'], ['<modèle>', '#12b76a']]], delay: .2 });
    stepper(ctx, lt, { x: 210, y: 760, steps: ['Installer', 'Taper', 'Discuter'], gap: 330, delay: 1.0, per: .9, color: C.blue }); },
  // 3 une fois, puis hors ligne
  lt => { progressBar(ctx, lt, { x: 170, y: 480, w: 740, value: 1, color: C.blue, label: 'Téléchargement (une fois)', delay: .2 });
    iconIn(ctx, lt, { name: 'wifi', cx: CX, cy: 780, size: 110, color: C.grey, delay: 1.3 });
    stamp(ctx, lt, { text: 'HORS LIGNE', cx: CX, cy: 1000, color: C.green, delay: 1.9, size: 46 }); },
  // 4 avantages
  lt => { checklist(ctx, lt, { x: 140, y: 480, items: ['Données chez toi', 'Pas d\'abonnement'], gap: 120, delay: .3 });
    shieldCheck(ctx, lt, { cx: CX, cy: 900, size: 170, state: 'ok', delay: 1.4 }); },
  // 5 limites
  lt => { slider(ctx, lt, { x: 170, y: 520, w: 740, value: .35, delay: .2, color: C.amber, label: 'Mémoire disponible' });
    slider(ctx, lt, { x: 170, y: 720, w: 740, value: .4, delay: .6, color: C.amber, label: 'Taille du modèle' });
    textFx(ctx, lt, { style: 'focus', text: 'dépend de ta machine', x: CX, y: 960, size: 44, color: C.amber, delay: 1.6, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 6 tester
  lt => { logoTile(ctx, lt, { name: 'apple', cx: 330, cy: 520, size: 140, delay: .2, label: 'macOS' });
    logoTile(ctx, lt, { name: 'linux', cx: 750, cy: 520, size: 140, delay: .5, label: 'Linux (et Windows)' });
    typingDots(ctx, lt, { cx: CX, cy: 760, delay: .6 });
    textFx(ctx, lt, { style: 'letters', text: 'commence petit', x: CX, y: 940, size: 46, color: C.green, delay: 1.2, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); }
];
