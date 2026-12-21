// Fusil à pompe — style Roblox. Repère : canon vers +z, haut = +y. Origine = poignée (main droite).
// Points : W.pts.grip, .fore (main gauche sur la pompe), .butt (crosse), .muzzle, .port. W.pompe : groupe animable (position.z recule puis revient = recharger).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const rb = (w, h, d, r = .012) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const cyl = (r1, r2, h, n = 22) => new THREE.CylinderGeometry(r1, r2, h, n);
function add(p, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; p.add(m); return m; }
const Z = Math.PI / 2;
export function makePompe(o = {}) {
  o = Object.assign({ bois: '#8a5a32', metal: '#2b2e33', acier: '#5b6068', cartouche: '#c4281c' }, o);
  const bois = new THREE.MeshStandardMaterial({ color: o.bois, roughness: .55 }), metal = new THREE.MeshStandardMaterial({ color: o.metal, roughness: .35, metalness: .7 });
  const acier = new THREE.MeshStandardMaterial({ color: o.acier, roughness: .3, metalness: .8 }), cart = new THREE.MeshStandardMaterial({ color: o.cartouche, roughness: .4 }), laiton = new THREE.MeshStandardMaterial({ color: '#d9b45a', roughness: .3, metalness: .8 });
  const W = { g: new THREE.Group() }, g = W.g;
  add(g, rb(.07, .13, .42, .025), bois, 0, .0, -.3); add(g, rb(.075, .16, .03, .01), metal, 0, -.005, -.515);   // crosse + plaque
  add(g, rb(.055, .13, .07, .015), bois, 0, -.06, -.02, .35);                    // poignée
  add(g, rb(.075, .1, .3, .015), metal, 0, .045, .14);                           // boîtier
  add(g, rb(.012, .012, .1, .004), metal, 0, -.02, .06); add(g, rb(.012, .04, .012, .004), metal, 0, .0, .11);   // pontet
  add(g, cyl(.024, .024, .78, 24), acier, 0, .075, .67, Z);                      // canon
  add(g, cyl(.02, .02, .62, 20), metal, 0, .022, .6, Z);                         // tube magasin
  add(g, cyl(.024, .024, .03, 20), metal, 0, .022, .92, Z); add(g, rb(.02, .07, .02, .006), metal, 0, .05, .9);   // bouchon + collier
  W.pompe = new THREE.Group(); g.add(W.pompe);
  const p = add(W.pompe, cyl(.04, .04, .24, 22), bois, 0, .022, .5, Z); for (let i = 0; i < 6; i++) add(W.pompe, cyl(.041, .041, .008, 22), metal, 0, .022, .41 + i * .036, Z);   // pompe striée
  add(g, rb(.012, .012, .012, .004), laiton, 0, .102, 1.04);                     // guidon
  [0, 1, 2].forEach(i => { add(g, cyl(.016, .016, .06, 14), cart, .04, .0 - i * .0, -.18 - i * .07, 0, 0, 0); add(g, cyl(.017, .017, .015, 14), laiton, .04, -.035, -.18 - i * .07); });   // cartouches sur la crosse
  W.pts = { grip: new THREE.Vector3(0, -.06, -.02), fore: new THREE.Vector3(0, .022, .5), butt: new THREE.Vector3(0, .0, -.52), muzzle: new THREE.Vector3(0, .075, 1.06), port: new THREE.Vector3(.04, .06, .16) };
  W.bras = -1.75; g.scale.setScalar(.9); W.length = 1.58 * .9;
  return W;
}
