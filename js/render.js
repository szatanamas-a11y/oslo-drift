// Potok renderowania: cień bliski + daleki, odbicie płaskie, scena HDR (MSAA),
// mgła wolumetryczna + SSAO w połowie rozdzielczości, bloom, ACES.
import * as THREE from 'three';
import { COMMON, NOISE } from './glsl.js';
import { Lens } from './lens.js';
import { G, depthMaterial } from './materials.js';
import { LITE } from './lite.js';

const HF = THREE.HalfFloatType, VS = 'out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
// gi: promienie odbitego światła na piksel, dof: pierścienie próbek głębi ostrości (0 = wyłączone)
// ev: co ile klatek odświeżać odbicia, at: rozdzielczość mgły i AO względem obrazu, blur: próbki rozmycia pędu
export const TIERS = [
  { name: 'niska', px: 0.50e6, msaa: 0, steps: 6, refl: 0.26, shadow: 1024, bloom: 4, ao: 4, blur: 6, ev: 2, at: .34, gi: 0, dof: 0 },
  { name: 'średnia', px: 0.82e6, msaa: 2, steps: 6, refl: 0.33, shadow: 1536, bloom: 5, ao: 5, blur: 7, ev: 2, at: .36, gi: 0, dof: 2 },
  { name: 'wysoka', px: 1.4e6, msaa: 4, steps: 13, refl: 0.45, shadow: 2048, bloom: 5, ao: 8, blur: 10, ev: 1, at: .5, gi: 2, dof: 3 },
  { name: 'ultra', px: 2.9e6, msaa: 4, steps: 20, refl: 0.6, shadow: 2048, bloom: 6, ao: 11, blur: 12, ev: 1, at: .5, gi: 3, dof: 4 },
];
if (LITE) Object.assign(TIERS[0], { name: 'lekka', px: .36e6, steps: 4, refl: .05, shadow: 1024, bloom: 4, ao: 0, blur: 4, at: .30 });

const FOG = /* glsl */`
uniform vec4 uFog;            // gęstość, wysokość, zamglenie stałe, siła światła
uniform vec3 uCam; uniform mat4 uIP,uCW; uniform highp sampler2D tDepth; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 rayV(vec2 uv){ vec4 p=uIP*vec4(uv*2.-1.,1.,1.); return p.xyz/-p.z; }
float optD(float y0,float dy,float t){ float a=max(y0,0.)/uFog.y; float k=dy*t/uFog.y; float e=abs(k)<1e-3?1.:(1.-exp(-clamp(k,-20.,40.)))/k; return uFog.x*exp(-a)*e*t+uFog.z*t; }
`;

