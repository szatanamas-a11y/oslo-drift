// Generator miasta: krzywa siatka ulic, kwartały, Operahuset, Barcode, Rådhuset, Slottet,
// tory tramwajowe, latarnie, mapa światła + AO miasta, kolizje i wysokości.
import * as THREE from 'three';
import { dressStreets } from './street.js';
import { SIGNS } from './textures.js';

export const NX = 9, NZ = 6, WATER = -1.1;
const DX = 96, DZ = 84, SIDE = 3.4;
const ROWS = ['Ullevålsveien', 'Pilestredet', 'Grensen', 'Karl Johans gate', 'Rådhusgata', 'Dronning Eufemias gate', 'Operagata'];
const COLS = ['Bygdøy allé', 'Drammensveien', 'Universitetsgata', 'Akersgata', 'Kirkegata', 'Skippergata', 'Storgata', 'Torggata', 'Markveien', 'Trondheimsveien'];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

let seed = 20230401;
const R = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rr = (a, b) => a + (b - a) * R();
const pick = a => a[R() * a.length | 0];
const hex = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };   // liniowe

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const mix2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const len2 = a => Math.hypot(a[0], a[1]), nrm2 = a => { const l = len2(a) || 1; return [a[0] / l, a[1] / l]; };
const outN = (a, b) => { const d = nrm2(sub(b, a)); return [d[1], -d[0]]; };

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
const SURF = { position: 3, normal: 3, aTyp: 1, aCol: 3 };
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
const lift = (p, y) => [p[0], y, p[1]];

// ---------- wielokąty ----------
function insetPoly(pts, ds) {
  const n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n];
    const n1 = outN(a, b), n2 = outN(b, c), d1 = ds[(i + n - 1) % n], d2 = ds[i];
    const p1 = add(b, n1, -d1), p2 = add(b, n2, -d2), t1 = nrm2(sub(b, a)), t2 = nrm2(sub(c, b));
    const cr = t1[0] * t2[1] - t1[1] * t2[0];
    if (Math.abs(cr) < 1e-3) { out.push(p1); continue; }
    const q = sub(p2, p1), t = (q[0] * t2[1] - q[1] * t2[0]) / cr; out.push(add(p1, t1, t));
  }
  return out;
}
function roundPoly(pts, rs, seg) {
  const n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const r = rs[i], b = pts[i]; if (!r) { out.push(b); continue; }
    const p = add(b, nrm2(sub(pts[(i + n - 1) % n], b)), r), q = add(b, nrm2(sub(pts[(i + 1) % n], b)), r);
    for (let k = 0; k <= seg; k++) { const t = k / seg; out.push(mix2(mix2(p, b, t), mix2(b, q, t), t)); }
  }
  return out;
}
const edge = p => { const a = p.pts[p.k], b = p.pts[(p.k + 1) % p.pts.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); }; // długość boku, który sdConvex uznał za najbliższy
const rim = (p, x, z) => { const a = p.pts[p.k], b = p.pts[(p.k + 1) % p.pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / L; return Math.min(t, L - t); }; // jak daleko od rogu tego boku
const sdConvex = (poly, x, z) => {
  let m = -1e9, k = 0; const P = poly.pts, N = poly.nrm;
  for (let i = 0; i < P.length; i++) { const d = (x - P[i][0]) * N[i][0] + (z - P[i][1]) * N[i][1]; if (d > m) { m = d; k = i; } }
  poly.k = k; return m;
};
function mkPoly(pts, extra) {
  const p = { pts, nrm: pts.map((a, i) => outN(a, pts[(i + 1) % pts.length])), ...extra };
  const xs = pts.map(q => q[0]), zs = pts.map(q => q[1]); p.bb = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)]; return p;
}
class Hash {
  constructor(c) { this.c = c; this.m = new Map(); }
  add(o, bb, pad) { const c = this.c; for (let i = Math.floor((bb[0] - pad) / c); i <= Math.floor((bb[2] + pad) / c); i++) for (let j = Math.floor((bb[1] - pad) / c); j <= Math.floor((bb[3] + pad) / c); j++) { const k = i * 4096 + j; if (!this.m.has(k)) this.m.set(k, []); this.m.get(k).push(o); } }
  at(x, z) { return this.m.get(Math.floor(x / this.c) * 4096 + Math.floor(z / this.c)) || Hash.E; }
}
Hash.E = [];

const PLASTER = ['#c9a36a', '#b0705a', '#d8c39a', '#8f9a86', '#c98a63', '#9a5a4a', '#d9cdb8', '#7d8d97', '#c2a88c', '#b8bfae', '#d2a24f', '#94625a'].map(hex);
const BRICK = ['#8c5140', '#744435', '#966350', '#64483e'].map(hex);
const ROOF = [[ST.tile, hex('#7a3b2a')], [ST.tile, hex('#3b3a3e')], [ST.metal, hex('#3e4448')], [ST.metal, hex('#5f8f7c')], [ST.tile, hex('#5b2f26')]];
const CAR = ['#d9dbdd', '#1c1f24', '#5e646c', '#7a1f1c', '#274a6b', '#c9c4b8', '#2f4a3c'].map(hex);

