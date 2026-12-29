// Wyścig we dwoje: pokój, trasa, drugi motocykl na drodze, odliczanie, bramki i meta.
// Każdy telefon liczy własną jazdę, a drugiemu wysyła tylko pozycję i ułożenie motocykla. Trasę losuje zakładający pokój.
import * as THREE from 'three';
import { Link, newCode, cleanCode, goodCode } from './net.js';
import { BikePhysics, PANIGALE, wrapPi } from './physics.js';
import { G } from './materials.js';

const $ = id => document.getElementById(id), cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, hyp = Math.hypot, now = () => performance.now(), rnd = Math.random;
const HOME = 'https://szatanamas-a11y.github.io/oslo-drift/', KEEP = 30 * 60e3, COUNT = 4.2, LATE = 60; // LATE: tyle sekund po zwycięzcy trasa jest jeszcze otwarta
const NAMES = ['Marky', 'Ember'], ACC = ['Marky’ego', 'Ember'];
const RACE = PANIGALE; // w wyścigu obie maszyny mają te same osiągi, inaczej 44 KM nie miałyby szans z 215
// ta strona działa też jako artefakt, a tam przeglądarka nie wpuszcza połączeń na zewnątrz
export const canDuo = !!(window.WebSocket && window.crypto?.subtle) && (location.protocol === 'https:' ? /\.github\.io$/.test(location.hostname) : true);
const F = ['x', 'y', 'z', 'yaw', 'vx', 'vz', 'lean', 'delta', 'steer', 'pitch', 'slopePitch', 'susp', 'suspV', 'hic', 'beta', 'slide', 'r', 'aLong', 'throttle', 'foot', 'sit', 'donut', 'rpm', 'up'], NF = F.length, YAW = 3;
const sec = ms => { const s = ms / 1000, m = s / 60 | 0; return (m ? m + ':' + (s % 60).toFixed(1).padStart(4, '0') : s.toFixed(1)).replace('.', ',') + (m ? '' : ' s'); };

