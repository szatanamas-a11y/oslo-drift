import {buildCity} from '../js/city.js';
let t=Date.now();const C=buildCity();console.log('ms',Date.now()-t);
let v=0,n=0;for(const b of C.chunks.values()){v+=b.n;n+=b.idx.length/3}
let dn=0;for(const b of C.chunks.values())dn+=(b.detail?.idx.length||0)/3;console.log('detail tris',dn);console.log('chunks',C.chunks.size,'verts',v,'tris',n,'surf',C.surf.idx.length/3,'marks',C.marks.idx.length/3,'posts',C.posts.idx.length/3,'trees',C.trees.length,'cars',C.parked.length,'lamps',C.lamps.length);
const W=C.world;const p=C.node(4,6);console.log('road h',W.height(p[0],p[1],0),'coll',!!W.collide(p[0],p[1],.5,0));
// czy każda ulica jest przejezdna środkiem
let bad=0;for(const e of C.edges)for(let s=0;s<=1;s+=.05){const x=e.A[0]+(e.B[0]-e.A[0])*s,z=e.A[1]+(e.B[1]-e.A[1])*s;const c=W.collide(x,z,.55,0);if(c||Math.abs(W.height(x,z,0))>.001){bad++;console.log(e.name,e.a,e.b,s.toFixed(2),c?'coll '+c.depth.toFixed(1):'h '+W.height(x,z,0));break}}
console.log('blocked',bad,'NaN',[...C.chunks.values()].some(b=>b.d.position.some(x=>!isFinite(x)))||C.surf.d.position.some(x=>!isFinite(x)));
const {o,u,v:vv}=C.opera;for(const [a,c,y] of [[-30,5,0],[-30,40,8],[0,30,0],[0,30,9],[0,80,9],[30,100,0]])console.log('opera',a,c,'h',W.height(o[0]+u[0]*a+vv[0]*c,o[1]+u[1]*a+vv[1]*c,y).toFixed(2));
