// Wspólne fragmenty GLSL: szum, niebo, cienie, BRDF, kaustyka i mgła powierzchniowa.
export const NOISE = /* glsl */`
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec3 h23(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`;

export const COMMON = NOISE + /* glsl */`
// Szum z tekstury 256x256: jedno próbkowanie zamiast czterech haszy, ważne na telefonie.
uniform sampler2D uNoise,uFb;
float tnoise(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return textureLod(uNoise,(i+f+.5)/256.,0.).r; }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*tnoise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
#define PI 3.14159265
uniform vec3 uSunDir,uSunCol,uZen,uHor,uGlow,uGnd,uRim;
uniform float uTime,uLamp,uWet,uCaus;
uniform highp sampler2DShadow uShNear,uShFar;
uniform mat4 uShNearM,uShFarM;
uniform sampler2D uCity;       // rgb: światło latarni na ziemi, a: widoczność nieba (AO miasta)
uniform vec4 uCityR;           // minx, minz, 1/sx, 1/sz
uniform vec3 uHeadP,uHeadD,uHeadC,uTailP,uTailC;

vec3 skyGrad(vec3 d){
  float y=max(d.y,0.);
  vec3 c=mix(uHor,uZen,1.-exp(-y*3.4));
  float s=max(dot(d,uSunDir),0.);
  float az=max(dot(normalize(d.xz+1e-4),normalize(uSunDir.xz)),0.);
  c+=uGlow*(pow(s,5.)*.32+pow(s,48.)*.9)+uGlow*exp(-y*7.)*az*az*.5;
  return c;
}
uniform sampler2D uSkyT; uniform float uQ; // uQ: 0 niska, 1 średnia, 2 wysoka
vec3 skyMap(vec3 d){ d.y=max(d.y,0.); vec2 p=d.xz/(abs(d.x)+d.y+abs(d.z)); return textureLod(uSkyT,vec2(p.x+p.y,p.x-p.y)*.4922+.5,0.).rgb; }
// niebo widziane w odbiciu: rozmyte szorstkością, z linią zabudowy u dołu
vec3 envSpec(vec3 d,float r,float vis){
  float w=.04+r*.7;
  vec3 up=skyMap(vec3(d.x,max(d.y,0.)+r*.25,d.z));
  vec3 bld=uHor*.16+uGnd*.35+uLamp*vec3(.32,.2,.1)*.12;
  float hz=.42*(1.-vis)+.08;
  float k=smoothstep(hz-w,hz+w,d.y);
  vec3 c=mix(bld,up,k);
  return mix(uGnd,c,smoothstep(-w,w,d.y+.03));
}
vec3 envDiff(vec3 n){
  float t=n.y*.5+.5;
  vec3 s=mix(uHor,uZen,.55)+uGlow*.10*max(dot(n,normalize(vec3(uSunDir.x,.35,uSunDir.z))),0.);
  return mix(uGnd,s,t*t*(3.-2.*t));
}
float shTap(highp sampler2DShadow t,vec3 c){ return texture(t,c); }
float sunShadow(vec3 wp,vec3 n){
  float sl=1.-max(dot(n,uSunDir),0.);
  vec3 q=wp+n*(.035+.09*sl);
  vec3 c=(uShNearM*vec4(q,1.)).xyz;
  vec2 e=abs(c.xy-.5)*2.; float edge=smoothstep(.98,.86,max(e.x,e.y));
  float near=1.,far=1.;
  if(edge>0.){
    float px=1.25/float(textureSize(uShNear,0).x); near=0.;
    c.z-=.0004;
    // cztery dwuliniowe próbki o wagach stożka 3x3 zamiast dziewięciu
    if(uQ<.5||distance(wp,cameraPosition)>34.) near=4.*shTap(uShNear,c); else near=shTap(uShNear,vec3(c.xy+vec2(-.95,-.95)*px,c.z))+shTap(uShNear,vec3(c.xy+vec2(.95,-.95)*px,c.z))+shTap(uShNear,vec3(c.xy+vec2(-.95,.95)*px,c.z))+shTap(uShNear,vec3(c.xy+vec2(.95,.95)*px,c.z));
    near*=.25;
  }
  if(edge<1.){
    vec3 f=(uShFarM*vec4(wp+n*.55,1.)).xyz; float px=1./float(textureSize(uShFar,0).x);
    if(uQ<1.5) far=shTap(uShFar,f); else far=.25*(shTap(uShFar,vec3(f.xy+vec2(-.6,-.6)*px,f.z))+shTap(uShFar,vec3(f.xy+vec2(.6,-.6)*px,f.z))
            +shTap(uShFar,vec3(f.xy+vec2(-.6,.6)*px,f.z))+shTap(uShFar,vec3(f.xy+vec2(.6,.6)*px,f.z)));
  }
  return mix(far,near,edge);
}
vec4 cityMap(vec3 wp,vec3 n){ return texture(uCity,(wp.xz+n.xz*1.6-uCityR.xy)*uCityR.zw); }

float ggx(float nh,float a){ float d=nh*nh*(a*a-1.)+1.; return a*a/(PI*d*d+1e-5); }
float vis_(float nl,float nv,float a){ float k=a*.5+.04; return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k)); }
vec3 fSchlick(vec3 f0,float c){ return f0+(1.-f0)*pow(1.-c,5.); }

// Kaustyka: suma fal składanych przez zaburzanie dziedziny
float caustic(vec2 p){
  p=mod(p*1.1,6.28318)-250.; vec2 i=p; float c=1.,T=uTime*.55+23.;
  for(int n=0;n<4;n++){ float t=T*(1.-3.5/float(n+1));
    i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));
    c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005))); }
  c/=4.; c=1.17-pow(c,1.4); return pow(abs(c),8.);
}

// widoczność Smitha z korelacją wysokości; całkowany współczynnik odbicia otoczenia (Karis); połysk włókien (Charlie)
float visS(float nl,float nv,float a){ float a2=a*a; return .5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2)+1e-4); }
vec2 envAB(float nv,float r){ vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float k=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y; return vec2(-1.04,1.04)*k+q.zw; }
float charlie(float nh,float r){ float i=1./max(r,.07),s=max(1.-nh*nh,.008); return (2.+i)*pow(s,i*.5)*.159; }
// światła ulicy w lakierze: promień odbity trafia w płaszczyznę latarni (mapa miasta wie, gdzie która świeci) albo w fasadę z oświetlonymi oknami
vec3 street(vec3 p,vec3 r){
  vec3 c=vec3(0.); float up=smoothstep(.03,.22,r.y);
  if(up>0.){ float t=min((7.4-p.y)/max(r.y,.03),70.); vec3 m=texture(uCity,(p.xz+r.xz*t-uCityR.xy)*uCityR.zw).rgb; float l=max(m.r,max(m.g,m.b)); c=m*l*l*up*exp(-t*.025)*11.; }
  float h=max(length(r.xz),.15); vec3 q=p+r*(9.5/h); if(q.y>.6&&q.y<17.){ vec2 u=vec2(dot(q.xz,vec2(.37,.31)),(q.y-.6)*.3),f=abs(fract(u)-.5); vec2 id=floor(u); c+=vec3(1.,.70,.40)*step(.52,h21(id))*(.5+h21(id+7.))*smoothstep(.40,.28,f.x)*smoothstep(.42,.30,f.y)*4.5*(1.-.8*step(1.,id.y)*step(h21(id+3.),.4)); }
  return c*uLamp; }
float gCoat=0.,gSheen=0.; // dodatkowe warstwy materiału: bezbarwny lakier i meszek tkaniny
struct Surf{ vec3 alb,n,emi; float rough,metal,ao,spec; };
// Jedno wspólne oświetlenie: słońce + cień, niebo, latarnie z mapy, reflektor
vec3 shade(Surf s,vec3 wp,vec3 gn,vec3 v,vec3 reflCol,float reflK,float kick){
  vec4 cm=cityMap(wp,gn);
  float hgt=clamp(wp.y/22.,0.,1.);
  float vis=mix(cm.a,1.,hgt);
  vec3 f0=mix(vec3(.04)*s.spec,s.alb,s.metal), dif=s.alb*(1.-s.metal);
  float nv=max(dot(s.n,v),.001),a=max(s.rough*s.rough,.003);
  vec3 col=vec3(0.);
  float nl=dot(s.n,uSunDir);
  if(nl>0. && uSunDir.y>0.){
    float sh=sunShadow(wp,gn)*smoothstep(-.02,.12,dot(gn,uSunDir));
    vec3 h=normalize(v+uSunDir); float nh=max(dot(s.n,h),0.);
    vec3 F=fSchlick(f0,max(dot(v,h),0.));
    col+=(dif/PI*(1.-F)+F*min(ggx(nh,a)*visS(nl,nv,a),18.))*uSunCol*nl*sh*mix(1.,s.ao,.35);
    if(gCoat>0.){ float nhc=max(dot(gn,h),0.),nlc=max(dot(gn,uSunDir),0.),fc=(.04+.96*pow(1.-max(dot(v,h),0.),5.))*gCoat; col=col*(1.-fc)+fc*min(ggx(nhc,.0064)*visS(max(nlc,.02),max(dot(gn,v),.02),.0064),24.)*uSunCol*nlc*sh; }
    if(gSheen>0.) col+=gSheen*(dif*.6+.012)*charlie(nh,.45)/(4.*(nl+nv-nl*nv)+.05)*uSunCol*nl*sh;
  }
  float ao=s.ao*vis;
  col+=dif*envDiff(s.n)*ao;
  vec3 lamp=cm.rgb*uLamp*exp(-max(wp.y-1.,0.)*.16);
  float up=.35+.65*max(s.n.y*.8+.2,0.); if(gn.y<.5) up=.55+.3*s.n.y;
  col+=dif*lamp*up*s.ao;
  float gz=1.-s.rough;
  #ifdef RIDER
  gz*=s.rough>.4?.35*gz:1.;                 // matowa tkanina i skóra nie błyszczą na obrzeżach
  // latarnie jako prawdziwe światło kierunkowe: kierunek z gradientu mapy, więc jasna strona wędruje po ciele
  vec4 gx0=cityMap(wp+vec3(3.,0.,0.),vec3(0.)),gx1=cityMap(wp-vec3(3.,0.,0.),vec3(0.)),gz0=cityMap(wp+vec3(0.,0.,3.),vec3(0.)),gz1=cityMap(wp-vec3(0.,0.,3.),vec3(0.));
  vec3 lw=vec3(.33); vec2 gr=vec2(dot(gx0.rgb-gx1.rgb,lw),dot(gz0.rgb-gz1.rgb,lw)); float gm=dot(gx0.rgb+gx1.rgb+gz0.rgb+gz1.rgb,lw)*.5+1e-3;
  vec3 Ll=normalize(vec3(gr.x/gm*2.2,.9,gr.y/gm*2.2)); vec3 lc=cm.rgb*uLamp; float ll=max(dot(s.n,Ll),0.);
  col+=dif*lc*(ll*1.5-up*.55)*s.ao; vec3 hL=normalize(v+Ll); col+=f0*min(ggx(max(dot(s.n,hL),0.),max(a,.012))*vis_(max(ll,.02),nv,a),14.)*lc*ll*s.ao;
  // światło odbite od jezdni oświetla ciało od dołu
  col+=dif*(uSunCol*max(uSunDir.y,0.)*.045*sunShadow(vec3(wp.x,.05,wp.z),vec3(0.,1.,0.))+lc*.10)*max(-s.n.y*.5+.5,0.)*s.ao;
  #endif
  vec3 r=reflect(-v,s.n);
  vec2 AB=envAB(nv,s.rough); float gk=gz/max(1.-s.rough,.02); vec3 F=f0*AB.x+AB.y*min(s.spec,1.)*min(gk,1.); F*=1.+f0*(1./max(AB.x+AB.y,.2)-1.); // wielokrotne odbicia: szorstki metal nie ciemnieje
  vec3 env=envSpec(r,s.rough,vis)*mix(.35,1.,s.ao)*mix(vis,1.,.35)+lamp*.25;
  col+=F*mix(env,reflCol,reflK);
  if(gCoat>0.){ float nc=max(dot(gn,v),.001),fc=(.04+.96*pow(1.-nc,5.))*gCoat; col=mix(col,(envSpec(reflect(-v,gn),.05,vis)*mix(vis,1.,.35)+lamp*.25
    #ifndef RIDER
    +street(wp,reflect(-v,gn))
    #endif
    )*mix(.35,1.,s.ao),fc); }
  if(gSheen>0.) col+=gSheen*(dif*.8+.01)*pow(1.-nv,3.)*(envDiff(s.n)*ao+lamp*.5);
  // reflektor motocykla
  vec3 L=uHeadP-wp; float d2=dot(L,L); L*=inversesqrt(d2);
  float cone=dot(-L,uHeadD); float sp=smoothstep(.80,.985,cone);
  float hl=max(dot(s.n,L),0.);
  vec3 hh=normalize(v+L);
  col+=(dif/PI+f0*min(ggx(max(dot(s.n,hh),0.),max(a,.02))*.25,4.))*uHeadC*sp*hl/(1.+d2*.055);
  #ifndef RIDER
  vec3 LT=uTailP-wp; float dt2=dot(LT,LT);
  col+=dif*uTailC*max(dot(s.n,LT*inversesqrt(dt2)),0.)/(.25+dt2*2.);
  #endif
  // rimlight Fresnela
  float rim=pow(1.-nv,3.2)*kick;
  col+=rim*uRim*(.25+.75*max(dot(s.n,normalize(uSunDir+vec3(0,.7,0)))*.5+.5,0.))*(.35+.65*vis);
  return col+s.emi;
}
// kaustyka na wszystkim, co jest pod wodą albo tuż nad nią przy nabrzeżu
vec3 waterFx(vec3 col,vec3 alb,vec3 wp,vec3 n,float sh){
  float y=wp.y+1.1;                   // lustro wody jest na -1.1
  if(uCaus<.5||y>2.2) return col;
  vec2 q=wp.xz*.42+n.xz*wp.y*.5;
  float c=caustic(abs(n.y)<.5?vec2(dot(wp.xz,vec2(.42,.31)),wp.y*.75):q);
  if(y<0.){
    float depth=-y; vec3 ab=exp(-depth*vec3(.62,.2,.16));
    return col*ab+max(alb,vec3(.18))*(uSunCol*.42+uHor*1.1)*c*2.2*ab*smoothstep(0.,.35,depth);
  }
  return col+alb*(uSunCol*.34+uHor*1.2+uLamp*vec3(.25,.2,.12))*c*exp(-y*1.25)*(abs(n.y)<.5?1.:0.);
}
`;

