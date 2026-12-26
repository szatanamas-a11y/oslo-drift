// Kierowca: przekroje rozpięte wzdłuż kości (loft) z fałdami i szwami, twarde ochraniacze z faz,
// osobno ruchome biodra, klatka, głowa, ręce, dłonie, nogi i stopy. Ruch napędzają sprężyny.
import * as THREE from 'three';
import { Buf } from './city.js';
import { PAINT, M as M0, T, addGeo, tube, rod, bx, sdfMesh, smin, smax, rbox, ell } from './bike.js';
import { buildBody, BONES } from './body.js';
import RD5 from './rd5.js';
import { panel, text, bakeAO, wind, ux, pz, py } from './panels.js';
const V3 = THREE.Vector3, len = Math.hypot, mn = Math.min, mx = Math.max, abs = Math.abs, PI = Math.PI;
const cl = (v, a = 0, b = 1) => mn(b, mx(a, v)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
let M; // materiały zależą od postaci
// wyglądy kierowczyni: 1 czarna skóra, 2 kombinezon torowy, 3 brązowa kurtka, 4 lakierowana czerń; ten sam numer dostaje uFit w shaderze
const DK = { helmetB: [[.010, .010, .011], [0, .30, 0, 3]], redD: [[.018, .019, .021], [0, .4, 0, 7]], sRed: [[.030, .030, .033], [0, .3, 0, 3]], sWhite: [[.045, .045, .048], [0, .4, 0, 3]] };
const RED = [[.50, .024, .008], [0, .34, 0, 3]], WHT = [[.42, .42, .41], [0, .36, 0, 3]];
const LOOKS = [null,
  { pal: { ...DK, helmet: [[.014, .024, .030], [0, .10, 0, 3]] }, hair: { col: [.022, .013, .009], N: 9, L: .022, w: 1, wave: 0 } },
  { pal: { ...DK, helmet: [[.010, .010, .012], [0, .07, 0, 3]], helmetB: [[.010, .010, .012], [0, .07, 0, 3]], sRed: RED, sWhite: WHT, stud: RED }, line: 2 },
  { pal: { ...DK, helmet: [[.018, .018, .020], [.3, .14, 0, 3]], helmetB: [[.018, .018, .020], [.3, .14, 0, 3]], sRed: RED, sWhite: WHT, stud: RED }, line: 1, vent: 1 },
  { sleek: 1, pal: { ...DK, helmet: [[.008, .008, .009], [0, .05, 0, 3]], helmetB: [[.012, .012, .013], [0, .34, 0, 3]], visor: [[.20, .22, .26], [1, .07, 0, 0]], leather: [[.0065, .0068, .0075], [0, .12, 0, 0]], glove: [[.0075, .0078, .0085], [0, .22, 0, 0]], sWhite: [[.0065, .0068, .0075], [0, .12, 0, 0]], redD: [[.0065, .0068, .0075], [0, .16, 0, 0]], stud: [[.0075, .0078, .0085], [0, .22, 0, 0]], sRed: [[.42, .42, .44], [1, .22, 0, 0]] } },
  // 5: postać zdjęta z planszy (tools/build5.py): gotowa siatka i faktura, tu tylko dłonie i ruch
  { sleek: 1, photo: 1, pal: { ...DK, leather: [[.012, .012, .013], [0, .45, 0, 7]], glove: [[.012, .012, .013], [0, .45, 0, 7]], armor: [[.012, .012, .013], [0, .45, 0, 7]], sWhite: [[.012, .012, .013], [0, .45, 0, 7]], sRed: [[.012, .012, .013], [0, .45, 0, 7]], stud: [[.50, .30, .21], [0, .55, 0, 0]] } }];
const bump = (v, c, w) => Math.exp(-(((v - c) / w) ** 2)), ridge = u => { const f = u - Math.floor(u); return (1 - abs(2 * f - 1)) ** 1.6; };
const uy = y => 612 - y * 430;

// przekroje: [y, półszerokość x, przód z, tył z, środek x, środek z, wykładnik superelipsy]
function shape(secs, disp) {
  const at = (y) => { let i = 0; while (i < secs.length - 2 && y > secs[i + 1][0]) i++; const a = secs[mx(0, i - 1)], b = secs[i], c = secs[i + 1], d = secs[mn(secs.length - 1, i + 2)], t = cl((y - b[0]) / (c[0] - b[0])); return b.map((v, k) => { const m0 = (c[k] - a[k]) / ((c[0] - a[0]) || 1) * (c[0] - b[0]), m1 = (d[k] - b[k]) / ((d[0] - b[0]) || 1) * (c[0] - b[0]), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * c[k] + (t3 - t2) * m1; }); };
  return (a, y, off = 0) => {
    const s = at(y), c = Math.cos(a), q = Math.sin(a), e = 2 / (s[6] || 2.4), rx = mx(.002, s[1]), rz = mx(.002, q > 0 ? s[2] : s[3]); const X = rx * Math.sign(c) * abs(c) ** e, Z = rz * Math.sign(q) * abs(q) ** e;
    let nx = X / (rx * rx), nz = Z / (rz * rz); const l = len(nx, nz) || 1; nx /= l; nz /= l; const d = off + (disp ? disp(a, y, X, Z) : 0); return [X + (s[4] || 0) + nx * d, y, Z + (s[5] || 0) + nz * d];
  };
}
function loft(b, P, y0, y1, C, R, mf, caps = 3) {
  const g = []; for (let j = 0; j <= R; j++) for (let i = 0; i <= C; i++) g.push(P(i / C * 2 * PI, mix(y0, y1, j / R)));
  const i0 = b.n, k0 = b.idx.length, W = C + 1, sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
  for (let j = 0; j <= R; j++) for (let i = 0; i <= C; i++) {
    const p = g[j * W + i], u = sub(g[j * W + (i + 1 > C ? 1 : i + 1)], g[j * W + (i ? i - 1 : C - 1)]), v = sub(g[mn(R, j + 1) * W + i], g[mx(0, j - 1) * W + i]); let n = [v[1] * u[2] - v[2] * u[1], v[2] * u[0] - v[0] * u[2], v[0] * u[1] - v[1] * u[0]]; const l = len(...n) || 1; n = n.map(k => k / l);
    const a = i / C * 2 * PI; if (n[0] * Math.cos(a) + n[2] * Math.sin(a) < 0) n = n.map(k => -k); const m = mf(a, p[1], p[0], p[2]); b.v({ position: p, normal: n, uv: [i / C, p[1]], aCol: m[0], aMat: m[1], aAO: 1 });
  }
  for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) { const k = i0 + j * W + i; b.quad(k, k + W, k + W + 1, k + 1); }
  for (const [e, j, s] of [[1, 0, -1], [2, R, 1]]) if (caps & e) { const c = [0, 0, 0]; for (let i = 0; i < C; i++) for (let q = 0; q < 3; q++) c[q] += g[j * W + i][q] / C; const m = mf(0, c[1], c[0], c[2]), o = b.v({ position: c, normal: [0, s, 0], uv: [0, 0], aCol: m[0], aMat: m[1], aAO: 1 }); for (let i = 0; i < C; i++) { const k = i0 + j * W + i, q = b.v({ position: g[j * W + i], normal: [0, s, 0], uv: [0, 0], aCol: m[0], aMat: m[1], aAO: 1 }); if (i === C - 1) b.v({ position: g[j * W], normal: [0, s, 0], uv: [0, 0], aCol: m[0], aMat: m[1], aAO: 1 }); b.tri(o, q, q + 1); } }
  wind(b, k0);
}
// twardy ochraniacz: wielokąt z fazą; m4 ustawia go na ciele (płytka leży w XY, wystaje w +z)
function plate(b, pts, th, bev, m, m4) { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))), { depth: th, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 1 }); addGeo(b, g, m, m4, 1); }
const line = (b, P, pts, r, m, off = .0008, seg = 28) => tube(b, pts.map(([a, y]) => P(a, y, off)), r, m, seg, 5, 1);
const AO = (b, y0 = -.2) => bakeAO([b], [b], 1.0, .0125, [-.32, y0, -.32], [52, 80, 52]);

// kombinezon: numer części i strona zewnętrzna; panele, perforacje i napisy rysuje shader (rodzaj 8)
const SU = (part, o = 1) => [[1, 1, 1], [part, .52, o, 8]];
// okrągły ślizgacz z obręczą i godłem; m4 ustawia go na stawie, wystaje w +z
function puck(b, R, m4, ring) { const c = (r, n = 20) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * 6.2832) * r, Math.sin(i / n * 6.2832) * r]); plate(b, c(R), .010, .006, M.armor, m4); if (ring) { plate(b, c(R * .90), .0150, .0025, M.sRed, m4); } plate(b, c(R * .78), .0165, .003, M.armor, m4); plate(b, [[-R * .46, R * .34], [0, R * .16], [R * .46, R * .34], [R * .30, -R * .06], [0, -R * .48], [-R * .30, -R * .06]].map(q => [-q[0], -q[1]]), .0205, .0012, M.sWhite, m4); }

// kapsuła między dwoma punktami
const caps3 = (x, y, z, a, b, r) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = cl(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz)); return len(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - r; }, C3h = caps3;

