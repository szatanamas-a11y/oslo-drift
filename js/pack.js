// Plecak kurierski Bolt Food w prawdziwym rozmiarze (45 × 44 × 47 cm): zielona plandeka, czarne lamówki, klapa z odblaskiem,
// boki z siatką, czarny tył z szelkami. Układ własny: środek dolnej krawędzi przy plecach, y w górę, plecak rośnie w stronę -z.
import * as THREE from 'three';
import { Buf } from './city.js';
import { PAINT, tube } from './bike.js';
const V3 = THREE.Vector3, abs = Math.abs, cl = (v, a, b) => Math.min(b, Math.max(a, v)), PI = Math.PI;
export const PACK = { W: .45, H: .47, D: .44, y: -.12 };
const { W, H, D } = PACK, GR = [.0056, .310, .068], TEX = [GR, [1, .36, 0, 12]], PVC = [GR, [0, .36, 0, 12]], NYL = [[.011, .011, .012], [0, .72, 0, 7]], PAD = [[.017, .017, .019], [0, .85, 0, 7]], STL = [[.50, .50, .52], [1, .28, 0, 0]], REF = [[.52, .55, .60], [2, .30, 0, 12]];
// atlas 1024 × 1024: [x, y, szerokość, wysokość] ścian
const A = { rear: [0, 0, 600, 627], side: [600, 0, 424, 453], top: [600, 470, 400, 391] }, uv = (r, u, v) => [(r[0] + cl(u, .004, .996) * r[2]) / 1024, 1 - (r[1] + cl(v, .004, .996) * r[3]) / 1024];

