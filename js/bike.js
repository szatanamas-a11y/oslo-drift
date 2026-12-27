// Husqvarna Svartpilen 401 (2023) i kierowca, zbudowane w kodzie.
// Motocykl: panele i rury odrysowane ze zdjęcia bocznego (panels.js), AO z siatki wokseli.
// Kierowca: pola odległości zamienione na siatkę metodą surface nets, AO z tych samych pól.
import * as THREE from 'three';
import { Buf } from './shapes.js';
import { buildRider } from './rider.js';
import { buildPanigale, lampPani, sportWheel, GEO as PG } from './panigale.js';
import { panel, smooth, text, bakeAO, wind, pz, py } from './panels.js';

export const PAINT = { position: 3, normal: 3, uv: 2, aCol: 3, aMat: 4, aAO: 1 };
const V3 = THREE.Vector3;
const len = Math.hypot, mn = Math.min, mx = Math.max, abs = Math.abs;
const cl = (v, a = 0, b = 1) => mn(b, mx(a, v)), ss = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); }, mixf = (a, b, t) => a + (b - a) * t;
export const smin = (a, b, k) => { const h = mx(k - abs(a - b), 0) / k; return mn(a, b) - h * h * k * .25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const rbox = (x, y, z, a, b, c, r) => { const X = abs(x) - a + r, Y = abs(y) - b + r, Z = abs(z) - c + r; return len(mx(X, 0), mx(Y, 0), mx(Z, 0)) + mn(mx(X, Y, Z), 0) - r; };
export const ell = (x, y, z, a, b, c) => { const k = len(x / a, y / b, z / c), g = len(x / a / a, y / b / b, z / c / c); return g < 1e-6 ? -mn(a, b, c) : k * (k - 1) / g; };
export const caps = (x, y, z, a, b, r0, r1) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = cl((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz)); return len(px - dx * t, py - dy * t, pz - dz * t) - mixf(r0, r1, t); };
const cylX = (x, y, z, cy, cz, r, x0, x1, b = .006) => { const d = len(y - cy, z - cz) - r + b, e = abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + b; return len(mx(d, 0), mx(e, 0)) + mn(mx(d, e), 0) - b; };
const hx = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };

// kolor, [metal, szorstkość, emisja, rodzaj]
export const M = {
  black: [[.016, .016, .018], [0, .42, 0, 3]], gloss: [[.012, .012, .014], [0, .2, 0, 3]], bronze: [[.31, .225, .165], [.7, .36, 0, 0]], brown: [[.10, .062, .036], [.35, .4, 0, 3]],
  steel: [[.55, .54, .52], [1, .28, 0, 0]], chrome: [[.75, .75, .76], [1, .1, 0, 0]], alu: [[.38, .38, .39], [1, .42, 0, 0]], dark: [[.03, .03, .032], [.6, .5, 0, 0]], frame: [[.02, .02, .022], [.4, .4, 0, 0]],
  rubber: [[.016, .016, .017], [0, .85, 0, 0]], knob: [[.024, .024, .025], [0, .8, 0, 0]], tread: [[.02, .02, .021], [0, .85, 0, 1]], seat: [[.022, .021, .021], [0, .72, 0, 2]], yellow: [[.75, .85, .02], [0, .45, .25, 0]], heat: [[.42, .3, .2], [1, .3, 0, 0]],
  led: [[1, .96, .9], [0, .2, 14, 0]], ring: [[1, .97, .92], [0, .2, 9, 0]], tail: [[1, .03, .015], [0, .3, 11, 5]], amber: [[.8, .3, .03], [0, .3, .5, 0]], lcd: [[.35, .7, .9], [0, .2, 1.1, 0]], glass: [[.01, .012, .014], [0, .06, 0, 0]], plate: [[.34, .34, .33], [0, .6, 0, 0]], disc: [[.46, .46, .47], [.55, .38, 0, 0]],
  shell: [[.046, .047, .049], [.2, .34, 0, 3]], bronze2: [[.20, .160, .130], [.5, .36, 0, 3]], badge: [[.62, .62, .60], [.3, .35, 0, 0]], badge2: [[.42, .30, .21], [.8, .25, 0, 0]], alu2: [[.075, .075, .08], [.8, .42, 0, 0]], fork: [[.022, .022, .024], [.5, .24, 0, 3]],
  white: [[.72, .72, .70], [0, .35, 0, 3]], red: [[.55, .03, .025], [.3, .3, 0, 3]], amber2: [[.55, .20, .05], [.7, .3, 0, 0]], reflex: [[.85, .30, .02], [0, .15, .12, 0]],
  jacket: [[.030, .033, .038], [0, .8, 0, 2]], jacket2: [[.085, .055, .03], [0, .75, 0, 2]], jeans: [[.022, .030, .052], [0, .85, 0, 2]], glove: [[.02, .018, .016], [0, .6, 0, 2]], boot: [[.035, .02, .012], [0, .5, 0, 2]], sole: [[.3, .27, .2], [0, .9, 0, 0]], pack: [[.055, .058, .05], [0, .85, 0, 2]],
  sRed: [[.50, .024, .008], [0, .38, 0, 3]], redD: [[.26, .012, .005], [0, .5, 0, 7]], sWhite: [[.40, .40, .395], [0, .40, 0, 3]], leather: [[.020, .020, .022], [0, .42, 0, 7]], leather2: [[.42, .41, .39], [0, .5, 0, 7]], leather3: [[.145, .070, .032], [0, .46, 0, 7]], tex: [[.055, .058, .066], [0, .78, 0, 7]], pants: [[.052, .076, .125], [0, .8, 0, 7]], pants2: [[.030, .031, .034], [0, .7, 0, 7]], armor: [[.028, .029, .031], [0, .32, 0, 3]], bootL: [[.05, .042, .036], [0, .42, 0, 7]], piping: [[.62, .70, .04], [0, .5, 0, 0]],
  helmet: [[.40, .40, .395], [0, .22, 0, 3]], helmetB: [[.015, .015, .017], [0, .25, 0, 3]], visor: [[.01, .012, .016], [.2, .05, 0, 0]], bone: [[.7, .68, .6], [0, .6, 0, 2]],
};

export function addGeo(b, g, m, mtx, ao = 1) {
  const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, i0 = b.n, v = new V3(), w = new V3(), nm = new THREE.Matrix3(); mtx = mtx || new THREE.Matrix4(); nm.getNormalMatrix(mtx);
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mtx); w.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); b.v({ position: [v.x, v.y, v.z], normal: [w.x, w.y, w.z], uv: u ? [u.getX(i), u.getY(i)] : [0, 0], aCol: m[0], aMat: m[1], aAO: typeof ao === 'function' ? ao(v) : ao }); }
  if (g.index) for (let i = 0; i < g.index.count; i++) b.idx.push(i0 + g.index.getX(i)); else for (let i = 0; i < p.count; i++) b.idx.push(i0 + i);
}
export const T = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), typeof s === 'number' ? new V3(s, s, s) : new V3(...s));
export function tube(b, pts, r, m, seg = 24, rad = 8, ao = .8) { const c = new THREE.CatmullRomCurve3(pts.map(p => new V3(...p)), false, 'centripetal'); addGeo(b, new THREE.TubeGeometry(c, seg, r, rad), m, null, ao); }
export function rod(b, a, c, r0, r1, m, seg = 10, ao = .85) { const A = new V3(...a), B = new V3(...c), d = B.clone().sub(A), L = d.length(); const q = new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.normalize()); addGeo(b, new THREE.CylinderGeometry(r1, r0, L, seg, 1), m, new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5), q, new V3(1, 1, 1)), ao); }
export const bx = (b, x, y, z, a, h, d, m, rx = 0, ry = 0, rz = 0, ao = .85) => addGeo(b, new THREE.BoxGeometry(a * 2, h * 2, d * 2), m, T(x, y, z, rx, ry, rz), ao);

