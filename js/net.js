// Połączenie dwóch graczy bez własnego serwera.
// Gracze znajdują się po kodzie pokoju przez dwa publiczne pośredniki MQTT, a potem łączą się bezpośrednio (WebRTC).
// Gdy sieć nie wpuszcza połączenia bezpośredniego, jazda idzie przez pośrednika, tylko rzadziej. Wszystko, co przez niego przechodzi, jest szyfrowane kluczem z kodu.
const RELAYS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'], ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', LEN = 6, HEAD = 32, enc = new TextEncoder(), dec = new TextDecoder(), now = () => performance.now();
export const newCode = () => { let s = ''; while (s.length < LEN) { const b = crypto.getRandomValues(new Uint8Array(1))[0]; if (b < 248) s += ABC[b % 31]; } return s; };
// 0, O, 1, I i L nie występują w kodach, więc pomyłek przy przepisywaniu jest mniej
export const cleanCode = s => [...String(s || '').toUpperCase()].filter(c => ABC.includes(c)).join('').slice(0, LEN);
export const goodCode = s => cleanCode(s).length === LEN;

/* ---------- najprostszy klient MQTT 3.1.1: wejście do tematu, wysyłka bez potwierdzeń ---------- */
class Relay {
  constructor(url, sub, on) { this.url = url; this.sub = sub; this.on = on; this.up = false; this.dead = false; this.wait = 800; this.heard = -1e9; this.open(); }
  open() {
    if (this.dead) return; let w; try { w = this.w = new WebSocket(this.url, 'mqtt'); } catch { return this.again(); } w.binaryType = 'arraybuffer'; let buf = new Uint8Array(0);
    const late = setTimeout(() => { if (this.w === w && !this.up) w.close(); }, 9000);
    w.onopen = () => { const id = 'od' + [...crypto.getRandomValues(new Uint8Array(8))].map(v => v.toString(36)).join(''); this.put(0x10, [0, 4, 77, 81, 84, 84, 4, 2, 0, 40, ...this.str(id)]); };
    w.onmessage = e => {
      const a = new Uint8Array(e.data), b = new Uint8Array(buf.length + a.length); b.set(buf); b.set(a, buf.length); buf = b;
      for (;;) { let n = 0, k = 1, i = 1; for (; ; i++) { if (i >= buf.length) return; n += (buf[i] & 127) * k; k *= 128; if (!(buf[i] & 128)) break; if (i > 4) return w.close(); } i++; if (buf.length < i + n) return; this.pack(buf[0], buf.slice(i, i + n)); buf = buf.slice(i + n); }
    };
    w.onclose = () => { clearTimeout(late); if (this.w !== w) return; this.up = false; clearInterval(this.beat); this.again(); }; w.onerror = () => { };
  }
  again() { if (this.dead) return; clearTimeout(this.re); this.re = setTimeout(() => this.open(), this.wait); this.wait = Math.min(8000, this.wait * 1.7); }
  str(s) { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; }
  put(h, body) { const n = body.length, L = []; let k = n; do { L.push(k % 128 | (k > 127 ? 128 : 0)); k = k / 128 | 0; } while (k); const o = new Uint8Array(1 + L.length + n); o[0] = h; o.set(L, 1); o.set(body, 1 + L.length); if (this.w.readyState === 1) this.w.send(o); }
  pack(h, b) {
    const t = h >> 4; if (t === 2) { if (b[1]) return this.w.close(); this.put(0x82, [0, 1, ...this.str(this.sub), 0]); this.beat = setInterval(() => this.put(0xc0, []), 25000); }
    else if (t === 9) { this.up = true; this.wait = 800; }
    else if (t === 3) this.on(b.slice(2 + (b[0] << 8 | b[1]) + (h & 6 ? 2 : 0)), this);
  }
  send(topic, data) { if (!this.up || this.w.bufferedAmount > 40000) return false; const t = this.str(topic), o = new Uint8Array(t.length + data.length); o.set(t); o.set(data, t.length); this.put(0x30, o); return true; }
  close() { this.dead = true; clearTimeout(this.re); clearInterval(this.beat); try { this.w?.close(); } catch { } }
}

