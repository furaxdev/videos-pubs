// Pourquoi un LLM hallucine (analyse d'OpenAI, sept. 2025) — une scène par phrase de spec.json (accroche + contenu).
// légende : pastille de couleur + texte + valeur
function legend(lt, x, y, col, s, v, d) { const q = ease.out(seg(lt, d, d + .4)); if (q <= 0) return; ctx.save(); ctx.globalAlpha *= q; ctx.translate((1 - q) * -20, 0); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y - 26, 30, 30, 8); ctx.fill();
  txt(ctx, s, x + 48, y, 32, C.ink, { weight: 700, ls: 0 }); txt(ctx, v, x + 420, y, 34, col, { font: 'JetBrains Mono', weight: 700, align: 'right', ls: 0 }); ctx.restore(); }
// case d'examen A/B/C/D, cochée ou non
function opt(lt, x, y, L, d, on) { const q = ease.out(seg(lt, d, d + .4)); if (q <= 0) return; ctx.save(); ctx.globalAlpha *= q; ctx.translate(0, (1 - q) * 20); const k = on ? ease.out(seg(lt, on, on + .3)) : 0;
  ctx.fillStyle = k > 0 ? C.blue : '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, 150, 120, 22); ctx.fill(); ctx.stroke(); txt(ctx, L, x + 75, y + 78, 54, k > 0 ? '#fff' : C.ink, { font: 'Inter Display', weight: 800, align: 'center', ls: 0 }); ctx.restore(); }
const BEATS = [
  // 0 accroche : une réponse sûre d'elle… et fausse
  lt => { chat(ctx, lt, { x: 150, y: 430, w: 780, delay: .1, msgs: [{ text: 'Sa date de naissance ?', me: true }, { text: 'Le 10 septembre.', me: false }] });
    strike(ctx, lt, { x: 178, y: 630, w: 250, size: 30, delay: 2.2 });
    logoTile(ctx, lt, { name: 'openai', cx: 800, cy: 900, size: 130, delay: 1.4 }); pulse(ctx, lt, { cx: 800, cy: 900, r: 90, color: C.red, delay: 2.0 });
    textFx(ctx, lt, { style: 'blurWords', text: 'avec aplomb', x: 160, y: 915, size: 44, color: C.red, delay: 1.6, hold: 2.0, weight: 800 }); },
  // 1 examen à choix multiples : deviner peut rapporter
  lt => { textFx(ctx, lt, { style: 'fade', text: 'Question 7', x: 150, y: 450, size: 34, color: C.grey, delay: .05, hold: 5.6, weight: 700 });
    ['A', 'B', 'C', 'D'].forEach((L, i) => opt(lt, 150 + i * 205, 500, L, .2 + i * .08, L === 'C' ? 1.3 : 0));
    iconIn(ctx, lt, { name: 'check', cx: 200, cy: 800, size: 64, color: C.green, delay: 1.7 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'deviner : peut rapporter 1 point', x: 260, y: 815, size: 36, color: C.ink, delay: 1.8, hold: 3.4, weight: 700 });
    iconIn(ctx, lt, { name: 'minus', cx: 200, cy: 930, size: 64, color: C.grey, delay: 3.2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'ne rien répondre : 0', x: 260, y: 945, size: 36, color: C.grey, delay: 3.3, hold: 2.0, weight: 700 }); },
  // 2 les tests ne comptent que les bonnes réponses
  lt => { kanban(ctx, lt, { x: 130, y: 460, colW: 260, delay: .1, cols: [{ title: 'juste', cards: ['+ 1 point'] }, { title: 'faux', cards: ['0 point'] }, { title: 'abstention', cards: ['0 point'] }] });
    textFx(ctx, lt, { style: 'letters', text: 'seules les bonnes réponses comptent', x: 150, y: 860, size: 38, color: C.ink, delay: 1.4, hold: 2.2, weight: 800 }); },
  // 3 au classement, celui qui devine passe devant
  lt => { podium(ctx, lt, { cx: CX, y: 1000, w: 230, delay: .2, items: [{ label: 'celui qui devine' }, { label: 'le prudent' }] });
    bot(ctx, CX, 560, 110, '#fff', lt, .9); bot(ctx, CX - 242, 700, 110, '#fff', lt, 1.1);
    circle(ctx, lt, { cx: CX, cy: 555, rx: 100, ry: 90, color: C.red, delay: 1.8 }); },
  // 4 anniversaire : 1 chance sur 365
  lt => { calendar(ctx, lt, { x: 150, y: 450, month: 'SEPT', day: 10, w: 260, color: C.amber, delay: .1 });
    heatGrid(ctx, lt, { x: 470, y: 450, cols: 8, rows: 5, cell: 48, color: C.amber, delay: .5, seed: 4 });
    textFx(ctx, lt, { style: 'tracking', text: '1 chance sur', x: 150, y: 900, size: 46, color: C.ink, delay: 1.5, hold: 3.0, weight: 800 });
    counter(ctx, lt, { to: 365, x: 480, y: 906, size: 70, color: C.amber, delay: 1.9, dur: 1.2 }); },
  // 5 o4-mini : 75 % d'erreurs, 1 % d'abstention
  lt => { logoTile(ctx, lt, { name: 'openai', cx: 250, cy: 500, size: 120, delay: .05 });
    textFx(ctx, lt, { style: 'fade', text: 'o4-mini (ancien)', x: 350, y: 512, size: 40, color: C.ink, delay: .3, hold: 6.5, weight: 800 });
    bars(ctx, lt, { x: 150, y: 660, w: 780, gap: 110, delay: .8, max: 100, items: [{ label: 'erreurs', value: 75, color: C.red, fmt: v => Math.round(v) + ' %' }, { label: 'bonnes réponses', value: 24, color: C.blue, fmt: v => Math.round(v) + ' %' }, { label: 'abstentions', value: 1, color: C.grey, fmt: v => Math.round(v) + ' %' }] });
    textFx(ctx, lt, { style: 'fade', text: 'test SimpleQA, cité par OpenAI', x: 150, y: 1060, size: 28, color: C.grey, delay: 1.6, hold: 5.0, weight: 600 }); },
  // 6 modèle plus récent : 52 % d'abstentions, 26 % d'erreurs
  lt => { donut(ctx, lt, { cx: 300, cy: 700, r: 140, lw: 50, delay: .2, parts: [{ v: 52, color: C.green }, { v: 26, color: C.red }, { v: 22, color: C.blue }] });
    textFx(ctx, lt, { style: 'focus', text: 'plus récent', x: 300, y: 714, size: 34, color: C.ink, delay: .6, hold: 3.6, weight: 800, align: 'center' });
    legend(lt, 500, 620, C.green, 'abstentions', '52 %', .9); legend(lt, 500, 720, C.red, 'erreurs', '26 %', 1.6); legend(lt, 500, 820, C.blue, 'justes', '22 %', 2.3); },
  // 7 la solution : pénaliser l'erreur plus que « je ne sais pas »
  lt => { const rows = [['check', C.green, 'juste', '+ 1', .2], ['question', C.amber, '« je ne sais pas »', '0', .6], ['cross', C.red, 'erreur sûre d\u2019elle', '− 1', 1.0]];
    rows.forEach(([ic, col, s, v, d], i) => { iconIn(ctx, lt, { name: ic, cx: 200, cy: 520 + i * 140, size: 72, color: col, delay: d });
      textFx(ctx, lt, { style: 'slideLeft', text: s, x: 270, y: 535 + i * 140, size: 38, color: C.ink, delay: d + .1, hold: 4.2 - d, weight: 700 });
      textFx(ctx, lt, { style: 'blur', text: v, x: 920, y: 535 + i * 140, size: 44, color: col, delay: d + .3, hold: 4.0 - d, weight: 800, align: 'right', font: 'JetBrains Mono' }); });
    badge(ctx, lt, { text: 'exemple de notation', cx: CX, cy: 990, color: C.grey, delay: 1.8 }); },
  // 8 limite : un peu moins de bonnes réponses
  lt => { progressBar(ctx, lt, { x: 150, y: 560, w: 780, value: .24, color: C.blue, label: 'o4-mini · bonnes réponses', delay: .1 });
    progressBar(ctx, lt, { x: 150, y: 740, w: 780, value: .22, color: C.amber, label: 'plus récent · bonnes réponses', delay: .6 });
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 950, size: 90, color: C.amber, delay: 1.3 }); },
  // 9 un défi de fond pour tous les grands modèles
  lt => { logoTile(ctx, lt, { name: 'openai', cx: 270, cy: 560, size: 130, delay: .1 });
    logoTile(ctx, lt, { name: 'anthropic', cx: 450, cy: 560, size: 130, delay: .25 });
    logoTile(ctx, lt, { name: 'googlegemini', cx: 630, cy: 560, size: 130, delay: .4 });
    logoTile(ctx, lt, { name: 'meta', cx: 810, cy: 560, size: 130, delay: .55 });
    orbit(ctx, lt, { cx: CX, cy: 840, r: 80, n: 3, color: C.amber, delay: .8 });
    textFx(ctx, lt, { style: 'tracking', text: 'un défi de fond', x: CX, y: 1040, size: 48, color: C.ink, delay: 1.0, hold: 3.2, weight: 800, align: 'center' }); }
];
