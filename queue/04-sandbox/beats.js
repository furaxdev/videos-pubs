const LOGOS = ['openai', 'docker'];
// boîte pointillée « bac à sable »
function sandBox(ctx, t, { x, y, w, h, delay = 0, color = C.green }) { const q = ease.out(seg(t, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.setLineDash([22, 16]); ctx.beginPath(); ctx.roundRect(x, y + (1 - q) * 20, w, h, 30); ctx.stroke(); ctx.restore(); }
const BEATS = [
  // 0 intro : bot dans un bac à sable
  lt => { sandBox(ctx, lt, { x: 270, y: 430, w: 540, h: 380, delay: .1 }); bot(ctx, CX, 620, 150, '#fff', lt, .5);
    iconIn(ctx, lt, { name: 'shieldcheck', cx: CX, cy: 940, size: 100, color: C.green, delay: 1.2 });
    textFx(ctx, lt, { style: 'blur', text: 'bac à sable', x: CX, y: 1080, size: 46, color: C.green, delay: 1.6, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 dans sa petite zone
  lt => { sandBox(ctx, lt, { x: 130, y: 430, w: 820, h: 420, delay: .1 });
    fileTree(ctx, lt, { x: 180, y: 540, gap: 70, size: 36, items: [{ name: 'zone/', dir: 1 }, { name: 'resultat.txt', depth: 1 }, { name: 'script.py', depth: 1 }], delay: .5 });
    codeBlock(ctx, lt, { x: 620, y: 560, w: 290, size: 28, gap: 60, lines: [[['$ ', '#ffb020'], ['python', '#e6ebff']]], delay: 1.2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'seulement ici', x: CX, y: 1000, size: 44, color: C.ink, delay: 1.8, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 2 code inconnu ou agent
  lt => { logoTile(ctx, lt, { name: 'docker', cx: 330, cy: 560, size: 150, delay: .2, label: 'Conteneur' });
    iconIn(ctx, lt, { name: 'code', cx: 750, cy: 540, size: 130, color: C.blue, delay: .6 });
    textFx(ctx, lt, { style: 'fade', text: 'code inconnu', x: 750, y: 690, size: 32, color: C.grey, delay: .9, hold: 3, weight: 700, align: 'center' });
    bot(ctx, CX, 930, 120, C.mist, lt, 1.4); textFx(ctx, lt, { style: 'tracking', text: 'agent IA à surveiller', x: CX, y: 1090, size: 38, color: C.ink, delay: 1.8, hold: 1.8, weight: 800, align: 'center' }); },
  // 3 règles
  lt => { table(ctx, lt, { x: 120, y: 470, cols: ['Règle', 'Réglage'], rows: [['Dossiers visibles', 'un seul'], ['Réseau', 'coupé ou filtré'], ['Mémoire', 'plafonnée']], colW: 420, rowH: 100, delay: .2 });
    badge(ctx, lt, { text: 'les murs', cx: CX, cy: 960, color: C.amber, delay: 2.0 }); },
  // 4 une faille
  lt => { network(ctx, lt, { cx: CX, cy: 650, r: 190, n: 7, delay: .2, alertAt: 1.6 });
    stamp(ctx, lt, { text: 'FAILLE', cx: 800, cy: 960, color: C.red, delay: 2.2, size: 44 });
    textFx(ctx, lt, { style: 'wipe', text: 'le programme sort', x: CX, y: 1110, size: 42, color: C.red, delay: 2.6, hold: 1.2, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 5 OpenAI
  lt => { logoTile(ctx, lt, { name: 'openai', cx: CX, cy: 560, size: 170, state: 'alert', delay: .2, label: 'Tests de sécurité' });
    callout(ctx, lt, { x: 130, y: 800, w: 820, title: 'Selon OpenAI', text: 'contrôles contournés pendant les évaluations', color: C.red, size: 30, delay: 1.2 }); },
  // 6 conclusion
  lt => { checklist(ctx, lt, { x: 150, y: 470, items: ['Isoler', 'Limiter ce qu\'on y met', 'Surveiller ce qui en sort'], gap: 120, delay: .3 });
    toggle(ctx, lt, { cx: CX, cy: 960, at: 1.6, from: false, delay: .8, color: C.green });
    textFx(ctx, lt, { style: 'letters', text: 'sandbox actif', x: CX, y: 1080, size: 40, color: C.green, delay: 1.8, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' }); }
];
