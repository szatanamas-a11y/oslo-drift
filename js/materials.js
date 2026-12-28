// Materiały: fasady, nawierzchnie z odbiciem płaskim, woda, liście, niebo, lakier.
import { CYCLE } from './street.js';
import { PLAY } from './play.js';
import { LITE } from './lite.js';
import RD5 from './rd5.js';
import { packTexture } from './pack.js';
import * as THREE from 'three';
import { COMMON, NOISE, VERT_COMMON } from './glsl.js';

const ND = new Uint8Array(65536);
function noiseTexture() {
  const d = ND; let s = 1234567; for (let i = 0; i < d.length; i++) { s = (s * 48271) % 2147483647; d[i] = s >> 8 & 255; }
  const t = new THREE.DataTexture(d, 256, 256, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
export const G = {};                                   // wspólne uniformy (jedna instancja dla wszystkich)
for (const [k, v] of Object.entries({
  uSunDir: new THREE.Vector3(0, 1, 0), uSunCol: new THREE.Color(), uZen: new THREE.Color(), uHor: new THREE.Color(), uGlow: new THREE.Color(),
  uGnd: new THREE.Color(), uRim: new THREE.Color(), uTime: 0, uLamp: 1, uWet: 1, uCaus: 1, uLit: .4, uShNear: null, uShFar: null, uShNearM: new THREE.Matrix4(), uShFarM: new THREE.Matrix4(),
  uCity: null, uCityR: new THREE.Vector4(), uHeadP: new THREE.Vector3(), uHeadD: new THREE.Vector3(0, 0, 1), uHeadC: new THREE.Color(), uTailP: new THREE.Vector3(), uTailC: new THREE.Color(),
  uRefl: null, uReflM: new THREE.Matrix4(), uOpera: new THREE.Vector4(), uBrake: 0, uPit: new THREE.Vector4(), uNoise: noiseTexture(), uFb: fbmTexture(), uSkyT: null, uQ: 1, uPud: null,
})) G[k] = { value: v };

// Te same kałuże, które rysuje shader, policzone na procesorze: koło wie, kiedy wjeżdża w wodę.
// Gotowy szum fraktalny (4 oktawy, kafel 32 jednostki): jedno próbkowanie zamiast czterech. Tylko tam, gdzie wzór nie musi zgadzać się z fizyką.
function fbmTexture() {
  const N = 512, d = new Uint16Array(N * N), f = new Float32Array(N * N);
  for (let o = 0, per = 32, a = .5; o < 4; o++, per *= 2, a *= .5) { const lat = (i, j) => ND[((j % per + o * 61) & 255) * 256 + ((i % per + o * 37) & 255)] / 255; for (let y = 0; y < N; y++) { const v = y / N * per, j = v | 0; let g = v - j; g = g * g * (3 - 2 * g); for (let x = 0; x < N; x++) { const u = x / N * per, i = u | 0; let h = u - i; h = h * h * (3 - 2 * h); f[y * N + x] += a * ((lat(i, j) * (1 - h) + lat(i + 1, j) * h) * (1 - g) + (lat(i, j + 1) * (1 - h) + lat(i + 1, j + 1) * h) * g); } } }
  for (let i = 0; i < f.length; i++) d[i] = THREE.DataUtils.toHalfFloat(f[i]);
  const t = new THREE.DataTexture(d, N, N, THREE.RedFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
// Kolor nieba rozłożony na kwadrat (półkula ośmiościenna), liczony raz przy zmianie pory dnia
export function bakeSky() {
  const N = 64, d = new Uint16Array(N * N * 4), v = k => G[k].value, h = v('uHor'), z = v('uZen'), g = v('uGlow'), s = v('uSunDir'), H = Math.hypot(s.x, s.z) || 1, F = THREE.DataUtils.toHalfFloat;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = ((i + .5) / N - .5) / .4922, b = ((j + .5) / N - .5) / .4922; let x = (a + b) / 2, w = (a - b) / 2, y = Math.max(0, 1 - Math.abs(x) - Math.abs(w)); const l = Math.hypot(x, y, w) || 1; x /= l; y /= l; w /= l;
    const e = 1 - Math.exp(-y * 3.4), c = Math.max(0, x * s.x + y * s.y + w * s.z), q = Math.hypot(x, w) || 1, az = Math.max(0, (x * s.x + w * s.z) / q / H), k = c ** 5 * .32 + c ** 48 * .9 + Math.exp(-y * 7) * az * az * .5; ['r', 'g', 'b'].forEach((n, m) => { d[(j * N + i) * 4 + m] = F(h[n] + (z[n] - h[n]) * e + g[n] * k); }); d[(j * N + i) * 4 + 3] = F(1); }
  G.uSkyT.value?.dispose(); const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; G.uSkyT.value = t;
}
export const PUD = [.60, .655];
const tn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const q = (a, b) => ND[(b & 255) * 256 + (a & 255)] / 255; return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - g) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * g; };
export function puddleAt(x, z) { if (PLAY) return 0; let px = x * .16 + 7.3, py = z * .16 + 7.3, a = .5, s = 0; for (let i = 0; i < 4; i++) { s += a * tn(px, py); [px, py] = [1.6 * px - 1.2 * py, 1.2 * px + 1.6 * py]; a *= .5; } const t = Math.min(1, Math.max(0, (s - PUD[0]) / (PUD[1] - PUD[0]))); return t * t * (3 - 2 * t); }

// Każdy piksel sceny przechodzi kontrolę: nie-liczba, nieskończoność albo wartość ujemna (na układach Apple wychodzą z pow i normalize) dałaby przez poświatę czarny ekran.
// Sprawdzane są bity liczby, bo kompilator Metal potrafi usunąć zwykłe porównania z NaN.
const guard = f => { if (!f || !f.includes('oCol') || !/void main\s*\(\s*\)/.test(f)) return f; return f.replace(/void main\s*\(\s*\)/, 'void main_()') + `
  float fin1(float v){ return (floatBitsToUint(v)&0x7f800000u)==0x7f800000u?0.:v; }
  void main(){ main_(); oCol=vec4(clamp(vec3(fin1(oCol.r),fin1(oCol.g),fin1(oCol.b)),0.,900.),clamp(fin1(oCol.a),0.,1.)); }`; };
const mat = (o) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, ...o, defines: { ...o.defines, ...(LITE ? { LITE: 1 } : {}) }, fragmentShader: guard(o.fragmentShader), uniforms: { ...G, ...(o.uniforms || {}) } });
const OUT = 'layout(location=0) out vec4 oCol;\n';

