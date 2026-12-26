// gaz w poślizgu: ile zmienia prędkość i kierunek jazdy. node test/gas.mjs [plik fizyki]
import path from 'path'; const { BikePhysics, PANIGALE, SPEC } = await import(path.resolve(process.argv[2] || 'js/physics.js'));
const W = { height: () => 0, gradient: () => [0, 0], grip: 1, collide: () => null, hit: () => null, push: () => null };
const world = new Proxy(W, { get: (t, k) => k in t ? t[k] : () => null });
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), dir = b => Math.atan2(b.vx, b.vz);
const run = (S, kmh, entry, after, T = 2) => { const b = new BikePhysics(world, S); b.reset(0, 0, 0); b.vz = kmh / 3.6; b.gear = Math.min(5, Math.floor(kmh / 45)); const st = (s, i) => { for (let k = 0; k < s * 60; k++) b.step(1 / 60, i); };
  st(.4, { steer: 0, gas: .5, brake: 0, lift: 0 });
  if (entry === 'drift') { st(.35, { steer: 1, gas: 1, brake: 0, lift: 0 }); st(.15, { steer: 1, gas: 0, brake: 0, lift: 0 }); st(.45, { steer: 1, gas: 1, brake: 0, lift: 0 }); } else st(.7, { steer: 1, gas: 0, brake: 1, lift: 0 });
  const v0 = b.speed * 3.6, b0 = b.beta; let d = dir(b), tot = 0, bs = []; for (let k = 0; k < T * 60; k++) { b.step(1 / 60, { brake: 0, lift: 0, ...after }); const e = dir(b); tot += wrap(e - d); d = e; if (k % 30 === 29) bs.push(b.beta.toFixed(2)); }
  return `v ${v0.toFixed(0)}→${(b.speed * 3.6).toFixed(0)} skręt toru ${(-tot * 57.3 / T).toFixed(0)}°/s β ${b0.toFixed(2)} | ${bs.join(' ')} ${b.sliding ? 'S' : '-'}`; };
for (const [n, S] of [['PANI', PANIGALE], ['SVART', SPEC]]) for (const kmh of [60, 100, 150]) for (const e of ['drift', 'hamulec']) { console.log(`\n${n} ${kmh} ${e}`); for (const [l, a] of [['bez gazu, gałka w skręt', { steer: 1, gas: 0 }], ['GAZ, gałka w skręt', { steer: 1, gas: 1 }], ['GAZ, pół gałki', { steer: .5, gas: 1 }], ['GAZ, gałka prosto', { steer: 0, gas: 1 }], ['GAZ, pół kontry', { steer: -.45, gas: 1 }], ['GAZ, pełna kontra', { steer: -1, gas: 1 }]]) console.log('  ' + l.padEnd(26), run(S, kmh, e, a)); }
