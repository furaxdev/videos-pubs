const LOGOS = ['openai', 'googlegemini'];
const BEATS = [
  // 0 intro : réponse sûre d'elle
  lt => { chat(ctx, lt, { x: 120, y: 420, w: 840, msgs: [{ text: 'Qui a écrit ce livre ?', me: true }, { text: 'Sans aucun doute : Jean Moreau, en 1987.', me: false }], delay: .2 });
    bot(ctx, 300, 860, 130, '#fff', lt, 1.6); badge(ctx, lt, { text: 'très sûr de lui', cx: 700, cy: 860, color: C.amber, delay: 2.0 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'hallucination', x: CX, y: 1060, size: 48, color: C.amber, delay: 2.6, hold: 1.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 prédit le mot suivant
  lt => { codeBlock(ctx, lt, { x: 150, y: 440, w: 780, size: 36, gap: 66, lines: [[['Le chat mange la ', '#e6ebff'], ['…', '#ffb020']]], delay: .2 });
    bars(ctx, lt, { x: 150, y: 640, w: 780, items: [{ label: 'souris', value: 62, color: C.blue, fmt: '' }, { label: 'pâtée', value: 25, color: C.sky, fmt: '' }, { label: 'lune', value: 3, color: C.grey, fmt: '' }], delay: .9, gap: 100 });
    badge(ctx, lt, { text: 'exemple illustratif', cx: CX, cy: 1000, color: C.grey, delay: 1.5, size: 26 });
    textFx(ctx, lt, { style: 'tracking', text: 'mot le plus probable', x: CX, y: 1100, size: 42, color: C.ink, delay: 2.0, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 2 ne vérifie rien
  lt => { toggle(ctx, lt, { cx: CX, cy: 520, at: 1.2, from: true, delay: .3, color: C.green });
    textFx(ctx, lt, { style: 'slideDown', text: 'vérifier les faits', x: CX, y: 640, size: 44, color: C.ink, delay: .5, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    quote(ctx, lt, { x: 130, y: 760, w: 820, text: 'Un texte qui a l\'air juste.', author: 'le modèle', delay: 1.5, size: 36 }); },
  // 3 inventé
  lt => { quote(ctx, lt, { x: 130, y: 440, w: 820, text: 'Selon une étude de 2019, 87 % des dev l\'utilisent.', author: 'source : introuvable', delay: .2, size: 34 });
    stamp(ctx, lt, { text: 'INVENTÉ', cx: 700, cy: 780, color: C.red, delay: 1.6, size: 52 });
    iconIn(ctx, lt, { name: 'warning', cx: 300, cy: 780, size: 110, color: C.red, delay: 1.0 }); },
  // 4 préfère répondre
  lt => { table(ctx, lt, { x: 120, y: 500, cols: ['Comportement', 'Tendance'], rows: [['Donner une réponse', 'fréquent'], ['« Je ne sais pas »', 'plus rare']], colW: 420, rowH: 90, delay: .2 });
    textFx(ctx, lt, { style: 'letters', text: 'une tendance', x: CX, y: 920, size: 44, color: C.amber, delay: 1.8, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 5 remèdes
  lt => { checklist(ctx, lt, { x: 140, y: 470, items: ['Demander les sources', 'Brancher de vrais documents', 'Vérifier à la main'], gap: 120, delay: .3 });
    logoTile(ctx, lt, { name: 'googlegemini', cx: 330, cy: 960, size: 120, delay: 2.2, label: 'Gemini' });
    logoTile(ctx, lt, { name: 'openai', cx: 750, cy: 960, size: 120, delay: 2.4, label: 'ChatGPT' }); },
  // 6 à retenir
  lt => { callout(ctx, lt, { x: 140, y: 480, w: 800, title: 'À retenir', text: 'Plausible ≠ vérifié', color: C.green, size: 36, delay: .2 });
    scan(ctx, lt, { x: 120, y: 700, w: 840, h: 110, color: C.green, delay: .9, cycle: 1.4 });
    iconIn(ctx, lt, { name: 'shieldcheck', cx: CX, cy: 940, size: 110, color: C.green, delay: 1.5 });
    textFx(ctx, lt, { style: 'blur', text: 'toujours vérifier', x: CX, y: 1100, size: 44, color: C.ink, delay: 1.9, hold: 1.2, weight: 800, align: 'center', font: 'Inter Display' }); }
];
