// Mannequin d'entraînement gris (remplace le serveur comme « victime » des démos) — « Le mieux c'est ».
// Même corps Roblox R6 que le perso (même rig, mêmes 40 visages via setFace), gris clair, sans cheveux,
// avec des zones gris foncé : épaules, mains, ceinture, genoux, pieds.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeHero, S } from './hero.js';

export function makeMannequin(o = {}) {
  const clair = o.clair || '#b9babd', fonce = o.fonce || '#6b6c70';
  const P = makeHero({ skin: clair, shirt: clair, shirtDark: fonce, pants: clair, shoe: fonce, sole: '#48494c', hair: clair });
  P.hair.visible = false;
  const m = new THREE.MeshStandardMaterial({ color: fonce, roughness: .45 });
  const add = (parent, w, h, d, x, y, z) => { const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(.03, h / 2 - .001)), m); b.position.set(x, y, z); b.castShadow = true; parent.add(b); return b; };
  const L = S, D = S, LEG_H = 2 * S, TH = 2 * S;
  [P.armL, P.armR].forEach(a => { add(a, L + .012, .3, D + .012, 0, .06 - .15, 0); add(a, L + .01, .2, D + .01, 0, .06 - TH + .1, 0); });   // épaules + mains
  P.body.add(add(new THREE.Group(), 2 * S + .014, .11, D + .014, 0, LEG_H + .055, 0).parent);                                      // ceinture
  [P.legL, P.legR].forEach(l => add(l, L + .004, .12, D + .01, 0, -LEG_H * .48, .002));                                              // genoux
  // plaque ronde sur la poitrine (cible d'entraînement)
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .02, 32), m); disc.rotation.x = Math.PI / 2; disc.position.set(0, LEG_H + TH * .58, D / 2 + .008); P.body.add(disc);
  const disc2 = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .025, 32), new THREE.MeshStandardMaterial({ color: clair, roughness: .45 })); disc2.rotation.x = Math.PI / 2; disc2.position.set(0, LEG_H + TH * .58, D / 2 + .012); P.body.add(disc2);
  return P;
}