/* ---------- drugi motocykl: bufor ruchu i płynne odtwarzanie z małym opóźnieniem ---------- */
class Rival {
  constructor(W, fx) { this.W = W; this.fx = fx; this.p = new BikePhysics(W); this.b = []; this.lead = null; this.delay = 120; this.on = false; this.down = false; this.seen = -1e9; this.brk = 0; this.sT = 0; this.err = [0, 0]; this.raw = null; }
  clear() { this.b.length = 0; this.raw = null; this.lead = null; this.on = this.down = false; }
  push(ms, a) {
    if (a.length < NF + 3 || !a.every(Number.isFinite) || Math.abs(a[0]) > 5000 || Math.abs(a[2]) > 5000) return; const t = now(), d = ms - t; if (this.lead === null || Math.abs(d - this.lead) > 3000) { this.lead = d; this.b.length = 0; } this.lead = Math.max(d, this.lead - .4); // najszybszy pakiet wyznacza zegar, powoli odpuszcza
    const late = this.lead - d; this.delay += (cl(late + 60, 70, 340) - this.delay) * (late + 60 > this.delay ? .3 : .02); this.b.push({ ms, a }); if (this.b.length > 60) this.b.shift(); this.seen = t;
  }
  update(dt) {
    const B = this.b; if (!B.length) return this.on = false; const T = now() + this.lead - this.delay; while (B.length > 2 && B[1].ms <= T) B.shift(); const p = this.p, A = B[0], N = B[1], a = A.a;
    if (!N || T <= A.ms) { const e = cl((T - A.ms) / 1000, 0, .35); F.forEach((k, i) => p[k] = a[i]); p.x += a[4] * e; p.z += a[5] * e; p.yaw += a[16] * e * .6; }
    else { const b = N.a, h = (N.ms - A.ms) / 1000, u = cl((T - A.ms) / (N.ms - A.ms)), e = hyp(b[0] - a[0], b[2] - a[2]) > 12 + h * 90 ? 1 : 0; // skok to powrót na drogę, a nie jazda
      F.forEach((k, i) => p[k] = e ? b[i] : i === YAW ? a[i] + wrapPi(b[i] - a[i]) * u : mix(a[i], b[i], u));
      if (!e) for (const [i, v] of [[0, 4], [2, 5]]) { const u2 = u * u, u3 = u2 * u; p[F[i]] = (2 * u3 - 3 * u2 + 1) * a[i] + (u3 - 2 * u2 + u) * h * a[v] + (3 * u2 - 2 * u3) * b[i] + (u3 - u2) * h * b[v]; } }
    // spóźniony pakiet przesuwa tor skokiem: różnicę rozkładamy na ułamek sekundy zamiast przestawiać motocykl
    const t = now(), rt = Math.min(.1, (t - (this.at || t)) / 1000), E = this.err; this.at = t; if (this.raw && this.on) { const ex = p.x - this.raw[0] - p.vx * rt, ez = p.z - this.raw[1] - p.vz * rt, l = hyp(ex, ez); if (l > 12) E[0] = E[1] = 0; else if (l > .08 + .004 * hyp(p.vx, p.vz)) { E[0] -= ex; E[1] -= ez; } } else E[0] = E[1] = 0; this.raw = [p.x, p.z]; const k0 = Math.exp(-7 * rt); E[0] *= k0; E[1] *= k0; p.x += E[0]; p.z += E[1];
    const f = a[NF] | 0; p.speed = hyp(p.vx, p.vz); p.grounded = !!(f & 1); p.shiftT = f & 2 ? .1 : 0; p.footSide = f & 32 ? -1 : 1; this.brk += ((f & 16 ? 1 : 0) - this.brk) * Math.min(1, dt * 18); const w = p.speed * dt * (Math.cos(p.beta) < 0 ? -1 : 1); p.wheelF += w / .31; p.wheelR += w / .31 * (1 + p.donut + p.slide * .3);
    const was = this.on, down = !!(f & 4); if (down !== this.down) { this.down = down; if (was) for (let i = 0; i < 26; i++) { const q = rnd() * 6.28, s = 1 + rnd() * 3; this.fx.puff(p.x + Math.cos(q) * .4, p.y + .3 + rnd(), p.z + Math.sin(q) * .4, p.vx * .4 + Math.cos(q) * s, .6 + rnd() * 1.6, p.vz * .4 + Math.sin(q) * s, .35, 1.7, .34, 1.3); } }
    this.away = !!(f & 8); this.on = true; const k = p.grounded ? Math.max(p.slide, 0) : 0; this.sT += dt * k * 26; while (this.sT > 1) { this.sT--; const j = () => rnd() - .5; this.fx.puff(p.x - Math.sin(p.yaw) * .7 + j() * .2, p.y + .1, p.z - Math.cos(p.yaw) * .7 + j() * .2, p.vx * .3 + j(), .5 + rnd(), p.vz * .3 + j(), .16, 1.15, .3 * k, 1.2); }
  }
}

/* ---------- pokój, trasa i przebieg wyścigu ---------- */
export class Duo {
  // g: to, czego wyścig potrzebuje od gry: { C, W, jobs, traffic, phys, chase, fx, snd, hap, RIDES, choose, begin, stop, leave, arm, say, cam, pipe, crashed(), playing(), brake() }
  constructor(g) {
    this.g = g; this.L = null; this.ride = 0; this.race = null; this.no = 0; this.state = 'off'; this.riv = new Rival(g.W, g.fx); this.buf = new Float32Array(NF + 3); this.ready = 0; this.swap = 0; this.seenSwap = 0; this.head = ''; this.wins = [0, 0]; this.nudge = 0; this.ui();
    const h = cleanCode(location.hash.slice(1)), S = this.saved(); if (goodCode(h)) { history.replaceState(null, '', location.pathname + location.search); this.join(h, S?.code === h && S.host); } else if (S) this.join(S.code, S.host);
  }
  get on() { return !!this.race; }                 // trwa wyścig albo odliczanie
  get open() { return this.state !== 'off'; }      // jest pokój albo ekran pokoju
  get time() { return this.race ? (this.L.host ? now() - this.race.at : this.L.peerNow() - this.race.at) / 1000 : 0; } // sekundy od startu na wspólnym zegarze
  saved() { for (const s of ['sessionStorage', 'localStorage']) try { const o = JSON.parse(window[s].getItem('oslodrift.duo')); if (o && goodCode(o.code) && Date.now() - o.t < KEEP) return o; } catch { } return null; }
  keep(o) { for (const s of ['sessionStorage', 'localStorage']) try { o ? window[s].setItem('oslodrift.duo', JSON.stringify({ ...o, t: Date.now() })) : window[s].removeItem('oslodrift.duo'); } catch { } }

