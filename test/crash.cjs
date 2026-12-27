// wypadki: ściana i auto, liczby i kadry. node test/crash.cjs [0|1 motocykl] [kmh] [wall|car] [tier] [pliki 0/1]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const [ride,kmh,what,tier,pics]=[+(process.argv[2]||1),+(process.argv[3]||90),process.argv[4]||'wall',+(process.argv[5]||1),+(process.argv[6]??1)];
(async()=>{const root=path.join(__dirname,'..'),srv=http.createServer((q,r)=>{const f=path.join(root,q.url==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':{'.html':'text/html','.js':'text/javascript'}[path.extname(f)]||'text/plain'});r.end(d)})}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await(await b.newContext({viewport:{width:844,height:390}})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));p.on('console',m=>{if(m.type()==='error'&&!/ERR_/.test(m.text()))console.log('CON',m.text().slice(0,300))});
await p.route('**/three.module.min.js',r=>r.fulfill({path:path.join(root,'node_modules/three/build/three.module.min.js'),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}}));await p.route('**/fonts.g*/**',r=>r.abort());
await p.goto('http://localhost:'+srv.address().port+'/');await p.waitForFunction(()=>window.__game,null,{timeout:60000});await p.evaluate(([ride,tier,process_t])=>{window.__manual=true;const g=__game;g.choose(ride);g.setTime(process_t);g.setTier(tier);g.play()},[ride,tier,process.env.TT||'dusk']);
console.log('jolt',await p.evaluate(async()=>{await __game.crash.load();for(let i=0;i<100&&!__game.crash.J&&!__game.crash.err;i++)await new Promise(r=>setTimeout(r,100));return __game.crash.err||'OK'}));
console.log('start',await p.evaluate(([kmh,what,van])=>{const g=__game,P=g.phys,R=g.road;let best=null;
 if(what==='car'){g.step(2);const c=g.traffic.own.filter(c=>!!c.box.van===van&&c.lat===1&&c.sd>600&&c.sd<1400&&!g.traffic.own.some(d=>d!==c&&d.lane===c.lane&&d.sd<c.sd&&d.sd>c.sd-45))[0];if(!c)return 'brak auta';best=[...R.at(c.sd-16,c.u),R.yawAt(c.sd)];kmh+=c.v*3.6}
 else best=[...R.at(700,what==='rail'?-9:-12),R.yawAt(700)+(what==='rail'?-.6:.6)];
 P.reset(...best);P.vx=Math.sin(P.yaw)*kmh/3.6;P.vz=Math.cos(P.yaw)*kmh/3.6;P.gear=2;g.chase.reset();g.keys.clear();g.keys.add('w');let n=0;while(!g.crash.on&&n++<400)g.step(1);g.keys.clear();return [n,g.crash.on,g.crash.err,best.map(x=>+x.toFixed(1))]},[kmh,what,!!process.env.VAN]));
if(pics)await p.evaluate(()=>{__game.draw()});let k=0;const T=[];
for(let f=0;f<460;f++){const s=await p.evaluate(()=>{const g=__game,c=g.crash;if(!c.on)return null;const t=performance.now();g.step(1);const ms=performance.now()-t;if(!c.on)return null;const J=[[0,1],[1,2],[3,4],[5,6],[8,9],[10,11]].map(([a,b])=>c.ms[a].elements[12]===undefined?0:Math.hypot(...[12,13,14].map(i=>c.ms[a].elements[i]-c.ms[b].elements[i])));return{ms,T:c.T,y:c.ms.map(m=>m.elements[13]),v:c.last[0].length(),J,land:c.land,ap:c.apart,by:c.bm.elements[13],p:c.pos.toArray(),h:c.hits.length}});if(!s)break;T.push(s);
 if(pics&&[2,20,45,75,105,135,170,215,270].includes(f)){await p.evaluate(()=>__game.draw());await p.screenshot({path:path.join(root,`shots/cr${ride}${what}${k++}.png`)})}}
const q=T[T.length-1],num=(a,f=2)=>a.map(x=>+x.toFixed(f));if(!q){console.log('brak wypadku');process.exit()}
console.log('klatek',T.length,'czas gry',q.T.toFixed(2),'ląduje',q.land.toFixed(2),'rozdzielone',q.ap,'max wys',Math.max(...T.map(t=>t.y[0])).toFixed(2),'min kość',Math.min(...T.flatMap(t=>t.y)).toFixed(2),'motocykl y',q.by.toFixed(2),'droga',Math.hypot(q.p[0]-T[0].p[0],q.p[2]-T[0].p[2]).toFixed(1),'v koniec',q.v.toFixed(2),'uderzeń',T.reduce((a,t)=>a+t.h,0),'ms max',Math.max(...T.slice(1).map(t=>t.ms)).toFixed(1),'śr',(T.reduce((a,t)=>a+t.ms,0)/T.length).toFixed(2));
console.log('stawy min',num(T.reduce((a,t)=>a.map((x,i)=>Math.min(x,t.J[i])),T[0].J)),'max',num(T.reduce((a,t)=>a.map((x,i)=>Math.max(x,t.J[i])),T[0].J)));
console.log('po powrocie',await p.evaluate(()=>{const g=__game;g.step(60);g.draw();return [g.crash.on,g.phys.speed.toFixed(2),g.bike.root.position.toArray().map(x=>+x.toFixed(1)),[g.phys.x,g.phys.z].map(x=>+x.toFixed(1))]}));if(pics)await p.screenshot({path:path.join(root,'shots/cr_end.png')});
await b.close();srv.close();if(pics)require('child_process').execSync(`python3 -c "
from PIL import Image
o=Image.new('RGB',(844*3,390*3))
import os
for i in range(9):
    f='shots/cr${ride}${what}%d.png'%i
    if i<${k}: o.paste(Image.open(f).convert('RGB').resize((844,390)),((i%3)*844,i//3*390))
o.save('shots/crash_${ride}_${what}.png')"`,{cwd:root})})();