export class Pipeline {
  constructor(renderer, scene) {
    this.r = renderer; this.scene = scene; this.depthMat = depthMaterial();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad); this.qc = new THREE.Camera();
    this.shCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 900); this.refCam = new THREE.PerspectiveCamera(); this.bias = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1);
    this.farRT = this.shadowRT(2048); this.dirtyFar = true;
    this.u = { uFog: { value: new THREE.Vector4(.004, 18, .0004, 1) }, uCam: { value: new THREE.Vector3() }, uIP: { value: new THREE.Matrix4() }, uCW: { value: new THREE.Matrix4() }, tDepth: { value: null }, uNF: { value: new THREE.Vector2() } };
    const fs = (uniforms, body, defs) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: 'layout(location=0) out vec4 o; in vec2 vUv;\nfloat fin1(float v){ return (floatBitsToUint(v)&0x7f800000u)==0x7f800000u?0.:v; }\nvec3 fin(vec3 c){ return vec3(fin1(c.r),fin1(c.g),fin1(c.b)); }\n' + body, uniforms, depthTest: false, depthWrite: false, defines: { ...defs, ...(LITE ? { LITE: 1 } : {}) } });
    this.mAtmo = fs({ ...G, ...this.u, uRes: { value: new THREE.Vector2() }, uSteps: { value: 8 }, uAO: { value: 6 }, uGI: { value: 0 }, uGK: { value: 1 }, uPj: { value: new THREE.Vector2() }, tS: { value: null } }, COMMON + FOG + `uniform vec2 uRes,uPj; uniform sampler2D tS; uniform int uSteps,uAO,uGI; uniform float uGK; // liczba kroków jako uniform: zmiana jakości nie kompiluje shaderów w trakcie jazdy
      vec3 vp(vec2 uv){ return rayV(uv)*linZ(textureLod(tDepth,uv,0.).r); }
      void main(){
        float d=textureLod(tDepth,vUv,0.).r; float z=linZ(d); vec3 rv=rayV(vUv); float rl=length(rv); vec3 rd=mat3(uCW)*rv/rl; float t=z*rl;
        float j=ign(gl_FragCoord.xy);
        // --- mgła: marsz po promieniu z próbkowaniem mapy cieni i mapy latarni ---
        const float MAXD=120.; float tm=min(t,MAXD); vec3 L=vec3(0.); float Tr=1.; float c=dot(rd,uSunDir);
        float ph=mix(.08,(1.-.5776)/(12.566*pow(1.5776-1.52*c,1.5))*1.25,.8); vec3 amb=envDiff(vec3(0,1,0))*.30;
        float p0=0.; for(int i=0;i<uSteps;i++){ float f=(float(i)+1.)/float(uSteps); float p1=tm*f*f; float s=mix(p0,p1,j),ds=p1-p0; p0=p1; vec3 q=uCam+rd*s;
          float y=max(q.y,0.); float wisp=.45+1.1*tnoise(q.xz*.085+vec2(uTime*.12,q.y*.2-uTime*.05)); float den=(uFog.x*exp(-y/uFog.y)*wisp+uFog.z);
          vec3 ls; vec3 sc=(uShNearM*vec4(q,1.)).xyz; vec2 e=abs(sc.xy-.5); float sh; if(max(e.x,e.y)<.49) sh=texture(uShNear,sc); else sh=texture(uShFar,(uShFarM*vec4(q,1.)).xyz);
          vec4 cm=texture(uCity,(q.xz-uCityR.xy)*uCityR.zw); ls=uSunCol*ph*sh+amb*mix(cm.a,1.,clamp(q.y/20.,0.,1.))+cm.rgb*uLamp*.62*smoothstep(11.,5.5,q.y);
          vec3 h=q-uHeadP; float hd=length(h); float cs=dot(h/max(hd,.01),uHeadD); ls+=uHeadC*smoothstep(.86,.985,cs)*.10/(1.+hd*hd*.05);
          float a=den*ds; L+=Tr*(1.-exp(-a))*ls*uFog.w; Tr*=exp(-a); }
        if(t>MAXD){ float o1=optD(uCam.y,rd.y,MAXD),o2=optD(uCam.y,rd.y,min(t,d>=1.?2600.:t)); vec3 hc=skyGrad(normalize(vec3(rd.x,max(rd.y,0.)*.4+.03,rd.z)))*.8; L+=hc*(exp(-o1)-exp(-o2)); }
        // --- SSAO ---
        float ao=0.;
        #ifdef LITE
        ao=1.;
        #else
        if(z<70.){ vec2 px=1./uRes; vec3 P=rv*z; vec3 r=vp(vUv+vec2(px.x,0.)),l=vp(vUv-vec2(px.x,0.)),u=vp(vUv+vec2(0.,px.y)),b=vp(vUv-vec2(0.,px.y));
          vec3 dx=abs(r.z-P.z)<abs(P.z-l.z)?r-P:P-l,dy=abs(u.z-P.z)<abs(P.z-b.z)?u-P:P-b; vec3 n=normalize(cross(dx,dy)); float R=mix(.35,1.1,smoothstep(4.,16.,z)); float pr=min(R/z*.9,.22);
          for(int i=0;i<uAO;i++){ float a=(float(i)+j)*2.39996+j*6.28,q=sqrt((float(i)+.5)/float(uAO))*pr; vec3 v=vp(vUv+vec2(cos(a),sin(a)*uRes.x/uRes.y)*q)-P; float vv=dot(v,v); ao+=max(dot(v,n)-.012*z*.2-.01,0.)/(vv+.02*R)*smoothstep(R*R*2.2,0.,vv); }
          ao=1.-ao/float(uAO)*R*2.6; ao=.40+.60*smoothstep(-.35,1.,ao); /* zagłębienie ciemnieje, ale nigdy do czerni */ ao=mix(ao,1.,smoothstep(45.,70.,z));
          // --- śledzenie promieni po ekranie: z punktu lecą losowe promienie, a trafiona powierzchnia oddaje mu swoje światło i kolor ---
          if(uGI>0&&z<48.){ vec3 gi=vec3(0.),tb=normalize(cross(abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.),n)),bt=cross(n,tb),P0=P+n*(.012+.003*z);
            for(int k=0;k<uGI;k++){ float r1=fract(ign(gl_FragCoord.xy+vec2(37.,17.)*float(k+1))+float(k)*.618),r2=fract(ign(gl_FragCoord.yx+vec2(11.,53.)*float(k+1))+float(k)*.382),sn=sqrt(r2); vec3 w=normalize(tb*cos(r1*6.2832)*sn+bt*sin(r1*6.2832)*sn+n*sqrt(1.-r2));
              for(int i=0;i<9;i++){ float s=(float(i)+.35+.65*j)/9.; s=6.5*s*s+.02; vec3 H=P0+w*s; if(H.z>-.12) break; vec2 q=.5+.5*H.xy*uPj/-H.z; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; float dz=-H.z-linZ(textureLod(tDepth,q,0.).r); if(dz>.004*z&&dz<.16+.35*s){ vec2 eg=smoothstep(vec2(0.),vec2(.06),min(q,1.-q)); gi+=min(textureLod(tS,q,0.).rgb,vec3(5.))*eg.x*eg.y; break; } } }
            vec3 ab=textureLod(tS,vUv,0.).rgb; ab=ab/(max(ab.r,max(ab.g,ab.b))+.12); L+=gi/float(uGI)*ab*.60*uGK*smoothstep(48.,26.,z)*ao; } } else ao=1.;
        #endif

        o=vec4(L,ao); }`);
    this.mBlur = fs({ t: { value: null }, uPx: { value: new THREE.Vector2() }, ...this.u }, FOG + `uniform sampler2D t; uniform vec2 uPx;
      void main(){ float z=linZ(textureLod(tDepth,vUv,0.).r); vec4 s=vec4(0.); float w=0.; 
      #ifdef LITE
      for(int y=-1;y<1;y++)for(int x=-1;x<1;x++){ vec2 u=vUv+(vec2(x,y)+.5)*2.*uPx;
      #else
      for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){ vec2 u=vUv+(vec2(x,y)+.5)*uPx;
      #endif
      float q=linZ(textureLod(tDepth,u,0.).r); float k=1./(1.+abs(q-z)*22./z*2.); s+=textureLod(t,u,0.)*k; w+=k; } o=vec4(fin(s.rgb/w),fin1(s.a/w)); }`);
    const comb = FOG + `uniform sampler2D tS,tA; uniform vec2 uHalf; 

      #ifdef LITE
      vec4 atmo(vec2 uv,float z){ return textureLod(tA,uv,0.); }
      #else
      vec4 atmo(vec2 uv,float z){ vec2 q=uv/uHalf-.5; vec2 i=floor(q),f=q-i; vec4 s=vec4(0.); float w=0.; for(int k=0;k<4;k++){ vec2 g=vec2(k&1,k>>1); vec2 u=(i+g+.5)*uHalf; float d=linZ(textureLod(tDepth,u,0.).r); float b=(k%2==1?f.x:1.-f.x)*(k>1?f.y:1.-f.y)+.02; b/=1.+abs(d-z)*30./z; s+=textureLod(tA,u,0.)*b; w+=b; } return s/w; }
      #endif
      float trans(vec2 uv,float d){ float z=linZ(d); vec3 rv=rayV(uv); float l=length(rv); vec3 rd=mat3(uCW)*rv/l; return exp(-optD(uCam.y,rd.y,d>=1.?2600.:z*l)); }
      vec3 scene(vec2 uv){ float d=textureLod(tDepth,uv,0.).r; vec4 a=atmo(uv,linZ(d)); vec3 c=fin(textureLod(tS,uv,0.).rgb); float lum=dot(c,vec3(.3,.6,.1)); float ao=mix(a.a,1.,smoothstep(1.2,3.5,lum)); return c*ao*trans(uv,d)+a.rgb; }`;
    // głębia ostrości: najpierw obraz z mgłą i rozmiar plamki, potem zbieranie próbek w kształcie sześciolistnej przysłony
    const COC = 'uniform vec4 uDof; float coc(float z){ float d=z-uDof.x; return clamp(sign(d)*max(abs(d)-uDof.w,0.)/max(z,.1)*uDof.y,-uDof.z,uDof.z); }\n', dofU = this.uDof = { value: new THREE.Vector4(5, 0, 0, 0) };
    this.mCoc = fs({ ...this.u, uDof: dofU, tS: { value: null }, tA: { value: null }, uHalf: { value: new THREE.Vector2() } }, comb + COC + `void main(){ o=vec4(min(scene(vUv),vec3(22.)),coc(linZ(textureLod(tDepth,vUv,0.).r))); }`);
    this.mDof = fs({ t: { value: null }, uAsp: { value: 1 }, uRing: { value: 2 }, uDof: dofU }, COC + `uniform sampler2D t; uniform float uAsp; uniform int uRing;
      void main(){ vec4 c=textureLod(t,vUv,0.); vec3 s=c.rgb; float w=1.,near=0.,nw=1.; float R=uDof.z;
        for(int r=1;r<=uRing;r++){ int n=r*6; float fr=float(r)/float(uRing); for(int i=0;i<n;i++){ float a=(float(i)/float(n))*6.2832+.26,m=mod(a-.26,1.0472)-.5236; vec2 d=vec2(cos(a),sin(a))*fr*.866/cos(m); vec4 q=textureLod(t,vUv+d*R*vec2(1./uAsp,1.),0.); float sz=q.a>c.a?min(abs(q.a),max(abs(c.a),q.a<0.?abs(q.a):0.)):abs(q.a); float k=smoothstep(fr*R-R/float(uRing)*.7,fr*R,sz); s+=q.rgb*k; w+=k; near+=q.a<0.?k:0.; nw+=1.; } }
        o=vec4(s/w,clamp(near/nw*2.,0.,1.)); }`);
    // obraz z mgłą w połowie rozdzielczości i odległość w kanale alfa: rozmycie pędu bierze jedną próbkę zamiast trzech i nie liczy mgły od nowa
    this.mCmb = fs({ ...this.u, tS: { value: null }, tA: { value: null }, uHalf: { value: new THREE.Vector2() } }, comb + `void main(){ o=vec4(min(scene(vUv),vec3(22.)),linZ(textureLod(tDepth,vUv,0.).r)); }`);
    this.mPre = fs({ ...this.u, tS: { value: null }, tA: { value: null }, uHalf: { value: new THREE.Vector2() }, uPx: { value: new THREE.Vector2() } }, comb + `uniform vec2 uPx;
      #ifdef LITE
      #define PRE 2
      #else
      #define PRE 5
      #endif
      void main(){ vec3 s=vec3(0.); float w=0.; for(int i=0;i<PRE;i++){ vec2 q=i==0?vec2(0.):vec2(i==1||i==3?-1.:1.,i<3?-1.:1.); vec3 c=fin(textureLod(tS,vUv+q*uPx,0.).rgb); float d=textureLod(tDepth,vUv+q*uPx,0.).r; c=min(c,vec3(24.))*trans(vUv,d); float k=1./(1.+max(c.r,max(c.g,c.b))); s+=c*k; w+=k; } vec3 c=fin(s/w+textureLod(tA,vUv,0.).rgb*.6); float l=max(c.r,max(c.g,c.b)); float kn=clamp(l-.75,0.,.9); kn=kn*kn/3.6; o=vec4(c*max(kn,l-1.2)/max(l,1e-3),1.); }`);
    this.mDown = fs({ t: { value: null }, uPx: { value: new THREE.Vector2() } }, `uniform sampler2D t; uniform vec2 uPx; #define S(x,y) textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb
      void main(){ vec3 c=S(0.,0.)*.125+(S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))*.125+(S(-2.,0.)+S(2.,0.)+S(0.,-2.)+S(0.,2.))*.0625+(S(-2.,-2.)+S(2.,-2.)+S(-2.,2.)+S(2.,2.))*.03125; o=vec4(c,1.); }`.replace('#define', '\n#define').replace('.rgb\n', '.rgb\n'));
    this.mUp = fs({ t: { value: null }, uPx: { value: new THREE.Vector2() }, k: { value: 1 } }, `uniform sampler2D t; uniform vec2 uPx; uniform float k;
      vec3 S(float x,float y){ return textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb; }
      void main(){ o=vec4((S(0.,0.)*4.+(S(-1.,0.)+S(1.,0.)+S(0.,-1.)+S(0.,1.))*2.+S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))/16.*k,1.); }`);
    this.mUp.blending = THREE.AdditiveBlending; this.mUp.transparent = true;
    this.mFinal = fs({ ...this.u, tS: { value: null }, tA: { value: null }, tB: { value: null }, uHalf: { value: new THREE.Vector2() }, uExp: { value: 1 }, uSpd: { value: 0 }, uRush: { value: 0 }, uLite: { value: 0 }, tL: { value: null }, tC: { value: null }, uDof: this.uDof, tD: { value: null }, uNear: { value: 0 }, uTime: G.uTime, uFade: { value: 0 }, tW: { value: null }, uDrops: { value: 0 }, uGr: { value: 1 }, uBN: { value: 6 }, uMist: { value: new THREE.Vector3() }, uTint: { value: new THREE.Color(1, 1, 1) }, uC: { value: new THREE.Vector2(.5, .45) } }, NOISE + comb + `` + COC + `
      #ifdef LITE
      #define STK 4
      #else
      #define STK 10
      #endif
      uniform sampler2D tB,tW,tL,tD,tC; uniform float uDrops,uGr; uniform int uBN; uniform vec3 uMist; uniform float uExp,uSpd,uRush,uLite,uNear,uTime,uFade; uniform vec3 uTint; uniform vec2 uC;
      vec3 aces(vec3 c){ // ACES RRT+ODT, dopasowanie Stephena Hilla
        c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c; vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.432951)+.238081; c=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      // mikrokrople: siatka komórek, w każdej najwyżej jedna kropelka; znikają po kolei, gdy mgiełka schnie
      vec3 mist(vec2 u,float n){ vec2 q=u*n,c=floor(q); vec2 h=h22(c+uMist.y),f=fract(q)-.5-(h-.5)*.55; float s=h21(c*1.7+uMist.y+7.),lim=uMist.x*(.35+.65*smoothstep(1.15,.1,vUv.y+.25*abs(vUv.x-.5))); float r=mix(.13,.37,s*s)*smoothstep(lim,lim-.12,h21(c+uMist.y+31.)); float d=length(f); return r<.02?vec3(0.):vec3(f/r,1.)*smoothstep(r,r*.72,d); }
      // ile promienia zostaje do krawędzi obrazu: ślad ciągnie się za światłem, czyli ku punktowi, z którego przyleciało
      float room(vec2 r){ vec2 m=(step(0.,r)-vUv)/(r+sign(r)*1e-4+1e-6); return max(0.,min(m.x,m.y)); }
      void main(){ vec2 uv=vUv; vec4 dw=vec4(0.); float dm=0.; vec3 mi=vec3(0.); if(uMist.x>.01){ vec2 u=vUv*vec2(uMist.z,1.); mi=mist(u,28.); vec3 m2=mist(u+.37,54.); mi=mi.z>.0?mi:m2; } if(uDrops>.5){ dw=texture(tW,vUv); dm=smoothstep(.02,.30,dw.b); if(dm>0.) uv=clamp(vUv-(dw.rg-.5)*.16*dm,.003,.997); } if(dm<=0.) uv=clamp(uv-mi.xy*.062*mi.z,.003,.997); vec3 c=scene(uv); if(uDof.y>0.){ vec4 b=textureLod(tD,uv,0.); float k=abs(coc(linZ(textureLod(tDepth,uv,0.).r)))*float(textureSize(tDepth,0).y); c=mix(c,b.rgb,max(smoothstep(.5,2.2,k),b.a)); } vec2 r=vUv-uC; float e=dot(r,r);
        // rozmycie pędu: przy dodaniu gazu i dużej prędkości obraz rozciąga się od punktu, w który jedziesz
        float pz=linZ(textureLod(tDepth,uv,0.).r); float k=uSpd*smoothstep(.02,.30,e)*smoothstep(uNear,uNear+.5,pz); if(k>.015&&dm<.01){ vec3 s=vec3(0.); float j=ign(gl_FragCoord.xy+fract(uTime)*50.),wt=0.,kk=k*.42,rm=min(kk,room(r)); for(int i=0;i<uBN;i++){ float g=(float(i)+j)/float(uBN),w=1.-.15*g; float sd=rm-kk*g; vec4 q=textureLod(tC,vUv+r*sd,0.); w*=smoothstep(uNear-.15,uNear+.2,q.a)+.002; s+=min(q.rgb,vec3(sd>0.?12.:.55))*w; wt+=w; } c=mix(c,s/wt,smoothstep(.015,.10,k)); }
        // smużenie świateł: każda lampa, reflektor i witryna ciągnie się po torze ruchu; rośnie razem z uLite
        if(uLite>.01&&dm<.01){ vec3 st=vec3(0.); float j=ign(gl_FragCoord.yx+fract(uTime)*70.),L0=.08+1.92*uLite,L=min(L0,room(r)); for(int i=0;i<STK;i++){ float g=(float(i)+j)/float(STK); vec3 b=min(texture(tL,vUv+r*L*g).rgb,vec3(5.)); st+=b*(10./float(STK))*smoothstep(.16,.60,max(b.r,max(b.g,b.b)))*(1.-.80*g*L/L0); } c+=st*(L/L0)*(.15+.52*uLite)*smoothstep(0.,.18,uLite)*smoothstep(.0008,.03,e)*smoothstep(uNear-.1,uNear+.4,linZ(textureLod(tDepth,uv,0.).r)); }
        c+=texture(tB,uv).rgb*.85; if(dm>0.){ vec2 dn=dw.rg-.5; c*=mix(1.,.78+.40*dw.b,dm); c+=dm*(smoothstep(.09,.0,length(dn-vec2(-.13,.15)))*(.12+c*1.6)+smoothstep(.12,.36,-dn.y)*(.03+.35*c)); } else if(mi.z>0.){ c*=mix(1.,.84,mi.z); c+=mi.z*(smoothstep(.55,.0,length(mi.xy-vec2(-.35,.42)))*(.12+c*1.45)+smoothstep(.2,.9,-mi.y)*(.05+.40*c)); } if(uMist.x>.01){ float ve=uMist.x*(.35+.65*smoothstep(1.,.0,vUv.y+abs(vUv.x-.5)*.5))*(.75+.5*vnoise(vUv*vec2(uMist.z,1.)*5.+uMist.y)); c=c*(1.-.10*ve)+ve*(texture(tB,vUv).rgb*.32+vec3(.009,.010,.012)); } c*=uExp*uTint*(1.-e*.55);
        c=aces(c); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.08); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); { float fr=floor(uTime*24.); vec2 gp=gl_FragCoord.xy*uGr; float g1=h21(floor(gp)+fr*17.3)-.5,g2=
      #ifdef LITE
      0.,
      #else
      vnoise(gp*.45+fr*9.1)-.5,
      #endif
      lm=dot(c,vec3(.3,.6,.1)); c+=(g1*.052+g2*.050)*(.32+.78*uRush)*(.35+.65*smoothstep(1.,.15,lm))*smoothstep(-.02,.10,lm); } c+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.008; o=vec4(c*(1.-uFade),1.); }`);
    this.tier = -1; this.off = {}; this.lens = new Lens();
  }
  shadowRT(s) { const t = new THREE.WebGLRenderTarget(s, s, { generateMipmaps: false }); t.depthTexture = new THREE.DepthTexture(s, s, THREE.UnsignedIntType); t.depthTexture.compareFunction = THREE.LessEqualCompare; t.depthTexture.minFilter = t.depthTexture.magFilter = THREE.LinearFilter; return t; }
  // filtrowanie ukośne jest najdroższą częścią jezdni: na telefonie wystarczy słabsze, mapy nierówności prawie go nie potrzebują
  aniso(k) { const gl = this.r.getContext(), x = gl.getExtension('EXT_texture_filter_anisotropic'); if (!x || !this.tex || this.an === k) return; this.an = k; const mx = gl.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    for (const n in this.tex) for (const c of ['a', 'b']) { const t = this.tex[n][c], w = t && this.r.properties.get(t).__webglTexture; if (!w) continue; this.r.state.bindTexture(gl.TEXTURE_2D, w); gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(mx, c === 'a' ? [1, 2, 6, 8][k] : [1, 1, 2, 4][k])); } }
  setTier(k, s = 1) { this.tier = k; this.k = s; this.aniso(k); this.size(this.w, this.h, true); }
  size(w, h, force) {
    if (!force && w === this.w && h === this.h) return; this.w = w; this.h = h; const q = TIERS[this.tier]; if (!q || !w) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3), s = Math.min(dpr, Math.sqrt(q.px * (this.k || 1) / (w * h))), W = Math.max(2, Math.round(w * s)), H = Math.max(2, Math.round(h * s));
    this.r.setPixelRatio(1); this.r.setSize(W, H, false); this.W = W; this.H = H;
    for (const t of [this.main, this.refl, this.atA, this.atB, this.dfA, this.dfB, this.nearRT, ...(this.bl || [])]) t && (t.depthTexture?.dispose(), t.dispose());
    const o = { type: HF, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.main = new THREE.WebGLRenderTarget(W, H, { ...o, depthBuffer: true, samples: q.msaa }); this.main.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType);
    this.refl = new THREE.WebGLRenderTarget(Math.round(W * q.refl), Math.round(H * q.refl), { ...o, depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.lens.size(W, H); const hw = W >> 1, hh = H >> 1; const aw = this.aw = Math.round(W * q.at), ah = this.ah = Math.round(H * q.at); this.atA = new THREE.WebGLRenderTarget(aw, ah, o); this.atB = new THREE.WebGLRenderTarget(aw, ah, o); this.hw = hw; this.hh = hh; this.dfA = new THREE.WebGLRenderTarget(hw, hh, o); this.dfB = new THREE.WebGLRenderTarget(hw, hh, o);
    this.bl = []; for (let i = 0; i < q.bloom; i++) this.bl.push(new THREE.WebGLRenderTarget(Math.max(1, hw >> i), Math.max(1, hh >> i), o));
    this.nearRT = this.shadowRT(q.shadow); G.uShNear.value = this.nearRT.depthTexture; G.uShFar.value = this.farRT.depthTexture; G.uRefl.value = this.refl.texture;
    this.mAtmo.uniforms.uSteps.value = q.steps; this.mAtmo.uniforms.uAO.value = q.ao; this.mFinal.uniforms.uBN.value = q.blur; this.gi = q.gi; G.uQ.value = Math.min(2, this.tier); this.mDof.uniforms.uRing.value = q.dof || 2; this.fr = 0;
  }
  pass(m, t, clear) { this.quad.material = m; this.r.setRenderTarget(t); this.r.render(this.qs, this.qc); }
  shadow(rt, cx, cy, cz, half, mtx, filter) {
    const c = this.shCam, d = G.uSunDir.value, L = 330; c.left = c.bottom = -half; c.right = c.top = half; c.near = 1; c.far = 760; c.up.set(0, 1, 0);
    c.position.set(0, 0, 0).add(d); c.lookAt(0, 0, 0); c.updateMatrixWorld(); const q = new THREE.Vector3(cx, cy, cz).applyQuaternion(c.quaternion.clone().invert()), tx = 2 * half / rt.width; q.x = Math.round(q.x / tx) * tx; q.y = Math.round(q.y / tx) * tx; q.applyQuaternion(c.quaternion);
    c.position.copy(q).addScaledVector(d, L); c.updateMatrixWorld(); c.updateProjectionMatrix(); mtx.multiplyMatrices(this.bias, c.projectionMatrix).multiply(c.matrixWorldInverse);
    const far = rt === this.farRT; this.virt.show(far ? 'F' : LITE ? '-' : 'S'); if (!far && !LITE) this.virt.pick('S', c, 0); const hid = [], sw = []; this.scene.traverse(o => { if (!o.isMesh || !o.visible) return; if (o.userData.noShadow || !filter(o)) { o.visible = false; hid.push(o); } else { sw.push([o, o.material]); o.material = o.userData.depthMat || this.depthMat; } });
    this.r.setRenderTarget(rt); this.r.clear(); this.r.render(this.scene, c); for (const o of hid) o.visible = true; for (const [o, m] of sw) o.material = m;
  }
  reflect(cam) {
    const v = this.refCam, P = 0; cam.updateMatrixWorld(); const pos = new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld), dir = new THREE.Vector3(0, 0, -1).transformDirection(cam.matrixWorld), up = new THREE.Vector3(0, 1, 0).transformDirection(cam.matrixWorld);
    pos.y = 2 * P - pos.y; dir.y *= -1; up.y *= -1; v.position.copy(pos); v.up.copy(up); v.lookAt(pos.clone().add(dir)); v.projectionMatrix.copy(cam.projectionMatrix); v.updateMatrixWorld(); 
    G.uReflM.value.multiplyMatrices(this.bias, v.projectionMatrix).multiply(v.matrixWorldInverse);
    // płaszczyzna przycinania: nic spod asfaltu nie może trafić do lustra
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), .02).applyMatrix4(v.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), e = v.projectionMatrix.elements, q = new THREE.Vector4((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); cp.multiplyScalar(2 / cp.dot(q)); e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w; v.projectionMatrixInverse.copy(v.projectionMatrix).invert();
    this.virt.show('R'); this.virt.pick('R', v, this.refl.height * 1.5); const hid = []; this.scene.traverse(o => { if (o.visible && o.userData.noRefl) { o.visible = false; hid.push(o); } });
    this.r.setRenderTarget(this.refl); this.r.clear(); this.r.render(this.scene, v); for (const o of hid) o.visible = true;
  }
  // auta: pełny model tylko z bliska; w cieniach i odbiciach zawsze uproszczony
  lod(p, d, k = 2) { if (!this.rl) { this.rl = []; this.scene.traverse(o => o.userData.rlod && this.rl.push(o)); } for (const o of this.rl) o.geometry = o.userData.rlod[k === 1 && this.tier < 2 && o.userData.rlod[3] ? 3 : k]; for (const o of this.lods || (this.lods = this.scene.children.filter(o => o.userData.lod))) { const s = o.boundingSphere; o.geometry = o.userData.lod[p && (!o.frustumCulled || !s || s.center.distanceTo(p) < s.radius + d) ? 0 : 1]; } }
  render(cam, focus, o) {
    const r = this.r, q = TIERS[this.tier]; r.autoClear = false;
    this.lod(null, 0); cam.updateMatrixWorld(); this.trees?.update(cam, o.vis); this.kit?.update(cam); this.crowd?.draw(cam, o.vis);
    if (this.dirtyFar) { this.shadow(this.farRT, 432, 10, 250, 610, G.uShFarM.value, m => m.userData.static); this.dirtyFar = false; }
    if (!this.off.shadow) this.shadow(this.nearRT, focus.x, focus.y, focus.z, o.sh || 44, G.uShNearM.value, () => true);
    o.vis?.update(cam); const off = o.vis ? o.vis.groups.filter(g => g.mesh.visible && !g.mesh.userData.vis) : []; for (const g of off) g.mesh.visible = false; // zasłonięte: poza odbiciem i obrazem, ale cień dalej rzucają
    if (!LITE && this.fr++ % q.ev === 0 && !this.off.refl) this.reflect(cam);
    this.lod(cam.position, 34, o.sh ? 0 : 1); // na ekranie wyboru postać w pełnej siatce
    cam.updateMatrixWorld(); this.virt.show(this.off.virt ? '-' : 'M'); this.virt.pick('M', cam, this.H);
    r.setRenderTarget(this.main); r.clear(); r.render(this.scene, cam); for (const g of off) g.mesh.visible = true;
    if (this.off.post) { this.mDown.uniforms.t.value = this.main.texture; this.pass(this.mDown, null); return; }
    const u = this.u; u.uCam.value.setFromMatrixPosition(cam.matrixWorld); u.uIP.value.copy(cam.projectionMatrixInverse); u.uCW.value.copy(cam.matrixWorld); u.uNF.value.set(cam.near, cam.far); u.tDepth.value = this.main.depthTexture;
    this.mAtmo.uniforms.uRes.value.set(this.aw, this.ah); this.mAtmo.uniforms.tS.value = this.main.texture; const gk = o.gi ?? 1; this.mAtmo.uniforms.uGI.value = gk > .01 ? this.gi : 0; this.mAtmo.uniforms.uGK.value = gk; this.mAtmo.uniforms.uPj.value.set(cam.projectionMatrix.elements[0], cam.projectionMatrix.elements[5]); this.pass(this.mAtmo, this.atA);
    this.mBlur.uniforms.t.value = this.atA.texture; this.mBlur.uniforms.uPx.value.set(1 / this.aw, 1 / this.ah); this.pass(this.mBlur, this.atB);
    const dk = o.dof && q.dof ? o.dof : null; this.uDof.value.set(dk ? dk[0] : 5, dk ? dk[1] : 0, dk ? dk[2] : 0, dk ? dk[3] : 0);
    if (dk) { const k = this.mCoc.uniforms; k.tS.value = this.main.texture; k.tA.value = this.atB.texture; k.uHalf.value.set(1 / this.aw, 1 / this.ah); this.pass(this.mCoc, this.dfA); this.mDof.uniforms.t.value = this.dfA.texture; this.mDof.uniforms.uAsp.value = this.W / this.H; this.pass(this.mDof, this.dfB); }
    if (o.speed > .012) { const k = this.mCmb.uniforms; k.tS.value = this.main.texture; k.tA.value = this.atB.texture; k.uHalf.value.set(1 / this.aw, 1 / this.ah); this.pass(this.mCmb, this.dfA); this.mFinal.uniforms.tC.value = this.dfA.texture; }
    const h = this.mPre.uniforms; h.tS.value = this.main.texture; h.tA.value = this.atB.texture; h.uHalf.value.set(1 / this.aw, 1 / this.ah); h.uPx.value.set(1 / this.W, 1 / this.H); this.pass(this.mPre, this.bl[0]);
    for (let i = 1; i < q.bloom; i++) { this.mDown.uniforms.t.value = this.bl[i - 1].texture; this.mDown.uniforms.uPx.value.set(1 / this.bl[i - 1].width, 1 / this.bl[i - 1].height); this.pass(this.mDown, this.bl[i]); }
    for (let i = q.bloom - 1; i > 0; i--) { this.mUp.uniforms.t.value = this.bl[i].texture; this.mUp.uniforms.k.value = .72; this.mUp.uniforms.uPx.value.set(1 / this.bl[i].width, 1 / this.bl[i].height); this.pass(this.mUp, this.bl[i - 1]); }
    const f = this.mFinal.uniforms; f.tS.value = this.main.texture; f.tA.value = this.atB.texture; f.tB.value = this.bl[0].texture; f.tL.value = this.bl[1].texture; f.tD.value = this.dfB.texture; f.uHalf.value.set(1 / this.aw, 1 / this.ah); f.uSpd.value = o.speed; f.uRush.value = o.rush || 0; f.uLite.value = o.lite || 0; f.uNear.value = o.near || 0; f.uFade.value = o.fade; f.uGr.value = Math.min(1, 720 / this.H); // ziarno ma stałą wielkość niezależnie od rozdzielczości
    f.uDrops.value = this.lens.d.length ? 1 : 0; f.uMist.value.set(this.lens.mist, this.lens.seed, this.lens.m.uniforms.uAsp.value); if (this.lens.d.length) { this.lens.render(r); f.tW.value = this.lens.rt.texture; } this.pass(this.mFinal, null);
  }
}
