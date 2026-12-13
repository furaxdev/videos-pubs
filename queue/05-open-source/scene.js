// Open source : les équivalents gratuits — voix Fish « Unique », sous-titres de narration en bas. (file d'attente, non publié)
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 40.64;
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
  [0.0, 4.57, "Beaucoup de logiciels payants ont un équivalent gratuit et open source, c'est-à-dire dont le code est public.", C.green],
  [4.57, 8.69, "Pour la bureautique, il y a LibreOffice. Pour retoucher des images, il y a GIMP.", C.blue],
  [8.69, 14.7, "Pour la 3D, Blender. Pour enregistrer ou streamer ton écran, OBS Studio. Et pour lire presque toutes les vidéos, VLC.", C.blue],
  [14.7, 18.57, "Gratuit ne veut pas dire au rabais : Blender, par exemple, est utilisé sur de vraies productions.", C.green],
  [18.57, 23.59, "Autre avantage : comme le code est public, n'importe qui peut le relire, ce qui peut aider à repérer des failles.", C.blue],
  [23.59, 27.67, "Mais il y a des limites : moins de support officiel, et parfois un format de fichiers à convertir.", C.amber],
  [27.67, 31.64, "Et open source ne veut pas dire sans risque : télécharge toujours depuis le site officiel du projet.", C.red],
  [31.64, 34.3, "Commente « OPEN », et je t'envoie la ressource en message privé.", C.blue],
  [34.3, 36.89, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [36.89, 40.64, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
];
const WIPES = [NARR[2][0],NARR[5][0],NARR[7][0]];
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

const LOGOS = ['libreoffice', 'gimp', 'blender', 'obsstudio', 'vlcmediaplayer', 'github'];
const BEATS = [
  // 0 intro : payant → gratuit, code public
  lt => { codeBlock(ctx, lt, { x: 150, y: 460, w: 780, size: 36, gap: 66, lines: [[['# code public', '#8fb0ff']], [['open', '#e6ebff'], [' source', '#12b76a']]], delay: .2 });
    iconIn(ctx, lt, { name: 'gift', cx: CX, cy: 760, size: 120, color: C.green, delay: 1.0 });
    textFx(ctx, lt, { style: 'slideDown', text: 'gratuit', x: CX, y: 960, size: 56, color: C.green, delay: 1.4, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 1 LibreOffice + GIMP
  lt => { logoTile(ctx, lt, { name: 'libreoffice', cx: 330, cy: 560, size: 170, delay: .2, label: 'LibreOffice' });
    logoTile(ctx, lt, { name: 'gimp', cx: 750, cy: 560, size: 170, delay: .6, label: 'GIMP' });
    badge(ctx, lt, { text: 'bureautique', cx: 330, cy: 800, color: C.blue, delay: 1.2, size: 26 });
    badge(ctx, lt, { text: 'retouche d\'images', cx: 750, cy: 800, color: C.blue, delay: 1.6, size: 26 }); },
  // 2 Blender, OBS, VLC
  lt => { logoTile(ctx, lt, { name: 'blender', cx: 230, cy: 560, size: 150, delay: .2, label: 'Blender' });
    logoTile(ctx, lt, { name: 'obsstudio', cx: 540, cy: 560, size: 150, delay: .6, label: 'OBS Studio' });
    logoTile(ctx, lt, { name: 'vlcmediaplayer', cx: 850, cy: 560, size: 150, delay: 1.0, label: 'VLC' });
    pulse(ctx, lt, { cx: 540, cy: 560, r: 110, color: C.green, delay: 1.4 });
    textFx(ctx, lt, { style: 'letters', text: '3D · stream · vidéo', x: CX, y: 860, size: 44, color: C.ink, delay: 1.6, hold: 2.0, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 3 pas au rabais
  lt => { logoTile(ctx, lt, { name: 'blender', cx: CX, cy: 540, size: 180, delay: .2 });
    callout(ctx, lt, { x: 130, y: 760, w: 820, title: 'Gratuit ≠ au rabais', text: 'utilisé sur de vraies productions', color: C.green, size: 30, delay: .9 });
    stamp(ctx, lt, { text: 'PRO', cx: 780, cy: 480, color: C.green, delay: 1.8, size: 40 }); },
  // 4 code relisible
  lt => { logoTile(ctx, lt, { name: 'github', cx: CX, cy: 520, size: 160, delay: .2, label: 'code consultable' });
    fileTree(ctx, lt, { x: 300, y: 800, gap: 64, size: 34, items: [{ name: 'src/', dir: 1 }, { name: 'main.c', depth: 1 }, { name: 'LICENSE', depth: 1 }], delay: .8 });
    scan(ctx, lt, { x: 250, y: 740, w: 580, h: 250, color: C.blue, delay: 1.8, cycle: 1.5 }); },
  // 5 limites
  lt => { table(ctx, lt, { x: 120, y: 470, cols: ['Avantage', 'Limite'], rows: [['Gratuit', 'support communautaire'], ['Code public', 'formats à convertir']], colW: 420, rowH: 100, delay: .2 });
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 860, size: 100, color: C.amber, delay: 1.6 });
    textFx(ctx, lt, { style: 'focus', text: 'à vérifier avant de migrer', x: CX, y: 1030, size: 40, color: C.ink, delay: 2.0, hold: 1.2, weight: 800, align: 'center', font: 'Inter Display' }); },
  // 6 site officiel
  lt => { browser(ctx, lt, { x: 120, y: 420, w: 840, h: 360, url: 'site-officiel.org', delay: .1 });
    shieldCheck(ctx, lt, { cx: CX, cy: 940, size: 170, state: 'ok', delay: 1.0 });
    tooltip(ctx, lt, { x: 340, y: 1090, text: 'télécharge ici', delay: 1.6, color: C.red }); }
];

function mainFrame(t) {
  BEATS.forEach((fn, i) => sc(t, i, lt => { ctx.translate(0, lt * 6); fn(lt, t); }));
  // 7. appel à l'action
  if (t >= NARR[7][0] && t < NARR[7][1]) { const k = t - NARR[7][0], WORD = 'OPEN', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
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
