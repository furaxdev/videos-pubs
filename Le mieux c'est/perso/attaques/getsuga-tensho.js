// 13. Getsuga Tenshō (Bleach) — sabre noir levé à deux mains, coup vers le bas : vague d'énergie rouge et noire.
import { g, d, ko } from './_base.js';
import { epee } from './_props.js';
const R2 = '#ff2a40';
export default {
  id: 'getsuga-tensho', num: 13, nom: 'Getsuga Tenshō', src: 'Bleach', duree: 2.9, dist: 10,
  att: { keys: [
    g(0, { RS: [-40, -22, 26] }),
    g(.3, { Root: [-10, 0, 0], N: [-10, 0, 0], RS: [-172, 0, 8], LS: [-160, 0, -24], RH: [-10, 0, 8], LH: [8, 0, -8], e: 'out' }),
    g(1.0, { Root: [-12, 0, 0], N: [-12, 0, 0], RS: [-176, 0, 8], LS: [-164, 0, -24], RH: [-10, 0, 8], LH: [8, 0, -8] }),
    g(1.2, { Root: [22, 0, 0], P: [0, -.25, .4], N: [10, 0, 0], RS: [-40, 0, 0], LS: [-50, 0, -14], RH: [-34, 0, 8], LH: [28, 0, -8], e: 'outq' }),
    g(2.2, { Root: [18, 0, 0], P: [0, -.2, .4], RS: [-40, 0, 0], LS: [-50, 0, -14], RH: [-34, 0, 8], LH: [28, 0, -8] }),
    g(2.9, { P: [0, 0, .4], RS: [-40, -22, 26] }),
  ] },
  cib: { keys: [d(0), d(1.2, { RS: [-60, -20, 40], LS: [-60, 20, -40] }), ...ko(1.6, { recul: 10, haut: 3, vol: .7 })] },
  visageC: u => u > 2.35 ? 'dizzy' : u > 1.6 ? 'pain' : u > 1.2 ? 'scared' : 'neutral',
  maj(u, { A }) { epee(A, { lame: '#16161c', garde: '#3a3a42', long: 4.4, nom: 'zangetsu' }).visible = u < 2.85; },
  fx: [
    { t: .3, type: 'aura', col: R2, n: 18, r: 1.4, h: 5.5, dur: .9, p: [0, .2, 0] },
    { t: 1.2, type: 'slash', col: R2, r: 11, dur: .5, ry: 0, a0: -1.34, grow: false, ep: .35, p: [0, 3.8, 1.5], vers: [0, 3.8, 12] },
    { t: 1.2, type: 'slash', col: '#ffffff', r: 9.5, dur: .5, ry: 0, a0: -1.34, grow: false, ep: .16, op: .7, p: [0, 3.8, 1.5], vers: [0, 3.8, 12] },
    { t: 1.2, type: 'cracks', col: R2, n: 8, r: 6, dur: .8, p: [0, 0, 3] },
    { t: 1.2, type: 'shake', amp: .9, dur: .3 },
    { t: 1.6, type: 'sparks', col: R2, n: 24, r: 4, dur: .45, p: [0, 3.6, 10] },
    { t: 1.6, type: 'shake', amp: 1.2, dur: .3 },
    { t: 2.3, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 20] },
  ],
  sons: [[.3, 'swish', -12], [.35, 'rise_tension', -14], [1.2, 'whoosh', -4], [1.22, 'laser', -10], [1.6, 'hit', -4], [1.62, 'slam', -8], [2.3, 'thud', -8]],
  cam: [{ t: 0, d: 20, az: .78, h: 5, lh: 4, fov: 46 }, { t: 1.2, d: 24, az: 1.0, h: 5.5, lf: 5, lh: 3.4, fov: 50 }, { t: 2.7, d: 26, az: 1.15, h: 6, lf: 10, lh: 2.6, fov: 50 }],
};
