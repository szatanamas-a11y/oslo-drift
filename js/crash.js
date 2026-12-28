// Wypadek na silniku Jolt Physics (Jorrit Rouwe, MIT): ciało kierowcy to 13 brył połączonych stawami, motocykl to osobna bryła,
// a dookoła stoją prawdziwe ściany, latarnie i auta z miasta. Czas zwalnia na czas lotu.
import { PACK } from './pack.js';
import * as THREE from 'three';
const V3 = THREE.Vector3, Q4 = THREE.Quaternion, M4 = THREE.Matrix4, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ONE = new V3(1, 1, 1);
// układ brył: 0 miednica, 1 klatka, 2 głowa, potem dla każdej strony: ramię, przedramię, udo, łydka, stopa
const STATIC = 0, BODY = 1, BIKE = 2, FREE = 3, HELL = 4; // HELL przechodzi przez wszystko, także przez ulicę
// BODY nie zderza się z motocyklem, dopóki z niego nie spadnie (FREE)
export const CRASH_V = 8; // m/s prostopadle do przeszkody: ok. 29 km/h

export class Crash {
  constructor(W, C) { this.W = W; this.C = C; this.on = false; this.J = null; this.pos = new V3(); this.hits = []; }
  async load() {
    if (this.J || this.wait) return; this.wait = true;
    try { const J = await (await import('./jolt.js')).default(), F = new J.ObjectLayerPairFilterTable(5);
      for (const [a, b] of [[STATIC, BODY], [STATIC, BIKE], [STATIC, FREE], [BODY, BODY], [FREE, FREE], [FREE, BIKE]]) F.EnableCollision(a, b);
      const bp = new J.BroadPhaseLayerInterfaceTable(5, 2), l0 = new J.BroadPhaseLayer(0), l1 = new J.BroadPhaseLayer(1); bp.MapObjectToBroadPhaseLayer(STATIC, l0); for (const k of [BODY, BIKE, FREE, HELL]) bp.MapObjectToBroadPhaseLayer(k, l1); J.destroy(l0); J.destroy(l1);
      const s = new J.JoltSettings(); s.mObjectLayerPairFilter = F; s.mBroadPhaseLayerInterface = bp; s.mObjectVsBroadPhaseLayerFilter = new J.ObjectVsBroadPhaseLayerFilterTable(bp, 2, F, 5); s.mMaxBodies = 512; s.mMaxBodyPairs = 2048; s.mMaxContactConstraints = 1024; s.mMaxWorkerThreads = 0;
      this.ji = new J.JoltInterface(s); J.destroy(s); this.ps = this.ji.GetPhysicsSystem(); this.bi = this.ps.GetBodyInterface(); this.J = J;
    } catch (e) { this.err = String(e); } // bez Jolta zostaje zwykłe odbicie
  }
  // tmp: obiekty Jolta trzeba zwalniać ręcznie, więc zbieramy je na czas budowania
  v(a, b, c) { const q = new this.J.Vec3(a, b, c); this.tmp.push(q); return q; }
  r(p) { const q = new this.J.RVec3(p.x, p.y, p.z); this.tmp.push(q); return q; }
  q(o) { const q = new this.J.Quat(o.x, o.y, o.z, o.w); this.tmp.push(q); return q; }
  shape(s) { this.tmp.push(s); const r = s.Create(); this.tmp.push(r); if (r.HasError()) throw Error(r.GetError().c_str()); return r.Get(); }
  capsule(half, rad, off, rot) { const J = this.J; return this.shape(new J.RotatedTranslatedShapeSettings(this.v(...off), rot ? this.q(rot) : this.q(new Q4()), new J.CapsuleShapeSettings(half, rad))); }
  add(shape, pos, rot, type, layer, o = {}) {
    const J = this.J, s = new J.BodyCreationSettings(shape, this.r(pos), this.q(rot), type, layer); s.mFriction = o.fr ?? .6; s.mRestitution = o.re ?? .1;
    if (o.mass) { s.mOverrideMassProperties = J.EOverrideMassProperties_CalculateInertia; s.mMassPropertiesOverride.mMass = o.mass; s.mMotionQuality = J.EMotionQuality_LinearCast; s.mLinearDamping = .04; s.mAngularDamping = o.ad ?? .25; s.mMaxAngularVelocity = 22; }
    if (o.group !== undefined) { s.mCollisionGroup.SetGroupFilter(this.gf); s.mCollisionGroup.SetGroupID(1); s.mCollisionGroup.SetSubGroupID(o.group); }
    const b = this.bi.CreateBody(s); J.destroy(s); this.bi.AddBody(b.GetID(), type === J.EMotionType_Static ? J.EActivation_DontActivate : J.EActivation_Activate); this.all.push(b); return b;
  }
  prism(pts, y0, y1, ox, oz) { const J = this.J, s = new J.ConvexHullShapeSettings(); s.mMaxConvexRadius = .02; for (const p of pts) for (const y of [y0, y1]) s.mPoints.push_back(this.v(p[0] - ox, y, p[1] - oz)); try { return this.shape(s); } catch { return null; } }

