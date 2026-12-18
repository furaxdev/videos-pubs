// Serveur : même corps Roblox que le perso principal + chemise blanche, gilet, nœud pap, tablier, moustache.
import * as THREE from 'three';
import { makeHero, S } from './hero.js';

const mat = (c, r = .45) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
function box(w, h, d, m, x, y, z) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; return o; }

export function makeServeur() {
  const P = makeHero({ shirt: '#f3f3f1', shirtDark: '#d9d9d6', pants: '#1f2228', shoe: '#17191c', sole: '#0b0c0d', hair: '#22201e' });
  const LEG_H = 2 * S, TH = 2 * S, D = S / 2;
  const vest = mat('#1d2027', .5), red = mat('#b3122a', .4), apron = mat('#fafafa', .7), must = mat('#22201e', .6);
  // gilet : deux panneaux devant + dos
  [-1, 1].forEach(s => P.body.add(box(.3, TH - .12, .02, vest, s * .25, LEG_H + TH / 2 - .02, D + .006)));
  P.body.add(box(2 * S - .04, TH - .1, .02, vest, 0, LEG_H + TH / 2, -D - .006));
  // nœud papillon
  const bow = new THREE.Group(); bow.position.set(0, LEG_H + TH - .07, D + .02); P.body.add(bow);
  [-1, 1].forEach(s => { const b = box(.1, .08, .03, red, s * .055, 0, 0); b.rotation.z = s * .25; bow.add(b); });
  bow.add(box(.04, .05, .04, red, 0, 0, .005));
  // tablier long (du bas du torse aux genoux), suit les jambes de loin : on le met sur le corps
  P.body.add(box(2 * S - .02, .5, .02, apron, 0, LEG_H - .12, D + .03));
  P.body.add(box(2 * S + .01, .05, 2 * S / 2 + .05, apron, 0, LEG_H + .12, 0));
  // moustache sur la tête (devant le visage)
  const m = new THREE.Group(); m.position.set(0, -.07, .5 * 1.25 * S + .012); P.head.add(m);
  [-1, 1].forEach(s => { const b = box(.13, .035, .02, must, s * .06, 0, 0); b.rotation.z = s * -.2; m.add(b); });
  return P;
}
