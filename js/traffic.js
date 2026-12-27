// Ruch na autostradzie zgodny z przepisami: limit 110 km/h, bezpieczny odstęp, jazda prawym pasem, wyprzedzanie lewym z kierunkowskazem.
// Auta są pulą stałej wielkości: kto wyjedzie poza zasięg, wraca przed albo za motocykl.
import * as THREE from 'three';
import { L, LANES, BAY, at, inv, yawAt } from './road.js';
import { carGeo, carBox, MIX, COLORS, KINDS } from './cars.js';

const AHEAD = 760, BEHIND = -260, V = [23.5, 27, 30.4], clamp = (v, a, b) => Math.min(b, Math.max(a, v)); // prędkości pasów: 85, 97, 109 km/h
const rel = (a, b) => ((a - b + L * 1.5) % L) - L / 2;
export function buildTraffic(paint, pools, blob, scene, nOwn = 46, nOpp = 30, nIdle = 3) {
  const rnd = Math.random, col = new THREE.Color(), O = new THREE.Object3D(), bag = MIX.flatMap(([k, n]) => Array(n).fill(k)), cars = []; let bi = 0; for (let i = bag.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [bag[i], bag[j]] = [bag[j], bag[i]]; }
  const G = Object.fromEntries(KINDS.map(k => [k, [carGeo(k), carGeo(k, true)]])), N = nOwn + nOpp + nIdle, mesh = {};
  for (const k of KINDS) mesh[k] = [0, 1].map(q => { const m = new THREE.InstancedMesh(G[k][q], paint, N); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); m.instanceColor.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.count = 0; if (!q) m.userData.lod = G[k]; scene.add(m); return m; });
  const pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), pools, N * 2); pool.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 6), 3); pool.instanceMatrix.setUsage(THREE.DynamicDrawUsage); pool.instanceColor.setUsage(THREE.DynamicDrawUsage); pool.frustumCulled = false; pool.count = 0; pool.renderOrder = 1.6; Object.assign(pool.userData, { noShadow: 1, noRefl: 1 }); scene.add(pool);
  const under = new THREE.InstancedMesh(pool.geometry, blob, N); under.instanceMatrix.setUsage(THREE.DynamicDrawUsage); under.frustumCulled = false; under.count = 0; under.renderOrder = 1.4; Object.assign(under.userData, { noShadow: 1, noRefl: 1 }); scene.add(under);
  const paintOf = k => { const l = k.startsWith('model') ? COLORS.tesla : k === 'sprinter' ? COLORS.van : COLORS.def; col.set(l[rnd() * l.length | 0]); return [Math.min(.98, col.r), Math.min(.98, col.g), Math.min(.98, col.b)]; };
  const make = opp => { const kind = bag[bi++ % bag.length], [hl, hw, h] = carBox(kind); return { kind, hl, hw, h, col: paintOf(kind), opp, lane: 0, to: 0, from: 0, lat: 1, sig: 0, blink: 0, think: rnd() * 1.2, brk: 0, v: 25, v0: 25, s: 0, x: 0, z: 0, yaw: 0, u: 0, acc: 0, bias: (rnd() - .5) * .3, box: { van: h > 1.5 } }; };
  for (let i = 0; i < N; i++) cars.push(make(i >= nOwn && i < nOwn + nOpp));
  const own = cars.slice(0, nOwn), opp = cars.slice(nOwn, nOwn + nOpp), idle = cars.slice(nOwn + nOpp), uOf = (c, l) => LANES[l] * (c.opp ? -1 : 1);
  const setLane = (c, l) => { c.lane = c.to = c.from = l; c.lat = 1; c.sig = 0; c.blink = 0; c.v0 = (V[l] + (rnd() - .5) * 2.4) * (c.kind === 'sprinter' ? .94 : 1); c.v0 = Math.min(c.v0, 30.5); c.v = c.v0; };
  // odległość do sąsiadów na danym pasie: [luka z przodu, prędkość z przodu, luka z tyłu, prędkość z tyłu]
  const P = { s: 0, u: 0, v: 0, hl: 1.05, on: false }, F = new Float64Array(4);
  const scan = (c, list, lane) => {
    F[0] = F[2] = 999; F[1] = F[3] = c.v; const d = c.opp ? -1 : 1, u = uOf(c, lane);
    const see = (s, v, hl) => { const q = rel(s, c.s) * d; if (q > 0) { const g = q - hl - c.hl; if (g < F[0]) { F[0] = g; F[1] = v; } } else { const g = -q - hl - c.hl; if (g < F[2]) { F[2] = g; F[3] = v; } } };
    for (const o of list) if (o !== c && (o.lane === lane || o.to === lane)) see(o.s, o.v, o.hl);
    if (P.on && Math.abs(P.u - u) < 1.75) see(P.s, P.v * d, P.hl); return F;
  };
  const place = (c, list, s0, lo, hi) => { // wolne miejsce w podanym zakresie
    for (let k = 0; k < 14; k++) { const l = c.kind === 'sprinter' ? (rnd() < .7 ? 0 : 1) : [0, 0, 1, 1, 1, 2, 2][rnd() * 7 | 0]; c.s = s0 + lo + (hi - lo) * rnd(); setLane(c, l); scan(c, list, l); if (F[0] > 16 && F[2] > 16) return; }
    c.s = s0 + L / 2; // brak miejsca: czeka daleko stąd i próbuje w następnej klatce
  };
  // zepsute auta na poboczu, na awaryjnych: pobocze nie jest wolnym pasem. Omijają zatoki i siebie nawzajem.
  const park = (c, s0, lo, hi) => { c.haz = 1; c.v = c.acc = 0; c.brk = 0; for (let k = 0; k < 20; k++) { c.s = (((s0 + lo + (hi - lo) * rnd()) % L) + L) % L; if (BAY.every(b => Math.abs(rel(c.s, b)) > 170) && idle.every(o => o === c || Math.abs(rel(o.s, c.s)) > 170)) return; } c.s = s0 + L / 2; };
  const clear = s => { for (const c of idle) if (Math.abs(rel(c.s, s)) < 60) park(c, s, 380, AHEAD); }; // przed powrotem gracza na pobocze
  const seed = s0 => { for (const [list, a, b] of [[own, BEHIND + 20, AHEAD - 30], [opp, -90, AHEAD]]) { for (const c of list) c.s = s0 + 1e5, c.lane = c.to = 9; for (const c of list) place(c, list, s0, a, b); } for (const c of idle) c.s = s0 + 1e5; for (const c of idle) park(c, s0, 160, AHEAD); };
  // jeden krok kierowcy
  const drive = (c, list, dt) => {
    scan(c, list, c.to); let gap = F[0], vl = F[1]; if (c.to !== c.lane && c.lat < .7) { scan(c, list, c.lane); if (F[0] < gap) { gap = F[0]; vl = F[1]; } }
    const st = 2.6 + Math.max(0, c.v * 1.45 + c.v * (c.v - vl) / 4.2), a = 1.7 * (1 - (c.v / c.v0) ** 4 - (gap < 200 ? (st / Math.max(gap, .4)) ** 2 : 0)), acc = clamp(a, -8.5, 1.7); // model IDM: dystans rośnie z prędkością
    c.acc += (acc - c.acc) * Math.min(1, dt * 8); c.v = Math.max(0, c.v + c.acc * dt); c.brk = c.acc < -.9 || c.v < .3 ? 1 : c.acc > -.4 ? 0 : c.brk;
    // zmiana pasa: najpierw kierunkowskaz, po chwili ruch, i tylko wtedy, gdy jest miejsce
    const safe = l => { scan(c, list, l); return F[0] > 9 + c.v * .5 + Math.max(0, c.v - F[1]) * 2 && F[2] > 7 + F[3] * .35 + Math.max(0, F[3] - c.v) * 3; };
    c.think -= dt; if (c.think <= 0 && c.sig === 0 && c.lat >= 1) { c.think = .7 + rnd() * .8; const slow = gap < 22 + c.v * 1.3 && vl < c.v0 - 1.5; // lane 0 = prawy skrajny
      if (slow && c.lane < (c.kind === 'sprinter' ? 1 : 2) && safe(c.lane + 1)) { c.sig = 1; c.blink = 1.3; }
      else if (!slow && c.lane > 0) { scan(c, list, c.lane - 1); if ((F[0] > 95 || F[1] > c.v0) && safe(c.lane - 1)) { c.sig = -1; c.blink = 1.3; } } }
    if (c.sig && c.lat >= 1) { c.blink -= dt; if (c.blink <= 0) { if (safe(c.lane + c.sig)) { c.from = c.lane; c.to = c.lane + c.sig; c.lat = 0; } else { c.sig = 0; c.think = 1; } } }
    if (c.lat < 1) { c.lat = Math.min(1, c.lat + dt / 3.4 * clamp(c.v / 12, 0, 1)); if (c.lat >= 1) { c.lane = c.to; c.sig = 0; c.v0 = Math.min(30.5, V[c.lane] + (rnd() - .5) * 2.4) * (c.kind === 'sprinter' ? .94 : 1); } }
    c.s += c.v * dt * (c.opp ? -1 : 1) * .995;
  };
  const Q = [0, 0], mkBox = (o, x, z, yaw, hl, hw, vx, vz, top) => { const f = [Math.sin(yaw), Math.cos(yaw)], r = [f[1], -f[0]]; o.cx = x; o.cz = z; o.vx = vx; o.vz = vz; o.top = top; o.pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + f[0] * b * hl + r[0] * a * hw, z + f[1] * b * hl + r[1] * a * hw]); const p = o.pts, ar = (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]); if (ar < 0) p.reverse(); o.nrm = p.map((a, i) => { const b = p[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }); return o; };
  function update(dt, b, world, on = true) {
    [P.s, P.u] = inv(b.x, b.z); P.on = on; P.v = b.vz * Math.cos(yawAt(P.s)) + b.vx * Math.sin(yawAt(P.s)); if (!update.init) { update.init = 1; seed(P.s); }
    const n = Math.max(1, Math.ceil(dt / .035)); for (let k = 0; k < n; k++) { for (const c of own) drive(c, own, dt / n); for (const c of opp) drive(c, opp, dt / n); }
    // kto wypadł z zasięgu, wjeżdża od nowa: daleko z przodu, a gdy stoimy lub jedziemy wolno, także z tyłu
    for (const c of own) { const d = rel(c.s, P.s); if (d < BEHIND) place(c, own, P.s, AHEAD - 130, AHEAD); else if (d > AHEAD + 10) place(c, own, P.s, BEHIND, BEHIND + 60); }
    for (const c of opp) { const d = rel(c.s, P.s); if (d < -150) place(c, opp, P.s, AHEAD - 130, AHEAD + 40); else if (d > AHEAD + 60) place(c, opp, P.s, -150, -120); }
    for (const c of idle) { const d = rel(c.s, P.s); if (d < -120 || d > AHEAD + 60) park(c, P.s, AHEAD - 160, AHEAD); }
    if (world) world.dyn.length = 0;
    for (const c of cars) {
      const t = c.lat, e = t * t * (3 - 2 * t), u0 = uOf(c, c.from), u1 = uOf(c, c.to), d = c.opp ? -1 : 1; c.u = c.haz ? -15.1 + c.bias * .5 : (c.lat < 1 ? u0 + (u1 - u0) * e : u1) + c.bias; c.s = ((c.s % L) + L) % L; const s = P.s + rel(c.s, P.s); at(s, c.u, Q); c.x = Q[0]; c.z = Q[1]; c.sd = s;
      c.yaw = yawAt(s) + (c.opp ? Math.PI : 0) + (c.lat < 1 ? (u1 - u0) * 6 * t * (1 - t) / 3.4 / Math.max(c.v, 6) * d : 0);
      if (world && Math.abs(s - P.s) < 75) world.dyn.push(mkBox(c.box, c.x, c.z, c.yaw, c.hl, c.hw, Math.sin(c.yaw) * c.v, Math.cos(c.yaw) * c.v, c.h > 2 ? 2.55 : 1.45));
    }
  }
  // co i w jakiej dokładności narysować; cam: kamera z tej klatki
  const cnt = {}; function draw(cam, near = 42) {
    const e = cam.matrixWorld.elements, x = e[12], y = e[13], z = e[14], fx = -e[8], fz = -e[10], fl = Math.hypot(fx, fz) || 1; for (const k of KINDS) cnt[k] = [0, 0]; let q = 0, w = 0;
    for (const c of cars) { const dx = c.x - x, dz = c.z - z, d = Math.hypot(dx, dz), f = (dx * fx + dz * fz) / fl; if (d > 26 && f < d * .25) continue;
      const lo = d > near ? 1 : 0, m = mesh[c.kind][lo], i = cnt[c.kind][lo]++; O.position.set(c.x, 0, c.z); O.rotation.set(clamp(-c.acc * .0045, -.012, .03), c.yaw, 0, 'YXZ'); O.scale.setScalar(1); O.updateMatrix(); m.setMatrixAt(i, O.matrix); m.instanceColor.setXYZ(i, c.col[0] + 2 * c.brk, c.col[1] + (c.sig > 0 || c.haz ? 2 : 0), c.col[2] + (c.sig < 0 || c.haz ? 2 : 0));
      if (d < 260) { O.rotation.set(0, c.yaw, 0); O.position.y = .022; O.scale.set(c.hw * 2.45, 1, c.hl * 2.2); O.updateMatrix(); under.setMatrixAt(w++, O.matrix); }
      if (d < 230) { const s = Math.sin(c.yaw), k = Math.cos(c.yaw); // plamy światła na asfalcie: reflektory z przodu, czerwony odblask z tyłu
        O.rotation.set(0, c.yaw, 0); O.position.set(c.x + s * (c.hl + 8.5), .03, c.z + k * (c.hl + 8.5)); O.scale.set(5.2, 1, 17); O.updateMatrix(); pool.setMatrixAt(q, O.matrix); pool.instanceColor.setXYZ(q++, 1, .9, .74); O.rotation.set(0, c.yaw + Math.PI, 0); O.position.set(c.x - s * (c.hl + 1.9), .032, c.z - k * (c.hl + 1.9)); O.scale.set(3.6, 1, 4.2); O.updateMatrix(); pool.setMatrixAt(q, O.matrix); const b = .5 + 1.5 * c.brk; pool.instanceColor.setXYZ(q++, b, b * .05, b * .03); } }
    for (const k of KINDS) for (const l of [0, 1]) { const m = mesh[k][l]; m.count = cnt[k][l]; m.visible = m.count > 0; if (m.count) m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; }
    under.count = w; under.instanceMatrix.needsUpdate = true; pool.count = q; pool.instanceMatrix.needsUpdate = pool.instanceColor.needsUpdate = true; void y;
  }
  return { update, draw, clear, cars, own, opp, idle, mesh, seed, get player() { return P; } };
}
