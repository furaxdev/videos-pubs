const LOGOS = ['anthropic', 'openai'];
// flèche en U sous une rangée de boîtes : de xa vers xb, trait qui se dessine puis pointe
function uArrow(ctx, t, { xa, xb, y0, y1, delay = 0, color = C.blue, lw = 7 }) { const p = ease.inout(seg(t, delay, delay + .9)); if (p <= 0) return; const L1 = y1 - y0, L2 = xa - xb, tot = 2 * L1 + L2; let d = p * tot; ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(xa, y0);
  const pts = [[xa, y1, L1], [xb, y1, L2], [xb, y0 + 14, L1 - 14]]; let cx = xa, cy = y0; for (const [px, py, l] of pts) { const k = Math.min(1, d / l); ctx.lineTo(cx + (px - cx) * k, cy + (py - cy) * k); if (d < l) break; d -= l; cx = px; cy = py; } ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.moveTo(xb, y0 + 2); ctx.lineTo(xb - 20, y0 + 34); ctx.lineTo(xb + 20, y0 + 34); ctx.closePath(); ctx.fill(); } ctx.restore(); }
const BEATS = [
  // 0 intro : un bot au centre d'une orbite
  lt => { orbit(ctx, lt, { cx: CX, cy: 620, r: 210, n: 3, delay: .2 }); bot(ctx, CX, 620, 150, '#fff', lt, .1);
    textFx(ctx, lt, { style: 'blur', text: 'observe · réfléchit · agit', x: CX, y: 960, size: 40, color: C.ink, delay: 1.0, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'une boucle', cx: CX, cy: 1040, color: C.blue, delay: 1.6, size: 30 }); },
  // 1 observe
  lt => { fileTree(ctx, lt, { x: 220, y: 480, gap: 74, size: 40, items: [{ name: 'projet/', dir: 1 }, { name: 'main.py', depth: 1 }, { name: 'tests/', dir: 1 }, { name: 'test_main.py', depth: 1 }], delay: .3 });
    scan(ctx, lt, { x: 170, y: 410, w: 740, h: 330, color: C.blue, delay: 1.0, cycle: 1.4 });
    iconIn(ctx, lt, { name: 'search', cx: CX, cy: 880, size: 100, color: C.blue, delay: 1.4 });
    badge(ctx, lt, { text: 'observe', cx: CX, cy: 1020, color: C.blue, delay: 1.7 }); },
  // 2 réfléchit
  lt => { spinner(ctx, lt, { cx: CX, cy: 520, r: 70, color: C.amber, delay: .05 });
    codeBlock(ctx, lt, { x: 150, y: 680, w: 780, size: 36, gap: 66, lines: [[['choix : ', '#8fb0ff'], ['ouvrir main.py', '#e6ebff']], [['ou : ', '#8fb0ff'], ['lancer les tests', '#e6ebff']]], delay: .3 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'quelle action ensuite ?', x: CX, y: 1000, size: 44, color: C.ink, delay: 1.2, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' });
    pulse(ctx, lt, { cx: CX, cy: 520, r: 110, color: C.amber, delay: .6 }); },
  // 3 agit
  lt => { codeBlock(ctx, lt, { x: 150, y: 460, w: 780, lines: [[['$ ', '#ffb020'], ['pytest', '#e6ebff']], [['2 tests échoués', '#ff6b7a']]], delay: .2 });
    iconIn(ctx, lt, { name: 'terminal', cx: CX, cy: 780, size: 100, color: C.green, delay: 1.0 });
    logoTile(ctx, lt, { name: 'anthropic', cx: 330, cy: 940, size: 130, delay: 1.3, label: 'Claude Code' });
    logoTile(ctx, lt, { name: 'openai', cx: 750, cy: 940, size: 130, delay: 1.5, label: 'Codex' });
    textFx(ctx, lt, { style: 'tracking', text: 'des outils réels', x: CX, y: 1200, size: 40, color: C.green, delay: 1.9, hold: 1.6, weight: 800, align: 'center' }); },
  // 4 le résultat revient
  lt => { flow(ctx, lt, { x: 120, y: 520, nodes: ['Observe', 'Réfléchit', 'Agit'], w: 220, gap: 90, delay: .2 });
    uArrow(ctx, lt, { xa: 830, xb: 230, y0: 630, y1: 780, delay: 1.5 });
    textFx(ctx, lt, { style: 'wipe', text: 'le résultat revient', x: CX, y: 960, size: 44, color: C.blue, delay: 2.0, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 5 jusqu'à la fin ou une limite
  lt => { progressBar(ctx, lt, { x: 170, y: 520, w: 740, value: .85, color: C.green, label: 'Tâche', delay: .2 });
    progressBar(ctx, lt, { x: 170, y: 700, w: 740, value: .6, color: C.amber, label: 'Étapes autorisées', delay: .6 });
    textFx(ctx, lt, { style: 'letters', text: 'fini, ou limite atteinte', x: CX, y: 940, size: 40, color: C.ink, delay: 1.5, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' });
    stamp(ctx, lt, { text: 'LIMITE', cx: 820, cy: 1080, color: C.amber, delay: 2.4, size: 40 }); },
  // 6 les outils touchent la machine
  lt => { flow(ctx, lt, { x: 120, y: 500, nodes: ['Modèle', 'Outils', 'Ta machine'], w: 220, gap: 90, delay: .2 });
    highlightBox(ctx, lt, { x: 410, y: 480, w: 260, h: 130, color: C.amber, delay: 1.6 });
    textFx(ctx, lt, { style: 'focus', text: 'les outils agissent', x: CX, y: 800, size: 44, color: C.amber, delay: 2.0, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 7 droits limités + humain
  lt => { shieldCheck(ctx, lt, { cx: CX, cy: 560, size: 230, state: 'ok', delay: .2 });
    toggle(ctx, lt, { cx: CX, cy: 800, at: 1.4, from: false, delay: .8, color: C.green });
    badge(ctx, lt, { text: 'validation humaine', cx: CX, cy: 940, color: C.green, delay: 1.8 }); }
];