export function buildCity() {
  const C = { polys: [], slabs: [], lamps: [], trees: [], parked: [], chunks: new Map(), signs: new Buf(SIGN), surf: new Buf(SURF), marks: new Buf(SURF), glow: [], places: [], bulbs: [], posts: newWall(), fac: [], insetPoly };
  const node = (i, j) => [
    i * DX + 13 * Math.sin(j * .9 + i * .45) + 7 * Math.sin(j * 1.7),
    j * DZ + 15 * Math.sin(i * .72 + .6) + 8 * Math.sin(i * 1.5 + j * .8),
  ];
  C.node = node;
  const rowW = j => [7, 6.5, 6, 8.5, 7, 9.5, 9][j], colW = i => [6.5, 7.5, 6, 6.5, 6, 7.5, 6, 7.5, 6, 6.5][i];
  const inside = (i, j) => i >= 0 && i <= NX && j >= 0 && j <= NZ;
  const hE = (i, j) => (inside(i, j) && inside(i + 1, j) && !(j === 3 && i === 0)) ? rowW(j) : 0;  // krawędź pozioma od (i,j)
  const vE = (i, j) => (inside(i, j) && inside(i, j + 1)) ? colW(i) : 0;
  Object.assign(C, { hE, vE });
  const chunk = (i, j) => { const k = (i + 2 >> 1) + ',' + (j + 2 >> 1); if (!C.chunks.has(k)) C.chunks.set(k, newWall()); return C.chunks.get(k); };
  const detail = b => (b.detail ||= newWall());

  // ---------- budynki ----------
  function facadeStyle() {
    const q = R();
    if (q < .55) return { sty: ST.plaster, col: pick(PLASTER), bay: rr(2.3, 3), fh: 3.6, floors: 4 + (R() * 2 | 0), gf: 4.4 };
    if (q < .78) return { sty: ST.brick, col: pick(BRICK), bay: rr(2.4, 3.1), fh: 3.4, floors: 4 + (R() * 3 | 0), gf: 4.2 };
    if (q < .9) return { sty: ST.funkis, col: pick([hex('#d8d6cf'), hex('#b9bdb9'), hex('#cbb892')]), bay: 3.2, fh: 3.2, floors: 5 + (R() * 2 | 0), gf: 4 };
    return { sty: ST.glass, col: pick([hex('#33414a'), hex('#4a4038'), hex('#2c3338')]), bay: 1.5, fh: 3.5, floors: 6 + (R() * 2 | 0), gf: 4.4 };
  }
  function building(b, fa, fb, ib, ia, f, tri) {
    const seed_ = Math.floor(R() * 900) + 1, h = f.gf + f.fh * f.floors, y0 = .1;
    const o = { ...f, seed: seed_, base: y0 }, n = outN(fa, fb), L = len2(sub(fb, fa)), modern = f.sty === ST.glass || f.sty === ST.funkis;
    wall(b, fa, fb, y0, y0 + h, o);
    const bl = { sty: f.sty === ST.brick ? ST.blindBrick : ST.blind, col: f.col.map(c => c * .8), seed: seed_ };
    if (!tri) wall(b, fb, ib, y0, y0 + h, bl); else wall(b, fb, ia, y0, y0 + h, bl);
    if (!tri) wall(b, ib, ia, y0, y0 + h, { ...o, seed: seed_ + 2000 });
    wall(b, ia, fa, y0, y0 + h, bl);
    const top = y0 + h, t = nrm2(sub(fb, fa)), mid = mix2(fa, fb, .5), cc = f.col.map(c => Math.min(1, c * 1.15 + .04));
    const band = (y, hh, out, col) => box(b, [mid[0] + n[0] * out * .5, y, mid[1] + n[1] * out * .5], t, [L / 2 + (modern ? 0 : .06), hh / 2, out / 2], { col, par: [0, .8, 0, 0] });
    if (!modern) { band(top - .2, .55, .5, cc); band(top - .65, .2, .28, cc); band(y0 + f.gf - .02, .22, .2, cc); }
    else band(top + .25, .5, .06, [.12, .12, .13]);
    const rf = pick(ROOF), rh = rr(3.2, 5);
    if (tri) {                                        // narożnik z wieżyczką
      const w = add(mid, n, -1.2), r = Math.min(2.6, L * .34), tcol = cc;
      cyl(b, w[0], w[1], y0 + f.gf + f.fh, top + 2.6, r, r, 14, { sty: f.sty, col: tcol, par: [r * 2 * Math.PI / 8, f.fh, 9, seed_], v0: f.gf + f.fh });
      cyl(b, w[0], w[1], y0 + f.gf + f.fh - 1.4, y0 + f.gf + f.fh, .4, r, 14, { col: tcol });
      const g = hex('#4f8f7a'), m = { sty: ST.metal, col: g, par: [.6, .5, 0, 0] };
      cyl(b, w[0], w[1], top + 2.6, top + 3, r + .3, r + .3, 14, { col: tcol }, true);
      cyl(b, w[0], w[1], top + 3, top + 5, r + .15, r * .72, 14, m); cyl(b, w[0], w[1], top + 5, top + 7.6, r * .72, .1, 14, m); cyl(b, w[0], w[1], top + 7.4, top + 10, .06, .03, 6, { col: [.4, .35, .2], par: [1, .4, 0, 0] });
      const ap = lift(mix2(mid, ia, .45), top + rh), op = { sty: rf[0], col: rf[1], up: 1 };
      poly3(b, [lift(fa, top), lift(fb, top), ap], op); poly3(b, [lift(fb, top), lift(ia, top), ap], op); poly3(b, [lift(ia, top), lift(fa, top), ap], op);
    } else if (modern) {
      poly3(b, [lift(fa, top), lift(fb, top), lift(ib, top), lift(ia, top)], { col: [.16, .16, .17], up: 1, par: [0, .9, 0, 0] });
      const m = mix2(mid, mix2(ia, ib, .5), .5); box(b, [m[0], top + 1.2, m[1]], t, [L * .22, 1.2, 2.4], { col: [.3, .31, .32], par: [.3, .6, 0, 0] });
    } else {
      const ra = lift(mix2(fa, ia, .5), top + rh), rb = lift(mix2(fb, ib, .5), top + rh), op = { sty: rf[0], col: rf[1], up: 1 };
      const ea = add(fa, n, .35), eb = add(fb, n, .35);
      poly3(b, [lift(ea, top + .02), lift(eb, top + .02), rb, ra], op); poly3(b, [lift(ia, top), lift(ib, top), rb, ra], op);
      poly3(b, [lift(fa, top), ra, lift(ia, top)], { col: bl.col, sty: bl.sty }); poly3(b, [lift(ib, top), rb, lift(fb, top)], { col: bl.col, sty: bl.sty });
      const nd = Math.floor(L / 5);                   // lukarny i kominy
      for (let k = 0; k < nd; k++) if (R() < .8) {
        const p = add(add(fa, t, (k + .5) * L / nd), n, -1.5);
        const q0 = add(p, t, -.75), q1 = add(p, t, .75), bk = add(p, n, -2.2);
        const s = { sty: ST.funkis, col: cc, bay: 1.5, fh: 1.7, floors: 1, seed: seed_ + k + 4000 };
        const F0 = add(q0, n, .5), F1 = add(q1, n, .5);
        wall(b, F0, F1, top + .5, top + 2.2, s); const B0 = add(q0, n, -2), B1 = add(q1, n, -2);
        wall(b, F1, B1, top + .5, top + 2.2, bl); wall(b, B0, F0, top + .5, top + 2.2, bl);
        const rg = lift(add(p, n, .65), top + 2.95), rk = lift(bk, top + 2.95);
        poly3(b, [lift(add(F0, n, .1), top + 2.2), rg, rk, lift(B0, top + 2.2)], op); poly3(b, [lift(add(F1, n, .1), top + 2.2), rg, rk, lift(B1, top + 2.2)], op);
        poly3(b, [lift(F0, top + 2.2), lift(F1, top + 2.2), lift(add(p, n, .5), top + 2.95)].reverse(), { col: cc });
      }
      const cm = mix2(fa, ia, .5), cp = add(cm, t, L * rr(.2, .8)); box(b, [cp[0], top + rh + .5, cp[1]], t, [.6, 1.2, .45], { sty: ST.blindBrick, col: BRICK[1] });
    }
    // parter: szyld, markiza, balkony
    const D = detail(b), shop = !tri && (f.sty === ST.glass || hash(seed_) < .62);
    if (shop) {
      if (R() < .75) sign(add(mid, n, .14), t, n, y0 + f.gf - .62, Math.min(L * .7, 5.2), .62);
      else { const p = add(add(fa, t, L * rr(.25, .75)), n, .75); sign(p, n, [-t[0], -t[1]], 4.3, 1.3, .3, true); sign(p, [-n[0], -n[1]], t, 4.3, 1.3, .3, true, C.signs.lastS); }
      C.glow.push([mid[0] + n[0] * 2.2, mid[1] + n[1] * 2.2, L * .42, [1, .62, .32], .42]);
      if (R() < .4) {
        const a = add(fa, t, .6), c = add(fb, t, -.6), col = pick([hex('#8c2f22'), hex('#24463d'), hex('#c8b590'), hex('#26364d')]);
        poly3(D, [lift(add(a, n, .1), 3.6), lift(add(c, n, .1), 3.6), lift(add(c, n, 1.4), 2.75), lift(add(a, n, 1.4), 2.75)], { col, up: 1, par: [0, .95, 0, 0] });
        poly3(D, [lift(add(a, n, .1), 3.58), lift(add(c, n, .1), 3.58), lift(add(c, n, 1.4), 2.73), lift(add(a, n, 1.4), 2.73)], { col: col.map(x => x * .5), up: -1, par: [0, .95, 0, 0] });
      }
    }
    const F = { fa, fb, n, t, L, f, seed: seed_, h, y0, shop, tri: !!tri, modern, cc, top, balk: -1 }; C.fac.push(F);
    if (!tri && !modern && R() < .45) F.balk = R() * Math.max(1, Math.round(L / f.bay)) | 0;
    // wykusz: wysunięty słup okien przez kilka pięter
    if (!tri && f.sty === ST.plaster && F.balk < 0 && L > 11 && hash(seed_ + 5) < .42) {
      const bays = Math.max(1, Math.round(L / f.bay)), bw = L / bays, k = 1 + Math.floor(hash(seed_ + 9) * (bays - 2)), c = add(fa, t, (k + .5) * bw), ya = y0 + f.gf + .15, yb = y0 + f.gf + f.fh * (f.floors - 1) + .1, w = .98, dz = .72, O = { ...o, bay: w * 2 };
      const a0 = add(c, t, -w), a1 = add(c, t, w), b0 = add(a0, n, dz), b1 = add(a1, n, dz), sd = { ...bl, col: f.col };
      wall(b, b0, b1, ya, yb, O); wall(b, b1, a1, ya, yb, sd); wall(b, a0, b0, ya, yb, sd); F.erk = k;
      const m = add(c, n, dz / 2); box(b, [m[0], yb + .1, m[1]], t, [w + .1, .1, dz / 2 + .1], { col: cc }); box(b, [m[0], ya - .1, m[1]], t, [w + .08, .1, dz / 2 + .08], { col: cc }); const m2 = add(c, n, dz * .3); box(b, [m2[0], ya - .35, m2[1]], t, [w * .7, .16, dz * .3], { col: cc });
    }
    return h;
  }
  const hash = n => { const s = Math.sin(n * 91.17) * 43758.5; return s - Math.floor(s); };
  function sign(p, t, n, y, w, h, vert, same) {
    const S = C.signs, k = same ?? (R() * SIGNS.length | 0); S.lastS = k;
    const u0 = (k % 2) * .5, v1 = 1 - (k >> 1) / 12, v0 = v1 - 1 / 12, nn = [n[0], 0, n[1]], K = rr(.7, 1.3);
    const hw = w / 2, P = (s, q) => vert ? [p[0] + t[0] * q * h, y - s * hw, p[1] + t[1] * q * h] : [p[0] + t[0] * s * hw, y + q * h / 2, p[1] + t[1] * s * hw];
    const i = S.v({ position: P(1, -1), normal: nn, uv: [u0, v0], aK: K }); S.v({ position: P(-1, -1), normal: nn, uv: [u0 + .5, v0], aK: K });
    S.v({ position: P(-1, 1), normal: nn, uv: [u0 + .5, v1], aK: K }); S.v({ position: P(1, 1), normal: nn, uv: [u0, v1], aK: K }); S.quad(i, i + 1, i + 2, i + 3);
  }

  // ---------- kwartały ----------
  const kind = (i, j) => {
    if (j === NZ - 1 && i >= 4 && i <= 6) return 'barcode';
    if (i === 2 && j === NZ - 1) return 'radhus';
    if (i === 0 && (j === 2 || j === 3)) return 'palace';
    if ((i === 5 && j === 1) || (i === 7 && j === 3) || (i === 3 && j === 3)) return 'park';
    return 'block';
  };
  const cells = [];
  for (let j = -1; j < NZ; j++) for (let i = -1; i <= NX; i++) {
    const q = [node(i, j), node(i + 1, j), node(i + 1, j + 1), node(i, j + 1)];
    if (i === -1) { q[0] = [q[1][0] - 62, q[1][1]]; q[3] = [q[2][0] - 62, q[2][1]]; }
    if (i === NX) { q[1] = [q[0][0] + 62, q[0][1]]; q[2] = [q[3][0] + 62, q[3][1]]; }
    if (j === -1) { q[0] = [q[3][0], q[3][1] - 62]; q[1] = [q[2][0], q[2][1] - 62]; }
    if (j === -1 && i === -1) q[2] = add(q[2], [-9, -9]); if (j === -1 && i === NX) q[3] = add(q[3], [9, -9]);
    const w = [hE(i, j), vE(i + 1, j), hE(i, j + 1), vE(i, j)];
    cells.push({ i, j, q, w, k: inside(i, j) && inside(i + 1, j + 1) ? kind(i, j) : 'block' });
  }
  for (const c of cells) {
    const { i, j, w } = c, b = chunk(i, j);
    const slab = insetPoly(c.q, w), corner = k => w[(k + 3) % 4] > 0 && w[k] > 0;
    const rs = roundPoly(slab, [0, 1, 2, 3].map(k => corner(k) ? 6.5 : 0), 6);
    c.slab = slab;
    const g = c.k === 'park' || c.k === 'palace' ? TY.grass : TY.paving;
    const inner = roundPoly(insetPoly(slab, w.map(v => v ? .32 : 0)), [0, 1, 2, 3].map(k => corner(k) ? 6.25 : 0), 6);
    const ctr = [0, 1].map(a => slab.reduce((s, p) => s + p[a], 0) / 4);
    if (g === TY.grass) {
      const lawn = roundPoly(insetPoly(slab, w.map(v => v ? 3.6 : 0)), [0, 1, 2, 3].map(k => corner(k) ? 6 : 0), 6);
      for (let k = 0; k < inner.length; k++) { const m = (k + 1) % inner.length; surf(C.surf, [lift(inner[k], .13), lift(inner[m], .13), lift(lawn[m], .13), lift(lawn[k], .13)], TY.paving); }
      surf(C.surf, lawn.map(p => lift(p, .13)), TY.grass);
    } else surf(C.surf, inner.map(p => lift(p, .13)), g);
    for (let k = 0; k < rs.length; k++) {
      const m = (k + 1) % rs.length, a = rs[k], d = rs[m];
      surf(C.surf, [lift(a, .13), lift(d, .13), lift(inner[m], .13), lift(inner[k], .13)], TY.kerb);
      const n = outN(a, d), i0 = C.surf.n;
      for (const [p, y] of [[d, 0], [a, 0], [a, .13], [d, .13]]) C.surf.v({ position: lift(p, y), normal: [n[0], 0, n[1]], aTyp: TY.kerb, aCol: [1, 1, 1] });
      C.surf.quad(i0, i0 + 1, i0 + 2, i0 + 3);
    }
    C.slabs.push(mkPoly(rs));
    const inn = insetPoly(slab, w.map(v => v ? SIDE : 0));
    c.inn = inn; c.ctr = ctr;

    if (c.k === 'block') {
      const cw = [0, 1, 2, 3].map(k => corner(k) ? rr(9, 11) : 0), dep = 12.5;
      const back = insetPoly(inn, w.map(v => v ? dep : 0)), hull = [];
      for (let k = 0; k < 4; k++) {
        const A = inn[k], B = inn[(k + 1) % 4], d = nrm2(sub(B, A));
        const a = add(A, d, cw[k]), e = add(B, d, -cw[(k + 1) % 4]);
        if (cw[k]) {                                  // ścięty narożnik
          const pd = nrm2(sub(inn[(k + 3) % 4], A)), pa = add(A, pd, cw[k]);
          let f = facadeStyle(); if (f.sty !== ST.brick) f = { sty: ST.plaster, col: pick(PLASTER), bay: 2.5, fh: 3.6, floors: 5, gf: 4.4 };
          building(b, pa, a, a, back[k], f, true); hull.push(pa);
        }
        hull.push(a); if (cw[(k + 1) % 4] === 0) hull.push(e);
        if (!w[k]) continue;
        const ba = back[k], be = back[(k + 1) % 4], L = len2(sub(e, a)), n = Math.max(1, Math.round(L / rr(14, 19)));
        const cuts = [0]; for (let q = 1; q < n; q++) cuts.push((q + rr(-.18, .18)) / n); cuts.push(1);
        for (let q = 0; q < n; q++) building(b, mix2(a, e, cuts[q]), mix2(a, e, cuts[q + 1]), mix2(ba, be, cuts[q + 1]), mix2(ba, be, cuts[q]), facadeStyle());
      }
      C.polys.push(mkPoly(hull.filter((p, k) => len2(sub(p, hull[(k + 1) % hull.length])) > .05), { top: 26, solid: true }));
    }
    if (c.k === 'barcode') {
      const [A, B, D, E] = inn, n = 3;
      for (let q = 0; q < n; q++) {
        const t0 = (q + .04) / n, t1 = (q + .72 + .1 * hash(i * 3 + q)) / n, h = [52, 66, 44, 72, 58, 40, 63, 49, 69][((i - 4) * 3 + q) % 9];
        const P = [mix2(A, B, t0), mix2(A, B, t1), mix2(E, D, t1), mix2(E, D, t0)];
        const col = pick([hex('#e6e4df'), hex('#1d1e21'), hex('#6b4030'), hex('#d4d2cc'), hex('#3b4a55')]);
        const o = { sty: q % 3 === 1 ? ST.glass : ST.barcode, col, bay: 1.35, fh: 3.7, floors: h / 3.7 | 0, seed: 5000 + i * 10 + q, base: .1 };
        for (let k = 0; k < 4; k++) wall(b, P[k], P[(k + 1) % 4], .1, h, o);
        poly3(b, P.map(p => lift(p, h)), { col: [.2, .2, .2], up: 1, par: [0, .9, 0, 0] });
        const m = mix2(mix2(P[0], P[1], .5), mix2(P[2], P[3], .5), .5); box(b, [m[0], h + 1.6, m[1]], nrm2(sub(P[1], P[0])), [5, 1.6, 9], { col: [.25, .26, .28], par: [.4, .5, 0, 0] });
        C.polys.push(mkPoly(P, { top: h, solid: true }));
        const nn = outN(P[2], P[3]), mm = mix2(P[2], P[3], .5); C.glow.push([mm[0] + nn[0] * 3, mm[1] + nn[1] * 3, 9, [1, .75, .5], .5]);
      }
    }
    if (c.k === 'radhus') {
      const u = nrm2(sub(inn[1], inn[0])), v = [-u[1], u[0]], m = add(ctr, v, -8);
      const bx = (x, z, hx, hz, h, sty, bay) => {
        const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, d]) => add(add(m, u, x + a * hx), v, z + d * hz));
        for (let k = 0; k < 4; k++) wall(b, P[k], P[(k + 1) % 4], .1, h, { sty, col: BRICK[0], bay, fh: 4, floors: h / 4 | 0, seed: 7000 + x, base: .1 });
        poly3(b, P.map(p => lift(p, h)), { col: [.18, .1, .08], up: 1 });
        C.polys.push(mkPoly(P, { top: h, solid: true })); return P;
      };
      bx(0, 6, 15, 12, 21, ST.brick, 3); bx(-22, -4, 8.5, 13, 58, ST.brick, 4.2); bx(22, -4, 8.5, 13, 62, ST.brick, 4.2);
      const cp = add(add(m, u, 22), v, 9.2);          // zegar
      cyl(b, 0, 0, 0, 0, 0, 0, 3, { col: [0, 0, 0] });
      const ring = Array.from({ length: 28 }, (_, k) => { const a = k / 28 * 6.283; return [cp[0] + u[0] * Math.cos(a) * 4.6, 50 + Math.sin(a) * 4.6, cp[1] + u[1] * Math.cos(a) * 4.6]; });
      poly3(b, ring, { col: hex('#ffd9a0'), sty: ST.emi, par: [.55, 0, 0, 0] });
      for (const [a, l, wd] of [[1.0, 3.8, .16], [2.5, 2.6, .22]]) {
        const d = [Math.cos(a), Math.sin(a)], e = [-d[1], d[0]], q = add(cp, v, .06), P = (s, r) => [q[0] + u[0] * (d[0] * r + e[0] * s), 50 + d[1] * r + e[1] * s, q[1] + u[1] * (d[0] * r + e[0] * s)];
        poly3(b, [P(-wd, -.5), P(wd, -.5), P(wd, l), P(-wd, l)], { col: [.01, .01, .01] });
      }
      C.places.push(['Rådhuset', m[0], m[1], 48]);
      for (const s of [-1, 1]) for (let k = 0; k < 2; k++) C.trees.push([...add(add(ctr, u, s * (30 - k * 12)), v, 27), 1]);
    }
    if (c.k === 'park') {
      const u = nrm2(sub(inn[1], inn[0])), v = [-u[1], u[0]], s2 = i === 5;
      for (const [d, e] of [[u, v], [v, u]]) { const a = add(ctr, d, -60), z = add(ctr, d, 60); clipPath(C, inn, a, z, e, 2.4); }
      for (let k = 0; k < 26; k++) { const p = add(add(ctr, u, rr(-36, 36)), v, rr(-29, 29)), r = sub(p, ctr), du = Math.abs(r[0] * u[0] + r[1] * u[1]), dv = Math.abs(r[0] * v[0] + r[1] * v[1]); if (du > 5 && dv > 5 && C.trees.every(t => Math.hypot(t[0] - p[0], t[1] - p[1]) > 6)) C.trees.push([...p, rr(.85, 1.35)]); }
      cyl(b, ctr[0], ctr[1], .13, .9, 3.4, 3.2, 24, { col: [.36, .35, .34] }, true); cyl(b, ctr[0], ctr[1], .9, 1.7, 2.1, 1.9, 24, { col: [.36, .35, .34] }, true);
      if (s2) for (let k = 0; k < 9; k++) cyl(b, ctr[0], ctr[1], 1.7 + k * 1.3, 3 + k * 1.3, 1.05 - k * .05 + (k % 2) * .12, 1.05 - k * .05, 10, { col: [.42, .41, .4] }, k === 8);
      else { cyl(b, ctr[0], ctr[1], 1.7, 4.6, .7, .5, 12, { col: [.3, .3, .3] }, true); cyl(b, ctr[0], ctr[1], 4.6, 6.6, .45, .25, 10, { col: hex('#4f8f7a'), par: [.7, .5, 0, 0] }, true); }
      C.polys.push(mkPoly(Array.from({ length: 10 }, (_, k) => [ctr[0] + Math.cos(k * .6283) * 3.4, ctr[1] + Math.sin(k * .6283) * 3.4]), { top: 14 }));
      C.places.push([s2 ? 'Vigelandsparken' : i === 3 ? 'Studenterlunden' : 'Sofienbergparken', ctr[0], ctr[1], 34]);
    }
  }
  // ---------- pałac ----------
  {
    const n0 = node(0, 3), n1 = node(1, 3), d = nrm2(sub(n1, n0)), v = [-d[1], d[0]], m = add(n0, d, 41), b = chunk(0, 3), col = hex('#e3c98d');
    const bx = (x, z, hx, hz, h, o = {}) => {
      const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, e]) => add(add(m, d, x + a * hx), v, z + e * hz));
      for (let k = 0; k < 4; k++) wall(b, P[k], P[(k + 1) % 4], .1, h, { sty: ST.palace, col, bay: 3, fh: 4.6, floors: 3, seed: 8001, base: .1, ...o });
      const rh = 2.4, e = P.map(p => lift(p, h)), a1 = lift(add(add(m, d, x), v, z - hz + hx), h + rh), a2 = lift(add(add(m, d, x), v, z + hz - hx), h + rh), op = { sty: ST.metal, col: hex('#50565a'), up: 1 };
      poly3(b, [e[0], e[1], a1], op); poly3(b, [e[1], e[2], a2, a1], op); poly3(b, [e[2], e[3], a2], op); poly3(b, [e[3], e[0], a1, a2], op);
      for (let k = 0; k < 4; k++) { const A = P[k], B = P[(k + 1) % 4], t = nrm2(sub(B, A)), q = mix2(A, B, .5), n = outN(A, B); box(b, [q[0] + n[0] * .3, h - .2, q[1] + n[1] * .3], t, [len2(sub(B, A)) / 2 + .5, .4, .4], { col: [.75, .7, .6] }); }
      C.polys.push(mkPoly(P, { top: h + 2, solid: true }));
    };
    bx(-8, 0, 8, 42, 15); bx(-16, -34, 14, 8, 15); bx(-16, 34, 14, 8, 15);
    for (let k = -3; k <= 3; k++) { const p = add(add(m, d, 5), v, k * 3); cyl(b, p[0], p[1], 5, 14, .55, .48, 12, { col: [.78, .74, .66] }); }
    { const p = add(m, d, 2.8); box(b, [p[0], 2.6, p[1]], d, [3, 2.5, 11], { col: [.72, .68, .58] }); box(b, [p[0], 14.6, p[1]], d, [3, .7, 11], { col: [.78, .74, .66] });
      const e = add(m, d, 5.8), g = [add(e, v, -11), add(e, v, 11)]; poly3(b, [lift(g[0], 15.3), lift(g[1], 15.3), lift(e, 18.6)].reverse(), { col: [.78, .74, .66] }); poly3(b, [lift(g[0], 15.3), lift(e, 18.6), lift(m, 18.6), lift(add(m, v, -11), 15.3)], { sty: ST.metal, col: hex('#50565a'), up: 1 }); poly3(b, [lift(g[1], 15.3), lift(e, 18.6), lift(m, 18.6), lift(add(m, v, 11), 15.3)], { sty: ST.metal, col: hex('#50565a'), up: 1 });
      C.polys.push(mkPoly([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, q]) => add(add(m, d, 3 + a * 3), v, q * 11)), { top: 19, solid: true })); }
    surf(C.marks, [add(add(m, d, 6), v, -24), add(add(m, d, 46), v, -9), add(add(m, d, 46), v, 9), add(add(m, d, 6), v, 24)].map(p => lift(p, .16)), TY.cobble, [1.25, 1.1, .92]);
    const st = add(m, d, 27); cyl(b, st[0], st[1], .13, 3.6, 1.8, 1.4, 4, { col: [.34, .33, .32] }, true); cyl(b, st[0], st[1], 3.6, 5.6, .55, .7, 8, { col: hex('#4f8f7a'), par: [.7, .5, 0, 0] }, true);
    C.polys.push(mkPoly(Array.from({ length: 8 }, (_, k) => [st[0] + Math.cos(k * .785) * 1.8, st[1] + Math.sin(k * .785) * 1.8]), { top: 6 }));
    for (let k = 0; k < 90; k++) { const x = rr(-32, 44), z = rr(-72, 72); if ((x > 2 && Math.abs(z) < 28) || (Math.abs(z) < 48 && x < 6)) continue; const p = add(add(m, d, x), v, z); if (inCell(cells, p, 5) && C.trees.every(t => Math.hypot(t[0] - p[0], t[1] - p[1]) > 6.5)) C.trees.push([...p, rr(.9, 1.5)]); }
    for (const z of [-36, -24, -13, 13, 24, 36]) { const p = add(add(m, d, 9), v, z); C.glow.push([p[0], p[1], 13, [1, .78, .5], .85]); }
    for (const s of [-1, 1]) for (const x of [16, 34]) lampPost(C, add(add(m, d, x), v, s * 15), [-v[0] * s, -v[1] * s]);
    C.places.push(['Slottet', add(m, d, 16)[0], add(m, d, 16)[1], 46]);
  }

  // ---------- nabrzeże i woda ----------
  const coast = [];
  for (let i = 0; i <= NX; i++) { const p = node(i, NZ), a = node(Math.max(0, i - 1), NZ), z = node(Math.min(NX, i + 1), NZ), n = outN(z, a); coast.push([add(p, n, rowW(NZ)), add(p, n, rowW(NZ) + 27)]); }
  { const f = coast[0], l = coast[NX]; coast.unshift([[f[0][0] - 60, f[0][1]], [f[1][0] - 60, f[1][1]]]); coast.push([[l[0][0] + 60, l[0][1]], [l[1][0] + 60, l[1][1]]]); }
  C.coast = coast;
  for (let k = 0; k < coast.length - 1; k++) {
    const [a0, a1] = coast[k], [b0, b1] = coast[k + 1], n0 = nrm2(sub(a1, a0)), n1 = nrm2(sub(b1, b0));
    const S = 6; for (let q = 0; q < S; q++) { const t = q / S, u = (q + 1) / S, p = mix2(a0, a1, t), r = mix2(b0, b1, t), s = mix2(b0, b1, u), w = mix2(a0, a1, u); surf(C.surf, [lift(p, .13), lift(r, .13), lift(s, .13), lift(w, .13)], q === 0 || q === S - 1 ? TY.kerb : TY.paving); }
    for (const [p, q, y0, y1, ty] of [[a0, b0, 0, .13, TY.kerb], [b1, a1, -5, .13, TY.quay]]) {
      const n = outN(p, q), i0 = C.surf.n; const f = ty === TY.kerb ? [q, p] : [q, p];
      const nn = ty === TY.kerb ? n : n; for (const [e, y] of [[f[0], y0], [f[1], y0], [f[1], y1], [f[0], y1]]) C.surf.v({ position: lift(e, y), normal: [nn[0], 0, nn[1]], aTyp: ty, aCol: [1, 1, 1] }); C.surf.quad(i0, i0 + 1, i0 + 2, i0 + 3);
    }
    surf(C.surf, [lift(a1, -2.7), lift(b1, -2.7), lift(add(b1, n1, 60), -9), lift(add(a1, n0, 60), -9)], TY.seabed);
    C.slabs.push(mkPoly([a0, b0, b1, a1]));
    const L = len2(sub(b1, a1)), m = Math.floor(L / 9);
    for (let q = 0; q < m; q++) { const p = add(mix2(a1, b1, (q + .5) / m), n0, -.7); cyl(C.posts, p[0], p[1], .13, .62, .16, .2, 8, { col: [.03, .03, .032], par: [.6, .5, 0, 0] }, true); }
  }
  C.land = (x, z) => { for (let k = 0; k < coast.length - 1; k++) { const a = coast[k][1], b = coast[k + 1][1]; if (x >= a[0] && x <= b[0]) return z < a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return z < coast[0][1][1]; };
  C.minX = node(0, 3)[0] - 60; C.maxX = node(NX, 3)[0] + 60;
  for (const s of [0, 1]) {                            // zamknięcia nabrzeża
    const p = s ? node(NX, NZ) : node(0, NZ), q = s ? node(NX, NZ - 1) : node(0, NZ - 1), x0 = p[0] + (s ? 15 : -15 - 45), b = chunk(s ? NX : -1, NZ);
    const P = [[x0, p[1] - 12], [x0 + 45, p[1] - 12], [x0 + 45, p[1] + 33], [x0, p[1] + 33]];
    for (let k = 0; k < 4; k++) wall(b, P[k], P[(k + 1) % 4], .1, 16, { sty: ST.brick, col: BRICK[2], bay: 3.4, fh: 4, floors: 4, seed: 9000 + s, base: .1 });
    poly3(b, P.map(p => lift(p, 16)), { col: [.2, .18, .17], up: 1 }); C.polys.push(mkPoly(P, { top: 16, solid: true }));
  }

  // ---------- Operahuset ----------
  C.patches = [];
  {
    const A = coast[6][1], B = coast[7][1], u = nrm2(sub(B, A)), v = [-u[1], u[0]], o = add(mix2(A, B, .5), v, -1.5), b = chunk(5, NZ);
    const W = (x, z) => add(add(o, u, x), v, z), P3 = (x, z, y) => lift(W(x, z), y), M = hex('#ece9e2');
    C.opera = { o, u, v };
    const patch = (x0, x1, z0, z1, h0, h1, n = 6) => {
      C.patches.push({ x0, x1, z0, z1, h0, k: (h1 - h0) / (z1 - z0) });
      const m = Math.max(2, Math.round((x1 - x0) / 8));
      for (let q = 0; q < n; q++) for (let r = 0; r < m; r++) { const a = q / n, c = (q + 1) / n, X0 = x0 + (x1 - x0) * r / m, X1 = x0 + (x1 - x0) * (r + 1) / m, H = t => h0 + (h1 - h0) * t, Z = t => z0 + (z1 - z0) * t; surf(C.surf, [P3(X0, Z(a), H(a)), P3(X1, Z(a), H(a)), P3(X1, Z(c), H(c)), P3(X0, Z(c), H(c))], TY.marble); }
    };
    const T = 9.13;
    patch(-20, 20, 0, 20, .14, .14, 3); patch(-46, -20, 0, 46, .14, T); patch(20, 46, 0, 46, .14, T);
    patch(-46, 46, 46, 62, T, T, 2); patch(-20, 20, 20, 46, T + .02, T + .02, 3); patch(-46, 46, 62, 110, T, -4, 8);
    const side = (x, s) => { const q = [P3(x, 0, -5), P3(x, 110, -5), P3(x, 62, T), P3(x, 46, T), P3(x, 0, .14)]; const n = [u[0] * s, 0, u[1] * s], i0 = C.surf.n; for (const p of s < 0 ? q : [...q].reverse()) C.surf.v({ position: p, normal: n, aTyp: TY.marble, aCol: [.9, .9, .9] }); for (let k = 1; k < 4; k++) C.surf.tri(i0, i0 + k, i0 + k + 1); };
    side(-46, -1); side(46, 1);
    for (const s of [-1, 1]) { const a = W(20 * s, 20), c = W(20 * s, 46); s < 0 ? wall(b, a, c, .1, T, { sty: ST.glass, col: [.5, .5, .48], bay: 1.6, fh: 9, floors: 1, seed: 8600, base: .1 }) : wall(b, c, a, .1, T, { sty: ST.glass, col: [.5, .5, .48], bay: 1.6, fh: 9, floors: 1, seed: 8600, base: .1 }); }
    wall(b, W(-20, 20), W(20, 20), .1, T - .9, { sty: ST.glass, col: [.45, .46, .46], bay: 1.7, fh: 8.4, floors: 1, seed: 8600, base: .1 });
    { const m = W(0, 19.2); box(b, [m[0], T - .42, m[1]], u, [20, .45, 1.4], { col: M, par: [0, .35, 0, 0] }); }
    const tw = [[-15, 30], [15, 30], [15, 58], [-15, 58]].map(p => W(...p));
    for (let k = 0; k < 4; k++) wall(b, tw[k], tw[(k + 1) % 4], T, T + 12, { sty: ST.metal, col: hex('#c9cbcc'), seed: 1 });
    poly3(b, tw.map(p => lift(p, T + 12)), { col: M, up: 1 }); C.polys.push(mkPoly(tw, { top: T + 12, bot: T - 1, solid: true }));
    { const p = W(0, 12); C.glow.push([p[0], p[1], 16, [1, .7, .4], .9]); C.places.push(['Operahuset', W(0, 30)[0], W(0, 30)[1], 52]); }
    { // Munch: wieżowiec z pochylonym czubem
      const a = coast[8][1], c = coast[9][1], uu = nrm2(sub(c, a)), vv = [-uu[1], uu[0]], m = add(mix2(a, c, .42), vv, -13), h = 44, bb = chunk(8, NZ);
      const Q = [[-13, -8], [13, -8], [13, 8], [-13, 8]].map(([x, z]) => add(add(m, uu, x), vv, z));
      for (let k = 0; k < 4; k++) wall(bb, Q[k], Q[(k + 1) % 4], .1, h, { sty: ST.barcode, col: hex('#a9b3b5'), bay: 2.2, fh: 1.6, floors: 27, seed: 8700, base: .1 });
      const U = Q.map(p => add(p, uu, 5)), op = { sty: ST.glass, col: hex('#8b989c'), par: [2.2, 1.6, 9, 8701] };
      for (let k = 0; k < 4; k++) { const e = (k + 1) % 4; poly3(bb, [lift(Q[e], h), lift(Q[k], h), lift(U[k], h + 16), lift(U[e], h + 16)], op); }
      poly3(bb, U.map(p => lift(p, h + 16)), { col: [.3, .3, .3], up: 1 }); C.polys.push(mkPoly(Q, { top: h, solid: true })); C.places.push(['MUNCH', m[0], m[1], 34]);
    }
    C.places.push(['Barcode', node(5, NZ - 1)[0], node(5, NZ - 1)[1] + 42, 60]);
  }

  // ---------- jezdnia, oznakowanie, tory ----------
  const ext = 40; {
    const x0 = C.minX - ext, x1 = C.maxX + ext, z0 = node(4, 0)[1] - 110, step = 24;
    for (let x = x0; x < x1; x += step) for (let z = z0; z < NZ * DZ + 60; z += step) {
      const q = [[x, z], [x + step, z], [x + step, z + step], [x, z + step]];
      if (q.every(p => !C.land(p[0], p[1] + 14))) continue;
      const cl = q.map(p => { let zz = p[1]; for (let k = 0; k < coast.length - 1; k++) { const a = coast[k][0], b = coast[k + 1][0]; if (p[0] >= a[0] && p[0] <= b[0]) zz = Math.min(zz, a[1] + (b[1] - a[1]) * (p[0] - a[0]) / (b[0] - a[0]) + 4); } return [p[0], zz]; });
      surf(C.surf, [cl[0], cl[1], cl[2], cl[3]].map(p => lift(p, 0)), TY.asphalt);
    }
  }
  const strip = (a, b, w, y, ty, col) => { const n = outN(a, b); surf(C.marks, [add(a, n, w), add(b, n, w), add(b, n, -w), add(a, n, -w)].map(p => lift(p, y)), ty, col); };
  const tramRow = new Set(), tk = (a, b) => [a, b].sort().join('|');
  const loop = []; for (let i = 1; i < 8; i++) loop.push([i, 1]); for (let j = 1; j < 4; j++) loop.push([8, j]); for (let i = 8; i > 1; i--) loop.push([i, 4]); for (let j = 4; j > 1; j--) loop.push([1, j]);
  loop.forEach((n, k) => tramRow.add(tk(n + '', loop[(k + 1) % loop.length] + '')));
  const edges = C.edges = [];
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
    if (i < NX && hE(i, j)) edges.push({ a: [i, j], b: [i + 1, j], w: hE(i, j), row: j, name: ROWS[j] });
    if (j < NZ) edges.push({ a: [i, j], b: [i, j + 1], w: vE(i, j), col: i, name: COLS[i] });
  }
  for (const e of edges) {
    const A = node(...e.a), B = node(...e.b), L = len2(sub(B, A)), t = nrm2(sub(B, A)), n = outN(A, B); e.A = A; e.B = B; e.t = t; e.n = n; e.L = L;
    const c0 = (e.row !== undefined ? colW(e.a[0]) : rowW(e.a[1])) + 7, c1 = (e.row !== undefined ? colW(e.b[0]) : rowW(e.b[1])) + 7;
    e.c0 = c0; e.c1 = c1; const tram = e.tram = tramRow.has(tk(e.a + '', e.b + ''));
    if (e.row === 3) { const m = c0 - 4.5, k = c1 - 4.5, S = 6; for (let q = 0; q < S; q++) strip(add(A, t, m + (L - m - k) * q / S), add(A, t, m + (L - m - k) * (q + 1) / S), e.w - .02, .012, TY.cobble); }
    else {
      if (e.row === NZ || e.row === NZ - 1) for (const q of [-1, 1]) strip(add(add(A, t, c0), n, q * (e.w - .45)), add(add(B, t, -c1), n, q * (e.w - .45)), .06, .014, TY.mark);
    }
    for (const [p, d, c] of [[A, 1, c0], [B, -1, c1]]) {    // pasy
      const m = add(p, t, d * (c - 2.2)), k = Math.floor(e.w * 2 / 1.0);
      if ((e.a[0] * 7 + e.a[1] * 3 + (d > 0 ? 1 : 2)) % 3 && e.row !== 3) for (let q = 0; q < k; q++) { const o = add(m, n, (q + .5) / k * 2 * e.w - e.w); strip(add(o, t, -1.5), add(o, t, 1.5), .25, .016, TY.mark); }
      const st = add(p, t, d * (c + .1)); surf(C.marks, [add(add(st, n, d * .1), t, -.2), add(add(st, n, d * (e.w - .3)), t, -.2), add(add(st, n, d * (e.w - .3)), t, .2), add(add(st, n, d * .1), t, .2)].map(p => lift(p, .015)), TY.mark);
    }
    // latarnie na linkach, drzewa, zaparkowane auta
    const nl = Math.max(2, Math.round(L / 27));
    for (let k = 0; k < nl; k++) {
      const p = add(A, t, (k + .5) * L / nl), har = e.row === NZ || e.row === NZ - 1 || e.row === 3;
      if (har) for (const s of [-1, 1]) { const q = add(p, n, s * (e.w + .7)); lampPost(C, q, [-n[0] * s, -n[1] * s]); }
      else { C.lamps.push([p[0], 7.4, p[1], 1]); C.bulbs.push([p[0], 7.35, p[1], 1]); box(C.posts, [p[0], 7.62, p[1]], n, [.34, .14, .34], { col: [.03, .03, .03] }); box(C.posts, [p[0], 8, p[1]], n, [e.w + SIDE, .014, .014], { col: [.02, .02, .02] }); }
    }
    const park = !tram && e.row !== 3 && e.row !== NZ;
    if (park) for (const s of [-1, 1]) for (let q = c0 + 5; q < L - c1 - 5; q += 5.7) if (R() < .42) { const p = add(add(A, t, q), n, s * (e.w - 1.15)), yaw = Math.atan2(t[0], t[1]) + (s < 0 ? 0 : Math.PI); C.parked.push([p[0], p[1], yaw, pick(CAR), R()]); }
    if (e.row === 3 || e.row === NZ || e.col === 1 || e.col === 5) for (const s of [-1, 1]) for (let q = c0 + 7; q < L - c1 - 4; q += 13.5) { if (e.row === NZ && s === -1 && 0) continue; C.trees.push([...add(add(A, t, q), n, s * (e.w + 1.25)), rr(.7, .95)]); }
  }
  // tory: zaokrąglona pętla, dwa kierunki
  {
    const pts = loop.map(n => node(...n)), N = pts.length, path = [];
    for (let k = 0; k < N; k++) { const a = pts[(k + N - 1) % N], b = pts[k], c = pts[(k + 1) % N], d1 = nrm2(sub(a, b)), d2 = nrm2(sub(c, b)), str = d1[0] * d2[0] + d1[1] * d2[1] < -.7, r = str ? 18 : 17; const p = add(b, d1, r), q = add(b, d2, r); for (let s = 0; s <= 10; s++) { const t = s / 10; path.push(mix2(mix2(p, b, t), mix2(b, q, t), t)); } }
    const full = []; for (let k = 0; k < path.length; k++) { const a = path[k], b = path[(k + 1) % path.length], m = Math.max(1, Math.round(len2(sub(b, a)) / 8)); for (let s = 0; s < m; s++) full.push(mix2(a, b, s / m)); }
    C.tram = full; const nn = full.map((p, k) => { const a = full[(k + full.length - 1) % full.length], b = full[(k + 1) % full.length]; return outN(a, b); });
    C.tramN = nn;
    for (const off of [-1.75, 1.75]) for (const g of [-.72, .72]) for (let k = 0; k < full.length; k++) {
      const m = (k + 1) % full.length, a = add(full[k], nn[k], off + g), b = add(full[m], nn[m], off + g), w = .045;
      surf(C.marks, [add(a, nn[k], w), add(b, nn[m], w), add(b, nn[m], -w), add(a, nn[k], -w)].map(p => lift(p, .017)), TY.rail);
      surf(C.marks, [add(a, nn[k], .11), add(b, nn[m], .11), add(b, nn[m], w), add(a, nn[k], w)].map(p => lift(p, .013)), TY.asphalt, [.35, .35, .35]);
    }
    for (const off of [-1.75, 1.75]) for (let k = 0; k < full.length; k++) { const m = (k + 1) % full.length, a = add(full[k], nn[k], off), b = add(full[m], nn[m], off), c = mix2(a, b, .5), t = nrm2(sub(b, a)); box(C.posts, [c[0], 5.9, c[1]], t, [len2(sub(b, a)) / 2, .012, .012], { col: [.02, .02, .02] }); }
  }
  C.lamps.push(...[-1, 1].flatMap(s => [8, 30, 52].map(z => { const { o, u, v } = C.opera, p = add(add(o, u, s * 45), v, z); return [p[0], .8 + z * .17, p[1], .35]; })));

  C.mkPoly = mkPoly; dressStreets(C, edges, SIDE);

  // ---------- kolizje ----------
  const H = new Hash(16), HS = new Hash(16);
  for (const t of C.trees) C.polys.push(mkPoly(Array.from({ length: 6 }, (_, k) => [t[0] + Math.cos(k * 1.047) * .22, t[1] + Math.sin(k * 1.047) * .22]), { top: 6 }));
  for (const p of C.parked) { const f = [Math.sin(p[2]), Math.cos(p[2])], r = [f[1], -f[0]]; const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => add(add([p[0], p[1]], f, b * 2.15), r, a * .88)); const ar = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]); C.polys.push(mkPoly(ar > 0 ? q : q.reverse(), { top: 1.4, van: p[4] < .22 })); }
  for (const p of C.polys) H.add(p, p.bb, 1.5);
  for (const p of C.slabs) HS.add(p, p.bb, .5);
  const W = C.world = {
    grip: 1, dyn: [],
    patch(x, z, y) {
      const { o, u, v } = C.opera, dx = x - o[0], dz = z - o[1], a = dx * u[0] + dz * u[1], c = dx * v[0] + dz * v[1];
      if (a < -46 || a > 46 || c < 0 || c > 110) return null;
      let best = null, bh = -99, lo = null, lh = 99;
      for (const p of C.patches) if (a >= p.x0 && a <= p.x1 && c >= p.z0 && c <= p.z1) { const h = p.h0 + p.k * (c - p.z0); if (h <= y + .55) { if (h > bh) { bh = h; best = p; } } else if (h < lh) { lh = h; lo = p; } }
      W.ph = best ? bh : lh; return best || lo;
    },
    height(x, z, y = 0) {
      if (W.patch(x, z, y)) return W.ph;
      for (const s of HS.at(x, z)) { const d = sdConvex(s, x, z); if (d < 0) return .13 * clamp(-d / .22, 0, 1); }
      return C.land(x, z) ? 0 : -4;
    },
    gradient(x, z, y) { const p = W.patch(x, z, y); if (!p || !p.k) return [0, 0]; const v = C.opera.v; return [p.k * v[0], p.k * v[1]]; },
    wallNormal(x, z, y, vx, vz) { let nx = 0, nz = 0; for (let k = 0; k < 16; k++) { const a = k * .3927, c = Math.cos(a), s = Math.sin(a); if (W.height(x + c * .9, z + s * .9, y) - y < .55) { nx += c; nz += s; } } const l = Math.hypot(nx, nz); if (l < .1) { const m = Math.hypot(vx, vz) || 1; return [-vx / m, -vz / m]; } return [nx / l, nz / l]; },
    // najbliższe auto w zasięgu najazdu: d < 0 to wnętrze obrysu
    car(x, z) { let best = null; const test = p => { if (p.top > 1.5 || p.solid) return; const d = sdConvex(p, x, z); if (d < 1.15 && (!best || d < best.d)) best = { d, nx: p.nrm[p.k][0], nz: p.nrm[p.k][1], vx: p.vx || 0, vz: p.vz || 0, len: edge(p), rim: rim(p, x, z), p }; }; for (const p of H.at(x, z)) test(p); for (const p of W.dyn) if (Math.abs(p.cx - x) < 6 && Math.abs(p.cz - z) < 6) test(p); return best; },
    collide(x, z, r, y, hop) {
      let best = null;
      const test = (p, vx, vz) => { if (hop === 3 ? p.solid : hop && !p.solid && (hop === 2 || p.top <= 1.5)) return; /* 2: same budynki, 3: wszystko poza budynkami */ if (y > p.top - .3 || (p.bot !== undefined && y < p.bot)) return; const d = sdConvex(p, x, z); if (d < r && (!best || r - d > best.depth)) best = { nx: p.nrm[p.k][0], nz: p.nrm[p.k][1], depth: r - d, vx, vz, len: edge(p), rim: rim(p, x, z), p }; };
      for (const p of H.at(x, z)) test(p, 0, 0);
      for (const p of W.dyn) if (Math.abs(p.cx - x) < 20 && Math.abs(p.cz - z) < 20) test(p, p.vx, p.vz);
      return best;
    },
    solid(x, z, r, y) { for (const p of H.at(x, z)) if (p.solid && y < p.top && !(p.bot !== undefined && y < p.bot) && sdConvex(p, x, z) < r) return true; return false; },
  };
  C.street = (x, z) => { let best = null, bd = 14; for (const e of edges) { const px = x - e.A[0], pz = z - e.A[1], s = px * e.t[0] + pz * e.t[1]; if (s < -4 || s > e.L + 4) continue; const d = Math.abs(px * e.t[1] - pz * e.t[0]); if (d < bd) { bd = d; best = e; } } return best && best.name; };
  C.cells = cells; C.mkPoly = mkPoly; C.H = H;
  bakeCityMap(C, cells);
  return C;
}
function inCell(cells, p, m) { return cells.some(c => c.k === 'palace' && sdConvex(mkPoly(c.inn), p[0], p[1]) < -m * .3); }
function clipPath(C, inn, a, z, e, w) {
  const P = mkPoly(inn); let t0 = 0, t1 = 1; const d = sub(z, a);
  for (let i = 0; i < 4; i++) { const n = P.nrm[i], q = P.pts[i], den = d[0] * n[0] + d[1] * n[1], num = (q[0] - a[0]) * n[0] + (q[1] - a[1]) * n[1]; if (Math.abs(den) < 1e-6) continue; const t = num / den; if (den > 0) t1 = Math.min(t1, t); else t0 = Math.max(t0, t); }
  const A = add(a, d, t0), B = add(a, d, t1); surf(C.marks, [add(A, e, w), add(B, e, w), add(B, e, -w), add(A, e, -w)].map(p => lift(p, .15)), TY.paving);
}
function lampPost(C, q, d) {
  const b = C.posts, o = { col: [.025, .027, .03], par: [.7, .45, 0, 0] }; cyl(b, q[0], q[1], .1, .8, .11, .09, 8, o); cyl(b, q[0], q[1], .8, 7.2, .07, .05, 8, o);
  const e = add(q, d, 1.7), m = add(q, d, .85); box(b, [m[0], 7.2, m[1]], d, [.9, .035, .035], o); box(b, [e[0], 7.2, e[1]], d, [.36, .06, .15], o);
  C.lamps.push([e[0], 7.1, e[1], .8]); C.bulbs.push([e[0], 7.12, e[1], .8]);
}

