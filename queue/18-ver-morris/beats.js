const LOGOS = [];
const BEATS = [
  // 0 date + premier ver
  lt => { calendar(ctx, lt, { x: 390, y: 430, month: 'NOV', day: 2, w: 300, color: C.red, delay: .2 });
    textFx(ctx, lt, { style: 'type', text: '1988', x: CX, y: 860, size: 80, color: C.red, delay: .9, hold: 3, weight: 800, align: 'center', font: 'JetBrains Mono' });
    bot(ctx, CX, 1010, 110, C.red, lt, 1.6); },
  // 1 failles connues
  lt => { bot(ctx, 300, 560, 140, '#fff', lt, .1); textFx(ctx, lt, { style: 'fade', text: 'Robert Morris, étudiant', x: 300, y: 700, size: 30, color: C.grey, delay: .5, hold: 3, weight: 700, align: 'center' });
    codeBlock(ctx, lt, { x: 520, y: 460, w: 440, size: 28, gap: 58, lines: [[['sendmail', '#ffb020']], [['faille connue', '#ff6b7a']]], delay: .8 });
    iconIn(ctx, lt, { name: 'bug', cx: 740, cy: 800, size: 100, color: C.red, delay: 1.6 }); },
  // 2 il se recopie trop
  lt => { network(ctx, lt, { cx: CX, cy: 650, r: 210, n: 8, delay: .2, alertAt: 1.2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'trop de copies', x: CX, y: 1030, size: 46, color: C.red, delay: 1.6, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 3 six mille
  lt => { bigStat(ctx, lt, { cx: CX, cy: 600, value: '≈ 6 000', label: 'ordinateurs touchés', color: C.red, delay: .2, size: 130 });
    badge(ctx, lt, { text: 'estimation', cx: CX, cy: 860, color: C.grey, delay: 1.2, size: 26 });
    heatGrid(ctx, lt, { x: 150, y: 930, cols: 14, rows: 3, cell: 55, color: C.red, delay: 1.4, seed: 3 }); },
  // 4 CERT
  lt => { timeline(ctx, lt, { x: 140, y: 560, events: [{ date: '1988', label: 'ver Morris', color: C.red }, { date: '1988', label: 'création du CERT', color: C.green }], step: 400, delay: .2 });
    shieldCheck(ctx, lt, { cx: CX, cy: 900, size: 170, state: 'ok', delay: 1.4 }); },
  // 5 condamnation
  lt => { stamp(ctx, lt, { text: '1990 · CONDAMNÉ', cx: CX, cy: 560, color: C.amber, delay: .3, size: 46 });
    callout(ctx, lt, { x: 130, y: 760, w: 820, title: 'Une première', text: 'loi américaine sur la fraude informatique', color: C.amber, size: 30, delay: 1.0 }); },
  // 6 leçon
  lt => { checklist(ctx, lt, { x: 140, y: 470, items: ['Failles connues : à corriger', 'Mises à jour : à faire vite'], gap: 120, delay: .3 });
    textFx(ctx, lt, { style: 'focus', text: 'ça se propage', x: CX, y: 900, size: 50, color: C.red, delay: 1.8, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); }
];
