// Passkeys : pourquoi elles remplacent le mot de passe (vidéo intemporelle) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 61.74;
const X = 90, CX = 540, SAFE_K = 840 / 900;
// NARR-BEGIN
const NARR = [
  [0.0, 2.34, "Et si tu n'avais plus jamais de mot de passe à taper ?", C.blue],
  [2.34, 4.88, "C'est l'idée des passkeys, qu'on appelle aussi clés d'accès.", C.blue],
  [4.88, 7.97, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [7.97, 12.38, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [12.38, 15.85, "Quand tu crées une passkey, ton appareil fabrique deux clés qui vont ensemble.", C.blue],
  [15.85, 19.37, "La clé privée reste chez toi, et le site ne garde que la clé publique.", C.green],
  [19.37, 23.71, "Pour te connecter, tu déverrouilles simplement ton téléphone : ton doigt, ton visage ou ton code.", C.blue],
  [23.71, 26.97, "Et selon la FIDO Alliance, ton empreinte ne quitte jamais ton appareil.", C.green],
  [26.97, 31.61, "Du coup, si le site se fait pirater, il n'y a aucun mot de passe à voler : la clé publique n'a rien de secret.", C.green],
  [31.61, 35.98, "Et une passkey ne marche que sur le vrai site : sur une fausse page de phishing, elle ne sert à rien.", C.green],
  [35.98, 40.41, "Tes passkeys peuvent se synchroniser, par exemple avec le trousseau iCloud ou le gestionnaire de Google.", C.blue],
  [40.41, 44.79, "Sur un autre ordinateur, tu scannes un QR code avec ton téléphone, Bluetooth activé.", C.blue],
  [44.79, 50.79, "Dans un sondage commandé par la FIDO Alliance en 2024, 53 % des gens disaient en avoir activé au moins une.", C.amber],
  [50.79, 53.32, "Limite : tous les sites ne la proposent pas encore.", C.amber],
  [53.32, 58.85, "Et selon Google, toute personne qui peut déverrouiller ton appareil peut ensuite ouvrir le compte : crée-les sur tes appareils à toi.", C.red],
  [58.85, 61.74, "Commente « CLEF », et je t'envoie la ressource en message privé.", C.blue]
];
// NARR-END
const TIM = (typeof TIMING !== 'undefined' && TIMING.length) ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 - Math.max(0, lines.length - 3) * 62 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
const WIPES = [NARR[8][0], NARR[13][0], NARR[15][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = (hard ? 1 : 1 - ease.in(seg(t, b - .35, b))) * (WIPES.some(x => Math.abs(x - a) < .01) ? 1 : ease.out(seg(t, a, a + .25))); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function pop2(ctx, t, { name, cx, cy, size, color, delay }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
function card(x, y, w, h, col = C.ink, sh = C.blue) { ctx.fillStyle = sh; ctx.beginPath(); ctx.roundRect(x + 14, y + 14, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); }
const fade = (lt, a, d = .4) => ease.out(seg(lt, a, a + d));

function mainFrame(t) {
  // 0. accroche : un mot de passe qu'on tape… puis barré, remplacé par une clé
  sc(t, 0, lt => {
    ctx.translate(0, lt * 8);
    const q = fade(lt, 0, .5); ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 30);
    card(170, 430, 740, 330); txt(ctx, 'Connexion', 230, 515, 44, C.ink, { weight: 800, font: 'Inter Display' });
    txt(ctx, 'mot de passe', 230, 585, 28, C.grey, { weight: 600 });
    ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(230, 610, 620, 100, 18); ctx.stroke(); ctx.restore();
    typing(ctx, lt, { text: '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022', x: 265, y: 680, size: 50, delay: .35, cps: 12, last: lt < 1.15 });
    if (lt > 1.2) strike(ctx, lt, { x: 250, y: 678, w: 520, size: 60, delay: 1.2 });
    pop2(ctx, lt, { name: 'key', cx: CX, cy: 960, size: 170, color: C.blue, delay: 1.45 });
  });
  // 1. passkeys = clés d'accès (FIDO Alliance)
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'fidoalliance', cx: CX, cy: 600, size: 200, delay: .05, label: 'FIDO Alliance' });
    textFx(ctx, lt, { style: 'letters', text: 'passkey', x: 385, y: 930, size: 84, color: C.blue, delay: .5, hold: 1.9, weight: 800, font: 'Inter Display' });
    badge(ctx, lt, { text: 'clé d\u2019accès', cx: CX, cy: 1030, color: C.ink, delay: 1.1 });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3) * 7);
    textFx(ctx, lt, { style: 'tracking', text: 'FuraxDev', x: CX, y: 800, size: 120, color: C.blue, delay: .1, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    underline(ctx, lt, { x: 330, y: 840, w: 420, delay: .6 });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 950, color: C.ink, delay: .8 });
    typingDots(ctx, lt, { cx: CX, cy: 1080, delay: 1.2 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 800, delay: .1 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1010, size: 34, color: C.grey, delay: 2.0, hold: 1.8, weight: 600, align: 'center' });
  });
  // 4. l'appareil fabrique une paire de clés
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    pop2(ctx, lt, { name: 'phone', cx: CX, cy: 540, size: 190, color: C.ink, delay: .05 });
    tile(ctx, lt, { x: 230, y: 760, s: 220, delay: .9, inner: (x, y, s) => icon2(ctx, 'key', x + s / 2, y + s / 2, 120, C.green) });
    tile(ctx, lt, { x: 630, y: 760, s: 220, delay: 1.1, inner: (x, y, s) => icon2(ctx, 'key', x + s / 2, y + s / 2, 120, C.blue) });
    arrow(ctx, lt, { x0: 470, y0: 650, x1: 350, y1: 745, bend: 40, color: C.ink, delay: .6 });
    arrow(ctx, lt, { x0: 610, y0: 650, x1: 730, y1: 745, bend: -40, color: C.ink, delay: .7 });
    textFx(ctx, lt, { style: 'slideDown', text: 'une paire de clés', x: CX, y: 1090, size: 44, color: C.ink, delay: 1.6, hold: 1.6, weight: 800, align: 'center' });
  });
  // 5. privée chez toi, publique sur le site
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    flow(ctx, lt, { x: 120, y: 520, nodes: ['clé privée', 'clé publique'], w: 330, h: 100, gap: 180, delay: .1 });
    pop2(ctx, lt, { name: 'phone', cx: 285, cy: 780, size: 150, color: C.green, delay: .6 });
    iconIn(ctx, lt, { name: 'server', cx: 795, cy: 780, size: 150, color: C.blue, delay: 1.1 });
    textFx(ctx, lt, { style: 'blurWords', text: 'reste chez toi', x: 150, y: 950, size: 38, color: C.green, delay: .9, hold: 2, weight: 700 });
    textFx(ctx, lt, { style: 'blurWords', text: 'gardée par le site', x: 630, y: 950, size: 38, color: C.blue, delay: 1.5, hold: 1.5, weight: 700 });
  });
  // 6. déverrouiller : doigt, visage, code
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    pop2(ctx, lt, { name: 'unlock', cx: CX, cy: 530, size: 170, color: C.blue, delay: .05 });
    stepper(ctx, lt, { x: 230, y: 800, steps: ['doigt', 'visage', 'code'], gap: 310, delay: .8, per: 1.2 });
    textFx(ctx, lt, { style: 'fade', text: 'comme pour ouvrir ton téléphone', x: CX, y: 1010, size: 34, color: C.grey, delay: 2.4, hold: 1.6, weight: 600, align: 'center' });
  });
  // 7. l'empreinte ne quitte pas l'appareil
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    pop2(ctx, lt, { name: 'phone', cx: 280, cy: 660, size: 190, color: C.green, delay: .05 });
    iconIn(ctx, lt, { name: 'server', cx: 800, cy: 660, size: 150, color: C.grey, delay: .3 });
    arrow(ctx, lt, { x0: 390, y0: 640, x1: 690, y1: 640, bend: -60, color: C.grey, delay: .6 });
    iconIn(ctx, lt, { name: 'cross', cx: 540, cy: 590, size: 80, color: C.red, delay: 1.2 });
    circle(ctx, lt, { cx: 280, cy: 660, rx: 140, ry: 150, color: C.green, delay: 1.5 });
    textFx(ctx, lt, { style: 'focus', text: 'reste sur l\u2019appareil', x: CX, y: 950, size: 48, color: C.ink, delay: 1.4, hold: 1.4, weight: 800, align: 'center' });
  });
  // 8. fuite du site : rien à voler
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    codeBlock(ctx, lt, { x: 140, y: 440, w: 800, delay: .1, lines: [[['compte', C.sky], [' = ', '#fff'], ['"toi@exemple.fr"', C.green]], [['cle_publique', C.sky], [' = ', '#fff'], ['"MFkwEwYH\u2026"', C.amber]], [['mot_de_passe', C.sky], [' = ', '#fff'], ['aucun', C.grey]]] });
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 830, size: 110, color: C.red, delay: 1.0 });
    stamp(ctx, lt, { text: 'RIEN À VOLER', cx: CX, cy: 990, color: C.green, delay: 2.2 });
  });
  // 9. liée au vrai site : inutile sur une fausse page
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 150, y: 440, w: 780, h: 330, url: 'g00gle-connexion.example', delay: .05, draw: (xx, yy, ww, hh) => { txt(ctx, 'Fausse page', xx + ww / 2, yy + hh / 2 - 10, 44, C.red, { weight: 800, align: 'center', font: 'Inter Display' }); txt(ctx, 'exemple fictif', xx + ww / 2, yy + hh / 2 + 44, 28, C.grey, { weight: 600, align: 'center' }); } });
    circle(ctx, lt, { cx: 480, cy: 475, rx: 250, ry: 48, color: C.red, delay: .9 });
    pop2(ctx, lt, { name: 'key', cx: 360, cy: 930, size: 130, color: C.blue, delay: 1.5 });
    shieldCheck(ctx, lt, { cx: 720, cy: 930, size: 150, state: 'ok', delay: 2.0 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'refusée', x: 440, y: 945, size: 40, color: C.green, delay: 2.4, hold: 1.5, weight: 800 });
  });
  // 10. synchronisation iCloud / Google
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    pop2(ctx, lt, { name: 'cloud', cx: CX, cy: 560, size: 170, color: C.blue, delay: .05 });
    pop2(ctx, lt, { name: 'phone', cx: 250, cy: 760, size: 120, color: C.ink, delay: .4 });
    iconIn(ctx, lt, { name: 'terminal', cx: 830, cy: 760, size: 120, color: C.ink, delay: .55 });
    arrow(ctx, lt, { x0: 310, y0: 700, x1: 440, y1: 600, bend: 30, color: C.blue, delay: .6 });
    arrow(ctx, lt, { x0: 640, y0: 600, x1: 770, y1: 700, bend: 30, color: C.blue, delay: .75 });
    logoTile(ctx, lt, { name: 'icloud', cx: 250, cy: 1000, size: 150, delay: .9, label: 'trousseau iCloud' });
    logoTile(ctx, lt, { name: 'google', cx: 830, cy: 1000, size: 150, delay: 1.4, label: 'Google' });
  });
  // 11. autre ordinateur : QR code + Bluetooth
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    qrBox(ctx, lt, { cx: 360, cy: 700, size: 300, delay: .05 });
    pop2(ctx, lt, { name: 'phone', cx: 760, cy: 700, size: 200, color: C.ink, delay: .6 });
    scan(ctx, lt, { x: 200, y: 540, w: 320, h: 320, delay: 1.0 });
    badge(ctx, lt, { text: 'Bluetooth activé', cx: CX, cy: 1000, color: C.blue, delay: 1.8 });
  });
  // 12. sondage FIDO 2024 : 53 %
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    donut(ctx, lt, { cx: CX, cy: 680, r: 170, delay: .2, parts: [{ v: 53, color: C.amber }, { v: 47, color: C.mist }] });
    counter(ctx, lt, { to: 53, x: 470, y: 710, size: 100, color: C.ink, suffix: ' %', delay: .3, dur: 1.2 });
    logoTile(ctx, lt, { name: 'fidoalliance', cx: 250, cy: 1010, size: 120, delay: 1.2 });
    textFx(ctx, lt, { style: 'blurWords', text: 'sondage 2024', x: 360, y: 1000, size: 40, color: C.ink, delay: 1.5, hold: 2.6, weight: 800 });
    textFx(ctx, lt, { style: 'fade', text: 'au moins une passkey activée', x: 360, y: 1050, size: 30, color: C.grey, delay: 2.2, hold: 2.2, weight: 600 });
  });
  // 13. limite : pas encore partout
  sc(t, 13, lt => {
    ctx.translate(0, lt * 6);
    table(ctx, lt, { x: 180, y: 440, colW: 360, cols: ['service', 'passkey'], rows: [['site A', 'oui'], ['site B', 'oui'], ['site C', 'pas encore']], delay: .1 });
    bracket(ctx, lt, { x: 925, y: 672, h: 68, side: 'right', color: C.amber, delay: 1.1 });
    callout(ctx, lt, { x: 150, y: 860, w: 780, text: 'pas encore proposée partout', color: C.amber, delay: 1.5, size: 34 });
  });
  // 14. qui déverrouille l'appareil ouvre le compte
  sc(t, 14, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'users', cx: 300, cy: 600, size: 150, color: C.red, delay: .05 });
    pop2(ctx, lt, { name: 'unlock', cx: 760, cy: 600, size: 150, color: C.red, delay: .5 });
    arrow(ctx, lt, { x0: 400, y0: 600, x1: 660, y1: 600, bend: -50, color: C.red, delay: .9 });
    textFx(ctx, lt, { style: 'wipe', text: 'accès au compte', x: 340, y: 840, size: 50, color: C.red, delay: 1.4, hold: 2.2, weight: 800 });
    pulse(ctx, lt, { cx: CX, cy: 1040, r: 50, color: C.green, delay: 3.4 });
    badge(ctx, lt, { text: 'sur tes appareils à toi', cx: CX, cy: 1040, color: C.green, delay: 3.4, size: 34 });
  });
  // 15. appel à l'action
  if (t >= NARR[15][0] && t < NARR[15][1]) { const k = t - NARR[15][0], WORD = 'CLEF', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[15][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['fidoalliance', null], ['icloud', null], ['google', null]])]);
