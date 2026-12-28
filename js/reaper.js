// Żniwiarz: powyżej 120 km/h wyjeżdża zza pleców na kościanym chopperze, zrównuje się i próbuje wywrócić kosą albo barkiem.
import * as THREE from 'three';
import { Buf } from './city.js';
import { PAINT, M, addGeo, T, tube, rod, revolve, sdfMesh, smin, smax, ell, caps, rbox } from './bike.js';
import { wrapPi } from './physics.js';
import { ghostMaterial } from './materials.js';

const V3 = THREE.Vector3, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
const PAL = {
  chrome: [[.62, .63, .65], [1, .13, 0, 0]], gun: [[.30, .31, .325], [1, .27, 0, 0]], iron: [[.12, .125, .13], [1, .38, 0, 0]], pit: [[.012, .012, .013], [.3, .7, 0, 0]],
  tank: [[.030, .075, .066], [.85, .2, 0, 3]], eye: [[.55, 1, .72], [0, .2, 7, 6]], tail: [[1, .03, .015], [0, .3, 4, 6]],
  robe: [[.0105, .0105, .0125], [.7, .9, 0, 2]], void: [[.0002, .0002, .0002], [1, 1, 0, 11]], bone: [[.66, .62, .52], [0, .55, 0, 0]], wood: [[.045, .032, .024], [0, .55, 0, 0]], blade: [[.36, .365, .38], [1, .3, 0, 0]], edge: [[.75, .78, .82], [1, .16, .4, 0]],
};

// siatka z parametryzacji: normalne i kolejność wierzchołków zawsze zgodne
function grid(b, nu, nv, fn, m, ao = .9) {
  const P = [], w = nu + 1; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(new V3(...fn(i / nu, j / nv)));
  const i0 = b.n, du = new V3(), dv = new V3(), at = (i, j) => P[clamp(j, 0, nv) * w + clamp(i, 0, nu)];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    let jj = j; du.subVectors(at(i + 1, jj), at(i - 1, jj)); if (du.lengthSq() < 1e-10) { jj = j < nv / 2 ? j + 1 : j - 1; du.subVectors(at(i + 1, jj), at(i - 1, jj)); }
    dv.subVectors(at(i, j + 1), at(i, j - 1)); const n = du.cross(dv).normalize(), p = at(i, j); if (n.lengthSq() < .5) n.set(0, 1, 0);
    b.v({ position: [p.x, p.y, p.z], normal: [n.x, n.y, n.z], uv: [i / nu, j / nv], aCol: m[0], aMat: m[1], aAO: typeof ao === 'function' ? ao(p) : ao });
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = i0 + j * w + i; b.quad(a, a + 1, a + w + 1, a + w); }
}
const ball = (b, x, y, z, r, m, ao = .85, s = 8) => addGeo(b, new THREE.SphereGeometry(1, s, Math.max(4, s * .7 | 0)), m, T(x, y, z, 0, 0, 0, typeof r === 'number' ? r : r), ao);
const spike = (b, a, c, r, m = PAL.gun, seg = 6) => rod(b, a, c, r, .0015, m, seg, .85);

// czaszka: przód w +z, wysokość ok. 0,2 m
function skullF(x, y, z) {
  const X = Math.abs(x); let d = ell(x, y - .012, z + .022, .083, .080, .104); d = smin(d, rbox(X - .012, y + .072, z - .040, .036, .040, .040, .022), .05); d = smin(d, ell(X - .052, y + .034, z - .045, .026, .018, .034), .03);
  d = smax(d, -ell(X - .036, y + .010, z - .088, .027, .023, .045), .012); d = smax(d, -ell(x, y + .045, z - .098, .011, .018, .03), .008); return d;
}
const skullM = (light, pit) => (x, y, z) => { const X = Math.abs(x); return ell(X - .036, y + .010, z - .088, .0285, .0245, .046) < .003 && z < .092 || ell(x, y + .045, z - .098, .013, .020, .032) < .002 ? pit : light; };
function skullGeo(h, light) { const b = new Buf(PAINT); sdfMesh(b, skullF, [-.11, -.13, -.15], [.11, .11, .11], h, skullM(light, PAL.pit)); return b.geo(); }
function put(b, g, mtx) { // jak addGeo, ale z materiałem zapisanym w siatce
  const A = g.attributes, i0 = b.n, v = new V3(), w = new V3(), nm = new THREE.Matrix3().getNormalMatrix(mtx);
  for (let i = 0; i < A.position.count; i++) { v.fromBufferAttribute(A.position, i).applyMatrix4(mtx); w.fromBufferAttribute(A.normal, i).applyMatrix3(nm).normalize(); b.v({ position: [v.x, v.y, v.z], normal: [w.x, w.y, w.z], uv: [0, 0], aCol: [A.aCol.getX(i), A.aCol.getY(i), A.aCol.getZ(i)], aMat: [A.aMat.getX(i), A.aMat.getY(i), A.aMat.getZ(i), A.aMat.getW(i)], aAO: A.aAO.getX(i) }); }
  for (let i = 0; i < g.index.count; i++) b.idx.push(i0 + g.index.getX(i));
}

