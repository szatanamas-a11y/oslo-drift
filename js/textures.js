// Proceduralne tekstury liczone na GPU przy starcie.
// Każdy materiał: A = albedo.rgb + wysokość, B = normalna.xy + szorstkość + ambient occlusion.
import * as THREE from 'three';

const TILE = /* glsl */`
precision highp float; in vec2 vUv; out vec4 o; uniform float uSeed;
float h(vec2 p){ vec3 q=fract(vec3(p.xyx+uSeed)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h2(vec2 p){ return vec2(h(p),h(p+71.7)); }
float n(vec2 p,float per){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  #define H(a) h(mod(i+a,per))
  return mix(mix(H(vec2(0)),H(vec2(1,0)),f.x),mix(H(vec2(0,1)),H(vec2(1)),f.x),f.y); }
float fbm(vec2 uv,float per,int oc){ float s=0.,a=.5,t=0.; for(int i=0;i<oc;i++){ s+=a*n(uv*per,per); t+=a; per*=2.; a*=.5; } return s/t; }
vec3 vor(vec2 p,float per){ vec2 i=floor(p),f=fract(p); float d1=9.,d2=9.,id=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 c=mod(i+g,per); vec2 r=g+h2(c)*.86+.07-f; float d=dot(r,r);
    if(d<d1){d2=d1;d1=d;id=h(c+3.3);} else if(d<d2)d2=d; }
  return vec3(sqrt(d1),sqrt(d2),id); }
float box(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
`;

const DEFS = {
  asphalt: { rep: 2, rough: [0.94, 0.62], nrm: .8, body: `
    vec3 v=vor(uv*128.,128.); vec3 w=vor(uv*74.+.5,74.);
    float ag=smoothstep(.62,.12,v.x)*.6+smoothstep(.55,.1,w.x)*.5;
    float big=fbm(uv,4.,5);
    H=ag*.55+big*.4;
    A=mix(vec3(.052,.053,.058),vec3(.105,.103,.102),v.z*ag*.75+.35*big);` },
  paving: { rep: 3, rough: [0.85, 0.5], nrm: 3, body: `
    vec2 q=uv*vec2(4.,6.); float row=floor(q.y); q.x+=.5*mod(row,2.); vec2 id=vec2(mod(floor(q.x),4.),row);
    vec2 f=(fract(q)-.5)*vec2(1.,.6667); float d=box(f,vec2(.488,.322),.02);
    float s=h(id+9.); float g=fbm(uv,40.,3), b=fbm(uv,6.,4);
    float slab=smoothstep(.0,-.02,d); H=slab*(.72+.16*s)+g*.13;
    A=mix(vec3(.045,.043,.04),mix(vec3(.23,.23,.235),vec3(.34,.325,.31),s)*(.72+.35*g+.25*b),slab);` },
  cobble: { rep: 1.9, rough: [0.8, 0.38], nrm: 4.5, body: `
    vec2 q=uv*vec2(12.,16.); float row=floor(q.y); q.x+=.5*mod(row,2.)+.18*(h(vec2(row,2.))-.5);
    vec2 id=vec2(mod(floor(q.x),12.),row); vec2 f=fract(q)-.5; f+=(h2(id)-.5)*.07;
    float d=box(f,vec2(.43,.41),.2); float st=smoothstep(.03,-.24,d); float g=fbm(uv,50.,3); float s=h(id+4.);
    H=pow(st,.6)*(.72+.25*s)+g*.12;
    A=mix(vec3(.05,.046,.04),mix(vec3(.17,.17,.18),vec3(.36,.33,.31),s)*(.65+.6*g),smoothstep(.02,-.05,d));` },
  brick: { rep: 1.9, rough: [0.92, 0.72], nrm: 2.6, body: `
    vec2 q=uv*vec2(8.,24.); float row=floor(q.y); q.x+=.5*mod(row,2.); vec2 id=vec2(mod(floor(q.x),8.),row);
    vec2 f=(fract(q)-.5)*vec2(3.,1.); float d=box(f,vec2(1.42,.41),.07); float s=h(id+1.),g=fbm(uv,48.,3);
    float b=smoothstep(.03,-.05,d); H=b*(.7+.2*s)+g*.16;
    A=mix(vec3(.62,.6,.57)*(.8+.3*g),mix(vec3(.62,.48,.42),vec3(1.05,.95,.9),s)*(.72+.5*g),b);` },
  plaster: { rep: 5, rough: [0.95, 0.78], nrm: 1.3, body: `
    float g=fbm(uv,64.,3),m=fbm(uv,10.,5),l=fbm(uv*vec2(1.,1.),3.,5);
    float cr=smoothstep(.01,.0,abs(fbm(uv+.05*m,4.,5)-.5))*smoothstep(.55,.7,l);
    H=.5+.35*g+.3*m-.5*cr; A=vec3(.84+.18*m+.1*g)*(1.-.35*cr)*mix(vec3(1.),vec3(.88,.86,.82),smoothstep(.5,.75,l));` },
  tile: { rep: 2.4, rough: [0.8, 0.5], nrm: 4, body: `
    vec2 q=uv*vec2(10.,8.); vec2 id=mod(floor(q),vec2(10.,8.)); vec2 f=fract(q); float s=h(id),g=fbm(uv,40.,3);
    float w=.5+.5*cos((f.x-.5)*6.283); H=(w*.6+.25)*(.55+.45*(1.-f.y))+.08*g; 
    A=mix(vec3(.7),vec3(1.12),s)*(.7+.4*g)*mix(.45,1.,smoothstep(.0,.14,f.y)*smoothstep(0.,.25,w));` },
};

