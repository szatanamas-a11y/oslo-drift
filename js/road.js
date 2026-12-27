// Autostrada E6: jeden pas terenu długości L, na końcach identyczny, więc po przejechaniu całości wszystko cofa się o L i droga nie ma końca.
// Położenie opisują dwie liczby: s (wzdłuż drogi, metry) i u (w poprzek, dodatnie w lewo). Jedziemy prawą jezdnią, czyli u < 0.
import * as THREE from 'three';
import { Buf, newWall, SURF, ST, TY, wall, poly3, box, cyl, surf, mkPoly, Hash, sdConvex, lift } from './shapes.js';

export const L = 6144, PAD = 1008;                       // PAD: zapas geometrii przed początkiem i za końcem
export const LANES = [-11, -7.4, -3.8], EDGE = 12.8, RAIL = 16.4, WALL = 26; // pasy: wolny, środkowy, szybki
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }, wrap = s => ((s % L) + L) % L;
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
// oś drogi: prawie prosta, z dwoma bardzo łagodnymi falami (promień łuku ponad kilometr)
const W1 = TAU * 3 / L, W2 = TAU * 7 / L, A1 = 24, A2 = 9;
export const cx = s => A1 * Math.sin(W1 * s) + A2 * Math.sin(W2 * s + 1), slope = s => A1 * W1 * Math.cos(W1 * s) + A2 * W2 * Math.cos(W2 * s + 1), yawAt = s => Math.atan(slope(s));
export const at = (s, u, o = []) => { const k = slope(s), l = Math.hypot(1, k); o[0] = cx(s) + u / l; o[1] = s - u * k / l; return o; };
export const inv = (x, z) => { let s = z; for (let i = 0; i < 3; i++) { const k = slope(s), l = Math.hypot(1, k), u = (x - cx(s)) * l; s = z + u * k / l; } const k = slope(s); return [s, (x - cx(s)) * Math.hypot(1, k)]; };
// zatoczki postojowe przy naszej jezdni
export const BAY = [420, 3500]; const HALF = 42, bayK = s => { let k = 0; for (const b of BAY) { const d = Math.abs(((s - b + L * 1.5) % L) - L / 2); k = Math.max(k, ss(HALF + 26, HALF, d)); } return k; };
const railR = s => -(RAIL + 7.2 * bayK(s));

