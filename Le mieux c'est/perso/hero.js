// Perso principal « Le mieux c'est » — proportions Roblox (R6) :
//   1 stud = S mètres. Jambes 1×2×1, bras 1×2×1 (MÊME largeur que les jambes), torse 2×2×1, tête ≈ 1,25 stud.
// API (identique aux shorts précédents) : g (position au sol + ry), spin (rotation autour du centre du corps),
// inner, body, head, hair, armL/armR (pivot à l'épaule), legL/legR (pivot à la hanche), setFace(expression, bouche 0–1).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { drawFace, drawGlow, TEINTES } from './visages.js';
export { VISAGES } from './visages.js';

export const S = 0.4;                      // 1 stud
const LEG_H = 2 * S, TORSO_H = 2 * S, LIMB = S, TORSO_W = 2 * S, DEPTH = S, HEAD = 1.25 * S;
export const HEIGHT = LEG_H + TORSO_H + HEAD + .02;

const rbox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const plastic = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .42, metalness: 0, envMapIntensity: .7 }, o));
function mesh(g, m, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; }

// visages : 40 expressions dans visages.js (setFace('laugh'), setFace('love')…)

export function makeHero(opt = {}) {
  const o = Object.assign({ skin: '#F2CFA3', shirt: '#2F5BFF', shirtDark: '#2448c9', pants: '#2c3e5f', shoe: '#f4f4f4', sole: '#8e959c', hair: '#5a3a22' }, opt);
  const skin = plastic(o.skin, { roughness: .5 }), shirt = plastic(o.shirt), shirtD = plastic(o.shirtDark), pants = plastic(o.pants, { roughness: .55 }), shoe = plastic(o.shoe, { roughness: .35 }), sole = plastic(o.sole), hairM = plastic(o.hair, { roughness: .55 });
  const P = {}; const g = new THREE.Group(); P.g = g;
  P.spin = new THREE.Group(); P.spin.position.y = 1.0; g.add(P.spin);
  P.inner = new THREE.Group(); P.inner.position.y = -1.0; P.spin.add(P.inner);
  P.body = new THREE.Group(); P.inner.add(P.body);
  const r = .035;
  // torse (t-shirt) + col + bas du t-shirt
  P.torso = mesh(rbox(TORSO_W, TORSO_H, DEPTH, r), shirt, 0, LEG_H + TORSO_H / 2, 0); P.body.add(P.torso);
  P.body.add(mesh(new THREE.BoxGeometry(TORSO_W * .36, .05, .012), shirtD, 0, LEG_H + TORSO_H - .045, DEPTH / 2 + .001));
  // tête
  P.head = new THREE.Group(); P.head.position.set(0, LEG_H + TORSO_H + .01 + HEAD / 2, 0); P.body.add(P.head);
  const headM = skin.clone(), skinC = skin.color.clone(); P.head.add(mesh(rbox(HEAD, HEAD, HEAD, .13), headM, 0, 0, 0));   // matériau à part : la tête entière peut changer de couleur
  const fc = document.createElement('canvas'); fc.width = fc.height = 512; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace; ft.anisotropy = 8;
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(HEAD * .96, HEAD * .96), new THREE.MeshStandardMaterial({ map: ft, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }));
  fp.position.set(0, -.01, HEAD / 2 + .002); P.head.add(fp);
  const gc = document.createElement('canvas'); gc.width = gc.height = 512; const gt = new THREE.CanvasTexture(gc); gt.colorSpace = THREE.SRGBColorSpace; fp.material.emissiveMap = gt; fp.material.emissive = new THREE.Color('#000000');   // lueur des yeux rouges
  let last = ''; P.setFace = (e, op = 0) => { const k = e + Math.round(op * 8); if (k === last) return; last = k; drawFace(fc.getContext('2d'), e, op, { teteTeinte: true }); const T = TEINTES[e]; headM.color.copy(skinC); if (T) headM.color.lerp(new THREE.Color(T[0]), T[1]); ft.needsUpdate = true; const glow = e.startsWith('redeyes'); if (glow) { drawGlow(gc.getContext('2d'), e); gt.needsUpdate = true; } fp.material.emissive.set(glow ? '#ffffff' : '#000000'); };
  // cheveux (accessoire Roblox : calotte + mèche avant + arrière)
  P.hair = new THREE.Group(); P.head.add(P.hair); const h = HEAD / 2;
  P.hair.add(mesh(rbox(HEAD + .04, .12, HEAD + .04, .05), hairM, 0, h - .03, -.005));
  P.hair.add(mesh(rbox(HEAD + .04, HEAD * .62, .1, .04), hairM, 0, h * .38, -h - .03));
  [-1, 1].forEach(s => P.hair.add(mesh(rbox(.06, HEAD * .45, HEAD * .9, .025), hairM, s * (h + .015), h * .45, -.03)));
  for (let i = 0; i < 3; i++) { const m = mesh(rbox(.17, .11, .1, .04), hairM, -.13 + i * .13, h - .05, h - .01); m.rotation.z = -.25 + i * .12; P.hair.add(m); }
  // bras : MÊME section que les jambes (1×1 stud), pivot à l'épaule, manche courte du t-shirt en haut
  [-1, 1].forEach(sd => {
    const a = new THREE.Group(); a.position.set(sd * (TORSO_W / 2 + LIMB / 2), LEG_H + TORSO_H - .06, 0); P.body.add(a);
    const top = .06, sleeve = .3, armH = TORSO_H;
    a.add(mesh(rbox(LIMB, sleeve, DEPTH, r), shirt, 0, top - sleeve / 2, 0));
    a.add(mesh(rbox(LIMB - .004, armH - sleeve, DEPTH - .004, r), skin, 0, top - sleeve - (armH - sleeve) / 2, 0));
    P[sd < 0 ? 'armL' : 'armR'] = a;
    // jambes : 1×2×1 stud, jean + basket de la même largeur
    const l = new THREE.Group(); l.position.set(sd * LIMB / 2, LEG_H, 0); P.inner.add(l);
    l.add(mesh(rbox(LIMB - .006, LEG_H - .16, DEPTH, r), pants, 0, -(LEG_H - .16) / 2, 0));
    l.add(mesh(rbox(LIMB - .006, .16, DEPTH + .02, .04), shoe, 0, -LEG_H + .08 + .01, .01));
    l.add(mesh(rbox(LIMB - .004, .035, DEPTH + .03, .015), sole, 0, -LEG_H + .018, .012));
    P[sd < 0 ? 'legL' : 'legR'] = l;
  });
  P.setFace('neutral', 0);
  return P;
}
