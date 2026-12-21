// Chat style Roblox (blocs arrondis) — « Le mieux c'est ». Réutilisable.
//   const C = makeChat({ pelage, ventre, rayures });  C.g (au sol, regarde vers +z), C.corps, C.tete, C.queue, C.pattes[4] (pivot à l'épaule/hanche)
//   C.setFace('content'|'dort'|'amour'|'sonne'|'choque'|'fache'|'lunettes'|'rire'|'triste'|'peur', bouche 0–1)   chat noir : makeChat({ pelage: '#222227', ventre: '#3a3a42', rayures: '#18181c', encre: '#ececf2' })   C.pose({ assis, couche, queue, tete })
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const rb = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
function add(p, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; }
function face(ctx, e, open, ink = '#15110e') {
  const W = 256; ctx.clearRect(0, 0, W, W); const X = ctx;
  const eye = (x, y, s = 1) => { X.fillStyle = '#9be36a'; X.beginPath(); X.ellipse(x, y, 20 * s, 24 * s, 0, 0, 7); X.fill(); X.fillStyle = '#15110e'; X.beginPath(); X.ellipse(x, y, 7 * s, 20 * s, 0, 0, 7); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(x + 6 * s, y - 9 * s, 5 * s, 0, 7); X.fill(); };
  const arc = (x, y, up) => { X.strokeStyle = ink; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); up ? X.arc(x, y + 8, 16, 1.15 * Math.PI, 1.85 * Math.PI) : X.arc(x, y - 8, 16, .15 * Math.PI, .85 * Math.PI); X.stroke(); };
  const heart = (x, y) => { X.fillStyle = '#ff3b5c'; X.beginPath(); X.moveTo(x, y + 16); X.bezierCurveTo(x - 30, y - 4, x - 14, y - 26, x, y - 10); X.bezierCurveTo(x + 14, y - 26, x + 30, y - 4, x, y + 16); X.fill(); };
  const spiral = (x, y) => { X.strokeStyle = ink; X.lineWidth = 5; X.beginPath(); for (let a = 0; a < 13; a += .2) X.lineTo(x + Math.cos(a) * a * 1.5, y + Math.sin(a) * a * 1.5); X.stroke(); };
  if (e === 'dort') { arc(80, 120, false); arc(176, 120, false); }
  else if (e === 'amour') { heart(80, 116); heart(176, 116); }
  else if (e === 'sonne') { spiral(80, 116); spiral(176, 116); }
  else if (e === 'choque') { eye(80, 112, 1.25); eye(176, 112, 1.25); }
  else if (e === 'fache') { eye(80, 120, .85); eye(176, 120, .85); X.strokeStyle = ink; X.lineWidth = 9; X.lineCap = 'round'; X.beginPath(); X.moveTo(52, 82); X.lineTo(108, 100); X.moveTo(204, 82); X.lineTo(148, 100); X.stroke(); }
  else if (e === 'lunettes') { X.fillStyle = '#121418'; X.beginPath(); X.roundRect(44, 96, 72, 40, 10); X.roundRect(140, 96, 72, 40, 10); X.fill(); X.fillRect(110, 104, 36, 8); }
  else if (e === 'content') { arc(80, 118, true); arc(176, 118, true); }
  else if (e === 'rire') { arc(80, 118, true); arc(176, 118, true); open = Math.max(open, .7); }
  else if (e === 'triste') { eye(80, 120, .9); eye(176, 120, .9); X.strokeStyle = ink; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); X.moveTo(54, 96); X.lineTo(104, 84); X.moveTo(202, 96); X.lineTo(152, 84); X.stroke(); X.fillStyle = '#6cc8ff'; X.beginPath(); X.ellipse(66, 150, 7, 12, 0, 0, 7); X.ellipse(190, 150, 7, 12, 0, 0, 7); X.fill(); }
  else if (e === 'peur') { eye(80, 112, 1.3); eye(176, 112, 1.3); open = Math.max(open, .6); X.strokeStyle = ink; X.lineWidth = 7; X.lineCap = 'round'; X.beginPath(); X.moveTo(54, 76); X.lineTo(104, 70); X.moveTo(202, 76); X.lineTo(152, 70); X.stroke(); }
  else { eye(80, 116); eye(176, 116); }
  X.fillStyle = '#ff8fa3'; X.beginPath(); X.moveTo(116, 150); X.lineTo(140, 150); X.lineTo(128, 164); X.closePath(); X.fill();      // nez
  X.strokeStyle = ink; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); X.moveTo(128, 164); X.lineTo(128, 172); X.arc(116, 172, 12, 0, Math.PI * .9); X.moveTo(128, 172); X.arc(140, 172, 12, Math.PI, Math.PI * .1, true); X.stroke();   // bouche « w »
  if (open > .05 || e === 'choque') { X.fillStyle = '#5b1620'; X.beginPath(); X.ellipse(128, 192, 14, 8 + 14 * Math.max(open, e === 'choque' ? .8 : 0), 0, 0, 7); X.fill(); }
  X.strokeStyle = ink === '#15110e' ? 'rgba(30,20,15,.8)' : ink; X.lineWidth = 3; [[-1, 156], [-1, 168], [1, 156], [1, 168]].forEach(([s, y]) => { X.beginPath(); X.moveTo(128 + s * 40, y); X.lineTo(128 + s * 100, y - 8 + (y - 156)); X.stroke(); });   // moustaches
  X.fillStyle = 'rgba(255,140,150,.35)'; [[60, 160], [196, 160]].forEach(([x, y]) => { X.beginPath(); X.ellipse(x, y, 16, 10, 0, 0, 7); X.fill(); });
}
export function makeChat(o = {}) {
  o = Object.assign({ pelage: '#f29a3a', ventre: '#fde6c8', rayures: '#d9772a' }, o);
  const pel = new THREE.MeshStandardMaterial({ color: o.pelage, roughness: .6 }), ven = new THREE.MeshStandardMaterial({ color: o.ventre, roughness: .7 }), ray = new THREE.MeshStandardMaterial({ color: o.rayures, roughness: .6 }), rose = new THREE.MeshStandardMaterial({ color: '#ff9eb0', roughness: .6 });
  const C = { g: new THREE.Group() }; C.corps = new THREE.Group(); C.corps.position.y = .34; C.g.add(C.corps);
  add(C.corps, rb(.42, .34, .7, .1), pel, 0, 0, 0); add(C.corps, rb(.3, .06, .5, .03), ven, 0, -.15, .02); [-.12, .05, .2].forEach(z => add(C.corps, rb(.44, .05, .06, .02), ray, 0, .12, z));
  C.tete = new THREE.Group(); C.tete.position.set(0, .16, .38); C.corps.add(C.tete);
  add(C.tete, rb(.44, .38, .38, .1), pel, 0, .1, .05); [-1, 1].forEach(s => { add(C.tete, new THREE.ConeGeometry(.1, .16, 4), pel, s * .14, .35, .02, 0, Math.PI / 4, -s * .25); add(C.tete, new THREE.ConeGeometry(.055, .09, 4), rose, s * .14, .33, .06, 0, Math.PI / 4, -s * .25); });
  const fc = document.createElement('canvas'); fc.width = fc.height = 256; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(.4, .4), new THREE.MeshStandardMaterial({ map: ft, transparent: true, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2 })); fp.position.set(0, .08, .245); C.tete.add(fp);
  let last = ''; C.setFace = (e, op = 0) => { const k = e + Math.round(op * 8); if (k === last) return; last = k; face(fc.getContext('2d'), e, op, o.encre); ft.needsUpdate = true; };
  C.queue = new THREE.Group(); C.queue.position.set(0, .1, -.34); C.corps.add(C.queue);
  const q1 = add(C.queue, rb(.08, .08, .3, .04), pel, 0, .05, -.13, .5); const q2 = new THREE.Group(); q2.position.set(0, .14, -.27); C.queue.add(q2); add(q2, rb(.08, .08, .26, .04), pel, 0, .08, -.06, 1.1); add(q2, rb(.085, .085, .08, .04), ray, 0, .17, -.08, 1.1); C.queue2 = q2;
  C.pattes = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sz]) => { const p = new THREE.Group(); p.position.set(sx * .13, -.1, sz * .24); C.corps.add(p); add(p, rb(.11, .26, .11, .04), pel, 0, -.12, 0); add(p, rb(.12, .05, .13, .02), ven, 0, -.24, .01); return p; });
  C.pose = (q = {}) => { const a = q.assis || 0, c = q.couche || 0;
    C.corps.rotation.x = -.55 * a; C.corps.position.y = .34 - .05 * a - .18 * c; C.pattes.forEach((p, i) => { p.rotation.set(i < 2 ? .55 * a - 1.2 * c : -1.0 * a - 1.2 * c * (i < 2 ? 1 : -1) * 0 + (i >= 2 ? 1.2 * c : 0), 0, 0); });
    C.tete.rotation.set(.5 * a + (q.tete || 0), q.teteY || 0, 0); C.queue.rotation.set(q.queue || 0, q.queueY || 0, 0); C.queue2.rotation.x = .3 * Math.sin(q.t || 0); };
  C.setFace('normal'); C.pose({});
  return C;
}
