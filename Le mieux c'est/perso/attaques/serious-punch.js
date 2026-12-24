// 20. Serious Punch (One Punch Man) — l'air blasé, « Maji Shiriizu… Maji Naguri », un seul coup : le ciel se fend, la cible part à l'horizon. FAHHH.
import { g, d, ko } from './_base.js';
export default {
  id: 'serious-punch', num: 20, nom: 'Serious Punch', src: 'One Punch Man', duree: 4.4, dist: 8,
  att: { keys: [
    g(0, { Root: [0, 0, 0], RS: [-8, 0, 8], LS: [-8, 0, -8], N: [0, 0, 0] }),
    g(1.6, { Root: [-4, 30, 0], P: [0, -.2, 0], N: [0, -24, 0], RS: [30, -30, 30], LS: [-40, 30, -30], RH: [-20, 0, 8], LH: [14, 0, -8], e: 'ease' }),
    g(2.95, { Root: [-6, 34, 0], P: [0, -.25, 0], N: [0, -26, 0], RS: [34, -30, 30], LS: [-42, 30, -30], RH: [-20, 0, 8], LH: [14, 0, -8] }),
    g(3.1, { Root: [14, -20, 0], P: [0, 0, 1], N: [0, 8, 0], RS: [-92, 0, 0], LS: [-20, 30, -30], RH: [-34, 0, 8], LH: [28, 0, -8], e: 'outq' }),
    g(4.4, { Root: [12, -18, 0], P: [0, 0, 1], RS: [-90, 0, 0], LS: [-20, 30, -30], RH: [-34, 0, 8], LH: [28, 0, -8] }),
  ] },
  cib: { keys: [d(0), d(1.0, { RS: [-30, 0, 20], LS: [-30, 0, -20], N: [-6, 0, 0] }), d(3.0, { RS: [-30, 0, 20], LS: [-30, 0, -20], N: [-6, 0, 0] }), ...ko(3.12, { recul: 34, haut: 9, vol: 1.0 })] },
  visage: u => u > 2.8 ? 'determined' : 'bored',
  visageC: u => u > 3.12 ? 'scream' : u > 1.0 ? 'laugh' : 'smirk',
  sombre: u => u > 3.08 && u < 3.8 ? Math.min((u - 3.08) / .05, (3.8 - u) / .4, 1) : 0,
  fx: [
    { t: 3.1, type: 'flash', col: '#ffffff', a: .6, dur: .2 },
    { t: 3.1, type: 'ring', col: '#ffffff', r: 30, from: 2, dur: .7, plat: false, ry: Math.PI / 2, p: [0, 4, 3] },
    { t: 3.1, type: 'ring', col: '#ffe9b0', r: 30, from: 2, dur: .8, p: [0, .06, 6] },
    { t: 3.1, type: 'sphere', col: '#ffffff', r: 18, from: 2, dur: .6, op: .35, p: [0, 3, 8] },
    { t: 3.1, type: 'dust', n: 60, r: 20, dur: 1.3, p: [0, .3, 10] },
    { t: 3.1, type: 'dalles', n: 26, r: 9, w: 3, dur: 1.2, p: [0, 0, 8] },
    { t: 3.1, type: 'cracks', col: '#ffffff', n: 16, r: 12, dur: 1.2, p: [0, 0, 6] },
    { t: 3.1, type: 'shake', amp: 3, dur: 1.0 },
  ],
  sons: [[.3, 'meme:serieux', -2], [3.1, 'boom', 0], [3.11, 'drop_bass', -2], [3.12, 'slam', -4], [3.15, 'whoosh', -4], [3.95, 'meme:fahhh', -3]],
  cam: [{ t: 0, d: 16, az: 2.2, h: 4.6, lf: 0, lh: 4.4, fov: 38 }, { t: 1.5, d: 19, az: .9, h: 4.6, lh: 3.6, lf: 4, fov: 46 }, { t: 2.9, d: 14, az: .75, h: 4.2, lh: 3.8, lf: 2, fov: 40 }, { t: 3.1, d: 30, az: 1.05, h: 9, lf: 12, lh: 3, fov: 56 }, { t: 3.4, d: 12, az: .3, h: 5, lf: 0, lh: 6, fov: 60 }, { t: 4.4, d: 12, az: .3, h: 5, lf: 0, lh: 7, fov: 60 }],
};
