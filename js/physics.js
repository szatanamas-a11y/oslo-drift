// Fizyka motocykla (model rowerowy z poślizgiem opon) i kamera z bezwładnością.
// Moduł jest czystą matematyką bez three.js, więc można go testować w node.
// Układ: +z przód przy yaw = 0, +y góra, +x lewo. Dodatni skręt = w lewo.

const G = 9.81;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const wrapPi = a => Math.atan2(Math.sin(a), Math.cos(a));

export const SPEC = {
  mass: 242,            // 152 kg na sucho + paliwo + kierowca
  wheelbase: 1.357,
  a: 0.72, b: 0.637,    // środek masy -> przód / tył
  inertia: 62,
  rWheel: 0.306,
  gears: [2.667, 1.857, 1.421, 1.143, 0.93, 0.76],
  vmax: 182 / 3.6,
  primary: 2.667, final: 3.0,
  muF: 1.62,
  muFGrip: 1.86, muGrip: 2.1, // tył bez driftu: trzyma mocniej niż przód, motocykl jedzie jak po szynach
  torque, top: 10300, up: 9300, dn: 5200, idle: 1600, quick: 1, lat: 14.8, boost: 0.55, tc: 1, sh: 0.33,
  muSlide: 1.14,        // tył po zerwaniu przyczepności: wyraźna nadsterowność
};

// Panigale V4: 121 Nm, 158 kW, sześć biegów jak w prawdziwym, 280 km/h
export const PANIGALE = {
  ...SPEC, mass: 262, wheelbase: 1.44, a: 0.735, b: 0.705, inertia: 66, rWheel: 0.312,
  gears: [2.714, 2.118, 1.789, 1.524, 1.364, 1.25], primary: 1.8, final: 2.5625, vmax: 280 / 3.6,
  torque: rpm => rpm > 14600 ? 0 : 62 + 59 * Math.sin(clamp((rpm / 1000 - 1.5) / 9.5, 0, 1) * Math.PI / 2) - 2.2 * Math.max(0, rpm / 1000 - 12) ** 2,
  top: 14700, up: 13600, dn: 8200, idle: 1800, quick: 1.45, lat: 16.2, boost: 0.35, tc: 0.2, sh: 0.10,
};

function torque(rpm) {                       // 37 Nm przy 7000, 32 kW przy 9000
  if (rpm > 10200) return 0;
  const x = rpm / 1000;
  const up = 22 + 15 * Math.sin(clamp((x - 1.5) / 5.5, 0, 1) * Math.PI / 2);
  return x < 7 ? up : 37 - 0.75 * (x - 7) ** 2;
}

export class BikePhysics {
  constructor(world, spec = SPEC) {
    this.world = world; this.S = spec;
    this.reset(0, 0, 0);
  }
  reset(x, z, yaw) {
    Object.assign(this, {
      x, z, y: this.world.height(x, z, 99), yaw, vx: 0, vz: 0, vy: 0, r: 0,
      steer: 0, delta: 0, lean: 0, leanV: 0, pitch: 0, pitchV: 0, susp: 0, suspV: 0, foot: 1, footSide: 1,
      beta: 0, gear: 0, rpm: 1600, throttle: 0, shiftT: 0, hic: 0, hicV: 0, hicS: 0, regrip: 0, brkT: 0, drift: 0, slide: 0, air: 0,
      wheelF: 0, wheelR: 0, spinR: 0, ax: 0, az: 0, aLong: 0, aLat: 0, slopePitch: 0,
      impact: 0, landed: 0, grounded: true, speed: 0,
      up: 0, upV: 0, nose: 0, hop: false, wasUp: 0, jumped: 0, jx: x, jz: z, thump: 0, loose: 0, sliding: false, kick: 0, offT: 9, onT: 0, calmT: 0, kickDir: 0, cue: this.cue || 0, donut: 0, spun: 0, burn: 0, skid: 0, skidT: 0, ctrT: 0, wall: null, soft: 0, r0: 1.1, tilt: 0, sit: 0, sitT: 9, sitS: this.sitS || 1, brk: 0, brkS: this.brkS || 1,
    });
  }
  get kmh() { return this.speed * 3.6; }

  // input: {steer:-1..1 (+ = prawo), gas:0..1, brake:0..1, lift:-1..1 (gałka do siebie = koło w górę)}
  step(dt, input) {
    const S = this.S, n = Math.max(1, Math.ceil(dt / (1 / 120)));
    this.impact = 0; this.landed = 0; this.jumped = 0; this.thump = 0;
    for (let i = 0; i < n; i++) this.sub(dt / n, input, S);
  }

