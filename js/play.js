// Plac do testów: szara, pusta, nieskończona płaszczyzna zamiast Oslo.
// Żeby wrócić do miasta, wystarczy zmienić PLAY na false. Nic z Oslo nie zostało usunięte.
import * as THREE from 'three';
export const PLAY = false;

// neutralne światło studyjne, bez mgły, latarni i mokrego asfaltu
export const LIGHT = { sun: [-.45, .80, .40], col: [3.4, 3.4, 3.4], zen: [.62, .62, .62], hor: [.42, .42, .42], glow: [0, 0, 0], gnd: [.16, .16, .16], rim: [.5, .5, .5], lamp: 0, lit: 0, fog: [0, 15, 0, 0], exp: 1, cloud: [.4, 0, 0, 0], wet: 0, head: 3 };

// ten sam kształt danych, który daje buildCity, tylko bez miasta
export function buildPlay() {
  const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); t.needsUpdate = true;
  const node = (i, j) => [i * 96, j * 84], edge = { a: [0, 0], b: [1, 0], row: 3, A: [0, 0], B: [96, 0], t: [1, 0], n: [0, -1], L: 96, w: 8, c0: 0, c1: 0 };
  return {
    node, edges: [edge], polys: [], slabs: [], trees: [], cells: [], parked: [], lamps: [], coast: [], minX: 0, maxX: 0, clock: { value: 0 },
    map: t, mapRect: new THREE.Vector4(0, 0, 0, 0), land: () => true, street: () => '',
    world: { grip: 1, dyn: [], ph: 0, patch: () => null, height: () => 0, gradient: () => [0, 0], wallNormal: (x, z, y, vx, vz) => { const m = Math.hypot(vx, vz) || 1; return [-vx / m, -vz / m]; }, car: () => null, collide: () => null, solid: () => false },
  };
}