// Mapa miasta: rgb = natężenie światła latarni i witryn przy ziemi, a = widoczność nieba
function bakeCityMap(C, cells) {
  const x0 = C.minX - 30, x1 = C.maxX + 30, z0 = C.node(4, 0)[1] - 95, z1 = NZ * DZ + 175, W = 1024, Hh = 768, sx = (x1 - x0) / W, sz = (z1 - z0) / Hh;
  const L = new Float32Array(W * Hh * 3);
  const splat = (x, z, rad, f) => { const i0 = Math.max(0, (x - rad - x0) / sx | 0), i1 = Math.min(W - 1, (x + rad - x0) / sx | 0), j0 = Math.max(0, (z - rad - z0) / sz | 0), j1 = Math.min(Hh - 1, (z + rad - z0) / sz | 0); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(x0 + (i + .5) * sx - x, z0 + (j + .5) * sz - z); if (d < rad) f((j * W + i) * 3, d); } };
  const warm = [1, .66, .34];
  for (const [x, y, z, k] of C.lamps) splat(x, z, 24, (o, d) => { const h = Math.max(y, 3), v = k * 1.1 * h * h * h / Math.pow(d * d + h * h, 1.5) * (1 - (d / 24) ** 2); for (let c = 0; c < 3; c++) L[o + c] += v * warm[c]; });
  for (const [x, z, r, col, k] of C.glow) splat(x, z, r + 3, (o, d) => { const v = k * (1 - d / (r + 3)) ** 1.6; for (let c = 0; c < 3; c++) L[o + c] += v * col[c]; });
  const q = 4, gw = W / q, gh = Hh / q, hm = new Float32Array(gw * gh), vis = new Float32Array(gw * gh);
  for (const p of C.polys) if (p.top > 8) { const i0 = Math.max(0, (p.bb[0] - x0) / sx / q | 0), i1 = Math.min(gw - 1, (p.bb[2] - x0) / sx / q | 0), j0 = Math.max(0, (p.bb[1] - z0) / sz / q | 0), j1 = Math.min(gh - 1, (p.bb[3] - z0) / sz / q | 0); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) if (sdConvex(p, x0 + (i + .5) * sx * q, z0 + (j + .5) * sz * q) < 0) hm[j * gw + i] = Math.max(hm[j * gw + i], p.top); }
  for (const t of C.trees) { const i = (t[0] - x0) / sx / q | 0, j = (t[1] - z0) / sz / q | 0; if (i >= 0 && j >= 0 && i < gw && j < gh) hm[j * gw + i] = Math.max(hm[j * gw + i], 4.5); }
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { if (hm[j * gw + i] > 8) { vis[j * gw + i] = -1; continue; } let s = 0; for (let a = 0; a < 12; a++) { const c = Math.cos(a * .5236), d = Math.sin(a * .5236); let m = 0; for (let r = 1; r < 13; r++) { const x = i + c * r | 0, z = j + d * r | 0; if (x < 0 || z < 0 || x >= gw || z >= gh) break; m = Math.max(m, hm[z * gw + x] / (r * sx * q)); } s += 1 / (1 + m * m); } vis[j * gw + i] = s / 12; }
  for (let pass = 0; pass < 5; pass++) { const c = vis.slice(); for (let j = 1; j < gh - 1; j++) for (let i = 1; i < gw - 1; i++) if (c[j * gw + i] < 0) { let s = 0, n = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const v = c[(j + b) * gw + i + a]; if (v >= 0) { s += v; n++; } } if (n) vis[j * gw + i] = s / n; } }
  const data = new Uint16Array(W * Hh * 4), hf = THREE.DataUtils.toHalfFloat;
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
    const o = j * W + i, fx = clamp((i + .5) / q - .5, 0, gw - 1.001), fy = clamp((j + .5) / q - .5, 0, gh - 1.001), a = fx | 0, b = fy | 0, u = fx - a, v = fy - b, G = (x, y) => Math.max(.3, vis[Math.min(gh - 1, y) * gw + Math.min(gw - 1, x)]);
    for (let c = 0; c < 3; c++) data[o * 4 + c] = hf(Math.min(6, L[o * 3 + c]));
    data[o * 4 + 3] = hf((G(a, b) * (1 - u) + G(a + 1, b) * u) * (1 - v) + (G(a, b + 1) * (1 - u) + G(a + 1, b + 1) * u) * v);
  }
  const t = new THREE.DataTexture(data, W, Hh, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  C.map = t; C.mapRect = new THREE.Vector4(x0, z0, 1 / (x1 - x0), 1 / (z1 - z0));
}
