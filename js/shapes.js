// Klocki do budowania świata: bufory geometrii, ściany, bryły, nawierzchnie, wielokąty kolizji.
import * as THREE from 'three';
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
export const mix2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const len2 = a => Math.hypot(a[0], a[1]), nrm2 = a => { const l = len2(a) || 1; return [a[0] / l, a[1] / l]; };
export const outN = (a, b) => { const d = nrm2(sub(b, a)); return [d[1], -d[0]]; };

// ---------- bufory geometrii ----------
export class Buf {
  constructor(attrs) { this.attrs = attrs; this.d = {}; for (const k in attrs) this.d[k] = []; this.idx = []; this.n = 0; }
  v(o) { for (const k in this.attrs) { const a = o[k]; if (typeof a === 'number') this.d[k].push(a); else for (let i = 0; i < this.attrs[k]; i++) this.d[k].push(a[i]); } return this.n++; }
  tri(a, b, c) { this.idx.push(a, b, c); }
  quad(a, b, c, d) { this.idx.push(a, b, c, a, c, d); }
  geo() {
    const g = new THREE.BufferGeometry();
    for (const k in this.attrs) g.setAttribute(k, new THREE.Float32BufferAttribute(this.d[k], this.attrs[k]));
    g.setIndex(this.idx); g.computeBoundingSphere(); return g;
  }
}
const WALL = { position: 3, normal: 3, uv: 2, aCol: 3, aPar: 4, aSty: 1 };
export const SURF = { position: 3, normal: 3, aTyp: 1, aCol: 3 };
const SIGN = { position: 3, normal: 3, uv: 2, aK: 1 };
export const newWall = () => new Buf(WALL);

export const ST = { plaster: 0, brick: 1, glass: 2, barcode: 3, funkis: 4, palace: 5, blind: 8, blindBrick: 9, tile: 10, metal: 11, gen: 12, emi: 13 };
export const TY = { asphalt: 0, mark: 1, rail: 2, cobble: 3, paving: 4, kerb: 5, grass: 6, marble: 7, seabed: 8, quay: 9 };

