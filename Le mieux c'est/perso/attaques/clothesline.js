// 40. Clothesline (catch) — il court bras tendu sur le côté, le bras prend la cible à la gorge : elle fait un salto arrière et tombe à plat. FAHHH.
import { g, d } from './_base.js';
export default {
  id: 'clothesline', num: 40, nom: 'Clothesline', src: 'Catch', duree: 2.8, dist: 9,
  att: { keys: [g(0), g(.25, { P: [0, 0, 1.2], RS: [-90, 60, 50], RH: [-40, 0, 4], LH: [30, 0, -4] }), g(.45, { P: [0, 0, 3.4], RS: [-90, 60, 60], RH: [30, 0, 4], LH: [-40, 0, -4] }), g(.65, { P: [0, 0, 5.6], RS: [-90, 50, 60], RH: [-40, 0, 4], LH: [30, 0, -4] }),
    g(.85, { P: [0, 0, 8.6], Root: [6, 0, 0], RS: [-90, 20, 70], RH: [30, 0, 4], LH: [-40, 0, -4] }), g(1.1, { P: [0, 0, 10.6], Root: [0, -30, 0], N: [0, 40, 0], RS: [-80, 0, 60] }), g(2.8, { P: [0, 0, 10.6], Root: [0, -150, 0], N: [0, 30, 0], RS: [-150, 0, 30], LS: [-150, 0, -30] })] },
  cib: { keys: [d(0), d(.5, { RS: [-40, -20, 40], LS: [-40, 20, -40], N: [-10, 0, 0] }), d(.8, { e: 'snap' }),
    d(.95, { Root: [-120, 0, 0], P: [0, 2.6, -.6], N: [40, 0, 0], RS: [-170, 0, 60], LS: [-170, 0, -60], RH: [-40, 0, 6], LH: [-20, 0, -6], e: 'outq' }),
    d(1.15, { Root: [-250, 0, 0], P: [0, 2.4, -1.2], N: [30, 0, 0], RS: [-170, 0, 60], LS: [-170, 0, -60], RH: [-60, 0, 6], LH: [-40, 0, -6] }),
    d(1.3, { Root: [-326, 0, 0], P: [0, -1.4, -1.6], N: [10, 0, 0], RS: [-170, 0, 40], LS: [-170, 0, -40], RH: [-20, 0, 8], LH: [-10, 0, -8], e: 'in' }),
    d(1.38, { Root: [-446, 0, 0], P: [0, -1.9, -1.8], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [-6, 0, 8], LH: [-6, 0, -8], e: 'in' }),
    d(1.5, { Root: [-440, 0, 0], P: [0, -1.75, -1.85], e: 'out' }), d(2.8, { Root: [-446, 0, 0], P: [0, -2.05, -1.9], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [-6, 0, 8], LH: [-6, 0, -8] })] },
  visageC: u => u > .8 ? 'dead' : u > .5 ? 'scared' : 'neutral',
  visage: u => u > 1.1 ? 'proud' : u > .1 ? 'determined' : 'neutral',
  fx: [
    { t: .8, type: 'sparks', col: '#ffffff', n: 16, r: 2.2, dur: .3, p: [0, 4.4, 8.6] },
    { t: .8, type: 'shake', amp: 1.1, dur: .3 },
    { t: 1.38, type: 'dust', n: 22, r: 3.2, dur: .6, p: [0, .2, 10.8] },
    { t: 1.38, type: 'shake', amp: 1.2, dur: .3 },
  ],
  sons: [[.25, 'coup:pas', -10], [.45, 'coup:pas', -9], [.65, 'coup:pas', -8], [.8, 'coup:claque', -2], [.81, 'coup:poing_fort', -6], [.9, 'coup:souffle_long', -12], [1.38, 'coup:slam', -1], [1.45, 'meme:fahhh', -4]],
  cam: [{ t: 0, d: 23, az: 1.1, h: 4.6, lh: 2.8, lf: 4.5, fov: 46 }, { t: 2.7, d: 22, az: 1.2, h: 5, lh: 1.8, lf: 8.5, fov: 48 }],
};
