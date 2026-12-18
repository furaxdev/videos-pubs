// Couteau de combat (lançable) — style Roblox, à l'échelle des persos (≈ 0,8 m de long).
// Repère : lame vers +z, tranchant vers -y, plat de la lame face à ±x. Origine = milieu du manche (là où la main tient).
// W.pts : grip (main), pointe (bout de la lame), centre (centre de gravité : axe de rotation en vol).
// volCouteau(...) : trajectoire d'un lancer (position + orientation) réutilisable.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const rb = (w, h, d, r = .004) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .0005, h / 2 - .0005, d / 2 - .0005));
function add(p, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; }

export const ECHELLE_COUTEAU = 2.4;
export function makeCouteau(o = {}) {
  o = Object.assign({ lame: '#cfd5dc', fil: '#f2f5f8', manche: '#1e2125', garde: '#3a3f46', bague: '#7a6a4a' }, o);
  const steel = new THREE.MeshStandardMaterial({ color: o.lame, roughness: .28, metalness: .55, envMapIntensity: 1.4 });
  const edge = new THREE.MeshStandardMaterial({ color: o.fil, roughness: .12, metalness: 1 });
  const grip = new THREE.MeshStandardMaterial({ color: o.manche, roughness: .75 });
  const guard = new THREE.MeshStandardMaterial({ color: o.garde, roughness: .35, metalness: .7 });
  const ring = new THREE.MeshStandardMaterial({ color: o.bague, roughness: .4, metalness: .6 });
  const dark = new THREE.MeshStandardMaterial({ color: '#5c636b', roughness: .3, metalness: .8 });
  const W = { g: new THREE.Group() }, g = W.g;
  // --- lame : profil « clip point » extrudé (x du profil → z du couteau, y → y)
  const L = .2, z0 = .07, sh = new THREE.Shape();
  sh.moveTo(0, .013); sh.lineTo(.125, .013); sh.quadraticCurveTo(.16, .012, L, -.001);   // dos puis contre-tranchant vers la pointe
  sh.quadraticCurveTo(.165, -.02, .11, -.021); sh.lineTo(.012, -.021); sh.quadraticCurveTo(0, -.021, 0, -.01); sh.closePath();   // tranchant
  const bladeGeo = new THREE.ExtrudeGeometry(sh, { depth: .004, bevelEnabled: true, bevelThickness: .0022, bevelSize: .0018, bevelSegments: 2, curveSegments: 16 });
  bladeGeo.translate(0, 0, -.002);
  const blade = add(g, bladeGeo, steel, 0, 0, z0, 0, -Math.PI / 2, 0); blade.position.x = 0;   // rotation : x du profil → +z
  // fil brillant le long du tranchant + gorge (rainure) sur chaque face
  add(g, rb(.0095, .004, .1, .0015), edge, 0, -.0195, z0 + .06);
  [-1, 1].forEach(s => add(g, rb(.001, .005, .09, .0008), dark, s * .0042, .003, z0 + .06));
  // dents de scie sur le dos, près de la garde
  for (let i = 0; i < 5; i++) add(g, new THREE.ConeGeometry(.003, .006, 4), steel, 0, .0145, z0 + .02 + i * .014, -.5, 0, 0);
  // --- garde (croisillon) + bague
  add(g, rb(.026, .056, .012, .004), guard, 0, -.004, z0 - .003);
  add(g, rb(.03, .018, .016, .005), guard, 0, .026, z0 - .003);
  add(g, rb(.023, .03, .01, .003), ring, 0, -.002, z0 - .013);
  // --- manche : corps strié + pommeau
  add(g, rb(.024, .032, .11, .009), grip, 0, -.002, .005);
  for (let i = 0; i < 6; i++) add(g, rb(.026, .034, .005, .002), new THREE.MeshStandardMaterial({ color: '#2b2f35', roughness: .6 }), 0, -.002, -.038 + i * .017);
  add(g, rb(.028, .036, .016, .006), guard, 0, -.002, -.057);
  add(g, new THREE.TorusGeometry(.007, .0022, 6, 16), guard, 0, -.002, -.068, 0, Math.PI / 2, 0);   // anneau de dragonne
  g.scale.setScalar(ECHELLE_COUTEAU);
  W.pts = { grip: new THREE.Vector3(0, 0, 0), pointe: new THREE.Vector3(0, -.001, z0 + L), centre: new THREE.Vector3(0, 0, .055) };
  W.longueur = (L + z0 + .072) * ECHELLE_COUTEAU;
  W.bras = -.45;            // bras droit légèrement en avant, lame pointée devant
  W.vues = {                // caméras d'aperçu adaptées à une petite arme (arme.js)
    cote: [[2.7, .95, -.06], [0, .9, -.06], 30], q34: [[1.7, 1.55, 1.4], [0, .9, -.06], 30], dessus: [[.01, 3.0, -.06], [0, .9, -.06], 30],
    lunette: [[.75, 1.0, .55], [0, .9, .2], 30], arriere: [[.9, 1.25, -1.7], [0, .9, -.1], 30],
    tenu: [[3.0, 2.0, 3.8], [.3, 1.1, .4], 30], tenu_cote: [[4.2, 1.4, .7], [0, 1.0, .5], 30], tenu_vise: [[1.6, 1.3, 1.6], [.45, .95, .55], 30] };
  return W;
}

// Trajectoire d'un couteau lancé, du point de lâcher A (orientation qA) au point d'impact B.
//   u ∈ [0,1] (avancement du vol). La lame tourne autour de l'axe « axe » (perpendiculaire au vol) de façon à arriver
//   pointe la première dans la direction « dirFin ». Renvoie { pos, quat }.
const tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3();
export function volCouteau(u, A, qA, B, o = {}) {
  const fleche = o.fleche ?? .25, tours = o.tours ?? 2, axe = o.axe || new THREE.Vector3(0, 0, 1);
  const pos = new THREE.Vector3().lerpVectors(A, B, u); pos.y += fleche * 4 * u * (1 - u);
  // angle total : part de l'orientation de la lame au lâcher, finit alignée sur dirFin après « tours » tours complets
  const d0 = new THREE.Vector3(0, 0, 1).applyQuaternion(qA), dF = (o.dirFin || B.clone().sub(A)).clone().normalize();
  const proj = v => v.clone().sub(axe.clone().multiplyScalar(v.dot(axe))).normalize();
  const p0 = proj(d0), pF = proj(dF); let a = Math.atan2(tmpV.crossVectors(p0, pF).dot(axe), p0.dot(pF));
  if (a > 0) a -= 2 * Math.PI;                                  // toujours dans le même sens (vers l'avant)
  const total = a - 2 * Math.PI * tours;
  const quat = tmpQ.setFromAxisAngle(axe, total * u).clone().multiply(qA);
  return { pos, quat };
}
