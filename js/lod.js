// Lżejsze siatki tworzone na starcie: te same wierzchołki, krótsza lista trójkątów. Bez WebAssembly zostaje pełna siatka.
import * as THREE from 'three';
import { MeshoptSimplifier as MS } from './meshopt.js';
export const lodReady = MS.supported ? MS.ready.then(() => true, () => false) : Promise.resolve(false);
const twin = (g, I) => { const h = new THREE.BufferGeometry(); for (const k in g.attributes) h.setAttribute(k, g.attributes[k]); h.setIndex(new THREE.BufferAttribute(g.attributes.position.count > 65535 ? I : new Uint16Array(I), 1)); h.boundingSphere = g.boundingSphere; h.boundingBox = g.boundingBox; return h; };
// n: docelowa liczba trójkątów, err: dopuszczalna odchyłka w metrach, rough: siatka tylko do cienia i odbicia
export function thin(g, n, err, rough) {
  const P = g.attributes.position.array, I = g.index ? new Uint32Array(g.index.array) : Uint32Array.from({ length: P.length / 3 }, (_, i) => i), k = MS.getScale(P, 3) || 1; if (I.length <= n * 3) return g;
  if (rough) return twin(g, MS.simplifySloppy(I, P, 3, null, n * 3, err / k)[0]);
  const N = g.attributes.normal; return twin(g, N ? MS.simplifyWithAttributes(I, P, 3, N.array instanceof Float32Array ? N.array : Float32Array.from(N.array, v => v / 127), N.itemSize, [.35, .35, .35], null, n * 3, err / k, g.attributes.aT ? [] : ['Permissive'])[0] : MS.simplify(I, P, 3, n * 3, err / k)[0]);
}
