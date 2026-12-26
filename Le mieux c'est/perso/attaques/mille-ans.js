// 47. Mille ans de souffrance (Naruto) — il se faufile derrière, mains jointes doigts tendus… et pique les fesses. La cible décolle dans le ciel. FAHHH.
import { g, d } from './_base.js';
const SIGNE = { RS: [-60, 0, -42], LS: [-60, 0, 42], RH: [-60, 0, 8], LH: [-60, 0, -8] };
export default {
  id: 'mille-ans', num: 47, nom: 'Mille ans de souffrance', src: 'Naruto (mème)', duree: 3.6, dist: 5,
  att: { keys: [g(0), g(.25, { P: [-1.6, 0, 2.5], Root: [0, 90, 0] }), g(.5, { P: [0, -1.2, 6.6], Root: [20, 180, 0], N: [-20, 0, 0], ...SIGNE, e: 'out' }),
    g(1.3, Object.assign({ P: [0, -1.2, 6.6], Root: [20, 180, 0], N: [-20, 0, 0] }, SIGNE)), g(1.42, Object.assign({ P: [0, -1.0, 6.1], Root: [30, 180, 0], N: [-10, 0, 0] }, SIGNE, { RS: [-90, 0, -30], LS: [-90, 0, 30], e: 'outq' })),
    g(2.8, Object.assign({ P: [0, -1.0, 6.1], Root: [30, 180, 0], N: [-50, 0, 0] }, SIGNE, { RS: [-90, 0, -30], LS: [-90, 0, 30] })), g(3.6, { P: [0, 0, 6.1], Root: [0, 180, 0], N: [-50, 0, 0] })] },
  cib: { keys: [d(0), d(.3, { N: [0, 40, 0] }), d(.6, { N: [0, 0, 0] }), d(1.4, { e: 'snap' }),
    d(1.5, { P: [0, 1.6, .6], Root: [10, 0, 0], N: [-30, 0, 0], RS: [-170, 0, 40], LS: [-170, 0, -40], RH: [-30, 0, 6], LH: [-30, 0, -6], e: 'outq' }),
    d(2.6, { P: [0, 34, 2.4], Root: [30, 120, 0], N: [-30, 0, 0], RS: [-170, 0, 40], LS: [-170, 0, -40], RH: [-30, 0, 6], LH: [-30, 0, -6], e: 'in' }), d(3.6, { P: [0, 60, 3], Root: [30, 300, 0] })] },
  visage: u => u > 1.4 ? 'evil' : u > .4 ? 'smirk' : 'neutral',
  visageC: u => u > 1.4 ? 'scream' : 'neutral',
  fx: [
    { t: .25, type: 'ghosts', n: 4, dur: .25 },
    { t: 1.42, type: 'sparks', col: '#ffffff', n: 12, r: 1.6, dur: .3, p: [0, 2.4, 5.4] },
    { t: 1.42, type: 'flash', col: '#ffffff', a: .25, dur: .1 },
    { t: 1.45, type: 'dust', n: 16, r: 2.4, dur: .6, p: [0, .2, 5] },
    { t: 1.45, type: 'shake', amp: .8, dur: .25 },
  ],
  sons: [[.25, 'coup:souffle', -12], [.5, 'coup:pas', -12], [1.42, 'coup:claque', -2], [1.5, 'meme:fahhh', -2], [1.55, 'coup:souffle_long', -6]],
  cam: [{ t: 0, d: 19, az: 1.2, h: 4.4, lh: 3, lf: 3.5, fov: 46 }, { t: 1.4, d: 17, az: 1.3, h: 3, lh: 3, lf: 5.4, fov: 46 }, { t: 2.0, d: 20, az: 1.3, h: 2, lh: 12, lf: 5.4, fov: 56 }, { t: 3.5, d: 20, az: 1.3, h: 2, lh: 22, lf: 5.4, fov: 60 }],
};
