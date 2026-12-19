// Marche et course réutilisables — « Le mieux c'est ». Style Roblox R6 (jambes et bras raides qui balancent).
//   const A = allure(phase, vitesse)        → { pose, rx, rz, lift, face }   à fusionner dans place(P, { …, ...A })
//   const D = parcours(vitesseAt, t)        → { dist, phase, v }               intègre une vitesse qui varie (m/s) → distance + phase du pas
// La phase avance avec la distance parcourue (pas avec le temps) : les pieds ne glissent jamais, quelle que soit la vitesse.
// Vitesse : 0 = immobile, ≈ 1,5 m/s = marche, ≥ 4,5 m/s = course (mélange progressif entre les deux).
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };

export const MARCHE = { foulee: 1.65, jambes: .55, bras: .5, brasOuvert: .06, penche: .04, rebond: 0, roulis: .035, tete: .03 };
export const COURSE = { foulee: 2.7, jambes: 1.0, bras: 1.1, brasOuvert: .16, penche: .24, rebond: .1, roulis: .05, tete: -.08 };
export const V_MARCHE = 1.5, V_COURSE = 4.5;

const melange = v => sm((v - V_MARCHE) / (V_COURSE - V_MARCHE));        // 0 = marche, 1 = course
export const foulee = v => lerp(MARCHE.foulee, COURSE.foulee, melange(v)) * Math.max(.35, sm(v / .9));    // distance d'un cycle complet (2 pas) ≈ 2 × 2 × 0,8 m × sin(amplitude des jambes)

export function allure(phase, v, o = {}) {
  const k = melange(v), amp = sm(v / .9), P = {}; for (const key in MARCHE) P[key] = lerp(MARCHE[key], COURSE[key], k);
  const a = phase * Math.PI * 2, s = Math.sin(a), c = Math.cos(a);
  return {
    rx: (P.penche + .03 * k * Math.abs(c)) * amp,                // buste penché (plus en course)
    rz: P.roulis * s * amp,                                       // léger balancement d'un côté à l'autre
    lift: P.rebond * Math.abs(c) * amp,                           // petite phase de vol en course (jambes croisées)
    face: o.face || (k > .5 ? 'determined' : 'neutral'),
    pose: {
      ll: -P.jambes * s * amp, lr: P.jambes * s * amp,            // jambe gauche devant quand s > 0
      alx: P.bras * s * amp, arx: -P.bras * s * amp,              // bras opposés aux jambes
      alz: -P.brasOuvert * amp, arz: P.brasOuvert * amp,
      hx: P.tete * amp + .03 * Math.abs(c) * amp,
    },
  };
}

// intègre une vitesse qui change dans le temps (fonction t → m/s) ; déterministe, pas de 1/240 s
export function parcours(vitesseAt, t, o = {}) {
  const dt = 1 / 240; let dist = 0, phase = o.phase0 || 0, u = 0;
  for (; u + dt <= t; u += dt) { const v = vitesseAt(u + dt / 2); dist += v * dt; phase += v * dt / foulee(v); }
  const r = t - u, v = vitesseAt(t); dist += v * r; phase += v * r / foulee(v);
  return { dist, phase, v };
}