// siatka postaci z planszy: spakowane liczby całkowite z tools/build5.py
// sylwetka: wysportowana, nie szeroka. Nogi zbierane wokół własnej osi, biodra i talia ku środkowi, brzuch płaski, pośladki zostają wypukłe
const curve = T => y => { let i = 0; while (i < T.length - 2 && y > T[i + 1][0]) i++; const [a, b] = [T[i], T[i + 1]], k = ss(0, 1, cl((y - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * k; };
const FIT = {
  ax: curve([[.10, .13], [.34, .130], [.42, .122], [.50, .107], [.66, .1075], [.74, .1045], [.86, .100]]), az: curve([[.10, -.04], [.34, -.039], [.42, -.034], [.50, -.010], [.66, .002], [.74, .006], [.86, .0]]),
  lx: curve([[.10, 1], [.18, .95], [.30, .88], [.40, .92], [.48, .93], [.58, .89], [.68, .84], [.76, .81], [.86, .83]]), lz: curve([[.10, 1], [.18, .96], [.30, .89], [.40, .92], [.48, .92], [.58, .90], [.68, .87], [.76, .89], [.84, 1]]), in: curve([[.48, 0], [.76, .013]]),
  tx: curve([[.74, .81], [.84, .82], [.92, .86], [.98, .90], [1.04, .95], [1.12, .90], [1.22, .91], [1.34, 1]]), fz: curve([[.84, 1], [.94, .90], [1.05, .90], [1.11, 1]]),
};
function athlete(g) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, f = (x, y, z) => { if (y > 1.36 && Math.abs(x) < .16 || y < .10) return [x, y, z]; if (y > 1.05 && Math.abs(x) > .17) { const X = Math.abs(x), k = .85 + .15 * ss(.60, .66, X), w = ss(.17, .27, X), ay = 1.388 - .041 * ss(.155, .41, X), az = -.03 + .044 * ss(.41, .655, X); const u = 1 - (1 - k) * w, tq = FIT.tx(y); return [x * (tq + (1 - tq) * w), ay + (y - ay) * u, az + (z - az) * u]; } const s = x < 0 ? -1 : 1, X = Math.abs(x), a = FIT.ax(y), w = (1 - ss(.76, .85, y)) * ss(0, .03, X), c = FIT.az(y), lx = a - FIT.in(y) + (X - a) * FIT.lx(y), lz = c + (z - c) * FIT.lz(y), tz = z > .035 ? .035 + (z - .035) * FIT.fz(y) : z; return [s * (X * FIT.tx(y) * (1 - w) + lx * w), y, tz * (1 - w) + lz * w]; };
  const e = .003; for (let i = 0; i < P.length; i += 3) { const [x, y, z] = [P[i], P[i + 1], P[i + 2]]; if (y > 1.60 || y < .10) continue; const o = f(x, y, z), D = [f(x + e, y, z), f(x, y + e, z), f(x, y, z + e)].map(q => [q[0] - o[0], q[1] - o[1], q[2] - o[2]]), X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], A = X(D[1], D[2]), B = X(D[2], D[0]), C = X(D[0], D[1]), n = [0, 1, 2].map(k => A[k] * N[i] + B[k] * N[i + 1] + C[k] * N[i + 2]), l = Math.hypot(...n) || 1; for (let k = 0; k < 3; k++) { P[i + k] = o[k]; N[i + k] = n[k] / l; } }
}
// noga według anatomii. Kąt wokół uda: 0 przód, 90 bok zewnętrzny, 180 tył, -90 strona wewnętrzna. Wysokość: rzepka .505, krocze .79, biodro .905
// [punkty przebiegu [y, kąt]], grubość w metrach, półszerokość w metrach, zakres y od–do i wysokość największego brzuśca
const MUSCLE = [
  [[[.56, 0], [.72, 6], [.90, 14]], .0042, .020, .555, .90, .72],       // prosty uda: środek przodu, nad kolanem przechodzi w ścięgno
  [[[.55, 40], [.68, 60], [.86, 72]], .0066, .026, .560, .88, .68],     // obszerny boczny: kończy się wyżej niż przyśrodkowy
  [[[.52, -40], [.59, -50], [.72, -42]], .0068, .019, .518, .70, .578], // obszerny przyśrodkowy: łezka nad kolanem
  [[[.60, -100], [.80, -88]], .0034, .032, .60, .90, .75],              // przywodziciele
  [[[.49, 118], [.58, 138], [.80, 156]], .0062, .021, .500, .84, .655], // dwugłowy uda
  [[[.49, -122], [.58, -142], [.80, -158]], .0048, .021, .500, .84, .645], // półścięgnisty i półbłoniasty
  [[[.53, 98], [.84, 102]], -.0044, .009, .535, .84, .66],              // pasmo biodrowo-piszczelowe: bruzda z boku
  [[[.55, -84], [.70, -46], [.86, 24]], -.0024, .010, .555, .86, .69],  // krawiecki: skośna bruzda między czworogłowym a przywodzicielami
  [[[.50, 180], [.80, 180]], -.0036, .010, .505, .78, .60],             // rozdział tylnej grupy
  [[[.47, 180], [.55, 180]], -.0050, .020, .462, .555, .502],           // dół podkolanowy
  [[[.48, 0], [.53, 0]], .0050, .019, .480, .532, .506],                // rzepka
  [[[.48, 42], [.54, 42]], -.0026, .011, .482, .545, .512], [[[.48, -42], [.54, -42]], -.0026, .011, .482, .535, .508], // dołki obok rzepki
  [[[.42, 0], [.48, 0]], .0024, .010, .415, .485, .450],                // więzadło rzepki
  [[[.40, -152], [.46, -160]], .0044, .022, .33, .478, .40], [[[.40, 152], [.46, 160]], .0036, .020, .33, .474, .41], // głowy brzuchatego łydki
];
function legs(g) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, Y0 = .40, DY = .01, NB = 40, NA = 24, cx = y => FIT.ax(y) - FIT.in(y), cz = y => FIT.az(y), W = y => ss(.415, .455, y) * (1 - ss(.735, .775, y)), D = PI / 180;
  // równa noga bazowa: przekrój z siatki bez przypadkowych guzów, wspólny dla obu stron
  const sum = new Float64Array(NB * NA), cnt = new Float64Array(NB * NA), C = [];
  for (let i = 0; i < P.length; i += 3) { const y = P[i + 1], b = Math.floor((y - Y0) / DY); if (b < 0 || b >= NB || Math.abs(P[i]) < .012) continue; const X = Math.abs(P[i]) - cx(y), Z = P[i + 2] - cz(y), r = Math.hypot(X, Z); if (r > .15) continue; const k = b * NA + (Math.floor((Math.atan2(X, Z) / (2 * PI) + 1) * NA) % NA); sum[k] += r; cnt[k]++; }
  for (let b = 0; b < NB; b++) { const c = [0, 0, 0, 0, 0, 0], q = []; let n = 0; for (let a = 0; a < NA; a++) { let v = 0, w = 0; for (const [d, m] of [[0, 1], [1, .3], [-1, .3], [2, .05], [-2, .05]]) { const k = b * NA + (a + d + NA) % NA; if (cnt[k]) { v += sum[k] / cnt[k] * m; w += m; } } q.push(w ? v / w : -1); } for (let a = 0; a < NA; a++) { if (q[a] < 0) continue; n++; const A = (a + .5) / NA * 2 * PI; c[0] += q[a]; c[1] += 2 * q[a] * Math.cos(A); c[2] += 2 * q[a] * Math.sin(A); c[3] += 2 * q[a] * Math.cos(2 * A); c[4] += 2 * q[a] * Math.sin(2 * A); } C.push(n > NA * .8 ? c.map(v => v / n) : null); }
  const path = MUSCLE.map(m => curve(m[0])), R = (A, y) => { const c = [0, 0, 0, 0, 0]; let w = 0; for (let b = 0; b < NB; b++) { if (!C[b]) continue; const d = (Y0 + (b + .5) * DY - y) / .016; if (d * d > 12) continue; const k = Math.exp(-.5 * d * d); w += k; for (let j = 0; j < 5; j++) c[j] += C[b][j] * k; }
    const r0 = (c[0] + c[1] * Math.cos(A) + c[2] * Math.sin(A) + c[3] * Math.cos(2 * A) + c[4] * Math.sin(2 * A)) / w; let h = 0; MUSCLE.forEach((m, i) => { if (y <= m[3] || y >= m[4]) return; const e = y < m[5] ? ss(m[3], m[5], y) : 1 - ss(m[5], m[4], y); let d = A - path[i](y) * D; d -= Math.round(d / (2 * PI)) * 2 * PI; d *= r0 / m[2]; h += m[1] * e * Math.exp(-.5 * d * d); }); return r0 + h * 1.6 - .0018; };
  const S = (A, y, s) => { const r = R(A, y); return [s * (cx(y) + r * Math.sin(A)), y, cz(y) + r * Math.cos(A)]; };
  for (let i = 0; i < P.length; i += 3) { const y = P[i + 1]; if (y < .415 || y > .775) continue; const w = W(y), s = P[i] < 0 ? -1 : 1, X = Math.abs(P[i]) - cx(y), Z = P[i + 2] - cz(y), A = Math.atan2(X, Z); if (w <= 0 || Math.hypot(X, Z) > .15) continue;
    const o = S(A, y, s), a = S(A + .03, y, s), b = S(A, y + .003, s), u = [a[0] - o[0], a[1] - o[1], a[2] - o[2]], v = [b[0] - o[0], b[1] - o[1], b[2] - o[2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1, q = (n[0] * s * Math.sin(A) + n[2] * Math.cos(A) < 0 ? -1 : 1) / l;
    let L = 0; for (let k = 0; k < 3; k++) { P[i + k] += (o[k] - P[i + k]) * w; N[i + k] += (n[k] * q - N[i + k]) * w; L += N[i + k] ** 2; } L = Math.sqrt(L) || 1; for (let k = 0; k < 3; k++) N[i + k] /= L; }
}
let geo5 = null; function photoGeo() {
  if (geo5) return geo5; const raw = s => { const q = atob(s), a = new Uint8Array(q.length); for (let i = 0; i < a.length; i++) a[i] = q.charCodeAt(i); return a.buffer; }, g = geo5 = new THREE.BufferGeometry(), F = (a, k) => Float32Array.from(a, v => v * k), n = RD5.n, A = (k, a, c, nm = false) => g.setAttribute(k, new THREE.BufferAttribute(a, c, nm));
  A('position', F(new Int16Array(raw(RD5.p)), 1 / 16000), 3); A('normal', F(new Int8Array(raw(RD5.nr)), 1 / 127), 3); A('aT', F(new Uint16Array(raw(RD5.t)), 1 / 8), 4); A('aTm', new Uint8Array(raw(RD5.m)), 4, true); A('aBi', F(new Uint8Array(raw(RD5.bi)), 1), 4); A('aBw', new Uint8Array(raw(RD5.bw)), 4, true); { // wierzchołki kurtki bez wagi dostają ją od najbliższego sąsiada, inaczej stoją w miejscu, gdy reszta się rusza
    const J = new Uint8Array(raw(RD5.jk)), P = new Int16Array(raw(RD5.p)), n = P.length / 3, no = [], ok = []; for (let i = 0; i < n; i++) { const x = P[i * 3] / 16000, y = P[i * 3 + 1] / 16000, z = P[i * 3 + 2] / 16000; if (y < 1.08 || y > 1.24 || z > -.06 || Math.abs(x) > .16) continue; (J[i * 4] + J[i * 4 + 1] + J[i * 4 + 2] < 6 ? no : ok).push(i); }
    for (const i of no) { let b = 1e9, k = -1; for (const o of ok) { const d = (P[i * 3] - P[o * 3]) ** 2 + (P[i * 3 + 1] - P[o * 3 + 1]) ** 2 + (P[i * 3 + 2] - P[o * 3 + 2]) ** 2; if (d < b) { b = d; k = o; } } if (b < 320 ** 2) for (let c = 0; c < 4; c++) J[i * 4 + c] = J[k * 4 + c]; } A('aJ', J, 4, true); } athlete(g); legs(g); g.setIndex(new THREE.BufferAttribute(new Uint16Array(raw(RD5.f)), 1)); return g;
}

// lżejsza siatka: wierzchołki z jednej komórki schodzą w jeden punkt, zwinięte trójkąty wypadają, a reszta atrybutów jest wspólna
function lighter(g, cell) {
  const p = g.attributes.position.array, t = g.attributes.aT.array, n = p.length / 3, cells = new Map(), id = new Uint32Array(n), rep = new Uint32Array(n), reps = new Map(), sum = [];
  for (let i = 0; i < n; i++) { const k = Math.round(p[i * 3] / cell) + 500 + 1000 * (Math.round(p[i * 3 + 1] / cell) + 1000 * (Math.round(p[i * 3 + 2] / cell) + 500)); let c = cells.get(k); if (c === undefined) { cells.set(k, c = sum.length); sum.push([0, 0, 0, 0]); } id[i] = c; const s = sum[c]; s[0] += p[i * 3]; s[1] += p[i * 3 + 1]; s[2] += p[i * 3 + 2]; s[3]++; const q = c + ':' + Math.round(t[i * 4] / 90) + ':' + Math.round(t[i * 4 + 1] / 90); if (!reps.has(q)) reps.set(q, i); rep[i] = reps.get(q); }
  const P = new Float32Array(p.length); for (let i = 0; i < n; i++) { const s = sum[id[i]]; for (let k = 0; k < 3; k++) P[i * 3 + k] = s[k] / s[3]; } const x = g.index.array, out = []; for (let i = 0; i < x.length; i += 3) { const [a, b, c] = [x[i], x[i + 1], x[i + 2]]; if (id[a] !== id[b] && id[b] !== id[c] && id[a] !== id[c]) out.push(rep[a], rep[b], rep[c]); }
  const h = new THREE.BufferGeometry(); for (const k in g.attributes) h.setAttribute(k, k === 'position' ? new THREE.BufferAttribute(P, 3) : g.attributes[k]); h.setIndex(new THREE.BufferAttribute(new Uint16Array(out), 1)); return h;
}

export function buildRider({ mesh, flesh, body, frame = body, steerIn, PIV, girl = 0, stand = false }) { // body: układ postaci, frame: nadwozie motocykla
  const LK = LOOKS[+girl]; M = LK ? { ...M0, stud: M0.sWhite, ...LK.pal } : { ...M0, stud: M0.sWhite };
  // pozycja: przesunięcie manetek i podnóżków, wysokość bioder, pochylenie; na Panigale niżej i dalej do przodu
  const PS = girl ? { g: [-.045, -.145, .14], f: [.182, .478, -.315], hy: -.012, hz: .030, hp: .10, cp: .06, max: 1.08 } : { g: [0, 0, 0], f: [.190, .412, -.272], hy: 0, hz: 0, hp: 0, cp: 0, max: 9 };
  const hipG = new THREE.Group(), chest = new THREE.Group(), head = new THREE.Group(); body.add(hipG); hipG.add(chest); chest.add(head);

  chest.position.set(0, .115, -.008);

  // ---- głowa: kask z ostrymi krawędziami ----
  { const b = new Buf(PAINT); head.position.set(0, .434, .024); head.scale.setScalar(LK && LK.sleek ? .83 : girl ? .86 : .93);
    if (+girl > 1) loft(b, shape([[.03, .050, .048, .052, 0, .0, 2], [.09, .054, .052, .056, 0, .006, 2]]), .03, .09, 20, 4, () => M.pants2); else loft(b, shape([[-.03, .052, .05, .055, 0, 0, 2], [.03, .054, .052, .056, 0, .004, 2], [.08, .056, .054, .058, 0, .008, 2]]), -.03, .08, 20, 6, () => M.pants2);
    const slot = (x, y, z) => smax(smax(abs(y - .150 + (z - .1) * .10) - .043, -(z - .030 - abs(x) * .10), .006), abs(x) - .2, .002);
    const helm = (x, y, z) => { const X = abs(x); let d = ell(x, y - .150, z + .004, .124, .134, .146); d = smin(d, rbox(x, y - .160, z + .072, .078, .070, .078, .03), .05);   // tył z załamaniem
      d = smin(d, smax(rbox(x, y - .078, z - .070, .088, .040, .088, .03), X * .62 + (z - .1) * .8 - .062, .012), .022);                            // szczęka: klin
      if (LK && LK.sleek) { d = smin(d, rbox(x, y - .068, z - .108, .034, .020, .036, .018), .030); d = smin(d, smax(rbox(x, y - .222 - (z + .13) * .22, z + .130, .066 + (z + .13) * .25, .009, .062, .007), -(y - .185), .004), .016); d = smax(d, -(caps3(X, y, z, [.112, .098, .075], [.150, .150, -.110], .010)), .010); d = smax(d, -(caps3(X, y, z, [.030, .092, .172], [.062, .096, .150], .0075)), .004); }
      d = smax(d, -(y - .036 - z * .10), .006); d = smin(d, smax(rbox(x, y - .236, z + .115, .052, .010, .05, .006), -(y - .222), .004), .012);      // spojler
      if (!girl) d = smin(d, smax(rbox(X - .036, y - .280, z - .012, .012, .012, .058, .005), y - .292, .003), .006); return smax(d, -smax(slot(x, y, z), -(d + .009), .002), .002); };
    sdfMesh(b, helm, [-.15, .01, -.18], [.15, .312, .19], LK && LK.sleek ? .0058 : .0078, (x, y, z) => { const X = abs(x), Y = y - .150 + (z - .1) * .10; if (abs(Y) < .0445 && z > .026) return M.helmetB; if (y < .050) return M.helmetB; if (LK && LK.sleek) return M.helmet; if (y < .095 - z * .12) return M.helmetB; if (y - .17 > abs(z + .02) * -.2 && X < .018) return M.helmetB; const st = y - .125 + z * .32; if (st < 0 && z < .04) return M.helmetB; return M.helmet; });
    if (LK && LK.vent) for (const s of [-1, 1]) for (const [r, o] of [[.0062, 0], [.0040, .013]]) tube(b, Array.from({ length: 9 }, (_, i) => { const u = i / 8, d = new V3(s * mix(.20, .62, u), mix(1.02, .66, u) + o * 6, mix(.80, .62, u)).normalize(); let lo = .05, hi = .24; for (let n = 0; n < 18; n++) { const m = (lo + hi) / 2; helm(d.x * m, .150 + d.y * m, d.z * m) < 0 ? lo = m : hi = m; } return [d.x * lo, .150 + d.y * lo, d.z * lo]; }), r, M.sRed, 24, 6, 1);
    if (!LK || LK.line) for (const [ky, lm] of LK && LK.line > 1 ? [[0, M.sRed], [.0115, M.sWhite], [.021, M.sRed]] : [[0, M.sRed]]) for (const s of [-1, 1]) { const Lp = []; for (let i = 0; i <= 16; i++) { const a = mix(PI, 1.22, i / 16); let lo = .05, hi = .22; for (let n = 0; n < 18; n++) { const m = (lo + hi) / 2, z = Math.cos(a) * m; helm(s * Math.sin(a) * m, .125 + ky - z * .32, z) < 0 ? lo = m : hi = m; } Lp.push([s * Math.sin(a) * (lo + .0006), .125 + ky - Math.cos(a) * lo * .32, Math.cos(a) * (lo + .0006)]); } tube(b, Lp, .0052, lm, 40, 6, 1); }
    // wizjer jako osobna skorupa z rantem i zawiasami
    { const Cc = 36, Rr = 8, i0 = b.n, k0 = b.idx.length; for (let j = 0; j <= Rr; j++) for (let i = 0; i <= Cc; i++) { const a = mix(-1.38, 1.38, i / Cc), e = mix(-.31, .33, j / Rr), p = [Math.sin(a) * Math.cos(e) * .1255, .150 - (Math.cos(a) * .144 - .1) * .10 + Math.sin(e) * .134, -.004 + Math.cos(a) * Math.cos(e) * .1475]; b.v({ position: p, normal: [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)], uv: [0, 0], aCol: M.visor[0], aMat: M.visor[1], aAO: 1 }); } for (let j = 0; j < Rr; j++) for (let i = 0; i < Cc; i++) { const k = i0 + j * (Cc + 1) + i; b.quad(k, k + 1, k + Cc + 2, k + Cc + 1); } wind(b, k0);
      if (LK && LK.sleek) for (const q of [-1, 1]) tube(b, Array.from({ length: 9 }, (_, i) => { const e = mix(-.32, .34, i / 8), a = q * (1.37 + .05 * Math.sin(i / 8 * PI)); return [Math.sin(a) * Math.cos(e) * .1275, .150 - (Math.cos(a) * .144 - .1) * .10 + Math.sin(e) * .134, -.004 + Math.cos(a) * Math.cos(e) * .1495]; }), .0032, M.helmetB, 14, 6, 1);
      for (const e of [-.32, .34]) tube(b, Array.from({ length: 13 }, (_, i) => { const a = mix(-1.36, 1.36, i / 12); return [Math.sin(a) * Math.cos(e) * .1275, .150 - (Math.cos(a) * .144 - .1) * .10 + Math.sin(e) * .134, -.004 + Math.cos(a) * Math.cos(e) * .1495]; }), .0032, M.helmetB, 30, 5, 1); }
    for (const s of [-1, 1]) { rod(b, [s * .112, .150, .012], [s * .131, .150, .012], .024, .020, M.armor, 8, 1); rod(b, [s * .129, .150, .012], [s * .1325, .150, .012], .009, .008, M.steel, 6, 1); if (+girl < 2) for (let i = 0; i < 3; i++) bx(b, s * (.030 + i * .013), .086 - i * .002, .1505 - i * .009, .0045, .010, .004, M.dark, 0, s * .5); if (!girl) bx(b, s * .036, .292, .045, .008, .003, .014, M.dark, .28); }
    if (!(LK && LK.sleek)) for (let i = -1; i <= 1; i++) bx(b, i * .024, .168, -.152, .008, .013, .004, M.dark, -.1);
    AO(b, -.1); const hm = mesh(b.geo(), head); if (LK && LK.photo) { hm.visible = false; head.position.set(0, .443, .008); head.scale.setScalar(1); } }

  // ---- ręce ----
  const PH = LK && LK.photo ? RD5.j : null, DJ = (a, b, y) => len(a[0] - b[0], a[1] - (y || b[1]), a[2] - b[2]), uA = PH ? DJ(PH.sh, PH.el) : .285, lA = PH ? DJ(PH.el, PH.wr) : .262, uL = PH ? DJ(PH.hip, PH.knee) : .425, lL = PH ? DJ(PH.knee, PH.ankle, .105) : .425, limbs = [];
  const JS = PH ? [PH.sh[0], PH.sh[1] - 1.057, PH.sh[2] + .008] : +girl > 1 ? [.152, .326, -.014] : girl ? [.150, .352, -.014] : [.202, .352, -.014], JH = PH ? [PH.hip[0], -.032, .0] : +girl > 1 ? [.092, -.032, .006] : girl ? [.088, -.032, .008] : [.096, -.032, .010]; // stawy: bark w klatce, biodro w miednicy
  for (const s of [1, -1]) {
    // dłoń w układzie kierownicy: palce owinięte wokół manetki
    const h = new Buf(PAINT), g = new THREE.Group(), GX = [.293 + PS.g[0], 1.0512 + PS.g[1], .2795 + PS.g[2]], GO = [.388 + PS.g[0], 1.0512 + PS.g[1], .237 + PS.g[2]], ax = new V3(GO[0] - GX[0], 0, GO[2] - GX[2]).normalize(), fr = new V3(-ax.z, 0, ax.x).normalize(); if (fr.z < 0) fr.negate();
    const at = (t, r, an) => { const c = new V3(mix(GX[0], GO[0], t), GX[1], mix(GX[2], GO[2], t)).addScaledVector(fr, Math.cos(an) * r); return [s * c.x, c.y + Math.sin(an) * r, c.z]; };
    for (let i = 0; i < 4; i++) { const t = .16 + i * .235, R = .0285, idx = i === 0; if (idx) { tube(h, [at(t, .044, 1.9), at(t, .050, 1.1), at(t, .068, .55), at(t, .080, .12), at(t, .076, -.18)], .0098, M.glove, 14, 8, 1); } else tube(h, [at(t, .042, 2.0), at(t, .041, 1.25), at(t, .037, .45), at(t, R + .003, -.5), at(t, R, -1.4), at(t, R, -2.1)], .0100 - i * .0004, M.glove, 18, 8, 1); const k = at(t, .049, 1.55); rod(h, k, at(t, .056, 1.50), .0088, .006, M.stud, 6, 1); }
    tube(h, [at(.02, .046, 2.6), at(-.06, .040, 3.3), at(-.02, .032, 4.1), at(.12, .030, 4.7)], .0108, M.glove, 12, 8, 1);
    const wr = [s * (.345 + PS.g[0]), 1.082 + PS.g[1], .178 + PS.g[2]]; // nadgarstek
    { const a0 = at(.08, .040, 1.9), a1 = at(.93, .038, 1.9), a2 = at(.93, .034, 3.4), a3 = at(.08, .034, 3.4), W = (dx, dy) => [wr[0] + dx, wr[1] + dy, wr[2] + .004]; const q = [[a0, W(-s * .027, .017)], [a1, W(s * .025, .017)], [a2, W(s * .025, -.017)], [a3, W(-s * .027, -.017)]]; const k0 = h.idx.length; for (let i = 0; i < 4; i++) { const A = q[i], B = q[(i + 1) % 4], v = [A[0], B[0], B[1], A[1]], e = new V3(...v[1]).sub(new V3(...v[0])), f = new V3(...v[3]).sub(new V3(...v[0])), n = e.cross(f).normalize(), c = new V3(...v[0]).add(new V3(...v[2])).multiplyScalar(.5), m = new V3(...a0).add(new V3(...a2)).add(new V3(...q[0][1])).add(new V3(...q[2][1])).multiplyScalar(.25); if (n.dot(c.sub(m)) < 0) n.negate(); const id = v.map(p => h.v({ position: p, normal: [n.x, n.y, n.z], uv: [0, 0], aCol: M.leather[0], aMat: M.leather[1], aAO: 1 })); h.quad(...id); } for (const e of q.flatMap((c, i) => [[c[0], c[1]], [c[0], q[(i + 1) % 4][0]]])) rod(h, e[0], e[1], .0085, .0085, M.leather, 7, 1); wind(h, k0);
      const m = [(a0[0] + a1[0] + wr[0] * 2) / 4, (a0[1] + a1[1]) / 4 + wr[1] / 2 + .014, (a0[2] + a1[2]) / 4 + wr[2] / 2]; bx(h, m[0], m[1], m[2] + .004, .027, .005, .021, M.sWhite, -.10, 0, 0, 1); bx(h, m[0], m[1] + .005, m[2] + .004, .017, .003, .013, M.sRed, -.10, 0, 0, 1); }
    rod(h, [wr[0], wr[1] - .002, wr[2] + .014], [wr[0] + s * .004, wr[1] + .010, wr[2] - .036], .034, .040, M.leather, 14, 1); rod(h, [wr[0] + s * .001, wr[1] + .003, wr[2] - .006], [wr[0] + s * .002, wr[1] + .006, wr[2] - .018], .0385, .0395, M.armor, 14, 1);
    const SK5 = [[.46, .235, .145], [0, .52, 0, 0]]; if (PH) { // rękawiczki bez palców: końce palców w kolorze skóry
      for (let i = 0; i < 4; i++) { const t = .16 + i * .235, R = .0285; if (i) tube(h, [at(t, .037, .30), at(t, R + .003, -.5), at(t, R, -1.4), at(t, R, -2.1)], .0122 - i * .0004, SK5, 14, 8, 1); else tube(h, [at(t, .062, .72), at(t, .068, .55), at(t, .080, .12), at(t, .076, -.18)], .0118, SK5, 12, 8, 1); } }
    if (stand && LK.sleek) { // smukła rękawiczka wymodelowana w jednej bryle
      h.idx.length = 0; const F = [[-.0255, .070, .0098], [-.0085, .080, .0100], [.0088, .075, .0097], [.0250, .058, .0088]], hand = (X, Y, Z) => { const x = (X - wr[0]) * s, y = Y - wr[1], z = Z - wr[2]; let d = C3h(x, y, z, [0, 0, -.045], [0, .001, .012], .0275); d = smin(d, rbox(x, y + .001, z - .050, .028, .009, .034, .012), .020);
        F.forEach(([fx, L, r], i) => { const c = .75 + i * .12, a = [fx, .001, .078], b = [fx * 1.02, -.007 * c, .082 + L * .45], e = [fx * .98, -.026 * c, .082 + L * .80], g = [fx * .95, -.043 * c, .082 + L]; d = smin(d, mn(C3h(x, y, z, a, b, r), mn(C3h(x, y, z, b, e, r * .95), C3h(x, y, z, e, g, r * .88))), .0045); });
        const t1 = mn(C3h(x, y, z, [-.022, -.004, .018], [-.040, -.012, .048], .0125), C3h(x, y, z, [-.040, -.012, .048], [-.041, -.026, .086], .0105)); d = smin(d, t1, .010); return smax(d, -(z + .042), .002); };
      sdfMesh(h, hand, [wr[0] - .065, wr[1] - .075, wr[2] - .05], [wr[0] + .065, wr[1] + .045, wr[2] + .185], .0042, (X, Y, Z) => PH && (Z - wr[2] > .098 || ((X - wr[0]) * s < -.034 && Z - wr[2] > .052)) ? SK5 : M.glove); const rg = Array.from({ length: 21 }, (_, i) => { const a = i / 20 * 2 * PI; return [wr[0] + Math.cos(a) * .0282, wr[1] + Math.sin(a) * .0282, wr[2] - .026]; }); tube(h, rg, .0032, M.leather, 40, 6, 1);
    } else if (stand) { // luźno opuszczona dłoń
      const o0 = new V3(...wr), Pn = (x, y, z) => [wr[0] + s * x, wr[1] + y, wr[2] + z]; h.idx.length = 0; void o0;
      rod(h, Pn(0, 0, -.036), Pn(0, 0, .012), .035, .031, M.leather, 16, 1); rod(h, Pn(0, 0, -.020), Pn(0, 0, -.008), .0365, .0365, M.armor, 16, 1);
      addGeo(h, new THREE.SphereGeometry(1, 20, 14), M.glove, T(Pn(0, -.002, .050)[0], Pn(0, -.002, .050)[1], Pn(0, -.002, .050)[2], .06, 0, 0, [.0385, .0175, .050]), 1); addGeo(h, new THREE.SphereGeometry(1, 16, 10), M.armor, T(wr[0], wr[1] + .010, wr[2] + .062, .10, 0, 0, [.029, .012, .023]), 1);
      for (let i = 0; i < 4; i++) { const x = -.0265 + i * .0177, L = [.066, .074, .069, .054][i], c = [.75, .85, .95, 1.1][i], q = [Pn(x * .92, 0, .070), Pn(x, -.002, .092), Pn(x, -.010 * c, .092 + L * .45), Pn(x * .97, -.030 * c, .092 + L * .82), Pn(x * .94, -.046 * c, .090 + L)]; tube(h, q, .0094 - (i === 3 ? .0012 : 0), M.glove, 18, 10, 1); const e = q[4]; addGeo(h, new THREE.SphereGeometry(.0092 - (i === 3 ? .0012 : 0), 10, 8), M.glove, T(...e), 1); const u = Pn(x, .0085, .098); bx(h, u[0], u[1], u[2], .0052, .0022, .0085, M.stud, .15, 0, 0, 1); }
      tube(h, [Pn(-.026, -.006, .022), Pn(-.041, -.012, .046), Pn(-.045, -.020, .070), Pn(-.041, -.028, .092)], .0108, M.glove, 16, 10, 1); const e = Pn(-.041, -.028, .092); addGeo(h, new THREE.SphereGeometry(.0106, 10, 8), M.glove, T(...e), 1); }
    bakeAO([h], [h], .9, .008, [s > 0 ? .2 + PS.g[0] : -.5 + PS.g[0], .95 + PS.g[1], .08 + PS.g[2]], [40, 34, 40]); steerIn.add(g); g.position.set(...wr);

    // ---- nogi ----
    const sh = new Buf(PAINT);
    const PB = shape([[.28, .050, .050, .052, 0, 0, 2.4], [.34, .049, .049, .052, 0, 0, 2.4], [.40, .045, .050, .048, 0, .004, 2.4], [.44, .040, .048, .044, 0, .008, 2.3]], (a, y) => -.002 * bump(y, .345, .004)); loft(sh, PB, .275, .44, 26, 18, (a, y, x, z) => y < .30 ? M.leather : z > .012 ? M.sWhite : M.leather, +girl > 1 ? 0 : 3);
    if (LK && LK.sleek) { // smukły but: dolna część cholewki przy kostce, pasek z klamrą
      const PT = shape([[.262, .0375, .037, .045, 0, -.003, 2.1], [.30, .0355, .037, .041, 0, -.002, 2.1], [.35, .034, .037, .038, 0, 0, 2.1], [.40, .0345, .039, .039, 0, .003, 2.1], [.445, .036, .043, .042, 0, .006, 2.1]], (a, y) => .0022 * Math.sin(y * 330 + Math.sin(a) * 2.2 + Math.cos(a) * .8) * bump(y, .385, .035) * (.35 + .65 * mx(0, Math.sin(a)))); sh.idx.length = 0; loft(sh, PT, .262, .445, 48, 60, () => M.leather);
      const st = Array.from({ length: 25 }, (_, i) => PT(i / 24 * 2 * PI, .290 + .006 * Math.sin(i / 24 * 2 * PI), .0012)); for (const k of [-.0045, 0, .0045]) tube(sh, st.map(q => [q[0], q[1] + k, q[2]]), .0030, M.glove, 48, 6, 1); const o = outer(s), c = PT(o > 0 ? .45 : PI - .45, .2925, .0045); bx(sh, c[0], c[1], c[2], .0022, .0085, .0075, M.sRed, 0, o > 0 ? -.45 : .45, 0, 1); }
    // wysoka cholewka buta torowego: osłona goleni z przodu, jasne boki
    else if (+girl > 1) { const PT = shape([[.150, .0525, .046, .072, 0, -.005, 2.1], [.165, .053, .047, .072, 0, -.005, 2.1], [.24, .047, .048, .057, 0, -.003, 2.2], [.31, .047, .051, .051, 0, 0, 2.3], [.40, .047, .053, .050, 0, .004, 2.4], [.445, .042, .050, .046, 0, .008, 2.3]], (a, y) => .0035 * ss(.155, .160, y) * (1 - ss(.172, .177, y)) + .0045 * ss(.80, .88, Math.sin(a)) * ss(.185, .195, y) * (1 - ss(.385, .395, y)) - .003 * bump(y, .345, .004)); sh.idx.length = 0; loft(sh, PT, .150, .445, 60, 56, (a, y, x, z) => Math.sin(a) > .84 && y > .19 && y < .39 ? M.helmetB : y > .195 && y < .335 && Math.sin(a) > .15 && Math.sin(a) < .74 ? M.sWhite : M.leather); } if (!(LK && LK.sleek)) for (const y of [.325, .372]) { for (let i = 0; i < 22; i++) { const a = i / 22 * 2 * PI; rod(sh, PB(a, y, .001), PB(a + 2 * PI / 22, y, .001), .0065, .0065, M.leather, 4, 1); } const o = outer(s), c = PB(o > 0 ? 0 : PI, y, .004); bx(sh, c[0], y, 0, .005, .012, .014, M.redD, 0, 0, 0, 1); }
    AO(sh, -.12);
    // but: cholewka, noski, protektor zmiany biegów, podeszwa z obcasem
    const ft = new Buf(PAINT), O = (z, y, k) => [ux(z), uy(y), k], zz = x => pz(x);
    panel(ft, [O(-.052, .075, 1), O(.046, .078, 1), O(.052, .045), O(.075, .008), O(.120, -.022), O(.168, -.036), O(.196, -.056), O(.197, -.074, 1), O(-.070, -.074, 1), O(-.077, -.045), O(-.066, .000), O(-.058, .040)], { w: (x, y) => { const z = zz(x), Y = py(y); return mix(.036, .046, ss(-.02, .11, z)) - .020 * ss(.14, .20, z) - .012 * ss(-.045, .05, Y) * ss(.0, .08, z) - .014 * ss(-.05, .0, Y) * ss(.05, .15, z) + .004 * ss(-.05, -.075, Y); }, bev: [.013, .014], steps: 2, m: (x, y) => { const z = zz(x), Y = py(y); return z > .135 ? M.leather : z < -.035 ? (Y > .012 && Y < .040 ? M.redD : M.leather) : Y < -.028 + z * .12 ? M.sWhite : M.leather; }, crown: .004, h: .011 });
    panel(ft, [O(-.080, -.070, 1), O(.200, -.070, 1), O(.201, -.082, 1), O(.180, -.089, 1), O(.055, -.089, 1), O(.040, -.083, 1), O(.008, -.083, 1), O(.002, -.100, 1), O(-.074, -.100, 1), O(-.081, -.092, 1)], { w: x => { const z = zz(x); return mix(.039, .050, ss(-.02, .11, z)) - .019 * ss(.14, .205, z) - .006 * bump(z, .025, .03); }, bev: [.003, .003], m: M.pants2, it: 0, h: .012 });
    for (let i = 0; i < 5; i++) { const z = .056 + i * .013, y = .026 - i * .0125; rod(ft, [-.022, y, z], [.022, y, z], .0032, .0032, M.pants2, 5, 1); } bx(ft, 0, -.020, .128, .024, .004, .022, M.pants2, .32, 0, 0, 1); for (const o of [-1, 1]) { bx(ft, o * .0415, .022, -.004, .004, .022, .022, M.armor, .1, 0, 0, 1); rod(ft, [o * .042, .024, -.002], [o * .048, .024, -.002], .008, .007, M.steel, 8, 1); }
    if (LK && LK.sleek) { // but: gładka stopa, cienka podeszwa z niskim obcasem
      ft.idx.length = 0; const C3 = caps3, foot = (x, y, z) => { let d = C3(x, y, z, [0, .030, .002], [0, -.020, -.008], .0385); d = smin(d, C3(x, y, z, [0, -.044, .010], [0, -.060, .110], .0345), .030); d = smin(d, ell(x, y + .050, z + .040, .032, .046, .036), .022); d = smin(d, ell(x + s * .004, y + .066, z - .138, .037, .025, .056), .024); return smax(d, -(y + .083), .003); };
      const print = (x, z) => { let d = ell(x, 0, z + .040, .032, 9, .037); d = smin(d, ell(x + s * .003, 0, z - .122, .0385, 9, .074), .03); return smin(d, rbox(x, 0, z - .040, .023, 9, .07, .01), .02); }, sole = (x, y, z) => smax(smax(print(x, z), abs(y + .0905) - .0095, .004), -(smax(smax(abs(z - .030) - .034, -(y + .1), .003), y + .0915, .003)), .003);
      sdfMesh(ft, foot, [-.07, -.10, -.10], [.07, .09, .22], .0062, () => M.leather); sdfMesh(ft, sole, [-.07, -.112, -.10], [.07, -.070, .23], .0058, () => M.pants2);
      for (let i = 0; i < 4; i++) { const z = .050 + i * .012; tube(ft, [[-.030, -.034 - i * .006, z], [-.018, -.012 - i * .0085, z + .002], [0, -.004 - i * .0092, z + .003], [.018, -.012 - i * .0085, z + .002], [.030, -.034 - i * .006, z]], .0024, M.glove, 18, 6, 1); } }
    AO(ft, -.14);
    const G = () => { const q = new THREE.Group(); body.add(q); return q; }, hm = mesh(h.geo(), g); hm.position.set(-wr[0], -wr[1], -wr[2]);
    const leg = [G(), mesh(sh.geo(), body), mesh(ft.geo(), body)]; if (PH) leg[1].visible = leg[2].visible = false; limbs.push({ s, arm: [G(), G()], hand: g, leg, wr: new V3(...wr), off: 0 });
  }
  function outer(s) { return -s; } // oś x kości po ustawieniu wskazuje do środka ciała

  // ---- ruch ----
  const va = new V3(), vb = new V3(), vx = new V3(), vy = new V3(), vz = new V3(), basis = new THREE.Matrix4(), stM = new THREE.Matrix4(), pole = new V3(), fw3 = new V3(), K1 = new V3(), up = new V3();
  const orient = (m, a, c, fwd) => { vy.subVectors(c, a).normalize(); vx.crossVectors(vy, fwd).normalize(); vz.crossVectors(vx, vy); basis.makeBasis(vx, vy, vz); m.position.copy(a); m.quaternion.setFromRotationMatrix(basis); };
  const ik = (a, c, l0, l1, pl, out) => { const d = va.subVectors(c, a), D = mn(d.length(), (l0 + l1) * .999); d.normalize(); const x = (l0 * l0 - l1 * l1 + D * D) / (2 * D), h = Math.sqrt(mx(0, l0 * l0 - x * x)); vb.copy(pl).addScaledVector(d, -pl.dot(d)).normalize(); return out.copy(a).addScaledVector(d, x).addScaledVector(vb, h); };
  // sprężyna: v → cel z częstotliwością f i tłumieniem z; z < 1 daje przestrzelenie, czyli życie
  const S = {}, spr = (k, tgt, f, z, dt) => { const q = S[k] || (S[k] = [tgt, 0]); for (let n = mx(1, Math.ceil(dt * 120)), h = dt / n; n--;) { q[1] += ((tgt - q[0]) * f * f - q[1] * 2 * z * f) * h; q[0] += q[1] * h; } return q[0]; };
  // szum: powolny, nieokresowy ruch w zakresie -1..1
  const nz = (t, f, ph) => Math.sin(t * f + ph) * .5 + Math.sin(t * f * 1.73 + ph * 2.1) * .3 + Math.sin(t * f * 2.91 + ph * .7) * .2;
  let kick = 0, cue = null, step = 0, shiftWas = 0, shiftK = 0, idle = 0, rest = 0, lastLong = 0, gl = { t: 2, y: 0, p: 0, hold: 0 };
  const thM = new THREE.Matrix4(), q1 = new THREE.Quaternion(), q0 = new THREE.Quaternion(), hv = new V3(), Z1 = new V3(0, 0, 1), stI = new THREE.Matrix4();
  const micro = (p, t) => .010 * nz(t, 2.3, 1) * cl(p.speed / 6) * (1 - p.slide) + .05 * nz(t, .5, 4) * p.foot * cl(1 - p.speed) * .4;
  // poza do prezentacji: stoi swobodnie, ciężar na jednej nodze, ręce wzdłuż ciała
  function standing(p, dt, t, k) { // k = 0: symetryczna pozycja, w której powstaje siatka
    hipG.position.set(.012 * k, .976, 0); hipG.rotation.set(.035, 0, -.035 * k); chest.rotation.set(.035, 0, .05 * k); head.rotation.set(.02, .10 * k, -.01 * k); head.position.y = .388; head.position.z = .030; hipG.updateMatrix(); chest.updateMatrix();
    const C = new THREE.Matrix4().multiplyMatrices(hipG.matrix, chest.matrix);
    for (const l of limbs) { const s = l.s, a = new V3(s * JS[0], JS[1], JS[2]).applyMatrix4(C), c = new V3(s * .262, .880, .040); ik(a, c, uA, lA, pole.set(s * .30, 0, -1), K1); orient(l.arm[0], a, K1, fw3.set(-s * .25, .1, 1)); orient(l.arm[1], K1, c, fw3.set(-s * .5, .1, 1));
      vz.subVectors(c, K1).normalize(); vy.set(s, .1, .35).addScaledVector(vz, -vz.dot(vy)).normalize(); vx.crossVectors(vy, vz); basis.makeBasis(vx, vy, vz); l.hand.position.copy(c); l.hand.quaternion.setFromRotationMatrix(basis);
      const h = new V3(s * JH[0], JH[1], JH[2]).applyMatrix4(hipG.matrix), f = new V3(s * (s > 0 || !k ? .108 : .138), .102, s > 0 || !k ? -.028 : .030); ik(h, f, uL, lL, pole.set(s * .18, 0, 1), K1); orient(l.leg[0], h, K1, fw3.set(s * .1, .1, 1)); orient(l.leg[1], K1, f, fw3.set(s * .2, .1, 1));
      l.leg[2].position.copy(f); l.leg[2].rotation.set(0, s * .22, 0); if (!LK.sleek) l.leg[2].scale.set(.90, 1, .93); }
    if (hair) hair(p, dt, t); if (skin) pose((m, i) => uB[i].multiplyMatrices(m, skin.inv[i]));
  }
  // poza przy motocyklu na ekranie wyboru. Układ własny postaci: stopy na y = 0, twarz ku +z. K: hip, legs, hands (punkty nadgarstków), head
  const HI = new THREE.Matrix4(), HB = new THREE.Matrix4();
  function show(p, dt, t) {
    const K = p.show, br = Math.sin(t * 1.55 + K.ph), sw = nz(t, .42, K.ph), g = K.look * (.72 + .28 * nz(t, .23, K.ph + 3)) + .10 * nz(t, .61, 5), P = K.hip, Rr = K.rot;
    hipG.position.set(P[0] + .010 * sw, P[1] + .002 * br, P[2]); hipG.rotation.set(Rr[0], Rr[1] + .025 * sw, Rr[2] - .022 * sw, 'YXZ'); chest.rotation.set(Rr[3] + .014 * br, Rr[4] + .03 * sw, Rr[5] + .020 * sw, 'YXZ');
    head.rotation.set(K.nod + .05 * nz(t, .37, 7), spr('shy', g, 4, .9, dt), .05 * nz(t, .31, 1) + K.tilt, 'YXZ'); hipG.updateMatrix(); chest.updateMatrix();
    const C = HB.multiplyMatrices(hipG.matrix, chest.matrix); body.updateWorldMatrix(true, false);
    limbs.forEach((l, j) => { const s = l.s, a = new V3(s * JS[0], JS[1] + .004 * br, JS[2]).applyMatrix4(C), H = K.hands[j], c = new V3(...H.p); if (H.free) c.x += .006 * sw, c.y += .004 * br; ik(a, c, uA, lA, pole.set(...H.pole), K1); orient(l.arm[0], a, K1, fw3.set(-s * .25, .35, 1)); orient(l.arm[1], K1, c, fw3.set(-s * .7, .25, .7));
      vz.set(...H.f).normalize(); vy.set(...H.u).addScaledVector(vz, -vz.dot(vy.set(...H.u))).normalize(); vx.crossVectors(vy, vz); basis.makeBasis(vx, vy, vz).setPosition(vb.copy(a).sub(c).setLength(0).add(K1.copy(c)));
      const par = l.hand.parent; par.updateWorldMatrix(true, false); HI.copy(par.matrixWorld).invert().multiply(body.matrixWorld).multiply(basis); HI.decompose(l.hand.position, l.hand.quaternion, vb);
      const F = K.legs[j], h = new V3(s * JH[0], JH[1], JH[2]).applyMatrix4(hipG.matrix), f = new V3(F.p[0], F.p[1] + (F.tap ? .012 * mx(0, Math.sin(t * 5.2)) * ss(.2, .8, nz(t, .5, 9)) : 0), F.p[2]), D = f.distanceTo(h), M = (uL + lL) * .992; if (D > M) h.lerp(f, 1 - M / D); ik(h, f, uL, lL, pole.set(...F.pole), K1); orient(l.leg[0], h, K1, fw3.set(s * .1, .35, 1)); orient(l.leg[1], K1, f, fw3.set(s * .12, .25, 1));
      l.leg[2].position.copy(f); l.leg[2].rotation.set(F.pit || 0, F.yaw || 0, F.rol || 0, 'YXZ'); });
    if (hair) hair(p, dt, t); now = [p, dt, t]; if (skin) pose((m, i) => uB[i].multiplyMatrices(m, skin.inv[i]));
  }
  function update(p, dt, t, Q, bind = false) {
    if (p.show) return show(p, dt, t);
    if (stand) return PH ? tpose(p, dt, t) : standing(p, dt, t, bind ? 0 : 1);
    const dr = p.slide, dn = p.donut || 0, sp = p.speed, slow = p.foot, fS = p.footSide, grip = 1 - dr, air = p.grounded ? 0 : 1, am = bind ? 0 : 1;
    // w zakręt prowadzi gałka, nie dopiero przechył motocykla: ciało składa się pierwsze
    const lead = mix(p.lean, p.steer * .95 * cl(sp / 6), .72), cor = cl(abs(lead) * 1.75) * grip * (1 - slow), beta = cl(p.beta, -1.1, 1.1) * cl(sp / 4), long = cl(p.aLong, -11, 8);
    const acc = cl(long / 5) * (1 - .6 * dr), brk = cl(-long / 9), jerk = cl((long - lastLong) / mx(dt, .001) * .02, -1, 1); lastLong = long;
    if (cue === null) cue = p.cue; if (p.cue !== cue) { cue = p.cue; kick = 1; } kick = mx(0, kick - dt * 2.6);
    const hic = cl(p.hic || 0, -1.3, 1.3) * am; if (p.shiftT && !shiftWas) shiftK = 1; shiftWas = p.shiftT; shiftK = mx(0, shiftK - dt * 5); // stopa wrzuca bieg
    if (sp > .15) step = (step + sp * dt / .8) % 1; idle = sp < .4 && p.throttle < .08 ? idle + dt : 0;
    // ruchy własne: oddech, wiatr, nierówności, przesiadanie się, rozglądanie
    const ride = cl(sp / 9) * am, wind = ss(12, 32, sp) * am, still = cl(1 - sp / 1.5) * am, br = Math.sin(t * mix(1.7, 2.5, ride)) * am, sv = cl(p.suspV, -2.5, 2.5) * am;
    gl.t -= dt; if (gl.t < 0 && am) { if (gl.hold) { gl.hold = 0; gl.y = gl.p = 0; gl.t = mix(1.6, 3.2, Math.random()) * (still > .5 ? 1 : 1.7); } else { const r = Math.random(), s = Math.random() < .5 ? -1 : 1; gl.hold = 1; if (r < .28) { gl.y = 0; gl.p = .30; gl.t = .45; } else { gl.y = s * mix(.35, .85, Math.random()) * mix(.55, 1, still); gl.p = mix(-.05, .10, Math.random()); gl.t = mix(.5, 1.5, Math.random()) * mix(.6, 1, still); } } }
    const calm = am * (1 - cor) * grip * (1 - .5 * wind), gy = spr('gy', gl.y * calm, 9, .85, dt), gp = spr('gp', gl.p * calm, 9, .85, dt), buzz = Math.sin(t * 90) * .0012 * (p.rpm / 9000) * am;
    // biodra: miednica cofnięta i pochylona, w zakręcie zsuwa się z siodła do środka
    const hx = spr('hx', lead * .118 * grip * (1 - slow) + fS * .035 * slow - p.lean * .15 * dr + p.steer * .10 * dn, 11.5, .72, dt) + .010 * nz(t, .43, 2) * calm * mix(.6, 1.5, still);
    const hzz = spr('hz', -.335 + PS.hz - .035 * acc - .09 * cl(p.up || 0) + .060 * brk - .030 * ss(20, 38, sp) + .085 * dr + .05 * dn + .055 * slow, 9, .65, dt) + .008 * nz(t, .31, 5) * calm, hy = spr('hy', .900 + PS.hy - p.susp * .55 * (1 - (p.sit || 0)) + .085 * air + .040 * dr + .020 * kick + .014 * cl(-p.suspV, 0, 3) + .012 * cor, 13, .42, dt) + buzz + .016 * mx(-.25, spr('shy', abs(hic), 19, .32, dt)); // przy zmianie biegu ciało lekko podskakuje w siodle
    hipG.position.set(hx, hy, hzz); hipG.rotation.set(spr('hp', .43 + PS.hp + .07 * acc + .10 * ss(18, 40, sp) - .05 * brk - .17 * slow - .10 * dr, 9, .7, dt), spr('hyw', lead * .24 * grip * (1 - slow) + beta * .20, 11, .75, dt), spr('hr', -lead * .07 * grip * (1 - slow) + p.lean * .34 * dr, 11, .7, dt) + .014 * nz(t, .43, 2) * calm * (1 + still), 'YXZ');
    // tułów: przy gazie kładzie się nad bak, przy hamowaniu odgina się i zapiera na rękach; szarpnięcie na chwilę rzuca go w przeciwną stronę
    const pitch = spr('cp', mn(PS.max - hipG.rotation.x, .30 + PS.cp + .30 * acc + .30 * ss(14, 38, sp) - .20 * brk - jerk * .10 + .10 * cor - .12 * dr - .12 * air + .42 * cl(p.up || 0, -.2, .6) + .10 * kick - .15 * slow), 9, .55, dt) + br * mix(.007, .017, still) + .010 * nz(t, 6.1, 1) * wind + spr('sv', sv * .035, 14, .4, dt) - .075 * spr('sh', hic, 15, .30, dt);
    chest.rotation.set(pitch, spr('cy', lead * .16 * grip * (1 - slow) + beta * .42 + p.delta * .30, 11, .6, dt) + .020 * nz(t, .57, 3) * calm * (1 + 1.4 * still) + gy * .16, spr('cr', -lead * .12 * grip * (1 - slow) + p.lean * .50 * dr + p.steer * .10 * dn, 11, .6, dt) + .013 * nz(t, 4.7, 6) * wind + .014 * nz(t, .5, 8) * calm, 'YXZ');
    if (girl) { const a = hipG.rotation.x + chest.rotation.x; hipG.rotation.x = a * .70; chest.rotation.x = a * .30; } // skłon z miednicy, proste plecy
    // głowa: patrzy w głąb zakrętu, trzyma poziom, przy postoju się rozgląda
    const look = spr('ly', cl(beta * .62 + lead * .75 * grip * (1 - slow) + p.steer * .55 * dn, -.95, .95), 12, .8, dt), roll = spr('lr', p.lean * .62 + lead * .10 * grip, 11, .75, dt), up0 = hipG.rotation.x + pitch;
    head.rotation.set(-up0 * .86 + .04 + .85 * cl(p.up || 0, -.2, .6) + gp + spr('np', brk * .10 - acc * .05 - sv * .05 + hic * .10, 13, .35, dt) + .016 * nz(t, 7.3, 2) * wind - br * .010, look + gy, roll + .022 * nz(t, .8, 9) * calm + .012 * nz(t, 5.9, 4) * wind, 'YXZ');
    hipG.updateMatrix(); chest.updateMatrix(); stM.makeRotationFromQuaternion(Q);
    // na dłuższym postoju lewa dłoń schodzi z kierownicy i odpoczywa na udzie
    rest = spr('rest', idle > 2.6 && idle % 17 < 11.5 ? 1 : 0, 5.5, .95, dt);
    const hands = limbs.map(l => l.wr.clone().sub(PIV).applyMatrix4(stM).add(PIV)), sh = l => new V3(l.s * (JS[0] - .012 * cor * (l.s === Math.sign(lead) ? 1 : 0)), JS[1] + br * mix(.002, .006, still) + .010 * acc + .008 * brk + .004 * nz(t, 1.1, l.s * 3) * calm, JS[2] + .016 * brk + .010 * acc).applyMatrix4(chest.matrix).applyMatrix4(hipG.matrix);
    limbs.forEach((l, j) => { l.off = l.s > 0 ? cl(rest) : 0; if (l.off > .001) { thM.makeRotationFromQuaternion(l.leg[0].quaternion).setPosition(l.leg[0].position); hv.set(-l.s * .012, .215, .128).applyMatrix4(thM); hands[j].lerp(hv, l.off); hands[j].y += .07 * Math.sin(PI * l.off); } });
    if (bind && girl) limbs.forEach((l, j) => { const a = sh(l); hv.copy(hands[j]).sub(a).setLength(.492); hands[j].copy(a).add(hv); }); // siatka powstaje przy łokciu w połowie zakresu, więc prosta ręka się nie fałduje
    // zasięg rąk: jeśli kierownica ucieka, tułów idzie za nią
    for (let i = 0; i < 7; i++) { let over = 0; limbs.forEach((l, j) => { if (l.off < .5) over = mx(over, sh(l).distanceTo(hands[j]) - (uA + lA) * .985); }); if (over <= 0) break; const q = 1 - cl(over * 3.5, .08, .45); if (girl) { hipG.rotation.x += mn(over, .1) * .7; chest.rotation.x += mn(over, .1) * .4; } else chest.rotation.x += mn(over, .1) * 1.1; chest.rotation.y *= q; chest.rotation.z *= q; hipG.rotation.y *= q; hipG.position.x *= q; hipG.position.z += mn(over, .1) * .5; hipG.updateMatrix(); chest.updateMatrix(); }
    limbs.forEach((l, j) => {
      const s = l.s, a = sh(l), c = hands[j], inS = Math.sign(lead || 1) === s ? 1 : 0;
      // łokcie: na zewnątrz i lekko w dół, wewnętrzny opada w zakręcie, wiatr i nierówności nimi poruszają
      pole.set(s * ((girl ? .42 : .80) + .45 * dr + (girl ? .08 : .30) * acc - .25 * cor * inS + .10 * nz(t, 2.7, s) * wind + .05 * nz(t, .7, s * 2) * calm), (girl ? -.95 : -.78) + .70 * dr + .15 * acc - .25 * cor * inS + .20 * cor * (1 - inS) - .25 * slow + .10 * nz(t, 3.3, s * 4) * wind - .5 * l.off, -.40 - .5 * l.off); ik(a, c, uA, lA, pole, K1); fw3.set(-s * .25, .35, 1); orient(l.arm[0], a, K1, fw3); orient(l.arm[1], K1, c, fw3.set(-s * .7, .25, .7));
      if (l.off > .001) { stI.copy(stM).invert(); hv.copy(c).sub(PIV).applyMatrix4(stI).add(PIV); l.hand.position.copy(hv); vy.set(0, 1, 0).applyQuaternion(l.leg[0].quaternion); q1.setFromUnitVectors(Z1, vy); l.hand.quaternion.copy(q0).slerp(q1, l.off * .9); } else { l.hand.position.copy(l.wr); l.hand.quaternion.copy(q0); }
      // kolano wewnętrzne wychodzi od razu z gałką, zewnętrzne dociska bak; w drifcie i kółkach noga idzie na asfalt
      const side = Math.sign(p.lean || 1) === s, out = side ? mx(cl((dr - .18) * 1.6) * (sp > 3 || dn > .2 ? 1 : 0), dn) : 0, stop = s === fS ? slow * (1 - dn) * (air ? 0 : 1) : 0;
      const e = spr('ft' + j, mx(out, stop), 9, .62, dt), kn = spr('kn' + j, inS ? cor * cl(sp / 5) * (1 - .45 * ss(.62, .95, abs(p.lean))) : -.10 * cor, 13, .58, dt), rst = stop > out && s === fS;
      const hip = new V3(s * JH[0], JH[1], JH[2]).applyMatrix4(hipG.matrix), tilt = p.lean;
      // przy toczeniu stopa odpycha się krokami, szybciej tylko sunie nad asfaltem, na postoju stoi
      const walk = rst ? ss(.15, .5, sp) * (1 - ss(1.7, 2.6, sp)) : 0, pl = step < .6, wz = pl ? mix(.27, -.21, step / .6) : mix(-.21, .27, ss(0, 1, (step - .6) / .4)), wy = pl ? 0 : .06 * Math.sin((step - .6) / .4 * PI), skim = Math.sin(t * 23 + j) * .012 * e * cl(sp / 6);
      const ox = rst ? .32 : .50, oz = rst ? mix(mix(-.05, .20, ss(.8, 3, sp)), wz, walk) : mix(.34, .20, dn), oy = rst ? .10 + wy * walk + ss(1.8, 3.4, sp) * (.035 + .02 * Math.sin(t * 17)) : mx(.10, .115 + Math.tan(abs(tilt)) * ox * .95) + skim;
      const f = new V3(s * mix(PS.f[0] + .012 * mx(0, kn), ox, e), mix(PS.f[1] + .010 * mx(0, kn), oy, e) + (air ? .02 : 0), mix(PS.f[2] - .018 * mx(0, kn), oz, e)); const cL = Math.cos(p.lean), sL = Math.sin(p.lean), base = frame.position.y + mn((f.z - .07) * p.pitch, (f.z + .19) * p.pitch), floor = x => (.106 + (rst ? wy * walk + ss(1.8, 3.4, sp) * (.03 + .02 * Math.sin(t * 17)) : 0) * e + .008 + .045 * (1 - e) * abs(sL) - base + x * sL) / cL; if (!air) f.y = mx(f.y, floor(f.x)); const D = f.distanceTo(hip), mxL = (uL + lL) * .985; if (D > mxL) f.lerp(hip, 1 - mxL / D);
      const kx = mix((girl ? .05 : .17) + 1.75 * mx(0, kn) + .8 * mn(0, kn) + .05 * nz(t, .61, s * 5) * calm + .12 * still, 1.0, e), kh = floor(0) + .03; pole.set(s * kx, .55, mix(1, .85, e)); ik(hip, f, uL, lL, pole, K1);
      // kolano nad asfaltem: płynnie chowa się tylko tyle, ile trzeba
      if (!air) for (let i = 0; i < 6 && K1.y < floor(K1.x) - .035; i++) { pole.x *= .72; pole.y += .12; ik(hip, f, uL, lL, pole, K1); }
      orient(l.leg[0], hip, K1, fw3.set(s * .1, 1, .5)); orient(l.leg[1], K1, f, fw3.set(s * mix(.12 + .55 * mx(0, kn), .5, e), .25, 1));
      // stopa: na podnóżku pięta ucieka w bok razem z kolanem, lewa podbija bieg, prawa naciska hamulec
      const yaw = s * mix(.12 + .42 * mx(0, kn), .42, e), pit = mix(.10 + (s < 0 ? .16 * brk : 0) - (s > 0 ? .5 * shiftK * (1 - shiftK) * 2 : 0) + .02 * nz(t, .9, s * 7) * calm, .03, e); up.set(-Math.sin(tilt) * e, 1, 0).normalize(); vz.set(Math.sin(yaw), -Math.sin(pit), Math.cos(yaw)).normalize(); vx.crossVectors(up, vz).normalize(); vy.crossVectors(vz, vx); basis.makeBasis(vx, vy, vz); l.leg[2].position.copy(f); l.leg[2].quaternion.setFromRotationMatrix(basis);
    });
    if (hair) hair(p, dt, t); now = [p, dt, t];
    if (skin) pose((m, i) => uB[i].multiplyMatrices(m, skin.inv[i]));
  }
  // ---- włosy spod kasku: łańcuch punktów na wietrze; im szybciej, tym wyżej lecą i szybciej łopoczą ----
  let hair = null, hairMesh = null; if (LK && LK.hair) { // stroje 2–4 mają włosy schowane w kasku
    const HR = LK.hair, N = HR.N, L = HR.L, S0 = 7, ST = HR.N > 9 ? 61 : 7, C = HR.N > 9 ? 6 : 12, rnd = (s, k) => { const v = Math.sin(s * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); }, R0 = HR.N > 9 ? new V3(0, .048, -.112) : new V3(0, .040, -.078), P = Array.from({ length: N }, () => new V3()), O = P.map(() => new V3()), H = new THREE.Matrix4(), CM = new THREE.Matrix4(), CI = new THREE.Matrix4(), w = new V3(), tn = new V3(), a1 = new V3(), a2 = new V3(), q = new V3(), hb = new Buf(PAINT); let init = 0;
    const col = i => [HR.col, [0, .45, 0, 9]];
    for (let s = 0; s < ST; s++) { const i0 = hb.n, m = col(s); for (let j = 0; j < N; j++) for (let c = 0; c <= C; c++) hb.v({ position: [0, 0, 0], normal: [0, 1, 0], uv: [c / C + s * .37, j / N], aCol: ST > 7 ? m[0].map(v => v * mix(.50, 1, mn(1, j / 7)) * (.72 + .5 * rnd(s, 7))) : m[0], aMat: m[1], aAO: mix(.55, 1, mn(1, j / 8)) }); for (let j = 0; j < N - 1; j++) for (let c = 0; c < C; c++) { const k = i0 + j * (C + 1) + c; hb.quad(k, k + 1, k + C + 2, k + C + 1); } }
    hairMesh = mesh(hb.geo(), body); const pa = hairMesh.geometry.attributes.position, na = hairMesh.geometry.attributes.normal;
    hair = (p, dt, t) => {
      head.updateMatrix(); CM.multiplyMatrices(hipG.matrix, chest.matrix); H.multiplyMatrices(CM, head.matrix); CI.copy(CM).invert(); q.copy(R0).applyMatrix4(H); const sp = p.speed, bt = p.beta || 0, fresh = !init || q.distanceTo(P[0]) > .6, h = fresh ? .008 : dt / mx(1, Math.ceil(dt / .0085)), n = fresh ? 140 : Math.round(dt / h), k = 1.4 + sp * .13;
      if (fresh) { init = 1; P.forEach((v, i) => { v.set(q.x, q.y - i * L * .8, q.z - i * L * .6); O[i].copy(v); }); }
      for (let u = 0; u < n; u++) { const tt = t + u * h, fq = 3 + sp * .62, am = mn(1, sp / 16) * (2.2 + sp * .10);
        for (let i = 1; i < N; i++) { const v = P[i], o = O[i], f = i / N; w.copy(v).sub(o).multiplyScalar(Math.exp(-(fresh ? 14 : 2.2) * h)).clampLength(0, .05); o.copy(v); v.add(w);
          const wx = Math.sin(bt) * sp - (p.r || 0) * .5, wz = -Math.cos(bt) * sp, gust = Math.sin(tt * fq - i * .85) + .6 * Math.sin(tt * fq * 1.7 - i * 1.3 + 2);
          w.set(Math.sin(p.lean) * -9.8 + k * (wx - w.x / h) * .55 + gust * am * f, -9.8 * Math.cos(p.lean) + k * (.10 * sp - w.y / h) * .45 + Math.cos(tt * fq * 1.2 - i * .9) * am * .8 * f, k * (wz * .55 - w.z / h) * .55); const g = w.length(); if (g > 260) w.multiplyScalar(260 / g); v.addScaledVector(w, h * h); }
        P[0].copy(q); a1.set(0, ST > 7 ? -.92 : -.55, ST > 7 ? -.39 : -.83).transformDirection(H); P[1].lerp(a2.copy(q).addScaledVector(a1, L), .5);
        for (let r = 0; r < 5; r++) for (let i = 1; i < N; i++) { const d = w.subVectors(P[i], P[i - 1]), l = d.length() || 1e-4, e = (l - L) / l; if (i === 1) P[i].addScaledVector(d, -e); else { P[i].addScaledVector(d, -e * .6); P[i - 1].addScaledVector(d, e * .4); }
          // plecy: włosy leżą na nich, nie w nich
          a2.copy(P[i]).applyMatrix4(CI); if (a2.y > -.1 && a2.y < .43 && a2.z > -.122 && abs(a2.x) < .15) { a2.z = -.122; P[i].copy(a2.applyMatrix4(CM)); O[i].lerp(P[i], .35); } }
      }
      for (let s = 0; s < ST; s++) { const fine = s >= S0, k0 = fine ? rnd(s, 1) * 2.1 - 1.05 : s / (S0 - 1) * 2 - 1, end = fine ? .80 + .22 * rnd(s, 2) : 1 - .10 * ((s * .618) % 1), th = fine ? .16 + .16 * rnd(s, 4) : ST > 7 ? 1.25 : 1; for (let j = 0; j < N; j++) { const f = j / (N - 1); tn.subVectors(P[mn(N - 1, j + 1)], P[mx(0, j - 1)]).normalize(); a1.set(1, 0, 0).addScaledVector(tn, -tn.x).normalize(); a2.crossVectors(tn, a1);
        const g = mn(1, f / end), sw = 1 + .10 * Math.sin(s * 2.4 + f * 4 + t * (2 + sp * .3)) * f, wv = HR.wave * f, ox = k0 * (.050 + .008 * Math.sin(PI * f)) * sw * HR.w * (HR.N > 9 ? 1 - .35 * f * f : 1) + wv * .009 * Math.sin(f * 15 + s * 1.9), oz = -.010 * (1 - k0 * k0) + (fine ? (rnd(s, 3) - .72) * .036 : .004 * Math.sin(s * 5.1)) + wv * .006 * Math.sin(f * 13 + s * 2.7), rx = th * (.020 + .004 * Math.sin(PI * f)) * (1 - .55 * ss(.75, 1, g)), rz = (fine ? .3 : 1) * .018 * (1 - .85 * ss(.60, 1, g)) + .001, cx = P[j].x + a1.x * ox + a2.x * oz, cy = P[j].y + a1.y * ox + a2.y * oz, cz = P[j].z + a1.z * ox + a2.z * oz;
        for (let c = 0; c <= C; c++) { const b = c / C * 6.2832, x = a1.x * Math.cos(b) + a2.x * Math.sin(b), y = a1.y * Math.cos(b) + a2.y * Math.sin(b), z = a1.z * Math.cos(b) + a2.z * Math.sin(b), i = (s * N + j) * (C + 1) + c; const cb = Math.cos(b), sb = Math.sin(b); pa.setXYZ(i, cx + a1.x * cb * rx + a2.x * sb * rz, cy + a1.y * cb * rx + a2.y * sb * rz, cz + a1.z * cb * rx + a2.z * sb * rz); if (ST > 7) { const e = mx(-1, mn(1, k0)), u = -Math.sqrt(1 - e * e * .9), g = .68, nx = x * (1 - g) + (a1.x * e + a2.x * u) * g, ny = y * (1 - g) + (a1.y * e + a2.y * u) * g, nz2 = z * (1 - g) + (a1.z * e + a2.z * u) * g, l = len(nx, ny, nz2) || 1; na.setXYZ(i, nx / l, ny / l, nz2 / l); } else na.setXYZ(i, x, y, z); } } }
      pa.needsUpdate = na.needsUpdate = true; };
  }
  // ---- postać z planszy: 16 kości (głowa, stopy i trzyogniwowy kucyk ponad zwykłe 10), siatka powstała w pozie T ----
  function tpose() {
    hipG.position.set(0, .942, 0); hipG.rotation.set(0, 0, 0); chest.rotation.set(0, 0, 0); head.rotation.set(0, 0, 0); hipG.updateMatrix(); chest.updateMatrix(); head.updateMatrix();
    for (const l of limbs) { const s = l.s, P = k => new V3(s * PH[k][0], PH[k][1], PH[k][2]), a = P('sh'), e = P('el'), w = P('wr'), h = P('hip'), k = P('knee'), f = P('ankle'); f.y = .105;
      orient(l.arm[0], a, e, fw3.set(0, .8, .35)); orient(l.arm[1], e, w, fw3.set(0, .25, .7)); orient(l.leg[0], h, k, fw3.set(0, 0, 1)); orient(l.leg[1], k, f, fw3.set(0, 0, 1)); l.leg[2].position.copy(f); l.leg[2].rotation.set(0, 0, 0);
      vz.set(s, -.02, 0).normalize(); vy.set(0, 1, 0).addScaledVector(vz, -vz.y).normalize(); vx.crossVectors(vy, vz); basis.makeBasis(vx, vy, vz); l.hand.position.copy(w); l.hand.quaternion.setFromRotationMatrix(basis); }
    if (skin) pose((m, i) => uB[i].multiplyMatrices(m, skin.inv[i]));
  }
  const tail = PH && (() => { const N = 4, L = .080, P = Array.from({ length: N }, () => new V3()), O = P.map(() => new V3()), B0 = RD5.pb, H = new THREE.Matrix4(), CI = new THREE.Matrix4(), CM = new THREE.Matrix4(), g = new THREE.Object3D(), a = new V3(), w = new V3(), fw = new V3(); let init = 0;
    const root = v => v.set(RD5.ph[0], RD5.ph[1] - 1.5, RD5.ph[2]);
    return { bind: out => { for (let i = 0; i < 3; i++) { const q = k => new V3(RD5.ph[0] + B0[k][0], RD5.ph[1] + B0[k][1], RD5.ph[2] + B0[k][2]); orient(g, q(i), q(i + 1), fw.set(0, 0, 1)); g.updateMatrix(); out(13 + i, g.matrix); } },
      step: (p, dt, t, out) => { CM.multiplyMatrices(hipG.matrix, chest.matrix); H.multiplyMatrices(CM, head.matrix); CI.copy(CM).invert(); root(a).applyMatrix4(H); const sp = 14 * (1 - Math.exp(-(p.speed || 0) / 14)), bt = p.beta || 0, fresh = !init || a.distanceTo(P[0]) > .5; if (fresh) { init = 1; P.forEach((v, i) => { v.copy(a); v.y -= i * L; v.z -= i * .02; O[i].copy(v); }); }
        const n = fresh ? 60 : mx(1, Math.ceil(dt / .009)), h = (fresh ? .5 : dt) / n, k = 1.2 + sp * .11; for (let u = 0; u < n; u++) { const tt = t + u * h; P[0].copy(a);
          for (let i = 1; i < N; i++) { const v = P[i], o = O[i]; w.copy(v).sub(o).multiplyScalar(Math.exp(-3 * h)).clampLength(0, .04); o.copy(v); v.add(w); const gs = Math.sin(tt * (3 + sp * .5) - i) * mn(1, sp / 16) * (2 + sp * .09); w.set(-9.8 * Math.sin(p.lean || 0) + k * (Math.sin(bt) * sp - w.x / h) * .5 + gs, -9.8 * Math.cos(p.lean || 0) + k * (.03 * sp - w.y / h) * .45 + gs * .5, k * (-Math.cos(bt) * sp * .55 - w.z / h) * .5).clampLength(0, 220); v.addScaledVector(w, h * h); }
          for (let r = 0; r < 4; r++) for (let i = 1; i < N; i++) { w.subVectors(P[i], P[i - 1]).setLength(L); P[i].copy(P[i - 1]).add(w); w.copy(P[i]).applyMatrix4(CI); const zb = -.150 + .062 * mx(0, mn(1, (w.y - .36) / .15)); if (w.y > -.05 && w.y < .56 && w.z > zb && abs(w.x) < .18) { w.z += (zb - w.z) * .6; w.applyMatrix4(CM).sub(P[i]); P[i].add(w); O[i].add(w); } } }
        fw.set(0, .15, 1).transformDirection(H); for (let i = 0; i < 3; i++) { orient(g, P[i], P[i + 1], fw); g.updateMatrix(); out(13 + i, g.matrix); } } }; })();
  let now = [{ speed: 0 }, .016, 0];
  const PM = Array.from({ length: BONES }, () => new THREE.Matrix4()), uB = flesh.uB ? flesh.uB.value : Array.from({ length: BONES }, () => new THREE.Matrix4()); let skin = null;
  function pose(fn) { PM[0].copy(hipG.matrix); PM[1].multiplyMatrices(hipG.matrix, chest.matrix); limbs.forEach((l, j) => { [l.arm[0], l.arm[1], l.leg[0], l.leg[1]].forEach((g, k) => { g.updateMatrix(); PM[2 + k * 2 + j].copy(g.matrix); }); }); PM.forEach(fn);
    if (PH) { head.updateMatrix(); hT.multiplyMatrices(PM[1], head.matrix); fn(hT, 10); limbs.forEach((l, j) => { l.leg[2].updateMatrix(); fn(l.leg[2].matrix, 11 + j); }); const o = (i, m) => fn(m, i); if (stand || !skin) tail.bind(o); else tail.step(...now, o); } }
  const hT = new THREE.Matrix4();
  // ---- bezwładne ciało po wypadku: pozycje kości przychodzą z silnika fizyki ----
  const rag = (() => { const gs = () => [hipG, chest, head, ...limbs.flatMap(l => [l.arm[0], l.arm[1], l.leg[0], l.leg[1], l.leg[2]])], IW = new THREE.Matrix4(), A = new THREE.Matrix4(), I = new THREE.Matrix4(), p = new V3(), q = new THREE.Quaternion(), s = new V3(), hq = new THREE.Quaternion(), cq = new THREE.Quaternion(), rel = []; let home = null, st = null;
    return { L: [uA, lA, uL, lL], side: limbs.map(l => l.s),
      get() { body.updateWorldMatrix(true, true); return gs().map(g => { g.matrixWorld.decompose(p, q, s); return new THREE.Matrix4().compose(p, q, s.set(1, 1, 1)); }); },
      begin(ph) { body.updateWorldMatrix(true, true); home = body.matrixWorld.clone(); st = { speed: 0, lean: ph.lean, beta: 0, r: 0, steer: 0, grounded: true }; const W = rag.get(); limbs.forEach((l, j) => { l.hand.updateWorldMatrix(true, false); rel[j] = W[4 + j * 5].clone().invert().multiply(l.hand.matrixWorld); }); },
      set(M, v, dt, t) { // własny układ postaci stoi w miejscu wypadku, żeby włosy czuły prawdziwy ruch, a nie obrót motocykla
        body.parent.updateWorldMatrix(true, false); body.matrix.copy(body.parent.matrixWorld).invert().multiply(home); body.matrixWorldNeedsUpdate = true; IW.copy(home).invert(); const loc = i => { A.multiplyMatrices(IW, M[i]).decompose(p, q, s); };
        loc(0); hipG.position.copy(p); hipG.quaternion.copy(q); hq.copy(q).invert(); loc(1); chest.quaternion.copy(hq).multiply(q); cq.copy(q).invert(); loc(2); head.quaternion.copy(cq).multiply(q);
        limbs.forEach((l, j) => { [l.arm[0], l.arm[1], l.leg[0], l.leg[1], l.leg[2]].forEach((g, k) => { loc(3 + j * 5 + k); g.position.copy(p); g.quaternion.copy(q); }); l.hand.parent.updateWorldMatrix(true, false); A.multiplyMatrices(I.copy(l.hand.parent.matrixWorld).invert(), M[4 + j * 5]).multiply(rel[j]).decompose(l.hand.position, l.hand.quaternion, s); });
        hipG.updateMatrix(); chest.updateMatrix(); if (hair) hair(st, dt, t); now = [st, dt, t]; if (skin) pose((m, i) => uB[i].multiplyMatrices(m, skin.inv[i])); if (rag.wind) rag.wind(v, dt, t); },
      end() { for (const k in S) delete S[k]; cue = null; lastLong = 0; } }; })();

  // ---- ciało: pozycja wzorcowa to spokojna jazda, z niej powstaje siatka ----
  const neutral = { slide: 0, donut: 0, speed: 13, foot: 0, footSide: 1, lean: 0, steer: 0, beta: 0, aLong: 0, grounded: true, cue: 0, shiftT: 0, throttle: .3, suspV: 0, susp: 0, rpm: 3000, delta: 0, pitch: 0 };
  if (PH) tpose(); else update(neutral, 1 / 60, 0, new THREE.Quaternion(), true); const bindM = []; pose((m, i) => { bindM[i] = m.clone(); });
  if (PH) { skin = { inv: bindM.map(m => m.clone().invert()) }; const fm = new THREE.Mesh(photoGeo(), flesh.mat); fm.frustumCulled = false; fm.userData.rlod = [geo5, geo5, lighter(geo5, .022)]; if (flesh.depth) fm.userData.depthMat = flesh.depth; body.add(fm); for (const k in S) delete S[k]; cue = null; lastLong = 0;
    // wiatr w rozpiętej kurtce: rośnie równo od ok. 30 km/h do ok. 245; gruba skóra, więc tylko powolny oddech
    const wind = flesh.mat.uniforms.uWind.value, blow = (v, dt, t) => { const k = cl((v - 8) / 60), goal = k * (1.3 - .3 * k); wind.x += (goal - wind.x) * Math.min(1, dt * 1.8); wind.z = (wind.z + dt * (1.2 + 1.6 * k)) % 6283.1853;
      // poły kurtki: ciężkie, sztywne sprężyny, które podmuchy co chwilę szarpią; z prędkością biją szybciej i dalej
      const G = wind.gu ||= { t: 0, a: 0, b: 0, y: 0, w: 0, vy: 0, vw: 0 }, h = Math.min(dt, .05) / 4, om = 15 + 11 * k, A = Math.min(1, 1.9 * k) * (.85 + .4 * k);
      G.t -= dt; if (G.t <= 0) { G.t = (.10 + .20 * Math.random()) * (1.35 - .5 * k); G.a = (G.a > 0 ? -1 : 1) * (.35 + .65 * Math.random()); G.b = (G.b > 0 ? -1 : 1) * (.3 + .7 * Math.random()); }
      for (let i = 0; i < 4; i++) { G.vy += ((G.a * A - G.y) * om * om - G.vy * .5 * om) * h; G.y += G.vy * h; G.vw += ((G.b * A - G.w) * om * om * .8 - G.vw * .5 * om) * h; G.w += G.vw * h; } wind.y = cl(G.y, -.55, 1); wind.w = cl(G.w, -.9, .9); }, upd = (p, dt, t, Q) => { update(p, dt, t, Q); blow(Math.max(0, p.speed || 0), dt, t); }; rag.wind = blow;
    return { update: upd, micro, rag, parts: [hipG, ...limbs.flatMap(l => [...l.arm, l.hand]), fm] }; }
  skin = buildBody(bindM, g => g < 2 ? SU(g === 0 ? 1 : 0) : SU(1 + (g >> 1), outer(g & 1 ? -1 : 1)), .0100, girl);
  const fm = new THREE.Mesh(skin.buf.geo(), flesh.mat); if (flesh.depth) fm.userData.depthMat = flesh.depth; body.add(fm);
  // twarde ochraniacze leżą dokładnie na powierzchni: promień z osi kości do ciała
  const onSkin = (i, y, dx, dz, sink) => { const m = bindM[i], o = new V3(0, y, 0).applyMatrix4(m), d = new V3(dx, 0, dz).normalize().transformDirection(m); let r = .01; for (let k = 0; k < 60; k++) { const q = skin.field(o.x + d.x * r, o.y + d.y * r, o.z + d.z * r); if (q > -.0004) break; r += mx(.0008, -q * .6); } const l = new V3(dx, 0, dz).normalize(); return T(l.x * (r - sink), y, l.z * (r - sink), 0, Math.atan2(l.x, l.z), 0); };
  limbs.forEach((l, j) => { const o = outer(l.s); let b = new Buf(PAINT), m = onSkin(2 + j, .026, o, .10, .008);
    if (!girl) { plate(b, [[-.036, -.046], [-.046, -.008], [-.034, .044], [0, .058], [.034, .044], [.046, -.008], [.036, -.046], [0, -.056]], .006, .006, M.alu2, m); plate(b, [[-.018, -.024], [-.020, .008], [0, .030], [.020, .008], [.018, -.024]], .0115, .003, M.sRed, m); mesh(b.geo(), l.arm[0]);
    b = new Buf(PAINT); puck(b, .034, onSkin(4 + j, .002, o * .45, -.9, .008), 0); mesh(b.geo(), l.arm[1]); }
    if (girl) return; b = new Buf(PAINT); puck(b, .054, onSkin(8 + j, .020, o * .62, .78, .009), 1); const g = new THREE.Group(); mesh(b.geo(), g); l.leg[1].add(g); });
  for (const k in S) delete S[k]; cue = null; lastLong = 0;
  return { update, micro, rag, parts: [hipG, ...limbs.flatMap(l => [...l.arm, l.hand, ...l.leg]), fm, ...(hairMesh ? [hairMesh] : [])] };
}
