// Pozy na ekranie wyboru. at: [x, z, obrót] postaci względem motocykla (x w lewo, z do przodu motocykla).
// Dłonie i stopy: b = punkt na motocyklu lub ziemi w jego układzie (stoi na podstawce, pochylony .10), p = punkt w układzie postaci (twarz ku +z).
// Indeks 0 to strona lewa postaci, 1 prawa. pole: w którą stronę zgina się łokieć albo kolano, f: kierunek palców, u: grzbiet dłoni.
const H = Math.PI / 2;
const HIP = s => ({ rel: 1, p: [s * .222, 1.005, .010], f: [-s * .42, -.62, .66], u: [s, .25, .1], pole: [s, -.05, -.75] }); // dłoń na biodrze
export const POSES = [
  [ // ---- Marky, Svartpilen: do kamery lewą stroną
    { // przysiadł na siodle, ręce na baku i udzie
      ph: 0, at: [.20, -.30, H], hip: [0, .835, -.035], rot: [-.20, -.08, .03, .30, -.12, -.02], nod: .02, tilt: .03, look: -.30,
      hands: [{ p: [.165, .955, .235], f: [-.35, -.42, 1], u: [.1, 1, .35], pole: [.9, -.5, -.7], free: 1 }, { p: [-.335, 1.005, -.045], f: [-.25, -.12, -1], u: [0, 1, 0], pole: [-.8, -.3, -.6] }],
      legs: [{ p: [.185, .105, .26], pole: [.45, .2, 1], yaw: .34 }, { p: [.015, .105, .455], pole: [-.15, .5, 1], yaw: .06, tap: 1 }] },
    { // okrakiem, oparty rękami o bak, patrzy w kamerę
      ph: 1, at: [0, 0, 0], hip: [.088, .955, -.27], rot: [.16, .10, .02, .22, .16, .02], nod: .02, tilt: -.03, look: .78,
      hands: [{ b: [.165, 1.045, .10], f: [-.35, -.25, 1], u: [.3, 1, 0], pole: [1, -.2, -.5] }, { b: [.005, 1.060, .13], f: [.30, -.25, 1], u: [-.3, 1, 0], pole: [-1, -.2, -.5] }],
      legs: [{ b: [.34, .105, -.10], pole: [.45, .1, 1], yaw: .30 }, { b: [-.155, .435, -.27], pole: [-.25, .3, 1], yaw: -.10 }] },
    { // stoi przodem przy baku, jedna dłoń na kierownicy, druga na biodrze
      ph: 2, at: [.50, .02, H + .22], hip: [.02, .925, 0], rot: [-.02, 0, .05, .02, -.10, -.06], nod: .02, tilt: .03, look: -.22,
      hands: [HIP(1), { b: [.415, 1.065, .200], f: [-.35, -.10, 1], u: [0, 1, 0], pole: [-.8, -.6, -.5] }],
      legs: [{ p: [.165, .105, .10], pole: [.3, .1, 1], yaw: .38 }, { p: [-.085, .105, -.03], pole: [-.1, .1, 1], yaw: -.10 }] },
  ],
  [ // ---- Ember, Panigale: do kamery prawą stroną
    { // siedzi bokiem na siodle, but na podnóżku, dłoń na baku
      ph: 0, at: [-.02, -.24, -H + .12], hip: [0, .925, .045], rot: [-.06, -.04, -.03, .16, -.06, .04], nod: .02, tilt: -.04, look: -.18,
      hands: [{ b: [.055, 1.000, .105], f: [.20, -.12, 1], u: [0, 1, 0], pole: [.8, -.3, -.7] }, { p: [-.165, .965, .235], f: [.12, -.30, 1], u: [-.15, 1, .25], pole: [-1, -.1, -.4], free: 1 }],
      legs: [{ p: [.150, .118, .275], pole: [.25, .2, 1], yaw: .22, pit: .10 }, { b: [-.215, .520, -.345], pole: [-.25, .5, 1], yaw: -.12 }] },
    { // okrakiem, wyprostowana, dłoń na biodrze, patrzy w kamerę
      ph: 1, at: [0, 0, 0], hip: [.083, .925, -.27], rot: [.08, -.10, .02, .10, -.24, .02], nod: .03, tilt: .04, look: -.80,
      hands: [{ b: [.170, .995, .10], f: [-.30, -.18, 1], u: [.2, 1, 0], pole: [1, -.3, -.5] }, HIP(-1)],
      legs: [{ b: [.325, .115, -.17], pole: [.4, .1, 1], yaw: .25 }, { b: [-.150, .505, -.315], pole: [-.22, .3, 1], yaw: -.10 }] },
    { // stoi przodem, oparta o bak, nogi skrzyżowane
      ph: 2, at: [-.27, .02, -H + .30], hip: [0, .985, .02], rot: [-.10, 0, -.05, .10, -.08, .06], nod: .02, tilt: -.04, look: -.32,
      hands: [{ b: [-.03, 1.005, .275], f: [.55, -.10, -.6], u: [0, 1, 0], pole: [.8, -.2, -.8] }, HIP(-1)],
      legs: [{ p: [.085, .105, .135], pole: [.2, .1, 1], yaw: .20 }, { p: [.045, .105, .300], pole: [-.15, .2, 1], yaw: -.06, tap: 1 }] },
    { // odwrócona w trzy czwarte, jedna dłoń na zadupku, druga na biodrze, patrzy przez ramię
      ph: 3, at: [-.50, -.27, H - .62], hip: [-.01, 1.010, 0], rot: [.03, 0, .05, .02, -.22, -.06], nod: 0, tilt: -.04, look: -.72,
      hands: [{ b: [-.02, 1.035, -.42], f: [.25, -.12, 1], u: [0, 1, 0], pole: [.8, -.5, -.5] }, HIP(-1)],
      legs: [{ p: [.120, .105, .110], pole: [.25, .1, 1], yaw: .30 }, { p: [-.090, .105, -.02], pole: [-.1, .1, 1], yaw: -.14 }] },
  ],
];
for (const l of POSES) for (const K of l) for (const q of [...K.hands, ...K.legs]) if (q.rel) q.p = [q.p[0] + K.hip[0], q.p[1] + K.hip[1] - .905, q.p[2] + K.hip[2]]; else if (q.b) { const [x, z, a] = K.at, dx = q.b[0] - x, dz = q.b[2] - z; q.p = [dx * Math.cos(a) - dz * Math.sin(a), q.b[1], dx * Math.sin(a) + dz * Math.cos(a)]; }
