// Bazooka (lance-roquettes à l'épaule) + roquette — style Roblox.
// Repère : tube vers +z, haut = +y. Origine = poignée arrière (main droite).
// Points : W.pts.grip (main droite), .fore (main gauche), .shoulder (appui épaule), .eye (viseur), .muzzle (sortie avant), .back (sortie arrière, souffle).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const rb = (w, h, d, r = .012) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const cyl = (r1, r2, h, n = 32, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open);
function add(p, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; }
const Z = Math.PI / 2;

// Roquette : ogive + charge + corps + ailettes. Pointe vers +z, origine = arrière du corps.
export function makeRoquette(o = {}) {
  o = Object.assign({ tete: '#6f7d4c', corps: '#2b2f34', bande: '#FFB020' }, o);
  const tete = new THREE.MeshStandardMaterial({ color: o.tete, roughness: .5, metalness: .2 }), corps = new THREE.MeshStandardMaterial({ color: o.corps, roughness: .4, metalness: .5 }), bande = new THREE.MeshStandardMaterial({ color: o.bande, roughness: .5 }), noir = new THREE.MeshStandardMaterial({ color: '#141518', roughness: .6 });
  const g = new THREE.Group();
  const prof = [[0, 0], [.07, 0], [.085, .05], [.085, .2], [.07, .3], [.045, .38], [.02, .43], [0, .445]].map(([r, y]) => new THREE.Vector2(r, y));   // ogive (forme RPG)
  add(g, new THREE.LatheGeometry(prof, 32), tete, 0, 0, .34, Z);
  add(g, cyl(.087, .087, .03), bande, 0, 0, .44, Z);                                   // bande jaune
  add(g, cyl(.032, .032, .1), noir, 0, 0, .3, Z);                                       // col
  add(g, cyl(.034, .034, .32), corps, 0, 0, .14, Z);                                    // corps (moteur)
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, f = new THREE.Group(); f.rotation.z = a; g.add(f); add(f, rb(.006, .07, .12, .003), corps, 0, .055, .03); }   // ailettes
  add(g, cyl(.024, .03, .03), noir, 0, 0, -.015, Z);                                    // tuyère
  return { g, longueur: .79 };
}

export function makeBazooka(o = {}) {
  o = Object.assign({ tube: '#3f4d33', tubeDark: '#323d28', dark: '#1d2024', metal: '#2e3238', bande: '#FFB020' }, o);
  const tube = new THREE.MeshStandardMaterial({ color: o.tube, roughness: .55, metalness: .1, side: THREE.DoubleSide });
  const tubeD = new THREE.MeshStandardMaterial({ color: o.tubeDark, roughness: .6, metalness: .1, side: THREE.DoubleSide });
  const dark = new THREE.MeshStandardMaterial({ color: o.dark, roughness: .5, metalness: .2 }), metal = new THREE.MeshStandardMaterial({ color: o.metal, roughness: .35, metalness: .7 });
  const band = new THREE.MeshStandardMaterial({ color: o.bande, roughness: .5 }), lens = new THREE.MeshStandardMaterial({ color: '#3a6ea8', roughness: .05, metalness: .6, emissive: '#0d2440', emissiveIntensity: .4 });
  const inside = new THREE.MeshStandardMaterial({ color: '#0c0d0e', roughness: 1, side: THREE.BackSide });
  const W = { g: new THREE.Group() }, g = W.g, TY = .13;          // axe du tube à 13 cm au-dessus de la poignée
  // tube principal (ouvert), intérieur sombre
  add(g, cyl(.065, .065, 1.3, 40, true), tube, 0, TY, .15, Z);
  add(g, cyl(.06, .06, 1.3, 40, true), inside, 0, TY, .15, Z);
  // bouche avant renforcée + cône arrière (venturi)
  add(g, cyl(.078, .078, .1, 40, true), tubeD, 0, TY, .78, Z); add(g, new THREE.RingGeometry(.06, .078, 40), tubeD, 0, TY, .83);
  add(g, cyl(.068, .1, .2, 40, true), tubeD, 0, TY, -.6, Z); add(g, cyl(.06, .095, .2, 40, true), inside, 0, TY, -.6, Z);
  // colliers + bande jaune d'avertissement
  [-.42, .02, .5].forEach(z => add(g, cyl(.07, .07, .035, 40), tubeD, 0, TY, z, Z));
  add(g, cyl(.0665, .0665, .06, 40), band, 0, TY, .66, Z);
  // appui-épaule (coussin) sous le tube, derrière la poignée
  add(g, rb(.09, .05, .26, .02), dark, 0, TY - .085, -.2);
  // poignée arrière (origine) + détente + pontet, poignée avant
  add(g, rb(.05, .15, .06, .015), dark, 0, -.01, 0, .25);
  add(g, rb(.06, .04, .1, .012), dark, 0, .07, .02);
  add(g, rb(.008, .035, .01, .003), metal, 0, .02, .06, .3); add(g, rb(.012, .012, .12, .004), dark, 0, -.03, .075); add(g, rb(.012, .1, .012, .004), dark, 0, .016, .135);
  add(g, rb(.05, .14, .055, .015), dark, 0, .0, .42, -.12); add(g, rb(.06, .04, .08, .012), dark, 0, .07, .42);
  // viseur optique (côté gauche = -x) : boîtier + oculaire + verre
  const sx = -.105, sy = TY + .03;
  add(g, rb(.03, .06, .1, .008), metal, -.07, sy, .12);
  add(g, rb(.06, .07, .2, .015), dark, sx, sy, .12);
  add(g, cyl(.024, .03, .06, 24), dark, sx, sy + .005, -.005, Z);
  add(g, new THREE.CircleGeometry(.022, 24), lens, sx, sy + .005, .221);
  add(g, rb(.05, .012, .025, .004), metal, sx, sy + .042, .12);
  // bretelle (attaches)
  add(g, cyl(.012, .012, .02, 10), metal, 0, TY - .072, -.35, 0, 0, Z); add(g, cyl(.012, .012, .02, 10), metal, 0, TY - .072, .6, 0, 0, Z);
  // roquette chargée : l'ogive dépasse à l'avant
  const R = makeRoquette(); R.g.position.set(0, TY, .45); g.add(R.g); W.roquette = R;
  W.pts = { grip: new THREE.Vector3(0, -.14, 0), fore: new THREE.Vector3(0, -.04, .44), shoulder: new THREE.Vector3(0, TY - .11, -.2), eye: new THREE.Vector3(sx, sy + .005, -.1), muzzle: new THREE.Vector3(0, TY, .83), back: new THREE.Vector3(0, TY, -.7) };
  W.length = 1.53; W.bras = -1.57;   // bras droit à l'horizontale : le tube repose sur l'épaule
  return W;
}
