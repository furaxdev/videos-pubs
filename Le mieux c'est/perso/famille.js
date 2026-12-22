// Les persos récurrents de « Le mieux c'est » : Lisana, Lucas, Éden (même API que makeHero).
//   makeLisana()  : 12 ans, blonde, cheveux mi-longs, pyjama de Noël   (échelle .9)
//   makeLucas()   : son frère, 14 ans, cheveux bruns en bataille, pyjama vert avec un cerf   (échelle 1.12)
//   makeEden({ casque })  : peau claire, cheveux noirs, pull bleu « Meow :3 »   (casque gaming en option : P.casque, détachable)
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeHero } from './hero.js';
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .55 }, o));
const rb = (w, h, d, r = .04) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const plaid = (a, b, c) => { const t = tex(128, 128, (x) => { x.fillStyle = a; x.fillRect(0, 0, 128, 128); x.fillStyle = b; for (let i = 0; i < 4; i++) { x.globalAlpha = .55; x.fillRect(i * 32 + 8, 0, 12, 128); x.fillRect(0, i * 32 + 8, 128, 12); } x.globalAlpha = 1; x.fillStyle = c; for (let i = 0; i < 4; i++) { x.fillRect(i * 32 + 13, 0, 2, 128); x.fillRect(0, i * 32 + 13, 128, 2); } }); return t; };
const flakes = (bg, fg) => tex(128, 128, (x) => { x.fillStyle = bg; x.fillRect(0, 0, 128, 128); x.strokeStyle = fg; x.lineWidth = 3; x.lineCap = 'round'; [[32, 32], [96, 90], [90, 24], [28, 100]].forEach(([cx, cy]) => { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; x.beginPath(); x.moveTo(cx - Math.cos(a) * 11, cy - Math.sin(a) * 11); x.lineTo(cx + Math.cos(a) * 11, cy + Math.sin(a) * 11); x.stroke(); } }); });
function pyjama(P, top, bottom, slip) {
  const tm = new THREE.MeshStandardMaterial({ map: top, roughness: .7 }), bm = new THREE.MeshStandardMaterial({ map: bottom, roughness: .7 }), sm_ = M(slip, { roughness: .9 });
  P.torso.material = tm; [P.armL, P.armR].forEach(a => { a.children[0].material = tm; const sk = a.children[1]; const skinM = sk.material; sk.material = tm; const hnd = new THREE.Mesh(rb(.38, .14, .38, .05), skinM); hnd.position.set(0, -.68, 0); hnd.castShadow = true; a.add(hnd); });
  [P.legL, P.legR].forEach(l => { l.children[0].material = bm; l.children[1].material = sm_; l.children[2].material = sm_; });
}
export function makeLisana(sc = .9) {
  const LIS = makeHero({ skin: '#f5d7b5', hair: '#f2cf63', shirt: '#d6372b', shirtDark: '#b02a20', pants: '#d6372b' });
  pyjama(LIS, flakes('#d6372b', '#ffffff'), plaid('#c4281c', '#1f7a3a', '#f5cd30'), '#f4f1ea');
  { const hm = M('#f2cf63', { roughness: .5 }), h = .25; const back = new THREE.Mesh(rb(.56, .62, .12, .05), hm); back.position.set(0, -.12, -h - .04); LIS.hair.add(back);
  [-1, 1].forEach(s => { const m = new THREE.Mesh(rb(.08, .5, .3, .03), hm); m.position.set(s * (h + .03), -.1, -.06); LIS.hair.add(m); });
  const bow = new THREE.Mesh(rb(.16, .08, .06, .02), M('#1f9a4a')); bow.position.set(.16, .26, .1); LIS.hair.add(bow); }
  LIS.g.scale.setScalar(sc); return LIS;
}
export function makeLucas(sc = 1.12) {
  const LUC = makeHero({ skin: '#f2cfa3', hair: '#5a3a22', shirt: '#2e8b57', shirtDark: '#246b44', pants: '#2e8b57' });
  pyjama(LUC, tex(64, 64, (x) => { x.fillStyle = '#2e8b57'; x.fillRect(0, 0, 64, 64); }), plaid('#256f47', '#1b5235', '#7fc79a'), '#7a4a2a');
  { const hm = M('#5a3a22', { roughness: .55 }); for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(rb(.12, .16, .12, .03), hm); m.position.set(-.18 + i * .06, .28 + (i % 2) * .04, -.15 + (i * 37 % 5) * .07); m.rotation.set((i % 3 - 1) * .5, i, (i % 2 ? .5 : -.4)); LUC.hair.add(m); }
  const deer = tex(256, 256, (x) => { x.translate(128, 140); x.strokeStyle = '#7a4a22'; x.lineWidth = 12; x.lineCap = 'round'; [-1, 1].forEach(s => { x.beginPath(); x.moveTo(s * 30, -40); x.lineTo(s * 60, -100); x.moveTo(s * 48, -75); x.lineTo(s * 88, -88); x.moveTo(s * 56, -92); x.lineTo(s * 50, -128); x.stroke(); });
    x.fillStyle = '#b5773e'; x.beginPath(); x.ellipse(0, 0, 50, 62, 0, 0, 7); x.fill(); [-1, 1].forEach(s => { x.beginPath(); x.ellipse(s * 58, -38, 22, 12, s * .5, 0, 7); x.fill(); });
    x.fillStyle = '#f2e0c4'; x.beginPath(); x.ellipse(0, 34, 28, 24, 0, 0, 7); x.fill(); x.fillStyle = '#c4281c'; x.beginPath(); x.arc(0, 46, 13, 0, 7); x.fill(); x.fillStyle = '#1b1b1b'; [-1, 1].forEach(s => { x.beginPath(); x.arc(s * 20, -10, 7, 0, 7); x.fill(); }); });
  const d = new THREE.Mesh(new THREE.PlaneGeometry(.56, .56), new THREE.MeshStandardMaterial({ map: deer, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); d.position.set(0, 1.18, .203); LUC.body.add(d); }
  LUC.g.scale.setScalar(sc); return LUC;
}
export function makeEden(o = {}) {
  const EDEN = makeHero({ skin: '#f5d7b5', hair: '#141414', shirt: '#3b6fe0', shirtDark: '#2c56b8', pants: '#2a2d33' });
  const t = tex(256, 256, (x) => { x.fillStyle = '#ffffff'; x.font = '900 70px Inter'; x.textAlign = 'center'; x.fillText('Meow', 128, 120); x.font = '900 64px Inter'; x.fillText(':3', 128, 196); });
  const d = new THREE.Mesh(new THREE.PlaneGeometry(.6, .6), new THREE.MeshStandardMaterial({ map: t, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); d.position.set(0, 1.2, .203); EDEN.body.add(d);
  if (o.casque) { EDEN.casque = new THREE.Group(); EDEN.head.add(EDEN.casque); const m = M('#e2e2e2'); const arc = new THREE.Mesh(new THREE.TorusGeometry(.29, .03, 8, 24, Math.PI), m); arc.position.set(0, .05, 0); EDEN.casque.add(arc); [-1, 1].forEach(s => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .07, 18), M('#2f5bff')); c.rotation.z = Math.PI / 2; c.position.set(s * .29, .0, 0); EDEN.casque.add(c); }); }
  EDEN.g.scale.setScalar(o.sc || 1); return EDEN;
}
