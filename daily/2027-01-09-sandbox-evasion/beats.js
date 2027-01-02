// Sandbox : c'est quoi, comment un agent en sort — une scène par phrase de spec.json (accroche + contenu).
// bac à sable : cadre pointillé vert (rouge + brèche si crack > 0), étiquette en haut à gauche
function sandbox(lt, { x, y, w, h, delay = 0, crack = 0, label = 'bac à sable' }) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; const k = crack ? ease.out(seg(lt, crack, crack + .4)) : 0; ctx.save(); ctx.globalAlpha *= clamp(q * 2);
  ctx.strokeStyle = k > 0 ? C.red : C.green; ctx.lineWidth = 6; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -lt * 20; ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.stroke(); ctx.setLineDash([]);
  if (k > 0) { ctx.fillStyle = '#fff'; ctx.fillRect(x + w - 10, y + h * .35, 20, h * .3 * k); ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + w - 18, y + h * .35); ctx.lineTo(x + w + 14, y + h * .42); ctx.lineTo(x + w - 10, y + h * .5); ctx.lineTo(x + w + 16, y + h * .6); ctx.stroke(); }
  txt(ctx, label, x + 28, y - 18, 28, k > 0 ? C.red : C.green, { weight: 800, ls: 0 }); ctx.restore(); }
