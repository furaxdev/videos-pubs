const LOGOS = ['google', 'apple'];
const BEATS = [
  // 0 deux preuves
  lt => { iconIn(ctx, lt, { name: 'lock', cx: 330, cy: 560, size: 140, color: C.blue, delay: .2 }); iconIn(ctx, lt, { name: 'phone', cx: 750, cy: 560, size: 0, color: C.blue, delay: 9 });
    icon2(ctx, 'phone', 750, 560, 140, C.green);
    textFx(ctx, lt, { style: 'tracking', text: '1 + 1', x: CX, y: 560, size: 60, color: C.grey, delay: .6, hold: 3, weight: 800, align: 'center' });
    textFx(ctx, lt, { style: 'slideDown', text: 'deux preuves', x: CX, y: 860, size: 52, color: C.ink, delay: 1.2, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 SMS
  lt => { chat(ctx, lt, { x: 120, y: 440, w: 840, msgs: [{ text: 'Votre code : 482 913', me: false }], delay: .2 });
    iconIn(ctx, lt, { name: 'warning', cx: 300, cy: 760, size: 100, color: C.amber, delay: 1.2 });
    badge(ctx, lt, { text: 'interception · échange de SIM', cx: 660, cy: 760, color: C.amber, delay: 1.6, size: 26 }); },
  // 2 appli
  lt => { ring(ctx, lt, { cx: CX, cy: 560, r: 130, value: 1, color: C.green, delay: .2, label: '' });
    textFx(ctx, lt, { style: 'fade', text: '482 913', x: CX, y: 580, size: 64, color: C.ink, delay: .6, hold: 3.4, weight: 800, align: 'center', font: 'JetBrains Mono' });
    badge(ctx, lt, { text: 'change toutes les 30 s', cx: CX, cy: 860, color: C.green, delay: 1.4 }); },
  // 3 fausse page
  lt => { textFx(ctx, lt, { style: 'slideLeft', text: 'fausse page', x: CX, y: 410, size: 34, color: C.red, delay: 0, hold: 3.8, weight: 800, align: 'center' });
    browser(ctx, lt, { x: 120, y: 450, w: 840, h: 320, url: 'compte-verif.example', delay: 0 });
    typing(ctx, lt, { text: '482913', x: 300, y: 660, size: 44, delay: .6, cps: 8, prompt: 'code : ' });
    stamp(ctx, lt, { text: 'VOLÉ', cx: 780, cy: 560, color: C.red, delay: 2.2, size: 50 }); },
  // 4 clé physique
  lt => { iconIn(ctx, lt, { name: 'key', cx: CX, cy: 520, size: 150, color: C.green, delay: 0 });
    pulse(ctx, lt, { cx: CX, cy: 520, r: 110, color: C.green, delay: .4 });
    shieldCheck(ctx, lt, { cx: CX, cy: 860, size: 170, state: 'ok', delay: .6 });
    textFx(ctx, lt, { style: 'wipe', text: 'liée au vrai site', x: CX, y: 1060, size: 42, color: C.green, delay: 1.2, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 5 ordre de préférence
  lt => { podium(ctx, lt, { cx: CX, y: 880, items: [{ label: 'Appli' }, { label: 'Clé / passkey' }, { label: 'SMS' }], delay: 0, w: 250 });
    textFx(ctx, lt, { style: 'letters', text: 'du plus sûr au moins sûr', x: CX, y: 520, size: 40, color: C.ink, delay: 0, hold: 3.6, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 6 activer
  lt => { textFx(ctx, lt, { style: 'blur', text: 'à activer partout où ça compte', x: CX, y: 430, size: 38, color: C.green, delay: 0, hold: 3.8, weight: 800, align: 'center', font: 'Inter Display' });
    toggle(ctx, lt, { cx: CX, cy: 540, at: 1.0, from: false, delay: 0, color: C.green });
    checklist(ctx, lt, { x: 220, y: 680, items: ['Messagerie', 'Banque', 'Réseaux sociaux'], gap: 100, delay: .8 }); }
];
