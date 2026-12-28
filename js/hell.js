// Śmierć gracza: żniwiarz łapie ciało w locie na kosę i wciąga je przez ulicę do krateru z magmą.
// Dziura jest prawdziwa: shader jezdni wycina ją według G.uPit (środek i promień), a pod spodem leży ta siatka.
import * as THREE from 'three';
import { G, pitMaterial, flameMaterial, emberMaterial } from './materials.js';
import { wrapPi } from './physics.js';
const V3 = THREE.Vector3, Q4 = THREE.Quaternion, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const PIT_R = 2.5, LAVA = -3.6; const HOOK = [-.42, .80, 0], UP = new V3(0, 1, 0);

export class Hell {
  // io: { crash, reaper, W, C, road(bool), snd, hap, chase, fx }
  constructor(scene, io) {
    Object.assign(this, io); this.on = false; this.st = ''; this.h = new V3(); this.tg = new V3(); this.a = new V3(); this.b = new V3(); this.q = new Q4(); this.q1 = new Q4(); this.pt = 0; const g = this.root = new THREE.Group(); scene.add(g); g.visible = false;
    const add = (geo, m, o) => { const x = new THREE.Mesh(geo, m); x.frustumCulled = false; x.renderOrder = o; x.userData.noShadow = x.userData.noRefl = 1; g.add(x); return m; };
    // profil leja: [promień względem krawędzi dziury, głębokość, 1 = lawa]
    const N = 84, R = [[1.42, -.03, 0], [1.26, .05, 0], [1.10, .17, 0], [1.0, .20, 0], [.965, .02, 0], [.95, -.18, 0], [.90, -.55, 0], [.87, -1.0, 0], [.83, -1.5, 0], [.81, -2.0, 0], [.77, -2.6, 0], [.75, -3.1, 0], [.72, -3.75, 0], [.80, LAVA, 1], [.60, LAVA, 1], [.42, LAVA, 1], [.24, LAVA, 1], [.10, LAVA, 1], [0, LAVA, 1]], P = [], F = [], I = [];
    R.forEach(([r, y, f], j) => { for (let i = 0; i <= N; i++) { P.push(i / N * Math.PI * 2, r, y); F.push(f); if (i < N && j < R.length - 1 && R[j + 1][2] === f) { const a = j * (N + 1) + i, b = a + N + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } } });
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); pg.setAttribute('aF', new THREE.Float32BufferAttribute(F, 1)); pg.setIndex(I);
    const quads = n => { const q = new THREE.InstancedBufferGeometry(), s = new Float32Array(n * 4); q.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); q.setIndex([0, 1, 2, 0, 2, 3]); for (let i = 0; i < s.length; i++) s[i] = Math.random(); q.setAttribute('iS', new THREE.InstancedBufferAttribute(s, 4)); q.instanceCount = n; return q; };
    this.mats = [add(pg, pitMaterial(), 0), add(quads(30), flameMaterial(), 5.2), add(quads(190), emberMaterial(), 5.4)];
  }
  // na próbę przy wczytywaniu, żeby pierwsza śmierć niczego nie kompilowała
  warm(on, x = 0, y = 0, z = 0) { this.root.visible = on; this.road(on); G.uPit.value.set(x, y, z, on ? .4 : 0); }
  // miejsce na krater: kawałek pustej, płaskiej ulicy niedaleko, najchętniej tam, dokąd leci ciało
  spot(x, z, dx, dz) {
    const W = this.W, C = this.C, bk = this.crash.bm.elements, base = Math.atan2(dx, dz); let best = null, bs = 1e9;
    for (const d of [5.5, 7, 4.2, 9, 11.5, 15, 19, 24]) { if (best && bs < d * .5) break; for (const a of [0, .35, -.35, .8, -.8, 1.3, -1.3, 1.9, -1.9, 2.5, -2.5, 3.14]) {
      const px = x + Math.sin(base + a) * d, pz = z + Math.cos(base + a) * d; if (!C.land(px, pz)) continue; const h = W.height(px, pz, 1); let bad = Math.abs(d - 6) * .5 + Math.abs(a) * 1.1 + (h > .06 ? 5 : 0), ok = h > -.05;
      for (let i = 0; i < 8 && ok; i++) { const qx = px + Math.sin(i * .785) * 2.7, qz = pz + Math.cos(i * .785) * 2.7, k = Math.abs(W.height(qx, qz, 1) - h); if (!C.land(qx, qz) || k > .2) ok = false; else if (k > .04) bad += 1.5; }
      if (!ok) continue; if (W.solid(px, pz, 3.1, h + .3)) continue; const c = W.collide(px, pz, 3.0, h + .2); if (c) bad += c.p.top > 1.5 ? 14 : 8; for (const f of [.3, .6, .85]) if (W.solid(x + (px - x) * f, z + (pz - z) * f, .4, 1)) bad += 12; if (Math.hypot(px - bk[12], pz - bk[14]) < 3.6) bad += 4;
      if (bad < bs) { bs = bad; best = [px, h, pz]; } } }
    return best;
  }
  begin(hit, safe) {
    const c = this.crash, r = this.reaper, sp = Math.hypot(hit.vx, hit.vz), yaw = sp > 1 ? Math.atan2(hit.vx, hit.vz) : this.chase.yaw; this.on = true; this.st = 'fly'; this.T = this.real = this.g = 0; this.r = 0; this.pit = false; this.safe = safe; this.caught = false; this.sp = -1; this.Tc = hit.tall ? .36 : .52; this.dir = yaw; this.pt = Math.random() * 20;
    // jeśli gonił gracza, rusza z miejsca; inaczej wyłania się jako duch zza kamery
    const s = Math.sin(yaw), k = Math.cos(yaw), near = r.on && Math.hypot(r.x - c.pos.x, r.z - c.pos.z) < 24, sd = Math.random() < .5 ? -1 : 1; if (!near) { r.x = c.pos.x - s * 13 + k * sd * 3.2; r.z = c.pos.z - k * 13 - s * sd * 3.2; r.y = Math.max(0, this.W.height(r.x, r.z, 1)); r.yaw = yaw; r.ph = 1; r.lean = 0; this.snd.bell(); }
    this.ph0 = r.ph; this.s0 = new V3(r.x, r.y, r.z); r.take(); c.hell = this; this.hap.hit(60, .6);
  }
  end() { if (!this.on) return; this.on = false; this.st = ''; this.crash.hell = null; this.root.visible = false; this.road(false); G.uPit.value.w = 0; this.reaper.reset(); }
  // tempo czasu: lot jak zawsze w zwolnieniu, chwila bezruchu przy złapaniu, potem coraz szybciej w dół
  pace(real, fly) { this.real += real; if (!this.caught) return fly; this.g += real; return this.g < .13 ? .05 : this.st === 'close' ? 1 : this.sp >= 0 ? .55 : this.tau > this.D * .62 ? .24 : .34 + .34 * ss(.13, .9, this.g); }
  hook(o) { return this.reaper.scy.localToWorld(o.set(...HOOK)); }
  step(dt, real) { // przed krokiem fizyki
    if (!this.on) return; const c = this.crash, r = this.reaper, W = this.W; this.T += dt; this.pt += dt * .5 + real * .5; const chest = this.a.setFromMatrixPosition(c.ms[1]);
    if (!this.pit && this.T > this.Tc * .45) { const v = c.last[2], l = Math.hypot(v.x, v.z), a = l > 2 ? [v.x, v.z] : [Math.sin(this.dir), Math.cos(this.dir)], q = this.spot(chest.x, chest.z, ...a) || (this.safe ? [this.safe[0], W.height(this.safe[0], this.safe[1], 1), this.safe[1]] : [chest.x, Math.max(0, W.height(chest.x, chest.z, 1)), chest.z]); this.h.set(...q); this.pit = true; this.root.visible = true; this.road(true); this.snd.quake(); this.hap.hit(300, .7); }
    if (this.pit) { const to = this.st === 'close' && this.sp > .55 ? 0 : 1; this.r = clamp(this.r + (to ? real / .95 : -real / .6), 0, 1); const e = to ? 1 - (1 - this.r) ** 3 : ss(0, 1, this.r); G.uPit.value.set(this.h.x, this.h.y, this.h.z, PIT_R * e); if (to && this.r < 1 || !to && this.r > 0) { this.chase.shake = Math.max(this.chase.shake, .42); this.dust(real, e); } c.swallow(this.h, PIT_R * e); }
    for (const m of this.mats) { m.uniforms.uPt.value = this.pt; if (m.uniforms.uSp) m.uniforms.uSp.value = this.sp; }
    if (this.st === 'fly') {
      const u = clamp(this.T / this.Tc, 0, 1); r.act = u < .72 ? 'raise' : 'hook'; r.ph = this.ph0 * (1 - ss(.45, .85, u)); this.hook(this.b); const ox = this.b.x - r.x, oy = this.b.y - r.y, oz = this.b.z - r.z, x = this.s0.x + (chest.x - ox - this.s0.x) * u, z = this.s0.z + (chest.z - oz - this.s0.z) * u, gr = Math.max(this.s0.y, W.height(x, z, 1)), y = gr + (Math.max(gr, chest.y - oy) - gr) * ss(.45, 1, u); this.ride(dt, x, y, z, 0);
      if (u >= 1) { this.st = 'drag'; this.caught = true; this.tau = 0; r.act = 'hold'; c.grab(); this.hook(this.tg); this.off = new V3().copy(chest).sub(this.tg); this.snd.clang(1.3); this.snd.whoosh(1); this.hap.hit(180, 1); this.chase.shake = 1; this.q.setFromRotationMatrix(c.ms[1]); this.p0 = new V3(r.x, r.y, r.z); const d = Math.hypot(this.h.x - r.x, this.h.z - r.z), f = Math.min(3.4, d * .4); this.p1 = new V3(r.x + Math.sin(r.yaw) * f, r.y + 1.7, r.z + Math.cos(r.yaw) * f); this.D = 1.05 + d * .035; }
    } else if (this.st === 'drag') {
      this.tau += dt; const s = clamp(this.tau / this.D, 0, 1.25), i = 1 - s, w0 = i * i * i, w1 = 3 * i * i * s, w2 = 3 * i * s * s, w3 = s * s * s, H = this.h, x = s < 1 ? this.p0.x * w0 + this.p1.x * w1 + H.x * (w2 + w3) : H.x, z = s < 1 ? this.p0.z * w0 + this.p1.z * w1 + H.z * (w2 + w3) : H.z, y = this.p0.y * w0 + this.p1.y * w1 + (H.y + 4.2) * w2 + (H.y - 9.5) * w3;
      this.ride(dt, x, y, z, 1); if (this.sp < 0 && r.y < this.h.y + LAVA + 1.3) { this.sp = 0; this.snd.lava(); this.hap.hit(420, 1); this.chase.shake = 1; }
      if (chest.y < this.h.y + LAVA - .9) { this.st = 'close'; r.root.visible = false; r.state = 'gone'; this.sp = Math.max(this.sp, 0); }
    }
    if (this.st === 'drag' || this.st === 'close') { if (this.st === 'drag') { this.hook(this.tg); const k = Math.exp(-this.tau * 7); this.tg.addScaledVector(this.off, k); this.q1.setFromAxisAngle(UP, r.yaw + .5); this.q.slerp(this.q1, 1 - Math.exp(-dt * 5)); } c.drag(this.tg, this.q, dt); }
    if (this.sp >= 0) this.sp += dt; if (this.st === 'close' && this.r <= 0) c.done = true;
  }
  // postaw żniwiarza w punkcie toru: przód patrzy tam, dokąd jedzie
  ride(dt, x, y, z, dive) {
    const r = this.reaper, dx = x - r.x, dy = y - r.y, dz = z - r.z, l = Math.hypot(dx, dz); if (dt > 0) { const v = Math.hypot(l, dy) / dt; if (l > .01 * dive && l / dt > 2) { const w = wrapPi(Math.atan2(dx, dz) - r.yaw) * (1 - Math.exp(-dt * (dive ? 5 : 14))); r.yaw += w; r.lean += (clamp(w / dt * .12, -.5, .5) - r.lean) * Math.min(1, dt * 8); } r.v += (v - r.v) * Math.min(1, dt * 12); const p = clamp(Math.atan2(-dy, l), -.55, 1.38); r.pitch += (p - r.pitch) * (1 - Math.exp(-dt * (dive ? 9 : 5))); }
    r.x = x; r.y = y; r.z = z; r.t += dt; r.draw(dt, Math.min(r.v, 30));
  }
  dust(real, e) { this.dt = (this.dt || 0) + real * 60; while (this.dt > 1) { this.dt--; const a = Math.random() * 6.28, q = PIT_R * e * (.9 + Math.random() * .3), s = .6 + Math.random() * 1.6; this.fx.puff(this.h.x + Math.cos(a) * q, this.h.y + .12, this.h.z + Math.sin(a) * q, Math.cos(a) * s, .6 + Math.random() * 1.5, Math.sin(a) * s, .22, 1.3, .30, 1.1); } }
  // kamera: ile się cofnąć i podnieść, żeby było widać dno krateru
  view() { const k = this.pit ? ss(0, .5, this.r) : 0; this.vk = (this.st === 'close' ? 1 : k * (this.caught ? 1 : .55)); return this.vk; }
}
