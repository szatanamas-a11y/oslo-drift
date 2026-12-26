import { PANIGALE } from '../../js/physics.js';
// Bot jeździ po mieście losową trasą, z driftami na skrzyżowaniach. node test/bot.mjs <ziarno>
import * as THREE from 'three';import {buildCity} from '../../js/city.js';import {BikePhysics,ChaseCamera,wrapPi} from '../../js/physics.js';import {buildTraffic} from '../../js/traffic.js';
let seed=+process.argv[2]||1;Math.random=()=>(seed=(seed*16807)%2147483647)/2147483647;
const C=buildCity(),W=C.world,tr=buildTraffic(C,new THREE.MeshBasicMaterial(),new THREE.Scene(),16),b=new BikePhysics(W, PANIGALE),cam=new ChaseCamera();cam.aspect=2.16;cam.fovBase=50;
let a=[4,6],n=[5,6],nn=null;const nb=p=>C.edges.flatMap(e=>e.a+''==p+''?[e.b]:e.b+''==p+''?[e.a]:[]);const N=p=>C.node(...p);
{const A=N(a),B=N(n);b.reset(A[0]+(B[0]-A[0])*.3,A[1]+(B[1]-A[1])*.3,Math.atan2(B[0]-A[0],B[1]-A[1]))}
const hu={pr:0,vy:null,st:0};let pt=0,stuck=0,st={hits:0,hard:0,maxStuck:0,inWall:0,camWall:0,drift:0,drifts:0,dist:0,maxNdcHead:0,over:0,frames:0,resets:0,maxB:0,vmax:0,turns:0,water:0};const v=new THREE.Vector3(),pc=new THREE.PerspectiveCamera(60,2.16,.25,5000);const T=150;
for(let t=0;t<T;t+=1/60){if(!nn){const o=nb(n).filter(q=>q+''!=a+'');nn=o[Math.random()*o.length|0]||a}
  const P=N(n),Q=N(nn),dn=Math.hypot(P[0]-b.x,P[1]-b.z);let tx=P[0],tz=P[1];const turn=Math.abs(wrapPi(Math.atan2(Q[0]-P[0],Q[1]-P[1])-Math.atan2(P[0]-b.x,P[1]-b.z)));
  if(dn<17){const k=(17-dn)/17;const L=Math.hypot(Q[0]-P[0],Q[1]-P[1]);tx+=(Q[0]-P[0])/L*22*k;tz+=(Q[1]-P[1])/L*22*k}
  if(dn<9||(dn<20&&Math.hypot(Q[0]-b.x,Q[1]-b.z)<Math.hypot(Q[0]-P[0],Q[1]-P[1])-4)){a=n;n=nn;nn=null;st.turns++}
  const vy=Math.atan2(b.vx,b.vz),er=wrapPi(Math.atan2(tx-b.x,tz-b.z)-(b.speed>3?vy*1:b.yaw)),vt=turn>.5&&dn<60?Math.max(11,Math.sqrt(2*5*Math.max(dn-17,0)+11*11)):30;
  if(hu.vy!==null&&b.speed>3)hu.pr+=(wrapPi(vy-hu.vy)*60-hu.pr)*.15;hu.vy=vy; // człowiek patrzy na kierunek jazdy, nie na obrót motocykla
  hu.st+=(Math.max(-1,Math.min(1,-(er-hu.pr*.32)*2.4))-hu.st)*.2;const i={steer:hu.st,gas:b.speed<vt&&(Math.abs(er)<.45||b.speed<12||b.sliding)?1:.2,brake:b.speed>vt+3?1:0,};
  if(turn>.5&&dn<17&&b.speed>9&&!b.sliding&&Math.abs(i.steer)>.3&&process.argv[3]!=='grip'){pt=pt>.45?0:pt+1/60;i.gas=pt<.12&&b.onT>.25||pt<.1&&b.onT===0?0:1;i.brake=0}else pt=0;
  if(stuck>1.2){i.gas=0;i.brake=1;i.steer*=-1}
  tr.update(1/60,b);b.step(1/60,i);cam.update(1/60,b,W);st.frames++;st.dist+=b.speed/60;st.drifts=b.cue;st.vmax=Math.max(st.vmax,b.kmh);st.maxB=Math.max(st.maxB,Math.abs(b.beta)*57.3);
  globalThis.H=(globalThis.H||[]);H.push([(b.kmh|0),(b.beta*57|0),i.steer.toFixed(1),i.gas.toFixed(1),i.brake,b.skid.toFixed(1),b.loose.toFixed(1),b.donut.toFixed(1),b.up.toFixed(1),b.r.toFixed(1),b.sliding?'D':''].join('/'));if(H.length>100)H.shift();if((b.impact>5||Math.abs(b.beta)>1.3)&&(globalThis.LT??-9)<t-3){globalThis.LT=t;console.log(t.toFixed(1),b.impact.toFixed(1),H.filter((_,k)=>k%9==0).join('  '))}if(b.impact>2)st.hits++;if(b.impact>7)st.hard++;if(b.slide>.3)st.drift++;stuck=b.speed<1.2?stuck+1/60:0;st.maxStuck=Math.max(st.maxStuck,stuck);
  if(W.solid(b.x,b.z,-.2,b.y))st.inWall++;if(W.solid(cam.pos[0],cam.pos[2],-.05,cam.pos[1]))st.camWall++;if(b.y<-.9)st.water++;
  if(stuck>5||b.y<-.9){st.resets++;stuck=0;const A=N(n);nn=null;b.reset(A[0],A[1],b.yaw);cam.reset()}
  pc.fov=cam.fov;pc.updateProjectionMatrix();pc.position.set(...cam.pos);pc.up.set(0,1,0);pc.lookAt(...cam.look);pc.rotateZ(cam.roll);pc.updateMatrixWorld();const h=1.6;v.set(b.x+Math.cos(b.yaw)*Math.sin(b.lean)*h*1,b.y+h*Math.cos(b.lean),b.z-Math.sin(b.yaw)*Math.sin(b.lean)*h).project(pc);const m=Math.abs(v.x);st.maxNdcHead=Math.max(st.maxNdcHead,m);if(m>.92)st.over++;
  if(!isFinite(b.x+b.yaw+cam.yaw+cam.pos[1]))throw 'NaN'}
let ov=0;const cs=tr.cars;for(let i=0;i<cs.length;i++)for(let j=0;j<i;j++)if(Math.hypot(cs[i].x-cs[j].x,cs[i].z-cs[j].z)<2)ov++;
for(const k in st)st[k]=+st[k].toFixed(2);console.log('seed',process.argv[2],JSON.stringify(st),'auta na sobie',ov,'stoi',cs.filter(c=>c.v<.3).length);