  sub(dt, input, S) {
    const w = this.world;
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    let vL = this.vx * sy + this.vz * cy;     // wzdłuż
    let vS = this.vx * cy - this.vz * sy;     // w bok (+ = lewo)
    const speed = Math.hypot(vL, vS), av = Math.abs(vL);

    // hamulec wygrywa z gazem: przy obu przyciskach silnik odpuszcza, dopiero prawie w miejscu można palić gumę i kręcić kółka
    const bk = clamp(input.brake * 1.6 - 0.3, 0, 1) * clamp((speed - 6.5) / 2, 0, 1) * (1 - this.donut), gas = input.gas * (1 - bk);
    this.throttle = damp(this.throttle, gas, gas > this.throttle ? 5 : 10 + 14 * bk, dt);
    // Skręt narasta z ograniczoną prędkością: motocykl trzeba najpierw położyć.
    // Im szybciej jedzie, tym wolniej się kładzie; w drifcie kontra jest żwawsza.
    const slipping = Math.max(this.loose, this.skid); // w poślizgu kierownica reaguje od razu, żeby dało się kontrować
    const rate = lerp(lerp(3.1, 1.9, clamp(speed / 32, 0, 1)) * lerp(1, S.quick, clamp(speed / 40, 0, 1)), 15, slipping), dS = -input.steer - this.steer;
    this.steer += clamp(dS * (1 - Math.exp(-(6 + 15 * slipping) * dt)), -rate * dt, rate * dt);

    // Drift bez przycisku: w zakręcie puść gaz i dodaj go znowu. Odjęcie dociąża przód,
    // nagły moment na odciążonym tyle zrywa przyczepność.
    const turning = Math.abs(this.steer) > 0.22 && Math.abs(input.steer) > 0.25;
    if (input.gas < 0.15) { this.offT = this.onT > 0.25 || this.offT > 0 ? this.offT + dt : 9; if (this.onT > 0.25) this.offT = dt; this.onT = 0; }
    else {
      if (!this.sliding && this.onT === 0 && this.offT > 0.05 && this.offT < 1.3 && turning && this.grounded && input.brake < 0.3) {
        this.sliding = true; this.kick = clamp(speed / 7, 0, 1); this.calmT = 0; this.kickDir = Math.sign(this.steer); this.cue++;
      }
      this.offT = 0; this.onT += dt;
    }
    // Mocny hamulec blokuje tylne koło: na wprost ogon lekko pływa, w skręcie wyjeżdża bokiem.
    // Puszczenie hamulca kończy uślizg, a dodanie gazu w tym momencie przechodzi w drift.
    const lock = this.grounded && this.up < 0.1 && !this.donut && gas < 0.3 ? clamp((input.brake - 0.45) / 0.35, 0, 1) * clamp((speed - 3.5) / 4, 0, 1) * (vL > 0 ? 1 : 0) : 0;
    if (!this.sliding && this.skid > 0.25 && Math.abs(this.beta) > 0.1 && gas > 0.3 && speed > 6 && turning) { this.sliding = true; this.kick = 0.15; this.calmT = 0; this.kickDir = Math.sign(this.steer); this.cue++; }
    // lądowanie: motocykl siada na zawieszeniu, a tył na chwilę wyjeżdża bokiem i sam wraca
    this.sitT += dt; if (this.sitT > 0.38 || !this.grounded) this.sit = damp(this.sit, 0, this.grounded ? 3.4 : 12, dt);
    if (this.sit > 0.3 && Math.abs(this.steer) > 0.2) this.sitS = -Math.sign(this.steer);
    // strona, w którą zarzuca tył przy hamowaniu: za skrętem, a na wprost raz w jedną, raz w drugą
    this.brkT = lock > 0.1 ? (this.brkT || 0) + dt : 0;
    if (this.brkT > 0 && this.brkT < 0.4 && Math.abs(this.steer) > 0.12) this.brkS = -Math.sign(this.steer); // na początku hamowania gałka od razu wybiera stronę
    else if (this.brk < 0.03 && lock > 0.1) this.brkS = Math.abs(this.steer) > 0.08 ? -Math.sign(this.steer) : -this.brkS; else if (Math.abs(this.steer) > (-this.steer * this.brkS < 0 ? 0.58 : 0.2)) this.brkS = -Math.sign(this.steer);
    this.brk = damp(this.brk, lock, lock > this.brk ? 12 : 6, dt);
    const slip = Math.max(lock, this.grounded ? this.sit * 0.95 * clamp((speed - 3) / 4, 0, 1) : 0);
    this.skid = damp(this.skid, slip, slip > this.skid ? 15 : 5, dt); this.skidT = this.skid > 0.05 ? this.skidT + dt : 0;
    // palenie gumy: gaz z hamulcem i skręt od razu zaczynają kółko w miejscu
    this.burn = input.gas > 0.5 && input.brake > 0.5 && speed < 8 && this.grounded ? 1 : 0;
    if (this.burn && turning && !this.sliding) { this.sliding = true; this.kick = 0; this.calmT = 0; this.cue++; }
    if (this.sliding) {
      const ab = Math.abs(this.beta), opp = this.steer * this.beta > 0 && Math.abs(this.steer) > 0.15; // kontra: skręt przeciwny do uślizgu
      this.ctrT = opp && !this.donut ? this.ctrT + dt : this.ctrT > 0.12 && ab < 0.14 ? this.ctrT : 0;
      if (this.ctrT > 0.12 && ab < 0.12 && !this.donut && (this.throttle < 0.35 || Math.abs(this.steer) < 0.4)) { this.sliding = false; this.ctrT = 0; } // kontra złapała motocykl: znów trzyma się drogi
      this.calmT = this.kick < 0.05 && ab < 0.12 && this.donut < 0.2 ? this.calmT + dt : 0;
      if (this.offT > 0.55 || this.calmT > 0.35 || (Math.abs(this.steer) < 0.12 && ab < 0.12 && this.kick < 0.05 && !this.donut) || (speed < 4.5 && !turning) || !this.grounded && this.air > 0.4) this.sliding = false;
    }
    // Kółka w miejscu: pełne wychylenie i gaz w drifcie. Najpierw drift się zacieśnia i gubi prędkość,
    // potem motocykl kręci się wokół przedniego koła, które prawie stoi.
    const full = clamp((Math.abs(this.steer) - 0.74) / 0.18, 0, 1);
    this.fullT = this.sliding && full > 0.5 && this.throttle > 0.3 ? (this.fullT || 0) + dt : 0; this.spinK = this.donut || speed < 6 || this.burn ? 1 : clamp((this.fullT - 1.1) / 0.4, 0, 1); // krótki pełny skręt to zakręt, dopiero przytrzymany zacieśnia się w kółko
    const dGo = this.sliding && this.throttle > 0.3 && full > 0.3 && speed < 9.5 && this.grounded && this.spinK > 0.5;
    this.donut = dGo ? Math.min(1, this.donut + dt * 1.7) : Math.max(0, this.donut - dt * 3.2);
    this.kick = Math.max(0, this.kick - dt / 0.55);
    this.loose = damp(this.loose, this.sliding ? 1 : 0, this.sliding ? 14 : 3.2, dt);

    // skrzynia
    const ratio = S.gears[this.gear] * S.primary * S.final;
    const wheelRpm = Math.max(vL, 0) / S.rWheel * ratio * 9.549;
    const slipRpm = this.slide * this.throttle * 1800 + (this.donut + this.burn) * this.throttle * 4200 + (this.gear === 0 ? this.throttle * 2600 * clamp(1 - av / 6, 0, 1) : 0);
    this.rpm = damp(this.rpm, clamp(wheelRpm + slipRpm * S.top / 10300, S.idle, S.top), 22, dt);
    const shW = this.shiftT; this.shiftT = Math.max(0, this.shiftT - dt); this.regrip = Math.max(0, (this.regrip || 0) - dt);
    if (shW && !this.shiftT) { this.hicV += this.hicS * 34; if (this.hicS > 0) this.regrip = 0.12; } // sprzęgło puszcza: szarpnięcie w drugą stronę
    if (!this.shiftT) {
      if (wheelRpm > S.up && this.gear < 5) { this.gear++; this.shiftT = 0.16; this.hicS = (0.35 + 0.65 * this.throttle) * (1.15 - 0.11 * this.gear); this.hicV -= this.hicS * 24; }
      else if (this.gear > 0 && wheelRpm < S.dn - (1 - this.throttle) * 1200) { this.gear--; this.shiftT = 0.1; this.hicS = -0.45; this.hicV -= 7; }
    }

    const beta = speed > 2 ? Math.atan2(vS, Math.max(av, 0.5)) * Math.sign(vL || 1) : 0;
    this.beta = beta;

    // Skręt: kąt tak dobrany, że pełne wychylenie prosi o ~1 g, plus koło
    // samo ustawia się w stronę ruchu (naturalna kontra przednich widełek).
    const latMax = S.lat + 2.4 * this.slide;
    const dMax = Math.min(0.62, Math.atan(S.wheelbase * latMax / Math.max(speed * speed, 4)) + lerp(0.05, 0.10, this.loose));
    const counter = clamp(beta * lerp(0.35, 0.95, slipping), -0.85, 0.85);
    const dTarget = clamp(this.steer * dMax * (1 - 0.5 * clamp(this.up / 0.12, 0, 1)) + (speed > 3 ? counter : 0), -0.95, 0.95);
    this.delta = damp(this.delta, lerp(dTarget, this.steer * 0.62, this.donut), 14, dt);

    // Jazda na tylnym kole: gałka do siebie unosi przód, gaz trzyma go w górze, hamulec opuszcza.
    const lift = clamp(input.lift || 0, -1, 1);
    let upT = Math.max(0, lift) * lerp(0.20, 0.58, this.throttle) * clamp((speed - 1.5) / 4, 0, 1) * (1 - input.brake) * (1 - this.slide) * (1 - this.donut) * (1 - 0.8 * this.sit);
    if (this.hop && this.grounded) upT *= 0.35;
    if (!this.grounded) upT = clamp(0.10 + lift * 0.42 + this.vy * 0.012, -0.30, 0.55);
    const upW = this.grounded ? 6.2 : 4.6;
    this.upV += ((upT - this.up) * upW * upW - this.upV * 2 * 0.72 * upW) * dt; this.up += this.upV * dt;
    if (this.grounded && this.up < 0) { if (this.upV < -0.5) { this.thump = Math.max(this.thump, -this.upV); this.suspV += clamp(this.upV * 0.5, -1.2, 0); } this.up = 0; this.upV = Math.max(0, this.upV); }
    const fUp = clamp(this.up / 0.12, 0, 1);  // przednie koło w powietrzu: skręca się balansem, więc wolniej

    let ax = 0, ay = 0, ar = 0, drive = 0;
    if (this.grounded) {
      const Nf0 = S.mass * G * S.b / S.wheelbase, Nr0 = S.mass * G * S.a / S.wheelbase;
      const shift = clamp(this.aLong * S.mass * (this.aLong > 0 ? S.sh : 0.33), // odciążenie przodu przy gazie
         -Nr0 * 0.8, Nf0 * 0.75);
      const Nf = Nf0 - shift, Nr = Nr0 + shift;
      drive = this.shiftT ? 0 : S.torque(this.rpm) * ratio / S.rWheel * this.throttle * 0.94 * (1 + S.boost * clamp((vL - 22) / 18, 0, 1));
      const pull = this.shiftT ? this.pullS || 0 : (this.pullS = vL > S.vmax * 0.995 || speed > S.vmax ? 0 : Math.min(S.torque(clamp(Math.max(speed, 0) / S.rWheel * ratio * 9.549, S.idle, S.up)) * ratio / S.rWheel * 0.94 * (1 + S.boost * clamp((speed - 22) / 18, 0, 1)), S.muGrip * Nr0 * 1.3) / S.mass); // tyle ciągnie silnik na wprost przy tej prędkości
      drive *= lerp(1, S.tc, Math.max(this.slide, this.loose * 0.8) * clamp((speed - 9) / 5, 0, 1)); // kontrola trakcji: mocny silnik nie rozpędza motocykla w drifcie
      if (this.burn && !this.sliding) drive *= 0.12; // oba przyciski na wprost: tylne koło mieli, przód trzyma
      if (this.regrip > 0) drive *= 1.3; // sprzęgło łapie po zmianie biegu
      if (vL > S.vmax) drive = 0;
      const rearBrake = input.brake * 0.35 * (1 - this.donut);
      const muF = lerp(S.muFGrip, S.muF, this.loose) * w.grip, muR = lerp(S.muGrip, S.muSlide, this.loose) * w.grip;
      let Fxf = -input.brake * (1 - fUp) * (1 - this.donut) * muF * Nf * 0.8 * Math.sign(vL);
      let Fxr = Math.min(drive, muR * Nr * 0.93) - rearBrake * muR * Nr * 0.55 * Math.sign(vL);
      const engBrake = (1 - this.throttle) * 130 * clamp((av - 2) / 6, 0, 1) * Math.sign(vL);
      Fxr -= engBrake;

      const af = Math.atan2(vS + S.a * this.r, Math.max(av, 1.5)) - this.delta * Math.sign(vL || 1);
      const ar_ = Math.atan2(vS - S.b * this.r, Math.max(av, 1.5));
      const curve = (al, B, C) => Math.sin(C * Math.atan(B * al));
      // okrąg tarcia z tyłu: gaz i zablokowane koło zabierają przyczepność boczną
      const use = clamp(Fxr / (muR * Nr), -1, 1);
      let latR = Math.sqrt(Math.max(0.1, 1 - use * use * 0.95));
      latR = lerp(Math.max(latR, 0.86), latR, this.loose) * (1 - 0.45 * this.kick * this.loose) * (1 - 0.5 * this.skid);
      const Fyf = -muF * Nf * curve(af, 11, 1.35) * Math.sqrt(1 - 0.5 * input.brake ** 2) * clamp(av / 3, 0, 1);
      const Fyr = -muR * Nr * latR * curve(ar_, 9, 1.42);

      const drag = 0.27 * speed * speed + 26;
      const cd = Math.cos(this.delta), sd = Math.sin(this.delta);
      ax = (Fxr + Fxf * cd - Fyf * sd * 0.55) / S.mass;
      ay = (Fyr + Fyf * cd) / S.mass;
      ar = (S.a * Fyf * cd - S.b * Fyr) / S.inertia;
      // sztywna jazda: tłumienie obrotu, tył nie pływa; w drifcie puszcza
      ar -= (this.r - vL * Math.tan(this.delta) / S.wheelbase * clamp(60 / Math.max(speed * speed, 60), 0, 1)) * 1.5 * (1 - this.loose);
      if (this.kick > 0 && speed > 5) ar += this.kickDir * this.kick * 11;
      if (speed > 0.3) { ax -= drag / S.mass * vL / speed; ay -= drag / S.mass * vS / speed; }

      // w drifcie gaz ciągnie też w stronę toru jazdy, żeby uślizg dało się utrzymać
      if (this.slide > 0.05 && speed > 5) {
        const k = this.slide * this.throttle * (4.6 + 3.2 * Math.abs(this.steer) * clamp((speed - 9) / 7, 0, 1)) / speed; // przy większej prędkości drift jej prawie nie zjada
        ax += vL * k; ay += vS * k;
      }
      // zabezpieczenie przed pełnym obrotem
      const over = Math.max(0, Math.abs(beta) - 1.2);
      if (speed > 4) ar += Math.sign(beta) * over * 42 - this.r * (1.7 + over * 5);

      // Sterowanie w poślizgu, celowo mocniejsze niż w prawdziwej fizyce: gałka wprost obraca tor jazdy, gaz obraca go jeszcze szybciej
      // i przy puszczonej gałce ciągnie tam, gdzie patrzy przód motocykla.
      const cB = Math.cos(beta), sB = Math.sin(beta), wS = clamp(Math.max(this.loose, this.skid * 1.2), 0, 1) * clamp((speed - 3) / 3, 0, 1) * (1 - this.donut);
      const om = this.steer * 2.7 / (1 + speed / 27) * (0.80 + 0.32 * this.throttle) - beta * 0.9 * this.throttle * (1 - clamp(Math.abs(this.steer) * 2, 0, 1));
      const aim = () => { const aN = (ay * cB - ax * sB - speed * om) * wS; ay -= aN * cB; ax += aN * sB; };
      aim();

      // Uślizg kontrolowany: kierowca balansuje gazem i kontrą wokół kąta, o który
      // prosi skręt. Bez gazu albo po kontrze kąt docelowy spada i tył wraca.
      if ((this.slide > 0.02 || this.loose > 0.3) && speed > 5) {
        const dir = Math.abs(beta) < 0.15 && Math.abs(this.steer) > 0.3 && this.throttle > 0.3 ? -Math.sign(this.steer) : Math.sign(beta), into = clamp(-this.steer * dir, -1, 1);
        const hold = clamp(this.throttle * 1.5, 0, 1) * this.loose;
        // Kontra: tor od razu skręca za gałką, kąt uślizgu zależy od siły kontry.
        // Lekka kontra podtrzymuje uślizg, pełna szybko go prostuje i oddaje przyczepność.
        const ctr = clamp(-into * 2, 0, 1) * this.slide * this.loose;
        const want = dir * clamp((into > 0 ? 0.10 + 0.96 * into ** 0.7 : 0.10 + 0.36 * clamp(-into * 4, 0, 1) - 0.95 * clamp((-into - 0.55) / 0.3, 0, 1)) * hold, -0.5, 1.06);
        const path = clamp((ay * Math.cos(beta) - ax * Math.sin(beta)) / speed, -2.4, 2.4);
        const rT = path - clamp((want - beta) * 5.2, -2.6, 2.6);
        ar += (rT - this.r) * (21 * Math.max(this.slide, this.loose * 0.7) + 30 * ctr);
        // Gaz w poślizgu prowadzi motocykl: im więcej gazu i skrętu, tym ciaśniej idzie tor, a prędkość rośnie zamiast spadać.
        const gasT = this.throttle * Math.max(this.slide, this.loose * 0.7) * this.loose * lerp(clamp((speed - 5) / 4, 0, 1), clamp((speed - 13.5) / 5, 0, 1), this.spinK) * (1 - this.donut), inn = clamp(into, 0, 1);
        if (gasT > 0.01) {
          const cb = Math.cos(beta), sb = Math.sin(beta), aT = ax * cb + ay * sb;
          const wT = pull * (1 - 0.10 * inn) - (0.27 * speed * speed + 26) / S.mass - input.brake * 9, dT = (wT - aT) * gasT; // w poślizgu przyspiesza jak na wprost
          ax += dT * cb; ay += dT * sb;
        }
        // boczny ciąg tylnego koła zacieśnia łuk, uślizg zjada prędkość
        const turn = -dir * this.slide * clamp(into + 0.35, 0, 1) * (5.8 + 3.2 * full) * (1 - ctr) * (1 - gasT) * (1 - wS);
        ax -= turn * Math.sin(beta) * -1 * 0.6; ay += turn * Math.cos(beta);
        // pełna gałka: uślizg mocno zjada prędkość, promień maleje aż do kółka
        const scrub = 7.5 * (1 - 0.55 * clamp((speed - 10) / 6, 0, 1)) * full * clamp(into * 3, 0, 1) * this.throttle * this.loose * (1 - gasT) * this.spinK / speed; ax -= vL * scrub; ay -= vS * scrub;
      }

      if (this.skid > 0.02 || this.sitT < 1.5) {
        // kąt, o który prosi skręt, plus kołysanie ogona, które z czasem słabnie
        const str = clamp(1 - Math.abs(this.steer) * 2.2, 0, 1), q = Math.max(this.sitT < 1.5 ? 0.45 * str : 0, this.skid * (1 - this.slide * this.throttle), this.skid * this.sit * (1 - this.loose)), tail = this.brkS * this.brk * (0.88 + 0.20 * Math.sin(this.skidT * 5.2 - 0.8)) * str * clamp((speed - 2) / 7, 0, 1);
        // na wprost tor zostaje prosty, kołysze się tylko ogon
        // tor jazdy idzie za gałką, także w kontrze
        const aN = (ay * Math.cos(beta) - ax * Math.sin(beta) - this.steer * 17 * clamp(speed / 7, 0, 1)) * Math.max((this.sitT < 1.5 || this.brk > 0.05 ? 1 : q) * str, this.skid * (1 - this.loose)); ay -= aN * Math.cos(beta); ax += aN * Math.sin(beta);
        const held = -this.steer * this.brkS < 0 && this.brk > 0.3 ? this.brkS * 0.45 * (1 - str) : -this.steer * lerp(1.9, 0.55, this.sit); // lekka kontra trzyma uślizg, mocna przerzuca tył
        const want = clamp(held + this.sitS * 0.36 * this.sit, -1.18, 1.18) + tail * (1 - this.sit) - beta * 0.9 * str * (1 - this.sit) * (1 - this.brk), path = clamp((ay * Math.cos(beta) - ax * Math.sin(beta)) / speed, -2.2, 2.2);
        ar += (path - clamp((want - beta) * 7, -3.8, 3.8) - this.r) * 22 * q;
      }
      aim();
      // dociążone opony i skrzywiony tył hamują razem mocniej, niż wynika z samego przodu
      if (speed > 0.5 && vL > 0) { const k = input.brake * (1 - 0.6 * fUp) * (1 - this.donut) * (1 - this.throttle) * 8.2 * clamp(speed / 3, 0, 1) * (1 - 0.22 * clamp(Math.abs(beta) / 0.9, 0, 1)) / speed; ax -= vL * k; ay -= vS * k; }

      // zjazd / podjazd
      const g = w.gradient(this.x, this.z, this.y);
      ax -= G * (g[0] * sy + g[1] * cy); ay -= G * (g[0] * cy - g[1] * sy);
      this.slopePitch = damp(this.slopePitch, this.hop && speed > 2 ? clamp(Math.atan(this.vy / speed), -0.5, 0.55) : Math.atan(g[0] * sy + g[1] * cy), 14, dt);
    } else {
      ar = -this.r * 1.2;
      this.slopePitch = damp(this.slopePitch, clamp(this.vy * 0.02, -0.35, 0.3), 1.6, dt);
    }

    this.aLong = damp(this.aLong, ax, 14, dt);
    this.aLat = damp(this.aLat, ay, 14, dt);

    vL += ax * dt; vS += ay * dt; this.r += ar * dt;
    if (this.donut > 0 && this.grounded) {    // obrót wokół punktu tuż przy przednim kole
      const W = Math.sign(this.steer || 1) * (1.9 + 1.7 * this.throttle), k = 9 * this.donut;
      this.r = damp(this.r, W, k, dt); vL = damp(vL, Math.abs(W) * 0.62, k * 0.6, dt); vS = damp(vS, -W * 0.70, k * 0.6, dt);
      if (this.donut > 0.5) this.spun += Math.abs(this.r) * dt;
    } else this.spun = 0;
    // przy małej prędkości przejście na model kinematyczny
    const kin = this.grounded ? clamp(1 - (speed - 2) / 4, 0, 1) * (1 - this.donut) : 0;
    if (kin > 0) {
      this.r = damp(this.r, vL * Math.tan(this.delta) / S.wheelbase, 25 * kin, dt);
      vS = damp(vS, 0, 20 * kin, dt);
    }
    // cofanie: chwilę po zatrzymaniu przytrzymany hamulec cofa; prędkość rv narasta mimo tarcia hamulca
    if (this.rv < 0 && input.brake > 0.5 && input.gas < 0.1 && !this.donut && vL < 0.6) {
      this.rv = vL > this.rv * 0.35 - 0.05 ? Math.min(vL, -0.4) : this.rv;   // coś blokuje
      this.rv = Math.max(this.rv - 2.6 * dt, -2.1); vL = this.rv;
    } else {
      this.rv = 0;
      if (input.brake > 0.3 && av < 0.6 && input.gas < 0.1 && !this.donut) {
        vL = damp(vL, 0, 8, dt); this.revT = (this.revT || 0) + dt;
        if (input.brake > 0.8 && this.revT > 0.25) this.rv = -0.4;
      } else this.revT = 0;
    }
    this.r = clamp(this.r, -4, 4);
    this.yaw = wrapPi(this.yaw + this.r * dt);
    const s2 = Math.sin(this.yaw), c2 = Math.cos(this.yaw);
    // energia obrotu: prędkość trzymamy w świecie, więc yaw obraca nos, nie tor
    const nvx = vL * sy + vS * cy, nvz = vL * cy - vS * sy;
    this.ax = (nvx - this.vx) / dt; this.az = (nvz - this.vz) / dt;
    this.vx = nvx; this.vz = nvz;

    // ruch i pion
    let nx = this.x + this.vx * dt, nz = this.z + this.vz * dt;
    let h = w.height(nx, nz, this.y);
    // Auto jako skocznia: z uniesionym kołem motocykl wjeżdża na nie i wybija się z dachu. Bez uniesionego koła
    // o wszystkim decyduje kąt natarcia (rides): przy sensownym motocykl wspina się na auto łagodnie, a im bardziej z boku
    // i wolniej, tym wcześniej zsuwa się z powrotem na jezdnię.
    let roof = 0; this.tilt = 0;
    const spd = Math.hypot(this.vx, this.vz);
    if (w.car && !this.wall && (this.hop || spd > 4.2 || !this.grounded)) {
      const c = w.car(nx, nz);
      if (!this.hop && c && this.grounded && spd > 4.2) {
        const raised = this.up > 0.09, a = w.car(nx + this.vx / spd * 0.95, nz + this.vz / spd * 0.95), hit = c.d < 0.62 ? c : a && a.d < 0.12 ? a : null;
        if (raised && a && a.d < 0.12) { this.hop = true; this.soft = 0; this.r0 = 1.1; this.thump = Math.max(this.thump, 2 + spd * 0.1); }
        else if (hit && this.rides(hit) === 'over') { this.hop = true; this.soft = 1; this.r0 = clamp(c.d + 0.02, 0.56, 1.1); const vn = -((this.vx - hit.vx) * hit.nx + (this.vz - hit.vz) * hit.nz); if (vn > 2) this.thump = Math.max(this.thump, 1 + vn * 0.2); }
      }
      if (!this.grounded && !this.hop && this.y > 1.0) { this.hop = true; this.r0 = 1.1; } else if (this.grounded && !this.hop) this.soft = 0;
      if (this.hop) {
        const H = c ? Math.min(1.42, c.p.top + 0.02) : 0, R = this.r0 + 0.8, q = c ? clamp((this.r0 - c.d) / R, 0, 1) : 0, top = q > 0 ? H * (1 - (1 - q) ** 1.55) : 0;
        if (top > 0 && !this.soft && !this.grounded && top > this.y + 0.75) this.hop = false; // spadł obok auta, nie na nie
        else {
          h = Math.max(h, top); roof = top;
          if (q > 0 && q < 1 && this.grounded) {
            const g = H * 1.55 * (1 - q) ** 0.55 / R;                 // stromizna w tym miejscu
            this.tilt = Math.atan(g * (c.nx * c2 - c.nz * s2)) * 0.7; // motocykl staje prostopadle do blachy
            if (this.soft) { const a = 5 * g / Math.sqrt(1 + g * g) * dt; const left = c.nx * c2 - c.nz * s2; this.vx += c.nx * a; this.vz += c.nz * a; this.yaw = wrapPi(this.yaw + left * a / Math.max(spd, 6)); }
          }
        }
        if (this.grounded && (this.soft ? q === 0 && this.y < 0.25 : !c && this.y < 0.35)) this.hop = false;
      }
    }
    if (this.wall) { const p = this.climb(nx, nz, h, dt); nx = p[0]; nz = p[1]; }
    if (this.wall) { /* wysokość prowadzi climb */ }
    else if (h - this.y > 0.55 && !this.hop) {                  // ściana z terenu
      const g = w.wallNormal(nx, nz, this.y, this.vx, this.vz);
      this.bounce(g[0], g[1]);
      nx = this.x; nz = this.z;
    } else if (this.grounded) {
      const vyG = (h - this.y) / dt;
      if (h < this.y - 0.02 && vyG < this.vy - 6 * dt - 1.2 || this.hop && this.y > 0.9 && vyG < this.vy * 0.72 && this.vy > 1.5) {
        this.grounded = false; this.air = 0; this.jx = nx; this.jz = nz;
        if (this.hop && this.vy > 0) this.vy = this.soft ? clamp(Math.min(this.vy * 0.55, 1 + speed * 0.1) + Math.max(0, lift) * 0.8, 0.6, 4.2) : clamp(1.6 + speed * 0.27 + Math.max(0, lift) * 1.0, 2.4, 8.4); // im szybciej, tym dalej
      }
      else {
        const step = h - this.y;
        if (step > 0.03 && step < 0.4) this.suspV -= Math.min(2, step * speed * 1.1); // krawężnik
        this.vy = clamp(vyG, -9, 9); this.y = damp(this.y, h, 60, dt);
      }
    }
    if (!this.grounded) {
      this.air += dt;
      this.vy -= G * 1.25 * dt; this.y += this.vy * dt;
      if (this.y <= h) {
        this.landed = Math.max(this.landed, -this.vy);
        if (this.air > 0.35 && roof < 0.25) {
          this.sit = clamp(-this.vy / 8, 0.45, 1); this.sitT = 0; this.sitS = Math.abs(this.steer) > 0.15 ? -Math.sign(this.steer) : -this.sitS;
          this.suspV = -0.9 - 0.5 * this.sit;    // miękko, bez dobicia
        } else this.suspV -= clamp(-this.vy * 0.8, 0, 5);
        this.y = h; this.grounded = true; this.vy = 0; if (this.air > 0.35) this.jumped = Math.hypot(nx - this.jx, nz - this.jz);
      }
    }
    this.x = nx; this.z = nz;
    for (let k = 0; k < 2 && !this.wall; k++) {
      const c = w.collide(this.x, this.z, 0.55, this.y, this.hop);
      if (!c) break;
      if (this.rides(c) === 'wall') { this.mount(c); break; }
      this.x += c.nx * c.depth; this.z += c.nz * c.depth;
      this.bounce(c.nx, c.nz, c.vx || 0, c.vz || 0);
    }

    // stan poślizgu do dźwięku, dymu i punktów
    this.speed = Math.hypot(this.vx, this.vz);
    const ab = Math.abs(this.beta);
    const sl = this.grounded && this.speed > 5 ? clamp((ab - 0.14) / 0.2, 0, 1) : 0;
    this.slide = damp(this.slide, Math.max(sl, this.donut), 8, dt);

    // pochylenie: równowaga sił + sprężyna; w drifcie motocykl prostuje się pod kierowcą
    const latWorld = this.aLat * Math.cos(this.beta) - this.aLong * Math.sin(this.beta) * 0.4;
    let leanT = Math.atan2(latWorld, G) * lerp(0.94, 0.62, this.slide) + this.steer * 0.06;
    leanT = clamp(leanT, -0.95, 0.95) * clamp(this.speed / 5, 0, 1);
    leanT = lerp(leanT, this.steer * 0.46, this.donut);
    if (!this.grounded) leanT = this.steer * 0.35;
    if (this.tilt) leanT = clamp(leanT * (this.wall ? 0 : 0.5) + this.tilt, -1, 1);
    // podparcie: przy dohamowaniu noga schodzi na asfalt po stronie skrętu, a motocykl opiera się na niej
    const dab = this.grounded && this.donut < 0.1 && this.slide < 0.3 && this.burn < 0.1 && (this.speed < 1.2 || this.speed < 5 && input.gas < 0.15);
    if (dab && this.foot < 0.05) this.footSide = this.steer < -0.25 || this.lean < -0.12 ? -1 : 1;
    this.foot = damp(this.foot, dab ? 1 : 0, dab ? 6 : 7, dt);
    leanT += this.footSide * 0.085 * this.foot * clamp(1 - this.speed / 3.2, 0, 1);
    this.leanV += ((leanT - this.lean) * (this.wall ? 150 : 52) - this.leanV * (this.wall ? 21 : 12.5)) * dt;
    this.lean += this.leanV * dt;

    // nurkowanie widelca / unoszenie koła
    const pT = clamp(this.aLong * 0.006, -0.05, 0.03) + clamp(this.aLong - 4.8, 0, 3) * 0.05 * (1 - this.slide);
    this.pitchV += ((pT - this.nose) * 120 - this.pitchV * 14) * dt;
    // czkawka przy zmianie biegu: motocykl kiwa się przód-tył na zawieszeniu i szybko się uspokaja (1 = pełne szarpnięcie)
    this.hicV += (-this.hic * 625 - this.hicV * 9) * dt; this.hic = clamp(this.hic + this.hicV * dt, -1.3, 1.3);
    this.nose += this.pitchV * dt; this.pitch = this.nose + this.up + (this.grounded ? this.hic * (this.hic > 0 ? 0.016 : 0.022) : 0);
    this.suspV += ((-0.15 * this.sit - this.susp) * lerp(260, 110, this.sit) - this.suspV * 17) * dt;
    this.susp = clamp(this.susp + this.suspV * dt, -0.11 - 0.06 * this.sit, 0.06);

    this.wheelF += this.speed * Math.sign(vL || 1) / 0.293 * dt;
    this.spinR = damp(this.spinR, vL * (1 + this.slide * this.throttle * 0.7) + Math.max(this.donut, this.burn) * this.throttle * 15, 20, dt) * (1 - 0.35 * this.skid);
    this.wheelR += this.spinR / S.rWheel * dt;
  }

