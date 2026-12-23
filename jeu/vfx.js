// Effets spéciaux du jeu : anneaux de choc, explosions, orbes, traînées, étincelles, fissures, aura, poussière, images rémanentes.
// Tout est en pool (rien n'est créé pendant l'animation). Unités : studs (1 stud = S mètres).
import * as THREE from 'three';
import { S } from './anim.js';

const add = (sc, m) => { sc.add(m); m.visible = false; return m; };
const addi = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, toneMapped: false }, o));
const solide = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false }, o));
const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, emissive: c, emissiveIntensity: .55, transparent: true, roughness: .35, fog: false }, o));

export function makeVFX(sc, N = {}) {
  const n = Object.assign({ ring: 14, sphere: 10, orb: 8, spark: 180, crack: 26, aura: 60, dust: 70, ghost: 10, beam: 4, decal: 6, bolt: 40 }, N);
  const V = { live: [], shake: 0, flash: null, chroma: 0, now: 0 };

  const P = {
    ring: Array.from({ length: n.ring }, () => add(sc, new THREE.Mesh(new THREE.TorusGeometry(1, .035, 10, 64), addi('#8dff4a')))),
    disc: Array.from({ length: n.ring }, () => add(sc, new THREE.Mesh(new THREE.RingGeometry(.55, 1, 64), addi('#8dff4a')))),
    sphere: Array.from({ length: n.sphere }, () => add(sc, new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), addi('#8dff4a', { wireframe: false })))),
    orb: Array.from({ length: n.orb }, () => { const g = new THREE.Group(); sc.add(g); g.visible = false; g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), solide('#8dff4a', { opacity: 1 }))); g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 1), addi('#c8ff8a', { opacity: .35 }))); return g; }),
    spark: Array.from({ length: n.spark }, () => add(sc, new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), addi('#c8ff8a')))),
    bolt: Array.from({ length: n.bolt }, () => add(sc, new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), addi('#eaffd0')))),
    crack: Array.from({ length: n.crack }, () => add(sc, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), solide('#101a0a', { opacity: .9 })))),
    crackG: Array.from({ length: n.crack }, () => add(sc, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), addi('#9dff5a', { opacity: .55 })))),
    aura: Array.from({ length: n.aura }, () => add(sc, new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), addi('#b6ff6e')))),
    dust: Array.from({ length: n.dust }, () => add(sc, new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: '#cfc6b0', transparent: true, roughness: 1, fog: false })))),
    decal: Array.from({ length: n.decal }, () => add(sc, new THREE.Mesh(new THREE.CircleGeometry(1, 48), addi('#8dff4a', { opacity: .35 })))),
    beam: Array.from({ length: n.beam }, () => { const g = new THREE.Group(); sc.add(g); g.visible = false; g.add(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), addi('#8dff4a'))); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 1, 16, 1, true), addi('#ffffff'))); return g; }),
  };
  const libre = (k) => { for (const o of P[k]) if (!o.visible && !o.__busy) return o; const o = P[k][0]; return o; };
  const C = (c) => new THREE.Color(c);

  // ---- émetteurs -------------------------------------------------------
  // p = position en studs [x,y,z] (monde), r = rayon en studs
  function emit(type, o = {}) {
    const e = Object.assign({ type, t0: V.now, dur: .5, col: '#8dff4a', p: [0, 0, 0], r: 6, from: 0 }, o);
    e.obj = [];
    if (type === 'ring' || type === 'disc') { const m = libre(type === 'ring' ? 'ring' : 'disc'); m.__busy = 1; e.obj = [m]; m.material.color = C(e.col); }
    else if (type === 'sphere') { const m = libre('sphere'); m.__busy = 1; e.obj = [m]; m.material.color = C(e.col); }
    else if (type === 'orb') { const m = libre('orb'); m.__busy = 1; e.obj = [m]; m.children[0].material.color = C(e.col); m.children[1].material.color = C(e.col2 || e.col); }
    else if (type === 'decal') { const m = libre('decal'); m.__busy = 1; e.obj = [m]; m.material.color = C(e.col); }
    else if (type === 'beam') { const m = libre('beam'); m.__busy = 1; e.obj = [m]; m.children[0].material.color = C(e.col); }
    else if (type === 'sparks' || type === 'bolts') { const k = type === 'sparks' ? 'spark' : 'bolt'; const q = e.n || 18; for (let i = 0; i < q; i++) { const m = libre(k); m.__busy = 1; m.material.color = C(e.col); e.obj.push(m); } e.seed = e.obj.map((_, i) => [Math.random() * 6.28, Math.random() * 1.6 - .3, .6 + Math.random() * .9]); }
    else if (type === 'cracks') { const q = e.n || 12; for (let i = 0; i < q; i++) { const m = libre('crack'); m.__busy = 1; e.obj.push(m); const g = libre('crackG'); g.__busy = 1; g.material.color = C(e.col); e.glow = e.glow || []; e.glow.push(g); } e.seed = e.obj.map((_, i) => [i / q * 6.28 + Math.random() * .5, .45 + Math.random() * .9]); }
    else if (type === 'aura') { const q = e.n || 26; for (let i = 0; i < q; i++) { const m = libre('aura'); m.__busy = 1; m.material.color = C(e.col); e.obj.push(m); } e.seed = e.obj.map(() => [Math.random() * 6.28, Math.random(), .6 + Math.random() * .8]); }
    else if (type === 'dust') { const q = e.n || 20; for (let i = 0; i < q; i++) { const m = libre('dust'); m.__busy = 1; m.material.color = C(e.col === '#8dff4a' ? '#cfc6b0' : e.col); e.obj.push(m); } e.seed = e.obj.map(() => [Math.random() * 6.28, .5 + Math.random() * .9, .5 + Math.random()]); }
    else if (type === 'flash') { V.flash = { t0: Number.isFinite(e.t0) ? e.t0 : V.now, dur: e.dur || .2, col: e.col, a: e.a || .9 }; return; }
    else if (type === 'shake') { V.shakeE = { t0: Number.isFinite(e.t0) ? e.t0 : V.now, dur: e.dur || .2, amp: e.amp || 1 }; return; }
    V.live.push(e); return e;
  }

  // ---- mise à jour -----------------------------------------------------
  function update(now, cam) {
    V.now = now;
    for (const e of V.live) {
      const u = (now - e.t0) / e.dur, vis = u >= 0 && u <= 1;
      if (!vis) { e.obj.forEach(m => { m.visible = false; }); (e.glow || []).forEach(m => { m.visible = false; }); continue; }
      const q = 1 - u, pos = e.pos ? e.pos(u) : e.p;
      if (e.type === 'ring' || e.type === 'disc') {
        const m = e.obj[0]; m.visible = true; const R = (e.from + (e.r - e.from) * (1 - Math.pow(1 - u, 2.4))) * S;
        m.position.set(pos[0] * S, pos[1] * S + .01, pos[2] * S); m.scale.set(R, R, R * (e.type === 'ring' ? 1 : 1));
        if (e.plat !== false) m.rotation.set(-Math.PI / 2, 0, e.spin ? now * e.spin : 0); else { m.rotation.set(0, e.ry || 0, 0); }
        m.material.opacity = (e.op || .85) * Math.pow(q, e.fade || 1.1);
        if (e.type === 'ring') m.scale.z = R * .25;
      } else if (e.type === 'sphere') {
        const m = e.obj[0]; m.visible = true; const R = (e.from + (e.r - e.from) * (1 - Math.pow(1 - u, 2.6))) * S;
        m.position.set(pos[0] * S, pos[1] * S, pos[2] * S); m.scale.setScalar(R); m.material.opacity = (e.op || .4) * Math.pow(q, 1.6);
      } else if (e.type === 'orb') {
        const m = e.obj[0]; m.visible = true; const R = (e.r || 1) * S * (1 + .12 * Math.sin(now * 40));
        m.position.set(pos[0] * S, pos[1] * S, pos[2] * S); m.scale.setScalar(R); m.rotation.set(now * 3, now * 4, 0);
        m.children[0].material.opacity = 1; m.children[1].material.opacity = .16 + .07 * Math.sin(now * 30);
      } else if (e.type === 'decal') {
        const m = e.obj[0]; m.visible = true; const R = e.grow === false ? e.r * S : (e.r * Math.min(1, u * 6)) * S;
        m.position.set(pos[0] * S, pos[1] * S + .012, pos[2] * S); m.rotation.set(-Math.PI / 2, 0, now * (e.spin || .3)); m.scale.setScalar(R);
        m.material.opacity = (e.op || .32) * (u > .8 ? (1 - u) / .2 : 1);
      } else if (e.type === 'beam') {
        const m = e.obj[0]; m.visible = true; const L = e.len * S, W = (e.w || 1) * S * (1 + .08 * Math.sin(now * 60));
        m.position.set(pos[0] * S, pos[1] * S, pos[2] * S); m.rotation.set(0, e.ry || 0, 0);
        m.children.forEach((c, i) => { c.scale.set(W * (i ? .45 : 1), L, W * (i ? .45 : 1)); c.rotation.set(Math.PI / 2, 0, 0); c.position.set(0, 0, L / 2); c.material.opacity = (i ? .9 : .5) * (u > .85 ? (1 - u) / .15 : Math.min(1, u * 8)); });
      } else if (e.type === 'sparks' || e.type === 'bolts') {
        e.obj.forEach((m, i) => { const [a, h, sp] = e.seed[i]; m.visible = true; const d = (e.r || 3) * sp * u * S, y = (h * 2.2 * u - 2.4 * u * u) * S;
          m.position.set(pos[0] * S + Math.cos(a) * d, pos[1] * S + y + (e.type === 'bolts' ? Math.sin(a * 3) * .1 : 0), pos[2] * S + Math.sin(a) * d);
          const s2 = (e.type === 'bolts' ? .17 : .1) * sp * S * 2; m.scale.set(s2 * (e.type === 'bolts' ? 3.2 : 1), s2 * .55, s2 * .55); m.rotation.set(0, -a, Math.sin(a * 2) * .5); m.material.opacity = .9 * Math.pow(q, 1.3); });
      } else if (e.type === 'cracks') {
        e.obj.forEach((m, i) => { const [a, sp] = e.seed[i]; const g = e.glow[i]; m.visible = g.visible = true; const L = (e.r || 8) * sp * Math.min(1, u * 3.2) * S, op = (u < .2 ? u / .2 : Math.pow(1 - (u - .2) / .8, 1.2));
          m.position.set(pos[0] * S + Math.cos(a) * L / 2, pos[1] * S + .015, pos[2] * S + Math.sin(a) * L / 2);
          m.rotation.set(-Math.PI / 2, 0, -a); m.scale.set(L, .09 * S * sp * 3, 1); m.material.opacity = .85 * op;
          g.position.copy(m.position); g.position.y += .004; g.rotation.copy(m.rotation); g.scale.set(L * .96, .035 * S * sp * 3, 1); g.material.opacity = .7 * op; });
      } else if (e.type === 'aura') {
        e.obj.forEach((m, i) => { const [a, h, sp] = e.seed[i]; m.visible = true; const f = (u * sp * 1.4 + h) % 1, R = (e.r || 1.6) * (.5 + .5 * Math.sin(f * Math.PI)) * S;
          m.position.set(pos[0] * S + Math.cos(a + now * 2.4 * sp) * R, pos[1] * S + f * (e.h || 5) * S, pos[2] * S + Math.sin(a + now * 2.4 * sp) * R);
          m.scale.setScalar(.12 * sp * S * 2 * (1 - f * .6)); m.material.opacity = Math.sin(f * Math.PI) * (u > .85 ? (1 - u) / .15 : 1); });
      } else if (e.type === 'dust') {
        e.obj.forEach((m, i) => { const [a, sp, g] = e.seed[i]; m.visible = true; const d = (e.r || 3) * sp * Math.pow(u, .55) * S;
          m.position.set(pos[0] * S + Math.cos(a) * d, pos[1] * S + (g * 1.1 * u - .7 * u * u) * S, pos[2] * S + Math.sin(a) * d);
          m.scale.setScalar(.3 * sp * S * (1 + u * 1.6)); m.material.opacity = .5 * Math.pow(q, 1.4); });
      }
    }
    // nettoyage
    V.live = V.live.filter(e => { const u = (now - e.t0) / e.dur; if (u > 1) { e.obj.forEach(m => { m.visible = false; m.__busy = 0; }); (e.glow || []).forEach(m => { m.visible = false; m.__busy = 0; }); return false; } return true; });
    // secousse de caméra
    V.shake = 0; if (V.shakeE) { const u = (now - V.shakeE.t0) / V.shakeE.dur; V.shake = Number.isFinite(u) && u >= 0 && u <= 1 ? V.shakeE.amp * Math.pow(1 - u, 2) : 0; if (!Number.isFinite(u) || u > 1) V.shakeE = null; }
  }
  function flashAt(now) { if (!V.flash) return null; const u = (now - V.flash.t0) / V.flash.dur; if (!Number.isFinite(u) || u < 0 || u > 1) { if (!Number.isFinite(u) || u > 1) V.flash = null; return null; } const a = V.flash.a * (1 - u); return Number.isFinite(a) ? { col: V.flash.col, a } : null; }
  function reset() { V.live.forEach(e => e.obj.forEach(m => { m.visible = false; m.__busy = 0; })); V.live = []; V.flash = null; V.shakeE = null; V.shake = 0; Object.values(P).forEach(l => l.forEach(m => { m.visible = false; m.__busy = 0; })); }
  return { emit, update, flashAt, reset, get shake() { return V.shake; }, pool: P };
}

