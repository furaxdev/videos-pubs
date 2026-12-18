// Effets bazooka / explosions réutilisables — « Le mieux c'est ». Déterministes : on passe l'âge (s) à chaque image.
//   const sa = makeSouffleArriere(scene);  sa.update(age, sortieArriere, dirArriere)
//   const rv = makeRoquetteEnVol(scene, makeRoquette);  rv.update(t, posAt(t) => Vector3, tFeu, visible)   flamme + traînée de fumée
//   const ex = makeExplosion(scene, { taille });  ex.update(age, centre)                                  boule de feu, onde, fumée, éclair
import * as THREE from 'three';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ez = x => 1 - Math.pow(1 - clamp(x), 3);
const UP = new THREE.Vector3(0, 1, 0);
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647);

function softTex(c0, c1) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 2, 64, 64, 62); g.addColorStop(0, c0); g.addColorStop(.45, c1); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const FIRE_T = () => softTex('rgba(255,250,220,1)', 'rgba(255,150,30,.9)');
const sprite = (sc, map, additive = true) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending })); s.visible = false; sc.add(s); return s; };
const puff = (sc, color, r = .1) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), new THREE.MeshStandardMaterial({ color, roughness: 1, transparent: true, depthWrite: false })); m.visible = false; sc.add(m); return m; };

// Souffle arrière (backblast) : flamme courte + gros nuage de poussière/fumée projeté vers l'arrière
export function makeSouffleArriere(sc, o = {}) {
  const fire = [0, 1, 2].map(() => sprite(sc, FIRE_T())), R = rnd(31), puffs = [];
  for (let i = 0; i < 26; i++) puffs.push({ m: puff(sc, i % 3 ? '#cfc8bb' : '#a9a397', .12), a: R() * 6.28, sp: .5 + R(), up: R() * .6, del: R() * .08 });
  return { update(age, sortie, dirArr) {
    const d = dirArr.clone().normalize(), s = new THREE.Vector3().crossVectors(d, UP).normalize();
    fire.forEach((f, i) => { const k = age / .14; f.visible = k > 0 && k < 1; if (!f.visible) return; f.position.copy(sortie).addScaledVector(d, (.25 + .35 * i) * (.5 + k)); f.scale.setScalar((.9 - .2 * i) * (1.2 - k)); f.material.opacity = 1 - k; });
    puffs.forEach(p => { const k = (age - p.del) / 1.8; p.m.visible = k > 0 && k < 1; if (!p.m.visible) return; const r = ez(k);
      p.m.position.copy(sortie).addScaledVector(d, (.3 + 2.6 * p.sp * r)).addScaledVector(s, Math.cos(p.a) * .9 * r * p.sp).addScaledVector(UP, Math.sin(p.a) * .5 * r * p.sp + p.up * k);
      p.m.scale.setScalar(1.5 + 7 * r); p.m.material.opacity = .6 * (1 - k); });
  } };
}

// Roquette en vol : copie de la roquette + flamme de propulsion + traînée de fumée (bouffées posées le long de la trajectoire)
export function makeRoquetteEnVol(sc, makeRoquette, o = {}) {
  const R = makeRoquette(); R.g.visible = false; sc.add(R.g);
  const flame = [sprite(sc, FIRE_T()), sprite(sc, FIRE_T())], N = o.n || 140, DT = o.dt || .012, R2 = rnd(77), trail = [];
  for (let i = 0; i < N; i++) trail.push({ m: puff(sc, i % 4 ? '#e4e0d8' : '#c9c4ba', .07), j: new THREE.Vector3(R2() - .5, R2() - .5, R2() - .5), life: 2.2 + R2() * 1.2 });
  const tmp = new THREE.Vector3();
  return { obj: R.g, update(t, posAt, tFeu, tFin) {      // posAt(t) → position (arrière de la roquette) ; vol entre tFeu et tFin
    const vis = t >= tFeu && t < tFin; R.g.visible = vis;
    if (vis) { const p = posAt(t), q = posAt(t + .01); R.g.position.copy(p); R.g.lookAt(q.x === p.x && q.y === p.y && q.z === p.z ? tmp.copy(p).add(new THREE.Vector3(0, 0, 1)) : q); R.g.rotateZ(t * 9); }
    const dir = vis ? posAt(t + .01).sub(posAt(t)).normalize() : null;
    flame.forEach((f, i) => { f.visible = vis && t > tFeu + .03; if (!f.visible) return; const fl = .85 + .3 * Math.sin(t * 90 + i * 2); f.position.copy(R.g.position).addScaledVector(dir, -(.08 + .14 * i)); f.scale.setScalar((.38 - .12 * i) * fl); });
    trail.forEach((p, i) => { const ts = tFeu + .04 + i * DT; const age = t - ts; p.m.visible = age > 0 && age < p.life && ts < tFin; if (!p.m.visible) return; const k = age / p.life;
      p.m.position.copy(posAt(ts)).addScaledVector(p.j, .25 * ez(k)); p.m.position.y += .35 * k; p.m.scale.setScalar(1.6 + 5 * ez(k)); p.m.material.opacity = .6 * (1 - k) * Math.min(1, age / .05); });
  } };
}

