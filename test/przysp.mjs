// przyspieszanie: na wprost i w poślizgu z gałką, po 2 s od tej samej prędkości. node test/przysp.mjs
import { BikePhysics, PANIGALE, SPEC } from '../js/physics.js';
const world = new Proxy({ height: () => 0, gradient: () => [0, 0], grip: 1 }, { get: (t, k) => k in t ? t[k] : () => null });
for (const [n, S] of [['PANI', PANIGALE], ['SVART', SPEC]]) for (const kmh of [60, 100, 150]) { const out = []; for (const s of [0, .5, 1]) { const b = new BikePhysics(world, S); b.vz = kmh / 3.6; b.gear = Math.min(5, Math.floor(kmh / 45)); const st = (q, i) => { for (let k = 0; k < q * 60; k++) b.step(1 / 60, { steer: 0, gas: 0, brake: 0, lift: 0, ...i }); };
  st(.4, { gas: .5 }); if (s) { st(.3, { steer: 1, gas: 1 }); st(.1, { steer: 1 }); st(.3, { steer: 1, gas: 1 }); } else st(.7, { gas: 1 }); const a = b.kmh; st(2, { steer: s, gas: 1 }); out.push(`${s ? 'poślizg ' + s : 'prosto'} ${a.toFixed(0)}→${b.kmh.toFixed(0)}`); } console.log(n, out.join(' | ')); }
