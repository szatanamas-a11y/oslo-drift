// Ruch uliczny: auta na siatce ulic, dwa tramwaje na pętli, zaparkowane samochody.
import * as THREE from 'three';
import { Buf } from './city.js';
import { phase } from './street.js';
import { PAINT, M, addGeo } from './bike.js';

const T4 = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));
const P = [[1, 1, 1], [0, .24, 0, 4]], GL = [[.012, .014, .017], [0, .06, 0, 0]], TR = [[.02, .02, .022], [0, .6, 0, 0]];
function loft(b, st, seg, mats) {                       // st[i] = lista punktów przekroju (połówka), lustro w x
  for (const s of [1, -1]) for (let q = 0; q < seg; q++) {
    const row = st.map(c => [c.p[q], c.p[q + 1], c.z]), N = [];
    for (let i = 0; i < st.length - 1; i++) { const a = row[i], c = row[i + 1]; const A = new THREE.Vector3(a[0][0], a[0][1], a[2]), B = new THREE.Vector3(a[1][0], a[1][1], a[2]), C = new THREE.Vector3(c[0][0], c[0][1], c[2]), D = new THREE.Vector3(c[1][0], c[1][1], c[2]); const n = D.sub(A).cross(B.sub(C)).normalize(); if (n.lengthSq() < .5) n.set(0, 1, 0); N.push(n); }
    for (let i = 0; i < st.length - 1; i++) {
      const m = mats(q, i), sm = k => { const n = N[i].clone(); if (N[k] && N[k].dot(N[i]) > .55 && mats(q, k) === m) n.add(N[k]); return n.normalize(); }, n0 = sm(i - 1), n1 = sm(i + 1), i0 = b.n;
      for (const [pt, z, n] of [[row[i][0], row[i][2], n0], [row[i][1], row[i][2], n0], [row[i + 1][1], row[i + 1][2], n1], [row[i + 1][0], row[i + 1][2], n1]]) b.v({ position: [pt[0] * s, pt[1], z], normal: [n.x * s, n.y, n.z], uv: [0, 0], aCol: m[0], aMat: m[1], aAO: .45 + .55 * Math.min(1, pt[1] / .7) });
      s > 0 ? b.quad(i0, i0 + 3, i0 + 2, i0 + 1) : b.quad(i0, i0 + 1, i0 + 2, i0 + 3);
    }
  }
}
function carGeo(van, lo = false) { // lo: wersja do cieni, odbić i z daleka, bez szprych i wnęk
  const b = new Buf(PAINT), S = van ? [[-2.2, .9, 1.0, 1.02, .80, .5], [-2.16, .95, 1.62, 1.72, .86, .70], [-1.3, .97, 1.78, 1.86, .9, .74], [.6, .97, 1.78, 1.86, .9, .74], [1.25, 1.0, 1.25, 1.3, .9, .74], [1.95, .85, .9, .95, .86, .7], [2.2, .55, .6, .62, .74, .6]]
    : [[-2.12, .82, .84, .86, .74, .5], [-2.02, .93, .97, 1.0, .84, .62], [-1.5, .95, 1.32, 1.38, .88, .60], [-.8, .94, 1.42, 1.47, .9, .62], [.15, .92, 1.40, 1.45, .9, .62], [1.0, .90, .93, .95, .89, .72], [1.75, .78, .80, .83, .86, .66], [2.1, .56, .58, .6, .76, .56]];
  const st = S.map(([z, belt, r0, r1, w, wr]) => ({ z, p: [[0, r1], [wr * .85, r1 - .01], [wr, r0], [w, belt], [w + .02, belt - .12], [w, .42], [w - .08, .24], [0, .22]] }));
  loft(b, st, 7, (q, i) => { if (q === 6) return TR; if (q === 5) return TR; const cab = van ? (i >= 1 && i <= 3) : (i >= 1 && i <= 4); if (q === 2 && cab) return GL; if (q <= 1 && !van && (i === 4 || i === 1)) return GL; if (q <= 1 && van && i === 3) return GL; return P; });
  for (const [z, d] of [[S[0][0], -1], [S.at(-1)[0], 1]]) { const e = d < 0 ? st[0].p : st.at(-1).p, i0 = b.n, pts = [...e.map(p => [p[0], p[1]]), ...e.slice(1, -1).reverse().map(p => [-p[0], p[1]])]; for (const p of pts) b.v({ position: [p[0], p[1], z], normal: [0, 0, d], uv: [0, 0], aCol: P[0], aMat: P[1], aAO: .8 }); for (let i = 1; i < pts.length - 1; i++) d > 0 ? b.tri(i0, i0 + i + 1, i0 + i) : b.tri(i0, i0 + i, i0 + i + 1); }
  const bx = (x, y, z, a, h, d, m) => addGeo(b, new THREE.BoxGeometry(a, h, d), m, T4(x, y, z)), hl = [[1, .93, .8], [0, .2, 7, 6]], tl = [[1, .03, .02], [0, .3, 3.4, 6]];
  const zf = van ? 2.16 : 2.02, zr = van ? -2.2 : -2.08; for (const s of [-1, 1]) { bx(s * .56, .60, zf + .02, .30, .07, .1, hl); bx(s * .56, .80, zr - .01, .34, .06, .08, tl); bx(s * .97, .98, van ? .95 : .72, .16, .11, .08, P); }
  if (!lo) bx(0, .78, zr - .03, 1.0, .02, .04, tl); bx(0, .5, zr - .06, .5, .11, .02, M.plate); bx(0, .42, zf + .11, .5, .11, .02, M.plate);
  for (const s of [-1, 1]) for (const z of [-1.32, 1.32]) { if (lo) { addGeo(b, new THREE.CylinderGeometry(.32, .32, .2, 9), M.rubber, T4(s * .79, .32, z, 0, 0, Math.PI / 2), .7); addGeo(b, new THREE.CircleGeometry(.2, 7), M.alu, T4(s * .897, .32, z, 0, s * Math.PI / 2, 0)); continue; } addGeo(b, new THREE.CylinderGeometry(.32, .32, .2, 16), M.rubber, T4(s * .79, .32, z, 0, 0, Math.PI / 2), .7); addGeo(b, new THREE.CylinderGeometry(.2, .2, .012, 10), M.alu, T4(s * .895, .32, z, 0, 0, Math.PI / 2)); for (let k = 0; k < 5; k++) addGeo(b, new THREE.BoxGeometry(.014, .05, .1), M.dark, T4(s * .903, .32, z, k * 1.2566).multiply(T4(0, 0, .13))); }
  return b.geo();
}
function tramGeo(end) {
  const b = new Buf(PAINT), L = 8.6, wh = [[.62, .72, .80], [0, .25, 0, 3]], bl = [[.02, .075, .22], [0, .25, 0, 3]], win = [[1, .84, .6], [0, .1, .85, 6]], bx = (x, y, z, a, h, d, m) => addGeo(b, new THREE.BoxGeometry(a, h, d), m, T4(x, y, z)), n = end ? 1.3 : 0;
  const st = [[-L / 2, 1], [L / 2 - n, 1], ...(end ? [[L / 2 - .5, .93], [L / 2, .72]] : [])].map(([z, k]) => ({ z, p: [[0, 3.42], [.95 * k, 3.38], [1.2 * k, 3.05], [1.24 * k, 1.05], [1.24 * k, .55], [1.18 * k, .28], [0, .28]] }));
  loft(b, st, 6, (q, i) => q === 2 && i > 0 ? GL : q >= 3 ? (q === 3 ? bl : TR) : wh);
  { const e = st.at(-1).p, i0 = b.n, pts = [...e, ...e.slice(1, -1).reverse().map(p => [-p[0], p[1]])]; for (const p of pts) b.v({ position: [p[0], p[1], L / 2], normal: [0, 0, 1], uv: [0, 0], aCol: end ? GL[0] : TR[0], aMat: end ? GL[1] : TR[1], aAO: 1 }); for (let i = 1; i < pts.length - 1; i++) b.tri(i0, i0 + i + 1, i0 + i); }
  for (const s of [-1, 1]) { for (let k = 0; k < 5; k++) { const z = -L / 2 + 1 + k * (L - n - 1.2) / 5 + .3; bx(s * 1.225, 2.05, z, .03, 1.25, k % 2 ? 1.25 : 1.0, win); if (k % 2) bx(s * 1.235, 1.05, z, .02, .8, 1.1, GL); } if (end) { bx(s * .62, .82, L / 2 + .02, .3, .12, .06, [[1, .95, .85], [0, .2, 9, 6]]); } }
  if (end) { bx(0, 3.0, L / 2 + .02, .9, .22, .04, [[1, .55, .1], [0, .3, 2.2, 6]]); } bx(0, 3.55, 0, 1.1, .22, 3.2, M.alu);
  return b.geo();
}

