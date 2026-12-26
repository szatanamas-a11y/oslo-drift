import * as THREE from 'three';import {buildBike} from '../js/bike.js';
let t=Date.now();const b=buildBike(new THREE.MeshBasicMaterial());console.log('ms',Date.now()-t);let n=0,bad=0;b.root.traverse(o=>{if(o.isMesh){n+=o.geometry.index.count/3;if(o.geometry.attributes.position.array.some(x=>!isFinite(x)))bad++;}});console.log('tris',n,'bad',bad);
