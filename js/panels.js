// Panele nadwozia z obrysów: wielokąt z rzutu bocznego dostaje szerokość w(px, py),
// fazowaną krawędź i ściankę. Obrys zostaje dokładny, a krawędzie ostre.
// Współrzędne obrysów to piksele zdjęcia bocznego: 430 px = 1 m, ziemia na y = 612.
import * as THREE from 'three';
const len = Math.hypot, mn = Math.min, mx = Math.max;
export const pz = x => (x - 185) / 430 - .677, py = y => (612 - y) / 430;
export const ux = z => (z + .677) * 430 + 185, uy = y => 612 - y * 430;

// zaokrąglanie narożników (Chaikin); punkt z trzecią liczbą = 1 zostaje ostry
export function smooth(pts, it = 2, closed = true) {
  let p = pts.map(q => [q[0], q[1], q[2] || 0]);
  for (let k = 0; k < it; k++) {
    const o = [], n = p.length;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = p[i], b = p[(i + 1) % n];
      if (a[2] || (!closed && i === 0)) o.push(a); else o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25, 0]);
      if (!b[2] && (closed || i < n - 2)) o.push([a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75, 0]);
      else if (!closed && i === n - 2) o.push(b);
    }
    p = o;
  }
  return p;
}
const clean = p => p.filter((a, i) => { const b = p[(i + 1) % p.length]; return len(a[0] - b[0], a[1] - b[1]) > 1e-5; });
const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
const edgeN = (a, b) => { const l = len(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
const clip = (p, ax, v, s) => { const o = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], da = (a[ax] - v) * s, db = (b[ax] - v) * s; if (da >= 0) o.push(a); if (da >= 0 !== db >= 0) { const t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return o; };

// o: { w: (px,py)=>pół szerokości, bev: [wcięcie, spadek], steps: 1 = faza, >1 = łuk, inner: x ściany wewn. (płat),
//      m: materiał lub (px,py)=>materiał, rim: materiał krawędzi, crown: wypukłość ścianki, side: 1 | -1 | 0 (obie), it }
export function panel(b, pts, o) {
  const it = o.it ?? 2; let P = clean(smooth(pts, it).map(q => [pz(q[0]), py(q[1])])); if (area(P) < 0) P.reverse();
  const n = P.length, W = typeof o.w === 'function' ? (y, z) => o.w(ux(z), uy(y)) : () => o.w, MF = typeof o.m === 'function' ? (y, z) => o.m(ux(z), uy(y)) : () => o.m;
  const [bi, bd] = o.bev || [.006, .006], st = o.steps || 1, rimM = o.rim, sides = o.side ? [o.side] : [1, -1];
  const en = P.map((a, i) => edgeN(a, P[(i + 1) % n])), vn = P.map((_, i) => { const a = en[(i + n - 1) % n], c = en[i]; let x = a[0] + c[0], y = a[1] + c[1]; const l = len(x, y) || 1; x /= l; y /= l; const k = mx(.5, x * c[0] + y * c[1]); return [x, y, 1 / k, a[0] * c[0] + a[1] * c[1] < .8]; });
  const ins = r => P.map((p, i) => [p[0] - vn[i][0] * vn[i][2] * r, p[1] - vn[i][1] * vn[i][2] * r]);
  const fn = (y, z) => { const e = .004, a = (W(y + e, z) - W(y - e, z)) / (2 * e), c = (W(y, z + e) - W(y, z - e)) / (2 * e), l = len(1, a, c); return [1 / l, -a / l, -c / l]; };
  const i0 = b.idx.length, V = (s, x, y, z, nr, m) => b.v({ position: [s * x, y, z], normal: [s * nr[0], nr[1], nr[2]], uv: [z, y], aCol: m[0], aMat: m[1], aAO: 1 });
  for (const s of sides) {
    // lico: siatka przycięta do obrysu
    const F = ins(bi), h = o.h || .016; let z0 = 1e9, z1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of F) { z0 = mn(z0, p[0]); z1 = mx(z1, p[0]); y0 = mn(y0, p[1]); y1 = mx(y1, p[1]); }
    const key = new Map(), vid = (z, y) => { const k = Math.round(z * 2e5) + '_' + Math.round(y * 2e5); let i = key.get(k); if (i === undefined) { i = V(s, W(y, z), y, z, fn(y, z), MF(y, z)); key.set(k, i); } return i; };
    const nz = Math.ceil((z1 - z0) / h), ny = Math.ceil((y1 - y0) / h);
    for (let a = 0; a < nz; a++) {
      const col = clip(clip(F, 0, z0 + a * h, 1), 0, z0 + (a + 1) * h, -1); if (col.length < 3) continue;
      for (let c = 0; c < ny; c++) { const q = clean(clip(clip(col, 1, y0 + c * h, 1), 1, y0 + (c + 1) * h, -1)); if (q.length < 3) continue; const v2 = q.map(p => new THREE.Vector2(p[0], p[1])); for (const t of THREE.ShapeUtils.triangulateShape(v2, [])) b.idx.push(...t.map(i => vid(q[i][0], q[i][1]))); }
    }
    // krawędź: faza albo łuk
    const ring = k => { const th = k / st * Math.PI / 2; return st === 1 ? { r: bi * (1 - k), d: bd * k } : { r: bi * (1 - Math.sin(th)), d: bd * (1 - Math.cos(th)), th }; };
    const strip = (A, xa, B, xb, na, nb, mf) => { for (let i = 0; i < n; i++) { const j = (i + 1) % n, e = en[i], ni = vn[i][3] ? e : vn[i], nj = vn[j][3] ? e : vn[j]; if (len(P[j][0] - P[i][0], P[j][1] - P[i][1]) < 1e-6) continue; const v = [[A, xa, i, ni, na], [A, xa, j, nj, na], [B, xb, j, nj, nb], [B, xb, i, ni, nb]].map(([R, X, k, q, f]) => V(s, X(k), R[k][1], R[k][0], f(q, k), mf(k))); b.idx.push(v[0], v[1], v[2], v[0], v[2], v[3]); } };
    const wAt = ins(bi * .5).map(p => W(p[1], p[0])), mE = P.map(p => rimM || MF(p[1], p[0])), blend = (q, k, c, t) => { const f = fn(F[k][1], F[k][0]), v = [f[0] * c, f[1] * c + q[1] * t, f[2] * c + q[0] * t], l = len(...v); return [v[0] / l, v[1] / l, v[2] / l]; };
    const wF = F.map(p => W(p[1], p[0])); // wierzchołki pierwszego pierścienia leżą dokładnie na licu
    for (let k = 0; k < st; k++) { const a = ring(k), c = ring(k + 1), ta = st === 1 ? .785 : a.th, tc = st === 1 ? .785 : c.th; strip(ins(a.r), i => (k ? wAt[i] : wF[i]) - a.d, ins(c.r), i => wAt[i] - c.d, (q, i) => blend(q, i, Math.cos(ta), Math.sin(ta)), (q, i) => blend(q, i, Math.cos(tc), Math.sin(tc)), i => mE[i]); }
    // ścianka do środka albo do wewnętrznej strony płata
    const xo = wAt.map(w => w - bd), cr = o.crown || 0, S = o.inner !== undefined ? 1 : cr ? 4 : 1, bul = t => 1 - (1 - t) ** 2;
    for (let k = 0; k < S; k++) { const t0 = k / S, t1 = (k + 1) / S, to = i => o.inner ?? 0, R = t => P.map((p, i) => [p[0] + vn[i][0] * cr * bul(t), p[1] + vn[i][1] * cr * bul(t)]); const nn = t => (q, i) => { const c = cr ? 2 * cr * (1 - t) / mx(.03, xo[i]) : 0, l = len(1, c); return [c / l, q[1] / l, q[0] / l]; }; strip(R(t0), i => xo[i] + (to(i) - xo[i]) * t0, R(t1), i => xo[i] + (to(i) - xo[i]) * t1, nn(t0), nn(t1), i => mE[i]); }
    if (o.inner !== undefined) { const v2 = P.map(p => new THREE.Vector2(p[0], p[1])), id = P.map(p => V(s, o.inner, p[1], p[0], [-1, 0, 0], rimM || MF(p[1], p[0]))); for (const t of THREE.ShapeUtils.triangulateShape(v2, [])) b.idx.push(...t.map(i => id[i])); }
  }
  wind(b, i0);
}

// ustaw kolejność wierzchołków zgodnie z normalnymi
export function wind(b, i0 = 0) {
  const p = b.d.position, q = b.d.normal, I = b.idx;
  for (let i = i0; i < I.length; i += 3) {
    const [a, c, d] = [I[i] * 3, I[i + 1] * 3, I[i + 2] * 3], ax = p[c] - p[a], ay = p[c + 1] - p[a + 1], az = p[c + 2] - p[a + 2], bx = p[d] - p[a], by = p[d + 1] - p[a + 1], bz = p[d + 2] - p[a + 2];
    const s = (ay * bz - az * by) * (q[a] + q[c] + q[d]) + (az * bx - ax * bz) * (q[a + 1] + q[c + 1] + q[d + 1]) + (ax * by - ay * bx) * (q[a + 2] + q[c + 2] + q[d + 2]);
    if (s < 0) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t; }
  }
}

