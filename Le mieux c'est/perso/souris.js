// Souris style Roblox (blocs arrondis) — « Le mieux c'est ». Réutilisable (petite ou géante : C.g.scale).
//   const M = makeSouris({ pelage });  M.g (au sol, regarde vers +z), M.corps, M.tete, M.queue[] (segments), M.pattes[4], M.oreilles[2]
//   M.setFace('normal'|'peur'|'mechant'|'sonne', bouche 0–1)   M.pose({ course, t, debout, queue })   (course 0–1 : pattes qui tournent, t = phase)
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const rb = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
function add(p, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; }
function face(X, e, open) {
  X.clearRect(0, 0, 256, 256); const ink = '#15110e';
  const eye = (x, y, s = 1, ang = 0) => { X.fillStyle = '#fff'; X.beginPath(); X.ellipse(x, y, 24 * s, 28 * s, 0, 0, 7); X.fill(); X.fillStyle = ink; X.beginPath(); X.ellipse(x + 4 * s, y + 2, 12 * s, 16 * s, 0, 0, 7); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(x + 9 * s, y - 6 * s, 5 * s, 0, 7); X.fill(); };
  const brow = (x1, y1, x2, y2) => { X.strokeStyle = ink; X.lineWidth = 10; X.lineCap = 'round'; X.beginPath(); X.moveTo(x1, y1); X.lineTo(x2, y2); X.stroke(); };
  if (e === 'peur') { eye(80, 104, 1.3); eye(176, 104, 1.3); brow(52, 62, 104, 54); brow(204, 62, 152, 54); open = Math.max(open, .7); }
  else if (e === 'mechant') { eye(84, 112, .9); eye(172, 112, .9); brow(48, 78, 110, 100); brow(208, 78, 146, 100); }
  else if (e === 'sonne') { [80, 176].forEach(x => { X.strokeStyle = ink; X.lineWidth = 6; X.beginPath(); for (let a = 0; a < 13; a += .2) X.lineTo(x + Math.cos(a) * a * 1.7, 110 + Math.sin(a) * a * 1.7); X.stroke(); }); }
  else { eye(80, 110); eye(176, 110); }
  // bouche + 2 grandes incisives
  const o = Math.max(0, open); X.fillStyle = '#5b1620'; X.beginPath(); X.ellipse(128, 176, 26, 6 + 26 * o, 0, 0, 7); X.fill();
  X.fillStyle = '#fffbe8'; X.strokeStyle = '#c9c2a8'; X.lineWidth = 2; [[-13, 0], [1, 0]].forEach(([dx]) => { X.beginPath(); X.rect(128 + dx, 168, 12, 20 + 8 * o); X.fill(); X.stroke(); });
}
export function makeSouris(o = {}) {
  o = Object.assign({ pelage: '#9aa0a8', ventre: '#d9dde2', rose: '#ff9eb0' }, o);
  const pel = new THREE.MeshStandardMaterial({ color: o.pelage, roughness: .6 }), ven = new THREE.MeshStandardMaterial({ color: o.ventre, roughness: .7 }), rose = new THREE.MeshStandardMaterial({ color: o.rose, roughness: .5 });
  const M = { g: new THREE.Group() }; M.corps = new THREE.Group(); M.corps.position.y = .36; M.g.add(M.corps);
  add(M.corps, rb(.5, .44, .78, .18), pel, 0, 0, 0); add(M.corps, rb(.36, .08, .56, .04), ven, 0, -.2, .04);
  M.tete = new THREE.Group(); M.tete.position.set(0, .12, .42); M.corps.add(M.tete);
  add(M.tete, rb(.42, .36, .4, .14), pel, 0, .04, .06); add(M.tete, rb(.24, .2, .2, .08), pel, 0, -.03, .3); add(M.tete, new THREE.SphereGeometry(.06, 14, 10), rose, 0, .02, .41);
  M.oreilles = [-1, 1].map(s => { const e = new THREE.Group(); e.position.set(s * .2, .24, .02); M.tete.add(e); add(e, new THREE.CylinderGeometry(.17, .17, .05, 24), pel, 0, .12, 0, Math.PI / 2); add(e, new THREE.CylinderGeometry(.12, .12, .02, 24), rose, 0, .12, .03, Math.PI / 2); e.rotation.z = -s * .35; return e; });
  const fc = document.createElement('canvas'); fc.width = fc.height = 256; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(.38, .38), new THREE.MeshStandardMaterial({ map: ft, transparent: true, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2 })); fp.position.set(0, .05, .262); M.tete.add(fp);
  // moustaches
  const wm = new THREE.MeshStandardMaterial({ color: '#33363b' }); [-1, 1].forEach(s => [-.03, .02].forEach(y => add(M.tete, new THREE.BoxGeometry(.28, .008, .008), wm, s * .2, y, .37, 0, -s * .15, s * y * 3)));
  let last = ''; M.setFace = (e, op = 0) => { const k = e + Math.round(op * 8); if (k === last) return; last = k; face(fc.getContext('2d'), e, op); ft.needsUpdate = true; };
  M.pattes = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sz]) => { const p = new THREE.Group(); p.position.set(sx * .16, -.14, sz * .24); M.corps.add(p); add(p, rb(.12, .22, .12, .05), pel, 0, -.1, 0); add(p, rb(.14, .05, .18, .02), rose, 0, -.2, .03); return p; });
  M.queue = []; let par = M.corps, z0 = -.39; for (let i = 0; i < 8; i++) { const q = new THREE.Group(); q.position.set(0, i ? 0 : -.06, i ? -.13 : z0); par.add(q); add(q, rb(.05, .05, .15, .024), rose, 0, 0, -.06); M.queue.push(q); par = q; }
  M.pose = (q = {}) => { const c = q.course || 0, t = q.t || 0, d = q.debout || 0;
    M.corps.rotation.x = -1.1 * d; M.corps.position.y = .36 + .12 * d + .06 * c * Math.abs(Math.sin(t * Math.PI * 2));
    M.pattes.forEach((p, i) => { const ph = (i === 0 || i === 3 ? 0 : Math.PI); p.rotation.set(c * .9 * Math.sin(t * Math.PI * 2 + ph) + (i < 2 ? -1.2 * d : 1.1 * d), 0, 0); });
    M.tete.rotation.x = .9 * d + (q.tete || 0);
    M.queue.forEach((s, i) => s.rotation.set(.18 + .12 * Math.sin(t * 6 + i * .8) * (1 + c), (q.queue || .2) * Math.sin(t * 4 + i * .7), 0)); };
  M.setFace('normal'); M.pose({});
  return M;
}
