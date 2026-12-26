// 46. Sparta kick (300) — « This is… SPARTA ! » : coup de pied de face, la cible tombe dans le trou.
import { g, d } from './_base.js';
import { trou } from './_props.js';
export default {
  id: 'sparta-kick', num: 46, nom: 'Sparta kick', src: 'Mème « 300 »', duree: 3.6, dist: 4.6,
  att: { keys: [g(0), g(.3, { Root: [-4, 0, 0], N: [-10, 0, 0], RS: [-40, -20, 40], LS: [-40, 20, -40] }), g(1.2, { Root: [-10, 0, 0], N: [-14, 0, 0], RS: [-30, -20, 50], LS: [-30, 20, -50], RH: [-30, 0, 4] }),
    g(1.5, { Root: [-14, 0, 0], RH: [-100, 0, 4], e: 'out' }), g(1.66, { Root: [-16, 0, 0], P: [0, .2, .5], RH: [-90, 0, 4], RS: [-20, -20, 50], LS: [-60, 20, -40], e: 'outq' }), g(2.4, { Root: [-14, 0, 0], P: [0, .2, .5], RH: [-88, 0, 4], RS: [-20, -20, 50], LS: [-60, 20, -40] }), g(2.9, { P: [0, 0, .5] }), g(3.6, { P: [0, 0, .5] })] },
  cib: { keys: [d(0), d(1.0, { RS: [-40, -20, 40], LS: [-40, 20, -40], N: [-10, 0, 0] }), d(1.66, { e: 'snap' }),
    d(1.9, { Root: [-40, 0, 0], P: [0, 1.2, -4], N: [40, 0, 0], RS: [-150, 0, 60], LS: [-150, 0, -60], RH: [-40, 0, 6], LH: [-10, 0, -6], e: 'outq' }),
    d(2.15, { Root: [-70, 0, 0], P: [0, .4, -6.6], N: [40, 0, 0], RS: [-170, 0, 60], LS: [-170, 0, -60], RH: [-30, 0, 6], LH: [-10, 0, -6] }),
    d(2.6, { Root: [-110, 0, 0], P: [0, -16, -7.4], N: [40, 0, 0], RS: [-170, 0, 60], LS: [-170, 0, -60], RH: [-30, 0, 6], LH: [-10, 0, -6], e: 'inq' }), d(3.6, { Root: [-110, 0, 0], P: [0, -16, -7.4] })] },
  visage: u => u > 1.2 ? 'furious' : u > .3 ? 'angry' : 'neutral',
  visageC: u => u > 1.66 ? 'scream' : u > 1.0 ? 'confused' : 'neutral',
  maj(u, ctx) { const T = trou(ctx), w = ctx.local([0, 0, 12], { x: 0, y: 0, z: 0 }); T.g.position.set(w[0] * ctx.S, 0, w[2] * ctx.S); T.g.visible = true; },
  fx: [
    { t: 1.66, type: 'sparks', col: '#ffffff', n: 16, r: 2.2, dur: .3, p: [0, 2.8, 4.2] },
    { t: 1.66, type: 'ring', col: '#ffffff', r: 2.8, from: .4, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 2.8, 4.2] },
    { t: 1.66, type: 'shake', amp: 1, dur: .3 },
    { t: 2.3, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .3, 12] },
  ],
  sons: [[.3, 'meme:sparta_seul', -1], [1.64, 'coup:souffle', -10], [1.66, 'coup:pied', -1], [1.67, 'coup:poing_fort', -6], [2.2, 'coup:souffle_long', -10]],
  cam: [{ t: 0, d: 17, az: 1.0, h: 4.6, lh: 3.6, lf: 2.2, fov: 44 }, { t: 1.4, d: 15, az: .9, h: 4.6, lh: 3.8, lf: 1.6, fov: 42 }, { t: 1.66, d: 24, az: 1.25, h: 7, lh: 1.6, lf: 8, fov: 50 }, { t: 3.5, d: 24, az: 1.3, h: 9, lh: .4, lf: 10, fov: 50 }],
};