export function sdfMesh(b, f, lo, hi, h, mf, aoF) {
  const n = [0, 1, 2].map(k => Math.ceil((hi[k] - lo[k]) / h) + 1), [nx, ny, nz] = n, S = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1);
  const I = (i, j, k) => (k * ny + j) * nx + i;
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) S[I(i, j, k)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]]; const c = new Float32Array(8), g = aoF || f, e = h * .5;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let q = 0; q < 8; q++) { c[q] = S[I(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (c[q] < 0) m |= 1 << q; }
    if (m === 0 || m === 255) continue; let x = 0, y = 0, z = 0, w = 0;
    for (const [p, q] of E) if ((c[p] < 0) !== (c[q] < 0)) { const t = c[p] / (c[p] - c[q]); x += mixf(p & 1, q & 1, t); y += mixf(p >> 1 & 1, q >> 1 & 1, t); z += mixf(p >> 2, q >> 2, t); w++; }
    x = lo[0] + (i + x / w) * h; y = lo[1] + (j + y / w) * h; z = lo[2] + (k + z / w) * h;
    let gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e); const l = len(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
    const d0 = f(x, y, z); x -= gx * d0 * .8; y -= gy * d0 * .8; z -= gz * d0 * .8;
    let ao = 0, k2 = 1; for (const r of [.012, .03, .06, .11]) { ao += mx(0, r - g(x + gx * r, y + gy * r, z + gz * r)) / r * k2; k2 *= .7; }
    const mt = mf(x, y, z, gx, gy, gz); id[I(i, j, k)] = b.v({ position: [x, y, z], normal: [gx, gy, gz], uv: [x, y], aCol: mt[0], aMat: mt[1], aAO: cl(1 - ao * .42, .12, 1) });
  }
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const s = S[I(i, j, k)] < 0; const q = (a, p, r, t, ax) => { if (a < 0 || p < 0 || r < 0 || t < 0) return; if (ax) b.quad(a, t, r, p); else b.quad(a, p, r, t); };
    if (j && k && s !== S[I(i + 1, j, k)] < 0) q(id[I(i, j, k)], id[I(i, j - 1, k)], id[I(i, j - 1, k - 1)], id[I(i, j, k - 1)], !s);
    if (i && k && s !== S[I(i, j + 1, k)] < 0) q(id[I(i, j, k)], id[I(i, j, k - 1)], id[I(i - 1, j, k - 1)], id[I(i - 1, j, k)], !s);
    if (i && j && s !== S[I(i, j, k + 1)] < 0) q(id[I(i, j, k)], id[I(i - 1, j, k)], id[I(i - 1, j - 1, k)], id[I(i, j - 1, k)], !s);
  }
}

// bryła obrotowa wokół osi x: profil [[promień, x, uvy, materiał], ...]
export function revolve(b, prof, seg, ao = .9) {
  for (let p = 0; p < prof.length - 1; p++) {
    const [r0, x0, v0, m] = prof[p], [r1, x1, v1] = prof[p + 1], L = len(r1 - r0, x1 - x0) || 1, nr = (x1 - x0) / L, nx = -(r1 - r0) / L, i0 = b.n;
    const nn = k => { const q = prof[k], s = prof[k + 1]; const l = len(s[0] - q[0], s[1] - q[1]) || 1; return [(s[1] - q[1]) / l, -(s[0] - q[0]) / l]; };
    const av = (a, c) => { if (!prof[a] || !prof[c + 1] || a < 0 || prof[a][3] !== prof[c][3]) return null; const s = nn(a), t = nn(c); return s[0] * t[0] + s[1] * t[1] > .6 ? [(s[0] + t[0]) / 2, (s[1] + t[1]) / 2] : null; };
    const A = av(p - 1, p) || [nr, nx], B = av(p, p + 1) || [nr, nx];
    for (let i = 0; i <= seg; i++) { const a = i / seg * 6.283185, c = Math.cos(a), s = Math.sin(a); b.v({ position: [x0, c * r0, s * r0], normal: [A[1], c * A[0], s * A[0]], uv: [i / seg, v0], aCol: m[0], aMat: m[1], aAO: ao }); b.v({ position: [x1, c * r1, s * r1], normal: [B[1], c * B[0], s * B[0]], uv: [i / seg, v1], aCol: m[0], aMat: m[1], aAO: ao }); }
    for (let i = 0; i < seg; i++) { const k = i0 + i * 2; b.quad(k, k + 2, k + 3, k + 1); }
  }
}

