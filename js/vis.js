// Co widać z miejsca kamery: promienie po siatce miasta, zatrzymywane przez wysokie budynki.
// Auta i drzewa, do których nie dochodzi żaden promień, nie są rysowane. Nic nie powstaje w trakcie jazdy, zmienia się tylko widoczność.
const Q = 4, FAR = 440, STEP = 3;
export class Vis {
  constructor(polys) {
    const P = polys.filter(p => p.solid && p.top >= 11 && p.bot === undefined); let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    for (const p of P) { a = Math.min(a, p.bb[0]); b = Math.min(b, p.bb[1]); c = Math.max(c, p.bb[2]); d = Math.max(d, p.bb[3]); }
    this.x = a - 8; this.z = b - 8; this.w = Math.ceil((c - a + 16) / Q); this.h = Math.ceil((d - b + 16) / Q); this.wall = new Uint8Array(this.w * this.h); this.seen = new Uint32Array(this.w * this.h); this.top = new Float32Array(this.w * this.h); this.hor = new Float32Array(this.w * this.h); this.hid2 = new Uint32Array(this.w * this.h); this.id = 0; this.all = true; this.groups = []; this.n = 0;
    const inn = (q, x, z) => { let s = 0; for (let i = 0; i < q.length; i++) { const [ax, az] = q[i], [bx, bz] = q[(i + 1) % q.length], k = (bx - ax) * (z - az) - (bz - az) * (x - ax); if (k > 0) { if (s < 0) return false; s = 1; } else if (k < 0) { if (s > 0) return false; s = -1; } } return true; };
    for (const p of P) for (let j = (p.bb[1] - this.z) / Q | 0; j <= (p.bb[3] - this.z) / Q; j++) for (let i = (p.bb[0] - this.x) / Q | 0; i <= (p.bb[2] - this.x) / Q; i++) { const x = this.x + i * Q, z = this.z + j * Q; if ([[0, 0], [Q, 0], [0, Q], [Q, Q]].every(([u, v]) => inn(p.pts, x + u, z + v))) { const k = j * this.w + i; this.wall[k] = 1; this.top[k] = Math.max(this.top[k], Math.max(11, p.top * .8)); } } // tylko kratki w całości wewnątrz budynku
  }
  // czy walec o promieniu r i wierzchołku top jest w całości schowany za linią dachów
  hid(x, z, r, top) {
    if (this.all) return false; const w = this.w, h = this.h, dx = x - this.lx, dz = z - this.lz, d = Math.hypot(dx, dz); if (d > FAR - r - 20) return false; const m = Math.ceil((r + 6) / Q), i = (x - this.x) / Q | 0, j = (z - this.z) / Q | 0, tan = (top - this.y) / Math.max(d - r, 2) + .015, id = this.id;
    if (i - m < 0 || j - m < 0 || i + m >= w || j + m >= h) return false; for (let b = j - m; b <= j + m; b++) for (let a = i - m; a <= i + m; a++) { const k = b * w + a; if (this.hid2[k] === id && this.hor[k] < tan) return false; } return true;
  }
  add(mesh, pts) { this.groups.push({ mesh, c: pts.map(p => [p[0], p[1]]) }); mesh.userData.vis = true; }
  update(cam) {
    const e = cam.matrixWorld.elements, x = e[12], z = e[14], w = this.w, h = this.h, jump = Math.abs(x - this.lx) + Math.abs(z - this.lz) > 8; if (this.n++ % 3 && !jump) return; this.lx = x; this.lz = z; // co trzecia klatka, a po przeniesieniu kamery od razu
    this.y = e[13]; this.all = e[13] > 7; if (this.all) { for (const g of this.groups) g.mesh.userData.vis = true; return; } // z dachu opery widać ponad domami
    const id = ++this.id, yaw = Math.atan2(-e[8], -e[10]), half = Math.min(Math.PI, Math.atan(Math.tan(cam.fov * Math.PI / 360) * cam.aspect) + .5), N = 220;
    for (let r = 0; r <= N; r++) { const a = yaw + (r / N * 2 - 1) * half, dx = Math.sin(a) * STEP / Q, dz = Math.cos(a) * STEP / Q; let u = (x - this.x) / Q, v = (z - this.z) / Q, hz = -9; // hz: najwyższa linia dachów na tym promieniu
      for (let s = 0; s < FAR; s += STEP) { u += dx; v += dz; if (u < 0 || v < 0 || u >= w || v >= h) continue; const k = (v | 0) * w + (u | 0); if (this.hid2[k] !== id) { this.hid2[k] = id; this.hor[k] = hz; } else if (hz < this.hor[k]) this.hor[k] = hz; if (hz < -8) this.seen[k] = id; if (this.wall[k]) hz = Math.max(hz, (this.top[k] - this.y) / (s + STEP + Q)); } }
    const near = 3; // zapas 12 m, żeby nic nie wyskakiwało zza rogu
    for (const g of this.groups) { let ok = false; for (const [px, pz] of g.c) { const d2 = (px - x) ** 2 + (pz - z) ** 2; if (d2 < 900) { ok = true; break; } if (d2 > FAR * FAR) continue; const i = (px - this.x) / Q | 0, j = (pz - this.z) / Q | 0; if (i < 0 || j < 0 || i >= w || j >= h) { ok = true; break; }
        for (let m = -near; m <= near && !ok; m++) for (let n = -near; n <= near; n++) { const I = i + n, J = j + m; if (I >= 0 && J >= 0 && I < w && J < h && this.seen[J * w + I] === id) { ok = true; break; } } if (ok) break; } g.mesh.userData.vis = ok; }
  }
}
