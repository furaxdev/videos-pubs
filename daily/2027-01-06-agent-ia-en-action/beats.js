// Comment fonctionne un agent IA — une scène par phrase de spec.json (accroche + contenu).
const PH = [['search', 'observe', C.blue], ['bulb', 'réfléchit', C.amber], ['bolt', 'agit', C.green]];
// pastilles des 3 étapes, l'étape k en couleur (les autres en gris)
function phases(lt, k, y = 420) { PH.forEach(([ic, s, col], i) => { const q = ease.out(seg(lt, .05 + i * .06, .5 + i * .06)); if (q <= 0) return; const on = i === k, x = 150 + i * 270; ctx.save(); ctx.globalAlpha = clamp(q * 2) * (on ? 1 : .45); ctx.translate(0, (1 - q) * 20);
  ctx.fillStyle = on ? col : C.mist; ctx.beginPath(); ctx.roundRect(x, y - 44, 240, 76, 38); ctx.fill(); icon3(ctx, ic, x + 50, y - 6, 40, on ? '#fff' : C.grey); txt(ctx, s, x + 86, y + 6, 30, on ? '#fff' : C.grey, { weight: 800, ls: 0 }); ctx.restore(); }); }
// terminal : commande tapée puis lignes de sortie
function term(lt, { y = 560, h = 300, out = [], delay = .1, at = 1.0 }) { windowBox(ctx, lt, { x: 130, y, w: 820, h, title: 'terminal', delay, draw: (xx, yy) => {
  typing(ctx, lt, { text: 'pytest', prompt: '$ ', x: xx + 40, y: yy + 70, size: 36, delay: delay + .4, last: false });
  out.forEach(([s, col], i) => { const q = ease.out(seg(lt, at + i * .35, at + i * .35 + .3)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; txt(ctx, s, xx + 40, yy + 136 + i * 60, 32, col, { font: 'JetBrains Mono', weight: 700, ls: 0 }); ctx.restore(); }); } }); }
// boucle à 3 nœuds : un point fait le tour, l'étape active s'allume
function loop3(lt, { cx = CX, cy = 700, r = 230, delay = .1 }) { const q = ease.out(seg(lt, delay, delay + .6)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2);
  const ang = i => -Math.PI / 2 + i * 2 * Math.PI / 3, p = ease.inout(seg(lt, delay + .3, delay + 1.3));
  ctx.strokeStyle = C.mist; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = C.blue; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + p * 2 * Math.PI); ctx.stroke();
  const run = Math.max(0, lt - delay - 1.3), a = -Math.PI / 2 + run * 2.1, act = Math.floor(((a + Math.PI / 2) / (2 * Math.PI / 3)) + .5) % 3;
  if (p >= 1) { ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 16, 0, 7); ctx.fill(); }
  PH.forEach(([ic, s, col], i) => { const k = ease.out(seg(lt, delay + .4 + i * .35, delay + .8 + i * .35)); if (k <= 0) return; const x = cx + Math.cos(ang(i)) * r, y = cy + Math.sin(ang(i)) * r, on = p >= 1 && act === i; ctx.save(); ctx.globalAlpha = clamp(q * 2) * k;
    ctx.fillStyle = on ? col : '#fff'; ctx.strokeStyle = on ? col : C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 70, 0, 7); ctx.fill(); ctx.stroke(); icon3(ctx, ic, x, y, 60, on ? '#fff' : col);
    txt(ctx, s, x, y + (i === 0 ? -96 : 118), 34, C.ink, { weight: 800, align: 'center', ls: 0 }); ctx.restore(); });
  ctx.restore(); }