function wheel(R, w, rim, disc, rear) {
  const b = new Buf(PAINT), h = w / 2, t = M.tread, r = M.rubber;
  const crown = []; for (let i = 0; i <= 10; i++) { const a = (i / 5 - 1); crown.push([R - .011 - .034 * a * a - .012 * a ** 4, h * a * .985, a, r]); }
  revolve(b, [...crown, [R - .062, h * .98, 0, r], [rim + .012, h * .72, 0, r], [rim + .004, h * .66, 0, r]], 72, .95);
  revolve(b, [[rim + .004, -h * .66, 0, r], [rim + .012, -h * .72, 0, r], [R - .062, -h * .98, 0, r], [R - .046, -h * .985, 0, r]], 72, .95);
  // kostka terenowa Pirelli Scorpion Rally STR: osobne klocki, widoczne w obrysie koła
  { const N = 30, K = [[0, .30, 1], [.62, .27, 0], [-.62, .27, 0]]; for (let i = 0; i < N; i++) for (const [u, hw, c] of K) { const a = (i + (c ? .5 : 0)) / N * 6.2832, rr = R - .034 * u * u - .012 * u ** 4 - .008, tilt = -Math.atan(.068 * u / h * 1.25), q = new THREE.Matrix4().makeRotationX(a).multiply(T(u * h, rr, 0, 0, 0, tilt)); addGeo(b, new THREE.BoxGeometry(hw * 2 * h, .017, 6.2832 * R / N * (c ? .74 : .70)), M.knob, q, 1); }
    for (let i = 0; i < N; i++) for (const s of [-1, 1]) { const a = (i + .5) / N * 6.2832; addGeo(b, new THREE.BoxGeometry(.010, .026, 6.2832 * R / N * .62), M.knob, new THREE.Matrix4().makeRotationX(a).multiply(T(s * (h * .975), R - .057, 0, 0, 0, s * .16)), 1); } }
  const m = M.gloss, W = h * .7;                          // czarna obręcz
  revolve(b, [[rim - .006, -W, 0, m], [rim + .008, -W, 0, m], [rim + .008, -W + .012, 0, m], [rim - .012, -W * .5, 0, m], [rim - .012, W * .5, 0, m], [rim + .008, W - .012, 0, m], [rim + .008, W, 0, m], [rim - .006, W, 0, m], [rim - .026, W * .42, 0, m], [rim - .026, -W * .42, 0, m], [rim - .006, -W, 0, m]].reverse(), 56, .7);
  revolve(b, [[.0, -h * .62, 0, M.dark], [.034, -h * .62, 0, M.dark], [.034, -h * .5, 0, M.dark], [.05, -h * .46, 0, M.dark], [.05, -h * .38, 0, M.dark], [.028, -h * .3, 0, M.dark], [.028, h * .3, 0, M.dark], [.05, h * .38, 0, M.dark], [.05, h * .46, 0, M.dark], [.034, h * .5, 0, M.dark], [.034, h * .62, 0, M.dark], [0, h * .62, 0, M.dark]], 20, .7);
  for (let i = 0; i < 32; i++) { const a = i / 32 * 6.2832, s = i % 2 ? 1 : -1, c = a + (i % 4 < 2 ? .42 : -.42); rod(b, [s * h * .42, Math.cos(c) * .046, Math.sin(c) * .046], [s * .012, Math.cos(a) * (rim - .02), Math.sin(a) * (rim - .02)], .0021, .0021, M.black, 4, 1); }
  const dx = rear ? -h - .012 : h + .02;                  // tarcza hamulcowa z otworami
  revolve(b, [[disc * .74, dx - .0025, 0, M.disc], [disc, dx - .0025, 0, M.disc], [disc, dx + .0025, 0, M.disc], [disc * .74, dx + .0025, 0, M.disc], [disc * .74, dx - .0025, 0, M.disc]].reverse(), 40, .85);
  revolve(b, [[disc * .74, dx - .0025, 0, M.disc], [disc, dx - .0025, 0, M.disc], [disc, dx + .0025, 0, M.disc], [disc * .74, dx + .0025, 0, M.disc]].map(q => [q[0], q[1], 0, M.disc]), 40, .85);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.2832; rod(b, [dx, Math.cos(a) * .04, Math.sin(a) * .04], [dx, Math.cos(a + .3) * disc * .78, Math.sin(a + .3) * disc * .78], .007, .005, M.bronze, 6, .8); }
  for (let i = 0; i < 30; i++) { const a = i / 30 * 6.2832, q = disc * (.8 + .13 * (i % 3) / 2); rod(b, [dx - .003, Math.cos(a) * q, Math.sin(a) * q], [dx + .003, Math.cos(a) * q, Math.sin(a) * q], .0042, .0042, M.dark, 6, .4); }
  if (rear) { for (const e of [0, 1]) revolve(b, [[.05, h * .66, 0, M.dark], [.098, h * .66, 0, M.dark], [.102, h * .66 + .006, 0, M.dark], [.05, h * .66 + .006, 0, M.dark], [.05, h * .66, 0, M.dark]][e ? 'reverse' : 'slice'](), 44, .7); }
  return b.geo();
}

