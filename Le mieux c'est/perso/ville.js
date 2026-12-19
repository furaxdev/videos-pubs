// Ville style Roblox — « Le mieux c'est ». Une ville entière en un appel :
//   const V = makeVille(scene);   V.update(t)  (voitures qui roulent, passants qui marchent, eau de la fontaine)
// Plan : grille 5 × 5 pâtés (28 m) séparés par des rues de 12 m (2 voies + stationnement), trottoirs, feux, lampadaires.
//   Centre : parc avec fontaine. Autour : tours de bureaux (centre-ville), commerces + immeubles, puis maisons.
//   Lieux spéciaux : resto « Le mieux c'est », police, hôpital, école, banque, station-service, pizzeria, café…
// V.lieux.<nom> = { pos (devant la porte, sur le trottoir), ry (direction pour faire face à la porte) } pour placer les persos.
// Géométrie fusionnée par matériau (peu d'appels de rendu) : la ville entière se rend vite, même en logiciel.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeHero } from './hero.js';

const N = 5, B = 28, S = 12, SW = 3, L = N * B + (N + 1) * S, H = L / 2;
export const VILLE = { N, B, S, SW, L };
export const roadC = k => -H + S / 2 + k * (B + S);            // centre de la rue k (0..N)
export const blockMin = i => -H + S + i * (B + S);
export const blockC = i => blockMin(i) + B / 2;

// ---------- matériaux & textures
const mats = new Map();
const M = (c, o = {}) => { o = Object.assign({}, o); delete o.metalness; if (!o.emissive) o.roughness = .55; const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .55, metalness: 0 }, o))); return mats.get(k); };
// picots Roblox (studs) : texture blanche multipliée par la couleur de la pièce, 2 × 2 picots par case, posée seulement sur les faces du dessus
const STUD = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const cx = 32 + i * 64, cy = 32 + j * 64, r = 19;
    x.fillStyle = 'rgba(0,0,0,.20)'; x.beginPath(); x.arc(cx + 3, cy + 4, r, 0, 7); x.fill();
    const g = x.createLinearGradient(cx - r, cy - r, cx + r, cy + r); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#d2d2d2'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.strokeStyle = 'rgba(0,0,0,.10)'; x.lineWidth = 2; x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
function canvasTex(w, h, draw, rep = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
// une case = 1 étage × 1 travée
function texFenetre(mur, cadre, verre, o = {}) {
  return canvasTex(128, 128, (x, w, h) => {
    x.fillStyle = mur; x.fillRect(0, 0, w, h);
    if (o.bande) { x.fillStyle = o.bande; x.fillRect(0, h - 12, w, 12); }
    const fx = o.grand ? 14 : 30, fy = o.grand ? 16 : 26, fw = o.grand ? 100 : 68, fh = o.grand ? 84 : 70;
    x.fillStyle = cadre; x.fillRect(fx - 8, fy - 8, fw + 16, fh + 16);
    x.fillStyle = verre[0]; x.fillRect(fx, fy, fw, fh);
    x.fillStyle = verre[1]; x.fillRect(fx, fy + fh * .62, fw, fh * .38);             // bas de vitre plus sombre (2 tons plats)
    x.fillStyle = 'rgba(255,255,255,.45)'; x.fillRect(fx + 6, fy + 6, 8, fh * .45);  // petit reflet carré
    if (o.volets) { x.fillStyle = o.volets; x.fillRect(fx - 24, fy - 8, 14, fh + 16); x.fillRect(fx + fw + 10, fy - 8, 14, fh + 16); }
  });
}
const texVitrine = cadre => canvasTex(128, 128, (x, w, h) => { x.fillStyle = cadre; x.fillRect(0, 0, w, h); x.fillStyle = '#8fc4ef'; x.fillRect(10, 24, w - 20, h - 34); x.fillStyle = '#6aa6d8'; x.fillRect(10, 24 + (h - 34) * .6, w - 20, (h - 34) * .4); x.fillStyle = 'rgba(255,255,255,.45)'; x.fillRect(18, 30, 8, 40); });
const texMaison = (mur, volets) => texFenetre(mur, '#ffffff', ['#9fd0ff', '#78b4ea'], { volets });
const V1 = ['#9fd0ff', '#78b4ea'];
const TX = {   // palette « BrickColor » : Bright red, Brick yellow, Institutional white, Medium stone grey, Nougat…
  brique: texFenetre('#c4281c', '#f2f3f3', V1), beige: texFenetre('#d7c59a', '#ffffff', V1, { bande: '#c2ad7f' }),
  blanc: texFenetre('#f2f3f3', '#0d69ac', V1, { bande: '#d9dcdc' }), gris: texFenetre('#a3a2a5', '#f2f3f3', V1),
  rose: texFenetre('#cc8e69', '#ffffff', V1, { bande: '#b47552' }),
  bleuTour: texFenetre('#0d69ac', '#f2f3f3', V1, { grand: 1 }), vertTour: texFenetre('#4b974b', '#f2f3f3', V1, { grand: 1 }),
  grisTour: texFenetre('#635f62', '#a3a2a5', V1, { grand: 1 }), orTour: texFenetre('#f5cd30', '#635f62', V1, { grand: 1 }),
  vitrine: texVitrine('#1b2a35'), vitrineB: texVitrine('#f2f3f3'),
  maisonJ: texMaison('#f5cd30', '#0d69ac'), maisonB: texMaison('#80bbdb', '#0d69ac'), maisonR: texMaison('#ff9494', '#694028'), maisonV: texMaison('#a4bd47', '#27462d'), maisonW: texMaison('#f2f3f3', '#c4281c'),
};
const MUR = { brique: '#c4281c', beige: '#d7c59a', blanc: '#f2f3f3', gris: '#a3a2a5', rose: '#cc8e69', bleuTour: '#0d69ac', vertTour: '#4b974b', grisTour: '#635f62', orTour: '#f5cd30', vitrine: '#1b2a35', vitrineB: '#f2f3f3', maisonJ: '#f5cd30', maisonB: '#80bbdb', maisonR: '#ff9494', maisonV: '#a4bd47', maisonW: '#f2f3f3' };
const facMats = {}; const facade = (k) => facMats[k] || (facMats[k] = Object.assign(new THREE.MeshStandardMaterial({ map: TX[k], roughness: .55, metalness: 0 }), { userData: { coin: MUR[k] } }));

// ---------- collecteur de géométries (fusion par matériau)
function makeBins(studTile = 0) {
  const bins = new Map(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const put = (geo, mat, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => {
    let g = geo.index ? geo.toNonIndexed() : geo.clone(); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    q.setFromEuler(e.set(rx, ry, rz)); m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(1, 1, 1)); g.applyMatrix4(m4);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!bins.has(mat)) bins.set(mat, []); bins.get(mat).push(g);
  };
  const studMats = new Map();
  const build = (parent) => { for (const [mat, gs] of bins) { const geo = mergeGeometries(gs); let m2 = mat;
    if (studTile && !mat.map && !mat.transparent && mat.emissive.getHex() === 0) {
      const P = geo.attributes.position, Nn = geo.attributes.normal, U = geo.attributes.uv;
      for (let i = 0; i < P.count; i++) { if (Nn.getY(i) > .7) U.setXY(i, P.getX(i) / studTile, P.getZ(i) / studTile); else U.setXY(i, .02, .02); }   // côtés : zone unie de la texture
      if (!studMats.has(mat)) { const c = mat.clone(); c.map = STUD; studMats.set(mat, c); } m2 = studMats.get(mat);
    }
    const m = new THREE.Mesh(geo, m2); m.castShadow = true; m.receiveShadow = true; parent.add(m); } };
  return { put, build };
}
// pièces aux arêtes arrondies (look « plastique » Roblox) ; les pièces très fines (marquages) restent des boîtes simples
const boxCache = new Map();
const box = (w, h, d) => { const m = Math.min(w, h, d); if (m < .05) return new THREE.BoxGeometry(w, h, d);
  const k = [w, h, d].map(v => v.toFixed(3)).join(); if (!boxCache.has(k)) boxCache.set(k, new RoundedBoxGeometry(w, h, d, 2, Math.min(.35, m * .22))); return boxCache.get(k); };
const cyl = (r1, r2, h, n = 12) => new THREE.CylinderGeometry(r1, r2, h, n);
// mur plat texturé (une case de texture = tw × th mètres)
function wallGeo(w, h, tw, th, v0 = 0) { const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tw, v0 + uv.getY(i) * h / th); return g; }