export function buildTraffic(C, paint, scene, nCars = 16) {
  const gA = carGeo(false), gB = carGeo(true), lA = carGeo(false, true), lB = carGeo(true, true), world = C.world, col = new THREE.Color(), O = new THREE.Object3D();
  let rnd = Math.random; const groups = new Map(); C.parked.forEach(p => { const k = Math.floor(p[0] / 90) + ',' + Math.floor(p[1] / 90) + (p[4] < .22 ? 'v' : 'c'); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(p); });
  const parked = [];
  for (const [k, l] of groups) { const m = new THREE.InstancedMesh(k.endsWith('v') ? gB : gA, paint, l.length); l.forEach((p, i) => { O.position.set(p[0], 0, p[1]); O.rotation.set(0, p[2], 0); O.updateMatrix(); m.setMatrixAt(i, O.matrix); m.setColorAt(i, col.setRGB(...p[3])); }); m.computeBoundingSphere(); m.userData.lod = k.endsWith('v') ? [gB, lB] : [gA, lA]; scene.add(m); parked.push(m); C.vis?.add(m, l); }
  const adj = new Map(), key = n => n + ''; for (const e of C.edges) for (const [a, b] of [[e.a, e.b], [e.b, e.a]]) { if (!adj.has(key(a))) adj.set(key(a), []); adj.get(key(a)).push({ to: b, e }); }
  const live = [new THREE.InstancedMesh(gA, paint, nCars), new THREE.InstancedMesh(gB, paint, nCars)]; live.forEach((m, i) => { m.userData.lod = i ? [gB, lB] : [gA, lA]; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); });
  const PAL = ['#c9ccd0', '#15181c', '#6b1c1a', '#2a4c70', '#b7b2a6', '#44505a'];
  const cars = []; for (let i = 0; i < nCars; i++) { const e = C.edges[(i * 7 + 3) % C.edges.length], f = i % 2, c = { a: f ? e.a : e.b, b: f ? e.b : e.a, e, s: e.L * .5, v: 0, van: i % 4 === 0, col: PAL[i % 6], prev: null, x: 0, z: 0, yaw: 0, top: 9 + rnd() * 4 }; cars.push(c); live[c.van ? 1 : 0].setColorAt(i, col.set(c.col)); live[c.van ? 0 : 1].setColorAt(i, col.set(c.col)); }
  const lane = (c, s, o) => { const A = C.node(...c.a), B = C.node(...c.b), L = Math.hypot(B[0] - A[0], B[1] - A[1]), tx = (B[0] - A[0]) / L, tz = (B[1] - A[1]) / L, off = Math.min(c.e.w * .42, 2.9); o.L = L; o.x = A[0] + tx * s - tz * off; o.z = A[1] + tz * s + tx * off; o.tx = tx; o.tz = tz; return o; };
  const t1 = {}, t2 = {};
  const choose = c => { const opt = adj.get(key(c.b)).filter(o => key(o.to) !== key(c.a)); return opt[rnd() * opt.length | 0] || adj.get(key(c.b))[0]; };
  const R = 11;
  const trams = [0, .5].map((f, i) => ({ s: f, dir: i ? -1 : 1, v: 7.5, stop: 0 })); const TL = [0]; for (let k = 0; k < C.tram.length; k++) { const a = C.tram[k], b = C.tram[(k + 1) % C.tram.length]; TL.push(TL[k] + Math.hypot(b[0] - a[0], b[1] - a[1])); } const total = TL.at(-1);
  const at = (s, off) => { s = ((s % total) + total) % total; let lo = 0, hi = TL.length - 1; while (hi - lo > 1) { const m = lo + hi >> 1; TL[m] <= s ? lo = m : hi = m; } const a = C.tram[lo], b = C.tram[(lo + 1) % C.tram.length], n0 = C.tramN[lo], n1 = C.tramN[(lo + 1) % C.tram.length], t = (s - TL[lo]) / (TL[lo + 1] - TL[lo]); return [a[0] + (b[0] - a[0]) * t + (n0[0] + (n1[0] - n0[0]) * t) * off, a[1] + (b[1] - a[1]) * t + (n0[1] + (n1[1] - n0[1]) * t) * off]; };
  const gE = tramGeo(true), gM = tramGeo(false), tm = trams.map(() => [gE, gM, gM, gE].map(g => { const m = new THREE.Mesh(g, paint); scene.add(m); return m; }));
  const dyn = world.dyn, mkBox = (o, x, z, yaw, hl, hw, vx, vz, top) => { const f = [Math.sin(yaw), Math.cos(yaw)], r = [f[1], -f[0]]; o.cx = x; o.cz = z; o.vx = vx; o.vz = vz; o.top = top; o.pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + f[0] * b * hl + r[0] * a * hw, z + f[1] * b * hl + r[1] * a * hw]); const p = o.pts, ar = (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]); if (ar < 0) p.reverse(); o.nrm = p.map((a, i) => { const b = p[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }); return o; };

  const clock = C.clock = { value: 0 }, api = { lim: 1e9 }; // lim: ile aut jeździ przy danej jakości
  // Wyścig we dwoje: ten sam los, te same kroki i wspólny zegar dają na obu telefonach identyczny ruch. Auta nie widzą wtedy graczy ani pieszych.
  let sync = null; const FAR = { x: 1e7, z: 1e7 }, RACE_CARS = Math.min(10, nCars);
  api.race = o => { sync = o ? { now: o.now, n: 0 } : null; rnd = Math.random; if (!o) return; let s = o.seed % 2147483646 + 1; rnd = () => (s = s * 16807 % 2147483647) / 2147483647; clock.value = 0;
    cars.forEach((c, i) => { const e = C.edges[(i * 7 + 3) % C.edges.length], f = i % 2; Object.assign(c, { a: f ? e.a : e.b, b: f ? e.b : e.a, e, s: e.L * .5, v: 0, next: null, x: 0, z: 0, yaw: 0, wait: 0, held: false, top: i < RACE_CARS ? 9 + rnd() * 4 : 10, off: false, gone: false }); });
    trams.forEach((t, i) => { t.s = i * .5; t.v = 7.5; }); step(0, FAR); };
  function update(dt, bike) {
    if (!sync) return step(dt, bike); const t = Math.max(0, sync.now()), n = Math.floor(t * 60); for (let k = Math.min(n - sync.n, 7200); k > 0; k--) step(1 / 60, FAR); sync.n = Math.max(sync.n, n);
    const r = cl01(t * 60 - n) / 60; cars.forEach((c, i) => { if (c.off || c.gone) return; O.position.set(c.x + Math.sin(c.yaw) * c.v * r, 0, c.z + Math.cos(c.yaw) * c.v * r); O.rotation.set(0, c.yaw, 0); O.scale.setScalar(1); O.updateMatrix(); live[c.van ? 1 : 0].setMatrixAt(i, O.matrix); });
    trams.forEach((t, i) => tm[i].forEach((m, k) => { const v = t.v * r, y = m.box.yaw; m.position.set(m.box.cx + Math.sin(y) * v, 0, m.box.cz + Math.cos(y) * v); }));
  }
  const cl01 = v => Math.min(1, Math.max(0, v));
  function step(dt, bike) {
    dyn.length = 0; clock.value = (clock.value + dt) % 3600;
    cars.forEach((c, i) => {
      { const far = Math.hypot(c.x - bike.x, c.z - bike.z) > 110; if (sync) c.off = i >= RACE_CARS; else if (far) c.off = i >= api.lim; if (c.off) { if (!c.gone) { c.gone = true; c.x = c.z = 1e6; O.scale.setScalar(0); O.updateMatrix(); for (const m of live) m.setMatrixAt(i, O.matrix); } return; } if (c.gone) { c.gone = false; lane(c, c.s, t1); if (!sync && Math.hypot(t1.x - bike.x, t1.z - bike.z) < 110) { c.gone = true; return; } } }
      lane(c, c.s, t1); let tgt = c.top; const L = t1.L, left = L - c.s;
      if (left < 26) tgt = Math.min(tgt, 5.2);
      const f = [Math.sin(c.yaw), Math.cos(c.yaw)];
      const ahead = (x, z, m) => { const dx = x - c.x, dz = z - c.z, a = dx * f[0] + dz * f[1], b = Math.abs(dx * f[1] - dz * f[0]); if (a > 0 && a < m && b < 2.1) tgt = Math.min(tgt, Math.max(0, (a - 6.2) * .9)); };
      ahead(bike.x, bike.z, 20); if (world.peds && !sync) for (const q of world.peds) if (Math.abs(q.x - c.x) < 18 && Math.abs(q.z - c.z) < 18) ahead(q.x, q.z, 15); for (const o of cars) if (o !== c) { const dot = Math.sin(o.yaw) * f[0] + Math.cos(o.yaw) * f[1]; if (dot > .3 || i > cars.indexOf(o)) ahead(o.x, o.z, 15); } for (const t of tm) for (const m of t) if (m.box) ahead(m.box.cx, m.box.cz, 16);
      c.wait = tgt < .4 ? (c.wait || 0) + dt : 0; if (c.wait > 6 && !c.held) tgt = 3;
      // światła: na czerwonym staje przed linią, na żółtym tylko, jeśli zdąży; auta za nim też czekają
      const off = C.sig?.get(key(c.b)); c.held = false; if (off !== undefined) { const ph = phase(clock.value, off, c.e.row !== undefined ? 0 : 1), d = left - ((key(c.b) === key(c.e.b) ? c.e.c1 : c.e.c0) + 2.9); if (ph && d > -1.2 && d < 26 && !(ph === 1 && d < c.v * .8)) { tgt = Math.min(tgt, Math.max(0, d * .8)); c.held = true; } }
      for (const o of cars) if (o !== c && o.held && o.v < 1 && Math.hypot(o.x - c.x, o.z - c.z) < 9 && (o.x - c.x) * f[0] + (o.z - c.z) * f[1] > 0 && Math.cos(o.yaw - c.yaw) > .7) c.held = true;
      c.v += Math.max(-9 * dt, Math.min(2.6 * dt, tgt - c.v)); c.s += c.v * dt;
      if (!c.next) c.next = choose(c);
      let x, z;
      if (left < R) {                                    // zakręt po krzywej Beziera
        const n = { a: c.b, b: c.next.to, e: c.next.e }; lane(c, L - R, t1); lane(n, R, t2); const u = Math.min(1, (c.s - (L - R)) / (R * 1.6)); const ix = t1.x + t1.tx * R, iz = t1.z + t1.tz * R, jx = t2.x - t2.tx * R, jz = t2.z - t2.tz * R, mx = (ix + jx) / 2, mz = (iz + jz) / 2, k = 1 - u;
        x = k * k * t1.x + 2 * k * u * mx + u * u * t2.x; z = k * k * t1.z + 2 * k * u * mz + u * u * t2.z;
        if (u >= 1) { c.a = c.b; c.b = c.next.to; c.e = c.next.e; c.s = R; c.next = null; }
      } else { x = t1.x; z = t1.z; }
      const dx = x - c.x, dz = z - c.z; if (dx * dx + dz * dz > 1e-5 && dx * dx + dz * dz < 25) { const w = Math.atan2(dx, dz); c.yaw += Math.atan2(Math.sin(w - c.yaw), Math.cos(w - c.yaw)) * Math.min(1, dt * 9); } else if (dx * dx + dz * dz >= 25) c.yaw = Math.atan2(t1.tx, t1.tz);
      c.x = x; c.z = z; O.position.set(x, 0, z); O.rotation.set(0, c.yaw, 0); O.scale.setScalar(1); O.updateMatrix(); live[c.van ? 1 : 0].setMatrixAt(i, O.matrix); O.scale.setScalar(0); O.updateMatrix(); live[c.van ? 0 : 1].setMatrixAt(i, O.matrix);
      dyn.push(mkBox(c.box ||= {}, x, z, c.yaw, 2.15, .92, Math.sin(c.yaw) * c.v, Math.cos(c.yaw) * c.v, 1.45)); c.box.van = c.van;
    }); live.forEach(m => m.instanceMatrix.needsUpdate = true);
    trams.forEach((t, i) => {
      const off = 1.75 * t.dir, H = at(t.s * total + t.dir * 7, off), D = Math.hypot(H[0] - bike.x, H[1] - bike.z), J = at(t.s * total, off), ah = (bike.x - J[0]) * (H[0] - J[0]) + (bike.z - J[1]) * (H[1] - J[1]) > 0; const tg = D < 14 && ah ? 0 : 8; t.v += Math.max(-5 * dt, Math.min(1.2 * dt, tg - t.v)); t.s = (t.s + t.dir * t.v * dt / total + 1) % 1;
      tm[i].forEach((m, k) => { const s0 = t.s * total - t.dir * k * 8.95, a = at(s0 + 4.3 * t.dir, off), b = at(s0 - 4.3 * t.dir, off); const yaw = Math.atan2(a[0] - b[0], a[1] - b[1]); m.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2); m.rotation.y = k === 3 ? yaw + Math.PI : yaw; dyn.push(mkBox(m.box ||= {}, m.position.x, m.position.z, yaw, 4.5, 1.27, Math.sin(yaw) * t.v, Math.cos(yaw) * t.v, 3.4)); m.box.yaw = yaw; });
    });
  }
  Object.assign(api, { update, parked, live, cars, tm }); return api;
}