// kind: 'svart' (Svartpilen 401 z kierowcą) albo 'pani' (Panigale V4 z kierowczynią)
export function buildBike(paint, skin = paint, flesh = null, kind = 'svart', look = 1) {
  const sport = kind === 'pani';
  const root = new THREE.Group(), lean = new THREE.Group(), body = new THREE.Group(), steer = new THREE.Group(), steerIn = new THREE.Group(); root.add(lean); lean.add(body);
  const mesh = (g, p) => { const m = new THREE.Mesh(g, paint); p.add(m); return m; };
  const RAKE = sport ? PG.RAKE : 25 * Math.PI / 180, ax = new V3(0, Math.cos(RAKE), -Math.sin(RAKE)), PIV = new V3(...(sport ? PG.PIV : [0, .9, .347]));
  const { FZ, RZ, FR, RR } = sport ? PG : { FZ: .68, RZ: -.677, FR: .293, RR: .306 }, zf = y => FZ - (y - FR) * Math.tan(RAKE);

  // ---- nadwozie z obrysów zdjęcia (px, py -> metry w panels.js) ----
  const b = new Buf(PAINT), f = new Buf(PAINT), p3 = (x, y, X) => [X, py(y), pz(x)], g = (v, a, c) => ss(a, c, v);
  steer.position.copy(PIV); steerIn.position.copy(PIV).negate(); steer.add(steerIn); body.add(steer);
  if (sport) buildPanigale(b, f); else svartpilen();
  function svartpilen() {
  // połowa szerokości skorupy: szeroki bak z płaskim bokiem, wcięcie na kolano, wąski zadupek
  const shellW = (x, y) => {
    let w = mixf(.066, .104, g(x, 150, 390)); w = mixf(w, .137, g(x, 400, 500)); w -= .034 * g(x, 545, 618);
    w -= .045 * g(y, 232, 210) * g(x, 430, 470); w -= .022 * g(y, 285, 372);
    const k = g(x + (y - 250) * .9, 452, 466) * (1 - g(x, 592, 604)) * g(y, 224, 230) * (1 - g(y, 262, 280)); // podcięcie pod plakietką
    return w - .017 * k;
  };
  // bak i boczek: jeden czarny panel
  const shell = [[455, 213, 1], [490, 211], [540, 210], [572, 212], [590, 222], [604, 238], [613, 256, 1], [603, 271], [590, 285], [574, 291], [535, 296], [495, 301], [462, 305], [441, 312], [424, 324], [404, 343], [393, 356], [384, 363], [373, 366, 1], [340, 346], [302, 320], [282, 303], [277, 294], [283, 286], [298, 284], [380, 286], [394, 281], [408, 266], [436, 236]];
  panel(b, shell, { w: shellW, bev: [.009, .008], steps: 2, m: M.shell, crown: .012, h: .0125 });
  // brązowy zadupek pod siedzeniem
  const tailP = [[146, 270, 1], [158, 257, 1], [200, 259], [262, 265], [330, 272], [385, 279], [402, 276, 1], [400, 340], [374, 368, 1], [353, 367], [334, 363, 1], [290, 336], [250, 311], [231, 299], [208, 289], [180, 279]];
  panel(b, tailP, { w: (x, y) => shellW(x, y) - .0055, bev: [.007, .007], m: M.bronze2, h: .016 });
  // żółto-szary pasek i napis na boczku
  for (const s of [-1, 1]) { const X = (x, y) => shellW(x, y) + .0008; tube(b, smooth([[392, 291], [385, 289], [300, 288], [287, 292], [287, 300], [304, 313]], 2, false).map(q => p3(q[0], q[1], s * X(...q))), .0011, M.badge, 40, 4, 1); text(b, 'SVARTPILEN', s < 0 ? 306 : 350, 291.5, 4.4, 0, X, s, M.badge, .7, 3.2); rod(b, p3(379, 351, s * .1), p3(379, 351, s * (shellW(379, 351) + .003)), .0155, .0155, M.dark, 6); rod(b, p3(379, 351, s * .1), p3(379, 351, s * (shellW(379, 351) + .0045)), .007, .007, M.black, 6); }
  // plakietka 401
  panel(b, [[508, 228], [574, 230], [589, 232], [589, 249], [574, 249], [508, 246], [496, 245], [496, 228]], { w: (x, y) => shellW(x, 224) * .4 + shellW(x, 285) * .6 + .0015, inner: .1, bev: [.0025, .002], m: M.black, h: .03 });
  for (const s of [-1, 1]) text(b, '401', s < 0 ? 521 : 577, 233, 11.5, 0, (x, y) => shellW(x, 224) * .4 + shellW(x, 285) * .6 + .003, s, M.badge, .85, 4, 2.45);
  // siedzenie: kanapa kierowcy, stopień i poduszka pasażera
  const seatP = [[155, 256, 1], [155, 246], [160, 237], [171, 232], [215, 231], [262, 231, 1], [273, 231], [284, 238], [299, 248], [318, 253], [345, 255], [366, 253], [383, 245], [402, 231], [422, 220], [447, 212, 1], [436, 235], [410, 263], [397, 275], [384, 278], [330, 271], [262, 264], [200, 258]];
  const seatW = (x, y) => mixf(.070, .113, g(x, 150, 285)) - .043 * g(x, 335, 440) + .006 * g(y, 236, 262);
  panel(b, seatP, { w: seatW, bev: [.0135, .020], steps: 3, m: (x, y) => abs(x - 264) < 1.1 ? M.dark : M.seat, crown: .006, h: .014 });
  for (const s of [-1, 1]) {
    tube(b, [[157, 243], [205, 243], [216, 245], [226, 252], [239, 263]].map(q => p3(q[0], q[1], s * (seatW(...q) + .0006))), .0013, M.yellow, 24, 4, 1);
    panel(b, [[168, 259, 1], [173, 249, 1], [203, 250, 1], [209, 260, 1]], { w: (x, y) => seatW(x, y) + .004, inner: .05, bev: [.004, .003], m: M.badge, it: 0, h: .05, side: s });
  }
  for (const x of [172, 188, 204, 220, 236, 250]) rod(b, p3(x, 230.4, -.055), p3(x, 230.4, .055), .0016, .0016, M.black, 4, .8); // przeszycia
  // tylna krawędź: lampa LED w zadupku
  panel(b, [[150, 272, 1], [160, 262, 1], [178, 264, 1], [205, 284, 1], [190, 291, 1], [165, 284, 1]], { w: .046, m: M.black, it: 0, bev: [.006, .006], h: .05 });
  bx(b, 0, py(268), pz(151) - .003, .058, .0105, .007, M.black, .25); bx(b, 0, py(268), pz(151) - .008, .052, .0055, .005, M.tail, .25);
  // bagażnik na baku: ostra płyta z wycięciem
  { const rk = (x, y) => .082 - .012 * g(x, 545, 590); panel(b, [[441, 206, 1], [447, 202, 1], [578, 203, 1], [587, 206, 1], [585, 212, 1], [548, 210, 1], [470, 209, 1], [445, 212, 1]], { w: rk, inner: .05, m: M.black, it: 0, bev: [.004, .003], h: .04 });
    for (const x of [447, 480, 514, 548, 580]) bx(b, 0, py(206.5), pz(x), .055, .0045, .010, M.black, .02); for (const [x, y] of [[470, 215], [550, 217]]) for (const s of [-1, 1]) bx(b, s * .055, py(y), pz(x), .012, .014, .02, M.dark, -.3); }
  // brązowa owiewka główki ramy
  panel(b, [[583, 213, 1], [603, 211, 1], [611, 222], [618, 240], [617, 249, 1], [612, 255, 1], [603, 236], [594, 224]], { w: (x, y) => .098 - .03 * g(y, 235, 210), bev: [.006, .006], m: M.bronze2, it: 1, crown: .008 });
  // boczne osłony chłodnicy i sama chłodnica
  panel(b, [[580, 302, 1], [604, 299, 1], [617, 312, 1], [612, 335, 1], [585, 347, 1]], { w: .118, inner: .06, m: M.shell, it: 0, bev: [.009, .008], h: .03 });
  panel(b, [[624, 344, 1], [643, 349, 1], [640, 362, 1], [617, 421, 1], [600, 414, 1], [600, 400, 1]], { w: .135, inner: .118, m: M.black, it: 0, bev: [.006, .005], h: .03 });
  { const A = [630, 352], B = [610, 412], n = 26; for (let i = 0; i <= n; i++) { const t = i / n, x = mixf(A[0], B[0], t), y = mixf(A[1], B[1], t); bx(b, 0, py(y), pz(x) + .004, .118, .0012, .017, M.alu, -.32, 0, 0, .8); } bx(b, 0, py(382), pz(618), .117, .072, .009, M.dark, .32); }
  for (const s of [-1, 1]) { const c = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.2832, u = Math.cos(a) * 5, v = Math.sin(a) * 5 + (Math.sin(a) >= 0 ? 19 : -19), k = .37; c.push(p3(616.5 + u * Math.cos(k) - v * Math.sin(k), 386 + u * Math.sin(k) + v * Math.cos(k), s * .1362)); } tube(b, c, .0021, M.yellow, 80, 5, 1); }

  // ---- rama kratownicowa: rury ze zdjęcia ----
  for (const s of [-1, 1]) {
    const R = (a, c, r = .0125, m = M.frame) => rod(b, p3(a[0], a[1], s * a[2]), p3(c[0], c[1], s * c[2]), r, r, m, 9, .9);
    R([640, 248, .03], [606, 282, .098], .0165); R([606, 282, .098], [448, 378, .118], .0165); R([448, 378, .118], [418, 336, .1], .0115); R([636, 268, .03], [612, 334, .1], .0125); R([612, 334, .1], [570, 366, .122]); R([570, 366, .122], [508, 405, .124]); R([508, 405, .124], [450, 418, .122]);
    R([427, 334, .1], [562, 299, .112], .0085); R([578, 300, .105], [580, 358, .118], .0105); R([487, 360, .118], [572, 362, .122], .0095); R([475, 366, .12], [505, 404, .124], .0095); R([448, 378, .118], [450, 418, .122], .013); R([418, 336, .1], [370, 366, .085], .011); R([448, 378, .11], [350, 340, .075], .0095);
    // płyty węzłowe i mocowanie silnika
    panel(b, [[432, 372, 1], [454, 372, 1], [456, 395, 1], [438, 418, 1], [432, 446, 1], [414, 452, 1], [410, 432, 1], [424, 404, 1]], { w: .128, inner: .112, m: M.frame, it: 0, bev: [.004, .004], side: s, h: .05 });
    panel(b, [[552, 390, 1], [588, 366, 1], [591, 384, 1], [578, 410, 1], [574, 446, 1], [562, 450, 1], [562, 410, 1]], { w: .132, inner: .118, m: M.frame, it: 0, bev: [.004, .004], side: s, h: .05 });
    for (const [x, y] of [[559, 391], [586, 373], [569, 443], [443, 384], [444, 410], [420, 440]]) rod(b, p3(x, y, s * .12), p3(x, y, s * .1365), .0065, .0055, M.steel, 6, 1);
    // podnóżek z osłoną pięty
    panel(b, [[300, 437, 1], [313, 433, 1], [331, 444, 1], [351, 467, 1], [420, 463, 1], [431, 447, 1], [439, 456, 1], [441, 484, 1], [431, 495, 1], [352, 491, 1], [341, 480, 1], [318, 470, 1]], { w: .134, inner: .118, m: M.black, it: 0, bev: [.006, .005], side: s, h: .05 });
    for (const [x, y, r] of [[429, 460, .0105], [420, 494, .008], [434, 490, .008], [413, 505, .007], [350, 485, .009]]) rod(b, p3(x, y, s * .13), p3(x, y, s * .142), r, r * .85, M.steel, 10, 1);
    rod(b, p3(374, 478, s * .13), p3(374, 478, s * .225), .0095, .0105, M.steel, 8, 1); bx(b, s * .19, py(475), pz(374), .036, .0055, .018, M.dark); for (let i = 0; i < 5; i++) bx(b, s * (.162 + i * .014), py(473), pz(374), .0025, .005, .017, M.steel);
    rod(b, p3(430, 497, s * .14), p3(478, 512, s * .15), .006, .005, M.dark, 6); rod(b, p3(478, 512, s * .14), p3(478, 512, s * .2), .0065, .0065, M.steel, 7);
    // wahacz: odlew z zastrzałem
    const sw = (x, y) => mixf(.122, .098, g(x, 210, 400)); panel(b, [[418, 452, 1], [424, 478, 1], [345, 482, 1], [262, 492], [205, 502], [175, 500], [170, 484], [182, 474], [262, 462], [330, 450, 1]], { w: sw, inner: .084, m: M.black, it: 1, bev: [.006, .005], side: s, h: .03 });
    panel(b, [[402, 418, 1], [412, 432, 1], [330, 450, 1], [240, 470, 1], [226, 466, 1], [320, 430, 1]], { w: x => sw(x) - .006, inner: .086, m: M.black, it: 0, bev: [.005, .004], side: s, h: .05 });
    rod(b, p3(184, 487, s * .1), p3(184, 487, s * .137), .019, .017, M.steel, 6, 1); rod(b, p3(184, 487, s * .1), p3(184, 487, s * .142), .009, .009, M.dark, 10, 1);
  }
  rod(b, p3(644, 205, 0), p3(662, 252, 0), .031, .031, M.frame, 14);

  // ---- silnik: graniaste odlewy, okrągłe pokrywy ----
  panel(b, [[402, 462, 1], [440, 432, 1], [500, 424, 1], [566, 430, 1], [588, 470, 1], [592, 505, 1], [560, 534, 1], [440, 534, 1], [402, 512, 1]], { w: (x, y) => .118 - .02 * g(x, 545, 590) - .02 * g(x, 440, 405), m: M.dark, it: 0, bev: [.012, .010], h: .02 });
  panel(b, [[507, 408, 1], [562, 402, 1], [570, 436, 1], [512, 440, 1]], { w: .086, m: M.dark, it: 0, bev: [.004, .004], h: .05 });
  for (let i = 0; i < 5; i++) panel(b, [[504 + i, 410 + i * 5.4, 1], [565 + i * 1.2, 403.5 + i * 5.4, 1], [565.4 + i * 1.2, 405.8 + i * 5.4, 1], [504.4 + i, 412.3 + i * 5.4, 1]], { w: .1, m: M.alu2, it: 0, bev: [.001, .001], h: .1 });
  panel(b, [[508, 356, 1], [520, 348, 1], [566, 350, 1], [578, 366, 1], [566, 402, 1], [506, 408, 1]], { w: .09, m: (x, y) => y < 370 ? M.bronze2 : M.dark, it: 0, bev: [.01, .008], h: .02 });
  panel(b, [[452, 385, 1], [500, 372, 1], [506, 402, 1], [462, 418, 1]], { w: .06, m: M.dark, it: 1, bev: [.006, .006], h: .05 }); // przepustnica
  for (const s of [-1, 1]) {
    const cx = s < 0 ? 485 : 500, cy = 479, out = s < 0 ? .150 : .140, Rr = s < 0 ? .081 : .071, C = (r, x0, x1, m, n = 36, r2 = r) => rod(b, p3(cx, cy, s * x0), p3(cx, cy, s * x1), r, r2, m, n, 1);
    panel(b, s < 0 ? [[449, 462, 1], [455, 444, 1], [474, 436, 1], [522, 439, 1], [539, 462, 1], [540, 480, 1], [527, 505, 1], [511, 531, 1], [480, 531, 1], [450, 521, 1], [446, 492, 1]] : [[462, 452, 1], [490, 440, 1], [528, 446, 1], [540, 474, 1], [530, 506, 1], [500, 524, 1], [466, 510, 1]], { w: out - .013, inner: .1, m: M.bronze, it: 0, bev: [.006, .006], side: s, h: .05 });
    C(Rr, .1, out + .004, M.bronze); C(Rr, out + .004, out + .013, M.bronze, 36, Rr - .009); C(Rr * .62, out + .012, out + .0145, M.bronze2); C(Rr * .52, out + .0145, out + .0155, M.bronze);
    if (s < 0) { text(b, 'H', cx - 5.5, cy - 10, 20, 0, () => out + .0163, s, M.badge2, .62); tube(b, smooth([[471, 465], [499, 465], [499, 493], [471, 493]], 2).concat([[474.5, 465]]).map(q => p3(q[0], q[1], s * (out + .0157))), .0016, M.badge2, 40, 4, 1); for (const k of [-7, 0, 7]) bx(b, s * (out + .016), py(462.5 - (k ? 0 : 1.5)), pz(cx + k), .001, .0055, .004, M.badge2); }
    const BL = s < 0 ? [[450, 462], [457, 443], [482, 434], [524, 438], [540, 474], [529, 502], [512, 529], [486, 533], [461, 526], [447, 494]] : [[462, 452], [490, 440], [528, 446], [540, 474], [530, 506], [500, 524], [466, 510]]; for (const [x, y] of BL) { rod(b, p3(x, y, s * .11), p3(x, y, s * (out - .008)), .0095, .0085, M.bronze, 8, 1); rod(b, p3(x, y, s * (out - .009)), p3(x, y, s * (out - .003)), .0052, .0045, M.steel, 6, 1); }
    if (s < 0) { for (const [x, y] of [[492, 520], [504, 517], [515, 511]]) rod(b, p3(x, y, s * (out - .01)), p3(x + 5, y - 14, s * (out - .01)), .003, .003, M.bronze2, 5, 1); rod(b, p3(462, 504, -.12), p3(462, 504, -.146), .013, .012, M.dark, 14, 1); rod(b, p3(534, 461, -.12), p3(534, 461, -.150), .015, .014, M.dark, 8, 1); rod(b, p3(537, 523, -.09), p3(537, 523, -.12), .024, .022, M.dark, 20, 1); }
  }
  panel(b, [[446, 330, 1], [500, 312, 1], [566, 298, 1], [574, 352, 1], [508, 352, 1], [470, 372, 1], [446, 366, 1]], { w: x => .066 - .012 * g(x, 520, 570), m: M.black, it: 0, bev: [.012, .010], h: .03 });
  for (const s of [-1, 1]) { tube(b, [p3(436, 352, s * .06), p3(480, 330, s * .078), p3(520, 318, s * .075), p3(566, 306, s * .07), p3(612, 296, s * .05)], .0042, M.rubber, 20, 5); tube(b, [p3(470, 410, s * .1), p3(482, 380, s * .09), p3(500, 344, s * .078), p3(540, 330, s * .07)], .0035, M.rubber, 16, 5); bx(b, s * .07, py(330), pz(486), .006, .012, .02, M.dark, .3); rod(b, p3(526, 372, s * .088), p3(526, 372, s * .1), .022, .019, M.alu2, 16); }
  // zębatka i łańcuch po lewej
  panel(b, [[405, 462, 1], [440, 455, 1], [452, 480, 1], [440, 512, 1], [408, 506, 1]], { w: .134, inner: .1, m: M.black, it: 0, bev: [.007, .006], side: 1, h: .05 });
  for (const s of [1, -1]) { const A = p3(420, 484 - s * 13, .108), B = p3(184, 481 - s * 41, .108); rod(b, A, B, .0078, .0078, M.dark, 6, .8); } panel(b, [[205, 444, 1], [215, 434, 1], [400, 463, 1], [398, 471, 1]], { w: .118, inner: .1, m: M.black, it: 0, bev: [.004, .003], side: 1, h: .08 });
  // płyta pod silnikiem
  panel(b, [[432, 547, 1], [452, 524, 1], [540, 522, 1], [596, 499, 1], [604, 524, 1], [579, 546, 1]], { w: x => .112 - .03 * g(x, 550, 604), m: M.black, it: 0, bev: [.008, .008], h: .03 }); for (const s of [-1, 1]) for (const [x, y] of [[448, 541], [501, 542], [544, 539], [567, 533], [584, 520]]) rod(b, p3(x, y, s * .09), p3(x, y, s * .115), .0055, .005, M.steel, 6, 1);

  // ---- układ wydechowy po prawej ----
  tube(b, [p3(566, 392, -.02), p3(594, 398, -.03), p3(606, 430, -.05), p3(604, 480, -.06), p3(588, 515, -.05), p3(560, 528, -.03)], .021, M.heat, 34, 12, 1);
  panel(b, [[330, 508], [342, 497], [368, 494, 1], [402, 505, 1], [410, 532, 1], [388, 541, 1], [350, 536, 1]], { w: .118, m: M.dark, it: 1, bev: [.014, .012], steps: 2, h: .03 });
  tube(b, [p3(372, 518, -.10), p3(352, 517, -.122), p3(332, 512, -.142), p3(312, 503, -.155)], .023, M.steel, 20, 14, 1); for (const x of [349, 356]) rod(b, p3(x, 517, -.112), p3(x + 3, 517.5, -.114), .0265, .0265, M.steel, 18, 1);
  { const exo = [[168, 393, 1], [201, 396, 1], [213, 409, 1], [232, 427, 1], [287, 457, 1], [326, 498, 1], [312, 523, 1], [256, 508, 1], [232, 486, 1], [170, 441, 1], [159, 434, 1], [158, 414, 1]], xw = (x, y) => .213 - .038 * g(x, 235, 325) - .006 * g(x, 185, 158) - .012 * g(abs((y - 418) - (x - 180) * .52), 14, 40);
    panel(b, exo, { w: xw, inner: .128, m: (x, y) => M.black, it: 0, bev: [.018, .016], side: -1, h: .02 });
    tube(b, [[199, 397.5], [187, 416], [172, 440]].map(([x, y]) => p3(x, y, -(xw(x, y) - (y < 400 || y > 435 ? .008 : -.0008)))), .0022, M.dark, 10, 5, .6);
    rod(b, p3(172, 404, -.17), p3(164, 398, -.17), .029, .029, M.dark, 18, .5); rod(b, p3(165, 399, -.17), p3(161.5, 396.5, -.17), .031, .031, M.steel, 18, 1); rod(b, p3(162.5, 397.2, -.17), p3(161, 396, -.17), .026, .026, M.rubber, 18, .15);
    text(b, 'HUSQVARNA', 226, 452, 7.5, .62, (x, y) => xw(x, y) + .0008, -1, M.badge, .62, 3); tube(b, smooth([[232, 485], [238, 480], [262, 493], [271, 488], [268, 477], [252, 468]], 2, false).map(q => p3(q[0], q[1], -(xw(...q) + .0006))), .0011, M.badge2, 30, 4, 1);
    bx(b, -.128, py(424), pz(262), .012, .03, .012, M.dark, .5); }
  // ---- amortyzator: biała sprężyna ----
  { const A = [366, 356], B = [334, 434], pt = (t, r, a) => { const dx = B[0] - A[0], dy = B[1] - A[1], l = len(dx, dy), nx = -dy / l, ny = dx / l; return p3(A[0] + dx * t + nx * Math.cos(a) * r, A[1] + dy * t + ny * Math.cos(a) * r, -.045 + Math.sin(a) * r / 430); }; const c = []; for (let i = 0; i <= 90; i++) c.push(pt(.12 + .66 * i / 90, 16, i / 90 * 6 * 6.2832)); tube(b, c, .0062, M.white, 190, 7, 1); const S = (a, c2, r, m) => rod(b, pt(a, 0, 0), pt(c2, 0, 0), r, r, m, 16, .9); S(0, 1.08, .015, M.dark); S(.06, .12, .041, M.white); S(.78, .84, .041, M.white); S(.84, .92, .03, M.amber2); S(.92, .97, .034, M.dark); }
  // ---- błotnik na wahaczu, uchwyt tablicy, kierunkowskazy ----
  panel(b, [[262, 367, 1], [274, 374], [294, 396], [308, 420], [313, 442, 1], [301, 446, 1], [290, 424], [276, 397], [258, 376, 1]], { w: .062, m: M.black, it: 1, bev: [.008, .008], crown: .006 });
  const fend = [[116, 357, 1], [114, 372], [96, 392], [76, 424], [62, 452], [56, 470], [38, 481, 1], [36, 466], [44, 434], [66, 396], [92, 368], [108, 358]];
  panel(b, fend, { w: x => .082 - .018 * g(x, 60, 34), m: M.black, it: 2, bev: [.010, .012], crown: .004, h: .02 });
  panel(b, [[36, 366, 1], [92, 367, 1], [78, 388, 1], [57, 428, 1], [28, 441, 1], [33, 419, 1], [50, 397, 1], [51, 374, 1]], { w: .034, m: M.black, it: 0, bev: [.004, .004], h: .05 });
  for (const s of [-1, 1]) { tube(b, [p3(184, 474, s * .128), p3(150, 420, s * .13), p3(112, 384, s * .105), p3(92, 380, s * .06)], .0085, M.dark, 18, 7); rod(b, p3(52, 384, s * .03), p3(50, 384, s * .105), .0055, .0045, M.dark, 6); bx(b, s * .122, py(384), pz(49), .021, .010, .011, M.black); bx(b, s * .123, py(384), pz(44), .018, .0075, .003, M.amber); }
  bx(b, 0, py(406), pz(35), .078, .058, .0025, M.plate, .36); bx(b, 0, py(406), pz(35) + .003, .083, .063, .0015, M.dark, .36); bx(b, 0, py(368), pz(40), .03, .006, .012, M.dark);
  { const q = new Buf(PAINT); text(q, 'NA 401', 0, 0, 20, 0, () => 0, -1, M.dark, .75, 3.6); const P = q.d.position, z0 = pz(0), y0 = py(10); let hi = 0; for (let i = 2; i < P.length; i += 3) hi = mx(hi, P[i] - z0); const M4 = T(0, py(406), pz(35), .36), v = new V3(), i0 = b.n; for (let i = 0; i < q.n; i++) { v.set(-(P[i * 3 + 2] - z0 - hi / 2) * .6, (P[i * 3 + 1] - y0) * .95, -.0036).applyMatrix4(M4); b.v({ position: [v.x, v.y, v.z], normal: [0, .35, -.94], uv: [0, 0], aCol: M.dark[0], aMat: M.dark[1], aAO: 1 }); } const k0 = b.idx.length; b.idx.push(...q.idx.map(i => i + i0)); wind(b, k0); }

  // ---- zespół skrętny ----
  for (const s of [-1, 1]) {
    const X = s * .099, fk = (y, dx = 0) => { const t = (y - 205) / 275; return p3(641 + t * 123 + dx, y, X); }, F = (y0, y1, r, m, n = 18, r1 = r) => rod(f, fk(y0), fk(y1), r, r1, m, n, 1);
    F(200, 372, .0275, M.fork); F(372, 380, .0295, M.steel); F(380, 392, .0265, M.steel); F(392, 398, .0285, M.red); F(398, 463, .0215, M.chrome); F(458, 480, .0275, M.dark); F(480, 500, .024, M.dark, 18, .018); F(197, 201, .0245, M.steel);
    bx(f, X - s * .002, py(496), pz(769), .017, .022, .022, M.dark, .42); rod(f, p3(770, 497, s * .08), p3(770, 497, s * .124), .013, .012, M.steel, 6, 1);
    panel(f, [[702, 384, 1], [709, 381, 1], [742, 466, 1], [741, 478, 1], [735, 474, 1]], { w: .112, inner: .088, m: M.black, it: 0, bev: [.003, .003], side: s, h: .05 }); panel(f, [[738, 376, 1], [745, 380, 1], [782, 463, 1], [775, 470, 1], [764, 452, 1]], { w: .112, inner: .088, m: M.black, it: 0, bev: [.003, .003], side: s, h: .05 });
    panel(f, [[694, 334, 1], [704, 330, 1], [719, 364, 1], [709, 369, 1]], { w: .1305, inner: .12, m: M.reflex, it: 0, bev: [.002, .002], side: s, h: .05 });
    // kierownica, manetki, dźwignie, lusterka
    tube(f, [p3(626, 186, s * .03), p3(624, 183, s * .10), p3(612, 164, s * .19), p3(600, 160, s * .27), p3(578, 160, s * .395)], .0112, M.dark, 22, 10, 1); rod(f, p3(598, 160, s * .28), p3(578, 160, s * .395), .0172, .0165, M.rubber, 14, 1); for (let i = 0; i < 7; i++) { const t = i / 6.5, a = p3(mixf(596, 580, t), 160, s * mixf(.29, .385, t)), c = p3(mixf(596, 580, t) - .7, 160, s * (mixf(.29, .385, t) + .005)); rod(f, a, c, .0182, .0182, M.rubber, 12, 1); } rod(f, p3(578, 160, s * .395), p3(575.5, 160, s * .409), .0172, .015, M.steel, 14, 1);
    bx(f, s * .262, py(163), pz(603), .019, .022, .024, M.black, 0, s * .4); rod(f, p3(601, 160, s * .273), p3(600, 160, s * .281), .025, .025, M.dark, 16); tube(f, [p3(613, 163, s * .245), p3(620, 166, s * .29), p3(612, 167, s * .392)], .0055, M.dark, 12, 6, 1); bx(f, s * .225, py(155), pz(618), .022, .012, .017, M.black, 0, s * .3);
    tube(f, [p3(606, 150, s * .245), p3(603, 125, s * .262), p3(598, 92, s * .30)], .0052, M.dark, 12, 7, 1);
    { const c = T(s * .318, py(67), pz(596), -.1, s * -.1, s * -.1), sh = [[-.040, -.052], [.030, -.056], [.050, -.018], [.048, .040], [.026, .058], [-.030, .052], [-.050, .016]].map(q => [q[0] * s, q[1]]); const S = smooth(sh, 2), v2 = S.map(q => new THREE.Vector2(q[0], q[1])), gs = new THREE.ShapeGeometry(new THREE.Shape(v2)); addGeo(f, gs, M.visor, c.clone().multiply(T(0, 0, -.0035, 0, Math.PI, 0, [-1, 1, 1])), 1); const eg = new THREE.ExtrudeGeometry(new THREE.Shape(v2), { depth: .006, bevelEnabled: true, bevelThickness: .013, bevelSize: -.018, bevelOffset: .004, bevelSegments: 3 }); addGeo(f, eg, M.black, c.clone().multiply(T(0, 0, .010))); }
    rod(f, p3(626, 200, s * .045), p3(626, 184, s * .045), .013, .012, M.dark, 10); bx(f, s * .045, py(184), pz(626), .014, .012, .016, M.dark);
    // uchwyt reflektora i przednie kierunkowskazy
    panel(f, [[664, 214, 1], [676, 207, 1], [692, 212, 1], [696, 246, 1], [690, 288, 1], [680, 290, 1], [676, 250, 1]], { w: .072, inner: .06, m: M.dark, it: 0, bev: [.003, .003], side: s, h: .05 }); rod(f, p3(686, 262, s * .06), p3(686, 262, s * .084), .009, .008, M.steel, 8, 1);
    tube(f, [p3(672, 236, s * .08), p3(690, 246, s * .12), p3(700, 249, s * .145)], .0055, M.dark, 8, 6); bx(f, s * .155, py(249), pz(702), .020, .010, .011, M.black); bx(f, s * .156, py(249), pz(707), .017, .0075, .003, M.amber);
  }
  panel(f, [[622, 208, 1], [652, 196, 1], [662, 208, 1], [630, 222, 1]], { w: .124, m: M.dark, it: 0, bev: [.006, .006], h: .06 }); panel(f, [[672, 300, 1], [699, 291, 1], [707, 304, 1], [679, 316, 1]], { w: .126, m: M.dark, it: 0, bev: [.006, .006], h: .06 });
  // reflektor: płaska misa z ostrym rantem
  { const L = T(0, py(258), pz(704), -.05), cyl = (r0, r1, z0, z1, m, n = 44) => { const G0 = new THREE.CylinderGeometry(r1, r0, z1 - z0, n, 1); addGeo(f, G0, m, L.clone().multiply(T(0, 0, (z0 + z1) / 2, Math.PI / 2)), 1); }, q = (ge, m, z = 0) => addGeo(f, ge, m, L.clone().multiply(T(0, 0, z)), 1);
    cyl(.052, .082, -.058, -.020, M.black); cyl(.082, .0965, -.020, -.006, M.black); cyl(.0985, .0985, -.006, .020, M.black); cyl(.0985, .094, .020, .026, M.dark);
    q(new THREE.CircleGeometry(.092, 44), M.glass, .0265); q(new THREE.RingGeometry(.074, .084, 48), M.ring, .0275); q(new THREE.CircleGeometry(.026, 24), M.led, .0275); q(new THREE.RingGeometry(.030, .034, 32), M.steel, .0275); for (const s of [-1, 1]) q(new THREE.PlaneGeometry(.040, .005), M.steel, .0276); }
  // okrągły zegar
  { const L = T(0, py(191), pz(683), -1.14), c = (r0, r1, z0, z1, m) => addGeo(f, new THREE.CylinderGeometry(r1, r0, z1 - z0, 36), m, L.clone().multiply(T(0, 0, -(z0 + z1) / 2, Math.PI / 2)), 1); c(.050, .040, .004, .026, M.black); c(.056, .056, -.010, .004, M.black); addGeo(f, new THREE.CircleGeometry(.050, 36), M.glass, L.clone().multiply(T(0, 0, .0105)), 1); addGeo(f, new THREE.PlaneGeometry(.062, .040), M.lcd, L.clone().multiply(T(0, .002, .0112)), 1); }
  bx(f, 0, py(212), pz(668), .02, .02, .03, M.dark);
  // przedni błotnik: wysoki, z ostrym dziobem
  panel(f, [[814, 364, 1], [790, 357], [760, 354], [733, 357], [704, 368], [674, 392], [650, 420], [637, 442, 1], [655, 444, 1], [672, 420], [700, 391], [735, 374], [762, 369], [790, 370], [811, 373, 1]], { w: x => .070 - .022 * g(x, 760, 814) - .012 * g(x, 690, 640), m: M.black, it: 2, bev: [.012, .009], crown: .006, h: .02 });
  for (const s of [-1, 1]) panel(f, [[702, 378, 1], [742, 366, 1], [752, 384, 1], [716, 396, 1]], { w: .092, inner: .062, m: M.black, it: 0, bev: [.004, .004], side: s, h: .05 });
  // zacisk i przewody
  panel(f, [[694, 462, 1], [704, 452, 1], [714, 466, 1], [712, 484, 1], [686, 492, 1], [684, 474, 1]], { w: .112, inner: .066, m: M.dark, it: 0, bev: [.006, .006], side: 1, h: .05 }); tube(f, [p3(700, 460, .1), p3(676, 400, .1), p3(680, 330, .07), p3(660, 270, .06), p3(640, 200, .1), p3(618, 160, .2)], .0035, M.rubber, 30, 6);
  tube(f, [p3(616, 160, -.2), p3(650, 190, -.1), p3(662, 240, -.06), p3(640, 300, -.05)], .0035, M.rubber, 20, 6);
  }
  bakeAO([b, f], [b, f]); mesh(b.geo(), body); mesh(f.geo(), steerIn);
  const fw = new THREE.Group(); fw.position.set(0, FR, FZ); steerIn.add(fw); const fwm = mesh(sport ? sportWheel(FR, .122, .216, .165, false) : wheel(FR, .112, .222, .157, false), fw);
  const rw = new THREE.Group(); rw.position.set(0, RR, RZ); lean.add(rw); const rwm = mesh(sport ? sportWheel(RR, .196, .216, .122, true) : wheel(RR, .15, .222, .113, true), rw);

  // boczna podstawka: widać ją tylko na ekranie wyboru
  const kb = new Buf(PAINT); rod(kb, [.105, .33, -.12], [.232, .030, -.05], .0105, .0095, M.dark, 10, 1); rod(kb, [.232, .032, -.05], [.262, .026, -.035], .017, .014, M.dark, 8, 1); const stand = mesh(kb.geo(), lean); stand.visible = false;
  const own = new THREE.Group(), OM = new THREE.Matrix4(), OY = new THREE.Matrix4(); own.matrixAutoUpdate = false; body.add(own); // własny układ postaci: w siodle zgodny z nadwoziem, przy motocyklu stoi na ziemi
  const drv = buildRider({ mesh: (g, p) => { const m = new THREE.Mesh(g, skin); p.add(m); return m; }, flesh: flesh || { mat: skin }, body: own, frame: body, steerIn, PIV, girl: sport ? look : 0 });
  const Q = new THREE.Quaternion();

  function update(p, dt, t) {
    root.position.set(p.x, p.y, p.z); root.rotation.set(0, p.yaw, 0); lean.rotation.set(-p.slopePitch, 0, -p.lean);
    // przechył wokół punktu styku opony z asfaltem
    const wR = .045 * Math.sin(p.lean); lean.position.set(-wR, 0, 0);
    // gaz: obrót wokół tylnej osi i lekkie przednie koło; hamulec: ugięty widelec
    const th = -p.pitch, sT = Math.sin(th), cT = Math.cos(th), pz0 = p.pitch > 0 ? RZ : 0, py0 = p.pitch > 0 ? RR : 0; body.rotation.set(th, 0, 0);
    body.position.set(0, p.susp + py0 - (py0 * cT - pz0 * sT), pz0 - (py0 * sT + pz0 * cT) + (p.hic || 0) * .020); const lift = p.pitch > 0 ? Math.min(.025, (FZ - RZ) * p.pitch) : FZ * p.pitch;
    Q.setFromAxisAngle(ax, p.delta * 1.05 + drv.micro(p, t)); steer.quaternion.copy(Q);
    fw.position.y = FR - p.susp * .9 - lift; fwm.rotation.x = p.wheelF; rwm.rotation.x = p.wheelR;
    stand.visible = !!p.show; if (p.show) { lean.updateMatrix(); body.updateMatrix(); const [x, z, a] = p.show.at; OM.multiplyMatrices(lean.matrix, body.matrix).invert().multiply(OY.makeRotationY(a).setPosition(x, 0, z)); own.matrix.copy(OM); } else own.matrix.identity(); own.matrixWorldNeedsUpdate = true;
    drv.update(p, dt, t, Q);
  }
  root.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
  const headL = new THREE.Object3D(); if (sport) { headL.position.set(0, .74, 1.0); body.add(headL); } else { headL.position.set(0, .823, .56); steerIn.add(headL); } const tailL = new THREE.Object3D(); tailL.position.set(0, sport ? 1.0 : .80, sport ? -.84 : -.79); body.add(tailL); const contact = new THREE.Object3D(); contact.position.set(0, .03, RZ); lean.add(contact);
  const riderParts = drv.parts;
  const lamp = (sport ? lampPani() : [[[-.052, py(268), pz(151) - .012], [.052, py(268), pz(151) - .012]]]).map(l => new THREE.CatmullRomCurve3(l.map(q => new V3(...q))).getPoints(6)); // linie świecących listew
  return { root, update, headL, tailL, lamp, contact, steerIn, riderParts, frame: body, wheels: [fwm, rwm], rag: drv.rag };
}
