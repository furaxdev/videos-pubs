// Ce qu'un VPN protège (et ne protège pas) — voix Fish « Unique », sous-titres de narration en bas. (file d'attente, non publié)
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 40.25;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 4.37, "Un VPN, c'est un tunnel chiffré entre ton appareil et un serveur, par lequel passe ton trafic internet.", C.blue],
  [4.37, 9.0, "Ton fournisseur d'accès ou le Wi-Fi public ne voit plus quels sites tu visites, seulement que tu parles à un VPN.", C.blue],
  [9.0, 12.44, "Les sites, eux, voient l'adresse du serveur du VPN, et plus la tienne.", C.green],
  [12.44, 16.75, "Par contre, il ne te rend pas anonyme : c'est maintenant l'entreprise du VPN qui voit ton trafic.", C.amber],
  [16.75, 21.84, "Il ne bloque pas non plus le phishing ni les virus, et la plupart des sites sont déjà chiffrés en HTTPS.", C.red],
  [21.84, 26.16, "Il est utile sur un Wi-Fi public, ou pour changer de pays. Pour le reste, il ne remplace pas de bonnes habitudes.", C.green],
  [26.16, 30.73, "Si tu en prends un, choisis un service dont tu peux vérifier la réputation, pas le moins cher vu dans une pub.", C.blue],
  [30.73, 33.69, "Commente « TUNNEL », et je t'envoie la ressource en message privé.", C.blue],
  [33.69, 36.29, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [36.29, 40.25, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
];
const WIPES = [NARR[3][0],NARR[5][0],NARR[7][0]];
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }
function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }

const LOGOS = ['proton'];
const BEATS = [
  // 0 tunnel chiffré
  lt => { flow(ctx, lt, { x: 120, y: 520, nodes: ['Toi', 'VPN', 'Internet'], w: 220, gap: 90, delay: .2 });
    iconIn(ctx, lt, { name: 'lock', cx: 340, cy: 700, size: 70, color: C.green, delay: 1.2 }); iconIn(ctx, lt, { name: 'lock', cx: 650, cy: 700, size: 70, color: C.green, delay: 1.4 });
    textFx(ctx, lt, { style: 'tracking', text: 'tunnel chiffré', x: CX, y: 900, size: 44, color: C.blue, delay: 1.8, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 le FAI ne voit plus
  lt => { iconIn(ctx, lt, { name: 'wifi', cx: 300, cy: 540, size: 130, color: C.blue, delay: .2 });
    iconIn(ctx, lt, { name: 'eyeoff', cx: 780, cy: 540, size: 130, color: C.red, delay: .8 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'Wi-Fi public · fournisseur', x: CX, y: 760, size: 38, color: C.ink, delay: 1.2, hold: 2.4, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'sites visités : masqués', cx: CX, cy: 900, color: C.green, delay: 2.0 }); },
  // 2 l'adresse change
  lt => { table(ctx, lt, { x: 120, y: 470, cols: ['', 'Sans VPN', 'Avec VPN'], rows: [['Adresse vue', 'la tienne', 'celle du VPN']], colW: 280, rowH: 110, delay: .2 });
    iconIn(ctx, lt, { name: 'pin', cx: CX, cy: 800, size: 110, color: C.blue, delay: 1.2 });
    textFx(ctx, lt, { style: 'wipe', text: 'adresse masquée', x: CX, y: 980, size: 44, color: C.green, delay: 1.6, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 3 pas anonyme
  lt => { iconIn(ctx, lt, { name: 'eyeoff', cx: CX, cy: 520, size: 120, color: C.grey, delay: .1 });
    callout(ctx, lt, { x: 130, y: 700, w: 820, title: 'Pas anonyme', text: 'le VPN voit ton trafic', color: C.amber, size: 32, delay: .6 });
    stamp(ctx, lt, { text: 'CONFIANCE', cx: 760, cy: 1000, color: C.amber, delay: 2.0, size: 40 }); },
  // 4 ne protège pas
  lt => { checklist(ctx, lt, { x: 130, y: 470, items: ['Phishing : non bloqué', 'Virus : non bloqués', 'HTTPS : déjà là'], gap: 120, delay: .3 });
    shieldCheck(ctx, lt, { cx: CX, cy: 960, size: 160, state: 'ok', delay: 2.2 }); },
  // 5 utile
  lt => { iconIn(ctx, lt, { name: 'wifi', cx: 330, cy: 540, size: 140, color: C.blue, delay: .2 });
    textFx(ctx, lt, { style: 'fade', text: 'Wi-Fi public', x: 330, y: 700, size: 32, color: C.grey, delay: .5, hold: 3, weight: 700, align: 'center' });
    iconIn(ctx, lt, { name: 'compass', cx: 750, cy: 540, size: 140, color: C.blue, delay: .6 });
    textFx(ctx, lt, { style: 'fade', text: 'autre pays', x: 750, y: 700, size: 32, color: C.grey, delay: .9, hold: 3, weight: 700, align: 'center' });
    callout(ctx, lt, { x: 130, y: 850, w: 820, title: 'Pas de miracle', text: 'ne remplace pas de bonnes habitudes', color: C.blue, size: 28, delay: 1.5 }); },
  // 6 choisir
  lt => { logoTile(ctx, lt, { name: 'proton', cx: CX, cy: 520, size: 150, delay: .2, label: 'Exemple de service' });
    stars(ctx, lt, { cx: CX, cy: 800, value: 4, size: 70, delay: 1.0 });
    textFx(ctx, lt, { style: 'letters', text: 'vérifie la réputation', x: CX, y: 960, size: 42, color: C.ink, delay: 1.6, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' }); }
];

function mainFrame(t) {
  BEATS.forEach((fn, i) => sc(t, i, lt => { ctx.translate(0, lt * 6); fn(lt, t); }));
  // 7. appel à l'action
  if (t >= NARR[7][0] && t < NARR[7][1]) { const k = t - NARR[7][0], WORD = 'TUNNEL', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[7][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[8][0] - .3, NARR[8][0])); if (f > 0 && f < 1 || (t >= NARR[8][0] - .3 && t < NARR[8][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 8, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 9, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });

  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos(LOGOS.map(n => [n, null]))]);
