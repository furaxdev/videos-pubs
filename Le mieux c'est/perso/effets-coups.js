// Effets de corps-à-corps réutilisables (coups, chutes, K.O.) — « Le mieux c'est ».
// Tout se pilote avec update(âge en secondes, …) : rendu déterministe.
//   makeChoc(sc)          : étoile d'impact BD + onde de choc (anneau)      update(age, point, taille?)
//   makePoussiere(sc)     : nuage de poussière au sol (chute, glissade)     update(age, point, taille?)
//   makeEtoilesKO(sc)     : petites étoiles qui tournent autour de la tête  update(t, tete, actif)
//   makeTrainee(sc)       : traînée de vitesse (arc blanc) derrière un membre  update(points[], opacite)
//   makeDent(sc)          : dent qui s'envole (uppercut)                     update(age, depart, vitesse)
import * as THREE from 'three';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ez = x => 1 - Math.pow(1 - clamp(x), 3);
function etoileTex(branches, rIn, fill, stroke) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.translate(128, 128);
  x.fillStyle = fill; x.strokeStyle = stroke; x.lineWidth = 8; x.lineJoin = 'round'; x.beginPath();
  for (let i = 0; i < branches * 2; i++) { const r = i % 2 ? rIn : 118, a = i / (branches * 2) * Math.PI * 2 - Math.PI / 2; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  x.closePath(); x.fill(); x.stroke(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makeChoc(sc, o = {}) {
  const star = new THREE.Sprite(new THREE.SpriteMaterial({ map: etoileTex(8, 50, '#fff6c2', '#ffb020'), transparent: true, depthTest: false })); star.renderOrder = 10; sc.add(star);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.8, 1, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false, side: THREE.DoubleSide })); sc.add(ring);
  const lines = []; for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, .35), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true })); sc.add(m); lines.push(m); }
  return { update(age, point, taille = 1, cam) {
    const k = age / (o.duree || .28), on = k > 0 && k < 1; star.visible = ring.visible = on; lines.forEach(l => l.visible = on); if (!on) return;
    star.position.copy(point); star.scale.setScalar(taille * (.5 + 1.1 * ez(k))); star.material.opacity = 1 - k * k; star.material.rotation = k * .8;
    ring.position.copy(point); if (cam) ring.quaternion.copy(cam.quaternion); ring.scale.setScalar(taille * (.2 + 1.1 * ez(k))); ring.material.opacity = .8 * (1 - k);
    lines.forEach((l, i) => { const a = i / 8 * Math.PI * 2, r = taille * (.35 + .9 * ez(k)), d = new THREE.Vector3(Math.cos(a), Math.sin(a), 0); if (cam) d.applyQuaternion(cam.quaternion);
      l.position.copy(point).addScaledVector(d, r); l.lookAt(point); l.scale.set(1, 1, 1 - .7 * k); l.material.opacity = 1 - k; });
  } };
}

export function makePoussiere(sc, o = {}) {
  const n = o.n || 16, puffs = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), new THREE.MeshStandardMaterial({ color: o.couleur || '#efe6da', roughness: 1, transparent: true, depthWrite: false })); m.visible = false; sc.add(m); puffs.push(m); }
  return { update(age, point, taille = 1) {
    const k = age / (o.duree || .8);
    puffs.forEach((m, i) => { m.visible = k > 0 && k < 1; if (!m.visible) return; const a = i / n * Math.PI * 2 + i * .3, r = taille * (.25 + 1.0 * ez(k)) * (.8 + (i % 3) * .15);
      m.position.set(point.x + Math.cos(a) * r, point.y + .05 + taille * .2 * Math.sin(Math.PI * k) * (.5 + (i % 3) * .3), point.z + Math.sin(a) * r * .8);
      m.scale.setScalar(taille * (.6 + 1.6 * ez(k))); m.material.opacity = .75 * (1 - k); });
  } };
}

export function makeEtoilesKO(sc, o = {}) {
  const tex = etoileTex(5, 48, '#ffd23f', '#d68a00'), stars = [];
  for (let i = 0; i < (o.n || 5); i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true })); s.scale.setScalar(.16); s.visible = false; sc.add(s); stars.push(s); }
  return { update(t, tete, actif = true) {
    stars.forEach((s, i) => { s.visible = actif; if (!actif) return; const a = t * 5 + i / stars.length * Math.PI * 2;
      s.position.set(tete.x + Math.cos(a) * .38, tete.y + .32 + .05 * Math.sin(a * 2), tete.z + Math.sin(a) * .38); s.material.rotation = t * 4 + i; });
  } };
}

export function makeTrainee(sc, o = {}) {
  const N = 24, geo = new THREE.BufferGeometry(), pos = new Float32Array(N * 2 * 3), idx = [];
  for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: o.couleur || '#ffffff', transparent: true, side: THREE.DoubleSide, depthWrite: false })); mesh.frustumCulled = false; sc.add(mesh);
  // pts : liste de [intérieur, extérieur] (du plus ancien au plus récent)
  return { update(pts, opacite) {
    mesh.visible = opacite > 0 && pts.length > 1; if (!mesh.visible) return;
    for (let i = 0; i < N; i++) { const p = pts[Math.min(pts.length - 1, Math.round(i / (N - 1) * (pts.length - 1)))], w = i / (N - 1);
      const mid = p[0].clone().lerp(p[1], .5), a = mid.clone().lerp(p[0], w), b = mid.clone().lerp(p[1], w);
      pos.set([a.x, a.y, a.z], i * 6); pos.set([b.x, b.y, b.z], i * 6 + 3); }
    geo.attributes.position.needsUpdate = true; geo.computeBoundingSphere(); mesh.material.opacity = opacite * .55;
  } };
}

export function makeDent(sc) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(.07, .09, .05), new THREE.MeshStandardMaterial({ color: '#fbfaf3', roughness: .3 })); m.visible = false; m.castShadow = true; sc.add(m);
  return { update(age, depart, v) {
    m.visible = age > 0 && age < 2.5; if (!m.visible) return;
    const y = depart.y + v.y * age - 4.9 * age * age; m.position.set(depart.x + v.x * age, Math.max(.045, y), depart.z + v.z * age); m.rotation.set(age * 17, age * 11, 0);
    if (y < .045) m.rotation.set(0, 1.1, 0);
  } };
}
