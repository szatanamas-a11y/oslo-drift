// czy kółko w miejscu wciąż wychodzi: z jakiej prędkości i jaką drogą. node test/kolko.mjs
import { BikePhysics, PANIGALE, SPEC } from '../js/physics.js';
const world = new Proxy({ height: () => 0, gradient: () => [0, 0], grip: 1 }, { get: (t, k) => k in t ? t[k] : () => null });
for (const [n, S] of [['PANI', PANIGALE], ['SVART', SPEC]]) for (const kmh of [0, 25, 40, 50, 60, 80]) for (const m of ['gaz', 'gaz+hamulec']) {
  const b = new BikePhysics(world, S); b.vz = kmh / 3.6; const st = (s, i) => { let t = 0; for (let k = 0; k < s * 60; k++) { b.step(1 / 60, { steer: 0, gas: 0, brake: 0, lift: 0, ...i }); t += 1; } };
  if (m === 'gaz') { st(.4, { steer: 1, gas: 1 }); st(.15, { steer: 1 }); st(3.5, { steer: 1, gas: 1 }); } else st(3.5, { steer: 1, gas: 1, brake: 1 });
  console.log(n, kmh, m.padEnd(12), 'kółko', b.donut.toFixed(2), 'v', b.kmh.toFixed(0), 'obrót', (b.r * 57.3).toFixed(0) + '°/s'); }
