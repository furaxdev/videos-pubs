// Fritax (ou Firas) — perso principal du kit : un mec en pull blanc à capuche (capuche relevée), jogging gris foncé, baskets blanches.
// Même API que makeHero (g, spin, head, armL/armR, legL/legR, setFace…). makeFritax({ capuche: false }) = capuche baissée.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeHero, S } from './hero.js';

const HEAD = 1.25 * S, LEG_H = 2 * S, TORSO_H = 2 * S, TORSO_W = 2 * S, D = S;
const rbox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const mat = (c, r = .6) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
function mesh(g, m, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; }

export function makeFritax(opt = {}) {
  const o = Object.assign({ pull: '#f4f4f2', pullOmbre: '#dcdcd8', pants: '#3a3d44', shoe: '#fafafa', sole: '#9aa0a6', hair: '#2a1d14', skin: '#F2CFA3', capuche: true }, opt);
  const P = makeHero({ skin: o.skin, shirt: o.pull, shirtDark: o.pullOmbre, pants: o.pants, shoe: o.shoe, sole: o.sole, hair: o.hair });
  const pull = mat(o.pull), ombre = mat(o.pullOmbre), cordon = mat('#cfcfca', .5);
  // manches qui s'arrêtent au milieu de l'avant-bras (poignet côtelé), avant-bras et main en peau
  [P.armL, P.armR].forEach(a => {
    a.children[0].visible = false;                                      // l'ancienne manche courte
    a.add(mesh(rbox(S + .012, .5, D + .012, .03), pull, 0, .06 - .25, 0));
    a.add(mesh(rbox(S + .02, .06, D + .02, .02), ombre, 0, .06 - .5, 0));
  });
  // poche kangourou + bas côtelé + cordons
  P.body.add(mesh(rbox(TORSO_W * .62, TORSO_H * .26, .03, .02), ombre, 0, LEG_H + TORSO_H * .28, D / 2 + .01));
  P.body.add(mesh(rbox(TORSO_W + .01, .08, D + .01, .02), ombre, 0, LEG_H + .04, 0));
  [-1, 1].forEach(s => P.body.add(mesh(new THREE.BoxGeometry(.025, .32, .025), cordon, s * .1, LEG_H + TORSO_H - .2, D / 2 + .02)));
  // capuche : enveloppe ouverte devant (dessus, dos, côtés) + rebord épais autour du visage
  const cap = new THREE.Group(); P.head.add(cap); const h = HEAD / 2, e = .07;
  if (o.capuche) {
    cap.add(mesh(rbox(HEAD + 2 * e, e * 1.6, HEAD + e * 1.4, .05), pull, 0, h + e * .5, -e * .3));               // dessus
    cap.add(mesh(rbox(HEAD + 2 * e, HEAD + e, e * 1.4, .05), pull, 0, -.01, -h - e * .5));                     // dos
    [-1, 1].forEach(s => cap.add(mesh(rbox(e * 1.4, HEAD + e * .6, HEAD + e, .04), pull, s * (h + e * .5), -.02, -e * .2)));   // côtés
    [-1, 1].forEach(s => cap.add(mesh(rbox(e * 1.1, HEAD + e * .9, e * 1.2, .03), ombre, s * (h + e * .45), 0, h + e * .1)));   // rebord côtés
    cap.add(mesh(rbox(HEAD + 2 * e, e * 1.1, e * 1.2, .03), ombre, 0, h + e * .45, h + e * .1));                // rebord haut
    P.hair.children.forEach((m, i) => { if (i < 3) m.visible = false; });     // la calotte et l'arrière des cheveux sont cachés, la mèche dépasse
  } else {
    cap.add(mesh(rbox(HEAD * 1.05, HEAD * .5, e * 2.2, .08), pull, 0, -h - .02, -h - e));                          // capuche baissée dans le dos
  }
  P.capuche = cap;
  return P;
}

