// Dostawy: pracownicy knajp wychodzą na krawędź ulicy albo między zaparkowane auta i wystawiają torby, klienci wystawiają rękę.
// Torbę łapie się w przejeździe, także na pełnym gazie. Czekający stoją w walcu światła, a z torbą na plecach nad jezdnią biegnie trail do klienta.
import * as THREE from 'three';
import { Buf } from './city.js';
import { COMMON } from './glsl.js';
import { makeMat, OUT, G } from './materials.js';
import { LITE } from './lite.js';
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ss = t => { t = cl(t); return t * t * (3 - 2 * t); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), hyp = Math.hypot, rnd = Math.random;
const CAP = 4, OFFERS = 3, REACH = 13.1, N = 26; // ile toreb wchodzi do plecaka, ilu pracowników czeka, zasięg łapania w metrach
// rodzaj: 0 burgerownia, 1 kawiarnia, 2 pizzeria, 3 klient. Stroje bez znaków firmowych.
const SHOP = [{ n: 'burger', got: 'Burger w torbie' }, { n: 'kawa', got: 'Kawa w torbie' }, { n: 'pizza', got: 'Pizza w torbie' }];

/* ---------- sylwetka: pierścienie jak w tłumie, do tego fartuch, daszek, torba, kubki i pudełka ----------
   kości: 0 tułów, 1 głowa, 2/3 ramiona, 4/5 przedramiona, 6/7 uda, 8/9 golenie, 11 to, co trzyma prawa ręka
   części: 0 koszulka, 1 spodnie, 2 skóra, 3 włosy, 4 buty, 5 czapka, 6 daszek, 7 fartuch, 8 torba papierowa, 9 pasek na torbie, 10 uchwyty, 11 kubek, 12 pokrywka, 13 pudełko pizzy, 14 rękaw kurtki, 15 kołnierzyk, 16 telefon */