const FW = { z: 1.32, r: .345 }, RW = { z: -.78, r: .335 };
function wheel(R, w, rear) {
  const b = new Buf(PAINT), t = PAL.chrome, h = w / 2, ri = R - (rear ? .085 : .055);
  revolve(b, [[ri, -h * .72, 0, M.rubber], [R - .025, -h, 0, M.rubber], [R - .004, -h * .62, 0, M.rubber], [R, 0, 0, M.rubber], [R - .004, h * .62, 0, M.rubber], [R - .025, h, 0, M.rubber], [ri, h * .72, 0, M.rubber]], 36, .85);
  for (const s of [-1, 1]) { revolve(b, [[ri + .004, s * h * .78, 0, t], [ri - .016, s * h * .84, 0, t], [ri - .040, s * h * .60, 0, t], [ri - .046, s * h * .15, 0, t]], 36, .9); revolve(b, [[.001, s * h * 1.02, 0, t], [.030, s * h * 1.0, 0, t], [.046, s * h * .72, 0, t], [.050, 0, 0, t]], 14, .9); }
  // zakrzywione ostrza zamiast szprych
  const N = rear ? 6 : 7, ro = ri - .030; for (let k = 0; k < N; k++) { const a = k / N * 6.2832, at = (r, d) => [Math.cos(a + d) * r, Math.sin(a + d) * r];
    grid(b, 7, 5, (u, v) => { const r = mix(.040, ro, v), c = .85 * v ** 1.25, hw = mix(.42, .20, v) * (.55 + .9 * (v - .45) ** 2), q = u * 6.2832, [y, z] = at(r, c + Math.cos(q) * hw); return [Math.sin(q) * h * mix(.62, .42, v), y, z]; }, t, .9); }
  for (const s of rear ? [1] : [-1, 1]) { const x = s * (h + .014); revolve(b, [[.098, x, 0, PAL.gun], [.134, x, 0, PAL.gun]], 30, .85); for (let k = 0; k < 5; k++) { const a = k * 1.2566; rod(b, [x, Math.cos(a) * .03, Math.sin(a) * .03], [x, Math.cos(a + .35) * .094, Math.sin(a + .35) * .094], .009, .007, PAL.gun, 5); } }
  return b.geo();
}