export const VERT_COMMON = /* glsl */`
#ifdef SKIN
in vec4 aBi,aBw; in vec3 aRest; 
#ifndef NB
#define NB 10
#endif
uniform mat4 uB[NB];
mat4 skinM(){ return uB[int(aBi.x+.5)]*aBw.x+uB[int(aBi.y+.5)]*aBw.y+uB[int(aBi.z+.5)]*aBw.z+uB[int(aBi.w+.5)]*aBw.w; }
#endif
#ifdef PHOTO
in vec4 aJ; uniform vec4 uWind; // x siła wiatru 0..1, z faza powolnego oddechu, y i w: wychylenie całej poły i jej skręt na boki (sprężyny liczone w rider.js)
// gruba skóra: kurtka nadyma się jako jedna sztywna skorupa, a poły biją jak na zawiasie: całe, ciężko, bez fałdek; wierzch i podszewka idą razem
vec3 jk(vec3 q){ float w=uWind.x*(1.+.035*sin(uWind.z)),bk=smoothstep(.06,-.04,q.z),up=smoothstep(1.34,1.15,q.y); vec2 a=q.xz-vec2(0.,.03); a/=max(length(a),.03);
  if(aJ.x+aJ.y+aJ.z<.02) return q.y>1.10&&q.y<1.195&&q.z<.06&&abs(q.x)<.18?-vec3(a.x,0.,a.y)*.016*smoothstep(1.10,1.15,q.y):vec3(0.); // tułów pod kurtką odrobinę cofnięty, żeby nie przebijał
  vec3 o=vec3(a.x*.55,0.,a.y)*mix(.018,.046,bk)*up*aJ.x; o.y+=.050*bk*smoothstep(1.30,1.09,q.y)*aJ.x;
  o+=vec3(clamp(q.x*14.,-1.,1.)*.014,.012,.0)*aJ.z*smoothstep(1.40,1.10,q.y); o=(o+vec3(0.,.004,-.005)*aJ.w)*w;
  float hg=smoothstep(1.33,1.07,q.y); hg*=hg; float sd=clamp(q.x*6.,-1.,1.),f=uWind.y+uWind.w*sd; // zawias na wysokości łopatek
  o+=(vec3(a.x*.024,.022*bk+.006,a.y*mix(.014,.046,bk))*hg*aJ.x+vec3(0.,.014,0.)*hg*aJ.z)*f; return o; }
// przednie poły otwierają się na boki jak skrzydła drzwi: zawias pod pachą, dół odchodzi najdalej
float jkA(vec3 q){ float sd=q.x<0.?-1.:1.; return sd*clamp(uWind.x*1.15+min(uWind.x*3.,.55)+(uWind.y*.50+uWind.w*sd*.70)*min(uWind.x*2.5,1.),0.,2.15)*smoothstep(1.34,1.15,q.y)*smoothstep(.02,.16,aJ.z); }
vec2 rot(vec2 v,float a){ float c=cos(a),s=sin(a); return vec2(v.x*c+v.y*s,v.y*c-v.x*s); }
vec3 jkD(vec3 p,vec3 q){ if(aJ.z<.03) return p; float a=jkA(q); vec2 h=vec2(q.x<0.?-.142:.142,.085); float k=smoothstep(0.,1.2,abs(a)); p.xz=h+rot(p.xz-h,a)*(1.+.95*k); p.x+=sign(q.x)*.030*k; return p; }
vec3 jkN(vec3 q,vec3 n){ if(aJ.x+aJ.z<.004) return n; vec3 t=normalize(cross(abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.),n)),b=cross(n,t),o=jk(q); float e=.012; return normalize(n-t*dot(n,jk(q+t*e)-o)/e-b*dot(n,jk(q+b*e)-o)/e); }
#endif
#ifdef PHOTO
// linia pasa spodenek: z przodu niżej, z tyłu wyżej
float waistY(vec3 q){ float c=q.z/max(length(q.xz),.02); return .976-.027*c+.012*(1.-c*c); }
#endif
vec4 wpos(){
  vec4 p=vec4(position,1.);
  #ifdef PHOTO
    // spodenki mają grubość: materiał odstaje od ciała, więc na pasie i nogawkach widać prawdziwą krawędź
    if(position.y>.72&&position.y<1.02&&abs(position.x)<.24) p.xyz+=normal*.0045*smoothstep(.733,.740,position.y)*smoothstep(.004,-.003,position.y-waistY(position));
    p.xyz=jkD(p.xyz+jk(position),position);
  #endif
  #ifdef SKIN
    p=skinM()*p; p/=p.w; // suma wag po zaokrągleniu bywa różna od 1
  #endif
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
  #endif
  return modelMatrix*p;
}
vec3 wnrm(vec3 n){
  #ifdef PHOTO
    n=jkN(position,n); if(aJ.z>.03) n.xz=rot(n.xz,jkA(position));
  #endif
  #ifdef SKIN
    n=mat3(skinM())*n;
  #endif
  #ifdef USE_INSTANCING
    n=mat3(instanceMatrix)*n;
  #endif
  return normalize(mat3(modelMatrix)*n);
}
`;
