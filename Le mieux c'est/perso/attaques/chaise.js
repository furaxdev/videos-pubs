// 57. Coup de chaise (catch) — la chaise levée au-dessus de la tête, puis écrasée sur le dos : elle vole en éclats.
import { g, d, ventre } from './_base.js';
import { tenir, makeChaise } from './_props.js';
export default {
  id: 'chaise', num: 57, nom: 'Coup de chaise', src: 'Catch (mème)', duree: 2.8, dist: 4.4,
  att: { keys: [g(0, { RS: [-30, 0, 20] }), g(.35, { Root: [-10, 0, 0], RS: [-200, 0, 4], LS: [-170, 0, -20], N: [-14, 0, 0], e: 'out' }), g(.62, { Root: [-14, 0, 0], RS: [-205, 0, 4], LS: [-175, 0, -20] }),
    g(.76, { Root: [22, 0, 0], P: [0, -.2, .5], RS: [-70, 0, 0], LS: [-60, 0, -20], N: [10, 0, 0], e: 'inq' }), g(1.6, { Root: [14, 0, 0], P: [0, -.2, .5], RS: [-60, 0, 0], LS: [-50, 0, -20] }), g(2.8, { P: [0, 0, .5] })] },
  cib: { keys: [d(0), d(.4, { Root: [30, 0, 0], N: [-20, 0, 0], RS: [-60, 0, 30], LS: [-60, 0, -30], P: [0, -.3, 0] }), d(.76, { Root: [30, 0, 0], P: [0, -.3, 0], e: 'snap' }), ...ventre(.8, { avance: .8, P0: [0, -.3, 0] })] },
  visage: u => u > .3 ? 'furious' : 'neutral',
  visageC: u => u > .78 ? 'dead' : u > .35 ? 'pain' : 'neutral',
  maj(u, ctx) { tenir(ctx.A, () => makeChaise(), 'chaise').visible = u < .78; },
  fx: [
    { t: .78, type: 'sparks', col: '#9a6a3a', n: 30, r: 3.4, dur: .7, p: [0, 3.4, 4.4] },
    { t: .78, type: 'dalles', n: 8, r: 2, w: .9, dur: 1.2, col: '#9a6a3a', p: [0, 2, 4.4] },
    { t: .78, type: 'dust', n: 16, r: 2.4, dur: .6, p: [0, 1, 4.4] },
    { t: .78, type: 'shake', amp: 1.3, dur: .35 },
  ],
  sons: [[.6, 'coup:souffle_long', -10], [.78, 'coup:bois', 0], [1.2, 'coup:chute', -6]],
  cam: [{ t: 0, d: 17, az: 1.15, h: 5, lh: 3.6, lf: 2.2, fov: 44 }, { t: 2.7, d: 17, az: 1.2, h: 5, lh: 2.2, lf: 2.8, fov: 44 }],
};
