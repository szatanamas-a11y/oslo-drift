// Dźwięk syntetyczny: jednocylindrowy czterosuw 373 cm³, pisk opon, wiatr, woda, stuknięcia.
export class Sound {
  constructor() { this.on = true; }
  start() {
    if (this.c) { this.c.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = this.c = new AC(), sr = c.sampleRate, out = this.out = c.createGain(), lim = c.createDynamicsCompressor(); out.gain.value = .0; out.connect(lim); lim.connect(c.destination);
    // jeden zapłon na dwa obroty: 16 cykli z drobną losowością, 1 s = 50 zapłonów/s (6000 obr./min)
    const N = 16, per = Math.round(sr / 50), b = c.createBuffer(1, per * N, sr), d = b.getChannelData(0);
    for (let k = 0; k < N; k++) { const j = .85 + Math.random() * .3; for (let i = 0; i < per; i++) { const t = i / sr, x = Math.exp(-t * 210) * Math.sin(2 * Math.PI * 118 * t * (1 + .5 * Math.exp(-t * 90))) * 1.1 + Math.exp(-t * 420) * (Math.random() * 2 - 1) * .55 + Math.exp(-((t - .010) ** 2) * 9e4) * -.35 + .10 * Math.sin(2 * Math.PI * 25 * t); d[k * per + i] += x * j * .8; } }
    const e = this.eng = c.createBufferSource(); e.buffer = b; e.loop = true; const ws = c.createWaveShaper(), cv = new Float32Array(257); for (let i = 0; i < 257; i++) cv[i] = Math.tanh((i / 128 - 1) * 2.6); ws.curve = cv;
    this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.Q.value = 1.2; const pk = c.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 240; pk.gain.value = 7; pk.Q.value = 1; this.eg = c.createGain(); e.connect(ws); ws.connect(pk); pk.connect(this.lp); this.lp.connect(this.eg); this.eg.connect(out); e.start();
    const nb = c.createBuffer(1, sr * 2, sr), n = nb.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1; this.nb = nb;
    const noise = (type, f, q) => { const s = c.createBufferSource(); s.buffer = nb; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(out); s.start(); return { fl, g }; };
    this.sq = noise('bandpass', 1150, 7); this.sq2 = noise('bandpass', 760, 2.2); this.wind = noise('lowpass', 500, .4); this.road = noise('highpass', 3200, .3);
    c.resume?.();
  }
  set(p, k) { this.c && p.setTargetAtTime(k, this.c.currentTime, .035); }
  update(b, active, wet) {
    if (!this.c) return; this.set(this.out.gain, this.on && active ? .85 : 0);
    const v4 = this.v4 ? 1 : 0, r = v4 ? b.rpm * .66 : b.rpm; this.eng.playbackRate.setTargetAtTime((v4 ? b.rpm / 6000 * 1.75 : r / 6000) * (b.shiftT ? .93 : 1), this.c.currentTime, .02); this.set(this.lp.frequency, 420 + 2600 * b.throttle * (r / 9000) + r * .09 + v4 * 900); this.set(this.eg.gain, .20 + .26 * b.throttle + .05 * r / 9000);
    const s = Math.max(b.slide, (b.skid || 0) * .85) * Math.min(1, b.speed / 14); this.set(this.sq.g.gain, s * .16 * (1 - wet * .45)); this.set(this.sq.fl.frequency, 900 + 420 * Math.abs(b.beta) + b.speed * 9); this.set(this.sq2.g.gain, s * .26);
    const v = Math.min(1, b.speed / 45); this.set(this.wind.g.gain, v * v * .34); this.set(this.wind.fl.frequency, 260 + 1100 * v); this.set(this.road.g.gain, wet * Math.min(1, b.speed / 18) * .045 * (b.grounded ? 1 : .1));
  }
  hit(v, f = 220) { if (!this.c || !this.on) return; const c = this.c, s = c.createBufferSource(), g = c.createGain(), l = c.createBiquadFilter(); s.buffer = this.nb; l.type = 'lowpass'; l.frequency.value = f; g.gain.setValueAtTime(Math.min(1.4, v), c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .35); s.connect(l); l.connect(g); g.connect(this.out); s.start(0, Math.random()); s.stop(c.currentTime + .4); }
  chime(n = 0) { if (!this.c || !this.on) return; const c = this.c; [0, 4, 7].forEach((k, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = 440 * 2 ** ((k + n) / 12); g.gain.setValueAtTime(0, c.currentTime + i * .07); g.gain.linearRampToValueAtTime(.09, c.currentTime + i * .07 + .01); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + i * .07 + .5); o.connect(g); g.connect(this.out); o.start(c.currentTime + i * .07); o.stop(c.currentTime + i * .07 + .55); }); }
}
