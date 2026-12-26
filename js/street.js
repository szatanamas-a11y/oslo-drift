// Wyposażenie ulic: sygnalizacja, oznakowanie, znaki, wiaty, ławki. Wszystko trafia do wspólnych buforów miasta,
// które splitGeo tnie na kwadraty, więc rysuje się tylko to, co jest w kadrze. Żadnych nowych świateł ani tekstur.
import * as THREE from 'three';
import { TY, ST, NX, NZ, Buf, box, cyl, poly3, surf } from './city.js';

export const CYCLE = 20;
// Faza świateł: 0 zielone, 1 żółte, 2 czerwone, 3 czerwone z żółtym. Oś 0 to ulice wzdłuż x, oś 1 w poprzek.
export const phase = (t, off, axis) => { const u = (((t + off + axis * CYCLE / 2) % CYCLE) + CYCLE) % CYCLE; return u < 7 ? 0 : u < 9 ? 1 : u < CYCLE - 1.2 ? 2 : 3; };
export const SIGNAL = { position: 3, normal: 3, aSig: 3 }; // przesunięcie fazy, oś, która lampa (0 czerwona, 1 żółta, 2 zielona)

const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], lift = (p, y) => [p[0], y, p[1]];
const YEL = [1.25, .80, .16], WHT = [1, 1, 1], RED = [1.15, .40, .30], DARK = { col: [.022, .024, .027], par: [.5, .5, 0, 0] }, STEEL = { col: [.30, .31, .32], par: [.9, .38, 0, 0] }, WOOD = { col: [.20, .105, .05], par: [0, .7, 0, 0] };
const plain = c => ({ col: c, par: [0, .5, 0, 0] });