// ---------- enseignes (texte) — maillages séparés
function enseigne(text, bg, fg, w, h, o = {}) {
  const tex = canvasTex(512, Math.round(512 * h / w), (x, W, Hh) => { x.fillStyle = bg; x.fillRect(0, 0, W, Hh); x.strokeStyle = o.bord || 'rgba(255,255,255,.7)'; x.lineWidth = 10; x.strokeRect(8, 8, W - 16, Hh - 16);
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; let fs = Hh * .62; x.font = `900 ${fs}px Arial Black, Arial, sans-serif`; while (x.measureText(text).width > W * .86) { fs *= .92; x.font = `900 ${fs}px Arial Black, Arial, sans-serif`; } x.fillText(text, W / 2, Hh / 2 + fs * .04); }, false);
  const g = new THREE.Group(); const back = new THREE.Mesh(box(w + .16, h + .16, .14), M(o.cadre || '#2a2d33')); back.castShadow = true; g.add(back);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .5, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: .18 })); f.position.z = .075; g.add(f); return g;
}

// ---------- voitures
export function makeVoiture(type = 'berline', couleur = '#d33a3a') {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; body.add(m); return m; };
  const peint = M(couleur), vitre = M('#3c5a78'), pneu = M('#1b1b1b'), jante = M('#a3a2a5');
  const phare = M('#fff6d6', { emissive: '#fff1c4', emissiveIntensity: .6 }), feu = M('#d01818', { emissive: '#a00000', emissiveIntensity: .5 });
  let len = 4.2, wid = 1.9, hb = .75;
  if (type === 'bus') { len = 11; wid = 2.5; hb = 2.6; }
  if (type === 'camion') { len = 7; wid = 2.3; hb = 1.2; }
  const y0 = .38;
  if (type === 'bus') { add(box(wid, hb, len), peint, 0, y0 + hb / 2 + .05, 0); add(box(wid + .02, .9, len - 1.2), vitre, 0, y0 + 1.75, -.3); add(box(wid - .2, 1.1, .05), vitre, 0, y0 + 1.6, len / 2 + .01); add(box(wid + .03, .25, len + .02), M('#f4f1ea'), 0, y0 + 1.15, 0); }
  else if (type === 'camion') { add(box(wid, 1.3, 2.0), peint, 0, y0 + 1.05, len / 2 - 1.0); add(box(wid - .1, .55, .05), vitre, 0, y0 + 1.35, len / 2 + .01); add(box(wid + .1, 2.4, len - 2.2), M('#f2f2ef'), 0, y0 + 1.45, -1.05); add(box(wid, .35, len), M('#3a3d42'), 0, y0 + .25, 0); }
  else {
    const suv = type === 'suv' || type === 'police'; const hc = suv ? .75 : .62;
    add(box(wid, hb, len), peint, 0, y0 + hb / 2 + .05, 0);
    add(box(wid - .15, hc, len * .5), peint, 0, y0 + hb + hc / 2, -.25);
    add(box(wid - .1, hc - .14, len * .5 + .02), vitre, 0, y0 + hb + hc / 2 + .02, -.25);
    add(box(wid - .25, hc - .14, .04), vitre, 0, y0 + hb + hc / 2 + .02, -.25 + len * .25 + .01);
    if (type === 'taxi') { const s = enseigne('TAXI', '#ffd23f', '#1d1d1d', .8, .28, { cadre: '#1d1d1d' }); s.position.set(0, y0 + hb + hc + .2, -.25); body.add(s); }
    if (type === 'police') { add(box(wid + .01, .3, len * .6), M('#ffffff'), 0, y0 + hb * .55, .1); add(box(.5, .16, .3), M('#2255ff', { emissive: '#2255ff', emissiveIntensity: 1.2 }), -.3, y0 + hb + hc + .08, -.25); add(box(.5, .16, .3), M('#ff2233', { emissive: '#ff2233', emissiveIntensity: 1.2 }), .3, y0 + hb + hc + .08, -.25); }
  }
  [-1, 1].forEach(s => { add(box(.32, .16, .05), phare, s * (wid / 2 - .3), y0 + hb * .55, len / 2 + .01); add(box(.32, .14, .05), feu, s * (wid / 2 - .3), y0 + hb * .55, -len / 2 - .01); });
  add(box(wid + .04, .18, .2), M('#3a3d42'), 0, y0 + .2, len / 2); add(box(wid + .04, .18, .2), M('#3a3d42'), 0, y0 + .2, -len / 2);
  const ax = type === 'bus' ? [len / 2 - 1.8, -len / 2 + 2] : [len / 2 - .85, -len / 2 + .85];
  g.roues = [];
  ax.forEach(z => [-1, 1].forEach(s => { const r = new THREE.Group(); r.position.set(s * (wid / 2 - .05), .38, z); body.add(r); const p = new THREE.Mesh(cyl(.38, .38, .3, 18), pneu); p.rotation.z = Math.PI / 2; p.castShadow = true; r.add(p); const j = new THREE.Mesh(cyl(.2, .2, .32, 12), jante); j.rotation.z = Math.PI / 2; r.add(j); g.roues.push(r); }));
  g.len = len; g.body = body; return g;
}

