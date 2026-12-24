// 2. Gamma Striker — vitesse, vert électrique.
import { clip } from '../anim.js';
const V = '#9bff2e', V2 = '#b8ff3a', V3 = '#39d400';

export const HERO = {
  id: 'gamma-striker', nom: 'Gamma Striker', sous: 'Vitesse', col: V, col2: V3,
  skin: { skin: '#f2e3b8', shirt: '#5fd400', shirtDark: '#49a300', pants: '#1d2410', shoe: '#e0ff8a', sole: '#39d400', hair: '#c8f05a' },
  stance: clip({
    id: 'gs-stance', nom: 'Stance — Gamma Striker', windup: 0, duree: 1.1, boucle: true, note: 'sur la pointe des pieds, garde basse et nerveuse',
    keys: [
      { t: 0, Root: [6, 14, 0], P: [0, .12, 0], N: [-2, -12, 0], RS: [-40, -14, 18], LS: [-44, 16, -20], RH: [-12, 0, 5], LH: [10, 0, -5] },
      { t: .28, Root: [8, 14, 2], P: [0, .3, 0], RS: [-48, -14, 16], LS: [-38, 16, -22], e: 'out' },
      { t: .55, Root: [6, 14, 0], P: [0, .12, 0], RS: [-40, -14, 18], LS: [-44, 16, -20], e: 'ease' },
      { t: .82, Root: [7, 14, -2], P: [0, .28, 0], RS: [-36, -14, 20], LS: [-50, 16, -18], e: 'out' },
      { t: 1.1, Root: [6, 14, 0], P: [0, .12, 0], RS: [-40, -14, 18], LS: [-44, 16, -20], e: 'ease' },
    ],
    fx: [{ t: 0, type: 'bolts', col: V, n: 10, r: 2.2, dur: 1.1, p: [0, 2, 0] }],
  }),
  clips: [
    clip({
      id: 'gs-1', nom: 'Gamma Rush', windup: .12, duree: .5, note: 'dash rapide avec coup, traînée d’éclairs',
      keys: [
        { t: 0, Root: [6, 14, 0], RS: [-40, -14, 18], LS: [-44, 16, -20] },
        { t: .12, Root: [-16, 14, 0], P: [0, 0, -.5], RS: [-20, -30, 34], LS: [-24, 30, -34], RH: [26, 0, 6], LH: [-18, 0, -6], e: 'inq' },
        { t: .24, Root: [24, -8, 0], P: [0, .15, 6.2], RS: [-112, 6, 2], LS: [40, 30, -30], RH: [-46, 0, 8], LH: [34, 0, -8], N: [-8, 8, 0], e: 'outq' },
        { t: .36, Root: [12, 0, 0], P: [0, 0, 7.0], RS: [-70, -8, 16], LS: [-10, 24, -28], e: 'out' },
        { t: .5, Root: [6, 14, 0], P: [0, 0, 7.0], N: [-2, -12, 0], RS: [-40, -14, 18], LS: [-44, 16, -20], RH: [-12, 0, 5], LH: [10, 0, -5], e: 'ease' },
      ],
      fx: [
        { t: .12, type: 'ghosts', n: 7, dur: .26, col: V },
        { t: .12, type: 'bolts', col: V, n: 18, r: 3.4, dur: .35, p: [0, 3, 0] },
        { t: .24, type: 'ring', col: V, r: 6, from: .8, dur: .28, plat: false, p: [.6, 4.2, 2.4] },
        { t: .24, type: 'sparks', col: V2, n: 18, r: 3.6, dur: .3, p: [.6, 4.2, 2.4] },
        { t: .24, type: 'shake', amp: .8, dur: .2 },
      ],
    }),
    clip({
      id: 'gs-2', nom: 'Photon Barrage', windup: .15, duree: 1.2, note: '10 coups très rapides, lumières de photons',
      keys: [
        { t: 0, Root: [6, 14, 0], RS: [-40, -14, 18], LS: [-44, 16, -20] },
        { t: .15, Root: [4, 20, 0], P: [0, 0, -.2], RS: [-50, -24, 26], LS: [-52, 26, -28], e: 'in' },
        { t: .26, Root: [8, -6, 0], P: [0, 0, .5], RS: [-108, 2, 4], LS: [-40, 28, -30], e: 'outq' },
        { t: .36, Root: [8, 6, 0], RS: [-44, -22, 24], LS: [-106, -2, -4], e: 'outq' },
        { t: .46, Root: [8, -6, 0], RS: [-108, 2, 4], LS: [-40, 28, -30], e: 'outq' },
        { t: .56, Root: [8, 6, 0], RS: [-44, -22, 24], LS: [-106, -2, -4], e: 'outq' },
        { t: .66, Root: [8, -6, 0], RS: [-108, 2, 4], LS: [-40, 28, -30], e: 'outq' },
        { t: .76, Root: [8, 6, 0], RS: [-44, -22, 24], LS: [-106, -2, -4], e: 'outq' },
        { t: .86, Root: [8, -6, 0], RS: [-108, 2, 4], LS: [-40, 28, -30], e: 'outq' },
        { t: .96, Root: [10, 8, 0], P: [0, 0, .8], RS: [-50, -26, 28], LS: [-116, -4, -6], e: 'outq' },
        { t: 1.06, Root: [12, -10, 0], P: [0, 0, 1.2], RS: [-124, 6, 6], LS: [-30, 34, -36], N: [0, 8, 0], e: 'outq' },
        { t: 1.2, Root: [6, 14, 0], P: [0, 0, 1.0], N: [-2, -12, 0], RS: [-40, -14, 18], LS: [-44, 16, -20], e: 'ease' },
      ],
      fx: [{ t: 0, type: 'bolts', col: V, n: 14, r: 2.4, dur: 1.2, p: [0, 3, .6] }]
        .concat([.26, .36, .46, .56, .66, .76, .86, .96].map(t => ({ t, type: 'sparks', col: V2, n: 7, r: 1.8, dur: .18, p: [t % .2 < .1 ? .6 : -.6, 4.2, 2.1] })))
        .concat([.26, .46, .66, .86].map(t => ({ t, type: 'shake', amp: .35, dur: .1 })))
        .concat([{ t: 1.06, type: 'ring', col: V, r: 7, from: .8, dur: .3, plat: false, p: [0, 4.2, 2.5] }, { t: 1.06, type: 'sparks', col: V2, n: 22, r: 4, dur: .35, p: [0, 4.2, 2.5] }, { t: 1.06, type: 'shake', amp: .9, dur: .25 }, { t: 1.06, type: 'flash', col: V2, a: .18, dur: .12 }]),
    }),
    clip({
      id: 'gs-3', nom: 'Blink Strike', windup: .2, duree: .7, note: 'disparaît en éclair, réapparaît sur la cible',
      keys: [
        { t: 0, Root: [6, 14, 0], RS: [-40, -14, 18], LS: [-44, 16, -20] },
        { t: .2, Root: [-10, 30, 0], P: [0, .1, -.4], RS: [-26, -40, 40], LS: [-30, 40, -40], e: 'inq' },
        { t: .26, Root: [0, 30, 0], P: [0, 2.4, 2], e: 'snap' },
        { t: .34, Root: [16, -16, 0], P: [0, .2, 7.4], RS: [-128, 10, 0], LS: [-20, 36, -40], RH: [-40, 0, 8], LH: [28, 0, -8], N: [-6, 10, 0], e: 'outq' },
        { t: .5, Root: [10, -6, 0], P: [0, 0, 7.6], RS: [-72, -4, 14], LS: [-30, 28, -30], e: 'out' },
        { t: .7, Root: [6, 14, 0], P: [0, 0, 7.6], N: [-2, -12, 0], RS: [-40, -14, 18], LS: [-44, 16, -20], RH: [-12, 0, 5], LH: [10, 0, -5], e: 'ease' },
      ],
      fx: [
        { t: .2, type: 'implode', col: V, n: 24, r: 6, dur: .18, p: [0, 3, 0] },
        { t: .26, type: 'flash', col: V2, a: .4, dur: .14 },
        { t: .26, type: 'sphere', col: V, r: 5, from: .4, dur: .22, op: .5, p: [0, 3, 0] },
        { t: .3, type: 'bolts', col: V, n: 20, r: 4, dur: .3, p: [0, 3, 6.6] },
        { t: .34, type: 'ring', col: V, r: 7, from: .8, dur: .3, plat: false, p: [0, 4.2, 9.4] },
        { t: .34, type: 'sparks', col: V2, n: 20, r: 4, dur: .32, p: [0, 4.2, 9.4] },
        { t: .34, type: 'shake', amp: 1.0, dur: .24 },
      ],
    }),
    clip({
      id: 'gs-4', nom: 'Lightspeed Kick', windup: .18, duree: .7, note: 'coup de pied montant qui envoie en l’air, arc lumineux',
      keys: [
        { t: 0, Root: [6, 14, 0], RS: [-40, -14, 18], LS: [-44, 16, -20] },
        { t: .18, Root: [16, 18, 0], P: [0, -.3, 0], RS: [-20, -30, 36], LS: [-24, 30, -36], RH: [30, 0, 8], LH: [-14, 0, -6], e: 'inq' },
        { t: .32, Root: [-24, 6, 0], P: [0, 1.5, 1.2], N: [-26, 0, 0], RH: [-150, 0, 14], LH: [16, 0, -6], RS: [40, -30, 44], LS: [-76, 36, -22], e: 'outq' },
        { t: .46, Root: [-12, 10, 0], P: [0, .7, 1.4], RH: [-96, 0, 10], LH: [10, 0, -5], e: 'out' },
        { t: .7, Root: [6, 14, 0], P: [0, 0, 1.4], N: [-2, -12, 0], RS: [-40, -14, 18], LS: [-44, 16, -20], RH: [-12, 0, 5], LH: [10, 0, -5], e: 'ease' },
      ],
      fx: [
        { t: .32, type: 'slash', col: V2, r: 7, dur: .34, a0: 1.2, incl: 1.4, ry: 0, p: [.4, 4.6, 2.2], ep: .3 },
        { t: .32, type: 'sparks', col: V2, n: 20, r: 4.4, dur: .36, p: [.4, 5.4, 2.4] },
        { t: .32, type: 'bolts', col: V, n: 14, r: 3.4, dur: .3, p: [.4, 5.0, 2.2] },
        { t: .32, type: 'shake', amp: .9, dur: .25 },
        { t: .32, type: 'flash', col: V2, a: .16, dur: .12 },
      ],
    }),
  ],
  ult: clip({
    id: 'gs-ult', nom: 'ULT — Gamma Overdrive', windup: .8, duree: 2.6, note: '18 coups à vitesse folle, image qui tremble, dernier coup énorme',
    cine: { lent: [[2.36, 2.66, 3]], sombre: [0.15, 3.10], orbite: [
      { t: 0, d: 21.8, az: .55, h: 5, lh: 3.2, fov: 50 }, { t: .8, d: 17.4, az: 1.1, h: 4.2, lh: 3.2, fov: 46 },
      { t: 1.0, d: 20.3, az: 1.6, h: 4.0, lh: 3.4, lf: 2, fov: 50 }, { t: 2.2, d: 18.1, az: 2.4, h: 3.8, lh: 3.4, lf: 3, fov: 46 },
      { t: 2.5, d: 23.2, az: 2.6, h: 3.6, lh: 3.2, lf: 3.5, fov: 54 }, { t: 2.9, d: 37.7, az: 3.2, h: 8, lh: 2.6, lf: 3, fov: 58 },
      { t: 3.4, d: 43.5, az: 3.6, h: 11, lh: 2, lf: 3, fov: 56 }] },
    keys: [
      { t: 0, Root: [6, 14, 0], RS: [-40, -14, 18], LS: [-44, 16, -20] },
      { t: .4, Root: [14, 0, 0], P: [0, -.2, 0], N: [-20, 0, 0], RS: [-36, -40, 48], LS: [-36, 40, -48], RH: [-20, 0, 10], LH: [-20, 0, -10], e: 'ease' },
      { t: .8, Root: [-6, 0, 0], P: [0, .5, 0], N: [-34, 0, 0], RS: [-70, -50, 56], LS: [-70, 50, -56], e: 'outq' },
    ].concat(Array.from({ length: 16 }, (_, i) => ({ t: .95 + i * .085, Root: [8, i % 2 ? -14 : 14, 0], P: [0, 0, .25 + i * .07], RS: i % 2 ? [-120, 6, 4] : [-40, -26, 28], LS: i % 2 ? [-38, 30, -32] : [-118, -4, -6], e: 'outq' })))
      .concat([
        { t: 2.36, Root: [4, 44, -8], P: [0, .3, 2.0], RS: [-66, -70, 60], LS: [-30, 34, -40], N: [-8, 26, 0], e: 'in' },
        { t: 2.5, Root: [14, -40, 10], P: [0, 0, 3.0], RS: [-116, 26, -36], LS: [-18, 42, -26], N: [4, -22, 0], e: 'outq' },
        { t: 2.6, Root: [6, 14, 0], P: [0, 0, 3.0], N: [-2, -12, 0], RS: [-40, -14, 18], LS: [-44, 16, -20], e: 'ease' },
      ]),
    fx: [
      { t: 0.10, type: 'decal', col: V, r: 9, dur: 2.60, op: .5, sym: 'rune', p: [0, 0, 0], spin: .5 },
      { t: 0.20, type: 'rubans', col: V2, n: 10, r: 5, h: 5.5, dur: 2.50, p: [0, .4, 0] },
      { t: 2.50, type: 'dalles', n: 22, r: 7, w: 2.8, dur: 1.10, p: [0, 0, 0] },
      { t: 2.54, type: 'dust', n: 30, r: 13, dur: 1.30, col: '#b9b2a2', p: [0, .2, 0] },
      { t: .1, type: 'aura', col: V, n: 32, r: 2, h: 6, dur: .8, p: [0, .2, 0] },
      { t: .1, type: 'bolts', col: V, n: 26, r: 3, dur: .8, p: [0, 3, 0] },
      { t: .1, type: 'shake', amp: .3, dur: .75 },
      { t: .8, type: 'flash', col: V2, a: .4, dur: .2 },
      { t: .8, type: 'ring', col: V, r: 12, from: 1, dur: .4, p: [0, .06, 0] },
      { t: .9, type: 'ghosts', n: 8, dur: 1.4, col: V },
    ].concat(Array.from({ length: 16 }, (_, i) => ({ t: .95 + i * .085, type: 'sparks', col: V2, n: 6, r: 2, dur: .16, p: [i % 2 ? .7 : -.7, 4.2, 2.2 + i * .07] })))
      .concat(Array.from({ length: 8 }, (_, i) => ({ t: .95 + i * .17, type: 'shake', amp: .4, dur: .12 })))
      .concat([
        { t: .95, type: 'bolts', col: V, n: 30, r: 4, dur: 1.4, p: [0, 3, 1] },
        { t: 2.5, type: 'flash', col: '#ffffff', a: .7, dur: .26 },
        { t: 2.5, type: 'ring', col: V, r: 22, from: 1, dur: .6, plat: false, p: [0, 4, 3.6] },
        { t: 2.5, type: 'sphere', col: V2, r: 14, from: 1, dur: .45, op: .5, p: [0, 4, 3.6] },
        { t: 2.5, type: 'ring', col: V2, r: 20, from: 1, dur: .6, p: [0, .06, 2] },
        { t: 2.5, type: 'sparks', col: V2, n: 36, r: 11, dur: .6, p: [0, 3.4, 3.4] },
        { t: 2.5, type: 'shake', amp: 2.2, dur: .6 },
      ]),
  }),
};