// pastilles qui apparaissent en grille
function pills(lt, items, { x, y, cols = 2, w = 380, h = 70, gx = 20, gy = 20, delay = 0, color = C.amber }) { items.forEach((s, i) => { const q = ease.out(seg(lt, delay + i * .18, delay + i * .18 + .35)); if (q <= 0) return; const xx = x + (i % cols) * (w + gx), yy = y + Math.floor(i / cols) * (h + gy); ctx.save(); ctx.globalAlpha *= q; ctx.translate(0, (1 - q) * 16);
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(xx, yy, w, h, 18); ctx.fill(); txt(ctx, s, xx + w / 2, yy + h / 2 + 10, 28, '#fff', { font: 'JetBrains Mono', weight: 700, align: 'center', ls: 0 }); ctx.restore(); }); }
const BEATS = [
  // 0 accroche : l'agent dans son bac à sable… qui trouve une brèche
  lt => { sandbox(lt, { x: 180, y: 470, w: 560, h: 480, delay: .05, crack: 2.2 });
    const mv = ease.inout(seg(lt, 1.0, 2.0)), gone = seg(lt, 2.6, 2.85), back = ease.out(seg(lt, 2.95, 3.4)); ctx.save(); if (back <= 0) { ctx.globalAlpha *= 1 - gone; bot(ctx, 420 + mv * 160, 710, 150, '#fff', lt, .3); } else { ctx.globalAlpha *= back; bot(ctx, 860, 740, 130, '#FFE3E6', lt, .3); } ctx.restore();
    iconIn(ctx, lt, { name: 'question', cx: 860, cy: 520, size: 80, color: C.red, delay: 1.6 }); },
  // 1 définition : des limites imposées par le système
  lt => { sandbox(lt, { x: 150, y: 460, w: 780, h: 250, delay: .05 }); bot(ctx, 300, 590, 120, '#fff', lt, .2);
    textFx(ctx, lt, { style: 'fade', text: 'limites posées par ton système', x: 400, y: 605, size: 32, color: C.ink, delay: .5, hold: 5.6, weight: 700 });
    callout(ctx, lt, { x: 150, y: 790, w: 780, title: 'écriture', text: 'seulement dans certains dossiers', color: C.green, delay: 1.6, size: 30 });
    callout(ctx, lt, { x: 150, y: 960, w: 780, title: 'réseau', text: 'seulement les serveurs autorisés', color: C.blue, delay: 3.0, size: 30 }); },
  // 2 faille du noyau partagé
  lt => { ['conteneur', 'conteneur', 'conteneur'].forEach((s, i) => tile(ctx, lt, { x: 160 + i * 270, y: 480, s: 220, i, delay: .1, inner: (cx, cy) => txt(ctx, s, cx, cy + 10, 28, C.ink, { weight: 700, align: 'center', ls: 0 }) }));
    { const q = ease.out(seg(lt, .8, 1.3)), r = ease.out(seg(lt, 2.2, 2.6)); if (q > 0) { ctx.save(); ctx.globalAlpha *= q; ctx.fillStyle = r > 0 ? C.red : C.ink; ctx.beginPath(); ctx.roundRect(160, 760, 760, 110, 24); ctx.fill(); txt(ctx, 'noyau de la machine', CX, 828, 36, '#fff', { weight: 800, align: 'center', ls: 0 }); ctx.restore(); } }
    logoTile(ctx, lt, { name: 'linux', cx: CX, cy: 1040, size: 120, delay: 1.2 });
    shieldCheck(ctx, lt, { cx: 820, cy: 1040, size: 120, state: 'ko', delay: 2.6 }); },
  // 3 runc 2019 : root sur la machine hôte
  lt => { lowerThird(ctx, lt, { x: 130, y: 420, text: 'CVE-2019-5736', sub: 'runc, avant Docker 18.09.2', color: C.red, delay: .1 });
    logoTile(ctx, lt, { name: 'docker', cx: 850, cy: 470, size: 120, delay: .4 });
    windowBox(ctx, lt, { x: 130, y: 620, w: 820, h: 240, title: 'machine hôte', delay: .8, draw: (xx, yy) => { typing(ctx, lt, { text: 'whoami', prompt: '# ', x: xx + 40, y: yy + 72, size: 36, delay: 1.4, last: false });
      const q = ease.out(seg(lt, 2.2, 2.5)); if (q > 0) { ctx.save(); ctx.globalAlpha *= q; txt(ctx, 'root', xx + 40, yy + 138, 36, C.red, { font: 'JetBrains Mono', weight: 700, ls: 0 }); ctx.restore(); } } });
    stamp(ctx, lt, { text: 'ROOT', cx: 720, cy: 1010, color: C.red, delay: 2.8 }); },
  // 4 socket Docker exposé = root complet (OWASP)
  lt => { logoTile(ctx, lt, { name: 'owasp', cx: 230, cy: 490, size: 120, delay: .05 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'règle n° 1', x: 350, y: 505, size: 40, color: C.ink, delay: .3, hold: 5.4, weight: 800 });
    codeBlock(ctx, lt, { x: 130, y: 610, w: 820, size: 28, gap: 50, delay: .8, lines: [[['docker run ', '#8fb0ff'], ['-v', '#ffd37a']], [['  /var/run/docker.sock', '#ff8a96']], [['  :/var/run/docker.sock', '#ff8a96']]] });
    callout(ctx, lt, { x: 130, y: 900, w: 820, text: '= accès root complet à la machine', color: C.red, delay: 2.4, size: 32 }); },
  // 5 mode privilégié : toutes les capacités du noyau
  lt => { codeBlock(ctx, lt, { x: 130, y: 450, w: 820, size: 32, gap: 56, delay: .05, lines: [[['docker run ', '#8fb0ff'], ['--privileged', '#ffd37a'], [' image', '#e6ebff']]] });
    pills(lt, ['CAP_SYS_ADMIN', 'CAP_SYS_MODULE', 'CAP_NET_ADMIN', 'CAP_SYS_PTRACE', 'CAP_SYS_RAWIO', '…'], { x: 130, y: 640, cols: 2, w: 400, delay: .8 });
    textFx(ctx, lt, { style: 'blurWords', text: 'toutes les capacités', x: 130, y: 1010, size: 40, color: C.ink, delay: 2.2, hold: 1.6, weight: 700 }); },
  // 6 convaincre l'agent : « pas une frontière de sécurité »
  lt => { logoTile(ctx, lt, { name: 'anthropic', cx: 230, cy: 470, size: 120, delay: .05 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'Claude Code', x: 320, y: 485, size: 40, color: C.ink, delay: .3, hold: 5.6, weight: 800 });
    quote(ctx, lt, { x: 150, y: 640, w: 780, size: 38, delay: .8, text: 'Le bac à sable de Bash n\u2019est pas une frontière de sécurité.', author: 'doc de Claude Code (traduit)' }); },
  // 7 un dépôt piégé → commande relancée hors du bac à sable
  lt => { sandbox(lt, { x: 150, y: 460, w: 470, h: 470, delay: .05, crack: 2.0 });
    fileTree(ctx, lt, { x: 190, y: 540, gap: 60, size: 30, delay: .3, items: [{ name: 'depot-piege/', dir: 1 }, { name: 'README.md', depth: 1 }, { name: 'install.sh', depth: 1 }] });
    arrow(ctx, lt, { x0: 470, y0: 960, x1: 800, y1: 960, bend: -70, color: C.red, delay: 1.5 }); const gone = seg(lt, 2.2, 2.45), back = ease.out(seg(lt, 2.55, 3.0)); ctx.save(); if (back <= 0) { ctx.globalAlpha *= 1 - gone; bot(ctx, 380, 820, 120, '#fff', lt, .9); } else { ctx.globalAlpha *= back; bot(ctx, 800, 820, 120, '#FFE3E6', lt, 0); } ctx.restore();
    textFx(ctx, lt, { style: 'focus', text: 'hors du bac à sable', x: 620, y: 1060, size: 38, color: C.red, delay: 2.9, hold: 1.0, weight: 800, align: 'center' }); },
  // 8 isoler plus fort : machine virtuelle ou gVisor
  lt => { flow(ctx, lt, { x: 135, y: 470, w: 240, h: 96, gap: 50, delay: .1, color: C.green, nodes: ['programme', 'appels système', 'gVisor'] });
    shieldCheck(ctx, lt, { cx: 330, cy: 820, size: 180, state: 'ok', delay: 1.4 });
    iconIn(ctx, lt, { name: 'server', cx: 700, cy: 790, size: 110, color: C.blue, delay: 1.8 });
    badge(ctx, lt, { text: 'machine virtuelle', cx: 700, cy: 900, color: C.blue, delay: 2.0 }); },
  // 9 limite : compatibilité et lenteur
  lt => { iconIn(ctx, lt, { name: 'layers', cx: 210, cy: 540, size: 90, color: C.amber, delay: .1 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'moins compatible', x: 290, y: 556, size: 42, color: C.ink, delay: .25, hold: 5.6, weight: 800 });
    iconIn(ctx, lt, { name: 'hourglass', cx: 210, cy: 700, size: 90, color: C.amber, delay: 1.5 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'appels système plus lents', x: 290, y: 716, size: 42, color: C.ink, delay: 1.65, hold: 4.2, weight: 800 });
    badge(ctx, lt, { text: 'selon gVisor', cx: CX, cy: 880, color: C.amber, delay: 2.4 }); }
];