  // hit: { vx, vz prędkość przed uderzeniem, nx, nz normalna przeszkody, ox, oz prędkość przeszkody, k siła }
  start(phys, bike, hit) {
    const J = this.J, W = this.W, C = this.C; if (!J || this.on) return false;
    this.tmp = []; this.all = []; this.cons = []; this.cars = new Map(); this.bike = bike; this.phys = phys; const rag = this.rag = bike.rag; bike.root.updateMatrixWorld(true);
    const S = J.EMotionType_Static, D = J.EMotionType_Dynamic, px = phys.x, pz = phys.z, id = new Q4(), base = this.base = new V3(px, 0, pz);
    try {
      // cofnij wrak tyle, ile w ostatniej klatce wjechał w przeszkodę
      const frame = bike.frame.matrixWorld.clone(), bones = rag.get(), probe = [[0, .5, 1.02], [0, .4, .4], [0, .5, -.5], [.3, .9, .4], [-.3, .9, .4]].map(p => new V3(...p).applyMatrix4(frame)); probe.push(new V3().setFromMatrixPosition(bones[2])); let back = 0, bn = null;
      for (const p of probe) { const c = W.collide(p.x, p.z, .24, Math.max(phys.y, p.y - .35)); if (c && c.depth > back) { back = c.depth; bn = [c.nx, c.nz]; } }
      const sh = bn ? new V3(bn[0] * Math.min(back, 2.2), 0, bn[1] * Math.min(back, 2.2)) : new V3(), P = new V3(), Q = new Q4(), X = new V3(); const mv = m => { m.elements[12] += sh.x; m.elements[14] += sh.z; return m; }; mv(frame); bones.forEach(mv);
      // teren: płaska ulica i krawężniki, a przy nabrzeżu i Operze siatka wysokości
      let flat = true; for (let i = -7; i <= 7 && flat; i++) for (let j = -7; j <= 7; j++) { const h = W.height(px + i * 6, pz + j * 6, phys.y); if (h < -.01 || h > .14) { flat = false; break; } }
      if (flat) { this.add(this.shape(new J.BoxShapeSettings(this.v(90, 1, 90), .05)), new V3(px, -1, pz), id, S, STATIC, { fr: .75, re: .15 }); for (const s of C.slabs) if (s.bb[0] < px + 60 && s.bb[2] > px - 60 && s.bb[1] < pz + 60 && s.bb[3] > pz - 60) { const q = this.prism(s.pts, -.5, .13, px, pz); if (q) this.add(q, base, id, S, STATIC, { fr: .75, re: .15 }); } }
      else { const N = 96, st = 1.1, hf = new J.HeightFieldShapeSettings(), o = -N / 2 * st; hf.mOffset = this.v(o, 0, o); hf.mScale = this.v(st, 1, st); hf.mSampleCount = N; hf.mBlockSize = 4; hf.mHeightSamples.resize(N * N); const a = new Float32Array(J.HEAPF32.buffer, J.getPointer(hf.mHeightSamples.data()), N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) a[j * N + i] = W.height(px + o + i * st, pz + o + j * st, phys.y); this.add(this.shape(hf), base, id, S, STATIC, { fr: .7, re: .1 }); }
      for (const p of C.polys) if (p.bb[0] < px + 48 && p.bb[2] > px - 48 && p.bb[1] < pz + 48 && p.bb[3] > pz - 48) { const q = this.prism(p.pts, p.bot ?? -.5, this.top(p), px, pz); if (q) this.add(q, base, id, S, STATIC, { fr: .4, re: p.top > 1.8 ? .62 : .45 }); }
      this.traffic(0);

      // motocykl
      const cs = new J.StaticCompoundShapeSettings(), bx = (x, y, z, a, b, c, r = id) => cs.AddShape(this.v(x, y, z), this.q(r), new J.BoxShapeSettings(this.v(a, b, c), .02), 0), side = new Q4().setFromAxisAngle(new V3(0, 0, 1), Math.PI / 2);
      bx(0, .56, .08, .14, .24, .42); bx(0, .82, -.42, .10, .07, .34); bx(0, .92, .44, .34, .06, .07); for (const z of [-.69, .67]) cs.AddShape(this.v(0, .31, z), this.q(side), new J.CylinderShapeSettings(.07, .305, .02), 0);
      frame.decompose(P, Q, X); this.bb = this.add(this.shape(cs), P, Q, D, BIKE, { mass: 175, fr: .42, re: .28, ad: .35 }); this.rootRel = bike.frame.matrixWorld.clone().invert().multiply(bike.root.matrixWorld);

      // ciało
      const [uA, lA, uL, lL] = rag.L, fw = rag.fw, turnZ = new Q4().setFromAxisAngle(new V3(0, 0, 1), Math.PI / 2), turnX = new Q4().setFromAxisAngle(new V3(1, 0, 0), Math.PI / 2), cap = (len, rad) => this.capsule(Math.max(.02, len / 2 - rad * .75), rad, [0, len / 2, 0]);
      const shapes = [this.capsule(.075, .115, [0, -.02, -.01], turnZ), this.capsule(.10, .125, [0, .20, 0]), this.capsule(.03, .135, [0, .115, .01])], mass = [13, 23, 6];
      { const q = new J.StaticCompoundShapeSettings(), b = new J.BoxShapeSettings(this.v(PACK.W / 2 - .02, PACK.H / 2 - .02, PACK.D / 2 - .03), .02); b.mDensity = 60; q.AddShape(this.v(0, 0, 0), this.q(id), new J.RotatedTranslatedShapeSettings(this.v(0, .20, 0), this.q(id), new J.CapsuleShapeSettings(.10, .125)), 0); q.AddShape(this.v(0, PACK.y + PACK.H / 2, -.14 - PACK.D / 2), this.q(id), b, 0); shapes[1] = this.shape(q); } // klatka razem z plecakiem
      for (let j = 0; j < 2; j++) { shapes.push(cap(uA, .050), cap(lA + .10, .042), cap(uL, .078), cap(lL, .056), this.capsule(.075, .045, [0, -.045, .055], turnX)); mass.push(2.6, 2.1, 8.5, 4.2, 1.6); }
      const gf = this.gf = new J.GroupFilterTable(13); gf.AddRef(); const no = (a, b) => gf.DisableCollision(a, b); no(0, 1); no(1, 2); no(0, 2); for (const o of [3, 8]) { no(1, o); no(2, o); no(o, o + 1); no(0, o + 2); no(1, o + 2); no(o + 2, o + 3); no(o + 3, o + 4); no(o + 2, o + 4); no(0, o); } no(5, 10); no(1, 4); no(1, 9);
      const T = bones.map(m => { const p = new V3(), q = new Q4(); m.decompose(p, q, X); return { p, q }; });
      this.B = T.map((t, i) => this.add(shapes[i], t.p, t.q, D, BODY, { mass: mass[i], group: i, fr: i > 2 ? .5 : .55, re: .34 }));

      // stawy: zakres ruchu liczony od naturalnej pozycji ciała, a nie od pozycji w siodle
      const dir = (i, v) => new V3(...v).normalize().applyQuaternion(T[i].q), vv = o => this.v(o.x, o.y, o.z), join = s => (a, b) => { const c = s.Create(this.B[a], this.B[b]); this.ps.AddConstraint(c); this.cons.push(c); J.destroy(s); };
      const ball = (a, b, at, ax1, pl1, ax2, pl2, plane, norm, tw, fr) => { const s = new J.SwingTwistConstraintSettings(), ort = (x, y) => y.addScaledVector(x, -x.dot(y)).normalize(); s.mSpace = J.EConstraintSpace_WorldSpace; s.mPosition1 = s.mPosition2 = this.r(at); s.mTwistAxis1 = vv(ax1); s.mPlaneAxis1 = vv(ort(ax1, pl1)); s.mTwistAxis2 = vv(ax2); s.mPlaneAxis2 = vv(ort(ax2, pl2)); s.mPlaneHalfConeAngle = plane; s.mNormalHalfConeAngle = norm; s.mTwistMinAngle = -tw; s.mTwistMaxAngle = tw; s.mMaxFrictionTorque = fr; join(s)(a, b); };
      const hinge = (a, b, bend, max, fr) => { // kolano i łokieć: zginają się tylko w jedną stronę
        const d1 = dir(a, [0, 1, 0]), d2 = dir(b, [0, 1, 0]), ax = new V3().crossVectors(d1, d2), now = d1.angleTo(d2); if (now < .15) ax.crossVectors(d1, bend); ax.normalize(); const n = new V3().crossVectors(ax, d1).normalize(), s = new J.HingeConstraintSettings(); s.mSpace = J.EConstraintSpace_WorldSpace; s.mPoint1 = s.mPoint2 = this.r(T[b].p); s.mHingeAxis1 = s.mHingeAxis2 = vv(ax); s.mNormalAxis1 = s.mNormalAxis2 = vv(n); s.mLimitsMin = -Math.max(0, now - .06); s.mLimitsMax = Math.max(.02, max - now); s.mMaxFrictionTorque = fr; join(s)(a, b); };
      ball(0, 1, T[1].p, dir(0, [0, .96, .26]), dir(0, [0, 0, 1]), dir(1, [0, 1, 0]), dir(1, [0, 0, 1]), .62, .38, .42, 26);
      ball(1, 2, T[2].p, dir(1, [0, .94, -.30]), dir(1, [0, 0, 1]), dir(2, [0, 1, 0]), dir(2, [0, 0, 1]), .80, .50, .85, 9);
      for (let j = 0; j < 2; j++) { const s = rag.side[j], o = 3 + j * 5, back = dir(0, [0, 0, -1]), front = dir(1, [0, 0, 1]);
        // oś obrotu wzdłuż kości bierze pozycję w siodle za środek zakresu
        const n1 = dir(1, [s * .55, -.60, .60]), a1 = dir(o, [0, 1, 0]), n2 = dir(0, [s * .20, -.74, .64]), a2 = dir(o + 2, [0, 1, 0]), carry = (from, to, v) => v.clone().applyQuaternion(new Q4().setFromUnitVectors(from, to));
        const p1 = dir(1, [0, .7, .7]), p2 = dir(0, [0, .64, .77]); p1.addScaledVector(n1, -p1.dot(n1)).normalize(); p2.addScaledVector(n2, -p2.dot(n2)).normalize();
        ball(1, o, T[o].p, n1, p1.clone(), a1, carry(n1, a1, p1), 1.45, 1.25, .7, 6); hinge(o, o + 1, front, 2.5, 4);
        ball(0, o + 2, T[o + 2].p, n2, p2.clone(), a2, carry(n2, a2, p2), 1.10, .70, .5, 16); hinge(o + 2, o + 3, back, 2.4, 10);
        ball(o + 3, o + 4, T[o + 4].p, dir(o + 3, [0, 1, 0]), dir(o + 3, [0, 0, 1]), dir(o + 4, [0, -1, 0]), dir(o + 4, [0, 0, 1]), .75, .40, .4, 6);
      }

      // rozpęd: ciało leci dalej z prędkością sprzed uderzenia, motocykl odbija się od przeszkody
      const v0 = new V3(hit.vx, 0, hit.vz), sp = v0.length(), k = Math.min(1, 34 / Math.max(sp, 1)), n = new V3(hit.nx, 0, hit.nz), rel = clamp(hit.k, 0, 34), up = hit.tall ? clamp(2.6 + rel * .10, 3.2, 5.2) : clamp(4.0 + rel * .11, 4.6, 7.2); v0.multiplyScalar(k); const f = v0.clone().normalize(), pitch = new V3().crossVectors(new V3(0, 1, 0), f).multiplyScalar(clamp(1.6 + rel * .12, 2, 5.2)), rnd = () => Math.random() - .5; pitch.y += rnd() * 3; pitch.addScaledVector(f, rnd() * 3); const go = hit.tall ? .92 : .66, c0 = T[0].p.clone().lerp(T[1].p, .6);
      T.forEach((t, i) => { const w = new V3().crossVectors(pitch, t.p.clone().sub(c0)); this.bi.SetLinearAndAngularVelocity(this.B[i].GetID(), this.v(v0.x * go + w.x, up + w.y, v0.z * go + w.z), vv(pitch)); });
      const bv = v0.clone().addScaledVector(n, -v0.dot(n) * 1.32).multiplyScalar(.8); this.bi.SetLinearAndAngularVelocity(this.bb.GetID(), this.v(bv.x, 1.0 + rel * .10, bv.z), this.v(pitch.x * .55, rnd() * 5, pitch.z * .55));
      this.fling = hit.tall ? { n, k: clamp(rel * .30, 2.6, 8), up: clamp(2.4 + rel * .07, 2.8, 4.6) } : null;
      this.ps.OptimizeBroadPhase();
    } catch (e) { this.err = String(e); this.clean(); return false; }
    this.free(); this.on = true; this.done = false; this.T = this.real = this.rest = this.land = 0; this.apart = this.held = this.fell = false; this.vel = v => v; this.last = [this.lin(this.B[1]), this.lin(this.bb), this.lin(this.B[0])]; rag.begin(phys); this.wheel = phys.speed / .31; this.read(); this.shot = null; return true;
  }
  lin(b) { const v = b.GetLinearVelocity(); return new V3(v.GetX(), v.GetY(), v.GetZ()); }
  mat(b, m) { const p = b.GetPosition(), x = p.GetX(), y = p.GetY(), z = p.GetZ(), r = b.GetRotation(); return m.compose(this.pv.set(x, y, z), this.qv.set(r.GetX(), r.GetY(), r.GetZ(), r.GetW()), ONE); }
  eye = new V3(); pv = new V3(); qv = new Q4(); ms = Array.from({ length: 13 }, () => new M4()); bm = new M4();
  // jadące auta i tramwaje: bryły prowadzone po torze ruchu
  traffic(dt) {
    const J = this.J; for (const p of this.W.dyn) { if (Math.abs(p.cx - this.base.x) > 42 || Math.abs(p.cz - this.base.z) > 42) continue; let c = this.cars.get(p); const yaw = Math.atan2(p.pts[1][0] - p.pts[0][0], p.pts[1][1] - p.pts[0][1]);
      if (!c) { const own = !dt ? null : 1, q = this.prism(p.pts, -.2, this.top(p), p.cx, p.cz); if (q) { const at = new V3(p.cx, 0, p.cz); c = { b: this.add(q, at, new Q4(), J.EMotionType_Kinematic, STATIC, { fr: .4, re: .3 }), yaw }; this.cars.set(p, c); } if (own) this.free(); }
      else if (dt > 0) { const at = new J.RVec3(p.cx, 0, p.cz), h = (yaw - c.yaw) / 2, r = new J.Quat(0, Math.sin(h), 0, Math.cos(h)); this.bi.MoveKinematic(c.b.GetID(), at, r, dt); J.destroy(at); J.destroy(r); } }
  }
  top(p) { return p.top > 1.5 ? p.top : p.van ? 1.84 : 1.36; }
  // żniwiarz trzyma ciało za klatkę piersiową: ona idzie za kosą, reszta zwisa na stawach
  grab() { if (this.held) return; const J = this.J; this.held = true; this.fling = null; for (const b of this.B) this.bi.SetObjectLayer(b.GetID(), HELL); this.bi.SetMotionType(this.B[1].GetID(), J.EMotionType_Kinematic, J.EActivation_Activate); }
  drag(p, q, dt) { if (!this.held || dt <= 0) return; const J = this.J, a = new J.RVec3(p.x, p.y, p.z), r = new J.Quat(q.x, q.y, q.z, q.w); this.bi.MoveKinematic(this.B[1].GetID(), a, r, dt); J.destroy(a); J.destroy(r); }
  // wrak, pod którym otworzyła się dziura, też w nią wpada
  swallow(h, r) { if (this.fell || Math.hypot(this.bm.elements[12] - h.x, this.bm.elements[14] - h.z) > r * .9 || this.bm.elements[13] > h.y + 1.3) return; this.fell = true; this.bi.SetObjectLayer(this.bb.GetID(), HELL); this.bi.ActivateBody(this.bb.GetID()); }
  // ile zwolnić czas: uderzenie prawie stoi, lot w zwolnionym tempie, po upadku czas wraca
  pace(real) { this.real += real; const t = this.real, fly = t < .45 ? .13 : .13 + .17 * clamp((t - .45) / .6, 0, 1); if (this.hell) return this.hell.pace(real, fly); return this.land ? .30 + .45 * clamp((this.T - this.land) / .5, 0, 1) : fly; }
  step(dt) {
    if (!this.on || dt <= 0) return; this.traffic(dt); this.T += dt; const n = Math.max(1, Math.ceil(dt * 100)); this.ji.Step(dt, n); this.read(); this.hits.length = 0;
    // uderzenia do dźwięku, wibracji i kurzu
    [this.B[1], this.bb, this.B[0]].forEach((b, i) => { const v = this.lin(b), d = v.distanceTo(this.last[i]) - 9.8 * dt; if (d > 1.6 && (i === 1 ? !this.fell : !this.held)) { const p = b.GetPosition(); this.hits.push({ k: d, bike: i === 1, x: p.GetX(), y: p.GetY(), z: p.GetZ() }); } this.last[i] = v; });
    // odbicie od ściany: całe ciało odskakuje razem, zamiast rozpłynąć się po niej
    if (this.fling && this.hits.some(h => !h.bike)) { const f = this.fling, J = this.J; this.fling = null; for (const b of this.B) { const v = this.lin(b), s = v.dot(f.n), w = new J.Vec3(v.x + f.n.x * (f.k - s) * .8, Math.max(v.y, f.up) * .8 + v.y * .2, v.z + f.n.z * (f.k - s) * .8); this.bi.SetLinearVelocity(b.GetID(), w); J.destroy(w); } this.last = [this.lin(this.B[1]), this.lin(this.bb), this.lin(this.B[0])]; }
    if (!this.land && this.T > .25 && this.pos.y < this.W.height(this.pos.x, this.pos.z, 0) + .55) this.land = this.T;
    if (!this.apart && !this.held && this.T > .12) { const p = this.bb.GetPosition(); if (Math.hypot(p.GetX() - this.pos.x, p.GetY() + .5 - this.pos.y, p.GetZ() - this.pos.z) > 1.35) { this.apart = true; for (const b of this.B) this.bi.SetObjectLayer(b.GetID(), FREE); } }
    const v = this.last[2].length(); if (this.hell) return; this.rest = v < .5 && this.land ? this.rest + dt : 0; this.wet = this.pos.y < -1; if (this.rest > .35 || this.T > 4 || this.wet) this.done = true;
  }
  read() { this.B.forEach((b, i) => this.mat(b, this.ms[i])); this.pos.setFromMatrixPosition(this.ms[0]); this.mat(this.bb, this.bm); }
  // ustaw modele według brył
  show(dt, t) {
    const R = this.bike.root; this.bm.clone().multiply(this.rootRel).decompose(R.position, R.quaternion, this.pv); this.wheel *= Math.exp(-dt * .8); for (const w of this.bike.wheels) w.rotation.x += this.wheel * dt; R.updateMatrixWorld(true);
    this.rag.set(this.ms, this.last[1 - 1].length(), dt, t);
  }
  // czy między kamerą a kraterem stoi drzewo (korona ok. 2 m)
  leafy(x0, z0, x1, z1) { const dx = x1 - x0, dz = z1 - z0, l = dx * dx + dz * dz || 1; for (const t of this.C.trees) { const px = t[0] - x0, pz = t[1] - z0; if (Math.abs(px) > 16 || Math.abs(pz) > 16) continue; const u = clamp((px * dx + pz * dz) / l, .25, 1.15); if (Math.hypot(px - dx * u, pz - dz * u) < 2.3) return true; } return false; }
  // kamera zostaje z tyłu i z boku, patrzy na lecącą postać
  camera(real, ch) {
    const P0 = this.pos, W = this.W; if (!this.shot) { const P = P0, c = ch.pos, l = ch.look, d = new V3(l[0] - c[0], l[1] - c[1], l[2] - c[2]).normalize(), dist = Math.hypot(P.x - c[0], P.z - c[2]); this.shot = { c: new V3(...c), l: new V3(...c).addScaledVector(d, dist), roll: ch.roll, fov: ch.fov, a: Math.atan2(c[0] - P.x, c[2] - P.z), s: Math.random() < .5 ? -1 : 1, o: 0 }; }
    const S = this.shot, k = 1 - Math.exp(-real * 5), hk = this.hell ? this.hell.view() : 0; S.h = (S.h || 0) + (hk - (S.h || 0)) * (1 - Math.exp(-real * 2.2)); const D = 3.3 + (2.4 + (hk ? clamp((Math.hypot(P0.x - this.hell.h.x, P0.z - this.hell.h.z) - 6) * .45, 0, 6) : 0)) * S.h, P = hk ? this.eye.copy(P0).lerp(this.hell.h, .5 * S.h).setY(Math.max(P0.y * (1 - .35 * S.h), this.hell.h.y - .8)) : P0; S.t = (S.t || 0) + real; S.o = S.s * (.95 * (1 - Math.exp(-S.t * .9)) + .06 * S.t); let best = null, bs = -1e9;
    for (const da of [0, .5, -.5, 1, -1, 1.6, -1.6, 2.4, -2.4, 3.1]) { const a = S.a + S.o + da; let f = 1; while (f > .3 && [1, .7, .4].some(g => W.solid(P.x + Math.sin(a) * D * f * g, P.z + Math.cos(a) * D * f * g, .35, P.y + .9))) f -= .15; const sc = f * 3 - Math.abs(da) * .5 - (hk && this.leafy(P.x, P.z, P.x + Math.sin(a) * D * f, P.z + Math.cos(a) * D * f) ? 1.7 : 0); if (sc > bs) { bs = sc; best = [a, f]; } }
    const [a, f] = best, y = Math.max(P.y + .55, W.height(P.x + Math.sin(a) * D * f, P.z + Math.cos(a) * D * f, P.y + 1) + .7, .8) + (1 - f) * 1.2 + S.h * 2.3; S.c.lerp(this.pv.set(P.x + Math.sin(a) * D * f, y, P.z + Math.cos(a) * D * f), 1 - Math.exp(-real * 2.6)); S.l.lerp(this.pv.set(P.x, P.y + .1, P.z), k * 1.2 > 1 ? 1 : k * 1.2); S.roll *= Math.exp(-real * 3); S.fov += (56 + 9 * S.h - S.fov) * (1 - Math.exp(-real * 2.5)); ch.shake = Math.max(0, ch.shake - real * 1.8); const q = ch.shake ** 2 * .10, t = this.real;
    ch.pos = [S.c.x + Math.sin(t * 61) * q, S.c.y + Math.sin(t * 53) * q, S.c.z + Math.sin(t * 47) * q]; ch.look = [S.l.x, S.l.y, S.l.z]; ch.roll = S.roll; ch.fov = S.fov; ch.dist = S.c.distanceTo(S.l); ch.yaw = Math.atan2(S.l.x - S.c.x, S.l.z - S.c.z);
  }
  free() { for (const o of this.tmp.reverse()) this.J.destroy(o); this.tmp = []; }
  clean() { this.free(); for (const c of this.cons) this.ps.RemoveConstraint(c); for (const b of this.all) { const i = b.GetID(); this.bi.RemoveBody(i); this.bi.DestroyBody(i); } this.cons = []; this.all = []; this.cars = new Map(); if (this.gf) { this.gf.Release(); this.gf = null; } }
  end() { if (!this.on) return; this.on = false; this.rag.end(); this.clean(); }
}