// napisy kreskowe na panelach
const FONT = { D: [[0, 0, 0, 4, 1.4, 4, 2, 3.2, 2, .8, 1.4, 0, 0, 0]], C: [[2, 4, 0, 4, 0, 0, 2, 0]], 4: [[0, 4, 0, 1.4, 2, 1.4], [1.6, 2.4, 1.6, 0]], 0: [[0, 0, 0, 4, 2.2, 4, 2.2, 0, 0, 0]], 1: [[.6, 4, .6, 0]], S: [[2, 4, 0, 4, 0, 2, 2, 2, 2, 0, 0, 0]], V: [[0, 4, 1, 0, 2, 4]], A: [[0, 0, 1, 4, 2, 0], [.5, 1.3, 1.5, 1.3]], R: [[0, 0, 0, 4, 2, 4, 2, 2, 0, 2], [1, 2, 2, 0]], T: [[0, 4, 2, 4], [1, 4, 1, 0]], P: [[0, 0, 0, 4, 2, 4, 2, 2, 0, 2]], I: [[1, 4, 1, 0]], L: [[0, 4, 0, 0, 2, 0]], E: [[2, 4, 0, 4, 0, 0, 2, 0], [0, 2, 1.6, 2]], N: [[0, 0, 0, 4, 2, 0, 2, 4]], H: [[0, 0, 0, 4], [2, 0, 2, 4], [0, 2, 2, 2]], U: [[0, 4, 0, 0, 2, 0, 2, 4]], Q: [[0, 0, 0, 4, 2, 4, 2, 0, 0, 0], [1.3, 1, 2.4, -.6]], W: [[0, 4, .5, 0, 1, 3, 1.5, 0, 2, 4]] };
export function text(b, str, x, y, size, ang, X, side, m, th = .55, sp = 3.1, wide = 1) { // x, y w px zdjęcia: lewy górny róg patrząc z danej strony
  const u = size / 4, c = Math.cos(ang), s = Math.sin(ang), i0 = b.idx.length, dir = side < 0 ? 1 : -1; let adv = 0;
  for (const ch of str) {
    for (const l of FONT[ch] || []) for (let i = 0; i < l.length - 2; i += 2) {
      let [a0, b0, a1, b1] = [l[i], l[i + 1], l[i + 2], l[i + 3]]; const L = len(a1 - a0, b1 - b0), dx = (a1 - a0) / L * th / 2, dy = (b1 - b0) / L * th / 2; a0 -= dx; b0 -= dy; a1 += dx; b1 += dy;
      const id = [[a0 - dy, b0 + dx], [a0 + dy, b0 - dx], [a1 + dy, b1 - dx], [a1 - dy, b1 + dx]].map(([p, q]) => { const U = (adv + p) * u * wide, Vv = (4 - q) * u, gx = x + dir * (U * c - Vv * s), gy = y + U * s + Vv * c; return b.v({ position: [side * X(gx, gy), py(gy), pz(gx)], normal: [side, 0, 0], uv: [0, 0], aCol: m[0], aMat: m[1], aAO: 1 }); }); b.idx.push(id[0], id[1], id[2], id[0], id[2], id[3]);
    } adv += (ch === '1' || ch === 'I') && wide > 1 ? 1.9 : sp;
  } wind(b, i0);
}