export function dressStreets(C, edges, SIDE) {
  let s0 = 77; const R = () => (s0 = (s0 * 16807) % 2147483647) / 2147483647, P = C.posts, M = C.marks, sig = C.signals = new Buf(SIGNAL); C.sig = new Map();
  const quad = (a, b, n, w, y, ty = TY.mark, col = WHT) => surf(M, [add(a, n, w), add(b, n, w), add(b, n, -w), add(a, n, -w)].map(p => lift(p, y)), ty, col);
  // kształt z listy wielokątów wypukłych w układzie znaku: x w prawo, y w górę
  const plate = (c, y, r, f, shapes) => shapes.forEach(([pts, col], i) => poly3(P, pts.map(([u, v]) => [c[0] + r[0] * u + f[0] * (.012 + i * .004), y + v, c[1] + r[1] * u + f[1] * (.012 + i * .004)]), plain(col)));
  const ngon = (r, n = 12) => Array.from({ length: n }, (_, k) => [Math.cos(k / n * 6.2832) * r, Math.sin(k / n * 6.2832) * r]), sq = (x, y, w, h) => [[x - w, y - h], [x + w, y - h], [x + w, y + h], [x - w, y + h]];
  const W = [.72, .72, .70], K = [.02, .02, .02], five = x => [sq(x, .125, .055, .016), sq(x - .042, .062, .015, .06), sq(x, .004, .055, .016), sq(x + .042, -.058, .015, .06), sq(x, -.122, .055, .016)], zero = x => [sq(x, .125, .055, .016), sq(x, -.122, .055, .016), sq(x - .042, 0, .015, .13), sq(x + .042, 0, .015, .13)], three = x => [sq(x, .125, .055, .016), sq(x, .004, .055, .016), sq(x, -.122, .055, .016), sq(x + .042, 0, .015, .13)];
  const limit = d => [[ngon(.32), [.55, .012, .012]], [ngon(.245), W], ...[...(d === 5 ? five : three)(-.085), ...zero(.085)].map(q => [q, K])];
  const cross = [[sq(0, 0, .30, .30), [.012, .09, .42]], [[[-.23, -.20], [.23, -.20], [0, .22]], W], [sq(0, -.02, .030, .10), K], [sq(-.03, -.13, .055, .022), K]];
  const pole = (p, h, r = .035) => cyl(P, p[0], p[1], .1, h, r, r, 5, STEEL);
  const solid = (c, u, v, a, b, top) => { const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(add(c, u, i * a), v, j * b)), ar = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]); C.polys.push(C.mkPoly(ar > 0 ? q : q.reverse(), { top })); };

  // ---- które skrzyżowania mają sygnalizację ----
  const deg = new Map(), key = n => n + ''; for (const e of edges) for (const n of [e.a, e.b]) { const d = deg.get(key(n)) || [0, 0]; d[e.row !== undefined ? 0 : 1]++; deg.set(key(n), d); }
  for (const [k, d] of deg) { const [i, j] = k.split(',').map(Number); if (d[0] + d[1] >= 3 && d[0] && d[1] && j !== 3 && (i + j * 2) % 5 !== 4) C.sig.set(k, (i * 7.3 + j * 4.9) % CYCLE); }
  // głowica: skrzynka z daszkami i trzy soczewki
  const head = (c, y, f, off, axis) => { const r = [f[1], -f[0]]; box(P, [c[0], y, c[1]], r, [.15, .46, .10], DARK);
    for (let k = 0; k < 3; k++) { const yy = y + .29 - k * .29, z = add(c, f, .115); box(P, [z[0] + f[0] * .06, yy + .125, z[1] + f[1] * .06], r, [.11, .012, .09], DARK); const pts = ngon(.098, 8), i0 = sig.n; for (const [u, v] of pts) sig.v({ position: [z[0] + r[0] * u, yy + v, z[1] + r[1] * u], normal: [f[0], 0, f[1]], aSig: [off, axis, k] }); for (let q = 1; q < 7; q++) sig.tri(i0, i0 + q, i0 + q + 1); } };

  for (const e of edges) {
    const { A, B, t, L, c0, c1, w } = e, n = e.n, ped = e.row === 3, axis = e.row !== undefined ? 0 : 1, lane = Math.min(w * .42, 2.9), park = !e.tram && !ped && e.row !== NZ, wide = e.row === NZ - 1;
    const at = (s, o) => add(add(A, t, s), n, o), a0 = c0 + 1, a1 = L - c1 - 1;
    if (ped) { // deptak: ławki, donice, słupki na wjazdach
      for (const s of [-1, 1]) for (let q = c0 + 9; q < a1 - 6; q += 12) { const p = at(q, s * (w - 2.1)), r = R(); if (r < .5) { for (const x of [-.7, .7]) box(P, [...add(p, t, x), 0].map((v, i, a) => i === 0 ? a[0] : i === 1 ? .24 : p[1] + t[1] * x), t, [.04, .22, .2], DARK); box(P, [p[0], .47, p[1]], t, [.95, .03, .24], WOOD); const b = add(p, n, s * .25); box(P, [b[0], .74, b[1]], t, [.95, .14, .025], WOOD); solid(p, t, n, .95, .3, .8); }
        else if (r < .85) { cyl(P, p[0], p[1], .01, .55, .40, .52, 8, { col: [.13, .12, .11], par: [0, .8, 0, 0] }, 1); cyl(P, p[0], p[1], .5, 1.05, .46, .12, 7, { col: [.035, .07, .02], par: [0, .9, 0, 0] }, 1); solid(p, t, n, .4, .4, .95); } }
      continue;
    }
    // ---- oś jezdni: w Norwegii żółta, przed skrzyżowaniem ciągła ----
    if (!e.tram) { quad(at(a0, 0), at(a0 + 12, 0), n, .07, .015, TY.mark, YEL); quad(at(a1 - 12, 0), at(a1, 0), n, .07, .015, TY.mark, YEL); for (let q = a0 + 15; q < a1 - 16; q += 7.5) quad(at(q, 0), at(q + 3.4, 0), n, .07, .015, TY.mark, YEL); }
    else for (const s of [-1, 1]) for (let q = a0 + 1; q < a1 - 3; q += 6) quad(at(q, s * 3.45), at(q + 2.6, s * 3.45), n, .06, .016); // granica torowiska
    if (park) for (const s of [-1, 1]) { const in_ = s * (w - 2.2); for (let q = c0 + 2.15; q < L - c1 - 1.5; q += 5.7) { quad(at(q, in_), at(q, s * (w - .12)), t, .045, .0145); quad(at(q - .5, in_), at(q + .5, in_), n, .045, .0145); } }
    // ---- czerwony pas rowerowy na Dronning Eufemias gate ----
    if (wide) for (const s of [-1, 1]) { const o = s * (w - 3.25); for (let q = a0; q < a1; q += 24) quad(at(q, o), at(Math.min(q + 24, a1), o), n, .78, .0125, TY.asphalt, RED); for (const k of [-.84, .84]) quad(at(a0, o + k), at(a1, o + k), n, .05, .0155); }
    // ---- studzienki ----
    for (let q = c0 + 8 + R() * 12; q < a1 - 6; q += 19 + R() * 24) { const p = at(q, (R() < .5 ? -1 : 1) * lane * (.55 + R() * .3)); surf(M, ngon(.34, 10).map(([x, y]) => [p[0] + x, .0132, p[1] + y]), TY.asphalt, [.38, .38, .40]); surf(M, ngon(.27, 10).map(([x, y]) => [p[0] + x, .0142, p[1] + y]), TY.asphalt, [.75, .75, .78]); }
    // ---- wloty skrzyżowań: d to kierunek od skrzyżowania w głąb ulicy, jadący do niego trzyma się strony n*d ----
    for (const [p, d, c, node] of [[A, 1, c0, e.a], [B, -1, c1, e.b]]) {
      const to = [-t[0] * d, -t[1] * d], rt = [n[0] * d, n[1] * d], T = (s, o) => add(add(p, to, -s), rt, o), off = C.sig.get(key(node)), long = L - c0 - c1 > 34;
      if (long && !e.tram) for (const s of [c + 5.5, c + 17]) { const kind = (node[0] + node[1] + (d > 0 ? 1 : 0)) % 3, q = (a, b, ww) => quad(T(s + a, lane * (wide ? .8 : 1)), T(s + b, lane * (wide ? .8 : 1)), rt, ww, .0152); q(3.4, 1.3, .075); const o = lane * (wide ? .8 : 1);
        surf(M, [T(s + 1.35, o - .30), T(s + 1.35, o + .30), T(s, o)].map(v => lift(v, .0153)), TY.mark, WHT);
        if (kind) { const g = kind === 1 ? 1 : -1; surf(M, [T(s + 2.75, o), T(s + 2.45, o), T(s + 2.15, o + g * .55), T(s + 2.45, o + g * .55)].map(v => lift(v, .0153)), TY.mark, WHT); surf(M, [T(s + 2.75, o + g * .5), T(s + 1.85, o + g * .5), T(s + 2.0, o + g * 1.0)].map(v => lift(v, .0153)), TY.mark, WHT); } }
      const m = w * 2 | 0; if (!((e.a[0] * 7 + e.a[1] * 3 + (d > 0 ? 1 : 2)) % 3) && off !== undefined) for (let q = 0; q < m; q++) { const o = (q + .5) / m * 2 * w - w; quad(T(c - .7, o), T(c - 3.7, o), rt, .25, .016); }
      const side = T(c + .55, w + .55), f = [-to[0], -to[1]]; // znak i lampa patrzą na nadjeżdżającego
      if (off !== undefined) {
        cyl(P, side[0], side[1], .1, w > 7.2 ? 5.7 : 3.4, .065, .05, 6, DARK); const hd = add(side, f, .12); head(hd, 2.75, f, off, axis);
        if (w > 7.2) { const m1 = T(c + .55, w * .5 + .28), l = (w * .5 + .3) / 2; box(P, [m1[0] + rt[0] * 0, 5.62, m1[1]], rt, [l + .02, .035, .035], DARK); const e1 = add(T(c + .55, w * .5 - l + .3), f, .12); head(e1, 5.25, f, off, axis); }
        box(P, [side[0] - rt[0] * .16, 2.3, side[1] - rt[1] * .16], rt, [.10, .20, .08], DARK);
      } else { for (let o = .45; o < w - .3; o += .72) surf(M, [T(c + .42, o - .22), T(c + .42, o + .22), T(c + 1.02, o)].map(v => lift(v, .0162)), TY.mark, WHT); }
      const s1 = T(c + 2.6, w + .5), r = [f[1], -f[0]]; pole(s1, 2.95); plate(s1, 2.6, r, f, cross);
      const s2 = T(c + 9, -(w + .5)), g = to, r2 = [g[1], -g[0]]; if ((node[0] + node[1]) % 2 === 0) { pole(s2, 2.85); plate(s2, 2.5, r2, g, limit(w > 7 ? 5 : 3)); } else if (e.col !== undefined && w < 6.2 && d > 0) { pole(s2, 2.85); plate(s2, 2.5, r2, g, limit(3)); }
    }
    // ---- wiata przystankowa przy torach: szklany daszek i podświetlona gablota ----
    if (e.tram && L - c0 - c1 > 40) for (const s of [-1, 1]) { const c = at(L * .5 + s * 7, s * (w + 2.1)), bk = [n[0] * s, n[1] * s], G = (a, y, z, h) => { const q = add(add(c, t, a), bk, z); return [q[0], y, q[1]]; }, glass = { col: [.05, .07, .075], par: [.1, .06, 0, 0] };
      box(P, G(0, 2.45, 0), t, [2.1, .05, .75], DARK); for (const a of [-2, 0, 2]) box(P, G(a, 1.28, .68), t, [.035, 1.17, .035], DARK); box(P, G(0, 1.35, .70), t, [2, .85, .012], glass); box(P, G(-.3, .52, .42), t, [1.1, .03, .18], WOOD);
      box(P, G(2.05, 1.3, .05), bk, [.55, .95, .06], DARK); for (const q of [-1, 1]) { const m = G(2.05 + q * .064, 1.3, .05), k = [t[0] * q, t[1] * q]; poly3(P, [[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([u, v]) => [m[0] - k[1] * u * .48, 1.3 + v * .86, m[2] + k[0] * u * .48]), { col: [[.95, .55, .25], [.35, .6, .95], [.9, .85, .7]][R() * 3 | 0], par: [.30, 0, 0, 0], sty: ST.emi }); }
      quad(at(L * .5 + s * 7 - 9, s * (w + .28)), at(L * .5 + s * 7 + 9, s * (w + .28)), n, .10, .142); solid(c, t, bk, 2.1, .75, 2.5); C.lamps.push([c[0], 1.6, c[1], .30]); }
    // ---- chodniki: kosze, stojaki na rowery, hulajnogi, skrzynki ----
    for (const s of [-1, 1]) for (let q = c0 + 11 + R() * 9; q < a1 - 8; q += 17 + R() * 16) { const p = at(q, s * (w + .62)), r = R(); if (e.tram && Math.abs(q - L * .5) < 12) continue;
      if (r < .3) { cyl(P, p[0], p[1], .13, .95, .20, .22, 8, { col: [.03, .07, .045], par: [.2, .5, 0, 0] }, 1); }
      else if (r < .6) for (let k = 0; k < 4; k++) { const g = add(p, t, k * .75); for (const x of [0, .55]) { const h = add(g, n, s * x); box(P, [h[0], .52, h[1]], t, [.02, .40, .02], STEEL); } const h = add(g, n, s * .275); box(P, [h[0], .92, h[1]], n, [.29, .02, .02], STEEL); }
      else if (r < .82) for (let k = 0; k < 3; k++) { const g = add(p, t, k * .55), c = [[.02, .42, .28], [.55, .22, .02], [.42, .02, .16]][R() * 3 | 0]; box(P, [g[0], .24, g[1]], n, [.46, .035, .07], DARK); const h = add(g, n, s * -.42); box(P, [h[0], .72, h[1]], n, [.025, .50, .025], plain(c)); box(P, [h[0], 1.20, h[1]], t, [.22, .02, .02], DARK); for (const x of [-.5, .5]) { const z = add(g, n, x); box(P, [z[0], .22, z[1]], n, [.10, .10, .025], DARK); } }
      else { box(P, [p[0], .68, p[1]], t, [.45, .56, .20], { col: [.10, .12, .115], par: [.3, .6, 0, 0] }); solid(p, t, n, .45, .2, 1.24); } }
  }
}