function chopper() {
  const b = new Buf(PAINT), { chrome, gun, iron, tank } = PAL, HS = [0, 1.06, .40], sk = skullGeo(.026, gun), S = [-1, 1];
  // widelec z ogniw łańcucha, na dole ostrza sięgające za oś
  { const L = .072, W = .036, pts = []; for (let k = 0; k < 14; k++) { const a = k / 14 * 6.2832; pts.push(new V3(Math.cos(a) * W, Math.sin(a) * W + Math.sign(Math.sin(a)) * (L - W) * Math.min(1, Math.abs(Math.sin(a)) * 3), 0)); } const lk = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 18, .0155, 6, true);
    for (const s of S) { const A = new V3(s * .098, 1.00, .455), B = new V3(s * .086, .50, 1.135), d = B.clone().sub(A), q = new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.clone().normalize()), N = 8; for (let k = 0; k < N; k++) { const r = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), (k % 2) * Math.PI / 2 + .5)); addGeo(b, lk, chrome, new THREE.Matrix4().compose(A.clone().addScaledVector(d, (k + .5) / N), r, new V3(1, 1, 1)), .85); }
      grid(b, 8, 6, (u, v) => { const a = u * 6.2832, w = .030 * (1 - v) ** .7 * (v < .12 ? .75 + v * 2 : 1); return [s * .086 + Math.cos(a) * w * .45, mix(.515, .235, v) + Math.sin(a) * w * .8, mix(1.115, 1.46, v) + Math.sin(a) * w * .6]; }, gun, .9); }
    rod(b, [-.10, FW.r, FW.z], [.10, FW.r, FW.z], .014, .014, chrome, 8); for (const y of [0, .10]) rod(b, [-.115, 1.005 - y * .74, .45 + y], [.115, 1.005 - y * .74, .45 + y], .022, .022, gun, 8); rod(b, [0, 1.09, .36], [0, .90, .53], .034, .030, iron, 10); }
  // czaszka z reflektorami w oczodołach
  { const k = 1.55, ky = .84, kz = 1.32, c = Math.cos(.10), s = Math.sin(.10), loc = (x, y, z) => { const Y = (y - 1.085) / k / ky, Z = (z - .45) / k / kz; return [x / k, Y * c + Z * s, Z * c - Y * s]; }, out = (x, y, z) => [x * k, 1.085 + (y * c - z * s) * k * ky, .45 + (z * c + y * s) * k * kz];
    sdfMesh(b, (x, y, z) => skullF(...loc(x, y, z)) * k * .9, [-.17, .84, .12], [.17, 1.26, .72], .022, (x, y, z) => skullM(gun, PAL.pit)(...loc(x, y, z)));
    for (const s of S) { addGeo(b, new THREE.SphereGeometry(1, 10, 7), PAL.eye, T(...out(s * .036, -.012, .066), 0, s * .3, s * .30, [.027, .012, .012]), 1); for (let i = 0; i < 3; i++) spike(b, [s * (.10 + i * .012), 1.13 - i * .035, .44 - i * .05], [s * (.19 + i * .02), 1.20 - i * .05, .30 - i * .07], .017, gun); } }
  // bak
  grid(b, 16, 14, (u, v) => { const z = mix(.36, -.27, v), a = u * 6.2832, p = Math.sin(Math.PI * clamp(v * .92 + .06, 0, 1)) ** .62, w = .152 * p * (1 - .42 * v), h = .125 * p * (1 - .38 * v), sn = Math.sin(a); return [Math.cos(a) * w, mix(1.005, .845, v ** 1.15) + (sn > 0 ? sn : sn * .62) * h, z]; }, tank, p => .55 + .45 * ss(.82, .98, p.y));
  tube(b, [[0, 1.105, .26], [0, 1.115, .12], [0, 1.045, -.06], [0, .93, -.22]], .009, chrome, 10, 5); ball(b, 0, 1.125, .10, [.030, .014, .030], chrome);
  // rama z kości: kręgosłup pod bakiem, żebra wokół silnika, kolce od frontu
  tube(b, [[0, .93, .44], [0, .70, .37], [0, .42, .30], [0, .24, .16], [0, .20, -.15], [0, .25, -.45]], .030, gun, 22, 7); for (let k = 0; k < 9; k++) { const t = k / 8, y = mix(.90, .27, t), z = mix(.455, .235, t); ball(b, 0, y, z, [.050, .030, .036], gun, .8, 7); spike(b, [0, y, z + .02], [0, y + .015, z + .115 - .04 * t], .015); for (const s of S) spike(b, [s * .03, y, z], [s * .095, y - .02, z + .06], .012); }
  for (const s of S) for (let k = 0; k < 5; k++) { const y = .80 - k * .105, o = .155 - Math.abs(k - 1.6) * .008; tube(b, [[s * .02, y, .34 - k * .025], [s * o * .8, y + .035, .30 - k * .02], [s * (o + .015), y + .015, .17], [s * (o + .005), y - .045, .04], [s * .10, y - .07, -.06]], .0125, k % 2 ? gun : chrome, 10, 5); }
  for (const s of S) { tube(b, [[s * .05, .82, -.18], [s * .10, .70, -.36], [s * .115, .50, -.60], [s * .125, .345, RW.z]], .021, gun, 12, 6); tube(b, [[s * .07, .24, -.10], [s * .11, .25, -.40], [s * .125, .335, RW.z]], .020, gun, 10, 6); for (let k = 0; k < 6; k++) { const t = (k + .5) / 6; ball(b, s * mix(.06, .125, t), mix(.80, .38, t), mix(-.21, -.73, t), [.027, .032, .032], gun, .8, 6); } for (let k = 0; k < 4; k++) spike(b, [s * .06, .25, .22 - k * .09], [s * .13, .135 + k * .008, .30 - k * .09], .019); }
  rod(b, [-.15, RW.r, RW.z], [.15, RW.r, RW.z], .018, .018, chrome, 8);
  // silnik obrośnięty czaszkami
  addGeo(b, new THREE.SphereGeometry(1, 12, 8), iron, T(0, .43, .02, 0, 0, 0, [.115, .19, .24]), .5); for (const [z, r] of [[.13, .42], [-.10, -.42]]) for (let k = 0; k < 5; k++) addGeo(b, new THREE.CylinderGeometry(.092 - k * .003, .092 - k * .003, .020, 12), k % 2 ? gun : iron, T(0, .60 + k * .036, z + Math.sin(r) * k * .036, r, 0, 0), .7);
  for (const s of S) [[.70, .20, .60], [.69, .06, .62], [.70, -.09, .60], [.70, -.20, .5], [.575, .245, .62], [.565, .115, .72], [.56, -.015, .74], [.57, -.145, .66], [.44, .20, .66], [.43, .065, .78], [.43, -.075, .78], [.44, -.20, .62], [.315, .115, .60], [.31, -.01, .64], [.315, -.13, .58]].forEach(([y, z, k], i) => put(b, sk, T(s * (.118 + .020 * Math.sin(i * 2.3)), y, z, .18 * Math.sin(i * 1.7), s * (1.35 + .28 * Math.sin(i * 3.1)), .2 * Math.sin(i * 5), k)));
  // wydechy: grube, poskręcane rury z ostrym końcem
  const pipe = (s, pts, r) => { tube(b, pts.map(p => [s * p[0], p[1], p[2]]), r, chrome, 26, 8); const e = pts.at(-1), f = pts.at(-2), d = new V3(s * (e[0] - f[0]), e[1] - f[1], e[2] - f[2]).normalize().multiplyScalar(.13); rod(b, [s * e[0], e[1], e[2]], [s * e[0] + d.x, e[1] + d.y, e[2] + d.z], r, r * .25, gun, 8); };
  for (const s of S) { pipe(s, [[.11, .62, .20], [.20, .56, .24], [.225, .42, .20], [.205, .30, .06], [.215, .30, -.14], [.225, .39, -.32], [.215, .36, -.52], [.225, .30, -.68]], .029); pipe(s, [[.10, .62, .02], [.19, .60, .04], [.22, .50, -.03], [.205, .44, -.17], [.215, .50, -.32], [.225, .52, -.48], [.225, .44, -.64], [.24, .42, -.80]], .027); pipe(s, [[.10, .62, -.14], [.17, .63, -.18], [.19, .60, -.28], [.19, .64, -.42], [.205, .62, -.56]], .024); }
  // siodło i błotnik z kręgów
  grid(b, 10, 9, (u, v) => { const z = mix(-.24, -.72, v), x = (u - .5) * 2, w = .125 * (.62 + .38 * Math.sin(Math.PI * clamp(v * .8 + .2, 0, 1))); return [x * w, mix(.80, .705, ss(0, .45, v)) + .13 * ss(.62, 1, v) - .045 * x * x + .006 * Math.cos(v * 60), z]; }, M.seat, .9);
  const arc = (a, r) => [RW.r + Math.sin(a) * r, RW.z - Math.cos(a) * r]; grid(b, 8, 18, (u, v) => { const a = mix(2.0, -.25, v), x = (u - .5) * 2, [y, z] = arc(a, .385 - .035 * x * x); return [x * .118, y, z]; }, iron, .75);
  for (let k = 0; k < 13; k++) { const a = mix(1.95, -.28, k / 12), [y, z] = arc(a, .398), [Y, Z] = arc(a - .16, .50 + .02 * (k % 2)); addGeo(b, new THREE.SphereGeometry(1, 8, 5), gun, T(0, y, z, a, 0, 0, [.062, .034, .022]), .85); if (k > 1) spike(b, [0, y, z], [0, Y, Z], .022, gun); for (const s of S) { const [y2, z2] = arc(a, .372), [Y2, Z2] = arc(a - .22, .425); spike(b, [s * .085, y2, z2], [s * .185, Y2, Z2], .019, gun, 5); } }
  addGeo(b, new THREE.SphereGeometry(1, 8, 6), PAL.tail, T(0, ...arc(.42, .425), 0, 0, 0, [.055, .016, .020]), 1);
  // kierownica jak kręgosłup z żebrami
  for (const s of S) { const pts = [[s * .045, 1.12, .36], [s * .085, 1.27, .33], [s * .17, 1.335, .26], [s * .27, 1.31, .15], [s * .36, 1.265, .05]]; tube(b, pts, .013, gun, 16, 6); const c = new THREE.CatmullRomCurve3(pts.map(p => new V3(...p))); for (let k = 0; k < 9; k++) { const p = c.getPoint(.08 + k * .09); ball(b, p.x, p.y, p.z, [.023, .021, .021], gun, .85, 6); spike(b, [p.x, p.y, p.z], [p.x - s * .008, p.y + .046, p.z + .022], .010, gun, 5); } rod(b, [s * .345, 1.272, .066], [s * .455, 1.225, -.02], .017, .017, M.rubber, 8); }
  for (const s of S) rod(b, [s * .10, .30, .34], [s * .29, .30, .36], .013, .016, chrome, 7);
  return b.geo();
}

