// Tryb lekki: tańsze shadery i mniej obiektów, domyślny na telefonie. Wybór jest wkompilowany w shadery, więc zmiana wymaga odświeżenia strony.
const K = 'oslodrift.lite', coarse = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
let v = null; try { v = localStorage.getItem(K); } catch { }
export const LITE = v === null ? coarse : v === 'true';
export const setLite = on => { try { localStorage.setItem(K, String(on)); return true; } catch { return false; } };
