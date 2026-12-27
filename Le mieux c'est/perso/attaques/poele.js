// 58. Coup de poêle — « BONG » en pleine figure : la cible reste raide une seconde… puis tombe comme une planche.
import { g, d } from './_base.js';
import { tenir, makePoele } from './_props.js';
export default {
  id: 'poele', num: 58, nom: 'Coup de poêle', src: 'Mème', duree: 3.0, dist: 4.2,
  att: { keys: [g(0, { RS: [-30, 0, 20] }), g(.35, { Root: [4, 40, 0], N: [0, -30, 0], RS: [-90, -70, 80], e: 'out' }), g(.6, { Root: [4, 44, 0], RS: [-90, -80, 80] }), g(.72, { Root: [8, -40, 0], P: [0, 0, .4], N: [0, 20, 0], RS: [-90, 50, 20], e: 'outq' }), g(1.6, { Root: [6, -36, 0], P: [0, 0, .4], RS: [-90, 50, 20] }), g(3.0, { P: [0, 0, .4], RS: [-30, 0, 20] })] },
  cib: { keys: [d(0), d(.72, { e: 'snap' }), d(.78, { N: [-10, 0, 0], RS: [-4, 0, 4], LS: [-4, 0, -4], Root: [0, -6, 0], e: 'outq' }), d(1.5, { N: [-10, 0, 0], RS: [-4, 0, 4], LS: [-4, 0, -4], Root: [0, -6, 0] }),
    { t: 2.05, Root: [-88, -6, 0], P: [0, -2.05, -.4], N: [-10, 0, 0], RS: [-4, 0, 4], LS: [-4, 0, -4], RH: [0, 0, 0], LH: [0, 0, 0], e: 'inq' }, { t: 2.15, Root: [-80, -6, 0], P: [0, -1.85, -.4], e: 'out' }, { t: 2.27, Root: [-88, -6, 0], P: [0, -2.05, -.4], e: 'ease' }] },
  visage: u => u > .3 ? 'angry' : 'neutral',
  visageC: u => u > .74 ? 'dead' : 'neutral',
  maj(u, ctx) { tenir(ctx.A, () => makePoele(), 'poele').visible = true; const { C } = ctx; if (u > .74 && u < 1.0) C.head.scale.set(1, 1, .55 + .45 * (u - .74) / .26); },
  fx: [{ t: .74, type: 'ring', col: '#ffffff', r: 3, from: .4, dur: .3, plat: false, ry: Math.PI / 2, p: [0, 4.6, 4] }, { t: .74, type: 'sparks', col: '#ffe9a0', n: 16, r: 2.2, dur: .35, p: [0, 4.6, 4] }, { t: .74, type: 'shake', amp: 1, dur: .3 }, { t: 2.05, type: 'dust', n: 14, r: 2.4, dur: .6, p: [0, .2, 4.8] }],
  sons: [[.62, 'coup:souffle', -8], [.74, 'coup:poele', 0], [2.06, 'coup:chute', -4], [2.15, 'meme:fahhh', -5]],
  cam: [{ t: 0, d: 16, az: .7, h: 4.8, lh: 4, lf: 2.1, fov: 42 }, { t: 2.9, d: 17, az: .75, h: 4.8, lh: 2.4, lf: 2.4, fov: 44 }],
};