  join(code, host) {
    this.L?.close(); code = cleanCode(code); this.keep({ code, host }); this.state = 'room'; this.head = ''; this.wins = [0, 0]; this.no = this.ready = this.swap = this.seenSwap = 0; this.ride = this.g.ride(); this.riv.clear();
    this.L = new Link(code, host, { state: m => this.heard(m), move: (t, a) => this.riv.push(t, a), change: () => this.draw() }); this.tell(); this.draw();
  }
  tell(o = {}) { this.L?.share({ ride: this.ride, ready: this.ready, swap: this.swap, race: this.L.host ? this.plan || null : null, fin: this.fin || null, no: this.no, ...o }); }
  quit() { this.L?.close(); this.L = null; this.keep(null); const was = this.race; this.end(); this.state = 'off'; this.plan = this.fin = null; this.draw(); if (was || this.played) { this.played = false; this.g.leave(); } }
  setRide(k) { if (k === this.ride && this.g.ride() === k) return; this.ride = k; if (!this.race) this.g.choose(k); this.draw(); }

  // stan drugiego gracza; przychodzi w kółko, więc wszystko tu musi dać się powtórzyć
  heard(m) {
    const L = this.L, T = m; if (!L) return; if (this.state === 'room' && !this.met) { this.met = true; this.g.hap.hit(60, .7); this.g.snd.ding(1); }
    if (L.host) { if (this.lastSwap === undefined || (T.swap | 0) < this.lastSwap) this.lastSwap = 0; if ((T.swap | 0) > this.lastSwap) { this.lastSwap = T.swap | 0; if (!this.race) { this.ready = 0; this.setRide(1 - this.ride); this.tell(); } }
      if (!this.race && this.ready === this.no + 1 && T.ready === this.no + 1 && T.no <= this.no) { this.plan = { id: this.no + 1, seed: 1 + rnd() * 2e9 | 0, route: this.route(), at: now() + COUNT * 1000 + 600 }; if (this.plan.route) { this.tell(); this.start(this.plan); } else this.plan = null; } }
    else { if (T.ride === 0 || T.ride === 1) this.setRide(1 - T.ride); if (!this.race) { const r = T.race, adopt = () => { if (T.no !== this.no) { this.no = T.no | 0; this.ready = 0; this.tell(); } }; if (r && r.id > this.no) { if (L.off !== null && L.pings.length > 2) { if (this.fair(r) && r.at - L.peerNow() > -8000) this.start(r); else adopt(); } } else adopt(); } }
    if (this.race && T.fin && T.fin.id === this.race.id && !this.race.their) { this.race.their = +T.fin.ms || 0; if (!this.race.mine) this.g.say(this.race.their < 0 ? 'Rywal odpuścił' : 'Rywal jest na mecie'); }
    if (this.race && T.no < this.race.id && T.ready < this.race.id && this.time > 10) this.race.gone = true; // odświeżył stronę w trakcie
    this.draw();
  }
  fair(r) { const N = this.g.jobs.nodes, q = r.route; return Number.isFinite(r.at) && q && Array.isArray(q.n) && q.n.length > 3 && q.n.length < 60 && q.n.every(k => N.has(k)) && q.n.every((k, i) => !i || this.edge(q.n[i - 1], k)) && Number.isFinite(q.s); }

