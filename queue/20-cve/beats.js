const LOGOS = [];
const BEATS = [
  // 0 identifiant
  lt => { textFx(ctx, lt, { style: 'type', text: 'CVE-2024-12345', x: 210, y: 560, size: 56, color: C.red, delay: .1, hold: 3.6, weight: 800, font: 'JetBrains Mono' });
    iconIn(ctx, lt, { name: 'bug', cx: CX, cy: 800, size: 130, color: C.red, delay: 1.4 });
    badge(ctx, lt, { text: 'faille de sécurité', cx: CX, cy: 980, color: C.red, delay: 1.8 });
    pulse(ctx, lt, { cx: CX, cy: 800, r: 100, color: C.red, delay: 1.8 }); },
  // 1 catalogue
  lt => { table(ctx, lt, { x: 120, y: 450, cols: ['Identifiant', 'Faille'], rows: [['CVE-AAAA-0001', 'logiciel A'], ['CVE-AAAA-0002', 'logiciel B'], ['CVE-AAAA-0003', 'logiciel C']], colW: 420, rowH: 90, delay: .2 });
    badge(ctx, lt, { text: 'exemple fictif', cx: CX, cy: 940, color: C.grey, delay: 1.6, size: 26 }); },
  // 2 anatomie du numéro
  lt => { textFx(ctx, lt, { style: 'fade', text: 'CVE – 2024 – 12345', x: CX, y: 560, size: 56, color: C.ink, delay: .1, hold: 3.6, weight: 800, align: 'center', font: 'JetBrains Mono' });
    bracket(ctx, lt, { x: 405, y: 620, h: 120, side: 'right', color: C.blue, delay: .8 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'année', x: 330, y: 800, size: 34, color: C.blue, delay: 1.0, hold: 2.6, weight: 800, align: 'center' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'identifiant', x: 740, y: 800, size: 34, color: C.green, delay: 1.4, hold: 2.2, weight: 800, align: 'center' }); },
  // 3 CVSS
  lt => { gauge(ctx, lt, { cx: CX, cy: 620, r: 200, value: .95, color: C.red, delay: .2, label: 'CVSS 9+' });
    stamp(ctx, lt, { text: 'CRITIQUE', cx: CX, cy: 900, color: C.red, delay: 1.4, size: 46 });
    textFx(ctx, lt, { style: 'tracking', text: 'échelle de 0 à 10', x: CX, y: 1020, size: 38, color: C.ink, delay: 1.8, hold: 1.8, weight: 800, align: 'center' }); },
  // 4 KEV
  lt => { flow(ctx, lt, { x: 120, y: 500, nodes: ['Score élevé', '≠', 'Exploitée'], w: 230, gap: 80, delay: .2 });
    callout(ctx, lt, { x: 130, y: 760, w: 820, title: 'Liste de la CISA', text: 'failles connues pour être attaquées', color: C.red, size: 30, delay: 1.2 }); },
  // 5 correctif
  lt => { stepper(ctx, lt, { x: 210, y: 500, steps: ['Repérer', 'Trouver le correctif', 'Installer'], gap: 330, delay: .3, per: 1.0, color: C.green });
    progressBar(ctx, lt, { x: 170, y: 800, w: 740, value: 1, color: C.green, label: 'Mise à jour', delay: 2.0 }); },
  // 6 mémo
  lt => { table(ctx, lt, { x: 120, y: 470, cols: ['Terme', 'Rôle'], rows: [['CVE', 'le nom'], ['CVSS', 'la gravité'], ['Mise à jour', 'la solution']], colW: 420, rowH: 100, delay: .2 });
    shieldCheck(ctx, lt, { cx: CX, cy: 1020, size: 150, state: 'ok', delay: 1.8 }); }
];
