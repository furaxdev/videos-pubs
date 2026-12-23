// Moteur d'animation R6 pour le jeu Roblox.
// Les poses sont écrites avec les noms d'articulations Roblox R6, pour que la conversion en KeyframeSequence soit directe :
//   Root = RootJoint (HumanoidRootPart → Torso)   N = Neck (Torso → Head)
//   RS / LS = Right Shoulder / Left Shoulder      RH / LH = Right Hip / Left Hip
// Une clé : { t, pose… , e } où t est en secondes, e l'interpolation VERS cette clé.
// Angles en degrés, dans l'ordre X, Y, Z (comme CFrame.Angles(x, y, z) côté Roblox).
// Déplacement du corps : P: [droite, haut, avant] en studs (converti en mètres par S).

export const S = 0.4;                                   // 1 stud = 0,4 m dans la scène
const D = Math.PI / 180;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
const EASE = {
  lin: x => x,
  ease: x => x * x * (3 - 2 * x),
  out: x => 1 - Math.pow(1 - x, 3),
  outq: x => 1 - Math.pow(1 - x, 5),                    // très sec : fin de coup
  in: x => x * x * x,
  inq: x => Math.pow(x, 5),                             // charge lente puis départ fulgurant
  back: x => { const c = 2.2; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
  snap: x => (x < 1 ? 0 : 1),                           // pose tenue puis changement net
};
const JOINTS = ['N', 'RS', 'LS', 'RH', 'LH'];

// Pose de repos (tout à zéro) ; une clé n'a besoin que de ce qu'elle change.
const vide = () => ({ Root: [0, 0, 0], P: [0, 0, 0], N: [0, 0, 0], RS: [0, 0, 0], LS: [0, 0, 0], RH: [0, 0, 0], LH: [0, 0, 0] });

// Complète chaque clé avec la valeur de la clé précédente (ce qui n'est pas écrit ne bouge pas).
export function compile(clip) {
  const keys = []; let prev = vide();
  for (const k of clip.keys) {
    const c = { t: k.t, e: k.e || 'ease' };
    c.Root = k.Root || prev.Root; c.P = k.P || prev.P;
    for (const j of JOINTS) c[j] = k[j] || prev[j];
    keys.push(c); prev = c;
  }
  return Object.assign({}, clip, { keys });
}

// Valeur de la pose à l'instant t (en secondes depuis le début du clip).
export function poseAt(clip, t) {
  const K = clip.keys; if (!K.length) return vide();
  if (t <= K[0].t) return K[0];
  let i = K.length - 1;
  for (let j = 0; j < K.length - 1; j++) if (t >= K[j].t && t < K[j + 1].t) { i = j; break; }
  if (i >= K.length - 1) return K[K.length - 1];
  const a = K[i], b = K[i + 1], u = (EASE[b.e] || EASE.ease)(clamp((t - a.t) / Math.max(1e-4, b.t - a.t)));
  const o = { t };
  o.Root = a.Root.map((v, n) => lerp(v, b.Root[n], u));
  o.P = a.P.map((v, n) => lerp(v, b.P[n], u));
  for (const j of JOINTS) o[j] = a[j].map((v, n) => lerp(v, b[j][n], u));
  return o;
}

// Applique la pose au rig (perso/hero.js) : mêmes articulations qu'en R6.
export function applique(P, pose, base) {
  const b = base || { x: 0, y: 0, z: 0, ry: 0 };
  P.g.position.set(b.x + (pose.P[0] * Math.cos(b.ry) + pose.P[2] * Math.sin(b.ry)) * S, b.y + pose.P[1] * S, b.z + (-pose.P[0] * Math.sin(b.ry) + pose.P[2] * Math.cos(b.ry)) * S);
  P.g.rotation.y = b.ry + pose.Root[1] * D;
  P.spin.rotation.set(pose.Root[0] * D, 0, pose.Root[2] * D);
  P.head.rotation.set(pose.N[0] * D, pose.N[1] * D, pose.N[2] * D);
  P.armR.rotation.set(pose.RS[0] * D, pose.RS[1] * D, pose.RS[2] * D);
  P.armL.rotation.set(pose.LS[0] * D, pose.LS[1] * D, pose.LS[2] * D);
  P.legR.rotation.set(pose.RH[0] * D, pose.RH[1] * D, pose.RH[2] * D);
  P.legL.rotation.set(pose.LH[0] * D, pose.LH[1] * D, pose.LH[2] * D);
  P.g.updateMatrixWorld(true);
}

// Un clip = { id, nom, windup, duree, boucle, keys:[…], fx:[{t, …}] }
export const clip = (o) => compile(o);
