// obracanie telefonu: gra zostaje przypięta do obudowy
// dotyk: gałka do siebie podnosi koło, zwykły skręt i skos nie; bieg i obroty na liczniku
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const root=path.join(__dirname,'..');const srv=http.createServer((q,r)=>{const f=path.join(root,q.url==='/'?'index.html':q.url);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':{'.html':'text/html','.js':'text/javascript'}[path.extname(f)]||'text/plain'});r.end(d)})}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});const p=await c.newPage();let err=0;p.on('pageerror',e=>{err++;console.log('ERR',e.message)});
await p.addInitScript(()=>{window.__a=0;delete Element.prototype.requestFullscreen;delete Element.prototype.webkitRequestFullscreen;delete Element.prototype.webkitRequestFullScreen;Object.defineProperty(window,'orientation',{get:()=>window.__a,configurable:true})});
await p.route('**/three.module.min.js',r=>r.fulfill({path:path.join(root,'node_modules/three/build/three.module.min.js'),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}}));await p.route('**/fonts.g*/**',r=>r.abort());
await p.goto('http://localhost:'+srv.address().port+'/');await p.waitForFunction(()=>window.__game,null,{timeout:30000});await p.evaluate(()=>{__game.pipe.render=()=>{}});
const go=async(a,n)=>{const L=a%180!==0;await p.evaluate(a=>{window.__a=a},a);await p.setViewportSize(L?{width:844,height:390}:{width:390,height:844});await p.evaluate(()=>dispatchEvent(new Event('orientationchange')));await p.waitForTimeout(700);
 const r=await p.evaluate(a=>{const W=innerWidth,H=innerHeight,q=s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},d=([x,y])=>(a===0?[x,y]:a===90?[390-y,x]:a===-90?[y,844-x]:[390-x,844-y]).map(Math.round);
  const pad=document.getElementById('pad'),S=q('#stick'),B=q('#b-gas'),ev=(t,x,y,i)=>pad.dispatchEvent(new PointerEvent(t,{pointerId:i,clientX:x,clientY:y,bubbles:true,cancelable:true}));
  // palec w prawo w układzie gry = od gałki w stronę przycisku A
  const st=document.getElementById('stage').getBoundingClientRect(),m=new DOMMatrix(getComputedStyle(document.getElementById('stage')).transform),dx=m.a*44,dy=m.b*44;let steer=null,gas=null;if(document.body.className==='play'){ev('pointerdown',...S,5);ev('pointermove',S[0]+dx,S[1]+dy,5);ev('pointerdown',...B,6);__game.step(1);steer=__game.inp.steer;gas=__game.inp.gas;ev('pointerup',...S,5);ev('pointerup',...B,6);__game.step(1)}
  return {klasa:document.documentElement.className,stage:[st.left,st.top,st.width,st.height].map(Math.round),'na obudowie: gałka':d(S),gaz:d(B),steer,gas}},a);console.log(n,a+'°',JSON.stringify(r))};
await p.evaluate(()=>{__game.play()});await go(0,'pion');await go(90,'w lewo');await go(0,'pion');await go(-90,'w prawo');await go(180,'do góry nogami');await go(90,'w lewo');
await p.evaluate(()=>{document.getElementById('pause').click()});await go(-90,'menu, w prawo');await p.evaluate(()=>{__game.play()});await go(90,'gra, w lewo');
console.log('błędy',err);await b.close();srv.close()})();