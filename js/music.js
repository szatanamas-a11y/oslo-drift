// Muzyka w tle z pliku gracza. Plik zostaje na jego telefonie (IndexedDB) i nigdzie nie jest wysyłany; w grze widać tylko przycisk w menu.
const db = () => new Promise((ok, no) => { const r = indexedDB.open('oslodrift', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const disk = async (mode, run) => { const d = await db(); try { return await new Promise((ok, no) => { const t = d.transaction('f', mode), q = run(t.objectStore('f')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }); } finally { d.close(); } };
export class Music {
  constructor(on, { change, say }) {
    this.on = on; this.has = false; this.live = false; this.change = change; this.say = say;
    const a = this.a = new Audio(); a.loop = true; a.volume = .5; a.onerror = () => { if (!a.getAttribute('src')) return; this.has = false; this.bad = true; change(); };
    const i = this.i = document.createElement('input'); i.type = 'file'; i.accept = 'audio/*,.mp3,.m4a,.wav,.ogg'; i.onchange = () => { const f = i.files[0]; i.value = ''; if (f) this.take(f); };
    disk('readonly', s => s.get('song')).then(f => { if (f && !this.has) { this.load(f); if (this.live) this.start(); } }).catch(() => { });
    document.addEventListener('visibilitychange', () => { if (document.hidden) a.pause(); else if (this.live) this.start(); });
  }
  load(f) { if (this.url) URL.revokeObjectURL(this.url); this.a.src = this.url = URL.createObjectURL(f); this.has = true; this.bad = false; this.change(); }
  take(f) { this.load(f); this.on = true; this.live = true; this.start(); this.change(); disk('readwrite', s => s.put(f, 'song')).catch(() => this.say('Muzyka zagra tylko do zamknięcia gry')); }
  pick() { this.i.click(); }
  start() { this.live = true; if (this.on && this.has) this.a.play().catch(() => { }); } // po powrocie do gry telefon może poczekać na dotknięcie „Jedź dalej”
  toggle() { if (!this.has) return this.pick(); this.on = !this.on; if (this.on) this.start(); else this.a.pause(); this.change(); }
}
