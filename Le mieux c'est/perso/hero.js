// Perso principal « Le mieux c'est » — proportions Roblox (R6) :
//   1 stud = S mètres. Jambes 1×2×1, bras 1×2×1 (MÊME largeur que les jambes), torse 2×2×1, tête ≈ 1,25 stud.
// API (identique aux shorts précédents) : g (position au sol + ry), spin (rotation autour du centre du corps),
// inner, body, head, hair, armL/armR (pivot à l'épaule), legL/legR (pivot à la hanche), setFace(expression, bouche 0–1).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const S = 0.4;                      // 1 stud
const LEG_H = 2 * S, TORSO_H = 2 * S, LIMB = S, TORSO_W = 2 * S, DEPTH = S, HEAD = 1.25 * S;
export const HEIGHT = LEG_H + TORSO_H + HEAD + .02;

const rbox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const plastic = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .42, metalness: 0, envMapIntensity: .7 }, o));
function mesh(g, m, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; }

// visage façon Roblox : yeux noirs ovales avec reflet, sourcils, bouche simple
function drawFace(ctx, e, open) {
  const W = 512; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, W); ctx.setTransform(2, 0, 0, 2, 0, 0);
  const eye = (x, y, sx = 1, sy = 1) => { ctx.fillStyle = '#15110e'; ctx.beginPath(); ctx.ellipse(x, y, 13 * sx, 19 * sy, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x + 4 * sx, y - 7 * sy, 4.5, 6, 0, 0, 7); ctx.fill(); };
  const brow = (x, y, a, w = 7) => { ctx.strokeStyle = '#2b1d14'; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 17, y + a); ctx.lineTo(x + 17, y - a); ctx.stroke(); };
  const smile = (r = 34, y = 150, w = 7) => { ctx.strokeStyle = '#15110e'; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(128, y, r, .22 * Math.PI, .78 * Math.PI); ctx.stroke(); };
  const mouthO = (o, y = 172) => { ctx.fillStyle = '#3b0d10'; ctx.beginPath(); ctx.ellipse(128, y, 20 + 8 * o, 6 + 20 * o, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f4f1ea'; ctx.fillRect(112, y - 6 - 18 * o, 32, 5 + 4 * o); ctx.fillStyle = '#e06b75'; ctx.beginPath(); ctx.ellipse(128, y + 8 + 10 * o, 11, 3 + 6 * o, 0, 0, 7); ctx.fill(); };
  const frown = () => { ctx.strokeStyle = '#15110e'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(128, 196, 26, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke(); };
  ctx.fillStyle = 'rgba(235,120,110,.22)'; [[66, 150], [190, 150]].forEach(([x, y]) => { ctx.beginPath(); ctx.ellipse(x, y, 20, 12, 0, 0, 7); ctx.fill(); });
  if (e === 'angry') { eye(96, 112, 1, .85); eye(160, 112, 1, .85); brow(96, 86, -9, 9); brow(160, 86, 9, 9); if (open > .05) mouthO(open * .8, 176); else frown(); }
  else if (e === 'happy') { eye(96, 108); eye(160, 108); if (open > .05) { ctx.fillStyle = '#3b0d10'; ctx.beginPath(); ctx.arc(128, 150, 32, .1 * Math.PI, .9 * Math.PI); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#e06b75'; ctx.beginPath(); ctx.ellipse(128, 172, 14, 6, 0, 0, 7); ctx.fill(); } else smile(); }
  else if (e === 'surprised') { eye(96, 104, 1.15, 1.2); eye(160, 104, 1.15, 1.2); brow(96, 70, -2, 6); brow(160, 70, 2, 6); mouthO(.8, 176); }
  else if (e === 'pain') { ctx.strokeStyle = '#15110e'; ctx.lineWidth = 8; ctx.lineCap = 'round'; [[96, 110], [160, 110]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(x - 13, y - 10); ctx.lineTo(x + 13, y + 10); ctx.moveTo(x + 13, y - 10); ctx.lineTo(x - 13, y + 10); ctx.stroke(); }); mouthO(.5, 176); }
  else if (e === 'dizzy') { ctx.strokeStyle = '#15110e'; ctx.lineWidth = 5; [[96, 110], [160, 110]].forEach(([x, y]) => { ctx.beginPath(); for (let a = 0; a < 13; a += .2) ctx.lineTo(x + Math.cos(a) * a * 1.3, y + Math.sin(a) * a * 1.3); ctx.stroke(); }); mouthO(.25, 178); }
  else { eye(96, 110); eye(160, 110); smile(28, 148, 6); }        // neutre = petit sourire Roblox
}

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
  P.head.add(mesh(rbox(HEAD, HEAD, HEAD, .13), skin, 0, 0, 0));
  const fc = document.createElement('canvas'); fc.width = fc.height = 512; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace; ft.anisotropy = 8;
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(HEAD * .96, HEAD * .96), new THREE.MeshStandardMaterial({ map: ft, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }));
  fp.position.set(0, -.01, HEAD / 2 + .002); P.head.add(fp);
  let last = ''; P.setFace = (e, op = 0) => { const k = e + Math.round(op * 8); if (k === last) return; last = k; drawFace(fc.getContext('2d'), e, op); ft.needsUpdate = true; };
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
