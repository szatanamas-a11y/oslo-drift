// Licznik dostawy: żółty wyświetlacz siedmiosegmentowy. W ostatnich 5 sekundach zjeżdża na środek ekranu i rośnie.
const SEG = [0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07, 0x7f, 0x6f], W = 512, H = 200, ss = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
// jedna cyfra jako siedem ściętych belek; bity a..g
function digit(g, x, y, w, h, t, bits) {
  const m = h / 2, k = 3, hor = Y => { g.moveTo(x + k, Y); g.lineTo(x + k + t / 2, Y - t / 2); g.lineTo(x + w - k - t / 2, Y - t / 2); g.lineTo(x + w - k, Y); g.lineTo(x + w - k - t / 2, Y + t / 2); g.lineTo(x + k + t / 2, Y + t / 2); g.closePath(); }, ver = (X, a, b) => { a += k; b -= k; g.moveTo(X, a); g.lineTo(X + t / 2, a + t / 2); g.lineTo(X + t / 2, b - t / 2); g.lineTo(X, b); g.lineTo(X - t / 2, b - t / 2); g.lineTo(X - t / 2, a + t / 2); g.closePath(); };
  if (bits & 1) hor(y); if (bits & 2) ver(x + w, y, y + m); if (bits & 4) ver(x + w, y + m, y + h); if (bits & 8) hor(y + h); if (bits & 16) ver(x, y + m, y + h); if (bits & 32) ver(x, y, y + m); if (bits & 64) hor(y + m);
}
export function clockFace(el) {
  const g = el.getContext('2d'), X = [44, 148, 292, 396]; let last = '', on = false, age = 0;
  const face = (v, k, red) => { // v: setne sekundy, k: 0 mały w obudowie, 1 duży na środku
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.shadowBlur = 0; g.fillStyle = `rgba(10,11,9,${.78 - .5 * k})`; g.beginPath(); g.roundRect(4, 4, W - 8, H - 8, 26); g.fill();
    g.setTransform(1, 0, -.09, 1, 12, 0); const D = [v / 1000 | 0, (v / 100 | 0) % 10, (v / 10 | 0) % 10, v % 10], all = f => { g.beginPath(); D.forEach((d, i) => digit(g, X[i], 38, 72, 124, 19, f(d))); };
    all(() => 127); g.fillStyle = 'rgba(255,205,40,.07)'; g.fill(); all(d => SEG[d]); g.rect(247, 152, 20, 20); g.shadowColor = red ? '#ff3a1c' : '#ffb400'; g.shadowBlur = 20; g.fillStyle = red ? '#ff5a3a' : '#ffd21f'; g.fill(); };
  return (left, dt) => {
    if (left === null) { if (on) { on = false; el.classList.remove('on'); last = ''; } return; } if (!on) { on = true; el.classList.add('on'); } age += dt;
    const e = 5 - left, big = e > 0, k = big ? ss(e / .45) : 0, v = Math.min(9999, big ? Math.floor(left * 100) : Math.floor(left * 20) * 5), red = left <= 0, key = v + (big ? 'b' + (k * 20 | 0) : '');
    if (key !== last) { last = key; face(v, k, red); }
    // co sekundę krótkie uderzenie, do tego równy wzrost aż do zera
    const beat = big ? Math.exp(-7 * (e % 1)) : 0, s = 1 + k * (1.1 + 1.3 * Math.min(1, e / 5) + .28 * beat), top = el.parentElement.clientHeight, y = 14 + (top * .45 - 25 - 14) * k; el.style.transform = `translate3d(0,${y.toFixed(1)}px,0) scale(${s.toFixed(3)})`; el.style.opacity = red && age % .24 > .15 ? .25 : '';
  };
}
