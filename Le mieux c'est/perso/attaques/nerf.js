// 69. Pistolet Nerf — la fléchette en mousse colle au front… et la cible s'effondre quand même, comme dans un film. FAHHH.
import { g, d, ko } from './_base.js';
import { tenir, objet, fabFlechette } from './_props.js';
import { makePistolet } from '../pistolet.js';
import { vise, recul, MZ } from './_armes.js';
const D = 8;
export default {
  id: 'nerf', num: 69, nom: 'Pistolet Nerf', src: 'Jouet', duree: 3.4, dist: D,
  att: { keys: [g(0, { RS: [-20, 0, 20] }), vise(.4, { e: 'out' }), ...recul(.7), vise(2.0), g(3.4, { RS: [-20, 0, 20] })] },
  cib: { keys: [d(0), d(.5, { N: [0, 0, 0] }), d(1.35, { N: [-14, 0, 0] }), d(2.0, { N: [-30, 0, 0], RS: [-150, 0, 20], LS: [-10, 0, -10] }),
    d(2.3, { Root: [10, 0, 10], RS: [-170, 0, 40], LS: [-170, 0, -40], N: [20, 0, 0] }), ...ko(2.45, { recul: 1, haut: .5, vol: .55, tour: 30 })] },
  visage: u => u > .7 ? 'proud' : 'neutral',
  visageC: u => u > 2.3 ? 'dead' : u > 1.95 ? 'scream' : u > 1.3 ? 'bored' : 'neutral',
  maj(u, ctx) {
    tenir(ctx.A, (() => { const W = makePistolet({ cadre: '#ff7a1a', culasse: '#2f5bff', metal: '#ffd21f', accent: '#ffffff' }); W.g.scale.setScalar(2.7); return W; }), 'nerf').visible = true;
    const F = objet(ctx, 'flechette', fabFlechette), { S, local, C } = ctx; F.g.visible = u > .7 && u < 3.3; F.g.scale.setScalar(2.2);
    if (u < 1.32) { const k = Math.max(0, (u - .7) / .62); const w = local([MZ[0] * (1 - k), MZ[1] + .7 * k + .5 * Math.sin(Math.PI * k), MZ[2] + (D - .6 - MZ[2]) * k], { x: 0, y: 0, z: 0 }); F.g.position.set(w[0] * S, w[1] * S, w[2] * S); F.g.rotation.set(0, 0, 0); }
    else { C.head.add(F.g); F.g.position.set(0, .05, .27); F.g.rotation.set(0, Math.PI / 2, 0); F.g.scale.setScalar(2.2 / (C.g.scale.x || 1)); }
  },
  fin(ctx) { const F = ctx.__flechette; if (F) { ctx.sc.add(F.g); F.g.visible = false; } },
  fx: [{ t: 2.95, type: 'dust', n: 10, r: 2, dur: .5, p: [0, .2, D + 1] }],
  sons: [[.7, 'coup:nerf', -2], [1.32, 'coup:ventouse', -2], [1.9, 'coup:souffle', -16], [2.4, 'meme:fahhh', -2], [2.98, 'coup:chute', -8]],
  cam: [{ t: 0, d: 22, az: 1.05, h: 4.6, lh: 4, lf: 3, fov: 42 }, { t: 1.3, d: 12, az: 1.0, h: 4.8, lh: 4.6, lf: 6, fov: 40 }, { t: 2.3, d: 23, az: 1.15, h: 4.8, lh: 3, lf: 5, fov: 46 }],
};