const BEATS = [
  // 0 accroche : un test qui plante, l'agent arrive
  lt => { term(lt, { y: 430, h: 280, out: [['FAILED test_total', C.red], ['1 failed', C.red]], at: 1.0 });
    logoTile(ctx, lt, { name: 'python', cx: 780, cy: 960, size: 120, delay: .6 });
    bot(ctx, 330, 960, 170, '#fff', lt, 1.9);
    textFx(ctx, lt, { style: 'slideDown', text: 'répare ce test', x: CX, y: 1150, size: 40, color: C.ink, delay: 2.3, hold: 1.2, weight: 800, align: 'center' }); },
  // 1 trois étapes en boucle
  lt => { loop3(lt, { cx: CX, cy: 730, r: 240, delay: .1 }); bot(ctx, CX, 730, 110, '#fff', lt, .3); },
  // 2 observe : il lance les tests, lit l'erreur
  lt => { phases(lt, 0); term(lt, { y: 540, h: 330, out: [['FAILED test_total', C.red], ['assert 90 == 100', C.ink]], at: 1.0 });
    scan(ctx, lt, { x: 150, y: 605, w: 790, h: 250, color: C.blue, delay: 1.6, cycle: 1.4 });
    textFx(ctx, lt, { style: 'letters', text: 'il lit l\u2019erreur', x: CX, y: 1010, size: 42, color: C.ink, delay: 1.9, hold: 1.2, weight: 800, align: 'center' }); },
  // 3 réfléchit : la fonction total
  lt => { phases(lt, 1);
    codeBlock(ctx, lt, { x: 150, y: 540, w: 780, size: 34, gap: 64, delay: .2, lines: [[['def ', '#8fb0ff'], ['total', '#ffd37a'], ['(prix):', '#e6ebff']], [['    return ', '#8fb0ff'], ['sum(prix) - 10', '#ff8a96']]] });
    circle(ctx, lt, { cx: 556, cy: 647, rx: 190, ry: 46, color: C.amber, delay: 1.2 });
    typingDots(ctx, lt, { cx: 220, cy: 860, delay: .6, color: C.amber });
    textFx(ctx, lt, { style: 'slideLeft', text: 'sûrement ici', x: 340, y: 875, size: 40, color: C.ink, delay: 1.5, hold: 1.4, weight: 800 }); },
  // 4 agit : il modifie le fichier
  lt => { phases(lt, 2); diff(ctx, lt, { x: 130, y: 530, w: 820, delay: .2, lines: [{ k: ' ', s: 'def total(prix):' }, { k: '-', s: '    return sum(prix) - 10' }, { k: '+', s: '    return sum(prix)' }] });
    iconIn(ctx, lt, { name: 'pen', cx: 200, cy: 930, size: 76, color: C.green, delay: 1.5 });
    badge(ctx, lt, { text: 'outil d\u2019édition', cx: 420, cy: 930, color: C.green, delay: 1.7 }); },
  // 5 deuxième tour : tout passe
  lt => { badge(ctx, lt, { text: '2e tour', cx: CX, cy: 440, color: C.blue, delay: .05 });
    term(lt, { y: 520, h: 280, out: [['1 passed', C.green]], at: 1.1 });
    stamp(ctx, lt, { text: 'RÉUSSI', cx: 700, cy: 960, color: C.green, delay: 2.0 });
    bot(ctx, 330, 970, 130, '#fff', lt, 1.4); },
  // 6 ReAct (2022) : réflexion → action → observation
  lt => { lowerThird(ctx, lt, { x: 130, y: 420, text: 'ReAct (2022)', sub: 'papier de recherche, Princeton et Google', delay: .1 });
    logoTile(ctx, lt, { name: 'google', cx: 850, cy: 470, size: 120, delay: .5 });
    flow(ctx, lt, { x: 135, y: 680, w: 240, h: 96, gap: 50, delay: 1.2, nodes: ['réflexion', 'action', 'observation'] });
    arrow(ctx, lt, { x0: 835, y0: 800, x1: 255, y1: 800, bend: -150, color: C.blue, delay: 2.6 });
    textFx(ctx, lt, { style: 'blurWords', text: 'on alterne', x: 440, y: 1080, size: 44, color: C.ink, delay: 3.2, hold: 1.4, weight: 800 }); },
  // 7 Anthropic : des outils en boucle
  lt => { logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 500, size: 150, delay: .1 });
    quote(ctx, lt, { x: 150, y: 640, w: 780, size: 38, delay: .7, text: 'un modèle qui utilise des outils en boucle, guidé par ce que son environnement lui renvoie', author: 'Anthropic (traduit)' }); },
  // 8 condition d'arrêt
  lt => { ring(ctx, lt, { cx: CX, cy: 640, r: 150, value: 1, color: C.amber, delay: .2, label: 'max' });
    textFx(ctx, lt, { style: 'tracking', text: 'condition d\u2019arrêt', x: CX, y: 920, size: 50, color: C.ink, delay: .9, hold: 2.6, weight: 800, align: 'center' });
    counter(ctx, lt, { to: 10, x: 470, y: 1060, size: 64, color: C.amber, delay: 1.7, dur: 1.2 });
    textFx(ctx, lt, { style: 'fade', text: 'tours, par exemple', x: 560, y: 1052, size: 34, color: C.grey, delay: 2.1, hold: 1.8, weight: 700 }); },
  // 9 limite : coût et erreurs qui s'accumulent
  lt => { sparkline(ctx, lt, { x: 170, y: 480, w: 740, h: 260, color: C.red, delay: .2, data: [1, 1.3, 1.9, 2.4, 3.3, 4.1, 5.4, 6.8] });
    iconIn(ctx, lt, { name: 'coin', cx: 220, cy: 860, size: 80, color: C.amber, delay: 1.2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'plus cher', x: 290, y: 875, size: 40, color: C.ink, delay: 1.35, hold: 2.4, weight: 800 });
    iconIn(ctx, lt, { name: 'warning', cx: 220, cy: 1000, size: 80, color: C.red, delay: 2.2 });
    textFx(ctx, lt, { style: 'focus', text: 'erreurs qui s\u2019accumulent', x: 290, y: 1015, size: 40, color: C.ink, delay: 2.35, hold: 1.6, weight: 800 }); },
  // 10 bac à sable + garde-fous
  lt => { highlightBox(ctx, lt, { x: 200, y: 430, w: 680, h: 360, color: C.green, delay: .1 });
    textFx(ctx, lt, { style: 'fade', text: 'bac à sable', x: 230, y: 480, size: 28, color: C.green, delay: .6, hold: 3.2, weight: 800 });
    bot(ctx, CX, 640, 150, '#fff', lt, .5);
    checklist(ctx, lt, { x: 250, y: 920, gap: 96, delay: 1.3, items: ['tester à part', 'poser des garde-fous'] }); }
];