function person(seg) {
  const P = [], N = [], B = [], I = [];
  const loft = (R, bone, slot, sg = seg, sq = 0) => { const i0 = P.length / 3, n = R.length; for (let j = 0; j < n; j++) { const [x, y, z, a, b] = R[j], A = R[Math.max(0, j - 1)], C = R[Math.min(n - 1, j + 1)], dy = C[1] - A[1], dr = ((C[3] + C[4]) - (A[3] + A[4])) / 2; for (let i = 0; i <= sg; i++) { const t = i / sg * 6.2832 + (sq ? .7854 : 0); let c = Math.cos(t), s = Math.sin(t); if (sq) { const k = 1 / Math.max(Math.abs(c), Math.abs(s)); c *= k; s *= k; } P.push(x + c * a, y, z + s * b); const ny = -dr * Math.sign(dy || 1), h = Math.abs(dy) + 1e-4, l = hyp(c / a, s / b), nx = c / a / l * h, nz = s / b / l * h, q = hyp(nx, ny, nz) || 1; N.push(nx / q, ny / q, nz / q); B.push(bone, slot); } }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < sg; i++) { const k = i0 + j * (sg + 1) + i; I.push(k, k + sg + 1, k + 1, k + 1, k + sg + 1, k + sg + 2); } };
  const bx = (x, y, z, a, h, d, bone, slot) => { for (const [n, u, v] of [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]]) { const i = P.length / 3, H = [a / 2, h / 2, d / 2]; for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(...[x, y, z].map((c, k) => c + (n[k] + u[k] * s + v[k] * t) * H[k])); N.push(...n); B.push(bone, slot); } I.push(i, i + 1, i + 2, i, i + 2, i + 3); } };
  loft([[0, .86, 0, .10, .08], [0, .86, 0, .180, .126], [0, .97, 0, .172, .120], [0, 1.10, 0, .156, .108], [0, 1.28, .005, .186, .118], [0, 1.40, 0, .184, .104], [0, 1.465, -.005, .118, .076], [0, 1.50, 0, .058, .056]], 0, 0);
  loft([[0, 1.455, .004, .082, .072], [0, 1.49, .006, .070, .064], [0, 1.515, .002, .062, .058]], 0, 15); loft([[0, 1.46, 0, .046, .048], [0, 1.56, .008, .045, .050]], 1, 2);
  loft([[0, 1.525, .018, .020, .025], [0, 1.555, .018, .052, .062], [0, 1.61, .012, .072, .088], [0, 1.67, .006, .076, .094], [0, 1.72, 0, .066, .082], [0, 1.755, 0, .030, .040]], 1, 2); loft([[0, 1.605, .099, .012, .012], [0, 1.635, .105, .010, .010], [0, 1.66, .094, .006, .006]], 1, 2, 6); for (const s of [-1, 1]) { bx(s * .030, 1.662, .089, .017, .010, .008, 1, 4); bx(s * .030, 1.682, .090, .026, .006, .008, 1, 3); }
  loft([[0, 1.55, -.055, .052, .035], [0, 1.60, -.034, .080, .070], [0, 1.67, -.018, .086, .090], [0, 1.715, -.008, .080, .094], [0, 1.755, -.006, .058, .070], [0, 1.78, -.006, .010, .012]], 1, 3);
  loft([[0, 1.692, .002, .088, .106], [0, 1.735, .001, .088, .103], [0, 1.785, -.002, .064, .074], [0, 1.806, -.004, .026, .030], [0, 1.810, -.004, .004, .004]], 1, 5);
  loft([[0, 1.700, .115, .070, .085], [0, 1.708, .112, .072, .088], [0, 1.714, .105, .060, .070]], 1, 6); // daszek
  for (const s of [-1, 1]) { const q = s > 0 ? 1 : 0; // +x to lewa ręka i noga
    loft([[s * .160, 1.43, 0, .035, .035], [s * .190, 1.405, 0, .062, .062], [s * .214, 1.29, 0, .060, .062], [s * .218, 1.24, 0, .062, .064]], 2 + q, 0); loft([[s * .216, 1.26, 0, .043, .046], [s * .235, 1.12, 0, .040, .042]], 2 + q, 14);
    loft([[s * .235, 1.15, 0, .040, .042], [s * .242, 1.0, .005, .036, .038], [s * .245, .875, .01, .029, .031]], 4 + q, 14); loft([[s * .245, .885, .01, .026, .030], [s * .243, .82, .018, .030, .042], [s * .241, .775, .024, .022, .034], [s * .240, .745, .026, .008, .014]], 4 + q, 2); loft([[s * .218, .835, .040, .010, .012], [s * .206, .79, .050, .010, .011]], 4 + q, 2, 6);
    loft([[s * .085, .93, 0, .088, .102], [s * .092, .72, .004, .074, .086], [s * .094, .48, .008, .056, .064]], 6 + q, 1); loft([[s * .094, .50, .008, .056, .064], [s * .095, .34, -.004, .054, .064], [s * .095, .10, -.004, .046, .054]], 8 + q, 1);
    loft([[s * .096, .005, .045, .040, .125], [s * .096, .045, .045, .048, .135], [s * .096, .085, .020, .044, .090], [s * .096, .13, -.004, .044, .052]], 8 + q, 4); }
  // fartuch: płat na piersi i spódnica, paski na karku
  { const pan = (rows, k) => { const i0 = P.length / 3, S = 8; for (const [y, a, rx, rz] of rows) for (let i = 0; i <= S; i++) { const t = (i / S * 2 - 1) * a, s = Math.sin(t), c = Math.cos(t); P.push(s * rx, y, c * rz); N.push(s, 0, c); B.push(0, 7); } for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < S; i++) { const q = i0 + j * (S + 1) + i; I.push(q, q + 1, q + S + 1, q + 1, q + S + 2, q + S + 1); } }; pan([[.60, 1.25, .200, .165], [.80, 1.35, .196, .150], [1.02, 1.45, .182, .130], [1.10, 1.30, .168, .120], [1.12, .75, .176, .122], [1.30, .55, .205, .132], [1.39, .42, .200, .122]]);
    for (const s of [-1, 1]) loft([[s * .078, 1.38, .116, .008, .006], [s * .072, 1.46, .078, .008, .006], [s * .058, 1.505, .010, .008, .006]], 0, 7, 5); }
  // w dłoni, początek układu w chwycie: torba papierowa z uchwytami, kubki w podstawce, pudełka z pizzą, telefon klienta
  loft([[0, -.40, 0, .001, .001], [0, -.40, 0, .118, .070], [0, -.25, 0, .124, .076], [0, -.09, 0, .124, .072], [0, -.09, 0, .118, .066], [0, -.13, 0, .115, .062]], 11, 8, 4, 1); loft([[0, -.300, 0, .1260, .0785], [0, -.205, 0, .1262, .0782]], 11, 9, 4, 1);
  for (const s of [-1, 1]) for (const [a, c] of [[[-.055, -.095], [-.045, -.02]], [[-.045, -.02], [.045, -.02]], [[.045, -.02], [.055, -.095]]]) { const mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2; bx(mx, my + .012, s * .035 * (my < -.05 ? 1 : .35), Math.abs(a[0] - c[0]) + .007, Math.abs(a[1] - c[1]) + .007, .006, 11, 10); }
  for (const s of [-1, 1]) { loft([[s * .055, -.055, 0, .030, .030], [s * .055, .085, 0, .040, .040]], 11, 11, 10); loft([[s * .055, .083, 0, .043, .043], [s * .055, .100, 0, .041, .041], [s * .055, .103, 0, .030, .030], [s * .055, .104, 0, .001, .001]], 11, 12, 10); } bx(0, -.045, 0, .21, .035, .10, 11, 10);
  for (let i = 0; i < 3; i++) bx(0, .018 + i * .046, .10, .36, .040, .36, 11, 13); bx(0, 0, .045, .072, .012, .145, 11, 16);
  const g = new THREE.InstancedBufferGeometry(), f = (k, a, w) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), w)); f('position', P, 3); f('normal', N, 3); f('aB', B, 2); g.setIndex(I); return g;
}
// iP: x, z, obrót, faza kroku. iV: prędkość, wzrost, numer osoby, y. iW: rodzaj, wyciągnięcie ręki, co trzyma (0 nic, 1 burger, 2 kawa, 3 pizza), machanie; rodzaj 10 to sama torba w locie
const PED = `in vec2 aB; in vec4 iP,iV,iW; uniform float uTime;
  float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
  void rx(inout vec3 p,inout vec3 n,vec3 o,float a){ float c=cos(a),s=sin(a); p-=o; p=vec3(p.x,p.y*c+p.z*s,p.z*c-p.y*s)+o; n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); }
  void ped(out vec3 p,out vec3 n){ p=position; n=normal; float b=aB.x,t=aB.y,sd=fract(iV.z),v=iV.x,ph=iP.w,K=iW.x,E=iW.y,H=iW.z,show=1.;
    float staff=step(K,2.5);
    if((t==5.||t==6.||t==7.)&&staff<.5) show=0.; if(t==8.||t==9.) show*=step(.5,H)*step(H,1.5); if(t==11.||t==12.) show*=step(1.5,H)*step(H,2.5); if(t==13.) show*=step(2.5,H); if(t==10.) show*=p.y>-.02?step(.5,H)*step(H,1.5):step(.5,H)*step(H,2.5)*(p.y<-.02&&p.y>-.07&&abs(p.z)>.045?step(1.5,H):1.); if(t==16.) show*=step(2.5,K)*step(K,3.5)*step(H,.5)*step(.5,h1(sd+31.))*0.;
    if(K>9.5&&b!=11.) show=0.;
    float A=min(v,1.)*.40+max(v-1.,0.)*.32,sg=(b==3.||b==5.||b==7.||b==9.)?1.:-1.,th=sin(ph)*sg,kn=max(0.,cos(ph)*sg);
    if(b>=8.&&b<=9.) rx(p,n,vec3(0.,.485,.008),-(.05+min(v,1.)*.95*kn*kn+.25*max(v-1.,0.)));
    if(b>=6.&&b<=9.) rx(p,n,vec3(0.,.90,0.),A*th+.04);
    if(t==7.&&p.y<.92) p.z+=abs(sin(ph))*.07*min(v,1.4)*smoothstep(.95,.6,p.y);
    float ar=-th*A*.95,el=.22+.35*min(v,1.)+.7*max(v-1.,0.); vec3 o=vec3(0.,1.405,0.),e=vec3(0.,1.135,0.);
    // prawa ręka: noszenie przy ciele albo wyciągnięta do jezdni; lewa macha
    float hold=step(.5,H),W=iW.w,aR=mix(mix(ar,.35,hold),1.42+.05*sin(uTime*2.2+sd*30.),E),eR=mix(mix(el,H>1.5?1.25:.25,hold),.12,E),aL=mix(ar,2.75,W),eL=mix(el,.35+.45*sin(uTime*9.+sd*20.),W);
    float aa=sg<0.?aR:aL,ee=sg<0.?eR:eL;
    if(b==4.||b==5.) rx(p,n,e,ee); if(b>=2.&&b<=5.) rx(p,n,o,aa);
    if(b==11.){ if(K<9.5){ vec3 h=vec3(-.242,.80,.03),q=n; rx(h,q,e,eR); rx(h,q,o,aR); float sw=.10*sin(uTime*3.+sd*9.)*(H<1.5?1.:0.); if(H<1.5) rx(p,n,vec3(0.),sw); p+=h+(H>2.5?vec3(.12,.02,-.02):H>1.5?vec3(0.,.05,.02):vec3(0.)); } }
    if(b<=5.||b==11.&&K<9.5) { rx(p,n,vec3(0.,.92,0.),-.02+.16*E-.10*max(v-1.,0.)); float br=sin(uTime*1.6+sd*50.)*.004; p.y+=br*smoothstep(1.,1.4,p.y); }
    if(b==1.){ float a=sin(uTime*.5+sd*90.)*.2*(1.-E),c=cos(a),s=sin(a); p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s); }
    p.y-=.045*min(v,1.4)*sin(ph)*sin(ph); p*=iV.y; if(K>9.5){ float a=iP.w; rx(p,n,vec3(0.,-.2*iV.y,0.),a); }
    float c=cos(iP.z),s=sin(iP.z); p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s); p+=vec3(iP.x,iV.w,iP.y); if(show<.5) p=vec3(0.,-60.,0.); }`;