const SHO = [-.215, 1.235, -.34];
function rider() {
  const b = new Buf(PAINT), { robe, bone } = PAL, S = [-1, 1];
  const cr = q => 1 - 2 * Math.abs(Math.sin(q)), folds = (x, y, z) => .012 * cr(x * 15 + z * 11 + Math.sin(y * 8) * .9) * ss(1.26, 1.0, y) + .009 * cr(y * 17 + Math.abs(x) * 9 + z * 13);
  const f = (x, y, z) => { const X = Math.abs(x); let d = caps(x * .86, y, z, [0, .80, -.47], [0, 1.12, -.38], .185, .165); d = smin(d, caps(X, y, z, [.05, 1.21, -.35], [.17, 1.205, -.345], .105, .092), .10); d = smin(d, caps(X, y, z, [.10, .82, -.43], [.235, .83, -.02], .125, .105), .09); d = smin(d, caps(X, y, z, [.235, .83, -.02], [.265, .42, .30], .108, .10), .06); d = smin(d, caps(X, y, z, [.22, .74, -.10], [.25, .52, .04], .07, .05), .12); return d + folds(x, y, z) * .8; };
  sdfMesh(b, f, [-.42, .28, -.74], [.42, 1.36, .46], .026, () => robe);
  // poły szaty: poszarpane, odwiane do tyłu
  for (const s of S) grid(b, 18, 9, (u, v) => { const rag = .72 + .28 * Math.abs(Math.sin(u * 23)) + .12 * Math.sin(u * 51), w = v * rag, r = Math.sin(u * 27 + v * 2) * .020 * (.4 + v); return [s * (mix(.13, .315, ss(0, .28, u)) + .055 * v + r), mix(.83, .86, u) - .055 * Math.sin(u * 3.1) - .36 * w * mix(1, .62, u), mix(-.70, .06, u) - .20 * w * w - .04 * v]; }, robe, .8);
  // kaptur: w środku czerń, bez twarzy
  const inn = (x, y, z) => ell(x, y - 1.440, z + .150, .094, .134, .170), hood = (x, y, z) => { let d = ell(x, y - 1.475, z + .270, .148, .188, .200); d = smin(d, caps(x, y, z, [0, 1.605, -.13], [0, 1.555, -.44], .050, .040), .10); d = smin(d, ell(x, y - 1.55, z + .47, .055, .065, .09), .09); d = smin(d, caps(x, y, z, [0, 1.25, -.35], [0, 1.36, -.33], .165, .12), .08); d += .008 * cr(y * 21 + Math.abs(x) * 17 - z * 9) * ss(1.62, 1.3, y); return smax(d, -inn(x, y, z), .025); };
  sdfMesh(b, hood, [-.20, 1.14, -.56], [.20, 1.74, .0], .022, (x, y, z) => inn(x, y, z) < .014 && (z < -.095 || inn(x, y, z) < .006) ? PAL.void : robe);
  for (let i = 0; i < b.n; i++) if (b.d.aCol[i * 3] === PAL.void[0][0]) b.d.aAO[i] = .02;
  // stopy z kości na podnóżkach
  for (const s of S) { for (let k = 0; k < 4; k++) { const x = s * (.235 + k * .019); rod(b, [x, .335, .30], [x + s * .006 * (k - 1.5), .345, .40], .0085, .007, bone, 5); rod(b, [x + s * .006 * (k - 1.5), .345, .40], [x + s * .010 * (k - 1.5), .325, .445], .007, .004, bone, 5); } ball(b, s * .264, .345, .275, [.036, .026, .040], bone, .8, 7); }
  return b.geo();
}
// dłoń szkieletu na drążku: oś drążka = y, nadgarstek z tyłu (-z)
function hand(b, mtx, r = .021) {
  const { bone } = PAL, ad = (g, m) => addGeo(b, g, bone, mtx.clone().multiply(m), .9), bn = (a, c, r0) => { const A = new V3(...a), B = new V3(...c), d = B.clone().sub(A), L = d.length(); ad(new THREE.CylinderGeometry(r0 * .85, r0, L, 5, 1), new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.normalize()), new V3(1, 1, 1))); };
  for (let k = 0; k < 4; k++) { const y = (k - 1.5) * .0225; ad(new THREE.TorusGeometry(r + .009, .0078, 5, 9, 4.3), T(0, y, 0, Math.PI / 2, 0, 0).multiply(T(0, 0, 0, 0, 0, -2.2))); ad(new THREE.SphereGeometry(.0115, 6, 4), T(-.017, y, -.026)); ad(new THREE.SphereGeometry(.010, 6, 4), T(.030, y, .004)); bn([-.017, y, -.026], [-.006, y * .45, -.098], .0068); }
  bn([.004, .045, -.05], [.026, .052, .006], .0085); bn([-.006, .008, -.098], [-.006, .010, -.24], .0100); bn([.008, -.012, -.098], [.008, -.010, -.24], .0090); ad(new THREE.SphereGeometry(.020, 7, 5), T(0, 0, -.098));
}
const sleeve = (b, a, e, h) => { const A = new V3(...a), E = new V3(...e), H = new V3(...h), c = new THREE.CatmullRomCurve3([A, E, H]), up = new V3(0, 1, 0), t = new V3(), s = new V3(), u = new V3(), p = new V3(); // rękaw: szeroki i opadający przy dłoni
  grid(b, 12, 10, (i, v) => { c.getPoint(v, p); c.getTangent(v, t); s.crossVectors(up, t).normalize(); u.crossVectors(t, s); const q = i * 6.2832, r = mix(.098, .070, ss(0, .5, v)) + .035 * ss(.55, 1, v), w = 1 + .10 * Math.sin(q * 5 + v * 9), dr = Math.sin(q) < 0 ? 1 + 1.15 * ss(.35, 1, v) : 1; return [p.x + (s.x * Math.cos(q) + u.x * Math.sin(q) * dr) * r * w, p.y + (s.y * Math.cos(q) + u.y * Math.sin(q) * dr) * r * w, p.z + (s.z * Math.cos(q) + u.z * Math.sin(q) * dr) * r * w]; }, PAL.robe, .8); };
