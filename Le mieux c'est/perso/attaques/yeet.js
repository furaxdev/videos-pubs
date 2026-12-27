// 55. Yeet (mème) — il attrape la cible, la soulève au-dessus de sa tête… « YEET ! » : envoyée dans le ciel.
import { g, d } from './_base.js';
export default {
  id: 'yeet', num: 55, nom: 'Yeet', src: 'Mème', duree: 3.4, dist: 3.4,
  att: { keys: [g(0), g(.3, { P: [0, 0, .4], Root: [20, 0, 0], RS: [-80, 0, 10], LS: [-80, 0, -10], e: 'out' }), g(.85, { P: [0, 0, .4], Root: [-6, 0, 0], RS: [-175, 0, 10], LS: [-175, 0, -10], N: [-20, 0, 0], e: 'ease' }),
    g(1.2, { P: [0, 0, .4], Root: [-20, 0, 0], RS: [-190, 0, 10], LS: [-190, 0, -10], N: [-24, 0, 0] }), g(1.35, { P: [0, 0, .8], Root: [24, 0, 0], RS: [-100, 0, 10], LS: [-100, 0, -10], N: [-30, 0, 0], e: 'outq' }), g(3.4, { P: [0, 0, .8], Root: [6, 0, 0], N: [-40, 0, 0] })] },
  cib: { keys: [d(0), d(.3, { RS: [-40, -20, 40], LS: [-40, 20, -40] }),
    d(.85, { Root: [-90, 0, 0], P: [0, 4.6, 2.6], N: [20, 0, 0], RS: [-150, 0, 60], LS: [-150, 0, -60], RH: [-20, 0, 6], LH: [-30, 0, -6], e: 'ease' }),
    d(1.2, { Root: [-95, 0, 0], P: [0, 4.8, 3.2], N: [20, 0, 0], RS: [-170, 0, 60], LS: [-170, 0, -60], RH: [-20, 0, 6], LH: [-30, 0, -6] }),
    d(2.4, { Root: [-500, 0, 0], P: [0, 30, -20], N: [20, 0, 0], RS: [-170, 0, 60], LS: [-170, 0, -60], RH: [-20, 0, 6], LH: [-30, 0, -6], e: 'out' }), d(3.4, { Root: [-800, 0, 0], P: [0, 44, -34] })] },
  visage: u => u > 1.3 ? 'laugh' : u > .25 ? 'determined' : 'neutral',
  visageC: u => u > .4 ? 'scream' : 'neutral',
  fx: [{ t: 1.35, type: 'dust', n: 14, r: 2.4, dur: .6, p: [0, .2, 1] }, { t: 1.35, type: 'shake', amp: .7, dur: .25 }, { t: 1.35, type: 'ghosts', src: 'C', n: 6, dur: .4 }],
  sons: [[.3, 'coup:poing', -10], [.8, 'coup:souffle_long', -14], [1.3, 'meme:yeet', 0], [1.36, 'coup:souffle_long', -6]],
  cam: [{ t: 0, d: 17, az: 1.15, h: 4.6, lh: 3.6, lf: 1.7, fov: 44 }, { t: 1.2, d: 19, az: 1.2, h: 4, lh: 6, lf: 1.7, fov: 50 }, { t: 3.3, d: 22, az: 1.2, h: 2, lh: 18, lf: -6, fov: 60 }],
};
