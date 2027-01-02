// Sandbox : c'est quoi, et comment un agent en sort — voix Fish « Unique » (modèle gratuit), sous-titres = voix. Généré par identite/queue/evergreen.py (ne pas éditer : éditer beats.js / spec.json).
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 64.21;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 3.71, "Un agent IA tourne dans un bac à sable. Alors, comment est-ce qu'il peut en sortir ?", C.red],
  [3.71, 6.67, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [6.67, 10.82, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [10.82, 16.85, "Un bac à sable, c'est un ensemble de limites que ton système impose à un programme : où il peut écrire, et quels serveurs il peut joindre.", C.blue],
  [16.85, 23.12, "Première sortie : une faille. Les conteneurs Linux partagent le noyau de la machine, donc une faille du noyau peut tout exposer.", C.red],
  [23.12, 29.54, "En 2019, une faille de runc, utilisé par Docker, permettait d'écraser un programme de la machine hôte, et d'obtenir les droits root.", C.red],
  [29.54, 36.25, "Deuxième sortie : une mauvaise configuration. Selon l'OWASP, donner accès au socket Docker, c'est donner un accès root complet à la machine.", C.amber],
  [36.25, 40.87, "Pareil pour le mode privilégié de Docker : il donne au conteneur toutes les capacités du noyau Linux.", C.amber],
  [40.87, 46.65, "Troisième sortie : convaincre l'agent. La doc de Claude Code prévient que son bac à sable n'est pas une vraie frontière de sécurité.", C.red],
  [46.65, 50.34, "Un dépôt piégé peut pousser l'agent à relancer une commande en dehors du bac à sable.", C.red],
  [50.34, 55.7, "Pour isoler plus fort, on utilise une machine virtuelle, ou gVisor, qui intercepte les appels système du programme.", C.green],
  [55.7, 61.16, "La limite : selon gVisor, cette isolation coûte en compatibilité, et chaque appel système devient plus lent.", C.amber],
  [61.16, 64.21, "Commente « EVASION », et je t'envoie la ressource en message privé.", C.blue]
];
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 - Math.max(0, lines.length - 3) * 62 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
const WIPES = [NARR[4][0],NARR[6][0],NARR[8][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }
function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }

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

const BEAT_OF = [0, -1, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, -1];
function mainFrame(t) {
  BEAT_OF.forEach((bi, i) => { if (bi >= 0) sc(t, i, lt => { ctx.translate(0, lt * 6); BEATS[bi](lt, t); }); });
  // FuraxDev (fondu d'entrée/sortie)
  sc(t, 1, lt => {
    ctx.globalAlpha *= ease.out(seg(lt, 0, .3)); ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  // like + abonne-toi
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1210, size: 34, color: C.grey, delay: 2.0, hold: 1.8, weight: 600, align: 'center' });
  });
  // 7. appel à l'action
  if (t >= NARR[12][0] && t < NARR[12][1]) { const k = t - NARR[12][0], WORD = 'EVASION', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[12][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos(["docker", "linux", "anthropic", "owasp"].map(n => [n, null])), loadImages([])]);
