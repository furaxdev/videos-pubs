// Effets de tir réutilisables (toutes armes à feu) — « Le mieux c'est ».
// Chaque effet s'ajoute à une scène, puis se pilote avec update(...) à chaque image (rendu déterministe : on passe l'âge en secondes).
//   const fx = makeEffetsTir(scene);
//   fx.flamme.update(age, bouche, dir)        age = secondes depuis le coup (rien si age < 0 ou > 0,09)
//   fx.fumee.update(age, bouche, dir)         nuage qui monte et s'étale pendant 1,6 s
//   fx.douille.update(age, ejection, droite)  douille éjectée (droite = vecteur côté éjection)
//   fx.balle.update(depart, dir, distance, t) balle en vol + traînée + ondes d'air (distance < 0 : cachée)
//   fx.eclats.update(age, point, normale)     éclats à l'impact
//   const lu = makeLunette(W, H); lu.render(renderer, { open, flash, sway })   surimpression lunette (après le rendu 3D, renderer.autoClear = false)
import * as THREE from 'three';
import { makeBalle, makeDouille } from './balle.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ez = x => 1 - Math.pow(1 - clamp(x), 3);
const UP = new THREE.Vector3(0, 1, 0);
function basis(dir) { const d = dir.clone().normalize(), s = new THREE.Vector3().crossVectors(d, UP).normalize(), u = new THREE.Vector3().crossVectors(s, d); return { d, s, u }; }

function starTex(n, rIn, col1, col2) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.translate(128, 128); const gg = x.createRadialGradient(0, 0, 4, 0, 0, 120); gg.addColorStop(0, col1); gg.addColorStop(.5, col2); gg.addColorStop(1, 'rgba(255,120,0,0)'); x.fillStyle = gg; x.beginPath(); for (let i = 0; i < n * 2; i++) { const r = i % 2 ? rIn : 124, a = i / (n * 2) * Math.PI * 2; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const addSprite = (sc, tex) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); s.visible = false; sc.add(s); return s; };

export function makeFlamme(sc, o = {}) {
  const taille = o.taille || 1, front = addSprite(sc, starTex(7, 30, '#fffbe6', '#ffc040')), sides = [0, 1].map(() => addSprite(sc, starTex(5, 40, '#fff4cc', '#ff9a20')));
  const light = new THREE.PointLight('#ffb050', 0, 6, 2); sc.add(light);
  return { update(age, bouche, dir) {
    const k = age / .09, f = k > 0 && k < 1 ? 1 - k : 0; front.visible = f > 0; sides.forEach(s => s.visible = f > 0); light.intensity = 40 * f; if (!f) return;
    const { d, s } = basis(dir); front.position.copy(bouche).addScaledVector(d, .18 * taille); front.scale.setScalar(.55 * taille * (.6 + f)); front.material.rotation = k * 2;
    sides.forEach((sp, i) => { sp.position.copy(bouche).addScaledVector(s, (i ? 1 : -1) * .14 * taille).addScaledVector(d, .02); sp.scale.setScalar(.3 * taille * (.5 + f)); }); light.position.copy(bouche);
  } };
}

export function makeFumee(sc, o = {}) {
  const n = o.n || 16, taille = o.taille || 1, puffs = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.06 * taille, 12, 10), new THREE.MeshStandardMaterial({ color: o.couleur || '#bdbab3', roughness: 1, transparent: true, depthWrite: false })); m.visible = false; sc.add(m); puffs.push(m); }
  return { update(age, bouche, dir) {
    const { d, s, u } = basis(dir);
    puffs.forEach((m, i) => { const k = (age - .02 - i * .006) / (o.duree || 1.6); m.visible = k > 0 && k < 1; if (!m.visible) return; const a = i * 2.39, fwd = i < 6 ? 1 : .35;
      m.position.copy(bouche).addScaledVector(s, Math.cos(a) * .25 * ez(k) * (i < 6 ? .4 : 1) * taille).addScaledVector(u, (.1 * ez(k) + .25 * k) * taille).addScaledVector(d, (fwd * .9 * ez(k) + .1) * taille);
      m.scale.setScalar(.6 + 2.6 * ez(k)); m.material.opacity = .3 * (1 - k); });
  } };
}

export function makeDouilleEjectee(sc, o = {}) {
  const D = makeDouille(); D.g.scale.setScalar(o.echelle || 1.4); D.g.visible = false; sc.add(D.g);
  return { obj: D.g, update(age, ejection, droite) {
    const k = (age - .12) / .9; D.g.visible = k > 0 && k < 1; if (!D.g.visible) return; const u = k * .9, r = droite.clone().normalize();
    D.g.position.copy(ejection).addScaledVector(r, 1.3 * u); D.g.position.y += 2.2 * u - 4.9 * u * u; D.g.rotation.set(u * 25, u * 14, 0);
  } };
}

