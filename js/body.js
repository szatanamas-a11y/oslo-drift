// Ciało kierowcy: jedna ciągła powierzchnia. Mięśnie i płaszczyzny kombinezonu opisane w układach kości,
// połączone w pozycji jeździeckiej, zamienione na siatkę i zginane na karcie graficznej (do 4 kości na wierzchołek).
import * as THREE from 'three';
import { Buf } from './shapes.js';
import { PAINT, smin, smax, rbox, ell, caps } from './bike.js';
const mn = Math.min, mx = Math.max, abs = Math.abs, len = Math.hypot;
const cl = (v, a = 0, b = 1) => mn(b, mx(a, v)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const bump = (v, c, w) => Math.exp(-(((v - c) / w) ** 2)), ridge = u => { const f = u - Math.floor(u); const v = 1 - abs(2 * f - 1); return v * Math.sqrt(v); };
export const BONES = 10; // 0 biodra, 1 klatka, potem dla strony lewej/prawej: ramię 2/3, przedramię 4/5, udo 6/7, goleń 8/9

// przekrój: [y, półszerokość, przód, tył, środek x, środek z]; superelipsa o wykładniku n daje płaskie boki zamiast rury
const S5 = new Float64Array(5);
function sec(T, y) { let i = 0; while (i < T.length - 2 && y > T[i + 1][0]) i++; const a = T[i], b = T[i + 1], t = ss(0, 1, (y - a[0]) / (b[0] - a[0])) * .5 + cl((y - a[0]) / (b[0] - a[0])) * .5; for (let k = 0; k < 5; k++) S5[k] = mix(a[k + 1] || 0, b[k + 1] || 0, t); return S5; }
function se(x, z, s, n) { const W = s[0], q = z - s[4], D = q > 0 ? s[1] : s[2], X = abs(x - s[3]) / W, Z = abs(q) / D, k = (X ** n + Z ** n) ** (1 / n); if (k < 1e-3) return -mn(W, D); return (k - 1) / len((X / k) ** (n - 1) / W, (Z / k) ** (n - 1) / D); }

const CH = [[-.06, .139, .102, .098], [.02, .140, .100, .096], [.09, .143, .104, .100], [.17, .163, .110, .112], [.25, .184, .114, .122], [.31, .192, .108, .122], [.36, .178, .092, .112], [.42, .13, .075, .09]];
const HP = [[-.11, .118, .085, .105], [-.05, .137, .098, .104], [.03, .140, .100, .116], [.09, .142, .100, .102], [.15, .134, .100, .097]];
const spineW = y => .045 * Math.sqrt(cl((y - .165) / .16)) + .006 * ss(.3, .44, y);
function chest(x, y, z) { // x >= 0
  let d = se(x, z, sec(CH, y), 3.1); d = smax(d, y - (.405 - .30 * mx(0, x - .05)), .035); d = smax(d, -(y + .07), .02);
  d = smin(d, rbox(x - .150 + (y - .23) * -.22, y - .215, z + .050, .036, .115, .052, .026), .035);          // najszersze grzbietu, kształt V
  { const c = .94, s = .34, X = x - .092, Z = z + .103, u = c * X - s * Z, w = s * X + c * Z; d = smin(d, rbox(u, y - .292, w, .062, .078, .018, .014), .034); } // łopatki jako płaszczyzny
  d = smin(d, rbox(x - .078, y - .262, z - .094, .074, .052, .022, .016), .024);                             // klatka piersiowa
  d = smin(d, caps(x, y, z, [.030, .440, -.016], [.178, .372, -.022], .050, .042), .040);                     // kaptury: od karku do barku
  d = smin(d, caps(x, y, z, [0, .36, -.012], [0, .474, .014], .072, .065), .035);                            // stójka
  const bk = z < 0 ? 1 : 0;
  d -= bk * (.0050 * ss(.007, -.003, x - spineW(y)) * ss(.150, .170, y) * ss(.47, .44, y));                 // uniesiony panel kręgosłupa
  d += bk * .0065 * bump(x, 0, .020) * ss(.16, .10, y) * ss(.0, .04, y);                                      // rowek wzdłuż lędźwi
  d -= .0048 * ridge((y * 1.25 + z * .9) * 21) * ss(.075, .125, x) * ss(.02, .06, y) * ss(.20, .13, y);      // zagniecenia w talii
  d -= (1 - bk) * .0042 * ridge((y - x * .7) * 20) * ss(.03, .08, y) * ss(.21, .15, y);
  return d;
}
function hips(x, y, z) {
  let d = se(x, z, sec(HP, y), 2.8); d = smax(d, y - .16, .02); d = smax(d, -(y + .092), .03);
  const bk = ss(.0, -.05, z);
  d = smin(d, ell(x - .056, y + .020, z + .040, .064, .092, .062), .070); d = smin(d, caps(x, y, z, [.050, .055, -.044], [.086, -.040, -.030], .040, .046), .060); // pośladek: jeden mięsień schodzący skosem do uda
  d -= bk * .0022 * ridge((y - x * .9) * 17) * ss(-.03, -.07, y);
  d -= .0045 * ridge((y + x * .8) * 19) * (z > 0 ? 1 : 0) * ss(-.09, -.04, y) * ss(.09, .04, y); return d;
}
const UA = [[-.06, .052, .054, .056], [.0, .064, .060, .064], [.05, .066, .060, .066], [.11, .056, .055, .060], [.17, .050, .054, .056], [.23, .046, .048, .050], [.30, .044, .044, .046]];
function uarm(u, y, z) { let d = se(u, z, sec(UA, y), 2.7); d = smax(d, -(y + .058), .035); d = smax(d, y - .312, .025);
  d = smin(d, rbox(u - .026, y - .030, z + .002, .046, .060, .050, .024), .022);                              // bark: kanciasty, z płaskim wierzchem
  d = smin(d, rbox(u, y - .150, z - .026, .030, .055, .026, .018), .02); d = smin(d, rbox(u - .008, y - .140, z + .036, .030, .060, .022, .016), .02); // biceps i triceps
  return d - .0050 * ridge((y + z * .5) * 21) * ss(.17, .21, y) * ss(.30, .27, y) * (z > 0 ? 1 : .35); }
const FA = [[-.04, .044, .044, .046], [.02, .048, .046, .050], [.07, .050, .047, .050], [.13, .043, .042, .044], [.20, .034, .035, .035], [.27, .030, .032, .031]];
function farm(u, y, z) { let d = se(u, z, sec(FA, y), 2.7); d = smax(d, -(y + .044), .03); d = smax(d, y - .268, .01); d = smin(d, rbox(u - .012, y - .070, z + .010, .038, .072, .034, .020), .02); return d - .0050 * ridge((y - z * .6) * 21) * ss(.0, .03, y) * ss(.11, .07, y) * (z > 0 ? 1 : 0); }
const TH = [[-.08, .070, .078, .080], [.0, .081, .086, .088], [.10, .089, .090, .090, 0, .002], [.20, .080, .086, .078, 0, .004], [.29, .067, .072, .066, 0, .003], [.37, .058, .062, .058], [.47, .054, .058, .052]];
function thigh(u, y, z) { let d = se(u, z, sec(TH, y), 2.7); d = smax(d, -(y + .085), .04); d = smax(d, y - .470, .03);
  d = smin(d, rbox(u - .034, y - .19, z - .030, .042, .130, .046, .026), .022); d = smin(d, rbox(u + .028, y - .27, z - .040, .030, .065, .034, .020), .022); // czworogłowy: część boczna i przyśrodkowa
  d = smin(d, rbox(u, y - .428, z - .012, .052, .046, .050, .022), .018);                                    // kolano
  return d - .0060 * ridge((y - z * .9) * 17) * ss(-.03, .01, y) * ss(.12, .06, y) * (z > 0 ? 1 : .3) - .0050 * ridge((y + z * .5) * 19) * (z < 0 ? 1 : 0) * ss(.30, .34, y) * ss(.45, .42, y); }
const SN = [[-.05, .050, .050, .046], [.02, .055, .052, .052], [.09, .056, .048, .066, 0, -.004], [.15, .055, .046, .070, 0, -.006], [.22, .049, .044, .058, 0, -.004], [.30, .044, .044, .046], [.36, .044, .044, .046]];
function shin(u, y, z) { let d = se(u, z, sec(SN, y), 2.6); d = smax(d, -(y + .052), .03); d = smax(d, y - .345, .01);
  d = smin(d, smax(rbox(u, y - .115, z - .030, .036, .115, .026, .010), abs(u) * .8 + z - .074, .006), .014); // piszczel: twarda płaszczyzna z krawędzią
  d = smin(d, rbox(u + .018, y - .125, z + .044, .026, .070, .026, .018), .02); return d - .0050 * ridge((y - z * .7) * 19) * ss(.01, .04, y) * ss(.10, .07, y) * (z < 0 ? 1 : 0); }

// ---- figura kobieca: węższe barki i talia, gładka skóra bez fałd kombinezonu ----
// tułów to jedna bryła prowadzona wzdłuż wygiętego kręgosłupa; pierwsza liczba to długość łuku od stawów biodrowych
const TOf = [[-.12, .112, .080, .096], [-.06, .148, .090, .118], [-.01, .159, .093, .125], [.04, .152, .090, .116], [.09, .129, .081, .096], [.14, .105, .074, .078], [.19, .096, .072, .071], [.24, .100, .076, .073], [.30, .114, .084, .079], [.36, .130, .087, .085], [.42, .138, .083, .085], [.465, .134, .073, .081], [.51, .104, .059, .070], [.545, .066, .050, .057], [.60, .047, .046, .047]];
const UAf = [[-.06, .040, .042, .044], [.0, .048, .046, .049], [.05, .046, .045, .048], [.12, .041, .041, .045], [.20, .036, .037, .039], [.30, .033, .033, .035]], FAf = [[-.04, .033, .033, .035], [.03, .036, .035, .037], [.08, .036, .034, .036], [.15, .030, .030, .031], [.22, .025, .026, .026], [.27, .024, .025, .025]];
const THf = [[-.08, .072, .076, .086], [.0, .085, .085, .093], [.10, .087, .087, .089], [.20, .076, .079, .076, 0, .003], [.30, .061, .064, .060, 0, .002], [.40, .049, .053, .049], [.47, .047, .051, .046]], SNf = [[-.05, .043, .044, .041], [.03, .046, .044, .048], [.10, .047, .040, .059, 0, -.004], [.16, .045, .038, .058, 0, -.005], [.24, .037, .034, .043, 0, -.003], [.36, .033, .034, .036]];
// budowa dla strojów 2–4 z wymiarów prawdziwej osoby (ok. 170 cm): talia 24 cm szerokości, biodra 34, udo 57 cm w obwodzie, barki opadają od szyi
const TOs = [[-.12, .108, .084, .096], [-.06, .150, .094, .112], [-.01, .166, .098, .117], [.04, .164, .097, .112], [.09, .152, .093, .101], [.14, .135, .088, .090], [.19, .124, .084, .083], [.24, .122, .084, .083], [.30, .128, .088, .087], [.36, .135, .091, .090], [.41, .134, .087, .088], [.45, .118, .076, .081], [.49, .088, .063, .069], [.53, .062, .053, .058], [.60, .050, .049, .050]];
const UAs = [[-.06, .042, .044, .046], [.0, .053, .053, .055], [.05, .052, .052, .054], [.12, .046, .047, .050], [.20, .041, .042, .044], [.30, .037, .037, .039]], FAs = [[-.04, .037, .037, .039], [.03, .040, .039, .041], [.08, .040, .038, .040], [.15, .034, .034, .035], [.22, .028, .029, .029], [.27, .026, .027, .027]];
const THs = [[-.14, .030, .040, .040], [-.10, .050, .058, .062], [-.05, .078, .080, .088], [.0, .094, .092, .099], [.05, .099, .096, .100], [.12, .096, .095, .094], [.20, .086, .088, .083, 0, .003], [.28, .071, .075, .067, 0, .002], [.36, .056, .061, .052, 0, .002], [.42, .048, .054, .045], [.47, .045, .050, .042]], SNs = [[-.05, .042, .046, .038], [.03, .043, .042, .044], [.10, .045, .038, .054, 0, -.004], [.16, .043, .036, .053, 0, -.005], [.24, .036, .033, .041, 0, -.003], [.36, .032, .033, .035]];
// mięśnie: x na zewnątrz nogi, y w dół od stawu, z do przodu; małe wygładzenie zostawia między nimi czytelne przejścia
const thighS = (u, y, z) => { let d = limbS[0](u, y, z);
  d = smin(d, ell(u - .040, y - .185, z - .024, .049, .185, .052), .016); d = smin(d, ell(u + .004, y - .190, z - .046, .038, .190, .047), .016); // obszerny boczny i prosty uda
  d = smin(d, ell(u + .024, y - .325, z - .026, .026, .075, .030), .014); d = smin(d, ell(u - .028, y - .310, z - .022, .024, .095, .030), .014);   // „łezka” nad kolanem i bok
  d = smin(d, ell(u - .020, y - .195, z + .042, .038, .170, .044), .016); return smin(d, ell(u + .024, y - .190, z + .040, .036, .170, .042), .016); }; // dwugłowy i półścięgnisty
const shinS = (u, y, z) => { let d = limbS[1](u, y, z); d = smin(d, ell(u + .018, y - .105, z + .030, .030, .080, .035), .012); return smin(d, ell(u - .018, y - .095, z + .028, .028, .072, .034), .012); }; // dwie głowy łydki
const trapS = (x, y, z) => caps(x, y, z, [.014, .436, -.010], [.128, .346, -.014], .036, .030);
function torsoF(B, look = 1) { const TB = look > 1 ? TOs : TOf;
  const at = (i, y, z) => { const e = B[i].elements; return [e[5] * y + e[9] * z + e[13], e[6] * y + e[10] * z + e[14]]; };
  const K = [at(0, -.22, 0), at(0, -.13, 0), at(0, -.05, 0), at(0, .04, .002), at(1, .06, .004), at(1, .16, .002), at(1, .27, 0), at(1, .37, -.003), at(1, .46, .010), at(1, .53, .024)], P = []; if (look > 1) { K.length = 8; K.push(at(1, .455, .004), at(1, .520, .016), at(1, .580, .030)); }
  for (let i = 1; i < K.length - 2; i++) for (let s = 0; s < 5; s++) { const u = s / 5, u2 = u * u, u3 = u2 * u; P.push([0, 1].map(k => .5 * (2 * K[i][k] + (K[i + 1][k] - K[i - 1][k]) * u + (2 * K[i - 1][k] - 5 * K[i][k] + 4 * K[i + 1][k] - K[i + 2][k]) * u2 + (3 * K[i][k] - K[i - 1][k] - 3 * K[i + 1][k] + K[i + 2][k]) * u3))); }
  P.push(K[K.length - 2]); for (let n = 0; n < 5; n++) { const q = P.map(v => [...v]); for (let i = 1; i < P.length - 1; i++) for (let k = 0; k < 2; k++) P[i][k] = (q[i - 1][k] + 2 * q[i][k] + q[i + 1][k]) / 4; }
  const n = P.length, L = [0], Tn = P.map((_, i) => { const a = P[mx(0, i - 1)], b = P[mn(n - 1, i + 1)], l = len(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }); for (let i = 1; i < n; i++) L.push(L[i - 1] + len(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  // zero łuku na wysokości stawów biodrowych, dalej skala tak, żeby szyja wypadła w tym samym miejscu
  const o = at(0, 0, 0); let u0 = 0, bd = 9; for (let i = 0; i < n; i++) { const d = len(P[i][0] - o[0], P[i][1] - o[1]); if (d < bd) { bd = d; u0 = L[i]; } } const out = [0, 0];
  return (x, y, z) => { let b = 1e9, bi = 0, bt = 0; for (let i = 0; i < n - 1; i++) { const p = P[i], q = P[i + 1], dy = q[0] - p[0], dz = q[1] - p[1], t = cl(((y - p[0]) * dy + (z - p[1]) * dz) / (dy * dy + dz * dz)), e = (p[0] + dy * t - y) ** 2 + (p[1] + dz * t - z) ** 2; if (e < b) { b = e; bi = i; bt = t; } }
    const ty = mix(Tn[bi][0], Tn[bi + 1][0], bt), tz = mix(Tn[bi][1], Tn[bi + 1][1], bt), cy = mix(P[bi][0], P[bi + 1][0], bt), cz = mix(P[bi][1], P[bi + 1][1], bt), w = -(y - cy) * tz + (z - cz) * ty, along = (y - cy) * ty + (z - cz) * tz, u = L[bi] + (L[bi + 1] - L[bi]) * bt - u0;
    let d = se(x, w, sec(TB, u), look > 1 ? 2.12 : 2.35); d = smax(d, abs(along) - .004, .02);
    d = smin(d, ell(x - .054, u - .352, w - .052, .056, .056, .043), .045); d = smin(d, ell(x - .078, u - .405, w + .060, .054, .080, .032), .045);     // biust i łopatki, miękko wtopione
    d = look > 1 ? smin(d, ell(x - .072, u + .026, w + .044, .084, .108, .083), .040) : smin(d, ell(x - .060, u + .030, w + .040, .066, .082, .066), .06);
    d += w < 0 ? .0024 * bump(x, 0, .030) * ss(.06, .14, u) * ss(.46, .38, u) : 0; out[0] = d; out[1] = u; return out; };
}
const trapF = (x, y, z) => caps(x, y, z, [.018, .430, -.008], [.140, .362, -.014], .034, .034);
const limbF = (T, y0, y1, k = 2.1) => (u, y, z) => smax(smax(se(u, z, sec(T, y), k), -(y - y0), .03), y - y1, .02);
const girl2 = [UAs, FAs], limbS = [limbF(THs, -.135, .470), limbF(SNs, -.045, .345)];
const uarmF = limbF(UAf, -.046, .312), farmF = limbF(FAf, -.036, .268), thighF = limbF(THf, -.085, .470), shinF = limbF(SNf, -.045, .345);

// B: macierze kości w układzie nadwozia w pozycji wzorcowej (symetrycznej)
export function buildBody(B, parts, h = .0100, girl = false) {
  const inv = [0, 1, 2, 4, 6, 8].map(i => B[i].clone().invert().elements), D = new Float64Array(6), TF = girl ? torsoF(B, +girl) : null, fn = +girl > 1 ? [null, null, limbF(girl2[0], -.050, .312), limbF(girl2[1], -.036, .268), thighS, shinS] : girl ? [null, null, uarmF, farmF, thighF, shinF] : [hips, chest, uarm, farm, thigh, shin]; // strona lewa; prawa to odbicie
  // kapsuły otaczające: część ciała, która leży daleko, nie musi liczyć mięśni
  const BB = [[-.05, .10, .235], [.02, .44, .275], [0, .28, .115], [0, .25, .085], [0, .43, .145], [0, .34, .110]], LB = new Float64Array(6);
  const field = (X, y, z) => { const x = abs(X); let best = 9; for (let i = 0; i < 6; i++) { const e = inv[i], g = BB[i], a = e[0] * x + e[4] * y + e[8] * z + e[12], b = e[1] * x + e[5] * y + e[9] * z + e[13], c = e[2] * x + e[6] * y + e[10] * z + e[14], q = b - cl(b, g[0], g[1]); LB[i] = Math.sqrt(a * a + q * q + c * c) - g[2]; best = mn(best, LB[i] + .16); }
    let low = 9; if (TF) { if (mn(LB[0], LB[1]) > best + .07) { D[0] = LB[0]; D[1] = LB[1]; } else { const [d0, u] = TF(x, y, z), e = inv[1], d = u > .34 ? smin(d0, (+girl > 1 ? trapS : trapF)(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]), .045) : d0; D[0] = d + mx(0, u - .125) * .14; D[1] = d + mx(0, .125 - u) * .14; } low = mn(D[0], D[1]); }
    for (let i = TF ? 2 : 0; i < 6; i++) { if (LB[i] > low + .07 || LB[i] > best + .07) { D[i] = LB[i]; continue; } const e = inv[i], a = e[0] * x + e[4] * y + e[8] * z + e[12], b = e[1] * x + e[5] * y + e[9] * z + e[13], c = e[2] * x + e[6] * y + e[10] * z + e[14]; D[i] = i < 2 ? fn[i](abs(a), b, c) : fn[i](-a, b, c); if (D[i] < low) low = D[i]; }
    let t = TF ? mn(D[0], D[1]) : smin(D[0], D[1], .045); const arm = smin(D[2], D[3], .026), leg = smin(D[4], D[5], +girl > 1 ? .032 : .020); t = smin(t, leg, +girl > 1 ? .055 : .034); return mn(smin(t, D[2], .040), arm); };
  // siatka surface nets z pomijaniem pustych bloków
  const lo = [-.46, .22, -.62], hi = [.46, +girl > 1 ? 1.66 : 1.50, .42], n = [0, 1, 2].map(k => Math.ceil((hi[k] - lo[k]) / h / 4) * 4 + 1), [nx, ny, nz] = n, S = new Float32Array(nx * ny * nz).fill(1), id = new Int32Array(nx * ny * nz).fill(-1), I = (i, j, k) => (k * ny + j) * nx + i, R = h * 3.47 * 1.25 + .012;
  const live = new Uint8Array(((nx - 1) >> 2) * ((ny - 1) >> 2) * ((nz - 1) >> 2)), bxn = (nx - 1) >> 2, byn = (ny - 1) >> 2, done = new Uint8Array(S.length);
  for (let k = 0; k < nz - 1; k += 4) for (let j = 0; j < ny - 1; j += 4) for (let i = nx - 5; i >= 0; i -= 4) { if (i + 4 <= nx >> 1) { const on = live[((k >> 2) * byn + (j >> 2)) * bxn + ((nx - 5 - i) >> 2)]; live[((k >> 2) * byn + (j >> 2)) * bxn + (i >> 2)] = on; for (let c = k; c <= k + 4; c++) for (let b = j; b <= j + 4; b++) for (let a = i; a <= i + 4; a++) { const q = I(a, b, c); if (!done[q]) { S[q] = S[I(nx - 1 - a, b, c)]; if (on) done[q] = 1; } } continue; }
    const d = field(lo[0] + (i + 2) * h, lo[1] + (j + 2) * h, lo[2] + (k + 2) * h), on = abs(d) < R; live[((k >> 2) * byn + (j >> 2)) * bxn + (i >> 2)] = on ? 1 : 0; for (let c = k; c <= k + 4; c++) for (let b = j; b <= j + 4; b++) for (let a = i; a <= i + 4; a++) { const q = I(a, b, c); if (done[q]) continue; if (on) { S[q] = field(lo[0] + a * h, lo[1] + b * h, lo[2] + c * h); done[q] = 1; } else S[q] = d; } }
  const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], c = new Float32Array(8), P = [], N = [], A = [], W = [], e = h * .45, tri = [];
  const flip = [0, 1, 3, 2, 5, 4, 7, 6, 9, 8];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = nx - 2; i >= 0; i--) {
    if (i < (nx - 1) >> 1) { const o = id[I(nx - 2 - i, j, k)]; if (o >= 0) { id[I(i, j, k)] = P.length; const p = P[o], n = N[o]; P.push([-p[0], p[1], p[2]]); N.push([-n[0], n[1], n[2]]); A.push(A[o]); W.push(Float32Array.from(flip, g => W[o][g])); } continue; }
    if (!live[((k >> 2) * byn + (j >> 2)) * bxn + (i >> 2)]) continue; let m = 0; for (let q = 0; q < 8; q++) { c[q] = S[I(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (c[q] < 0) m |= 1 << q; } if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, w = 0; for (const [p, q] of E) if ((c[p] < 0) !== (c[q] < 0)) { const t = c[p] / (c[p] - c[q]); x += mix(p & 1, q & 1, t); y += mix(p >> 1 & 1, q >> 1 & 1, t); z += mix(p >> 2, q >> 2, t); w++; }
    x = lo[0] + (i + x / w) * h; y = lo[1] + (j + y / w) * h; z = lo[2] + (k + z / w) * h;
    let gx = 0, gy = 0, gz = 0, l = 1; for (let it = 0; it < 2; it++) { gx = field(x + e, y, z) - field(x - e, y, z); gy = field(x, y + e, z) - field(x, y - e, z); gz = field(x, y, z + e) - field(x, y, z - e); l = len(gx, gy, gz) || 1; if (it) break; const d0 = cl(field(x, y, z) / (l / (2 * e)), -h * .6, h * .6); x -= gx / l * d0; y -= gy / l * d0; z -= gz / l * d0; }
    gx /= l; gy /= l; gz /= l; let ao = 0, k2 = 1; for (const r of [.014, .035, .07, .12]) { ao += mx(0, r - field(x + gx * r, y + gy * r, z + gz * r)) / r * k2; k2 *= .75; }
    field(x, y, z); const s = x >= 0 ? 0 : 1, wt = new Float32Array(BONES), ix = [0, 1, 2 + s, 4 + s, 6 + s, 8 + s]; let b = 0; for (let q = 1; q < 6; q++) if (D[q] < D[b]) b = q;
    const near = [[0, 1, 4], [1, 0, 2], [2, 1, 3], [3, 2], [4, 0, 5], [5, 4]][b]; let sum = 0; for (const q of near) { const v = Math.exp(-(D[q] - D[b]) / .012); wt[ix[q]] = v; sum += v; } for (let q = 0; q < BONES; q++) wt[q] /= sum;
    id[I(i, j, k)] = P.length; P.push([x, y, z]); N.push([gx, gy, gz]); A.push(cl(1 - ao * .40, .12, 1)); W.push(wt);
  }
  const quad = (a, b, d, f) => { if (a < 0 || b < 0 || d < 0 || f < 0) return; tri.push([a, b, d], [a, d, f]); }, q4 = (a, p, r, t, s) => s ? quad(a, t, r, p) : quad(a, p, r, t);
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = id[I(i, j, k)]; if (o < 0) continue; const s = S[I(i, j, k)] < 0;
    if (s !== S[I(i + 1, j, k)] < 0) q4(o, id[I(i, j - 1, k)], id[I(i, j - 1, k - 1)], id[I(i, j, k - 1)], !s); if (s !== S[I(i, j + 1, k)] < 0) q4(o, id[I(i, j, k - 1)], id[I(i - 1, j, k - 1)], id[I(i - 1, j, k)], !s); if (s !== S[I(i, j, k + 1)] < 0) q4(o, id[I(i - 1, j, k)], id[I(i - 1, j - 1, k)], id[I(i, j - 1, k)], !s); }
  // wygładzenie wag po siatce: zgięcia rozchodzą się jak w skórze, bez załamań
  const V = P.length, nb = []; { const seen = new Set(); for (const t of tri) for (let k = 0; k < 3; k++) { const p = t[k], q = t[(k + 1) % 3], key = p < q ? p * V + q : q * V + p; if (!seen.has(key)) { seen.add(key); nb.push(p, q); } } }
  let fl = new Float32Array(V * BONES), nf = new Float32Array(V * BONES); W.forEach((w, i) => fl.set(w, i * BONES)); const cnt = new Float32Array(V).fill(1); for (const p of nb) cnt[p]++;
  for (let it = 0; it < 14; it++) { nf.set(fl); for (let e = 0; e < nb.length; e += 2) { const p = nb[e] * BONES, q = nb[e + 1] * BONES; for (let g = 0; g < BONES; g++) { nf[p + g] += fl[q + g]; nf[q + g] += fl[p + g]; } } for (let i = 0; i < V; i++) { const c = 1 / cnt[i]; for (let g = 0; g < BONES; g++) nf[i * BONES + g] *= c; } [fl, nf] = [nf, fl]; }
  const cur = W.map((_, i) => fl.subarray(i * BONES, (i + 1) * BONES));
  const top = cur.map(w => { const o = [...w.keys()].sort((a, b) => w[b] - w[a]).slice(0, 4), s = o.reduce((a, q) => a + w[q], 0); return [o, o.map(q => w[q] / s)]; }), bone = W.map(w => w.indexOf(mx(...w)));
  // wzór kombinezonu liczy się w układzie kości, więc każdy trójkąt dostaje jedną część ciała
  const b = new Buf({ ...PAINT, aRest: 3, aBi: 4, aBw: 4 }), key = new Map(), bi = B.map(m => m.clone().invert()), v = new THREE.Vector3();
  const put = (i, g) => { const k = i * 16 + g; let r = key.get(k); if (r !== undefined) return r; v.set(...P[i]).applyMatrix4(bi[g]); const m = parts(g); r = b.v({ position: P[i], normal: N[i], uv: [0, 0], aCol: m[0], aMat: m[1], aAO: A[i], aRest: [v.x, v.y, v.z], aBi: top[i][0], aBw: top[i][1] }); key.set(k, r); return r; };
  for (const t of tri) { const g = t.map(i => bone[i]), m = g[0] === g[1] || g[0] === g[2] ? g[0] : g[1]; b.tri(...t.map(i => put(i, m))); }
  return { buf: b, field, inv: bi };
}