  // Kąt natarcia: 'over' = da się wjechać na przeszkodę, 'wall' = da się przejechać kawałek po ścianie, null = zderzenie.
  rides(c) {
    const rx = this.vx - c.vx, rz = this.vz - c.vz, s = Math.hypot(rx, rz), vn = -(rx * c.nx + rz * c.nz);
    if (vn < 0.3 || s < 5 || Math.hypot(this.vx, this.vz) < 4.2) return null;
    const a = Math.asin(clamp(vn / s, 0, 1));
    // maska, bagażnik i małe przedmioty puszczają też na wprost; bok auta do ok. 53 stopni
    if (!c.p.solid && c.p.top <= 1.5) return (c.rim < 0.42 || (c.len < 2.6 ? vn < 24 : a < 0.92 + 0.3 * clamp((9.5 - s) / 2, 0, 1) && vn < 17)) ? 'over' : null; // zahaczenie samego rogu też puszcza
    return c.len > 2.5 && (this.soft || this.grounded && !this.hop) && this.y < 2 && s > 8 && vn > 1 && vn < 16.5 && a < 0.68 ? 'wall' : null; // ściana do ok. 39 stopni
  }
  // od jakiej prędkości prostopadłej jest wypadek: na wprost 8 m/s, pod kątem poniżej 45 stopni dopiero 12
  limit(vn, s) { return lerp(12, 8, clamp((Math.asin(clamp(vn / Math.max(s, 0.1), 0, 1)) - 0.78) / 0.5, 0, 1)); }