export function wall(b, p0, p1, y0, y1, o) {          // p0->p1 z normalną na zewnątrz
  const L = len2(sub(p1, p0)); if (L < .05 || y1 - y0 < .02) return;
  const n = outN(p0, p1), nn = [n[0], 0, n[1]], c = o.col, s = o.sty;
  const bays = Math.max(1, Math.round(L / (o.bay || 2.7))), par = [L / bays, o.fh || 3.3, o.floors || 5, o.seed || 0];
  const base = o.base ?? y0;
  const a = b.v({ position: [p1[0], y0, p1[1]], normal: nn, uv: [0, y0 - base], aCol: c, aPar: par, aSty: s });
  b.v({ position: [p0[0], y0, p0[1]], normal: nn, uv: [L, y0 - base], aCol: c, aPar: par, aSty: s });
  b.v({ position: [p0[0], y1, p0[1]], normal: nn, uv: [L, y1 - base], aCol: c, aPar: par, aSty: s });
  b.v({ position: [p1[0], y1, p1[1]], normal: nn, uv: [0, y1 - base], aCol: c, aPar: par, aSty: s });
  b.quad(a, a + 1, a + 2, a + 3);
}
export function poly3(b, pts, o) {                     // płaski wielokąt 3D, uv w metrach
  const A = new THREE.Vector3(...pts[0]), B = new THREE.Vector3(...pts[1]), C = new THREE.Vector3(...pts[2]);
  let n = B.clone().sub(A).cross(C.clone().sub(A)).normalize(); let ps = pts;
  if (o.up !== undefined ? n.y * o.up < 0 : false) { n.negate(); ps = [...pts].reverse(); }
  const h = new THREE.Vector3(n.z, 0, -n.x); if (h.lengthSq() < 1e-4) h.set(1, 0, 0); h.normalize();
  const t = new THREE.Vector3().crossVectors(n, h);
  let i0 = -1;
  for (const p of ps) { const P = new THREE.Vector3(...p); const i = b.v({ position: p, normal: [n.x, n.y, n.z], uv: [P.dot(h), P.dot(t)], aCol: o.col, aPar: o.par || [0, .8, 0, 0], aSty: o.sty ?? ST.gen }); if (i0 < 0) i0 = i; }
  for (let i = 1; i < ps.length - 1; i++) b.tri(i0, i0 + i, i0 + i + 1);
}
export function box(b, c, ux, half, o) {               // c środek, ux kierunek osi x w planie
  const [cx, cy, cz] = c, [hx, hy, hz] = half, vx = [ux[0], ux[1]], vz = [-ux[1], ux[0]];
  const P = (x, y, z) => [cx + vx[0] * x * hx + vz[0] * z * hz, cy + y * hy, cz + vx[1] * x * hx + vz[1] * z * hz];
  const F = [[[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], [[-1, -1, 1], [-1, 1, 1], [-1, 1, -1], [-1, -1, -1]], [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]],
  [[-1, -1, 1], [-1, -1, -1], [1, -1, -1], [1, -1, 1]], [[1, -1, 1], [1, 1, 1], [-1, 1, 1], [-1, -1, 1]], [[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1]]];
  F.forEach((f, i) => { if (i === 3 && o.nobot) return; poly3(b, f.map(q => P(...q)), o); });
}
export function cyl(b, x, z, y0, y1, r0, r1, seg, o, cap) {
  const i0 = b.n, sl = (r0 - r1) / Math.max(.01, y1 - y0);
  for (let i = 0; i <= seg; i++) {
    const a = i / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), u = (seg - i) / seg * Math.PI * 2 * Math.max(r0, r1);
    const n = new THREE.Vector3(c, sl, s).normalize();
    b.v({ position: [x + c * r0, y0, z + s * r0], normal: [n.x, n.y, n.z], uv: [u, o.v0 || 0], aCol: o.col, aPar: o.par || [0, .7, 0, 0], aSty: o.sty ?? ST.gen });
    b.v({ position: [x + c * r1, y1, z + s * r1], normal: [n.x, n.y, n.z], uv: [u, (o.v0 || 0) + y1 - y0], aCol: o.col, aPar: o.par || [0, .7, 0, 0], aSty: o.sty ?? ST.gen });
  }
  for (let i = 0; i < seg; i++) { const k = i0 + i * 2; b.quad(k, k + 1, k + 3, k + 2); }
  if (cap) poly3(b, Array.from({ length: seg }, (_, i) => { const a = i / seg * Math.PI * 2; return [x + Math.cos(a) * r1, y1, z + Math.sin(a) * r1]; }), { ...o, up: 1 });
}
export function surf(b, pts, typ, col = [1, 1, 1]) {
  const A = new THREE.Vector3(...pts[0]), B = new THREE.Vector3(...pts[1]), C = new THREE.Vector3(...pts[2]);
  const n = B.sub(A).cross(C.sub(A)).normalize(); let ps = pts;
  if (n.y < -.01) { n.negate(); ps = [...pts].reverse(); }
  const i0 = b.n; for (const p of ps) b.v({ position: p, normal: [n.x, n.y, n.z], aTyp: typ, aCol: col });
  for (let i = 1; i < ps.length - 1; i++) b.tri(i0, i0 + i, i0 + i + 1);
}
export const lift = (p, y) => [p[0], y, p[1]];

export const sdConvex = (poly, x, z) => {
  let m = -1e9, k = 0; const P = poly.pts, N = poly.nrm;
  for (let i = 0; i < P.length; i++) { const d = (x - P[i][0]) * N[i][0] + (z - P[i][1]) * N[i][1]; if (d > m) { m = d; k = i; } }
  poly.k = k; return m;
};
export function mkPoly(pts, extra) {
  const p = { pts, nrm: pts.map((a, i) => outN(a, pts[(i + 1) % pts.length])), ...extra };
  const xs = pts.map(q => q[0]), zs = pts.map(q => q[1]); p.bb = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)]; return p;
}
export class Hash {
  constructor(c) { this.c = c; this.m = new Map(); }
  add(o, bb, pad) { const c = this.c; for (let i = Math.floor((bb[0] - pad) / c); i <= Math.floor((bb[2] + pad) / c); i++) for (let j = Math.floor((bb[1] - pad) / c); j <= Math.floor((bb[3] + pad) / c); j++) { const k = i * 4096 + j; if (!this.m.has(k)) this.m.set(k, []); this.m.get(k).push(o); } }
  at(x, z) { return this.m.get(Math.floor(x / this.c) * 4096 + Math.floor(z / this.c)) || Hash.E; }
}
Hash.E = [];