export function makeTextures(renderer, size, lite = false) { // lite: telefon, słabsze filtrowanie skośne (to ono najbardziej obciążało jezdnię)
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  const scene = new THREE.Scene(); scene.add(quad);
  const cam = new THREE.Camera();
  const vs = 'out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
  const mk = (s, type, an, srgb) => {
    const rt = new THREE.WebGLRenderTarget(s, s, {
      type, depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping,
      generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter,
    });
    rt.texture.anisotropy = Math.min(an, renderer.capabilities.getMaxAnisotropy()); if (srgb) rt.texture.internalFormat = 'SRGB8_ALPHA8';
    return rt;
  };
  const out = {}; let seed = 1;
  for (const [name, d] of Object.entries(DEFS)) {
    const h = mk(size, THREE.HalfFloatType, 1), a = mk(size, THREE.UnsignedByteType, lite ? 3 : 8, true), b = mk(size, THREE.UnsignedByteType, lite ? 1 : 4);
    const m1 = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: vs, uniforms: { uSeed: { value: seed++ * 13.7 } },
      fragmentShader: TILE + `void main(){ vec2 uv=vUv; vec3 A=vec3(1.); float H=0.; ${d.body} o=vec4(A,clamp(H,0.,1.)); }`,
    });
    quad.material = m1; for (const t of [h, a]) { renderer.setRenderTarget(t); renderer.render(scene, cam); } // h: dokładna wysokość do policzenia normalnych, a: mała wersja do gry
    // z mapy wysokości: normalna (Sobel), AO (różnica z rozmytą okolicą), szorstkość
    const m2 = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: vs,
      uniforms: { t: { value: h.texture }, k: { value: d.nrm }, r: { value: new THREE.Vector2(...d.rough) } },
      fragmentShader: `precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; uniform float k; uniform vec2 r;
      float H(vec2 d){ return textureLod(t,vUv+d/float(textureSize(t,0).x),0.).a; }
      void main(){ float s=float(textureSize(t,0).x)/512.;
        float dx=(H(vec2(1,-1)*s)+2.*H(vec2(1,0)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(-1,0)*s)+H(vec2(-1,1)*s));
        float dy=(H(vec2(-1,1)*s)+2.*H(vec2(0,1)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(0,-1)*s)+H(vec2(1,-1)*s));
        vec3 n=normalize(vec3(-vec2(dx,dy)*k*.5,1.));
        float h=H(vec2(0)),oc=0.; for(int i=0;i<16;i++){ float a=float(i)*2.4,q=(1.5+float(i)*.85)*s; oc+=max(H(vec2(cos(a),sin(a))*q)-h,0.); }
        o=vec4(n.xy*.5+.5,mix(r.x,r.y,h),clamp(1.-oc/16.*2.6,.12,1.)); }`,
    });
    quad.material = m2; renderer.setRenderTarget(b); renderer.render(scene, cam);
    out[name] = { a: a.texture, b: b.texture, rep: d.rep };
    m1.dispose(); m2.dispose(); h.dispose();
  }
  renderer.setRenderTarget(null);
  return out;
}

// Chmura liści (alfa) i atlas szyldów: rysowane na canvasie
export function leafTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 150; i++) {
    const a = R() * 6.28, r = Math.sqrt(R()) * 104, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, z = 9 + R() * 9;
    const l = 130 + R() * 125 | 0; g.fillStyle = `rgb(${l},${l},${l})`;
    g.save(); g.translate(x, y); g.rotate(R() * 6.28); g.beginPath();
    g.moveTo(0, -z); g.quadraticCurveTo(z * .75, -z * .1, 0, z); g.quadraticCurveTo(-z * .75, -z * .1, 0, -z); g.fill(); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}

export const SIGNS = ['KAFFEBAR', 'BAKERI', 'BOKHANDEL', 'APOTEK', 'SYKKEL', 'VINMONOPOL', 'KINO', 'FRISØR', 'PLATEBAR', 'FISK & SKALL',
  'HOTELL', 'BLOMSTER', 'RAMEN', 'KLÆR', 'MATHALL', 'GALLERI', 'JAZZKJELLER', 'OPTIKER', 'BURGER', 'MUSEUM', 'BAR', 'ISKREM', 'VERKSTED', 'TEATER'];
export function signTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const col = ['#ffd9a0', '#ff5a3c', '#7fe0ff', '#fff4e0', '#ffcf3a', '#ff7ab0', '#9dffcf'];
  SIGNS.forEach((s, i) => {
    const x = (i % 2) * 512 + 256, y = (i >> 1) * 85.33 + 42.6;
    const f = ['800 52px "Familjen Grotesk",Arial,sans-serif', 'italic 700 54px Georgia,serif', '700 50px "Trebuchet MS",Arial,sans-serif'][i % 3];
    g.font = f; g.fillStyle = col[i % col.length];
    const w = g.measureText(s).width, k = Math.min(1, 470 / w);
    g.save(); g.translate(x, y); g.scale(k, 1); g.fillText(s, 0, 2); g.restore();
  });
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}