export function buildRoad(seed = Math.random() * 1e9 | 0) {
  let sd = seed; const R = () => { sd = (sd + 0x6D2B79F5) | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, rr = (a, b) => a + (b - a) * R(), pick = a => a[R() * a.length | 0];
  const C = { L, polys: [], slabs: [], lamps: [], bulbs: [], trees: [], pines: [], surf: new Buf(SURF), marks: new Buf(SURF), solid: newWall(), thin: newWall(), signs: new Buf({ position: 3, normal: 3, uv: 2 }), dark: [] };
  const P = (s, u, y = 0) => { const q = at(s, u); return [q[0], y, q[1]]; }, dir = s => { const k = slope(s), l = Math.hypot(1, k); return [k / l, 1 / l]; }, left = s => { const [a, b] = dir(s); return [b, -a]; };
  // jeden element powtórzony tyle razy, ile trzeba: na początku i na końcu pasa stoją te same rzeczy
  const each = (s, f) => { s = wrap(s); for (const o of [-L, 0, L]) if (s + o > -PAD && s + o < L + PAD) f(s + o); };
  const line = (step, f) => { for (let s = -PAD; s < L + PAD; s += step) f(s, s + step); };
  const poly = (q, o) => { const a = q.reduce((t, p, i) => { const n = q[(i + 1) % q.length]; return t + p[0] * n[1] - n[0] * p[1]; }, 0); const p = mkPoly(a > 0 ? q : [...q].reverse(), o); C.polys.push(p); return p; };
  const strip = (a, b, u0, u1, y, ty, col, buf = C.surf) => { const f = u => typeof u === 'function' ? u : () => u, p = f(u0), q = f(u1), h = f(y); surf(buf, [P(a, q(a), h(a)), P(b, q(b), h(b)), P(b, p(b), h(b)), P(a, p(a), h(a))], ty, col); };

  // teren: przy drodze płasko, dalej łagodne pagórki; wszystko okresowe
  const wv = (n, p) => s => Math.sin(TAU * n * s / L + p), h1 = wv(4, seed % 7), h2 = wv(11, seed % 5), h3 = wv(23, 2), g1 = wv(5, seed % 6), g2 = wv(13, 1);
  const hill = (s, u) => { const a = Math.abs(u), t = u > 0 ? .55 * h1(s) + .3 * h2(s) + .15 * h3(s) : .55 * g1(s) + .3 * g2(s) + .15 * h3(s + 90); return ss(WALL, 90, a) * (2.5 + 5.5 * t) + ss(70, 300, a) * (7 + 12 * t); };
  C.ground = (s, u) => Math.abs(u) < WALL ? 0 : hill(s, u);
  const G = [0, 1.2, 2, RAIL + .1]; void G;

  // ---------- jezdnie ----------
  const asph = [1, 1, 1], shoul = [.86, .86, .88], WH = [1, 1, 1], YE = [1.25, .86, .22], conc = { col: [.33, .325, .31], par: [0, .8, 0, 0] }, steel = { col: [.30, .31, .32], par: [.6, .55, 0, 0] }, dkm = { col: [.045, .05, .055], par: [.6, .5, 0, 0] };
  line(12, (a, b) => {
    strip(a, b, -EDGE - .1, -.3, 0, TY.asphalt, asph); strip(a, b, .3, EDGE + .1, 0, TY.asphalt, asph); strip(a, b, railR, -EDGE - .1, 0, TY.asphalt, shoul); strip(a, b, EDGE + .1, RAIL, 0, TY.asphalt, shoul);
    for (const k of [-1, 1]) { strip(a, b, k * EDGE - .09, k * EDGE + .09, .004, TY.mark, WH, C.marks); strip(a, b, k * 2 - .09, k * 2 + .09, .004, TY.mark, YE, C.marks); for (const u of [5.6, 9.2]) strip(a + 3, a + 6.4, k * u - .07, k * u + .07, .004, TY.mark, WH, C.marks); }
  });
  for (const b of BAY) each(b, s => { for (let q = -3; q <= 3; q++) strip(s + q * 12 - 1.6, s + q * 12 - 1.45, -RAIL - 6.4, -RAIL + .2, .004, TY.mark, WH, C.marks); for (let q = -4; q < 4; q++) strip(s + q * 10, s + q * 10 + 5, -EDGE - 3.5, -EDGE - 3.35, .004, TY.mark, WH, C.marks); });
  const US = [WALL - 2, 34, 48, 68, 96, 140, 210, 310, 460]; // trawa i pola
  line(24, (a, b) => { strip(a, b, RAIL, WALL - 2, 0, TY.grass, WH); strip(a, b, -(WALL - 2), railR, 0, TY.grass, WH); for (let i = 0; i < US.length - 1; i++) for (const k of [-1, 1]) { const u = k * US[i], v = k * US[i + 1], q = [P(a, u, C.ground(a, u)), P(b, u, C.ground(b, u)), P(b, v, C.ground(b, v)), P(a, v, C.ground(a, v))]; if (k > 0) { surf(C.surf, [q[3], q[2], q[1]], TY.grass); surf(C.surf, [q[3], q[1], q[0]], TY.grass); } else { surf(C.surf, [q[0], q[1], q[2]], TY.grass); surf(C.surf, [q[0], q[2], q[3]], TY.grass); } } });

  // ---------- bariery ----------
  const PR = [[.30, 0], [.30, .08], [.13, .33], [.09, .92]]; // przekrój betonowej bariery między jezdniami
  const face = (buf, a, b, u0, y0, u1, y1, o) => { const f = u => typeof u === 'function' ? u : () => u, p = f(u0), q = f(u1); poly3(buf, [P(a, p(a), y0), P(b, p(b), y0), P(b, q(b), y1), P(a, q(a), y1)], o); };
  line(12, (a, b) => {
    for (let i = 0; i < 3; i++) { face(C.solid, a, b, PR[i][0], PR[i][1], PR[i + 1][0], PR[i + 1][1], conc); face(C.solid, b, a, -PR[i][0], PR[i][1], -PR[i + 1][0], PR[i + 1][1], conc); } poly3(C.solid, [P(a, .09, .92), P(b, .09, .92), P(b, -.09, .92), P(a, -.09, .92)], { ...conc, up: 1 });
    poly([at(a, .3), at(b, .3), at(b, -.3), at(a, -.3)], { top: 1.7, ph: .92 });
    // odblaski na barierze
    for (const k of [-1, 1]) box(C.thin, P(a + 1, k * .15, .80), left(a), [.02, .05, .035], { col: [1, .55, .12], par: [.35, .3, 0, 0], sty: ST.emi });
    // stalowe bariery energochłonne: profil W, słupki co 4 m
    for (const k of [-1, 1]) { const u = k < 0 ? railR : () => RAIL, W = [[0, .46], [.07, .53], [.0, .61], [.07, .69], [0, .77]]; for (let i = 0; i < 4; i++) { const f = (n, e) => s => u(s) - k * (W[n][0] + e); if (k > 0) face(C.solid, b, a, f(i, 0), W[i][1], f(i + 1, 0), W[i + 1][1], steel); else face(C.solid, a, b, f(i, 0), W[i][1], f(i + 1, 0), W[i + 1][1], steel); }
      if (k > 0) face(C.solid, a, b, s => u(s) + .03, .46, s => u(s) + .03, .77, steel); else face(C.solid, b, a, s => u(s) - .03, .46, s => u(s) - .03, .77, steel);
      for (let q = 0; q < 12; q += 4) box(C.thin, P(a + q, u(a + q) + k * .09, .36), left(a + q), [.05, .36, .04], { ...steel, nobot: 1 });
      const o = s => u(s) + k * .25; poly([at(a, u(a) - k * .06), at(b, u(b) - k * .06), at(b, o(b)), at(a, o(a))], { top: 1.7, ph: .8 }); }
  });
  line(48, (a, b) => { for (const k of [-1, 1]) poly([at(a, k * WALL), at(b, k * WALL), at(b, k * (WALL + 6)), at(a, k * (WALL + 6))], { top: 40, ph: 40 }); });

  // ---------- latarnie na środku, co 48 m, z dwoma ramionami ----------
  const post = { col: [.20, .205, .21], par: [.8, .42, 0, 0] };
  line(48, a => { const s = a + 24, [x, , z] = P(s, 0), n = left(s); cyl(C.solid, x, z, .9, 10.2, .10, .06, 8, post); box(C.solid, [x, 10.15, z], n, [2.3, .035, .035], post); for (const k of [-1, 1]) { const q = P(s, k * 2.5, 10.1); box(C.solid, q, n, [.42, .05, .13], dkm); C.bulbs.push([q[0], 10.03, q[2]]); if (s >= 0 && s < L) C.lamps.push([s, k * 3.1, 9.6, 1]); } });
  // słupki prowadzące z odblaskiem przy poboczu
  line(48, a => { for (const k of [-1, 1]) { const u = k < 0 ? railR(a) - .5 : RAIL + .5; box(C.thin, P(a, u, .5), left(a), [.055, .5, .03], { col: [.62, .62, .60], par: [0, .6, 0, 0], nobot: 1 }); box(C.thin, P(a, u, .86), left(a), [.045, .06, .034], { col: [1, .9, .7], par: [.35, .3, 0, 0], sty: ST.emi }); } });

  // ---------- co stoi przy drodze: skała, ekran akustyczny, las, zabudowa ----------
  const free = []; const N = L / 256; const kinds = []; for (let i = 0; i < N; i++) kinds.push([0, 1].map(() => pick(['pine', 'pine', 'rock', 'rock', 'wood', 'wood', 'screen', 'town', 'field'])));
  const inBay = s => BAY.some(b => Math.abs(((s - b + L * 1.5) % L) - L / 2) < HALF + 40);
  const rockC = [[.17, .165, .16], [.20, .19, .18], [.145, .145, .15]];
  const rock = (s0, len, k) => { // skalna ściana wycięta w zboczu: nieregularne płaty ze skosem
    const n = Math.round(len / 7), rows = [0, .28, .62, 1], H = [], z = []; for (let i = 0; i <= n; i++) { const e = Math.min(1, Math.min(i, n - i) / 3.5); H.push(e * rr(5.5, 11)); z.push(rows.map((r, j) => [rr(-.9, .9) * (j ? 1 : .3), 27 + r * 3.2 + rr(-.7, .9) * (j ? 1 : .2)])); }
    each(s0, S => { const pt = (i, j) => { const s = S + i * 7 + z[i][j][0], u = k * z[i][j][1]; return P(s, u, C.ground(s, u) * (j === 0 ? 1 : .6) + H[i] * rows[j] - (j ? 0 : .4)); }; for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) { const q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], o = { col: rockC[(i * 7 + j * 3) % 3], par: [0, .92, 0, 0] }; if (k < 0) q.reverse(); poly3(C.solid, [q[0], q[1], q[2]], o); poly3(C.solid, [q[0], q[2], q[3]], { ...o, col: rockC[(i * 5 + j) % 3] }); }
        const a = pt(i, 3), b = pt(i + 1, 3), g = i2 => { const s = S + i2 * 7, u = k * 52; return P(s, u, Math.max(C.ground(s, u), 0) + H[i2] * .45); }, q = [a, b, g(i + 1), g(i)]; if (k > 0) q.reverse(); surf(C.surf, [q[0], q[1], q[2]], TY.grass); surf(C.surf, [q[0], q[2], q[3]], TY.grass); } });
    for (let i = 1; i < n; i++) if (R() < .8) C.pines.push([s0 + i * 7 + rr(-3, 3), k * rr(34, 50), rr(.8, 1.5), H[i] * .62]);
  };
  const screen = (s0, len, k) => { const h = rr(3.2, 4.4), gl = R() < .5, col = pick([[.25, .175, .115], [.30, .31, .31], [.19, .235, .20]]); each(s0, S => { for (let q = 0; q < len; q += 4) { const a = S + q, b = a + 4, u = k * 19.4, p = P(a, u), n = left(a); box(C.solid, [p[0], h / 2, p[2]], n, [.10, h / 2, .10], dkm); const c = P(a + 2, u, 0), d = dir(a + 2); box(C.solid, [c[0], gl ? .7 : h * .47, c[2]], d, [1.92, gl ? .7 : h * .47, .05], { col, par: [0, .8, 0, 0] }); if (gl) box(C.solid, [c[0], 1.4 + (h - 1.4) * .46, c[2]], d, [1.92, (h - 1.4) * .46, .02], { col: [.03, .05, .05], par: [.2, .08, 0, 0] }); void b; } }); C.dark.push([s0 - 4, s0 + len + 4, k > 0 ? 17 : -30, k > 0 ? 30 : -17, .45]); };
  const town = (s0, k) => { let q = 10; while (q < 225) { const w = rr(26, 58), d = rr(16, 30), u0 = rr(40, 58), fl = 1 + (R() * R() * 7 | 0), sty = pick([ST.glass, ST.barcode, ST.metal, ST.glass]), col = pick(['#8d979c', '#b9b3a6', '#5b6670', '#a5562f', '#d5d2ca', '#39424a']), sdn = 2000 + (R() * 1900 | 0), fh = 3.6, h = Math.max(6, fl * fh + 1), s = s0 + q + w / 2, y = Math.min(C.ground(s, k * u0), C.ground(s, k * (u0 + d))) - .5, base = y;
      each(s, S => { const c = [[-w / 2, u0], [w / 2, u0], [w / 2, u0 + d], [-w / 2, u0 + d]].map(([a, u]) => at(S + a, k * u)); const ar = c.reduce((t, p, i) => { const n = c[(i + 1) % 4]; return t + p[0] * n[1] - n[0] * p[1]; }, 0), pts = ar > 0 ? c : [...c].reverse(), o = { col: lin(col), sty, fh, floors: fl, seed: sdn, base, bay: sty === ST.glass ? 3 : 2.6 }; for (let i = 0; i < 4; i++) wall(C.solid, pts[i], pts[(i + 1) % 4], y, y + h, o); poly3(C.solid, pts.map(p => lift(p, y + h)), { col: [.10, .10, .11], par: [0, .9, 0, 0], up: 1 }); if (h > 9) { const m = at(S, k * (u0 + d / 2)); box(C.solid, [m[0], y + h + .9, m[1]], dir(S), [w * .18, .9, d * .2], dkm); } }); q += w + rr(12, 30); } };
  const tree = (s, u, pine, k) => { if (inBay(s) && u < 0 && u > -30) return; (pine ? C.pines : C.trees).push([s, u, k, C.ground(s, u) - .15]); };
  kinds.forEach((K, i) => K.forEach((kind, side) => { const k = side ? 1 : -1, s0 = i * 256, bay = k < 0 && (inBay(s0 + 40) || inBay(s0 + 128) || inBay(s0 + 216)); if (bay) kind = 'pine';
    if (kind === 'rock') rock(s0 + 14, 224, k); else if (kind === 'screen') screen(s0 + 12, 232, k); else if (kind === 'town') { town(s0, k); if (R() < .6) screen(s0 + 12, 232, k); }
    const n = kind === 'pine' ? 92 : kind === 'wood' ? 74 : kind === 'rock' ? 26 : kind === 'field' ? 12 : 16; for (let j = 0; j < n; j++) { const s = s0 + rr(0, 256), far = kind === 'rock' ? 56 : kind === 'town' ? 92 : kind === 'field' ? 60 : 29, u = k * (far + (kind === 'field' ? 90 : 62) * R() ** 1.5); tree(s, u, kind === 'wood' ? R() < .25 : kind === 'field' ? R() < .5 : R() < .9, rr(.85, 1.75)); }
    void free;
  }));
  { const F = l => { const o = []; for (const [s, u, k, y] of l) each(s, S => { const q = at(S, u); o.push([q[0], q[1], k, y]); }); return o; }; C.trees = F(C.trees); C.pines = F(C.pines); }

  // ---------- wiadukty nad drogą ----------
  for (let i = 0; i < 3; i++) each(1090 + i * 2048, s => {
    const w = 5.4, y0 = 6.1, y1 = 7.3, X = 34, o = { ...conc, col: [.27, .265, .255] }, q = (a, u, y) => P(s + a, u, y); const seg = [-X, -RAIL - 1, 0, RAIL + 1, X];
    for (let j = 0; j < 4; j++) { const a = seg[j], b = seg[j + 1]; poly3(C.solid, [q(-w, a, y0), q(w, a, y0), q(w, b, y0), q(-w, b, y0)], { ...o, up: -1 }); poly3(C.solid, [q(-w, a, y1), q(w, a, y1), q(w, b, y1), q(-w, b, y1)], { ...o, up: 1 }); poly3(C.solid, [q(-w, b, y0), q(-w, a, y0), q(-w, a, y1 + .9), q(-w, b, y1 + .9)], o); poly3(C.solid, [q(w, a, y0), q(w, b, y0), q(w, b, y1 + .9), q(w, a, y1 + .9)], o); poly3(C.solid, [q(-w + .3, a, y1), q(-w + .3, b, y1), q(-w + .3, b, y1 + .9), q(-w + .3, a, y1 + .9)], o); poly3(C.solid, [q(w - .3, b, y1), q(w - .3, a, y1), q(w - .3, a, y1 + .9), q(w - .3, b, y1 + .9)], o); }
    for (const u of [-RAIL - 1.4, RAIL + 1.4]) for (const a of [-3.2, 0, 3.2]) { const p = q(a, u, 0); cyl(C.solid, p[0], p[2], 0, y0, .42, .42, 12, o); } for (const a of [-3.4, 3.4]) { const p = q(a, 0, 0); cyl(C.solid, p[0], p[2], .5, y0, .27, .27, 10, o); }
    // nasypy: droga na wiadukcie schodzi w trawiasty wał
    const gs = (...v) => { for (let j = 1; j < v.length - 1; j++) surf(C.surf, [v[0], v[j], v[j + 1]], TY.grass); }, W2_ = w + 12, yb = y1 - .05; for (const k of [-1, 1]) { gs(q(-w, k * 21.5, 0), q(w, k * 21.5, 0), q(w, k * 31, yb), q(-w, k * 31, yb)); gs(q(-w, k * 31, yb), q(w, k * 31, yb), q(w, k * 96, yb), q(-w, k * 96, yb)); gs(q(-w, k * 96, yb), q(w, k * 96, yb), q(w, k * 122, -2), q(-w, k * 122, -2)); for (const e of [-1, 1]) { gs(q(e * w, k * 21.5, 0), q(e * w, k * 31, yb), q(e * W2_, k * 31, -.6)); gs(q(e * w, k * 31, yb), q(e * w, k * 96, yb), q(e * W2_, k * 96, -.6), q(e * W2_, k * 31, -.6)); gs(q(e * w, k * 96, yb), q(e * w, k * 122, -2), q(e * W2_, k * 96, -.6)); } }
    if (s > 0 && s < L) C.dark.push([s - w - 2, s + w + 2, -30, 30, .30]);
  });

  // ---------- znaki: bramownice nad jezdnią, ograniczenia prędkości, kilometry ----------
  const sign = (s, u, y, w, h, cell, face = -1) => { const [n4, r, cw = 1, ch = 1] = cell, d = dir(s), n = [d[0] * face, 0, d[1] * face], l = left(s), e = P(s, u, y), rt = [l[0] * face, l[1] * face], uv = [n4 / 4, 1 - (r + ch) / 8, cw / 4, ch / 8], i = C.signs.n; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) C.signs.v({ position: [e[0] + rt[0] * a * w / 2, y + b * h / 2, e[2] + rt[1] * a * w / 2], normal: n, uv: [uv[0] + (a + 1) / 2 * uv[2], uv[1] + (b + 1) / 2 * uv[3]] }); C.signs.quad(i, i + 1, i + 2, i + 3); };
  C.names = ['E6 Oslo', 'E6 Skedsmo', 'E6 Gardermoen', 'E6 Hamar', 'E6 Lillehammer', 'E6 Trondheim'];
  for (let i = 0; i < 6; i++) each(560 + i * 1024, s => { for (const k of [-1, 1]) { const y = 7.0, d = left(s); for (const u of [k * .001, k * (RAIL + .7)]) { const p = P(s, u, 0); if (Math.abs(u) > 1) cyl(C.solid, p[0], p[2], 0, y + 1.7, .17, .17, 8, steel); } const m = P(s, k * (RAIL + .7) / 2, 0); for (const h of [y + .15, y + 1.45]) box(C.solid, [m[0], h, m[2]], d, [(RAIL + .7) / 2, .07, .07], steel); for (let j = 0; j < 11; j++) { const p = P(s, k * (.8 + j * 1.55), y + .8); box(C.thin, p, d, [.03, .65, .03], steel); } const f = k < 0 ? -1 : 1, r = (i + (k < 0 ? 0 : 3)) % 6; sign(s - .16 * -f, k * 10.4, y + .9, 5.6, 2.8, [r % 2 * 2, r >> 1, 2, 1], f); sign(s - .16 * -f, k * 4.6, y + .9, 4.4, 2.2, [r % 2 * 2, 3 + (r >> 1), 2, 1], f); box(C.solid, P(s, k * 10.4, y + .9), d, [2.85, 1.45, .06], dkm); box(C.solid, P(s, k * 4.6, y + .9), d, [2.25, 1.15, .06], dkm); }
    const p = P(s, 0, 0); cyl(C.solid, p[0], p[2], .9, 8.7, .15, .15, 8, steel); });
  for (let i = 0; i < 12; i++) each(200 + i * 512, s => { for (const k of [-1, 1]) { const u = k < 0 ? railR(s) - .9 : RAIL + .9, p = P(s, u, 0), f = k; cyl(C.solid, p[0], p[2], 0, 3.1, .045, .045, 6, steel); sign(s + .06 * f, u, 2.6, 1.0, 1.0, [i % 3 === 1 ? 1 : i % 3 === 2 ? 2 : 0, 7], f); sign(s - .02 * f, u, 2.6, 1.02, 1.02, [3, 7], -f); } });
  each(BAY[0] - 150, s => { const u = railR(s) - .9, p = P(s, u, 0); cyl(C.solid, p[0], p[2], 0, 3.1, .045, .045, 6, steel); sign(s - .06, u, 2.6, 1.0, 1.0, [2, 7], -1); });

  // ---------- kolizje i wysokości ----------
  const H = new Hash(16); for (const p of C.polys) H.add(p, p.bb, 1.5);
  const W = C.world = {
    grip: 1, dyn: [], patch: () => null, gradient: () => [0, 0],
    height(x, z) { const [s, u] = inv(x, z); return C.ground(s, u); },
    wallNormal(x, z, y, vx, vz) { const m = Math.hypot(vx, vz) || 1; return [-vx / m, -vz / m]; },
    car(x, z) { let best = null; for (const p of W.dyn) if (Math.abs(p.cx - x) < 6 && Math.abs(p.cz - z) < 6 && p.top <= 1.5) { const d = sdConvex(p, x, z); if (d < 1.15 && (!best || d < best.d)) best = { d }; } return best; },
    collide(x, z, r, y, hop) {
      let best = null; const test = (p, vx, vz) => { if (hop && p.top <= 1.5 || y > p.top - .3) return; const d = sdConvex(p, x, z); if (d < r && (!best || r - d > best.depth)) best = { nx: p.nrm[p.k][0], nz: p.nrm[p.k][1], depth: r - d, vx, vz, p }; };
      for (const p of H.at(x, z)) test(p, 0, 0); for (const p of W.dyn) if (Math.abs(p.cx - x) < 20 && Math.abs(p.cz - z) < 20) test(p, p.vx, p.vz); return best;
    },
    solid: () => false, // na otwartej drodze kamera nie ma się o co oprzeć
  };
  C.outside = (x, z) => { const [s, u] = inv(x, z); return u > RAIL + .5 || u < railR(s) - .5; };
  C.street = (x, z) => C.names[Math.floor((z - 560) / 1024 + 600) % 6];
  bake(C); return C;
}

