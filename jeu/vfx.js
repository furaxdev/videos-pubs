// Effets spéciaux du jeu : anneaux de choc, explosions, orbes, traînées, étincelles, fissures, aura, poussière, images rémanentes.
// Tout est en pool (rien n'est créé pendant l'animation). Unités : studs (1 stud = S mètres).
import * as THREE from 'three';
import { S, lerp, clamp } from './anim.js';

const add = (sc, m) => { sc.add(m); m.visible = false; return m; };
const addi = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, toneMapped: false }, o));
const solide = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false }, o));
const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, emissive: c, emissiveIntensity: .55, transparent: true, roughness: .35, fog: false }, o));

export function makeVFX(sc, N = {}) {
  const n = Object.assign({ ring: 16, sphere: 12, orb: 10, spark: 220, crack: 26, aura: 90, dust: 90, ghost: 10, beam: 6, decal: 8, bolt: 60, slash: 10, chain: 40, swarm: 60, dalle: 30, ruban: 16 }, N);
  const V = { live: [], shake: 0, flash: null, chroma: 0, now: 0 };

  const P = {
    ring: Array.from({ length: n.ring }, () => add(sc, new THREE.Mesh(new THREE.TorusGeometry(1, .035, 10, 64), addi('#8dff4a')))),
    disc: Array.from({ length: n.ring }, () => add(sc, new THREE.Mesh(new THREE.RingGeometry(.55, 1, 64), addi('#8dff4a')))),
    sphere: Array.from({ length: n.sphere }, () => add(sc, new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), addi('#8dff4a', { side: THREE.FrontSide })))),   // FrontSide : invisible quand la caméra est dedans
    orb: Array.from({ length: n.orb }, () => { const g = new THREE.Group(); sc.add(g); g.visible = false; g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), solide('#8dff4a', { opacity: 1 }))); g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 1), addi('#c8ff8a', { opacity: .35 }))); return g; }),
    spark: Array.from({ length: n.spark }, () => add(sc, new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), addi('#c8ff8a')))),
    bolt: Array.from({ length: n.bolt }, () => add(sc, new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), addi('#eaffd0')))),
    crack: Array.from({ length: n.crack }, () => add(sc, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), solide('#101a0a', { opacity: .9 })))),
    crackG: Array.from({ length: n.crack }, () => add(sc, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), addi('#9dff5a', { opacity: .55 })))),
    aura: Array.from({ length: n.aura }, () => add(sc, new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), addi('#b6ff6e')))),
    dust: Array.from({ length: n.dust }, () => add(sc, new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: '#cfc6b0', transparent: true, roughness: 1, fog: false })))),
    decal: Array.from({ length: n.decal }, () => add(sc, new THREE.Mesh(new THREE.CircleGeometry(1, 48), addi('#8dff4a', { opacity: .35 })))),
    dalle: Array.from({ length: n.dalle }, () => { const m = add(sc, new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#8d959f', roughness: .9, transparent: true }))); m.castShadow = true; m.receiveShadow = true; return m; }),
    ruban: Array.from({ length: n.ruban }, () => add(sc, new THREE.Mesh(new THREE.TorusGeometry(1, .055, 8, 40, Math.PI * .55), addi('#ff5cf0')))),
    slash: Array.from({ length: n.slash }, () => add(sc, new THREE.Mesh(new THREE.TorusGeometry(1, .07, 8, 48, Math.PI * .85), addi('#bfefff')))),
    chain: Array.from({ length: n.chain }, () => add(sc, new THREE.Mesh(new THREE.TorusGeometry(.5, .17, 6, 12), addi('#b07aff')))),
    swarm: Array.from({ length: n.swarm }, () => add(sc, new THREE.Mesh(new THREE.TetrahedronGeometry(1, 0), solide('#2a1838', { opacity: .95 })))),
    beam: Array.from({ length: n.beam }, () => { const g = new THREE.Group(); sc.add(g); g.visible = false; g.add(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), addi('#8dff4a'))); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 1, 16, 1, true), addi('#ffffff'))); return g; }),
  };
  const libre = (k) => { for (const o of P[k]) if (!o.visible && !o.__busy) return o; const o = P[k][0]; return o; };
  const C = (c) => new THREE.Color(c);
  const symT = {};
  const symbole = (nom) => { if (symT[nom]) return symT[nom]; const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'); x.translate(256, 256); x.fillStyle = '#ffffff';
    if (nom === 'biohazard') { for (let i = 0; i < 3; i++) { x.save(); x.rotate(i * 2.094); x.beginPath(); x.arc(0, -120, 74, 0, 7); x.arc(0, -120, 40, 0, 7, true); x.fill(); x.restore(); } x.beginPath(); x.arc(0, 0, 46, 0, 7); x.arc(0, 0, 24, 0, 7, true); x.fill(); x.lineWidth = 14; x.strokeStyle = '#ffffff'; x.beginPath(); x.arc(0, 0, 210, 0, 7); x.stroke(); }
    else if (nom === 'mark') { x.lineWidth = 22; x.strokeStyle = '#ffffff'; x.beginPath(); x.arc(0, 0, 150, 0, 7); x.stroke(); x.beginPath(); x.arc(0, 0, 70, 0, 7); x.stroke(); for (let i = 0; i < 4; i++) { x.save(); x.rotate(i * 1.5708); x.fillRect(-11, -230, 22, 70); x.restore(); } }
    else if (nom === 'rune') { x.lineWidth = 10; x.strokeStyle = '#ffffff'; [240, 196, 96].forEach(R2 => { x.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * 6.283; x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * R2, Math.sin(a) * R2); } x.stroke(); });
      for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; x.beginPath(); x.moveTo(Math.cos(a) * 96, Math.sin(a) * 96); x.lineTo(Math.cos(a) * 240, Math.sin(a) * 240); x.stroke(); }
      for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * 6.283; x.save(); x.translate(Math.cos(a) * 218, Math.sin(a) * 218); x.rotate(a); x.fillRect(-7, -16, 14, 32); x.restore(); }
      x.lineWidth = 16; x.beginPath(); x.arc(0, 0, 60, 0, 7); x.stroke(); }
    else { x.lineWidth = 18; x.strokeStyle = '#ffffff'; x.beginPath(); x.arc(0, 0, 190, 0, 7); x.stroke(); for (let i = 0; i < 12; i++) { x.save(); x.rotate(i * .5236); x.fillRect(-9, -240, 18, 60); x.restore(); } }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; symT[nom] = t; return t; };

  // ---- émetteurs -------------------------------------------------------
  // p = position en studs [x,y,z] (monde), r = rayon en studs
  function emit(type, o = {}) {
    const e = Object.assign({ type, t0: V.now, dur: .5, col: '#8dff4a', p: [0, 0, 0], r: 6, from: 0 }, o);
    e.obj = [];
    if (type === 'ring' || type === 'disc') { const m = libre(type === 'ring' ? 'ring' : 'disc'); m.__busy = 1; e.obj = [m]; m.material.color = C(e.col); }
    else if (type === 'sphere') { const m = libre('sphere'); m.__busy = 1; e.obj = [m]; m.material.color = C(e.col); }
    else if (type === 'orb') { const m = libre('orb'); m.__busy = 1; e.obj = [m]; m.children[0].material.color = C(e.col); m.children[1].material.color = C(e.col2 || e.col); }
    else if (type === 'decal') { const m = libre('decal'); m.__busy = 1; e.obj = [m]; m.material.color = C(e.col); m.material.map = e.sym ? symbole(e.sym) : null; m.material.needsUpdate = true; }
    else if (type === 'beam') { const m = libre('beam'); m.__busy = 1; e.obj = [m]; m.children[0].material.color = C(e.col); }
    else if (type === 'dalles') { const q = e.n || 14; for (let i = 0; i < q; i++) { const m = libre('dalle'); m.__busy = 1; e.obj.push(m); } e.seed = e.obj.map((_, i) => [i / q * 6.28 + (Math.random() - .5) * .5, .45 + Math.random() * .75, (Math.random() - .5) * 1.4, .6 + Math.random() * .8]); }
    else if (type === 'rubans') { const q = e.n || 8; for (let i = 0; i < q; i++) { const m = libre('ruban'); m.__busy = 1; m.material.color = C(e.col); e.obj.push(m); } e.seed = e.obj.map((_, i) => [i / q * 6.28, .4 + Math.random() * 1.2, .7 + Math.random() * .7, Math.random() * 6.28]); }
    else if (type === 'slash') { const q = e.n || 1; for (let i = 0; i < q; i++) { const m = libre('slash'); m.__busy = 1; m.material.color = C(e.col); e.obj.push(m); } }
    else if (type === 'chain') { const q = e.n || 14; for (let i = 0; i < q; i++) { const m = libre('chain'); m.__busy = 1; m.material.color = C(e.col); e.obj.push(m); } }
    else if (type === 'swarm') { const q = e.n || 28; for (let i = 0; i < q; i++) { const m = libre('swarm'); m.__busy = 1; m.material.color = C(e.col); e.obj.push(m); } e.seed = e.obj.map(() => [Math.random() * 6.28, Math.random() * 6.28, .5 + Math.random()]); }
    else if (type === 'implode') { const q = e.n || 30; for (let i = 0; i < q; i++) { const m = libre('spark'); m.__busy = 1; m.material.color = C(e.col); e.obj.push(m); } e.seed = e.obj.map(() => [Math.random() * 6.28, Math.random() * 1.4 - .2, .5 + Math.random()]); }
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
        const m = e.obj[0]; m.visible = true; const k2 = e.plat === false ? .55 : 1, R = k2 * (e.from + (e.r - e.from) * (1 - Math.pow(1 - u, 2.4))) * S;
        m.position.set(pos[0] * S, pos[1] * S + .01, pos[2] * S); m.scale.set(R, R, R * (e.type === 'ring' ? 1 : 1));
        if (e.plat !== false) m.rotation.set(-Math.PI / 2, 0, e.spin ? now * e.spin : 0); else { m.rotation.set(0, e.ry || 0, 0); }
        m.material.opacity = (e.op || .85) * Math.pow(q, e.fade || 1.1);
        if (e.type === 'ring') m.scale.z = R * .25;
      } else if (e.type === 'sphere') {
        const m = e.obj[0]; m.visible = true; const R = (e.tenu ? e.r * Math.min(1, u * 8) * (1 + .04 * Math.sin(now * 18)) : (e.from + (e.r - e.from) * (1 - Math.pow(1 - u, 2.6)))) * S;
        m.position.set(pos[0] * S, pos[1] * S, pos[2] * S); m.scale.setScalar(R); m.rotation.y = e.tenu ? now * .8 : 0; m.material.opacity = (e.op || .4) * (e.tenu ? (u > .85 ? (1 - u) / .15 : Math.min(1, u * 8)) : Math.pow(q, 1.6));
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
      } else if (e.type === 'dalles') {
        e.obj.forEach((m, i) => { const [a, sp, tilt, ph] = e.seed[i]; m.visible = true;
          const R = (e.r || 9) * (.35 + .65 * sp), mo = Math.min(1, u * (e.vite || 5)), fin = u > .88 ? (1 - u) / .12 : 1, L = (e.w || 3.2) * sp;
          m.position.set(pos[0] * S + Math.cos(a) * R * S, pos[1] * S + (mo * (.5 + sp * 1.3) - .25) * S, pos[2] * S + Math.sin(a) * R * S);
          m.scale.set(L * S, .45 * S, L * S);
          m.rotation.set(tilt * mo * .9, a + ph, (ph - .5) * mo * .8);
          m.material.opacity = fin; });
      } else if (e.type === 'rubans') {
        e.obj.forEach((m, i) => { const [a, hh, sp, ph] = e.seed[i]; m.visible = true;
          const w = now * (e.vit || 2.2) * sp + a, R = (e.r || 4.5) * (.6 + .4 * Math.sin(w * .7 + ph)) * Math.min(1, u * 3) * S;
          m.position.set(pos[0] * S, pos[1] * S + (hh * (e.h || 4) * (.3 + .7 * (Math.sin(w * .5 + ph) * .5 + .5))) * S, pos[2] * S);
          m.scale.set(R, R, R); m.rotation.set(Math.PI / 2 + Math.sin(w * .4) * .5, w, Math.cos(w * .33) * .6);
          m.material.opacity = (e.op || .85) * (u > .8 ? (1 - u) / .2 : Math.min(1, u * 4)); });
      } else if (e.type === 'slash') {
        e.obj.forEach((m, i) => { m.visible = true; const R = .45 * (e.r || 5) * (e.grow === false ? 1 : (.5 + .5 * Math.min(1, u * 3))) * S, a = (e.a0 || 0) + i * (e.pas || .5);
          const d = e.vole ? (e.vole * u) : 0; const f = [Math.sin(e.ry || 0), 0, Math.cos(e.ry || 0)];
          m.position.set(pos[0] * S + f[0] * d * S, pos[1] * S, pos[2] * S + f[2] * d * S);
          m.rotation.set(e.plat ? -Math.PI / 2 : (e.incl || 0), (e.ry || 0) + (e.tourne ? now * e.tourne : 0), a + (e.spin ? now * e.spin : 0));
          m.scale.set(R, R, R * (e.ep || .35)); m.material.opacity = (e.op || .9) * (u < .12 ? u / .12 : Math.pow(1 - (u - .12) / .88, 1.3)); });
      } else if (e.type === 'chain') {
        const a = pos, b = e.vers2 || [pos[0], pos[1], pos[2] + 10];
        e.obj.forEach((m, i) => { const f = i / (e.obj.length - 1), vis2 = f <= Math.min(1, u * 2.2); m.visible = vis2; if (!vis2) return;
          m.position.set(lerp(a[0], b[0], f) * S, (lerp(a[1], b[1], f) + Math.sin(f * 9 + now * 6) * .22) * S, lerp(a[2], b[2], f) * S);
          m.rotation.set(Math.PI / 2, 0, i % 2 ? 0 : Math.PI / 2); m.scale.setScalar(.55 * S * 2); m.material.opacity = .9 * (u > .8 ? (1 - u) / .2 : 1); });
      } else if (e.type === 'swarm') {
        e.obj.forEach((m, i) => { const [a, b2, sp] = e.seed[i]; m.visible = true; const R = (e.r || 4) * (.4 + .6 * Math.sin(u * Math.PI)) * sp * S, w = now * 5 * sp;
          const d = e.vole ? e.vole * u : 0, f = [Math.sin(e.ry || 0), 0, Math.cos(e.ry || 0)];
          m.position.set(pos[0] * S + f[0] * d * S + Math.cos(a + w) * R, pos[1] * S + Math.sin(b2 + w * 1.4) * R * .7, pos[2] * S + f[2] * d * S + Math.sin(a + w) * R);
          m.scale.setScalar(.16 * sp * S * 2); m.rotation.set(w, w * 1.3, 0); m.material.opacity = .9 * Math.sin(Math.min(1, u * 1.6) * Math.PI) + .1; });
      } else if (e.type === 'implode') {
        e.obj.forEach((m, i) => { const [a, h, sp] = e.seed[i]; m.visible = true; const d = (e.r || 12) * sp * Math.pow(1 - u, 1.4) * S;
          m.position.set(pos[0] * S + Math.cos(a) * d, pos[1] * S + h * d * .5, pos[2] * S + Math.sin(a) * d);
          const L = .22 * sp * S * 2 * (1 - u * .4); m.scale.set(L * 2.4, L * .5, L * .5); m.rotation.set(0, -a, h * .4); m.material.opacity = .9 * Math.min(1, u * 3) * (u > .85 ? (1 - u) / .15 : 1); });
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