  // Jazda po ścianie: prędkość prostopadła do muru zamienia się we wspinanie, reszta niesie motocykl wzdłuż niego.
  mount(c) {
    const vn = -((this.vx - c.vx) * c.nx + (this.vz - c.vz) * c.nz);
    const base = this.hop || !this.grounded ? this.world.height(this.x, this.z, 0.3) : this.y; // z dachu auta albo w locie też można trafić na ścianę
    this.hop = false; this.grounded = true;
    this.wall = { nx: c.nx, nz: c.nz, base, y: this.y - base, v: clamp(1.2 + vn * 0.32, 1.5, 4.6) * clamp(1.15 - (this.y - base) * 0.6, 0.35, 1), k: 0, t: 0 };
    this.vx += c.nx * vn; this.vz += c.nz * vn; this.sliding = false; this.kick = 0; this.thump = Math.max(this.thump, 1 + vn * 0.35);
  }
  climb(x, z, h, dt) {
    const m = this.wall, c = this.world.collide(x, z, 0.8, m.base + 0.1, 0), left = m.nx * Math.cos(this.yaw) - m.nz * Math.sin(this.yaw), side = Math.sign(left) || 1;
    const off = v => { this.wall = null; this.grounded = this.y - h < 0.06; if (!this.grounded) { this.soft = 1; this.vy = v; this.air = 0; this.jx = x; this.jz = z; } return [x, z]; };
    if (!c || c.nx * m.nx + c.nz * m.nz < 0.8) return off(clamp(m.v, -3, 2)); // koniec ściany albo coś na drodze
    m.nx = c.nx; m.nz = c.nz; m.t += dt;
    const into = -this.steer * side, vn = (this.vx - c.vx) * c.nx + (this.vz - c.vz) * c.nz;
    this.vx -= vn * c.nx; this.vz -= vn * c.nz;
    m.v -= G * (into > 0.3 && this.speed > 9 ? 0.6 : 0.95) * dt; m.y += m.v * dt; // dociskanie do ściany przedłuża jazdę
    if (into < -0.55 && m.t > 0.15) { this.vx += c.nx * 2.2; this.vz += c.nz * 2.2; return off(Math.min(m.v, 0.5)); } // odbicie gałką
    if (m.y <= 0 || this.speed < 4) { this.vx += c.nx * 0.9; this.vz += c.nz * 0.9; this.y = Math.max(h, m.base + Math.max(0, m.y)); return off(m.v); }
    m.k = damp(m.k, clamp(m.y / 0.8, 0, 1) ** 0.7, 14, dt); this.tilt = side * m.k * 0.92; this.y = Math.max(h, m.base + m.y); this.vy = m.v;
    const f = Math.exp(-0.035 * dt); this.vx *= f; this.vz *= f; this.r *= Math.exp(-12 * dt);
    this.yaw = wrapPi(this.yaw + wrapPi(Math.atan2(this.vx, this.vz) - this.yaw) * (1 - Math.exp(-8 * dt)));
    const push = (lerp(0.52, 0.17, m.k) - (0.8 - c.depth)) * (1 - Math.exp(-16 * dt)); // koła dochodzą do muru, gdy motocykl się kładzie
    return [x + c.nx * push, z + c.nz * push];
  }