function gripArm() { const b = new Buf(PAINT), g = [.405, 1.247, .02]; sleeve(b, [.19, 1.225, -.35], [.335, 1.09, -.21], [.40, 1.215, -.085]); hand(b, T(...g, 0, .25, Math.PI / 2 - .4)); return b.geo(); }
const HAND = [-.13, .03, .43]; // dłoń względem barku
function scytheArm() { const b = new Buf(PAINT); sleeve(b, [.02, -.01, 0], [-.10, -.09, .16], [HAND[0], HAND[1] - .012, HAND[2] - .12]); return b.geo(); }
function scythe() { // kosa: chwyt w zerze, ostrze u góry wygięte w stronę -x
  const b = new Buf(PAINT), { wood, blade, gun } = PAL; tube(b, [[.035, -.72, 0], [.012, -.40, 0], [0, 0, 0], [0, .45, 0], [.018, .92, 0]], .0165, wood, 20, 7); hand(b, T(0, 0, 0)); ball(b, .035, -.73, 0, [.024, .035, .024], gun); spike(b, [.035, -.74, 0], [.04, -.84, 0], .016);
  for (const y of [.80, .86, .92]) addGeo(b, new THREE.CylinderGeometry(.024, .024, .020, 8), gun, T(.012, y, 0), .9);
  const N = 18, P = v => { const a = v * 1.28; return [.03 - .84 * Math.sin(a) * 1.02, .955 + .13 * Math.sin(v * 2.4) - .46 * (1 - Math.cos(a))]; }, wd = v => .115 * (1 - v) ** .62 * (.75 + .5 * Math.sin(v * 3)) + .001;
  grid(b, 8, N, (u, v) => { const [x, y] = P(v), [x1, y1] = P(Math.min(1, v + .01)), [x0, y0] = P(Math.max(0, v - .01)), l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, a = u * 6.2832, k = Math.cos(a), w = wd(v); return [x + nx * w * (.5 + .5 * k), y + ny * w * (.5 + .5 * k), Math.sin(a) * .0085 * (1 - .8 * v) * (1 - .85 * (.5 + .5 * k))]; }, blade, 1);
  grid(b, 2, N, (u, v) => { const [x, y] = P(v), [x1, y1] = P(Math.min(1, v + .01)), [x0, y0] = P(Math.max(0, v - .01)), l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, w = wd(v) * mix(-.03, .20, u); return [x + nx * w, y + ny * w, (u - .5) * .0195 * (1 - .8 * v)]; }, PAL.edge, 1);
  spike(b, [.03, .955, 0], [.13, 1.02, 0], .020); return b.geo();
}

