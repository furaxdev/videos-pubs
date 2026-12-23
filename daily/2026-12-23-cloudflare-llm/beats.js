const LOGOS = ['cloudflare', 'ycombinator'];
const BEATS = [
  // 0 intro : notification Hacker News + logo Cloudflare
  lt => { notification(ctx, lt, { app: 'Hacker News', logo: 'ycombinator', title: 'Une phrase a disparu', body: 'page « IA responsable » · 572 points', delay: .1, hold: 2.6, y: 450 });
    logoTile(ctx, lt, { name: 'cloudflare', cx: CX, cy: 940, size: 220, delay: 1.0, label: 'Cloudflare' });
    pulse(ctx, lt, { cx: CX, cy: 940, r: 170, color: C.amber, delay: 2.2 }); },
  // 1 la phrase du 8 décembre
  lt => { calendar(ctx, lt, { x: 390, y: 400, month: 'DÉC', day: 8, w: 300, color: C.amber, delay: .1 });
    quote(ctx, lt, { x: 120, y: 760, w: 840, text: 'we do not train large language models (LLMs) ourselves', delay: .7, size: 38 });
    tooltip(ctx, lt, { x: CX, y: 1130, text: 'via une archive citée sur HN', delay: 1.8, color: C.grey, size: 26 }); },
  // 2 le 15 décembre : disparue (wipe)
  lt => { calendar(ctx, lt, { x: 390, y: 400, month: 'DÉC', day: 15, w: 300, color: C.red, delay: .1 });
    quote(ctx, lt, { x: 120, y: 760, w: 840, text: 'we do not train large language models (LLMs) ourselves', delay: .3, size: 38 });
    strike(ctx, lt, { x: 150, y: 860, w: 780, size: 38, delay: 1.0 });
    stamp(ctx, lt, { text: 'DISPARUE', cx: CX, cy: 1100, color: C.red, delay: 1.6, rot: -.12 }); },
  // 3 Clef et Clairic publiés
  lt => { logoTile(ctx, lt, { name: 'cloudflare', cx: CX, cy: 520, size: 190, delay: .2 });
    badge(ctx, lt, { text: 'Clef', cx: 340, cy: 800, color: C.blue, delay: .9, size: 34 });
    badge(ctx, lt, { text: 'Clairic', cx: 740, cy: 800, color: C.blue, delay: 1.3, size: 34 });
    textFx(ctx, lt, { style: 'letters', text: 'deux modèles publiés', x: CX, y: 960, size: 40, color: C.ink, delay: 1.7, hold: 1.2, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 4 ajustés à partir de Qwen
  lt => { flow(ctx, lt, { x: 130, y: 540, w: 230, h: 100, gap: 60, nodes: ['Qwen', 'ajustement', 'Clef'], delay: .2 });
    badge(ctx, lt, { text: 'modèles d\'un tiers', cx: 245, cy: 720, color: C.grey, delay: 1.1, size: 24 });
    highlightBox(ctx, lt, { x: 130, y: 520, w: 230, h: 140, color: C.amber, delay: 1.6 }); },
  // 5 classification, calcul sous les seuils
  lt => { checklist(ctx, lt, { x: 130, y: 520, items: ['classer des données', 'sorties structurées', 'calcul sous les seuils UE'], delay: .35, gap: 130 });
    tooltip(ctx, lt, { x: CX, y: 1050, text: 'selon la page de Cloudflare', delay: 1.8, color: C.grey, size: 26 }); },
  // 6 données du réseau → modèles de sécurité (wipe)
  lt => { network(ctx, lt, { cx: CX, cy: 620, r: 190, n: 7, delay: .1, alertAt: 1.4 });
    badge(ctx, lt, { text: 'menaces repérées', cx: 340, cy: 960, color: C.red, delay: 1.0 });
    badge(ctx, lt, { text: 'modèles de sécurité', cx: 740, cy: 960, color: C.blue, delay: 1.4 });
    arrow(ctx, lt, { x0: 340, y0: 1010, x1: 740, y1: 1010, bend: 40, color: C.blue, delay: 1.8 }); },
  // 7 Agent Lee : rien stocké, rien entraîné
  lt => { chat(ctx, lt, { x: 120, y: 440, w: 840, msgs: [{ text: 'Quelle règle WAF bloque ce trafic ?', me: true }, { text: 'Voici une règle…', me: false }], delay: .2 });
    toggle(ctx, lt, { cx: 810, cy: 880, at: 99, from: false, delay: .8 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'stocker tes requêtes', x: 150, y: 900, size: 38, color: C.ink, delay: .9, hold: 2.4, weight: 800, font: 'Inter Display' });
    toggle(ctx, lt, { cx: 810, cy: 1010, at: 99, from: false, delay: 1.3 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'entraîner un modèle', x: 150, y: 1030, size: 38, color: C.ink, delay: 1.4, hold: 2.0, weight: 800, font: 'Inter Display' }); },
  // 8 limite : données d'entraînement non précisées
  lt => { iconIn(ctx, lt, { name: 'question', cx: CX, cy: 520, size: 150, color: C.amber, delay: .1 });
    callout(ctx, lt, { x: 170, y: 660, w: 740, title: 'Limite', text: 'données d\'entraînement non précisées', color: C.amber, delay: .6 });
    textFx(ctx, lt, { style: 'tracking', text: 'à suivre', x: CX, y: 1250, size: 36, color: C.grey, delay: 2.2, hold: 1.0, weight: 700, align: 'center' });
    stamp(ctx, lt, { text: 'NON PRÉCISÉ', cx: CX, cy: 1050, color: C.amber, delay: 1.6, rot: -.12 }); }
];
