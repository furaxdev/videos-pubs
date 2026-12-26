// 49. Falcon Punch (Smash Bros) — « Falcon… » il arme en se tournant, le poing prend feu… « PUNCH ! ». Vrai son.
import { g, d, ko } from './_base.js';
const F = '#ff7a1a', F2 = '#ffd25a';
export default {
  id: 'falcon-punch', num: 49, nom: 'Falcon Punch', src: 'Super Smash Bros (mème)', duree: 3.2, dist: 6,
  att: { keys: [g(0), g(.35, { Root: [-4, 90, 0], P: [0, -.2, -.4], N: [0, -80, 0], RS: [30, -40, 30], LS: [-90, 0, -30], RH: [-30, 0, 8], LH: [20, 0, -8], e: 'out' }),
    g(.95, { Root: [-6, 100, 0], P: [0, -.3, -.5], N: [0, -86, 0], RS: [40, -40, 30], LS: [-94, 0, -30], RH: [-30, 0, 8], LH: [20, 0, -8] }),
    g(1.12, { Root: [16, -26, 0], P: [0, 0, 2.6], N: [0, 10, 0], RS: [-94, 0, 0], LS: [-20, 30, -30], RH: [-40, 0, 8], LH: [30, 0, -8], e: 'outq' }), g(2.2, { P: [0, 0, 2.6], Root: [12, -20, 0], RS: [-90, 0, 0], LS: [-20, 30, -30], RH: [-40, 0, 8], LH: [30, 0, -8] }), g(3.2, { P: [0, 0, 2.6] })] },
  cib: { keys: [d(0), d(.6, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...ko(1.14, { recul: 16, haut: 4, vol: .9, tour: 360 })] },
  visage: u => u > .3 && u < 2.4 ? 'furious' : 'neutral',
  visageC: u => u > 2.0 ? 'dead' : u > 1.14 ? 'scream' : u > .6 ? 'scared' : 'neutral',
  fx: [
    { t: .4, type: 'aura', col: F, n: 18, r: .6, h: 1.2, dur: .75, p: [-.9, 2.2, -1.6] },
    { t: .4, type: 'sparks', col: F2, n: 10, r: 1, dur: .7, p: [-.9, 2.4, -1.6] },
    { t: 1.12, type: 'flash', col: F2, a: .35, dur: .14 },
    { t: 1.12, type: 'swarm', col: F, n: 30, r: 2.6, dur: .55, p: [0, 4, 6] },
    { t: 1.14, type: 'sphere', col: F, r: 5, from: .6, dur: .45, op: .5, p: [0, 4, 6] },
    { t: 1.14, type: 'ring', col: F2, r: 6, from: .6, dur: .35, plat: false, ry: Math.PI / 2, p: [0, 4, 6] },
    { t: 1.14, type: 'sparks', col: F2, n: 26, r: 4.4, dur: .5, p: [0, 4, 6] },
    { t: 1.14, type: 'shake', amp: 1.6, dur: .45 },
    { t: 2.05, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 22] },
  ],
  sons: [[.3, 'meme:falcon', -1], [1.12, 'boom', -4], [1.13, 'coup:poing_fort', -1], [1.15, 'coup:souffle_long', -8], [2.07, 'coup:chute', -8]],
  cam: [{ t: 0, d: 18, az: 1.0, h: 4.6, lh: 3.6, lf: 2.4, fov: 44 }, { t: .95, d: 15, az: .8, h: 4.4, lh: 3.6, lf: 1.6, fov: 40 }, { t: 1.14, d: 25, az: 1.2, h: 6, lh: 3, lf: 9, fov: 52 }, { t: 3.0, d: 28, az: 1.25, h: 7, lh: 2.4, lf: 14, fov: 52 }],
};
