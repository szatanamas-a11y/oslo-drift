// Bot przejeżdża autostradą, wymijając auta, także przez szew pętli. node test/bot.mjs <ziarno> [km/h]
import * as THREE from 'three'; globalThis.document = undefined;
import { buildRoad, at, inv, yawAt, L, RAIL } from '../js/road.js'; import { BikePhysics, ChaseCamera, wrapPi } from '../js/physics.js'; import { buildTraffic } from '../js/traffic.js';
let seed = +process.argv[2] || 1; const vt = (+process.argv[3] || 170) / 3.6; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const C = buildRoad(), W = C.world, m = new THREE.MeshBasicMaterial(), T = buildTraffic(m, m, m, { add() { } }, 50, 34), b = new BikePhysics(W), cam = new ChaseCamera(); cam.aspect = 2.16; cam.fovBase = 50;
b.reset(...at(5000, -14.6), yawAt(5000)); const rel = (a, q) => ((a - q + L * 1.5) % L) - L / 2; let tu = -14.6, st = { m: 0, uderzenia: 0, mocne: 0, zaBarierą: 0, petle: 0, vmax: 0, minął: 0, zmianToru: 0, zlaWysokosc: 0 }, jerk = 0, last = 0; const G = process.argv[4] ? [-14.6] : [-11, -9.2, -7.4, -5.6, -3.8];
for (let t = 0; t < 120; t += 1 / 60) {
  const [s, u] = inv(b.x, b.z); let bestS = -1e9; for (const g of G) { let free = 160; for (const c of T.cars) if (!c.opp) { const d = ((c.s - s + L * 1.5) % L) - L / 2; if (d > -5 && d < free + 3 && Math.abs(c.u - g) < c.hw + .85) free = Math.max(0, d - 3); if (d > -4 && d < 9 && (c.u - u) * (c.u - g) < 0) free = 0; } const q = free - 6 * Math.abs(g - u) - 2 * Math.abs(g - tu); if (q > bestS) bestS = q, tu = g, last = free; }
  if (tu !== st.t0) st.zmianToru++; st.t0 = tu; for (const c of T.own) { const d = rel(c.s, s); if (c.p > 0 && d <= 0 && d > -20) st.minął++; c.p = d; }
  const v = Math.max(b.speed, 6), Y = yawAt(s) + Math.max(-.3, Math.min(.3, (tu - u) / (v * .8))), vy = b.speed > 3 ? Math.atan2(b.vx, b.vz) : b.yaw, er = wrapPi(Y - vy), lim = Math.min(vt, 26 + Math.max(0, last - 18) * .45);
  T.update(1 / 60, b, W, true); b.step(1 / 60, { steer: Math.max(-1, Math.min(1, -er * 5 + b.r * .35)), gas: b.speed < lim ? 1 : 0, brake: b.speed > lim + 4 ? .6 : 0 }); cam.update(1 / 60, b, W); st.m += b.speed / 60; st.vmax = Math.max(st.vmax, b.kmh);
  if (b.impact > 2) st.uderzenia++; if (b.impact > 7) st.mocne++; if (C.outside(b.x, b.z)) st.zaBarierą++; if (Math.abs(b.y) > .6 && !b.air) st.zlaWysokosc++; if (b.z > L) { b.z -= L; cam.reset(); st.petle++; }
  if (!isFinite(b.x + b.z + b.yaw + cam.pos[0])) throw 'NaN'; }
for (const k in st) st[k] = +st[k].toFixed(1); console.log('ziarno', process.argv[2], JSON.stringify(st));
