// Animations communes à tous les héros (R6). Angles en degrés [X, Y, Z], P = [droite, haut, avant] en studs.
// Bras : X négatif = vers l'avant / en l'air. Z positif = écarté pour le bras droit (négatif pour le gauche).
import { clip } from '../anim.js';

export const COMMUN = [
  clip({
    id: 'stance', nom: 'Stance (garde)', windup: 0, duree: 1.6, boucle: true, note: 'respiration + léger balancement, poings hauts',
    keys: [
      { t: 0, Root: [2, 10, 0], N: [0, -8, 0], RS: [-28, -22, 26], LS: [-30, 24, -28], RH: [-6, 0, 4], LH: [4, 0, -6] },
      { t: .4, Root: [4, 10, 1], P: [0, .08, 0], N: [-3, -8, 0], RS: [-34, -22, 24], LS: [-26, 24, -30], e: 'ease' },
      { t: .8, Root: [2, 10, 0], P: [0, 0, 0], N: [0, -8, 0], RS: [-28, -22, 26], LS: [-30, 24, -28], e: 'ease' },
      { t: 1.2, Root: [1, 10, -1], P: [0, .06, 0], N: [2, -8, 0], RS: [-26, -22, 28], LS: [-33, 24, -26], e: 'ease' },
      { t: 1.6, Root: [2, 10, 0], P: [0, 0, 0], N: [0, -8, 0], RS: [-28, -22, 26], LS: [-30, 24, -28], e: 'ease' },
    ],
  }),
  clip({
    id: 'marche', nom: 'Marche', windup: 0, duree: 1.0, boucle: true, note: 'cycle 1 s, bras en opposition',
    keys: [
      { t: 0, Root: [3, 0, 0], RS: [38, 0, 6], LS: [-38, 0, -6], RH: [-34, 0, 0], LH: [34, 0, 0] },
      { t: .25, Root: [3, 0, 2], P: [0, .12, 0], RS: [0, 0, 6], LS: [0, 0, -6], RH: [0, 0, 0], LH: [0, 0, 0], e: 'ease' },
      { t: .5, Root: [3, 0, 0], P: [0, 0, 0], RS: [-38, 0, 6], LS: [38, 0, -6], RH: [34, 0, 0], LH: [-34, 0, 0], e: 'ease' },
      { t: .75, Root: [3, 0, -2], P: [0, .12, 0], RS: [0, 0, 6], LS: [0, 0, -6], RH: [0, 0, 0], LH: [0, 0, 0], e: 'ease' },
      { t: 1.0, Root: [3, 0, 0], P: [0, 0, 0], RS: [38, 0, 6], LS: [-38, 0, -6], RH: [-34, 0, 0], LH: [34, 0, 0], e: 'ease' },
    ],
  }),
  clip({
    id: 'course', nom: 'Course', windup: 0, duree: .62, boucle: true, note: 'buste penché, foulée ample',
    keys: [
      { t: 0, Root: [16, 0, 0], N: [-10, 0, 0], RS: [86, 0, 14], LS: [-96, 0, -14], RH: [-62, 0, 0], LH: [48, 0, 0] },
      { t: .155, Root: [16, 0, 4], P: [0, .3, 0], N: [-10, 0, 0], RS: [20, 0, 14], LS: [-24, 0, -14], RH: [-10, 0, 0], LH: [-6, 0, 0], e: 'ease' },
      { t: .31, Root: [16, 0, 0], P: [0, 0, 0], N: [-10, 0, 0], RS: [-96, 0, 14], LS: [86, 0, -14], RH: [48, 0, 0], LH: [-62, 0, 0], e: 'ease' },
      { t: .465, Root: [16, 0, -4], P: [0, .3, 0], N: [-10, 0, 0], RS: [-24, 0, 14], LS: [20, 0, -14], RH: [-6, 0, 0], LH: [-10, 0, 0], e: 'ease' },
      { t: .62, Root: [16, 0, 0], P: [0, 0, 0], N: [-10, 0, 0], RS: [86, 0, 14], LS: [-96, 0, -14], RH: [-62, 0, 0], LH: [48, 0, 0], e: 'ease' },
    ],
  }),
  clip({
    id: 'm1', nom: 'M1 — combo 4 coups', windup: .1, duree: 2.0, note: 'jab, direct, crochet, coup de pied retourné',
    keys: [
      { t: 0, Root: [2, 12, 0], N: [0, -10, 0], RS: [-28, -22, 26], LS: [-30, 24, -28], RH: [-6, 0, 4], LH: [4, 0, -6] },
      // 1 — jab gauche
      { t: .1, Root: [4, 16, 0], LS: [-48, 20, -24], e: 'in' },
      { t: .22, Root: [6, -4, 0], P: [0, 0, .5], LS: [-100, 6, -6], RS: [-24, -26, 28], N: [0, 4, 0], e: 'outq' },
      { t: .38, Root: [3, 10, 0], P: [0, 0, 0], LS: [-32, 22, -28], e: 'ease' },
      // 2 — direct droit
      { t: .5, Root: [4, 22, 0], RS: [-42, -26, 24], e: 'in' },
      { t: .64, Root: [6, -12, 0], P: [0, 0, .7], RS: [-104, -4, 6], LS: [-26, 26, -30], N: [0, 6, 0], e: 'outq' },
      { t: .82, Root: [3, 10, 0], P: [0, 0, 0], RS: [-30, -22, 26], e: 'ease' },
      // 3 — crochet gauche
      { t: .96, Root: [2, 34, -6], LS: [-62, 56, -48], e: 'in' },
      { t: 1.12, Root: [4, -26, 6], P: [0, 0, .6], LS: [-84, -34, -74], RS: [-24, -30, 30], N: [0, -12, 0], e: 'outq' },
      { t: 1.3, Root: [3, 10, 0], P: [0, 0, 0], LS: [-30, 24, -28], e: 'ease' },
      // 4 — coup de pied retourné
      { t: 1.44, Root: [0, 70, -4], P: [0, .1, 0], RS: [-20, -40, 40], LS: [-40, 60, -20], RH: [-14, 0, 6], e: 'in' },
      { t: 1.62, Root: [-6, 230, 8], P: [0, .5, .5], RH: [-96, 0, 34], LH: [10, 0, -4], RS: [26, -60, 52], LS: [-66, 70, -16], N: [0, -40, 0], e: 'outq' },
      { t: 1.82, Root: [2, 360, 0], P: [0, 0, 0], RH: [-10, 0, 6], LH: [6, 0, -4], RS: [-28, -22, 26], LS: [-30, 24, -28], N: [0, -10, 0], e: 'ease' },
      { t: 2.0, Root: [2, 372, 0], RS: [-28, -22, 26], LS: [-30, 24, -28], e: 'ease' },
    ],
    fx: [
      { t: .22, type: 'sparks', col: '#ffffff', n: 8, r: 1.4, dur: .22, p: [-.6, 4.2, 1.9] },
      { t: .22, type: 'shake', amp: .25, dur: .12 },
      { t: .64, type: 'sparks', col: '#ffffff', n: 10, r: 1.7, dur: .24, p: [.6, 4.2, 2.1] },
      { t: .64, type: 'shake', amp: .35, dur: .14 },
      { t: 1.12, type: 'sparks', col: '#ffe9b0', n: 12, r: 2.0, dur: .26, p: [-.4, 4.0, 2.0] },
      { t: 1.12, type: 'shake', amp: .45, dur: .16 },
      { t: 1.62, type: 'ring', col: '#ffd27a', r: 5, from: 1, dur: .34, plat: false, p: [0, 3.4, 2.2] },
      { t: 1.62, type: 'sparks', col: '#ffd27a', n: 18, r: 3.2, dur: .36, p: [0, 3.4, 2.4] },
      { t: 1.62, type: 'shake', amp: .9, dur: .26 },
    ],
  }),
  clip({
    id: 'block', nom: 'Block (garde haute)', windup: .06, duree: .5, note: 'avant-bras croisés, recul du buste',
    keys: [
      { t: 0, Root: [2, 10, 0], RS: [-28, -22, 26], LS: [-30, 24, -28] },
      { t: .1, Root: [-10, 0, 0], P: [0, 0, -.25], N: [10, 0, 0], RS: [-128, -46, 56], LS: [-128, 46, -56], RH: [-10, 0, 6], LH: [8, 0, -6], e: 'outq' },
      { t: .36, Root: [-8, 0, 0], P: [0, 0, -.18], RS: [-124, -44, 54], LS: [-124, 44, -54], e: 'ease' },
      { t: .5, Root: [-8, 0, 0], RS: [-124, -44, 54], LS: [-124, 44, -54], e: 'ease' },
    ],
    fx: [{ t: .1, type: 'ring', col: '#9fd8ff', r: 3.4, from: .6, dur: .3, plat: false, p: [0, 4.2, 1.5] }],
  }),
  clip({
    id: 'dash', nom: 'Dash', windup: .08, duree: .45, note: 'esquive vers l’avant, images rémanentes',
    keys: [
      { t: 0, Root: [2, 10, 0], RS: [-28, -22, 26], LS: [-30, 24, -28] },
      { t: .08, Root: [-14, 10, 0], P: [0, 0, -.5], RH: [26, 0, 4], LH: [-16, 0, -4], e: 'in' },
      { t: .2, Root: [26, 10, 0], P: [0, .2, 5.4], RS: [52, -18, 20], LS: [50, 18, -20], RH: [-44, 0, 6], LH: [30, 0, -6], N: [-14, 0, 0], e: 'outq' },
      { t: .34, Root: [8, 10, 0], P: [0, 0, 6.6], RS: [-20, -22, 26], LS: [-22, 22, -26], RH: [-12, 0, 4], LH: [10, 0, -4], e: 'out' },
      { t: .45, Root: [2, 10, 0], P: [0, 0, 6.6], RS: [-28, -22, 26], LS: [-30, 24, -28], RH: [-6, 0, 4], LH: [4, 0, -6], e: 'ease' },
    ],
    fx: [
      { t: .08, type: 'dust', n: 16, r: 2.6, dur: .5, p: [0, .1, -.4] },
      { t: .1, type: 'ghosts', n: 5, dur: .26 },
      { t: .2, type: 'ring', col: '#cfe6ff', r: 4, from: .8, dur: .3, p: [0, .06, 2] },
    ],
  }),
  clip({
    id: 'hurt', nom: 'Hurt (touché)', windup: 0, duree: .55, note: 'tête qui part, recul, bras ouverts',
    keys: [
      { t: 0, Root: [2, 10, 0], RS: [-28, -22, 26], LS: [-30, 24, -28] },
      { t: .08, Root: [-24, 18, 12], P: [0, .1, -1.1], N: [26, -22, 14], RS: [-54, -40, 58], LS: [-20, 48, -60], RH: [-24, 0, 10], LH: [18, 0, -8], e: 'outq' },
      { t: .26, Root: [-10, 14, 5], P: [0, 0, -1.6], N: [12, -10, 6], RS: [-34, -28, 34], LS: [-26, 32, -36], e: 'out' },
      { t: .55, Root: [2, 10, 0], P: [0, 0, -1.6], N: [0, -10, 0], RS: [-28, -22, 26], LS: [-30, 24, -28], RH: [-6, 0, 4], LH: [4, 0, -6], e: 'ease' },
    ],
    fx: [
      { t: .04, type: 'sparks', col: '#ff6a6a', n: 10, r: 1.8, dur: .3, p: [0, 4.4, .6] },
      { t: .04, type: 'shake', amp: .6, dur: .2 },
      { t: .04, type: 'flash', col: '#ff3b4e', a: .2, dur: .12 },
    ],
  }),
  clip({
    id: 'getup', nom: 'GetUp (après ragdoll)', windup: 0, duree: 1.3, note: 'du sol à la garde',
    keys: [
      { t: 0, Root: [-86, 0, 0], P: [0, -2.1, 0], N: [40, 0, 0], RS: [-20, -50, 70], LS: [-20, 50, -70], RH: [-6, 0, 10], LH: [6, 0, -10] },
      { t: .3, Root: [-74, 0, 0], P: [0, -2.0, .2], N: [24, 0, 0], RS: [-70, -30, 50], LS: [-66, 30, -50], e: 'ease' },
      { t: .62, Root: [-48, 6, 0], P: [0, -1.3, .5], N: [10, 0, 0], RS: [-96, -20, 34], LS: [-30, 36, -40], RH: [-74, 0, 8], LH: [-20, 0, -6], e: 'ease' },
      { t: .92, Root: [-18, 2, 0], P: [0, -.35, .3], N: [0, 0, 0], RS: [-40, -24, 28], LS: [-36, 26, -30], RH: [-30, 0, 6], LH: [-8, 0, -4], e: 'out' },
      { t: 1.12, Root: [4, 0, 0], P: [0, .06, 0], RS: [-26, -22, 26], LS: [-28, 24, -28], RH: [-6, 0, 4], LH: [4, 0, -6], e: 'back' },
      { t: 1.3, Root: [2, 10, 0], P: [0, 0, 0], N: [0, -10, 0], e: 'ease' },
    ],
    fx: [{ t: .62, type: 'dust', n: 14, r: 2.2, dur: .6, p: [0, .1, 0] }, { t: 1.12, type: 'dust', n: 8, r: 1.6, dur: .4, p: [0, .1, 0] }],
  }),
];
