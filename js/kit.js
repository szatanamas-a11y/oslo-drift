// Modularne fasady: zestaw elementów (obramienia okien, balkony, portale, pilastry, rynny, skrzynki z kwiatami),
// z których składa się każdą kamienicę. Jeden kształt na moduł, wspólny materiał, pula egzemplarzy tylko dla ścian w pobliżu.
import * as THREE from 'three';
import { newWall, cyl, ST } from './city.js';
const hash = n => { const s = Math.sin(n * 91.17) * 43758.5; return s - Math.floor(s); }, W = [1, 1, 1], IRON = { col: [.02, .02, .022], par: [.5, .5, 0, 0] };
// pudełko bez tyłu; o.col W = kolor kamienia budynku
function bx(b, x, y, z, hx, hy, hz, o = {}, skip = '') {
  const c = o.col || W, p = o.par || [0, .8, 0, 0], s = o.sty ?? ST.gen, f = (n, q) => { const i = b.n; for (const v of q) b.v({ position: [x + v[0] * hx, y + v[1] * hy, z + v[2] * hz], normal: n, uv: [v[0] * hx + v[2] * hz, v[1] * hy], aCol: c, aPar: p, aSty: s }); b.quad(i, i + 1, i + 2, i + 3); };
  f([0, 0, 1], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]); if (!skip.includes('t')) f([0, 1, 0], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]); if (!skip.includes('b')) f([0, -1, 0], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]);
  if (!skip.includes('s')) { f([1, 0, 0], [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]]); f([-1, 0, 0], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]); }
}
const make = f => { const b = newWall(); f(b); return b.geo(); };
const frame = (b, hw, hh, tw, sill) => { for (const s of [-1, 1]) bx(b, s * (hw + tw / 2), 0, .035, tw / 2, hh, .035, {}, 'tb'); bx(b, 0, hh + tw * .55, .045, hw + tw, tw * .55, .045); bx(b, 0, -hh - .08, .10, hw + sill, .06, .10); };
export const KIT = {
  okno: make(b => { frame(b, .56, 1.02, .16, .26); bx(b, 0, 1.42, .09, .86, .05, .09); for (const s of [-1, 1]) bx(b, s * .66, -1.22, .05, .06, .09, .05, {}, 't'); }),
  naczolek: make(b => { frame(b, .56, 1.02, .16, .26); bx(b, 0, 1.40, .10, .92, .05, .10); for (const s of [-1, 1]) bx(b, s * .72, 1.26, .06, .06, .12, .06, {}, 't');
    const f = (n, q) => { const i = b.n; for (const p of q) b.v({ position: p, normal: n, uv: [p[0], p[1]], aCol: W, aPar: [0, .8, 0, 0], aSty: ST.gen }); b.tri(i, i + 1, i + 2); if (q[3]) b.tri(i, i + 2, i + 3); }; f([0, 0, 1], [[-.92, 1.45, .15], [.92, 1.45, .15], [0, 1.82, .15]]); for (const s of [-1, 1]) { const q = [[s * .98, 1.45, 0], [s * .98, 1.45, .2], [0, 1.86, .2], [0, 1.86, 0]]; f([s * .39, .92, 0], s > 0 ? q.reverse() : q); } }),
  cegla: make(b => { bx(b, 0, -.97, .07, .74, .06, .07); bx(b, 0, 1.03, .035, .74, .11, .035); bx(b, 0, 1.06, .06, .10, .17, .06); }),
  pas: make(b => { bx(b, 0, -.85, .07, .46, .04, .07); bx(b, 0, .84, .05, .46, .03, .05); }),
  balkon: make(b => { bx(b, 0, .2, .5, 1.1, .08, .5); for (const s of [-1, 1]) { bx(b, s * .85, .02, .2, .06, .11, .2, {}, 't'); bx(b, s * 1.07, .72, .5, .02, .025, .48, IRON); for (let k = 0; k < 4; k++) bx(b, s * 1.07, .5, .14 + k * .24, .012, .24, .012, IRON, 'tb'); } bx(b, 0, 1.22, .97, 1.09, .025, .025, IRON); bx(b, 0, .34, .97, 1.09, .015, .015, IRON); for (const s of [-1, 1]) bx(b, s * 1.07, 1.22, .5, .025, .025, .48, IRON); for (let k = -5; k <= 5; k++) bx(b, k * .205, .78, .97, .012, .44, .012, IRON, 'tb'); }),
  kwiaty: make(b => { bx(b, 0, -1.0, .19, .52, .09, .10, { col: [.05, .035, .03] }); for (let k = 0; k < 7; k++) { const x = (k - 3) * .15, h = .07 + .05 * hash(k + 1); bx(b, x, -.88 + h * .5, .19 + .05 * (hash(k + 7) - .5), .075, h, .075, { col: [.035, .075, .022], par: [0, .95, 0, 0] }, 'b'); bx(b, x + .03, -.82 + h, .22, .045, .035, .045, { col: k % 3 ? [.55, .035, .06] : [.7, .5, .45], par: [0, .9, 0, 0] }, 'b'); } }),
  pilaster: make(b => { bx(b, 0, .5, .05, .15, .5, .05, {}, 'tb'); bx(b, 0, .05, .08, .19, .05, .08); bx(b, 0, .965, .08, .19, .035, .08); }),
  konsole: make(b => { for (const x of [-1 / 3, 0, 1 / 3]) bx(b, x, 0, .13, .035, .17, .13, {}, 't'); }),
  rynna: make(b => { cyl(b, 0, .11, 0, 1, .055, .055, 6, { col: [.16, .17, .17], par: [.7, .45, 0, 0] }); }),
  portal: make(b => { const D = { col: [.075, .038, .020], par: [0, .45, 0, 0] }, G = { col: [1, .78, .45], par: [.55, 0, 0, 0], sty: ST.emi }; bx(b, 0, 1.72, .03, 1.05, 1.72, .03); for (const s of [-1, 1]) { bx(b, s * .87, 1.35, .14, .14, 1.35, .14); bx(b, s * .87, 2.72, .17, .18, .06, .17); bx(b, s * .335, 1.18, .075, .325, 1.10, .02, D); for (const y of [.62, 1.62]) bx(b, s * .335, y, .10, .22, .36, .012, D); bx(b, s * .05, 1.12, .12, .012, .09, .02, { col: [.55, .42, .2], par: [1, .3, 0, 0] }); }
    bx(b, 0, 2.55, .07, .70, .20, .012, G); bx(b, 0, 2.32, .10, .73, .035, .04); bx(b, 0, 2.95, .19, 1.12, .10, .19); bx(b, 0, 3.10, .23, 1.2, .05, .23); bx(b, 0, .05, .30, 1.0, .07, .30, { col: [.30, .29, .28] }); bx(b, 0, 2.80, .38, .05, .05, .02, G); }),
};
const NAMES = Object.keys(KIT), ID = Object.fromEntries(NAMES.map((k, i) => [k, i])), CAP = { okno: 1100, naczolek: 420, cegla: 700, pas: 700, balkon: 130, kwiaty: 260, pilaster: 420, konsole: 700, rynna: 160, portal: 90 };
export class Facades {
  constructor(scene, mat, list) {
    this.f = list.map(q => this.plan(q)); this.lx = 1e9; this.lz = 0; this.la = 0; this.M = new THREE.Matrix4(); this.n = {};
    this.pool = NAMES.map(k => { const n = CAP[k], m = new THREE.InstancedMesh(KIT[k], mat, n); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); m.count = 0; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor.setUsage(THREE.DynamicDrawUsage); m.userData.noRefl = 1; if (k !== 'balkon' && k !== 'portal') m.userData.noShadow = 1; scene.add(m); return m; });
  }
  // plan ściany: [moduł, przesunięcie wzdłuż, wysokość, skala x, skala y]
  plan({ fa, n, t, L, f, seed, h, y0, shop, tri, modern, cc, balk, erk }) {
    const o = [], bays = Math.max(1, Math.round(L / (f.bay || 2.7))), bw = L / bays, H = k => hash(seed * 1.7 + k * 3.31), put = (m, s, y, sx = 1, sy = 1) => o.push(ID[m], s, y, sx, sy), sty = f.sty;
    if (sty === ST.plaster || sty === ST.brick || sty === ST.funkis) {
      const fancy = H(1) < .45, box_ = H(2) < .35, base = y0 + f.gf, top = Math.floor((h - f.gf + .01) / f.fh);
      for (let k = 0; k < bays; k++) { const s = (k + .5) * bw; for (let l = 0; l < top; l++) { if (erk === k && l < top - 1) continue; const cy = base + l * f.fh + f.fh * .5 + .05;
        if (sty === ST.plaster) put(fancy && l === 0 ? 'naczolek' : 'okno', s, cy, bw < 2.05 ? .75 : 1); else if (sty === ST.brick) put('cegla', s, cy); else put('pas', s, cy, bw);
        if (k === balk && l > 0) put('balkon', s, base + l * f.fh); else if (box_ && sty !== ST.funkis && H(k * 7 + l * 13 + 20) < .3) put('kwiaty', s, cy + (sty === ST.brick ? .12 : 0)); } }
      if (!modern) for (let k = 0; k < bays; k++) put('konsole', (k + .5) * bw, y0 + h - .92, bw);
    }
    if (!tri) { const dk = H(3) * bays | 0; if (!shop) put('portal', (dk + .5) * bw, y0); if (shop && !modern) for (let k = 0; k <= bays; k++) put('pilaster', Math.min(L - .16, Math.max(.16, k * bw)), y0, 1, f.gf - 1.12); if (!modern) put('rynna', .14, y0 + .1, 1, h - .9); }
    return { a: fa, n, t, L, o: new Float32Array(o), c: cc, m: [fa[0] + t[0] * L / 2, fa[1] + t[1] * L / 2] };
  }
  update(cam) {
    const e = cam.matrixWorld.elements, x = e[12], z = e[14], a = Math.atan2(-e[8], -e[10]); if (Math.hypot(x - this.lx, z - this.lz) < 2.5 && Math.abs(Math.sin((a - this.la) / 2)) < .08) return; this.lx = x; this.lz = z; this.la = a;
    const dx = Math.sin(a), dz = Math.cos(a), cnt = NAMES.map(() => 0), near = []; for (const q of this.f) { const u = q.m[0] - x, v = q.m[1] - z, d = Math.hypot(u, v); if (d > 84 + q.L / 2 || u * q.n[0] + v * q.n[1] > 0 || u * dx + v * dz < -14 - q.L / 2) continue; near.push([d, q]); }
    near.sort((p, q) => p[0] - q[0]); for (const [, q] of near) { const o = q.o, [nx, nz] = q.n; for (let i = 0; i < o.length; i += 5) { const m = this.pool[o[i]], k = cnt[o[i]]; if (k >= m.instanceMatrix.count) continue; cnt[o[i]]++; const A = m.instanceMatrix.array, j = k * 16, sx = o[i + 3], sy = o[i + 4], s = o[i + 1];
      A[j] = nz * sx; A[j + 1] = 0; A[j + 2] = -nx * sx; A[j + 3] = 0; A[j + 4] = 0; A[j + 5] = sy; A[j + 6] = 0; A[j + 7] = 0; A[j + 8] = nx; A[j + 9] = 0; A[j + 10] = nz; A[j + 11] = 0; A[j + 12] = q.a[0] + q.t[0] * s; A[j + 13] = o[i + 2]; A[j + 14] = q.a[1] + q.t[1] * s; A[j + 15] = 1; m.instanceColor.array.set(q.c, k * 3); } }
    this.pool.forEach((m, i) => { m.count = cnt[i]; for (const b of [m.instanceMatrix, m.instanceColor]) { b.clearUpdateRanges(); b.addUpdateRange(0, cnt[i] * b.itemSize); b.needsUpdate = true; } this.n[NAMES[i]] = cnt[i]; });
  }
}