// ---------- la ville
export function makeVille(sc, o = {}) {
  // échelle Roblox : la ville est construite en mètres « réels » puis agrandie ×E pour coller aux persos (2,1 m, jambes courtes)
  //   → voiture ≈ hauteur d'un perso, porte ≈ 1,6 × perso, étage ≈ 2,3 × perso. Les passants restent à l'échelle 1 (groupe V.gp).
  const E = o.echelle ?? 1.5;
  const V = { g: new THREE.Group(), gp: new THREE.Group(), lieux: {}, voitures: [], passants: [], E, trottoir: .2 * E,
    roadC: k => roadC(k) * E, blockC: i => blockC(i) * E, L: L * E }; V.g.scale.setScalar(E); sc.add(V.g, V.gp);
  const Bn = makeBins(.8 / E), put = Bn.put;   // 1 picot = 1 stud = 0,4 m à l'échelle des persos
  let seed = o.seed || 12345; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)];
  // sol : herbe autour, bitume sur toute la ville
  const hT = STUD.clone(); hT.repeat.set(3000 * E / .8, 3000 * E / .8); hT.needsUpdate = true;
  const herbe = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ color: '#4b974b', map: hT, roughness: .6 })); herbe.rotation.x = -Math.PI / 2; herbe.position.y = -.4; herbe.receiveShadow = true; V.g.add(herbe);
  const bitume = new THREE.Mesh(new THREE.PlaneGeometry(L + 6, L + 6), M('#3a3a3c')); bitume.rotation.x = -Math.PI / 2; bitume.receiveShadow = true; V.g.add(bitume);
  const blanc = M('#f2f3f3'), jaune = M('#f5cd30'), trottoir = M('#a3a2a5'), bordure = M('#635f62'), beton = M('#c7c7c7'), gazon = M('#4b974b');
  // marquages : pointillés au centre des rues, passages piétons aux carrefours
  for (let k = 0; k <= N; k++) {
    const c = roadC(k);
    for (let i = 0; i < N; i++) { const a = blockMin(i), b = a + B;
      for (let s = a + 2; s < b - 2; s += 5) { put(box(2.4, .02, .18), blanc, s + 1.2, .011, c); put(box(.18, .02, 2.4), blanc, c, .011, s + 1.2); }
      [a + 1.3, b - 1.3].forEach(p => { for (let r = -4.5; r <= 4.5; r += 1.5) { put(box(1.8, .02, .7), blanc, p, .012, c + r); put(box(.7, .02, 1.8), blanc, c + r, .012, p); } });
    }
  }
  const lampe = M('#fff4d0', { emissive: '#ffe9a8', emissiveIntensity: .8 }), metal = M('#635f62'), vert = M('#287f47'), vert2 = M('#4b974b'), tronc = M('#694028');
  const arbre = (x, z, s = 1) => { const r = rnd() * 1.5; put(box(.45 * s, 2.6 * s, .45 * s), tronc, x, 1.3 * s, z, r); put(box(2.8 * s, 1.8 * s, 2.8 * s), rnd() < .5 ? vert : vert2, x, 3.2 * s, z, r); put(box(1.8 * s, 1.2 * s, 1.8 * s), vert2, x, 4.7 * s, z, r + .4); };   // arbre en blocs
  const lampadaire = (x, z, ry) => { put(box(.22, 6.2, .22), metal, x, 3.1, z); put(box(.12, .12, 1.6), metal, x + Math.sin(ry) * .75, 6.1, z + Math.cos(ry) * .75, ry); put(box(.5, .14, .7), lampe, x + Math.sin(ry) * 1.45, 6.0, z + Math.cos(ry) * 1.45, ry); };
  const feuRouge = (x, z, ry) => { put(box(.2, 4.2, .2), metal, x, 2.3, z); put(box(.42, 1.15, .34), M('#22252a'), x, 4.1, z, ry);
    [['#ff3030', .38], ['#ffc020', 0], ['#30e060', -.38]].forEach(([c, dy], i) => put(box(.24, .24, .06), M(c, { emissive: c, emissiveIntensity: i === 2 ? 1.4 : .15 }), x + Math.sin(ry) * .18, 4.1 + dy, z + Math.cos(ry) * .18, ry)); };
  // ---------- types de pâtés
  const plan = ['RRCRR', 'RCTCR', 'ETPTH', 'RCTCR', 'RRCRR'];      // ligne j (z), colonne i (x)
  const specials = { '1,3': 'resto', '3,1': 'police', '1,1': 'banque', '2,0': 'station', '3,3': 'pizza', '2,4': 'cafe' };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x0 = blockMin(i), z0 = blockMin(j), cx = blockC(i), cz = blockC(j), t = plan[j][i];
    // trottoir (dalle surélevée) + bordure
    put(box(B, .2, B), trottoir, cx, .1, cz); put(box(B + .1, .14, B + .1), bordure, cx, .07, cz);
    // lampadaires, arbres d'alignement, feux aux coins
    [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([sx, sz]) => {
      for (let u = -9; u <= 9; u += 9) { const px = sx ? cx + sx * (B / 2 - .5) : cx + u, pz = sz ? cz + sz * (B / 2 - .5) : cz + u; if (u === 0) arbre(sx ? cx + sx * (B / 2 - 1.2) : cx + 4.5, sz ? cz + sz * (B / 2 - 1.2) : cz + 4.5, .8); else lampadaire(px, pz, Math.atan2(sx, sz)); }
    });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => feuRouge(cx + sx * (B / 2 - .6), cz + sz * (B / 2 - .6), Math.atan2(sx, sz) + Math.PI));
    const inner = B - 2 * SW;
    if (t === 'P') parc(cx, cz, inner);
    else if (t === 'T') { // tours de bureaux : 1 grande ou 2 moyennes
      const tex = pick(['bleuTour', 'vertTour', 'grisTour', 'orTour']);
      if (rnd() < .5) tour(cx, cz, 16, 16, 46 + rnd() * 30, tex); else { tour(cx - 5.5, cz - 4, 9, 12, 28 + rnd() * 18, tex); tour(cx + 5.5, cz + 4, 9, 12, 34 + rnd() * 22, pick(['bleuTour', 'grisTour', 'vertTour'])); }
    }
    else if (t === 'E') ecole(cx, cz, inner);
    else if (t === 'H') hopital(cx, cz, inner);
    else for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
      const lx = x0 + SW + (a + .5) * inner / 2, lz = z0 + SW + (b + .5) * inner / 2, face = b === 1 ? 0 : Math.PI;   // façade vers la rue la plus proche (z)
      const sp = specials[`${i},${j}`];
      if (sp && a === 0 && b === 1) special(sp, lx, lz, face);
      else if (t === 'R') maison(lx, lz, face);
      else immeuble(lx, lz, face, a + b * 2);
    }
  }
  // ---------- bâtiments
  function boite(x, z, w, d, y0, h, ry, mats, tw = 3, th = 3.2) {    // 4 murs texturés + toit plat (mats: [face, côtés, toit])
    const [mf, ms, mt] = mats, c = Math.cos(ry), s = Math.sin(ry);
    const P = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    let p = P(0, d / 2); put(wallGeo(w, h, tw, th), mf, p[0], y0 + h / 2, p[1], ry);
    p = P(0, -d / 2); put(wallGeo(w, h, tw, th), ms, p[0], y0 + h / 2, p[1], ry + Math.PI);
    p = P(w / 2, 0); put(wallGeo(d, h, tw, th), ms, p[0], y0 + h / 2, p[1], ry + Math.PI / 2);
    p = P(-w / 2, 0); put(wallGeo(d, h, tw, th), ms, p[0], y0 + h / 2, p[1], ry - Math.PI / 2);
    put(box(w, .3, d), mt, x, y0 + h + .15, z, ry);
    const mc = mf.map ? M(ms.userData.coin || mf.userData.coin || '#e8e8e8') : mf;     // angles arrondis
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { const q = P(a * w / 2, b * d / 2); put(cyl(.3, .3, h, 12), mc, q[0], y0 + h / 2, q[1]); });
  }
  function rebord(x, z, w, d, y, ry, mat) { const c = Math.cos(ry), s = Math.sin(ry); [[0, d / 2, w + .3, .3], [0, -d / 2, w + .3, .3], [w / 2, 0, .3, d], [-w / 2, 0, .3, d]].forEach(([lx, lz, bw, bd]) => put(box(bw, .6, bd), mat, x + lx * c + lz * s, y + .3, z - lx * s + lz * c, ry)); }
  function toitTechnique(x, z, y, w, d) { put(box(2, 1.2, 1.6), M('#b9bec5'), x - w * .2, y + .6, z + d * .15); put(box(1.4, .9, 1.4), M('#aab0b8'), x + w * .2, y + .45, z - d * .2);
    if (rnd() < .5) { put(cyl(1.1, 1.1, 2, 14), M('#8a6a4a'), x + w * .15, y + 2.4, z + d * .2); [-1, 1].forEach(a => [-1, 1].forEach(b => put(cyl(.08, .08, 1.4, 6), metal, x + w * .15 + a * .7, y + .7, z + d * .2 + b * .7))); } }
  function tour(x, z, w, d, h, tex) {
    const m = facade(tex); boite(x, z, w, d, 0, h, 0, [m, m, M('#59616b')], 3, 3.6);
    put(box(w + .4, 4.2, d + .4), M('#635f62'), x, 2.1, z);   // socle
    put(box(4, 3.4, .2), facade('vitrine'), x, 1.8, z + d / 2 + .3); put(box(4, 3.4, .2), facade('vitrine'), x, 1.8, z - d / 2 - .3);
    rebord(x, z, w, d, h, 0, M('#cfd6dd'));
    const h2 = h * .12; boite(x, z, w * .6, d * .6, h + .3, h2, 0, [m, m, M('#59616b')], 3, 3.6);
    put(cyl(.12, .2, 7, 8), metal, x, h + h2 + 3.8, z); put(new THREE.SphereGeometry(.25, 8, 6), M('#ff3030', { emissive: '#ff2020', emissiveIntensity: 1 }), x, h + h2 + 7.3, z);
  }
  function immeuble(x, z, ry, k) {
    const w = 9, d = 9, h = 9.6 + Math.floor(rnd() * 4) * 3.2, tex = pick(['brique', 'beige', 'blanc', 'gris', 'rose']), m = facade(tex);
    const commerce = rnd() < .75;
    if (commerce) { boite(x, z, w, d, 0, 4, ry, [facade('vitrine'), M('#e0dcd4'), M('#bfc3c8')], 3, 4); boite(x, z, w, d, 4, h - 4, ry, [m, m, M('#7c838b')]);
      const nom = pick(['BOULANGERIE', 'FLEURS', 'JOUETS', 'MODE', 'PHARMACIE', 'TABAC', 'SPORT', 'COIFFEUR', 'MUSIQUE', 'LIBRAIRIE', 'GAMING', 'SUSHI', 'KEBAB', 'OPTIQUE']);
      const col = pick([['#2f5bff', '#ffffff'], ['#d33a3a', '#ffffff'], ['#12b76a', '#ffffff'], ['#ffb020', '#1d1d1d'], ['#7a3cff', '#ffffff'], ['#1d1d1d', '#ffd23f']]);
      store(x, z, w, d, ry, nom, col);
    } else boite(x, z, w, d, 0, h, ry, [m, m, M('#7c838b')]);
    rebord(x, z, w, d, h, ry, M('#d8d4cc')); toitTechnique(x, z, h + .3, w, d);
  }
  function store(x, z, w, d, ry, nom, [bg, fg]) {     // enseigne + auvent rayé + porte, sur la façade (côté +z local tourné de ry)
    const c = Math.cos(ry), s = Math.sin(ry), fx = x + s * (d / 2), fz = z + c * (d / 2);
    const e = enseigne(nom, bg, fg, w * .8, 1.1); e.position.set(fx + s * .1, 4.7, fz + c * .1); e.rotation.y = ry; V.g.add(e);
    const aw = canvasTex(256, 64, (xx, W, Hh) => { for (let i = 0; i < 8; i++) { xx.fillStyle = i % 2 ? '#ffffff' : bg; xx.fillRect(i * 32, 0, 32, Hh); } }, false);
    const auvent = new THREE.Mesh(box(w * .9, .12, 1.8), new THREE.MeshStandardMaterial({ map: aw, roughness: .7 })); auvent.position.set(fx + s * .9, 3.75, fz + c * .9); auvent.rotation.set(0, ry, 0); auvent.rotateX(.28); auvent.castShadow = true; V.g.add(auvent);
    put(box(1.3, 2.2, .12), M('#3a2a1e'), fx + s * .06 - c * (w * .25), 1.3, fz + c * .06 + s * (w * .25), ry);
  }
  function maison(x, z, ry) {
    const tex = pick(['maisonJ', 'maisonB', 'maisonR', 'maisonV', 'maisonW']), toit = pick(['#c4281c', '#635f62', '#694028', '#0d69ac', '#27462d']);
    const w = 7.5, d = 7, h = 5.6, c = Math.cos(ry), s = Math.sin(ry);
    put(box(10.6, .06, 10.6), gazon, x, .23, z);                                   // jardin
    boite(x, z - c * .6, w, d, .2, h, ry, [facade(tex), facade(tex), M('#ddd')], 2.5, 2.8);
    const sh = new THREE.Shape(); sh.moveTo(-w / 2 - .5, 0); sh.lineTo(w / 2 + .5, 0); sh.lineTo(0, 2.6); sh.closePath();
    const rg = new THREE.ExtrudeGeometry(sh, { depth: d + .8, bevelEnabled: false }); rg.translate(0, 0, -(d + .8) / 2);
    put(rg, M(toit, { roughness: .7 }), x, h + .2, z - c * .6, ry);
    put(box(.7, 1.6, .7), M('#8a8f96'), x - c * 2 + s * -1, h + 2.2, z + s * 2 - c * 1.2, ry);   // cheminée
    const fx = x + s * (d / 2 - .6 + .05), fz = z + c * (d / 2 - .6 + .05);
    put(box(1.2, 2.2, .14), M('#7a4b2a'), fx, 1.3, fz, ry); put(box(1.8, .2, 1.2), beton, fx + s * .5, .3, fz + c * .5, ry);
    // haie basse + boîte aux lettres + arbre
    [-1, 1].forEach(q => put(box(.6, .8, 3.2), M('#3f8a3a', { roughness: 1 }), x + c * q * 5 + s * 3.4, .6, z - s * q * 5 + c * 3.4, ry));
    put(box(.3, 1.1, .3), M('#2f5bff'), x + c * 2.8 + s * 4.6, .75, z - s * 2.8 + c * 4.6, ry);
    if (rnd() < .7) arbre(x - c * 3.6 - s * 3.2, z + s * 3.6 - c * 3.2, .75);
  }
  function parc(cx, cz, inner) {
    put(box(inner, .08, inner), gazon, cx, .24, cz);
    put(box(inner, .1, 2.6), M('#e3d2a8', { roughness: 1 }), cx, .26, cz); put(box(2.6, .1, inner), M('#e3d2a8', { roughness: 1 }), cx, .26, cz);
    // fontaine
    put(cyl(4.2, 4.4, .8, 32), M('#c9ccd1'), cx, .6, cz); put(cyl(3.8, 3.8, .2, 32), M('#aeb4bb'), cx, .5, cz);
    V.eau = new THREE.Mesh(cyl(3.75, 3.75, .1, 32), new THREE.MeshStandardMaterial({ color: '#3fa0e6', roughness: .05, metalness: .3, transparent: true, opacity: .85 })); V.eau.position.set(cx, .85, cz); V.g.add(V.eau);
    put(cyl(.5, .7, 2.6, 16), M('#c9ccd1'), cx, 1.8, cz); put(cyl(1.6, .4, .5, 20), M('#c9ccd1'), cx, 3.2, cz);
    V.jet = []; for (let i = 0; i < 10; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), new THREE.MeshStandardMaterial({ color: '#8fd0ff', transparent: true, opacity: .8, roughness: .1 })); V.g.add(d); V.jet.push(d); }
    V.fontaine = new THREE.Vector3(cx, 3.5, cz);
    // bancs, arbres, parterres
    const banc = (x, z, ry) => { put(box(1.8, .08, .42), M('#8a5a32'), x, .2 + .33, z, ry); put(box(1.8, .32, .07), M('#8a5a32'), x - Math.sin(ry) * .2, .2 + .55, z - Math.cos(ry) * .2, ry); [-1, 1].forEach(q => put(box(.07, .33, .38), metal, x + Math.cos(ry) * q * .75, .2 + .165, z - Math.sin(ry) * q * .75, ry)); };
    [[-6, 0, Math.PI / 2], [6, 0, -Math.PI / 2], [0, -6, 0], [0, 6, Math.PI]].forEach(([a, b, r]) => banc(cx + a, cz + b, r));
    [[-7, -7], [7, -7], [-7, 7], [7, 7], [-9, -3.5], [9, 3.5], [3.5, -9], [-3.5, 9]].forEach(([a, b]) => arbre(cx + a, cz + b, 1.1));
    [[-4.5, -4.5], [4.5, 4.5], [4.5, -4.5], [-4.5, 4.5]].forEach(([a, b]) => { put(cyl(1.2, 1.2, .4, 16), M('#7a5232'), cx + a, .4, cz + b); for (let f = 0; f < 6; f++) put(new THREE.SphereGeometry(.25, 8, 6), M(['#ff5d8f', '#ffd23f', '#ffffff', '#ff8a3d'][f % 4]), cx + a + Math.cos(f) * .7, .75, cz + b + Math.sin(f) * .7); });
    V.lieux.parc = { pos: new THREE.Vector3(cx, .2, cz + 7), ry: Math.PI };
  }
  function ecole(cx, cz, inner) {
    const m = facade('rose'); boite(cx - 2, cz - 5, 18, 8, .2, 9.6, 0, [m, m, M('#7c838b')]); rebord(cx - 2, cz - 5, 18, 8, 9.8, 0, M('#d8d4cc'));
    const e = enseigne('ÉCOLE', '#2f5bff', '#ffffff', 6, 1.3); e.position.set(cx - 2, 8.6, cz - .9); V.g.add(e);
    put(box(inner, .06, 10), M('#d77a4a', { roughness: 1 }), cx, .23, cz + 5.5);    // cour / terrain
    put(box(.15, .02, 8), blanc, cx, .27, cz + 5.5); [[-7], [7]].forEach(([a]) => { put(cyl(.08, .08, 3, 8), metal, cx + a, 1.7, cz + 5.5); put(box(.1, 1, 1.4), blanc, cx + a - Math.sign(a) * .1, 3.2, cz + 5.5); });
    put(cyl(.06, .06, 9, 8), metal, cx + 9, 4.7, cz - 2); put(box(.05, 1.2, 1.8), M('#2f5bff'), cx + 9, 8.4, cz - 1.05);
    V.lieux.ecole = { pos: new THREE.Vector3(cx - 2, .2, cz + B / 2 - 1.5), ry: Math.PI };
  }
  function hopital(cx, cz, inner) {
    const m = facade('blanc'); boite(cx, cz - 2, 18, 12, .2, 22, 0, [m, m, M('#7c838b')]); rebord(cx, cz - 2, 18, 12, 22.2, 0, M('#e6e6e6'));
    put(box(5, 3, 3), M('#f4f4f2'), cx, 1.7, cz + 5.2);
    const e = enseigne('HÔPITAL', '#ffffff', '#d33a3a', 8, 1.5, { cadre: '#d33a3a' }); e.position.set(cx, 19.8, cz + 4.1); V.g.add(e);
    put(box(3, .8, .2), M('#d33a3a', { emissive: '#d33a3a', emissiveIntensity: .4 }), cx, 16.5, cz + 4.12); put(box(.8, 3, .2), M('#d33a3a', { emissive: '#d33a3a', emissiveIntensity: .4 }), cx, 16.5, cz + 4.12);
    put(cyl(3, 3, .05, 24), M('#2f9e5a'), cx, 22.5, cz - 2); put(box(3.5, .06, .6), blanc, cx, 22.55, cz - 2); put(box(.6, .06, 3.5), blanc, cx - 1.2, 22.55, cz - 2); put(box(.6, .06, 3.5), blanc, cx + 1.2, 22.55, cz - 2);  // H d'hélico
    const amb = makeVoiture('camion', '#ffffff'); amb.position.set(cx + 5, .2, cz + 9); amb.rotation.y = Math.PI / 2; V.g.add(amb);
    V.lieux.hopital = { pos: new THREE.Vector3(cx, .2, cz + B / 2 - 1.5), ry: Math.PI };
  }
  function special(type, x, z, ry) {
    const c = Math.cos(ry), s = Math.sin(ry), w = 9, d = 9;
    const front = new THREE.Vector3(x + s * (d / 2 + 2.6), .2, z + c * (d / 2 + 2.6));
    if (type === 'resto') {      // LE resto de la série
      boite(x, z, w, d, 0, 4.2, ry, [facade('vitrineB'), M('#f1e5d0'), M('#bfc3c8')], 3, 4.2); boite(x, z, w, d, 4.2, 4.2, ry, [facade('beige'), facade('beige'), M('#7c838b')]);
      rebord(x, z, w, d, 8.4, ry, M('#b3122a'));
      store(x, z, w, d, ry, 'LE MIEUX C’EST', ['#b3122a', '#ffffff']);
      // terrasse : tables + parasols
      [-2.6, 2.6].forEach(q => { const tx = x + s * (d / 2 + 2.4) + c * q, tz = z + c * (d / 2 + 2.4) - s * q;
        put(cyl(.55, .55, .05, 16), M('#f4f1ea'), tx, .2 + .47, tz); put(cyl(.05, .05, .47, 8), metal, tx, .2 + .235, tz); put(cyl(.06, .06, 2.6, 8), metal, tx, 1.6, tz); put(new THREE.ConeGeometry(1.5, .6, 12), M('#b3122a'), tx, 2.9, tz);
        [-1, 1].forEach(r => { put(box(.42, .05, .42), M('#3a2a1e'), tx + c * r * .95, .2 + .3, tz - s * r * .95); put(box(.08, .42, .42), M('#3a2a1e'), tx + c * r * 1.15, .2 + .51, tz - s * r * 1.15, ry); [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([u, v]) => put(box(.04, .3, .04), metal, tx + c * (r * .95 + u * .17) + s * v * .17, .2 + .15, tz - s * (r * .95 + u * .17) + c * v * .17)); }); });
      V.lieux.resto = { pos: front, ry: ry + Math.PI };
    } else if (type === 'police') {
      boite(x, z, w, d, 0, 7.2, ry, [facade('blanc'), facade('blanc'), M('#7c838b')]); rebord(x, z, w, d, 7.2, ry, M('#1d3f8f'));
      put(box(w + .1, 1, d + .1), M('#1d3f8f'), x, 3.8, z, ry);
      const e = enseigne('POLICE', '#1d3f8f', '#ffffff', 6, 1.2); e.position.set(x + s * (d / 2 + .12), 5.8, z + c * (d / 2 + .12)); e.rotation.y = ry; V.g.add(e);
      put(box(1.6, 2.6, .12), M('#22252a'), x + s * (d / 2 + .05), 1.3, z + c * (d / 2 + .05), ry);
      const pc = makeVoiture('police', '#1d1d1f'); pc.position.set(front.x + s * 2.7 + c * 2, 0, front.z + c * 2.7 - s * 2); pc.rotation.y = ry + Math.PI / 2; V.g.add(pc);
      V.lieux.police = { pos: front, ry: ry + Math.PI };
    } else if (type === 'banque') {
      boite(x, z, w, d, 0, 8, ry, [M('#e9e3d3'), M('#e9e3d3'), M('#7c838b')]); put(box(w + .8, 1.2, d + .8), M('#d8cfb8'), x, 8.6, z, ry);
      for (let q = -3; q <= 3; q += 2) put(cyl(.35, .4, 6.6, 14), M('#f4efe2'), x + s * (d / 2 + .7) + c * q, 3.5, z + c * (d / 2 + .7) - s * q);
      put(box(w, .3, 1.6), M('#d8cfb8'), x + s * (d / 2 + .7), 7.0, z + c * (d / 2 + .7), ry);
      const e = enseigne('BANQUE', '#1d5b3a', '#ffd23f', 5, 1); e.position.set(x + s * (d / 2 + 1.5), 7.75, z + c * (d / 2 + 1.5)); e.rotation.y = ry; V.g.add(e);
      put(box(1.8, 3, .12), M('#6b4a2a'), x + s * (d / 2 + .05), 1.6, z + c * (d / 2 + .05), ry);
      V.lieux.banque = { pos: front, ry: ry + Math.PI };
    } else if (type === 'station') {
      boite(x - c * 2.5, z + s * 2.5, 5, 5, 0, 3.4, ry, [facade('vitrine'), M('#f2f2ef'), M('#bfc3c8')], 3, 3.4);
      put(box(10, .5, 6), M('#d33a3a'), x + s * 1.5 + c * 1.5, 4.6, z + c * 1.5 - s * 1.5, ry); put(box(10.1, .15, 6.1), M('#ffffff'), x + s * 1.5 + c * 1.5, 4.3, z + c * 1.5 - s * 1.5, ry);
      [[-4, -2.4], [4, -2.4], [-4, 2.4], [4, 2.4]].forEach(([a, b]) => put(box(.3, 4.3, .3), M('#f2f2ef'), x + s * (1.5 + b) + c * (1.5 + a), 2.3, z + c * (1.5 + b) - s * (1.5 + a)));
      [-1.5, 1.5].forEach(a => { put(box(.7, 1.6, .5), M('#f2f2ef'), x + s * 1.5 + c * (1.5 + a), 1, z + c * 1.5 - s * (1.5 + a), ry); put(box(.6, .4, .52), M('#d33a3a'), x + s * 1.5 + c * (1.5 + a), 1.5, z + c * 1.5 - s * (1.5 + a), ry); });
      const e = enseigne('ESSENCE', '#d33a3a', '#ffffff', 4, .8); e.position.set(x + s * 4.6 + c * 1.5, 4.6, z + c * 4.6 - s * 1.5); e.rotation.y = ry; V.g.add(e);
      V.lieux.station = { pos: front, ry: ry + Math.PI };
    } else if (type === 'pizza' || type === 'cafe') {
      boite(x, z, w, d, 0, 4, ry, [facade('vitrine'), M('#e0dcd4'), M('#bfc3c8')], 3, 4); boite(x, z, w, d, 4, 6.4, ry, [facade('brique'), facade('brique'), M('#7c838b')]); rebord(x, z, w, d, 10.4, ry, M('#d8d4cc'));
      store(x, z, w, d, ry, type === 'pizza' ? 'PIZZA' : 'CAFÉ', type === 'pizza' ? ['#12b76a', '#ffffff'] : ['#6b3e1f', '#ffe2b0']);
      V.lieux[type] = { pos: front, ry: ry + Math.PI };
    }
  }
  // collines et arbres hors de la ville (horizon)
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, r = H + 40 + rnd() * 60; const hill = new THREE.Mesh(new THREE.SphereGeometry(30 + rnd() * 30, 16, 10), M('#6fae4f', { roughness: 1 })); hill.scale.y = .35; hill.position.set(Math.cos(a) * r * 1.6, -4, Math.sin(a) * r * 1.6); V.g.add(hill); }
  for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI * 2, r = H + 8 + rnd() * 40; arbre(Math.cos(a) * r, Math.sin(a) * r, .9 + rnd() * .6); }
  Bn.build(V.g);

  // ---------- voitures : circulation sur les rues horizontales (sens + à droite), stationnées sur les rues verticales
  const couleurs = ['#d33a3a', '#2f5bff', '#12b76a', '#ffb020', '#f4f4f2', '#1d1d1f', '#7a3cff', '#ff7a2f', '#9aa3ab'];
  for (let k = 0; k <= N; k++) for (const dir of [1, -1]) for (let n = 0; n < 3; n++) {
    const type = rnd() < .12 ? 'bus' : rnd() < .2 ? 'taxi' : rnd() < .2 ? 'suv' : rnd() < .1 ? 'camion' : 'berline';
    const car = makeVoiture(type, type === 'taxi' ? '#ffd23f' : type === 'bus' ? '#2f5bff' : pick(couleurs)); V.g.add(car);
    V.voitures.push({ g: car, type, z: roadC(k) + dir * 1.75, dir, s0: n * L / 3 + rnd() * 20 + k * 11, v: 7 + rnd() * 4 });
  }
  for (let k = 0; k <= N; k++) for (let i = 0; i < N; i++) for (const side of [-1, 1]) if (rnd() < .6) {
    const car = makeVoiture(rnd() < .2 ? 'suv' : 'berline', pick(couleurs)); car.position.set(roadC(k) + side * 4.6, 0, blockC(i) + (rnd() - .5) * 14); car.rotation.y = side > 0 ? 0 : Math.PI; V.g.add(car);
  }
  // ---------- passants : tour des pâtés sur les trottoirs
  const peaux = ['#F2CFA3', '#e0ac7e', '#c68a5c', '#8d5a3b', '#f5d7b5'], cheveux = ['#22201e', '#5a3a22', '#c99a4a', '#7a2f1e', '#e8e0d0'];
  for (let n = 0; n < (o.passants ?? 18); n++) {
    const p = makeHero({ skin: pick(peaux), shirt: pick(couleurs.concat(['#2f5bff', '#ff5d8f'])), shirtDark: '#333', pants: pick(['#2c3e5f', '#1f2228', '#6b4a2a', '#4a5a3a', '#8a8f96']), hair: pick(cheveux) });
    V.gp.add(p.g); const bi = Math.floor(rnd() * N), bj = Math.floor(rnd() * N);
    V.passants.push({ P: p, cx: blockC(bi), cz: blockC(bj), s0: rnd() * 100, v: (1.1 + rnd() * .5) * (rnd() < .5 ? 1 : -1), ph: rnd() * 6 });
  }
  const tmpV = new THREE.Vector3();
  V.update = (t) => {
    V.voitures.forEach(c => { const s = ((c.s0 + c.v * t) % L + L) % L; c.g.position.set(c.dir * (s - H), 0, c.z); c.g.rotation.y = c.dir > 0 ? Math.PI / 2 : -Math.PI / 2; c.g.roues.forEach(r => r.rotation.x = s / .38); });
    V.passants.forEach(p => {
      const side = B - 4.4, per = side * 4, s = ((p.s0 + p.v * t) % per + per) % per, seg = Math.floor(s / side), u = s - seg * side, h = side / 2;
      const pts = [[-h, -h], [h, -h], [h, h], [-h, h]], a = pts[seg], b = pts[(seg + 1) % 4];
      const x = p.cx + a[0] + (b[0] - a[0]) * u / side, z = p.cz + a[1] + (b[1] - a[1]) * u / side, dx = (b[0] - a[0]) * Math.sign(p.v), dz = (b[1] - a[1]) * Math.sign(p.v);
      p.P.g.position.set(x * E, .2 * E, z * E); p.P.g.rotation.y = Math.atan2(dx, dz);
      const w = Math.sin(t * 7 * Math.abs(p.v) / 1.3 + p.ph) * .55; p.P.legL.rotation.x = w; p.P.legR.rotation.x = -w; p.P.armL.rotation.x = -w * .8; p.P.armR.rotation.x = w * .8;
    });
    if (V.eau) { V.eau.position.y = .85 + .02 * Math.sin(t * 3); V.jet.forEach((d, i) => { const k = ((t * .9 + i / V.jet.length) % 1), a = i * 2.4; d.position.set(V.fontaine.x + Math.cos(a) * 1.5 * k, V.fontaine.y + 1.6 * k - 2.6 * k * k, V.fontaine.z + Math.sin(a) * 1.5 * k); }); }
  };
  for (const k in V.lieux) V.lieux[k].pos.multiplyScalar(E);      // lieux en coordonnées monde (devant la porte, sur le trottoir)
  V.update(0);
  return V;
}
