import { PANIGALE } from '../../js/physics.js';
// ile prędkości zjada drift: wejście z różnych prędkości, gałka .6/.8/1, 3 s
import {BikePhysics} from '../../js/physics.js';const W={grip:1,height:()=>0,gradient:()=>[0,0],collide:()=>null,solid:()=>false,wallNormal:()=>[0,1]};
for(const v0 of [60,90,130])for(const st of [.6,.8,1]){const b=new BikePhysics(W, PANIGALE);let t=0;while(b.kmh<v0)b.step(1/60,{steer:0,gas:1,brake:0});const r=[];const S=(T,i)=>{for(let k=0;k<T*60;k++)b.step(1/60,{steer:0,gas:0,brake:0,...i})};S(.35,{steer:st,gas:1});const v1=b.kmh;S(.15,{steer:st});for(let k=0;k<4;k++){S(1,{steer:st,gas:1});r.push(b.kmh.toFixed(0)+'/'+(b.beta*57).toFixed(0)+'°')}console.log(v0,'gałka',st,'wejście',v1.toFixed(0),'co 1 s:',r.join('  '),'kółko',b.donut.toFixed(1))}
