// Minigun (mitrailleuse rotative) — style Roblox. Repère : canons vers +z, haut = +y. Origine = poignée arrière (main droite).
// Points : W.pts.grip, .fore (poignée du dessus, main gauche), .muzzle (centre des 6 canons), .port (éjection). W.canons : groupe qui tourne (rotation.z).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const rb = (w, h, d, r = .015) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const cyl = (r1, r2, h, n = 22) => new THREE.CylinderGeometry(r1, r2, h, n);
function add(p, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; p.add(m); return m; }
const Z = Math.PI / 2;
export function makeMinigun(o = {}) {
  o = Object.assign({ corps: '#3b4148', metal: '#22252a', acier: '#7a8088', caisse: '#4b5a3a' }, o);
  const corps = new THREE.MeshStandardMaterial({ color: o.corps, roughness: .45, metalness: .5 }), metal = new THREE.MeshStandardMaterial({ color: o.metal, roughness: .35, metalness: .7 });
  const acier = new THREE.MeshStandardMaterial({ color: o.acier, roughness: .25, metalness: .85 }), caisse = new THREE.MeshStandardMaterial({ color: o.caisse, roughness: .6 }), laiton = new THREE.MeshStandardMaterial({ color: '#d9b45a', roughness: .3, metalness: .8 });
  const W = { g: new THREE.Group() }, g = W.g;
  add(g, rb(.05, .14, .06, .015), metal, 0, -.05, 0, .2);                         // poignée arrière
  add(g, rb(.2, .2, .36, .04), corps, 0, .07, .18);                              // moteur / boîtier
  add(g, cyl(.11, .11, .1, 28), corps, 0, .07, .4, Z);                           // carter avant
  add(g, rb(.03, .03, .22, .01), metal, 0, .22, .2); add(g, rb(.03, .08, .03, .01), metal, 0, .19, .1); add(g, rb(.03, .08, .03, .01), metal, 0, .19, .3);   // poignée du dessus
  W.canons = new THREE.Group(); W.canons.position.set(0, .07, .45); g.add(W.canons);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(W.canons, cyl(.016, .016, .72, 14), acier, Math.cos(a) * .052, Math.sin(a) * .052, .36, Z); }
  [.15, .5, .7].forEach(z => add(W.canons, cyl(.078, .078, .025, 24), metal, 0, 0, z, Z));
  add(g, rb(.16, .18, .22, .02), caisse, -.18, -.02, .18);                       // caisse de munitions (côté gauche)
  add(g, rb(.12, .02, .05, .006), laiton, -.17, .075, .18);
  for (let i = 0; i < 7; i++) add(g, cyl(.012, .012, .05, 10), laiton, -.09 + i * .012, .09 - i * .006, .26 - i * .005, 0, 0, Z);   // bande de cartouches
  W.pts = { grip: new THREE.Vector3(0, -.05, 0), fore: new THREE.Vector3(0, .22, .2), muzzle: new THREE.Vector3(0, .07, 1.17), port: new THREE.Vector3(.11, .05, .25) };
  W.bras = -1.45; g.scale.setScalar(1.0); W.length = 1.25;
  return W;
}