// Mapa światła: rgb = blask latarni przy ziemi, a = widoczność nieba. Wzdłuż drogi powtarza się co L metrów.
function bake(C) {
  const W = 192, Hh = 2048, x0 = -96, sx = 1, sz = L / Hh, d = new Uint16Array(W * Hh * 4), hf = THREE.DataUtils.toHalfFloat, I = new Float32Array(W * Hh), A = new Float32Array(W * Hh).fill(1), M = (j, i) => (j + Hh) % Hh * W + i;
  for (const [s, u, y, k] of C.lamps) { const [x, z] = at(s, u), r = 34; for (let j = Math.floor((z - r) / sz); j <= (z + r) / sz; j++) for (let i = Math.max(0, x - r - x0 | 0); i < Math.min(W, x + r - x0); i++) { const q = Math.hypot(x0 + (i + .5) * sx - x, ((j + .5) * sz - z) * .8); if (q < r) I[M(j, i)] += k * 1.25 * y * y * y / Math.pow(q * q + y * y, 1.5) * (1 - (q / r) ** 2); } }
  for (const [a, b, u0, u1, v] of C.dark) for (let j = Math.floor(a / sz); j <= b / sz; j++) { const z = (j + .5) * sz, c = cx(z), e = ss(0, 5, Math.min(z - a, b - z)); for (let i = 0; i < W; i++) { const u = x0 + (i + .5) - c; if (u > u0 && u < u1) { const o = M(j, i), t = 1 - (1 - v) * e; A[o] = Math.min(A[o], t); if (v < .5) I[o] *= .35 + .65 * (1 - e); } } }
  for (let o = 0; o < W * Hh; o++) { const v = Math.min(6, I[o]); d[o * 4] = hf(v); d[o * 4 + 1] = hf(v * .74); d[o * 4 + 2] = hf(v * .44); d[o * 4 + 3] = hf(A[o]); }
  const t = new THREE.DataTexture(d, W, Hh, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; C.map = t; C.mapRect = new THREE.Vector4(x0, 0, 1 / (W * sx), 1 / L);
}

// Tablice drogowe: niebieskie kierunkowskazy, ograniczenia prędkości, numer drogi
export function roadSigns() {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.textBaseline = 'middle';
  const F = (w, s) => { g.font = `${w} ${s}px "Familjen Grotesk",Arial,sans-serif`; }, rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  const panel = (i, r, top, sub, arrow) => { const x = i * 512, y = r * 128; g.fillStyle = '#0a4a9c'; g.fillRect(x, y, 512, 128); g.strokeStyle = '#fff'; g.lineWidth = 4; rr(x + 6, y + 6, 500, 116, 10); g.stroke(); g.fillStyle = '#0c7a3e'; rr(x + 20, y + 18, 78, 40, 6); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; F(700, 32); g.fillText('E6', x + 59, y + 40); g.textAlign = 'left'; F(700, 46); g.fillText(top, x + 116, y + 41, 330); F(500, 36); g.fillText(sub, x + 116, y + 90, 300); g.lineWidth = 9; g.lineCap = 'butt'; g.beginPath(); if (arrow) { g.moveTo(x + 462, y + 24); g.lineTo(x + 462, y + 92); g.moveTo(x + 440, y + 74); g.lineTo(x + 462, y + 100); g.lineTo(x + 484, y + 74); } else { g.moveTo(x + 440, y + 98); g.lineTo(x + 480, y + 48); g.moveTo(x + 452, y + 44); g.lineTo(x + 484, y + 42); g.lineTo(x + 484, y + 76); } g.stroke(); };
  [['Oslo', 'Sentrum', 1], ['Skedsmo', 'Lillestrøm', 1], ['Gardermoen', 'Lufthavn', 1], ['Hamar', 'Moelv', 1], ['Lillehammer', 'Otta', 1], ['Trondheim', 'Dombås', 1]].forEach(([a, b, k], i) => panel(i % 2, i >> 1, a, b, k));
  [['Drammen', 'Asker', 0], ['Jessheim', 'Kløfta', 0], ['Eidsvoll', 'Minnesund', 0], ['Elverum', 'Løten', 0], ['Gjøvik', 'Biri', 0], ['Røros', 'Støren', 0]].forEach(([a, b, k], i) => panel(i % 2, 3 + (i >> 1), a, b, k));
  const disc = (i, s) => { const x = i * 256 + 128, y = 960; g.fillStyle = '#c4161c'; g.beginPath(); g.arc(x, y, 62, 0, 7); g.fill(); g.fillStyle = '#f2f0ea'; g.beginPath(); g.arc(x, y, 47, 0, 7); g.fill(); g.fillStyle = '#111'; g.textAlign = 'center'; F(700, 50); g.fillText(s, x, y + 3, 80); };
  g.fillStyle = '#6a6f73'; g.beginPath(); g.arc(896, 960, 62, 0, 7); g.fill(); disc(0, '110'); disc(1, '100'); { const x = 640, y = 960; g.fillStyle = '#0a4a9c'; g.fillRect(x - 62, y - 62, 124, 124); g.fillStyle = '#fff'; g.textAlign = 'center'; F(700, 104); g.fillText('P', x, y + 6); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
