// Ce qu'un VPN protège (et ne protège pas) (vidéo intemporelle) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 65.97;
const X = 90, CX = 540, SAFE_K = 840 / 900;
// NARR-BEGIN
const NARR = [
  [0.0, 3.1, "Un VPN, ça te rend invisible sur internet ? Pas vraiment.", C.blue],
  [3.1, 5.57, "Voilà ce qu'il protège, et ce qu'il ne protège pas.", C.blue],
  [5.57, 8.59, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [8.59, 12.76, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [12.76, 17.63, "Un VPN fait passer tout ton trafic dans un tunnel chiffré, entre ton appareil et son serveur.", C.blue],
  [17.63, 22.55, "Sur un Wi-Fi public, ni les autres sur le réseau, ni le propriétaire de la borne ne voient ce que tu envoies.", C.green],
  [22.55, 25.67, "Et selon l'EFF, ton fournisseur d'accès à internet non plus.", C.green],
  [25.67, 29.02, "Pour les sites, tu as l'air d'être là où se trouve le serveur du VPN.", C.blue],
  [29.02, 33.3, "Mais attention : tout ce que tu caches à ton fournisseur, le VPN, lui, peut le voir.", C.red],
  [33.3, 37.81, "Tu déplaces ta confiance, et certains VPN gratuits revendent tes données, prévient l'EFF.", C.amber],
  [37.81, 43.56, "Un VPN ne te rend pas anonyme : les cookies, les pixels de suivi ou l'empreinte de ton navigateur te suivent quand même.", C.red],
  [43.56, 46.83, "Et si tu es connecté à un compte, ton historique y reste enregistré.", C.red],
  [46.83, 51.5, "Il ne remplace pas non plus un bon mot de passe, la double authentification ou le HTTPS.", C.green],
  [51.5, 57.71, "Limite : la plupart des sites sont déjà chiffrés en HTTPS, donc un VPN n'est plus indispensable pour tout le monde.", C.amber],
  [57.71, 62.76, "Mais même en HTTPS, le réseau voit le nom des sites que tu visites, et ça, le VPN le cache.", C.blue],
  [62.76, 65.97, "Commente « VPN », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [NARR[8][0], NARR[13][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = (hard ? 1 : 1 - ease.in(seg(t, b - .35, b))) * (WIPES.some(x => Math.abs(x - a) < .01) ? 1 : ease.out(seg(t, a, a + .25))); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function pop2(ctx, t, { name, cx, cy, size, color, delay }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
function card(x, y, w, h, col = C.ink, sh = C.blue) { ctx.fillStyle = sh; ctx.beginPath(); ctx.roundRect(x + 14, y + 14, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); }
const fade = (lt, a, d = .4) => ease.out(seg(lt, a, a + d));

function tunnel(x0, x1, y, q, col = C.blue) { if (q <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; const w = (x1 - x0) * q; ctx.beginPath(); ctx.roundRect(x0, y - 50, Math.max(w, 1), 100, 50); ctx.stroke(); ctx.restore(); }
function packet(lt, x0, x1, y, delay, per = 1.1, col = C.blue) { const k = lt - delay; if (k < 0) return; const f = (k % per) / per, x = x0 + (x1 - x0) * f; ctx.save(); ctx.globalAlpha = Math.min(1, Math.sin(f * Math.PI) * 3); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - 26, y - 20, 52, 40, 10); ctx.fill(); ctx.restore(); }
function mainFrame(t) {
  // 0. accroche : une personne, un tunnel, un œil qui regarde… invisible ?
  sc(t, 0, lt => {
    ctx.translate(0, lt * 8);
    iconIn(ctx, lt, { name: 'user', cx: 200, cy: 640, size: 130, color: C.ink, delay: .05 });
    pop2(ctx, lt, { name: 'globe', cx: 880, cy: 640, size: 130, color: C.ink, delay: .2 });
    tunnel(290, 790, 640, ease.out(seg(lt, .4, 1.1)));
    packet(lt, 330, 750, 640, .9, 1.0);
    iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 470, size: 100, color: C.grey, delay: 1.0 });
    badge(ctx, lt, { text: 'invisible ?', cx: CX, cy: 900, color: C.amber, delay: 1.5, size: 36 });
  });
  // 1. ce qu'il protège / ne protège pas
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    kanban(ctx, lt, { x: 150, y: 440, colW: 380, delay: .05, cols: [{ title: 'PROTÈGE', cards: ['le trajet', 'ton adresse IP'] }, { title: 'PROTÈGE PAS', cards: ['le pistage', 'les arnaques'] }] });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 800, size: 124, color: C.blue, delay: .1, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 920, color: C.ink, delay: .7 });
    spinner(ctx, lt, { cx: CX, cy: 1060, r: 34, delay: 1.0, lw: 9 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 800, delay: .1 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1010, size: 34, color: C.grey, delay: 2.0, hold: 1.8, weight: 600, align: 'center' });
  });
  // 4. tunnel chiffré appareil → serveur VPN
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    pop2(ctx, lt, { name: 'phone', cx: 190, cy: 640, size: 140, color: C.ink, delay: .05 });
    iconIn(ctx, lt, { name: 'server', cx: 890, cy: 640, size: 130, color: C.blue, delay: .25 });
    tunnel(270, 810, 640, ease.out(seg(lt, .4, 1.2)));
    [0, .35, .7].forEach(d => packet(lt, 320, 760, 640, 1.0 + d, 1.05));
    pop2(ctx, lt, { name: 'lock', cx: CX, cy: 470, size: 90, color: C.green, delay: 1.2 });
    words(ctx, lt, { text: 'tunnel chiffré', x: 370, y: 860, size: 50, color: C.ink, hl: ['chiffré'], delay: 1.5 });
    textFx(ctx, lt, { style: 'fade', text: 'serveur du VPN', x: 890, y: 760, size: 26, color: C.grey, delay: 1.0, hold: 2.2, weight: 600, align: 'center' });
  });
  // 5. Wi-Fi public : les autres ne voient rien
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    radar(ctx, lt, { cx: CX, cy: 680, r: 210, color: C.blue, delay: .05, blips: [[.55, .6], [.75, 2.4], [.4, 4.2]] });
    iconIn(ctx, lt, { name: 'wifi', cx: CX, cy: 680, size: 110, color: C.ink, delay: .3 });
    iconIn(ctx, lt, { name: 'eyeoff', cx: 240, cy: 980, size: 90, color: C.green, delay: 1.6 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'contenu invisible', x: 310, y: 995, size: 44, color: C.green, delay: 1.8, hold: 2.2, weight: 800 });
  });
  // 6. le fournisseur d'accès non plus (selon l'EFF)
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    pop2(ctx, lt, { name: 'eye', cx: CX, cy: 560, size: 170, color: C.grey, delay: .05 });
    strike(ctx, lt, { x: 430, y: 588, w: 220, size: 90, delay: .9 });
    lowerThird(ctx, lt, { x: 170, y: 800, text: 'fournisseur d\u2019accès', sub: 'ne voit plus ce que tu envoies', delay: .6, color: C.green });
  });
  // 7. localisation : le site te voit là où est le serveur
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'pin', cx: 260, cy: 720, size: 110, color: C.grey, delay: .05 });
    iconIn(ctx, lt, { name: 'pin', cx: 820, cy: 560, size: 130, color: C.blue, delay: .7 });
    arrow(ctx, lt, { x0: 320, y0: 690, x1: 760, y1: 580, bend: -120, color: C.blue, delay: .4 });
    textFx(ctx, lt, { style: 'fade', text: 'toi', x: 260, y: 820, size: 34, color: C.grey, delay: .3, hold: 2.5, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'letters', text: 'serveur VPN', x: 650, y: 680, size: 40, color: C.blue, delay: 1.0, hold: 2, weight: 800 });
    badge(ctx, lt, { text: 'ce que voit le site', cx: CX, cy: 960, color: C.ink, delay: 1.6 });
  });
  // 8. le VPN, lui, voit tout
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'server', cx: CX, cy: 640, size: 150, color: C.red, delay: .05 });
    pop2(ctx, lt, { name: 'eye', cx: CX, cy: 510, size: 100, color: C.red, delay: .5 });
    iconIn(ctx, lt, { name: 'user', cx: 200, cy: 900, size: 90, color: C.grey, delay: .3 });
    pop2(ctx, lt, { name: 'globe', cx: 880, cy: 900, size: 90, color: C.grey, delay: .4 });
    textFx(ctx, lt, { style: 'focus', text: 'il voit passer tout', x: CX, y: 920, size: 44, color: C.red, delay: 1.2, hold: 2.2, weight: 800, align: 'center' });
    pulse(ctx, lt, { cx: CX, cy: 600, r: 130, color: C.red, delay: 1.0 });
  });
  // 9. confiance déplacée + VPN gratuits
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    quote(ctx, lt, { x: 150, y: 420, w: 780, text: 'Les VPN peuvent être entièrement gratuits, mais vendre tes données.', author: 'EFF (traduit)', delay: .1, size: 40 });
    iconIn(ctx, lt, { name: 'gift', cx: 300, cy: 1020, size: 100, color: C.amber, delay: 1.4 });
    arrow(ctx, lt, { x0: 370, y0: 1020, x1: 700, y1: 1020, bend: 0, color: C.amber, delay: 1.7 });
    pop2(ctx, lt, { name: 'db', cx: 780, cy: 1020, size: 100, color: C.red, delay: 2.1 });
  });
  // 10. pas anonyme : cookies, pixels, empreinte
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    heatGrid(ctx, lt, { x: 180, y: 420, cols: 12, rows: 5, cell: 60, color: C.red, delay: .05, seed: 4 });
    [['cookies', 1.2], ['pixels de suivi', 2.0], ['empreinte du navigateur', 2.8]].forEach(([s, d], i) => badge(ctx, lt, { text: s, cx: CX, cy: 820 + i * 90, color: C.red, delay: d, size: 32 }));
  });
  // 11. connecté à un compte : l'historique reste
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'google', cx: 260, cy: 600, size: 170, delay: .05, label: 'un compte' });
    fileTree(ctx, lt, { x: 470, y: 520, delay: .5, gap: 62, size: 34, items: [{ name: 'compte', dir: true }, { name: 'historique', depth: 1 }, { name: 'recherches', depth: 1 }, { name: 'vidéos vues', depth: 1 }] });
    textFx(ctx, lt, { style: 'wipe', text: 'reste enregistré', x: 340, y: 930, size: 50, color: C.red, delay: 1.4, hold: 1.4, weight: 800 });
  });
  // 12. ne remplace pas : mot de passe, 2FA, HTTPS
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    checklist(ctx, lt, { x: 200, y: 520, gap: 120, delay: .2, items: ['un bon mot de passe', 'la double authentification', 'le HTTPS'] });
    textFx(ctx, lt, { style: 'slideDown', text: 'toujours utiles', x: CX, y: 1010, size: 40, color: C.green, delay: 2.2, hold: 1.4, weight: 800, align: 'center' });
  });
  // 13. limite : la plupart des sites sont déjà en HTTPS
  sc(t, 13, lt => {
    ctx.translate(0, lt * 6);
    ['https://wikipedia.org', 'https://ta-banque.example', 'https://boutique.example'].forEach((u, i) => { const q = fade(lt, .1 + i * .3); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.translate((1 - q) * 30, 0); const y = 440 + i * 120; ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(170, y, 740, 88, 44); ctx.fill(); icon2(ctx, 'lock', 225, y + 44, 44, C.green); txt(ctx, u, 270, y + 56, 32, C.ink, { font: 'JetBrains Mono', weight: 600, ls: 0 }); ctx.restore(); });
    callout(ctx, lt, { x: 150, y: 860, w: 780, text: 'VPN : plus indispensable pour tout le monde', color: C.amber, delay: 1.6, size: 32 });
  });
  // 14. même en HTTPS, le nom du site se voit… le VPN le cache
  sc(t, 14, lt => {
    ctx.translate(0, lt * 6);
    logoTile(ctx, lt, { name: 'wikipedia', cx: CX, cy: 500, size: 150, delay: .05 });
    diff(ctx, lt, { x: 140, y: 650, w: 800, delay: .5, lines: [{ k: ' ', s: 'contenu : chiffré (HTTPS)' }, { k: '-', s: 'site visité : wikipedia.org' }, { k: '+', s: 'site visité : caché par le VPN' }] });
  });
  // 15. appel à l'action
  if (t >= NARR[15][0] && t < NARR[15][1]) { const k = t - NARR[15][0], WORD = 'VPN', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['google', null], ['wikipedia', null]])]);