export function makeBalleEnVol(sc, o = {}) {
  const B = makeBalle(); B.g.scale.setScalar(o.echelle || 1.6); B.g.visible = false; sc.add(B.g);
  const trail = new THREE.Mesh(new THREE.CylinderGeometry(.004, .0005, 1, 10, 1, true), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .35, depthWrite: false })); trail.visible = false; sc.add(trail);
  const rings = []; for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.03, .0025, 6, 24), new THREE.MeshBasicMaterial({ color: '#eaf4ff', transparent: true, depthWrite: false })); r.visible = false; sc.add(r); rings.push(r); }
  const tmp = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  return { obj: B.g, update(depart, dir, dist, t) {
    const d = dir.clone().normalize(); B.g.visible = dist >= 0;
    if (B.g.visible) { B.g.position.copy(depart).addScaledVector(d, dist); B.g.lookAt(tmp.copy(B.g.position).add(d)); B.g.rotateZ(t * 40); }
    trail.visible = B.g.visible && dist > .3; if (trail.visible) { const tl = Math.min(dist, 2.2); trail.scale.set(1, tl, 1); trail.position.copy(depart).addScaledVector(d, dist - tl / 2 - .03); trail.quaternion.setFromUnitVectors(Y, d); }
    rings.forEach((r, i) => { const d0 = dist - .25 - i * .16; r.visible = B.g.visible && d0 > .2; if (!r.visible) return; r.position.copy(depart).addScaledVector(d, d0); r.lookAt(tmp.copy(r.position).add(d)); r.scale.setScalar(1 + i * .35); r.material.opacity = .55 * (1 - i / rings.length); });
  } };
}

export function makeEclats(sc, o = {}) {
  const mat = o.materiau || new THREE.MeshStandardMaterial({ color: '#a7783f', roughness: .8 }), chips = [];
  for (let i = 0; i < (o.n || 18); i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.025, .012, .04), mat); m.visible = false; sc.add(m); chips.push(m); }
  return { update(age, point, normale) {
    const n = normale.clone().normalize(), { s, u } = basis(n.y > .9 ? new THREE.Vector3(0, 0, 1) : n);
    chips.forEach((c, i) => { const k = age / .9; c.visible = k > 0 && k < 1; if (!c.visible) return; const a = i * 2.4, sp = .6 + (i % 4) * .3;
      c.position.copy(point).addScaledVector(s, Math.cos(a) * sp * k).addScaledVector(u, Math.sin(a) * sp * k).addScaledVector(n, .9 * sp * k); c.position.y += 1.2 * k - 2.5 * k * k; c.rotation.set(k * 20 + i, k * 13, i); });
  } };
}

export function makeEffetsTir(sc, o = {}) {
  return { flamme: makeFlamme(sc, o.flamme), fumee: makeFumee(sc, o.fumee), douille: makeDouilleEjectee(sc, o.douille), balle: makeBalleEnVol(sc, o.balle), eclats: makeEclats(sc, o.eclats) };
}

// Vue dans la lunette : cercle noir qui s'ouvre, réticule (croix + mil-dots + point rouge), reflet, éclair du tir.
export function makeLunette(W, H, o = {}) {
  const ov = new THREE.Scene(), ocam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -1, 1);
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const o2 = oc.getContext('2d'); const ot = new THREE.CanvasTexture(oc); ot.colorSpace = THREE.SRGBColorSpace;
  ov.add(new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: ot, transparent: true, depthTest: false })));
  const R0 = o.rayon || W * .458;
  function draw(open, flash, sway) {
    o2.clearRect(0, 0, W, H); const cx = W / 2 + sway.x, cy = H / 2 + sway.y, Rr = R0 * open;
    o2.fillStyle = '#050607'; o2.fillRect(0, 0, W, H); if (Rr <= 1) return;
    o2.save(); o2.globalCompositeOperation = 'destination-out'; const gg = o2.createRadialGradient(cx, cy, Rr * .82, cx, cy, Rr); gg.addColorStop(0, 'rgba(0,0,0,1)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); o2.fillStyle = gg; o2.beginPath(); o2.arc(cx, cy, Rr, 0, 7); o2.fill(); o2.restore();
    o2.strokeStyle = 'rgba(80,140,220,.25)'; o2.lineWidth = 10; o2.beginPath(); o2.arc(cx, cy, Rr * .9, Math.PI * 1.1, Math.PI * 1.45); o2.stroke();
    o2.fillStyle = '#0b0c0d'; const th = 2, thick = 7, gap = Rr * .5;
    o2.fillRect(cx - Rr, cy - thick / 2, Rr - gap, thick); o2.fillRect(cx + gap, cy - thick / 2, Rr - gap, thick); o2.fillRect(cx - thick / 2, cy + gap, thick, Rr - gap); o2.fillRect(cx - thick / 2, cy - Rr, thick, Rr - gap);
    o2.fillRect(cx - gap, cy - th / 2, gap * 2, th); o2.fillRect(cx - th / 2, cy - gap, th, gap * 2);
    for (let i = 1; i <= 4; i++) { const d = gap * i / 5; [[d, 0], [-d, 0], [0, d], [0, -d]].forEach(([dx, dy]) => { o2.beginPath(); o2.arc(cx + dx, cy + dy, 3.2, 0, 7); o2.fill(); }); }
    o2.fillStyle = '#ff2b3d'; o2.beginPath(); o2.arc(cx, cy, 3.6, 0, 7); o2.fill();
    if (flash > 0) { o2.fillStyle = `rgba(255,236,190,${.85 * flash})`; o2.beginPath(); o2.arc(cx, cy, Rr, 0, 7); o2.fill(); }
  }
  return { render(renderer, { open = 1, flash = 0, sway = { x: 0, y: 0 } } = {}) { draw(open, flash, sway); ot.needsUpdate = true; renderer.render(ov, ocam); } };
}
