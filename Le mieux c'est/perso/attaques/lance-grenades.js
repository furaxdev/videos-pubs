// 70. Lance-grenades — « bloup » : la grenade fait une cloche… et l'explosion envoie la cible au loin.
import { g, d, ko } from './_base.js';
import { tenir, objet, fabGrenade } from './_props.js';
import { makePompe } from '../pompe.js';
const D = 12, MZ = [.9, 4.2, 4.2];
const V = { Root: [0, -14, 0], N: [0, 14, 0], RS: [-104, 0, -6], LS: [-98, 0, 34] };
export default {
  id: 'lance-grenades', num: 70, nom: 'Lance-grenades', src: 'Armes', duree: 3.2, dist: D,
  att: { keys: [g(0, { RS: [-40, 0, 10], LS: [-50, 0, 30] }), g(.4, Object.assign({ e: 'out' }, V)), g(.7, V), g(.72, Object.assign({}, V, { e: 'snap' })), g(.82, Object.assign({}, V, { RS: [-120, 0, -6], LS: [-112, 0, 34], P: [0, 0, -.3], e: 'outq' })), g(1.4, Object.assign({}, V, { P: [0, 0, -.3] })), g(3.2, { RS: [-40, 0, 10], LS: [-50, 0, 30], P: [0, 0, -.3] })] },
  cib: { keys: [d(0), d(.9, { N: [-30, 0, 0] }), d(1.3, { RS: [-150, 0, 40], LS: [-150, 0, -40], N: [-10, 0, 0] }), ...ko(1.5, { recul: 14, haut: 6, vol: 1.0, tour: 540 })] },
  visage: u => u > 1.5 ? 'laugh' : u > .3 ? 'determined' : 'neutral',
  visageC: u => u > 2.5 ? 'dead' : u > 1.5 ? 'scream' : u > .9 ? 'scared' : 'neutral',
  maj(u, ctx) {
    tenir(ctx.A, (() => { const W = makePompe({ bois: '#3f5a2a', metal: '#2a2c30' }); W.g.scale.setScalar(1.05); return W; }), 'lg').visible = true;
    const G = objet(ctx, 'grenade', fabGrenade), { S, local } = ctx; G.g.visible = u > .72 && u < 1.5; G.g.scale.setScalar(2);
    if (G.g.visible) { const k = (u - .72) / .78; const w = local([MZ[0] * (1 - k), MZ[1] + (2 - MZ[1]) * k + 4.5 * Math.sin(Math.PI * k), MZ[2] + (D - MZ[2]) * k], { x: 0, y: 0, z: 0 }); G.g.position.set(w[0] * S, w[1] * S, w[2] * S); G.g.rotation.set(u * 12, u * 7, 0); }
  },
  fx: [
    { t: .72, type: 'dust', n: 8, r: 1.2, dur: .4, p: MZ },
    { t: 1.5, type: 'flash', col: '#fff0c0', a: .4, dur: .14 },
    { t: 1.5, type: 'sphere', col: '#ff8a2a', r: 7, from: 1, dur: .5, op: .55, p: [0, 2, D] },
    { t: 1.5, type: 'swarm', col: '#ffb040', n: 30, r: 4, dur: .6, p: [0, 2, D] },
    { t: 1.5, type: 'dust', n: 40, r: 7, dur: 1.2, col: '#6a6a6a', p: [0, .5, D] },
    { t: 1.5, type: 'dalles', n: 14, r: 4, w: 2, dur: 1.3, p: [0, 0, D] },
    { t: 1.5, type: 'cracks', col: '#2a2a2a', n: 8, r: 3.4, dur: 1.6, p: [0, 0, D] },
    { t: 1.5, type: 'shake', amp: 2, dur: .55 },
  ],
  sons: [[.72, 'coup:nerf', 0], [.74, 'coup:tir_petit', -8], [1.0, 'coup:souffle', -16], [1.5, 'boom', 0], [1.51, 'coup:tir_lourd', -4], [2.55, 'coup:chute', -8]],
  cam: [{ t: 0, d: 25, az: 1.05, h: 4.6, lh: 3.8, lf: 4, fov: 46 }, { t: 1.4, d: 31, az: 1.1, h: 6, lh: 3.4, lf: 9, fov: 52 }, { t: 3.1, d: 35, az: 1.2, h: 7, lh: 2.6, lf: 14, fov: 52 }],
};
