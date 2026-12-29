import { Crash, CRASH_V } from './crash.js';
import { POSES } from './poses.js';
import * as THREE from 'three';
import { BikePhysics, SPEC, PANIGALE, ChaseCamera, wrapPi } from './physics.js';
import { buildCity, Buf, NX, NZ, WATER, cyl, newWall, poly3, box } from './city.js';
import { makeTextures, leafTexture, signTexture } from './textures.js';
import * as Mt from './materials.js';
import { buildBike } from './bike.js';
import { Reaper } from './reaper.js';
import { Contrail } from './contrail.js';
import { Hell } from './hell.js';
import { buildTraffic } from './traffic.js';
import { Pipeline, TIERS } from './render.js';
import { Vis } from './vis.js';
import { Virt, Trees } from './virt.js';
import { lodReady, thin } from './lod.js';
import { Facades } from './kit.js';
import { Crowd } from './crowd.js';
import { clockFace } from './clock.js';
import { Delivery } from './delivery.js';
import { decals, decalTexture } from './decals.js';
import { Sound } from './audio.js';
import { Music } from './music.js';
import { Haptics } from './haptics.js';
import { PLAY, LIGHT, buildPlay } from './play.js';
import { LITE, setLite } from './lite.js';
import { Duo } from './duo.js';