  /* ---------- trasa: 1,8 do 2,4 km ulicami, bez powtórek i bez deptaka ---------- */
  edge(a, b) { return this.g.jobs.adj.get(a)?.find(o => o.to === b)?.e; }
  route() {
    const { C, W, jobs } = this.g, busy = new Set(this.g.traffic.cars.slice(0, 10).map((c, i) => C.edges[(i * 7 + 3) % C.edges.length])); let best = null, bs = -1e9;
    for (let n = 0; n < 500; n++) {
      const e0 = C.edges[rnd() * C.edges.length | 0]; if (e0.row === 3 || e0.L < 62 || busy.has(e0)) continue; const f = rnd() < .5, K = f ? [e0.a + '', e0.b + ''] : [e0.b + '', e0.a + ''], used = new Set([e0]), want = 1800 + rnd() * 600; let len = e0.L, turns = 0, dir = [e0.t[0] * (f ? 1 : -1), e0.t[1] * (f ? 1 : -1)], ok = true, rep = 0;
      while (len < want) { const k = K.at(-1), A = jobs.nodes.get(k), O = jobs.adj.get(k).filter(o => !used.has(o.e) && o.e.row !== 3).map(o => { const B = jobs.nodes.get(o.to), l = hyp(B[0] - A[0], B[1] - A[1]) || 1, d = [(B[0] - A[0]) / l, (B[1] - A[1]) / l]; return { ...o, d, c: d[0] * dir[0] + d[1] * dir[1] }; }).filter(o => o.c > -.6); if (!O.length) { ok = false; break; }
        const o = O[rnd() * O.length | 0]; used.add(o.e); K.push(o.to); len += o.e.L; if (o.c < .7) turns++; if (K.indexOf(o.to) < K.length - 1) rep++; dir = o.d; }
      if (!ok || this.edge(K.at(-2), K.at(-1)).L < 60) continue; const P0 = jobs.nodes.get(K[0]), t = [e0.t[0] * (f ? 1 : -1), e0.t[1] * (f ? 1 : -1)]; let s = 0; for (let q = 14; q < 34 && !s; q += 2) if ([1, -1].every(o => { const x = P0[0] + t[0] * q - t[1] * 1.5 * o, z = P0[1] + t[1] * q + t[0] * 1.5 * o; return C.land(x, z) && !W.collide(x, z, .8, .2) && !W.collide(x + t[0] * 8, z + t[1] * 8, .8, .2); })) s = q; if (!s) continue;
      const v = -Math.abs(turns - 7) - rep * 2; if (v > bs) { bs = v; best = { n: K, s }; } if (bs > -1.5) break;
    }
    return best;
  }
  lay(q) { // tor świetlny, bramki i pola startowe z listy skrzyżowań; na obu telefonach wychodzi to samo
    const { jobs } = this.g, N = q.n.map(k => jobs.nodes.get(k)), e = this.edge(q.n[0], q.n[1]), U = (a, b) => { const l = hyp(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; }, t = U(N[0], N[1]), S = [N[0][0] + t[0] * q.s, N[0][1] + t[1] * q.s], n = N.length, la = U(N[n - 2], N[n - 1]), T = [mix(N[n - 2][0], N[n - 1][0], .62), mix(N[n - 2][1], N[n - 1][1], .62)], end = [T[0] - la[1] * 2.6, T[1] + la[0] * 2.6], yaw = Math.atan2(t[0], t[1]);
    const way = jobs.build(null, yaw, { e, s: e.a + '' === q.n[0] ? q.s : e.L - q.s }, { r: { path: () => [...N.slice(1, n - 1), T, end] } }), gates = [], near = (x, z, from) => { let b = from, d = 1e9; for (let i = from; i < way.W.length; i++) { const v = hyp(way.W[i][0] - x, way.W[i][1] - z); if (v < d) { d = v; b = i; } } return b; };
    let i = 0, far = 0; for (let k = 1; k < n - 2; k++) { const a = N[k], b = N[k + 1], l = U(a, b)[2]; far += l; if (far < 100) continue; far = 0; const x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; i = near(x, z, i); gates.push({ x, z, i, s: way.D[i] }); } gates.push({ x: T[0], z: T[1], i: way.W.length - 1, s: way.D.at(-1), end: true });
    const grid = [1, -1].map(o => [S[0] - t[1] * 1.5 * o, S[1] + t[0] * 1.5 * o, yaw]); return { way, gates, grid, len: way.D.at(-1) };
  }

  /* ---------- przebieg ---------- */
  start(r) {
    const { g, L } = this, q = this.lay(r.route); this.no = r.id; this.ready = 0; this.fin = null; this.head = ''; this.played = true; this.race = { ...q, id: r.id, at: r.at, gate: 0, s: 0, mine: 0, their: 0, over: 0, said: 9, big: null }; this.riv.clear(); this.nudge = 0;
    g.choose(this.ride); g.phys.S = RACE; const p = q.grid[L.host ? 0 : 1]; g.begin(p); g.traffic.race({ seed: r.seed, now: () => this.time }); const J = g.jobs; J.reset(); J.goal = J.way = q.way; q.way.q = q.way; J.mesh(); this.state = 'race'; this.dress(true); this.tell(); this.draw();
  }
  end() { if (!this.race) return; const { g } = this; this.race = null; this.dress(false); g.traffic.race(null); g.jobs.reset(); g.choose(this.ride); this.big(null); $('tag').style.opacity = 0; this.riv.on = false; }
  // światło stopu jest wspólne dla wszystkich materiałów, więc na czas rysowania rywala podstawiamy jego hamulec
  dress(on) { const o = this.g.RIDES[1 - this.ride].bike, me = this; let was = 0; this.rb = on ? o : null; o.root.traverse(q => { if (!q.isMesh) return; if (on) { q.onBeforeRender = (a, b, c, d, m) => { was = G.uBrake.value; G.uBrake.value = me.riv.brk; m.uniformsNeedUpdate = true; }; q.onAfterRender = (a, b, c, d, m) => { G.uBrake.value = was; m.uniformsNeedUpdate = true; }; } else { delete q.onBeforeRender; delete q.onAfterRender; } }); o.root.visible = false; }
  locked() { return this.on && this.time < 0; }
  finish(ms) { const R = this.race; R.mine = ms; this.fin = { id: R.id, ms }; this.tell(); this.g.snd.ding(ms > 0 ? 1 : 3); this.g.hap.hit(120, 1); if (ms > 0) this.g.say(R.their > 0 && R.their < ms ? 'Meta, drugie miejsce' : 'Meta!'); }
  // wynik: czasy obu, -1 to poza trasą albo rezygnacja
  result(left) {
    const { mine: a, their: b } = this.race, me = left || b < 0 && a > 0 || a > 0 && a < b, tie = !left && a === b; if (!tie) this.wins[me ? 0 : 1]++;
    this.head = left ? 'Rywal wyszedł, wygrywasz' : a < 0 && b < 0 ? 'Nikt nie dojechał' : tie ? 'Remis' : me ? 'Wygrywasz' : 'Tym razem rywal'; this.sub = left ? '' : a > 0 && b > 0 ? `Ty ${sec(a)}, rywal ${sec(b)}` : a > 0 ? `Twój czas ${sec(a)}, rywal nie dojechał` : b > 0 ? `Rywal ${sec(b)}, Ty poza czasem` : '';
    this.end(); this.state = 'room'; this.g.stop(); this.tell(); this.draw();
  }
  // co klatkę, także w pauzie; wysyła ruch i pilnuje końca
  pulse() {
    const { L, g } = this; if (!L) return; const R = this.race; if (!R) return; const p = g.phys, a = this.buf; F.forEach((k, i) => a[i] = p[k]); if (!g.playing()) a[4] = a[5] = a[16] = a[15] = 0; /* w pauzie motocykl stoi */ a[NF] = (p.grounded ? 1 : 0) | (p.shiftT ? 2 : 0) | (g.crashed() ? 4 : 0) | (g.playing() ? 0 : 8) | (g.brake() ? 16 : 0) | (p.footSide < 0 ? 32 : 0); a[NF + 1] = R.s; a[NF + 2] = R.id; L.move(a);
    const t = this.time; if (L.st === 'wyszedł' || R.gone) { if (R.mine > 0 && R.their) return this.result(); return this.result(true); }
    // po pierwszym na mecie trasa zamyka się po minucie
    const first = Math.min(R.mine > 0 ? R.mine : 1e9, R.their > 0 ? R.their : 1e9) / 1000; if (first < 1e6 && t > first + LATE && !R.mine) this.finish(-1); if (first < 1e6 && t > first + LATE + 4 && !R.their) R.their = -1;
    if (R.mine && R.their) { R.over = R.over || now(); if (now() - R.over > 1700) this.result(); }
  }
  // co krok gry: rywal, bramki, przepychanka
  update(dt, t) {
    const R = this.race; if (!R) return; const { g } = this, p = g.phys, J = g.jobs, T = this.time, w = R.way; this.riv.update(dt); const o = this.riv, q = o.p, show = o.on && !o.down; this.rb.root.visible = show; if (show) this.rb.update(q, dt, t);
    const c = Math.ceil(-T); if (T < 0 && c < R.said && c <= 3) { R.said = c; this.big(c); g.snd.ding(2); g.hap.hit(25, .5); } else if (T >= 0 && R.said > 0) { R.said = 0; this.big('Jazda!'); g.snd.ding(1); g.hap.hit(90, 1); setTimeout(() => { if (this.race === R) this.big(null); }, 900); }
    if (T > 0 && !R.mine) {
      const n = R.gates[R.gate], a = R.px || [p.x, p.z], bx = p.x - a[0], bz = p.z - a[1], l2 = bx * bx + bz * bz, u = l2 && l2 < 100 ? cl(((n.x - a[0]) * bx + (n.z - a[1]) * bz) / l2) : 1, d = hyp(n.x - a[0] - bx * u, n.z - a[1] - bz * u);
      if (d < 11.5 && !g.crashed()) { R.gate++; w.i = Math.max(w.i, n.i); if (n.end) { this.finish(Math.max(1, Math.round(T * 1000))); R.gate--; } else { g.snd.ding(0); g.hap.hit(30, .6); } }
    }
    R.px = [p.x, p.z]; J.track(dt, p); const n = R.gates[R.gate], lo = R.gate ? R.gates[R.gate - 1].s : 0, dn = hyp(n.x - p.x, n.z - p.z); R.s = R.mine > 0 ? R.len : cl(w.off < 18 ? w.s : n.s - dn, lo, n.s); R.lost = T > 2 && w.off > 30;
    // tor i bramki
    const M = J.trail, A = M.material.uniforms; J.vis += ((R.mine ? 0 : 1) - J.vis) * Math.min(1, dt * 6); M.visible = J.vis > .02; A.uS.value = w.s; A.uA.value = J.vis; A.uC.value.setRGB(.10, 1.75, .62, THREE.LinearSRGBColorSpace);
    J.marks.forEach((m, i) => { const e = i < 2 && !R.mine ? R.gates[R.gate + i] : null; m.visible = !!e; if (!e) return; m.position.set(e.x, .03, e.z); m.wall.scale.set(9, e.end ? 16 : 7, 9); m.ring.scale.setScalar(9); for (const k of m.children) { k.material.uniforms.uC.value.setRGB(...(e.end ? [2.2, 2.1, 1.9] : [2.3, 1.25, .16]), THREE.LinearSRGBColorSpace); k.material.uniforms.uA.value = i ? .10 : k === m.ring ? .5 : .26; } });
    // lekka przepychanka bok w bok zamiast twardego zderzenia: przy opóźnieniu sieci tylko taka jest uczciwa
    this.nudge = Math.max(0, this.nudge - dt); if (show && T > 0 && !g.crashed() && Math.abs(q.y - p.y) < 1) { const dx = p.x - q.x, dz = p.z - q.z, s = Math.sin(p.yaw), c = Math.cos(p.yaw), lon = dx * s + dz * c, lat = dx * c - dz * s; if (Math.abs(lon) < 1.8 && Math.abs(lat) < .72) { const k = Math.sign(lat || 1), f = (.72 - Math.abs(lat)) * 16 * dt; p.vx += c * k * f; p.vz -= s * k * f; if (this.nudge <= 0 && p.speed > 3) { this.nudge = .5; p.vx += c * k * 1.1; p.vz -= s * k * 1.1; g.snd.clang(.35); g.hap.hit(60, .7); g.chase.shake = Math.max(g.chase.shake, .3); } } }
  }
  /* ---------- napisy w czasie jazdy ---------- */
  // pakiet opisuje rywala sprzed chwili, więc doliczamy drogę, którą zdążył przejechać; dzięki temu oba telefony pokazują to samo miejsce
  gap() { const l = this.riv.b.at(-1), a = l?.a, R = this.race; if (!a || a[NF + 2] !== R.id) return 0; const age = this.L.off === null || a[NF] & 12 ? 0 : cl((this.L.peerNow() - l.ms) / 1000, 0, .6); return R.s - (R.their > 0 ? R.len : cl(a[NF + 1] + hyp(a[4], a[5]) * age, 0, R.len)); }
  hud() { const R = this.race, d = this.gap(), m = Math.abs(Math.round(d)), T = this.time, L = this.L, late = R.their > 0 && !R.mine ? Math.max(0, Math.ceil(R.their / 1000 + LATE - T)) : 0; return { race: 1, go: !R.mine, drop: 0, n: 0, done: 0, txt: R.mine > 0 ? 'Meta' : `Miejsce ${R.their > 0 || d < -.5 ? 2 : 1} z 2`, d: Math.max(0, Math.round((R.len - R.s) / 10) * 10), sub: L.st !== 'jest' || now() - this.riv.seen > 2500 && T > 1 ? 'Rywal: słabe połączenie' : R.mine ? 'Czekam na rywala' : late ? `Rywal na mecie, masz ${late} s` : R.lost ? 'Wróć na zieloną trasę' : this.riv.down ? 'Rywal leży' : this.riv.away ? 'Rywal ma pauzę' : m < 3 ? 'Łeb w łeb' : `Rywal ${m} m ${d > 0 ? 'za Tobą' : 'przed Tobą'}` }; }
  map(g, f, s) { const R = this.race; if (!R.mine) { const n = R.gates[R.gate]; let [x, y] = f(n.x, n.z); const dx = x - s / 2, dy = y - s / 2, l = hyp(dx, dy), m = s * .43; if (l > m) { x = s / 2 + dx / l * m; y = s / 2 + dy / l * m; } g.fillStyle = n.end ? '#fff' : '#ffc72e'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); } if (this.riv.on) { let [x, y] = f(this.riv.p.x, this.riv.p.z); const dx = x - s / 2, dy = y - s * .6, l = hyp(dx, dy), k = Math.min(1, s * .36 / (l || 1)); g.fillStyle = '#0d1114'; g.beginPath(); g.arc(s / 2 + dx * k, s * .6 + dy * k, 11, 0, 7); g.fill(); g.fillStyle = '#4cc3ff'; g.beginPath(); g.arc(s / 2 + dx * k, s * .6 + dy * k, 8, 0, 7); g.fill(); } }
  // podpis nad rywalem
  label(cam) { const e = $('tag'), o = this.riv, st = $('stage'); if (!this.race || !o.on) { e.style.opacity = 0; return; } const v = this.v ||= new THREE.Vector3(); v.set(o.p.x, o.p.y + 1.95, o.p.z); const D = v.distanceTo(cam.position); v.project(cam); const vis = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05 && D < 260 && !this.g.crashed(); e.style.opacity = vis ? cl((D - 3) / 3, .0, 1) : 0; if (!vis) return; let y = .5 - v.y * .5; y = mix(Math.min(y, .24), y, cl((Math.abs(v.x) - .16) / .12)); /* nie chowa się za własnym plecakiem */ e.style.transform = `translate(${((v.x * .5 + .5) * st.offsetWidth).toFixed(1)}px,${(y * st.offsetHeight).toFixed(1)}px) translate(-50%,-100%)`; const n = NAMES[1 - this.ride]; if (n !== this.tagN) e.textContent = this.tagN = n; }
  big(t) { const e = $('count'); if (t === null) { e.classList.remove('on'); return; } e.textContent = t; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }

  /* ---------- ekran pokoju ---------- */
  ui() {
    $('duo').onclick = () => { if (!canDuo) { window.open(HOME, '_blank'); return; } this.state = 'ask'; this.draw(); }; $('duo').hidden = !this.g.jobs;
    $('d-new').onclick = () => this.join(newCode(), true); $('d-x').onclick = () => this.quit();
    const go = () => { const c = cleanCode($('d-in').value); if (goodCode(c)) { $('d-in').blur(); this.join(c, false); } else { $('d-err').textContent = 'Kod ma 6 znaków'; $('d-in').focus(); } }; $('d-join').onclick = go; $('d-in').onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') go(); }; $('d-in').oninput = () => { $('d-err').textContent = ''; };
    $('d-send').onclick = async () => { const url = (/\.github\.io$/.test(location.hostname) || /^(localhost|127\.)/.test(location.hostname) ? location.origin + location.pathname : HOME) + '#' + this.L.code; try { if (navigator.share && matchMedia('(pointer:coarse)').matches) { await navigator.share({ title: 'Oslo Drift', text: 'Ścigamy się po Oslo? Kod pokoju: ' + this.L.code, url }); return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(url); $('d-send').textContent = 'Link skopiowany'; } catch { $('d-send').textContent = url; } };
    $('d-swap').onclick = () => { if (this.race || !this.L) return; this.ready = 0; if (this.L.host) this.setRide(1 - this.ride); else this.swap++; this.tell(); this.draw(); };
    $('d-go').onclick = () => { this.g.arm(); this.ready = this.ready ? 0 : this.no + 1; this.tell(); if (this.L.theirs) this.heard(this.L.theirs); this.draw(); };
  }
  draw() {
    const B = $('duobox'), L = this.L, show = this.state === 'ask' || this.state === 'room'; B.hidden = !show; document.documentElement.classList.toggle('two', this.open); document.documentElement.classList.toggle('dbox', show); if (!show) return; const st = L?.st, met = L && L.theirs && st !== 'wyszedł'; if (!met) this.met = false;
    B.className = this.state === 'ask' ? 'ask' : met ? 'pair' : L.host ? 'wait' : 'seek'; const set = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
    set('d-h', this.state === 'ask' ? 'Wyścig we dwoje' : !met ? (L.full ? 'Pokój jest zajęty' : st === 'wyszedł' ? 'Rywal wyszedł' : L.host ? 'Wyślij link rywalowi' : 'Szukam pokoju') : this.head || 'Jesteście w pokoju');
    set('d-p', this.state === 'ask' ? 'Każdy gra na swoim telefonie. Załóż pokój i wyślij link albo wpisz kod od znajomego.' : !met ? (L.full ? 'Jedzie tam już dwoje graczy.' : L.host ? 'Pokój czeka, aż rywal otworzy link. Nie zamykaj gry.' : 'Osoba, która założyła pokój, musi mieć otwartą grę.') : st === 'zerwane' ? 'Tracę połączenie z rywalem, próbuję wrócić…' : this.head ? this.sub : 'Kto pierwszy przejedzie trasę, wygrywa. Obie maszyny mają te same osiągi.');
    set('d-code', L ? L.code : ''); if (met) { set('d-me', NAMES[this.ride]); set('d-him', NAMES[1 - this.ride]); const n = this.no + 1, a = this.ready === n, b = L.theirs.ready === n; set('d-mes', a ? 'gotowe' : ''); set('d-hims', b ? 'gotowe' : ''); set('d-w', this.wins[0] + this.wins[1] ? `${this.wins[0]} : ${this.wins[1]}` : 'na'); set('d-go', a ? (b ? 'Startujemy…' : 'Czekam na rywala…') : this.no ? 'Rewanż' : 'Gotowe'); $('d-go').classList.toggle('on', a); set('d-net', L.rtt === null ? '' : `${L.direct ? 'Połączenie bezpośrednie' : 'Połączenie przez serwer'}, ${Math.round(L.rtt)} ms`); }
    else if (L && $('d-send').textContent === '') set('d-send', 'Wyślij link');
    set('d-x', this.state === 'ask' ? 'Wróć' : 'Wyjdź z pokoju');
  }
}
