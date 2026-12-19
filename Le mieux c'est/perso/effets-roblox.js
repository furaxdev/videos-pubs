// Effets « Roblox / BD » réutilisables — « Le mieux c'est ». Déterministes : update(âge en secondes, …).
//   makeDecollage(sc)            : impulsion de saut (anneau de poussière + traits qui montent)     update(age, pied)
//   makeAtterrissage(sc)         : onde au sol + fissures + poussière + cailloux                    update(age, point, taille?)
//   makeEtincelles(sc)           : gerbe d'étincelles (coup, métal, balle)                         update(age, point, dir?)
//   makeDebris(sc, { couleurs }) : petits blocs en plastique arrondis qui volent et rebondissent  update(age, point, force?)
//   makeLignesVitesse(sc)        : traits de vitesse autour d'un perso en mouvement               update(t, point, dir, opacite)
//   tremblement(age, amp, duree) : décalage caméra (Vector3) pour secouer l'écran à l'impact
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ez = x => 1 - Math.pow(1 - clamp(x), 3);
const rndGen = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const basic = (color, add) => new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const puffGeo = new THREE.IcosahedronGeometry(.1, 1);

export function makeDecollage(sc, o = {}) {
  const R = rndGen(o.seed || 7), puffs = [], traits = [];
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(puffGeo, new THREE.MeshStandardMaterial({ color: o.couleur || '#f1ebe1', roughness: 1, transparent: true, depthWrite: false })); m.visible = false; sc.add(m); puffs.push({ m, a: i / 12 * Math.PI * 2 + R() * .3, s: .8 + R() * .5 }); }
  for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.035, 1, .035), basic('#ffffff')); m.visible = false; sc.add(m); traits.push({ m, a: i / 7 * Math.PI * 2 + R(), r: .25 + R() * .3, d: R() * .08 }); }
  return { update(age, p) {
    const k = age / (o.duree || .5);
    puffs.forEach(q => { q.m.visible = k > 0 && k < 1; if (!q.m.visible) return; const r = .2 + .9 * ez(k) * q.s;
      q.m.position.set(p.x + Math.cos(q.a) * r, p.y + .06 + .12 * Math.sin(Math.PI * k), p.z + Math.sin(q.a) * r); q.m.scale.setScalar(1.2 + 2.2 * ez(k) * q.s); q.m.material.opacity = .8 * (1 - k); });
    traits.forEach(q => { const kk = (age - q.d) / .35; q.m.visible = kk > 0 && kk < 1; if (!q.m.visible) return; const L = .5 + .4 * (1 - kk);
      q.m.position.set(p.x + Math.cos(q.a) * q.r, p.y + .2 + 1.3 * ez(kk), p.z + Math.sin(q.a) * q.r); q.m.scale.y = L; q.m.material.opacity = .85 * (1 - kk); });
  } };
}

export function makeAtterrissage(sc, o = {}) {
  const R = rndGen(o.seed || 11);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 64), basic('#ffffff')); ring.rotation.x = -Math.PI / 2; ring.visible = false; sc.add(ring);
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(.94, 1, 64), basic('#ffffff')); ring2.rotation.x = -Math.PI / 2; ring2.visible = false; sc.add(ring2);
  // fissures : traits brisés qui partent du centre
  const ft = tex(512, 512, (x, w) => { x.translate(256, 256); x.strokeStyle = 'rgba(30,22,15,.85)'; x.lineCap = 'round'; x.lineJoin = 'round';
    for (let i = 0; i < 9; i++) { let a = i / 9 * Math.PI * 2 + R() * .4, r = 18, px = Math.cos(a) * r, py = Math.sin(a) * r; x.lineWidth = 9; x.beginPath(); x.moveTo(px, py);
      while (r < 200 + R() * 40) { r += 25 + R() * 25; a += (R() - .5) * .5; px = Math.cos(a) * r; py = Math.sin(a) * r; x.lineTo(px, py); x.lineWidth = Math.max(2, x.lineWidth - 1); }
      x.stroke(); }
    x.fillStyle = 'rgba(30,22,15,.55)'; x.beginPath(); x.arc(0, 0, 34, 0, 7); x.fill(); });
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ft, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); crack.rotation.x = -Math.PI / 2; crack.visible = false; sc.add(crack);
  const dust = makeDecollage(sc, { duree: .8, seed: 3, couleur: o.couleur });
  const debris = makeDebris(sc, { n: 10, couleurs: o.cailloux || ['#8a6a4a', '#a3a2a5', '#6b5238'], taille: .09, seed: 5 });
  return { update(age, p, T = 1) {
    const k = age / .45; ring.visible = k > 0 && k < 1; if (ring.visible) { ring.position.set(p.x, p.y + .02, p.z); ring.scale.setScalar(T * (.3 + 2.6 * ez(k))); ring.material.opacity = .9 * (1 - k); }
    const k2 = (age - .07) / .5; ring2.visible = k2 > 0 && k2 < 1; if (ring2.visible) { ring2.position.set(p.x, p.y + .02, p.z); ring2.scale.setScalar(T * (.3 + 1.9 * ez(k2))); ring2.material.opacity = .7 * (1 - k2); }
    crack.visible = age > 0 && age < (o.fissures || 3); if (crack.visible) { crack.position.set(p.x, p.y + .011, p.z); crack.scale.setScalar(T * 2.2 * ez(age / .1)); crack.material.opacity = clamp(((o.fissures || 3) - age) / .5); }
    dust.update(age, p); debris.update(age, p, .7 * T);
  } };
}