  bounce(nx, nz, ox = 0, oz = 0) {
    const rel = (this.vx - ox) * nx + (this.vz - oz) * nz;
    if (rel >= 0) return;
    if (-rel > this.impact) this.hit = { vx: this.vx, vz: this.vz, nx, nz, ox, oz, k: -rel };
    const e = 1.28;
    this.vx -= rel * nx * e; this.vz -= rel * nz * e;
    const fr = clamp(1 + rel * 0.018, 0.55, 1);
    this.vx *= fr; this.vz *= fr;
    this.impact = Math.max(this.impact, -rel);
    // obróć nos wzdłuż ściany, żeby dało się jechać dalej
    const want = Math.atan2(this.vx, this.vz);
    this.yaw += clamp(wrapPi(want - this.yaw), -0.25, 0.25) * clamp(-rel / 8, 0, 1);
    this.r *= 0.6;
  }
}

// Kamera jak w Ace Combat. Leci własnym torem: goni kierunek PRĘDKOŚCI (nie dziobu) z opóźnieniem,
// więc motocykl obraca się i dryfuje przed nią, a dopiero potem kamera dochodzi. Horyzont tylko lekko
// się przechyla w stronę skrętu. Gaz wypycha motocykl do przodu, hamowanie wciąga go w kamerę,
// nurkowanie i unoszenie przodu przesuwa kadr w pionie. W kółkach kamera prawie stoi i patrzy.
const ZOOM = 0.956; // bliżej = motocykl większy na ekranie
export class ChaseCamera {
  constructor() { this.aspect = 0.5; this.fovBase = 62; this.snap = true; this.shake = 0; this.t = 0; }
  reset() { this.snap = true; }
  update(dt, b, world) {
    dt = Math.min(dt, 0.05); this.t += dt;
    const wide = this.aspect >= 0.8, dn = b.donut || 0;
    if (this.snap) {
      Object.assign(this, { yaw: b.yaw, yawV: 0, ex: 0, ez: 0, vx: 0, vz: 0, roll: 0, rollV: 0, fov: this.fovBase, y: b.y, dist: wide ? 2.6 : 3.3, driftK: 0, back: 1, swing: 0, swingV: 0, fax: 0, faz: 0, room: 0, hv: 0, hb: 0, push: 0, spin: 0, gas0: 0 });
      this.snap = false;
    }
    this.driftK = damp(this.driftK, b.slide, b.slide > this.driftK ? 5 : 2.2, dt);
    this.spin = damp(this.spin, dn, dn > this.spin ? 3 : 1.6, dt);
    const velYaw = b.speed > 2.5 ? Math.atan2(b.vx, b.vz) : b.yaw;
    const fwd = b.speed > 2.5 && Math.cos(velYaw - b.yaw) < 0 ? b.yaw : velYaw;
    const target = fwd + wrapPi(b.yaw - fwd) * 0.22;
    const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n;
    const w = lerp(4.2, 2.6, this.driftK) * (1 - 0.94 * this.spin);
    const om = lerp(3.3, 2.5, this.driftK), gain = lerp(0.62, 1.35, this.driftK) * (1 - 0.75 * this.spin);
    const tight = wide ? 1.15 : 0.8;
    this.fax = damp(this.fax, clamp(b.ax, -16, 16), 12, dt); this.faz = damp(this.faz, clamp(b.az, -16, 16), 12, dt);
    for (let i = 0; i < n; i++) {
      this.yawV += (wrapPi(target - this.yaw) * w * w - this.yawV * 2 * 0.8 * Math.max(w, 1.4)) * h;
      this.yaw += this.yawV * h;
      this.vx += (-this.ex * om * om - this.vx * 2 * 0.6 * om - this.fax * gain * tight) * h;
      this.vz += (-this.ez * om * om - this.vz * 2 * 0.6 * om - this.faz * gain * tight) * h;
      this.ex += this.vx * h; this.ez += this.vz * h;
      this.rollV += ((b.lean * lerp(0.62, 0.68, this.driftK) * (1 - 0.7 * this.spin) - this.roll) * 13 - this.rollV * 7.2) * h;
      this.roll += this.rollV * h;
      // bok: motocykl ucieka na zewnątrz zakrętu (skręt w lewo = w prawo na ekranie) i odsłania stronę, w którą jedzie
      const aL = this.fax * Math.cos(this.yaw) - this.faz * Math.sin(this.yaw), lead = (b.steer || 0) * 3.2 * clamp(b.speed / 9, 0, 1) * (1 - 0.6 * this.spin);
      this.swingV += ((aL * gain * 1.1 + lead) * tight - this.swing * om * om - this.swingV * 2 * 0.62 * om) * h;
      this.swing += this.swingV * h;
      // pion: przysiad przy gazie, nurkowanie przy hamowaniu, wybicie i lądowanie
      this.hv += (((b.aLong || 0) * 0.016 - clamp(b.vy || 0, -6, 6) * 0.05 - this.hb) * 46 - this.hv * 9) * h;
      this.hb += this.hv * h;
    }
    this.yaw = wrapPi(this.yaw);
    this.y = damp(this.y, b.y, b.grounded ? 9 : 6, dt);
    // dopalacz: dodanie gazu daje krótkie szarpnięcie pola widzenia
    if (b.throttle > 0.5 && this.gas0 < 0.5) this.push = 1;
    this.gas0 = b.throttle; this.push = Math.max(0, this.push - dt * 1.5);

    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    let lat = this.swing, lon = this.ex * sy + this.ez * cy;
    const sp = clamp(b.speed / 46, 0, 1), flip = clamp((b.up || 0) / 0.5, 0, 1), fly = b.grounded ? 0 : clamp((b.air || 0) * 3, 0, 1);
    this.fov = damp(this.fov, this.fovBase + 17 * sp + 4 * this.driftK + 5 * this.push * this.push, 4, dt);
    // im szybciej, tym bliżej pleców kierowcy; w drifcie, na kole i w skoku kamera się cofa
    const close = clamp((b.speed - 9) / 37, 0, 1) ** 0.85 * (1 - 0.8 * this.driftK) * (1 - 0.7 * flip) * (1 - fly) * (1 - 0.6 * (b.skid || 0)); this.close = damp(this.close || 0, close, 3, dt);
    this.dist = damp(this.dist, (wide ? 2.6 : 3.3) - (wide ? 0.78 : 1.0) * close + (wide ? 0.55 : 0.9) * this.driftK + 0.55 * this.spin + 0.75 * flip + 1.1 * fly, 4, dt);
    const D = this.dist * ZOOM, halfW = Math.tan(this.fov * Math.PI / 360) * this.aspect * D;
    // głowa kierowcy wychyla się dalej niż koła, więc zostaw na nią miejsce po stronie pochylenia
    const room = 1.5 * Math.max(0, Math.sin(b.lean - this.roll) * Math.sign(lat || 1) * -1);
    this.room = damp(this.room, room, 8, dt);
    // miękkie ograniczenie, żeby motocykl nigdy nie wyleciał z kadru
    const lim = Math.max(halfW * 0.2, Math.min(halfW * 0.86 - 0.25 - this.room, halfW * (wide && lat > 0 ? 0.40 : 0.50))), soft = (v, l) => l * Math.tanh(v / l);
    lat = soft(lat, lim); lon = lon < 0 ? soft(lon, 0.55) : Math.min(lon, 0.55);
    this.latOut = lat; this.halfW = halfW;

    this.shake = Math.max(0, this.shake - dt * 2.4);
    const sh = this.shake * this.shake * 0.13 + sp * sp * 0.006 + this.driftK * 0.004 + this.spin * 0.004;
    const nx = Math.sin(this.t * 47) + Math.sin(this.t * 31.3), ny = Math.sin(this.t * 53.1) + Math.sin(this.t * 38.7);

    this.pin = damp(this.pin ?? 1, this.tight ? 0 : 1, this.tight ? 14 : 3, dt); lat *= this.pin; lon *= this.pin;
    const wa = b.wall; this.wx = damp(this.wx || 0, wa ? wa.nx * 0.75 : 0, 7, dt); this.wz = damp(this.wz || 0, wa ? wa.nz * 0.75 : 0, 7, dt); // przy jeździe po ścianie kamera odsuwa się od muru
    const px = b.x + lat * cy + lon * sy + this.wx, pz = b.z - lat * sy + lon * cy + this.wz;
    const height = (wide ? 1.50 : 1.62) + 0.12 * this.driftK + 0.45 * this.spin + clamp(this.hb, -0.22, 0.2) + 0.06 * this.close;
    let cx, cz, back = 1;                     // nie wchodź w ściany
    this.tight = true;
    for (const f of [1, 0.8, 0.62, 0.46, 0.3, 0.14]) {
      back = f;
      if (!world.solid(px - sy * D * f, pz - cy * D * f, 0.45, this.y + height)) { this.tight = f < 0.4; break; }
    }
    this.back = back < this.back ? damp(this.back, back, 14, dt) : damp(this.back, back, 3, dt);
    cx = px - sy * D * this.back; cz = pz - cy * D * this.back;
    const lift = clamp((0.5 - this.back) / 0.36, 0, 1) * 1.7; // przyciśnięta do ściany patrzy z góry
    const gy = world.height(cx, cz, this.y + 1.5), near = f => world.car ? world.car(cx + sy * f, cz + cy * f)?.d ?? 2 : 2, cr = Math.min(near(0), near(0.9));
    this.over = damp(this.over || 0, Math.max(b.hop ? (b.soft ? clamp(b.y / 0.8, 0, 1) : 1) : 0, clamp((0.9 - cr) / 0.9, 0, 1)), 16, dt); // nad autami kamera przelatuje górą
    const camY = Math.max(this.y + height, gy + 0.6, this.y + height + (gy + 1.95 - this.y - height) * this.over) + lift;
    // wzrok na plecach kierowcy; przy największych prędkościach odrobinę niżej, żeby tylne światło i jego smuga zostały w kadrze; kadr w pionie płynie za przyspieszeniem
    const ty = this.y + (wide ? 1.10 + (0.40 - (this.air = damp(this.air || 0, fly, 6, dt)) * 0.62) * clamp(b.speed / 26, 0, 1) - 0.17 * clamp((b.speed - 30) / 30, 0, 1) : 1.40) - 0.16 * Math.max(b.skid || 0, this.driftK) - clamp(this.hb, -0.22, 0.2) * 0.9 + clamp(b.pitch - 0.02, 0, 0.12) * 1.3, k = 10 / (D * this.back);
    this.pos = [cx + nx * sh * cy, camY + ny * sh, cz - nx * sh * sy];
    this.look = [cx + sy * 10, camY + (ty - camY) * k + ny * sh, cz + cy * 10];
    return this;
  }
}
