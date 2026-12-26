import { PANIGALE } from '../../js/physics.js';
// hamulec w skręcie -> gaz = drift; hamulec na wprost, przebieg uślizgu
import {BikePhysics} from '../../js/physics.js';const W={grip:1,height:()=>0,gradient:()=>[0,0],collide:()=>null,solid:()=>false,wallNormal:()=>[0,1]};
const run=(n,seq,v=90)=>{const b=new BikePhysics(W, PANIGALE);while(b.kmh<v)b.step(1/60,{steer:0,gas:1,brake:0});const o=[];for(const [T,i] of seq)for(let k=0;k<T*60;k++){b.step(1/60,{steer:0,gas:0,brake:0,...i});if(k%9==0)o.push(b.kmh.toFixed(0)+'/'+(b.beta*57).toFixed(0)+'°'+(b.sliding?'D':''))}console.log(n,o.join(' '))};
run('prosto',[[1.4,{brake:1}]],120);run('hamulec+skręt',[[.3,{steer:.7}],[1.2,{steer:.7,brake:1}]]);run('hamulec→gaz',[[.2,{steer:.8}],[.55,{steer:.8,brake:1}],[2,{steer:.8,gas:1}]]);run('hamulec→puść',[[.2,{steer:.8}],[.5,{steer:.8,brake:1}],[1.2,{}]]);