// Images rémanentes : copies figées du rig (pour les dashs et la vitesse)
export function makeGhosts(sc, makeRig, nb = 6, col = '#8dff4a') {
  const G = Array.from({ length: nb }, () => { const r = makeRig(); r.g.visible = false; sc.add(r.g); r.g.traverse(o => { if (o.isMesh) { o.material = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); o.castShadow = false; } }); return r; });
  let i = 0; const live = [];
  return {
    pousse(t0, dur, src) { const r = G[i++ % G.length]; r.g.position.copy(src.g.position); r.g.rotation.copy(src.g.rotation); r.spin.rotation.copy(src.spin.rotation); ['head', 'armR', 'armL', 'legR', 'legL'].forEach(k => r[k].rotation.copy(src[k].rotation)); live.push({ r, t0, dur }); },
    update(now) { for (const g of live) { const u = (now - g.t0) / g.dur; g.r.g.visible = u >= 0 && u <= 1; if (g.r.g.visible) g.r.g.traverse(o => { if (o.isMesh) o.material.opacity = .45 * (1 - u); }); } while (live.length && (now - live[0].t0) / live[0].dur > 1) { live[0].r.g.visible = false; live.shift(); } },
    reset() { live.length = 0; G.forEach(r => r.g.visible = false); },
  };
}
