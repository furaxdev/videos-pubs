// Balle de sniper (projectile en vol) + douille. Repère : pointe vers +z.
import * as THREE from 'three';

export function makeBalle() {
  const copper = new THREE.MeshStandardMaterial({ color: '#c8743a', roughness: .25, metalness: .9 });
  const g = new THREE.Group();
  // profil (rayon, z) : culot → corps → ogive pointue, tourné autour de l'axe
  const pts = [[0, 0], [.0068, 0], [.0075, .004], [.0075, .03], [.0072, .036], [.0062, .044], [.0045, .052], [.0022, .059], [0, .062]].map(([r, z]) => new THREE.Vector2(r, z));
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), copper); m.rotation.x = Math.PI / 2; m.castShadow = true;
  g.add(m); g.position.set(0, 0, 0);
  return { g, length: .062 };
}

export function makeDouille() {
  const brass = new THREE.MeshStandardMaterial({ color: '#d9a640', roughness: .28, metalness: .9 });
  const pts = [[0, 0], [.0085, 0], [.0085, .003], [.0078, .004], [.0085, .006], [.0085, .05], [.0062, .056], [.0055, .06], [.0055, .068], [0, .068]].map(([r, z]) => new THREE.Vector2(r, z));
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), brass); m.rotation.x = Math.PI / 2; m.castShadow = true;
  const g = new THREE.Group(); g.add(m); return { g };
}