export function cityMaterial(T, defines = {}) {
  return mat({ defines,
    uniforms: { pA: { value: T.plaster.a }, pB: { value: T.plaster.b }, bA: { value: T.brick.a }, bB: { value: T.brick.b }, tA: { value: T.tile.a }, tB: { value: T.tile.b } },
    vertexShader: VERT_COMMON + `in vec3 aCol; in vec4 aPar; in float aSty; out vec3 vW,vN,vC; out vec2 vUv; flat out vec4 vP; flat out float vS;
      void main(){
        #ifdef KIT
          float kk=smoothstep(80.,52.,distance(instanceMatrix[3].xyz,cameraPosition)); vec4 w=instanceMatrix*vec4(position.xy,position.z*kk,1.); if(kk<.02) w=vec4(0.,-50.,0.,1.); vC=aCol; if(aCol.g>.9) vC=instanceColor; // moduł wyrasta ze ściany, gdy się zbliżasz
        #else
          vec4 w=wpos(); vC=aCol;
        #endif
        vW=w.xyz; vN=wnrm(normal); vUv=uv; vP=aPar; vS=aSty; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: COMMON + OUT + `
      in vec3 vW,vN,vC; in vec2 vUv; flat in vec4 vP; flat in float vS; uniform sampler2D pA,pB,bA,bB,tA,tB; uniform float uLit;
      float sdB(vec2 p,vec2 b){ vec2 q=abs(p)-b; return length(max(q,0.))+min(max(q.x,q.y),0.); }
      vec3 room(vec2 p,vec2 h,vec3 d,float rnd,out float lampy){          // interior mapping: pokój za szybą
        float dep=3.2; vec3 id=1./(abs(d)+1e-4); vec2 t2=(h-p*sign(d.xy))*id.xy; float tz=dep*id.z; float t=min(tz,min(t2.x,t2.y));
        vec3 q=vec3(p,0.)+d*t; vec3 wc=mix(vec3(.75,.55,.36),vec3(.55,.6,.62),fract(rnd*7.3)); vec3 c=wc;
        if(t==t2.y) c=d.y>0.?vec3(.95,.9,.82):vec3(.32,.2,.12); else if(t==tz){ c=wc*.85; vec2 b=abs(q.xy-vec2((fract(rnd*31.)-.5)*h.x,.1)); c=mix(c,wc*(.12+.5*fract(rnd*41.)),step(max(b.x-.42,b.y-.32),0.)); c*=mix(1.,.35,step(q.y,-h.y*.45)*step(.4,fract(rnd*17.))); }
        lampy=1.3/(1.+1.4*dot(q-vec3(0.,h.y*.6,-1.5),q-vec3(0.,h.y*.6,-1.5))*.35); return c; }
      void main(){
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW);
        vec3 T=abs(N.y)>.98?vec3(1,0,0):normalize(vec3(N.z,0.,-N.x)),B=cross(N,T);
        int st=int(vS+.5); Surf s; s.alb=vC; s.n=N; s.emi=vec3(0.); s.rough=.8; s.metal=0.; s.ao=1.; s.spec=1.;
        vec2 dx=dFdx(vUv),dy=dFdy(vUv); vec3 tn=vec3(0,0,1);
        float px=length(vec2(length(dx),length(dy)))*.8+1e-4;
        if(st==13){ oCol=vec4(vC*vP.x*(1.5+uLamp*3.),1.); return; }
        if(st==12){ s.metal=vP.x; s.rough=vP.y; s.alb*=.8+.4*fbm(vUv*1.7+vW.xz*.3); }
        else if(st==10){ vec2 q=vUv/2.4; vec4 a=textureGrad(tA,q,dx/2.4,dy/2.4),b=textureGrad(tB,q,dx/2.4,dy/2.4); s.alb*=a.rgb; tn.xy=b.xy*2.-1.; s.rough=mix(b.z,b.z*.55,uWet); s.ao=b.w; }
        else if(st==11){ float f=fract(vUv.x/.62)-.5; float r=smoothstep(.06,.0,abs(f)); tn.x=(f>0.?1.:-1.)*r*.7*smoothstep(.3,.05,px); s.metal=.75; s.rough=.36+.2*fbm(vUv*vec2(3.,.6)); s.alb*=.7+.5*fbm(vUv*.7); s.ao=1.-.4*r; }
        else {
          bool br=st==1||st==9; float rep=br?1.9:5.; vec2 q=vUv/rep; vec4 a=br?textureGrad(bA,q,dx/rep,dy/rep):textureGrad(pA,q,dx/rep,dy/rep); vec4 b=br?textureGrad(bB,q,dx/rep,dy/rep):textureGrad(pB,q,dx/rep,dy/rep);
          s.alb=vC*a.rgb; tn.xy=(b.xy*2.-1.); s.rough=b.z; s.ao=b.w;
          // zacieki i brud przy ziemi
          
          #ifdef LITE
          float grime=textureLod(uFb,vec2(vUv.x*1.3,vUv.y*.16)/32.,2.).r;
          #else
          float grime=fbm(vec2(vUv.x*1.3,vUv.y*.16));
          #endif
          s.alb*=mix(1.,.62,smoothstep(.5,.85,grime))*mix(.6,1.,smoothstep(0.,1.6,vUv.y));
          s.ao*=mix(.55,1.,smoothstep(0.,1.1,vUv.y));
          if(st<8){
            float bw=vP.x,fh=vP.y,sd=vP.w; bool std=sd<4000.; float gf=std?(st==0?4.4:st==1?4.2:st==4?4.:4.4):fh;
            float fl=0.,fy=vUv.y,H=gf; if(vUv.y>=gf){ fl=1.+floor((vUv.y-gf)/fh); fy=mod(vUv.y-gf,fh); H=fh; }
            float cx=floor(vUv.x/bw),fx=vUv.x-(cx+.5)*bw; float rnd=h21(vec2(cx+sd*1.7,fl*3.1+sd));
            float hs=sin(floor(sd+.5)*91.17)*43758.5; bool shop=sd<2000.&&fl<.5&&(st==2||fract(hs)<.62);
            vec2 hw=vec2(.56,1.02); float cy=H*.5+.05; float trim=.16;
            if(st==1){ hw=vec2(.62,.9); trim=.09; } else if(st==4){ hw=vec2(bw*.41,.78); trim=.03; } else if(st==5){ hw=vec2(.66,1.3); trim=.2; }
            else if(st==2){ hw=vec2(bw*.5-.045,H*.5-.16); cy=H*.5; trim=0.; }
            else if(st==3){ float k=h21(vec2(cx,fl*.37+sd)); float k2=h21(vec2(cx+floor(fl*.5)*7.,sd)); hw=vec2(bw*.5*(k2<.42?.0:(.35+.62*k)),H*.5-.12); cy=H*.5; trim=0.; if(hw.x<bw*.2) hw.x=-1.; }
            if(shop){ hw=vec2(bw*.5-.13,1.42); cy=1.95; trim=.05; }
            if(sd>=4000.&&sd<5000.){ hw=vec2(.45,.55); cy=.85; trim=.1; }
            if(sd<4000.&&st==0&&bw<2.05) hw.x=.42;
            vec2 p=vec2(fx,fy-cy); float d=sdB(p,hw);
            float g=smoothstep(px,-px,d+.06); float fr=smoothstep(px,-px,d)-g;
            // szprosy
            if(st!=2&&st!=3){ float m=abs(p.x)-.028; if(!shop&&st!=4) m=min(m,abs(p.y-hw.y*.32)-.028); if(st==4) m=abs(p.x-hw.x*.3)-.03; float mm=smoothstep(px,-px,m)*g; g-=mm; fr+=mm; }
            #ifdef LITE
            float near=0.;
            #else
            float near=uQ<.5?0.:uQ<1.5?smoothstep(46.,28.,dist):smoothstep(95.,55.,dist); // wnętrza za szybą: niska wcale, średnia tylko z bliska
            #endif
            // opaska i nadproże
            float sur=(smoothstep(px,-px,d-trim)-smoothstep(px,-px,d))*step(.001,trim);
            float lint=0.; if(st==0||st==5){ lint=smoothstep(px,-px,sdB(p-vec2(0.,hw.y+.36),vec2(hw.x+.3,.09))); float sill=smoothstep(px,-px,sdB(p+vec2(0.,hw.y+.14),vec2(hw.x+.24,.07))); lint=shop?0.:max(lint,sill); }
            float tr=max(sur,lint); s.alb=mix(s.alb,min(vC*1.25+.07,vec3(.86))*(st==1?.75:1.),tr); 
            // cień rzucany przez gzymsy i wnęki
            if(!shop) s.ao*=1.-.55*exp(-max(d-trim,0.)*7.)*(1.-g)*(1.-tr)*near;
            if(st==0){ float ru=std&&fl<.5&&!shop?1.:0.; float jn=abs(fract(vUv.y/.55)-.5); float gr=smoothstep(.44,.5,jn)*ru*(1.-g)*(1.-fr); s.ao*=1.-.6*gr; tn.y+=gr*.5; }
            vec2 e=vec2(sign(p.x),sign(p.y))*vec2(step(abs(p.y)-hw.y,abs(p.x)-hw.x),step(abs(p.x)-hw.x,abs(p.y)-hw.y));
            tn.xy+=e*(smoothstep(.05,.0,abs(d-trim))*.55-smoothstep(.05,.0,abs(d))*.75)*near*smoothstep(.09,.02,px);
            // rama
            vec3 fc=st==2||st==3?vec3(.05,.052,.058):(fract(sd*.37)<.5?vec3(.62,.6,.56):vec3(.10,.13,.11)); if(shop) fc=mix(vec3(.05,.045,.04),vC*.25,.4);
            s.alb=mix(s.alb,fc,fr); s.rough=mix(s.rough,.45,fr); tn.xy*=1.-g;
            if(st==3||st==2){ s.rough=mix(.42,s.rough,.25); }
            // szkło
            if(g>.001){
              float lit=step(1.-uLit*(shop?2.6:1.),fract(rnd*13.7)); if(shop) lit=1.; vec3 lc=mix(vec3(1.,.62,.3),mix(vec3(1.,.84,.62),vec3(.75,.88,1.),step(.86,fract(rnd*5.1))),fract(rnd*3.7));
              if(st==2||st==3) lc=mix(lc,vec3(1.,.9,.74),.6);
              vec3 in_=vec3(0.); float gy=smoothstep(-hw.y,hw.y,p.y);
              if(near>0.){ vec3 vd=vec3(dot(-V,T),dot(-V,B),-abs(dot(V,N))); float lp; vec3 rc=room(vec2(fx,fy-H*.5),vec2(bw*.5,H*.5),vd,rnd,lp); in_=rc*lc*lp*lit; 
                float cur=smoothstep(hw.x*.55,hw.x*.98,abs(p.x)); if(!shop&&st!=2&&st!=3&&fract(rnd*23.)<.6) in_=mix(in_,lc*lit*.42*(.75+.25*sin(p.x*60.)),cur); }
              in_=mix(lc*lit*(.34+.3*gy),in_,near);
              float pw=(shop?2.6:1.15)*(.45+.9*fract(rnd*9.3)); in_*=pw*(.5+.8*uLamp);
              vec3 wob=vec3(0.); float w1=tnoise(vUv*.7+rnd*40.)-.5; 
              s.alb=mix(s.alb,vec3(.012,.016,.02),g); s.rough=mix(s.rough,.05,g); s.spec=mix(1.,1.6,g); s.ao=mix(s.ao,mix(.6,1.,smoothstep(0.,.3,-d)),g);
              tn.xy=mix(tn.xy,vec2(w1*.05+(fract(rnd*11.)-.5)*.02,(fract(rnd*19.)-.5)*.02),g);
              s.emi+=in_*g*mix(.35,1.,smoothstep(0.,.22,-d));
            }
            // neon w pasku nad witryną
            if(shop&&fy>3.42&&fy<4.1){ s.alb*=.35; s.rough=.5; }
          }
        }
        float fade=smoothstep(.14,.02,px*(st==12?0.:.35)); tn.xy*=fade; tn.z=sqrt(max(.05,1.-dot(tn.xy,tn.xy))); s.n=normalize(T*tn.x+B*tn.y+N*tn.z);
        // mokre poziome powierzchnie
        float wet=uWet*smoothstep(.5,.9,N.y); s.rough=mix(s.rough,.25,wet*.6); s.alb*=1.-.25*wet;
        vec3 c=shade(s,vW,N,V,vec3(0.),0.,0.);
        c=waterFx(c,s.alb,vW,N,1.);
        oCol=vec4(min(c,vec3(30.)),1.);
      }`,
  });
}

const REFL = `
uniform sampler2D uRefl; uniform mat4 uReflM;
vec3 planar(vec3 p,vec2 off,float r){ vec4 q=uReflM*vec4(p,1.); vec2 u=q.xy/q.w+off; float l=r*5.5; 
  vec3 c=textureLod(uRefl,u,l).rgb*.4; float st=.012+r*.11; c+=textureLod(uRefl,u+vec2(0.,st*.55),l+.4).rgb*.3+textureLod(uRefl,u-vec2(0.,st*.55),l+.4).rgb*.3; return c; }
`;
// postrzępiona krawędź krateru: ten sam wzór wycina jezdnię i układa siatkę pod nią
const PIT_E = 'float pitE(vec2 d){ vec2 u=d/max(length(d),1e-3); return 1.+.44*(tnoise(u*1.6+uPit.xz*.37+9.)-.5)+.24*(tnoise(u*5.5+uPit.zx*.21+3.)-.5); }';
// lej w ulicy: połamany asfalt na brzegu, skała z żyłami ognia, na dnie wrząca magma
export function pitMaterial() {
  return mat({ side: THREE.DoubleSide, uniforms: { uPt: { value: 0 }, uSp: { value: -1 } },
    vertexShader: COMMON + PIT_E + `uniform float uPt,uSp; in float aF; out vec3 vW; out float vF,vY,vR; void main(){ vec2 u=vec2(cos(position.x),sin(position.x)); float g=min(uPit.w/2.5,1.),r=uPit.w*pitE(u)*position.y,y=position.z;
      if(aF<.5){ float n=tnoise(u*4.3+vec2(y*1.9,uPit.x)),n2=tnoise(u*13.+vec2(y*4.1,3.)); if(y<-.1) r*=1.+(n-.5)*.26+(n2-.5)*.10; else y+=smoothstep(1.42,1.08,position.y)*(floor(n2*4.)/4.*.34+n*.10-.12)*step(position.y,1.3); }
      else { vec2 p=u*r; y+=(tnoise(p*1.4+uPt*.6)-.5)*.34+(tnoise(p*3.7-uPt*.9)-.5)*.14; if(uSp>=0.) y+=exp(-uSp*2.2)*.9*sin(length(p)*5.-uSp*13.)*exp(-length(p)*.5); }
      vF=aF; vY=y; vR=position.y; vW=vec3(uPit.x+u.x*r,uPit.y+y*(y<0.?g:g*g),uPit.z+u.y*r); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: COMMON + OUT + `uniform float uPt,uSp; in vec3 vW; in float vF,vY,vR; void main(){ vec3 N=normalize(cross(dFdx(vW),dFdy(vW))+1e-9),V=normalize(cameraPosition-vW); if(dot(N,V)<0.) N=-N; vec2 p=vW.xz-uPit.xz; vec3 c;
      if(vF>.5){ float w=fbm(p*1.5-uPt*.16),f=fbm(p*1.15+vec2(uPt*.13,-uPt*.09)+w*1.7),cr=smoothstep(.40,.60,f); c=mix(vec3(9.,2.5,.32),vec3(1.5,.16,.012),cr); c+=vec3(9.,4.2,.9)*smoothstep(.05,0.,abs(f-.41)); c*=1.+1.4*exp(-max(uSp,0.)*3.)*step(0.,uSp); }
      else { float a=atan(p.y,p.x),dp=clamp(-vY/3.6,0.,1.); vec2 q=vec2(cos(a)*3.+sin(a)*2.,vY*1.5+sin(a)*3.); float n=fbm(q*2.3),ly=smoothstep(-.10,-.16,vY); vec3 alb=mix(vec3(.050,.050,.053),mix(vec3(.105,.078,.058),vec3(.05,.032,.026),dp),ly)*(.55+.9*n);
        c=alb*(envDiff(N)*mix(1.,.12,smoothstep(0.,.25,dp))+uSunCol*max(dot(N,uSunDir),0.)*.25*(1.-ly)); c+=alb*vec3(1.,.27,.045)*(2.+30.*dp*dp)*max(.35+.65*-N.y+.4*dp,0.)*(.85+.15*sin(uTime*11.));
        float v=abs(fbm(q*1.25+n*.6)-.47); c+=vec3(7.,1.5,.16)*smoothstep(.030+.03*dp,0.,v)*ly*(.25+.9*dp)*(.75+.25*sin(uTime*4.+a*5.)); c+=vec3(3.4,.62,.06)*pow(dp,5.); }
      oCol=vec4(min(c,vec3(30.)),1.); }` });
}
const FIRE = { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
export function flameMaterial() { // języki ognia wzdłuż ścian leja
  return mat({ ...FIRE, uniforms: { uPt: { value: 0 } },
    vertexShader: COMMON + PIT_E + `uniform float uPt; in vec4 iS; out vec2 vU; out float vK,vA; void main(){ float a=iS.x*6.2832,g=min(uPit.w/2.5,1.); vec2 u=vec2(cos(a),sin(a)); float r=uPit.w*pitE(u)*mix(.45,.90,sqrt(iS.y)),h=mix(1.1,2.5,iS.z)*(.8+.3*sin(uPt*6.+iS.w*30.)); vec3 b=vec3(uPit.x+u.x*r,uPit.y+mix(-3.3,-1.3,iS.y*iS.y)*g,uPit.z+u.y*r),R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
      vU=position.xy; vK=iS.w; vA=g*g; vec3 w=b+R*position.x*(.42+.3*iS.w)*g+vec3(0.,(position.y*.5+.5)*h*g,0.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader: COMMON + OUT + `uniform float uPt; in vec2 vU; in float vK,vA; void main(){ float y=vU.y*.5+.5; vec2 q=vec2(vU.x*1.1+vK*17.,y*1.6-uPt*(1.9+vK)); float n=fbm(q*1.5),x=vU.x+(n-.5)*1.3*y; float d=1.-smoothstep(0.,(1.-y)*.85+.02,abs(x)+(n-.42)*.9*(.3+y)); d*=smoothstep(0.,.22,y)*smoothstep(1.,.55,y); if(d<.01) discard; oCol=vec4(mix(vec3(2.4,.30,.02),vec3(5.5,2.3,.42),d*d*(1.-y))*d*vA*.34,1.); }` });
}
export function emberMaterial() { // iskry unoszące się z dna, a po wpadnięciu ciała rozbryzg magmy
  return mat({ ...FIRE, uniforms: { uPt: { value: 0 }, uSp: { value: -1 } },
    vertexShader: COMMON + `uniform float uPt,uSp; in vec4 iS; out vec2 vU; out float vA; void main(){ float g=min(uPit.w/2.5,1.),a=iS.x*6.2832; vec3 c; float s; vec3 v;
      if(iS.w<.62){ float k=.22+.35*iS.y,t=fract(iS.z+uPt*k); float r=uPit.w*(.75*sqrt(iS.y)+.45*t*t); a+=t*2.2*(iS.z-.3); c=vec3(cos(a)*r,mix(-3.2,4.6,t)*g,sin(a)*r)+vec3(sin(uPt*3.+iS.y*40.),0.,cos(uPt*2.6+iS.z*40.))*.14*t; v=vec3(.1*sin(uPt*2.+a),1.,0.); s=(.008+.020*iS.z*iS.z); vA=sin(3.1416*t)*g; }
      else { float t=max(uSp,0.),z=.35+iS.y*2.1; vec3 v0=vec3(cos(a)*z,6.2+5.*iS.z,sin(a)*z); c=vec3(cos(a),0.,sin(a))*.5*iS.y+v0*t+vec3(0.,-3.5-4.9*t*t,0.); v=v0+vec3(0.,-9.8*t,0.); s=.035+.075*iS.y*iS.z; vA=step(0.,uSp)*step(-3.7,c.y)*smoothstep(2.,1.1,t)*1.6; if(vA<=0.) c.y=-60.; }
      vec3 w=uPit.xyz+c; vec4 p=viewMatrix*vec4(w,1.); vec2 d=(viewMatrix*vec4(v,0.)).xy; d/=max(length(d),1e-3); float st=iS.w<.62?2.4:1.7; p.xy+=(d*position.y*st+vec2(-d.y,d.x)*position.x)*s; vU=position.xy; gl_Position=projectionMatrix*p; }`,
    fragmentShader: OUT + `in vec2 vU; in float vA; void main(){ float d=max(1.-dot(vU,vU),0.); if(d*vA<.01) discard; oCol=vec4(mix(vec3(6.,1.1,.08),vec3(12.,6.5,1.8),d*d)*d*vA,1.); }` });
}
export function surfaceMaterial(T) {
  const u = {}; for (const [k, n] of [['a', 'asphalt'], ['p', 'paving'], ['c', 'cobble']]) { u[k + 'A'] = { value: T[n].a }; u[k + 'B'] = { value: T[n].b }; }
  return mat({
    uniforms: u, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: 0,
    vertexShader: VERT_COMMON + `in float aTyp; in vec3 aCol; out vec3 vW,vN,vC; flat out float vT;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vT=aTyp; vC=aCol; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: COMMON + REFL + OUT + `
      in vec3 vW,vN,vC; flat in float vT; uniform sampler2D aA,aB,pA,pB,cA,cB;
      #ifdef HOLE
      ${PIT_E}
      #endif
      uniform sampler2D uPud;
      #ifdef LITE
      #define TXD 34.
      #else
      #define TXD (uQ<1.5?44.:72.)
      #endif
      float lb; float fb(vec2 p,float k){ return textureLod(uFb,p/32.,max(lb+k,0.)).r; } // k = log2 skali wzoru
      void main(){
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW); int t=int(vT+.5); float dist=length(cameraPosition-vW);
        bool vert=abs(N.y)<.5; vec2 uv=vert?vec2(dot(vW.xz,vec2(N.z,-N.x)),vW.y):vW.xz; vec2 dx=dFdx(uv),dy=dFdy(uv); lb=.5*log2(max(dot(dx,dx),dot(dy,dy))+1e-9)+4.;
        vec4 a,b; vec2 q;
        Surf s; s.emi=vec3(0.); s.metal=0.; s.spec=1.; float hgt=.5,pudK=1.;
        #define TX(A,B,R) q=uv/R; a=textureGrad(A,q,dx/R,dy/R); b=dist<TXD?textureGrad(B,q,dx/R,dy/R):vec4(.5,.5,.72,.9);
        if(t==0||t==1||t==2||t==8){ TX(aA,aB,2.) }
        else if(t==3){ TX(cA,cB,1.9) }
        else if(t==4||t==9){ TX(pA,pB,3.) }
        else { TX(aA,aB,2.) }
        vec3 tn=vec3(b.xy*2.-1.,1.); s.alb=a.rgb*vC; s.rough=b.z; s.ao=b.w; hgt=a.a;
        float big=fb(vW.xz*.11,-3.2);
        if(t==0){ // łaty i ślady kół
          float pt=smoothstep(.56,.58,tnoise(floor(vW.xz*.18)+3.)); s.alb*=mix(1.,.72,pt)*(.75+.5*big); 
        #ifndef LITE
        if(uQ>.5&&dist<18.+13.*uQ){ float cr=abs(fb(vW.xz*.42+fb(vW.xz*1.7,.8)*.35,-1.3)-.5),ck=smoothstep(.007,.0,cr)*smoothstep(.45,.6,tnoise(vW.xz*.09+5.)); s.alb*=1.-.75*ck; s.ao*=1.-.5*ck; hgt-=ck*.6; }
        #endif
        }
        else if(t==1){ float wr=smoothstep(.35,.62,a.a+.35*fb(vW.xz*2.2,1.1)); s.alb=mix(s.alb,vec3(.62,.61,.57)*vC,wr*.9); s.rough*=.8; tn.xy*=.5; }
        else if(t==2){ s.alb=vec3(.52,.5,.48); s.metal=1.; s.rough=.22; tn.xy*=.1; s.ao=1.; pudK=0.; }
        else if(t==5){ s.alb=vec3(.42,.41,.40)*(.75+.4*a.a+.2*big); s.rough=.6; tn.xy*=.5; }
        else if(t==6){ float g=tnoise(vW.xz*19.),g2=fb(vW.xz*.6,-.7); s.alb=mix(vec3(.045,.085,.018),vec3(.13,.15,.035),g*.6+g2*.5); s.rough=.95; tn.xy=(vec2(tnoise(vW.xz*31.),tnoise(vW.zx*29.+9.))-.5)*1.1; s.ao=.55+.45*g; pudK=.0; s.spec=.5; }
        else if(t==7){ // biały marmur z Carrary: płyty i żyłki
          vec2 c=uv*vec2(.42,.62); c.x+=.37*floor(c.y); vec2 f=abs(fract(c)-.5); float j=smoothstep(.494,.5,max(f.x,f.y)); float id=h21(floor(c));
          float ve=abs(fb(uv*.8+fb(uv*2.,1.)*1.6,-.3)-.5); s.alb=mix(vec3(.80,.79,.76),vec3(.56,.57,.58),smoothstep(.05,.0,ve)*.7)*(.86+.2*id); s.alb*=1.-.5*j; s.rough=.46+.2*id; tn.xy=vec2(id-.5,fract(id*7.)-.5)*.05+(b.xy*2.-1.)*.2; s.ao=1.-.5*j; pudK=.45; }
        else if(t==8){ s.alb=vec3(.42,.39,.27)*(.5+.6*a.a+.4*big); s.rough=.9; pudK=0.; }
        else if(t==9){ s.alb*=.8; tn.xy*=1.6; pudK=0.; s.alb=mix(s.alb,vec3(.02,.035,.018),smoothstep(-.2,-1.3,vW.y+.25*big)); }
        float fd=smoothstep(110.,20.,dist); tn.xy*=fd;
        // kałuże: woda zbiera się w zagłębieniach, normalna się wygładza, szorstkość spada
        float pk=pudK*step(.5,N.y),wetK=uWet*pk; 
        #ifdef LITE
        float low=pk>0.?textureLod(uPud,(vW.xz-uCityR.xy)*uCityR.zw,0.).r:0.; // te same kałuże, wypalone raz przy starcie
        #else
        float low=pk>0.?(uQ<1.5?textureLod(uPud,(vW.xz-uCityR.xy)*uCityR.zw,0.).r:fbm(vW.xz*.16+7.3)):0.;
        #endif
        // ten sam wzór liczy fizyka (puddleAt), więc zostaje dokładny
        float pud=smoothstep(${PUD[0]},${PUD[1]},low+(.5-hgt)*.16)*pk; float damp_=max(wetK*smoothstep(.25,.6,low+.15),smoothstep(${(PUD[0]-.09).toFixed(3)},${PUD[0]},low)*pk*.9);
        s.alb*=mix(1.,.55,damp_); s.rough=mix(s.rough,s.rough*.52,damp_);
        s.alb=mix(s.alb,s.alb*.55,pud); s.rough=mix(s.rough,.045,pud); s.ao=mix(s.ao,1.,pud*.8);
        if(pud>0.){ vec2 rip=(vec2(tnoise(vW.xz*2.1+uTime*.7),tnoise(vW.zx*2.3-uTime*.6))-.5)*.012+(vec2(tnoise(vW.xz*.7+3.),tnoise(vW.zx*.8))-.5)*.012; tn.xy=mix(tn.xy,rip,pud); }
        if(t==2) pud=0.;
        tn=normalize(tn); vec3 T=vert?normalize(vec3(N.z,0.,-N.x)):vec3(1,0,0),B=vert?vec3(0,1,0):vec3(0,0,1); s.n=normalize(T*tn.x+B*tn.y+N*tn.z);
        float k=max(wetK,max(pud,damp_*.6)*pk)*smoothstep(.7,.25,s.rough); if(vW.y>.5||t==2) k=0.; if(t==2) k=uWet*.8;
        vec3 rf=vec3(0.); 
        #ifdef LITE
        k=0.;
        #endif
        if(k>0.) rf=min(planar(vW,tn.xy*vec2(.09,.16)*mix(1.,.35,pud),max(s.rough-.03,0.)*mix(1.,.6,pud)),vec3(14.));
        vec3 c=shade(s,vW,N,V,rf,k,0.);
        c=waterFx(c,s.alb,vW,N,1.);
        #ifdef HOLE
        if(uPit.w>.01&&abs(vW.y-uPit.y)<.6){ vec2 pd=vW.xz-uPit.xz; float pq=length(pd)/(uPit.w*pitE(pd)); if(pq<1.) discard; float n1=abs(fbm(vW.xz*.55+fbm(vW.xz*1.3)*.9)-.47),n2=abs(fbm(vW.xz*1.25+7.)-.47),near=smoothstep(3.1,1.,pq); c*=mix(.42,1.,smoothstep(1.,1.8,pq)); float ck=smoothstep(.034*near,0.,n1)+.6*smoothstep(.02*near,0.,n2)*smoothstep(2.2,1.,pq); c+=vec3(5.2,1.05,.13)*ck*near*(.7+.3*sin(uTime*5.+vW.x*3.+vW.z*2.)); }
        #endif
        oCol=vec4(min(c,vec3(30.)),1.);
      }`,
  });
}

export function waterMaterial() {
  return mat({
    transparent: true, depthWrite: true,
    vertexShader: `in float aD; out vec3 vW; out float vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vD=aD; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: COMMON + REFL + OUT + `
      in vec3 vW; in float vD; uniform vec4 uOpera;
      float wv(vec2 p){ float t=uTime; return vnoise(p*.32+vec2(t*.22,t*.13))*1.5+vnoise(p*.83-vec2(t*.3,-t*.26))*.62+vnoise(p*2.3+vec2(-t*.7,t*.5))*.2; }
      void main(){
        vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW); float e=.12+dist*.004;
        float h0=wv(vW.xz),hx=wv(vW.xz+vec2(e,0.)),hz=wv(vW.xz+vec2(0.,e)); float amp=.26/(1.+dist*.006);
        vec3 n=normalize(vec3(-(hx-h0)/e*amp,1.,-(hz-h0)/e*amp));
        vec2 r=vW.xz-uOpera.xy; vec2 lc=vec2(dot(r,uOpera.zw),dot(r,vec2(-uOpera.w,uOpera.z)));
        float d=min(vD*vD*.016+vD*.07+.22,99.); if(abs(lc.x)<46.&&lc.y>90.&&lc.y<111.) d=max((lc.y-99.4)*.27,0.);
        float nv=max(dot(n,V),.02); float F=.02+.98*pow(1.-nv,5.);
        // odbicie: płaszczyzna lustra jest 1.1 m niżej, więc przesuwamy obraz pozorny
        vec3 vp=vW-V*26.; vec3 O=vec3(vp.x,-2.2-vp.y,vp.z); vec4 q=uReflM*vec4(O,1.); vec2 u=q.xy/q.w+n.xz*vec2(.35,.5)*.32;
        vec2 ed=smoothstep(vec2(0.),vec2(.05),u)*smoothstep(vec2(1.),vec2(.95),u);
        vec3 R=reflect(-V,n); R.y=abs(R.y); vec3 sky=envSpec(R,.12,1.); 
        #ifdef LITE
        vec3 rf=sky;
        #else
        vec3 rf=mix(sky,textureLod(uRefl,clamp(u,0.,1.),.8+min(dist*.01,2.)).rgb,ed.x*ed.y);
        #endif
       
        float sh=sunShadow(vW,vec3(0,1,0)); vec3 H=normalize(V+uSunDir); float g=min(ggx(max(dot(n,H),0.),.012+dist*.00004)*.25,22.);
        vec3 deep=vec3(.006,.03,.038)*(envDiff(vec3(0,1,0))*2.2+uSunCol*.10*sh); vec3 sss=vec3(.01,.09,.075)*max(h0-1.05,0.)*(uHor+uSunCol*.12*sh);
        float alpha=1.-exp(-d*.62); float foam=smoothstep(.22,.0,d-.12*vnoise(vW.xz*3.+uTime))*step(lc.y,111.)*step(90.,lc.y);
        vec4 cm=cityMap(vW,vec3(0,1,0));
        vec3 c=(deep+sss)*alpha+rf*F+uSunCol*F*g*sh*(.6+.4*h0); c+=foam*(envDiff(vec3(0,1,0))+uSunCol*.2*sh)*.55; c+=cm.rgb*uLamp*.02;
        float A=clamp(alpha+F+foam*.6,0.,1.); oCol=vec4(min(c,vec3(30.)),A);
      }`,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
}

export function leafMaterial(tex) {
  return mat({
    side: THREE.DoubleSide, uniforms: { tL: { value: tex } },
    vertexShader: VERT_COMMON + `in float aR; uniform float uTime; out vec3 vW,vN; out vec2 vUv; out float vR,vI;
      void main(){ vec4 w=wpos(); 
        #ifdef USE_INSTANCING
          vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071);
        #else
          vI=0.;
        #endif
        w.xz+=sin(uTime*1.7+w.x*.7+w.y*2.+aR*6.)*.035*(w.y*.2); vW=w.xyz; vN=wnrm(normal); vUv=uv; vR=aR; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: COMMON + OUT + `in vec3 vW,vN; in vec2 vUv; in float vR,vI; uniform sampler2D tL;
      void main(){ vec4 t=texture(tL,vUv); if(t.a<.42) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
        Surf s; vec3 au=mix(vec3(.55,.30,.045),vec3(.62,.42,.07),vR); vec3 gr=mix(vec3(.10,.16,.03),vec3(.2,.24,.05),vR); s.alb=mix(gr,au,smoothstep(.25,.75,vI+.25*(vR-.5)))*(.35+.75*t.r)*(.55+.45*smoothstep(-.9,.6,N.y)); s.n=N; s.rough=.75; s.metal=0.; s.ao=.55+.45*vR; s.spec=.6; s.emi=vec3(0.);
        vec3 c=shade(s,vW,vec3(0,1,0),V,vec3(0.),0.,.25); float bk=pow(max(dot(-V,uSunDir),0.),3.); c+=s.alb*uSunCol*(.10+bk*.5)*sunShadow(vW,vec3(0,1,0));
        oCol=vec4(c,1.); }`,
  });
}
// korona drzewa z daleka: bake zapisuje jasność liści i normalne z danej strony, impostor odtwarza z nich to samo światło
export const leafBake = tex => mat({ side: THREE.DoubleSide, uniforms: { tL: { value: tex } }, vertexShader: 'in float aR; out vec2 vUv; out vec3 vN; out float vR; void main(){ vUv=uv; vR=aR; vN=(viewMatrix*vec4(normal,0.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: OUT + 'in vec2 vUv; in vec3 vN; in float vR; uniform sampler2D tL; void main(){ vec4 t=texture(tL,vUv); if(t.a<.42) discard; vec3 n=normalize(vN); oCol=vec4(t.r*(.55+.45*vR),n.xy*.5+.5,1.); }' });
export function leafImpostor() {
  return mat({ side: THREE.DoubleSide, uniforms: { tI: { value: null } },
    vertexShader: `out vec3 vW; out vec2 vUv; flat out vec3 vRt; flat out float vI; void main(){ vec3 c=instanceMatrix[3].xyz; vec2 d=normalize(cameraPosition.xz-c.xz); vec3 rt=vec3(d.y,0.,-d.x); float sx=length(instanceMatrix[0].xyz),sy=length(instanceMatrix[1].xyz); vRt=rt; vW=c+rt*position.x*sx+vec3(0.,position.y*sy,0.); vI=fract(c.x*.137+c.z*.071);
      float ry=atan(-instanceMatrix[0].z,instanceMatrix[0].x),a=atan(d.x,d.y)-ry,v=mod(floor(a/.7853982+.5),8.); vUv=vec2((v+uv.x)/8.,uv.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: COMMON + OUT + `in vec3 vW; in vec2 vUv; flat in vec3 vRt; flat in float vI; uniform sampler2D tI;
      void main(){ vec4 t=texture(tI,vUv,-.5); if(t.a<.36) discard; vec2 xy=(t.gb-.5)*2.; vec3 F=cross(vRt,vec3(0,1,0)),V=normalize(cameraPosition-vW),N=normalize(vRt*xy.x+vec3(0,1,0)*xy.y+F*sqrt(max(1.-dot(xy,xy),.02)));
        Surf s; float vR=.8; vec3 au=mix(vec3(.55,.30,.045),vec3(.62,.42,.07),vR),gr=mix(vec3(.10,.16,.03),vec3(.2,.24,.05),vR); s.alb=mix(gr,au,smoothstep(.25,.75,vI+.25*(vR-.5)))*(.35+.80*t.r)*(.55+.45*smoothstep(-.9,.6,N.y)); s.n=N; s.rough=.75; s.metal=0.; s.ao=.55+.45*vR; s.spec=.6; s.emi=vec3(0.);
        vec3 c=shade(s,vW,vec3(0,1,0),V,vec3(0.),0.,.25); float bk=pow(max(dot(-V,uSunDir),0.),3.); c+=s.alb*uSunCol*(.10+bk*.5)*sunShadow(vW,vec3(0,1,0)); oCol=vec4(c,1.); }` });
}
export function leafDepth(tex) {
  return mat({ side: THREE.DoubleSide, uniforms: { tL: { value: tex } }, vertexShader: VERT_COMMON + 'out vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*viewMatrix*wpos(); }', fragmentShader: OUT + 'in vec2 vUv; uniform sampler2D tL; void main(){ if(texture(tL,vUv).a<.42) discard; oCol=vec4(1.); }' });
}
export const depthMaterial = (defines = {}, uB, uWind) => mat({ defines, uniforms: { ...(uB ? { uB } : {}), ...(uWind ? { uWind } : {}) }, side: THREE.DoubleSide, vertexShader: VERT_COMMON + `void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }`, fragmentShader: OUT + 'void main(){ oCol=vec4(1.); }' });

export function skyMaterial() {
  return mat({
    side: THREE.BackSide, depthWrite: false, vertexShader: `out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,
    fragmentShader: COMMON + OUT + `in vec3 vD; uniform vec4 uCloud;
      void main(){ vec3 d=normalize(vD); vec3 c=skyGrad(d); float s=max(dot(d,uSunDir),0.);
        if(d.y>.01){ vec2 p=d.xz/(d.y+.12)*1.15; float t=uTime*.006; float n=fbm(p*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float cl=smoothstep(uCloud.x,uCloud.x+.32,n)*smoothstep(.01,.16,d.y);
          float n2=fbm((p+normalize(uSunDir.xz)*.22)*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float lit=clamp(.5+(n-n2)*3.2,0.,1.);
          vec3 cc=mix(uZen*.55+uHor*.28,uGlow*1.05+uHor*.6,lit*(.35+.65*pow(s,1.5))); cc+=uGlow*pow(s,14.)*(1.-cl)*.9; c=mix(c,cc,cl*uCloud.y);
        }
        c+=uSunCol*smoothstep(.99955,.99985,dot(d,uSunDir))*uCloud.z*1.6;
        oCol=vec4(min(c,vec3(40.)),1.); }`, uniforms: { uCloud: G.uCloud || (G.uCloud = { value: new THREE.Vector4(.42, .8, 1, 0) }) },
  });
}
// plac do testów: jednolita szarość, cień motocykla i cienka siatka co 5 m, żeby było czuć prędkość
const GREY = 'const vec3 GREY=vec3(.30);';
export const playSky = () => mat({ side: THREE.BackSide, depthWrite: false, vertexShader: 'void main(){ vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }', fragmentShader: OUT + GREY + 'void main(){ oCol=vec4(GREY,1.); }' });
export const playFloor = () => mat({ vertexShader: VERT_COMMON + 'out vec3 vW; void main(){ vec4 w=wpos(); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
  fragmentShader: COMMON + OUT + GREY + PIT_E + `in vec3 vW;
    float grid(vec2 p,float s,float w){ vec2 q=p/s,f=fwidth(q),h=max(vec2(w/s),f),a=smoothstep(h+f*.5,h-f*.5,abs(fract(q-.5)-.5)*2.)*min(vec2(w/s)/h,1.); return max(a.x,a.y); }
    void main(){ if(uPit.w>.01){ vec2 d=vW.xz-uPit.xz; if(length(d)<uPit.w*pitE(d)) discard; }
      float z=distance(vW,cameraPosition),sh=sunShadow(vW,vec3(0.,1.,0.)); vec3 c=GREY*mix(.34,1.,mix(1.,sh,smoothstep(60.,30.,z)));
      float g=max(grid(vW.xz,5.,.05)*.22,grid(vW.xz,25.,.05)*.34)*smoothstep(260.,20.,z); c*=1.-g; oCol=vec4(c,1.); }` });
export function hillMaterial() {
  return mat({
    vertexShader: `in vec3 aCol; out vec3 vW,vN,vC; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vC=aCol; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: COMMON + OUT + `in vec3 vW,vN,vC; void main(){ vec3 N=normalize(vN+ (vec3(tnoise(vW.xz*.09),.5,tnoise(vW.zx*.11))-.5)*1.1); float n=fbm(vW.xz*.05); vec3 al=vC*(.5+n);
      vec3 c=al*(envDiff(N)+uSunCol/PI*max(dot(N,uSunDir),0.)); vec2 g=floor(vW.xz/14.); float li=step(.975,h21(g))*step(vW.y,120.)*step(length(fract(vW.xz/14.)-.5),.28); c+=li*vec3(1.,.6,.3)*uLamp*1.6*step(.12,vC.g+.1); oCol=vec4(c,1.); }`,
  });
}
export function signMaterial(tex) {
  return mat({
    uniforms: { tS: { value: tex } }, vertexShader: `in float aK; out vec2 vUv; out float vK; void main(){ vUv=uv; vK=aK; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: OUT + `in vec2 vUv; in float vK; uniform sampler2D tS; uniform float uLamp; void main(){ vec3 t=texture(tS,vUv).rgb; vec3 g=textureLod(tS,vUv,4.).rgb; oCol=vec4(t*t*(1.6+4.2*uLamp)*vK+g*.25*uLamp+vec3(.012),1.); }`,
  });
}
// Soczewki sygnalizacji: fazę liczy wierzchołek, więc wszystkie skrzyżowania miasta to jedno wywołanie rysowania.
export function signalMaterial() {
  return mat({ uniforms: { uClock: { value: 0 } }, vertexShader: VERT_COMMON + `in vec3 aSig; uniform float uClock; out vec3 vC; void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); float u=mod(uClock+aSig.x+aSig.y*${(CYCLE / 2).toFixed(1)},${CYCLE.toFixed(1)}); int k=int(aSig.z+.5); bool g=u<7.,am=(u>=7.&&u<9.)||u>=${(CYCLE - 1.2).toFixed(1)},r=u>=9.; bool on=k==0?r:k==1?am:g; vC=(k==0?vec3(1.,.035,.015):k==1?vec3(1.,.42,.02):vec3(.03,1.,.42))*(on?7.:.03); }`,
    fragmentShader: OUT + 'in vec3 vC; void main(){ oCol=vec4(vC,1.); }' });
}

export function bulbMaterial() {
  return mat({ vertexShader: VERT_COMMON + 'void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }', fragmentShader: OUT + 'uniform float uLamp; void main(){ oCol=vec4(vec3(1.,.72,.42)*(.4+uLamp*15.),1.); }' });
}

// Lakier / metal / guma / tkanina: motocykl, kierowca, auta, tramwaje
// Napis i godło na kombinezonie: góra tekstury to napis, lewy dolny róg to godło (godło jest odwrócone, bo czubek ma iść w dół).
function suitLogo() {
  if (typeof document === 'undefined') return null; const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 512); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 34; g.lineJoin = 'round'; g.lineCap = 'butt';
  const L = { D: [[[0, 0], [70, 0], [100, 30], [100, 130], [70, 160], [0, 160], [0, 48]]], A: [[[0, 160], [0, 40], [32, 0], [100, 0], [100, 160]], [[0, 98], [100, 98]]], I: [[[0, 0], [0, 160]]], N: [[[0, 160], [0, 0], [68, 0], [100, 34], [100, 160]]], E: [[[104, 0], [24, 0], [0, 24], [0, 136], [24, 160], [104, 160]], [[0, 80], [92, 80]]], S: [[[104, 0], [24, 0], [0, 22], [0, 58], [22, 80], [78, 80], [100, 102], [100, 138], [76, 160], [-4, 160]]] };
  let x = 40; g.setTransform(1, 0, -.10, 1, 24, 48); for (const ch of 'DAINESE') { for (const l of L[ch]) { g.beginPath(); l.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](x + q[0], q[1])); g.stroke(); } x += ch === 'I' ? 44 : 146; }
  g.setTransform(1, 0, 0, 1, 0, 256); g.beginPath(); g.moveTo(10, 34); g.quadraticCurveTo(128, 78, 246, 34); g.quadraticCurveTo(206, 150, 128, 236); g.quadraticCurveTo(50, 150, 10, 34); g.fill();
  g.fillStyle = '#000'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(128 + s * 74, 74); g.quadraticCurveTo(128 + s * 40, 92, 128 + s * 12, 92); g.lineTo(128 + s * 12, 190); g.quadraticCurveTo(128 + s * 22, 132, 128 + s * 74, 74); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
