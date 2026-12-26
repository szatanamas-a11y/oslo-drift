// kąt zgięcia łokcia (0 = prosta ręka) na postoju, w jeździe i przy pełnym gazie
import { PANIGALE } from '../../js/physics.js';
import * as THREE from 'three';import {buildBike} from '../../js/bike.js';import {BikePhysics} from '../../js/physics.js';
const W={grip:1,height:()=>0,gradient:()=>[0,0],collide:()=>null,solid:()=>false,wallNormal:()=>[0,1]};
const bk=buildBike(new THREE.MeshBasicMaterial(),new THREE.MeshBasicMaterial(),new THREE.MeshBasicMaterial(),'pani'),P=bk.riderParts;
const ang=()=>{const d=g=>new THREE.Vector3(0,1,0).applyQuaternion(g.quaternion);return [1,7].map(k=>[(d(P[k]).angleTo(d(P[k+1]))*57.3).toFixed(0),(d(P[k+3]).angleTo(d(P[k+4]))*57.3).toFixed(0)].join('/'))};
console.log('wiązanie łokieć/kolano',ang());const b=new BikePhysics(W,PANIGALE);const go=(n,i)=>{for(let k=0;k<n;k++){b.step(1/60,i);bk.update(b,1/60,k/60)}};
go(120,{steer:0,gas:0,brake:0});console.log('postój',ang());go(120,{steer:0,gas:1,brake:0});console.log('gaz',ang());go(400,{steer:0,gas:1,brake:0});console.log('szybko',ang(),b.kmh|0);