const $ = id => document.getElementById(id), G = Mt.G, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('oslodrift.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('oslodrift.' + k, JSON.stringify(v)); } catch { } } };
const tick = () => new Promise(r => setTimeout(r, 0));
const step = async (p, t) => { $('bar').style.transform = `scaleX(${p})`; $('loadtxt').textContent = t; await tick(); };

const TIMES = {
  dusk: { label: 'Zmierzch', sun: [-.62, .235, .75], col: [12, 6.0, 2.5], zen: [.11, .24, .52], hor: [.52, .46, .53], glow: [1.9, .74, .22], gnd: [.05, .052, .064], rim: [2.3, 1.3, .72], lamp: .8, lit: .42, fog: [.0048, 15, .00032, 1], exp: 1.08, cloud: [.40, .85, 1, 0], wet: .32, head: 11 },
  night: { label: 'Noc', sun: [-.5, .62, .6], col: [.34, .48, .80], zen: [.006, .012, .030], hor: [.045, .050, .075], glow: [.05, .06, .085], gnd: [.012, .012, .016], rim: [.55, .78, 1.3], lamp: 1.25, lit: .5, fog: [.0075, 12, .0003, 1], exp: 1.5, cloud: [.46, .7, 2, 0], wet: .4, head: 16 },
  dawn: { label: 'Mgła', sun: [.74, .20, .62], col: [9, 6.0, 3.9], zen: [.24, .33, .44], hor: [.62, .56, .53], glow: [1.5, .85, .42], gnd: [.08, .076, .072], rim: [1.0, .85, .7], lamp: .55, lit: .25, fog: [.0125, 15, .0007, 1.25], exp: 1.2, cloud: [.36, .7, .8, 0], wet: .3, head: 8 },
};

if (PLAY) for (const k in TIMES) Object.assign(TIMES[k], LIGHT);
// Gra zawsze leży w poziomie: gdy telefon jest w pionie (np. z blokadą obrotu), obracamy całą scenę o 90°.
const coarse = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window, stage = $('stage'); let rot = 0;
const loc = e => { const x = e.clientX, y = e.clientY, W = innerWidth, H = innerHeight; return rot === 90 ? [y, W - x] : rot === 180 ? [W - x, H - y] : rot === 270 ? [H - y, x] : [x, y]; };
// Obraz jest przypięty do obudowy telefonu: gdy system obróci stronę, scena obraca się przeciwnie i zostaje na miejscu.
// side = bok, przy którym jest góra gry; wybiera go pierwsze ułożenie poziome, a w menu można go zmienić, odwracając telefon.
let side = 90, sided = false; const angle = () => ((typeof window.orientation === 'number' ? window.orientation : screen.orientation?.angle || 0) + 360) % 360;
function layout() {
  const W = innerWidth, H = innerHeight; if (!W || !H) return null; const port = H > W, a = angle();
  if (coarse && !port && a % 180 && (!sided || document.body.className !== 'play')) { side = a; sided = true; }
  rot = !coarse ? 0 : (a % 180 !== 0) === !port ? (side - a + 360) % 360 : port ? 90 : 0;
  const turn = rot % 180 !== 0, w = turn ? H : W, h = turn ? W : H, R = document.documentElement.classList;
  stage.style.cssText = rot ? `width:${w}px;height:${h}px;transform:translate(${rot === 270 ? 0 : W}px,${rot === 90 ? 0 : H}px) rotate(${rot}deg)` : ''; for (const d of [90, 180, 270]) R.toggle('rot' + d, rot === d); R.toggle('port', w < h); R.toggle('low', h < 440); R.toggle('touch', coarse); return [w, h];
}
layout();
async function boot() {
  await step(.05, 'Uruchamiam silnik'); try { await Promise.race([document.fonts.load('800 40px "Familjen Grotesk"'), new Promise(r => setTimeout(r, 1500))]); } catch { }
  const canvas = $('gl'); let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false }); } catch (e) { return fail('Ta gra potrzebuje WebGL 2. Otwórz ją w aktualnej przeglądarce Chrome, Safari lub Firefox.'); }
  const gl = renderer.getContext(); if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return fail('Ta karta graficzna nie obsługuje renderowania HDR, którego gra wymaga.');
  gl.getExtension('OES_texture_float_linear'); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); fail('Przeglądarka zwolniła pamięć grafiki. Odśwież stronę, żeby jechać dalej.'); });
  const mobile = matchMedia('(pointer:coarse)').matches, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, .25, 5200), pipe = new Pipeline(renderer, scene);

  await step(.15, 'Liczę tekstury: asfalt, cegła, bruk'); const T = pipe.tex = makeTextures(renderer, mobile ? 512 : 1024, mobile);
  await step(.35, PLAY ? 'Rozkładam szary plac' : 'Stawiam kwartały i Operahuset'); const C = PLAY ? buildPlay() : buildCity(), W = C.world; C.vis = PLAY ? null : new Vis(C.polys); G.uCity.value = C.map; G.uCityR.value.copy(C.mapRect); if (!PLAY) Mt.bakePuddles(renderer); if (!PLAY) { const { o, u } = C.opera; G.uOpera.value.set(o[0], o[1], u[0], u[1]); }
  if (!PLAY) await step(.55, 'Gaszę i zapalam latarnie'); const cityM = Mt.cityMaterial(T), surfM = Mt.surfaceMaterial(T);
  const add = (g, m, ud = {}) => { const o = new THREE.Mesh(g, m); Object.assign(o.userData, ud); scene.add(o); o.matrixAutoUpdate = false; return o; }, virt = pipe.virt = new Virt(scene, C.vis);
  const markM = Mt.surfaceMaterial(T), sigM = Mt.signalMaterial(); let floor = null;
  if (!PLAY) {
  { const B = [...C.chunks.values()]; virt.add(B.map(b => b.geo()), cityM, { far: true }); virt.add(B.filter(b => b.detail).map(b => b.detail.geo()), cityM, { refl: false, px: .8 }); }
  virt.add([C.posts.geo()], cityM, { px: .22 }); virt.add([C.surf.geo()], surfM, { refl: false, shadow: false });
  { const m = markM; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -2; virt.add([C.marks.geo()], m, { refl: false, shadow: false, order: 1 }); }
  if (!LITE) pipe.kit = new Facades(scene, Mt.cityMaterial(T, { KIT: 1 }), C.fac); virt.add([decals(C)], Mt.decalMaterial(decalTexture()), { refl: false, shadow: false, order: 1.2, px: 1 });
  add(C.signals.geo(), sigM, { noShadow: 1 });
  add(C.signs.geo(), Mt.signMaterial(signTexture()), { noShadow: 1 });
  { const m = new THREE.InstancedMesh(new THREE.SphereGeometry(.26, 6, 4).scale(1, .32, 1), Mt.bulbMaterial(), C.bulbs.length), O = new THREE.Object3D(); C.bulbs.forEach((b, i) => { O.position.set(b[0], b[1], b[2]); O.updateMatrix(); m.setMatrixAt(i, O.matrix); }); m.computeBoundingSphere(); m.userData.noShadow = 1; scene.add(m); }
  buildTrees(); buildWater(); buildHills();
  } else { floor = add(new THREE.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), Mt.playFloor(), { noShadow: 1, noRefl: 1 }); floor.frustumCulled = false; }
  { const s = add(new THREE.SphereGeometry(1, 32, 20), PLAY ? (G.uCloud ||= { value: new THREE.Vector4() }, Mt.playSky()) : Mt.skyMaterial(), { noShadow: 1 }); s.frustumCulled = false; s.renderOrder = -1; }

  await step(.68, 'Skręcam Svartpilena 401'); const paint = Mt.paintMaterial(), bikeM = Mt.paintMaterial(); bikeM.side = THREE.DoubleSide; bikeM.uniforms.uKick.value = .15; paint.uniforms.uKick.value = .18; const skinM = Mt.paintMaterial({ RIDER: 1 }); skinM.side = THREE.DoubleSide; const packM = Mt.paintMaterial({ PACK: 1 }); packM.uniforms.uKick.value = 0; const make = (kind, fit) => { const ph = fit === 5 ? { NB: 16 } : {}, f = Mt.paintMaterial({ RIDER: 1, SKIN: 1, ...ph, ...(fit === 5 ? { PHOTO: 1 } : {}) }); f.uniforms.uFit.value = fit; const o = buildBike(bikeM, skinM, { mat: f, pack: packM, uB: f.uniforms.uB, depth: Mt.depthMaterial({ SKIN: 1, ...ph, ...(fit === 5 ? { PHOTO: 1 } : {}) }, f.uniforms.uB, f.uniforms.uWind) }, kind, fit || 1); o.root.visible = false; scene.add(o.root); return o; };
  const RIDES = [{ name: 'Husqvarna Svartpilen 401', top: 182, spec: SPEC, v4: 0, bike: make('svart', 0) }]; await step(.78, 'Skręcam Panigale V4'); RIDES.push({ name: 'Ducati Panigale V4', top: 280, spec: PANIGALE, v4: 1, bike: make('pani', 5) }); let ride = 0, bike = RIDES[0].bike;
  // motocykle i postacie: pełna siatka tylko na ekranie wyboru, w jeździe lżejsza, w cieniu i odbiciu całkiem prosta
  if (await lodReady) for (const R of RIDES) R.bike.root.traverse(o => { const g = o.isMesh && o.geometry, n = g && g.attributes.position && !o.isInstancedMesh ? (g.index ? g.index.count : g.attributes.position.count) / 3 : 0; if (n < 1500 || o.userData.keep) return; try { const hero = n > 60000; o.userData.rlod = [g, thin(g, hero ? (LITE ? 15000 : 38000) : n * (LITE ? .26 : .45) | 0, hero ? .0018 : .0022), o.userData.rlod?.[2] || thin(g, Math.max(500, n * .12 | 0), .06, 1)]; if (!LITE) o.userData.rlod[3] = thin(g, hero ? 18000 : n * .28 | 0, hero ? .003 : .0032); /* niska i średnia */ } catch { } });
  const reapM = Mt.paintMaterial({ GHOST: 1 }); reapM.side = THREE.DoubleSide; reapM.uniforms.uKick.value = .15; const reaper = new Reaper(scene, reapM, W); if (await lodReady) reaper.root.traverse(o => { const g = o.isMesh && o.geometry, n = g ? g.index.count / 3 : 0; if (n > 900) try { o.userData.rlod = [g, thin(g, n * .55 | 0, .0022), thin(g, Math.max(400, n * .14 | 0), .05, 1)]; } catch { } }); reaper.haunt();
  const traffic = PLAY ? { update() { }, cars: [], tm: [], parked: [], live: [] } : buildTraffic(C, paint, scene, LITE ? 10 : 16), phys = new BikePhysics(W), chase = new ChaseCamera(), snd = new Sound(), fx = effects(), contrail = new Contrail(scene), crowd = pipe.crowd = PLAY ? { update() { }, draw() { } } : new Crowd(scene, C, LITE ? 60 : mobile ? 130 : 180, { mat: Mt.crowdMaterial(), depth: Mt.crowdDepth() }); sigM.uniforms.uClock = C.clock; snd.on = store.get('sound', true);

  // ekran wyboru: obie postaci stoją przy swoich maszynach na deptaku Karla Johana
  const stage3 = (() => {
    const e = C.edges.filter(q => q.row === 3).sort((a, b) => b.L - a.L)[0], yaw = Math.atan2(e.t[0], e.t[1]), F = [Math.sin(yaw), Math.cos(yaw)], R = [-F[1], F[0]], S = [e.A[0] + e.t[0] * e.L * .30, e.A[1] + e.t[1] * e.L * .30], put = (u, v) => [S[0] + R[0] * u + F[0] * v, S[1] + R[1] * u + F[1] * v];
    const at = POSES.map((l, k) => (store.get('pose' + k, -1) + 1) % l.length); at.forEach((v, k) => store.set('pose' + k, v)); // przy każdym otwarciu następna poza
    const ps = RIDES.map((q, k) => { const s = k ? 1 : -1, c = Math.cos(.42), n = Math.sin(.42), p = new BikePhysics(W); p.S = q.spec; const d = [R[0] * s * c - F[0] * n, R[1] * s * c - F[1] * n]; p.reset(...put(s * 1.22, 0), Math.atan2(d[0], d[1])); p.lean = .10; p.delta = k ? -.16 : .20; p.show = POSES[k][at[k]]; return p; });
    return { yaw, ps, S, F, R, put, mid: 0, pose(k, i = at[k] + 1) { at[k] = i % POSES[k].length; ps[k].show = POSES[k][at[k]]; store.set('pose' + k, at[k]); fade = .75; } };
  })();
  let duo = null; // wyścig we dwoje
  function choose(i) { ride = (i + RIDES.length) % RIDES.length; const R = RIDES[ride]; bike = R.bike; phys.S = R.spec; phys.gear = 0; snd.v4 = R.v4; store.set('ride', ride); document.querySelectorAll('.hero').forEach((h, k) => h.setAttribute('aria-pressed', k === ride)); cast(); }
  const sunNow = () => { const s = TIMES[time].sun, F = stage3.F, R = stage3.R; if (started) G.uSunDir.value.set(...s).normalize(); else G.uSunDir.value.set(-F[0] - R[0] * .75, .85, -F[1] - R[1] * .75).normalize(); Mt.bakeSky(); pipe.dirtyFar = true; }; // na ekranie wyboru słońce świeci zza kamery
  const cast = () => { sunNow(); RIDES.forEach((q, k) => q.bike.root.visible = !started || k === ride || !!duo?.on && duo.riv.on && !duo.riv.down); };
  document.querySelectorAll('.hero').forEach((h, k) => h.onclick = () => { if (duo?.open) return; if (k === ride) stage3.pose(k); else choose(k); hap?.hit(14, .4); });
  function buildTrees() {
    const g = new Buf({ position: 3, normal: 3, uv: 2, aR: 1 }); let s = 5; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 74; i++) { const a = R() * 6.283, u = R() * 2 - 1, r = Math.cbrt(R()) * .95, q = Math.sqrt(1 - u * u), n = new THREE.Vector3(Math.cos(a) * q, u, Math.sin(a) * q), c = new THREE.Vector3(n.x * r * 1.75, 4.7 + n.y * r * 2.15, n.z * r * 1.75), z = .75 + R() * .45, ax = new THREE.Vector3(R() - .5, R() - .5, R() - .5).normalize(), bx = new THREE.Vector3().crossVectors(ax, new THREE.Vector3(R() - .5, R() + .2, R() - .5)).normalize(); const N = n.clone().multiplyScalar(.85).add(new THREE.Vector3(0, .3, 0)).normalize(), P = (x, y) => { const p = c.clone().addScaledVector(ax, x * z).addScaledVector(bx, y * z); return { position: [p.x, p.y, p.z], normal: [N.x, N.y, N.z], uv: [x * .5 + .5, y * .5 + .5], aR: .35 + .65 * r }; }; const k = g.v(P(-1, -1)); g.v(P(1, -1)); g.v(P(1, 1)); g.v(P(-1, 1)); g.quad(k, k + 1, k + 2, k + 3); }
    const tr = newWall(), bark = { col: [.10, .085, .07], par: [0, .95, 0, 0] }; cyl(tr, 0, 0, 0, 3.4, .17, .1, 7, bark); for (let k = 0; k < 5; k++) { const a = k * 1.26; const b0 = tr.n; cyl(tr, 0, 0, 0, 2.2, .06, .03, 5, bark); for (let i = b0; i < tr.n; i++) { const p = tr.d.position, y = p[i * 3 + 1]; p[i * 3] += Math.cos(a) * y * .42; p[i * 3 + 2] += Math.sin(a) * y * .42; p[i * 3 + 1] = y * .9 + 2.9; } }
    const leaf = leafTexture(), st = newWall(); cyl(st, 0, 0, 0, 4.4, .16, .08, 4, bark); pipe.trees = new Trees(renderer, scene, C.trees, { leaf: Mt.leafMaterial(leaf), leafDepth: Mt.leafDepth(leaf), bark: cityM, imp: Mt.leafImpostor(), bake: Mt.leafBake(leaf), crown: g.geo(), trunk: tr.geo(), stick: st.geo() });
  }
  function buildWater() {
    const b = new Buf({ position: 3, aD: 1 }), cs = C.coast, off = [-1, 5, 14, 34, 80, 400, 3800];
    for (let k = 0; k < cs.length - 1; k++) for (let j = 0; j < off.length - 1; j++) { const P = (i, o) => { const [p, q] = cs[i], d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), far = clamp((o - 80) / 400, 0, 1), dx = d[0] / l * (1 - far) + (i / (cs.length - 1) - .5) * 1.8 * far, dz = d[1] / l * (1 - far) + far; return { position: [q[0] + dx * o, WATER, q[1] + dz * o], aD: Math.max(0, o) }; }; const a = b.v(P(k, off[j])); b.v(P(k + 1, off[j])); b.v(P(k + 1, off[j + 1])); b.v(P(k, off[j + 1])); b.quad(a, a + 3, a + 2, a + 1); }
    const w = add(b.geo(), Mt.waterMaterial(), { noRefl: 1, noShadow: 1 }); w.renderOrder = 2;
  }
  function buildHills() {
    const b = new Buf({ position: 3, normal: 3, aCol: 3 }), cx = 432, cz = 245, A = 96, R = 22, H = (x, z) => { const a = Math.sin(x * .0021 + 1.3) * Math.cos(z * .0017) + .5 * Math.sin(x * .0052 + z * .0041) + .25 * Math.sin(x * .013 - z * .011) + .1 * Math.sin(x * .04 + z * .037); return a; }, id = [];
    const pt = (i, j) => { const a = i / A * Math.PI * 2, t = j / R, k = 1 + 6 * t ** 1.7, x = cx + Math.cos(a) * 575 * k, z = cz + Math.sin(a) * 385 * k, s = Math.sin(a), fj = clamp((s - .12) / .3, 0, 1), rise = clamp((k - 1.05) / 2.6, 0, 1), land = (18 + 330 * rise ** 1.25) * (.62 + .38 * H(x, z)) * clamp((k - 1) * 9, 0, 1) - 1.5 * clamp(1.2 - k, 0, 1), isl = -30 + 75 * clamp(H(x * 1.7 + 300, z * 1.7) - .25, 0, 1) * clamp((k - 2.2), 0, 1) + 120 * clamp(k - 4.6, 0, 1); return [x, land * (1 - fj) + isl * fj, z]; };
    for (let j = 0; j <= R; j++) for (let i = 0; i <= A; i++) { const p = pt(i, j), q = pt(i + .5, j), r = pt(i, j + .5), n = new THREE.Vector3(r[0] - p[0], r[1] - p[1], r[2] - p[2]).cross(new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2])).normalize(); if (n.y < 0) n.negate(); b.v({ position: p, normal: [n.x, n.y, n.z], aCol: p[1] < 60 ? [.07, .08, .045] : [.03, .052, .034] }); }
    for (let j = 0; j < R; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i; b.quad(a, a + 1, a + A + 2, a + A + 1); }
    // skocznia Holmenkollen na północnym zachodzie
    const jx = -760, jz = -1000, jy = 215, C3 = [.55, .56, .57], rail = []; for (let k = 0; k <= 14; k++) { const t = k / 14; rail.push([jx + t * 170, jy + 118 * (1 - t) ** 1.9 + 12, jz + t * 60]); }
    const tri = (p, q, r) => { const n = new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).cross(new THREE.Vector3(r[0] - p[0], r[1] - p[1], r[2] - p[2])).normalize(), i = b.n; for (const v of [p, q, r]) b.v({ position: v, normal: [n.x, n.y, n.z], aCol: C3 }); b.tri(i, i + 1, i + 2); b.tri(i, i + 2, i + 1); };
    for (let k = 0; k < 14; k++) for (const [d0, d1, w0, w1] of [[0, 0, -7, 7], [0, -9 - 5 * (1 - k / 14), 7, 7], [0, -9 - 5 * (1 - k / 14), -7, -7]]) { const p = rail[k], q = rail[k + 1], a = [p[0] - w0 * .35, p[1] + d0, p[2] + w0], c = [p[0] - w1 * .35, p[1] + d1, p[2] + w1], e = [q[0] - w1 * .35, q[1] + d1, q[2] + w1], f = [q[0] - w0 * .35, q[1] + d0, q[2] + w0]; tri(a, c, e); tri(a, e, f); }
    for (const s of [-1, 1]) tri([jx + 6, jy + 118, jz - 6 * s], [jx + 22, jy - 40, jz - 6 * s], [jx + 6, jy - 40, jz - 6 * s]);
    const h = add(b.geo(), Mt.hillMaterial(), { noShadow: 1, noRefl: 1 }); h.material.side = THREE.DoubleSide; h.frustumCulled = false;
  }
  function effects() {
    const N = 380, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const P = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4), Q = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); g.setAttribute('iP', P); g.setAttribute('iQ', Q); g.instanceCount = N;
    const m = new THREE.Mesh(g, Mt.puffMaterial()); m.frustumCulled = false; m.renderOrder = 5; Object.assign(m.userData, { noShadow: 1, noRefl: 1 }); scene.add(m); const ps = Array.from({ length: N }, () => ({ l: 0 })); let n = 0;
    const S = 520, sb = new THREE.BufferGeometry(), sp = new Float32Array(S * 12), sa = new Float32Array(S * 4), ss_ = new Float32Array(S * 4), ix = []; for (let i = 0; i < S; i++) { ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); ss_.set([-1, 1, 1, -1], i * 4); } sb.setIndex(ix); sb.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sb.setAttribute('aA', new THREE.BufferAttribute(sa, 1)); sb.setAttribute('aS', new THREE.BufferAttribute(ss_, 1));
    const sk = new THREE.Mesh(sb, Mt.skidMaterial()); sk.frustumCulled = false; sk.renderOrder = 1.5; Object.assign(sk.userData, { noShadow: 1, noRefl: 1 }); scene.add(sk); let si = 0, last = null;
    const TN = 38, TM = 7, TS = TN * 6, tv = new THREE.Vector3(), tr = [], spare = [], tA = new THREE.InstancedBufferAttribute(new Float32Array(TS * 4), 4), tB = new THREE.InstancedBufferAttribute(new Float32Array(TS * 4), 4), tg = new THREE.InstancedBufferGeometry(); tg.setAttribute('position', g.attributes.position); tg.setIndex([0, 1, 2, 0, 2, 3]); tg.setAttribute('iA', tA); tg.setAttribute('iB', tB); const tm = new THREE.Mesh(tg, Mt.trailMaterial()); tm.frustumCulled = false; tm.renderOrder = 6; tm.userData.noShadow = 1; scene.add(tm);
    return {
      puff(x, y, z, vx, vy, vz, s, gr, a, life, fall = 0) { const p = ps[n++ % N]; Object.assign(p, { x, y, z, vx, vy, vz, s, gr, a, fall, l: life, L: life, rot: Math.random() * 6, rv: Math.random() - .5, k: Math.random() }); },
      skid(x, y, z, yaw, a) {
        if (a < .04) { last = null; return; } const w = .058, rx = Math.cos(yaw), rz = -Math.sin(yaw), cur = [x - rx * w, y + .018, z - rz * w, x + rx * w, y + .018, z + rz * w, a]; if (!last) { last = cur; return; } if (Math.hypot(cur[0] - last[0], cur[2] - last[2]) < .22) return; if (Math.hypot(cur[0] - last[0], cur[2] - last[2]) > 4) { last = cur; return; }
        const i = si++ % S; sp.set([last[0], last[1], last[2], last[3], last[4], last[5], cur[3], cur[4], cur[5], cur[0], cur[1], cur[2]], i * 12); sa.set([last[6], last[6], a, a], i * 4); last = cur; sb.attributes.position.needsUpdate = sb.attributes.aA.needsUpdate = true;
      },
      // smuga za tylnym światłem: odbitki kształtu lampy wzdłuż toru jazdy, L metrów. Pierwsze 2 cm są ostre, dalej każda jest coraz mocniej rozmyta, aż zleje się z tłem
      trail(lamp, M, a, L) {
        const S = lamp.length, W = S * TM * 3, p = spare.pop() || new Float32Array(42); lamp.forEach((l, s) => l.forEach((v, m) => tv.copy(v).applyMatrix4(M).toArray(p, (s * TM + m) * 3)));
        const far = o => Math.hypot(o.p[0] - p[0], o.p[1] - p[1], o.p[2] - p[2]); if (tr.length && (tr[0].W !== W || far(tr[0]) > 6)) tr.length = 0;
        if (tr.length > 1 && far(tr[1]) < .02) { spare.push(tr[0].p); tr[0].p = p; } else tr.unshift({ p, d: 0, W }); let n = 1; for (; n < tr.length; n++) { const o = tr[n].p, q = tr[n - 1].p; tr[n].d = tr[n - 1].d + Math.hypot(o[0] - q[0], o[1] - q[1], o[2] - q[2]); if (tr[n].d > 7.5) { n++; break; } } while (tr.length > Math.min(n, 400)) spare.push(tr.pop().p);
        const R = Math.min(L, tr[tr.length - 1].d); tm.visible = tr.length > 1 && R > .015 && a > .004; if (!tm.visible) return; let k = 1;
        let q = 0; const X = tA.array, Y = tB.array;
        for (let i = 0; i < TN; i++) { const w = (i + .5) / TN, d = R * w * w, dd = R * 2 * w / TN; while (k < tr.length - 1 && tr[k].d < d) k++; const A = tr[k - 1], B = tr[k], f = clamp((d - A.d) / Math.max(B.d - A.d, 1e-5), 0, 1), o = Math.max(0, d - .02), s = .0035 + .115 * o / (1 + .10 * o), al = a * .42 * dd * (1 - w * w) ** 1.2;
          for (let l = 0; l < S; l++) for (let m = 0; m < 6; m += 2, q += 4) { const c = (l * TM + m) * 3; for (let v = 0; v < 3; v++) { X[q + v] = A.p[c + v] + (B.p[c + v] - A.p[c + v]) * f; Y[q + v] = A.p[c + 6 + v] + (B.p[c + 6 + v] - A.p[c + 6 + v]) * f; } X[q + 3] = s; Y[q + 3] = al; } }
        tg.instanceCount = q / 4; tA.needsUpdate = tB.needsUpdate = true;
      },
      update(dt) { ps.forEach((p, i) => { if (p.l > 0) { p.l -= dt; p.vy -= p.fall * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.fall && p.y < .02) p.l = Math.min(p.l, .04); p.z += p.vz * dt; const d = Math.exp((p.fall ? -.5 : -1.7) * dt); p.vx *= d; p.vy *= d; p.vz *= d; p.s += p.gr * dt; p.rot += p.rv * dt; const t = Math.max(0, p.l / p.L); P.setXYZW(i, p.x, p.y, p.z, p.s); Q.setXYZW(i, p.a * t * t * Math.min(1, (1 - t) * 9 + .15), p.rot, p.k, 0); } else { P.setXYZW(i, 0, -50, 0, 0); Q.setXYZW(i, 0, 0, 0, 0); } }); P.needsUpdate = Q.needsUpdate = true; },
    };
  }

  // ---------- pora dnia ----------
  let time = store.get('time2', 'night'); if (!TIMES[time]) time = 'night';
  function setTime(k) {
    time = k; const t = TIMES[k], c = (u, v) => G[u].value.setRGB(...v, THREE.LinearSRGBColorSpace); G.uSunDir.value.set(...t.sun).normalize(); c('uSunCol', t.col); c('uZen', t.zen); c('uHor', t.hor); c('uGlow', t.glow); c('uGnd', t.gnd); c('uRim', t.rim);
    G.uLamp.value = t.lamp; G.uLit.value = t.lit; G.uWet.value = t.wet; G.uCloud.value.set(...t.cloud); G.uHeadC.value.setRGB(1, .93, .82, THREE.LinearSRGBColorSpace).multiplyScalar(t.head); pipe.u.uFog.value.set(...t.fog); pipe.mFinal.uniforms.uExp.value = t.exp; pipe.dirtyFar = true; Mt.bakeSky(); store.set('time2', k);
    document.querySelectorAll('#times button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === k));
  }
  $('times').innerHTML = Object.entries(TIMES).map(([k, t]) => `<button data-t="${k}">${t.label}</button>`).join(''); $('times').onclick = e => { const k = e.target.dataset.t; if (k) { setTime(k); sunNow(); } }; setTime(time);

  // ---------- jakość ----------
  let auto = store.get('tier', 'auto'), tier = auto === 'auto' ? (mobile ? 1 : 2) : clamp(auto | 0, 0, 3), fAcc = 0, fN = 0, hold = 0;
  // poziomy automatu: [jakość, skala pikseli]; cel to pełne 60 kl./s
  const LV = LITE ? [[0, .5], [0, .72], [0, 1], [0, 1.4], [0, 2]] : [[0, .45], [0, .7], [0, 1], [1, .8], [1, 1], [2, 1], [3, 1]], TOP = LITE ? 4 : mobile ? 5 : 6, L0 = LITE ? 1 : mobile ? 2 : 5, KEY = LITE ? 'lvl' : 'lv35'; let lv = clamp(store.get(KEY, L0) | 0, 0, TOP), cap = TOP, good = 0, eco = false; const bad = LV.map(() => 0), level = k => { lv = clamp(k, 0, TOP); tier = LV[lv][0]; pipe.setTier(...LV[lv]); store.set(KEY, lv); };
  const qb = $('quality'), qNames = ['Auto', ...TIERS.map(t => t.name[0].toUpperCase() + t.name.slice(1))]; const showQ = () => qb.textContent = 'Jakość: ' + qNames[auto === 'auto' ? 0 : auto + 1].toLowerCase(); showQ();
  qb.onclick = () => { auto = auto === 'auto' ? 0 : auto >= 3 ? 'auto' : auto + 1; if (auto !== 'auto') { tier = auto; pipe.setTier(tier); } else level(L0); store.set('tier', auto); showQ(); };
  if (LITE) { auto = 'auto'; qb.hidden = true; } { const b = $('liteb'); b.textContent = 'Grafika: ' + (LITE ? 'lekka' : 'pełna'); b.onclick = () => { if (setLite(!LITE)) location.reload(); }; }
  const resize = () => { const d = layout(); if (!d) return; const [w, h] = d; pipe.size(w, h); cam.aspect = w / h; chase.aspect = w / h; chase.fovBase = w > h ? 50 : 64; cam.updateProjectionMatrix(); }; if (auto === 'auto') { tier = LV[lv][0]; pipe.k = LV[lv][1]; } pipe.tier = tier; resize(); addEventListener('resize', resize); const turned = () => { resize(); setTimeout(resize, 120); setTimeout(resize, 450); }; addEventListener('orientationchange', turned); screen.orientation?.addEventListener?.('change', turned); document.addEventListener('fullscreenchange', () => setTimeout(resize, 60));

  // ---------- sterowanie ----------
  const inp = { steer: 0, gas: 0, brake: 0, lift: 0 }, keys = new Set(), touch = { steer: 0, gas: 0, brake: 0, lift: 0 };
  // gałka do siebie: martwa strefa rośnie ze skrętem, żeby zwykły zakręt nie podnosił koła
  const liftOf = (x, y) => { const m = Math.max(0, Math.abs(y) - .34 - .55 * Math.abs(x)) / .5; return Math.sign(y) * Math.min(1, m); }; const rId = new Map();
  // Gałka: przytrzymaj i ruszaj kciukiem. Trafienie obok przesuwa ją pod kciuk, puszczenie sprężynuje do środka.
  const stick = $('stick'), knob = $('knob'), pad = $('pad'), SR = 44; let sId = null, ox = 0, oy = 0;
  const grab = e => { const [x, y] = loc(e), b = stick.offsetWidth / 2, cx = stick.offsetLeft + b, cy = stick.offsetTop + b; sId = e.pointerId; ox = x; oy = y; const far = Math.hypot(x - cx, y - cy) > b * 1.05, H = stage.offsetHeight, tx = far ? Math.max(b + 6, x) - cx : 0, ty = far ? clamp(y, b + 6, H - b - 6) - cy : 0; stick.style.transform = `translate(${tx}px,${ty}px)`; stick.classList.add('on'); touch.steer = 0; };
  const lead = e => { const [x, y] = loc(e); let dx = x - ox, dy = y - oy; const d = Math.hypot(dx, dy); if (d > SR) { dx *= SR / d; dy *= SR / d; } knob.style.transform = `translate(${dx}px,${dy}px) rotateY(${dx * .35}deg) rotateX(${-dy * .35}deg)`; const v = clamp(d > SR ? (x - ox) / SR : dx / SR, -1, 1), a = Math.max(0, (Math.abs(v) - .07) / .93); touch.steer = Math.sign(v) * a ** 1.5; touch.lift = liftOf(dx / SR, dy / SR); };
  const drop = () => { sId = null; touch.steer = touch.lift = 0; knob.style.transform = stick.style.transform = ''; stick.classList.remove('on'); };
  const hitBtn = e => { let best = null, bd = 1e9; for (const k of ['gas', 'brake']) { const r = $('b-' + k).getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) - r.width / 2; if (d < bd) { bd = d; best = k; } } return bd < 60 ? best : null; };
  const syncR = () => { const on = new Set(rId.values()); for (const k of ['gas', 'brake']) { if (on.has(k) && !touch[k]) hap.hit(10, .3); touch[k] = on.has(k) ? 1 : 0; $('b-' + k).classList.toggle('on', on.has(k)); } };
  pad.addEventListener('pointerdown', e => { if (!playing) return; e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch { } if (loc(e)[0] < stage.offsetWidth * .48) { if (sId === null) grab(e); } else { rId.set(e.pointerId, hitBtn(e)); syncR(); } });
  pad.addEventListener('pointermove', e => { if (e.pointerId === sId) lead(e); else if (rId.has(e.pointerId)) { rId.set(e.pointerId, hitBtn(e)); syncR(); } });
  const up = e => { if (e.pointerId === sId) drop(); if (rId.delete(e.pointerId)) syncR(); }; pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up); addEventListener('contextmenu', e => e.preventDefault());
  // iOS: bez tego przytrzymanie dwoma palcami potrafi powiększyć lub przewinąć stronę
  for (const k of ['touchstart', 'touchmove']) pad.addEventListener(k, e => e.preventDefault(), { passive: false }); addEventListener('gesturestart', e => e.preventDefault());
  const release = () => { keys.clear(); rId.clear(); syncR(); drop(); };
  addEventListener('keydown', e => { const k = e.key.toLowerCase(); if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k) && playing) e.preventDefault(); if (!e.repeat) { if (k === 'escape' || k === 'p') playing ? pause() : started && play(); if (k === 'r' && playing) respawn(); } keys.add(k); }); addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); addEventListener('blur', release);
  const readInput = () => { const K = (...a) => a.some(k => keys.has(k)) ? 1 : 0; let pl = 0, s = K('arrowright', 'd') - K('arrowleft', 'a') + touch.steer, g = Math.max(K('arrowup', 'w'), touch.gas), b = Math.max(K('arrowdown', 's', ' '), touch.brake); const p = navigator.getGamepads ? [...navigator.getGamepads()].find(q => q && q.connected) : null; if (p) { const a = p.axes[0] || 0; if (Math.abs(a) > .12) s += a; pl = liftOf(a, p.axes[1] || 0); g = Math.max(g, p.buttons[7]?.value || 0, p.buttons[0]?.value || 0); b = Math.max(b, p.buttons[6]?.value || 0, p.buttons[1]?.value || 0); } inp.steer = clamp(s, -1, 1); inp.gas = g; inp.brake = b; inp.lift = clamp(K('shift', 'q') + touch.lift + pl, -1, 1); };

  // ---------- pełny ekran ----------
  const root = document.documentElement, canFs = !window.OsloApp && !!(root.requestFullscreen || root.webkitRequestFullscreen) && document.fullscreenEnabled !== false; let fsOn = store.get('fs', coarse);
  const showFs = () => $('fs').textContent = 'Pełny ekran: ' + (fsOn ? 'tak' : 'nie'); $('fs').hidden = !canFs; showFs();
  const goFs = async () => { if (!canFs || !fsOn) return; try { if (!(document.fullscreenElement || document.webkitFullscreenElement)) await (root.requestFullscreen ? root.requestFullscreen({ navigationUI: 'hide' }) : root.webkitRequestFullscreen()); await screen.orientation?.lock?.('landscape'); } catch { } setTimeout(resize, 80); };
  $('fs').onclick = async () => { fsOn = !fsOn; store.set('fs', fsOn); showFs(); if (fsOn) goFs(); else try { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch { } };

  // ---------- stan gry ----------
  let music = null, crash = null, hell = null, jam = 0, playing = false, started = false, fade = 0, sink = 0, t = 0, last = 0, safe = null, street = '', cue = 0;
  const wake = () => { hell?.end(); if (crash?.on) { crash.end(); for (const k of ['pad', 'hud']) $(k).classList.remove('off'); } if (crash) crash.out = 0, crash.splash = false; }; const spawn = () => { wake(); const a = C.node(4, NZ), b = C.node(5, NZ), y = Math.atan2(b[0] - a[0], b[1] - a[1]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; phys.reset(a[0] + (b[0] - a[0]) * .3 + nx * 3.4, a[1] + (b[1] - a[1]) * .3 + nz * 3.4, y); chase.reset(); }; spawn();
  const respawn = () => { wake(); if (!safe) return spawn(); if (PLAY) { phys.reset(...safe); chase.reset(); return; } let bd = 1e9, q = null; for (const e of C.edges) for (let s = .25; s < .8; s += .25) { const x = e.A[0] + (e.B[0] - e.A[0]) * s, z = e.A[1] + (e.B[1] - e.A[1]) * s, d = Math.hypot(x - safe[0], z - safe[1]); if (d < bd) { bd = d; q = [x, z, Math.atan2(e.t[0], e.t[1])]; } } if (Math.cos(q[2] - safe[2]) < 0) q[2] += Math.PI; phys.reset(...q); chase.reset(); };
  $('snd').textContent = 'Dźwięk: ' + (snd.on ? 'tak' : 'nie'); $('snd').onclick = () => { snd.on = !snd.on; store.set('sound', snd.on); $('snd').textContent = 'Dźwięk: ' + (snd.on ? 'tak' : 'nie'); };
  const hap = new Haptics(store.get('hap', true), coarse), hb = $('hap'); hb.hidden = !hap.ok; const showH = () => hb.textContent = 'Wibracje: ' + (hap.on ? 'tak' : 'nie'); showH(); hb.onclick = () => { hap.on = !hap.on; store.set('hap', hap.on); showH(); hap.hit(40, .7); };
  function play() { goFs(); if (!started) { fade = 1; chase.reset(); } started = playing = true; cast(); document.body.className = 'play'; snd.start(); music.start(); last = 0; $('go').textContent = 'Jedź dalej'; }
  let fpsA = 0; function pause() { if (fpsA) $('fps').textContent = ` · ${Math.round(1 / fpsA)} kl./s, obraz ${tier + 1}/4, ${pipe.W}×${pipe.H}`; playing = false; document.body.className = 'menu started'; release(); }
  // ---------- test płynności na tym telefonie: ile naprawdę kosztuje każda część klatki ----------
  $('bench').onclick = async () => {
    const B = $('benchbox'), was = window.__manual, wait = ms => new Promise(r => setTimeout(r, ms)), rt = new THREE.WebGLRenderTarget(1, 1), px = new Uint8Array(4), gl = renderer.getContext(), old = [pipe.tier, pipe.k], L = []; window.__manual = true; B.style.display = 'grid'; B.textContent = 'Mierzę, około 10 sekund…'; await wait(150);
    const sync = () => renderer.readRenderTargetPixels(rt, 0, 0, 1, 1, px), run = async (name, on, off) => { on?.(); for (let i = 0; i < 3; i++) draw(1 / 60); sync(); await wait(60); const n = 8, a = performance.now(); let c = 0; for (let i = 0; i < n; i++) { const b = performance.now(); draw(1 / 60); c += performance.now() - b; sync(); } const ms = (performance.now() - a) / n; off?.(); L.push([name, ms, c / n]); B.textContent = 'Mierzę: ' + name; await wait(60); return ms; };
    try {
      const full = await run('cała klatka', () => renderer.setRenderTarget(null)); await run('bez cieni', () => pipe.off.shadow = 1, () => pipe.off.shadow = 0); await run('bez odbić', () => pipe.off.refl = 1, () => pipe.off.refl = 0); await run('bez miasta', () => pipe.off.virt = 1, () => pipe.off.virt = 0);
      const hide = (o, f) => { const v = o.filter(q => q.visible); v.forEach(q => q.visible = false); return () => v.forEach(q => q.visible = true); }; let back; await run('bez motocykla i postaci', () => back = hide([bike.root]), () => back()); await run('bez efektów ekranu', () => pipe.off.post = 1, () => pipe.off.post = 0);
      await run('ćwierć pikseli', () => pipe.setTier(old[0], (old[1] || 1) * .25), () => pipe.setTier(...old)); const s0 = performance.now(); for (let i = 0; i < 40; i++) sim(1 / 60); const sm = (performance.now() - s0) / 40, d = gl.getExtension('WEBGL_debug_renderer_info');
      B.textContent = `${$('ver').firstChild.textContent} · ${pipe.W}×${pipe.H} · obraz ${old[0] + 1}/4\n${d ? gl.getParameter(d.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)} · ekran ×${devicePixelRatio}\n\n` + L.map(([n, m, c]) => `${n.padEnd(25)}${m.toFixed(1).padStart(6)} ms${n === 'cała klatka' ? `  (procesor ${c.toFixed(1)})` : `  ${(m - full).toFixed(1)}`}`).join('\n') + `\n${'ruch i fizyka'.padEnd(25)}${sm.toFixed(1).padStart(6)} ms\n\nZrób zrzut ekranu. Dotknij, żeby zamknąć.`;
    } catch (e) { B.textContent = 'Test się nie udał: ' + e.message; pipe.off = {}; } rt.dispose(); B.onclick = () => { B.style.display = 'none'; last = 0; window.__manual = was; };
  };
  $('road').onclick = () => { respawn(); play(); }; $('swap').onclick = () => { reaper.reset(); reaper.cool = 0; started = playing = false; document.body.className = 'menu'; $('go').textContent = 'Jedź'; spawn(); safe = null; jobs?.reset(); cast(); }; $('go').onclick = play; $('pause').onclick = pause; document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });

  choose(store.get('ride', 0) | 0);

  // ---------- minimapa ----------
  const map = $('map'), mg = map.getContext('2d'), MS = 2, big = document.createElement('canvas'), bx0 = C.minX - 20, bz0 = -150; big.width = (C.maxX - bx0 + 20) * MS; big.height = 860 * MS;
  if (PLAY) { $('mapbox').style.display = $('times').style.display = 'none'; } else { const g = big.getContext('2d'); g.scale(MS, MS); g.translate(-bx0, -bz0); g.fillStyle = '#4b5661'; g.fillRect(bx0, bz0, 2000, 1000); g.fillStyle = '#16384a'; g.beginPath(); C.coast.forEach((c, i) => g[i ? 'lineTo' : 'moveTo'](c[1][0], c[1][1])); g.lineTo(3000, 2000); g.lineTo(-1000, 2000); g.fill(); const poly = (p, f) => { g.fillStyle = f; g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); g.closePath(); g.fill(); }; for (const c of C.cells) poly(C.slabs[C.cells.indexOf(c)].pts, c.k === 'park' || c.k === 'palace' ? '#2f5a3b' : '#1d242b'); for (const p of C.polys) if (p.solid) poly(p.pts, '#2b343d'); const { o, u, v } = C.opera, O = (a, c) => [o[0] + u[0] * a + v[0] * c, o[1] + u[1] * a + v[1] * c]; poly([O(-46, 0), O(46, 0), O(46, 100), O(-46, 100)], '#e9e6df'); }
  const drawMap = () => { if (PLAY) return; const s = map.width, k = s / 260; mg.setTransform(1, 0, 0, 1, 0, 0); mg.fillStyle = '#1d242b'; mg.fillRect(0, 0, s, s); mg.translate(s / 2, s * .6); mg.rotate(chase.yaw + Math.PI); mg.scale(k / MS, k / MS); mg.drawImage(big, -(phys.x - bx0) * MS, -(phys.z - bz0) * MS); mg.setTransform(1, 0, 0, 1, 0, 0); mg.fillStyle = '#fff'; for (const c of traffic.cars) { const dx = c.x - phys.x, dz = c.z - phys.z, a = chase.yaw + Math.PI, x = s / 2 + (dx * Math.cos(a) - dz * Math.sin(a)) * k, y = s * .6 + (dx * Math.sin(a) + dz * Math.cos(a)) * k; mg.globalAlpha = .7; mg.fillRect(x - 2, y - 2, 4, 4); } mg.globalAlpha = 1; const onMap = (X, Z) => { const dx = X - phys.x, dz = Z - phys.z, a = chase.yaw + Math.PI; return [s / 2 + (dx * Math.cos(a) - dz * Math.sin(a)) * k, s * .6 + (dx * Math.sin(a) + dz * Math.cos(a)) * k]; }; jobs?.map(mg, onMap, s, phys); if (duo?.on) duo.map(mg, onMap, s); if (reaper.on) { const dx = reaper.x - phys.x, dz = reaper.z - phys.z, a = chase.yaw + Math.PI; let x = (dx * Math.cos(a) - dz * Math.sin(a)) * k, y = (dx * Math.sin(a) + dz * Math.cos(a)) * k; const f = Math.min(1, s * .34 / (Math.hypot(x, y) || 1)); mg.fillStyle = '#ff2a1f'; mg.beginPath(); mg.arc(s / 2 + x * f, s * .6 + y * f, 8, 0, 7); mg.fill(); } mg.translate(s / 2, s * .6); mg.rotate(-wrapPi(phys.yaw - chase.yaw)); mg.fillStyle = '#e4ff1a'; mg.beginPath(); mg.moveTo(0, -13); mg.lineTo(9, 10); mg.lineTo(0, 5); mg.lineTo(-9, 10); mg.fill(); };

  const v3 = new THREE.Vector3(), focus = new THREE.Vector3(); const v4 = new THREE.Vector3(); let hudT = 0, sprayT = 0, sheetT = 0, splT = 0, pudN = 0, shiftN = 0, footN = true;
  // ---------- wypadek ----------
  crash = new Crash(W, C); hell = new Hell(scene, { crash, reaper, W, C, snd, hap, chase, fx, road: on => { for (const m of [surfM, markM]) { m.defines = { ...(on ? { HOLE: 1 } : {}), ...(LITE ? { LITE: 1 } : {}) }; m.needsUpdate = true; } } }); let held = true; setTimeout(() => crash.load(), 1200);
  const wreck = hit => { if (sink > 0 || !crash.start(phys, bike, hit)) return false; hell.begin(hit, safe); held = true; chase.shake = 1; snd.hit(1.5, 420); snd.hit(1.2, 1500); hap.hit(220, 1); phys.vx = phys.vz = phys.speed = phys.slide = phys.skid = phys.donut = phys.burn = 0; phys.throttle = 0; release(); $('dash').classList.remove('lim'); for (const k of ['pad', 'hud']) $(k).classList.add('off'); return true; };
  // przód motocykla sięga dalej niż jego środek: mocne czołowe uderzenie łapiemy, zanim koło wjedzie w ścianę
  const nose = () => { if (!crash.J || phys.speed < CRASH_V || phys.hop && !phys.soft) return null; const s = Math.sin(phys.yaw), c = Math.cos(phys.yaw), q = W.collide(phys.x + s * .95, phys.z + c * .95, .12, phys.y + .1, phys.hop); if (!q || phys.rides(q) || !q.p.solid && q.p.top <= 1.5 && (phys.up > .09 || !phys.grounded)) return null; const k = -((phys.vx - q.vx) * q.nx + (phys.vz - q.vz) * q.nz); return k > phys.limit(k, Math.hypot(phys.vx - q.vx, phys.vz - q.vz)) ? { vx: phys.vx, vz: phys.vz, nx: q.nx, nz: q.nz, ox: q.vx, oz: q.vz, k, tall: q.p.top > 1.8 } : null; };
  const spray = (x, z, vx, vz) => { for (let i = 0; i < 46; i++) { const a = Math.random() * 6.28, s = 1 + Math.random() * 4; fx.puff(x, WATER + .1, z, Math.cos(a) * s + vx * .2, 3 + Math.random() * 6, Math.sin(a) * s + vz * .2, .3, 1.3, .6, 1.2); } };
  function crashing(dt, real) {
    hell.step(dt, real); crash.step(dt); for (const h of crash.hits) { snd.hit(clamp(h.k / 9, .15, 1.3), h.bike ? 900 : 190); hap.hit(clamp(24 + h.k * 9, 30, 160), clamp(h.k / 9, .3, 1)); chase.shake = Math.max(chase.shake, clamp(h.k / 14, 0, .8)); for (let i = 0; i < 7; i++) { const a = Math.random() * 6.28, s = .5 + Math.random() * 1.8; fx.puff(h.x, Math.max(.1, h.y - .1), h.z, Math.cos(a) * s, .4 + Math.random(), Math.sin(a) * s, .12, 1.0, .20, 1.0); } }
    phys.x = crash.pos.x; phys.z = crash.pos.z; phys.rpm += (phys.S.idle - phys.rpm) * Math.min(1, dt * 3); const press = inp.gas > .5 || inp.brake > .5; if (!press) held = false;
    if (!crash.splash && !crash.fell && crash.bm.elements[13] < WATER) { crash.splash = true; snd.hit(1.1, 900); hap.hit(160, 1); spray(crash.bm.elements[12], crash.bm.elements[14], 0, 0); }
    if (crash.done || crash.real > 12 || press && !held && hell.caught && hell.g > .6) crash.out = (crash.out || 0) + real; if (crash.out) { fade = clamp((crash.out - (crash.done ? .35 : 0)) / .35, 0, 1); if (fade >= 1) { respawn(); fade = 1; } } else fade = Math.max(0, fade - real * 2.2);
  }
  // ---------- dostawy ----------
  let sayT = 0; const say = m => { const e = $('say'); e.textContent = m; e.classList.add('on'); sayT = 1.7; };
  music = new Music(store.get('music', true), { say, change() { const m = music; if (!m) return; store.set('music', m.on); $('mus').textContent = 'Muzyka: ' + (m.bad ? 'zły plik' : !m.has ? 'wybierz plik' : m.on ? 'tak' : 'nie'); $('song').hidden = !m.has || m.on; } }); music.change(); $('mus').onclick = () => music.toggle(); $('song').onclick = () => music.pick();
  const jobs = PLAY ? null : new Delivery(scene, C, { say, sound(d) { snd.ding(d); hap.hit([45, 70, 25, 120][d], [.6, .9, .4, 1][d]); } }); if (jobs) jobs.cam = chase; jobs?.reset(); $('job').hidden = !jobs; let jobS = '';
  const jobClock = clockFace($('clock'));
  const jobHud = dt => { if (sayT > 0 && (sayT -= dt) <= 0) $('say').classList.remove('on'); if (!jobs) return; const h = duo?.on ? duo.hud() : jobs.hud(), k = JSON.stringify(h); if (k === jobS) return; jobS = k; $('job').className = h.race ? 'race' : h.drop ? 'drop' : ''; $('jobt').textContent = h.txt; $('jobd').textContent = h.go ? h.d + ' m' : ''; $('jobc').textContent = h.race ? h.sub : h.done ? `Dostawy ${h.done} · ${h.cash} kr` : ''; [...$('jobn').children].forEach((e, i) => e.classList.toggle('f', i < h.n)); };
  // żniwiarz: co jego ciosy robią z graczem
  const smoke = (x, y, z, n, k = 1) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = (.6 + Math.random() * 2.6) * k; fx.puff(x + Math.cos(a) * .4, y + .3 + Math.random() * 1.1, z + Math.sin(a) * .4, phys.vx * .5 + Math.cos(a) * s, .5 + Math.random() * 1.6, phys.vz * .5 + Math.sin(a) * s, .35, 1.7, .34, 1.3); } };
  const shove = (s, k) => { phys.vx += Math.cos(phys.yaw) * s * k; phys.vz -= Math.sin(phys.yaw) * s * k; phys.r -= s * k * .09; chase.shake = Math.max(chase.shake, .75); snd.clang(1); hap.hit(150, 1); };
  let mistT = 0; const reapFx = {
    hit(h, s) { snd.clang(1.2); if (crash.J && wreck(h)) return true; shove(s, 6); return false; },
    shove: s => shove(s, 5.2), bell() { snd.bell(); hap.hit(90, .7); }, whoosh(k) { snd.whoosh(k); hap.hit(k ? 60 : 35, k ? .8 : .5); },
    clang(x, y, z) { snd.clang(.8); hap.hit(80, .8); chase.shake = Math.max(chase.shake, .45); smoke(x, y - .3, z, 8, .7); }, poof(x, y, z) { smoke(x, y, z, 26); }, phase() { snd.phase(); },
    mist(r, dt) { mistT += dt * 34; while (mistT > 1) { mistT--; const j = () => Math.random() - .5, s = Math.sin(r.yaw), c = Math.cos(r.yaw), b = Math.random() * 1.6 - .9; fx.puff(r.x - s * b + j() * .4, r.y + .3 + Math.random() * 1.1, r.z - c * b + j() * .4, s * r.v * .72 + j(), .2 + Math.random() * .7, c * r.v * .72 + j(), .16, 1.1, .20, .6); } },
  };
  const lite = () => { const q = phys.speed / phys.S.vmax; return clamp((q - .44) / .54, 0, 1) ** 1.15; }; // smużenie świateł miasta: wchodzi płynnie przed połową prędkości maksymalnej, dalej coraz dłuższe
  let tailQ = 0, wallT = 0, wallN = 0;
  function sim(real) {
    let dt = real; if (playing && crash.on) dt *= crash.pace(real);
    if (playing && crash.on) { readInput(); crashing(dt, real); }
    else if (playing) {
      readInput(); if (sink > 0 || duo?.locked()) { inp.steer = inp.gas = inp.brake = inp.lift = 0; }
      const hit0 = nose(); if (hit0) { if (wreck(hit0)) return; } phys.hit = null; phys.step(dt, inp); if (phys.hit && crash.J && (!phys.hop || phys.soft) && !(duo?.on && Math.hypot(phys.hit.vx, phys.hit.vz) < 5) && phys.hit.k > phys.limit(phys.hit.k, Math.hypot(phys.hit.vx - phys.hit.ox, phys.hit.vz - phys.hit.oz))) { const c = W.collide(phys.x - phys.hit.nx * .7, phys.z - phys.hit.nz * .7, .3, phys.y); phys.hit.tall = c ? c.p.top > 1.8 : false; if (wreck(phys.hit)) return; } if (W.collide(phys.x, phys.z, .3, phys.y) === null && phys.grounded && !phys.hop && !phys.wall && phys.y > -.1) { if (!safe || Math.hypot(safe[0] - phys.x, safe[1] - phys.z) > 6) safe = [phys.x, phys.z, phys.yaw]; }
      if (phys.impact > 2) { chase.shake = Math.min(1, phys.impact / 12); snd.hit(phys.impact / 9, 260 + phys.impact * 40); hap.hit(Math.min(160, 30 + phys.impact * 9), clamp(phys.impact / 11, .3, 1)); } if (phys.landed > 2.5) { const soft = phys.sit > .4 ? .5 : 1; chase.shake = Math.min(.9, phys.landed / 12 * soft); snd.hit(phys.landed / 12 * (.4 + .6 * soft), 130); hap.hit(45, clamp(phys.landed / 9, .3, 1)); if (soft < 1) for (let i = 0; i < 16; i++) { const a = Math.random() * 6.28, s = .8 + Math.random() * 1.6; fx.puff(phys.x + Math.cos(a) * .3, phys.y + .1, phys.z + Math.sin(a) * .3, phys.vx * .45 + Math.cos(a) * s, .3 + Math.random() * .7, phys.vz * .45 + Math.sin(a) * s, .2, 1.3, .26, 1.1); } }
      if (phys.y < -.3 && sink <= 0 && !C.land(phys.x, phys.z) && wreck({ vx: phys.vx, vz: phys.vz, nx: 0, nz: 0, ox: 0, oz: 0, k: 5, tall: false })) return; // wpada do fiordu: żniwiarz łapie i stamtąd
      if (phys.y < -.95 && sink <= 0 && !C.land(phys.x, phys.z)) { sink = 1.25; snd.hit(1.2, 900); hap.hit(260, 1); pipe.lens.splash(1); pipe.lens.splash(1); spray(phys.x, phys.z, phys.vx, phys.vz); }
      if (phys.wall) { const m = phys.wall; if ((wallT += dt) > .045) { wallT = 0; fx.puff(phys.x - m.nx * .12, phys.y + .12, phys.z - m.nz * .12, phys.vx * .35 + m.nx * .8, .5 + Math.random() * .7, phys.vz * .35 + m.nz * .8, .14, 1.1, .24, .8); if (!(wallN++ % 3)) hap.hit(18, .4); } } // kurz spod kół na murze
      if (phys.thump > 1) { hap.hit(28, clamp(phys.thump / 6, .3, .9)); snd.hit(phys.thump / 10, 220); chase.shake = Math.max(chase.shake, clamp(phys.thump / 10, 0, .5)); }
      jam = inp.gas > .5 && phys.speed < .7 ? jam + dt : 0; if (jam > 2.2 && sink <= 0) { jam = 0; fade = 1; respawn(); }
      if (sink > 0) { sink -= dt; phys.vx *= Math.exp(-3 * dt); phys.vz *= Math.exp(-3 * dt); phys.y = Math.max(-3.2, phys.y); fade = clamp(1.4 - sink * 1.6, 0, 1); if (sink <= 0) { respawn(); } } else fade = Math.max(0, fade - dt * 2.2);
      if (phys.cue !== cue) { cue = phys.cue; hap.hit(35, .8); chase.shake = Math.max(chase.shake, .28); }
    }
    crowd.lim = tier < 1 ? 70 : tier < 2 ? 100 : 1e9; traffic.lim = tier < 1 ? 10 : tier < 2 ? 13 : 1e9;
    crowd.update(dt, started ? phys : { x: stage3.S[0], z: stage3.S[1], yaw: stage3.yaw, speed: 0 }, started && !crash?.on); traffic.update(dt, phys); reaper.update(dt, phys, !playing || sink > 0 || duo?.locked() ? 0 : crash.on ? -1 : 1, reapFx); snd.reaper(reaper.on && playing ? reaper : null, chase); if (crash.on) { if (playing) crash.show(dt, t); } else if (started) bike.update(phys, dt, t); else RIDES.forEach((q, k) => q.bike.update(stage3.ps[k], dt, t));
    if (!started) fade = Math.max(0, fade - dt * 2.6);
    if (crash.on) { if (playing) crash.camera(real, chase); } else if (playing || !started) chase.update(dt, phys, W);
    // ślady, dym, mgiełka wodna spod koła
    bike.root.updateMatrixWorld(true); bike.contact.getWorldPosition(v3); const wet = G.uWet.value, vel = phys.speed, road = phys.grounded && phys.y < .08 && playing && !crash.on, sF = Math.sin(phys.yaw), cF = Math.cos(phys.yaw), pR = road ? Mt.puddleAt(v3.x, v3.z) : 0, pF = road ? Mt.puddleAt(v3.x + sF * 1.36, v3.z + cF * 1.36) : 0, dr = phys.grounded ? Math.max(phys.slide, phys.skid * clamp(vel / 7, 0, 1)) : 0; fx.skid(v3.x, W.height(v3.x, v3.z, phys.y), v3.z, phys.yaw, dr > .15 ? dr * .75 : 0);
    sprayT += dt * (dr * (46 + 34 * phys.brk) + (wet * .25 + pR) * clamp((phys.speed - 7) / 20, 0, 1) * 24) * (LITE ? .5 : 1) * (phys.grounded && playing ? 1 : 0); while (sprayT > 1) { sprayT--; const j = () => Math.random() - .5, k = dr > .15; fx.puff(v3.x + j() * .2, v3.y + .08, v3.z + j() * .2, phys.vx * (k ? .3 : .5) + j() * 1.4, .5 + Math.random() * (k ? 1.1 : 1.6), phys.vz * (k ? .3 : .5) + j() * 1.4, k ? .16 : .1, k ? 1.15 : .8, k ? .30 * dr + .06 : .10, k ? 1.25 : .6); }
    // kałuża: płaty wody na boki spod obu kół, strumień za tylnym i krople na ekranie
    const spd = clamp((vel - 2.5) / 14, 0, 1), sheet = (x, z, pw, back) => { sheetT += dt * pw * spd * (LITE ? 70 : 190); while (sheetT > 1) { sheetT--; const s = Math.random() < .5 ? -1 : 1, j = Math.random, o = (.6 + j() * 1.9) * (.5 + spd), b = back * (1.2 + j() * 2.4) * spd, big = j() < .3; fx.puff(x + cF * s * .06, .05, z - sF * s * .06, phys.vx * .35 + cF * s * o - sF * b, (1 + j() * 2.6) * (.45 + spd), phys.vz * .35 - sF * s * o - cF * b, big ? .13 : .014 + j() * .026, big ? 1.5 : .03, big ? .34 : .8, big ? .5 : .5 + j() * .35, big ? 4 : 9.8); } };
    if (pF > .1) sheet(v3.x + sF * 1.36, v3.z + cF * 1.36, pF, 0); if (pR > .1) sheet(v3.x, v3.z, pR, 1);
    if (playing) {
      splT = Math.max(0, splT - dt); if (pR > .25 && spd > .08 && splT <= 0) { v4.copy(v3).project(cam); const fresh = pudN < .25; pipe.lens.splash(pR * spd * (fresh ? 1 : .55), clamp(v4.x * .5 + .5, .1, .9)); splT = fresh ? .06 : .10 + .16 * (1 - spd); if (fresh) { snd.hit(.25 + .5 * spd, 1900); hap.hit(55, .45 + .5 * spd); } }
      pudN = pR; if (phys.shiftT && !shiftN) hap.hit(22, .42); shiftN = phys.shiftT; const fd = phys.foot > .8 && vel < 2; if (fd && !footN && vel > .2) hap.hit(16, .35); footN = fd;
      const bump = Math.abs(phys.suspV); if (bump > .55 && phys.grounded && phys.landed < 1) hap.hit(24, clamp(bump * .5, .25, .8));
      hap.update(dt, Math.max(dr > .12 ? .16 + .42 * dr * clamp(vel / 12, .4, 1) : 0, phys.donut * .6, phys.burn > .3 ? .5 : 0, pR * spd * .7));
    }
    if (playing) { const q = clamp(phys.speed / phys.S.vmax, 0, 1); tailQ += (q - tailQ) * Math.min(1, dt * 4); fx.trail(bike.lamp, bike.frame.matrixWorld, (.20 + .34 * tailQ) * (1 + .5 * G.uBrake.value) * clamp(phys.speed / 4, 0, 1), .04 + 3.2 * tailQ + 3.4 * tailQ * tailQ); /* bez progu: od pierwszych metrów krótka poświata, przy maksymalnej prędkości długa i rozmyta */ }
    pipe.lens.update(dt, playing ? vel : 0);
    if (contrail.ride !== bike) { contrail.ride = bike; contrail.pack = null; bike.root.traverse(o => { if (o.userData.pack) contrail.pack = o; }); contrail.clear(); } contrail.update(dt, bike, contrail.pack, phys.kmh, playing && !crash.on && sink <= 0);
    if (duo?.on) duo.update(dt, t); else if (started) jobs?.update(dt, phys, playing && !crash.on && sink <= 0, contrail.pack);
    fx.update(dt);
  }
  function draw(dt) {
    if (floor) { floor.position.set(Math.round(phys.x / 100) * 100, 0, Math.round(phys.z / 100) * 100); floor.updateMatrix(); }
    G.uTime.value = t; G.uBrake.value += ((playing && inp.brake ? 1 : 0) - G.uBrake.value) * Math.min(1, dt * 18);
    if (!started) { // kamera przed parą, powoli się kołysze i przysuwa do wybranej postaci
      const Z = stage3, por = cam.aspect < 1, k = Math.min(1, dt * 3.2); Z.mid += ((ride ? 1 : -1) * (por ? 1.2 : .34) - Z.mid) * k; const D = (por ? 4.9 : 4.55) - .10 * Math.sin(t * .21), a = [Z.mid * .75 + .16 * Math.sin(t * .17), -D], b = [Z.mid, 0], q = Z.put(...a), w = Z.put(...b);
      cam.position.set(q[0], 1.18 + .05 * Math.sin(t * .27), q[1]); cam.up.set(0, 1, 0); cam.lookAt(w[0], .56, w[1]); cam.fov = por ? 52 : 36.5; }
    else { cam.position.set(...chase.pos); cam.up.set(0, 1, 0); cam.lookAt(...chase.look); cam.rotateZ(-chase.roll * -1); cam.fov = chase.fov; }
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    bike.headL.getWorldPosition(G.uHeadP.value); G.uHeadD.value.set(0, -.085, 1).transformDirection(bike.steerIn.matrixWorld); bike.tailL.getWorldPosition(G.uTailP.value); G.uTailC.value.setRGB(1, .05, .03, THREE.LinearSRGBColorSpace).multiplyScalar(.25 + G.uBrake.value * .8 + .22 + (started ? .25 * tailQ : 0));
    const fy = started ? chase.yaw : 0, k = started ? 24 : 0; if (started) focus.set(phys.x + Math.sin(fy) * k, phys.y + 2, phys.z + Math.cos(fy) * k); else focus.set(stage3.S[0], 1, stage3.S[1]); renderer.info.reset();
    const fast = started ? clamp((phys.speed - 27.8) / 22.2, 0, 1) : 0; // 0 przy 100 km/h, 1 przy 180
    const more = started ? clamp((phys.speed - 50) / 27.8, 0, 1) : 0; // dalej rośnie aż do 280
    pipe.render(cam, focus, { speed: (fast * (.75 + .60 * fast) + .30 * more) * (1 - .5 * phys.slide), rush: fast * (1 + .45 * more), lite: started ? lite() : 0, near: chase.dist * .956 + .55, fade, vis: C.vis, sh: started ? 0 : 5, dof: dofNow(), gi: started ? 1 - clamp((phys.speed - 12) / 12, 0, 1) : 1 });
  }
  // głębia ostrości [odległość ostrości, siła, największa plamka w wysokościach ekranu, ile metrów wokół jest całkiem ostre]: ekran wyboru i wypadek jak z portretowego obiektywu, w jeździe delikatnie i tylko z tyłu kadru
  const dofV = [5, 0, 0, 0]; function dofNow() {
    if (!started) { dofV[0] = Math.hypot(cam.position.x - stage3.S[0], cam.position.z - stage3.S[1]); dofV[1] = .024; dofV[2] = .015; dofV[3] = 1.15; }
    else if (crash.on) { const p = crash.pos; dofV[0] = Math.max(1.2, Math.hypot(cam.position.x - p.x, cam.position.y - p.y, cam.position.z - p.z)); dofV[1] = .014; dofV[2] = .011; dofV[3] = .8; }
    else { dofV[0] = 6; dofV[3] = 16; dofV[1] = .0042 * (1 - .8 * clamp(phys.speed / 30, 0, 1)); dofV[2] = .006; if (phys.speed > 27.7) return null; } return dofV;
  }
  const reapE = $('reap'); let reapS = ''; const reapHud = () => { const r = reaper, on = r.on && !crash.on, side = r.lat > 0 ? 'l' : 'r', d = Math.round(Math.max(1, Math.hypot(r.x - phys.x, r.z - phys.z))), k = !on ? '' : r.warn ? 'hit ' + side : d > 7 ? 'near' : 'near ' + side, tx = !on ? '' : r.warn ? 'Hamuj albo skręć!' : d > 7 ? `Żniwiarz ${d} m` : 'Żniwiarz obok'; if (k + tx === reapS) return; reapS = k + tx; reapE.className = k; if (tx) reapE.textContent = tx; };
  let rpmN = -1; function hud(dt) { if (jobs) jobClock(crash.on || duo?.on ? null : jobs.time(), dt);
    const rr = clamp(phys.rpm / (phys.S.top * 1.068), 0, 1); hudT += dt; if (hudT < .066) return; hudT = 0; const ra = Math.round(rr * 50) * 2; if (ra !== rpmN) { rpmN = ra; $('rpm').style.strokeDasharray = `${ra} 1000`; } $('dash').classList.toggle('lim', phys.rpm > phys.S.up); // Safari rysuje licznik na procesorze, więc tylko kilkanaście razy na sekundę i tylko przy zmianie
    reapHud(); jobHud(.066); $('kmh').textContent = Math.round(phys.kmh); $('gear').textContent = phys.speed < .5 && !inp.gas ? 'N' : phys.gear + 1; drawMap(); const s = C.street(phys.x, phys.z); if (s && s !== street) { street = s; $('street').textContent = s; }
  }
  function frame(now) {
    requestAnimationFrame(frame); if (window.__manual) return; const raw = last ? (now - last) / 1000 : 1 / 60; last = now; const dt = Math.min(raw, .05); t += dt; if (started && !playing) { snd.update(phys, false, 0); if (document.hidden) return; }
    duo?.pulse(); if (playing || !started) { sim(dt); if (playing && raw < .5) fpsA = fpsA ? fpsA + (raw - fpsA) * .02 : raw; } snd.update(phys, playing, Math.max(G.uWet.value * .3, pudN)); draw(dt); if (playing) { hud(dt); duo?.label(cam); }
    if (auto === 'auto' && raw < .25) { fAcc += raw; fN++; hold -= raw; if (fAcc > 1) { const ms = fAcc / fN * 1000; fAcc = fN = 0; if (hold < 0) {
      if (eco) { if (ms < 20) eco = false; else if (ms > 36.5) { eco = false; level(0); hold = 1e9; } } // telefon trzyma 30 kl./s dla baterii; gdy to jednak brak mocy, wracamy na najlżejszy obraz
      else if (ms > 18.6 && lv > 0) { bad[lv]++; cap = Math.max(0, bad[lv] > 1 || ms > 24 ? lv - 1 : lv); level(lv - (ms > 38 ? 3 : ms > 25 ? 2 : 1)); good = 0; hold = .6; }
      else if (lv === 0 && Math.abs(ms - 33.4) < .7) { eco = true; level(1); hold = 1; }
      else if (ms < 17.4) { if (++good > 6 && lv < cap) { level(lv + 1); good = 0; hold = .6; } } else good = 0; } } }
  }
  hold = 1.5; pipe.aniso(tier);
  await step(.88, 'Kompiluję shadery'); sim(1 / 60); draw(1 / 60); started = true; cast(); if (jobs) { jobs.trail.visible = true; jobs.marks[0].visible = true; } reaper.root.visible = true; reaper.show(.5); hell.warm(true, phys.x, W.height(phys.x, phys.z, 1), phys.z); draw(1 / 60); hell.warm(false); reaper.show(0); reaper.root.visible = false; started = false; jobs?.reset(); cast(); await step(1, 'Gotowe'); // oba motocykle na próbę, żeby wybór ani pierwszy zakręt niczego już nie kompilował
  // stan przeżywa podmianę wersji strony
  const h = window.claude?.hot; h?.snapshot?.(() => ({ x: phys.x, z: phys.z, yaw: phys.yaw, started })); h?.ready?.(d => { if (d && d.started) { phys.reset(d.x, d.z, d.yaw); chase.reset(); started = true; pause(); $('go').textContent = 'Jedź dalej'; } });
  document.body.className = 'menu'; requestAnimationFrame(frame);
  if (jobs) { duo = new Duo({ C, W, jobs, traffic, phys, chase, fx, snd, hap, RIDES, choose, say, ride: () => ride, crashed: () => crash.on || sink > 0, playing: () => playing, brake: () => playing && inp.brake > .5, arm() { goFs(); snd.start(); },
    begin(p) { wake(); sink = jam = 0; reaper.reset(); reaper.cool = 0; phys.reset(...p); safe = [...p]; chase.reset(); play(); fade = 1; cast(); }, stop() { if (playing) pause(); }, leave() { $('swap').onclick(); } });
    $('quitduo').onclick = () => duo.quit(); }
  window.__back = () => { if (!playing) return false; pause(); return true; };
  window.__game = { get music() { return music; }, get duo() { return duo; }, jobs, contrail, crash, hell, wreck, reaper, snd, get playing() { return playing; }, stage3, hap, get bike() { return bike; }, choose, RIDES, phys, chase, inp, keys, C, G, pipe, cam, traffic, renderer, TIMES, setTime, play, step(n, d = 1 / 60) { for (let i = 0; i < n; i++) { t += d; sim(d); } }, draw: () => { draw(1 / 60); hud(1); }, setTier: k => { tier = k; auto = k; pipe.setTier(k); }, get tier() { return tier; }, setCam: (p, l, f = 45) => { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = f; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); focus.set(...l); renderer.info.reset(); pipe.render(cam, focus, { speed: 0, fade: 0, sh: started ? 0 : 5 }); }, info: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles }) };
}
function fail(m) { document.body.className = 'load'; $('loadtxt').textContent = m; $('bar').parentElement.style.display = 'none'; }
addEventListener('error', e => { if (document.body.className === 'load') fail('Gra nie wystartowała: ' + e.message); });
boot().catch(e => { console.error(e); fail('Gra nie wystartowała: ' + e.message); });
