import { PANIGALE } from '../../js/physics.js';
import {BikePhysics,ChaseCamera} from '../../js/physics.js';
const W={grip:1,height:()=>0,gradient:()=>[0,0],collide:()=>null,solid:()=>false,wallNormal:()=>[0,1]};
const deg=x=>(x*57.3).toFixed(1).padStart(6);
function run(name,script,T,every=.5,aspect=2.1){
  globalThis.xs=[];const b=new BikePhysics(W, PANIGALE),c=new ChaseCamera();c.aspect=aspect;let t=0,next=0,maxN=0,maxB=0;
  console.log('\n# '+name);console.log('  t   km/h g  beta  delta  lean  yawrate  camNdc');
  while(t<T){const i={steer:0,gas:0,brake:0,slide:0,...script(t,b)};b.step(1/60,i);c.update(1/60,b,W);t+=1/60;
    const ndc=c.latOut/c.halfW;maxN=Math.max(maxN,Math.abs(ndc));maxB=Math.max(maxB,Math.abs(b.beta));
    if(t>=next){next+=every;console.log(t.toFixed(1).padStart(4),b.kmh.toFixed(0).padStart(5),b.gear+1,deg(b.beta),deg(b.delta),deg(b.lean),deg(b.r),(b.speed/Math.max(.01,Math.abs((b.vx*b.az-b.vz*b.ax)/(b.speed**2+.01)))).toFixed(0).padStart(6)+'m',ndc.toFixed(2).padStart(6))}
    if(b.donut>.95)xs.push([b.x,b.z]);if(!isFinite(b.x+b.yaw+c.yaw))throw 'NaN '+name}
  console.log('max |beta|',deg(maxB),'max ndc',maxN.toFixed(2));if(xs.length){const X=xs.map(q=>q[0]),Z=xs.map(q=>q[1]);console.log('kółka: obszar',(Math.max(...X)-Math.min(...X)).toFixed(1),'x',(Math.max(...Z)-Math.min(...Z)).toFixed(1),'m, max obrotów',(b.maxSpun||0))}return b}
run('0-max',t=>({gas:1}),24,2);
run('hamowanie z 100',(t,b)=>t<6?{gas:1}:{brake:1},9.5,.5);
run('zakret gaz .5 steer .5',t=>t<3.5?{gas:1}:{gas:.5,steer:.5},7);
run('BEZ driftu: pelny gaz, steer 1',t=>t<3.5?{gas:1}:{gas:1,steer:1},8);
run('BEZ driftu: slalom',t=>t<6?{gas:1}:{gas:.8,steer:Math.sin((t-6)*3)},12);
run('puszczenie gazu w zakręcie bez dodania',t=>t<4?{gas:1}:{steer:1},7,.25);
run('DRIFT: puść i dodaj, trzymaj, potem wyprostuj',t=>t<4?{gas:1}:t<4.7?{steer:1,gas:1}:t<4.9?{steer:1}:t<8?{steer:.8,gas:1}:{gas:.8},11,.25);
run('DRIFT: kontra kończy',t=>t<4?{gas:1}:t<4.7?{steer:1,gas:1}:t<4.9?{steer:1}:t<6.5?{steer:.6,gas:1}:t<7.2?{steer:-.7,gas:.7}:{gas:.7},9,.25);
run('DRIFT 60 km/h ciasno, puszczenie gazu kończy',t=>t<2.7?{gas:1}:t<3.1?{steer:1}:t<5.2?{steer:1,gas:1}:t<6?{}:{gas:1},8,.25);
run('KÓŁKA z driftu: pełna gałka',t=>t<3?{gas:1}:t<3.4?{steer:1}:t<10?{steer:1,gas:1}:{gas:1},12,.5);
run('KÓŁKA od zera: A+B i skręt',t=>t<1?{}:t<6?{steer:-1,gas:1,brake:1}:{gas:.6},8,.5);
run('gaz na prostej puść/dodaj: nic',t=>({gas:t%1<.2?0:1,steer:t>4?.1:0}),7,1);
run('wolno skręt',t=>({gas:.12,steer:1}),4);