const pedMat = () => makeMat({ side: THREE.DoubleSide,
  vertexShader: PED + `out vec3 vW,vN,vL; flat out vec3 vC; flat out float vR,vS,vK,vK2; void main(){ vec3 p,n; ped(p,n); vW=p; vN=n; vL=position; float t=aB.y,sd=fract(iV.z),k=iW.x>9.5?iW.z-1.:iW.x,a=h1(sd+11.),b=h1(sd+12.); vR=.85; vS=t; vK=iW.z; vK2=(iW.x>2.5&&iW.x<3.5)?0.:1.;
    vec3 sk=mix(vec3(.62,.40,.29),vec3(.13,.062,.036),pow(h1(sd+14.),1.6)),hr=mix(vec3(.016,.010,.007),vec3(.20,.12,.05),step(.55,h1(sd+15.)));
    // stroje: burgerownia czerwony i żółty, kawiarnia zielony fartuch na czerni, pizzeria biel i czerwony fartuch
    vec3 sh=k<.5?vec3(.42,.020,.018):k<1.5?vec3(.014,.014,.015):vec3(.62,.60,.56),ap=k<.5?vec3(.020,.019,.020):k<1.5?vec3(.006,.115,.055):vec3(.36,.022,.020),cp=k<.5?vec3(.42,.020,.018):k<1.5?vec3(.014,.014,.015):vec3(.62,.60,.56),br=k<.5?vec3(.80,.42,.015):k<1.5?vec3(.006,.115,.055):vec3(.36,.022,.020);
    vec3 J[6]=vec3[6](vec3(.02,.07,.20),vec3(.55,.50,.42),vec3(.42,.13,.02),vec3(.03,.03,.035),vec3(.16,.20,.10),vec3(.30,.05,.10)); if(k>2.5){ sh=J[int(a*5.99)]; }
    vC=t==0.?sh:t==1.?(k<2.5?vec3(.014,.014,.016):b<.5?vec3(.03,.05,.10):vec3(.10,.09,.075)):t==2.?sk:t==3.?hr:t==4.?(k<2.5?vec3(.012):vec3(.45)):t==5.?cp:t==6.?br:t==7.?ap:t==8.?vec3(.40,.255,.125):t==9.?(iW.z<1.5?vec3(.42,.020,.018):vec3(.006,.115,.055)):t==10.?vec3(.30,.185,.09):t==11.?vec3(.78,.76,.72):t==12.?vec3(.80,.79,.76):t==13.?vec3(.52,.40,.25):t==14.?(k<2.5?sk:sh):t==15.?(k<2.5?br:sh*1.3):vec3(.01); if(t==2.||t==14.&&k<2.5) vR=.55; if(t==12.) vR=.35; if(t==4.) vR=.5;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader: COMMON + OUT + `in vec3 vW,vN,vL; flat in vec3 vC; flat in float vR,vS,vK,vK2; void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vN); if(dot(N,V)<0.) N=-N; vec3 c=vC;
    if(vS==11.){ float y=vL.y; c=mix(c,vec3(.006,.115,.055),smoothstep(.020,.017,length(vec2(y-.022,abs(atan(vL.z,abs(vL.x)-.055)-1.57)*.034)))); c=mix(c,vec3(.36,.22,.11),step(-.008,y)*0.); }
    if(vS==9.&&vK<1.5) c=mix(c,vec3(.80,.42,.015),step(abs(vL.y+.2525),.012));
    if(vS==13.) c=mix(c,vec3(.36,.022,.020),step(.02,vL.z-.265)*step(abs(vL.x),.07));
    if(vS==8.) c*=.86+.28*fract(sin(floor(vL.x*160.)*12.9)*437.);
    Surf s; s.alb=c; s.n=N; s.emi=vec3(0.); s.rough=vR; s.metal=0.; s.ao=vS>=8.&&vS<=13.?1.:mix(.55,1.,smoothstep(0.,.9,vL.y)); s.spec=.8; gSheen=step(.7,vR); vec3 o=shade(s,vW,N,V,vec3(0.),0.,.12); float up=N.y*.5+.5,rm=pow(1.-max(dot(N,V),0.),2.5); vec3 lt=vK2<.5?vec3(.55,1.35,.85):vec3(1.5,1.15,.62); o+=(c*2.3+.05)*lt*(.45+.95*up)+lt*rm*.6; oCol=vec4(o,1.); }` });
const pedDepth = () => makeMat({ side: THREE.DoubleSide, vertexShader: PED + 'void main(){ vec3 p,n; ped(p,n); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: OUT + 'void main(){ oCol=vec4(1.); }' });

/* ---------- walec światła wokół czekającej osoby, krąg na ziemi, trail nad jezdnią ---------- */
const glow = (frag, extra = {}) => makeMat({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uC: { value: new THREE.Color() }, uA: { value: 1 } }, vertexShader: 'out vec3 vL,vN,vW; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: OUT + 'in vec3 vL,vN,vW; uniform vec3 uC; uniform float uA,uTime; void main(){ ' + frag + ' }', ...extra });
// ścianki walca świecą na brzegach, środek zostaje przejrzysty, żeby było widać człowieka
const wallMat = () => glow('vec3 V=normalize(cameraPosition-vW); V.y=0.; float f=abs(dot(normalize(vN),normalize(V))),y=vL.y,e=pow(1.-f,1.6),up=pow(1.-y,.8),b=.5+.5*sin(y*46.-uTime*5.); float a=(.20+.85*e)*up+.10*b*up*(.3+e)+smoothstep(.035,.0,y)*.6; oCol=vec4(uC*(1.25+.8*e),clamp(a*uA,0.,.95));');
const ringMat = () => glow('float l=length(vL.xz); oCol=vec4(uC*1.5,uA*clamp(smoothstep(.80,.95,l)*smoothstep(1.03,.98,l)+.22*l*l,0.,1.));');
// trail: okrągła rura światła, więc z każdej strony wygląda tak samo i nie skręca się na zakrętach. aS: metry od początku trasy, uS: gdzie jest motocykl
const trailMat = () => makeMat({ transparent: true, depthWrite: false, uniforms: { uC: { value: new THREE.Color() }, uA: { value: 1 }, uS: { value: 0 } }, vertexShader: 'in float aS; out float vS; out vec3 vN,vW; void main(){ vS=aS; vN=normal; float d=distance(cameraPosition,position); vec3 p=position+normal*(.17+.0042*d); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
  fragmentShader: OUT + 'in float vS; in vec3 vN,vW; uniform vec3 uC; uniform float uA,uS,uTime; void main(){ float f=max(dot(normalize(vN),normalize(cameraPosition-vW)),0.),k=fract(vS/9.-uTime*1.5),pulse=smoothstep(0.,.75,k)*smoothstep(1.,.93,k),a=smoothstep(7.,17.,vS-uS)*uA; oCol=vec4(uC*(1.15+2.2*pulse)*(.45+.75*f)+uC.yyy*.45*pulse*f*f,a*smoothstep(0.,.45,f)); }' });
const COL = { pick: [2.3, 1.25, .16], drop: [.10, 1.75, .62] }, LANE = 2.6, TM = 420, TR = 10, STEP = 1.25, SKY = 5; // trail: liczba pierścieni, boków, odstęp i wysokość nad jezdnią w metrach

export class Delivery {
  constructor(scene, C, fx) { // fx: { say, snd, hap }
    this.C = C; this.fx = fx; this.pp = []; this.fly = []; this.bags = []; this.done = 0; this.cash = 0; this.t = 0; this.goal = null; this.rt = 0; this.pop = 0; this.px = null; this.col = new THREE.Color();
    // sieć ulic do wyznaczania trasy
    this.adj = new Map(); for (const e of C.edges) for (const [a, b] of [[e.a, e.b], [e.b, e.a]]) { const k = a + ''; if (!this.adj.has(k)) this.adj.set(k, []); this.adj.get(k).push({ to: b + '', e }); }
    this.nodes = new Map(); for (const e of C.edges) { this.nodes.set(e.a + '', e.A); this.nodes.set(e.b + '', e.B); }
    const g = this.g = person(LITE ? 7 : 12); this.at = {}; for (const k of ['iP', 'iV', 'iW']) { const a = this.at[k] = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); } this.m = new THREE.Mesh(g, pedMat()); this.m.frustumCulled = false; this.m.userData.depthMat = pedDepth(); scene.add(this.m);
    const ring = new THREE.CircleGeometry(1.03, 48).rotateX(-Math.PI / 2), wall = new THREE.CylinderGeometry(1, 1, 1, 48, 1, true).translate(0, .5, 0), ud = { noShadow: 1, noRefl: 1 };
    this.marks = Array.from({ length: OFFERS + CAP + 1 }, () => { const o = new THREE.Group(), add = (g, m, r) => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = r; Object.assign(q.userData, ud); o.add(q); return q; }; o.wall = add(wall, wallMat(), 6); o.ring = add(ring, ringMat(), 4); o.visible = false; scene.add(o); return o; });
    { const g = new THREE.BufferGeometry(), ix = [], at = (n, k) => { const a = new THREE.BufferAttribute(new Float32Array(TM * TR * n), n); g.setAttribute(k, a); return a; }; this.tp = at(3, 'position'); this.tn = at(3, 'normal'); this.ts = at(1, 'aS'); for (let i = 0; i < TM - 1; i++) for (let k = 0; k < TR; k++) { const a = i * TR + k, b = i * TR + (k + 1) % TR; ix.push(a, b, a + TR, b, b + TR, a + TR); } g.setIndex(ix); g.setDrawRange(0, 0); this.trail = new THREE.Mesh(g, trailMat()); this.trail.frustumCulled = false; this.trail.renderOrder = 8; Object.assign(this.trail.userData, ud); this.trail.visible = false; scene.add(this.trail); }
    this.way = null; // gotowy tor: punkty, długości, komu i na którym metrze jest motocykl
    this.vis = 0;
    this.write([]);
  }
  reset() { this.pp.length = this.fly.length = this.bags.length = 0; this.goal = this.px = null; this.done = this.cash = 0; this.vis = 0; this.rt = 0; this.first = true; this.miss = 0; this.way = null; this.trail.visible = false; for (const m of this.marks) m.visible = false; this.write([]); }
  // punkt na najbliższej ulicy
  snap(x, z) { let best = null, bd = 1e9; for (const e of this.C.edges) { const px = x - e.A[0], pz = z - e.A[1], s = cl(px * e.t[0] + pz * e.t[1], 0, e.L), d = hyp(px - e.t[0] * s, pz - e.t[1] * s); if (d < bd) { bd = d; best = { e, s, d }; } } return best; }
  // najkrótsza trasa ulicami; zawracanie kosztuje, więc strzałka woli prowadzić do przodu
  dist(from, yaw) { const D = new Map(), pr = new Map(), e = from.e, f = Math.sin(yaw) * e.t[0] + Math.cos(yaw) * e.t[1], Qe = new Set(); D.set(e.a + '', from.s + (f > .3 ? 45 : 0)); D.set(e.b + '', e.L - from.s + (f < -.3 ? 45 : 0)); for (const k of D.keys()) Qe.add(k); while (Qe.size) { let k, m = 1e9; for (const q of Qe) if (D.get(q) < m) { m = D.get(q); k = q; } Qe.delete(k); for (const { to, e: w } of this.adj.get(k)) { if (w === e) continue; const c = m + w.L + 6; if (c < (D.get(to) ?? 1e9)) { D.set(to, c); pr.set(to, k); Qe.add(to); } } } return { D, pr, from, f }; }
  to(R, q) { const { D, pr, from, f } = R, e = q.e; let best = 1e9, end = null; if (from.e === e) { const ds = q.s - from.s; best = Math.abs(ds) + (ds * f < -.3 * Math.abs(ds) ? 45 : 0); } const back = k => from.e === e && !pr.has(k) ? 1e9 : D.get(k), a = back(e.a + '') + q.s, b = back(e.b + '') + e.L - q.s; if (a < best) { best = a; end = e.a + ''; } if (b < best) { best = b; end = e.b + ''; } return { d: best, end, path: () => { const P = [q.st]; P.unshift([e.A[0] + e.t[0] * q.s, e.A[1] + e.t[1] * q.s]); for (let k = end; k; k = pr.get(k)) P.unshift(this.nodes.get(k)); return P; } }; }
  // miejsce na krawędzi: przy krawężniku albo w luce między autami, z wolnym przejściem od ściany
  ahead(R, q) { const P = this.to(R, q).path(), a = R.from, e = a.e, x = e.A[0] + e.t[0] * a.s, z = e.A[1] + e.t[1] * a.s, t = e.t, g = R.f < 0 ? -1 : 1; return ((P[0][0] - x) * t[0] + (P[0][1] - z) * t[1]) * g > -8; } // czy trasa zaczyna się do przodu, bez zawracania
  spot(ok) {
    const W = this.C.world, free = (x, z) => this.C.land(x, z) && !W.collide(x, z, .30, .2);
    for (let n = 0; n < 70; n++) { const e = this.C.edges[rnd() * this.C.edges.length | 0], a = e.c0 + 5, b = e.L - e.c1 - 5; if (b - a < 6 || e.row === 3) continue; const s = mix(a, b, rnd()), x0 = e.A[0] + e.t[0] * s, z0 = e.A[1] + e.t[1] * s; if (!ok(x0, z0, e, s)) continue;
      for (const sd of rnd() < .5 ? [1, -1] : [-1, 1]) { const at = o => [x0 + e.n[0] * sd * o, z0 + e.n[1] * sd * o]; let car = false; for (const p of this.C.parked) { const [cx, cz] = at(e.w - 1.15); if (hyp(p[0] - cx, p[1] - cz) < 6) { car = true; break; } }
        if (e.tram && car === false && e.w < 7) continue; const st = e.w - (car ? 2.0 : .45), bk = e.w + 2.7; let good = true; for (let o = st; o <= bk && good; o += .3) good = free(...at(o)); if (!good || this.pp.some(q => hyp(q.st[0] - x0, q.st[1] - z0) < 35)) continue;
        return { e, s, st: at(st), bk: at(bk), n: [-e.n[0] * sd, -e.n[1] * sd], car }; } }
    return null; }
  spawn(kind, ok, extra = {}) { const q = this.spot(ok); if (!q) return null; Object.assign(q, { kind, x: q.bk[0], z: q.bk[1], y: .13, yaw: Math.atan2(q.n[0], q.n[1]), v: 0, ph: rnd() * 6, sd: rnd(), h: .95 + .11 * rnd(), out: 0, arm: 0, wave: 0, hold: kind < 3 ? kind + 1 : 0, state: 'in', done: false, t: 0 }, extra); this.pp.push(q); return q; }
  write(L) { const { iP, iV, iW } = this.at; let n = 0; for (const o of L) { if (n >= N) break; iP.array.set(o[0], n * 4); iV.array.set(o[1], n * 4); iW.array.set(o[2], n * 4); n++; } if (!n) { iP.array.set([0, 0, 0, 0]); iV.array.set([0, 1, .5, -80]); iW.array.set([0, 0, 0, 0]); n = 1; } this.g.instanceCount = n; for (const a of [iP, iV, iW]) a.needsUpdate = true; }

  update(dt, p, on, pack) { // p: motocykl, on: jedzie, pack: siatka plecaka
    this.t += dt; const W = this.C.world, bs = p.speed; if (pack) this.pack = pack;
    if (on) {
      const from = this.snap(p.x, p.z), yaw = bs > 3 ? Math.atan2(p.vx, p.vz) : p.yaw; this.rt -= dt; let R = null;
      if (this.rt <= 0) { this.rt = .25; R = this.dist(from, yaw); for (const q of this.pp) { const r = this.to(R, q); q.d = r.d; q.r = r; }
        // pracownicy, którzy zostali daleko, znikają; nowi pojawiają się 90 do 300 m dalej ulicami
        this.pp = this.pp.filter(q => !(q.done && hyp(q.x - p.x, q.z - p.z) > 45 && q.t > 4 || q.kind < 3 && !q.done && q.d > 460));
        const open = this.pp.filter(q => q.kind < 3 && !q.done).length; if (open < OFFERS) { const near = this.first && !open, lo = near ? 45 : 90, hi = near ? 190 : 300, q = this.spawn([0, 1, 0, 1, 2][rnd() * 5 | 0], (x, z, e, s) => { const d = this.to(R, { e, s }).d; return d > lo && d < hi && this.ahead(R, { e, s, st: [x, z] }); }); if (q) { const r = this.to(R, q); q.d = r.d; q.r = r; this.first = false; } }
        // cel: z pustym plecakiem najbliższa knajpa, z torbą klient, któremu zostało najmniej czasu
        const want = this.bags.length ? this.pp.filter(q => q.kind === 3 && !q.done) : this.pp.filter(q => q.kind < 3 && !q.done), b = want.sort((a, c) => a.kind === 3 ? a.left - c.left : a.d - c.d)[0] || null; if (!want.includes(this.goal) || b && (b.kind === 3 || b.d < this.goal.d - 60)) this.goal = b; this.follow(p, yaw, from); }
      this.catch(p); this.clock(dt);
    }
    const spd = Math.max(bs, 0); for (const q of this.pp) { q.t += q.done ? dt : 0; const D = hyp(q.x - p.x, q.z - p.z), go = !q.done && D < 75 + spd * 5; if (go) q.go = true; // przy dużej prędkości wychodzą wcześniej, żeby zdążyć stanąć na krawędzi
      const T = q.go && !(q.done && q.t > 1.7) ? q.st : q.bk, dx = T[0] - q.x, dz = T[1] - q.z, l = hyp(dx, dz), sp = l < .06 ? 0 : Math.min(q.done ? 1.5 : 2.4, l * 4); if (sp) { q.x += dx / l * sp * dt; q.z += dz / l * sp * dt; } q.v += (sp - q.v) * Math.min(1, dt * 8); q.ph += q.v * dt * (q.v > 2 ? 3.2 : 4.3);
      // stoi przodem do jezdni i skręca się w stronę nadjeżdżającego
      const base = Math.atan2(q.n[0], q.n[1]), lk = cl(wrap(Math.atan2(p.x - q.x, p.z - q.z) - base), -.75, .75) * (D < 60 && !q.done ? 1 : 0), wy = l > .5 && q.v > .3 ? Math.atan2(dx, dz) : base + lk; q.yaw += wrap(wy - q.yaw) * Math.min(1, dt * 7); const near = q.go && l < 1.2 && !q.done; q.arm += ((near ? 1 : 0) - q.arm) * Math.min(1, dt * (q.done ? 9 : 5)); q.wave += ((near && q.kind === 3 && D < 90 || near && D < 40 || q.done && !q.late && q.t < 1.6 ? 1 : 0) - q.wave) * Math.min(1, dt * 7);
      // nikt nie wpada pod koła: odsuwa się od przejeżdżającego motocykla
      if (on && D < 1.15) { const k = (1.15 - D) / (D || 1); q.x += (q.x - p.x) * k; q.z += (q.z - p.z) * k; } q.y += (Math.max(0, W.height(q.x, q.z, .2)) - q.y) * Math.min(1, dt * 12); }
    this.pop = Math.max(0, this.pop - dt * 3.2); if (this.pack) { const k = Math.sin(this.pop * Math.PI) * .13; this.pack.scale.set(1 + k, 1 - k * .8, 1 + k); }
    for (const f of this.fly) { f.t += dt / f.T; const a = f.in ? f.a : this.top(p), b = f.in ? this.top(p) : this.hand(f.q), u = ss(f.t); f.x = mix(a[0], b[0], u); f.z = mix(a[2], b[2], u); f.y = mix(a[1], b[1], u) + Math.sin(Math.PI * cl(f.t)) * .75; f.r += dt * 9; if (f.t >= 1) { if (f.in) this.pop = 1; else f.q.hold = f.item + 1; } } this.fly = this.fly.filter(f => f.t < 1);
    const L = []; for (const q of this.pp) { const d = hyp(q.x - p.x, q.z - p.z); if (d < 340) L.push([[q.x, q.z, q.yaw, q.ph], [Math.min(2, q.v / 1.4), q.h * (1.32 + .55 * ss((d - 14) / 75)), q.sd, q.y], [q.kind, ss(q.arm), q.hold, q.wave]]); } for (const f of this.fly) L.push([[f.x, f.z, f.yaw, Math.sin(f.r) * .5], [0, 1, .5, f.y + .15], [10, 0, f.item + 1, 0]]); this.write(L);
    this.guide(dt, p, on);
  }
  top(p) { const v = this._v ||= new THREE.Vector3(); if (this.pack) { v.set(0, .5, -.2); this.pack.localToWorld(v); return [v.x, v.y, v.z]; } return [p.x, p.y + 1.6, p.z]; }
  hand(q) { const s = Math.sin(q.yaw), c = Math.cos(q.yaw), f = .60 * q.h, r = -.24 * q.h; return [q.x + s * f + c * r, q.y + 1.40 * q.h, q.z + c * f - s * r]; }
  // łapanie: najbliższy punkt odcinka przejechanego w tym kroku, więc przy 280 km/h też nic nie ucieka
  catch(p) {
    const a = this.px || [p.x, p.z], bx = p.x - a[0], bz = p.z - a[1], l2 = bx * bx + bz * bz; this.px = [p.x, p.z]; if (l2 > 100) return;
    for (const q of this.pp) { if (q.done || !q.go && hyp(q.x - p.x, q.z - p.z) > 16.9) continue; const hx = q.x, hz = q.z, t = l2 ? cl(((hx - a[0]) * bx + (hz - a[1]) * bz) / l2) : 0, d = hyp(hx - a[0] - bx * t, hz - a[1] - bz * t); if (d > REACH || p.y > 5) continue;
      if (l2 > 1e-4 && t >= 1 && d > 1.6 && (hx - p.x) * bx + (hz - p.z) * bz > 0) continue; // jeszcze przed nami: łapie dopiero przy mijaniu
      if (q.kind < 3) { if (this.bags.length >= CAP) { if (!q.full) { q.full = 1; this.fx.say('Plecak pełny, najpierw dostawa'); } continue; }
        const from = this.snap(p.x, p.z), R = this.dist(from, p.yaw), c = this.spawn(3, (x, z, e, s) => { const D = this.to(R, { e, s }).d; return D > 150 && D < 430 && this.ahead(R, { e, s, st: [x, z] }); }) || this.spawn(3, (x, z) => hyp(x - p.x, z - p.z) > 70); if (!c) continue;
        c.item = q.kind; c.t0 = this.t; const r = this.to(R, c); c.d = c.d0 = r.d; c.r = r; c.left = Math.round(10 + r.d / 11 + 8 * this.bags.length); this.bags.push(c); q.done = true; q.t = 0; q.hold = 0; this.fly.push({ in: 1, a: this.hand(q), q, item: q.kind, t: 0, T: .34, r: 0, yaw: q.yaw, x: q.x, y: 1.4, z: q.z }); this.rt = 0; this.fx.say(SHOP[q.kind].got); this.fx.sound(0); }
      else { const i = this.bags.indexOf(q); if (i < 0) continue; this.bags.splice(i, 1); q.done = true; q.t = 0; const time = Math.max(4, this.t - q.t0), v = q.d0 / time, kr = Math.round((45 + q.d0 * .16) * cl(.6 + v / 26, .7, 2)); this.done++; this.cash += kr; this.fly.push({ in: 0, q, item: q.item, t: 0, T: .36, r: 0, yaw: q.yaw, x: p.x, y: 1.6, z: p.z }); this.pop = 1; this.rt = 0; this.fx.say(`Dostarczone, +${kr} kr`); this.fx.sound(1); } } }
  // czas na dostawę: stoi w pauzie i podczas wywrotki, po zerze zamówienie przepada
  clock(dt) { this.miss = Math.max(0, this.miss - dt); for (const q of [...this.bags]) { const a = Math.ceil(q.left); q.left -= dt; if (q === this.goal && q.left > 0 && q.left < 5 && Math.ceil(q.left) !== a) this.fx.sound(2); if (q.left > 0) continue;
    this.bags.splice(this.bags.indexOf(q), 1); q.done = q.late = true; q.t = 0; if (this.goal === q) this.miss = .9; this.goal = this.way = null; this.rt = 0; this.fx.say('Za późno, zamówienie przepadło'); this.fx.sound(3); } }
  time() { return this.miss > 0 ? 0 : this.goal && this.goal.kind === 3 && !this.goal.done ? Math.max(0, this.goal.left) : null; }
  // tor zostaje w miejscu, dopóki motocykl się go trzyma; nowy powstaje przy zmianie klienta albo po zjechaniu z trasy
  follow(p, yaw, from) {
    const q = this.goal; if (!q || q.kind !== 3 || !q.r) { this.way = null; return; } const w = this.way; if (w && w.q === q && w.off < 13 && !(w.back > 1)) return; this.way = this.build(p, yaw, from, q); this.mesh();
  }
  build(p, yaw, from, q) {
    const P = q.r.path(), st = P.pop(), T = P.pop(), e = from.e, f = [Math.sin(yaw), Math.cos(yaw)], O = [], put = (x, z) => O.push([x, z]), U = (a, b) => { const l = hyp(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; }, side = (a, t, o = LANE) => [a[0] - t[1] * o, a[1] + t[0] * o], go = (a, t, l) => [a[0] + t[0] * l, a[1] + t[1] * l], arc = (a, c, b, n = 14) => { for (let i = 0; i <= n; i++) { const t = i / n, k = 1 - t; put(k * k * a[0] + 2 * k * t * c[0] + t * t * b[0], k * k * a[1] + 2 * k * t * c[1] + t * t * b[1]); } };
    const c0 = [e.A[0] + e.t[0] * from.s, e.A[1] + e.t[1] * from.s]; while (P.length && hyp(P[0][0] - c0[0], P[0][1] - c0[1]) < 1) P.shift(); const V = [c0, ...P, T], t = U(V[0], V[1]), fwd = t[0] * f[0] + t[1] * f[1];
    // początek dokładnie na osi pasa: trochę za motocyklem, albo pętla, gdy trzeba zawrócić
    if (fwd < -.3) { const g = [-t[0], -t[1]], a = go(side(c0, g), g, -10), b = go(side(c0, g), g, 14), c = go(side(c0, t), g, 14); put(...a); for (let i = 0; i <= 14; i++) { const u = i / 14 * Math.PI, m = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2]; put(m[0] + (b[0] - m[0]) * Math.cos(u) + g[0] * 5 * Math.sin(u), m[1] + (b[1] - m[1]) * Math.cos(u) + g[1] * 5 * Math.sin(u)); } }
    else put(...go(side(c0, t), t, -Math.min(20, t[2] < 1 ? 0 : 20)));
    // skrzyżowania: łuk styczny do obu pasów, wierzchołek tam, gdzie pasy się przecinają
    for (let i = 1; i < V.length - 1; i++) { const a = U(V[i - 1], V[i]), b = U(V[i], V[i + 1]), dt = a[0] * b[0] + a[1] * b[1], r = Math.min(15, a[2] * .45, b[2] * .45), k = LANE / Math.max(.35, 1 + dt), X = [V[i][0] - (a[1] + b[1]) * k, V[i][1] + (a[0] + b[0]) * k]; arc(go(X, a, -r), X, go(X, b, r)); }
    { const n = V.length, a = U(V[n - 2], T), r = cl(a[2] * .55 - 3.5, 2.2, 16), l = side(T, a); if (a[2] > 1) arc(go(l, a, -r), go(l, a, -2), st); else put(...st); }
    // równy odstęp i wygładzenie, końce zostają
    const smp = (A, d) => { const o = [A[0]]; let c = 0; for (let i = 1; i < A.length; i++) { let a = A[i - 1]; const b = A[i]; let l = hyp(b[0] - a[0], b[1] - a[1]); while (c + l >= d) { const u = (d - c) / l; a = [mix(a[0], b[0], u), mix(a[1], b[1], u)]; o.push(a); l = hyp(b[0] - a[0], b[1] - a[1]); c = 0; } c += l; } o.push(A[A.length - 1]); return o; };
    let L = 0; for (let i = 1; i < O.length; i++) L += hyp(O[i][0] - O[i - 1][0], O[i][1] - O[i - 1][1]); let W = smp(O, Math.max(STEP, L / (TM - 4))); for (let n = 0; n < 5; n++) W = W.map((c, i) => i && i < W.length - 1 ? [(W[i - 1][0] + 2 * c[0] + W[i + 1][0]) / 4, (W[i - 1][1] + 2 * c[1] + W[i + 1][1]) / 4] : c); W = W.slice(0, TM);
    const D = [0]; for (let i = 1; i < W.length; i++) D.push(D[i - 1] + hyp(W[i][0] - W[i - 1][0], W[i][1] - W[i - 1][1])); return { q, W, D, i: 0, s: 0, off: 0, back: 0 };
  }
  mesh() { const { W, D } = this.way, n = W.length, X = this.tp.array, N = this.tn.array, S = this.ts.array; for (let i = 0; i < n; i++) { const a = W[Math.max(0, i - 1)], b = W[Math.min(n - 1, i + 1)], l = hyp(b[0] - a[0], b[1] - a[1]) || 1, x = (b[1] - a[1]) / l, z = -(b[0] - a[0]) / l; for (let k = 0; k < TR; k++) { const u = k / TR * 6.28319, c = Math.cos(u), o = (i * TR + k) * 3; X[o] = W[i][0]; X[o + 1] = SKY; X[o + 2] = W[i][1]; N[o] = x * c; N[o + 1] = Math.sin(u); N[o + 2] = z * c; S[i * TR + k] = D[i]; } } this.trail.geometry.setDrawRange(0, (n - 1) * TR * 6); for (const a of [this.tp, this.tn, this.ts]) a.needsUpdate = true; }
  // gdzie na torze jest motocykl: szuka w pobliżu ostatniego miejsca, żeby pętla i skrzyżowania nie przeskakiwały
  track(dt, p) { const w = this.way, { W, D } = w, lo = Math.max(0, w.i - 6), hi = Math.min(W.length - 2, w.i + 30); let bd = 1e9; for (let i = lo; i <= hi; i++) { const a = W[i], b = W[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1, u = cl(((p.x - a[0]) * dx + (p.z - a[1]) * dz) / l2), d = hyp(p.x - a[0] - dx * u, p.z - a[1] - dz * u); if (d < bd - .01) { bd = d; w.i = i; w.s = mix(D[i], D[i + 1], u); w.v = (p.vx * dx + p.vz * dz) / Math.sqrt(l2); } } w.off = bd; w.back = p.speed > 4 && w.v < -.5 * p.speed ? w.back + dt : 0; }
  guide(dt, p, on) {
    const q = this.goal, w = this.way, show = !!(on && w && w.q === q), M = this.trail, U = M.material.uniforms; this.vis += ((show ? 1 : 0) - this.vis) * Math.min(1, dt * (show ? 6 : 12)); M.visible = this.vis > .02; if (show) { this.track(dt, p); U.uS.value = w.s; } U.uA.value = this.vis; U.uC.value.setRGB(...COL.drop, THREE.LinearSRGBColorSpace);
    // walec: człowiek stoi w środku, z daleka walec jest większy; po odbiorze gaśnie
    const cp = this.cam && this.cam.pos ? this.cam.pos : [p.x, 1.5, p.z]; this.marks.forEach((m, i) => { const o = this.pp[i]; if (o) o.lit = (o.lit ?? 0) + ((o.done ? 0 : 1) - (o.lit ?? 0)) * Math.min(1, dt * (o.done ? 7 : 5)); m.visible = !!o && o.lit > .03; if (!m.visible) return;
      const d = hyp(o.x - cp[0], o.z - cp[2]), far = ss((d - 14) / 75), c = o.kind === 3 ? COL.drop : COL.pick, r = 1.875 * (1.45 + .9 * far) * (.75 + .25 * o.lit); m.position.set(o.x, o.y + .03, o.z); m.wall.scale.set(r, 12.5 + 10 * far, r); m.ring.scale.setScalar(r); for (const e of m.children) { e.material.uniforms.uC.value.setRGB(...c, THREE.LinearSRGBColorSpace); e.material.uniforms.uA.value = (o.kind === 3 && o !== q ? .45 : 1) * o.lit; } });
  }
  hud() { const q = this.goal, n = this.bags.length; return { go: !!q, drop: q && q.kind === 3, txt: !q ? 'Szukam zlecenia' : q.kind === 3 ? 'Dostarcz: ' + SHOP[q.item].n : 'Odbierz: ' + SHOP[q.kind].n, d: q ? Math.max(5, Math.round((this.way && this.way.q === q ? this.way.D[this.way.D.length - 1] - this.way.s : q.d) / 10) * 10) : 0, n, cap: CAP, done: this.done, cash: this.cash }; }
  // minimapa: trasa i ludzie; f zamienia metry na piksele mapy
  map(g, f, s, p) { if (this.way) { const { W, i } = this.way; g.strokeStyle = '#35e08a'; g.lineWidth = 7; g.lineJoin = g.lineCap = 'round'; g.beginPath(); g.moveTo(...f(p.x, p.z)); for (let k = i + 3; k < W.length; k += 3) g.lineTo(...f(...W[k])); g.lineTo(...f(...W[W.length - 1])); g.stroke(); }
    for (const q of this.pp) { if (q.done) continue; let [x, y] = f(q.x, q.z); const dx = x - s / 2, dy = y - s / 2, l = hyp(dx, dy), m = s * .43; if (l > m) { if (q !== this.goal) continue; x = s / 2 + dx / l * m; y = s / 2 + dy / l * m; } g.fillStyle = '#0d1114'; g.beginPath(); g.arc(x, y, q === this.goal ? 12 : 9, 0, 7); g.fill(); g.fillStyle = q.kind === 3 ? '#35e08a' : '#ffc72e'; g.beginPath(); g.arc(x, y, q === this.goal ? 9 : 6, 0, 7); g.fill(); } }
}