const vtx = (b, p, n, m, t = [0, 0], ao = 1) => b.v({ position: p, normal: n, uv: t, aCol: m[0], aMat: m[1], aAO: ao });
// czworokąt ustawiony przodem w stronę normalnej
function face(b, i, P, n) { const s = (a, c) => [a[0] - c[0], a[1] - c[1], a[2] - c[2]], u = s(P[1], P[0]), v = s(P[2], P[0]), d = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2]; d > 0 ? b.quad(i[0], i[1], i[2], i[3]) : b.quad(i[3], i[2], i[1], i[0]); }
function grid(b, U, V, at, m) { const w = U.length, id = [], P = [], N = []; for (const v of V) for (const u of U) { const q = at(u, v); id.push(vtx(b, q.p, q.n, m, q.t, q.ao ?? 1)); P.push(q.p); N.push(q.n); } for (let j = 0; j < V.length - 1; j++) for (let i = 0; i < w - 1; i++) { const k = [j * w + i, j * w + i + 1, (j + 1) * w + i + 1, (j + 1) * w + i]; face(b, k.map(q => id[q]), k.map(q => P[q]), N[k[0]].map((v, c) => v + N[k[2]][c])); } }
// taśma: punkty { p, n } na ciele, szerokość w, grubość th
function strap(b, pts, w, th, m, seg = 36, ao = .9) {
  const c = new THREE.CatmullRomCurve3(pts.map(q => q.p), false, 'centripetal'), nn = t => { const f = t * (pts.length - 1), i = Math.min(pts.length - 2, f | 0); return pts[i].n.clone().lerp(pts[i + 1].n, f - i); }, R = [];
  for (let i = 0; i <= seg; i++) { const t = i / seg, p = c.getPoint(t), T = c.getTangent(t), n = nn(t); n.addScaledVector(T, -n.dot(T)).normalize(); const s = new V3().crossVectors(T, n).normalize(); R.push([[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([a, h]) => p.clone().addScaledVector(s, a * w / 2).addScaledVector(n, h * th - th * .3).toArray()).concat([n.toArray(), s.toArray()])); }
  for (const [a, e, k, g] of [[3, 2, 4, 1], [0, 1, 4, -1], [1, 2, 5, 1], [0, 3, 5, -1]]) for (let i = 0; i < seg; i++) { const n0 = R[i][k].map(v => v * g), n1 = R[i + 1][k].map(v => v * g), P = [R[i][a], R[i][e], R[i + 1][e], R[i + 1][a]]; face(b, [vtx(b, P[0], n0, m, [0, 0], ao), vtx(b, P[1], n0, m, [0, 0], ao), vtx(b, P[2], n1, m, [0, 0], ao), vtx(b, P[3], n1, m, [0, 0], ao)], P, n0); }
}

let box = null; function boxGeo() {
  if (box) return box; const b = new Buf(PAINT), r = .017, h = [W / 2, H / 2, D / 2], c = [0, H / 2, -D / 2];
  const ax = (hh, n) => { const o = [-1, -1 + r / hh * .4, -1 + r / hh]; for (let i = 1; i < n; i++) o.push((-1 + r / hh) * (1 - 2 * i / n)); return o.concat([1 - r / hh, 1 - r / hh * .4, 1]); };
  // ściana: oś normalnej, u (w prawo, patrząc z zewnątrz) i v (w górę); pękata o bu
  const side = (n, u, v, m, cell, bu, k) => { const pick = a => abs(a[0]) * h[0] + abs(a[1]) * h[1] + abs(a[2]) * h[2], hn = pick(n), hu = pick(u), hv = pick(v);
    grid(b, ax(hu, k), ax(hv, k), (s, t) => { const p = [0, 1, 2].map(i => n[i] * hn + u[i] * s * hu + v[i] * t * hv), q = p.map((x, i) => cl(x, -h[i] + r, h[i] - r)), d = p.map((x, i) => x - q[i]), l = Math.hypot(...d), g = bu * (1 - s * s) * (1 - t * t), N = d.map((x, i) => x / l + u[i] * 2 * s * bu * (1 - t * t) / hu + v[i] * 2 * t * bu * (1 - s * s) / hv), L = Math.hypot(...N);
      return { p: q.map((x, i) => c[i] + x + d[i] / l * r + n[i] * g), n: N.map(x => x / L), t: cell ? uv(cell, s * .5 + .5, .5 - t * .5) : [0, 0] }; }, m); };
  side([0, 0, -1], [-1, 0, 0], [0, 1, 0], TEX, A.rear, .012, 6); side([-1, 0, 0], [0, 0, 1], [0, 1, 0], TEX, A.side, .010, 6); side([1, 0, 0], [0, 0, -1], [0, 1, 0], TEX, A.side, .010, 6);
  side([0, 1, 0], [-1, 0, 0], [0, 0, 1], TEX, A.top, .006, 5); side([0, -1, 0], [-1, 0, 0], [0, 0, -1], PVC, null, .004, 1); side([0, 0, 1], [1, 0, 0], [0, 1, 0], NYL, null, 0, 1);
  const low = b.idx.length;
  // klapa: zachodzi z góry na tył, z odblaskiem i lamówką
  { const y0 = H - .098, e = .013, F = [[y0, -D - e - .004], [y0 + .03, -D - e - .001], [H - .03, -D - e + .002], [H - .006, -D - e + .010], [H + .007, -D + .008], [H + .010, -D + .04], [H + .011, -D * .55]], X = [-1, -.98, -.5, 0, .5, .98, 1], nr = F.map((q, i) => { const a = F[Math.max(0, i - 1)], z = F[Math.min(F.length - 1, i + 1)], dy = z[0] - a[0], dz = z[1] - a[1], l = Math.hypot(dy, dz); return [0, dz / l, -dy / l]; });
    for (const [lo, hi, cell] of [[0, 3, A.rear], [3, 6, A.top]]) grid(b, X, F.slice(lo, hi + 1).map((_, i) => lo + i), (x, i) => { const q = F[i], w = abs(x) === 1 ? .012 : 0; return { p: [x * (W / 2 + .004), q[0], q[1] + (cell === A.rear ? w : 0)], n: nr[i], t: cell === A.rear ? uv(cell, .5 - x * .5, (H - q[0]) / H) : uv(cell, .5 - x * .5, -q[1] / D * .98) }; }, TEX);
    const z = -D - e - .003, xe = W / 2 + .004; tube(b, [[-xe, H - .004, z + .022], [-xe, H - .03, z + .006], [-xe + .002, y0 + .012, z + .002], [-xe + .016, y0, z - .002], [0, y0 - .001, z - .003], [xe - .016, y0, z - .002], [xe - .002, y0 + .012, z + .002], [xe, H - .03, z + .006], [xe, H - .004, z + .022]], .0052, NYL, 60, 6, 1); }
  // lamówki wzdłuż krawędzi
  const X = W / 2 - .004, B = .005, zr = -D + .003, zf = -.004, tp = H - .005, loop = (pts, q) => tube(b, pts, q, NYL, 72, 6, 1);
  loop([[X, tp, zr], [X, .25, zr], [X, .03, zr], [X - .012, B, zr], [0, B - .002, zr - .001], [-X + .012, B, zr], [-X, .03, zr], [-X, .25, zr], [-X, tp, zr]], .0058);
  loop([[0, tp, zf], [X - .02, tp, zf], [X, tp - .02, zf], [X, .25, zf], [X, .02, zf], [X - .02, B, zf], [0, B, zf], [-X + .02, B, zf], [-X, .02, zf], [-X, .25, zf], [-X, tp - .02, zf], [-X + .02, tp, zf], [0, tp, zf]], .0066);
  for (const s of [-1, 1]) { tube(b, [[s * X, tp, zr], [s * X, tp + .001, -D * .5], [s * X, tp, zf]], .0048, NYL, 12, 6, 1); tube(b, [[s * X, B, zr], [s * X, B - .001, -D * .5], [s * X, B, zf]], .0048, NYL, 12, 6, 1);
    // zamek na boku: czarna taśma, metalowy suwak z uchwytem
    const zz = -D + .045, out = new V3(s, 0, 0), Q = [H - .012, .36, .24, .12, .012].map((y, i) => ({ p: new V3(s * (W / 2 + [0, .0045, .0058, .0045, 0][i]), y, zz), n: out })); strap(b, Q, .032, .003, NYL, 14); strap(b, Q.map(q => ({ p: q.p.clone().addScaledVector(out, .0022), n: out })), .0055, .0025, [[.10, .10, .105], [.8, .4, 0, 0]], 14);
    tube(b, [[s * (W / 2 + .009), .372, zz], [s * (W / 2 + .010), .355, zz], [s * (W / 2 + .011), .338, zz + .003]], .0048, STL, 6, 6, 1); strap(b, [.338, .315, .290].map((y, i) => ({ p: new V3(s * (W / 2 + .011), y, zz + .003 + i * .002), n: out })), .013, .003, NYL, 5);
    // oczka wentylacyjne przy górnej krawędzi
    for (const z of [-.05, -.33]) { const ring = Array.from({ length: 13 }, (_, i) => [s * (W / 2 + .0022), H - .034 + Math.sin(i / 6 * PI) * .0075, z + Math.cos(i / 6 * PI) * .0075]); tube(b, ring, .0024, STL, 18, 5, 1); } }
  // uchwyt na górze i kółko na dole
  { const z = -D * .60; tube(b, [[.105, H + .006, z], [.085, H + .024, z], [.055, H + .032, z]], .0068, NYL, 8, 6, 1); tube(b, [[-.105, H + .006, z], [-.085, H + .024, z], [-.055, H + .032, z]], .0068, NYL, 8, 6, 1); tube(b, [[.062, H + .031, z], [0, H + .036, z], [-.062, H + .031, z]], .0115, PVC, 12, 8, 1);
    strap(b, [[.010, -D + .02], [-.004, -D - .004], [.010, -D - .012]].map(([y, q]) => ({ p: new V3(0, y - .006, q), n: new V3(0, -.7, -.7) })), .022, .003, NYL, 6); tube(b, Array.from({ length: 11 }, (_, i) => [Math.cos(i / 5 * PI) * .012, -.010 + Math.sin(i / 5 * PI) * .010, -D - .008]), .0022, STL, 16, 5, 1); }
  const g = box = b.geo(); g.computeBoundingSphere(); const l = new THREE.BufferGeometry(); for (const k in g.attributes) l.setAttribute(k, g.attributes[k]); l.setIndex(new THREE.BufferAttribute(g.index.array.slice(0, low), 1)); l.boundingSphere = g.boundingSphere; g.userData.low = l; return g;
}

// szelki dopasowane do ciała: promienie z osi klatki szukają najdalszego punktu skóry. pts: punkty ciała w układzie klatki
export function buildPack(chest, mat, pts) {
  const far = (o, d, lim = .24) => { let t = .05; for (let i = 0; i < pts.length; i += 3) { const x = pts[i] - o[0], y = pts[i + 1] - o[1], z = pts[i + 2] - o[2], k = x * d[0] + y * d[1] + z * d[2]; if (k > t && k < lim && Math.hypot(x - d[0] * k, y - d[1] * k, z - d[2] * k) < .015) t = k; } return t; };
  let back = .09; for (const y of [.06, .12, .18, .24, .30]) for (const x of [-.07, 0, .07]) back = Math.max(back, far([x, y, 0], [0, 0, -1])); const z0 = -back - .012, b = new Buf(PAINT);
  for (const s of [-1, 1]) { const P = [], add = (o, d, e = .006) => { const l = Math.hypot(...d); d = d.map(v => v / l); const t = far(o, d) + e; P.push({ p: new V3(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t), n: new V3(...d) }); };
    P.push({ p: new V3(s * .080, PACK.y + H - .06, z0 - .004), n: new V3(0, .5, -.85) }); for (const [a, x] of [[125, .086], [95, .092], [65, .098], [35, .104], [8, .108]]) { const q = a * PI / 180; add([s * x, .28, -.01], [0, Math.sin(q), Math.cos(q)]); }
    for (const [y, a, x] of [[.215, 18, .085], [.155, 42, .06], [.105, 72, .05], [.065, 105, .05]]) { const q = a * PI / 180; add([s * x, y, 0], [s * Math.sin(q), 0, Math.cos(q)]); } P.push({ p: new V3(s * .150, .03, z0 - .004), n: new V3(s, 0, -.3) });
    strap(b, P.slice(0, 9), .056, .012, PAD, 44); strap(b, P.slice(0, 8).map(q => ({ p: q.p.clone().addScaledVector(q.n, .009), n: q.n })), .024, .003, NYL, 40); strap(b, P.slice(7), .026, .004, NYL, 16);
    const c = P[6]; strap(b, [-1, 0, 1].map(k => ({ p: P[k < 0 ? 5 : k ? 7 : 6].p.clone().lerp(c.p, k ? .62 : 1).addScaledVector(c.n, .0125), n: c.n })), .022, .002, REF, 6); }
  const straps = new THREE.Mesh(b.geo(), mat); chest.add(straps); const g = boxGeo(), m = new THREE.Mesh(g, mat); m.position.set(0, PACK.y, z0); m.userData.rlod = [g, g, g.userData.low]; m.userData.keep = straps.userData.keep = m.userData.pack = 1; chest.add(m); m.userData.z0 = z0; return m;
}

// nadruki na plandece
export function packTexture() {
  if (typeof document === 'undefined') return null; const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'), G = '#11964a', K = '#17181a', R = '#c3cbd8'; g.fillStyle = G; g.fillRect(0, 0, 1024, 1024);
  const cell = (r, f) => { g.save(); g.beginPath(); g.rect(...r); g.clip(); g.translate(r[0], r[1]); f(r[2], r[3], r[2] / (r === A.side ? D : W) / 100); g.restore(); };
  // znak słowny: wielkość liter 180 jednostek, linia bazowa na y = 0
  const ring = (x, y, a, b) => { g.beginPath(); g.arc(x, y, a, 0, PI * 2); g.arc(x, y, b, 0, PI * 2, true); g.fill(); }, poly = p => { g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); g.closePath(); g.fill(); };
  const bolt = () => { g.beginPath(); g.moveTo(0, -180); g.lineTo(70, -180); g.bezierCurveTo(103, -180, 122, -160, 122, -131); g.bezierCurveTo(122, -114, 115, -102, 107, -96); g.bezierCurveTo(122, -88, 131, -72, 131, -52); g.bezierCurveTo(131, -20, 109, 0, 78, 0); g.lineTo(0, 0); g.closePath();
    g.moveTo(41, -139); g.lineTo(41, -111); g.lineTo(67, -111); g.arc(67, -125, 14, PI / 2, -PI / 2, true); g.closePath(); g.moveTo(41, -70); g.lineTo(41, -42); g.lineTo(75, -42); g.arc(75, -56, 14, PI / 2, -PI / 2, true); g.closePath(); g.fill('evenodd');
    ring(210, -65, 66, 22); g.beginPath(); g.arc(210, 40, 21, 0, PI * 2); g.fill(); poly([[289, -171], [331, -180], [331, 0], [289, 0]]);
    g.beginPath(); g.moveTo(349, -150); g.lineTo(391, -159); g.lineTo(391, -127); g.lineTo(413, -127); g.lineTo(413, -85); g.lineTo(391, -85); g.lineTo(391, -55); g.quadraticCurveTo(391, -34, 413, -33); g.lineTo(413, 0); g.lineTo(400, 0); g.quadraticCurveTo(349, 0, 349, -52); g.closePath(); g.fill(); };
  const food = () => { poly([[0, -180], [115, -180], [115, -138], [43, -138], [43, -112], [102, -112], [102, -69], [43, -69], [43, 0], [0, 0]]); ring(180, -65, 66, 22); ring(321, -65, 66, 22); ring(462, -65, 66, 22); poly([[486, -180], [528, -180], [528, 0], [486, 0]]); };
  const band = (w, y, h) => { g.fillStyle = '#e9eef0'; g.fillRect(0, y - 3, w, h + 6); g.fillStyle = R; g.fillRect(0, y, w, h); };
  // tył: odblask na klapie, pod klapą cień i zamek kieszeni, niżej napis w dwóch wierszach
  cell(A.rear, (w, h, q) => { const sh = g.createLinearGradient(0, 9 * q, 0, 13.5 * q); sh.addColorStop(0, 'rgba(0,20,8,.55)'); sh.addColorStop(1, 'rgba(0,20,8,0)'); g.fillStyle = sh; g.fillRect(0, 9.9 * q, w, 5 * q); band(w, 3.2 * q, 3 * q); g.fillStyle = K; g.fillRect(1.6 * q, 12.3 * q, w - 3.2 * q, 1.5 * q); g.fillStyle = '#3a3c40'; for (let x = 2 * q; x < w - 2 * q; x += 5) g.fillRect(x, 12.95 * q, 3, 3);
    g.strokeStyle = 'rgba(0,45,18,.35)'; g.lineWidth = 1.5; g.setLineDash([7, 4]); g.strokeRect(1.1 * q, 14.6 * q, w - 2.2 * q, h - 15.7 * q); g.setLineDash([]); g.fillStyle = '#fff'; const k = 8.4 * q / 180; for (const [f, y] of [[bolt, 25.4], [food, 37.2]]) { g.save(); g.translate(8.2 * q, y * q); g.scale(k, k); f(); g.restore(); } });
  // boki: odblask, napis od dołu do góry i kieszeń z czarnej siatki
  cell(A.side, (w, h, q) => { band(w, 7.0 * q, 3 * q); g.fillStyle = '#fff'; g.save(); g.translate(w * .5 + 3.1 * q, h - 5.0 * q); g.rotate(-PI / 2); const k = 6.0 * q / 180; g.scale(k, k); bolt(); g.translate(480, 0); food(); g.restore();
    const y = 25.5 * q; g.fillStyle = 'rgba(12,22,17,.50)'; g.fillRect(0, y, w, h - y); g.strokeStyle = 'rgba(8,14,11,.60)'; g.lineWidth = 1.1; g.beginPath(); for (let i = -h; i < w + h; i += 6) { g.moveTo(i, y); g.lineTo(i + h - y, h); g.moveTo(i, y); g.lineTo(i - h + y, h); } g.stroke(); g.fillStyle = K; g.fillRect(0, y - .9 * q, w, 1.8 * q); });
  cell(A.top, (w, h, q) => { g.fillStyle = K; g.fillRect(0, 26 * q, w, 1.2 * q); g.fillRect(w * .5 - 13 * q, 24.8 * q, 4 * q, 3.6 * q); g.fillRect(w * .5 + 9 * q, 24.8 * q, 4 * q, 3.6 * q); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
