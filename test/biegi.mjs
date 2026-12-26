// szarpnięcie przy zmianie biegów: ruch przód-tył i kiwnięcie w czasie. node test/biegi.mjs
import { BikePhysics, PANIGALE, SPEC } from '../js/physics.js';
const world = new Proxy({ height: () => 0, gradient: () => [0, 0], grip: 1 }, { get: (t, k) => k in t ? t[k] : () => null });
for (const S of [PANIGALE, SPEC]) { const b = new BikePhysics(world, S); let g = 0, o = [], n = 0; for (let k = 0; k < 900; k++) { b.step(1 / 60, { steer: 0, gas: 1, brake: 0, lift: 0 }); if (b.gear !== g) { if (o.length) console.log(g, o.join(' ')); g = b.gear; n = 30; o = [(k / 60).toFixed(1) + 's', b.kmh.toFixed(0) + 'km/h']; } if (n-- > 0 && n % 2) o.push((b.hic * 100).toFixed(0)); } console.log(g, o.join(' ')); }
