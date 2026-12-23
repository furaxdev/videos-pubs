// Accessoires tenus par les héros (lame, fusil, couronne, griffes). Attachés au rig, montrés par clip.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { S } from './anim.js';

const rb = (w, h, d, r = .03) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .35, metalness: .3 }, o));
const lum = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
const mesh = (g, m, x = 0, y = 0, z = 0, p) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; p.add(o); return o; };

export function makeProps(P) {
  const bout = (bras) => { const g = new THREE.Group(); g.position.set(0, -.88 * S * 2, 0); bras.add(g); return g; };   // la main
  const mainR = bout(P.armR), mainL = bout(P.armL);

  // --- lame atomique (cyan/blanc)
  const lame = new THREE.Group(); mainR.add(lame); lame.visible = false;
  mesh(rb(.26 * S, 1.0 * S, .26 * S, .04 * S), M('#2a3038'), 0, -.3 * S, 0, lame);
  mesh(rb(.9 * S, .18 * S, .32 * S, .05 * S), M('#9fb4c8', { metalness: .6 }), 0, .25 * S, 0, lame);
  mesh(rb(.32 * S, 4.2 * S, .1 * S, .05 * S), lum('#dff7ff'), 0, 2.4 * S, 0, lame);
  mesh(rb(.48 * S, 4.4 * S, .16 * S, .07 * S), new THREE.MeshBasicMaterial({ color: '#49d6ff', transparent: true, opacity: .4, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), 0, 2.4 * S, 0, lame);

  // --- fusil de précision
  const fusil = new THREE.Group(); mainR.add(fusil); fusil.visible = false; fusil.rotation.x = Math.PI / 2;
  mesh(rb(.42 * S, .42 * S, 4.6 * S, .06 * S), M('#1b2130'), 0, 0, 1.6 * S, fusil);
  mesh(rb(.3 * S, .3 * S, 2.6 * S, .05 * S), M('#2f3850', { metalness: .6 }), 0, .34 * S, 2.6 * S, fusil);
  mesh(rb(.26 * S, .7 * S, .5 * S, .05 * S), M('#1b2130'), 0, -.5 * S, .2 * S, fusil);
  mesh(new THREE.CylinderGeometry(.11 * S, .13 * S, 1.2 * S, 12), lum('#7f6bff'), 0, 0, 4.4 * S, fusil).rotation.x = Math.PI / 2;

  // --- couronne toxique (au-dessus de la tête)
  const cour = new THREE.Group(); P.head.add(cour); cour.position.y = .62 * S * 2; cour.visible = false;
  mesh(new THREE.CylinderGeometry(.62 * S, .68 * S, .22 * S, 24), M('#7bd92a', { metalness: .5, emissive: '#3f8f0f', emissiveIntensity: .5 }), 0, 0, 0, cour);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; mesh(new THREE.ConeGeometry(.12 * S, .5 * S, 8), M('#a86bff', { emissive: '#5a2f9c', emissiveIntensity: .6 }), Math.cos(a) * .64 * S, .34 * S, Math.sin(a) * .64 * S, cour); }

  // --- griffes (The Contaminated)
  const griffes = [mainR, mainL].map((m2, k) => { const g = new THREE.Group(); m2.add(g); g.visible = false;
    for (let i = 0; i < 3; i++) { const c = mesh(new THREE.ConeGeometry(.1 * S, 1.3 * S, 6), M('#d9d2c0', { roughness: .5 }), (i - 1) * .22 * S, -.5 * S, .18 * S, g); c.rotation.x = 1.9; }
    return g; });

  const tout = { lame, fusil, cour, griffes };
  return {
    mainR, mainL, ...tout,
    cache() { lame.visible = fusil.visible = cour.visible = false; griffes.forEach(g => g.visible = false); },
    montre(quoi) { this.cache(); if (quoi === 'lame') lame.visible = true; else if (quoi === 'fusil') fusil.visible = true; else if (quoi === 'couronne') cour.visible = true; else if (quoi === 'griffes') griffes.forEach(g => g.visible = true); },
  };
}
