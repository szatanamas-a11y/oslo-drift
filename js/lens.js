// Woda na obiektywie. Dwie warstwy: rozbryzg z setek drobnych kropelek rysowanych do tekstury
// (rg = nachylenie, b = grubość) i mgiełka mikrokropli, którą liczy ostatni przebieg renderowania.
import * as THREE from 'three';
const N = 620, R = Math.random;
export class Lens {
  constructor() {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.P = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.Q = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); g.setAttribute('iP', this.P); g.setAttribute('iQ', this.Q); g.instanceCount = 0; this.g = g;
    this.m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, uniforms: { uAsp: { value: 2 } },
      vertexShader: `in vec4 iP,iQ; uniform float uAsp; out vec2 p; out vec2 k; void main(){ p=position.xy*1.15; k=iQ.zw; float c=cos(iQ.y),s=sin(iQ.y); vec2 q=mat2(c,s,-s,c)*(p*vec2(1.,iQ.x))*iP.z; gl_Position=vec4(iP.x*2.-1.+q.x*2./uAsp,iP.y*2.-1.+q.y*2.,0.,1.); }`,
      fragmentShader: `in vec2 p; in vec2 k; layout(location=0) out vec4 o; void main(){ float a=atan(p.y,p.x); float r=length(p)*(1.+k.y*(.10*sin(a*2.+k.x*20.)+.06*sin(a*3.-k.x*37.))); if(r>1.) discard; float h=1.-r*r; vec2 n=p*(.35+.65*r*r); o=vec4(n*.43+.5,h,smoothstep(1.,.72,r)); }` });
    this.scene = new THREE.Scene(); const q = new THREE.Mesh(g, this.m); q.frustumCulled = false; this.scene.add(q); this.cam = new THREE.Camera();
    this.rt = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false }); this.d = []; this.mist = 0; this.seed = 0; this.c0 = new THREE.Color().setRGB(.5, .5, 0, THREE.LinearSRGBColorSpace);
  }
  size(w, h) { this.rt.setSize(Math.max(2, w), Math.max(2, h)); this.m.uniforms.uAsp.value = w / h; }
  get on() { return this.d.length > 0 || this.mist > .01; }
  // bryzg: a = siła 0..1, x = skąd leci (0..1 w poziomie); kropelki rozchodzą się wachlarzem od koła
  splash(a, x = .5) {
    if (this.mist < .04) this.seed = R() * 90; this.mist = Math.min(1, this.mist + .08 + a * .30);
    const n = 16 + Math.round(a * 80 * (.6 + R() * .8)), asp = this.m.uniforms.uAsp.value;
    for (let i = 0; i < n && this.d.length < N; i++) {
      const an = Math.PI * (.5 + (R() + R() - 1) * .62), far = .10 + R() ** .75 * (.55 + .55 * a), dx = Math.cos(an), dy = Math.sin(an), u = R(), r = u < .07 ? .0100 + R() * .0055 : .0036 + u * u * .0098, hit = .05 + R() * .09, px = x + dx * far * 1.5 / asp * 1.3, py = .04 + dy * far;
      this.d.push({ x: px, y: py, r, vx: dx * .5 / asp, vy: dy * .5, an: Math.atan2(-dx, dy), hit, l: -R() * .08, L: .16 + R() * .34 + r * 16, k: R(), st: 1.6 + R() * 2.4 });
    }
  }
  update(dt, speed) {
    const w = Math.min(1, speed / 30); this.mist = Math.max(0, this.mist - dt * (1.15 + .6 * w));
    let n = 0; for (const p of this.d) {
      p.l += dt; if (p.l > p.L || p.y < -.02 || p.y > 1.02) continue;
      if (p.l >= 0) { if (p.hit > 0) { p.hit -= dt; p.x += p.vx * dt; p.y += p.vy * dt; } else { p.st += (1.05 - p.st) * Math.min(1, dt * 11); p.x += (p.x - .5) * w * .10 * dt; p.y += ((p.y - .45) * w * .08 - p.r * 1.5) * dt; } }
      this.d[n++] = p;
    }
    this.d.length = n; this.d.forEach((p, i) => { const t = Math.max(0, p.l) / p.L; this.P.setXYZW(i, p.x, p.y, p.l < 0 ? 0 : p.r * Math.min(1, p.l * 26 + .4) * Math.sqrt(1 - t * t), 0); this.Q.setXYZW(i, p.st, p.an * Math.min(1, Math.max(0, p.st - 1)), p.k, .7); });
    this.g.instanceCount = n; this.P.needsUpdate = this.Q.needsUpdate = true;
  }
  render(r) { r.setRenderTarget(this.rt); r.setClearColor(this.c0, 0); r.clear(); r.render(this.scene, this.cam); r.setClearColor(0, 0); }
}
