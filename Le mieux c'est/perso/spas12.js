// SPAS-12 (fusil à pompe de combat noir) — style Roblox. Repère : canon vers +z, haut = +y. Origine = poignée (main droite).
// Points : W.pts.grip, .fore (main gauche), .butt, .muzzle, .port (éjection). W.pompe : garde-main animable (position.z recule puis revient = recharger).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const rb = (w, h, d, r = .012) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const cyl = (r1, r2, h, n = 22) => new THREE.CylinderGeometry(r1, r2, h, n);
function add(p, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; p.add(m); return m; }
const Z = Math.PI / 2;
export function makeSpas12(o = {}) {
  const noir = new THREE.MeshStandardMaterial({ color: '#26282c', roughness: .5, metalness: .25 }), acier = new THREE.MeshStandardMaterial({ color: '#4a4e55', roughness: .32, metalness: .75 }), mat = new THREE.MeshStandardMaterial({ color: '#17181b', roughness: .85 }), rouge = new THREE.MeshStandardMaterial({ color: '#d6372b', roughness: .4 });
  const W = { g: new THREE.Group() }, g = W.g;
  add(g, rb(.08, .12, .44, .015), noir, 0, .04, .1); add(g, rb(.084, .035, .14, .006), acier, .001, .07, .14);        // boîtier + fenêtre d'éjection
  add(g, rb(.06, .17, .08, .02), mat, 0, -.09, -.05, .3); add(g, rb(.014, .012, .13, .004), acier, 0, -.07, .07); add(g, rb(.014, .06, .014, .004), acier, 0, -.045, .13);   // poignée + pontet
  add(g, cyl(.026, .026, .74), acier, 0, .075, .69, Z); add(g, cyl(.036, .036, .05), noir, 0, .075, 1.05, Z);          // canon
  add(g, cyl(.024, .024, .66), acier, 0, .015, .64, Z); add(g, cyl(.03, .03, .04), noir, 0, .015, .97, Z);             // tube magasin
  add(g, rb(.075, .02, .62, .008), noir, 0, .108, .62); for (let i = 0; i < 9; i++) add(g, rb(.078, .012, .03, .003), mat, 0, .113, .38 + i * .06);   // bouclier thermique ajouré
  add(g, rb(.012, .04, .012, .003), acier, 0, .14, .98);                                                               // guidon
  W.pompe = new THREE.Group(); g.add(W.pompe); add(W.pompe, rb(.095, .09, .28, .02), mat, 0, .01, .56); for (let i = 0; i < 7; i++) add(W.pompe, rb(.1, .095, .014, .004), noir, 0, .01, .45 + i * .036);   // garde-main strié
  [-1, 1].forEach(s => add(g, rb(.014, .022, .5, .005), acier, s * .042, .075, -.34)); add(g, rb(.1, .2, .03, .01), acier, 0, .01, -.58); add(g, rb(.1, .03, .1, .01), acier, 0, -.085, -.55);   // crosse métallique repliable
  for (let i = 0; i < 3; i++) add(g, cyl(.018, .018, .07, 14), rouge, .052, .03, -.02 + i * .05);                       // cartouches sur le côté
  W.pts = { grip: new THREE.Vector3(0, -.08, -.04), fore: new THREE.Vector3(0, .01, .56), butt: new THREE.Vector3(0, .02, -.58), muzzle: new THREE.Vector3(0, .075, 1.08), port: new THREE.Vector3(.05, .07, .14) };
  W.bras = -1.6; g.scale.setScalar(o.sc || 1.25); return W;
}
