// Tłum: przechodnie chodzą chodnikami wokół kwartałów, przechodzą na pasach na swoim zielonym, mijają się, przystają na rozmowę
// i zawsze odskakują przed motocyklem. Kto zostanie za daleko z tyłu, wraca do puli i pojawia się dalej, poza kadrem.
import * as THREE from 'three';
import { phase } from './street.js';
const cl = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

// ---------- sylwetka: każdy pierścień to [x, y, z, promień x, promień z]; kość i kolor zapisane w wierzchołkach ----------
function person(seg) {
  const P = [], N = [], B = [], I = [];
  const loft = (R, bone, slot) => { const i0 = P.length / 3, n = R.length; for (let j = 0; j < n; j++) { const [x, y, z, a, b] = R[j], A = R[Math.max(0, j - 1)], C = R[Math.min(n - 1, j + 1)], dy = C[1] - A[1], dr = ((C[3] + C[4]) - (A[3] + A[4])) / 2; for (let i = 0; i <= seg; i++) { const t = i / seg * 6.2832, c = Math.cos(t), s = Math.sin(t); P.push(x + c * a, y, z + s * b); const ny = -dr * Math.sign(dy || 1), h = Math.abs(dy) + 1e-4, l = Math.hypot(c / a, s / b), nx = c / a / l * h, nz = s / b / l * h, q = Math.hypot(nx, ny, nz) || 1; N.push(nx / q, ny / q, nz / q); B.push(bone, slot); } }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < seg; i++) { const k = i0 + j * (seg + 1) + i; I.push(k, k + seg + 1, k + 1, k + 1, k + seg + 1, k + seg + 2); } };
  // kolory: 0 płaszcz, 1 spodnie, 2 skóra, 3 włosy, 4 buty, 5 czapka, 6 szalik, 7 plecak, 8 parasol, 9 rączka, 10 torba
  loft([[0, .80, 0, .10, .08], [0, .80, 0, .190, .130], [0, .95, 0, .180, .125], [0, 1.10, 0, .158, .110], [0, 1.28, .005, .190, .122], [0, 1.40, 0, .188, .108], [0, 1.465, -.005, .125, .080], [0, 1.50, 0, .062, .060]], 0, 0);
  loft([[0, 1.44, .005, .085, .080], [0, 1.475, .01, .098, .092], [0, 1.525, .01, .080, .078]], 0, 6); loft([[0, 1.46, 0, .048, .050], [0, 1.56, .008, .045, .050]], 1, 2);
  loft([[0, 1.525, .018, .020, .025], [0, 1.555, .018, .052, .062], [0, 1.61, .012, .072, .088], [0, 1.67, .006, .076, .094], [0, 1.72, 0, .066, .082], [0, 1.755, 0, .030, .040]], 1, 2); loft([[0, 1.61, .098, .012, .012], [0, 1.64, .102, .010, .010], [0, 1.66, .092, .006, .006]], 1, 2);
  loft([[0, 1.55, -.055, .052, .035], [0, 1.60, -.034, .080, .070], [0, 1.67, -.018, .086, .090], [0, 1.715, -.008, .080, .094], [0, 1.755, -.006, .058, .070], [0, 1.78, -.006, .010, .012]], 1, 3);
  loft([[0, 1.655, .002, .086, .104], [0, 1.69, 0, .090, .106], [0, 1.75, -.004, .074, .086], [0, 1.80, -.006, .034, .038], [0, 1.812, -.006, .004, .004]], 1, 5);
  for (const s of [-1, 1]) { const q = s > 0 ? 1 : 0; // +x to lewa ręka i noga
    loft([[s * .165, 1.43, 0, .035, .035], [s * .195, 1.405, 0, .062, .064], [s * .222, 1.26, 0, .054, .056], [s * .235, 1.12, 0, .047, .049]], 2 + q, 0); loft([[s * .235, 1.15, 0, .047, .049], [s * .242, 1.0, .005, .043, .045], [s * .245, .875, .01, .039, .041]], 4 + q, 0); loft([[s * .245, .885, .01, .028, .034], [s * .243, .82, .018, .030, .042], [s * .240, .765, .024, .014, .022]], 4 + q, 2);
    loft([[s * .085, .93, 0, .088, .102], [s * .092, .72, .004, .074, .086], [s * .094, .48, .008, .056, .064]], 6 + q, 1); loft([[s * .094, .50, .008, .056, .064], [s * .095, .34, -.004, .054, .064], [s * .095, .10, -.004, .046, .054]], 8 + q, 1);
    loft([[s * .096, .005, .045, .040, .125], [s * .096, .045, .045, .048, .135], [s * .096, .085, .020, .044, .090], [s * .096, .13, -.004, .044, .052]], 8 + q, 4); }
  loft([[0, 1.02, -.17, .11, .05], [0, 1.05, -.18, .135, .075], [0, 1.30, -.18, .130, .075], [0, 1.41, -.165, .10, .055], [0, 1.43, -.16, .02, .02]], 0, 7);
  loft([[-.265, .56, .01, .03, .09], [-.265, .58, .01, .045, .14], [-.262, .76, .015, .040, .12], [-.255, .78, .02, .008, .05]], 4, 10);
  loft([[-.16, 1.98, .16, .56, .56], [-.16, 2.08, .16, .42, .42], [-.16, 2.16, .16, .20, .20], [-.16, 2.19, .16, .01, .01]], 10, 8); loft([[-.16, 1.18, .16, .010, .010], [-.16, 2.17, .16, .008, .008]], 10, 9);
  const g = new THREE.InstancedBufferGeometry(), f = (k, a, w) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), w)); f('position', P, 3); f('normal', N, 3); f('aB', B, 2); g.setIndex(I); return g;
}

