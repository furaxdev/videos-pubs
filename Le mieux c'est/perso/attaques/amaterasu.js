// 10. Amaterasu (Naruto) — main sur l'œil, regard rouge… flammes noires, la cible court en hurlant. FAHHH.
import { g, d, ko } from './_base.js';
export default {
  id: 'amaterasu', num: 10, nom: 'Amaterasu', src: 'Naruto', duree: 3.8, dist: 7,
  att: { keys: [
    g(0),
    g(.3, { Root: [0, 0, 0], N: [6, 0, 0], RS: [-20, -20, 30], LS: [-150, 20, 34], e: 'out' }),
    g(1.0, { Root: [0, 0, 0], N: [6, 0, 0], RS: [-20, -20, 30], LS: [-150, 20, 34] }),
    g(1.2, { Root: [0, 0, 0], N: [-4, 0, 0], RS: [-20, -20, 30], LS: [-20, 20, -20], e: 'outq' }),
    g(3.0, { Root: [0, 0, 0], N: [-4, 0, 0], RS: [-20, -20, 30], LS: [-20, 20, -20] }),
    g(3.8),
  ] },
  cib: { keys: [d(0), d(1.0, { N: [-4, 0, 0] }), d(3.0), ...ko(3.02, { recul: .6, haut: .5, vol: .4 })] },
  visage: u => u > .85 && u < 3.1 ? 'redeyes' : u > .1 ? 'determined' : 'neutral',
  visageC: u => u > 3.1 ? 'dead' : u > 1.3 ? 'scream' : u > 1.0 ? 'shocked' : 'neutral',
  sombre: u => u > 1.1 && u < 3.2 ? Math.min((u - 1.1) / .2, (3.2 - u) / .4, 1) * .45 : 0,
  maj(u, { C, applique, S }) {
    if (u > 1.35 && u < 3.0) {
      const w = (u - 1.35) * 6.5, ph = Math.sin(w * 2.6), R2 = 1.6;
      applique(C, { Root: [16, 0, 0], P: [0, 0, 0], N: [-12, 0, 0], RS: [-160, 0, 30 + 20 * ph], LS: [-160, 0, -30 + 20 * ph], RH: [42 * ph, 0, 0], LH: [-42 * ph, 0, 0] },
        { x: (7 + Math.cos(w) * R2) * S, y: 0, z: Math.sin(w) * R2 * S, ry: -w });
    }
  },
  fx: [
    { t: 1.2, type: 'flash', col: '#000000', a: .55, dur: .16 },
    { t: 1.25, type: 'swarm', col: '#0d0508', n: 40, r: 2.2, dur: 1.9, p: [0, 3, 7] },
    { t: 1.25, type: 'aura', col: '#7a1040', n: 34, r: 2.2, h: 6, dur: 1.9, p: [0, .2, 7] },
    { t: 1.25, type: 'decal', col: '#5a0a2a', r: 3, dur: 1.9, op: .4, p: [0, 0, 7] },
    { t: 3.05, type: 'dust', n: 14, r: 2.4, dur: .7, col: '#3a3a3a', p: [0, .2, 6.4] },
  ],
  sons: [[1.0, 'heartbeat', -10], [1.2, 'flash', -8], [1.25, 'glitch', -12], [1.4, 'meme:fahhh', -3], [3.05, 'thud', -8]],
  cam: [{ t: 0, d: 12, az: 2.1, h: 4.6, lf: 0, lh: 4.3, fov: 38 }, { t: 1.12, d: 12, az: 2.2, h: 4.7, lf: 0, lh: 4.5, fov: 34 }, { t: 1.4, d: 21.8, az: 1.1, h: 5, lf: 5, lh: 3, fov: 48 }, { t: 3.5, d: 23.2, az: 1.2, h: 5.5, lf: 6, lh: 2.5, fov: 48 }],
};