// ambient occlusion z siatki wokseli wypełnionej wszystkimi trójkątami
export function bakeAO(occ, bufs, strength = 1.25, h = .0135, lo = [-.45, 0, -1.08], N = [68, 104, 152]) {
  const G = new Uint8Array(N[0] * N[1] * N[2]), at = (x, y, z) => { const i = (x - lo[0]) / h | 0, j = (y - lo[1]) / h | 0, k = (z - lo[2]) / h | 0; return i < 0 || j < 0 || k < 0 || i >= N[0] || j >= N[1] || k >= N[2] ? -1 : (k * N[1] + j) * N[0] + i; };
  for (const b of occ) { const p = b.d.position, I = b.idx; for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, c = I[t + 1] * 3, d = I[t + 2] * 3, L = mx(len(p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]), len(p[d] - p[a], p[d + 1] - p[a + 1], p[d + 2] - p[a + 2]), len(p[d] - p[c], p[d + 1] - p[c + 1], p[d + 2] - p[c + 2])), n = Math.ceil(L / h) || 1; for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n, w = 1 - u - v, g = at(p[a] * w + p[c] * u + p[d] * v, p[a + 1] * w + p[c + 1] * u + p[d + 1] * v, p[a + 2] * w + p[c + 2] * u + p[d + 2] * v); if (g >= 0) G[g] = 1; } } }
  const D = []; for (let i = 0; i < 30; i++) { const y = 1 - (i + .5) / 15, r = Math.sqrt(1 - y * y), a = i * 2.39996; D.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
  for (const b of bufs) { const p = b.d.position, q = b.d.normal, o = b.d.aAO; for (let i = 0; i < o.length; i++) { const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], nx = q[i * 3], ny = q[i * 3 + 1], nz = q[i * 3 + 2]; let s = 0, w = 0; for (const d of D) { const k = d[0] * nx + d[1] * ny + d[2] * nz; if (k < .15) continue; w += k; for (let e = 1; e < 8; e++) { const l = h * (.7 + e), g = at(x + nx * h * 1.3 + d[0] * l, y + ny * h * 1.3 + d[1] * l, z + nz * h * 1.3 + d[2] * l); if (g >= 0 && G[g]) { s += k * (1 - e / 10); break; } } } o[i] *= mx(.1, 1 - s / w * strength); } }
}