/* ---------- łącze: stan (powtarzany, więc zgubiony pakiet niczego nie psuje) i ruch motocykla ---------- */
export class Link {
  // h: { state(o): stan drugiego gracza, move(ms, Float32Array): jego ruch, change(): zmieniło się samo połączenie }
  constructor(code, host, h) {
    this.code = cleanCode(code); this.host = host; this.h = h; this.me = this.id(); this.peer = 0; this.rx = -1e9; this.seq = 0; this.last = { 0: 0, 1: 0 }; this.mine = {}; this.theirs = null; this.st = 'szukam'; this.full = false; this.pings = []; this.off = null; this.rtt = null; this.relays = []; this.tries = 0; this.t = { s: 0, r: 0, p: 0, c: 0 }; this.born = now(); this.dead = false;
    this.start(); this.iv = setInterval(() => this.tick(), 100); this.vis = () => { if (!document.hidden) for (const r of this.relays) if (!r.up && !r.dead) { clearTimeout(r.re); r.wait = 800; if (!r.w || r.w.readyState > 1) r.open(); } }; document.addEventListener('visibilitychange', this.vis);
  }
  id() { let v = 0; try { v = +sessionStorage.getItem('oslodrift.pid') || 0; } catch { } if (!v) { v = crypto.getRandomValues(new Uint32Array(1))[0] || 1; try { sessionStorage.setItem('oslodrift.pid', v); } catch { } } return v; }
  async start() {
    const base = await crypto.subtle.importKey('raw', enc.encode('oslo-drift/' + this.code), 'PBKDF2', false, ['deriveBits']), bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('oslo-drift pokoj 1'), iterations: 120000 }, base, 384));
    this.key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']); if (this.dead) return; const room = 'oslodrift1/' + [...bits.slice(32)].map(v => v.toString(16).padStart(2, '0')).join(''); this.out = room + (this.host ? '/h' : '/g'); const sub = room + (this.host ? '/g' : '/h');
    this.relays = RELAYS.map(u => new Relay(u, sub, async (d, r) => { try { const p = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, this.key, d.slice(12)); this.take(new Uint8Array(p), r); } catch { /* cudzy albo uszkodzony pakiet */ } }));
  }
  get direct() { return this.dc?.readyState === 'open'; }
  get ok() { return this.st === 'jest'; }
  get lag() { return now() - this.rx; }
  // czas drugiego gracza w tej chwili; działa dopiero, gdy off jest znane
  peerNow() { return now() + (this.off ?? 0); }

  wrap(type, body, to = this.peer) { const o = new Uint8Array(HEAD + body.length), v = new DataView(o.buffer); this.seq = Math.max(this.seq + 1, Date.now()); o[0] = type; v.setUint32(4, this.me); v.setUint32(8, to); v.setFloat64(16, this.seq); v.setFloat64(24, now()); o.set(body, HEAD); return o; }
  async relay(o, all) { if (!this.key) return; const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, o)), d = new Uint8Array(12 + c.length); d.set(iv); d.set(c, 12); if (all) { for (const r of this.relays) r.send(this.out, d); return; } for (const r of [...this.relays].sort((a, b) => b.heard - a.heard)) if (r.send(this.out, d)) return; }
  near(o) { if (!this.direct || this.dc.bufferedAmount > 30000) return false; try { this.dc.send(o); return true; } catch { return false; } }
  json(o, { all = false, to } = {}) { const p = this.wrap(0, enc.encode(JSON.stringify(o)), to); if (!this.near(p) || all) this.relay(p, true); }
  // ruch: bezpośrednio 25 razy na sekundę, przez pośrednika 12
  move(a) { if (!this.ok) return; const t = now(); if (t - this.t.r < (this.direct ? 38 : 80)) return; this.t.r = t; const p = this.wrap(1, new Uint8Array(a.buffer, a.byteOffset, a.byteLength)); if (!this.near(p)) this.relay(p); }
  share(o) { Object.assign(this.mine, o); this.t.s = 0; }
  say(all) { this.json({ t: 's', ...this.mine }, { all }); }

  take(o, r) {
    if (this.dead || o.length < HEAD) return; const v = new DataView(o.buffer, o.byteOffset), type = o[0], from = v.getUint32(4), to = v.getUint32(8), seq = v.getFloat64(16), time = v.getFloat64(24), t = now(); if (from === this.me) return;
    if (this.host) { if (from !== this.peer) { if (this.peer && t - this.rx < 8000) { if (t - this.t.c > 1500) { this.t.c = t; this.relay(this.wrap(0, enc.encode('{"t":"full"}'), from), true); } return; } this.greet(from); } if (to && to !== this.me) return; }
    else { if (to && to !== this.me) { return; } if (from !== this.peer) this.greet(from); if (!to) { this.rxHost = t; return; } }
    if (r) r.heard = t; this.rx = t; if (type === 1) { if (seq <= this.last[1]) return; this.last[1] = seq; return this.h.move(time, new Float32Array(o.slice(HEAD).buffer)); }
    let m; try { m = JSON.parse(dec.decode(o.subarray(HEAD))); } catch { return; }
    if (m.t === 'full') { if (!this.full) { this.full = true; this.h.change(); } return; } this.full = false;
    if (m.t === 's') { if (seq <= this.last[0]) return; this.last[0] = seq; this.theirs = m; this.set('jest'); this.h.state(m); }
    else if (m.t === 'p') this.json({ t: 'q', a: m.a, b: t }); else if (m.t === 'q') { const rtt = t - m.a; this.pings.push([rtt, m.b - (m.a + t) / 2]); if (this.pings.length > 14) this.pings.shift(); const b = this.pings.reduce((x, y) => y[0] < x[0] ? y : x); this.off = b[1]; this.rtt = this.rtt === null ? rtt : this.rtt + (rtt - this.rtt) * .25; }
    else if (m.t === 'o' && !this.host) this.answer(m); else if (m.t === 'a' && this.host && m.n === this.tries) this.pc?.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(() => { });
    else if (m.t === 'bye') { this.rx = -1e9; this.set('wyszedł'); }
  }
  greet(id) { this.peer = id; this.last = { 0: 0, 1: 0 }; this.pings = []; this.off = null; this.gotN = 0; this.t.s = this.t.p = 0; this.drop(); this.tries = 0; this.next = now() + 300; }
  set(s) { if (s === this.st || this.dead) return; this.st = s; this.h.change(); }
  tick() {
    const t = now(); if (this.st === 'jest' && t - this.rx > 6000) this.set('zerwane'); else if (this.st === 'zerwane' && t - this.rx > 45000) this.set('wyszedł');
    const every = this.ok || !this.peer ? 700 : 400; if (t - this.t.s > every) { this.t.s = t; const all = t - (this.t.a || -1e9) > 4000; if (all) this.t.a = t; this.say(all); }
    if (this.peer && this.lag < 6000 && t - this.t.p > (this.pings.length < 8 ? 350 : 3000)) { this.t.p = t; this.json({ t: 'p', a: t }); }
    if (this.host && this.ok && !this.direct && this.tries < 5 && t > (this.next || 0)) this.offer();
  }

  /* ---------- połączenie bezpośrednie: zakładający pokój proponuje, drugi odpowiada ---------- */
  peerc() { this.drop(); const pc = this.pc = new RTCPeerConnection({ iceServers: ICE }); pc.onconnectionstatechange = () => { if (this.pc === pc && /failed|closed/.test(pc.connectionState)) this.drop(); }; return pc; }
  wire(dc) { this.dc = dc; dc.binaryType = 'arraybuffer'; dc.onopen = () => this.h.change(); dc.onclose = () => { if (this.dc === dc && !this.dead) { this.dc = null; this.next = now() + 2500; this.h.change(); } }; dc.onmessage = e => this.take(new Uint8Array(e.data)); }
  ready(pc) { return pc.iceGatheringState === 'complete' ? Promise.resolve() : new Promise(res => { const f = () => { if (pc.iceGatheringState === 'complete') res(); }; pc.addEventListener('icegatheringstatechange', f); setTimeout(res, 1800); }); }
  async offer() { if (!window.RTCPeerConnection) { this.tries = 99; return; } const n = ++this.tries; this.next = now() + 9000 + n * 3000; try { const pc = this.peerc(); this.wire(pc.createDataChannel('jazda', { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); await this.ready(pc); if (this.pc !== pc || this.dead) return; for (let i = 0; i < 2; i++) this.json({ t: 'o', n, sdp: pc.localDescription.sdp }, { all: true }); } catch (e) { console.warn('p2p', e.message); } }
  async answer(m) { if (m.n === this.gotN || !window.RTCPeerConnection) return; this.gotN = m.n; try { const pc = this.peerc(); pc.ondatachannel = e => this.wire(e.channel); await pc.setRemoteDescription({ type: 'offer', sdp: m.sdp }); await pc.setLocalDescription(await pc.createAnswer()); await this.ready(pc); if (this.pc !== pc || this.dead) return; for (let i = 0; i < 2; i++) this.json({ t: 'a', n: m.n, sdp: pc.localDescription.sdp }, { all: true }); } catch (e) { console.warn('p2p', e.message); } }
  drop() { const { pc, dc } = this; this.pc = this.dc = null; try { dc?.close(); pc?.close(); } catch { } }
  close() { if (this.dead) return; if (this.peer) this.json({ t: 'bye' }, { all: true }); this.dead = true; clearInterval(this.iv); document.removeEventListener('visibilitychange', this.vis); setTimeout(() => { this.drop(); this.relays.forEach(r => r.close()); }, 400); }
}
