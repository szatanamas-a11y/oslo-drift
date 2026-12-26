// node test/app.cjs apk|pwa <folder>
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const [,,mode,root]=process.argv;
(async()=>{const mt={'.html':'text/html','.js':'text/javascript','.woff2':'font/woff2','.png':'image/png','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=path.join(root,u==='/'?'index.html':u);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':mt[path.extname(f)]||'text/plain'});r.end(d)})}).listen(0);const O='http://localhost:'+srv.address().port;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true});const p=await c.newPage();
let ext=[],err=[];p.on('request',r=>{if(!r.url().startsWith(O)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))ext.push(r.url())});p.on('requestfailed',r=>err.push('FAIL '+r.url()));p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text().slice(0,300))});
if(mode==='apk')await p.addInitScript(()=>{window.V=[];window.OsloApp={vibrate(ms,a){V.push([ms,a])}}});
await p.addInitScript(()=>{window.__manual=true});
await p.goto(O+'/');await p.waitForFunction(()=>window.__game,null,{timeout:60000});
if(mode==='pwa'){await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(800);await c.setOffline(true);srv.close();await p.reload();await p.waitForFunction(()=>window.__game,null,{timeout:60000});console.log('PWA offline: start OK',await p.evaluate(()=>document.fonts.check('700 20px "Familjen Grotesk"')));console.log('zewnętrzne',ext.length,'błędy',JSON.stringify(err));await b.close();process.exit()}
console.log(JSON.stringify(await p.evaluate(()=>{const g=__game,p=g.phys,o={};const take=n=>{o[n]=[V.length,V.slice(0,3)];V.length=0};document.getElementById('go').click();g.pipe.render=()=>{};
 take('start');g.keys.add('w');g.step(150);take('gaz prosto');g.keys.add('d');g.step(30);g.keys.delete('w');g.step(8);g.keys.add('w');g.step(60);take('drift');g.step(200);take('kółka');g.keys.clear();g.keys.add('s');g.step(200);g.keys.clear();g.step(60);take('hamowanie');
 o.fsUkryty=document.getElementById('fs').hidden;o.wibracje=document.getElementById('hap').textContent+(document.getElementById('hap').hidden?' UKRYTE':'');o.klasa=document.documentElement.className;o.wstecz=[window.__back(),document.body.className,window.__back()];o.font=document.fonts.check('700 20px "Familjen Grotesk"');return o})));
await p.screenshot({path:'shots/app.png'});console.log('zewnętrzne',ext,'błędy',JSON.stringify(err));await b.close();srv.close()})();
