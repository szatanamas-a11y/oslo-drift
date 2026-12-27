// Zwirtualizowana geometria tła: całe miasto pocięte na paczki po najwyżej 256 trójkątów, zebrane w kwartały 52 × 52 m. W każdym przebiegu (obraz, odbicie, cień)
// rysują się tylko paczki, które są w kadrze, zwrócone przodem, niezasłonięte przez budynki i większe niż ułamek piksela.
import * as THREE from 'three';
const MAX = 256, CELL = 52, GAP = 900; // GAP: krótką przerwę (w indeksach) taniej narysować niż zaczynać nowy zakres
// kwantyzacja: normalne w 4 bajtach zamiast 12, kolory w 8 zamiast 12
const pack = (k, a, w) => { const n = a.length / w; if (k === 'normal') { const q = new Int8Array(n * 4); for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) q[i * 4 + c] = Math.round(a[i * 3 + c] * 127); return new THREE.BufferAttribute(q, 4, true); }
  if (k === 'aCol' && a.every(v => v >= 0 && v <= 1)) { const q = new Uint16Array(n * 4); for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) q[i * 4 + c] = Math.round(a[i * 3 + c] * 65535); return new THREE.BufferAttribute(q, 4, true); } return new THREE.BufferAttribute(a, w); };
export class Virt {
  constructor(scene, vis) { this.scene = scene; this.vis = vis; this.sets = []; this.fr = new THREE.Frustum(); this.pm = new THREE.Matrix4(); this.on = true; this.stat = {}; }
  // px: najmniejsza widoczna wielkość szczegółu w pikselach (0 = nie pomijaj), far: rysuj całość w dalekiej mapie cieni
  add(geos, mat, { shadow = true, refl = true, far = false, order = 0, px = 0 } = {}) {
    geos = geos.filter(g => g.index.count); if (!geos.length) return; const names = Object.keys(geos[0].attributes), nv = geos.reduce((s, g) => s + g.attributes.position.count, 0), ni = geos.reduce((s, g) => s + g.index.count, 0), at = {};
    for (const k of names) { const w = geos[0].attributes[k].itemSize, a = new Float32Array(nv * w); let o = 0; for (const g of geos) { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; } at[k] = pack(k, a, w); }
    const I = new Uint32Array(ni); { let o = 0, b = 0; for (const g of geos) { const x = g.index.array; for (let i = 0; i < x.length; i++) I[o++] = x[i] + b; b += g.attributes.position.count; g.dispose(); } }
    // porządek: kratka terenu, potem kierunek ściany, żeby całe paczki dało się odrzucać
    const P = at.position.array, nt = ni / 3, N = new Float32Array(nt * 3), F = new Float32Array(nt), key = new Float64Array(nt), ord = new Uint32Array(nt);
    for (let t = 0; t < nt; t++) { const a = I[t * 3] * 3, b = I[t * 3 + 1] * 3, c = I[t * 3 + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z) || 1e-9, e = Math.max(Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz), Math.hypot(ux - vx, uy - vy, uz - vz)); x /= l; y /= l; z /= l; N[t * 3] = x; N[t * 3 + 1] = y; N[t * 3 + 2] = z; F[t] = l / (e || 1);
      const gx = Math.floor((P[a] + P[b] + P[c]) / 3 / CELL) + 512, gz = Math.floor((P[a + 2] + P[b + 2] + P[c + 2]) / 3 / CELL) + 512, d = Math.abs(y) > .7 ? (y > 0 ? 4 : 5) : (Math.floor((Math.atan2(z, x) / 6.2832 + 1) * 4 + .5) % 4); key[t] = (gz * 1024 + gx) * 6 + d; ord[t] = t; }
    ord.sort((a, b) => key[a] - key[b] || a - b); const J = new Uint32Array(ni); for (let t = 0; t < nt; t++) { const o = ord[t] * 3; J[t * 3] = I[o]; J[t * 3 + 1] = I[o + 1]; J[t * 3 + 2] = I[o + 2]; }
    const C = [], B = []; let last = -1; for (let s = 0; s < nt;) { let e = s + 1; while (e < nt && e - s < MAX && key[ord[e]] === key[ord[s]]) e++; let x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9, nx = 0, ny = 0, nz = 0, f = 0;
      for (let i = s * 3; i < e * 3; i++) { const v = J[i] * 3; x0 = Math.min(x0, P[v]); x1 = Math.max(x1, P[v]); y0 = Math.min(y0, P[v + 1]); y1 = Math.max(y1, P[v + 1]); z0 = Math.min(z0, P[v + 2]); z1 = Math.max(z1, P[v + 2]); }
      for (let i = s; i < e; i++) { const o = ord[i]; nx += N[o * 3]; ny += N[o * 3 + 1]; nz += N[o * 3 + 2]; f = Math.max(f, F[o]); } const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; let m = 1; for (let i = s; i < e; i++) { const o = ord[i] * 3; m = Math.min(m, N[o] * nx + N[o + 1] * ny + N[o + 2] * nz); }
      const cell = Math.floor(key[ord[s]] / 6), c = C.length / 12; if (cell !== last) { last = cell; B.push([x0, y0, z0, x1, y1, z1, c, c + 1]); } else { const b = B[B.length - 1]; b[0] = Math.min(b[0], x0); b[1] = Math.min(b[1], y0); b[2] = Math.min(b[2], z0); b[3] = Math.max(b[3], x1); b[4] = Math.max(b[4], y1); b[5] = Math.max(b[5], z1); b[7] = c + 1; }
      C.push((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2, nx, ny, nz, m > .1 ? Math.sqrt(1 - m * m) : 2, y1, f, s * 3, (e - s) * 3); s = e; }
    const set = { C: new Float32Array(C), n: C.length / 12, B: new Float32Array(B.flatMap(b => [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2, Math.hypot(b[3] - b[0], b[4] - b[1], b[5] - b[2]) / 2, b[4], b[6], b[7]])), m: B.length, J, px, views: {} };
    const ix = new THREE.BufferAttribute(J, 1); // jeden stały bufor dla wszystkich przebiegów: na kartę nic nie leci w trakcie jazdy
    const view = (name, ud) => { const g = new THREE.BufferGeometry(); for (const k of names) g.setAttribute(k, at[k]); if (name !== 'F') g.setDrawRange(0, 0); g.setIndex(ix); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); const o = new THREE.Mesh(g, mat); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = order; o.visible = false; Object.assign(o.userData, ud, { virt: name }); this.scene.add(o); const W = set.views[name] = { o, n: 0, a: new Int32Array(set.n + 1), c: new Int32Array(set.n + 1) }; if (name !== 'F') o.onAfterRender = r => this.rest(r, W); };
    view('M', { noShadow: 1, noRefl: 1 }); if (refl) view('R', { noShadow: 1 }); if (shadow) view('S', { noRefl: 1 }); if (far) view('F', { static: 1, noRefl: 1 }); this.sets.push(set);
  }
  // pierwszy zakres rysuje three.js (ustawia program i bufory), resztę dokładamy jednym poleceniem
  rest(r, W) {
    const gl = r.getContext(), k = W.n - 1; if (k < 1) return; if (this.md === undefined) this.md = gl.getExtension('WEBGL_multi_draw') || null; let t = 0;
    if (this.md) this.md.multiDrawElementsWEBGL(gl.TRIANGLES, W.c, 1, gl.UNSIGNED_INT, W.a, 1, k); else for (let i = 1; i <= k; i++) gl.drawElements(gl.TRIANGLES, W.c[i], gl.UNSIGNED_INT, W.a[i]);
    for (let i = 1; i <= k; i++) t += W.c[i]; r.info.render.triangles += t / 3; r.info.render.calls++;
  }
  show(name) { for (const s of this.sets) for (const k in s.views) s.views[k].o.visible = k === name; }
  // wybór paczek dla kamery; H: wysokość obrazu w pikselach
  pick(name, cam, H) {
    this.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.fr.setFromProjectionMatrix(this.pm); const pl = this.fr.planes, e = cam.matrixWorld.elements, x = e[12], y = e[13], z = e[14], persp = name !== 'S', K = persp ? H * cam.projectionMatrix.elements[5] / 2 : 0, vis = persp && this.on ? this.vis : null; let tris = 0, kept = 0, all = 0, rng = 0;
    for (const s of this.sets) { const v = s.views[name]; if (!v) continue; const C = s.C, S = v.a, K2 = v.c, Z = s.Z ||= new Float64Array(s.m); let w = 0, m = 0, end = -1, z0 = 0; all += s.n;
      for (let g = 0, u = 0; g < s.m; g++, u += 7) { const B = s.B, bx = B[u], by = B[u + 1], bz = B[u + 2], br = B[u + 3]; let st = 2; // 0 poza kadrem, 1 na krawędzi, 2 cały kwartał w kadrze
        for (let p = 0; p < 6; p++) { const n = pl[p].normal, k = n.x * bx + n.y * by + n.z * bz + pl[p].constant; if (k < -br) { st = 0; break; } if (k < br) st = 1; } if (!st) continue;
        const bd = persp ? Math.hypot(bx - x, by - y, bz - z) : 0; if (persp && this.on && bd - br > (name === 'R' ? 420 : s.px ? 260 : 1e9)) continue; // limit odległości: odbicia do 420 m, detale fasad do 260 m, bryły domów zawsze
        if (vis && bd > br + 25 && vis.hid(bx, bz, br, B[u + 4])) continue;
        Z[z0++] = Math.min(8191, Math.max(0, bd - br) * 4 | 0) * 1048576 + g * 4 + st; } // klucz: odległość, numer kwartału, stan
      const near = Z.subarray(0, z0); if (persp) near.sort(); // najbliższe najpierw: dalsze piksele odpadają, zanim policzy się ich światło
      for (let y0 = 0; y0 < z0; y0++) { const code = near[y0] % 1048576, st = code & 3, u = (code >> 2) * 7, B = s.B;
        for (let i = B[u + 5], q = i * 12; i < B[u + 6]; i++, q += 12) { const cx = C[q], cy = C[q + 1], cz = C[q + 2], r = C[q + 3];
          if (st === 1) { let ok = true; for (let p = 0; p < 6; p++) { const n = pl[p].normal; if (n.x * cx + n.y * cy + n.z * cz + pl[p].constant < -r) { ok = false; break; } } if (!ok) continue; }
          if (persp && this.on) { const dx = cx - x, dy = cy - y, dz = cz - z, d = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (C[q + 7] < 1.5 && dx * C[q + 4] + dy * C[q + 5] + dz * C[q + 6] > C[q + 7] * d + r) continue; // cała paczka tyłem
            if (s.px && d > r + 12 && C[q + 9] * K < s.px * (d - r)) continue; } // mniejsza niż ułamek piksela
          const a = C[q + 10], n = C[q + 11]; if (a >= end && a - end <= GAP && end >= 0) { K2[m - 1] += a + n - end; w += a + n - end; } else { S[m] = a * 4; K2[m++] = n; w += n; } end = a + n; kept++; } }
      tris += w / 3; v.n = m; rng += m; if (m) v.o.geometry.setDrawRange(S[0] / 4, K2[0]); else v.o.geometry.setDrawRange(0, 0); }
    this.stat[name] = [kept, all, tris, rng];
  }
}

