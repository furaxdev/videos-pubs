// 63. Double pistolets — un pistolet dans chaque main, il tire en alternance façon film d'action.
import { g, d, ko } from './_base.js';
import { tenir } from './_props.js';
import { makePistolet } from '../pistolet.js';
import { VISE2, MZ, MZL, tir } from './_armes.js';
const D = 9, T = [.7, .85, 1.0, 1.15, 1.3, 1.45];
const k = (t, o = {}) => g(t, Object.assign({}, VISE2, o));
export default {
  id: 'double-pistolets', num: 63, nom: 'Double pistolets', src: "Film d'action", duree: 2.8, dist: D,
  att: { keys: [g(0, { RS: [-20, 0, 20], LS: [-20, 0, -20] }), g(.3, { RS: [-150, 0, 30], LS: [-150, 0, -30], N: [-10, 0, 0], e: 'out' }), k(.6, { e: 'outq' }),
    ...T.map((t, i) => k(t, { RS: i % 2 ? [-90, 0, -8] : [-104, 0, -8], LS: i % 2 ? [-104, 0, 8] : [-90, 0, 8], e: 'snap' })), k(1.6), g(2.8, { RS: [-150, 0, 30], LS: [-150, 0, -30], N: [-10, 0, 0] })] },
  cib: { keys: [d(0), d(.5, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), d(1.48, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...ko(1.5, { recul: 4, haut: 1.4, vol: .6 })] },
  visage: u => u > .2 ? 'cool' : 'neutral',
  visageC: u => u > 1.8 ? 'dead' : u > .7 ? 'pain' : u > .5 ? 'scared' : 'neutral',
  maj(u, ctx) { tenir(ctx.A, () => makePistolet(), 'pistR', 'R').visible = true; tenir(ctx.A, () => makePistolet(), 'pistL', 'L').visible = true; const { C } = ctx; if (u > .7 && u < 1.5) C.spin.rotation.z += Math.sin(u * 60) * .05; },
  fx: T.flatMap((t, i) => tir(t, D, { mz: i % 2 ? MZL : MZ })),
  sons: [...T.map(t => [t, 'coup:tir', -3]), ...T.map(t => [t + .25, 'coup:douille', -16]), [2.1, 'coup:chute', -8]],
  cam: [{ t: 0, d: 20, az: 1.7, h: 4.6, lh: 4, lf: 1, fov: 40 }, { t: .65, d: 26, az: 1.05, h: 4.8, lh: 3.6, lf: 4, fov: 46 }, { t: 2.7, d: 27, az: 1.1, h: 5, lh: 2.6, lf: 5.5, fov: 46 }],
};
