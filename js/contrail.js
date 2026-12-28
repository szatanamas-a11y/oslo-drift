// Smuga kondensacyjna: w chwili przekroczenia 100 km/h całą sylwetkę (motocykl, kierowca, plecak) owiewa na moment delikatna para.
// Cienkie wstęgi odrywają się z punktów na modelu, zostają w miejscu na ulicy i szybko znikają. Następna dopiero po zwolnieniu poniżej 92 km/h.
import * as THREE from 'three';
import { PACK } from './pack.js';
import { contrailMaterial } from './materials.js';
const V3 = THREE.Vector3, N = 26, LIFE = .65, sm = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
export const CON_V = 100, CON_LOW = 92, CON_T = 2.1; // km/h, km/h, sekundy
// punkty zaczepienia: [skąd, x, y, z, szerokość, siła]. Skąd: numer kości, 'r' rama, 'p' plecak. Każdy ma lustrzane odbicie, chyba że x = 0
const PX = PACK.W / 2, SRC = [
  [2, .20, .22, 0, 1, .8], [2, 0, .38, -.04, 1.5, .6], [3, .13, .06, 0, 1.2, .9], [4, .05, .02, 0, .9, .8], [6, .08, .02, .04, 1.1, .9], [7, .07, -.04, 0, .9, .5],
  ['p', PX, PACK.H, -PACK.D, .9, 1], ['p', PX * .45, PACK.H + .02, -PACK.D * .6, 2.6, .42], ['p', PX + .01, PACK.H * .55, -PACK.D * .7, 2.8, .42], ['p', PX, .03, -PACK.D, .9, .8],
  ['r', .24, .82, .45, 1.2, .8], ['r', .20, .52, .30, 1.8, .40], ['r', .09, .93, -.80, .8, .7], ['r', .11, .34, -.72, 1.4, .42]];

export class Contrail {
  constructor(scene) {
    this.lines = SRC.flatMap(([src, x, y, z, w, a]) => (x ? [1, -1] : [1]).map(s => ({ src: s < 0 && src > 2 ? src + 5 : src, o: new V3(x * s, y, z), w, a, pts: [] })));
    const M = this.lines.length, n = M * N * 2, g = new THREE.BufferGeometry(), ix = [], at = (k, w) => { const a = new THREE.BufferAttribute(new Float32Array(n * w), w); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; };
    this.P = at('position', 3); this.T = at('aT', 3); this.Q = at('aQ', 4); this.S = at('aS', 1); // aQ: strona, wiek 0-1, siła, metry wzdłuż toru; aS: szerokość
    for (let l = 0; l < M; l++) for (let i = 0; i < N; i++) { const a = (l * N + i) * 2; this.S.array[a] = this.S.array[a + 1] = this.lines[l].w; this.Q.array[a * 4] = -1; this.Q.array[a * 4 + 4] = 1; if (i < N - 1) ix.push(a, a + 1, a + 3, a, a + 3, a + 2); } g.setIndex(ix);
    const m = this.mesh = new THREE.Mesh(g, contrailMaterial()); m.frustumCulled = false; m.renderOrder = 5.5; m.visible = false; Object.assign(m.userData, { noShadow: 1, noRefl: 1 }); scene.add(m);
    this.k = 0; this.T0 = 1e9; this.armed = true; this.v = new V3(); this.d = new V3();
  }
  // bike: motocykl z postacią, pack: siatka plecaka, on: czy jedzie (po wypadku para już tylko dogasa)
  update(dt, bike, pack, kmh, on) {
    if (kmh < CON_LOW || !on) { this.armed = true; this.T0 = Math.max(this.T0, CON_T - .3); } else if (this.armed && kmh > CON_V) { this.armed = false; this.T0 = 0; }
    this.T0 += dt; this.k = on && this.T0 < CON_T ? sm(0, .22, this.T0) * (1 - sm(.7, CON_T, this.T0)) : 0; const emit = this.k > .004 && pack; if (!emit && !this.mesh.visible) return;
    const v = this.v, d = this.d, sp = kmh / 3.6, step = Math.max(.14, sp * LIFE / (N - 5)), B = emit ? bike.rag.get() : null, F = bike.frame.matrixWorld, e = F.elements; let any = 0;
    this.lines.forEach((L, l) => { const p = L.pts; for (const q of p) { q.t += dt; const h = Math.exp(-q.t * q.w) * dt; q.x += q.vx * dt + q.ox * h; q.y += q.vy * dt + q.oy * h; q.z += q.vz * dt + q.oz * h; } while (p.length && p[p.length - 1].t > LIFE) p.pop();
      if (emit) { v.copy(L.o); if (L.src === 'p') v.applyMatrix4(pack.matrixWorld); else if (L.src === 'r') v.applyMatrix4(F); else { const b = B[L.src].elements; v.transformDirection(F).multiplyScalar(L.o.length()); v.x += b[12]; v.y += b[13]; v.z += b[14]; }
        // para rozchyla się lekko na zewnątrz od osi motocykla
        d.set(v.x - e[12] - e[4] * .95, v.y - e[13] - e[5] * .95, v.z - e[14] - e[6] * .95); const f = d.x * e[8] + d.y * e[9] + d.z * e[10]; d.x -= e[8] * f; d.y -= e[9] * f; d.z -= e[10] * f; d.normalize().multiplyScalar(sp * .085);
        const r = () => Math.random() - .5, far = c => c ? Math.hypot(c.x - v.x, c.y - v.y, c.z - v.z) : 1e9; if (p[0] && far(p[0]) > 8) p.length = 0; const swap = far(p[1]) < step, c = swap ? p[1] : p[0];
        const q = { x: v.x, y: v.y, z: v.z, vx: r() * .5, vy: r() * .4, vz: r() * .5, t: 0, a: this.k * L.a, d: c ? c.d + far(c) : Math.random() * 50, w: sp / 3, ox: d.x, oy: d.y, oz: d.z }; if (swap) p[0] = q; else p.unshift(q); if (p.length > N) p.length = N; }
      const X = this.P.array, T = this.T.array, Q = this.Q.array, n = p.length; for (let i = 0; i < N; i++) { const j = (l * N + i) * 2; if (n < 2) { for (let s = 0; s < 2; s++) { X.fill(0, (j + s) * 3, (j + s) * 3 + 3); Q[(j + s) * 4 + 2] = 0; } continue; } any = 1; const q = p[Math.min(i, n - 1)], a = p[Math.max(0, Math.min(i, n) - 1)], b = p[Math.min(i + 1, n - 1)];
        for (let s = 0; s < 2; s++) { const k = (j + s) * 3, m = (j + s) * 4; X[k] = q.x; X[k + 1] = q.y; X[k + 2] = q.z; T[k] = b.x - a.x; T[k + 1] = b.y - a.y; T[k + 2] = b.z - a.z; Q[m + 1] = q.t / LIFE; Q[m + 2] = i >= n - 1 ? 0 : q.a; Q[m + 3] = q.d; } } });
    this.mesh.visible = !!any; if (any) this.P.needsUpdate = this.T.needsUpdate = this.Q.needsUpdate = true;
  }
  clear() { this.k = 0; this.T0 = 1e9; this.armed = true; for (const l of this.lines) l.pts.length = 0; this.mesh.visible = false; }
}
