// 44. Plaquage de rugby — il ceinture la cible à la taille, la soulève et l'emporte, puis l'écrase au sol en tombant dessus.
import { g, d } from './_base.js';
export default {
  id: 'plaquage-rugby', num: 44, nom: 'Plaquage de rugby', src: 'Rugby', duree: 2.8, dist: 8,
  att: { keys: [g(0), g(.25, { Root: [30, 0, 0], P: [0, -.5, 1.4], RH: [-40, 0, 4], LH: [30, 0, -4] }), g(.45, { Root: [36, 0, 0], P: [0, -.6, 3.2], RH: [30, 0, 4], LH: [-40, 0, -4] }), g(.62, { Root: [40, 0, 0], P: [0, -.7, 5.4], RS: [-90, 30, -50], LS: [-90, -30, 50], RH: [-40, 0, 4], LH: [30, 0, -4] }),
    g(.85, { Root: [30, 0, 0], P: [0, -.4, 6.8], N: [-20, 0, 0], RS: [-90, 30, -50], LS: [-90, -30, 50], RH: [30, 0, 4], LH: [-40, 0, -4] }),
    g(1.15, { Root: [86, 0, 0], P: [0, -1.2, 9.0], N: [-30, 0, 0], RS: [-100, 30, -50], LS: [-100, -30, 50], RH: [10, 0, 4], LH: [10, 0, -4], e: 'in' }), g(1.27, { Root: [80, 0, 0], P: [0, -1.05, 9.1], e: 'out' }), g(2.8, { Root: [86, 0, 0], P: [0, -1.2, 9.2], N: [-30, 0, 0], RS: [-100, 30, -50], LS: [-100, -30, 50], RH: [10, 0, 4], LH: [10, 0, -4] })] },
  cib: { keys: [d(0), d(.45, { RS: [-40, -20, 40], LS: [-40, 20, -40], N: [-10, 0, 0] }), d(.64, { e: 'snap' }),
    d(.85, { Root: [40, 0, 0], P: [0, 1.4, -1.0], N: [-10, 0, 0], RS: [-120, 0, 60], LS: [-120, 0, -60], RH: [30, 0, 6], LH: [-20, 0, -6], e: 'outq' }),
    d(1.15, { Root: [-86, 0, 0], P: [0, -1.9, -2.4], N: [30, 0, 0], RS: [-170, 0, 50], LS: [-170, 0, -50], RH: [-20, 0, 8], LH: [-10, 0, -8], e: 'in' }), d(1.27, { Root: [-80, 0, 0], P: [0, -1.7, -2.5], e: 'out' }), d(2.8, { Root: [-86, 0, 0], P: [0, -2.05, -2.6], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [-6, 0, 8], LH: [-6, 0, -8] })] },
  visageC: u => u > 1.15 ? 'dead' : u > .45 ? 'scared' : 'neutral',
  visage: u => u > .1 ? 'furious' : 'neutral',
  fx: [
    { t: .64, type: 'sparks', col: '#ffffff', n: 12, r: 1.8, dur: .3, p: [0, 2.6, 7.4] },
    { t: .64, type: 'shake', amp: .8, dur: .25 },
    { t: 1.15, type: 'dust', n: 26, r: 3.4, dur: .7, p: [0, .2, 10] },
    { t: 1.15, type: 'shake', amp: 1.3, dur: .35 },
  ],
  sons: [[.25, 'coup:pas', -10], [.45, 'coup:pas', -9], [.62, 'coup:pas', -8], [.64, 'coup:poing_fort', -3], [1.15, 'coup:slam', 0], [1.27, 'coup:chute', -10]],
  cam: [{ t: 0, d: 22, az: 1.15, h: 4.6, lh: 2.6, lf: 4.5, fov: 46 }, { t: 2.7, d: 22, az: 1.2, h: 5, lh: 1.4, lf: 8.5, fov: 46 }],
};