// Drzewa: jedna pula na bliskie (pełna korona) i jedna na dalekie (impostor: płaska kartka z koroną sfotografowaną z 8 stron).
const FAR = 62;
export class Trees {
  constructor(r, scene, list, m) { // m: { leaf, leafDepth, bark, imp, bake, crown, trunk, stick }
    const [IW, IH, IY] = m.box; this.on = true; this.scr = new THREE.Frustum(); this.pm = new THREE.Matrix4(); this.s = new THREE.Sphere(); const n = list.length, O = new THREE.Object3D(); this.M = new Float32Array(n * 16);
    this.t = list.map((t, i) => { O.position.set(t[0], t[3] ?? .1, t[1]); O.rotation.y = t[0] * 7; O.scale.set(t[2], t[2] * (1 + .16 * Math.sin(t[1])), t[2]); O.updateMatrix(); O.matrix.toArray(this.M, i * 16); return [t[0], t[1], t[2] * 8.2, t[3] || 0]; });
    const pl = new THREE.PlaneGeometry(IW, IH).translate(0, IY, 0), mk = (g, mat, ud) => { const I = new THREE.InstancedMesh(g, mat, n); I.instanceMatrix.setUsage(THREE.DynamicDrawUsage); I.frustumCulled = false; I.count = 0; Object.assign(I.userData, ud); scene.add(I); return I; };
    this.near = [mk(m.crown, m.leaf, { depthMat: m.leafDepth }), mk(m.trunk, m.bark, {})]; this.far = [mk(pl, m.imp, { noShadow: 1 }), mk(m.stick, m.bark, { noShadow: 1 })];
    const rt = new THREE.WebGLRenderTarget(1024, 144, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthBuffer: true }), sc = new THREE.Scene(), o = new THREE.Mesh(m.crown, m.bake), c = new THREE.OrthographicCamera(-IW / 2, IW / 2, IH / 2, -IH / 2, .1, 40), cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha(), ac = r.autoClear; o.frustumCulled = false; sc.add(o); r.autoClear = false;
    r.setClearColor(0x808080, 0); r.setRenderTarget(rt); r.clear(); for (let v = 0; v < 8; v++) { const a = v * Math.PI / 4; c.position.set(Math.sin(a) * 20, IY, Math.cos(a) * 20); c.lookAt(0, IY, 0); c.updateMatrixWorld(); rt.viewport.set(v * 128, 0, 128, 144); r.setRenderTarget(rt); r.render(sc, c); } rt.viewport.set(0, 0, 1024, 144); r.setRenderTarget(null); r.setClearColor(cc, ca); r.autoClear = ac; m.imp.uniforms.tI.value = rt.texture;
  }
  update(cam, vis) {
    this.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse.copy(cam.matrixWorld).invert()); this.scr.setFromProjectionMatrix(this.pm); const e = cam.matrixWorld.elements, x = e[12], z = e[14]; let a = 0, b = 0;
    for (let i = 0; i < this.t.length; i++) { const [tx, tz, h, ty] = this.t[i], d = Math.hypot(tx - x, tz - z), far = this.on && d > FAR; if (d > 900) continue; if (d > 60) { this.s.center.set(tx, ty + h / 2, tz); this.s.radius = h * .75; if (!this.scr.intersectsSphere(this.s) || vis && vis.lx !== undefined && vis.hid(tx, tz, 4, h)) continue; }
      const L = far ? this.far : this.near, k = (far ? b++ : a++) * 16; for (const I of L) for (let q = 0; q < 16; q++) I.instanceMatrix.array[k + q] = this.M[i * 16 + q]; }
    for (const [L, n] of [[this.near, a], [this.far, b]]) for (const I of L) { I.count = n; I.instanceMatrix.clearUpdateRanges(); I.instanceMatrix.addUpdateRange(0, n * 16); I.instanceMatrix.needsUpdate = true; }
    this.n = [a, b];
  }
}
