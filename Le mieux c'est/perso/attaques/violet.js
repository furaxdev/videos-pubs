// 15. Violet / Hollow Purple (Jujutsu Kaisen) — bleu dans une main, rouge dans l'autre, elles fusionnent : sphère violette qui efface tout.
import { g, d, ko } from './_base.js';
const BL = '#4a7bff', RO = '#ff3b4e', VI = '#b060ff';
export default {
  id: 'violet', num: 15, nom: 'Violet (Hollow Purple)', src: 'Jujutsu Kaisen', duree: 3.7, dist: 10,
  att: { keys: [
    g(0),
    g(.3, { Root: [-4, 0, 0], N: [0, 0, 0], RS: [-90, 0, 72], LS: [-90, 0, -72], RH: [-8, 0, 8], LH: [8, 0, -8], e: 'out' }),
    g(1.35, { Root: [-4, 0, 0], RS: [-92, 0, 74], LS: [-92, 0, -74], RH: [-8, 0, 8], LH: [8, 0, -8] }),
    g(1.62, { Root: [4, 0, 0], P: [0, 0, .2], RS: [-92, 0, -4], LS: [-92, 0, 4], RH: [-14, 0, 8], LH: [10, 0, -8], e: 'inq' }),
    g(1.78, { Root: [-8, 0, 0], P: [0, 0, -.3], RS: [-96, 0, -4], LS: [-96, 0, 4], RH: [-14, 0, 8], LH: [10, 0, -8], e: 'outq' }),
    g(3.0, { Root: [-4, 0, 0], P: [0, 0, -.3], RS: [-90, 0, -4], LS: [-90, 0, 4], RH: [-14, 0, 8], LH: [10, 0, -8] }),
    g(3.7, { P: [0, 0, -.3] }),
  ] },
  cib: { keys: [d(0), d(1.0, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...ko(1.98, { recul: 15, haut: 3, vol: .85 })] },
  visage: u => u > .25 && u < 3.2 ? 'cool' : 'neutral',
  visageC: u => u > 2.9 ? 'dead' : u > 1.98 ? 'scream' : u > 1.0 ? 'shocked' : 'neutral',
  sombre: u => u > 1.5 && u < 2.6 ? Math.min((u - 1.5) / .15, (2.6 - u) / .4, 1) * .55 : 0,
  fx: [
    { t: .35, type: 'orb', col: BL, col2: '#bcd2ff', r: .75, dur: 1.05, p: [2.1, 4, .3] },
    { t: .35, type: 'orb', col: RO, col2: '#ffc0c8', r: .75, dur: 1.05, p: [-2.1, 4, .3] },
    { t: .4, type: 'implode', col: '#bcd2ff', n: 16, r: 3, dur: .9, p: [2.1, 4, .3] },
    { t: .4, type: 'implode', col: '#ffc0c8', n: 16, r: 3, dur: .9, p: [-2.1, 4, .3] },
    { t: 1.4, type: 'orb', col: BL, col2: '#bcd2ff', r: .75, dur: .26, p: [2.1, 4, .3], vers: [0, 4, 2.2] },
    { t: 1.4, type: 'orb', col: RO, col2: '#ffc0c8', r: .75, dur: .26, p: [-2.1, 4, .3], vers: [0, 4, 2.2] },
    { t: 1.66, type: 'flash', col: VI, a: .4, dur: .16 },
    { t: 1.7, type: 'orb', col: VI, col2: '#e6c8ff', r: 2.4, dur: .9, p: [0, 3.8, 2.6], vers: [0, 3.6, 26] },
    { t: 1.7, type: 'shake', amp: 1.8, dur: 1.0 },
    ...[0, 1, 2, 3].map(i => ({ t: 1.8 + i * .18, type: 'cracks', col: VI, n: 6, r: 3, dur: 1.2, p: [0, 0, 5 + i * 5] })),
    { t: 1.98, type: 'sphere', col: VI, r: 8, from: 1, dur: .5, op: .45, p: [0, 3.4, 10] },
    { t: 1.98, type: 'dalles', n: 16, r: 4.5, w: 2.4, dur: 1.4, p: [0, 0, 10] },
    { t: 1.98, type: 'dust', n: 26, r: 6, dur: .9, p: [0, .2, 10] },
    { t: 2.83, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 25] },
  ],
  sons: [[.35, 'magic', -14], [.4, 'static', -22], [1.3, 'meme:murasaki', -2], [1.66, 'boom', -3], [1.7, 'drop_bass', -5], [1.72, 'laser', -10], [1.98, 'hit', -5], [2.85, 'thud', -8]],
  cam: [{ t: 0, d: 20, az: .6, h: 4.5, lh: 4, fov: 46 }, { t: 1.4, d: 17, az: .5, h: 4.4, lh: 4, fov: 44 }, { t: 1.75, d: 25, az: 1.0, h: 6, lf: 7, lh: 3, fov: 52 }, { t: 3.5, d: 29, az: 1.15, h: 7, lf: 13, lh: 2.6, fov: 52 }],
};
