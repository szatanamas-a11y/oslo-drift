import { PANIGALE } from '../../js/physics.js';
// hamowanie: droga i czas do zera, uślizg, opóźnienie. node test/brake.mjs
import {BikePhysics} from '../../js/physics.js';const W={grip:1,height:()=>0,gradient:()=>[0,0],collide:()=>null,solid:()=>false,wallNormal:()=>[0,1]};
for(const v of [50,100,180])for(const [st,n] of [[0,'prosto'],[.35,'lekki skręt'],[1,'pełny skręt']]){const b=new BikePhysics(W, PANIGALE);let g=0;while(b.kmh<v&&g++<3000)b.step(1/60,{steer:0,gas:1,brake:0,lift:0});
let d=0,t=0,mb=0,ml=0,sk=0,y0=b.yaw,mx=0;while(b.speed>.4&&t<12){b.step(1/60,{steer:st,gas:0,brake:1,lift:0});d+=b.speed/60;t+=1/60;mb=Math.max(mb,Math.abs(b.beta)*57);ml=Math.max(ml,Math.abs(b.lean)*57);sk=Math.max(sk,b.skid||0);if(isNaN(b.x))throw 'NaN'}
console.log(v,n,'| droga',d.toFixed(0)+'m','czas',t.toFixed(1)+'s','śr.',(v/3.6/t/9.81).toFixed(2)+'g','uślizg max',mb.toFixed(0)+'°','przechył',ml.toFixed(0)+'°','obrót',((b.yaw-y0)*57).toFixed(0)+'°','skid',sk.toFixed(2))}
