// 14. Extension du territoire (Jujutsu Kaisen) — signe de la main, « Ryōiki Tenkai », tout devient noir étoilé, la cible est saturée et s'effondre.
import { g, d, ventre } from './_base.js';
export default {
  id: 'extension-territoire', num: 14, nom: 'Extension du territoire', src: 'Jujutsu Kaisen', duree: 3.9, dist: 7,
  att: { keys: [
    g(0),
    g(.3, { Root: [0, 0, 0], N: [0, 0, 0], RS: [-130, 0, -40], LS: [-10, 0, -10], RH: [0, 0, 4], LH: [0, 0, -4], e: 'out' }),
    g(3.4, { Root: [0, 0, 0], N: [0, 0, 0], RS: [-130, 0, -40], LS: [-10, 0, -10], RH: [0, 0, 4], LH: [0, 0, -4] }),
    g(3.9),
  ] },
  cib: { keys: [d(0), d(.8, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), d(1.1, { RS: [-4, 0, 6], LS: [-4, 0, -6], N: [-14, 0, 0], e: 'outq' }), d(3.2, { RS: [-4, 0, 6], LS: [-4, 0, -6], N: [-14, 0, 0] }), ...ventre(3.25)] },
  visage: u => u > .25 && u < 3.5 ? 'cool' : 'neutral',
  visageC: u => u > 3.3 ? 'dead' : u > 1.1 ? 'dizzy' : u > .8 ? 'surprised' : 'neutral',
  sombre: u => u > 1.02 && u < 3.5 ? Math.min((u - 1.02) / .12, (3.5 - u) / .3, 1) : 0,
  maj(u, { C }) { if (u > 1.1 && u < 3.25) { const k = Math.sin(u * 90) * .03; C.spin.rotation.z += k; C.head.rotation.x += k * 2; } },
  fx: [
    { t: 1.02, type: 'flash', col: '#ffffff', a: .45, dur: .14 },
    { t: 1.08, type: 'decal', col: '#ffffff', r: 13, dur: 2.3, op: .32, sym: 'rune', spin: .2, p: [0, 0, 3.5] },
    { t: 1.08, type: 'aura', col: '#d8ecff', n: 70, r: 13, h: 10, dur: 2.35, p: [0, .2, 3.5] },
    { t: 1.08, type: 'rubans', col: '#9fd0ff', n: 10, r: 7, h: 5.5, dur: 2.35, p: [0, .4, 3.5] },
    { t: 1.3, type: 'implode', col: '#ffffff', n: 40, r: 10, dur: 1.9, p: [0, 4.6, 7] },
  ],
  sons: [[.3, 'magic', -14], [.95, 'meme:ryoiki', -2], [1.05, 'drop_bass', -6], [1.1, 'riser', -14], [3.3, 'thud', -8]],
  cam: [{ t: 0, d: 13, az: 2.1, h: 4.6, lf: 0, lh: 4.3, fov: 38 }, { t: .95, d: 12, az: 2.2, h: 4.7, lf: 0, lh: 4.5, fov: 34 }, { t: 1.1, d: 22, az: .95, h: 6, lf: 3.5, lh: 3, fov: 52 }, { t: 3.7, d: 22, az: 1.1, h: 6, lf: 4, lh: 2.6, fov: 52 }],
};