export class Crowd {
  constructor(scene, C, N, mk) { // mk: { mat, depth }
    this.C = C; this.a = []; this.s = 9; this.scr = new THREE.Frustum(); this.pm = new THREE.Matrix4(); this.sp = new THREE.Sphere(new THREE.Vector3(), 1.4); this.road = C.world.peds = []; this.t = 0; this.scared = 0; this.lim = 1e9; const R = this.R = () => (this.s = this.s * 16807 % 2147483647) / 2147483647;
    // krawędzie chodników: lane[k] to obwód kwartału w danej odległości od krawężnika
    const by = new Map(); this.cells = C.cells.filter(c => c.w.some(v => v > 0)); for (const c of this.cells) { by.set(c.i + ',' + c.j, c); c.lane = [1.95, 2.4, 2.85].map(o => C.insetPoly(c.slab, c.w.map(v => v ? o : 0))); }
    this.by = by; this.ed = []; const DI = [[0, -1], [1, 0], [0, 1], [-1, 0]]; for (const c of this.cells) for (let k = 0; k < 4; k++) if (c.w[k]) { const A = c.slab[k], B = c.slab[(k + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 12) continue; const row = k === 0 ? c.j : k === 2 ? c.j + 1 : -1; this.ed.push({ c, k, x: (A[0] + B[0]) / 2, z: (A[1] + B[1]) / 2, L, w: row === 3 ? 3.2 : row === C.cells.NZ ? 1.4 : 1 }); }
    this.DI = DI; this.N = N; for (let i = 0; i < N; i++) { const q = { i, x: 1e6, z: 0, y: .13, yaw: 0, v: 0, ph: R() * 6.28, sd: R(), sd2: R(), h: .92 + .15 * R(), top: 1.15 + .55 * R(), ln: 0, scare: 0, look: 0, talk: 0, side: 0 }; this.a.push(q); }
    this.m = [[person(10), 0], [person(5), 1]].map(([g, far]) => { const A = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); A.setUsage(THREE.DynamicDrawUsage); B.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iP', A); g.setAttribute('iV', B); const o = new THREE.Mesh(g, mk.mat); o.frustumCulled = false; o.userData.depthMat = mk.depth; if (far) o.userData.noShadow = 1; scene.add(o); return { o, g, A, B, n: 0 }; });
  }
  // nowe miejsce: chodnik w pobliżu gracza, poza kadrem albo daleko
  place(q, p, first) {
    const R = this.R; for (let n = 0; n < 14; n++) { const e = this.ed[R() * this.ed.length | 0], d0 = Math.hypot(e.x - p.x, e.z - p.z); if (d0 > 150 || R() > e.w / 3.2 + .1) continue; const u = .1 + .8 * R(); q.ln = R() * 3 | 0; const L = e.c.lane[q.ln], A = L[e.k], B = L[(e.k + 1) % 4], x = A[0] + (B[0] - A[0]) * u, z = A[1] + (B[1] - A[1]) * u, d = Math.hypot(x - p.x, z - p.z); if (d > 135 || d < 9) continue;
      if (!first && d < 100) { this.sp.center.set(x, 1, z); if (this.scr.intersectsSphere(this.sp) && !(this.vis && this.vis.hid(x, z, 1.5, 2))) continue; } if (this.C.world.collide(x, z, .4, .2)) continue;
      Object.assign(q, { x, z, c: e.c, k: e.k, d: R() < .5 ? 1 : -1, scare: 0, look: 0, cross: null, talk: 0, v: 0, side: 0, y: .13 }); q.yaw = Math.atan2((B[0] - A[0]) * q.d, (B[1] - A[1]) * q.d); if (R() < .16) q.talk = 6 + 20 * R(); return true; } return false;
  }
  target(q) { const L = q.c.lane[q.ln]; return L[(q.k + (q.d > 0 ? 1 : 0)) % 4]; }
  corner(q) { // na rogu: dalej wokół kwartału, przez ulicę albo z powrotem
    const R = this.R, n = (q.k + (q.d > 0 ? 1 : 3)) % 4, c = q.c; // sąsiednia krawędź tego samego kwartału; jej ulicę można przejść
    if (c.w[q.k] && c.w[n] && R() < .55) { const di = this.DI[n], o = this.by.get((c.i + di[0]) + ',' + (c.j + di[1])), K = (q.k + (q.d > 0 ? 1 : 0)) % 4; if (o && o.w[(n + 2) % 4]) { // przejście na wprost przez ulicę n
        const A = c.slab[n], B = c.slab[(n + 1) % 4], back = K === n ? 0 : 1, l = Math.hypot(B[0] - A[0], B[1] - A[1]), t = [(B[0] - A[0]) / l * (back ? -1 : 1), (B[1] - A[1]) / l * (back ? -1 : 1)], S = K === n ? A : B, nn = [t[1] * (back ? 1 : -1) * -1, 0], out = [(B[1] - A[1]) / l, -(B[0] - A[0]) / l], w = c.w[n] * 2, off = 4.8 + (R() - .5) * 1.8; nn[1] = 0;
        const p1 = [S[0] + t[0] * off - out[0] * .55, S[1] + t[1] * off - out[1] * .55], p2 = [p1[0] + out[0] * (w + 1.1), p1[1] + out[1] * (w + 1.1)], row = n === 0 || n === 2, nd = [c.i + (K === 1 || K === 2 ? 1 : 0), c.j + (K >= 2 ? 1 : 0)];
        q.cross = { st: 0, p1, p2, o, k: q.k, sig: this.C.sig.get(nd + ''), axis: row ? 0 : 1, w }; return; } }
    if (c.w[n] && this.R() < .9) { q.k = n; } else q.d = -q.d;
  }
  free(cr) { // czy można wejść na jezdnię
    if (cr.sig !== undefined) { const u = (((this.C.clock.value + cr.sig + cr.axis * 10) % 20) + 20) % 20; return phase(this.C.clock.value, cr.sig, cr.axis) === 2 && u < 18.8 - cr.w / 1.9 && u > 9.3; }
    const mx = (cr.p1[0] + cr.p2[0]) / 2, mz = (cr.p1[1] + cr.p2[1]) / 2; for (const o of this.C.world.dyn) { const dx = mx - o.cx, dz = mz - o.cz, v = Math.hypot(o.vx, o.vz); if (v > 1 && Math.hypot(dx, dz) < 22 && (dx * o.vx + dz * o.vz) / v > -3) return false; if (Math.hypot(dx, dz) < 6) return false; } return true;
  }
  update(dt, p, ride) { // p: motocykl, ride: czy ktoś nim jedzie
    dt = Math.min(dt, .05); this.t += dt; const W = this.C.world, bs = ride ? p.speed : 0, bx = bs > 1 ? p.vx / bs : Math.sin(p.yaw), bz = bs > 1 ? p.vz / bs : Math.cos(p.yaw), A = this.a; this.road.length = 0; this.scared = Math.max(0, this.scared - dt); let moved = 0; if (!this.init) { this.init = 1; for (const q of A) this.place(q, p, true); }
    for (const q of A) { const px = q.x - p.x, pz = q.z - p.z, D = Math.hypot(px, pz); if (q.i >= this.lim) { if (!q.c || D > 80) { q.c = null; continue; } } /* niższa jakość: nadmiar znika dopiero daleko od gracza */ if (D > 145 || !q.c) { if (moved++ < 5) this.place(q, p, false); if (!q.c || D > 400) continue; } q.D = D; if (D > 70 && (q.i + (this.f || 0)) % 3) { q.x += Math.sin(q.yaw) * q.v * dt; q.z += Math.cos(q.yaw) * q.v * dt; q.ph += q.v * dt * 4.3; continue; } // dalecy myślą co trzecią klatkę
      let tx, tz, sp = q.top; const cr = q.cross; if (q.talk > 0) { q.talk -= dt; sp = 0; }
      if (cr) { const g = cr.st < 2 ? cr.p1 : cr.p2; tx = g[0]; tz = g[1]; let d = Math.hypot(tx - q.x, tz - q.z); if (cr.st === 0 && d < .7) cr.st = 1; if (cr.st === 1) { if (this.free(cr)) { cr.st = 2; tx = cr.p2[0]; tz = cr.p2[1]; d = Math.hypot(tx - q.x, tz - q.z); } else { sp = 0; tx = cr.p2[0]; tz = cr.p2[1]; } } if (cr.st === 2) { sp = Math.max(1.75, q.top * 1.2); if (d < .7) { q.c = cr.o; const same = (q.k + 2) % 4; q.cross = null; /* po drugiej stronie idzie dalej w tym samym kierunku */ if (!q.c.w[q.k]) { q.k = q.c.w[same] ? same : [0, 1, 2, 3].find(k => q.c.w[k]); q.d = this.R() < .5 ? 1 : -1; } const T = this.target(q); tx = T[0]; tz = T[1]; } else this.road.push(q); } }
      else { const T = this.target(q); tx = T[0]; tz = T[1]; if (Math.hypot(tx - q.x, tz - q.z) < 1.3) this.corner(q); }
      let dx = tx - q.x, dz = tz - q.z, l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; let vx = dx * sp, vz = dz * sp;
      // wymijanie: każdy schodzi w prawo z drogi komuś z naprzeciwka i nie wchodzi nikomu na plecy
      for (const o of A) if (o !== q) { const ox = o.x - q.x, oz = o.z - q.z; if (ox > 2.4 || ox < -2.4 || oz > 2.4 || oz < -2.4) continue; const d = Math.hypot(ox, oz); if (d > 2.4 || d < 1e-3) continue; const f = (ox * dx + oz * dz) / d, c = (ox * dz - oz * dx) / d; if (sp > 0 && f > .35) { const op = Math.cos(o.yaw - Math.atan2(dx, dz)) < 0 || o.v < .3, k = (1 - d / 2.4) * (op ? 1.5 : .5), s = Math.abs(c) < .25 ? -1 : -Math.sign(c); vx += dz * s * k; vz -= dx * s * k; if (!op && d < 1 && o.v < q.v + .2) { vx *= .7; vz *= .7; } } if (d < .62) { const k = (.62 - d) * 3; vx -= ox / d * k; vz -= oz / d * k; } }
      // motocykl: kto jest na jego drodze, ucieka w bok, a potem ogląda się za nim
      if (ride && D < 26) { const al = px * bx + pz * bz, la = px * bz - pz * bx, warn = 1.8 + bs * 1.15; if (bs > 2.2 && al > -.8 && al < warn && Math.abs(la) < 1.5 + .02 * bs) { if (!q.scare) this.scared = .4; q.scare = .75; q.side = Math.abs(la) < .15 ? (q.side || 1) : Math.sign(la); if (W.solid(q.x + bz * q.side * 1.2, q.z - bx * q.side * 1.2, .3, 1)) q.side = -q.side; q.talk = 0; } if (D < 1.25 && bs <= 2.2) { vx += px / D * 1.6; vz += pz / D * 1.6; } }
      if (q.scare > 0) { q.scare -= dt; vx = bz * q.side * 4.6 + bx * .6; vz = -bx * q.side * 4.6 + bz * .6; if (q.scare <= 0) q.look = 1.2 + 1.4 * this.R(); } else if (q.look > 0) { q.look -= dt; vx = vz = 0; }
      for (const o of W.dyn) { const ax = q.x - o.cx, az = q.z - o.cz; if (ax > 9 || ax < -9 || az > 9 || az < -9) continue; const v = Math.hypot(o.vx, o.vz); if (v < 1.5) continue; const al = (ax * o.vx + az * o.vz) / v, la = (ax * o.vz - az * o.vx) / v; if (al > 0 && al < 3 + v && Math.abs(la) < 1.6) { const s = Math.sign(la) || 1; vx = o.vz / v * s * 3.6; vz = -o.vx / v * s * 3.6; } }
      const V = Math.hypot(vx, vz), k = 1 - Math.exp(-dt * (q.scare > 0 ? 16 : 6)); q.mx = (q.mx || 0) + (vx - (q.mx || 0)) * k; q.mz = (q.mz || 0) + (vz - (q.mz || 0)) * k; q.x += q.mx * dt; q.z += q.mz * dt; q.v = Math.hypot(q.mx, q.mz);
      const want = q.look > 0 ? Math.atan2(p.x - q.x, p.z - q.z) : V > .25 ? Math.atan2(vx, vz) : q.talk > 0 ? q.yaw : Math.atan2(dx, dz); q.yaw += wrap(want - q.yaw) * Math.min(1, dt * (q.scare > 0 ? 14 : 5)); q.ph += q.v * dt * (q.v > 2.4 ? 3 : 4.3);
      if (D < 90) { const h = W.collide(q.x, q.z, .27, .2); if (h && !(h.p && h.p.dynq)) { q.x += h.nx * h.depth; q.z += h.nz * h.depth; } }
      if (ride) { const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw), rx = q.x - p.x, rz = q.z - p.z, al = cl(rx * fx + rz * fz, -1, 1), ex = rx - fx * al, ez = rz - fz * al, d = Math.hypot(ex, ez); if (d < .72) { const u = d > .02 ? 1 / d : 0, sx = u ? ex * u : fz, sz = u ? ez * u : -fx; q.x += sx * (.72 - d); q.z += sz * (.72 - d); q.scare = Math.max(q.scare, .3); q.side = Math.sign(sx * bz - sz * bx) || 1; } } // nikt nigdy nie wpada pod koła
      const gy = Math.max(0, W.height(q.x, q.z, .2)); q.y += (gy - q.y) * Math.min(1, dt * 12); }
    this.f = (this.f || 0) + 1;
  }
  draw(cam, vis) {
    this.vis = vis; this.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.scr.setFromProjectionMatrix(this.pm); const e = cam.matrixWorld.elements, [n0, f0] = this.m; n0.n = f0.n = 0;
    for (const q of this.a) { if (!q.c) continue; const d = Math.hypot(q.x - e[12], q.z - e[14]); if (d > 150) continue; if (d > 14) { this.sp.center.set(q.x, 1, q.z); if (!this.scr.intersectsSphere(this.sp) || vis && vis.lx !== undefined && vis.hid(q.x, q.z, 1, 2.2)) continue; } const m = d < 24 ? n0 : f0, k = m.n++ * 4; m.A.array.set([q.x, q.z, q.yaw, q.ph], k); m.B.array.set([Math.min(2, q.v / 1.4), q.h, q.sd + (q.talk > 0 ? 2 : 0), q.y], k); }
    for (const m of this.m) { m.g.instanceCount = m.n; m.o.visible = m.n > 0; for (const b of [m.A, m.B]) { b.clearUpdateRanges(); b.addUpdateRange(0, m.n * 4); b.needsUpdate = true; } }
  }
}
