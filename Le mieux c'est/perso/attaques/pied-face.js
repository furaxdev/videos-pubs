// 30. Coup de pied de face (front kick « Sparta » version propre) — genou monté, jambe qui pousse droit dans le ventre.
import { g, d, ko } from './_base.js';
export default {
  id: 'pied-face', num: 30, nom: 'Coup de pied de face', src: 'Karaté', duree: 2.5, dist: 4.6,
  att: { keys: [g(0), g(.38, { Root: [-8, 0, 0], RH: [-100, 0, 4], LH: [6, 0, -4], P: [0, .1, 0], e: 'out' }), g(.55, { Root: [-14, 0, 0], P: [0, .2, .4], RH: [-90, 0, 4], LH: [6, 0, -4], RS: [-20, -20, 40], LS: [-50, 20, -40], e: 'outq' }), g(.9, { Root: [-12, 0, 0], P: [0, .2, .4], RH: [-88, 0, 4], LH: [6, 0, -4], RS: [-20, -20, 40], LS: [-50, 20, -40] }), g(1.2, { P: [0, 0, .4] }), g(2.5, { P: [0, 0, .4] })] },
  cib: { keys: [d(0), d(.55, { e: 'snap' }), d(.62, { Root: [36, 0, 0], N: [10, 0, 0], RS: [-60, 0, 40], LS: [-60, 0, -40], P: [0, -.2, -.8], e: 'outq' }), ...ko(.7, { recul: 6, haut: 1.4, vol: .6, P0: [0, -.2, -.8] })] },
  visageC: u => u > 1.4 ? 'dizzy' : u > .55 ? 'pain' : 'neutral',
  fx: [
    { t: .55, type: 'sparks', col: '#ffffff', n: 16, r: 2.2, dur: .3, p: [0, 2.8, 4] },
    { t: .55, type: 'ring', col: '#ffffff', r: 2.8, from: .4, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 2.8, 4] },
    { t: .55, type: 'shake', amp: .9, dur: .28 },
    { t: 1.3, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 11] },
  ],
  sons: [[.45, 'coup:souffle', -10], [.55, 'coup:pied', -2], [.56, 'coup:chute', -6], [1.32, 'coup:chute', -8]],
  cam: [{ t: 0, d: 21, az: 1.05, h: 4.4, lh: 3.2, fov: 44 }, { t: 2.4, d: 24, az: 1.05, h: 4.6, lh: 2.6, lf: 4.5, fov: 46 }],
};
