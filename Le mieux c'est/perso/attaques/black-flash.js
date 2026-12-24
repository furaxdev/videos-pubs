// 16. Black Flash (Jujutsu Kaisen) — un coup de poing, et à l'impact : éclair noir et rouge.
import { g, d, ko } from './_base.js';
const R2 = '#ff1a3a';
export default {
  id: 'black-flash', num: 16, nom: 'Black Flash', src: 'Jujutsu Kaisen', duree: 2.4, dist: 6,
  att: { keys: [
    g(0),
    g(.3, { Root: [-6, 30, 0], P: [0, -.3, 0], N: [0, -20, 0], RS: [30, -30, 30], LS: [-50, 30, -30], RH: [-20, 0, 8], LH: [14, 0, -8], e: 'in' }),
    g(.52, { Root: [14, -22, 0], P: [0, 0, 1.4], N: [0, 8, 0], RS: [-92, 0, 0], LS: [-20, 30, -30], RH: [-34, 0, 8], LH: [28, 0, -8], e: 'outq' }),
    g(1.3, { Root: [12, -18, 0], P: [0, 0, 1.4], RS: [-88, 0, 0], LS: [-20, 30, -30], RH: [-34, 0, 8], LH: [28, 0, -8] }),
    g(2.4, { P: [0, 0, 1.4] }),
  ] },
  cib: { keys: [d(0), ...ko(.55, { recul: 9, haut: 3, vol: .65 })] },
  visageC: u => u > 1.3 ? 'dizzy' : u > .55 ? 'pain' : 'neutral',
  fx: [
    { t: .52, type: 'flash', col: '#000000', a: .65, dur: .09 },
    { t: .6, type: 'flash', col: R2, a: .2, dur: .1 },
    { t: .52, type: 'bolts', col: R2, n: 36, r: 3.6, dur: .5, p: [0, 3.6, 5.5] },
    { t: .52, type: 'bolts', col: '#ffffff', n: 14, r: 2.4, dur: .3, p: [0, 3.6, 5.5] },
    { t: .52, type: 'ring', col: R2, r: 6, from: .6, dur: .3, plat: false, ry: Math.PI / 2, p: [0, 3.6, 5.5] },
    { t: .52, type: 'shake', amp: 1.6, dur: .35 },
    { t: 1.2, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 15] },
  ],
  sons: [[.3, 'swish', -10], [.52, 'hit', -3], [.53, 'crack', -6], [.54, 'static', -8], [1.22, 'thud', -8]],
  cam: [{ t: 0, d: 18, az: .85, h: 4.5, lh: 3.2, fov: 44 }, { t: .5, d: 15, az: .95, h: 4, lh: 3.4, lf: 4, fov: 40 }, { t: .62, d: 20, az: 1.1, h: 5, lf: 6, lh: 3, fov: 48 }, { t: 2.2, d: 22, az: 1.15, h: 5, lf: 9, lh: 2.6, fov: 50 }],
};
