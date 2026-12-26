import { PANIGALE } from '../../js/physics.js';
// kontra w poślizgu: kąt uślizgu i kierunek jazdy (kurs toru) co 0,15 s. node test/counter.mjs
import {BikePhysics,wrapPi} from '../../js/physics.js';const W={grip:1,height:()=>0,gradient:()=>[0,0],collide:()=>null,solid:()=>false,wallNormal:()=>[0,1]};
const run=(n,v,seq)=>{const b=new BikePhysics(W, PANIGALE);while(b.kmh<v)b.step(1/60,{steer:0,gas:1,brake:0});const o=[];let p0=Math.atan2(b.vx,b.vz),acc=0,k=0;for(const [T,i,tag] of seq){if(tag)o.push('['+tag+']');for(let j=0;j<Math.round(T*60);j++){b.step(1/60,{steer:0,gas:0,brake:0,...i});if(b.speed>1){const p=Math.atan2(b.vx,b.vz);acc+=wrapPi(p-p0);p0=p}if(++k%9==0)o.push((b.beta*57).toFixed(0)+'/'+(-acc*57).toFixed(0)+(b.sliding?'':'.'))}}console.log(n,'| uślizg/kurs(+prawo):',o.join(' '),'|',b.kmh.toFixed(0)+'km/h')};
const D=[[.5,{gas:1,steer:.8}],[.15,{steer:.8}],[1,{gas:1,steer:.8},'drift w prawo']];
run('kontra pełna',80,[...D,[1.8,{gas:1,steer:-1},'kontra 1']]);run('kontra lekka',80,[...D,[1.5,{gas:1,steer:-.35},'kontra .35']]);run('puszczona gałka',80,[...D,[1.2,{gas:1},'0']]);
run('hamulec: prawo, kontra',110,[[.6,{brake:1,steer:.8}],[.9,{brake:1,steer:-.8},'kontra']]);run('hamulec: prosto, potem prawo',130,[[.6,{brake:1}],[.9,{brake:1,steer:.6},'prawo']]);run('hamulec: prosto, potem lewo',130,[[.6,{brake:1}],[.9,{brake:1,steer:-.6},'lewo']]);
run('hamulec: prawo, lekka kontra',110,[[.6,{brake:1,steer:.8}],[.9,{brake:1,steer:-.4},'kontra .4']]);
