// Ruch bez grafiki: czy auta trzymają limit, odstęp i pasy i czy nie wjeżdżają na siebie. node test/traffic.mjs
import * as THREE from 'three'; globalThis.document = undefined;
import { buildTraffic } from '../js/traffic.js'; import { at, yawAt, L, LANES } from '../js/road.js';
const scene = { add() { } }, m = new THREE.MeshBasicMaterial();
for (const [name, v, u] of [['stoję na poboczu', 0, -14.6], ['jadę 100 środkiem', 27.8, -7.4], ['jadę 60 szybkim pasem', 16.7, -3.8], ['jadę 250', 69.4, -14.6]]) {
  const T = buildTraffic(m, m, m, scene, 50, 34), W = { dyn: [] }; let s = 5200, hit = 0, vmax = 0, changes = 0, rammed = 0, off = 0, same = 0, blink = 0; const was = new Map(), far = new Map(); const N = 60 * 90;
  for (let i = 0; i < N; i++) { const dt = 1 / 60; s += v * dt; if (s > L) s -= L; const [x, z] = at(s, u), y = yawAt(s); T.update(dt, { x, z, vx: Math.sin(y) * v, vz: Math.cos(y) * v }, W, true);
    for (const l of [T.own, T.opp]) for (let a = 0; a < l.length; a++) { const c = l[a]; vmax = Math.max(vmax, c.v); if (c.lat === 0 || (was.has(c) && c.to !== was.get(c) && c.lat < 1)) { if (was.get(c) !== c.to) changes++, c.sig || blink++; } was.set(c, c.to); if (Math.abs(Math.abs(c.u) - 7.4) > 4.2) off++;
      if (i % 6 === 0 && Math.abs(c.sd - s) < 1000) for (let b = a + 1; b < l.length; b++) { const d = l[b], q = Math.abs(((c.s - d.s + L * 1.5) % L) - L / 2); if (q < c.hl + d.hl - .05 && Math.abs(c.u - d.u) < c.hw + d.hw - .05) hit++; } }
    if (i > 300) for (const c of T.own) { const q = ((c.s - s + L * 1.5) % L) - L / 2; if (q < 0 && q > -(c.hl + 1.0) && Math.abs(c.u - u) < 1.1 && c.v > v + .5) rammed++; } }
  const n = [0, 1, 2].map(k => T.own.filter(c => c.lane === k).length); console.log(name.padEnd(24), 'maks km/h', (vmax * 3.6).toFixed(0), '| pasy', n.join('/'), '| zmiany pasa', changes, 'bez kierunku', blink, '| kolizje aut', hit, '| najechania na gracza', rammed, '| poza pasami', off, '| bryły', W.dyn.length);
}