// napisy na strojach kierowczyni: RACING, OSLO DRIFT i odręczne „Oslo” z podkreśleniem
export function lookLogo() {
  if (typeof document === 'undefined') return null; const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); g.fillStyle = g.strokeStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const put = (s, y, w) => { g.save(); g.font = "italic 900 230px 'Arial Black', Arial, Helvetica, sans-serif"; g.translate(512, y); g.scale(w / g.measureText(s).width, 1); g.fillText(s, 0, 8); g.restore(); }; put('RACING', 128, 960); put('OSLO DRIFT', 384, 980);
  g.lineCap = g.lineJoin = 'round'; g.lineWidth = 46; const P = (...q) => { g.beginPath(); g.moveTo(q[0], q[1]); for (let i = 2; i < q.length; i += 6) g.bezierCurveTo(...q.slice(i, i + 6)); g.stroke(); };
  g.setTransform(1, -.10, 0, 1, 0, 60); P(300, 560, 150, 540, 70, 690, 110, 790, 150, 880, 300, 850, 345, 730, 380, 620, 320, 540, 240, 580, 250, 660, 370, 680, 450, 640);
  P(420, 830, 500, 800, 540, 720, 545, 655, 560, 720, 640, 760, 590, 815, 560, 845, 500, 840, 480, 815); P(590, 815, 700, 760, 790, 620, 770, 545, 745, 500, 690, 640, 690, 740, 690, 820, 730, 840, 780, 800);
  P(860, 670, 780, 660, 760, 780, 810, 820, 870, 850, 930, 760, 890, 690, 870, 650, 850, 680, 900, 710, 930, 725, 960, 715, 985, 695); g.setTransform(1, -.10, 0, 1, 0, 60); g.beginPath(); g.moveTo(960, 880); g.quadraticCurveTo(560, 880, 170, 960); g.quadraticCurveTo(230, 985, 215, 1030); g.quadraticCurveTo(560, 930, 960, 880); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
