// Socle commun des animations « Le mieux c'est » : rendu, lumière, sol en planches, caméra + outils de pose.
//   const St = makeStudio();  St.R (renderer), St.sc (scène), St.cam, St.floor
//   place(C, s)      : perso posé au sol (le point le plus bas touche y = lift)
//   placeFree(C, s)  : centre du corps (pivot spin) à (cx, cy, cz), sans contact sol
//   pose s = { x, z, ry, rx, rz, lift, face, open, pose: { alx, alz, arx, arz, ll, lly, llz, lr, lry, lrz, hx, hz }  (jambe : Rx·Ry·Rz → llz lève la jambe sur le côté, lly la fait pivoter à l'horizontale) }
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
export const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); }, ez = x => 1 - Math.pow(1 - clamp(x), 3), ei = x => Math.pow(clamp(x), 2.2);
export const RIGHT = Math.PI / 2, LEFT = -Math.PI / 2;

export function makeStudio(o = {}) {
  const W = o.W || 720, H = o.H || 1280, cv = document.getElementById(o.canvas || 'c');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.outputColorSpace = THREE.SRGBColorSpace;
  const sc = new THREE.Scene(); sc.background = new THREE.Color(o.fond || '#dfe6ee');
  sc.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture;
  const sun = new THREE.DirectionalLight('#fff3e2', 2.6); sun.position.set(3, 6, 4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  const ext = o.ombre || 5; Object.assign(sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext }); sun.shadow.radius = 4; sc.add(sun); sc.add(sun.target);
  sc.add(new THREE.HemisphereLight('#ffffff', '#9aa3ad', 1.2));
  const pc = document.createElement('canvas'); pc.width = pc.height = 512; const x2 = pc.getContext('2d');
  for (let i = 0; i < 8; i++) { x2.fillStyle = ['#b7895b', '#ad7f52', '#bf9163', '#a8794d'][i % 4]; x2.fillRect(0, i * 64, 512, 64); x2.fillStyle = 'rgba(0,0,0,.25)'; x2.fillRect(0, i * 64, 512, 3); }
  const ft = new THREE.CanvasTexture(pc); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(6, 6); ft.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshStandardMaterial({ map: ft, roughness: .8 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const cam = new THREE.PerspectiveCamera(34, W / H, .05, 80);
  return { R, sc, cam, sun, floor, W, H };
}

function pose(C, s) {
  C.g.rotation.y = s.ry || 0; C.spin.rotation.set(s.rx || 0, 0, s.rz || 0);
  const q = s.pose || {};
  C.armL.rotation.set(q.alx || 0, 0, q.alz || 0); C.armR.rotation.set(q.arx || 0, 0, q.arz || 0);
  C.legL.rotation.set(q.ll || 0, q.lly || 0, q.llz || 0); C.legR.rotation.set(q.lr || 0, q.lry || 0, q.lrz || 0);
  C.head.rotation.set(q.hx || 0, 0, q.hz || 0);
  C.setFace(s.face || 'neutral', s.open || 0);
}
const box = new THREE.Box3();
export function place(C, s) { C.g.position.set(s.x || 0, 0, s.z || 0); pose(C, s); C.g.updateMatrixWorld(true); box.setFromObject(C.inner); C.g.position.y = (s.lift || 0) - box.min.y; C.g.updateMatrixWorld(true); }
export function placeFree(C, s) { C.g.position.set(s.cx, s.cy - 1.0, s.cz || 0); pose(C, s); C.g.updateMatrixWorld(true); }
// position monde d'un point local d'un membre (bout de la main : (0,-.74,0), bout du pied : (0,-.74,0))
export const worldOf = (obj, x, y, z) => obj.localToWorld(new THREE.Vector3(x, y, z));