// Explosion : éclair, boule de feu (sprites), onde de choc au sol, colonne de fumée, lumière, trace noire au sol
export function makeExplosion(sc, o = {}) {
  const T = o.taille || 1, R = rnd(5), fire = [], smoke = [];
  for (let i = 0; i < 14; i++) fire.push({ s: sprite(sc, FIRE_T()), v: new THREE.Vector3(R() - .5, R() * .8 + .1, R() - .5).normalize(), sp: .6 + R() * .9, sz: .8 + R() * .8, del: R() * .06 });
  for (let i = 0; i < 30; i++) smoke.push({ m: puff(sc, i % 3 ? '#4a4744' : '#6b6661', .3 * T), v: new THREE.Vector3(R() - .5, R() * .6 + .2, R() - .5), del: .05 + R() * .25, sp: .6 + R() });
  const flash = sprite(sc, softTex('rgba(255,255,255,1)', 'rgba(255,230,160,.8)'));
  const ring = new THREE.Mesh(new THREE.RingGeometry(.8, 1, 64), new THREE.MeshBasicMaterial({ color: '#fff3d6', transparent: true, depthWrite: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.visible = false; sc.add(ring);
  const light = new THREE.PointLight('#ff9a40', 0, 30 * T, 1.5); sc.add(light);
  const sc2 = document.createElement('canvas'); sc2.width = sc2.height = 128; const x2 = sc2.getContext('2d'); const g = x2.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(15,12,10,.95)'); g.addColorStop(.6, 'rgba(25,20,15,.6)'); g.addColorStop(1, 'rgba(25,20,15,0)'); x2.fillStyle = g; x2.fillRect(0, 0, 128, 128);
  const scorch = new THREE.Mesh(new THREE.PlaneGeometry(3.5 * T, 3.5 * T), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc2), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); scorch.rotation.x = -Math.PI / 2; scorch.visible = false; sc.add(scorch);
  return { update(age, c) {
    const fk = age / .12; flash.visible = fk > 0 && fk < 1; if (flash.visible) { flash.position.copy(c); flash.scale.setScalar(6 * T * (.5 + fk)); flash.material.opacity = 1 - fk; }
    light.intensity = age > 0 ? 300 * T * Math.exp(-age * 5) : 0; light.position.copy(c).add(new THREE.Vector3(0, .8, 0));
    fire.forEach(f => { const k = (age - f.del) / .75; f.s.visible = k > 0 && k < 1; if (!f.s.visible) return; f.s.position.copy(c).addScaledVector(f.v, 1.6 * T * f.sp * ez(k)); f.s.position.y += .6 * k * T; f.s.scale.setScalar(T * f.sz * (1.2 + 1.6 * ez(k))); f.s.material.opacity = Math.min(1, (1 - k) * 1.6); f.s.material.color.setRGB(1, 1 - .45 * k, 1 - .8 * k); });
    smoke.forEach(s => { const k = (age - s.del) / 4; s.m.visible = k > 0 && k < 1; if (!s.m.visible) return; s.m.position.copy(c).addScaledVector(s.v, 2.2 * T * s.sp * ez(k)); s.m.position.y += 2.8 * T * k; s.m.scale.setScalar(1 + 4 * ez(k)); s.m.material.opacity = .85 * Math.min(1, (age - s.del) / .2) * (1 - k); });
    const rk = age / .55; ring.visible = rk > 0 && rk < 1; if (ring.visible) { ring.position.set(c.x, .03, c.z); ring.scale.setScalar(.5 + 7 * T * ez(rk)); ring.material.opacity = .7 * (1 - rk); }
    scorch.visible = age > .05; scorch.position.set(c.x, .012, c.z);
  } };
}