export function paintMaterial(defines = {}) {
  return mat({ defines,
    vertexShader: VERT_COMMON + `
      #ifdef PHOTO
      out float vH;
      #endif
in vec3 aCol; in vec4 aMat; in float aAO; out vec3 vW,vN,vC,vL; out float vA; flat out vec4 vM; out vec2 vUv;
      #ifdef PHOTO
      in vec4 aT,aTm; out vec4 vT,vTm;
      #endif
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vC=aCol; vM=aMat; vA=aAO; vL=position; vUv=uv;
        #ifdef PHOTO
          vM=vec4(0.,.5,0.,20.); vA=1.; vC=vec3(.5); vT=aT; vTm=aTm;
          vH=dot(step(vec4(12.5),aBi),aBw);
        #elif defined(SKIN)
          vL=aRest;
        #endif
        #ifdef USE_INSTANCING_COLOR
          if(int(aMat.w+.5)==4) vC=instanceColor;
        #endif
        gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: COMMON + OUT + `in vec3 vW,vN,vC,vL; in float vA; flat in vec4 vM; in vec2 vUv; uniform float uBrake; uniform float uKick; uniform float uPh; uniform sampler2D tLogo; uniform float uFit;
      #ifdef PHOTO
      in float vH; // kucyk
      in vec4 vT,vTm; uniform sampler2D tPh;
      #endif
      #ifdef RIDER
      // fałdy naciągniętego lakieru: skupione w zgięciach, biegną w poprzek kończyny lub promieniście od pachy i pachwiny
      float rdg(float v){ float r=1.-abs(2.*fract(v)-1.); return r*r*(3.-2.*r); }
      float foldH(vec3 p,int pt,float o){ float y=p.y,X=abs(p.x),F=step(0.,p.z); vec2 d=normalize(vec2(pt<2?p.x:p.x*o,p.z)+1e-5); float n=tnoise(p.xy*8.+p.z*vec2(6.,5.)+float(pt)*3.7),b=smoothstep(.30,.62,tnoise(vec2(d.x*1.7+y*11.,d.y*1.7-y*7.)+float(pt)*5.3)),h=0.;
        if(pt==0){ h=rdg((y+d.x*.004+n*.040)/.021)*smoothstep(.115,.02,y)*b; vec2 q=vec2(X-.165,y-.345); h+=rdg((atan(q.y,-q.x)*.085+n*.03)/.024)*smoothstep(.135,.05,length(q))*smoothstep(.02,.05,length(q))*b; }
        else if(pt==1){ h=rdg((y+n*.040)/.021)*smoothstep(.05,.10,y)*b; h+=rdg((y-X*.62+n*.030)/.019)*smoothstep(.055,.0,abs(y-X*.55+.035))*F*b; }
        else if(pt==2) h=rdg((y+d.y*.012+n*.030)/.017)*smoothstep(.16,.255,y)*b;
        else if(pt==3) h=rdg((y-d.y*.012+n*.030)/.016)*max(smoothstep(.095,.01,y),.8*smoothstep(.17,.23,y))*b;
        else if(pt==4) h=rdg((y+d.y*.016+n*.036)/.021)*max(smoothstep(.36,.43,y)*(.45+.55*max(-d.y,0.)),smoothstep(.085,.01,y)*max(d.y,0.))*b;
        else h=rdg((y-d.y*.014+n*.030)/.018)*max(smoothstep(.065,.01,y)*(.3+.7*max(-d.y,0.)),.8*smoothstep(.215,.27,y))*b;
        return h*.0030; }
      #endif

      void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vW); if(!gl_FrontFacing) N=-N; int k=int(vM.w+.5); 
      #ifdef GHOST
        float gE=0.; if(uPh>.001){ float gn=tnoise(vL.xy*8.+vL.z*6.)*.62+tnoise(vL.yz*27.+vL.x*19.)*.38,gt=uPh*1.12-.06; if(gn<gt) discard; gE=smoothstep(.11,0.,gn-gt)*min(1.,uPh*6.); }
      #endif
        if(k==11){ oCol=vec4(vec3(.0005),1.); return; } // 11: wnętrze kaptura żniwiarza, czysta czerń
        Surf s; s.alb=vC; s.metal=vM.x; s.rough=vM.y; s.emi=vC*vM.z; s.ao=vA; s.spec=1.; vec3 gn=N; float kick=uKick;
        float dist=length(cameraPosition-vW); float near=smoothstep(16.,5.,dist);
        if(k==1){ // klocki bieżnika Pirelli Scorpion Rally: normalna z pochodnych wysokości
          vec2 q=vUv; float side=step(.5,abs(q.y)); vec2 c=vec2(q.x*30.+floor(q.y*2.5+.5)*.5,q.y*2.5+.5); vec2 f=abs(fract(c)-.5); float w=max(fwidth(c.x),fwidth(c.y));
          float hh=smoothstep(.47,.36-w,max(f.x,f.y)); hh=mix(hh,.75,smoothstep(.25,.6,w)); s.alb=mix(vec3(.004),vec3(.022,.022,.024),hh); s.ao*=.3+.7*hh; s.rough=mix(.95,.62,uWet*.5);
          vec3 dpx=dFdx(vW),dpy=dFdy(vW); float hx=dFdx(hh)*.004,hy=dFdy(hh)*.004; vec3 r1=cross(dpy,N),r2=cross(N,dpx); float dt=dot(dpx,r1); N=normalize(abs(dt)*N-sign(dt)*(hx*r1+hy*r2)*near); }
        else if(k==2){ // tkanina: splot
          vec3 q=vL*620.; float fw=max(fwidth(q.x)+fwidth(q.z),fwidth(q.y)); float w=sin(q.x+q.z)*sin(q.y+q.z*.5)*smoothstep(1.6,.5,fw); vec2 fq=vec2(vL.y*13.+tnoise(vL.xz*11.)*2.,(vL.x+vL.z)*6.); float fo=fbm(fq); s.alb*=.72+.25*w+.55*fo; float e=.09; vec2 g=vec2(fbm(fq+vec2(e,0.))-fo,fbm(fq+vec2(0.,e))-fo)/e; N=normalize(N-vec3(g.y*.10,g.x*.15,g.y*.10)*near); s.ao*=.7+.6*fo; s.spec=.6; }
        else if(k==7){ // skóra i kordura: drobne ziarno, bez dużych plam
          vec3 q=vL*340.; float fw=max(fwidth(q.x)+fwidth(q.z),fwidth(q.y)),g=smoothstep(1.4,.4,fw); vec3 b=vec3(tnoise(q.yz),tnoise(q.xz),tnoise(q.xy))-.5; N=normalize(N+b*.16*g*near); float m=tnoise(vL.xy*9.+vL.z*7.); s.alb*=.86+.28*m; s.rough*=.88+.24*m; s.spec=.9; }
        else if(k==9){ // włosy: pasma wzdłuż, połysk rozciągnięty w poprzek
          float fw=fwidth(vUv.x)*60.,g=smoothstep(1.5,.3,fw),a=tnoise(vec2(vUv.x*60.,vUv.y*1.6)),b=tnoise(vec2(vUv.x*17.+3.,vUv.y*1.1+7.)); s.alb*=.55+.6*b+.5*(a-.5)*g; s.rough=.46+.12*a; s.ao*=.55+.45*b; s.spec=.7; vec3 r1=normalize(cross(N,normalize(dFdx(vW)+1e-9))); N=normalize(N+cross(N,r1)*(b-.5)*.7+r1*(a-.5)*.5*g*near); }
        #ifdef RIDER
        else if(k==8&&uFit>.5&&uFit<1.5){ // czarny skórzany komplet: kurtka z zamkami, dopasowane spodnie, wysokie sznurowane buty
          int pt=int(vM.x+.5); float o=vM.z>0.?1.:-1.; vec3 p=vL; s.metal=0.; s.emi=vec3(0.); s.spec=1.1; float X=abs(p.x),y=p.y,aa=max(fwidth(y),max(fwidth(p.x),fwidth(p.z)))*.75+1e-5,seam=0.,zip=0.,cr=0.,met=0.,h=0.; vec2 d=normalize(vec2(p.x*o,p.z)+1e-5); float an=atan(d.y,d.x),m=tnoise(vL.xy*9.+vL.z*7.);
          #define SEAM(v,w) (1.-smoothstep((w),(w)+aa,abs(v)))
          #define SG(q,a,b) length((q)-(a)-((b)-(a))*clamp(dot((q)-(a),(b)-(a))/dot((b)-(a),(b)-(a)),0.,1.))
          s.alb=vec3(.0135,.0150,.0170); s.rough=.33+.10*m;
          if(pt==0){ vec2 q=vec2(X,y); cr=.35+.65*smoothstep(.10,.02,y)+.5*smoothstep(.12,.16,X)*smoothstep(.2,.3,y);
            if(p.z>0.){ zip=max(SEAM(p.x,.0032),max(SEAM(SG(q,vec2(.036,.262),vec2(.094,.286)),.0028),SEAM(SG(q,vec2(.066,.035),vec2(.086,.105)),.0028))); seam=max(SEAM(X-mix(.060,.085,smoothstep(.02,.28,y)),.0011),SEAM(y-.345+X*.25,.0011)); }
            else seam=max(max(SEAM(X-mix(.040,.082,smoothstep(.02,.33,y)),.0011)*(1.-smoothstep(.325,.335,y)),SEAM(y-.330-X*.10,.0012)),0.);
            seam=max(seam,SEAM(y-.405+X*.12,.0012)); }
          else if(pt==1){ float jk=smoothstep(-aa,aa,y-.072); cr=.35+.5*smoothstep(-.02,-.07,y)*step(0.,p.z)+.3*jk; seam=max(SEAM(y-.078,.0010),SEAM(p.x,.0010)*(1.-jk)); s.ao*=1.-.55*smoothstep(.010,.0,.072-y)*(1.-jk); h+=.0022*jk; if(p.z>0.) zip=SEAM(p.x,.0032)*jk; }
          else if(pt==2){ cr=.55+.45*smoothstep(.14,.22,y); seam=max(SEAM((an+1.9)*.045,.0011),SEAM(y+.004+.02*d.x,.0012)); }
          else if(pt==3){ cr=max(1.-smoothstep(.06,.12,y)*.6,smoothstep(.15,.20,y)); seam=SEAM((an+1.9)*.034,.0011); zip=SEAM((an+.5)*.029,.0026)*smoothstep(-aa,aa,y-.165); }
          else if(pt==4){ cr=.9*smoothstep(.09,.02,y)+.7*smoothstep(.33,.40,y); seam=max(SEAM((an-.05)*.07,.0011),SEAM((an+2.6)*.07,.0010)); }
          else { float bt=smoothstep(-aa,aa,y-.028); cr=.35+.55*smoothstep(.16,.26,y)+.5*(1.-bt); h+=.0026*bt; s.ao*=1.-.5*smoothstep(.008,.0,.028-y)*(1.-bt); seam=SEAM(y-.034,.0011); s.rough=mix(s.rough,.27+.10*m,bt);
            // sznurowanie z tyłu cholewki
            float u=(atan(d.x,-d.y))*.046,v=(y-.045)/.017,f=fract(v),band=step(.045,y)*smoothstep(.022,.020,abs(u)); float x1=(f-.5)*.034,lc=max(SEAM(u-x1,.0014),SEAM(u+x1,.0014))*step(abs(u),.0165); float ey=1.-smoothstep(.0022,.0022+aa,length(vec2(abs(u)-.0165,(f-.5)*.017))); met=max(met,ey*band); h+=.0014*lc*band; s.ao*=1.-.45*band*(1.-lc)*step(abs(u),.0145); }
          // zamek: srebrne ząbki na czarnej taśmie
          float tw=smoothstep(.0008,.0003,fwidth(y)); met=max(met,zip*mix(.55,.35+.65*step(.45,fract((y+p.x*.6)*330.)),tw)); s.ao*=1.-.5*seam;
          // zagniecenia skóry układają się w poprzek kończyn i mocniej w zgięciach
          vec2 cq=vec2(pt<2?p.x*13.:an*.9,y*46.+(pt<2?abs(p.x)*22.:sin(an+float(pt))*1.6)); float w=tnoise(cq+tnoise(cq*.6)*1.4); w=1.-abs(2.*w-1.); h+=(w*w*.0022+tnoise(cq*2.3)*.0007)*cr*(1.-met); h-=.0006*seam;
          vec3 dpx=dFdx(vW),dpy=dFdy(vW),r1=cross(dpy,N),r2=cross(N,dpx); float dt=dot(dpx,r1); vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2); float gl=length(gr)/max(abs(dt),1e-12); N=normalize(abs(dt)*N-gr*min(1.,.8/max(gl,1e-4)));
          vec3 q3=vL*340.; float g=smoothstep(1.4,.4,max(fwidth(q3.x)+fwidth(q3.z),fwidth(q3.y))); vec3 b3=vec3(tnoise(q3.yz+q3.x*.7),tnoise(q3.xz+q3.y*.7),tnoise(q3.xy+q3.z*.7))-.5; N=normalize(N+b3*.10*g*near);
          s.alb=mix(s.alb,vec3(.60,.60,.62),met); s.metal=met; s.rough=mix(s.rough,.26,met); }
        else if(k==8&&uFit>3.5){ // 4 lakierowany kombinezon: panele połysk/satyna, fałdy liczone w układzie ciała
          int pt=int(vM.x+.5); float o=vM.z>0.?1.:-1.; vec3 p=vL; s.metal=0.; s.emi=vec3(0.); float X=abs(p.x),y=p.y,aa=max(fwidth(y),max(fwidth(p.x),fwidth(p.z)))*.75+1e-5,h=0.,met=0.; vec2 d=normalize(vec2(pt<2?X:p.x*o,p.z)+1e-5); float an=atan(d.y,d.x),F=step(0.,p.z),m=tnoise(vL.xy*7.+vL.z*6.);
          float rd=pt==0?mix(.112,.128,smoothstep(.1,.3,y)):pt==1?.128:pt==2?.047:pt==3?.036:pt==4?mix(.098,.052,smoothstep(.1,.42,y)):.046, wd=pt==0?mix(.040,.030,smoothstep(.05,.3,y)):pt==1?.040:pt==4?mix(.038,.020,smoothstep(.0,.40,y)):pt==5?.018:.013;
          float e=abs(an)*rd-wd,sat=1.-smoothstep(-aa,aa,e),seam=1.-smoothstep(.0008,.0008+aa,abs(e)-.0004);
          if(pt==0){ sat*=1.-smoothstep(.27,.30,y); seam*=1.-smoothstep(.27,.30,y); seam=max(seam,max((1.-smoothstep(.0009,.0009+aa,abs(y-.330-X*.10)))*(1.-F),1.-smoothstep(.0009,.0009+aa,abs(y-.418+X*.10)))); }
          if(pt==5){ float bt=smoothstep(-aa,aa,y-.070-.012*d.y); sat*=1.-bt; seam*=1.-bt; h+=.0034*bt; s.ao*=1.-.55*smoothstep(.007,.0,.070+.012*d.y-y)*(1.-bt); seam=max(seam,1.-smoothstep(.0009,.0009+aa,abs(y-.0795-.012*d.y))); float zb=smoothstep(.0030,.0030-aa,abs((an+2.75)*.046))*bt; met=zb; }
          if(pt==1) seam=max(seam,(1.-smoothstep(.0009,.0009+aa,p.x))*step(-.0009,p.x)*(1.-F)*.6);
          s.alb=mix(vec3(.0062,.0066,.0074),vec3(.0125,.0130,.0142),sat); s.rough=mix(.085+.04*m,.40,sat); s.spec=mix(2.6,1.1,sat);
          float zf=F*smoothstep(.0030,.0030-aa,X)*(pt==0?1.:pt==1?smoothstep(.030,.032,y):0.); met=max(met,zf); float zt=F*smoothstep(.0085,.0085-aa,X)*(pt==0?1.:pt==1?smoothstep(.024,.026,y):0.); s.rough=mix(s.rough,.5,zt*(1.-zf)); h-=.0008*zt;
          float tw=smoothstep(.0008,.0003,fwidth(y)); met*=mix(.5,.3+.7*step(.45,fract(y*330.)),tw); s.ao*=1.-.55*seam; h-=.0007*seam;
          vec3 lx=dFdx(vL),ly=dFdy(vL),gh; float f0=foldH(p,pt,o),E=.0016; gh=vec3(foldH(p+vec3(E,0,0),pt,o)-f0,foldH(p+vec3(0,E,0),pt,o)-f0,foldH(p+vec3(0,0,E),pt,o)-f0)/E*(1.-.6*sat)*(1.-zt);
          float hx=dot(gh,lx)+dFdx(h),hy=dot(gh,ly)+dFdy(h); s.ao*=mix(1.,.72+.28*smoothstep(0.,.0016,f0),smoothstep(.0,.3,length(gh)));
          vec3 dpx=dFdx(vW),dpy=dFdy(vW),r1=cross(dpy,N),r2=cross(N,dpx); float dt=dot(dpx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2); float gl=length(gr)/max(abs(dt),1e-12); N=normalize(abs(dt)*N-gr*min(1.,.9/max(gl,1e-4)));
          s.alb=mix(s.alb,vec3(.55,.55,.57),met); s.metal=met; s.rough=mix(s.rough,.24,met); }
        else if(k==8&&uFit>1.5){ // 2 kombinezon torowy, 3 brązowa kurtka i skórzane spodnie, 4 lakierowana czerń
          int L=int(uFit+.5),pt=int(vM.x+.5); float o=vM.z>0.?1.:-1.; vec3 p=vL; s.metal=0.; s.emi=vec3(0.); float X=abs(p.x),y=p.y,aa=max(fwidth(y),max(fwidth(p.x),fwidth(p.z)))*.75+1e-5,seam=0.,zip=0.,cr=0.,met=0.,h=0.,W=0.,R=0.,K=0.,knit=0.,B=0.; if(pt==1) o=1.; vec2 d=normalize(vec2(pt<2?X:p.x*o,p.z)+1e-5); float an=atan(d.y,d.x),m=tnoise(vL.xy*9.+vL.z*7.),F=step(0.,p.z);
          #define IN(v,a,b) (smoothstep(-aa,aa,(v)-(a))*(1.-smoothstep(-aa,aa,(v)-(b))))
          #define BX(q) (step(0.,(q).x)*step((q).x,1.)*step(0.,(q).y)*step((q).y,1.))
          #define TX(q,v0,vh) (BX(q)*textureGrad(tLogo,vec2((q).x,(v0)+(q).y*(vh)),dFdx(q)*vec2(1.,vh),dFdy(q)*vec2(1.,vh)).r)
          #define CK(q) step(.5,fract((floor((q).x*5.)+floor((q).y*3.))*.5))
          float rad=pt==1?.125:pt==2?.047:pt==3?.034:pt==4?.080:.046,g0=(an-(pt>3?.80:.35))*rad; vec3 blk=vec3(.0135,.0150,.0170);
          // wspólny krój: zamek, szwy, załamania
          if(pt==0){ cr=.3+.5*smoothstep(.10,.02,y)+.5*smoothstep(.10,.15,X)*smoothstep(.2,.3,y); zip=F*SEAM(p.x,.0032); seam=max(SEAM(y-.330-X*.10,.0011)*(1.-F),SEAM(y-.405+X*.12,.0012)); }
          else if(pt==1){ cr=.35+.5*smoothstep(-.02,-.07,y)*F; seam=SEAM(p.x,.0010)*(1.-smoothstep(.055,.06,y)); }
          else if(pt==2){ cr=.5+.45*smoothstep(.14,.22,y); seam=SEAM((an+1.9)*.045,.0011); }
          else if(pt==3){ cr=max(1.-smoothstep(.06,.12,y)*.6,smoothstep(.15,.20,y)); seam=SEAM((an+1.9)*.034,.0011); }
          else if(pt==4){ cr=.8*smoothstep(.09,.02,y)+.7*smoothstep(.33,.40,y); seam=SEAM((an+2.6)*.07,.0010); }
          else { cr=.5+.5*smoothstep(.12,.18,y); }
          if(L==2){ s.alb=blk*1.15; s.rough=.55+.08*m; s.spec=.8; cr*=.8;
            if(pt==0){ float c=mix(.072,mix(.070,.078,F),smoothstep(.02,.34,y)); R=IN(X,c,c+.013)*(1.-smoothstep(-aa,aa,y-.375)); W=IN(X,c+.013,c+.027)*(1.-smoothstep(-aa,aa,y-.375)); float sy=y-.398+X*.20; W=max(W,SEAM(sy,.0045)); R=max(R,SEAM(sy-.0085,.0035)); R=max(R,smoothstep(-aa,aa,y-.452));
              if(p.z>0.){ W=max(W,TX(vec2((p.x+.070)/.054,(y-.315)/.0135),.75,.25)); vec2 q=vec2((p.x-.030)/.050,(y-.314)/.018); W=max(W,BX(q)*CK(q)); R=max(R,TX(vec2((p.x-.030)/.050,(y-.293)/.0125),.75,.25)); }
              else { W=max(W,TX(vec2((-p.x+.064)/.128,(y-.292)/.034),.75,.25)); R=max(R,TX(vec2((-p.x+.056)/.112,(y-.264)/.021),.5,.25)); vec2 q=vec2((-p.x+.045)/.090,(y-.240)/.0145); vec2 q2=vec2(q.x*2.,q.y); W=max(W,BX(q)*CK(q2)); } }
            else if(pt==1){ B=IN(y,.063,.086); float bk=F*IN(X,-1.,.0185)*IN(y,.0610,.0880); met=bk*(1.-IN(X,-1.,.0145)*IN(y,.0655,.0835)); float up=step(.074,y); R=IN(X,.072,.085)*up*(1.-B); W=IN(X,.085,.099)*up*(1.-B); }
            else { float k0=pt==4?(.55+.45*cos(y*13.5))*smoothstep(.050,.095,y):1.; float a=pt<4?.011:.017; R=IN(g0,-a*k0,a*.35*k0); W=IN(g0,a*.35*k0,a*1.3*k0+.001); if(pt==4){ float ct=smoothstep(-aa,aa,y-.055); R*=ct; W*=ct; }
              if(pt==4){ vec2 t=vec2((y-.150)/.170,(an-.12)*.080/.040+.5); t.x=o>0.?t.x:1.-t.x; t.y=o>0.?t.y:t.y; W=max(W,TX(t,.75,.25)); }
              if(pt==2){ vec2 t=vec2((an+.45)*.047/.052+.5,1.-(y-.075)/.015); t.x=o>0.?t.x:1.-t.x; W=max(W,TX(t,.75,.25)); t.y=1.-(y-.100)/.015; W=max(W,TX(t,.5,.25)); }
              if(pt==3){ K=smoothstep(-aa,aa,y-.222); R*=1.-K; W*=1.-K; }
              if(pt==5){ float bt=smoothstep(-aa,aa,y-.205); R*=1.-bt; W*=1.-bt; h+=.003*(1.-bt); s.rough=mix(s.rough,.30,bt); } } }
          else if(L==3){ bool jk=pt==0||pt==2||pt==3||(pt==1&&y>.060); float cm=0.,bl=0.;
            if(jk){ s.alb=mix(vec3(.060,.030,.016),vec3(.100,.054,.030),m); s.rough=.36+.14*m; s.spec=1.; cr=min(1.,cr*1.25); } else { s.alb=blk; s.rough=.27+.10*m; s.spec=1.15; }
            if(pt==0){ cm=SEAM(y-.396+X*.22,.0022); knit=smoothstep(-aa,aa,y-.450);
              if(p.z>0.){ cm=max(cm,TX(vec2((p.x+.098)/.196,(y-.125)/.098),0.,.5)); vec2 q=vec2(X-.070,y-.322); float hx=max(abs(q.x)*.866+abs(q.y)*.5,abs(q.y)); if(p.x<0.){ R=1.-smoothstep(-aa,aa,hx-.0125); cm=max(cm,SEAM(hx-.0095,.0010)); } else { vec2 c=vec2((p.x-.046)/.050,(y-.313)/.018); bl=BX(c); cm=max(cm,BX(c)*CK(c)); } vec2 t=vec2((p.x-.040)/.062,(y-.292)/.0125); cm=max(cm,TX(t,.5,.25)); zip=SEAM(p.x,.0036); }
              else { cm=max(cm,TX(vec2((-p.x+.112)/.224,(y-.215)/.112),0.,.5)); vec2 t=vec2((-p.x+.062)/.124,(y-.345)/.024); cm=max(cm,TX(t,.75,.25)); } }
            else if(pt==1){ float jb=smoothstep(-aa,aa,y-.060); knit=IN(y,.060,.092); h+=.0040*jb; s.ao*=1.-.6*smoothstep(.014,.0,.060-y)*(1.-jb); zip=F*SEAM(p.x,.0036)*jb; seam*=1.-knit; float pk=SEAM(SG(vec2(X,y),vec2(.060,.050),vec2(.115,.015)),.0011)*F; seam=max(seam,pk*(1.-knit)); }
            else if(pt==2){ vec2 q=vec2((an-.05)*.047,y-.085); float hx=max(abs(q.x)*.866+abs(q.y)*.5,abs(q.y)); R=1.-smoothstep(-aa,aa,hx-.0150); cm=SEAM(hx-.0118,.0011); vec2 c=vec2(q.x/.034+.5,(y-.118)/.020); bl=BX(c); cm=max(cm,BX(c)*CK(c)); float rr=length(vec2(q.x,y-.165)); cm=max(cm,1.-smoothstep(-aa,aa,rr-.0135)); R=max(R,1.-smoothstep(-aa,aa,rr-.0085)); cm*=1.-step(rr,.0085); }
            else if(pt==3){ knit=smoothstep(-aa,aa,y-.212); vec2 t=vec2((y-.040)/.155,(an+.15)*.034/.032+.5); t.x=o>0.?t.x:1.-t.x; cm=TX(t,.5,.25)*(1.-knit); }
            else if(pt==4){ float kr=IN(y,.300,.392)*smoothstep(-.35,-.1,d.y); h+=.0011*sin(y*900.)*kr*smoothstep(1.4,.5,fwidth(y)*900.); s.ao*=1.-.25*kr*(.5-.5*sin(y*900.)); cr*=1.-.7*kr; seam=max(seam,max(SEAM(y-.298,.0010),SEAM((an-.9)*.075,.0010)*(1.-kr))); }
            else { float bt=smoothstep(-aa,aa,y-.195); h+=.0035*(1.-bt); s.ao*=1.-.5*smoothstep(.0,.012,y-.180)*(1.-bt); s.rough=mix(s.rough,.20,bt); W=bt*IN(an*.046,-.020,.004)*smoothstep(-aa,aa,y-.210); seam=max(seam,SEAM(y-.055,.0011)*(1.-bt)); cr*=1.-.6*bt; }
            if(knit>0.){ float a=pt==3?an*.034:pt==0?p.x:(an*.11); s.alb=mix(s.alb,vec3(.046,.026,.016),knit); s.rough=mix(s.rough,.85,knit); s.spec=mix(s.spec,.5,knit); float rf=smoothstep(1.6,.5,fwidth(a)*1500.); h+=.0009*sin(a*1500.)*knit*rf; cr*=1.-knit; R*=1.-knit; }
            s.alb=mix(s.alb,vec3(.03,.075,.22),bl); s.alb=mix(s.alb,vec3(.40,.018,.012),R); s.alb=mix(s.alb,vec3(.62,.52,.34),cm); s.rough=mix(s.rough,.62,max(cm,max(R,bl))); h+=.0006*max(cm,max(R,bl)); R=0.; }
          else { s.alb=vec3(.0065,.0068,.0075); s.rough=.115+.05*m; s.spec=1.5; cr*=.75;
            if(pt==0){ seam=max(seam,SEAM(X-mix(.050,.088,smoothstep(.02,.33,y)),.0011)); }
            else if(pt==1){ zip=F*SEAM(p.x,.0030)*smoothstep(.040,.042,y); seam*=1.-F*step(.04,y); }
            else if(pt==3) zip=SEAM((an+.5)*.029,.0024)*smoothstep(-aa,aa,y-.170);
            else if(pt==4){ float kr=IN(y,.300,.400)*smoothstep(-.35,-.1,d.y); h+=.0013*sin(y*760.)*kr*smoothstep(1.4,.5,fwidth(y)*760.); s.rough=mix(s.rough,.32,kr); cr*=1.-.8*kr; seam=max(seam,max(SEAM((an-.05)*.07,.0011),max(SEAM(y-.298,.0011),SEAM(y-.402,.0011)))); }
            else if(pt==2){ float kr=IN(y,.055,.150)*step(-.9,an)*step(an,1.1); h+=.0013*sin(y*760.)*kr*smoothstep(1.4,.5,fwidth(y)*760.); s.rough=mix(s.rough,.32,kr); cr*=1.-.8*kr; seam=max(seam,max(SEAM(y-.053,.0011),SEAM(y-.152,.0011))); }
            else if(pt==5){ float bt=smoothstep(-aa,aa,y-.028); h+=.0030*bt; s.ao*=1.-.5*smoothstep(.008,.0,.028-y)*(1.-bt); zip=SEAM((an-3.0)*.046,.0026)*bt; float st=max(SEAM(y-.075,.0065),SEAM(y-.215,.0065)); h+=.0022*st; met=max(met,st*IN(an*.046,-.008,.008)*(1.-IN(an*.046,-.0045,.0045)*step(.35,1.-abs(fract((y-.0685)/.013)-.5)*2.))); } }
          s.alb=mix(s.alb,vec3(.007),B); s.rough=mix(s.rough,.30,B); h+=.0022*B; if(K>0.) s.alb=mix(s.alb,vec3(.010),K);
          s.alb=mix(s.alb,vec3(.44,.016,.012),R); s.alb=mix(s.alb,vec3(.46,.46,.45),W);
          float tw=smoothstep(.0008,.0003,fwidth(y)); met=max(met,zip*mix(.55,.35+.65*step(.45,fract((y+p.x*.6)*330.)),tw)); s.ao*=1.-.5*seam;
          vec2 cq=vec2(pt<2?p.x*13.:an*.9,y*46.+(pt<2?abs(p.x)*22.:sin(an+float(pt))*1.6)); float w=tnoise(cq+tnoise(cq*.6)*1.4); w=1.-abs(2.*w-1.); h+=(w*w*.0022+tnoise(cq*2.3)*.0007)*cr*(1.-met)*(1.-B); h-=.0006*seam;
          vec3 dpx=dFdx(vW),dpy=dFdy(vW),r1=cross(dpy,N),r2=cross(N,dpx); float dt=dot(dpx,r1); vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2); float gl=length(gr)/max(abs(dt),1e-12); N=normalize(abs(dt)*N-gr*min(1.,.8/max(gl,1e-4)));
          vec3 q3=vL*340.; float g=smoothstep(1.4,.4,max(fwidth(q3.x)+fwidth(q3.z),fwidth(q3.y))); vec3 b3=vec3(tnoise(q3.yz+q3.x*.7),tnoise(q3.xz+q3.y*.7),tnoise(q3.xy+q3.z*.7))-.5; N=normalize(N+b3*(L==4?.02:.10)*g*near);
          s.alb=mix(s.alb,vec3(.60,.60,.62),met); s.metal=met; s.rough=mix(s.rough,.26,met); }
        else if(k==8){ // kombinezon wyścigowy: panele, perforacja, gradient z łusek, napisy
          int pt=int(vM.x+.5); float o=vM.z>0.?1.:-1.; vec3 p=vL; s.metal=0.; s.emi=vec3(0.); s.spec=1.1;
          float X=abs(p.x),y=p.y,W=0.,R=0.,T=0.,TR=0.,aa=max(fwidth(y),max(fwidth(p.x),fwidth(p.z)))*.75+1e-5;
          #define UP(e,v) smoothstep(-aa,aa,(v)-(e))
          #define BOX(q) (step(0.,(q).x)*step((q).x,1.)*step(0.,(q).y)*step((q).y,1.))
          float rib=0.;
          if(pt==0){
            if(p.z<0.){
              float bow=smoothstep(.06,.24,y)*smoothstep(.45,.24,y); float c0=mix(.092,.086,smoothstep(.10,.42,y))+bow*.004,c1=c0+mix(.036,.056,bow)+.004;
              W=UP(c0,X)*(1.-UP(c1,X))*UP(.062,y)*(1.-UP(.462,y));
              float sp=.045*sqrt(clamp((y-.165)/.16,0.,1.))+.006*smoothstep(.3,.44,y);
              float zone=UP(sp+.004,X)*(1.-UP(c0-.002,X))*UP(.24,y)*(1.-UP(.450,y)); float gr=smoothstep(.265,.40,y);
              vec2 q=vec2(p.x*105.,y*150.); q.x+=.5*floor(q.y); vec2 f=abs(fract(q)-.5); float sz=.52*gr+.02; R=zone*mix(gr,smoothstep(.08,-.08,max(f.x*.9,f.y)-sz),smoothstep(1.1,.35,max(fwidth(p.x)*105.,fwidth(y)*150.)));
              s.alb=vec3(.020); s.ao*=1.-.55*(smoothstep(.0035,.0,abs(X-sp))*UP(.165,y));
              vec2 t=vec2((y-.205)/.225,(p.x+.0195)/.039); vec2 dx=dFdx(t),dy=dFdy(t); T=BOX(t)*textureGrad(tLogo,vec2(t.x,.5+t.y*.5),dx*vec2(1.,.5),dy*vec2(1.,.5)).r;
              vec2 e=vec2((-p.x+.043)/.086,(y+.034)/.086); TR=BOX(e)*textureGrad(tLogo,e*vec2(.25,.5),dFdx(e)*vec2(.25,.5),dFdy(e)*vec2(.25,.5)).r;
              rib=(1.-UP(.060,y))+UP(.150,X)*UP(.10,y);
            } else {
              float w=mix(.022,.092,smoothstep(.02,.33,y))*(1.-smoothstep(.36,.42,y)*.8); float zone=(1.-UP(w,X))*(1.-UP(.40,y)); float gr=smoothstep(-.02,.30,y);
              vec2 q=vec2(X*95.,(y-X*.45)*110.); q.x+=.5*floor(q.y); vec2 f=abs(fract(q)-.5); R=zone*mix(gr*.8,smoothstep(.08,-.08,max(f.x,f.y)-.46*gr-.02),smoothstep(1.1,.35,fwidth(y)*110.));
              s.alb=mix(vec3(.020),vec3(.045,.045,.05),zone); float fl=w+.034; W=UP(fl,X)*(1.-UP(.21-(X-.05)*.5,y))*UP(.075+(X-.10)*.35,y);
              vec2 e=vec2((p.x+.055)/.11,(y-.300)/.11); T=BOX(e)*textureGrad(tLogo,e*vec2(.25,.5),dFdx(e)*vec2(.25,.5),dFdy(e)*vec2(.25,.5)).r; R*=1.-T;
              vec2 t=vec2((X-.045)/.085,(y-.405+(X-.045)*.18)/.018); if(p.x<0.) t.x=1.-t.x; T=max(T,BOX(t)*textureGrad(tLogo,vec2(t.x,.5+t.y*.5),dFdx(t)*vec2(1.,.5),dFdy(t)*vec2(1.,.5)).r);
              rib=(1.-UP(.012,y)); s.ao*=1.-.7*smoothstep(.0035,.0015,X)*UP(.0,y); } }
          else if(pt==1){ s.alb=vec3(.020); rib=UP(.055,y); s.ao*=1.-.4*smoothstep(.0030,.0010,X)*(1.-UP(.05,y)); }
          else { vec2 d=normalize(vec2(p.x*o,p.z)+1e-5); s.alb=vec3(.020); float da=fwidth(d.x)+fwidth(d.y)+.01;
            #define SIDE(v,e) smoothstep(-da,da,dot(d,v)-(e))
            if(pt==2){ float f=SIDE(vec2(.80,.60),.30+.25*smoothstep(.12,.29,y)); W=f*UP(.112,y)*(1.-UP(.232+.02*d.x,y)); R=SIDE(vec2(.80,.60),.10)*UP(.074,y-.02*d.x)*(1.-UP(.112,y)); rib=SIDE(vec2(-.6,-.8),.3)*UP(.03,y)*(1.-UP(.20,y)); }
            else if(pt==3){ float f=SIDE(vec2(.92,.39),.22+.5*smoothstep(.14,.225,y)); W=f*(1.-UP(.222,y))*UP(.052-.012*d.x,y); float an=atan(d.y,d.x)*.045; vec2 t=vec2((y-.055)/.15,(an+.004)/.030); t.x=o>0.?t.x:1.-t.x; TR=.0; T=0.; float L=BOX(t)*textureGrad(tLogo,vec2(t.x,.5+t.y*.5),dFdx(t)*vec2(1.,.5),dFdy(t)*vec2(1.,.5)).r; TR=L; }
            else if(pt==4){ float f=SIDE(vec2(.72,.69),.12+.10*smoothstep(.0,.2,y)); W=f*(1.-UP(.262,y))*UP(.098-.05*d.x,y); R=SIDE(vec2(.72,.69),-.12)*UP(.262,y)*(1.-UP(.290,y)); float an=atan(d.y,d.x)*.082; vec2 t=vec2((y-.082)/.165,(an-.020)/.040); t.x=o>0.?t.x:1.-t.x; TR=BOX(t)*textureGrad(tLogo,vec2(t.x,.5+t.y*.5),dFdx(t)*vec2(1.,.5),dFdy(t)*vec2(1.,.5)).r; rib=SIDE(vec2(0.,-1.),.2)*UP(.28,y); }
            else { s.alb=vec3(.021); rib=SIDE(vec2(0.,-1.),.35)*(1.-UP(.20,y)); } }
          vec3 red=vec3(.52,.024,.008);
          // perforacja białej skóry
          vec3 ln=abs(cross(dFdx(p),dFdy(p))); vec2 pq=(ln.x>max(ln.z,ln.y)?p.zy:ln.z>ln.y?p.xy:p.xz)*190.; pq.x+=.5*floor(pq.y); vec2 pf=fract(pq)-.5; float pw=max(fwidth(pq.x),fwidth(pq.y)); float perf=smoothstep(.26,.18,length(pf))*smoothstep(.9,.3,pw)*W;
          s.alb=mix(s.alb,vec3(.41,.41,.405),W); s.alb=mix(s.alb,red,R); s.alb=mix(s.alb,vec3(.44),T); s.alb=mix(s.alb,W>.5?vec3(.30,.02,.01):red,TR); s.alb*=1.-.75*perf; s.ao*=1.-.35*perf;
          s.ao*=1.-.45*W*(1.-W)*4.; // szew na styku paneli
          float rw=max(fwidth(y)*330.,.01); float rk=clamp(rib,0.,1.)*smoothstep(1.4,.5,rw*3.3); s.ao*=1.-.35*rk*(.5+.5*sin(y*1100.)); { vec3 dpx=dFdx(vW),dpy=dFdy(vW),r1=cross(dpy,N),r2=cross(N,dpx); float dt=dot(dpx,r1),dh=-cos(y*1100.)*.55*rk; N=normalize(abs(dt)*N-sign(dt)*(dh*dFdx(y)*r1+dh*dFdy(y)*r2)); } s.rough=mix(s.rough,.62,clamp(rib,0.,1.));
          vec3 q3=vL*340.; float fw=max(fwidth(q3.x)+fwidth(q3.z),fwidth(q3.y)),g=smoothstep(1.4,.4,fw); vec3 b3=vec3(tnoise(q3.yz+q3.x*.7),tnoise(q3.xz+q3.y*.7),tnoise(q3.xy+q3.z*.7))-.5; N=normalize(N+b3*.12*g*near); }
        #endif
        else if(k==3||k==4){ // lakier: warstwa bezbarwna + skórka pomarańczy
          vec3 b=vec3(tnoise(vL.yz*60.),tnoise(vL.xz*60.),tnoise(vL.xy*60.))-.5; N=normalize(N+b*.02*near); s.spec=1.25; if(k==4) kick*=.35; }
        
        #ifdef RIDER
        s.emi=vec3(0.); kick=0.;
        #endif
        if(k==5) s.emi=vC*vM.z*(.62+uBrake*1.5);
        else if(k==6) s.emi=vC*vM.z*(.25+uLamp);
        #ifdef PHOTO
        else if(k==20){ // Ember: faktura z modelu 3D, osobno lakierowana skóra, panele z tkaniny, kask, buty, skóra ciała i włosy
          vec3 c=texture(tPh,vT.xw/2048.).rgb; float hr=smoothstep(.35,.75,vH),helm=smoothstep(.5,.9,vTm.x)*(1.-hr),body=smoothstep(.35,.7,vTm.y)*(1.-hr);
          float mx_=max(c.r,max(c.g,c.b)),lea=smoothstep(2.4,4.5,c.r/max(c.g,.004))*smoothstep(.02,.08,c.r)*(1.-hr)*(1.-helm)*(1.-body),blk=smoothstep(.045,.018,mx_)*(1.-hr)*(1.-helm),HH=0.;
          float fw=max(fwidth(vL.x)+fwidth(vL.z),fwidth(vL.y)),g1=smoothstep(.0060,.0016,fw)*near; vec3 q=mat3(.62,.55,-.56,-.73,.66,-.16,.28,.51,.81)*vL;
          // skóra: kolor lakieru wyrównany, wytłoczenia i szwy zostają z faktury; drobne ziarno i miękkie zagięcia tylko z bliska
          float l=dot(c,vec3(.3,.6,.1)); c=mix(c,vec3(.215,.0060,.0062)*clamp(c.r/.30,.18,1.55)+vec3(0.,1.,.25)*max(c.g-.055*c.r,0.)*.9,lea);
          vec3 b=vec3(tnoise(q.yz*430.),tnoise(q.xz*430.),tnoise(q.xy*430.))-.5; N=normalize(N+b*g1*(.05*lea+.09*blk*step(.42,vL.y)));
          HH=sqrt(l)*(.0032*lea+.0012*blk);
          s.rough=mix(vTm.z,.60,blk*step(.42,vL.y)); s.rough=mix(s.rough,.25+.07*tnoise(q.xy*13.+q.z*9.),lea); s.spec=mix(1.,.6,body); 
          c=mix(c,c*vec3(.74,.70,.70),body); // skóra ciała: spokojniejsza niż na zdjęciu
          if(helm>.01){ float rim=smoothstep(.06,.14,mx_); c=mix(c,mix(vec3(.0065,.0065,.0075),c*.7,rim),helm); s.rough=mix(s.rough,.10,helm); s.spec=mix(s.spec,1.3,helm); }
          if(hr>0.){ float s1=tnoise(vec2(vL.x*170.+vL.z*110.,vL.y*7.)),s2=tnoise(vec2(vL.x*430.-vL.z*270.,vL.y*11.+3.)),fx=smoothstep(.0040,.0010,fw);
            vec3 hc=mix(vec3(.0060,.0048,.0050),vec3(.030,.021,.020),clamp(.15+.55*(s1-.2)+.4*(s2-.5)*fx,0.,1.)); c=mix(c,hc,hr); HH+=hr*(.0010*s1+.0004*s2*fx); s.rough=mix(s.rough,.34,hr); N=normalize(mix(N,normalize(N+V*.35),hr*.6)); }
          { vec3 dpx=dFdx(vW),dpy=dFdy(vW),r1=cross(dpy,N),r2=cross(N,dpx); float dt=dot(dpx,r1); vec3 g2=sign(dt)*(dFdx(HH)*r1+dFdy(HH)*r2)/max(abs(dt),1e-9); float l3=length(g2); N=normalize(N-g2*min(1.,.40/max(l3,1e-4))*smoothstep(9.,3.,dist)*smoothstep(.05,.25,dot(N,V))); }
          s.alb=min(c,vec3(1.)); s.ao=clamp(vTm.w,.25,1.); s.metal=0.; gCoat=.42*lea+helm; gSheen=.35*blk; }
        #endif
        #ifdef PACK
        else if(k==12){ // plandeka plecaka: nadruk, lekkie pofalowanie, splot z bliska, taśmy odblaskowe
          float rf=step(1.5,vM.x); s.metal=0.; if(vM.x>.5&&rf<.5){ s.alb=texture(tLogo,vUv).rgb; rf=smoothstep(.025,.06,s.alb.b-s.alb.r)*step(.4,s.alb.g); }
          float blk=smoothstep(.05,.02,s.alb.g); s.rough=mix(mix(.37,.70,blk),.24,rf); s.spec=mix(1.05,.8,blk);
          vec3 q=vL*8.,q2=vL*21.; vec3 b=(vec3(tnoise(q.yz+q.x),tnoise(q.xz+q.y),tnoise(q.xy+q.z))-.5)*.20+(vec3(tnoise(q2.yz+q2.x),tnoise(q2.xz+q2.y),tnoise(q2.xy+q2.z))-.5)*.09;
          vec3 w3=vL*900.; float g=smoothstep(1.5,.4,max(fwidth(w3.x)+fwidth(w3.z),fwidth(w3.y))); b+=vec3(sin(w3.x+w3.z),sin(w3.y),sin(w3.z-w3.x))*.035*g; N=normalize(N+b*(1.-.6*rf)); gCoat=.22*(1.-blk);
          s.emi=vec3(.62,.70,.80)*rf*(.03+.16*uLamp)*smoothstep(.15,.9,dot(N,V)); kick=0.; }
        #endif
        else if(k==0){ s.rough*=.85+.3*tnoise(vL.xy*50.+vL.z*40.); }
        #ifdef PHOTO
        #else
        if(k==0||k==3||k==4) gCoat=s.metal<.6?smoothstep(.42,.24,s.rough):0.; else if(k==2) gSheen=.8; // karoserie i owiewki pod bezbarwnym lakierem, tkaniny z meszkiem
        #endif
        s.n=N; vec3 c=shade(s,vW,gn,V,vec3(0.),0.,kick); oCol=vec4(min(c,vec3(45.)),1.);
        #ifdef GHOST
        oCol.rgb+=vec3(.55,.80,.95)*gE*(.05+.6*envDiff(vec3(0.,1.,0.)));
        #endif
      }`,
    uniforms: { uPh: { value: 0 }, uKick: { value: 1 }, tLogo: { value: defines.PACK ? packTexture() : defines.RIDER ? suitLogo() : null }, uFit: { value: 0 }, ...(defines.SKIN ? { uB: { value: Array.from({ length: defines.NB || 10 }, () => new THREE.Matrix4()) } } : {}), ...(defines.PHOTO ? { tPh: { value: photoTex() }, uWind: { value: new THREE.Vector4() } } : {}) },
  });
}
// faktura czerwonej postaci (atlas z tools/build5.py)
let ph5 = null; function photoTex() {
  if (ph5) return ph5; const t = ph5 = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; const i = new Image(); i.onload = () => { t.image = i; t.needsUpdate = true; }; i.src = RD5.img; return t;
}
// duch żniwiarza (jak Bliźniacy w Matriksie): blada, przejrzysta powłoka z rozmazanym ogonem; body: ciało (alfa podstawowa), behind: tylko to, co zasłania auto
export function ghostMaterial(body = 0, behind = false) {
  return mat({ transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, depthFunc: behind ? THREE.GreaterDepth : THREE.LessEqualDepth, uniforms: { uBody: { value: body }, uA: { value: 0 }, uSm: { value: 0 }, uOff: { value: 0 }, uBack: { value: new THREE.Vector3(0, 0, -1) } },
    vertexShader: NOISE + `uniform vec3 uBack; uniform float uSm,uOff,uTime; out vec3 vW,vN,vL; out float vT; void main(){ vec4 w=modelMatrix*vec4(position,1.); vec3 n=normalize(mat3(modelMatrix)*normal); float f=max(dot(n,uBack),0.),s=vnoise(vec2(w.y*9.+position.x*5.,position.x*11.+uTime*3.)); float d=f*(.15+1.7*s*s);
      vT=d; w.xyz+=uBack*(uOff+uSm*d)+vec3(0.,1.,0.)*uSm*d*.10; float q=(uOff+uSm*d); w.xyz+=cross(uBack,vec3(0.,1.,0.))*sin(w.y*9.-uTime*17.+q*5.)*(.010+.06*q); vW=w.xyz; vN=n; vL=position; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: COMMON + OUT + `uniform float uA,uBody; in vec3 vW,vN,vL; in float vT; void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vN); float fr=pow(1.-min(abs(dot(N,V)),1.),1.7),m=fbm(vL.xy*5.+vec2(vL.z*4.,uTime*1.7)); float a=uA*mix((.02+.40*fr)*(.3+1.2*m),(.34+.62*fr)*(.62+.75*m),uBody)*exp(-vT*1.5); if(a<.004) discard;
      vec4 cm=cityMap(vW,vec3(0.)); vec3 L=envDiff(vec3(0.,1.,0.))*1.15+cm.rgb*uLamp*.35+uSunCol*.10+.05; L=max(L,vec3(.21,.25,.29)); float sh=.5+.5*dot(N*sign(dot(N,V)),normalize(vec3(.25,.9,.2))); vec3 tint=mix(vec3(.10,.155,.20)*(.35+1.5*sh*sh),vec3(.95,1.12,1.22),fr*.85+.15*fr*m); oCol=vec4(L*mix(vec3(.62,.82,.95),tint,uBody),min(a,.96)); }` });
}
export function skidMaterial() {
  return mat({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: 'in float aA; in float aS; out float vA,vS; out vec2 vP; void main(){ vA=aA; vS=aS; vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: NOISE + OUT + 'uniform vec4 uPit; in float vA,vS; in vec2 vP; void main(){ if(distance(vP,uPit.xz)<uPit.w*1.15) discard; float t=.7+.5*vnoise(vP*22.); oCol=vec4(vec3(.004),clamp(vA*t*smoothstep(1.,.65,abs(vS)),0.,.82)); }' });
}
export function puffMaterial() {
  return mat({ transparent: true, depthWrite: false,
    vertexShader: `in vec4 iP; in vec4 iQ; out vec2 vU; out float vA,vK; out vec3 vW; void main(){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iQ.y),s=sin(iQ.y); vec2 p=mat2(c,s,-s,c)*position.xy; vW=iP.xyz+(R*p.x+U*p.y)*iP.w; vU=position.xy; vA=iQ.x; vK=iQ.z; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: COMMON + OUT + `in vec2 vU; in float vA,vK; in vec3 vW; void main(){ float r=length(vU); 
      #ifdef LITE
      float n=tnoise(vU*2.4+vK*37.)*.7+.12;
      #else
      float n=fbm(vU*1.9+vK*37.);
      #endif
      float a=smoothstep(1.,.1,r+(n-.5)*.9)*vA; if(a<.004) discard; vec4 cm=cityMap(vW,vec3(0.)); vec3 V=normalize(cameraPosition-vW); float ph=.35+1.4*pow(max(dot(-V,uSunDir),0.),4.);
      vec3 L=vW-uHeadP; vec3 c=(uPit.w>.01?pitLight(vW,vec3(0.,-.4,0.))*.55:vec3(0.))+envDiff(vec3(0,1,0))*cm.a*.75+cm.rgb*uLamp*.4+uSunCol*.16*ph*sunShadow(vW,vec3(0,1,0))+uTailC*.3/(.4+dot(vW-uTailP,vW-uTailP)); oCol=vec4(c*(.75+.4*n),a); }` });
}

// smuga kondensacyjna na całym modelu: delikatne wstęgi zwrócone do kamery, przy modelu cienkie, dalej szersze, rozwiane i coraz rzadsze
export function contrailMaterial() {
  return mat({ transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `in vec3 aT; in vec4 aQ; in float aS; out vec3 vW; out vec4 vQ; void main(){ float t=aQ.y*.65,w=aS*(.030+.120*(1.-exp(-t*12.))+.26*t); vec3 V=cameraPosition-position,S=cross(aT,V); S=dot(S,S)>1e-8?normalize(S):vec3(0.); vW=position+S*aQ.x*w; vQ=aQ; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: COMMON + OUT + `in vec3 vW; in vec4 vQ; void main(){ float t=vQ.y*.65,dC=distance(vW,cameraPosition),n=fbm(vec2(vQ.w*2.2,vQ.x*1.2+7.)),q=smoothstep(0.,.05,t),r=abs(vQ.x)+(n-.5)*1.3*q; float a=.15*exp(-r*r*3.6)*smoothstep(1.,.55,abs(vQ.x))*(.7+.6*n)*vQ.z*smoothstep(0.,.035,t)*pow(1.-vQ.y,1.7)*smoothstep(.35,1.2,dC); if(a<.003) discard;
      vec4 cm=cityMap(vW,vec3(0.)); vec3 V=normalize(cameraPosition-vW); float ph=.35+1.4*pow(max(dot(-V,uSunDir),0.),4.); vec3 c=envDiff(vec3(0.,1.,0.))*1.5+cm.rgb*uLamp*.6+uSunCol*.24*ph*sunShadow(vW,vec3(0.,1.,0.)); c=mix(c,vec3(dot(c,vec3(.3,.5,.2))),.55); c=max(c,vec3(.34,.36,.39)); oCol=vec4(c*(.7+.6*n),min(a,.8)); }` });
}
// smuga za tylnym światłem: wstęga zwrócona do kamery, gorący rdzeń i miękka czerwona poświata
// smuga tylnego światła: odcinek lampy splątany z rozmyciem o promieniu s; każda kolejna odbitka jest bardziej nieostra
export function trailMaterial() {
  return mat({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `in vec4 iA,iB; out vec2 vP; flat out vec3 vQ; out float vZ; void main(){ vec3 a=(viewMatrix*vec4(iA.xyz,1.)).xyz,b=(viewMatrix*vec4(iB.xyz,1.)).xyz; vec2 d=b.xy-a.xy; float l=max(length(d),1e-5); d/=l; float s=iA.w,e=s*3.2; float x=mix(-e,l+e,position.x*.5+.5),y=position.y*e; vP=vec2(x,y); vQ=vec3(l,s,iB.w);
      vec3 p=mix(a,b,clamp(x/l,0.,1.)); p.xy=a.xy+d*x+vec2(-d.y,d.x)*y; gl_Position=projectionMatrix*vec4(p,1.); vZ=-p.z; }`,
    fragmentShader: OUT + `in vec2 vP; flat in vec3 vQ; in float vZ; float erf(float x){ return tanh(1.2*x)*1.0; }
      void main(){ float s=vQ.y,k=.7071/s; float f=exp(-vP.y*vP.y*k*k)*.5*(erf(vP.x*k)-erf((vP.x-vQ.x)*k))*.399/s; vec3 c=mix(vec3(1.9,.13,.07),vec3(1.2,.020,.014),smoothstep(.004,.03,s)); oCol=vec4(c*f*vQ.z*smoothstep(.26,.7,vZ),1.); }` });
}
// ---------- przechodnie: chód liczony w shaderze, ubiór losowany z numeru osoby ----------
const PED = `in vec2 aB; in vec4 iP,iV; uniform float uTime; uniform float uWetK;
  float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
  void rx(inout vec3 p,inout vec3 n,vec3 o,float a){ float c=cos(a),s=sin(a); p-=o; p=vec3(p.x,p.y*c+p.z*s,p.z*c-p.y*s)+o; n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); }
  void ped(out vec3 p,out vec3 n,out float show){ p=position; n=normal; float b=aB.x,t=aB.y,sd=fract(iV.z),v=iV.x,ph=iP.w,tk=step(1.5,iV.z); show=1.;
    float hat=step(.62,h1(sd+1.)),scf=step(.45,h1(sd+2.)),pck=step(.68,h1(sd+3.)),umb=step(1.-.42*uWetK,h1(sd+4.)),bag=step(.72,h1(sd+5.))*(1.-umb),lng=h1(sd+6.);
    if(t==5.&&hat<.5||t==6.&&scf<.5||t==7.&&pck<.5||(t==8.||t==9.)&&umb<.5||t==10.&&bag<.5) show=0.;
    if(t==0.&&b==0.&&p.y<1.0){ p.y-=(1.0-p.y)*1.7*smoothstep(.45,.9,lng); p.xz*=1.+.10*lng; }
    if(t==3.&&hat<.5&&h1(sd+7.)>.5&&p.y<1.66&&p.z<.02){ p.y-=(1.66-p.y)*1.5; p.z-=.012; } // dłuższe włosy
    float A=min(v,1.)*.40+max(v-1.,0.)*.32,sg=(b==3.||b==5.||b==7.||b==9.)?1.:-1.,th=sin(ph)*sg,kn=max(0.,cos(ph)*sg);
    if(b>=8.&&b<=9.) rx(p,n,vec3(0.,.485,.008),-(.05+min(v,1.)*.95*kn*kn+.25*max(v-1.,0.)));
    if(b>=6.&&b<=9.) rx(p,n,vec3(0.,.90,0.),A*th+.04);
    if(t==0.&&b==0.&&p.y<.92){ p.z+=th*0.+abs(sin(ph))*.03*v; }
    float ar=-th*A*.95,el=.22+.35*min(v,1.)+.7*max(v-1.,0.); if(umb>.5&&sg<0.){ ar=.75; el=1.75; } if(bag>.5&&sg<0.){ ar*=.35; el=.08; } if(tk>.5&&sg>0.){ ar=.35+.2*sin(uTime*1.3+sd*40.); el=1.5+.3*sin(uTime*2.1+sd*70.); }
    if(b==4.||b==5.) rx(p,n,vec3(0.,1.135,0.),el);
    if(b>=2.&&b<=5.) rx(p,n,vec3(0.,1.405,0.),ar);
    if(b<=5.||b==10.) { rx(p,n,vec3(0.,.92,0.),-.03-.10*max(v-1.,0.)); float br=sin(uTime*1.6+sd*50.)*.004; p.y+=br*smoothstep(1.,1.4,p.y); }
    if(b==1.){ float a=sin(uTime*.5+sd*90.)*.35*(1.-min(v,1.)*.6),c=cos(a),s=sin(a); p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s); }
    p.y-=.045*min(v,1.4)*sin(ph)*sin(ph); p.x+=.014*sin(ph)*v; p*=iV.y; p.xz*=mix(.93,1.1,h1(sd+8.));
    float c=cos(iP.z),s=sin(iP.z); p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s); n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s); p+=vec3(iP.x,iV.w,iP.y); if(show<.5) p=vec3(0.,-60.,0.); }`;
export function crowdMaterial() {
  return mat({ side: THREE.DoubleSide, uniforms: { uWetK: G.uWet },
    vertexShader: PED + `out vec3 vW,vN; flat out vec3 vC; flat out float vR; out float vO; void main(){ vec3 p,n; float sh; ped(p,n,sh); vW=p; vN=n; float t=aB.y,sd=fract(iV.z),a=h1(sd+11.),b=h1(sd+12.),c=h1(sd+13.); vR=.85;
      vec3 K[8]=vec3[8](vec3(.012,.018,.035),vec3(.010,.010,.011),vec3(.30,.19,.095),vec3(.055,.065,.035),vec3(.13,.018,.020),vec3(.34,.21,.045),vec3(.11,.115,.12),vec3(.02,.075,.085));
      vec3 L[4]=vec3[4](vec3(.018,.026,.05),vec3(.012,.012,.013),vec3(.16,.125,.085),vec3(.05,.052,.056)); vec3 sk=mix(vec3(.62,.40,.29),vec3(.13,.062,.036),pow(h1(sd+14.),2.2));
      vec3 hr=mix(vec3(.016,.010,.007),mix(vec3(.11,.055,.022),vec3(.40,.27,.12),step(.55,h1(sd+16.))),step(.38,h1(sd+15.)));
      vC=t==0.?K[int(a*7.99)]:t==1.?L[int(b*3.99)]:t==2.?sk:t==3.?hr:t==4.?mix(vec3(.014),vec3(.5),step(.7,c)):t==5.?K[int(h1(sd+17.)*7.99)]*1.3+.01:t==6.?K[int(c*7.99)]*1.6+.02:t==7.?K[int(b*7.99)]*1.2:t==8.?(a<.6?vec3(.011,.011,.013):a<.8?vec3(.22,.02,.025):vec3(.03,.07,.16)):t==9.?vec3(.05):vec3(.09,.045,.022); if(t==2.) vR=.55; if(t==8.) vR=.42; if(t==4.) vR=.5;
      vO=mix(.55,1.,smoothstep(0.,.9,position.y))*(t==2.&&position.y<1.56&&position.y>1.4?.55:1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: COMMON + OUT + `in vec3 vW,vN; flat in vec3 vC; flat in float vR; in float vO; void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vN); if(dot(N,V)<0.) N=normalize(N-dot(N,V)*V*1.02); Surf s; s.alb=vC; s.n=N; s.emi=vec3(0.); s.rough=vR; s.metal=0.; s.ao=vO; s.spec=.8; gSheen=step(.7,vR); oCol=vec4(shade(s,vW,N,V,vec3(0.),0.,.12),1.); }` });
}
export const crowdDepth = () => mat({ side: THREE.DoubleSide, uniforms: { uWetK: G.uWet }, vertexShader: PED + 'void main(){ vec3 p,n; float s; ped(p,n,s); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: OUT + 'void main(){ oCol=vec4(1.); }' });
// ---------- kalkomanie: jedna plansza z obrazkami, naklejona na ściany i asfalt ----------
export function decalMaterial(tex) {
  return mat({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, uniforms: { tD: { value: tex } },
    vertexShader: `in vec2 aK; out vec3 vW,vN; out vec2 vUv; flat out vec2 vK; void main(){ vW=position; vN=normal; vUv=uv; vK=aK; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fragmentShader: COMMON + OUT + `in vec3 vW,vN; in vec2 vUv; flat in vec2 vK; uniform sampler2D tD; void main(){ vec4 t=texture(tD,vUv); if(abs(vW.y-uPit.y)<.6&&distance(vW.xz,uPit.xz)<uPit.w*1.15) discard; float d=length(cameraPosition-vW),a=t.a*vK.x*smoothstep(110.,70.,d); if(a<.01) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
      Surf s; s.alb=t.rgb/max(t.a,.02); s.alb*=s.alb; s.n=N; s.emi=vec3(0.); s.rough=mix(.85,.35,uWet*step(.5,N.y)); s.metal=0.; s.ao=1.; s.spec=vK.y; oCol=vec4(shade(s,vW,N,V,vec3(0.),0.,0.),a); }` });
}

export { mat as makeMat, OUT }; // dla js/delivery.js

// kałuże wypalone do tekstury obejmującej miasto (ten sam wzór co puddleAt), żeby jezdnia nie liczyła szumu w każdym pikselu
export function bakePuddles(r) {
  const R = G.uCityR.value, W = LITE ? 1024 : 2048, H = LITE ? 768 : 1536, t = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, format: THREE.RedFormat, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }), sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...G }, depthTest: false, vertexShader: 'out vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: COMMON + OUT + 'in vec2 v; void main(){ oCol=vec4(fbm((v/uCityR.zw+uCityR.xy)*.16+7.3)); }' }));
  q.frustumCulled = false; sc.add(q); const o = r.getRenderTarget(); r.setRenderTarget(t); r.render(sc, new THREE.Camera()); r.setRenderTarget(o); q.geometry.dispose(); q.material.dispose(); G.uPud.value = t.texture; return R;
}
