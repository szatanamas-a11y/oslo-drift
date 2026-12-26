// Wibracje: krótkie zdarzenia (uderzenie, bieg, stopa) mają pierwszeństwo przed ciągłym drżeniem (poślizg, kałuża).
// W aplikacji na Androida idą przez most z regulacją siły, w przeglądarce przez navigator.vibrate.
export class Haptics {
  constructor(on, touch) { this.on = on; const A = window.OsloApp; this.app = A && A.vibrate ? A : null; this.vib = 'vibrate' in navigator;
    // iPhone nie ma API wibracji; przełącznik systemowy daje pojedyncze stuknięcie, jeśli wersja iOS na to pozwala
    if (!this.app && !this.vib && touch && /iP(hone|od)|Mac/.test(navigator.platform || navigator.userAgent)) { const l = this.lab = document.createElement('label'), i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1; l.style.cssText = 'position:absolute;left:-99px;top:0;opacity:0;pointer-events:none'; l.setAttribute('aria-hidden', 'true'); l.append(i); document.body.append(l); }
    this.ok = !!this.app || touch && this.vib || !!this.lab; this.busy = 0; this.t = 0; this.next = 0; this.n = 0; }
  raw(ms, a) { if (!this.on || !this.ok) return; this.n++; try { if (this.app) this.app.vibrate(Math.round(ms), Math.max(1, Math.min(255, Math.round(a * 255)))); else if (this.lab) this.lab.click(); else navigator.vibrate(Math.max(5, Math.round(ms * (.3 + .7 * a)))); } catch { } }
  hit(ms, a) { if (this.t < this.busy && a < this.pow) return; this.pow = a; this.busy = this.t + ms / 1000 + .03; this.raw(ms, a); }
  update(dt, level) { this.t += dt; if (this.t < this.busy || this.t < this.next || level < .06) return; this.next = this.t + (this.lab ? .13 : .075); this.raw(48, Math.min(1, level)); }
}
