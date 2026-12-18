// Sniper (fusil à lunette) — style Roblox : formes simples, arrondies, plastique/métal mat.
// Repère : canon vers +z, haut = +y. Origine = poignée (là où la main droite tient).
// Points utiles (dans le repère de l'arme) : W.pts.grip, .fore (main gauche), .butt (crosse, contre l'épaule), .eye (œil derrière la lunette), .muzzle (bout du canon).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const rb = (w, h, d, r = .012) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const cyl = (r1, r2, h, n = 24) => new THREE.CylinderGeometry(r1, r2, h, n);
function add(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
const Z = Math.PI / 2; // tourner un cylindre (axe y) pour l'aligner sur z : rx = Z

export function makeSniper(o = {}) {
  o = Object.assign({ body: '#4b5a3a', dark: '#1d2024', metal: '#2e3238', grip: '#26292d', lens: '#3a6ea8' }, o);
  const body = new THREE.MeshStandardMaterial({ color: o.body, roughness: .55, metalness: .05 });
  const dark = new THREE.MeshStandardMaterial({ color: o.dark, roughness: .5, metalness: .2 });
  const metal = new THREE.MeshStandardMaterial({ color: o.metal, roughness: .32, metalness: .75 });
  const grip = new THREE.MeshStandardMaterial({ color: o.grip, roughness: .8 });
  const lens = new THREE.MeshStandardMaterial({ color: o.lens, roughness: .05, metalness: .6, emissive: '#0d2440', emissiveIntensity: .4 });
  const W = { g: new THREE.Group() }; const g = W.g;

  // --- crosse (à l'arrière, z négatif) : corps + appui-joue + plaque de couche
  add(g, rb(.075, .13, .47, .02), body, 0, .02, -.27);                    // corps de crosse
  add(g, rb(.07, .05, .24, .015), body, 0, .1, -.32);                    // appui-joue
  add(g, rb(.08, .17, .035, .012), dark, 0, .03, -.515);                  // plaque de couche (caoutchouc)
  add(g, rb(.06, .06, .16, .012), body, 0, -.055, -.38, -.18);             // bas de crosse (creux du pouce)
  // --- poignée pistolet (origine) + pontet + détente
  add(g, rb(.055, .14, .06, .015), grip, 0, -.07, 0, .32);
  for (let i = 0; i < 4; i++) add(g, rb(.058, .008, .02, .003), dark, 0, -.035 - i * .028, .022 - i * .009, .32);  // stries
  add(g, rb(.012, .012, .12, .004), dark, 0, -.035, .085);                // pontet (bas)
  add(g, rb(.012, .05, .012, .004), dark, 0, -.012, .145);                // pontet (avant)
  add(g, rb(.008, .035, .01, .003), metal, 0, -.01, .07, .3);             // détente
  // --- boîtier de culasse + chargeur
  add(g, rb(.07, .085, .36, .014), body, 0, .035, .12);                   // boîtier
  add(g, rb(.072, .02, .38, .006), dark, 0, .085, .12);                   // rail du dessus
  for (let i = 0; i < 9; i++) add(g, rb(.074, .008, .012, .002), dark, 0, .098, -.04 + i * .04);   // crans du rail
  add(g, rb(.055, .12, .09, .01), dark, 0, -.045, .17);                   // chargeur
  add(g, rb(.06, .015, .095, .005), metal, 0, -.105, .17);                // fond de chargeur
  // levier de culasse (côté droit = +x) : tige + boule
  W.bolt = new THREE.Group(); W.bolt.position.set(.035, .06, .005); g.add(W.bolt);      // groupe animable : rotation.z (lever) + position.z (tirer)
  add(W.bolt, cyl(.008, .008, .07, 10), metal, .01, -.005, 0, 0, 0, -1.2);
  add(W.bolt, new THREE.SphereGeometry(.018, 16, 12), metal, .043, -.02, 0);
  W.port = new THREE.Vector3(.04, .07, .06);   // fenêtre d'éjection (douille)
  // --- garde-main (devant) avec fentes
  add(g, rb(.08, .08, .5, .02), body, 0, .04, .55);
  for (let i = 0; i < 5; i++) [-1, 1].forEach(s => add(g, rb(.004, .022, .055, .003), dark, s * .041, .04, .37 + i * .085));
  // --- canon + frein de bouche
  add(g, cyl(.017, .017, .62, 20), metal, 0, .05, .95, Z);                // canon
  add(g, cyl(.02, .02, .05, 20), metal, 0, .05, .66, Z);                  // bague
  const mz = add(g, cyl(.027, .027, .09, 20), dark, 0, .05, 1.29, Z);     // frein de bouche
  [-1, 1].forEach(s => { for (let i = 0; i < 3; i++) add(g, rb(.006, .03, .014, .002), metal, s * .026, .05, 1.26 + i * .028); });
  // --- bipied replié sous le garde-main
  [-1, 1].forEach(s => { add(g, cyl(.008, .008, .26, 10), metal, s * .03, -.015, .66, Z); add(g, rb(.02, .02, .03, .006), dark, s * .03, -.015, .53); });
  add(g, rb(.05, .03, .04, .008), dark, 0, -.01, .78);
  // --- lunette : tube + cloches + bagues de montage + tourelles + verres
  const sy = .155;
  add(g, cyl(.024, .024, .3, 28), dark, 0, sy, .12, Z);                   // tube central
  add(g, cyl(.024, .04, .09, 28), dark, 0, sy, .31, Z);                   // cloche avant (s'évase vers l'avant)
  add(g, cyl(.042, .042, .05, 28), dark, 0, sy, .375, Z);
  add(g, cyl(.034, .024, .07, 28), dark, 0, sy, -.06, Z);                 // oculaire (arrière)
  add(g, cyl(.036, .036, .05, 28), dark, 0, sy, -.115, Z);
  add(g, new THREE.CircleGeometry(.037, 28), lens, 0, sy, .4005);          // verre avant
  const back = add(g, new THREE.CircleGeometry(.031, 28), lens, 0, sy, -.1405, 0, Math.PI, 0);  // verre arrière
  [.02, .2].forEach(z => { add(g, cyl(.029, .029, .022, 24), metal, 0, sy, z, Z); add(g, rb(.034, .06, .022, .006), metal, 0, sy - .04, z); });  // bagues
  add(g, cyl(.016, .016, .035, 18), metal, 0, sy + .04, .12);              // tourelle haut
  add(g, cyl(.016, .016, .035, 18), metal, .04, sy, .12, 0, 0, Z);         // tourelle côté
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; add(g, rb(.004, .03, .004, .001), dark, Math.cos(a) * .0165, sy + .04, .12 + Math.sin(a) * .0165); }
  // --- bretelle (attaches)
  add(g, cyl(.01, .01, .02, 10), metal, 0, -.045, -.42, 0, 0, Z); add(g, cyl(.01, .01, .02, 10), metal, 0, -.01, .76, 0, 0, Z);

  W.pts = { grip: new THREE.Vector3(0, -.06, 0), fore: new THREE.Vector3(0, .0, .55), butt: new THREE.Vector3(0, .03, -.53), eye: new THREE.Vector3(0, sy, -.2), muzzle: new THREE.Vector3(0, .05, 1.34) };
  W.muzzleObj = mz; g.scale.setScalar(.9); W.length = 1.87 * .9;
  return W;
}