// Dzieli bufor na kwadraty o boku q. Zwraca [geometria, punkty co ok. 10 m], punkty służą do sprawdzania zasłonięcia.
export function splitGeo(b, q) {
  const cells = new Map(), p = b.d.position; for (let i = 0; i < b.idx.length; i += 3) { const [a, c, d] = [b.idx[i], b.idx[i + 1], b.idx[i + 2]], x = (p[a * 3] + p[c * 3] + p[d * 3]) / 3, z = (p[a * 3 + 2] + p[c * 3 + 2] + p[d * 3 + 2]) / 3, k = Math.floor(x / q) + ',' + Math.floor(z / q); let m = cells.get(k); if (!m) cells.set(k, m = { b: new Buf(b.attrs), map: new Map(), pts: new Map() }); m.pts.set((x / 10 | 0) + ',' + (z / 10 | 0), [x, z]);
    m.b.tri(...[a, c, d].map(v => { let n = m.map.get(v); if (n === undefined) { n = m.b.n++; m.map.set(v, n); for (const at in b.attrs) { const s = b.attrs[at]; for (let j = 0; j < s; j++) m.b.d[at].push(b.d[at][v * s + j]); } } return n; })); }
  return [...cells.values()].map(m => [m.b.geo(), [...m.pts.values()]]);
}
