// Pistolet semi-automatique — style Roblox : formes simples, arrondies, plastique/métal mat.
// Repère : canon vers +z, haut = +y. Origine = poignée (main droite). Points : W.pts.grip, .muzzle, .port (éjection de la douille).
// W.culasse : groupe animable (position.z recule au tir). Tenue à une main : bras droit tendu (W.bras).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const rb = (w, h, d, r = .006) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const cyl = (r1, r2, h, n = 20) => new THREE.CylinderGeometry(r1, r2, h, n);
function add(p, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; p.add(m); return m; }
const Z = Math.PI / 2;
export function makePistolet(o = {}) {
  o = Object.assign({ cadre: '#2a2d32', culasse: '#3a3f46', metal: '#1c1e22', accent: '#d9b45a' }, o);
  const cadre = new THREE.MeshStandardMaterial({ color: o.cadre, roughness: .7 }), cul = new THREE.MeshStandardMaterial({ color: o.culasse, roughness: .35, metalness: .6 });
  const metal = new THREE.MeshStandardMaterial({ color: o.metal, roughness: .3, metalness: .8 }), acc = new THREE.MeshStandardMaterial({ color: o.accent, roughness: .35, metalness: .7 });
  const W = { g: new THREE.Group() }, g = W.g;
  add(g, rb(.032, .11, .05, .01), cadre, 0, -.05, -.005, .25);                     // poignée (inclinée)
  for (let i = 0; i < 5; i++) add(g, rb(.034, .006, .045, .002), metal, 0, -.02 - i * .018, -.003 - i * .005, .25);   // stries
  add(g, rb(.03, .03, .14, .008), cadre, 0, .012, .05);                            // carcasse
  add(g, rb(.008, .008, .05, .003), cadre, 0, -.02, .065); add(g, rb(.008, .025, .008, .003), cadre, 0, -.008, .088);   // pontet
  add(g, rb(.006, .02, .008, .002), metal, 0, -.005, .05, .25);                     // détente
  W.culasse = new THREE.Group(); g.add(W.culasse);
  add(W.culasse, rb(.034, .034, .19, .008), cul, 0, .043, .055);                    // culasse
  for (let i = 0; i < 5; i++) add(W.culasse, rb(.036, .022, .004, .001), metal, 0, .043, -.025 + i * .009);   // crans arrière
  add(W.culasse, rb(.008, .008, .01, .002), acc, 0, .064, .14); add(W.culasse, rb(.012, .008, .01, .002), acc, 0, .064, -.03);   // organes de visée
  add(W.culasse, rb(.004, .014, .04, .002), metal, .0175, .047, .08);              // fenêtre d'éjection
  add(g, cyl(.007, .007, .02, 16), metal, 0, .043, .155, Z);                       // bout du canon
  add(g, rb(.028, .012, .03, .003), metal, 0, -.115, -.035, .25);                  // talon du chargeur
  W.pts = { grip: new THREE.Vector3(0, -.05, -.005), muzzle: new THREE.Vector3(0, .043, .168), port: new THREE.Vector3(.02, .05, .08) };
  W.bras = -1.62; g.scale.setScalar(2.3); W.length = .2 * 2.3;
  W.vues = { face: [[.25, .55, .9], [0, .55, 0], 24], cote: [[1.0, .6, .05], [0, .55, .05], 24] };
  return W;
}
