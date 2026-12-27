// 66. Fusil d'assaut (AK-47) — à deux mains, trois rafales courtes, la cible recule à chaque rafale puis tombe.
import { g, d, ko, encaisse } from './_base.js';
import { tenir } from './_props.js';
import { makePompe } from '../pompe.js';
import { tir } from './_armes.js';
const D = 11, MZ = [.9, 4.0, 4.2], RAF = [.6, 1.1, 1.6], T = RAF.flatMap(t => [t, t + .07, t + .14]);
const V = { Root: [0, -14, 0], N: [0, 14, 0], RS: [-90, 0, -6], LS: [-84, 0, 34] };
export default {
  id: 'ak47', num: 66, nom: "Fusil d'assaut", src: 'Armes', duree: 3.0, dist: D,
  att: { keys: [g(0, { RS: [-40, 0, 10], LS: [-50, 0, 30] }), g(.4, Object.assign({ e: 'out' }, V)), ...T.map((t, i) => g(t, Object.assign({}, V, { RS: [-90 - (i % 3) * 4, 0, -6], P: [0, 0, -.1 * (i % 3)], e: 'snap' }))), g(1.9, V), g(3.0, { RS: [-40, 0, 10], LS: [-50, 0, 30] })] },
  cib: { keys: [d(0), d(.5, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...encaisse(.62, { recul: .8, dur: .3 }), ...encaisse(1.12, { recul: .8, dur: .3, P0: [0, 0, -.8] }), ...ko(1.62, { recul: 5, haut: 1.4, vol: .6, P0: [0, 0, -1.6] })] },
  visage: u => u > .3 ? 'furious' : 'neutral',
  visageC: u => u > 2.0 ? 'dead' : u > .6 ? 'pain' : u > .5 ? 'scared' : 'neutral',
  maj(u, ctx) { const h = tenir(ctx.A, (() => { const W = makePompe({ bois: '#7a4a24', metal: '#24262a' }); return W; }), 'ak'); h.visible = true; },
  fx: T.flatMap(t => tir(t, D, { mz: MZ, impact: [0, 3.4] })),
  sons: [...T.map(t => [t, 'coup:tir', -4]), ...RAF.map(t => [t + .35, 'coup:douille', -14]), [2.27, 'coup:chute', -8]],
  cam: [{ t: 0, d: 24, az: 1.05, h: 4.6, lh: 3.6, lf: 4, fov: 44 }, { t: 2.9, d: 29, az: 1.1, h: 5, lh: 2.6, lf: 7, fov: 48 }],
};