export class Reaper {
  constructor(scene, mat, W) {
    this.W = W; this.mat = mat; this.ph = 0; this.gone = 0; this.pw = false; this.hard = []; this.soul = []; this.state = 'off'; this.tr = []; this.s = 0; this.cool = 0; this.hot = 0; this.slow = 0; this.n = 0; this.warn = 0; this.x = this.z = this.y = 0; this.lon = -50; this.lat = 0; this.latV = 0; this.v = 0; this.yaw = 0; this.lean = 0; this.T = 0; this.t = 0; this.side = 1; this.psi = 0; this.yr = 0; this.pose = [0, 0, 0, 0, 0]; this.sm = 0;
    const R = this.root = new THREE.Group(), L = this.tilt = new THREE.Group(), m = (g, p, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, mat); o.position.set(x, y, z); p.add(o); return o; }; R.add(L); this.body = new THREE.Group(); L.add(this.body);
    m(chopper(), this.body); m(rider(), this.body); this.fw = m(wheel(FW.r, .085, false), this.body, 0, FW.r, FW.z); this.rw = m(wheel(RW.r, .20, true), this.body, 0, RW.r, RW.z);
    this.arms = new THREE.Group(); this.body.add(this.arms); m(gripArm(), this.arms); this.arm = m(scytheArm(), this.arms, ...SHO); this.scy = m(scythe(), this.arms);
    this.cape = this.makeCape(); this.body.add(new THREE.Mesh(this.cape.g, mat)); R.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); R.visible = false; scene.add(R); this.h = new V3(); this.wave(0, 0); this.posed(0, true);
  }
  get on() { return this.state !== 'off' && this.state !== 'fade'; }
  // powłoki ducha: widoczna, prześwitująca przez auto i spóźniona odbitka; w kapturze dopiero wtedy widać czaszkę
  haunt() {
    const M = this.gm = [ghostMaterial(1), ghostMaterial(0, true), ghostMaterial()], pre = M[0].clone(); pre.uniforms = M[0].uniforms; pre.colorWrite = false; pre.depthWrite = true; this.root.traverse(o => { if (o.isMesh) this.hard.push(o); });
    // najpierw smugi i to, co prześwituje przez auto, potem sama głębia ducha, na końcu jego najbliższa powierzchnia: sylwetka zostaje czytelna
    const add = (g, src, p) => [M[1], M[2], pre, M[0]].forEach((m, i) => { const o = new THREE.Mesh(g, m); o.matrixAutoUpdate = false; if (src) o.matrix = src.matrix; else o.matrix.copy(T(0, 1.445, -.235, .10, 0, 0, 1.12)); o.frustumCulled = false; o.renderOrder = 3.5 + i * .1; o.userData.noShadow = o.userData.noRefl = 1; p.add(o); this.soul.push(o); });
    for (const o of this.hard) add(o.userData.rlod?.[1] || o.geometry, o, o.parent); add(skullGeo(.017, PAL.bone), null, this.body); this.show(0);
  }
  show(ph, a = 1) { // 0: z krwi i kości, 1: duch
    this.mat.uniforms.uPh.value = ph; const solid = ph < .985, g = ph > .015 && a > .01; for (const o of this.hard) o.visible = solid; for (const o of this.soul) o.visible = g; if (!g) return;
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), k = ss(0, 1, ph) * a, q = clamp(this.v / 40, 0, 1); this.gm.forEach((m, i) => { const u = m.uniforms; u.uBack.value.set(-s, 0, -c); u.uA.value = k * [1, .8, .55][i]; u.uSm.value = q * k * [.07, .07, 2.6][i]; u.uOff.value = i === 2 ? .35 * q * k : 0; });
  }

  // peleryna: siatka liczona co klatkę, faluje na wietrze
  makeCape() { const b = new Buf(PAINT), U = 14, V = 12; grid(b, U, V, (u, v) => [u, v, 0], PAL.robe, .85); const g = b.geo(); g.attributes.position.setUsage(THREE.DynamicDrawUsage); g.attributes.normal.setUsage(THREE.DynamicDrawUsage); return { g, U, V, rag: Array.from({ length: U + 1 }, (_, i) => .80 + .20 * Math.abs(Math.sin(i * 2.7)) + (i % 2 ? .10 : 0)) }; }
  wave(t, q) { // q: 0 stoi, 1 pełny pęd
    const { g, U, V, rag } = this.cape, P = g.attributes.position, N = g.attributes.normal, w = U + 1, a = P.array, n = N.array, len = mix(.62, 1.12, q);
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) { const u = i / U * 2 - 1, v = j / V * rag[i] ** (j / V), k = (j * w + i) * 3, f = v * v, wv = Math.sin(v * 7 - t * 13 + u * 1.6) * .055 * v * (.35 + q) + Math.sin(v * 11 - t * 19 - u * 3) * .022 * v; a[k] = u * (.205 + .20 * v) + Math.sin(t * 5 + v * 4) * .03 * v; a[k + 1] = 1.285 - .095 * u * u - v * mix(.62, .20, q) - .05 * f + wv + .012 * Math.cos(u * 16) * v; a[k + 2] = -.44 + .09 * u * u - v * len * mix(.55, .92, q) + wv * .25; }
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) { const p = (i, j) => (clamp(j, 0, V) * w + clamp(i, 0, U)) * 3, l = p(i - 1, j), r = p(i + 1, j), d = p(i, j - 1), e = p(i, j + 1), ax = a[r] - a[l], ay = a[r + 1] - a[l + 1], az = a[r + 2] - a[l + 2], bx = a[e] - a[d], by = a[e + 1] - a[d + 1], bz = a[e + 2] - a[d + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, m = Math.hypot(x, y, z) || 1, k = (j * w + i) * 3; n[k] = x / m; n[k + 1] = y / m; n[k + 2] = z / m; }
    P.needsUpdate = N.needsUpdate = true;
  }
  // poza ręki z kosą: [ręka w górę, ręka w bok, kosa w bok (+ w stronę gracza), kosa do tyłu, wychył ciała]
  posed(dt, now) {
    const T0 = this.T, S = { wind: [-1.2, .05, -.30, -.12, -.10], swing: [-.05, -1.75, 1.85, -.35, .26], ram: [-.55, .25, -.35, -.35, .10], gloat: [-1.25, -.1, .12, 0, 0] }[this.state] || [-.12, -.05, .10 + .04 * Math.sin(this.t * 2.1), -.42 + .05 * Math.sin(this.t * 3.3), 0];
    const k = now ? 1 : 1 - Math.exp(-dt * (this.state === 'swing' ? 17 : this.state === 'wind' ? 7 : 4)); for (let i = 0; i < 5; i++) this.pose[i] += (S[i] - this.pose[i]) * k; const [a, b, c, d] = this.pose;
    this.arm.rotation.set(a, b, 0, 'YXZ'); this.h.set(...HAND).applyEuler(this.arm.rotation); this.scy.position.set(SHO[0] + this.h.x, SHO[1] + this.h.y, SHO[2] + this.h.z); this.scy.rotation.set(d, 0, c, 'XZY');
  }
  reset() { this.tr.length = 0; this.hide(); this.cool = 4; this.hot = 0; }
  hide() { this.state = 'off'; this.root.visible = false; this.warn = 0; this.gone = 0; }
  go(s) { this.state = s; this.T = 0; this.done = false; }
  // punkt na torze gracza: d metrów za nim (d < 0: przed nim, po stycznej)
  at(d, p, o) {
    const sx = Math.sin(this.psi), cz = Math.cos(this.psi); if (d <= 0 || this.tr.length < 2) { o.x = p.x - sx * d; o.z = p.z - cz * d; o.a = this.psi; return o; }
    let x = p.x, z = p.z, left = d; for (let i = this.tr.length - 1; i >= 0; i--) { const q = this.tr[i], l = Math.hypot(q[0] - x, q[1] - z); if (l >= left && l > 1e-4) { const f = left / l; o.a = l > .15 ? Math.atan2(x - q[0], z - q[1]) : this.psi; o.x = x + (q[0] - x) * f; o.z = z + (q[1] - z) * f; if (d < 2.5) o.a = this.psi + wrapPi(o.a - this.psi) * d / 2.5; return o; } left -= l; x = q[0]; z = q[1]; }
    o.x = x; o.z = z; o.a = this.psi; return o;
  }
  free(p, side) { const s = Math.sin(this.psi), c = Math.cos(this.psi); for (const d of [0, 6, 12]) for (const l of [1.0, 1.8]) if (this.W.collide(p.x + s * d + c * side * l, p.z + c * d - s * side * l, .3, p.y + .2, 2)) return false; return true; }

  // p: fizyka gracza, live: 1 jedzie, 0 nie gra, -1 leży po wypadku. cb: { hit, shove, bell, whoosh, clang, poof, phase, mist }
  update(dt, p, live, cb) {
    this.t += dt; if (dt <= 0) return; this.cb = cb; this.cool = Math.max(0, this.cool - dt);
    if (this.state === 'gloat') return this.gloat(dt, p, live, cb);
    const l = this.tr.at(-1), gap = l ? Math.hypot(p.x - l[0], p.z - l[1]) : 0; if (gap > 9) { this.reset(); this.cool = 2; } if (!l || gap > .6 || !this.tr.length) { this.tr.push([p.x, p.z]); if (this.tr.length > 130) this.tr.shift(); }
    const psi = p.speed > 3 ? Math.atan2(p.vx, p.vz) : p.yaw, yr = clamp(wrapPi(psi - this.psi) / dt, -2.5, 2.5); this.psi = psi; this.yr += (yr - this.yr) * Math.min(1, dt * 14); const kmh = p.speed * 3.6;
    if (this.state === 'off') { this.warn = 0; this.hot = live > 0 && kmh > 120 ? this.hot + dt : 0; if (this.hot > .3 && this.cool <= 0 && this.tr.length > 45) this.spawn(p, cb); return; }
    if (live < 0 && this.lon > -22 && this.on) { this.gv = this.v; this.go('gloat'); return this.gloat(dt, p, live, cb); } // gracz rozbił się sam: żniwiarz dojeżdża popatrzeć
    if (live <= 0) { cb.poof(this.x, this.y, this.z); this.hide(); this.cool = 3; return; }
    this.slow = kmh < 95 ? this.slow + dt : Math.max(0, this.slow - dt * 2); if (this.state !== 'fade' && (this.slow > 3 || kmh < 45)) { this.go('fade'); this.warn = 0; cb.phase(); }
    this.T += dt; const st = this.state, near = Math.abs(this.lat) > 1.05; let tLon = -5, tLat = 0, grip = 1, aMax = 32;
    if (st === 'fade') { tLon = this.lon; tLat = this.lat; this.gone = clamp(this.T / .8, 0, 1); cb.mist(this, dt); if (this.gone >= 1) { this.hide(); this.cool = 2.5; return; } } // gracz zwolnił: rozpływa się
    if (st === 'hunt') { tLon = -4.5; if (this.lon > -13 && this.T > this.wait) { const a = this.free(p, this.side), b = this.free(p, -this.side); if (a || b) { if (!a) this.side *= -1; this.go(this.n % 3 === 2 ? 'line' : 'flank'); } } }
    else if (st === 'flank' || st === 'line') { tLat = this.side * (st === 'line' ? 2.15 : 1.95); tLon = near ? 1.75 : -3.2; if (this.T > .5 && !this.free(p, this.side) && this.lon > -3) this.back(.4, -1); else if (Math.abs(this.lon - 1.75) < .8 && Math.abs(this.lat - tLat) < .4) { this.go(st === 'line' ? 'ram' : 'wind'); cb.whoosh(0); } else if (this.T > 6) this.back(.5, -1); }
    else if (st === 'wind') { const D = Math.max(.62, .95 - this.n * .05); tLat = this.side * 1.95; tLon = 1.75; grip = .16; aMax = 4.5; this.warn = 1; if (this.T > D) { this.go('swing'); cb.whoosh(1); } }
    else if (st === 'swing') { tLat = this.side * 1.7; tLon = 1.1; grip = .16; aMax = 4; this.warn = this.T < .25 ? 1 : 0; if (!this.done && this.T > .09 && this.T < .27 && this.lon > -.8 && this.lon < 2.55 && Math.abs(this.lat) < 2.6 && Math.abs(p.y - this.y) < 1.0) { this.done = true; if (this.strike(p, cb)) return; } if (this.T > .42) this.back(1.1, -1); }
    else if (st === 'ram') { const go = this.T > .6; this.warn = go ? 0 : 1; tLat = this.side * (go ? .2 : 2.55); tLon = go ? .3 : 1.2; aMax = go ? 9 : 8; if (go) { this.latV += -this.side * 26 * dt; grip = .5; } if (go && Math.abs(this.lat) < .72 && Math.abs(this.lon) < 1.5) { cb.shove(-this.side); this.latV = this.side * 3.4; this.back(1.4, -1); } else if (this.T > 1.5) this.back(1.0, -1); }
    if (st !== 'wind' && st !== 'ram' && st !== 'swing') this.warn = 0;
    // wzdłuż: własna prędkość, przyspieszenie z limitem, więc hamulec gracza naprawdę go mija
    const want = Math.max(0, p.speed + clamp((tLon - this.lon) * 2.1, -13, this.lon < -12 ? 21 : 10)); this.v += clamp(want - this.v, -aMax * dt, aMax * dt); this.lon += (this.v - p.speed) * dt; if (this.lon > 14) this.back(.3, 1);
    // w bok: w ataku skręt gracza tylko częściowo za nim nadąża
    this.latV += (clamp((tLat - this.lat) * 16 - this.latV * 6, -17, 17) * grip - p.speed * this.yr * (1 - grip)) * dt; this.lat += this.latV * dt; this.lat = clamp(this.lat, -4.5, 4.5);
    // gracz sam wjeżdża w żniwiarza: odbija go i zyskuje chwilę spokoju
    if ((st === 'flank' || st === 'line' || st === 'wind') && Math.abs(this.lon) < 1.5 && near === false && Math.abs(this.lat) < .8 && this.ph < .5) { const s = Math.sign(this.lat) || this.side; this.latV = s * 4.5; cb.clang(this.x, this.y + .6, this.z); this.back(2.6, -1); }
    this.place(dt, p);
  }
  spawn(p, cb) { const L = Math.min(36, this.tr.length * .6 - 3); this.lon = -L; this.lat = this.latV = 0; this.v = p.speed + 12; this.side = Math.random() < .5 ? -1 : 1; this.n = 0; this.wait = 0; this.slow = 0; this.go('hunt'); const o = this.at(L, p, {}); this.yaw = o.a; this.x = o.x; this.z = o.z; this.y = Math.max(-.9, this.W.height(o.x, o.z, p.y)); this.ph = 1; this.pw = true; this.gone = 0; this.root.visible = true; cb.bell(); this.place(1 / 60, p); }
  back(w, flip) { this.n++; this.side *= flip; this.wait = w; this.go('hunt'); this.warn = 0; }
  strike(p, cb) { // cios od strony kosy: jeździec leci od żniwiarza
    const s = Math.sin(this.psi), c = Math.cos(this.psi), nx = -this.side * c, nz = this.side * s, hit = { vx: p.vx + nx * 4.5, vz: p.vz + nz * 4.5, nx, nz, ox: s * this.v, oz: c * this.v, k: 13, tall: false };
    if (cb.hit(hit, -this.side)) { this.go('gloat'); this.gv = this.v; return true; } return false;
  }
  gloat(dt, p, live, cb) { // po trafieniu mija leżącego, hamuje i unosi kosę
    this.T += dt; this.warn = 0; this.gv = Math.max(0, this.gv - 13 * dt); const s = Math.sin(this.yaw), c = Math.cos(this.yaw); let x = this.x + s * this.gv * dt, z = this.z + c * this.gv * dt; const q = this.W.collide(x, z, .6, this.y + .2, 2); if (q) { this.gv *= Math.exp(-9 * dt); x += q.nx * q.depth; z += q.nz * q.depth; } this.x = x; this.z = z; this.lean *= Math.exp(-3 * dt); if (live > 0) { cb.poof(this.x, this.y, this.z); this.hide(); this.tr.length = 0; this.cool = 5; return; } this.draw(dt, this.gv); }
  place(dt, p) {
    const o = this.at(-this.lon, p, this.o || (this.o = {})), W = this.W; let c = Math.cos(o.a), s = Math.sin(o.a), x = o.x + c * this.lat, z = o.z - s * this.lat; // lat > 0: po lewej gracza
    for (let i = 0; i < 2; i++) { const q = W.collide(x, z, .5, Math.max(p.y, 0) + .2, 2); if (!q) break; x += q.nx * q.depth; z += q.nz * q.depth; const k = (q.nx * c - q.nz * s) * q.depth; this.lat += k; if (this.latV * k < 0) this.latV *= .4; }
    const g = Math.max(-.9, W.height(x, z, p.y)); this.y += (g - this.y) * Math.min(1, dt * 14); const dx = x - this.x, dz = z - this.z, sp = Math.hypot(dx, dz) / dt; const old = this.yaw; if (sp > 3 && sp < 140) this.yaw += wrapPi(Math.atan2(dx, dz) - this.yaw) * Math.min(1, dt * 9); this.x = x; this.z = z;
    const r = clamp(wrapPi(this.yaw - old) / dt * this.v / 9.8, -.75, .75), want = Math.atan(r) + this.latV * .05 - Math.sign(this.lat || 1) * this.pose[4]; this.lean += (want - this.lean) * Math.min(1, dt * 8); this.draw(dt, this.v);
  }
  // przenikanie: tuż przed autem, tramwajem, drzewem czy słupem staje się duchem, za nimi wraca do ciała
  phase(dt, v) {
    const W = this.W, s = Math.sin(this.yaw), c = Math.cos(this.yaw), y = Math.max(this.y, 0) + .2, at = d => W.collide(this.x + s * d, this.z + c * d, .42, y, 3), inn = at(-.9) || at(.2) || at(1.4); let to = inn || this.state === 'fade' ? 1 : 0;
    if (!to && this.state !== 'swing' && !(this.state === 'ram' && this.T > .5)) for (let d = 2.4; d < 2.4 + v * .24; d += 1.1) if (at(d)) { to = 1; break; }
    if (to && !this.pw && this.lon > -14) this.cb?.phase(); this.pw = !!to; this.ph = clamp(this.ph + (to ? dt / (inn ? .05 : .16) : -dt / .34), 0, 1); if (this.ph > .3 && this.state !== 'fade') this.cb?.mist(this, dt); this.show(this.ph, 1 - this.gone);
  }
  draw(dt, v) {
    this.phase(dt, v);
    const R = this.root; R.position.set(this.x, this.y, this.z); R.rotation.set(0, this.yaw, 0); this.tilt.rotation.set(0, 0, -this.lean); this.fw.rotation.x += v / FW.r * dt; this.rw.rotation.x += v / RW.r * dt; if (this.state !== 'gloat' && Math.abs(this.lat) > .5) this.arms.scale.x = this.lat > 0 ? 1 : -1;
    this.posed(dt); this.wave(this.t, clamp(v / 38, 0, 1)); R.updateMatrixWorld(true);
  }
}