export function makeEtincelles(sc, o = {}) {
  const R = rndGen(o.seed || 13), n = o.n || 16, ps = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.025, .025, 1), basic(i % 3 ? '#ffd46b' : '#ffffff', true)); m.visible = false; sc.add(m);
    ps.push({ m, v: new THREE.Vector3(R() - .5, R() - .3, R() - .5).normalize().multiplyScalar(3 + R() * 4), life: .25 + R() * .25 }); }
  const tmp = new THREE.Vector3(), vv = new THREE.Vector3();
  return { update(age, p, dir) {
    ps.forEach(q => { const k = age / q.life; q.m.visible = k > 0 && k < 1; if (!q.m.visible) return;
      vv.copy(q.v); if (dir) vv.addScaledVector(dir, 3); vv.y -= 9.8 * age;
      tmp.copy(p).addScaledVector(q.v, age); if (dir) tmp.addScaledVector(dir, 3 * age); tmp.y -= 4.9 * age * age;
      q.m.position.copy(tmp); q.m.lookAt(tmp.clone().add(vv)); q.m.scale.z = .08 + .22 * (1 - k); q.m.material.opacity = 1 - k; });
  } };
}

export function makeDebris(sc, o = {}) {
  const R = rndGen(o.seed || 17), n = o.n || 14, cols = o.couleurs || ['#c4281c', '#a3a2a5', '#635f62', '#f5cd30'], T = o.taille || .14, ps = [];
  for (let i = 0; i < n; i++) { const s = T * (.6 + R() * .8); const m = new THREE.Mesh(new RoundedBoxGeometry(s, s * (.7 + R() * .5), s, 2, s * .18), new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: .55 }));
    m.castShadow = true; m.visible = false; sc.add(m); const a = R() * Math.PI * 2, up = .5 + R();
    ps.push({ m, h: s / 2, v: new THREE.Vector3(Math.cos(a) * (1 + R() * 2), 2 + up * 3, Math.sin(a) * (1 + R() * 2)), w: new THREE.Vector3(R() * 12, R() * 12, R() * 12) }); }
  return { update(age, p, F = 1) {
    ps.forEach(q => { q.m.visible = age > 0 && age < (o.vie || 3); if (!q.m.visible) return;
      // petite simulation pas à pas (déterministe) : gravité + rebonds amortis sur le sol y = p.y
      let x = p.x, y = p.y + q.h, z = p.z, vx = q.v.x * F, vy = q.v.y * F, vz = q.v.z * F, rot = 0; const dt = 1 / 120;
      for (let t = 0; t < age; t += dt) { vy -= 9.8 * dt; x += vx * dt; y += vy * dt; z += vz * dt; rot += dt;
        if (y < p.y + q.h) { y = p.y + q.h; if (Math.abs(vy) > .8) { vy = -vy * .35; vx *= .6; vz *= .6; } else { vy = 0; vx *= .9; vz *= .9; } } }
      q.m.position.set(x, y, z); const still = Math.hypot(vx, vy, vz) < .3; if (!still) q.m.rotation.set(q.w.x * age, q.w.y * age, q.w.z * age);
      q.m.material.opacity = 1;
    });
  } };
}

export function makeLignesVitesse(sc, o = {}) {
  const R = rndGen(o.seed || 19), n = o.n || 12, ls = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.025, .025, 1), basic('#ffffff')); m.visible = false; sc.add(m);
    ls.push({ m, a: R() * Math.PI * 2, r: .55 + R() * .5, ph: R(), L: .6 + R() * .7 }); }
  const q = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1), off = new THREE.Vector3();
  return { update(t, p, dir, op = 1) {
    const d = dir.clone().normalize(); q.setFromUnitVectors(Z, d);
    ls.forEach(l => { l.m.visible = op > 0; if (!op) return; const k = (t * 3 + l.ph) % 1;
      off.set(Math.cos(l.a) * l.r, Math.sin(l.a) * l.r * 1.3, 0).applyQuaternion(q);
      l.m.position.copy(p).add(off).addScaledVector(d, .6 - 1.8 * k); l.m.quaternion.copy(q); l.m.scale.z = l.L; l.m.material.opacity = op * .75 * Math.sin(Math.PI * k); });
  } };
}

export function tremblement(age, amp = .12, duree = .45) {
  if (age < 0 || age > duree) return new THREE.Vector3();
  const k = 1 - age / duree, a = amp * k * k;
  return new THREE.Vector3(Math.sin(age * 71) * a, Math.sin(age * 53 + 1) * a * .8, Math.sin(age * 37 + 2) * a * .4);
}
