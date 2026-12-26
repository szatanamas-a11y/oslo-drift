(()=>{var Hf=0,wh=1,Vf=2;var Ru=1,Gf=2,cs=3,Ts=0,Yn=1,zn=2,Es=0,br=1,ca=2,Eh=3,Th=4,Ql=5,Vs=100,Wf=101,qf=102,Xf=103,Yf=104,Zf=200,th=201,$f=202,Kf=203,Nc=204,ho=205,Jf=206,jf=207,Qf=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,Fc=0,zc=1,Oc=2,Tr=3,kc=4,Bc=5,Hc=6,Vc=7,Cu=0,od=1,ad=2,Ki=0,cd=1,ld=2,hd=3,ud=4,fd=5,dd=6,pd=7;var Pu=300,Ar=301,Rr=302,Gc=303,Wc=304,La=306,As=1e3,hs=1001,qc=1002,di=1003,md=1004;var Io=1005;var vn=1006,nc=1007;var ui=1008;var zi=1009,Iu=1010,Lu=1011,uo=1012,eh=1013,Ji=1014,$i=1015,Hi=1016,nh=1017,ih=1018,Cr=1020,Du=35902,Uu=1021,Nu=1022,fi=1023,Fu=1024,zu=1025,Sr=1026,Pr=1027,Mo=1028,sh=1029,Ou=1030,rh=1031;var oh=1033,ia=33776,sa=33777,ra=33778,oa=33779,Xc=35840,Yc=35841,Zc=35842,$c=35843,Kc=36196,Jc=37492,jc=37496,Qc=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,cl=37817,ll=37818,hl=37819,ul=37820,fl=37821,aa=36492,dl=36494,pl=36495,ku=36283,ml=36284,gl=36285,vl=36286;var la=2300,xl=2301,ic=2302,Ah=2400,Rh=2401,Ch=2402;var gd=3200,vd=3201;var xd=0,yd=1,Zi="",si="srgb",gi="srgb-linear",Da="linear",Ze="srgb";var rr=7680;var Ph=519,_d=512,Md=513,bd=514,Ua=515,Sd=516,wd=517,Ed=518,Td=519,Ih=35044,Bu=35048;var Oi="300 es",us=2e3,ha=2001,Rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,yl=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function Nn(i,t,e){return Math.max(t,Math.min(e,i))}function Ad(i,t){return(i%t+t)%t}function rc(i,t,e){return(1-e)*i+e*t}function jr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],d=n[5],v=n[8],M=s[0],x=s[3],f=s[6],A=s[1],_=s[4],m=s[7],N=s[2],P=s[5],U=s[8];return r[0]=o*M+a*A+c*N,r[3]=o*x+a*_+c*P,r[6]=o*f+a*m+c*U,r[1]=l*M+h*A+p*N,r[4]=l*x+h*_+p*P,r[7]=l*f+h*m+p*U,r[2]=u*M+d*A+v*N,r[5]=u*x+d*_+v*P,r[8]=u*f+d*m+v*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,d=l*r-o*c,v=e*p+n*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=p*M,t[1]=(s*l-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new de;function Hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){let i=ua("canvas");return i.style.display="block",i}var Lh={};function ro(i){i in Lh||(Lh[i]=!0,console.warn(i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Id(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Pe={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ze&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ze&&(i.r=wr(i.r),i.g=wr(i.g),i.b=wr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?Da:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dh=[.64,.33,.3,.6,.15,.06],Uh=[.2126,.7152,.0722],Nh=[.3127,.329],Fh=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pe.define({[gi]:{primaries:Dh,whitePoint:Nh,transfer:Da,toXYZ:Fh,fromXYZ:zh,luminanceCoefficients:Uh,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:Dh,whitePoint:Nh,transfer:Ze,toXYZ:Fh,fromXYZ:zh,luminanceCoefficients:Uh,outputColorSpaceConfig:{drawingBufferColorSpace:si}}});var or,_l=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{or===void 0&&(or=ua("canvas")),or.width=t.width,or.height=t.height;let n=or.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=or}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ld=0,fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ac(s[o].image)):r.push(ac(s[o]))}else r=ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dd=0,ri=class i extends Rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hs,s=hs,r=vn,o=ui,a=fi,c=zi,l=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=zr(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=Pu;ri.DEFAULT_ANISOTROPY=1;var ke=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],v=c[9],M=c[2],x=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-M)<.01&&Math.abs(v-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+M)<.1&&Math.abs(v+x)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,m=(d+1)/2,N=(f+1)/2,P=(h+u)/4,U=(p+M)/4,k=(v+x)/4;return _>m&&_>N?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=P/n,r=U/n):m>N?m<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),n=P/s,r=k/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=U/r,s=k/r),this.set(n,s,r,e),this}let A=Math.sqrt((x-v)*(x-v)+(p-M)*(p-M)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(x-v)/A,this.y=(p-M)/A,this.z=(u-h)/A,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Rs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ri(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},da=class extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],d=r[o+1],v=r[o+2],M=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=v,t[e+3]=M;return}if(p!==M||c!==u||l!==d||h!==v){let x=1-a,f=c*u+l*d+h*v+p*M,A=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let N=Math.sqrt(_),P=Math.atan2(N,f*A);x=Math.sin(x*P)/N,a=Math.sin(a*P)/N}let m=a*A;if(c=c*x+u*m,l=l*x+d*m,h=h*x+v*m,p=p*x+M*m,x===1-a){let N=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=N,l*=N,h*=N,p*=N}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*p+c*d-l*u,t[e+1]=c*v+h*u+l*p-a*d,t[e+2]=l*v+h*d+a*u-c*p,t[e+3]=h*v-a*p-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),d=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*d*v,this._y=l*d*p-u*h*v,this._z=l*h*v+u*d*p,this._w=l*h*p-u*d*v;break;case"YXZ":this._x=u*h*p+l*d*v,this._y=l*d*p-u*h*v,this._z=l*h*v-u*d*p,this._w=l*h*p+u*d*v;break;case"ZXY":this._x=u*h*p-l*d*v,this._y=l*d*p+u*h*v,this._z=l*h*v+u*d*p,this._w=l*h*p-u*d*v;break;case"ZYX":this._x=u*h*p-l*d*v,this._y=l*d*p+u*h*v,this._z=l*h*v-u*d*p,this._w=l*h*p+u*d*v;break;case"YZX":this._x=u*h*p+l*d*v,this._y=l*d*p+u*h*v,this._z=l*h*v-u*d*p,this._w=l*h*p-u*d*v;break;case"XZY":this._x=u*h*p-l*d*v,this._y=l*d*p-u*h*v,this._z=l*h*v+u*d*p,this._w=l*h*p+u*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),p=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*p+this._w*u,this._x=n*p+this._x*u,this._y=s*p+this._y*u,this._z=r*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new tt,Oh=new In,ds=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),Do.subVectors(this.max,Qr),ar.subVectors(t.a,Qr),cr.subVectors(t.b,Qr),lr.subVectors(t.c,Qr),ys.subVectors(cr,ar),_s.subVectors(lr,cr),Ns.subVectors(ar,lr);let e=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-Ns.z,Ns.y,ys.z,0,-ys.x,_s.z,0,-_s.x,Ns.z,0,-Ns.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-Ns.y,Ns.x,0];return!lc(e,ar,cr,lr,Do)||(e=[1,0,0,0,1,0,0,0,1],!lc(e,ar,cr,lr,Do))?!1:(Uo.crossVectors(ys,_s),e=[Uo.x,Uo.y,Uo.z],lc(e,ar,cr,lr,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},is=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Li=new tt,Lo=new ds,ar=new tt,cr=new tt,lr=new tt,ys=new tt,_s=new tt,Ns=new tt,Qr=new tt,Do=new tt,Uo=new tt,Fs=new tt;function lc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=t.dot(Fs),l=e.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ud=new ds,to=new tt,hc=new tt,qs=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ud.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(hc)),this.expandByPoint(to.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ss=new tt,uc=new tt,No=new tt,Ms=new tt,fc=new tt,Fo=new tt,dc=new tt,Sl=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uc.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(No),a=Ms.dot(this.direction),c=-Ms.dot(No),l=Ms.lengthSq(),h=Math.abs(1-o*o),p,u,d,v;if(h>0)if(p=o*c-a,u=o*a-c,v=r*h,p>=0)if(u>=-v)if(u<=v){let M=1/h;p*=M,u*=M,d=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u<=-v?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l):u<=v?(p=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(uc).addScaledVector(No,u),d}intersectSphere(t,e){ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){fc.subVectors(e,t),Fo.subVectors(n,t),dc.crossVectors(fc,Fo);let o=this.direction.dot(dc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,t);let c=a*this.direction.dot(Fo.crossVectors(Ms,Fo));if(c<0)return null;let l=a*this.direction.dot(fc.cross(Ms));if(l<0||c+l>o)return null;let h=-a*Ms.dot(dc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,c,l,h,p,u,d,v,M,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,d,v,M,x)}set(t,e,n,s,r,o,a,c,l,h,p,u,d,v,M,x){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=v,f[11]=M,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),o=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*p,v=a*h,M=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=d+v*l,e[5]=u-M*l,e[9]=-a*c,e[2]=M-u*l,e[6]=v+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*p,v=l*h,M=l*p;e[0]=u+M*a,e[4]=v*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=M+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*p,v=l*h,M=l*p;e[0]=u-M*a,e[4]=-o*p,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*p,v=a*h,M=a*p;e[0]=c*h,e[4]=v*l-d,e[8]=u*l+M,e[1]=c*p,e[5]=M*l+u,e[9]=d*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,v=a*c,M=a*l;e[0]=c*h,e[4]=M-u*p,e[8]=v*p+d,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*p+v,e[10]=u-M*p}else if(t.order==="XZY"){let u=o*c,d=o*l,v=a*c,M=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+M,e[5]=o*h,e[9]=d*p-v,e[2]=v*p-d,e[6]=a*h,e[10]=M*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Fd)}lookAt(t,e,n){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),bs.crossVectors(n,li),bs.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),bs.crossVectors(n,li)),bs.normalize(),zo.crossVectors(li,bs),s[0]=bs.x,s[4]=zo.x,s[8]=li.x,s[1]=bs.y,s[5]=zo.y,s[9]=li.y,s[2]=bs.z,s[6]=zo.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],d=n[13],v=n[2],M=n[6],x=n[10],f=n[14],A=n[3],_=n[7],m=n[11],N=n[15],P=s[0],U=s[4],k=s[8],g=s[12],y=s[1],T=s[5],F=s[9],C=s[13],L=s[2],X=s[6],D=s[10],j=s[14],R=s[3],q=s[7],G=s[11],Z=s[15];return r[0]=o*P+a*y+c*L+l*R,r[4]=o*U+a*T+c*X+l*q,r[8]=o*k+a*F+c*D+l*G,r[12]=o*g+a*C+c*j+l*Z,r[1]=h*P+p*y+u*L+d*R,r[5]=h*U+p*T+u*X+d*q,r[9]=h*k+p*F+u*D+d*G,r[13]=h*g+p*C+u*j+d*Z,r[2]=v*P+M*y+x*L+f*R,r[6]=v*U+M*T+x*X+f*q,r[10]=v*k+M*F+x*D+f*G,r[14]=v*g+M*C+x*j+f*Z,r[3]=A*P+_*y+m*L+N*R,r[7]=A*U+_*T+m*X+N*q,r[11]=A*k+_*F+m*D+N*G,r[15]=A*g+_*C+m*j+N*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],d=t[14],v=t[3],M=t[7],x=t[11],f=t[15];return v*(+r*c*p-s*l*p-r*a*u+n*l*u+s*a*d-n*c*d)+M*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+x*(+e*l*p-e*a*d-r*o*p+n*o*d+r*a*h-n*l*h)+f*(-s*a*h-e*c*p+e*a*u+s*o*p-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],d=t[11],v=t[12],M=t[13],x=t[14],f=t[15],A=p*x*l-M*u*l+M*c*d-a*x*d-p*c*f+a*u*f,_=v*u*l-h*x*l-v*c*d+o*x*d+h*c*f-o*u*f,m=h*M*l-v*p*l+v*a*d-o*M*d-h*a*f+o*p*f,N=v*p*c-h*M*c-v*a*u+o*M*u+h*a*x-o*p*x,P=e*A+n*_+s*m+r*N;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=A*U,t[1]=(M*u*r-p*x*r-M*s*d+n*x*d+p*s*f-n*u*f)*U,t[2]=(a*x*r-M*c*r+M*s*l-n*x*l-a*s*f+n*c*f)*U,t[3]=(p*c*r-a*u*r-p*s*l+n*u*l+a*s*d-n*c*d)*U,t[4]=_*U,t[5]=(h*x*r-v*u*r+v*s*d-e*x*d-h*s*f+e*u*f)*U,t[6]=(v*c*r-o*x*r-v*s*l+e*x*l+o*s*f-e*c*f)*U,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*U,t[8]=m*U,t[9]=(v*p*r-h*M*r-v*n*d+e*M*d+h*n*f-e*p*f)*U,t[10]=(o*M*r-v*a*r+v*n*l-e*M*l-o*n*f+e*a*f)*U,t[11]=(h*a*r-o*p*r-h*n*l+e*p*l+o*n*d-e*a*d)*U,t[12]=N*U,t[13]=(h*M*s-v*p*s+v*n*u-e*M*u-h*n*x+e*p*x)*U,t[14]=(v*a*s-o*M*s-v*n*c+e*M*c+o*n*x-e*a*x)*U,t[15]=(o*p*s-h*a*s+h*n*c-e*p*c-o*n*u+e*a*u)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,d=r*h,v=r*p,M=o*h,x=o*p,f=a*p,A=c*l,_=c*h,m=c*p,N=n.x,P=n.y,U=n.z;return s[0]=(1-(M+f))*N,s[1]=(d+m)*N,s[2]=(v-_)*N,s[3]=0,s[4]=(d-m)*P,s[5]=(1-(u+f))*P,s[6]=(x+A)*P,s[7]=0,s[8]=(v+_)*U,s[9]=(x-A)*U,s[10]=(1-(u+M))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),a=hr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Di.copy(this);let l=1/r,h=1/o,p=1/a;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=p,Di.elements[9]*=p,Di.elements[10]*=p,e.setFromRotationMatrix(Di),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=us){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),d,v;if(a===us)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ha)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=us){let c=this.elements,l=1/(e-t),h=1/(n-s),p=1/(o-r),u=(e+t)*l,d=(n+s)*h,v,M;if(a===us)v=(o+r)*p,M=-2*p;else if(a===ha)v=r*p,M=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=M,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hr=new tt,Di=new ce,Nd=new tt(0,0,0),Fd=new tt(1,1,1),bs=new tt,zo=new tt,li=new tt,kh=new ce,Bh=new In,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Nn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zd=0,Hh=new tt,ur=new In,rs=new ce,Oo=new tt,eo=new tt,Od=new tt,kd=new In,Vh=new tt(1,0,0),Gh=new tt(0,1,0),Wh=new tt(0,0,1),qh={type:"added"},Bd={type:"removed"},fr={type:"childadded",child:null},pc={type:"childremoved",child:null},yn=class i extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new pi,n=new In,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new de}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(eo,Oo,this.up):rs.lookAt(Oo,eo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(rs),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new tt(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new tt,os=new tt,mc=new tt,as=new tt,dr=new tt,pr=new tt,Xh=new tt,gc=new tt,vc=new tt,xc=new tt,yc=new ke,_c=new ke,Mc=new ke,Gs=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ui.subVectors(s,e),os.subVectors(n,e),mc.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(os),c=Ui.dot(mc),l=os.dot(os),h=os.dot(mc),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(l*c-a*h)*u,v=(o*h-a*c)*u;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,as.x),c.addScaledVector(o,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return yc.setScalar(0),_c.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),Mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(t,e,n,s){return Ui.subVectors(n,e),os.subVectors(t,e),Ui.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ui.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,n),pr.subVectors(r,n),gc.subVectors(t,n);let c=dr.dot(gc),l=pr.dot(gc);if(c<=0&&l<=0)return e.copy(n);vc.subVectors(t,s);let h=dr.dot(vc),p=pr.dot(vc);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(dr,o);xc.subVectors(t,r);let d=dr.dot(xc),v=pr.dot(xc);if(v>=0&&d<=v)return e.copy(r);let M=d*l-c*v;if(M<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(pr,a);let x=h*v-d*p;if(x<=0&&p-h>=0&&d-v>=0)return Xh.subVectors(r,s),a=(p-h)/(p-h+(d-v)),e.copy(s).addScaledVector(Xh,a);let f=1/(x+M+u);return o=M*f,a=u*f,e.copy(n).addScaledVector(dr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},ko={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=Ad(t,1),e=Nn(e,0,1),n=Nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bc(o,r,t+1/3),this.g=bc(o,r,t),this.b=bc(o,r,t-1/3)}return Pe.toWorkingColorSpace(this,s),this}setStyle(t,e=si){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return Pe.fromWorkingColorSpace(Xn.copy(this),t),Math.round(Nn(Xn.r*255,0,255))*65536+Math.round(Nn(Xn.g*255,0,255))*256+Math.round(Nn(Xn.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.fromWorkingColorSpace(Xn.copy(this),e);let n=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.fromWorkingColorSpace(Xn.copy(this),e),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=si){Pe.fromWorkingColorSpace(Xn.copy(this),t);let e=Xn.r,n=Xn.g,s=Xn.b;return t!==si?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(ko);let n=rc(Ss.h,ko.h,e),s=rc(Ss.s,ko.s,e),r=rc(Ss.l,ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new ae;ae.NAMES=Vu;var Hd=0,Ir=class extends Rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=zr(),this.name="",this.blending=br,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=ho,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(n.blending=this.blending),this.side!==Ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==Vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ma=class extends Ir{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ls=Vd();function Vd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Gd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Nn(i,-65504,65504),ls.floatView[0]=i;let t=ls.uint32View[0],e=t>>23&511;return ls.baseTable[e]+((t&8388607)>>ls.shiftTable[e])}function Wd(i){let t=i>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[t]+(i&1023)]+ls.exponentTable[t],ls.floatView[0]}var Gu={toHalfFloat:Gd,fromHalfFloat:Wd},gn=new tt,Bo=new Lt,On=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ii(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),n=ii(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),n=ii(n,this.array),s=ii(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),n=ii(n,this.array),s=ii(s,this.array),r=ii(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ih&&(t.usage=this.usage),t}};var ga=class extends On{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var va=class extends On{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends On{constructor(t,e,n){super(new Float32Array(t),e,n)}},qd=0,Ri=new ce,Sc=new yn,mr=new tt,hi=new ds,no=new ds,Pn=new tt,En=class i extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?va:ga)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,n){return Ri.makeTranslation(t,e,n),this.applyMatrix4(Ri),this}scale(t,e,n){return Ri.makeScale(t,e,n),this.applyMatrix4(Ri),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(hi.min,no.min),hi.expandByPoint(Pn),Pn.addVectors(hi.max,no.max),hi.expandByPoint(Pn)):(hi.expandByPoint(no.min),hi.expandByPoint(no.max))}hi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pn.fromBufferAttribute(a,l),c&&(mr.fromBufferAttribute(t,l),Pn.add(mr)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new On(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<n.count;k++)a[k]=new tt,c[k]=new tt;let l=new tt,h=new tt,p=new tt,u=new Lt,d=new Lt,v=new Lt,M=new tt,x=new tt;function f(k,g,y){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,g),p.fromBufferAttribute(n,y),u.fromBufferAttribute(r,k),d.fromBufferAttribute(r,g),v.fromBufferAttribute(r,y),h.sub(l),p.sub(l),d.sub(u),v.sub(u);let T=1/(d.x*v.y-v.x*d.y);isFinite(T)&&(M.copy(h).multiplyScalar(v.y).addScaledVector(p,-d.y).multiplyScalar(T),x.copy(p).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(T),a[k].add(M),a[g].add(M),a[y].add(M),c[k].add(x),c[g].add(x),c[y].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let k=0,g=A.length;k<g;++k){let y=A[k],T=y.start,F=y.count;for(let C=T,L=T+F;C<L;C+=3)f(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new tt,m=new tt,N=new tt,P=new tt;function U(k){N.fromBufferAttribute(s,k),P.copy(N);let g=a[k];_.copy(g),_.sub(N.multiplyScalar(N.dot(g))).normalize(),m.crossVectors(P,g);let T=m.dot(c[k])<0?-1:1;o.setXYZW(k,_.x,_.y,_.z,T)}for(let k=0,g=A.length;k<g;++k){let y=A[k],T=y.start,F=y.count;for(let C=T,L=T+F;C<L;C+=3)U(t.getX(C+0)),U(t.getX(C+1)),U(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new tt,r=new tt,o=new tt,a=new tt,c=new tt,l=new tt,h=new tt,p=new tt;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),M=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),d=0,v=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*h;for(let f=0;f<h;f++)u[v++]=l[d++]}return new On(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yh=new ce,zs=new Sl,Ho=new qs,Zh=new tt,Vo=new tt,Go=new tt,Wo=new tt,wc=new tt,qo=new tt,$h=new tt,Xo=new tt,Ge=class extends yn{constructor(t=new En,e=new ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(wc.fromBufferAttribute(p,t),o?qo.addScaledVector(wc,h):qo.addScaledVector(wc.sub(e),h))}e.add(qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(Ho.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ho,Zh)===null||zs.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(Yh.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=u.length;v<M;v++){let x=u[v],f=o[x.materialIndex],A=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let m=A,N=_;m<N;m+=3){let P=a.getX(m),U=a.getX(m+1),k=a.getX(m+2);s=Yo(this,f,t,n,l,h,p,P,U,k),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let x=v,f=M;x<f;x+=3){let A=a.getX(x),_=a.getX(x+1),m=a.getX(x+2);s=Yo(this,o,t,n,l,h,p,A,_,m),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,M=u.length;v<M;v++){let x=u[v],f=o[x.materialIndex],A=Math.max(x.start,d.start),_=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let m=A,N=_;m<N;m+=3){let P=m,U=m+1,k=m+2;s=Yo(this,f,t,n,l,h,p,P,U,k),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let x=v,f=M;x<f;x+=3){let A=x,_=x+1,m=x+2;s=Yo(this,o,t,n,l,h,p,A,_,m),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Xd(i,t,e,n,s,r,o,a){let c;if(t.side===Yn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ts,a),c===null)return null;Xo.copy(a),Xo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xo);return l<e.near||l>e.far?null:{distance:l,point:Xo.clone(),object:i}}function Yo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Vo),i.getVertexPosition(c,Go),i.getVertexPosition(l,Wo);let h=Xd(i,t,e,n,Vo,Go,Wo,$h);if(h){let p=new tt;Gs.getBarycoord($h,Vo,Go,Wo,p),s&&(h.uv=Gs.getInterpolatedAttribute(s,a,c,l,p,new Lt)),r&&(h.uv1=Gs.getInterpolatedAttribute(r,a,c,l,p,new Lt)),o&&(h.normal=Gs.getInterpolatedAttribute(o,a,c,l,p,new tt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new tt,materialIndex:0};Gs.getNormal(Vo,Go,Wo,u.normal),h.face=u,h.barycoord=p}return h}var mi=class i extends En{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,d=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(p,2));function v(M,x,f,A,_,m,N,P,U,k,g){let y=m/U,T=N/k,F=m/2,C=N/2,L=P/2,X=U+1,D=k+1,j=0,R=0,q=new tt;for(let G=0;G<D;G++){let Z=G*T-C;for(let S=0;S<X;S++){let B=S*y-F;q[M]=B*A,q[x]=Z*_,q[f]=L,l.push(q.x,q.y,q.z),q[M]=0,q[x]=0,q[f]=P>0?1:-1,h.push(q.x,q.y,q.z),p.push(S/U),p.push(1-G/k),j+=1}}for(let G=0;G<k;G++)for(let Z=0;Z<U;Z++){let S=u+Z+X*G,B=u+Z+X*(G+1),E=u+(Z+1)+X*(G+1),z=u+(Z+1)+X*G;c.push(S,B,z),c.push(B,E,z),R+=6}a.addGroup(d,R,g),d+=R,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}function Yd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var Zd={clone:Lr,merge:Qn},$d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Ir{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ji=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=us}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new tt,Kh=new Lt,Jh=new Lt,Fn=class extends ji{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,Jh),e.subVectors(Jh,Kh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gr=-90,vr=1,wl=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(gr,vr,t,e);s.layers=this.layers,this.add(s);let r=new Fn(gr,vr,t,e);r.layers=this.layers,this.add(r);let o=new Fn(gr,vr,t,e);o.layers=this.layers,this.add(o);let a=new Fn(gr,vr,t,e);a.layers=this.layers,this.add(a);let c=new Fn(gr,vr,t,e);c.layers=this.layers,this.add(c);let l=new Fn(gr,vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===us)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},xa=class extends ri{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ar,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},El=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new mi(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Es});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=vn),new wl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ec=new tt,Jd=new tt,jd=new de,Ni=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ec.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jd.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new qs,Zo=new tt,ya=class{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=us){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],p=s[6],u=s[7],d=s[8],v=s[9],M=s[10],x=s[11],f=s[12],A=s[13],_=s[14],m=s[15];if(n[0].setComponents(c-r,u-l,x-d,m-f).normalize(),n[1].setComponents(c+r,u+l,x+d,m+f).normalize(),n[2].setComponents(c+o,u+h,x+v,m+A).normalize(),n[3].setComponents(c-o,u-h,x-v,m-A).normalize(),n[4].setComponents(c-a,u-p,x-M,m-_).normalize(),e===us)n[5].setComponents(c+a,u+p,x+M,m+_).normalize();else if(e===ha)n[5].setComponents(a,p,M,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){return Os.center.set(0,0,0),Os.radius=.7071067811865476,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<p.length;d++){let v=p[u],M=p[d];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,v=p.length;d<v;d++){let M=p[d];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ki=class i extends En{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,d=[],v=[],M=[],x=[];for(let f=0;f<h;f++){let A=f*u-o;for(let _=0;_<l;_++){let m=_*p-r;v.push(m,-A,0),M.push(0,0,1),x.push(_/a),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<a;A++){let _=A+l*f,m=A+l*(f+1),N=A+1+l*(f+1),P=A+1+l*f;d.push(_,m,P),d.push(m,N,P)}this.setIndex(d),this.setAttribute("position",new be(v,3)),this.setAttribute("normal",new be(M,3)),this.setAttribute("uv",new be(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ep=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Xp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,l0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,O0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,om=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,am=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_m=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Im=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:tp,alphahash_pars_fragment:ep,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:op,aomap_pars_fragment:ap,batching_pars_vertex:cp,batching_vertex:lp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:fp,iridescence_fragment:dp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:vp,clipping_planes_vertex:xp,color_fragment:yp,color_pars_fragment:_p,color_pars_vertex:Mp,color_vertex:bp,common:Sp,cube_uv_reflection_fragment:wp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ap,emissivemap_fragment:Rp,emissivemap_pars_fragment:Cp,colorspace_fragment:Pp,colorspace_pars_fragment:Ip,envmap_fragment:Lp,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Up,envmap_pars_vertex:Np,envmap_physical_pars_fragment:Xp,envmap_vertex:Fp,fog_vertex:zp,fog_pars_vertex:Op,fog_fragment:kp,fog_pars_fragment:Bp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Wp,lights_pars_begin:qp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:$p,lights_phong_pars_fragment:Kp,lights_physical_fragment:Jp,lights_physical_pars_fragment:jp,lights_fragment_begin:Qp,lights_fragment_maps:t0,lights_fragment_end:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:o0,map_pars_fragment:a0,map_particle_fragment:c0,map_particle_pars_fragment:l0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:f0,morphcolor_vertex:d0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:v0,normal_fragment_maps:x0,normal_pars_fragment:y0,normal_pars_vertex:_0,normal_vertex:M0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:P0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:F0,shadowmap_vertex:z0,shadowmask_pars_fragment:O0,skinbase_vertex:k0,skinning_pars_vertex:B0,skinning_vertex:H0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:W0,tonemapping_fragment:q0,tonemapping_pars_fragment:X0,transmission_fragment:Y0,transmission_pars_fragment:Z0,uv_pars_fragment:$0,uv_pars_vertex:K0,uv_vertex:J0,worldpos_vertex:j0,background_vert:Q0,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:om,distanceRGBA_vert:am,distanceRGBA_frag:cm,equirect_vert:lm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:dm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:vm,meshmatcap_frag:xm,meshnormal_vert:ym,meshnormal_frag:_m,meshphong_vert:Mm,meshphong_frag:bm,meshphysical_vert:Sm,meshphysical_frag:wm,meshtoon_vert:Em,meshtoon_frag:Tm,points_vert:Am,points_frag:Rm,shadow_vert:Cm,shadow_frag:Pm,sprite_vert:Im,sprite_frag:Lm},Wt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Yi={basic:{uniforms:Qn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Qn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ae(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Qn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Qn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Qn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new ae(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Qn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Qn([Wt.points,Wt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Qn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Qn([Wt.common,Wt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Qn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Qn([Wt.sprite,Wt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Qn([Wt.common,Wt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Qn([Wt.lights,Wt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Yi.physical={uniforms:Qn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var $o={r:0,b:0,g:0},ks=new pi,Dm=new ce;function Um(i,t,e,n,s,r,o){let a=new ae(0),c=r===!0?0:1,l,h,p=null,u=0,d=null;function v(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?e:t).get(_)),_}function M(A){let _=!1,m=v(A);m===null?f(a,c):m&&m.isColor&&(f(m,1),_=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,_){let m=v(_);m&&(m.isCubeTexture||m.mapping===La)?(h===void 0&&(h=new Ge(new mi(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Lr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ks.copy(_.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=m,h.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(ks)),h.material.toneMapped=Pe.getTransfer(m.colorSpace)!==Ze,(p!==m||u!==m.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,p=m,u=m.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ge(new ki(2,2),new Tn({name:"BackgroundMaterial",uniforms:Lr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(m.colorSpace)!==Ze,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(p!==m||u!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function f(A,_){A.getRGB($o,Wu(i)),n.buffers.color.setClear($o.r,$o.g,$o.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(A,_=1){a.set(A),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,f(a,c)},render:M,addToRenderList:x}}function Nm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,T,F,C,L){let X=!1,D=p(C,F,T);r!==D&&(r=D,l(r.object)),X=d(y,C,F,L),X&&v(y,C,F,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,m(y,T,F,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function p(y,T,F){let C=F.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let X=L[T.id];X===void 0&&(X={},L[T.id]=X);let D=X[C];return D===void 0&&(D=u(c()),X[C]=D),D}function u(y){let T=[],F=[],C=[];for(let L=0;L<e;L++)T[L]=0,F[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:F,attributeDivisors:C,object:y,attributes:{},index:null}}function d(y,T,F,C){let L=r.attributes,X=T.attributes,D=0,j=F.getAttributes();for(let R in j)if(j[R].location>=0){let G=L[R],Z=X[R];if(Z===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),G===void 0||G.attribute!==Z||Z&&G.data!==Z.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function v(y,T,F,C){let L={},X=T.attributes,D=0,j=F.getAttributes();for(let R in j)if(j[R].location>=0){let G=X[R];G===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(G=y.instanceColor));let Z={};Z.attribute=G,G&&G.data&&(Z.data=G.data),L[R]=Z,D++}r.attributes=L,r.attributesNum=D,r.index=C}function M(){let y=r.newAttributes;for(let T=0,F=y.length;T<F;T++)y[T]=0}function x(y){f(y,0)}function f(y,T){let F=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;F[y]=1,C[y]===0&&(i.enableVertexAttribArray(y),C[y]=1),L[y]!==T&&(i.vertexAttribDivisor(y,T),L[y]=T)}function A(){let y=r.newAttributes,T=r.enabledAttributes;for(let F=0,C=T.length;F<C;F++)T[F]!==y[F]&&(i.disableVertexAttribArray(F),T[F]=0)}function _(y,T,F,C,L,X,D){D===!0?i.vertexAttribIPointer(y,T,F,L,X):i.vertexAttribPointer(y,T,F,C,L,X)}function m(y,T,F,C){M();let L=C.attributes,X=F.getAttributes(),D=T.defaultAttributeValues;for(let j in X){let R=X[j];if(R.location>=0){let q=L[j];if(q===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){let G=q.normalized,Z=q.itemSize,S=t.get(q);if(S===void 0)continue;let B=S.buffer,E=S.type,z=S.bytesPerElement,W=E===i.INT||E===i.UNSIGNED_INT||q.gpuType===eh;if(q.isInterleavedBufferAttribute){let V=q.data,rt=V.stride,it=q.offset;if(V.isInstancedInterleavedBuffer){for(let et=0;et<R.locationSize;et++)f(R.location+et,V.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let et=0;et<R.locationSize;et++)x(R.location+et);i.bindBuffer(i.ARRAY_BUFFER,B);for(let et=0;et<R.locationSize;et++)_(R.location+et,Z/R.locationSize,E,G,rt*z,(it+Z/R.locationSize*et)*z,W)}else{if(q.isInstancedBufferAttribute){for(let V=0;V<R.locationSize;V++)f(R.location+V,q.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let V=0;V<R.locationSize;V++)x(R.location+V);i.bindBuffer(i.ARRAY_BUFFER,B);for(let V=0;V<R.locationSize;V++)_(R.location+V,Z/R.locationSize,E,G,Z*z,Z/R.locationSize*V*z,W)}}else if(D!==void 0){let G=D[j];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(R.location,G);break;case 3:i.vertexAttrib3fv(R.location,G);break;case 4:i.vertexAttrib4fv(R.location,G);break;default:i.vertexAttrib1fv(R.location,G)}}}}A()}function N(){k();for(let y in n){let T=n[y];for(let F in T){let C=T[F];for(let L in C)h(C[L].object),delete C[L];delete T[F]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let F in T){let C=T[F];for(let L in C)h(C[L].object),delete C[L];delete T[F]}delete n[y.id]}function U(y){for(let T in n){let F=n[T];if(F[y.id]===void 0)continue;let C=F[y.id];for(let L in C)h(C[L].object),delete C[L];delete F[y.id]}}function k(){g(),o=!0,r!==s&&(r=s,l(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:g,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:x,disableUnusedAttributes:A}}function Fm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,p){p!==0&&(i.drawArraysInstanced(n,l,h,p),e.update(h,n,p))}function a(l,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let d=0;for(let v=0;v<p;v++)d+=h[v];e.update(d,n,1)}function c(l,h,p,u){if(p===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)o(l[v],h[v],u[v]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,p);let v=0;for(let M=0;M<p;M++)v+=h[M]*u[M];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==fi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let k=U===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==zi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==$i&&!k)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:A,maxVaryings:_,maxFragmentUniforms:m,vertexTextures:N,maxSamples:P}}function Om(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ni,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){let v=p.clippingPlanes,M=p.clipIntersection,x=p.clipShadows,f=i.get(p);if(!s||v===null||v.length===0||r&&!x)r?h(null):l();else{let A=r?0:n,_=A*4,m=f.clippingState||null;c.value=m,m=h(v,u,_,d);for(let N=0;N!==_;++N)m[N]=e[N];f.clippingState=m,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,d,v){let M=p!==null?p.length:0,x=null;if(M!==0){if(x=c.value,v!==!0||x===null){let f=d+M*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(x===null||x.length<f)&&(x=new Float32Array(f));for(let _=0,m=d;_!==M;++_,m+=4)o.copy(p[_]).applyMatrix4(A,a),o.normal.toArray(x,m),x[m+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}function km(i){let t=new WeakMap;function e(o,a){return a===Gc?o.mapping=Ar:a===Wc&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gc||a===Wc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new El(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fo=class extends ji{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_r=4,jh=[.125,.215,.35,.446,.526,.582],Ws=20,Tc=new fo,Qh=new ae,Ac=null,Rc=0,Cc=0,Pc=!1,Hs=(1+Math.sqrt(5))/2,xr=1/Hs,tu=[new tt(-Hs,xr,0),new tt(Hs,xr,0),new tt(-xr,0,Hs),new tt(xr,0,Hs),new tt(0,Hs,-xr),new tt(0,Hs,xr),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],_a=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Rc,Cc),this._renderer.xr.enabled=Pc,t.scissorTest=!1,Ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ar||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Hi,format:fi,colorSpace:gi,depthBuffer:!1},s=eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bm(r)),this._blurMaterial=Hm(r,t,e)}return s}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,Tc)}_sceneToCubeUV(t,e,n,s){let a=new Fn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(Qh),h.toneMapping=Ki,h.autoClear=!1;let d=new ma({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),v=new Ge(new mi,d),M=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,M=!0):(d.color.copy(Qh),M=!0);for(let f=0;f<6;f++){let A=f%3;A===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):A===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;Ko(s,A*_,f>2?_:0,_,_),h.setRenderTarget(s),M&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=p,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ar||t.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ko(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Tc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tu[(s-r-1)%tu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new Ge(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ws-1),M=r/v,x=isFinite(r)?1+Math.floor(h*M):Ws;x>Ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ws}`);let f=[],A=0;for(let U=0;U<Ws;++U){let k=U/M,g=Math.exp(-k*k/2);f.push(g),U===0?A+=g:U<x&&(A+=2*g)}for(let U=0;U<f.length;U++)f[U]=f[U]/A;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=v,u.mipInt.value=_-n;let m=this._sizeLods[s],N=3*m*(s>_-_r?s-_+_r:0),P=4*(this._cubeSize-m);Ko(e,N,P,3*m,2*m),c.setRenderTarget(e),c.render(p,Tc)}};function Bm(i){let t=[],e=[],n=[],s=i,r=i-_r+1+jh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-_r?c=jh[o-i+_r-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,p=1+l,u=[h,h,p,h,p,p,h,h,p,p,h,p],d=6,v=6,M=3,x=2,f=1,A=new Float32Array(M*v*d),_=new Float32Array(x*v*d),m=new Float32Array(f*v*d);for(let P=0;P<d;P++){let U=P%3*2/3-1,k=P>2?0:-1,g=[U,k,0,U+2/3,k,0,U+2/3,k+1,0,U,k,0,U+2/3,k+1,0,U,k+1,0];A.set(g,M*v*P),_.set(u,x*v*P);let y=[P,P,P,P,P,P];m.set(y,f*v*P)}let N=new En;N.setAttribute("position",new On(A,M)),N.setAttribute("uv",new On(_,x)),N.setAttribute("faceIndex",new On(m,f)),t.push(N),s>_r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function eu(i,t,e){let n=new xn(i,t,e);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ko(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hm(i,t,e){let n=new Float32Array(Ws),s=new tt(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function nu(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function iu(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Gc||c===Wc,h=c===Ar||c===Rr;if(l||h){let p=t.get(a),u=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new _a(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new _a(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wm(i,t,e,n){let s={},r=new WeakMap;function o(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);for(let v in u.morphAttributes){let M=u.morphAttributes[v];for(let x=0,f=M.length;x<f;x++)t.remove(M[x])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(p,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(p){let u=p.attributes;for(let v in u)t.update(u[v],i.ARRAY_BUFFER);let d=p.morphAttributes;for(let v in d){let M=d[v];for(let x=0,f=M.length;x<f;x++)t.update(M[x],i.ARRAY_BUFFER)}}function l(p){let u=[],d=p.index,v=p.attributes.position,M=0;if(d!==null){let A=d.array;M=d.version;for(let _=0,m=A.length;_<m;_+=3){let N=A[_+0],P=A[_+1],U=A[_+2];u.push(N,P,P,U,U,N)}}else if(v!==void 0){let A=v.array;M=v.version;for(let _=0,m=A.length/3-1;_<m;_+=3){let N=_+0,P=_+1,U=_+2;u.push(N,P,P,U,U,N)}}else return;let x=new(Hu(u)?va:ga)(u,1);x.version=M;let f=r.get(p);f&&t.remove(f),r.set(p,x)}function h(p){let u=r.get(p);if(u){let d=p.index;d!==null&&u.version<d.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:h}}function qm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,u*o,v),e.update(d,n,v))}function h(u,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,v);let x=0;for(let f=0;f<v;f++)x+=d[f];e.update(x,n,1)}function p(u,d,v,M){if(v===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<u.length;f++)l(u[f]/o,d[f],M[f]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,M,0,v);let f=0;for(let A=0;A<v;A++)f+=d[A]*M[A];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Xm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ym(i,t,e){let n=new WeakMap,s=new ke;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let g=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],_=0;d===!0&&(_=1),v===!0&&(_=2),M===!0&&(_=3);let m=a.attributes.position.count*_,N=1;m>t.maxTextureSize&&(N=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let P=new Float32Array(m*N*4*p),U=new da(P,m,N,p);U.type=$i,U.needsUpdate=!0;let k=_*4;for(let y=0;y<p;y++){let T=x[y],F=f[y],C=A[y],L=m*N*4*y;for(let X=0;X<T.count;X++){let D=X*k;d===!0&&(s.fromBufferAttribute(T,X),P[L+D+0]=s.x,P[L+D+1]=s.y,P[L+D+2]=s.z,P[L+D+3]=0),v===!0&&(s.fromBufferAttribute(F,X),P[L+D+4]=s.x,P[L+D+5]=s.y,P[L+D+6]=s.z,P[L+D+7]=0),M===!0&&(s.fromBufferAttribute(C,X),P[L+D+8]=s.x,P[L+D+9]=s.y,P[L+D+10]=s.z,P[L+D+11]=C.itemSize===4?s.w:1)}}u={count:p,texture:U,size:new Lt(m,N)},n.set(a,u),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let v=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Zm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,p=t.get(c,h);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return p}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Xs=class extends ri{constructor(t,e,n,s,r,o,a,c,l,h=Sr){if(h!==Sr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Sr&&(n=Ji),n===void 0&&h===Pr&&(n=Cr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:di,this.minFilter=c!==void 0?c:di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xu=new ri,su=new Xs(1,1),Yu=new da,Zu=new bl,$u=new xa,ru=[],ou=[],au=new Float32Array(16),cu=new Float32Array(9),lu=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Na(i,t){let e=ou[t];e===void 0&&(e=new Int32Array(t),ou[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function Qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Rn(e,n)}}function t1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),Rn(e,n)}}function e1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;au.set(n),i.uniformMatrix4fv(this.addr,!1,au),Rn(e,n)}}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function o1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(su.compareFunction=Ua,r=su):r=Xu,e.setTexture2D(t||r,s)}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zu,s)}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$u,s)}function d1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function p1(i){switch(i){case 5126:return $m;case 35664:return Km;case 35665:return Jm;case 35666:return jm;case 35674:return Qm;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return c1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}function m1(i,t){i.uniform1fv(this.addr,t)}function g1(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function v1(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function x1(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function y1(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _1(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M1(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b1(i,t){i.uniform1iv(this.addr,t)}function S1(i,t){i.uniform2iv(this.addr,t)}function w1(i,t){i.uniform3iv(this.addr,t)}function E1(i,t){i.uniform4iv(this.addr,t)}function T1(i,t){i.uniform1uiv(this.addr,t)}function A1(i,t){i.uniform2uiv(this.addr,t)}function R1(i,t){i.uniform3uiv(this.addr,t)}function C1(i,t){i.uniform4uiv(this.addr,t)}function P1(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xu,r[o])}function I1(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zu,r[o])}function L1(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$u,r[o])}function D1(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yu,r[o])}function U1(i){switch(i){case 5126:return m1;case 35664:return g1;case 35665:return v1;case 35666:return x1;case 35674:return y1;case 35675:return _1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return S1;case 35668:case 35672:return w1;case 35669:case 35673:return E1;case 5125:return T1;case 36294:return A1;case 36295:return R1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}var Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p1(e.type)}},Al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U1(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function hu(i,t){i.seq.push(t),i.map[t.id]=t}function N1(i,t,e){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),o=Ic.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hu(e,l===void 0?new Tl(a,i,t):new Al(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Rl(a),hu(e,p)),e=p}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);N1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var F1=37297,z1=0;function O1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fu=new de;function k1(i){Pe._getMatrix(fu,Pe.workingColorSpace,i);let t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function du(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+O1(i.getShaderSource(t),o)}else return s}function B1(i,t){let e=k1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H1(i,t){let e;switch(t){case cd:e="Linear";break;case ld:e="Reinhard";break;case hd:e="Cineon";break;case ud:e="ACESFilmic";break;case dd:e="AgX";break;case pd:e="Neutral";break;case fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new tt;function V1(){Pe.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function W1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function oo(i){return i!==""}function pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(i){return i.replace(X1,Z1)}var Y1=new Map;function Z1(i,t){let e=xe[t];if(e===void 0){let n=Y1.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}var $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(i){return i.replace($1,K1)}function K1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function J1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cs&&(t="SHADOWMAP_TYPE_VSM"),t}function j1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ar:case Rr:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rr&&(t="ENVMAP_MODE_REFRACTION"),t}function tg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cu:t="ENVMAP_BLENDING_MULTIPLY";break;case od:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function eg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ng(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=J1(e),l=j1(e),h=Q1(e),p=tg(e),u=eg(e),d=G1(e),v=W1(r),M=s.createProgram(),x,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(oo).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(oo).join(`
`),f.length>0&&(f+=`
`)):(x=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),f=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ki?H1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),V1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),o=Cl(o),o=pu(o,e),o=mu(o,e),a=Cl(a),a=pu(a,e),a=mu(a,e),o=gu(o),a=gu(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Oi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=A+x+o,m=A+f+a,N=uu(s,s.VERTEX_SHADER,_),P=uu(s,s.FRAGMENT_SHADER,m);s.attachShader(M,N),s.attachShader(M,P),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function U(T){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(M).trim(),C=s.getShaderInfoLog(N).trim(),L=s.getShaderInfoLog(P).trim(),X=!0,D=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,N,P);else{let j=du(s,N,"vertex"),R=du(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+j+`
`+R)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(C===""||L==="")&&(D=!1);D&&(T.diagnostics={runnable:X,programLog:F,vertexShader:{log:C,prefix:x},fragmentShader:{log:L,prefix:f}})}s.deleteShader(N),s.deleteShader(P),k=new Er(s,M),g=q1(s,M)}let k;this.getUniforms=function(){return k===void 0&&U(this),k};let g;this.getAttributes=function(){return g===void 0&&U(this),g};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,F1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z1++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=P,this}var ig=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Il(t),e.set(t,n)),n}},Il=class{constructor(t){this.id=ig++,this.code=t,this.usedTimes=0}};function sg(i,t,e,n,s,r,o){let a=new pa,c=new Pl,l=new Set,h=[],p=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,T,F,C){let L=F.fog,X=C.geometry,D=g.isMeshStandardMaterial?F.environment:null,j=(g.isMeshStandardMaterial?e:t).get(g.envMap||D),R=j&&j.mapping===La?j.image.height:null,q=v[g.type];g.precision!==null&&(d=s.getMaxPrecision(g.precision),d!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));let G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Z=G!==void 0?G.length:0,S=0;X.morphAttributes.position!==void 0&&(S=1),X.morphAttributes.normal!==void 0&&(S=2),X.morphAttributes.color!==void 0&&(S=3);let B,E,z,W;if(q){let ve=Yi[q];B=ve.vertexShader,E=ve.fragmentShader}else B=g.vertexShader,E=g.fragmentShader,c.update(g),z=c.getVertexShaderID(g),W=c.getFragmentShaderID(g);let V=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),it=C.isInstancedMesh===!0,et=C.isBatchedMesh===!0,$=!!g.map,H=!!g.matcap,Y=!!j,I=!!g.aoMap,ft=!!g.lightMap,ht=!!g.bumpMap,_t=!!g.normalMap,bt=!!g.displacementMap,Ct=!!g.emissiveMap,wt=!!g.metalnessMap,w=!!g.roughnessMap,b=g.anisotropy>0,Q=g.clearcoat>0,st=g.dispersion>0,dt=g.iridescence>0,ot=g.sheen>0,Tt=g.transmission>0,ut=b&&!!g.anisotropyMap,vt=Q&&!!g.clearcoatMap,Ut=Q&&!!g.clearcoatNormalMap,lt=Q&&!!g.clearcoatRoughnessMap,St=dt&&!!g.iridescenceMap,Rt=dt&&!!g.iridescenceThicknessMap,qt=ot&&!!g.sheenColorMap,Nt=ot&&!!g.sheenRoughnessMap,le=!!g.specularMap,Qt=!!g.specularColorMap,zt=!!g.specularIntensityMap,K=Tt&&!!g.transmissionMap,At=Tt&&!!g.thicknessMap,yt=!!g.gradientMap,Mt=!!g.alphaMap,Dt=g.alphaTest>0,Vt=!!g.alphaHash,ee=!!g.extensions,ne=Ki;g.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ne=i.toneMapping);let De={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:B,fragmentShader:E,defines:g.defines,customVertexShaderID:z,customFragmentShaderID:W,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:et,batchingColor:et&&C._colorsTexture!==null,instancing:it,instancingColor:it&&C.instanceColor!==null,instancingMorph:it&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:gi,alphaToCoverage:!!g.alphaToCoverage,map:$,matcap:H,envMap:Y,envMapMode:Y&&j.mapping,envMapCubeUVHeight:R,aoMap:I,lightMap:ft,bumpMap:ht,normalMap:_t,displacementMap:u&&bt,emissiveMap:Ct,normalMapObjectSpace:_t&&g.normalMapType===yd,normalMapTangentSpace:_t&&g.normalMapType===xd,metalnessMap:wt,roughnessMap:w,anisotropy:b,anisotropyMap:ut,clearcoat:Q,clearcoatMap:vt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:lt,dispersion:st,iridescence:dt,iridescenceMap:St,iridescenceThicknessMap:Rt,sheen:ot,sheenColorMap:qt,sheenRoughnessMap:Nt,specularMap:le,specularColorMap:Qt,specularIntensityMap:zt,transmission:Tt,transmissionMap:K,thicknessMap:At,gradientMap:yt,opaque:g.transparent===!1&&g.blending===br&&g.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Dt,alphaHash:Vt,combine:g.combine,mapUv:$&&M(g.map.channel),aoMapUv:I&&M(g.aoMap.channel),lightMapUv:ft&&M(g.lightMap.channel),bumpMapUv:ht&&M(g.bumpMap.channel),normalMapUv:_t&&M(g.normalMap.channel),displacementMapUv:bt&&M(g.displacementMap.channel),emissiveMapUv:Ct&&M(g.emissiveMap.channel),metalnessMapUv:wt&&M(g.metalnessMap.channel),roughnessMapUv:w&&M(g.roughnessMap.channel),anisotropyMapUv:ut&&M(g.anisotropyMap.channel),clearcoatMapUv:vt&&M(g.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&M(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&M(g.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&M(g.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&M(g.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&M(g.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&M(g.sheenRoughnessMap.channel),specularMapUv:le&&M(g.specularMap.channel),specularColorMapUv:Qt&&M(g.specularColorMap.channel),specularIntensityMapUv:zt&&M(g.specularIntensityMap.channel),transmissionMapUv:K&&M(g.transmissionMap.channel),thicknessMapUv:At&&M(g.thicknessMap.channel),alphaMapUv:Mt&&M(g.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(_t||b),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!X.attributes.uv&&($||Mt),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:rt,skinning:C.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:S,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:$&&g.map.isVideoTexture===!0&&Pe.getTransfer(g.map.colorSpace)===Ze,decodeVideoTextureEmissive:Ct&&g.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(g.emissiveMap.colorSpace)===Ze,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===zn,flipSided:g.side===Yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ee&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&g.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function f(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let T in g.defines)y.push(T),y.push(g.defines[T]);return g.isRawShaderMaterial===!1&&(A(y,g),_(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function A(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function _(g,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),g.push(a.mask)}function m(g){let y=v[g.type],T;if(y){let F=Yi[y];T=Zd.clone(F.uniforms)}else T=g.uniforms;return T}function N(g,y){let T;for(let F=0,C=h.length;F<C;F++){let L=h[F];if(L.cacheKey===y){T=L,++T.usedTimes;break}}return T===void 0&&(T=new ng(i,y,g,r),h.push(T)),T}function P(g){if(--g.usedTimes===0){let y=h.indexOf(g);h[y]=h[h.length-1],h.pop(),g.destroy()}}function U(g){c.remove(g)}function k(){c.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:m,acquireProgram:N,releaseProgram:P,releaseShaderCache:U,programs:h,dispose:k}}function rg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,u,d,v,M,x){let f=i[t];return f===void 0?(f={id:p.id,object:p,geometry:u,material:d,groupOrder:v,renderOrder:p.renderOrder,z:M,group:x},i[t]=f):(f.id=p.id,f.object=p,f.geometry=u,f.material=d,f.groupOrder=v,f.renderOrder=p.renderOrder,f.z=M,f.group=x),t++,f}function a(p,u,d,v,M,x){let f=o(p,u,d,v,M,x);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(p,u,d,v,M,x){let f=o(p,u,d,v,M,x);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(p,u){e.length>1&&e.sort(p||og),n.length>1&&n.sort(u||xu),s.length>1&&s.sort(u||xu)}function h(){for(let p=t,u=i.length;p<u;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ag(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yu,i.set(n,[o])):s>=r.length?(o=new yu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new tt,color:new ae};break;case"SpotLight":e={position:new tt,direction:new tt,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hg=0;function ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fg(i){let t=new cg,e=lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new tt);let s=new tt,r=new ce,o=new ce;function a(l){let h=0,p=0,u=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let d=0,v=0,M=0,x=0,f=0,A=0,_=0,m=0,N=0,P=0,U=0;l.sort(ug);for(let g=0,y=l.length;g<y;g++){let T=l[g],F=T.color,C=T.intensity,L=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=F.r*C,p+=F.g*C,u+=F.b*C;else if(T.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(T.sh.coefficients[D],C);U++}else if(T.isDirectionalLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let j=T.shadow,R=e.get(T);R.shadowIntensity=j.intensity,R.shadowBias=j.bias,R.shadowNormalBias=j.normalBias,R.shadowRadius=j.radius,R.shadowMapSize=j.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=T.shadow.matrix,A++}n.directional[d]=D,d++}else if(T.isSpotLight){let D=t.get(T);D.position.setFromMatrixPosition(T.matrixWorld),D.color.copy(F).multiplyScalar(C),D.distance=L,D.coneCos=Math.cos(T.angle),D.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),D.decay=T.decay,n.spot[M]=D;let j=T.shadow;if(T.map&&(n.spotLightMap[N]=T.map,N++,j.updateMatrices(T),T.castShadow&&P++),n.spotLightMatrix[M]=j.matrix,T.castShadow){let R=e.get(T);R.shadowIntensity=j.intensity,R.shadowBias=j.bias,R.shadowNormalBias=j.normalBias,R.shadowRadius=j.radius,R.shadowMapSize=j.mapSize,n.spotShadow[M]=R,n.spotShadowMap[M]=X,m++}M++}else if(T.isRectAreaLight){let D=t.get(T);D.color.copy(F).multiplyScalar(C),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=D,x++}else if(T.isPointLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),D.distance=T.distance,D.decay=T.decay,T.castShadow){let j=T.shadow,R=e.get(T);R.shadowIntensity=j.intensity,R.shadowBias=j.bias,R.shadowNormalBias=j.normalBias,R.shadowRadius=j.radius,R.shadowMapSize=j.mapSize,R.shadowCameraNear=j.camera.near,R.shadowCameraFar=j.camera.far,n.pointShadow[v]=R,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=T.shadow.matrix,_++}n.point[v]=D,v++}else if(T.isHemisphereLight){let D=t.get(T);D.skyColor.copy(T.color).multiplyScalar(C),D.groundColor.copy(T.groundColor).multiplyScalar(C),n.hemi[f]=D,f++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let k=n.hash;(k.directionalLength!==d||k.pointLength!==v||k.spotLength!==M||k.rectAreaLength!==x||k.hemiLength!==f||k.numDirectionalShadows!==A||k.numPointShadows!==_||k.numSpotShadows!==m||k.numSpotMaps!==N||k.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=x,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=m+N-P,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=U,k.directionalLength=d,k.pointLength=v,k.spotLength=M,k.rectAreaLength=x,k.hemiLength=f,k.numDirectionalShadows=A,k.numPointShadows=_,k.numSpotShadows=m,k.numSpotMaps=N,k.numLightProbes=U,n.version=hg++)}function c(l,h){let p=0,u=0,d=0,v=0,M=0,x=h.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){let _=l[f];if(_.isDirectionalLight){let m=n.directional[p];m.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(x),p++}else if(_.isSpotLight){let m=n.spot[d];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(x),m.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let m=n.rectArea[v];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),m.halfWidth.set(_.width*.5,0,0),m.halfHeight.set(0,_.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let m=n.point[u];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let m=n.hemi[M];m.direction.setFromMatrixPosition(_.matrixWorld),m.direction.transformDirection(x),M++}}}return{setup:a,setupView:c,state:n}}function _u(i){let t=new fg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function dg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _u(i),t.set(s,[a])):r>=o.length?(a=new _u(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ll=class extends Ir{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends Ir{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gg(i,t,e){let n=new ya,s=new Lt,r=new Lt,o=new ke,a=new Ll({depthPacking:vd}),c=new Dl,l={},h=e.maxTextureSize,p={[Ts]:Yn,[Yn]:Ts,[zn]:zn},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new En;v.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ge(v,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let f=this.type;this.render=function(P,U,k){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;let g=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Es),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let C=f!==cs&&this.type===cs,L=f===cs&&this.type!==cs;for(let X=0,D=P.length;X<D;X++){let j=P[X],R=j.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let q=R.getFrameExtents();if(s.multiply(q),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,R.mapSize.y=r.y)),R.map===null||C===!0||L===!0){let Z=this.type!==cs?{minFilter:di,magFilter:di}:{};R.map!==null&&R.map.dispose(),R.map=new xn(s.x,s.y,Z),R.map.texture.name=j.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let G=R.getViewportCount();for(let Z=0;Z<G;Z++){let S=R.getViewport(Z);o.set(r.x*S.x,r.y*S.y,r.x*S.z,r.y*S.w),F.viewport(o),R.updateMatrices(j,Z),n=R.getFrustum(),m(U,k,R.camera,j,this.type)}R.isPointLightShadow!==!0&&this.type===cs&&A(R,k),R.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(g,y,T)};function A(P,U){let k=t.update(M);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new xn(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(U,null,k,u,M,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(U,null,k,d,M,null)}function _(P,U,k,g){let y=null,T=k.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)y=T;else if(y=k.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let F=y.uuid,C=U.uuid,L=l[F];L===void 0&&(L={},l[F]=L);let X=L[C];X===void 0&&(X=y.clone(),L[C]=X,U.addEventListener("dispose",N)),y=X}if(y.visible=U.visible,y.wireframe=U.wireframe,g===cs?y.side=U.shadowSide!==null?U.shadowSide:U.side:y.side=U.shadowSide!==null?U.shadowSide:p[U.side],y.alphaMap=U.alphaMap,y.alphaTest=U.alphaTest,y.map=U.map,y.clipShadows=U.clipShadows,y.clippingPlanes=U.clippingPlanes,y.clipIntersection=U.clipIntersection,y.displacementMap=U.displacementMap,y.displacementScale=U.displacementScale,y.displacementBias=U.displacementBias,y.wireframeLinewidth=U.wireframeLinewidth,y.linewidth=U.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=i.properties.get(y);F.light=k}return y}function m(P,U,k,g,y){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===cs)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,P.matrixWorld);let C=t.update(P),L=P.material;if(Array.isArray(L)){let X=C.groups;for(let D=0,j=X.length;D<j;D++){let R=X[D],q=L[R.materialIndex];if(q&&q.visible){let G=_(P,q,g,y);P.onBeforeShadow(i,P,U,k,C,G,R),i.renderBufferDirect(k,null,C,G,P,R),P.onAfterShadow(i,P,U,k,C,G,R)}}}else if(L.visible){let X=_(P,L,g,y);P.onBeforeShadow(i,P,U,k,C,X,null),i.renderBufferDirect(k,null,C,X,P,null),P.onAfterShadow(i,P,U,k,C,X,null)}}let F=P.children;for(let C=0,L=F.length;C<L;C++)m(F[C],U,k,g,y)}function N(P){P.target.removeEventListener("dispose",N);for(let k in l){let g=l[k],y=P.target.uuid;y in g&&(g[y].dispose(),delete g[y])}}}var vg={[Fc]:zc,[Oc]:Hc,[kc]:Vc,[Tr]:Bc,[zc]:Fc,[Hc]:Oc,[Vc]:kc,[Bc]:Tr};function xg(i,t){function e(){let K=!1,At=new ke,yt=null,Mt=new ke(0,0,0,0);return{setMask:function(Dt){yt!==Dt&&!K&&(i.colorMask(Dt,Dt,Dt,Dt),yt=Dt)},setLocked:function(Dt){K=Dt},setClear:function(Dt,Vt,ee,ne,De){De===!0&&(Dt*=ne,Vt*=ne,ee*=ne),At.set(Dt,Vt,ee,ne),Mt.equals(At)===!1&&(i.clearColor(Dt,Vt,ee,ne),Mt.copy(At))},reset:function(){K=!1,yt=null,Mt.set(-1,0,0,0)}}}function n(){let K=!1,At=!1,yt=null,Mt=null,Dt=null;return{setReversed:function(Vt){if(At!==Vt){let ee=t.get("EXT_clip_control");At?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let ne=Dt;Dt=null,this.setClear(ne)}At=Vt},getReversed:function(){return At},setTest:function(Vt){Vt?V(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(Vt){yt!==Vt&&!K&&(i.depthMask(Vt),yt=Vt)},setFunc:function(Vt){if(At&&(Vt=vg[Vt]),Mt!==Vt){switch(Vt){case Fc:i.depthFunc(i.NEVER);break;case zc:i.depthFunc(i.ALWAYS);break;case Oc:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Vt}},setLocked:function(Vt){K=Vt},setClear:function(Vt){Dt!==Vt&&(At&&(Vt=1-Vt),i.clearDepth(Vt),Dt=Vt)},reset:function(){K=!1,yt=null,Mt=null,Dt=null,At=!1}}}function s(){let K=!1,At=null,yt=null,Mt=null,Dt=null,Vt=null,ee=null,ne=null,De=null;return{setTest:function(ve){K||(ve?V(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(ve){At!==ve&&!K&&(i.stencilMask(ve),At=ve)},setFunc:function(ve,rn,Gn){(yt!==ve||Mt!==rn||Dt!==Gn)&&(i.stencilFunc(ve,rn,Gn),yt=ve,Mt=rn,Dt=Gn)},setOp:function(ve,rn,Gn){(Vt!==ve||ee!==rn||ne!==Gn)&&(i.stencilOp(ve,rn,Gn),Vt=ve,ee=rn,ne=Gn)},setLocked:function(ve){K=ve},setClear:function(ve){De!==ve&&(i.clearStencil(ve),De=ve)},reset:function(){K=!1,At=null,yt=null,Mt=null,Dt=null,Vt=null,ee=null,ne=null,De=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},p={},u=new WeakMap,d=[],v=null,M=!1,x=null,f=null,A=null,_=null,m=null,N=null,P=null,U=new ae(0,0,0),k=0,g=!1,y=null,T=null,F=null,C=null,L=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,j=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(R)[1]),D=j>=1):R.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),D=j>=2);let q=null,G={},Z=i.getParameter(i.SCISSOR_BOX),S=i.getParameter(i.VIEWPORT),B=new ke().fromArray(Z),E=new ke().fromArray(S);function z(K,At,yt,Mt){let Dt=new Uint8Array(4),Vt=i.createTexture();i.bindTexture(K,Vt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<yt;ee++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(At+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Vt}let W={};W[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Tr),ht(!1),_t(wh),V(i.CULL_FACE),I(Es);function V(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function rt(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function it(K,At){return p[K]!==At?(i.bindFramebuffer(K,At),p[K]=At,K===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=At),K===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=At),!0):!1}function et(K,At){let yt=d,Mt=!1;if(K){yt=u.get(At),yt===void 0&&(yt=[],u.set(At,yt));let Dt=K.textures;if(yt.length!==Dt.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Vt=0,ee=Dt.length;Vt<ee;Vt++)yt[Vt]=i.COLOR_ATTACHMENT0+Vt;yt.length=Dt.length,Mt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(yt)}function $(K){return v!==K?(i.useProgram(K),v=K,!0):!1}let H={[Vs]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};H[Xf]=i.MIN,H[Yf]=i.MAX;let Y={[Zf]:i.ZERO,[th]:i.ONE,[$f]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function I(K,At,yt,Mt,Dt,Vt,ee,ne,De,ve){if(K===Es){M===!0&&(rt(i.BLEND),M=!1);return}if(M===!1&&(V(i.BLEND),M=!0),K!==Ql){if(K!==x||ve!==g){if((f!==Vs||m!==Vs)&&(i.blendEquation(i.FUNC_ADD),f=Vs,m=Vs),ve)switch(K){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}A=null,_=null,N=null,P=null,U.set(0,0,0),k=0,x=K,g=ve}return}Dt=Dt||At,Vt=Vt||yt,ee=ee||Mt,(At!==f||Dt!==m)&&(i.blendEquationSeparate(H[At],H[Dt]),f=At,m=Dt),(yt!==A||Mt!==_||Vt!==N||ee!==P)&&(i.blendFuncSeparate(Y[yt],Y[Mt],Y[Vt],Y[ee]),A=yt,_=Mt,N=Vt,P=ee),(ne.equals(U)===!1||De!==k)&&(i.blendColor(ne.r,ne.g,ne.b,De),U.copy(ne),k=De),x=K,g=!1}function ft(K,At){K.side===zn?rt(i.CULL_FACE):V(i.CULL_FACE);let yt=K.side===Yn;At&&(yt=!yt),ht(yt),K.blending===br&&K.transparent===!1?I(Es):I(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Mt=K.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Ct(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(K){y!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),y=K)}function _t(K){K!==Hf?(V(i.CULL_FACE),K!==T&&(K===wh?i.cullFace(i.BACK):K===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),T=K}function bt(K){K!==F&&(D&&i.lineWidth(K),F=K)}function Ct(K,At,yt){K?(V(i.POLYGON_OFFSET_FILL),(C!==At||L!==yt)&&(i.polygonOffset(At,yt),C=At,L=yt)):rt(i.POLYGON_OFFSET_FILL)}function wt(K){K?V(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function w(K){K===void 0&&(K=i.TEXTURE0+X-1),q!==K&&(i.activeTexture(K),q=K)}function b(K,At,yt){yt===void 0&&(q===null?yt=i.TEXTURE0+X-1:yt=q);let Mt=G[yt];Mt===void 0&&(Mt={type:void 0,texture:void 0},G[yt]=Mt),(Mt.type!==K||Mt.texture!==At)&&(q!==yt&&(i.activeTexture(yt),q=yt),i.bindTexture(K,At||W[K]),Mt.type=K,Mt.texture=At)}function Q(){let K=G[q];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ut(){try{i.texStorage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function qt(K){B.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),B.copy(K))}function Nt(K){E.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),E.copy(K))}function le(K,At){let yt=l.get(At);yt===void 0&&(yt=new WeakMap,l.set(At,yt));let Mt=yt.get(K);Mt===void 0&&(Mt=i.getUniformBlockIndex(At,K.name),yt.set(K,Mt))}function Qt(K,At){let Mt=l.get(At).get(K);c.get(At)!==Mt&&(i.uniformBlockBinding(At,Mt,K.__bindingPointIndex),c.set(At,Mt))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,G={},p={},u=new WeakMap,d=[],v=null,M=!1,x=null,f=null,A=null,_=null,m=null,N=null,P=null,U=new ae(0,0,0),k=0,g=!1,y=null,T=null,F=null,C=null,L=null,B.set(0,0,i.canvas.width,i.canvas.height),E.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:rt,bindFramebuffer:it,drawBuffers:et,useProgram:$,setBlending:I,setMaterial:ft,setFlipSided:ht,setCullFace:_t,setLineWidth:bt,setPolygonOffset:Ct,setScissorTest:wt,activeTexture:w,bindTexture:b,unbindTexture:Q,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:St,texImage3D:Rt,updateUBOMapping:le,uniformBlockBinding:Qt,texStorage2D:Ut,texStorage3D:lt,texSubImage2D:ot,texSubImage3D:Tt,compressedTexSubImage2D:ut,compressedTexSubImage3D:vt,scissor:qt,viewport:Nt,reset:zt}}function Mu(i,t,e,n){let s=yg(n);switch(e){case Uu:return i*t;case Fu:return i*t;case zu:return i*t*2;case Mo:return i*t/s.components*s.byteLength;case sh:return i*t/s.components*s.byteLength;case Ou:return i*t*2/s.components*s.byteLength;case rh:return i*t*2/s.components*s.byteLength;case Nu:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case oh:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:case $c:return Math.max(i,16)*Math.max(t,8)/4;case Xc:case Zc:return Math.max(i,8)*Math.max(t,8)/2;case Kc:case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case aa:case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ku:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(i){switch(i){case zi:case Iu:return{byteLength:1,components:1};case uo:case Lu:case Hi:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Ji:case eh:case $i:return{byteLength:4,components:1};case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _g(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,h=new WeakMap,p,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,b){return d?new OffscreenCanvas(w,b):ua("canvas")}function M(w,b,Q){let st=1,dt=wt(w);if((dt.width>Q||dt.height>Q)&&(st=Q/Math.max(dt.width,dt.height)),st<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ot=Math.floor(st*dt.width),Tt=Math.floor(st*dt.height);p===void 0&&(p=v(ot,Tt));let ut=b?v(ot,Tt):p;return ut.width=ot,ut.height=Tt,ut.getContext("2d").drawImage(w,0,0,ot,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ot+"x"+Tt+")."),ut}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),w;return w}function x(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(w,b,Q,st,dt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ot=b;if(b===i.RED&&(Q===i.FLOAT&&(ot=i.R32F),Q===i.HALF_FLOAT&&(ot=i.R16F),Q===i.UNSIGNED_BYTE&&(ot=i.R8)),b===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.R8UI),Q===i.UNSIGNED_SHORT&&(ot=i.R16UI),Q===i.UNSIGNED_INT&&(ot=i.R32UI),Q===i.BYTE&&(ot=i.R8I),Q===i.SHORT&&(ot=i.R16I),Q===i.INT&&(ot=i.R32I)),b===i.RG&&(Q===i.FLOAT&&(ot=i.RG32F),Q===i.HALF_FLOAT&&(ot=i.RG16F),Q===i.UNSIGNED_BYTE&&(ot=i.RG8)),b===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Q===i.UNSIGNED_INT&&(ot=i.RG32UI),Q===i.BYTE&&(ot=i.RG8I),Q===i.SHORT&&(ot=i.RG16I),Q===i.INT&&(ot=i.RG32I)),b===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Q===i.UNSIGNED_INT&&(ot=i.RGB32UI),Q===i.BYTE&&(ot=i.RGB8I),Q===i.SHORT&&(ot=i.RGB16I),Q===i.INT&&(ot=i.RGB32I)),b===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Q===i.BYTE&&(ot=i.RGBA8I),Q===i.SHORT&&(ot=i.RGBA16I),Q===i.INT&&(ot=i.RGBA32I)),b===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),b===i.RGBA){let Tt=dt?Da:Pe.getTransfer(st);Q===i.FLOAT&&(ot=i.RGBA32F),Q===i.HALF_FLOAT&&(ot=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ot=Tt===Ze?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function m(w,b){let Q;return w?b===null||b===Ji||b===Cr?Q=i.DEPTH24_STENCIL8:b===$i?Q=i.DEPTH32F_STENCIL8:b===uo&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ji||b===Cr?Q=i.DEPTH_COMPONENT24:b===$i?Q=i.DEPTH_COMPONENT32F:b===uo&&(Q=i.DEPTH_COMPONENT16),Q}function N(w,b){return x(w)===!0||w.isFramebufferTexture&&w.minFilter!==di&&w.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function P(w){let b=w.target;b.removeEventListener("dispose",P),k(b),b.isVideoTexture&&h.delete(b)}function U(w){let b=w.target;b.removeEventListener("dispose",U),y(b)}function k(w){let b=n.get(w);if(b.__webglInit===void 0)return;let Q=w.source,st=u.get(Q);if(st){let dt=st[b.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&g(w),Object.keys(st).length===0&&u.delete(Q)}n.remove(w)}function g(w){let b=n.get(w);i.deleteTexture(b.__webglTexture);let Q=w.source,st=u.get(Q);delete st[b.__cacheKey],o.memory.textures--}function y(w){let b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let dt=0;dt<b.__webglFramebuffer[st].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[st][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)i.deleteFramebuffer(b.__webglFramebuffer[st]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Q=w.textures;for(let st=0,dt=Q.length;st<dt;st++){let ot=n.get(Q[st]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(Q[st])}n.remove(w)}let T=0;function F(){T=0}function C(){let w=T;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),T+=1,w}function L(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function X(w,b){let Q=n.get(w);if(w.isVideoTexture&&bt(w),w.isRenderTargetTexture===!1&&w.version>0&&Q.__version!==w.version){let st=w.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E(Q,w,b);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+b)}function D(w,b){let Q=n.get(w);if(w.version>0&&Q.__version!==w.version){E(Q,w,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+b)}function j(w,b){let Q=n.get(w);if(w.version>0&&Q.__version!==w.version){E(Q,w,b);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+b)}function R(w,b){let Q=n.get(w);if(w.version>0&&Q.__version!==w.version){z(Q,w,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+b)}let q={[As]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[qc]:i.MIRRORED_REPEAT},G={[di]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[nc]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Z={[_d]:i.NEVER,[Td]:i.ALWAYS,[Md]:i.LESS,[Ua]:i.LEQUAL,[bd]:i.EQUAL,[Ed]:i.GEQUAL,[Sd]:i.GREATER,[wd]:i.NOTEQUAL};function S(w,b){if(b.type===$i&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===vn||b.magFilter===nc||b.magFilter===Io||b.magFilter===ui||b.minFilter===vn||b.minFilter===nc||b.minFilter===Io||b.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,q[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,q[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,q[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,G[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,G[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Z[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===di||b.minFilter!==Io&&b.minFilter!==ui||b.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function B(w,b){let Q=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",P));let st=b.source,dt=u.get(st);dt===void 0&&(dt={},u.set(st,dt));let ot=L(b);if(ot!==w.__cacheKey){dt[ot]===void 0&&(dt[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),dt[ot].usedTimes++;let Tt=dt[w.__cacheKey];Tt!==void 0&&(dt[w.__cacheKey].usedTimes--,Tt.usedTimes===0&&g(b)),w.__cacheKey=ot,w.__webglTexture=dt[ot].texture}return Q}function E(w,b,Q){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let dt=B(w,b),ot=b.source;e.bindTexture(st,w.__webglTexture,i.TEXTURE0+Q);let Tt=n.get(ot);if(ot.version!==Tt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Q);let ut=Pe.getPrimaries(Pe.workingColorSpace),vt=b.colorSpace===Zi?null:Pe.getPrimaries(b.colorSpace),Ut=b.colorSpace===Zi||ut===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let lt=M(b.image,!1,s.maxTextureSize);lt=Ct(b,lt);let St=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),qt=_(b.internalFormat,St,Rt,b.colorSpace,b.isVideoTexture);S(st,b);let Nt,le=b.mipmaps,Qt=b.isVideoTexture!==!0,zt=Tt.__version===void 0||dt===!0,K=ot.dataReady,At=N(b,lt);if(b.isDepthTexture)qt=m(b.format===Pr,b.type),zt&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,qt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,qt,lt.width,lt.height,0,St,Rt,null));else if(b.isDataTexture)if(le.length>0){Qt&&zt&&e.texStorage2D(i.TEXTURE_2D,At,qt,le[0].width,le[0].height);for(let yt=0,Mt=le.length;yt<Mt;yt++)Nt=le[yt],Qt?K&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Nt.width,Nt.height,St,Rt,Nt.data):e.texImage2D(i.TEXTURE_2D,yt,qt,Nt.width,Nt.height,0,St,Rt,Nt.data);b.generateMipmaps=!1}else Qt?(zt&&e.texStorage2D(i.TEXTURE_2D,At,qt,lt.width,lt.height),K&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,St,Rt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,qt,lt.width,lt.height,0,St,Rt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Qt&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,qt,le[0].width,le[0].height,lt.depth);for(let yt=0,Mt=le.length;yt<Mt;yt++)if(Nt=le[yt],b.format!==fi)if(St!==null)if(Qt){if(K)if(b.layerUpdates.size>0){let Dt=Mu(Nt.width,Nt.height,b.format,b.type);for(let Vt of b.layerUpdates){let ee=Nt.data.subarray(Vt*Dt/Nt.data.BYTES_PER_ELEMENT,(Vt+1)*Dt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Vt,Nt.width,Nt.height,1,St,ee)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Nt.width,Nt.height,lt.depth,St,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,qt,Nt.width,Nt.height,lt.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?K&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Nt.width,Nt.height,lt.depth,St,Rt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,qt,Nt.width,Nt.height,lt.depth,0,St,Rt,Nt.data)}else{Qt&&zt&&e.texStorage2D(i.TEXTURE_2D,At,qt,le[0].width,le[0].height);for(let yt=0,Mt=le.length;yt<Mt;yt++)Nt=le[yt],b.format!==fi?St!==null?Qt?K&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,Nt.width,Nt.height,St,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,qt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?K&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Nt.width,Nt.height,St,Rt,Nt.data):e.texImage2D(i.TEXTURE_2D,yt,qt,Nt.width,Nt.height,0,St,Rt,Nt.data)}else if(b.isDataArrayTexture)if(Qt){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,qt,lt.width,lt.height,lt.depth),K)if(b.layerUpdates.size>0){let yt=Mu(lt.width,lt.height,b.format,b.type);for(let Mt of b.layerUpdates){let Dt=lt.data.subarray(Mt*yt/lt.data.BYTES_PER_ELEMENT,(Mt+1)*yt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,lt.width,lt.height,1,St,Rt,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,Rt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,lt.width,lt.height,lt.depth,0,St,Rt,lt.data);else if(b.isData3DTexture)Qt?(zt&&e.texStorage3D(i.TEXTURE_3D,At,qt,lt.width,lt.height,lt.depth),K&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,Rt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,qt,lt.width,lt.height,lt.depth,0,St,Rt,lt.data);else if(b.isFramebufferTexture){if(zt)if(Qt)e.texStorage2D(i.TEXTURE_2D,At,qt,lt.width,lt.height);else{let yt=lt.width,Mt=lt.height;for(let Dt=0;Dt<At;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,qt,yt,Mt,0,St,Rt,null),yt>>=1,Mt>>=1}}else if(le.length>0){if(Qt&&zt){let yt=wt(le[0]);e.texStorage2D(i.TEXTURE_2D,At,qt,yt.width,yt.height)}for(let yt=0,Mt=le.length;yt<Mt;yt++)Nt=le[yt],Qt?K&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,St,Rt,Nt):e.texImage2D(i.TEXTURE_2D,yt,qt,St,Rt,Nt);b.generateMipmaps=!1}else if(Qt){if(zt){let yt=wt(lt);e.texStorage2D(i.TEXTURE_2D,At,qt,yt.width,yt.height)}K&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Rt,lt)}else e.texImage2D(i.TEXTURE_2D,0,qt,St,Rt,lt);x(b)&&f(st),Tt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function z(w,b,Q){if(b.image.length!==6)return;let st=B(w,b),dt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+Q);let ot=n.get(dt);if(dt.version!==ot.__version||st===!0){e.activeTexture(i.TEXTURE0+Q);let Tt=Pe.getPrimaries(Pe.workingColorSpace),ut=b.colorSpace===Zi?null:Pe.getPrimaries(b.colorSpace),vt=b.colorSpace===Zi||Tt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Ut=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,St=[];for(let Mt=0;Mt<6;Mt++)!Ut&&!lt?St[Mt]=M(b.image[Mt],!0,s.maxCubemapSize):St[Mt]=lt?b.image[Mt].image:b.image[Mt],St[Mt]=Ct(b,St[Mt]);let Rt=St[0],qt=r.convert(b.format,b.colorSpace),Nt=r.convert(b.type),le=_(b.internalFormat,qt,Nt,b.colorSpace),Qt=b.isVideoTexture!==!0,zt=ot.__version===void 0||st===!0,K=dt.dataReady,At=N(b,Rt);S(i.TEXTURE_CUBE_MAP,b);let yt;if(Ut){Qt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,le,Rt.width,Rt.height);for(let Mt=0;Mt<6;Mt++){yt=St[Mt].mipmaps;for(let Dt=0;Dt<yt.length;Dt++){let Vt=yt[Dt];b.format!==fi?qt!==null?Qt?K&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,0,0,Vt.width,Vt.height,qt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,le,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,0,0,Vt.width,Vt.height,qt,Nt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,le,Vt.width,Vt.height,0,qt,Nt,Vt.data)}}}else{if(yt=b.mipmaps,Qt&&zt){yt.length>0&&At++;let Mt=wt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,le,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(lt){Qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,St[Mt].width,St[Mt].height,qt,Nt,St[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,le,St[Mt].width,St[Mt].height,0,qt,Nt,St[Mt].data);for(let Dt=0;Dt<yt.length;Dt++){let ee=yt[Dt].image[Mt].image;Qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,0,0,ee.width,ee.height,qt,Nt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,le,ee.width,ee.height,0,qt,Nt,ee.data)}}else{Qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,qt,Nt,St[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,le,qt,Nt,St[Mt]);for(let Dt=0;Dt<yt.length;Dt++){let Vt=yt[Dt];Qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,0,0,qt,Nt,Vt.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,le,qt,Nt,Vt.image[Mt])}}}x(b)&&f(i.TEXTURE_CUBE_MAP),ot.__version=dt.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function W(w,b,Q,st,dt,ot){let Tt=r.convert(Q.format,Q.colorSpace),ut=r.convert(Q.type),vt=_(Q.internalFormat,Tt,ut,Q.colorSpace),Ut=n.get(b),lt=n.get(Q);if(lt.__renderTarget=b,!Ut.__hasExternalTextures){let St=Math.max(1,b.width>>ot),Rt=Math.max(1,b.height>>ot);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ot,vt,St,Rt,b.depth,0,Tt,ut,null):e.texImage2D(dt,ot,vt,St,Rt,0,Tt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),_t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,dt,lt.__webglTexture,0,ht(b)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,dt,lt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(w,b,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){let st=b.depthTexture,dt=st&&st.isDepthTexture?st.type:null,ot=m(b.stencilBuffer,dt),Tt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=ht(b);_t(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,ot,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,w)}else{let st=b.textures;for(let dt=0;dt<st.length;dt++){let ot=st[dt],Tt=r.convert(ot.format,ot.colorSpace),ut=r.convert(ot.type),vt=_(ot.internalFormat,Tt,ut,ot.colorSpace),Ut=ht(b);Q&&_t(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,vt,b.width,b.height):_t(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,vt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,vt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(b.depthTexture);st.__renderTarget=b,(!st.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let dt=st.__webglTexture,ot=ht(b);if(b.depthTexture.format===Sr)_t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(b.depthTexture.format===Pr)_t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function it(w){let b=n.get(w),Q=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let st=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",dt)};st.addEventListener("dispose",dt),b.__depthDisposeCallback=dt}b.__boundDepthTexture=st}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");rt(b.__webglFramebuffer,w)}else if(Q){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),V(b.__webglDepthbuffer[st],w,!1);else{let dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),V(b.__webglDepthbuffer,w,!1);else{let st=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(w,b,Q){let st=n.get(w);b!==void 0&&W(st.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&it(w)}function $(w){let b=w.texture,Q=n.get(w),st=n.get(b);w.addEventListener("dispose",U);let dt=w.textures,ot=w.isWebGLCubeRenderTarget===!0,Tt=dt.length>1;if(Tt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,o.memory.textures++),ot){Q.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer[ut]=[];for(let vt=0;vt<b.mipmaps.length;vt++)Q.__webglFramebuffer[ut][vt]=i.createFramebuffer()}else Q.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)Q.__webglFramebuffer[ut]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ut=0,vt=dt.length;ut<vt;ut++){let Ut=n.get(dt[ut]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&_t(w)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ut=0;ut<dt.length;ut++){let vt=dt[ut];Q.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ut]);let Ut=r.convert(vt.format,vt.colorSpace),lt=r.convert(vt.type),St=_(vt.internalFormat,Ut,lt,vt.colorSpace,w.isXRRenderTarget===!0),Rt=ht(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,St,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),V(Q.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),S(i.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)W(Q.__webglFramebuffer[ut][vt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,vt);else W(Q.__webglFramebuffer[ut],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);x(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ut=0,vt=dt.length;ut<vt;ut++){let Ut=dt[ut],lt=n.get(Ut);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),S(i.TEXTURE_2D,Ut),W(Q.__webglFramebuffer,w,Ut,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),x(Ut)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ut=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,st.__webglTexture),S(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)W(Q.__webglFramebuffer[vt],w,b,i.COLOR_ATTACHMENT0,ut,vt);else W(Q.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,ut,0);x(b)&&f(ut),e.unbindTexture()}w.depthBuffer&&it(w)}function H(w){let b=w.textures;for(let Q=0,st=b.length;Q<st;Q++){let dt=b[Q];if(x(dt)){let ot=A(w),Tt=n.get(dt).__webglTexture;e.bindTexture(ot,Tt),f(ot),e.unbindTexture()}}}let Y=[],I=[];function ft(w){if(w.samples>0){if(_t(w)===!1){let b=w.textures,Q=w.width,st=w.height,dt=i.COLOR_BUFFER_BIT,ot=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(w),ut=b.length>1;if(ut)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);let Ut=n.get(b[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,Q,st,0,0,Q,st,dt,i.NEAREST),c===!0&&(Y.length=0,I.length=0,Y.push(i.COLOR_ATTACHMENT0+vt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Y.push(ot),I.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);let Ut=n.get(b[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ht(w){return Math.min(s.maxSamples,w.samples)}function _t(w){let b=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function bt(w){let b=o.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function Ct(w,b){let Q=w.colorSpace,st=w.format,dt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||Q!==gi&&Q!==Zi&&(Pe.getTransfer(Q)===Ze?(st!==fi||dt!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),b}function wt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=D,this.setTexture3D=j,this.setTextureCube=R,this.rebindTextures=et,this.setupRenderTarget=$,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=W,this.useMultisampledRTT=_t}function Mg(i,t){function e(n,s=Zi){let r,o=Pe.getTransfer(s);if(n===zi)return i.UNSIGNED_BYTE;if(n===nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.BYTE;if(n===Lu)return i.SHORT;if(n===uo)return i.UNSIGNED_SHORT;if(n===eh)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===$i)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===Uu)return i.ALPHA;if(n===Nu)return i.RGB;if(n===fi)return i.RGBA;if(n===Fu)return i.LUMINANCE;if(n===zu)return i.LUMINANCE_ALPHA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===Mo)return i.RED;if(n===sh)return i.RED_INTEGER;if(n===Ou)return i.RG;if(n===rh)return i.RG_INTEGER;if(n===oh)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===oa)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===Yc||n===Zc||n===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===Jc||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===Jc)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===aa||n===dl||n===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===aa)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ku||n===ml||n===gl||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ul=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bg={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),f=this._getHandJoint(l,M);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,v=.005;l.inputState.pinching&&u>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ri,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:Sg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends Rs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,v=null,M=new Nl,x=e.getContextAttributes(),f=null,A=null,_=[],m=[],N=new Lt,P=null,U=new Fn;U.viewport=new ke;let k=new Fn;k.viewport=new ke;let g=[U,k],y=new Ul,T=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let z=_[E];return z===void 0&&(z=new ao,_[E]=z),z.getTargetRaySpace()},this.getControllerGrip=function(E){let z=_[E];return z===void 0&&(z=new ao,_[E]=z),z.getGripSpace()},this.getHand=function(E){let z=_[E];return z===void 0&&(z=new ao,_[E]=z),z.getHandSpace()};function C(E){let z=m.indexOf(E.inputSource);if(z===-1)return;let W=_[z];W!==void 0&&(W.update(E.inputSource,E.frame,l||o),W.dispatchEvent({type:E.type,data:E.inputSource}))}function L(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",X);for(let E=0;E<_.length;E++){let z=m[E];z!==null&&(m[E]=null,_[E].disconnect(z))}T=null,F=null,M.reset(),t.setRenderTarget(f),d=null,u=null,p=null,s=null,A=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(E){l=E},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",L),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new xn(d.framebufferWidth,d.framebufferHeight,{format:fi,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let z=null,W=null,V=null;x.depth&&(V=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=x.stencil?Pr:Sr,W=x.stencil?Cr:Ji);let rt={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};p=new XRWebGLBinding(s,e),u=p.createProjectionLayer(rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new xn(u.textureWidth,u.textureHeight,{format:fi,type:zi,depthTexture:new Xs(u.textureWidth,u.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function X(E){for(let z=0;z<E.removed.length;z++){let W=E.removed[z],V=m.indexOf(W);V>=0&&(m[V]=null,_[V].disconnect(W))}for(let z=0;z<E.added.length;z++){let W=E.added[z],V=m.indexOf(W);if(V===-1){for(let it=0;it<_.length;it++)if(it>=m.length){m.push(W),V=it;break}else if(m[it]===null){m[it]=W,V=it;break}if(V===-1)break}let rt=_[V];rt&&rt.connect(W)}}let D=new tt,j=new tt;function R(E,z,W){D.setFromMatrixPosition(z.matrixWorld),j.setFromMatrixPosition(W.matrixWorld);let V=D.distanceTo(j),rt=z.projectionMatrix.elements,it=W.projectionMatrix.elements,et=rt[14]/(rt[10]-1),$=rt[14]/(rt[10]+1),H=(rt[9]+1)/rt[5],Y=(rt[9]-1)/rt[5],I=(rt[8]-1)/rt[0],ft=(it[8]+1)/it[0],ht=et*I,_t=et*ft,bt=V/(-I+ft),Ct=bt*-I;if(z.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(Ct),E.translateZ(bt),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),rt[10]===-1)E.projectionMatrix.copy(z.projectionMatrix),E.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let wt=et+bt,w=$+bt,b=ht-Ct,Q=_t+(V-Ct),st=H*$/w*wt,dt=Y*$/w*wt;E.projectionMatrix.makePerspective(b,Q,st,dt,wt,w),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function q(E,z){z===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(z.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let z=E.near,W=E.far;M.texture!==null&&(M.depthNear>0&&(z=M.depthNear),M.depthFar>0&&(W=M.depthFar)),y.near=k.near=U.near=z,y.far=k.far=U.far=W,(T!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,F=y.far),U.layers.mask=E.layers.mask|2,k.layers.mask=E.layers.mask|4,y.layers.mask=U.layers.mask|k.layers.mask;let V=E.parent,rt=y.cameras;q(y,V);for(let it=0;it<rt.length;it++)q(rt[it],V);rt.length===2?R(y,U,k):y.projectionMatrix.copy(U.projectionMatrix),G(E,y,V)};function G(E,z,W){W===null?E.matrix.copy(z.matrixWorld):(E.matrix.copy(W.matrixWorld),E.matrix.invert(),E.matrix.multiply(z.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(z.projectionMatrix),E.projectionMatrixInverse.copy(z.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=yl*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(E){c=E,u!==null&&(u.fixedFoveation=E),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=E)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let Z=null;function S(E,z){if(h=z.getViewerPose(l||o),v=z,h!==null){let W=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let V=!1;W.length!==y.cameras.length&&(y.cameras.length=0,V=!0);for(let it=0;it<W.length;it++){let et=W[it],$=null;if(d!==null)$=d.getViewport(et);else{let Y=p.getViewSubImage(u,et);$=Y.viewport,it===0&&(t.setRenderTargetTextures(A,Y.colorTexture,u.ignoreDepthValues?void 0:Y.depthStencilTexture),t.setRenderTarget(A))}let H=g[it];H===void 0&&(H=new Fn,H.layers.enable(it),H.viewport=new ke,g[it]=H),H.matrix.fromArray(et.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(et.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set($.x,$.y,$.width,$.height),it===0&&(y.matrix.copy(H.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),V===!0&&y.cameras.push(H)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")){let it=p.getDepthInformation(W[0]);it&&it.isValid&&it.texture&&M.init(t,it,s.renderState)}}for(let W=0;W<_.length;W++){let V=m[W],rt=_[W];V!==null&&rt!==void 0&&rt.update(V,z,l||o)}Z&&Z(E,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),v=null}let B=new qu;B.setAnimationLoop(S),this.setAnimationLoop=function(E){Z=E},this.dispose=function(){}}},Bs=new pi,Eg=new ce;function Tg(i,t){function e(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,Wu(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,A,_,m){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(x,f):f.isMeshToonMaterial?(r(x,f),p(x,f)):f.isMeshPhongMaterial?(r(x,f),h(x,f)):f.isMeshStandardMaterial?(r(x,f),u(x,f),f.isMeshPhysicalMaterial&&d(x,f,m)):f.isMeshMatcapMaterial?(r(x,f),v(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),M(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?c(x,f,A,_):f.isSpriteMaterial?l(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,e(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Yn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,e(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Yn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,e(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,e(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let A=t.get(f),_=A.envMap,m=A.envMapRotation;_&&(x.envMap.value=_,Bs.copy(m),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),x.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(Bs)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,A,_){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*A,x.scale.value=_*.5,f.map&&(x.map.value=f.map,e(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function l(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function p(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function u(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function d(x,f,A){x.ior.value=f.ior,f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Yn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,f){f.matcap&&(x.matcap.value=f.matcap)}function M(x,f){let A=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ag(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,_){let m=_.program;n.uniformBlockBinding(A,m)}function l(A,_){let m=s[A.id];m===void 0&&(v(A),m=h(A),s[A.id]=m,A.addEventListener("dispose",x));let N=_.program;n.updateUBOMapping(A,N);let P=t.render.frame;r[A.id]!==P&&(u(A),r[A.id]=P)}function h(A){let _=p();A.__bindingPointIndex=_;let m=i.createBuffer(),N=A.__size,P=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,N,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,m),m}function p(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let _=s[A.id],m=A.uniforms,N=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let P=0,U=m.length;P<U;P++){let k=Array.isArray(m[P])?m[P]:[m[P]];for(let g=0,y=k.length;g<y;g++){let T=k[g];if(d(T,P,g,N)===!0){let F=T.__offset,C=Array.isArray(T.value)?T.value:[T.value],L=0;for(let X=0;X<C.length;X++){let D=C[X],j=M(D);typeof D=="number"||typeof D=="boolean"?(T.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,F+L,T.__data)):D.isMatrix3?(T.__data[0]=D.elements[0],T.__data[1]=D.elements[1],T.__data[2]=D.elements[2],T.__data[3]=0,T.__data[4]=D.elements[3],T.__data[5]=D.elements[4],T.__data[6]=D.elements[5],T.__data[7]=0,T.__data[8]=D.elements[6],T.__data[9]=D.elements[7],T.__data[10]=D.elements[8],T.__data[11]=0):(D.toArray(T.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,_,m,N){let P=A.value,U=_+"_"+m;if(N[U]===void 0)return typeof P=="number"||typeof P=="boolean"?N[U]=P:N[U]=P.clone(),!0;{let k=N[U];if(typeof P=="number"||typeof P=="boolean"){if(k!==P)return N[U]=P,!0}else if(k.equals(P)===!1)return k.copy(P),!0}return!1}function v(A){let _=A.uniforms,m=0,N=16;for(let U=0,k=_.length;U<k;U++){let g=Array.isArray(_[U])?_[U]:[_[U]];for(let y=0,T=g.length;y<T;y++){let F=g[y],C=Array.isArray(F.value)?F.value:[F.value];for(let L=0,X=C.length;L<X;L++){let D=C[L],j=M(D),R=m%N,q=R%j.boundary,G=R+q;m+=q,G!==0&&N-G<j.storage&&(m+=N-G),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=m,m+=j.storage}}}let P=m%N;return P>0&&(m+=N-P),A.__size=m,A.__cache={},this}function M(A){let _={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(_.boundary=4,_.storage=4):A.isVector2?(_.boundary=8,_.storage=8):A.isVector3||A.isColor?(_.boundary=16,_.storage=12):A.isVector4?(_.boundary=16,_.storage=16):A.isMatrix3?(_.boundary=48,_.storage=48):A.isMatrix4?(_.boundary=64,_.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),_}function x(A){let _=A.target;_.removeEventListener("dispose",x);let m=o.indexOf(_.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Ma=class{constructor(t={}){let{canvas:e=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),M=new Int32Array(4),x=null,f=null,A=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Ki,this.toneMappingExposure=1;let m=this,N=!1,P=0,U=0,k=null,g=-1,y=null,T=new ke,F=new ke,C=null,L=new ae(0),X=0,D=e.width,j=e.height,R=1,q=null,G=null,Z=new ke(0,0,D,j),S=new ke(0,0,D,j),B=!1,E=new ya,z=!1,W=!1,V=new ce,rt=new ce,it=new tt,et=new ke,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function Y(){return k===null?R:1}let I=n;function ft(O,ct){return e.getContext(O,ct)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),I===null){let ct="webgl2";if(I=ft(ct,O),I===null)throw ft(ct)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let ht,_t,bt,Ct,wt,w,b,Q,st,dt,ot,Tt,ut,vt,Ut,lt,St,Rt,qt,Nt,le,Qt,zt,K;function At(){ht=new Gm(I),ht.init(),Qt=new Mg(I,ht),_t=new zm(I,ht,t,Qt),bt=new xg(I,ht),_t.reverseDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),Ct=new Xm(I),wt=new rg,w=new _g(I,ht,bt,wt,_t,Qt,Ct),b=new km(m),Q=new Vm(m),st=new Qd(I),zt=new Nm(I,st),dt=new Wm(I,st,Ct,zt),ot=new Zm(I,dt,st,Ct),qt=new Ym(I,_t,w),lt=new Om(wt),Tt=new sg(m,b,Q,ht,_t,zt,lt),ut=new Tg(m,wt),vt=new ag,Ut=new dg(ht),Rt=new Um(m,b,Q,bt,ot,d,c),St=new gg(m,ot,_t),K=new Ag(I,Ct,_t,bt),Nt=new Fm(I,ht,Ct),le=new qm(I,ht,Ct),Ct.programs=Tt.programs,m.capabilities=_t,m.extensions=ht,m.properties=wt,m.renderLists=vt,m.shadowMap=St,m.state=bt,m.info=Ct}At();let yt=new Fl(m,I);this.xr=yt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let O=ht.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=ht.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(O){O!==void 0&&(R=O,this.setSize(D,j,!1))},this.getSize=function(O){return O.set(D,j)},this.setSize=function(O,ct,pt=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=O,j=ct,e.width=Math.floor(O*R),e.height=Math.floor(ct*R),pt===!0&&(e.style.width=O+"px",e.style.height=ct+"px"),this.setViewport(0,0,O,ct)},this.getDrawingBufferSize=function(O){return O.set(D*R,j*R).floor()},this.setDrawingBufferSize=function(O,ct,pt){D=O,j=ct,R=pt,e.width=Math.floor(O*pt),e.height=Math.floor(ct*pt),this.setViewport(0,0,O,ct)},this.getCurrentViewport=function(O){return O.copy(T)},this.getViewport=function(O){return O.copy(Z)},this.setViewport=function(O,ct,pt,gt){O.isVector4?Z.set(O.x,O.y,O.z,O.w):Z.set(O,ct,pt,gt),bt.viewport(T.copy(Z).multiplyScalar(R).round())},this.getScissor=function(O){return O.copy(S)},this.setScissor=function(O,ct,pt,gt){O.isVector4?S.set(O.x,O.y,O.z,O.w):S.set(O,ct,pt,gt),bt.scissor(F.copy(S).multiplyScalar(R).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(O){bt.setScissorTest(B=O)},this.setOpaqueSort=function(O){q=O},this.setTransparentSort=function(O){G=O},this.getClearColor=function(O){return O.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(O=!0,ct=!0,pt=!0){let gt=0;if(O){let at=!1;if(k!==null){let Pt=k.texture.format;at=Pt===oh||Pt===rh||Pt===sh}if(at){let Pt=k.texture.type,Bt=Pt===zi||Pt===Ji||Pt===uo||Pt===Cr||Pt===nh||Pt===ih,Zt=Rt.getClearColor(),Xt=Rt.getClearAlpha(),se=Zt.r,he=Zt.g,$t=Zt.b;Bt?(v[0]=se,v[1]=he,v[2]=$t,v[3]=Xt,I.clearBufferuiv(I.COLOR,0,v)):(M[0]=se,M[1]=he,M[2]=$t,M[3]=Xt,I.clearBufferiv(I.COLOR,0,M))}else gt|=I.COLOR_BUFFER_BIT}ct&&(gt|=I.DEPTH_BUFFER_BIT),pt&&(gt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),vt.dispose(),Ut.dispose(),wt.dispose(),b.dispose(),Q.dispose(),ot.dispose(),zt.dispose(),K.dispose(),Tt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ns),yt.removeEventListener("sessionend",jn),Dn.stop()};function Mt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let O=Ct.autoReset,ct=St.enabled,pt=St.autoUpdate,gt=St.needsUpdate,at=St.type;At(),Ct.autoReset=O,St.enabled=ct,St.autoUpdate=pt,St.needsUpdate=gt,St.type=at}function Vt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ee(O){let ct=O.target;ct.removeEventListener("dispose",ee),ne(ct)}function ne(O){De(O),wt.remove(O)}function De(O){let ct=wt.get(O).programs;ct!==void 0&&(ct.forEach(function(pt){Tt.releaseProgram(pt)}),O.isShaderMaterial&&Tt.releaseShaderCache(O))}this.renderBufferDirect=function(O,ct,pt,gt,at,Pt){ct===null&&(ct=$);let Bt=at.isMesh&&at.matrixWorld.determinant()<0,Zt=Wn(O,ct,pt,gt,at);bt.setMaterial(gt,Bt);let Xt=pt.index,se=1;if(gt.wireframe===!0){if(Xt=dt.getWireframeAttribute(pt),Xt===void 0)return;se=2}let he=pt.drawRange,$t=pt.attributes.position,_e=he.start*se,Te=(he.start+he.count)*se;Pt!==null&&(_e=Math.max(_e,Pt.start*se),Te=Math.min(Te,(Pt.start+Pt.count)*se)),Xt!==null?(_e=Math.max(_e,0),Te=Math.min(Te,Xt.count)):$t!=null&&(_e=Math.max(_e,0),Te=Math.min(Te,$t.count));let Oe=Te-_e;if(Oe<0||Oe===1/0)return;zt.setup(at,gt,Zt,pt,Xt);let bn,ue=Nt;if(Xt!==null&&(bn=st.get(Xt),ue=le,ue.setIndex(bn)),at.isMesh)gt.wireframe===!0?(bt.setLineWidth(gt.wireframeLinewidth*Y()),ue.setMode(I.LINES)):ue.setMode(I.TRIANGLES);else if(at.isLine){let Kt=gt.linewidth;Kt===void 0&&(Kt=1),bt.setLineWidth(Kt*Y()),at.isLineSegments?ue.setMode(I.LINES):at.isLineLoop?ue.setMode(I.LINE_LOOP):ue.setMode(I.LINE_STRIP)}else at.isPoints?ue.setMode(I.POINTS):at.isSprite&&ue.setMode(I.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)ue.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ue.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Kt=at._multiDrawStarts,Un=at._multiDrawCounts,fe=at._multiDrawCount,Cn=Xt?st.get(Xt).bytesPerElement:1,Ti=wt.get(gt).currentProgram.getUniforms();for(let Sn=0;Sn<fe;Sn++)Ti.setValue(I,"_gl_DrawID",Sn),ue.render(Kt[Sn]/Cn,Un[Sn])}else if(at.isInstancedMesh)ue.renderInstances(_e,Oe,at.count);else if(pt.isInstancedBufferGeometry){let Kt=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Un=Math.min(pt.instanceCount,Kt);ue.renderInstances(_e,Oe,Un)}else ue.render(_e,Oe)};function ve(O,ct,pt){O.transparent===!0&&O.side===zn&&O.forceSinglePass===!1?(O.side=Yn,O.needsUpdate=!0,ie(O,ct,pt),O.side=Ts,O.needsUpdate=!0,ie(O,ct,pt),O.side=zn):ie(O,ct,pt)}this.compile=function(O,ct,pt=null){pt===null&&(pt=O),f=Ut.get(pt),f.init(ct),_.push(f),pt.traverseVisible(function(at){at.isLight&&at.layers.test(ct.layers)&&(f.pushLight(at),at.castShadow&&f.pushShadow(at))}),O!==pt&&O.traverseVisible(function(at){at.isLight&&at.layers.test(ct.layers)&&(f.pushLight(at),at.castShadow&&f.pushShadow(at))}),f.setupLights();let gt=new Set;return O.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Pt=at.material;if(Pt)if(Array.isArray(Pt))for(let Bt=0;Bt<Pt.length;Bt++){let Zt=Pt[Bt];ve(Zt,pt,at),gt.add(Zt)}else ve(Pt,pt,at),gt.add(Pt)}),_.pop(),f=null,gt},this.compileAsync=function(O,ct,pt=null){let gt=this.compile(O,ct,pt);return new Promise(at=>{function Pt(){if(gt.forEach(function(Bt){wt.get(Bt).currentProgram.isReady()&&gt.delete(Bt)}),gt.size===0){at(O);return}setTimeout(Pt,10)}ht.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let rn=null;function Gn(O){rn&&rn(O)}function ns(){Dn.stop()}function jn(){Dn.start()}let Dn=new qu;Dn.setAnimationLoop(Gn),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(O){rn=O,yt.setAnimationLoop(O),O===null?Dn.stop():Dn.start()},yt.addEventListener("sessionstart",ns),yt.addEventListener("sessionend",jn),this.render=function(O,ct){if(ct!==void 0&&ct.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.parent===null&&ct.matrixWorldAutoUpdate===!0&&ct.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(ct),ct=yt.getCamera()),O.isScene===!0&&O.onBeforeRender(m,O,ct,k),f=Ut.get(O,_.length),f.init(ct),_.push(f),rt.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),E.setFromProjectionMatrix(rt),W=this.localClippingEnabled,z=lt.init(this.clippingPlanes,W),x=vt.get(O,A.length),x.init(),A.push(x),yt.enabled===!0&&yt.isPresenting===!0){let Pt=m.xr.getDepthSensingMesh();Pt!==null&&Si(Pt,ct,-1/0,m.sortObjects)}Si(O,ct,0,m.sortObjects),x.finish(),m.sortObjects===!0&&x.sort(q,G),H=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,H&&Rt.addToRenderList(x,O),this.info.render.frame++,z===!0&&lt.beginShadows();let pt=f.state.shadowsArray;St.render(pt,O,ct),z===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let gt=x.opaque,at=x.transmissive;if(f.setupLights(),ct.isArrayCamera){let Pt=ct.cameras;if(at.length>0)for(let Bt=0,Zt=Pt.length;Bt<Zt;Bt++){let Xt=Pt[Bt];qi(gt,at,O,Xt)}H&&Rt.render(O);for(let Bt=0,Zt=Pt.length;Bt<Zt;Bt++){let Xt=Pt[Bt];tn(x,O,Xt,Xt.viewport)}}else at.length>0&&qi(gt,at,O,ct),H&&Rt.render(O),tn(x,O,ct);k!==null&&(w.updateMultisampleRenderTarget(k),w.updateRenderTargetMipmap(k)),O.isScene===!0&&O.onAfterRender(m,O,ct),zt.resetDefaultState(),g=-1,y=null,_.pop(),_.length>0?(f=_[_.length-1],z===!0&&lt.setGlobalState(m.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?x=A[A.length-1]:x=null};function Si(O,ct,pt,gt){if(O.visible===!1)return;if(O.layers.test(ct.layers)){if(O.isGroup)pt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ct);else if(O.isLight)f.pushLight(O),O.castShadow&&f.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||E.intersectsSprite(O)){gt&&et.setFromMatrixPosition(O.matrixWorld).applyMatrix4(rt);let Bt=ot.update(O),Zt=O.material;Zt.visible&&x.push(O,Bt,Zt,pt,et.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||E.intersectsObject(O))){let Bt=ot.update(O),Zt=O.material;if(gt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),et.copy(O.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),et.copy(Bt.boundingSphere.center)),et.applyMatrix4(O.matrixWorld).applyMatrix4(rt)),Array.isArray(Zt)){let Xt=Bt.groups;for(let se=0,he=Xt.length;se<he;se++){let $t=Xt[se],_e=Zt[$t.materialIndex];_e&&_e.visible&&x.push(O,Bt,_e,pt,et.z,$t)}}else Zt.visible&&x.push(O,Bt,Zt,pt,et.z,null)}}let Pt=O.children;for(let Bt=0,Zt=Pt.length;Bt<Zt;Bt++)Si(Pt[Bt],ct,pt,gt)}function tn(O,ct,pt,gt){let at=O.opaque,Pt=O.transmissive,Bt=O.transparent;f.setupLightsView(pt),z===!0&&lt.setGlobalState(m.clippingPlanes,pt),gt&&bt.viewport(T.copy(gt)),at.length>0&&wi(at,ct,pt),Pt.length>0&&wi(Pt,ct,pt),Bt.length>0&&wi(Bt,ct,pt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function qi(O,ct,pt,gt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[gt.id]===void 0&&(f.state.transmissionRenderTarget[gt.id]=new xn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Hi:zi,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));let Pt=f.state.transmissionRenderTarget[gt.id],Bt=gt.viewport||T;Pt.setSize(Bt.z,Bt.w);let Zt=m.getRenderTarget();m.setRenderTarget(Pt),m.getClearColor(L),X=m.getClearAlpha(),X<1&&m.setClearColor(16777215,.5),m.clear(),H&&Rt.render(pt);let Xt=m.toneMapping;m.toneMapping=Ki;let se=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),f.setupLightsView(gt),z===!0&&lt.setGlobalState(m.clippingPlanes,gt),wi(O,pt,gt),w.updateMultisampleRenderTarget(Pt),w.updateRenderTargetMipmap(Pt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let $t=0,_e=ct.length;$t<_e;$t++){let Te=ct[$t],Oe=Te.object,bn=Te.geometry,ue=Te.material,Kt=Te.group;if(ue.side===zn&&Oe.layers.test(gt.layers)){let Un=ue.side;ue.side=Yn,ue.needsUpdate=!0,Xi(Oe,pt,gt,bn,ue,Kt),ue.side=Un,ue.needsUpdate=!0,he=!0}}he===!0&&(w.updateMultisampleRenderTarget(Pt),w.updateRenderTargetMipmap(Pt))}m.setRenderTarget(Zt),m.setClearColor(L,X),se!==void 0&&(gt.viewport=se),m.toneMapping=Xt}function wi(O,ct,pt){let gt=ct.isScene===!0?ct.overrideMaterial:null;for(let at=0,Pt=O.length;at<Pt;at++){let Bt=O[at],Zt=Bt.object,Xt=Bt.geometry,se=gt===null?Bt.material:gt,he=Bt.group;Zt.layers.test(pt.layers)&&Xi(Zt,ct,pt,Xt,se,he)}}function Xi(O,ct,pt,gt,at,Pt){O.onBeforeRender(m,ct,pt,gt,at,Pt),O.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),at.onBeforeRender(m,ct,pt,gt,O,Pt),at.transparent===!0&&at.side===zn&&at.forceSinglePass===!1?(at.side=Yn,at.needsUpdate=!0,m.renderBufferDirect(pt,ct,gt,at,O,Pt),at.side=Ts,at.needsUpdate=!0,m.renderBufferDirect(pt,ct,gt,at,O,Pt),at.side=zn):m.renderBufferDirect(pt,ct,gt,at,O,Pt),O.onAfterRender(m,ct,pt,gt,at,Pt)}function ie(O,ct,pt){ct.isScene!==!0&&(ct=$);let gt=wt.get(O),at=f.state.lights,Pt=f.state.shadowsArray,Bt=at.state.version,Zt=Tt.getParameters(O,at.state,Pt,ct,pt),Xt=Tt.getProgramCacheKey(Zt),se=gt.programs;gt.environment=O.isMeshStandardMaterial?ct.environment:null,gt.fog=ct.fog,gt.envMap=(O.isMeshStandardMaterial?Q:b).get(O.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&O.envMap===null?ct.environmentRotation:O.envMapRotation,se===void 0&&(O.addEventListener("dispose",ee),se=new Map,gt.programs=se);let he=se.get(Xt);if(he!==void 0){if(gt.currentProgram===he&&gt.lightsStateVersion===Bt)return re(O,Zt),he}else Zt.uniforms=Tt.getUniforms(O),O.onBeforeCompile(Zt,m),he=Tt.acquireProgram(Zt,Xt),se.set(Xt,he),gt.uniforms=Zt.uniforms;let $t=gt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&($t.clippingPlanes=lt.uniform),re(O,Zt),gt.needsLights=Ii(O),gt.lightsStateVersion=Bt,gt.needsLights&&($t.ambientLightColor.value=at.state.ambient,$t.lightProbe.value=at.state.probe,$t.directionalLights.value=at.state.directional,$t.directionalLightShadows.value=at.state.directionalShadow,$t.spotLights.value=at.state.spot,$t.spotLightShadows.value=at.state.spotShadow,$t.rectAreaLights.value=at.state.rectArea,$t.ltc_1.value=at.state.rectAreaLTC1,$t.ltc_2.value=at.state.rectAreaLTC2,$t.pointLights.value=at.state.point,$t.pointLightShadows.value=at.state.pointShadow,$t.hemisphereLights.value=at.state.hemi,$t.directionalShadowMap.value=at.state.directionalShadowMap,$t.directionalShadowMatrix.value=at.state.directionalShadowMatrix,$t.spotShadowMap.value=at.state.spotShadowMap,$t.spotLightMatrix.value=at.state.spotLightMatrix,$t.spotLightMap.value=at.state.spotLightMap,$t.pointShadowMap.value=at.state.pointShadowMap,$t.pointShadowMatrix.value=at.state.pointShadowMatrix),gt.currentProgram=he,gt.uniformsList=null,he}function en(O){if(O.uniformsList===null){let ct=O.currentProgram.getUniforms();O.uniformsList=Er.seqWithValue(ct.seq,O.uniforms)}return O.uniformsList}function re(O,ct){let pt=wt.get(O);pt.outputColorSpace=ct.outputColorSpace,pt.batching=ct.batching,pt.batchingColor=ct.batchingColor,pt.instancing=ct.instancing,pt.instancingColor=ct.instancingColor,pt.instancingMorph=ct.instancingMorph,pt.skinning=ct.skinning,pt.morphTargets=ct.morphTargets,pt.morphNormals=ct.morphNormals,pt.morphColors=ct.morphColors,pt.morphTargetsCount=ct.morphTargetsCount,pt.numClippingPlanes=ct.numClippingPlanes,pt.numIntersection=ct.numClipIntersection,pt.vertexAlphas=ct.vertexAlphas,pt.vertexTangents=ct.vertexTangents,pt.toneMapping=ct.toneMapping}function Wn(O,ct,pt,gt,at){ct.isScene!==!0&&(ct=$),w.resetTextureUnits();let Pt=ct.fog,Bt=gt.isMeshStandardMaterial?ct.environment:null,Zt=k===null?m.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:gi,Xt=(gt.isMeshStandardMaterial?Q:b).get(gt.envMap||Bt),se=gt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,he=!!pt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),$t=!!pt.morphAttributes.position,_e=!!pt.morphAttributes.normal,Te=!!pt.morphAttributes.color,Oe=Ki;gt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Oe=m.toneMapping);let bn=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,ue=bn!==void 0?bn.length:0,Kt=wt.get(gt),Un=f.state.lights;if(z===!0&&(W===!0||O!==y)){let kt=O===y&&gt.id===g;lt.setState(gt,O,kt)}let fe=!1;gt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Un.state.version||Kt.outputColorSpace!==Zt||at.isBatchedMesh&&Kt.batching===!1||!at.isBatchedMesh&&Kt.batching===!0||at.isBatchedMesh&&Kt.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&Kt.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&Kt.instancing===!1||!at.isInstancedMesh&&Kt.instancing===!0||at.isSkinnedMesh&&Kt.skinning===!1||!at.isSkinnedMesh&&Kt.skinning===!0||at.isInstancedMesh&&Kt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Kt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Kt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Kt.instancingMorph===!1&&at.morphTexture!==null||Kt.envMap!==Xt||gt.fog===!0&&Kt.fog!==Pt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==lt.numPlanes||Kt.numIntersection!==lt.numIntersection)||Kt.vertexAlphas!==se||Kt.vertexTangents!==he||Kt.morphTargets!==$t||Kt.morphNormals!==_e||Kt.morphColors!==Te||Kt.toneMapping!==Oe||Kt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Kt.__version=gt.version);let Cn=Kt.currentProgram;fe===!0&&(Cn=ie(gt,ct,at));let Ti=!1,Sn=!1,nt=!1,mt=Cn.getUniforms(),Et=Kt.uniforms;if(bt.useProgram(Cn.program)&&(Ti=!0,Sn=!0,nt=!0),gt.id!==g&&(g=gt.id,Sn=!0),Ti||y!==O){bt.buffers.depth.getReversed()?(V.copy(O.projectionMatrix),Pd(V),Id(V),mt.setValue(I,"projectionMatrix",V)):mt.setValue(I,"projectionMatrix",O.projectionMatrix),mt.setValue(I,"viewMatrix",O.matrixWorldInverse);let Yt=mt.map.cameraPosition;Yt!==void 0&&Yt.setValue(I,it.setFromMatrixPosition(O.matrixWorld)),_t.logarithmicDepthBuffer&&mt.setValue(I,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&mt.setValue(I,"isOrthographic",O.isOrthographicCamera===!0),y!==O&&(y=O,Sn=!0,nt=!0)}if(at.isSkinnedMesh){mt.setOptional(I,at,"bindMatrix"),mt.setOptional(I,at,"bindMatrixInverse");let kt=at.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),mt.setValue(I,"boneTexture",kt.boneTexture,w))}at.isBatchedMesh&&(mt.setOptional(I,at,"batchingTexture"),mt.setValue(I,"batchingTexture",at._matricesTexture,w),mt.setOptional(I,at,"batchingIdTexture"),mt.setValue(I,"batchingIdTexture",at._indirectTexture,w),mt.setOptional(I,at,"batchingColorTexture"),at._colorsTexture!==null&&mt.setValue(I,"batchingColorTexture",at._colorsTexture,w));let It=pt.morphAttributes;if((It.position!==void 0||It.normal!==void 0||It.color!==void 0)&&qt.update(at,pt,Cn),(Sn||Kt.receiveShadow!==at.receiveShadow)&&(Kt.receiveShadow=at.receiveShadow,mt.setValue(I,"receiveShadow",at.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(Et.envMap.value=Xt,Et.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&ct.environment!==null&&(Et.envMapIntensity.value=ct.environmentIntensity),Sn&&(mt.setValue(I,"toneMappingExposure",m.toneMappingExposure),Kt.needsLights&&Ei(Et,nt),Pt&&gt.fog===!0&&ut.refreshFogUniforms(Et,Pt),ut.refreshMaterialUniforms(Et,gt,R,j,f.state.transmissionRenderTarget[O.id]),Er.upload(I,en(Kt),Et,w)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Er.upload(I,en(Kt),Et,w),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&mt.setValue(I,"center",at.center),mt.setValue(I,"modelViewMatrix",at.modelViewMatrix),mt.setValue(I,"normalMatrix",at.normalMatrix),mt.setValue(I,"modelMatrix",at.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){let kt=gt.uniformsGroups;for(let Yt=0,Jt=kt.length;Yt<Jt;Yt++){let Me=kt[Yt];K.update(Me,Cn),K.bind(Me,Cn)}}return Cn}function Ei(O,ct){O.ambientLightColor.needsUpdate=ct,O.lightProbe.needsUpdate=ct,O.directionalLights.needsUpdate=ct,O.directionalLightShadows.needsUpdate=ct,O.pointLights.needsUpdate=ct,O.pointLightShadows.needsUpdate=ct,O.spotLights.needsUpdate=ct,O.spotLightShadows.needsUpdate=ct,O.rectAreaLights.needsUpdate=ct,O.hemisphereLights.needsUpdate=ct}function Ii(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(O,ct,pt){wt.get(O.texture).__webglTexture=ct,wt.get(O.depthTexture).__webglTexture=pt;let gt=wt.get(O);gt.__hasExternalTextures=!0,gt.__autoAllocateDepthBuffer=pt===void 0,gt.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),gt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,ct){let pt=wt.get(O);pt.__webglFramebuffer=ct,pt.__useDefaultFramebuffer=ct===void 0},this.setRenderTarget=function(O,ct=0,pt=0){k=O,P=ct,U=pt;let gt=!0,at=null,Pt=!1,Bt=!1;if(O){let Xt=wt.get(O);if(Xt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),gt=!1;else if(Xt.__webglFramebuffer===void 0)w.setupRenderTarget(O);else if(Xt.__hasExternalTextures)w.rebindTextures(O,wt.get(O.texture).__webglTexture,wt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let $t=O.depthTexture;if(Xt.__boundDepthTexture!==$t){if($t!==null&&wt.has($t)&&(O.width!==$t.image.width||O.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(O)}}let se=O.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Bt=!0);let he=wt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(he[ct])?at=he[ct][pt]:at=he[ct],Pt=!0):O.samples>0&&w.useMultisampledRTT(O)===!1?at=wt.get(O).__webglMultisampledFramebuffer:Array.isArray(he)?at=he[pt]:at=he,T.copy(O.viewport),F.copy(O.scissor),C=O.scissorTest}else T.copy(Z).multiplyScalar(R).floor(),F.copy(S).multiplyScalar(R).floor(),C=B;if(bt.bindFramebuffer(I.FRAMEBUFFER,at)&&gt&&bt.drawBuffers(O,at),bt.viewport(T),bt.scissor(F),bt.setScissorTest(C),Pt){let Xt=wt.get(O.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Xt.__webglTexture,pt)}else if(Bt){let Xt=wt.get(O.texture),se=ct||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xt.__webglTexture,pt||0,se)}g=-1},this.readRenderTargetPixels=function(O,ct,pt,gt,at,Pt,Bt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=wt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Bt!==void 0&&(Zt=Zt[Bt]),Zt){bt.bindFramebuffer(I.FRAMEBUFFER,Zt);try{let Xt=O.texture,se=Xt.format,he=Xt.type;if(!_t.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ct>=0&&ct<=O.width-gt&&pt>=0&&pt<=O.height-at&&I.readPixels(ct,pt,gt,at,Qt.convert(se),Qt.convert(he),Pt)}finally{let Xt=k!==null?wt.get(k).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(O,ct,pt,gt,at,Pt,Bt){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=wt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Bt!==void 0&&(Zt=Zt[Bt]),Zt){let Xt=O.texture,se=Xt.format,he=Xt.type;if(!_t.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ct>=0&&ct<=O.width-gt&&pt>=0&&pt<=O.height-at){bt.bindFramebuffer(I.FRAMEBUFFER,Zt);let $t=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,$t),I.bufferData(I.PIXEL_PACK_BUFFER,Pt.byteLength,I.STREAM_READ),I.readPixels(ct,pt,gt,at,Qt.convert(se),Qt.convert(he),0);let _e=k!==null?wt.get(k).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,_e);let Te=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Cd(I,Te,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,$t),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Pt),I.deleteBuffer($t),I.deleteSync(Te),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ct=null,pt=0){O.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ct=arguments[0]||null,O=arguments[1]);let gt=Math.pow(2,-pt),at=Math.floor(O.image.width*gt),Pt=Math.floor(O.image.height*gt),Bt=ct!==null?ct.x:0,Zt=ct!==null?ct.y:0;w.setTexture2D(O,0),I.copyTexSubImage2D(I.TEXTURE_2D,pt,0,0,Bt,Zt,at,Pt),bt.unbindTexture()},this.copyTextureToTexture=function(O,ct,pt=null,gt=null,at=0){O.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),gt=arguments[0]||null,O=arguments[1],ct=arguments[2],at=arguments[3]||0,pt=null);let Pt,Bt,Zt,Xt,se,he,$t,_e,Te,Oe=O.isCompressedTexture?O.mipmaps[at]:O.image;pt!==null?(Pt=pt.max.x-pt.min.x,Bt=pt.max.y-pt.min.y,Zt=pt.isBox3?pt.max.z-pt.min.z:1,Xt=pt.min.x,se=pt.min.y,he=pt.isBox3?pt.min.z:0):(Pt=Oe.width,Bt=Oe.height,Zt=Oe.depth||1,Xt=0,se=0,he=0),gt!==null?($t=gt.x,_e=gt.y,Te=gt.z):($t=0,_e=0,Te=0);let bn=Qt.convert(ct.format),ue=Qt.convert(ct.type),Kt;ct.isData3DTexture?(w.setTexture3D(ct,0),Kt=I.TEXTURE_3D):ct.isDataArrayTexture||ct.isCompressedArrayTexture?(w.setTexture2DArray(ct,0),Kt=I.TEXTURE_2D_ARRAY):(w.setTexture2D(ct,0),Kt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,ct.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ct.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,ct.unpackAlignment);let Un=I.getParameter(I.UNPACK_ROW_LENGTH),fe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Cn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ti=I.getParameter(I.UNPACK_SKIP_ROWS),Sn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Oe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Oe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xt),I.pixelStorei(I.UNPACK_SKIP_ROWS,se),I.pixelStorei(I.UNPACK_SKIP_IMAGES,he);let nt=O.isDataArrayTexture||O.isData3DTexture,mt=ct.isDataArrayTexture||ct.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){let Et=wt.get(O),It=wt.get(ct),kt=wt.get(Et.__renderTarget),Yt=wt.get(It.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,kt.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Jt=0;Jt<Zt;Jt++)nt&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(O).__webglTexture,at,he+Jt),O.isDepthTexture?(mt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(ct).__webglTexture,at,Te+Jt),I.blitFramebuffer(Xt,se,Pt,Bt,$t,_e,Pt,Bt,I.DEPTH_BUFFER_BIT,I.NEAREST)):mt?I.copyTexSubImage3D(Kt,at,$t,_e,Te+Jt,Xt,se,Pt,Bt):I.copyTexSubImage2D(Kt,at,$t,_e,Te+Jt,Xt,se,Pt,Bt);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else mt?O.isDataTexture||O.isData3DTexture?I.texSubImage3D(Kt,at,$t,_e,Te,Pt,Bt,Zt,bn,ue,Oe.data):ct.isCompressedArrayTexture?I.compressedTexSubImage3D(Kt,at,$t,_e,Te,Pt,Bt,Zt,bn,Oe.data):I.texSubImage3D(Kt,at,$t,_e,Te,Pt,Bt,Zt,bn,ue,Oe):O.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,at,$t,_e,Pt,Bt,bn,ue,Oe.data):O.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,at,$t,_e,Oe.width,Oe.height,bn,Oe.data):I.texSubImage2D(I.TEXTURE_2D,at,$t,_e,Pt,Bt,bn,ue,Oe);I.pixelStorei(I.UNPACK_ROW_LENGTH,Un),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Cn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ti),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Sn),at===0&&ct.generateMipmaps&&I.generateMipmap(Kt),bt.unbindTexture()},this.copyTextureToTexture3D=function(O,ct,pt=null,gt=null,at=0){return O.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),pt=arguments[0]||null,gt=arguments[1]||null,O=arguments[2],ct=arguments[3],at=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,ct,pt,gt,at)},this.initRenderTarget=function(O){wt.get(O).__webglFramebuffer===void 0&&w.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?w.setTextureCube(O,0):O.isData3DTexture?w.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?w.setTexture2DArray(O,0):w.setTexture2D(O,0),bt.unbindTexture()},this.resetState=function(){P=0,U=0,k=null,bt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Qi=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ys=class extends ri{constructor(t=null,e=1,n=1,s,r,o,a,c,l=di,h=di,p,u){super(null,o,a,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class extends On{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new ce,bu=new ce,jo=[],Su=new ds,Rg=new ce,io=new Ge,so=new qs,ps=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),Su.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),so.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),bu.multiplyMatrices(n,yr),io.matrixWorld=bu,io.raycast(t,jo);for(let o=0,a=jo.length;o<a;o++){let c=jo[o];c.instanceId=r,c.object=this,e.push(c)}jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,Mo,$i));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Zs=class extends ri{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Lt:new tt);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new tt,s=[],r=[],o=[],a=new tt,c=new ce;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new tt)}r[0]=new tt,o[0]=new tt;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(Nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Nn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},po=class extends Ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*p+this.aX,l=u*p+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends po{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+p)+(c-a)/p;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qo=new tt,Lc=new ch,Dc=new ch,Uc=new ch,mo=class extends Ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new tt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Qo.subVectors(s[0],s[1]).add(s[0]),l=Qo);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(p),d),M=Math.pow(p.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);M<1e-4&&(M=1),v<1e-4&&(v=M),x<1e-4&&(x=M),Lc.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,v,M,x),Dc.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,v,M,x),Uc.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,v,M,x)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),Dc.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),Uc.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(Lc.calc(c),Dc.calc(c),Uc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Cg(i,t){let e=1-i;return e*e*t}function Pg(i,t){return 2*(1-i)*i*t}function Ig(i,t){return i*i*t}function co(i,t,e,n){return Cg(i,t)+Pg(i,e)+Ig(i,n)}function Lg(i,t){let e=1-i;return e*e*e*t}function Dg(i,t){let e=1-i;return 3*e*e*i*t}function Ug(i,t){return 3*(1-i)*i*i*t}function Ng(i,t){return i*i*i*t}function lo(i,t,e,n,s){return Lg(i,t)+Dg(i,e)+Ug(i,n)+Ng(i,s)}var ba=class extends Ci{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends Ci{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y),lo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends Ci{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends Ci{constructor(t=new tt,e=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Ci{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(co(t,s.x,r.x,o.x),co(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Ci{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(co(t,s.x,r.x,o.x),co(t,s.y,r.y,o.y),co(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(wu(a,c.x,l.x,h.x,p.x),wu(a,c.y,l.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:mo,CubicBezierCurve:ba,CubicBezierCurve3:Ol,EllipseCurve:po,LineCurve:Sa,LineCurve3:kl,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Ea,SplineCurve:Ta}),Bl=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Aa[s.type]().fromJSON(s))}return this}},Ra=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Sa(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new wa(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ba(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new po(t,e,n,s,r,o,a,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Dr=class i extends En{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new tt,h=new Lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let d=n+p/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ms=class i extends En{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],v=0,M=[],x=n/2,f=0;A(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2));function A(){let m=new tt,N=new tt,P=0,U=(e-t)/n;for(let k=0;k<=r;k++){let g=[],y=k/r,T=y*(e-t)+t;for(let F=0;F<=s;F++){let C=F/s,L=C*c+a,X=Math.sin(L),D=Math.cos(L);N.x=T*X,N.y=-y*n+x,N.z=T*D,p.push(N.x,N.y,N.z),m.set(X,U,D).normalize(),u.push(m.x,m.y,m.z),d.push(C,1-y),g.push(v++)}M.push(g)}for(let k=0;k<s;k++)for(let g=0;g<r;g++){let y=M[g][k],T=M[g+1][k],F=M[g+1][k+1],C=M[g][k+1];(t>0||g!==0)&&(h.push(y,T,C),P+=3),(e>0||g!==r-1)&&(h.push(T,F,C),P+=3)}l.addGroup(f,P,0),f+=P}function _(m){let N=v,P=new Lt,U=new tt,k=0,g=m===!0?t:e,y=m===!0?1:-1;for(let F=1;F<=s;F++)p.push(0,x*y,0),u.push(0,y,0),d.push(.5,.5),v++;let T=v;for(let F=0;F<=s;F++){let L=F/s*c+a,X=Math.cos(L),D=Math.sin(L);U.x=g*D,U.y=x*y,U.z=g*X,p.push(U.x,U.y,U.z),u.push(0,y,0),P.x=X*.5+.5,P.y=D*.5*y+.5,d.push(P.x,P.y),v++}for(let F=0;F<s;F++){let C=N+F,L=T+F;m===!0?h.push(L,L+1,C):h.push(L+1,L,C),k+=3}l.addGroup(f,k,m===!0?1:2),f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gs=class extends Ra{constructor(t){super(t),this.uuid=zr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ra().fromJSON(s))}return this}},Fg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ku(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,p,u,d;if(n&&(r=Hg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let v=e;v<s;v+=e)p=i[v],u=i[v+1],p<a&&(a=p),u<c&&(c=u),p>l&&(l=p),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return go(r,o,e,a,c,d,0),o}};function Ku(i,t,e,n,s){let r,o;if(s===jg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Eu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Eu(r,i[r],i[r+1],o);return o&&Fa(o,o.next)&&(xo(o),o=o.next),o}function $s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fa(e,e.next)||cn(e.prev,e,e.next)===0)){if(xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Xg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Og(i,n,s,r):zg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),xo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=kg($s(i),t,e),go(i,t,e,n,s,r,2)):o===2&&Bg(i,t,e,n,s,r):go($s(i),t,e,n,s,r,1);break}}}function zg(i){let t=i.prev,e=i,n=i.next;if(cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,p=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=u&&v.y>=p&&v.y<=d&&Mr(s,a,r,c,o,l,v.x,v.y)&&cn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Og(i,t,e,n){let s=i.prev,r=i,o=i.next;if(cn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,p=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,v=h<p?h<u?h:u:p<u?p:u,M=a>c?a>l?a:l:c>l?c:l,x=h>p?h>u?h:u:p>u?p:u,f=Hl(d,v,t,e,n),A=Hl(M,x,t,e,n),_=i.prevZ,m=i.nextZ;for(;_&&_.z>=f&&m&&m.z<=A;){if(_.x>=d&&_.x<=M&&_.y>=v&&_.y<=x&&_!==s&&_!==o&&Mr(a,h,c,p,l,u,_.x,_.y)&&cn(_.prev,_,_.next)>=0||(_=_.prevZ,m.x>=d&&m.x<=M&&m.y>=v&&m.y<=x&&m!==s&&m!==o&&Mr(a,h,c,p,l,u,m.x,m.y)&&cn(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;_&&_.z>=f;){if(_.x>=d&&_.x<=M&&_.y>=v&&_.y<=x&&_!==s&&_!==o&&Mr(a,h,c,p,l,u,_.x,_.y)&&cn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;m&&m.z<=A;){if(m.x>=d&&m.x<=M&&m.y>=v&&m.y<=x&&m!==s&&m!==o&&Mr(a,h,c,p,l,u,m.x,m.y)&&cn(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function kg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Fa(s,r)&&Ju(s,n,n.next,r)&&vo(s,r)&&vo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),xo(n),xo(n.next),n=i=r),n=n.next}while(n!==i);return $s(n)}function Bg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$g(o,a)){let c=ju(o,a);o=$s(o,o.next),c=$s(c,c.next),go(o,t,e,n,s,r,0),go(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hg(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Ku(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Zg(l));for(s.sort(Vg),r=0;r<s.length;r++)e=Gg(s[r],e);return e}function Vg(i,t){return i.x-t.x}function Gg(i,t){let e=Wg(i,t);if(!e)return t;let n=ju(e,i);return $s(n,n.next),$s(e,e.next)}function Wg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,p;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Mr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(p=Math.abs(o-e.y)/(r-e.x),vo(e,i)&&(p<h||p===h&&(e.x>s.x||e.x===s.x&&qg(s,e)))&&(s=e,h=p)),e=e.next;while(e!==a);return s}function qg(i,t){return cn(i.prev,i,t.prev)<0&&cn(t.next,i,i.next)<0}function Xg(i,t,e,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yg(s)}function Yg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $g(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kg(i,t)&&(vo(i,t)&&vo(t,i)&&Jg(i,t)&&(cn(i.prev,i,t.prev)||cn(i,t.prev,t))||Fa(i,t)&&cn(i.prev,i,i.next)>0&&cn(t.prev,t,t.next)>0)}function cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fa(i,t){return i.x===t.x&&i.y===t.y}function Ju(i,t,e,n){let s=ea(cn(i,t,e)),r=ea(cn(i,t,n)),o=ea(cn(e,n,i)),a=ea(cn(e,n,t));return!!(s!==r&&o!==a||s===0&&ta(i,e,t)||r===0&&ta(i,n,t)||o===0&&ta(e,i,n)||a===0&&ta(e,t,n))}function ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ea(i){return i>0?1:i<0?-1:0}function Kg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ju(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vo(i,t){return cn(i.prev,i,i.next)<0?cn(i,t,i.next)>=0&&cn(i,i.prev,t)>=0:cn(i,t,i.prev)<0||cn(i,i.next,t)<0}function Jg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ju(i,t){let e=new Vl(i.i,i.x,i.y),n=new Vl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eu(i,t,e,n){let s=new Vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Tu(t),Au(n,t);let o=t.length;e.forEach(Tu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Au(n,e[c]);let a=Fg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Tu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ur=class i extends En{constructor(t=new gs([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Qg,_,m=!1,N,P,U,k;f&&(_=f.getSpacedPoints(h),m=!0,u=!1,N=f.computeFrenetFrames(h,!1),P=new tt,U=new tt,k=new tt),u||(x=0,d=0,v=0,M=0);let g=a.extractPoints(l),y=g.shape,T=g.holes;if(!Fi.isClockWise(y)){y=y.reverse();for(let H=0,Y=T.length;H<Y;H++){let I=T[H];Fi.isClockWise(I)&&(T[H]=I.reverse())}}let C=Fi.triangulateShape(y,T),L=y;for(let H=0,Y=T.length;H<Y;H++){let I=T[H];y=y.concat(I)}function X(H,Y,I){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(Y,I)}let D=y.length,j=C.length;function R(H,Y,I){let ft,ht,_t,bt=H.x-Y.x,Ct=H.y-Y.y,wt=I.x-H.x,w=I.y-H.y,b=bt*bt+Ct*Ct,Q=bt*w-Ct*wt;if(Math.abs(Q)>Number.EPSILON){let st=Math.sqrt(b),dt=Math.sqrt(wt*wt+w*w),ot=Y.x-Ct/st,Tt=Y.y+bt/st,ut=I.x-w/dt,vt=I.y+wt/dt,Ut=((ut-ot)*w-(vt-Tt)*wt)/(bt*w-Ct*wt);ft=ot+bt*Ut-H.x,ht=Tt+Ct*Ut-H.y;let lt=ft*ft+ht*ht;if(lt<=2)return new Lt(ft,ht);_t=Math.sqrt(lt/2)}else{let st=!1;bt>Number.EPSILON?wt>Number.EPSILON&&(st=!0):bt<-Number.EPSILON?wt<-Number.EPSILON&&(st=!0):Math.sign(Ct)===Math.sign(w)&&(st=!0),st?(ft=-Ct,ht=bt,_t=Math.sqrt(b)):(ft=bt,ht=Ct,_t=Math.sqrt(b/2))}return new Lt(ft/_t,ht/_t)}let q=[];for(let H=0,Y=L.length,I=Y-1,ft=H+1;H<Y;H++,I++,ft++)I===Y&&(I=0),ft===Y&&(ft=0),q[H]=R(L[H],L[I],L[ft]);let G=[],Z,S=q.concat();for(let H=0,Y=T.length;H<Y;H++){let I=T[H];Z=[];for(let ft=0,ht=I.length,_t=ht-1,bt=ft+1;ft<ht;ft++,_t++,bt++)_t===ht&&(_t=0),bt===ht&&(bt=0),Z[ft]=R(I[ft],I[_t],I[bt]);G.push(Z),S=S.concat(Z)}for(let H=0;H<x;H++){let Y=H/x,I=d*Math.cos(Y*Math.PI/2),ft=v*Math.sin(Y*Math.PI/2)+M;for(let ht=0,_t=L.length;ht<_t;ht++){let bt=X(L[ht],q[ht],ft);V(bt.x,bt.y,-I)}for(let ht=0,_t=T.length;ht<_t;ht++){let bt=T[ht];Z=G[ht];for(let Ct=0,wt=bt.length;Ct<wt;Ct++){let w=X(bt[Ct],Z[Ct],ft);V(w.x,w.y,-I)}}}let B=v+M;for(let H=0;H<D;H++){let Y=u?X(y[H],S[H],B):y[H];m?(U.copy(N.normals[0]).multiplyScalar(Y.x),P.copy(N.binormals[0]).multiplyScalar(Y.y),k.copy(_[0]).add(U).add(P),V(k.x,k.y,k.z)):V(Y.x,Y.y,0)}for(let H=1;H<=h;H++)for(let Y=0;Y<D;Y++){let I=u?X(y[Y],S[Y],B):y[Y];m?(U.copy(N.normals[H]).multiplyScalar(I.x),P.copy(N.binormals[H]).multiplyScalar(I.y),k.copy(_[H]).add(U).add(P),V(k.x,k.y,k.z)):V(I.x,I.y,p/h*H)}for(let H=x-1;H>=0;H--){let Y=H/x,I=d*Math.cos(Y*Math.PI/2),ft=v*Math.sin(Y*Math.PI/2)+M;for(let ht=0,_t=L.length;ht<_t;ht++){let bt=X(L[ht],q[ht],ft);V(bt.x,bt.y,p+I)}for(let ht=0,_t=T.length;ht<_t;ht++){let bt=T[ht];Z=G[ht];for(let Ct=0,wt=bt.length;Ct<wt;Ct++){let w=X(bt[Ct],Z[Ct],ft);m?V(w.x,w.y+_[h-1].y,_[h-1].x+I):V(w.x,w.y,p+I)}}}E(),z();function E(){let H=s.length/3;if(u){let Y=0,I=D*Y;for(let ft=0;ft<j;ft++){let ht=C[ft];rt(ht[2]+I,ht[1]+I,ht[0]+I)}Y=h+x*2,I=D*Y;for(let ft=0;ft<j;ft++){let ht=C[ft];rt(ht[0]+I,ht[1]+I,ht[2]+I)}}else{for(let Y=0;Y<j;Y++){let I=C[Y];rt(I[2],I[1],I[0])}for(let Y=0;Y<j;Y++){let I=C[Y];rt(I[0]+D*h,I[1]+D*h,I[2]+D*h)}}n.addGroup(H,s.length/3-H,0)}function z(){let H=s.length/3,Y=0;W(L,Y),Y+=L.length;for(let I=0,ft=T.length;I<ft;I++){let ht=T[I];W(ht,Y),Y+=ht.length}n.addGroup(H,s.length/3-H,1)}function W(H,Y){let I=H.length;for(;--I>=0;){let ft=I,ht=I-1;ht<0&&(ht=H.length-1);for(let _t=0,bt=h+x*2;_t<bt;_t++){let Ct=D*_t,wt=D*(_t+1),w=Y+ft+Ct,b=Y+ht+Ct,Q=Y+ht+wt,st=Y+ft+wt;it(w,b,Q,st)}}}function V(H,Y,I){c.push(H),c.push(Y),c.push(I)}function rt(H,Y,I){et(H),et(Y),et(I);let ft=s.length/3,ht=A.generateTopUV(n,s,ft-3,ft-2,ft-1);$(ht[0]),$(ht[1]),$(ht[2])}function it(H,Y,I,ft){et(H),et(Y),et(ft),et(Y),et(I),et(ft);let ht=s.length/3,_t=A.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);$(_t[0]),$(_t[1]),$(_t[3]),$(_t[1]),$(_t[2]),$(_t[3])}function et(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function $(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Aa[s.type]().fromJSON(s)),new i(n,t.options)}},Qg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Lt(r,o),new Lt(a,c),new Lt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],p=t[n*3+2],u=t[s*3],d=t[s*3+1],v=t[s*3+2],M=t[r*3],x=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Lt(o,1-c),new Lt(l,1-p),new Lt(u,1-v),new Lt(M,1-f)]:[new Lt(a,1-c),new Lt(h,1-p),new Lt(d,1-v),new Lt(x,1-f)]}};function tv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yo=class i extends En{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],p=t,u=(e-t)/s,d=new tt,v=new Lt;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let f=r+x/n*o;d.x=p*Math.cos(f),d.y=p*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,h.push(v.x,v.y)}p+=u}for(let M=0;M<s;M++){let x=M*(n+1);for(let f=0;f<n;f++){let A=f+x,_=A,m=A+n+1,N=A+n+2,P=A+1;a.push(_,m,P),a.push(m,N,P)}}this.setIndex(a),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ca=class i extends En{constructor(t=new gs([new Lt(0,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(r,3)),this.setAttribute("uv",new be(o,2));function l(h){let p=s.length/3,u=h.extractPoints(e),d=u.shape,v=u.holes;Fi.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,f=v.length;x<f;x++){let A=v[x];Fi.isClockWise(A)===!0&&(v[x]=A.reverse())}let M=Fi.triangulateShape(d,v);for(let x=0,f=v.length;x<f;x++){let A=v[x];d=d.concat(A)}for(let x=0,f=d.length;x<f;x++){let A=d[x];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let x=0,f=M.length;x<f;x++){let A=M[x],_=A[0]+p,m=A[1]+p,N=A[2]+p;n.push(_,m,N),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ev(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ev(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var _o=class i extends En{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new tt,u=new tt,d=[],v=[],M=[],x=[];for(let f=0;f<=n;f++){let A=[],_=f/n,m=0;f===0&&o===0?m=.5/e:f===n&&c===Math.PI&&(m=-.5/e);for(let N=0;N<=e;N++){let P=N/e;p.x=-t*Math.cos(s+P*r)*Math.sin(o+_*a),p.y=t*Math.cos(o+_*a),p.z=t*Math.sin(s+P*r)*Math.sin(o+_*a),v.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),x.push(P+m,1-_),A.push(l++)}h.push(A)}for(let f=0;f<n;f++)for(let A=0;A<e;A++){let _=h[f][A+1],m=h[f][A],N=h[f+1][A],P=h[f+1][A+1];(f!==0||o>0)&&d.push(_,m,P),(f!==n-1||c<Math.PI)&&d.push(m,N,P)}this.setIndex(d),this.setAttribute("position",new be(v,3)),this.setAttribute("normal",new be(M,3)),this.setAttribute("uv",new be(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pa=class i extends En{constructor(t=new Ea(new tt(-1,-1,0),new tt(-1,1,0),new tt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new tt,c=new tt,l=new Lt,h=new tt,p=[],u=[],d=[],v=[];M(),this.setIndex(v),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2));function M(){for(let _=0;_<e;_++)x(_);x(r===!1?e:0),A(),f()}function x(_){h=t.getPointAt(_/e,h);let m=o.normals[_],N=o.binormals[_];for(let P=0;P<=s;P++){let U=P/s*Math.PI*2,k=Math.sin(U),g=-Math.cos(U);c.x=g*m.x+k*N.x,c.y=g*m.y+k*N.y,c.z=g*m.z+k*N.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,p.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=e;_++)for(let m=1;m<=s;m++){let N=(s+1)*(_-1)+(m-1),P=(s+1)*_+(m-1),U=(s+1)*_+m,k=(s+1)*(_-1)+m;v.push(N,P,k),v.push(P,U,k)}}function A(){for(let _=0;_<=e;_++)for(let m=0;m<=s;m++)l.x=_/e,l.y=m/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function na(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-n;break;case Ch:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,c=2*n-e;break;case Ch:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),M=v*v,x=M*v,f=-u*x+2*u*M-u*v,A=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*v+1,_=(-1-d)*x+(1.5+d)*M+.5*v,m=d*x-d*M;for(let N=0;N!==a;++N)r[N]=f*o[h+N]+A*o[l+N]+_*o[c+N]+m*o[p+N];return r}},Wl=class extends Nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},ql=class extends Nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=na(e,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:na(t.times,Array),values:na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case la:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&nv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,d=p+n;for(let v=0;v!==n;++v){let M=e[p+v];if(M!==e[u+v]||M!==e[d+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=xl;var Ks=class extends Bi{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=la;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Bi{};Xl.prototype.ValueTypeName="color";var Yl=class extends Bi{};Yl.prototype.ValueTypeName="number";var Zl=class extends Nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)In.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ia=class extends Bi{InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Bi{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=la;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Bi{};$l.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],v=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null}}},iv=new Kl,Jl=class{constructor(t){this.manager=t!==void 0?t:iv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends En{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lh="\\[\\]\\.:\\/",sv=new RegExp("["+lh+"]","g"),hh="[^"+lh+"]",rv="[^"+lh.replace("\\.","")+"]",ov=/((?:WC+[\/:])*)/.source.replace("WC",hh),av=/(WCOD+)?/.source.replace("WCOD",rv),cv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),hv=new RegExp("^"+ov+av+cv+lv+"$"),uv=["material","materials","bones","map"],jl=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sv,"")}static parseTrackName(t){let e=hv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=jl;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var jt=(i,t,e)=>Math.min(e,Math.max(t,i)),ti=(i,t,e)=>i+(t-i)*e,We=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),js=i=>Math.atan2(Math.sin(i),Math.cos(i)),fv={mass:242,wheelbase:1.357,a:.72,b:.637,inertia:62,rWheel:.306,gears:[2.667,1.857,1.421,1.143,.93,.76],vmax:50.55555555555556,primary:2.667,final:3,muF:1.62,muFGrip:1.86,muGrip:2.1,muSlide:1.14};function dv(i){if(i>10200)return 0;let t=i/1e3,e=22+15*Math.sin(jt((t-1.5)/5.5,0,1)*Math.PI/2);return t<7?e:37-.75*(t-7)**2}var za=class{constructor(t){this.world=t,this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,y:this.world.height(t,e,99),yaw:n,vx:0,vz:0,vy:0,r:0,steer:0,delta:0,lean:0,leanV:0,pitch:0,pitchV:0,susp:0,suspV:0,foot:1,footSide:1,beta:0,gear:0,rpm:1600,throttle:0,shiftT:0,drift:0,slide:0,air:0,wheelF:0,wheelR:0,spinR:0,ax:0,az:0,aLong:0,aLat:0,slopePitch:0,impact:0,landed:0,grounded:!0,speed:0,up:0,upV:0,nose:0,hop:!1,wasUp:0,jumped:0,jx:t,jz:e,thump:0,loose:0,sliding:!1,kick:0,offT:9,onT:0,calmT:0,kickDir:0,cue:this.cue||0,donut:0,spun:0,burn:0})}get kmh(){return this.speed*3.6}step(t,e){let n=fv,s=Math.max(1,Math.ceil(t/(1/120)));this.impact=0,this.landed=0,this.jumped=0,this.thump=0;for(let r=0;r<s;r++)this.sub(t/s,e,n)}sub(t,e,n){let s=this.world,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.vx*r+this.vz*o,c=this.vx*o-this.vz*r,l=Math.hypot(a,c),h=Math.abs(a);this.throttle=We(this.throttle,e.gas,e.gas>this.throttle?5:10,t);let p=ti(ti(3.1,1.9,jt(l/32,0,1)),3.8,this.loose),u=-e.steer-this.steer;this.steer+=jt(u*(1-Math.exp(-6*t)),-p*t,p*t);let d=Math.abs(this.steer)>.22&&Math.abs(e.steer)>.25;if(e.gas<.15?(this.offT=this.onT>.25||this.offT>0?this.offT+t:9,this.onT>.25&&(this.offT=t),this.onT=0):(!this.sliding&&this.onT===0&&this.offT>.05&&this.offT<1.3&&d&&this.grounded&&e.brake<.3&&(this.sliding=!0,this.kick=jt(l/7,0,1),this.calmT=0,this.kickDir=Math.sign(this.steer),this.cue++),this.offT=0,this.onT+=t),this.burn=e.gas>.5&&e.brake>.5&&l<8&&this.grounded?1:0,this.burn&&d&&!this.sliding&&(this.sliding=!0,this.kick=0,this.calmT=0,this.cue++),this.sliding){let et=Math.abs(this.beta);this.calmT=this.kick<.05&&et<.12&&this.donut<.2?this.calmT+t:0,(this.offT>.55||this.calmT>.35||l<4.5&&!d||!this.grounded&&this.air>.4)&&(this.sliding=!1)}let v=jt((Math.abs(this.steer)-.74)/.18,0,1),M=this.sliding&&this.throttle>.3&&v>.3&&l<9.5&&this.grounded;this.donut=M?Math.min(1,this.donut+t*1.7):Math.max(0,this.donut-t*3.2),this.kick=Math.max(0,this.kick-t/.55),this.loose=We(this.loose,this.sliding?1:0,this.sliding?14:3.2,t);let x=n.gears[this.gear]*n.primary*n.final,f=Math.max(a,0)/n.rWheel*x*9.549,A=this.slide*this.throttle*1800+(this.donut+this.burn)*this.throttle*4200+(this.gear===0?this.throttle*2600*jt(1-h/6,0,1):0);this.rpm=We(this.rpm,jt(f+A,1600,10300),22,t),this.shiftT=Math.max(0,this.shiftT-t),this.shiftT||(f>9300&&this.gear<5?(this.gear++,this.shiftT=.16):this.gear>0&&f<5200-(1-this.throttle)*1200&&(this.gear--,this.shiftT=.1));let _=l>2?Math.atan2(c,Math.max(h,.5))*Math.sign(a||1):0;this.beta=_;let m=14.8+2.4*this.slide,N=Math.min(.62,Math.atan(n.wheelbase*m/Math.max(l*l,4))+ti(.05,.1,this.loose)),P=jt(_*ti(.35,.95,this.loose),-.85,.85),U=jt(this.steer*N*(1-.5*jt(this.up/.12,0,1))+(l>3?P:0),-.95,.95);this.delta=We(this.delta,ti(U,this.steer*.62,this.donut),14,t);let k=jt(e.lift||0,-1,1),g=Math.max(0,k)*ti(.2,.58,this.throttle)*jt((l-1.5)/4,0,1)*(1-e.brake)*(1-this.slide)*(1-this.donut);this.hop&&this.grounded&&(g*=.35),this.grounded||(g=jt(.1+k*.42+this.vy*.012,-.3,.55));let y=this.grounded?6.2:4.6;this.upV+=((g-this.up)*y*y-this.upV*2*.72*y)*t,this.up+=this.upV*t,this.grounded&&this.up<0&&(this.upV<-.5&&(this.thump=Math.max(this.thump,-this.upV),this.suspV+=jt(this.upV*.5,-1.2,0)),this.up=0,this.upV=Math.max(0,this.upV));let T=jt(this.up/.12,0,1),F=0,C=0,L=0,X=0;if(this.grounded){let et=n.mass*9.81*n.b/n.wheelbase,$=n.mass*9.81*n.a/n.wheelbase,H=jt(this.aLong*n.mass*.33,-$*.8,et*.75),Y=et-H,I=$+H;X=this.shiftT?0:dv(this.rpm)*x/n.rWheel*this.throttle*.94*(1+.55*jt((a-22)/18,0,1)),a>n.vmax&&(X=0);let ft=e.brake*.35*(1-this.donut),ht=ti(n.muFGrip,n.muF,this.loose)*s.grip,_t=ti(n.muGrip,n.muSlide,this.loose)*s.grip,bt=-e.brake*(1-T)*(1-this.donut)*ht*Y*.8*Math.sign(a),Ct=Math.min(X,_t*I*.93)-ft*_t*I*.55*Math.sign(a),wt=(1-this.throttle)*130*jt((h-2)/6,0,1)*Math.sign(a);Ct-=wt;let w=Math.atan2(c+n.a*this.r,Math.max(h,1.5))-this.delta*Math.sign(a||1),b=Math.atan2(c-n.b*this.r,Math.max(h,1.5)),Q=(Rt,qt,Nt)=>Math.sin(Nt*Math.atan(qt*Rt)),st=jt(Ct/(_t*I),-1,1),dt=Math.sqrt(Math.max(.1,1-st*st*.95));dt=ti(Math.max(dt,.86),dt,this.loose)*(1-.45*this.kick*this.loose);let ot=-ht*Y*Q(w,11,1.35)*Math.sqrt(1-.5*e.brake**2)*jt(h/3,0,1),Tt=-_t*I*dt*Q(b,9,1.42),ut=.27*l*l+26,vt=Math.cos(this.delta),Ut=Math.sin(this.delta);if(F=(Ct+bt*vt-ot*Ut*.55)/n.mass,C=(Tt+ot*vt)/n.mass,L=(n.a*ot*vt-n.b*Tt)/n.inertia,L-=(this.r-a*Math.tan(this.delta)/n.wheelbase*jt(60/Math.max(l*l,60),0,1))*1.5*(1-this.loose),this.kick>0&&l>5&&(L+=this.kickDir*this.kick*11),l>.3&&(F-=ut/n.mass*a/l,C-=ut/n.mass*c/l),this.slide>.05&&l>5){let Rt=this.slide*this.throttle*(4.6+3.2*Math.abs(this.steer)*jt((l-9)/7,0,1))/l;F+=a*Rt,C+=c*Rt}let lt=Math.max(0,Math.abs(_)-1.2);if(l>4&&(L+=Math.sign(_)*lt*42-this.r*(1.7+lt*5)),this.slide>.02&&l>5){let Rt=Math.sign(_),qt=jt(-this.steer*Rt,-1,1),Nt=jt(this.throttle*1.5,0,1)*this.loose,le=Rt*jt((qt>0?.1+.96*qt**.7:.1+.3*qt)*Nt,0,1.06),zt=jt((C*Math.cos(_)-F*Math.sin(_))/l,-1.6,1.6)-jt((le-_)*5.2,-2.6,2.6);L+=(zt-this.r)*21*this.slide;let K=-Rt*this.slide*jt(qt+.35,0,1)*(5.8+3.2*v);F-=K*Math.sin(_)*-1*.6,C+=K*Math.cos(_);let At=7.5*(1-.55*jt((l-10)/6,0,1))*v*this.throttle*this.loose/l;F-=a*At,C-=c*At}let St=s.gradient(this.x,this.z,this.y);F-=9.81*(St[0]*r+St[1]*o),C-=9.81*(St[0]*o-St[1]*r),this.slopePitch=We(this.slopePitch,this.hop&&l>2?jt(Math.atan(this.vy/l),-.5,.55):Math.atan(St[0]*r+St[1]*o),14,t)}else L=-this.r*1.2,this.slopePitch=We(this.slopePitch,jt(this.vy*.02,-.35,.3),1.6,t);if(this.aLong=We(this.aLong,F,14,t),this.aLat=We(this.aLat,C,14,t),a+=F*t,c+=C*t,this.r+=L*t,this.donut>0&&this.grounded){let et=Math.sign(this.steer||1)*(1.9+1.7*this.throttle),$=9*this.donut;this.r=We(this.r,et,$,t),a=We(a,Math.abs(et)*.62,$*.6,t),c=We(c,-et*.7,$*.6,t),this.donut>.5&&(this.spun+=Math.abs(this.r)*t)}else this.spun=0;let D=this.grounded?jt(1-(l-2)/4,0,1)*(1-this.donut):0;D>0&&(this.r=We(this.r,a*Math.tan(this.delta)/n.wheelbase,25*D,t),c=We(c,0,20*D,t)),e.brake>.3&&h<.6&&e.gas<.1&&!this.donut?(a=We(a,e.brake>.8&&this.revT>.35?-2.4:0,8,t),this.revT=(this.revT||0)+t):a<-.3&&e.brake>.8?a=Math.max(a-2*t,-2.6):this.revT=0,this.r=jt(this.r,-4,4),this.yaw=js(this.yaw+this.r*t);let j=Math.sin(this.yaw),R=Math.cos(this.yaw),q=a*r+c*o,G=a*o-c*r;this.ax=(q-this.vx)/t,this.az=(G-this.vz)/t,this.vx=q,this.vz=G;let Z=this.x+this.vx*t,S=this.z+this.vz*t,B=s.height(Z,S,this.y);if(s.car&&(this.hop||this.up>.09||!this.grounded)){let et=s.car(Z,S),$=Math.hypot(this.vx,this.vz);if(!this.hop&&et&&this.grounded&&$>4.2){let H=s.car(Z+this.vx/$*.95,S+this.vz/$*.95);H&&H.d<.12&&(this.hop=!0,this.thump=Math.max(this.thump,2+$*.1))}if(!this.grounded&&!this.hop&&this.y>1&&(this.hop=!0),this.hop){let H=et?jt((1.1-et.d)/1.9,0,1):0,Y=H>0?1.42*(1-(1-H)**1.55):0;Y>0&&!this.grounded&&Y>this.y+.75?this.hop=!1:B=Math.max(B,Y),!et&&this.grounded&&this.y<.35&&(this.hop=!1)}}if(B-this.y>.55&&!this.hop){let et=s.wallNormal(Z,S,this.y,this.vx,this.vz);this.bounce(et[0],et[1]),Z=this.x,S=this.z}else if(this.grounded){let et=(B-this.y)/t;if(B<this.y-.02&&et<this.vy-6*t-1.2||this.hop&&this.y>.9&&et<this.vy*.72&&this.vy>1.5)this.grounded=!1,this.air=0,this.jx=Z,this.jz=S,this.hop&&this.vy>0&&(this.vy=jt(1.6+l*.27+Math.max(0,k)*1,2.4,8.4));else{let $=B-this.y;$>.03&&$<.4&&(this.suspV-=Math.min(2,$*l*1.1)),this.vy=jt(et,-9,9),this.y=We(this.y,B,60,t)}}this.grounded||(this.air+=t,this.vy-=9.81*1.25*t,this.y+=this.vy*t,this.y<=B&&(this.landed=Math.max(this.landed,-this.vy),this.suspV-=jt(-this.vy*.8,0,5),this.y=B,this.grounded=!0,this.vy=0,this.air>.35&&(this.jumped=Math.hypot(Z-this.jx,S-this.jz)))),this.x=Z,this.z=S;for(let et=0;et<2;et++){let $=s.collide(this.x,this.z,.55,this.y,this.hop);if(!$)break;this.x+=$.nx*$.depth,this.z+=$.nz*$.depth,this.bounce($.nx,$.nz,$.vx||0,$.vz||0)}this.speed=Math.hypot(this.vx,this.vz);let E=Math.abs(this.beta),z=this.grounded&&this.speed>5?jt((E-.14)/.2,0,1):0;this.slide=We(this.slide,Math.max(z,this.donut),8,t);let W=this.aLat*Math.cos(this.beta)-this.aLong*Math.sin(this.beta)*.4,V=Math.atan2(W,9.81)*ti(.94,.62,this.slide)+this.steer*.06;V=jt(V,-.95,.95)*jt(this.speed/5,0,1),V=ti(V,this.steer*.46,this.donut),this.grounded||(V=this.steer*.35);let rt=this.grounded&&this.donut<.1&&this.slide<.3&&this.burn<.1&&(this.speed<1.2||this.speed<5&&e.gas<.15);rt&&this.foot<.05&&(this.footSide=this.steer<-.25||this.lean<-.12?-1:1),this.foot=We(this.foot,rt?1:0,rt?6:7,t),V+=this.footSide*.085*this.foot*jt(1-this.speed/3.2,0,1),this.leanV+=((V-this.lean)*52-this.leanV*12.5)*t,this.lean+=this.leanV*t;let it=jt(this.aLong*.006,-.05,.03)+jt(this.aLong-4.8,0,3)*.05*(1-this.slide);this.pitchV+=((it-this.nose)*120-this.pitchV*14)*t,this.nose+=this.pitchV*t,this.pitch=this.nose+this.up,this.suspV+=(-this.susp*260-this.suspV*17)*t,this.susp=jt(this.susp+this.suspV*t,-.11,.06),this.wheelF+=this.speed*Math.sign(a||1)/.293*t,this.spinR=We(this.spinR,a*(1+this.slide*this.throttle*.7)+Math.max(this.donut,this.burn)*this.throttle*15,20,t),this.wheelR+=this.spinR/n.rWheel*t}bounce(t,e,n=0,s=0){let r=(this.vx-n)*t+(this.vz-s)*e;if(r>=0)return;let o=1.28;this.vx-=r*t*o,this.vz-=r*e*o;let a=jt(1+r*.018,.55,1);this.vx*=a,this.vz*=a,this.impact=Math.max(this.impact,-r);let c=Math.atan2(this.vx,this.vz);this.yaw+=jt(js(c-this.yaw),-.25,.25)*jt(-r/8,0,1),this.r*=.6}},Oa=class{constructor(){this.aspect=.5,this.fovBase=62,this.snap=!0,this.shake=0,this.t=0}reset(){this.snap=!0}update(t,e,n){t=Math.min(t,.05),this.t+=t;let s=this.aspect>=.8,r=e.donut||0;this.snap&&(Object.assign(this,{yaw:e.yaw,yawV:0,ex:0,ez:0,vx:0,vz:0,roll:0,rollV:0,fov:this.fovBase,y:e.y,dist:s?2.6:3.3,driftK:0,back:1,swing:0,swingV:0,fax:0,faz:0,room:0,hv:0,hb:0,push:0,spin:0,gas0:0}),this.snap=!1),this.driftK=We(this.driftK,e.slide,e.slide>this.driftK?5:2.2,t),this.spin=We(this.spin,r,r>this.spin?3:1.6,t);let o=e.speed>2.5?Math.atan2(e.vx,e.vz):e.yaw,a=e.speed>2.5&&Math.cos(o-e.yaw)<0?e.yaw:o,c=a+js(e.yaw-a)*.22,l=Math.max(1,Math.ceil(t/(1/120))),h=t/l,p=ti(4.2,2.6,this.driftK)*(1-.94*this.spin),u=ti(3.3,2.5,this.driftK),d=ti(.62,1.35,this.driftK)*(1-.75*this.spin),v=s?1.15:.8;this.fax=We(this.fax,jt(e.ax,-16,16),12,t),this.faz=We(this.faz,jt(e.az,-16,16),12,t);for(let V=0;V<l;V++){this.yawV+=(js(c-this.yaw)*p*p-this.yawV*2*.8*Math.max(p,1.4))*h,this.yaw+=this.yawV*h,this.vx+=(-this.ex*u*u-this.vx*2*.6*u-this.fax*d*v)*h,this.vz+=(-this.ez*u*u-this.vz*2*.6*u-this.faz*d*v)*h,this.ex+=this.vx*h,this.ez+=this.vz*h,this.rollV+=((e.lean*ti(.26,.36,this.driftK)*(1-.7*this.spin)-this.roll)*24-this.rollV*7)*h,this.roll+=this.rollV*h;let rt=this.fax*Math.cos(this.yaw)-this.faz*Math.sin(this.yaw),it=(e.steer||0)*3.2*jt(e.speed/9,0,1)*(1-.6*this.spin);this.swingV+=((rt*d*1.1+it)*v-this.swing*u*u-this.swingV*2*.62*u)*h,this.swing+=this.swingV*h,this.hv+=(((e.aLong||0)*.016-jt(e.vy||0,-6,6)*.05-this.hb)*46-this.hv*9)*h,this.hb+=this.hv*h}this.yaw=js(this.yaw),this.y=We(this.y,e.y,e.grounded?9:6,t),e.throttle>.5&&this.gas0<.5&&(this.push=1),this.gas0=e.throttle,this.push=Math.max(0,this.push-t*1.5);let M=Math.sin(this.yaw),x=Math.cos(this.yaw),f=this.swing,A=this.ex*M+this.ez*x,_=jt(e.speed/46,0,1),m=jt((e.up||0)/.5,0,1),N=e.grounded?0:jt((e.air||0)*3,0,1);this.fov=We(this.fov,this.fovBase+17*_+4*this.driftK+5*this.push*this.push,4,t),this.dist=We(this.dist,(s?2.6:3.3)+.45*_+(s?.3:.9)*this.driftK+.55*this.spin+.75*m+1.1*N,4,t);let P=this.dist,U=Math.tan(this.fov*Math.PI/360)*this.aspect*P,k=1.5*Math.max(0,Math.sin(e.lean-this.roll)*Math.sign(f||1)*-1);this.room=We(this.room,k,8,t);let g=Math.max(U*.2,Math.min(U*.86-.25-this.room,U*(s&&f>0?.4:.5)));f=((V,rt)=>rt*Math.tanh(V/rt))(f,g),A=jt(A,-1.3,.55),this.latOut=f,this.halfW=U,this.shake=Math.max(0,this.shake-t*2.4);let T=this.shake*this.shake*.13+_*_*.006+this.driftK*.004+this.spin*.004,F=Math.sin(this.t*47)+Math.sin(this.t*31.3),C=Math.sin(this.t*53.1)+Math.sin(this.t*38.7);this.pin=We(this.pin??1,this.tight?0:1,this.tight?14:3,t),f*=this.pin,A*=this.pin;let L=e.x+f*x+A*M,X=e.z-f*M+A*x,D=(s?1.3:1.5)+.12*this.driftK+.45*this.spin+jt(this.hb,-.22,.2),j,R,q=1;this.tight=!0;for(let V of[1,.8,.62,.46,.3,.14])if(q=V,!n.solid(L-M*P*V,X-x*P*V,.45,this.y+D)){this.tight=V<.4;break}this.back=q<this.back?We(this.back,q,14,t):We(this.back,q,3,t),j=L-M*P*this.back,R=X-x*P*this.back;let G=jt((.5-this.back)/.36,0,1)*1.7,Z=n.height(j,R,this.y+1.5),S=V=>{var rt;return n.car?((rt=n.car(j+M*V,R+x*V))==null?void 0:rt.d)??2:2},B=Math.min(S(0),S(.9));this.over=We(this.over||0,Math.max(e.hop?1:0,jt((.9-B)/.9,0,1)),16,t);let E=Math.max(this.y+D,Z+.6,this.y+D+(Z+1.95-this.y-D)*this.over)+G,z=this.y+(s?.8:.9)-jt(this.hb,-.22,.2)*.9+jt(e.pitch-.02,0,.12)*1.3,W=10/(P*this.back);return this.pos=[j+F*T*x,E+C*T,R-F*T*M],this.look=[j+M*10,E+(z-E)*W+C*T,R+x*10],this}};var pv=`
precision highp float; in vec2 vUv; out vec4 o; uniform float uSeed;
float h(vec2 p){ vec3 q=fract(vec3(p.xyx+uSeed)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h2(vec2 p){ return vec2(h(p),h(p+71.7)); }
float n(vec2 p,float per){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  #define H(a) h(mod(i+a,per))
  return mix(mix(H(vec2(0)),H(vec2(1,0)),f.x),mix(H(vec2(0,1)),H(vec2(1)),f.x),f.y); }
float fbm(vec2 uv,float per,int oc){ float s=0.,a=.5,t=0.; for(int i=0;i<oc;i++){ s+=a*n(uv*per,per); t+=a; per*=2.; a*=.5; } return s/t; }
vec3 vor(vec2 p,float per){ vec2 i=floor(p),f=fract(p); float d1=9.,d2=9.,id=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 c=mod(i+g,per); vec2 r=g+h2(c)*.86+.07-f; float d=dot(r,r);
    if(d<d1){d2=d1;d1=d;id=h(c+3.3);} else if(d<d2)d2=d; }
  return vec3(sqrt(d1),sqrt(d2),id); }
float box(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
`,mv={asphalt:{rep:2,rough:[.94,.62],nrm:.8,body:`
    vec3 v=vor(uv*128.,128.); vec3 w=vor(uv*74.+.5,74.);
    float ag=smoothstep(.62,.12,v.x)*.6+smoothstep(.55,.1,w.x)*.5;
    float big=fbm(uv,4.,5);
    H=ag*.55+big*.4;
    A=mix(vec3(.052,.053,.058),vec3(.105,.103,.102),v.z*ag*.75+.35*big);`},paving:{rep:3,rough:[.85,.5],nrm:3,body:`
    vec2 q=uv*vec2(4.,6.); float row=floor(q.y); q.x+=.5*mod(row,2.); vec2 id=vec2(mod(floor(q.x),4.),row);
    vec2 f=(fract(q)-.5)*vec2(1.,.6667); float d=box(f,vec2(.488,.322),.02);
    float s=h(id+9.); float g=fbm(uv,40.,3), b=fbm(uv,6.,4);
    float slab=smoothstep(.0,-.02,d); H=slab*(.72+.16*s)+g*.13;
    A=mix(vec3(.045,.043,.04),mix(vec3(.23,.23,.235),vec3(.34,.325,.31),s)*(.72+.35*g+.25*b),slab);`},cobble:{rep:1.9,rough:[.8,.38],nrm:4.5,body:`
    vec2 q=uv*vec2(12.,16.); float row=floor(q.y); q.x+=.5*mod(row,2.)+.18*(h(vec2(row,2.))-.5);
    vec2 id=vec2(mod(floor(q.x),12.),row); vec2 f=fract(q)-.5; f+=(h2(id)-.5)*.07;
    float d=box(f,vec2(.43,.41),.2); float st=smoothstep(.03,-.24,d); float g=fbm(uv,50.,3); float s=h(id+4.);
    H=pow(st,.6)*(.72+.25*s)+g*.12;
    A=mix(vec3(.05,.046,.04),mix(vec3(.17,.17,.18),vec3(.36,.33,.31),s)*(.65+.6*g),smoothstep(.02,-.05,d));`},brick:{rep:1.9,rough:[.92,.72],nrm:2.6,body:`
    vec2 q=uv*vec2(8.,24.); float row=floor(q.y); q.x+=.5*mod(row,2.); vec2 id=vec2(mod(floor(q.x),8.),row);
    vec2 f=(fract(q)-.5)*vec2(3.,1.); float d=box(f,vec2(1.42,.41),.07); float s=h(id+1.),g=fbm(uv,48.,3);
    float b=smoothstep(.03,-.05,d); H=b*(.7+.2*s)+g*.16;
    A=mix(vec3(.62,.6,.57)*(.8+.3*g),mix(vec3(.62,.48,.42),vec3(1.05,.95,.9),s)*(.72+.5*g),b);`},plaster:{rep:5,rough:[.95,.78],nrm:1.3,body:`
    float g=fbm(uv,64.,3),m=fbm(uv,10.,5),l=fbm(uv*vec2(1.,1.),3.,5);
    float cr=smoothstep(.01,.0,abs(fbm(uv+.05*m,4.,5)-.5))*smoothstep(.55,.7,l);
    H=.5+.35*g+.3*m-.5*cr; A=vec3(.84+.18*m+.1*g)*(1.-.35*cr)*mix(vec3(1.),vec3(.88,.86,.82),smoothstep(.5,.75,l));`},tile:{rep:2.4,rough:[.8,.5],nrm:4,body:`
    vec2 q=uv*vec2(10.,8.); vec2 id=mod(floor(q),vec2(10.,8.)); vec2 f=fract(q); float s=h(id),g=fbm(uv,40.,3);
    float w=.5+.5*cos((f.x-.5)*6.283); H=(w*.6+.25)*(.55+.45*(1.-f.y))+.08*g; 
    A=mix(vec3(.7),vec3(1.12),s)*(.7+.4*g)*mix(.45,1.,smoothstep(.0,.14,f.y)*smoothstep(0.,.25,w));`}};function Qu(i,t){let e=new Ge(new ki(2,2));e.frustumCulled=!1;let n=new Qi;n.add(e);let s=new ji,r="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",o=(h,p,u)=>{let d=new xn(h,h,{type:p,depthBuffer:!1,wrapS:As,wrapT:As,generateMipmaps:!0,minFilter:ui,magFilter:vn});return d.texture.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),d},a={},c=1,l=8;for(let[h,p]of Object.entries(mv)){let u=o(t,Hi),d=o(t,zi),v=new Tn({glslVersion:Oi,vertexShader:r,uniforms:{uSeed:{value:c++*13.7}},fragmentShader:pv+`void main(){ vec2 uv=vUv; vec3 A=vec3(1.); float H=0.; ${p.body} o=vec4(A,clamp(H,0.,1.)); }`});e.material=v,i.setRenderTarget(u),i.render(n,s);let M=new Tn({glslVersion:Oi,vertexShader:r,uniforms:{t:{value:u.texture},k:{value:p.nrm},r:{value:new Lt(...p.rough)}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; uniform float k; uniform vec2 r;
      float H(vec2 d){ return textureLod(t,vUv+d/float(textureSize(t,0).x),0.).a; }
      void main(){ float s=float(textureSize(t,0).x)/512.;
        float dx=(H(vec2(1,-1)*s)+2.*H(vec2(1,0)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(-1,0)*s)+H(vec2(-1,1)*s));
        float dy=(H(vec2(-1,1)*s)+2.*H(vec2(0,1)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(0,-1)*s)+H(vec2(1,-1)*s));
        vec3 n=normalize(vec3(-vec2(dx,dy)*k*.5,1.));
        float h=H(vec2(0)),oc=0.; for(int i=0;i<16;i++){ float a=float(i)*2.4,q=(1.5+float(i)*.85)*s; oc+=max(H(vec2(cos(a),sin(a))*q)-h,0.); }
        o=vec4(n.xy*.5+.5,mix(r.x,r.y,h),clamp(1.-oc/16.*2.6,.12,1.)); }`});e.material=M,i.setRenderTarget(d),i.render(n,s),a[h]={a:u.texture,b:d.texture,rep:p.rep},v.dispose(),M.dispose()}return i.setRenderTarget(null),a}function tf(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<150;r++){let o=n()*6.28,a=Math.sqrt(n())*104,c=128+Math.cos(o)*a,l=128+Math.sin(o)*a,h=9+n()*9,p=130+n()*125|0;t.fillStyle=`rgb(${p},${p},${p})`,t.save(),t.translate(c,l),t.rotate(n()*6.28),t.beginPath(),t.moveTo(0,-h),t.quadraticCurveTo(h*.75,-h*.1,0,h),t.quadraticCurveTo(-h*.75,-h*.1,0,-h),t.fill(),t.restore()}let s=new Zs(i);return s.anisotropy=4,s}var uh=["KAFFEBAR","BAKERI","BOKHANDEL","APOTEK","SYKKEL","VINMONOPOL","KINO","FRIS\xD8R","PLATEBAR","FISK & SKALL","HOTELL","BLOMSTER","RAMEN","KL\xC6R","MATHALL","GALLERI","JAZZKJELLER","OPTIKER","BURGER","MUSEUM","BAR","ISKREM","VERKSTED","TEATER"];function ef(){let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.textAlign="center",t.textBaseline="middle";let e=["#ffd9a0","#ff5a3c","#7fe0ff","#fff4e0","#ffcf3a","#ff7ab0","#9dffcf"];uh.forEach((s,r)=>{let o=r%2*512+256,a=(r>>1)*85.33+42.6,c=['800 52px "Familjen Grotesk",Arial,sans-serif',"italic 700 54px Georgia,serif",'700 50px "Trebuchet MS",Arial,sans-serif'][r%3];t.font=c,t.fillStyle=e[r%e.length];let l=t.measureText(s).width,h=Math.min(1,470/l);t.save(),t.translate(o,a),t.scale(h,1),t.fillText(s,0,2),t.restore()});let n=new Zs(i);return n.anisotropy=8,n.colorSpace=si,n}var vi=9,Fe=6,mh=-1.1,gv=96,dh=84,nf=3.4,vv=["Ullev\xE5lsveien","Pilestredet","Grensen","Karl Johans gate","R\xE5dhusgata","Dronning Eufemias gate","Operagata"],xv=["Bygd\xF8y all\xE9","Drammensveien","Universitetsgata","Akersgata","Kirkegata","Skippergata","Storgata","Torggata","Markveien","Trondheimsveien"],ph=(i,t,e)=>Math.min(e,Math.max(t,i)),bo=20230401,$n=()=>{bo=bo+1831565813|0;let i=Math.imul(bo^bo>>>15,1|bo);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},Zn=(i,t)=>i+(t-i)*$n(),vs=i=>i[$n()*i.length|0],we=i=>{let t=new ae(i);return[t.r,t.g,t.b]},Ie=(i,t)=>[i[0]-t[0],i[1]-t[1]],xt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e],Se=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],es=i=>Math.hypot(i[0],i[1]),dn=i=>{let t=es(i)||1;return[i[0]/t,i[1]/t]},xi=(i,t)=>{let e=dn(Ie(t,i));return[e[1],-e[0]]},$e=class{constructor(t){this.attrs=t,this.d={};for(let e in t)this.d[e]=[];this.idx=[],this.n=0}v(t){for(let e in this.attrs){let n=t[e];if(typeof n=="number")this.d[e].push(n);else for(let s=0;s<this.attrs[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.idx.push(t,e,n)}quad(t,e,n,s){this.idx.push(t,e,n,t,n,s)}geo(){let t=new En;for(let e in this.attrs)t.setAttribute(e,new be(this.d[e],this.attrs[e]));return t.setIndex(this.idx),t.computeBoundingSphere(),t}},yv={position:3,normal:3,uv:2,aCol:3,aPar:4,aSty:1},sf={position:3,normal:3,aTyp:1,aCol:3},_v={position:3,normal:3,uv:2,aK:1},wo=()=>new $e(yv),ye={plaster:0,brick:1,glass:2,barcode:3,funkis:4,palace:5,blind:8,blindBrick:9,tile:10,metal:11,gen:12,emi:13},je={asphalt:0,mark:1,rail:2,cobble:3,paving:4,kerb:5,grass:6,marble:7,seabed:8,quay:9};function kn(i,t,e,n,s,r){let o=es(Ie(e,t));if(o<.05||s-n<.02)return;let a=xi(t,e),c=[a[0],0,a[1]],l=r.col,h=r.sty,p=Math.max(1,Math.round(o/(r.bay||2.7))),u=[o/p,r.fh||3.3,r.floors||5,r.seed||0],d=r.base??n,v=i.v({position:[e[0],n,e[1]],normal:c,uv:[0,n-d],aCol:l,aPar:u,aSty:h});i.v({position:[t[0],n,t[1]],normal:c,uv:[o,n-d],aCol:l,aPar:u,aSty:h}),i.v({position:[t[0],s,t[1]],normal:c,uv:[o,s-d],aCol:l,aPar:u,aSty:h}),i.v({position:[e[0],s,e[1]],normal:c,uv:[0,s-d],aCol:l,aPar:u,aSty:h}),i.quad(v,v+1,v+2,v+3)}function qe(i,t,e){let n=new tt(...t[0]),s=new tt(...t[1]),r=new tt(...t[2]),o=s.clone().sub(n).cross(r.clone().sub(n)).normalize(),a=t;e.up!==void 0&&o.y*e.up<0&&(o.negate(),a=[...t].reverse());let c=new tt(o.z,0,-o.x);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();let l=new tt().crossVectors(o,c),h=-1;for(let p of a){let u=new tt(...p),d=i.v({position:p,normal:[o.x,o.y,o.z],uv:[u.dot(c),u.dot(l)],aCol:e.col,aPar:e.par||[0,.8,0,0],aSty:e.sty??ye.gen});h<0&&(h=d)}for(let p=1;p<a.length-1;p++)i.tri(h,h+p,h+p+1)}function Bn(i,t,e,n,s){let[r,o,a]=t,[c,l,h]=n,p=[e[0],e[1]],u=[-e[1],e[0]],d=(M,x,f)=>[r+p[0]*M*c+u[0]*f*h,o+x*l,a+p[1]*M*c+u[1]*f*h];[[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],[[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,1]],[[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]]].forEach((M,x)=>{x===3&&s.nobot||qe(i,M.map(f=>d(...f)),s)})}function pn(i,t,e,n,s,r,o,a,c,l){let h=i.n,p=(r-o)/Math.max(.01,s-n);for(let u=0;u<=a;u++){let d=u/a*Math.PI*2,v=Math.cos(d),M=Math.sin(d),x=(a-u)/a*Math.PI*2*Math.max(r,o),f=new tt(v,p,M).normalize();i.v({position:[t+v*r,n,e+M*r],normal:[f.x,f.y,f.z],uv:[x,c.v0||0],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??ye.gen}),i.v({position:[t+v*o,s,e+M*o],normal:[f.x,f.y,f.z],uv:[x,(c.v0||0)+s-n],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??ye.gen})}for(let u=0;u<a;u++){let d=h+u*2;i.quad(d,d+1,d+3,d+2)}l&&qe(i,Array.from({length:a},(u,d)=>{let v=d/a*Math.PI*2;return[t+Math.cos(v)*o,s,e+Math.sin(v)*o]}),{...c,up:1})}function oi(i,t,e,n=[1,1,1]){let s=new tt(...t[0]),r=new tt(...t[1]),o=new tt(...t[2]),a=r.sub(s).cross(o.sub(s)).normalize(),c=t;a.y<-.01&&(a.negate(),c=[...t].reverse());let l=i.n;for(let h of c)i.v({position:h,normal:[a.x,a.y,a.z],aTyp:e,aCol:n});for(let h=1;h<c.length-1;h++)i.tri(l,l+h,l+h+1)}var Ft=(i,t)=>[i[0],t,i[1]];function So(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[(s+e-1)%e],o=i[s],a=i[(s+1)%e],c=xi(r,o),l=xi(o,a),h=t[(s+e-1)%e],p=t[s],u=xt(o,c,-h),d=xt(o,l,-p),v=dn(Ie(o,r)),M=dn(Ie(a,o)),x=v[0]*M[1]-v[1]*M[0];if(Math.abs(x)<.001){n.push(u);continue}let f=Ie(d,u),A=(f[0]*M[1]-f[1]*M[0])/x;n.push(xt(u,v,A))}return n}function fh(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=t[r],a=i[r];if(!o){s.push(a);continue}let c=xt(a,dn(Ie(i[(r+n-1)%n],a)),o),l=xt(a,dn(Ie(i[(r+1)%n],a)),o);for(let h=0;h<=e;h++){let p=h/e;s.push(Se(Se(c,a,p),Se(a,l,p),p))}}return s}var kr=(i,t,e)=>{let n=-1e9,s=0,r=i.pts,o=i.nrm;for(let a=0;a<r.length;a++){let c=(t-r[a][0])*o[a][0]+(e-r[a][1])*o[a][1];c>n&&(n=c,s=a)}return i.k=s,n};function Hn(i,t){let e={pts:i,nrm:i.map((r,o)=>xi(r,i[(o+1)%i.length])),...t},n=i.map(r=>r[0]),s=i.map(r=>r[1]);return e.bb=[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)],e}var Eo=class i{constructor(t){this.c=t,this.m=new Map}add(t,e,n){let s=this.c;for(let r=Math.floor((e[0]-n)/s);r<=Math.floor((e[2]+n)/s);r++)for(let o=Math.floor((e[1]-n)/s);o<=Math.floor((e[3]+n)/s);o++){let a=r*4096+o;this.m.has(a)||this.m.set(a,[]),this.m.get(a).push(t)}}at(t,e){return this.m.get(Math.floor(t/this.c)*4096+Math.floor(e/this.c))||i.E}};Eo.E=[];var rf=["#c9a36a","#b0705a","#d8c39a","#8f9a86","#c98a63","#9a5a4a","#d9cdb8","#7d8d97","#c2a88c","#b8bfae","#d2a24f","#94625a"].map(we),ka=["#8c5140","#744435","#966350","#64483e"].map(we),Mv=[[ye.tile,we("#7a3b2a")],[ye.tile,we("#3b3a3e")],[ye.metal,we("#3e4448")],[ye.metal,we("#5f8f7c")],[ye.tile,we("#5b2f26")]],bv=["#d9dbdd","#1c1f24","#5e646c","#7a1f1c","#274a6b","#c9c4b8","#2f4a3c"].map(we);function af(){let i={polys:[],slabs:[],lamps:[],trees:[],parked:[],chunks:new Map,signs:new $e(_v),surf:new $e(sf),marks:new $e(sf),glow:[],places:[],bulbs:[],posts:wo()},t=(g,y)=>[g*gv+13*Math.sin(y*.9+g*.45)+7*Math.sin(y*1.7),y*dh+15*Math.sin(g*.72+.6)+8*Math.sin(g*1.5+y*.8)];i.node=t;let e=g=>[7,6.5,6,8.5,7,9.5,9][g],n=g=>[6.5,7.5,6,6.5,6,7.5,6,7.5,6,6.5][g],s=(g,y)=>g>=0&&g<=vi&&y>=0&&y<=Fe,r=(g,y)=>s(g,y)&&s(g+1,y)&&!(y===3&&g===0)?e(y):0,o=(g,y)=>s(g,y)&&s(g,y+1)?n(g):0;Object.assign(i,{hE:r,vE:o});let a=(g,y)=>{let T=(g+2>>1)+","+(y+2>>1);return i.chunks.has(T)||i.chunks.set(T,wo()),i.chunks.get(T)},c=g=>g.detail||(g.detail=wo());function l(){let g=$n();return g<.55?{sty:ye.plaster,col:vs(rf),bay:Zn(2.3,3),fh:3.6,floors:4+($n()*2|0),gf:4.4}:g<.78?{sty:ye.brick,col:vs(ka),bay:Zn(2.4,3.1),fh:3.4,floors:4+($n()*3|0),gf:4.2}:g<.9?{sty:ye.funkis,col:vs([we("#d8d6cf"),we("#b9bdb9"),we("#cbb892")]),bay:3.2,fh:3.2,floors:5+($n()*2|0),gf:4}:{sty:ye.glass,col:vs([we("#33414a"),we("#4a4038"),we("#2c3338")]),bay:1.5,fh:3.5,floors:6+($n()*2|0),gf:4.4}}function h(g,y,T,F,C,L,X){let D=Math.floor($n()*900)+1,j=L.gf+L.fh*L.floors,R=.1,q={...L,seed:D,base:R},G=xi(y,T),Z=es(Ie(T,y)),S=L.sty===ye.glass||L.sty===ye.funkis;kn(g,y,T,R,R+j,q);let B={sty:L.sty===ye.brick?ye.blindBrick:ye.blind,col:L.col.map(Y=>Y*.8),seed:D};X?kn(g,T,C,R,R+j,B):kn(g,T,F,R,R+j,B),X||kn(g,F,C,R,R+j,{...q,seed:D+2e3}),kn(g,C,y,R,R+j,B);let E=R+j,z=dn(Ie(T,y)),W=Se(y,T,.5),V=L.col.map(Y=>Math.min(1,Y*1.15+.04)),rt=(Y,I,ft,ht)=>Bn(g,[W[0]+G[0]*ft*.5,Y,W[1]+G[1]*ft*.5],z,[Z/2+(S?0:.06),I/2,ft/2],{col:ht,par:[0,.8,0,0]});S?rt(E+.25,.5,.06,[.12,.12,.13]):(rt(E-.2,.55,.5,V),rt(E-.65,.2,.28,V),rt(R+L.gf-.02,.22,.2,V));let it=vs(Mv),et=Zn(3.2,5);if(X){let Y=xt(W,G,-1.2),I=Math.min(2.6,Z*.34),ft=V;pn(g,Y[0],Y[1],R+L.gf+L.fh,E+2.6,I,I,14,{sty:L.sty,col:ft,par:[I*2*Math.PI/8,L.fh,9,D],v0:L.gf+L.fh}),pn(g,Y[0],Y[1],R+L.gf+L.fh-1.4,R+L.gf+L.fh,.4,I,14,{col:ft});let ht=we("#4f8f7a"),_t={sty:ye.metal,col:ht,par:[.6,.5,0,0]};pn(g,Y[0],Y[1],E+2.6,E+3,I+.3,I+.3,14,{col:ft},!0),pn(g,Y[0],Y[1],E+3,E+5,I+.15,I*.72,14,_t),pn(g,Y[0],Y[1],E+5,E+7.6,I*.72,.1,14,_t),pn(g,Y[0],Y[1],E+7.4,E+10,.06,.03,6,{col:[.4,.35,.2],par:[1,.4,0,0]});let bt=Ft(Se(W,C,.45),E+et),Ct={sty:it[0],col:it[1],up:1};qe(g,[Ft(y,E),Ft(T,E),bt],Ct),qe(g,[Ft(T,E),Ft(C,E),bt],Ct),qe(g,[Ft(C,E),Ft(y,E),bt],Ct)}else if(S){qe(g,[Ft(y,E),Ft(T,E),Ft(F,E),Ft(C,E)],{col:[.16,.16,.17],up:1,par:[0,.9,0,0]});let Y=Se(W,Se(C,F,.5),.5);Bn(g,[Y[0],E+1.2,Y[1]],z,[Z*.22,1.2,2.4],{col:[.3,.31,.32],par:[.3,.6,0,0]})}else{let Y=Ft(Se(y,C,.5),E+et),I=Ft(Se(T,F,.5),E+et),ft={sty:it[0],col:it[1],up:1},ht=xt(y,G,.35),_t=xt(T,G,.35);qe(g,[Ft(ht,E+.02),Ft(_t,E+.02),I,Y],ft),qe(g,[Ft(C,E),Ft(F,E),I,Y],ft),qe(g,[Ft(y,E),Y,Ft(C,E)],{col:B.col,sty:B.sty}),qe(g,[Ft(F,E),I,Ft(T,E)],{col:B.col,sty:B.sty});let bt=Math.floor(Z/5);for(let w=0;w<bt;w++)if($n()<.8){let b=xt(xt(y,z,(w+.5)*Z/bt),G,-1.5),Q=xt(b,z,-.75),st=xt(b,z,.75),dt=xt(b,G,-2.2),ot={sty:ye.funkis,col:V,bay:1.5,fh:1.7,floors:1,seed:D+w+4e3},Tt=xt(Q,G,.5),ut=xt(st,G,.5);kn(g,Tt,ut,E+.5,E+2.2,ot);let vt=xt(Q,G,-2),Ut=xt(st,G,-2);kn(g,ut,Ut,E+.5,E+2.2,B),kn(g,vt,Tt,E+.5,E+2.2,B);let lt=Ft(xt(b,G,.65),E+2.95),St=Ft(dt,E+2.95);qe(g,[Ft(xt(Tt,G,.1),E+2.2),lt,St,Ft(vt,E+2.2)],ft),qe(g,[Ft(xt(ut,G,.1),E+2.2),lt,St,Ft(Ut,E+2.2)],ft),qe(g,[Ft(Tt,E+2.2),Ft(ut,E+2.2),Ft(xt(b,G,.5),E+2.95)].reverse(),{col:V})}let Ct=Se(y,C,.5),wt=xt(Ct,z,Z*Zn(.2,.8));Bn(g,[wt[0],E+et+.5,wt[1]],z,[.6,1.2,.45],{sty:ye.blindBrick,col:ka[1]})}let $=c(g);if(!X&&(L.sty===ye.glass||p(D)<.62)){if($n()<.75)u(xt(W,G,.14),z,G,R+L.gf-.62,Math.min(Z*.7,5.2),.62);else{let Y=xt(xt(y,z,Z*Zn(.25,.75)),G,.75);u(Y,G,[-z[0],-z[1]],4.3,1.3,.3,!0),u(Y,[-G[0],-G[1]],z,4.3,1.3,.3,!0,i.signs.lastS)}if(i.glow.push([W[0]+G[0]*2.2,W[1]+G[1]*2.2,Z*.42,[1,.62,.32],.42]),$n()<.4){let Y=xt(y,z,.6),I=xt(T,z,-.6),ft=vs([we("#8c2f22"),we("#24463d"),we("#c8b590"),we("#26364d")]);qe($,[Ft(xt(Y,G,.1),3.6),Ft(xt(I,G,.1),3.6),Ft(xt(I,G,1.4),2.75),Ft(xt(Y,G,1.4),2.75)],{col:ft,up:1,par:[0,.95,0,0]}),qe($,[Ft(xt(Y,G,.1),3.58),Ft(xt(I,G,.1),3.58),Ft(xt(I,G,1.4),2.73),Ft(xt(Y,G,1.4),2.73)],{col:ft.map(ht=>ht*.5),up:-1,par:[0,.95,0,0]})}}if(!X&&!S&&$n()<.45){let Y=Math.max(1,Math.round(Z/L.bay)),I=Z/Y,ft=$n()*Y|0;for(let ht=1;ht<L.floors;ht++){let _t=xt(xt(y,z,(ft+.5)*I),G,.5),bt=R+L.gf+L.fh*ht+.2;Bn($,[_t[0],bt,_t[1]],z,[1.1,.09,.5],{col:V});for(let wt of[-1,1])Bn($,[_t[0]+z[0]*wt*1.05,bt+.55,_t[1]+z[1]*wt*1.05],z,[.03,.5,.48],{col:[.02,.02,.022],par:[.5,.5,0,0]});let Ct=xt(_t,G,.47);for(let wt=-4;wt<=4;wt++)Bn($,[Ct[0]+z[0]*wt*.26,bt+.52,Ct[1]+z[1]*wt*.26],z,[.018,.5,.018],{col:[.02,.02,.022],par:[.5,.5,0,0],nobot:!0});Bn($,[Ct[0],bt+1.03,Ct[1]],z,[1.1,.03,.03],{col:[.02,.02,.022],par:[.5,.5,0,0]})}}return j}let p=g=>{let y=Math.sin(g*91.17)*43758.5;return y-Math.floor(y)};function u(g,y,T,F,C,L,X,D){let j=i.signs,R=D??$n()*uh.length|0;j.lastS=R;let q=R%2*.5,G=1-(R>>1)/12,Z=G-1/12,S=[T[0],0,T[1]],B=Zn(.7,1.3),E=C/2,z=(V,rt)=>X?[g[0]+y[0]*rt*L,F-V*E,g[1]+y[1]*rt*L]:[g[0]+y[0]*V*E,F+rt*L/2,g[1]+y[1]*V*E],W=j.v({position:z(1,-1),normal:S,uv:[q,Z],aK:B});j.v({position:z(-1,-1),normal:S,uv:[q+.5,Z],aK:B}),j.v({position:z(-1,1),normal:S,uv:[q+.5,G],aK:B}),j.v({position:z(1,1),normal:S,uv:[q,G],aK:B}),j.quad(W,W+1,W+2,W+3)}let d=(g,y)=>y===Fe-1&&g>=4&&g<=6?"barcode":g===2&&y===Fe-1?"radhus":g===0&&(y===2||y===3)?"palace":g===5&&y===1||g===7&&y===3||g===3&&y===3?"park":"block",v=[];for(let g=-1;g<Fe;g++)for(let y=-1;y<=vi;y++){let T=[t(y,g),t(y+1,g),t(y+1,g+1),t(y,g+1)];y===-1&&(T[0]=[T[1][0]-62,T[1][1]],T[3]=[T[2][0]-62,T[2][1]]),y===vi&&(T[1]=[T[0][0]+62,T[0][1]],T[2]=[T[3][0]+62,T[3][1]]),g===-1&&(T[0]=[T[3][0],T[3][1]-62],T[1]=[T[2][0],T[2][1]-62]),g===-1&&y===-1&&(T[2]=xt(T[2],[-9,-9])),g===-1&&y===vi&&(T[3]=xt(T[3],[9,-9]));let F=[r(y,g),o(y+1,g),r(y,g+1),o(y,g)];v.push({i:y,j:g,q:T,w:F,k:s(y,g)&&s(y+1,g+1)?d(y,g):"block"})}for(let g of v){let{i:y,j:T,w:F}=g,C=a(y,T),L=So(g.q,F),X=Z=>F[(Z+3)%4]>0&&F[Z]>0,D=fh(L,[0,1,2,3].map(Z=>X(Z)?6.5:0),6);g.slab=L;let j=g.k==="park"||g.k==="palace"?je.grass:je.paving,R=fh(So(L,F.map(Z=>Z?.32:0)),[0,1,2,3].map(Z=>X(Z)?6.25:0),6),q=[0,1].map(Z=>L.reduce((S,B)=>S+B[Z],0)/4);if(j===je.grass){let Z=fh(So(L,F.map(S=>S?3.6:0)),[0,1,2,3].map(S=>X(S)?6:0),6);for(let S=0;S<R.length;S++){let B=(S+1)%R.length;oi(i.surf,[Ft(R[S],.13),Ft(R[B],.13),Ft(Z[B],.13),Ft(Z[S],.13)],je.paving)}oi(i.surf,Z.map(S=>Ft(S,.13)),je.grass)}else oi(i.surf,R.map(Z=>Ft(Z,.13)),j);for(let Z=0;Z<D.length;Z++){let S=(Z+1)%D.length,B=D[Z],E=D[S];oi(i.surf,[Ft(B,.13),Ft(E,.13),Ft(R[S],.13),Ft(R[Z],.13)],je.kerb);let z=xi(B,E),W=i.surf.n;for(let[V,rt]of[[E,0],[B,0],[B,.13],[E,.13]])i.surf.v({position:Ft(V,rt),normal:[z[0],0,z[1]],aTyp:je.kerb,aCol:[1,1,1]});i.surf.quad(W,W+1,W+2,W+3)}i.slabs.push(Hn(D));let G=So(L,F.map(Z=>Z?nf:0));if(g.inn=G,g.ctr=q,g.k==="block"){let Z=[0,1,2,3].map(z=>X(z)?Zn(9,11):0),S=12.5,B=So(G,F.map(z=>z?S:0)),E=[];for(let z=0;z<4;z++){let W=G[z],V=G[(z+1)%4],rt=dn(Ie(V,W)),it=xt(W,rt,Z[z]),et=xt(V,rt,-Z[(z+1)%4]);if(Z[z]){let ht=dn(Ie(G[(z+3)%4],W)),_t=xt(W,ht,Z[z]),bt=l();bt.sty!==ye.brick&&(bt={sty:ye.plaster,col:vs(rf),bay:2.5,fh:3.6,floors:5,gf:4.4}),h(C,_t,it,it,B[z],bt,!0),E.push(_t)}if(E.push(it),Z[(z+1)%4]===0&&E.push(et),!F[z])continue;let $=B[z],H=B[(z+1)%4],Y=es(Ie(et,it)),I=Math.max(1,Math.round(Y/Zn(14,19))),ft=[0];for(let ht=1;ht<I;ht++)ft.push((ht+Zn(-.18,.18))/I);ft.push(1);for(let ht=0;ht<I;ht++)h(C,Se(it,et,ft[ht]),Se(it,et,ft[ht+1]),Se($,H,ft[ht+1]),Se($,H,ft[ht]),l())}i.polys.push(Hn(E.filter((z,W)=>es(Ie(z,E[(W+1)%E.length]))>.05),{top:26,solid:!0}))}if(g.k==="barcode"){let[Z,S,B,E]=G,z=3;for(let W=0;W<z;W++){let V=(W+.04)/z,rt=(W+.72+.1*p(y*3+W))/z,it=[52,66,44,72,58,40,63,49,69][((y-4)*3+W)%9],et=[Se(Z,S,V),Se(Z,S,rt),Se(E,B,rt),Se(E,B,V)],$=vs([we("#e6e4df"),we("#1d1e21"),we("#6b4030"),we("#d4d2cc"),we("#3b4a55")]),H={sty:W%3===1?ye.glass:ye.barcode,col:$,bay:1.35,fh:3.7,floors:it/3.7|0,seed:5e3+y*10+W,base:.1};for(let ht=0;ht<4;ht++)kn(C,et[ht],et[(ht+1)%4],.1,it,H);qe(C,et.map(ht=>Ft(ht,it)),{col:[.2,.2,.2],up:1,par:[0,.9,0,0]});let Y=Se(Se(et[0],et[1],.5),Se(et[2],et[3],.5),.5);Bn(C,[Y[0],it+1.6,Y[1]],dn(Ie(et[1],et[0])),[5,1.6,9],{col:[.25,.26,.28],par:[.4,.5,0,0]}),i.polys.push(Hn(et,{top:it,solid:!0}));let I=xi(et[2],et[3]),ft=Se(et[2],et[3],.5);i.glow.push([ft[0]+I[0]*3,ft[1]+I[1]*3,9,[1,.75,.5],.5])}}if(g.k==="radhus"){let Z=dn(Ie(G[1],G[0])),S=[-Z[1],Z[0]],B=xt(q,S,-8),E=(V,rt,it,et,$,H,Y)=>{let I=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ft,ht])=>xt(xt(B,Z,V+ft*it),S,rt+ht*et));for(let ft=0;ft<4;ft++)kn(C,I[ft],I[(ft+1)%4],.1,$,{sty:H,col:ka[0],bay:Y,fh:4,floors:$/4|0,seed:7e3+V,base:.1});return qe(C,I.map(ft=>Ft(ft,$)),{col:[.18,.1,.08],up:1}),i.polys.push(Hn(I,{top:$,solid:!0})),I};E(0,6,15,12,21,ye.brick,3),E(-22,-4,8.5,13,58,ye.brick,4.2),E(22,-4,8.5,13,62,ye.brick,4.2);let z=xt(xt(B,Z,22),S,9.2);pn(C,0,0,0,0,0,0,3,{col:[0,0,0]});let W=Array.from({length:28},(V,rt)=>{let it=rt/28*6.283;return[z[0]+Z[0]*Math.cos(it)*4.6,50+Math.sin(it)*4.6,z[1]+Z[1]*Math.cos(it)*4.6]});qe(C,W,{col:we("#ffd9a0"),sty:ye.emi,par:[.55,0,0,0]});for(let[V,rt,it]of[[1,3.8,.16],[2.5,2.6,.22]]){let et=[Math.cos(V),Math.sin(V)],$=[-et[1],et[0]],H=xt(z,S,.06),Y=(I,ft)=>[H[0]+Z[0]*(et[0]*ft+$[0]*I),50+et[1]*ft+$[1]*I,H[1]+Z[1]*(et[0]*ft+$[0]*I)];qe(C,[Y(-it,-.5),Y(it,-.5),Y(it,rt),Y(-it,rt)],{col:[.01,.01,.01]})}i.places.push(["R\xE5dhuset",B[0],B[1],48]);for(let V of[-1,1])for(let rt=0;rt<2;rt++)i.trees.push([...xt(xt(q,Z,V*(30-rt*12)),S,27),1])}if(g.k==="park"){let Z=dn(Ie(G[1],G[0])),S=[-Z[1],Z[0]],B=y===5;for(let[E,z]of[[Z,S],[S,Z]]){let W=xt(q,E,-60),V=xt(q,E,60);wv(i,G,W,V,z,2.4)}for(let E=0;E<26;E++){let z=xt(xt(q,Z,Zn(-36,36)),S,Zn(-29,29)),W=Ie(z,q),V=Math.abs(W[0]*Z[0]+W[1]*Z[1]),rt=Math.abs(W[0]*S[0]+W[1]*S[1]);V>5&&rt>5&&i.trees.every(it=>Math.hypot(it[0]-z[0],it[1]-z[1])>6)&&i.trees.push([...z,Zn(.85,1.35)])}if(pn(C,q[0],q[1],.13,.9,3.4,3.2,24,{col:[.36,.35,.34]},!0),pn(C,q[0],q[1],.9,1.7,2.1,1.9,24,{col:[.36,.35,.34]},!0),B)for(let E=0;E<9;E++)pn(C,q[0],q[1],1.7+E*1.3,3+E*1.3,1.05-E*.05+E%2*.12,1.05-E*.05,10,{col:[.42,.41,.4]},E===8);else pn(C,q[0],q[1],1.7,4.6,.7,.5,12,{col:[.3,.3,.3]},!0),pn(C,q[0],q[1],4.6,6.6,.45,.25,10,{col:we("#4f8f7a"),par:[.7,.5,0,0]},!0);i.polys.push(Hn(Array.from({length:10},(E,z)=>[q[0]+Math.cos(z*.6283)*3.4,q[1]+Math.sin(z*.6283)*3.4]),{top:14})),i.places.push([B?"Vigelandsparken":y===3?"Studenterlunden":"Sofienbergparken",q[0],q[1],34])}}{let g=t(0,3),y=t(1,3),T=dn(Ie(y,g)),F=[-T[1],T[0]],C=xt(g,T,41),L=a(0,3),X=we("#e3c98d"),D=(R,q,G,Z,S,B={})=>{let E=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([et,$])=>xt(xt(C,T,R+et*G),F,q+$*Z));for(let et=0;et<4;et++)kn(L,E[et],E[(et+1)%4],.1,S,{sty:ye.palace,col:X,bay:3,fh:4.6,floors:3,seed:8001,base:.1,...B});let z=2.4,W=E.map(et=>Ft(et,S)),V=Ft(xt(xt(C,T,R),F,q-Z+G),S+z),rt=Ft(xt(xt(C,T,R),F,q+Z-G),S+z),it={sty:ye.metal,col:we("#50565a"),up:1};qe(L,[W[0],W[1],V],it),qe(L,[W[1],W[2],rt,V],it),qe(L,[W[2],W[3],rt],it),qe(L,[W[3],W[0],V,rt],it);for(let et=0;et<4;et++){let $=E[et],H=E[(et+1)%4],Y=dn(Ie(H,$)),I=Se($,H,.5),ft=xi($,H);Bn(L,[I[0]+ft[0]*.3,S-.2,I[1]+ft[1]*.3],Y,[es(Ie(H,$))/2+.5,.4,.4],{col:[.75,.7,.6]})}i.polys.push(Hn(E,{top:S+2,solid:!0}))};D(-8,0,8,42,15),D(-16,-34,14,8,15),D(-16,34,14,8,15);for(let R=-3;R<=3;R++){let q=xt(xt(C,T,5),F,R*3);pn(L,q[0],q[1],5,14,.55,.48,12,{col:[.78,.74,.66]})}{let R=xt(C,T,2.8);Bn(L,[R[0],2.6,R[1]],T,[3,2.5,11],{col:[.72,.68,.58]}),Bn(L,[R[0],14.6,R[1]],T,[3,.7,11],{col:[.78,.74,.66]});let q=xt(C,T,5.8),G=[xt(q,F,-11),xt(q,F,11)];qe(L,[Ft(G[0],15.3),Ft(G[1],15.3),Ft(q,18.6)].reverse(),{col:[.78,.74,.66]}),qe(L,[Ft(G[0],15.3),Ft(q,18.6),Ft(C,18.6),Ft(xt(C,F,-11),15.3)],{sty:ye.metal,col:we("#50565a"),up:1}),qe(L,[Ft(G[1],15.3),Ft(q,18.6),Ft(C,18.6),Ft(xt(C,F,11),15.3)],{sty:ye.metal,col:we("#50565a"),up:1}),i.polys.push(Hn([[-1,-1],[1,-1],[1,1],[-1,1]].map(([Z,S])=>xt(xt(C,T,3+Z*3),F,S*11)),{top:19,solid:!0}))}oi(i.marks,[xt(xt(C,T,6),F,-24),xt(xt(C,T,46),F,-9),xt(xt(C,T,46),F,9),xt(xt(C,T,6),F,24)].map(R=>Ft(R,.16)),je.cobble,[1.25,1.1,.92]);let j=xt(C,T,27);pn(L,j[0],j[1],.13,3.6,1.8,1.4,4,{col:[.34,.33,.32]},!0),pn(L,j[0],j[1],3.6,5.6,.55,.7,8,{col:we("#4f8f7a"),par:[.7,.5,0,0]},!0),i.polys.push(Hn(Array.from({length:8},(R,q)=>[j[0]+Math.cos(q*.785)*1.8,j[1]+Math.sin(q*.785)*1.8]),{top:6}));for(let R=0;R<90;R++){let q=Zn(-32,44),G=Zn(-72,72);if(q>2&&Math.abs(G)<28||Math.abs(G)<48&&q<6)continue;let Z=xt(xt(C,T,q),F,G);Sv(v,Z,5)&&i.trees.every(S=>Math.hypot(S[0]-Z[0],S[1]-Z[1])>6.5)&&i.trees.push([...Z,Zn(.9,1.5)])}for(let R of[-36,-24,-13,13,24,36]){let q=xt(xt(C,T,9),F,R);i.glow.push([q[0],q[1],13,[1,.78,.5],.85])}for(let R of[-1,1])for(let q of[16,34])of(i,xt(xt(C,T,q),F,R*15),[-F[0]*R,-F[1]*R]);i.places.push(["Slottet",xt(C,T,16)[0],xt(C,T,16)[1],46])}let M=[];for(let g=0;g<=vi;g++){let y=t(g,Fe),T=t(Math.max(0,g-1),Fe),F=t(Math.min(vi,g+1),Fe),C=xi(F,T);M.push([xt(y,C,e(Fe)),xt(y,C,e(Fe)+27)])}{let g=M[0],y=M[vi];M.unshift([[g[0][0]-60,g[0][1]],[g[1][0]-60,g[1][1]]]),M.push([[y[0][0]+60,y[0][1]],[y[1][0]+60,y[1][1]]])}i.coast=M;for(let g=0;g<M.length-1;g++){let[y,T]=M[g],[F,C]=M[g+1],L=dn(Ie(T,y)),X=dn(Ie(C,F)),D=6;for(let q=0;q<D;q++){let G=q/D,Z=(q+1)/D,S=Se(y,T,G),B=Se(F,C,G),E=Se(F,C,Z),z=Se(y,T,Z);oi(i.surf,[Ft(S,.13),Ft(B,.13),Ft(E,.13),Ft(z,.13)],q===0||q===D-1?je.kerb:je.paving)}for(let[q,G,Z,S,B]of[[y,F,0,.13,je.kerb],[C,T,-5,.13,je.quay]]){let E=xi(q,G),z=i.surf.n,W=B===je.kerb?[G,q]:[G,q],V=(B===je.kerb,E);for(let[rt,it]of[[W[0],Z],[W[1],Z],[W[1],S],[W[0],S]])i.surf.v({position:Ft(rt,it),normal:[V[0],0,V[1]],aTyp:B,aCol:[1,1,1]});i.surf.quad(z,z+1,z+2,z+3)}oi(i.surf,[Ft(T,-2.7),Ft(C,-2.7),Ft(xt(C,X,60),-9),Ft(xt(T,L,60),-9)],je.seabed),i.slabs.push(Hn([y,F,C,T]));let j=es(Ie(C,T)),R=Math.floor(j/9);for(let q=0;q<R;q++){let G=xt(Se(T,C,(q+.5)/R),L,-.7);pn(i.posts,G[0],G[1],.13,.62,.16,.2,8,{col:[.03,.03,.032],par:[.6,.5,0,0]},!0)}}i.land=(g,y)=>{for(let T=0;T<M.length-1;T++){let F=M[T][1],C=M[T+1][1];if(g>=F[0]&&g<=C[0])return y<F[1]+(C[1]-F[1])*(g-F[0])/(C[0]-F[0])}return y<M[0][1][1]},i.minX=t(0,3)[0]-60,i.maxX=t(vi,3)[0]+60;for(let g of[0,1]){let y=t(g?vi:0,Fe),T=t(g?vi:0,Fe-1),F=y[0]+(g?15:-60),C=a(g?vi:-1,Fe),L=[[F,y[1]-12],[F+45,y[1]-12],[F+45,y[1]+33],[F,y[1]+33]];for(let X=0;X<4;X++)kn(C,L[X],L[(X+1)%4],.1,16,{sty:ye.brick,col:ka[2],bay:3.4,fh:4,floors:4,seed:9e3+g,base:.1});qe(C,L.map(X=>Ft(X,16)),{col:[.2,.18,.17],up:1}),i.polys.push(Hn(L,{top:16,solid:!0}))}i.patches=[];{let g=M[6][1],y=M[7][1],T=dn(Ie(y,g)),F=[-T[1],T[0]],C=xt(Se(g,y,.5),F,-1.5),L=a(5,Fe),X=(S,B)=>xt(xt(C,T,S),F,B),D=(S,B,E)=>Ft(X(S,B),E),j=we("#ece9e2");i.opera={o:C,u:T,v:F};let R=(S,B,E,z,W,V,rt=6)=>{i.patches.push({x0:S,x1:B,z0:E,z1:z,h0:W,k:(V-W)/(z-E)});let it=Math.max(2,Math.round((B-S)/8));for(let et=0;et<rt;et++)for(let $=0;$<it;$++){let H=et/rt,Y=(et+1)/rt,I=S+(B-S)*$/it,ft=S+(B-S)*($+1)/it,ht=bt=>W+(V-W)*bt,_t=bt=>E+(z-E)*bt;oi(i.surf,[D(I,_t(H),ht(H)),D(ft,_t(H),ht(H)),D(ft,_t(Y),ht(Y)),D(I,_t(Y),ht(Y))],je.marble)}},q=9.13;R(-20,20,0,20,.14,.14,3),R(-46,-20,0,46,.14,q),R(20,46,0,46,.14,q),R(-46,46,46,62,q,q,2),R(-20,20,20,46,q+.02,q+.02,3),R(-46,46,62,110,q,-4,8);let G=(S,B)=>{let E=[D(S,0,-5),D(S,110,-5),D(S,62,q),D(S,46,q),D(S,0,.14)],z=[T[0]*B,0,T[1]*B],W=i.surf.n;for(let V of B<0?E:[...E].reverse())i.surf.v({position:V,normal:z,aTyp:je.marble,aCol:[.9,.9,.9]});for(let V=1;V<4;V++)i.surf.tri(W,W+V,W+V+1)};G(-46,-1),G(46,1);for(let S of[-1,1]){let B=X(20*S,20),E=X(20*S,46);S<0?kn(L,B,E,.1,q,{sty:ye.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1}):kn(L,E,B,.1,q,{sty:ye.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1})}kn(L,X(-20,20),X(20,20),.1,q-.9,{sty:ye.glass,col:[.45,.46,.46],bay:1.7,fh:8.4,floors:1,seed:8600,base:.1});{let S=X(0,19.2);Bn(L,[S[0],q-.42,S[1]],T,[20,.45,1.4],{col:j,par:[0,.35,0,0]})}let Z=[[-15,30],[15,30],[15,58],[-15,58]].map(S=>X(...S));for(let S=0;S<4;S++)kn(L,Z[S],Z[(S+1)%4],q,q+12,{sty:ye.metal,col:we("#c9cbcc"),seed:1});qe(L,Z.map(S=>Ft(S,q+12)),{col:j,up:1}),i.polys.push(Hn(Z,{top:q+12,bot:q-1,solid:!0}));{let S=X(0,12);i.glow.push([S[0],S[1],16,[1,.7,.4],.9]),i.places.push(["Operahuset",X(0,30)[0],X(0,30)[1],52])}{let S=M[8][1],B=M[9][1],E=dn(Ie(B,S)),z=[-E[1],E[0]],W=xt(Se(S,B,.42),z,-13),V=44,rt=a(8,Fe),it=[[-13,-8],[13,-8],[13,8],[-13,8]].map(([H,Y])=>xt(xt(W,E,H),z,Y));for(let H=0;H<4;H++)kn(rt,it[H],it[(H+1)%4],.1,V,{sty:ye.barcode,col:we("#a9b3b5"),bay:2.2,fh:1.6,floors:27,seed:8700,base:.1});let et=it.map(H=>xt(H,E,5)),$={sty:ye.glass,col:we("#8b989c"),par:[2.2,1.6,9,8701]};for(let H=0;H<4;H++){let Y=(H+1)%4;qe(rt,[Ft(it[Y],V),Ft(it[H],V),Ft(et[H],V+16),Ft(et[Y],V+16)],$)}qe(rt,et.map(H=>Ft(H,V+16)),{col:[.3,.3,.3],up:1}),i.polys.push(Hn(it,{top:V,solid:!0})),i.places.push(["MUNCH",W[0],W[1],34])}i.places.push(["Barcode",t(5,Fe-1)[0],t(5,Fe-1)[1]+42,60])}let x=40;{let g=i.minX-x,y=i.maxX+x,T=t(4,0)[1]-110,F=24;for(let C=g;C<y;C+=F)for(let L=T;L<Fe*dh+60;L+=F){let X=[[C,L],[C+F,L],[C+F,L+F],[C,L+F]];if(X.every(j=>!i.land(j[0],j[1]+14)))continue;let D=X.map(j=>{let R=j[1];for(let q=0;q<M.length-1;q++){let G=M[q][0],Z=M[q+1][0];j[0]>=G[0]&&j[0]<=Z[0]&&(R=Math.min(R,G[1]+(Z[1]-G[1])*(j[0]-G[0])/(Z[0]-G[0])+4))}return[j[0],R]});oi(i.surf,[D[0],D[1],D[2],D[3]].map(j=>Ft(j,0)),je.asphalt)}}let f=(g,y,T,F,C,L)=>{let X=xi(g,y);oi(i.marks,[xt(g,X,T),xt(y,X,T),xt(y,X,-T),xt(g,X,-T)].map(D=>Ft(D,F)),C,L)},A=new Set,_=(g,y)=>[g,y].sort().join("|"),m=[];for(let g=1;g<8;g++)m.push([g,1]);for(let g=1;g<4;g++)m.push([8,g]);for(let g=8;g>1;g--)m.push([g,4]);for(let g=4;g>1;g--)m.push([1,g]);m.forEach((g,y)=>A.add(_(g+"",m[(y+1)%m.length]+"")));let N=i.edges=[];for(let g=0;g<=Fe;g++)for(let y=0;y<=vi;y++)y<vi&&r(y,g)&&N.push({a:[y,g],b:[y+1,g],w:r(y,g),row:g,name:vv[g]}),g<Fe&&N.push({a:[y,g],b:[y,g+1],w:o(y,g),col:y,name:xv[y]});for(let g of N){let y=t(...g.a),T=t(...g.b),F=es(Ie(T,y)),C=dn(Ie(T,y)),L=xi(y,T);g.A=y,g.B=T,g.t=C,g.L=F;let X=(g.row!==void 0?n(g.a[0]):e(g.a[1]))+7,D=(g.row!==void 0?n(g.b[0]):e(g.b[1]))+7;g.c0=X,g.c1=D;let j=A.has(_(g.a+"",g.b+""));if(g.row===3){let G=X-4.5,Z=D-4.5,S=6;for(let B=0;B<S;B++)f(xt(y,C,G+(F-G-Z)*B/S),xt(y,C,G+(F-G-Z)*(B+1)/S),g.w-.02,.012,je.cobble)}else{for(let G=X+2;G<F-D-2;G+=7.5)j||f(xt(y,C,G),xt(y,C,Math.min(G+3.4,F-D)),.07,.014,je.mark);if(g.row===Fe||g.row===Fe-1)for(let G of[-1,1])f(xt(xt(y,C,X),L,G*(g.w-.45)),xt(xt(T,C,-D),L,G*(g.w-.45)),.06,.014,je.mark)}for(let[G,Z,S]of[[y,1,X],[T,-1,D]]){let B=xt(G,C,Z*(S-2.2)),E=Math.floor(g.w*2/1);if((g.a[0]*7+g.a[1]*3+(Z>0?1:2))%3&&g.row!==3)for(let W=0;W<E;W++){let V=xt(B,L,(W+.5)/E*2*g.w-g.w);f(xt(V,C,-1.5),xt(V,C,1.5),.25,.016,je.mark)}let z=xt(G,C,Z*(S+.1));oi(i.marks,[xt(xt(z,L,Z*.1),C,-.2),xt(xt(z,L,Z*(g.w-.3)),C,-.2),xt(xt(z,L,Z*(g.w-.3)),C,.2),xt(xt(z,L,Z*.1),C,.2)].map(W=>Ft(W,.015)),je.mark)}let R=Math.max(2,Math.round(F/27));for(let G=0;G<R;G++){let Z=xt(y,C,(G+.5)*F/R);if(g.row===Fe||g.row===Fe-1||g.row===3)for(let B of[-1,1]){let E=xt(Z,L,B*(g.w+.7));of(i,E,[-L[0]*B,-L[1]*B])}else i.lamps.push([Z[0],7.4,Z[1],1]),i.bulbs.push([Z[0],7.35,Z[1],1]),Bn(i.posts,[Z[0],7.62,Z[1]],L,[.34,.14,.34],{col:[.03,.03,.03]}),Bn(i.posts,[Z[0],8,Z[1]],L,[g.w+nf,.014,.014],{col:[.02,.02,.02]})}if(!j&&g.row!==3&&g.row!==Fe){for(let G of[-1,1])for(let Z=X+5;Z<F-D-5;Z+=5.7)if($n()<.42){let S=xt(xt(y,C,Z),L,G*(g.w-1.15)),B=Math.atan2(C[0],C[1])+(G<0?0:Math.PI);i.parked.push([S[0],S[1],B,vs(bv),$n()])}}if(g.row===3||g.row===Fe||g.col===1||g.col===5)for(let G of[-1,1])for(let Z=X+7;Z<F-D-4;Z+=13.5)g.row,i.trees.push([...xt(xt(y,C,Z),L,G*(g.w+1.25)),Zn(.7,.95)])}{let g=m.map(L=>t(...L)),y=g.length,T=[];for(let L=0;L<y;L++){let X=g[(L+y-1)%y],D=g[L],j=g[(L+1)%y],R=dn(Ie(X,D)),q=dn(Ie(j,D)),G=R[0]*q[0]+R[1]*q[1]<-.7,Z=G?18:17,S=xt(D,R,Z),B=xt(D,q,Z);for(let E=0;E<=10;E++){let z=E/10;T.push(Se(Se(S,D,z),Se(D,B,z),z))}}let F=[];for(let L=0;L<T.length;L++){let X=T[L],D=T[(L+1)%T.length],j=Math.max(1,Math.round(es(Ie(D,X))/8));for(let R=0;R<j;R++)F.push(Se(X,D,R/j))}i.tram=F;let C=F.map((L,X)=>{let D=F[(X+F.length-1)%F.length],j=F[(X+1)%F.length];return xi(D,j)});i.tramN=C;for(let L of[-1.75,1.75])for(let X of[-.72,.72])for(let D=0;D<F.length;D++){let j=(D+1)%F.length,R=xt(F[D],C[D],L+X),q=xt(F[j],C[j],L+X),G=.045;oi(i.marks,[xt(R,C[D],G),xt(q,C[j],G),xt(q,C[j],-G),xt(R,C[D],-G)].map(Z=>Ft(Z,.017)),je.rail),oi(i.marks,[xt(R,C[D],.11),xt(q,C[j],.11),xt(q,C[j],G),xt(R,C[D],G)].map(Z=>Ft(Z,.013)),je.asphalt,[.35,.35,.35])}for(let L of[-1.75,1.75])for(let X=0;X<F.length;X++){let D=(X+1)%F.length,j=xt(F[X],C[X],L),R=xt(F[D],C[D],L),q=Se(j,R,.5),G=dn(Ie(R,j));Bn(i.posts,[q[0],5.9,q[1]],G,[es(Ie(R,j))/2,.012,.012],{col:[.02,.02,.02]})}}i.lamps.push(...[-1,1].flatMap(g=>[8,30,52].map(y=>{let{o:T,u:F,v:C}=i.opera,L=xt(xt(T,F,g*45),C,y);return[L[0],.8+y*.17,L[1],.35]})));let P=new Eo(16),U=new Eo(16);for(let g of i.trees)i.polys.push(Hn(Array.from({length:6},(y,T)=>[g[0]+Math.cos(T*1.047)*.22,g[1]+Math.sin(T*1.047)*.22]),{top:6}));for(let g of i.parked){let y=[Math.sin(g[2]),Math.cos(g[2])],T=[y[1],-y[0]],F=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([L,X])=>xt(xt([g[0],g[1]],y,X*2.15),T,L*.88)),C=(F[1][0]-F[0][0])*(F[2][1]-F[0][1])-(F[1][1]-F[0][1])*(F[2][0]-F[0][0]);i.polys.push(Hn(C>0?F:F.reverse(),{top:1.4}))}for(let g of i.polys)P.add(g,g.bb,1.5);for(let g of i.slabs)U.add(g,g.bb,.5);let k=i.world={grip:1,dyn:[],patch(g,y,T){let{o:F,u:C,v:L}=i.opera,X=g-F[0],D=y-F[1],j=X*C[0]+D*C[1],R=X*L[0]+D*L[1];if(j<-46||j>46||R<0||R>110)return null;let q=null,G=-99,Z=null,S=99;for(let B of i.patches)if(j>=B.x0&&j<=B.x1&&R>=B.z0&&R<=B.z1){let E=B.h0+B.k*(R-B.z0);E<=T+.55?E>G&&(G=E,q=B):E<S&&(S=E,Z=B)}return k.ph=q?G:S,q||Z},height(g,y,T=0){if(k.patch(g,y,T))return k.ph;for(let F of U.at(g,y)){let C=kr(F,g,y);if(C<0)return .13*ph(-C/.22,0,1)}return i.land(g,y)?0:-4},gradient(g,y,T){let F=k.patch(g,y,T);if(!F||!F.k)return[0,0];let C=i.opera.v;return[F.k*C[0],F.k*C[1]]},wallNormal(g,y,T,F,C){let L=0,X=0;for(let j=0;j<16;j++){let R=j*.3927,q=Math.cos(R),G=Math.sin(R);k.height(g+q*.9,y+G*.9,T)-T<.55&&(L+=q,X+=G)}let D=Math.hypot(L,X);if(D<.1){let j=Math.hypot(F,C)||1;return[-F/j,-C/j]}return[L/D,X/D]},car(g,y){let T=null,F=C=>{if(C.top>1.5||C.solid)return;let L=kr(C,g,y);L<1.15&&(!T||L<T.d)&&(T={d:L})};for(let C of P.at(g,y))F(C);for(let C of k.dyn)Math.abs(C.cx-g)<6&&Math.abs(C.cz-y)<6&&F(C);return T},collide(g,y,T,F,C){let L=null,X=(D,j,R)=>{if(C&&!D.solid&&D.top<=1.5||F>D.top-.3||D.bot!==void 0&&F<D.bot)return;let q=kr(D,g,y);q<T&&(!L||T-q>L.depth)&&(L={nx:D.nrm[D.k][0],nz:D.nrm[D.k][1],depth:T-q,vx:j,vz:R,p:D})};for(let D of P.at(g,y))X(D,0,0);for(let D of k.dyn)Math.abs(D.cx-g)<20&&Math.abs(D.cz-y)<20&&X(D,D.vx,D.vz);return L},solid(g,y,T,F){for(let C of P.at(g,y))if(C.solid&&F<C.top&&!(C.bot!==void 0&&F<C.bot)&&kr(C,g,y)<T)return!0;return!1}};return i.street=(g,y)=>{let T=null,F=14;for(let C of N){let L=g-C.A[0],X=y-C.A[1],D=L*C.t[0]+X*C.t[1];if(D<-4||D>C.L+4)continue;let j=Math.abs(L*C.t[1]-X*C.t[0]);j<F&&(F=j,T=C)}return T&&T.name},i.cells=v,i.mkPoly=Hn,i.H=P,Ev(i,v),i}function Sv(i,t,e){return i.some(n=>n.k==="palace"&&kr(Hn(n.inn),t[0],t[1])<-e*.3)}function wv(i,t,e,n,s,r){let o=Hn(t),a=0,c=1,l=Ie(n,e);for(let u=0;u<4;u++){let d=o.nrm[u],v=o.pts[u],M=l[0]*d[0]+l[1]*d[1],x=(v[0]-e[0])*d[0]+(v[1]-e[1])*d[1];if(Math.abs(M)<1e-6)continue;let f=x/M;M>0?c=Math.min(c,f):a=Math.max(a,f)}let h=xt(e,l,a),p=xt(e,l,c);oi(i.marks,[xt(h,s,r),xt(p,s,r),xt(p,s,-r),xt(h,s,-r)].map(u=>Ft(u,.15)),je.paving)}function of(i,t,e){let n=i.posts,s={col:[.025,.027,.03],par:[.7,.45,0,0]};pn(n,t[0],t[1],.1,.8,.11,.09,8,s),pn(n,t[0],t[1],.8,7.2,.07,.05,8,s);let r=xt(t,e,1.7),o=xt(t,e,.85);Bn(n,[o[0],7.2,o[1]],e,[.9,.035,.035],s),Bn(n,[r[0],7.2,r[1]],e,[.36,.06,.15],s),i.lamps.push([r[0],7.1,r[1],.8]),i.bulbs.push([r[0],7.12,r[1],.8])}function Ev(i,t){let e=i.minX-30,n=i.maxX+30,s=i.node(4,0)[1]-95,r=Fe*dh+175,o=1024,a=768,c=(n-e)/o,l=(r-s)/a,h=new Float32Array(o*a*3),p=(N,P,U,k)=>{let g=Math.max(0,(N-U-e)/c|0),y=Math.min(o-1,(N+U-e)/c|0),T=Math.max(0,(P-U-s)/l|0),F=Math.min(a-1,(P+U-s)/l|0);for(let C=T;C<=F;C++)for(let L=g;L<=y;L++){let X=Math.hypot(e+(L+.5)*c-N,s+(C+.5)*l-P);X<U&&k((C*o+L)*3,X)}},u=[1,.66,.34];for(let[N,P,U,k]of i.lamps)p(N,U,24,(g,y)=>{let T=Math.max(P,3),F=k*1.1*T*T*T/Math.pow(y*y+T*T,1.5)*(1-(y/24)**2);for(let C=0;C<3;C++)h[g+C]+=F*u[C]});for(let[N,P,U,k,g]of i.glow)p(N,P,U+3,(y,T)=>{let F=g*(1-T/(U+3))**1.6;for(let C=0;C<3;C++)h[y+C]+=F*k[C]});let d=4,v=o/d,M=a/d,x=new Float32Array(v*M),f=new Float32Array(v*M);for(let N of i.polys)if(N.top>8){let P=Math.max(0,(N.bb[0]-e)/c/d|0),U=Math.min(v-1,(N.bb[2]-e)/c/d|0),k=Math.max(0,(N.bb[1]-s)/l/d|0),g=Math.min(M-1,(N.bb[3]-s)/l/d|0);for(let y=k;y<=g;y++)for(let T=P;T<=U;T++)kr(N,e+(T+.5)*c*d,s+(y+.5)*l*d)<0&&(x[y*v+T]=Math.max(x[y*v+T],N.top))}for(let N of i.trees){let P=(N[0]-e)/c/d|0,U=(N[1]-s)/l/d|0;P>=0&&U>=0&&P<v&&U<M&&(x[U*v+P]=Math.max(x[U*v+P],4.5))}for(let N=0;N<M;N++)for(let P=0;P<v;P++){if(x[N*v+P]>8){f[N*v+P]=-1;continue}let U=0;for(let k=0;k<12;k++){let g=Math.cos(k*.5236),y=Math.sin(k*.5236),T=0;for(let F=1;F<13;F++){let C=P+g*F|0,L=N+y*F|0;if(C<0||L<0||C>=v||L>=M)break;T=Math.max(T,x[L*v+C]/(F*c*d))}U+=1/(1+T*T)}f[N*v+P]=U/12}for(let N=0;N<5;N++){let P=f.slice();for(let U=1;U<M-1;U++)for(let k=1;k<v-1;k++)if(P[U*v+k]<0){let g=0,y=0;for(let T=-1;T<=1;T++)for(let F=-1;F<=1;F++){let C=P[(U+T)*v+k+F];C>=0&&(g+=C,y++)}y&&(f[U*v+k]=g/y)}}let A=new Uint16Array(o*a*4),_=Gu.toHalfFloat;for(let N=0;N<a;N++)for(let P=0;P<o;P++){let U=N*o+P,k=ph((P+.5)/d-.5,0,v-1.001),g=ph((N+.5)/d-.5,0,M-1.001),y=k|0,T=g|0,F=k-y,C=g-T,L=(X,D)=>Math.max(.3,f[Math.min(M-1,D)*v+Math.min(v-1,X)]);for(let X=0;X<3;X++)A[U*4+X]=_(Math.min(6,h[U*3+X]));A[U*4+3]=_((L(y,T)*(1-F)+L(y+1,T)*F)*(1-C)+(L(y,T+1)*(1-F)+L(y+1,T+1)*F)*C)}let m=new Ys(A,o,a,fi,Hi);m.minFilter=m.magFilter=vn,m.needsUpdate=!0,i.map=m,i.mapRect=new ke(e,s,1/(n-e),1/(r-s))}var To=`
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec3 h23(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`,Gi=To+`
// Szum z tekstury 256x256: jedno pr\xF3bkowanie zamiast czterech haszy, wa\u017Cne na telefonie.
uniform sampler2D uNoise;
float tnoise(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return textureLod(uNoise,(i+f+.5)/256.,0.).r; }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*tnoise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
#define PI 3.14159265
uniform vec3 uSunDir,uSunCol,uZen,uHor,uGlow,uGnd,uRim;
uniform float uTime,uLamp,uWet,uCaus;
uniform highp sampler2DShadow uShNear,uShFar;
uniform mat4 uShNearM,uShFarM;
uniform sampler2D uCity;       // rgb: \u015Bwiat\u0142o latarni na ziemi, a: widoczno\u015B\u0107 nieba (AO miasta)
uniform vec4 uCityR;           // minx, minz, 1/sx, 1/sz
uniform vec3 uHeadP,uHeadD,uHeadC,uTailP,uTailC;

vec3 skyGrad(vec3 d){
  float y=max(d.y,0.);
  vec3 c=mix(uHor,uZen,1.-exp(-y*3.4));
  float s=max(dot(d,uSunDir),0.);
  float az=max(dot(normalize(d.xz+1e-4),normalize(uSunDir.xz)),0.);
  c+=uGlow*(pow(s,5.)*.32+pow(s,48.)*.9)+uGlow*exp(-y*7.)*az*az*.5;
  return c;
}
// niebo widziane w odbiciu: rozmyte szorstko\u015Bci\u0105, z lini\u0105 zabudowy u do\u0142u
vec3 envSpec(vec3 d,float r,float vis){
  float w=.04+r*.7;
  vec3 up=skyGrad(normalize(vec3(d.x,max(d.y,0.)+r*.25,d.z)));
  vec3 bld=uHor*.16+uGnd*.35+uLamp*vec3(.32,.2,.1)*.12;
  float hz=.42*(1.-vis)+.08;
  float k=smoothstep(hz-w,hz+w,d.y);
  vec3 c=mix(bld,up,k);
  return mix(uGnd,c,smoothstep(-w,w,d.y+.03));
}
vec3 envDiff(vec3 n){
  float t=n.y*.5+.5;
  vec3 s=mix(uHor,uZen,.55)+uGlow*.10*max(dot(n,normalize(vec3(uSunDir.x,.35,uSunDir.z))),0.);
  return mix(uGnd,s,t*t*(3.-2.*t));
}
float shTap(highp sampler2DShadow t,vec3 c){ return texture(t,c); }
float sunShadow(vec3 wp,vec3 n){
  float sl=1.-max(dot(n,uSunDir),0.);
  vec3 q=wp+n*(.035+.09*sl);
  vec3 c=(uShNearM*vec4(q,1.)).xyz;
  vec2 e=abs(c.xy-.5)*2.; float edge=smoothstep(.98,.86,max(e.x,e.y));
  float near=1.,far=1.;
  if(edge>0.){
    float px=1.25/float(textureSize(uShNear,0).x); near=0.;
    c.z-=.0004;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      float w=(x==0?2.:1.)*(y==0?2.:1.);
      near+=w*shTap(uShNear,vec3(c.xy+vec2(x,y)*px*1.45,c.z)); }
    near/=16.;
  }
  if(edge<1.){
    vec3 f=(uShFarM*vec4(wp+n*.55,1.)).xyz; float px=1./float(textureSize(uShFar,0).x);
    far=.25*(shTap(uShFar,vec3(f.xy+vec2(-.6,-.6)*px,f.z))+shTap(uShFar,vec3(f.xy+vec2(.6,-.6)*px,f.z))
            +shTap(uShFar,vec3(f.xy+vec2(-.6,.6)*px,f.z))+shTap(uShFar,vec3(f.xy+vec2(.6,.6)*px,f.z)));
  }
  return mix(far,near,edge);
}
vec4 cityMap(vec3 wp,vec3 n){ return texture(uCity,(wp.xz+n.xz*1.6-uCityR.xy)*uCityR.zw); }

float ggx(float nh,float a){ float d=nh*nh*(a*a-1.)+1.; return a*a/(PI*d*d+1e-5); }
float vis_(float nl,float nv,float a){ float k=a*.5+.04; return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k)); }
vec3 fSchlick(vec3 f0,float c){ return f0+(1.-f0)*pow(1.-c,5.); }

// Kaustyka: suma fal sk\u0142adanych przez zaburzanie dziedziny
float caustic(vec2 p){
  p=mod(p*1.1,6.28318)-250.; vec2 i=p; float c=1.,T=uTime*.55+23.;
  for(int n=0;n<4;n++){ float t=T*(1.-3.5/float(n+1));
    i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));
    c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005))); }
  c/=4.; c=1.17-pow(c,1.4); return pow(abs(c),8.);
}

struct Surf{ vec3 alb,n,emi; float rough,metal,ao,spec; };
// Jedno wsp\xF3lne o\u015Bwietlenie: s\u0142o\u0144ce + cie\u0144, niebo, latarnie z mapy, reflektor
vec3 shade(Surf s,vec3 wp,vec3 gn,vec3 v,vec3 reflCol,float reflK,float kick){
  vec4 cm=cityMap(wp,gn);
  float hgt=clamp(wp.y/22.,0.,1.);
  float vis=mix(cm.a,1.,hgt);
  vec3 f0=mix(vec3(.04)*s.spec,s.alb,s.metal), dif=s.alb*(1.-s.metal);
  float nv=max(dot(s.n,v),.001),a=max(s.rough*s.rough,.003);
  vec3 col=vec3(0.);
  float nl=dot(s.n,uSunDir);
  if(nl>0. && uSunDir.y>0.){
    float sh=sunShadow(wp,gn)*smoothstep(-.02,.12,dot(gn,uSunDir));
    vec3 h=normalize(v+uSunDir); float nh=max(dot(s.n,h),0.);
    vec3 F=fSchlick(f0,max(dot(v,h),0.));
    col+=(dif/PI*(1.-F)+F*min(ggx(nh,a)*vis_(nl,nv,a),18.))*uSunCol*nl*sh*mix(1.,s.ao,.35);
  }
  float ao=s.ao*vis;
  col+=dif*envDiff(s.n)*ao;
  vec3 lamp=cm.rgb*uLamp*exp(-max(wp.y-1.,0.)*.16);
  float up=.35+.65*max(s.n.y*.8+.2,0.); if(gn.y<.5) up=.55+.3*s.n.y;
  col+=dif*lamp*up*s.ao;
  float gz=1.-s.rough;
  #ifdef RIDER
  gz*=s.rough>.4?.35*gz:1.;                 // matowa tkanina i sk\xF3ra nie b\u0142yszcz\u0105 na obrze\u017Cach
  // latarnie jako prawdziwe \u015Bwiat\u0142o kierunkowe: kierunek z gradientu mapy, wi\u0119c jasna strona w\u0119druje po ciele
  vec4 gx0=cityMap(wp+vec3(3.,0.,0.),vec3(0.)),gx1=cityMap(wp-vec3(3.,0.,0.),vec3(0.)),gz0=cityMap(wp+vec3(0.,0.,3.),vec3(0.)),gz1=cityMap(wp-vec3(0.,0.,3.),vec3(0.));
  vec3 lw=vec3(.33); vec2 gr=vec2(dot(gx0.rgb-gx1.rgb,lw),dot(gz0.rgb-gz1.rgb,lw)); float gm=dot(gx0.rgb+gx1.rgb+gz0.rgb+gz1.rgb,lw)*.5+1e-3;
  vec3 Ll=normalize(vec3(gr.x/gm*2.2,.9,gr.y/gm*2.2)); vec3 lc=cm.rgb*uLamp; float ll=max(dot(s.n,Ll),0.);
  col+=dif*lc*(ll*1.5-up*.55)*s.ao; vec3 hL=normalize(v+Ll); col+=f0*min(ggx(max(dot(s.n,hL),0.),max(a,.012))*vis_(max(ll,.02),nv,a),14.)*lc*ll*s.ao;
  // \u015Bwiat\u0142o odbite od jezdni o\u015Bwietla cia\u0142o od do\u0142u
  col+=dif*(uSunCol*max(uSunDir.y,0.)*.045*sunShadow(vec3(wp.x,.05,wp.z),vec3(0.,1.,0.))+lc*.10)*max(-s.n.y*.5+.5,0.)*s.ao;
  #endif
  vec3 r=reflect(-v,s.n);
  vec3 F=f0+(max(vec3(gz),f0)-f0)*pow(1.-nv,5.);
  vec3 env=envSpec(r,s.rough,vis)*mix(.35,1.,s.ao)*mix(vis,1.,.35)+lamp*.25;
  col+=F*mix(env,reflCol,reflK);
  // reflektor motocykla
  vec3 L=uHeadP-wp; float d2=dot(L,L); L*=inversesqrt(d2);
  float cone=dot(-L,uHeadD); float sp=smoothstep(.80,.985,cone);
  float hl=max(dot(s.n,L),0.);
  vec3 hh=normalize(v+L);
  col+=(dif/PI+f0*min(ggx(max(dot(s.n,hh),0.),max(a,.02))*.25,4.))*uHeadC*sp*hl/(1.+d2*.055);
  #ifndef RIDER
  vec3 LT=uTailP-wp; float dt2=dot(LT,LT);
  col+=dif*uTailC*max(dot(s.n,LT*inversesqrt(dt2)),0.)/(.25+dt2*2.);
  #endif
  // rimlight Fresnela
  float rim=pow(1.-nv,3.2)*kick;
  col+=rim*uRim*(.25+.75*max(dot(s.n,normalize(uSunDir+vec3(0,.7,0)))*.5+.5,0.))*(.35+.65*vis);
  return col+s.emi;
}
// kaustyka na wszystkim, co jest pod wod\u0105 albo tu\u017C nad ni\u0105 przy nabrze\u017Cu
vec3 waterFx(vec3 col,vec3 alb,vec3 wp,vec3 n,float sh){
  float y=wp.y+1.1;                   // lustro wody jest na -1.1
  if(uCaus<.5||y>2.2) return col;
  vec2 q=wp.xz*.42+n.xz*wp.y*.5;
  float c=caustic(abs(n.y)<.5?vec2(dot(wp.xz,vec2(.42,.31)),wp.y*.75):q);
  if(y<0.){
    float depth=-y; vec3 ab=exp(-depth*vec3(.62,.2,.16));
    return col*ab+max(alb,vec3(.18))*(uSunCol*.42+uHor*1.1)*c*2.2*ab*smoothstep(0.,.35,depth);
  }
  return col+alb*(uSunCol*.34+uHor*1.2+uLamp*vec3(.25,.2,.12))*c*exp(-y*1.25)*(abs(n.y)<.5?1.:0.);
}
`,Cs=`
#ifdef SKIN
in vec4 aBi,aBw; in vec3 aRest; uniform mat4 uB[10];
mat4 skinM(){ return uB[int(aBi.x+.5)]*aBw.x+uB[int(aBi.y+.5)]*aBw.y+uB[int(aBi.z+.5)]*aBw.z+uB[int(aBi.w+.5)]*aBw.w; }
#endif
vec4 wpos(){
  vec4 p=vec4(position,1.);
  #ifdef SKIN
    p=skinM()*p;
  #endif
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
  #endif
  return modelMatrix*p;
}
vec3 wnrm(vec3 n){
  #ifdef SKIN
    n=mat3(skinM())*n;
  #endif
  #ifdef USE_INSTANCING
    n=mat3(instanceMatrix)*n;
  #endif
  return normalize(mat3(modelMatrix)*n);
}
`;var cf=new Uint8Array(65536);function Tv(){let i=cf,t=1234567;for(let n=0;n<i.length;n++)t=t*48271%2147483647,i[n]=t>>8&255;let e=new Ys(i,256,256,Mo);return e.wrapS=e.wrapT=As,e.minFilter=e.magFilter=vn,e.needsUpdate=!0,e}var Kn={};for(let[i,t]of Object.entries({uSunDir:new tt(0,1,0),uSunCol:new ae,uZen:new ae,uHor:new ae,uGlow:new ae,uGnd:new ae,uRim:new ae,uTime:0,uLamp:1,uWet:1,uCaus:1,uLit:.4,uShNear:null,uShFar:null,uShNearM:new ce,uShFarM:new ce,uCity:null,uCityR:new ke,uHeadP:new tt,uHeadD:new tt(0,0,1),uHeadC:new ae,uTailP:new tt,uTailC:new ae,uRefl:null,uReflM:new ce,uOpera:new ke,uBrake:0,uStars:0,uNoise:Tv()}))Kn[i]={value:t};var Qs=[.6,.655],Av=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,c)=>cf[(c&255)*256+(a&255)]/255;return(o(e,n)*(1-s)+o(e+1,n)*s)*(1-r)+(o(e,n+1)*(1-s)+o(e+1,n+1)*s)*r};function gh(i,t){let e=i*.16+7.3,n=t*.16+7.3,s=.5,r=0;for(let a=0;a<4;a++)r+=s*Av(e,n),[e,n]=[1.6*e-1.2*n,1.2*e+1.6*n],s*=.5;let o=Math.min(1,Math.max(0,(r-Qs[0])/(Qs[1]-Qs[0])));return o*o*(3-2*o)}var yi=i=>new Tn({glslVersion:Oi,...i,uniforms:{...Kn,...i.uniforms||{}}}),_i=`layout(location=0) out vec4 oCol;
`;function lf(i){return yi({uniforms:{pA:{value:i.plaster.a},pB:{value:i.plaster.b},bA:{value:i.brick.a},bB:{value:i.brick.b},tA:{value:i.tile.a},tB:{value:i.tile.b}},vertexShader:Cs+`in vec3 aCol; in vec4 aPar; in float aSty; out vec3 vW,vN,vC; out vec2 vUv; flat out vec4 vP; flat out float vS;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vUv=uv; vC=aCol; vP=aPar; vS=aSty; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Gi+_i+`
      in vec3 vW,vN,vC; in vec2 vUv; flat in vec4 vP; flat in float vS; uniform sampler2D pA,pB,bA,bB,tA,tB; uniform float uLit;
      float sdB(vec2 p,vec2 b){ vec2 q=abs(p)-b; return length(max(q,0.))+min(max(q.x,q.y),0.); }
      vec3 room(vec2 p,vec2 h,vec3 d,float rnd,out float lampy){          // interior mapping: pok\xF3j za szyb\u0105
        float dep=3.2; vec3 id=1./(abs(d)+1e-4); vec2 t2=(h-p*sign(d.xy))*id.xy; float tz=dep*id.z; float t=min(tz,min(t2.x,t2.y));
        vec3 q=vec3(p,0.)+d*t; vec3 wc=mix(vec3(.75,.55,.36),vec3(.55,.6,.62),fract(rnd*7.3)); vec3 c=wc;
        if(t==t2.y) c=d.y>0.?vec3(.95,.9,.82):vec3(.32,.2,.12); else if(t==tz){ c=wc*.85; vec2 b=abs(q.xy-vec2((fract(rnd*31.)-.5)*h.x,.1)); c=mix(c,wc*(.12+.5*fract(rnd*41.)),step(max(b.x-.42,b.y-.32),0.)); c*=mix(1.,.35,step(q.y,-h.y*.45)*step(.4,fract(rnd*17.))); }
        lampy=1.3/(1.+1.4*dot(q-vec3(0.,h.y*.6,-1.5),q-vec3(0.,h.y*.6,-1.5))*.35); return c; }
      void main(){
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW);
        vec3 T=abs(N.y)>.98?vec3(1,0,0):normalize(vec3(N.z,0.,-N.x)),B=cross(N,T);
        int st=int(vS+.5); Surf s; s.alb=vC; s.n=N; s.emi=vec3(0.); s.rough=.8; s.metal=0.; s.ao=1.; s.spec=1.;
        vec2 dx=dFdx(vUv),dy=dFdy(vUv); vec3 tn=vec3(0,0,1);
        float px=length(vec2(length(dx),length(dy)))*.8+1e-4;
        if(st==13){ oCol=vec4(vC*vP.x*(1.5+uLamp*3.),1.); return; }
        if(st==12){ s.metal=vP.x; s.rough=vP.y; s.alb*=.8+.4*fbm(vUv*1.7+vW.xz*.3); }
        else if(st==10){ vec2 q=vUv/2.4; vec4 a=textureGrad(tA,q,dx/2.4,dy/2.4),b=textureGrad(tB,q,dx/2.4,dy/2.4); s.alb*=a.rgb; tn.xy=b.xy*2.-1.; s.rough=mix(b.z,b.z*.55,uWet); s.ao=b.w; }
        else if(st==11){ float f=fract(vUv.x/.62)-.5; float r=smoothstep(.06,.0,abs(f)); tn.x=(f>0.?1.:-1.)*r*.7*smoothstep(.3,.05,px); s.metal=.75; s.rough=.36+.2*fbm(vUv*vec2(3.,.6)); s.alb*=.7+.5*fbm(vUv*.7); s.ao=1.-.4*r; }
        else {
          bool br=st==1||st==9; float rep=br?1.9:5.; vec2 q=vUv/rep; vec4 a=br?textureGrad(bA,q,dx/rep,dy/rep):textureGrad(pA,q,dx/rep,dy/rep); vec4 b=br?textureGrad(bB,q,dx/rep,dy/rep):textureGrad(pB,q,dx/rep,dy/rep);
          s.alb=vC*a.rgb; tn.xy=(b.xy*2.-1.); s.rough=b.z; s.ao=b.w;
          // zacieki i brud przy ziemi
          float grime=fbm(vec2(vUv.x*1.3,vUv.y*.16)); s.alb*=mix(1.,.62,smoothstep(.5,.85,grime))*mix(.6,1.,smoothstep(0.,1.6,vUv.y));
          s.ao*=mix(.55,1.,smoothstep(0.,1.1,vUv.y));
          if(st<8){
            float bw=vP.x,fh=vP.y,sd=vP.w; bool std=sd<4000.; float gf=std?(st==0?4.4:st==1?4.2:st==4?4.:4.4):fh;
            float fl=0.,fy=vUv.y,H=gf; if(vUv.y>=gf){ fl=1.+floor((vUv.y-gf)/fh); fy=mod(vUv.y-gf,fh); H=fh; }
            float cx=floor(vUv.x/bw),fx=vUv.x-(cx+.5)*bw; float rnd=h21(vec2(cx+sd*1.7,fl*3.1+sd));
            float hs=sin(floor(sd+.5)*91.17)*43758.5; bool shop=sd<2000.&&fl<.5&&(st==2||fract(hs)<.62);
            vec2 hw=vec2(.56,1.02); float cy=H*.5+.05; float trim=.16;
            if(st==1){ hw=vec2(.62,.9); trim=.09; } else if(st==4){ hw=vec2(bw*.41,.78); trim=.03; } else if(st==5){ hw=vec2(.66,1.3); trim=.2; }
            else if(st==2){ hw=vec2(bw*.5-.045,H*.5-.16); cy=H*.5; trim=0.; }
            else if(st==3){ float k=h21(vec2(cx,fl*.37+sd)); float k2=h21(vec2(cx+floor(fl*.5)*7.,sd)); hw=vec2(bw*.5*(k2<.42?.0:(.35+.62*k)),H*.5-.12); cy=H*.5; trim=0.; if(hw.x<bw*.2) hw.x=-1.; }
            if(shop){ hw=vec2(bw*.5-.13,1.42); cy=1.95; trim=.05; }
            if(sd>=4000.&&sd<5000.){ hw=vec2(.45,.55); cy=.85; trim=.1; }
            if(sd<4000.&&st==0&&bw<2.05) hw.x=.42;
            vec2 p=vec2(fx,fy-cy); float d=sdB(p,hw);
            float g=smoothstep(px,-px,d+.06); float fr=smoothstep(px,-px,d)-g;
            // szprosy
            if(st!=2&&st!=3){ float m=abs(p.x)-.028; if(!shop&&st!=4) m=min(m,abs(p.y-hw.y*.32)-.028); if(st==4) m=abs(p.x-hw.x*.3)-.03; float mm=smoothstep(px,-px,m)*g; g-=mm; fr+=mm; }
            float near=smoothstep(95.,55.,dist);
            // opaska i nadpro\u017Ce
            float sur=(smoothstep(px,-px,d-trim)-smoothstep(px,-px,d))*step(.001,trim);
            float lint=0.; if(st==0||st==5){ lint=smoothstep(px,-px,sdB(p-vec2(0.,hw.y+.36),vec2(hw.x+.3,.09))); float sill=smoothstep(px,-px,sdB(p+vec2(0.,hw.y+.14),vec2(hw.x+.24,.07))); lint=shop?0.:max(lint,sill); }
            float tr=max(sur,lint); s.alb=mix(s.alb,min(vC*1.25+.07,vec3(.86))*(st==1?.75:1.),tr); 
            // cie\u0144 rzucany przez gzymsy i wn\u0119ki
            if(!shop) s.ao*=1.-.55*exp(-max(d-trim,0.)*7.)*(1.-g)*(1.-tr)*near;
            if(st==0){ float ru=std&&fl<.5&&!shop?1.:0.; float jn=abs(fract(vUv.y/.55)-.5); float gr=smoothstep(.44,.5,jn)*ru*(1.-g)*(1.-fr); s.ao*=1.-.6*gr; tn.y+=gr*.5; }
            vec2 e=vec2(sign(p.x),sign(p.y))*vec2(step(abs(p.y)-hw.y,abs(p.x)-hw.x),step(abs(p.x)-hw.x,abs(p.y)-hw.y));
            tn.xy+=e*(smoothstep(.05,.0,abs(d-trim))*.55-smoothstep(.05,.0,abs(d))*.75)*near*smoothstep(.09,.02,px);
            // rama
            vec3 fc=st==2||st==3?vec3(.05,.052,.058):(fract(sd*.37)<.5?vec3(.62,.6,.56):vec3(.10,.13,.11)); if(shop) fc=mix(vec3(.05,.045,.04),vC*.25,.4);
            s.alb=mix(s.alb,fc,fr); s.rough=mix(s.rough,.45,fr); tn.xy*=1.-g;
            if(st==3||st==2){ s.rough=mix(.42,s.rough,.25); }
            // szk\u0142o
            if(g>.001){
              float lit=step(1.-uLit*(shop?2.6:1.),fract(rnd*13.7)); if(shop) lit=1.; vec3 lc=mix(vec3(1.,.62,.3),mix(vec3(1.,.84,.62),vec3(.75,.88,1.),step(.86,fract(rnd*5.1))),fract(rnd*3.7));
              if(st==2||st==3) lc=mix(lc,vec3(1.,.9,.74),.6);
              vec3 in_=vec3(0.); float gy=smoothstep(-hw.y,hw.y,p.y);
              if(near>0.){ vec3 vd=vec3(dot(-V,T),dot(-V,B),-abs(dot(V,N))); float lp; vec3 rc=room(vec2(fx,fy-H*.5),vec2(bw*.5,H*.5),vd,rnd,lp); in_=rc*lc*lp*lit; 
                float cur=smoothstep(hw.x*.55,hw.x*.98,abs(p.x)); if(!shop&&st!=2&&st!=3&&fract(rnd*23.)<.6) in_=mix(in_,lc*lit*.42*(.75+.25*sin(p.x*60.)),cur); }
              in_=mix(lc*lit*(.34+.3*gy),in_,near);
              float pw=(shop?2.6:1.15)*(.45+.9*fract(rnd*9.3)); in_*=pw*(.5+.8*uLamp);
              vec3 wob=vec3(0.); float w1=tnoise(vUv*.7+rnd*40.)-.5; 
              s.alb=mix(s.alb,vec3(.012,.016,.02),g); s.rough=mix(s.rough,.05,g); s.spec=mix(1.,1.6,g); s.ao=mix(s.ao,mix(.6,1.,smoothstep(0.,.3,-d)),g);
              tn.xy=mix(tn.xy,vec2(w1*.05+(fract(rnd*11.)-.5)*.02,(fract(rnd*19.)-.5)*.02),g);
              s.emi+=in_*g*mix(.35,1.,smoothstep(0.,.22,-d));
            }
            // neon w pasku nad witryn\u0105
            if(shop&&fy>3.42&&fy<4.1){ s.alb*=.35; s.rough=.5; }
          }
        }
        float fade=smoothstep(.14,.02,px*(st==12?0.:.35)); tn.xy*=fade; tn.z=sqrt(max(.05,1.-dot(tn.xy,tn.xy))); s.n=normalize(T*tn.x+B*tn.y+N*tn.z);
        // mokre poziome powierzchnie
        float wet=uWet*smoothstep(.5,.9,N.y); s.rough=mix(s.rough,.25,wet*.6); s.alb*=1.-.25*wet;
        vec3 c=shade(s,vW,N,V,vec3(0.),0.,0.);
        c=waterFx(c,s.alb,vW,N,1.);
        oCol=vec4(min(c,vec3(30.)),1.);
      }`})}var hf=`
uniform sampler2D uRefl; uniform mat4 uReflM;
vec3 planar(vec3 p,vec2 off,float r){ vec4 q=uReflM*vec4(p,1.); vec2 u=q.xy/q.w+off; float l=r*5.5; 
  vec3 c=textureLod(uRefl,u,l).rgb*.4; float st=.012+r*.11; c+=textureLod(uRefl,u+vec2(0.,st*.55),l+.4).rgb*.3+textureLod(uRefl,u-vec2(0.,st*.55),l+.4).rgb*.3; return c; }
`;function vh(i){let t={};for(let[e,n]of[["a","asphalt"],["p","paving"],["c","cobble"]])t[e+"A"]={value:i[n].a},t[e+"B"]={value:i[n].b};return yi({uniforms:t,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:0,vertexShader:Cs+`in float aTyp; in vec3 aCol; out vec3 vW,vN,vC; flat out float vT;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vT=aTyp; vC=aCol; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Gi+hf+_i+`
      in vec3 vW,vN,vC; flat in float vT; uniform sampler2D aA,aB,pA,pB,cA,cB;
      void main(){
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW); int t=int(vT+.5); float dist=length(cameraPosition-vW);
        bool vert=abs(N.y)<.5; vec2 uv=vert?vec2(dot(vW.xz,vec2(N.z,-N.x)),vW.y):vW.xz; vec2 dx=dFdx(uv),dy=dFdy(uv);
        vec4 a,b; vec2 q;
        Surf s; s.emi=vec3(0.); s.metal=0.; s.spec=1.; float hgt=.5,pudK=1.;
        #define TX(A,B,R) q=uv/R; a=textureGrad(A,q,dx/R,dy/R); b=textureGrad(B,q,dx/R,dy/R);
        if(t==0||t==1||t==2||t==8){ TX(aA,aB,2.) }
        else if(t==3){ TX(cA,cB,1.9) }
        else if(t==4||t==9){ TX(pA,pB,3.) }
        else { TX(aA,aB,2.) }
        vec3 tn=vec3(b.xy*2.-1.,1.); s.alb=a.rgb*vC; s.rough=b.z; s.ao=b.w; hgt=a.a;
        float big=fbm(vW.xz*.11);
        if(t==0){ // \u0142aty i \u015Blady k\xF3\u0142
          float pt=smoothstep(.56,.58,tnoise(floor(vW.xz*.18)+3.)); s.alb*=mix(1.,.72,pt)*(.75+.5*big); if(dist<45.){ float cr=abs(fbm(vW.xz*.42+fbm(vW.xz*1.7)*.35)-.5),ck=smoothstep(.007,.0,cr)*smoothstep(.45,.6,tnoise(vW.xz*.09+5.)); s.alb*=1.-.75*ck; s.ao*=1.-.5*ck; hgt-=ck*.6; } }
        else if(t==1){ float wr=smoothstep(.35,.62,a.a+.35*fbm(vW.xz*2.2)); s.alb=mix(s.alb,vec3(.62,.61,.57),wr*.9); s.rough*=.8; tn.xy*=.5; }
        else if(t==2){ s.alb=vec3(.52,.5,.48); s.metal=1.; s.rough=.22; tn.xy*=.1; s.ao=1.; pudK=0.; }
        else if(t==5){ s.alb=vec3(.42,.41,.40)*(.75+.4*a.a+.2*big); s.rough=.6; tn.xy*=.5; }
        else if(t==6){ float g=tnoise(vW.xz*19.),g2=fbm(vW.xz*.6); s.alb=mix(vec3(.045,.085,.018),vec3(.13,.15,.035),g*.6+g2*.5); s.rough=.95; tn.xy=(vec2(tnoise(vW.xz*31.),tnoise(vW.zx*29.+9.))-.5)*1.1; s.ao=.55+.45*g; pudK=.0; s.spec=.5; }
        else if(t==7){ // bia\u0142y marmur z Carrary: p\u0142yty i \u017Cy\u0142ki
          vec2 c=uv*vec2(.42,.62); c.x+=.37*floor(c.y); vec2 f=abs(fract(c)-.5); float j=smoothstep(.494,.5,max(f.x,f.y)); float id=h21(floor(c));
          float ve=abs(fbm(uv*.8+fbm(uv*2.)*1.6)-.5); s.alb=mix(vec3(.80,.79,.76),vec3(.56,.57,.58),smoothstep(.05,.0,ve)*.7)*(.86+.2*id); s.alb*=1.-.5*j; s.rough=.46+.2*id; tn.xy=vec2(id-.5,fract(id*7.)-.5)*.05+(b.xy*2.-1.)*.2; s.ao=1.-.5*j; pudK=.45; }
        else if(t==8){ s.alb=vec3(.42,.39,.27)*(.5+.6*a.a+.4*big); s.rough=.9; pudK=0.; }
        else if(t==9){ s.alb*=.8; tn.xy*=1.6; pudK=0.; s.alb=mix(s.alb,vec3(.02,.035,.018),smoothstep(-.2,-1.3,vW.y+.25*big)); }
        float fd=smoothstep(110.,20.,dist); tn.xy*=fd;
        // ka\u0142u\u017Ce: woda zbiera si\u0119 w zag\u0142\u0119bieniach, normalna si\u0119 wyg\u0142adza, szorstko\u015B\u0107 spada
        float low=fbm(vW.xz*.16+7.3); float pk=pudK*step(.5,N.y),wetK=uWet*pk;
        float pud=smoothstep(${Qs[0]},${Qs[1]},low+(.5-hgt)*.16)*pk; float damp_=max(wetK*smoothstep(.25,.6,low+.15),smoothstep(${(Qs[0]-.09).toFixed(3)},${Qs[0]},low)*pk*.9);
        s.alb*=mix(1.,.55,damp_); s.rough=mix(s.rough,s.rough*.52,damp_);
        s.alb=mix(s.alb,s.alb*.55,pud); s.rough=mix(s.rough,.045,pud); s.ao=mix(s.ao,1.,pud*.8);
        vec2 rip=(vec2(tnoise(vW.xz*2.1+uTime*.7),tnoise(vW.zx*2.3-uTime*.6))-.5)*.012+(vec2(tnoise(vW.xz*.7+3.),tnoise(vW.zx*.8))-.5)*.012; tn.xy=mix(tn.xy,rip,pud);
        if(t==2) pud=0.;
        tn=normalize(tn); vec3 T=vert?normalize(vec3(N.z,0.,-N.x)):vec3(1,0,0),B=vert?vec3(0,1,0):vec3(0,0,1); s.n=normalize(T*tn.x+B*tn.y+N*tn.z);
        float k=max(wetK,max(pud,damp_*.6)*pk)*smoothstep(.7,.25,s.rough); if(vW.y>.5||t==2) k=0.; if(t==2) k=uWet*.8;
        vec3 rf=vec3(0.); if(k>0.) rf=min(planar(vW,tn.xy*vec2(.09,.16)*mix(1.,.35,pud),max(s.rough-.03,0.)*mix(1.,.6,pud)),vec3(14.));
        vec3 c=shade(s,vW,N,V,rf,k,0.);
        c=waterFx(c,s.alb,vW,N,1.);
        oCol=vec4(min(c,vec3(30.)),1.);
      }`})}function uf(){return yi({transparent:!0,depthWrite:!0,vertexShader:"in float aD; out vec3 vW; out float vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vD=aD; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:Gi+hf+_i+`
      in vec3 vW; in float vD; uniform vec4 uOpera;
      float wv(vec2 p){ float t=uTime; return vnoise(p*.32+vec2(t*.22,t*.13))*1.5+vnoise(p*.83-vec2(t*.3,-t*.26))*.62+vnoise(p*2.3+vec2(-t*.7,t*.5))*.2; }
      void main(){
        vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW); float e=.12+dist*.004;
        float h0=wv(vW.xz),hx=wv(vW.xz+vec2(e,0.)),hz=wv(vW.xz+vec2(0.,e)); float amp=.26/(1.+dist*.006);
        vec3 n=normalize(vec3(-(hx-h0)/e*amp,1.,-(hz-h0)/e*amp));
        vec2 r=vW.xz-uOpera.xy; vec2 lc=vec2(dot(r,uOpera.zw),dot(r,vec2(-uOpera.w,uOpera.z)));
        float d=min(vD*vD*.016+vD*.07+.22,99.); if(abs(lc.x)<46.&&lc.y>90.&&lc.y<111.) d=max((lc.y-99.4)*.27,0.);
        float nv=max(dot(n,V),.02); float F=.02+.98*pow(1.-nv,5.);
        // odbicie: p\u0142aszczyzna lustra jest 1.1 m ni\u017Cej, wi\u0119c przesuwamy obraz pozorny
        vec3 vp=vW-V*26.; vec3 O=vec3(vp.x,-2.2-vp.y,vp.z); vec4 q=uReflM*vec4(O,1.); vec2 u=q.xy/q.w+n.xz*vec2(.35,.5)*.32;
        vec2 ed=smoothstep(vec2(0.),vec2(.05),u)*smoothstep(vec2(1.),vec2(.95),u);
        vec3 R=reflect(-V,n); R.y=abs(R.y); vec3 sky=envSpec(R,.12,1.); vec3 rf=mix(sky,textureLod(uRefl,clamp(u,0.,1.),.8+min(dist*.01,2.)).rgb,ed.x*ed.y);
        float sh=sunShadow(vW,vec3(0,1,0)); vec3 H=normalize(V+uSunDir); float g=min(ggx(max(dot(n,H),0.),.012+dist*.00004)*.25,22.);
        vec3 deep=vec3(.006,.03,.038)*(envDiff(vec3(0,1,0))*2.2+uSunCol*.10*sh); vec3 sss=vec3(.01,.09,.075)*max(h0-1.05,0.)*(uHor+uSunCol*.12*sh);
        float alpha=1.-exp(-d*.62); float foam=smoothstep(.22,.0,d-.12*vnoise(vW.xz*3.+uTime))*step(lc.y,111.)*step(90.,lc.y);
        vec4 cm=cityMap(vW,vec3(0,1,0));
        vec3 c=(deep+sss)*alpha+rf*F+uSunCol*F*g*sh*(.6+.4*h0); c+=foam*(envDiff(vec3(0,1,0))+uSunCol*.2*sh)*.55; c+=cm.rgb*uLamp*.02;
        float A=clamp(alpha+F+foam*.6,0.,1.); oCol=vec4(min(c,vec3(30.)),A);
      }`,blending:Ql,blendSrc:th,blendDst:ho})}function ff(i){return yi({side:zn,uniforms:{tL:{value:i}},vertexShader:Cs+`in float aR; uniform float uTime; out vec3 vW,vN; out vec2 vUv; out float vR,vI;
      void main(){ vec4 w=wpos(); 
        #ifdef USE_INSTANCING
          vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071);
        #else
          vI=0.;
        #endif
        w.xz+=sin(uTime*1.7+w.x*.7+w.y*2.+aR*6.)*.035*(w.y*.2); vW=w.xyz; vN=wnrm(normal); vUv=uv; vR=aR; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Gi+_i+`in vec3 vW,vN; in vec2 vUv; in float vR,vI; uniform sampler2D tL;
      void main(){ vec4 t=texture(tL,vUv); if(t.a<.42) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
        Surf s; vec3 au=mix(vec3(.55,.30,.045),vec3(.62,.42,.07),vR); vec3 gr=mix(vec3(.10,.16,.03),vec3(.2,.24,.05),vR); s.alb=mix(gr,au,smoothstep(.25,.75,vI+.25*(vR-.5)))*(.35+.75*t.r)*(.55+.45*smoothstep(-.9,.6,N.y)); s.n=N; s.rough=.75; s.metal=0.; s.ao=.55+.45*vR; s.spec=.6; s.emi=vec3(0.);
        vec3 c=shade(s,vW,vec3(0,1,0),V,vec3(0.),0.,.25); float bk=pow(max(dot(-V,uSunDir),0.),3.); c+=s.alb*uSunCol*(.10+bk*.5)*sunShadow(vW,vec3(0,1,0));
        oCol=vec4(c,1.); }`})}function df(i){return yi({side:zn,uniforms:{tL:{value:i}},vertexShader:Cs+"out vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:_i+"in vec2 vUv; uniform sampler2D tL; void main(){ if(texture(tL,vUv).a<.42) discard; oCol=vec4(1.); }"})}var Ba=(i={},t)=>yi({defines:i,uniforms:t?{uB:t}:{},side:zn,vertexShader:Cs+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:_i+"void main(){ oCol=vec4(1.); }"});function pf(){return yi({side:Yn,depthWrite:!1,vertexShader:"out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:Gi+_i+`in vec3 vD; uniform float uStars; uniform vec4 uCloud;
      void main(){ vec3 d=normalize(vD); vec3 c=skyGrad(d); float s=max(dot(d,uSunDir),0.);
        if(d.y>.01){ vec2 p=d.xz/(d.y+.12)*1.15; float t=uTime*.006; float n=fbm(p*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float cl=smoothstep(uCloud.x,uCloud.x+.32,n)*smoothstep(.01,.16,d.y);
          float n2=fbm((p+normalize(uSunDir.xz)*.22)*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float lit=clamp(.5+(n-n2)*3.2,0.,1.);
          vec3 cc=mix(uZen*.55+uHor*.28,uGlow*1.05+uHor*.6,lit*(.35+.65*pow(s,1.5))); cc+=uGlow*pow(s,14.)*(1.-cl)*.9; c=mix(c,cc,cl*uCloud.y);
          vec2 g=floor(d.xz/(d.y+.3)*190.); float st=step(.9965,h21(g)); c+=st*uStars*(1.-cl)*h21(g+3.)*(.6+.4*sin(uTime*3.+h21(g)*40.)); }
        c+=uSunCol*smoothstep(.99955,.99985,dot(d,uSunDir))*uCloud.z*1.6;
        oCol=vec4(min(c,vec3(40.)),1.); }`,uniforms:{uCloud:Kn.uCloud||(Kn.uCloud={value:new ke(.42,.8,1,0)})}})}function mf(){return yi({vertexShader:"in vec3 aCol; out vec3 vW,vN,vC; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vC=aCol; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Gi+_i+`in vec3 vW,vN,vC; void main(){ vec3 N=normalize(vN+ (vec3(tnoise(vW.xz*.09),.5,tnoise(vW.zx*.11))-.5)*1.1); float n=fbm(vW.xz*.05); vec3 al=vC*(.5+n);
      vec3 c=al*(envDiff(N)+uSunCol/PI*max(dot(N,uSunDir),0.)); vec2 g=floor(vW.xz/14.); float li=step(.975,h21(g))*step(vW.y,120.)*step(length(fract(vW.xz/14.)-.5),.28); c+=li*vec3(1.,.6,.3)*uLamp*1.6*step(.12,vC.g+.1); oCol=vec4(c,1.); }`})}function gf(i){return yi({uniforms:{tS:{value:i}},vertexShader:"in float aK; out vec2 vUv; out float vK; void main(){ vUv=uv; vK=aK; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:_i+"in vec2 vUv; in float vK; uniform sampler2D tS; uniform float uLamp; void main(){ vec3 t=texture(tS,vUv).rgb; vec3 g=textureLod(tS,vUv,4.).rgb; oCol=vec4(t*t*(1.6+4.2*uLamp)*vK+g*.25*uLamp+vec3(.012),1.); }"})}function vf(){return yi({vertexShader:Cs+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:_i+"uniform float uLamp; void main(){ oCol=vec4(vec3(1.,.72,.42)*(.4+uLamp*15.),1.); }"})}function Rv(){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,512),t.strokeStyle=t.fillStyle="#fff",t.lineWidth=34,t.lineJoin="round",t.lineCap="butt";let e={D:[[[0,0],[70,0],[100,30],[100,130],[70,160],[0,160],[0,48]]],A:[[[0,160],[0,40],[32,0],[100,0],[100,160]],[[0,98],[100,98]]],I:[[[0,0],[0,160]]],N:[[[0,160],[0,0],[68,0],[100,34],[100,160]]],E:[[[104,0],[24,0],[0,24],[0,136],[24,160],[104,160]],[[0,80],[92,80]]],S:[[[104,0],[24,0],[0,22],[0,58],[22,80],[78,80],[100,102],[100,138],[76,160],[-4,160]]]},n=40;t.setTransform(1,0,-.1,1,24,48);for(let r of"DAINESE"){for(let o of e[r])t.beginPath(),o.forEach((a,c)=>t[c?"lineTo":"moveTo"](n+a[0],a[1])),t.stroke();n+=r==="I"?44:146}t.setTransform(1,0,0,1,0,256),t.beginPath(),t.moveTo(10,34),t.quadraticCurveTo(128,78,246,34),t.quadraticCurveTo(206,150,128,236),t.quadraticCurveTo(50,150,10,34),t.fill(),t.fillStyle="#000";for(let r of[-1,1])t.beginPath(),t.moveTo(128+r*74,74),t.quadraticCurveTo(128+r*40,92,128+r*12,92),t.lineTo(128+r*12,190),t.quadraticCurveTo(128+r*22,132,128+r*74,74),t.fill();let s=new Zs(i);return s.colorSpace=Zi,s.anisotropy=8,s.wrapS=s.wrapT=hs,s.generateMipmaps=!0,s.minFilter=ui,s}function Ao(i={}){return yi({defines:i,vertexShader:Cs+`in vec3 aCol; in vec4 aMat; in float aAO; out vec3 vW,vN,vC,vL; out float vA; flat out vec4 vM; out vec2 vUv;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vC=aCol; vM=aMat; vA=aAO; vL=position; vUv=uv;
        #ifdef SKIN
          vL=aRest;
        #endif
        #ifdef USE_INSTANCING_COLOR
          if(int(aMat.w+.5)==4) vC=instanceColor;
        #endif
        gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Gi+_i+`in vec3 vW,vN,vC,vL; in float vA; flat in vec4 vM; in vec2 vUv; uniform float uBrake; uniform float uKick; uniform sampler2D tLogo;
      void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vW); if(!gl_FrontFacing) N=-N; int k=int(vM.w+.5);
        Surf s; s.alb=vC; s.metal=vM.x; s.rough=vM.y; s.emi=vC*vM.z; s.ao=vA; s.spec=1.; vec3 gn=N; float kick=uKick;
        float dist=length(cameraPosition-vW); float near=smoothstep(16.,5.,dist);
        if(k==1){ // klocki bie\u017Cnika Pirelli Scorpion Rally: normalna z pochodnych wysoko\u015Bci
          vec2 q=vUv; float side=step(.5,abs(q.y)); vec2 c=vec2(q.x*30.+floor(q.y*2.5+.5)*.5,q.y*2.5+.5); vec2 f=abs(fract(c)-.5); float w=max(fwidth(c.x),fwidth(c.y));
          float hh=smoothstep(.47,.36-w,max(f.x,f.y)); hh=mix(hh,.75,smoothstep(.25,.6,w)); s.alb=mix(vec3(.004),vec3(.022,.022,.024),hh); s.ao*=.3+.7*hh; s.rough=mix(.95,.62,uWet*.5);
          vec3 dpx=dFdx(vW),dpy=dFdy(vW); float hx=dFdx(hh)*.004,hy=dFdy(hh)*.004; vec3 r1=cross(dpy,N),r2=cross(N,dpx); float dt=dot(dpx,r1); N=normalize(abs(dt)*N-sign(dt)*(hx*r1+hy*r2)*near); }
        else if(k==2){ // tkanina: splot
          vec3 q=vL*620.; float fw=max(fwidth(q.x)+fwidth(q.z),fwidth(q.y)); float w=sin(q.x+q.z)*sin(q.y+q.z*.5)*smoothstep(1.6,.5,fw); vec2 fq=vec2(vL.y*13.+tnoise(vL.xz*11.)*2.,(vL.x+vL.z)*6.); float fo=fbm(fq); s.alb*=.72+.25*w+.55*fo; float e=.09; vec2 g=vec2(fbm(fq+vec2(e,0.))-fo,fbm(fq+vec2(0.,e))-fo)/e; N=normalize(N-vec3(g.y*.10,g.x*.15,g.y*.10)*near); s.ao*=.7+.6*fo; s.spec=.6; }
        else if(k==7){ // sk\xF3ra i kordura: drobne ziarno, bez du\u017Cych plam
          vec3 q=vL*340.; float fw=max(fwidth(q.x)+fwidth(q.z),fwidth(q.y)),g=smoothstep(1.4,.4,fw); vec3 b=vec3(tnoise(q.yz),tnoise(q.xz),tnoise(q.xy))-.5; N=normalize(N+b*.16*g*near); float m=tnoise(vL.xy*9.+vL.z*7.); s.alb*=.86+.28*m; s.rough*=.88+.24*m; s.spec=.9; }
        #ifdef RIDER
        else if(k==8){ // kombinezon wy\u015Bcigowy: panele, perforacja, gradient z \u0142usek, napisy
          int pt=int(vM.x+.5); float o=vM.z>0.?1.:-1.; vec3 p=vL; s.metal=0.; s.emi=vec3(0.); s.spec=1.1;
          float X=abs(p.x),y=p.y,W=0.,R=0.,T=0.,TR=0.,aa=max(fwidth(y),max(fwidth(p.x),fwidth(p.z)))*.75+1e-5;
          #define UP(e,v) smoothstep(-aa,aa,(v)-(e))
          #define BOX(q) (step(0.,(q).x)*step((q).x,1.)*step(0.,(q).y)*step((q).y,1.))
          float rib=0.;
          if(pt==0){
            if(p.z<0.){
              float bow=smoothstep(.06,.24,y)*smoothstep(.45,.24,y); float c0=mix(.092,.086,smoothstep(.10,.42,y))+bow*.004,c1=c0+mix(.036,.056,bow)+.004;
              W=UP(c0,X)*(1.-UP(c1,X))*UP(.062,y)*(1.-UP(.462,y));
              float sp=.045*sqrt(clamp((y-.165)/.16,0.,1.))+.006*smoothstep(.3,.44,y);
              float zone=UP(sp+.004,X)*(1.-UP(c0-.002,X))*UP(.24,y)*(1.-UP(.450,y)); float gr=smoothstep(.265,.40,y);
              vec2 q=vec2(p.x*105.,y*150.); q.x+=.5*floor(q.y); vec2 f=abs(fract(q)-.5); float sz=.52*gr+.02; R=zone*mix(gr,smoothstep(.08,-.08,max(f.x*.9,f.y)-sz),smoothstep(1.1,.35,max(fwidth(p.x)*105.,fwidth(y)*150.)));
              s.alb=vec3(.020); s.ao*=1.-.55*(smoothstep(.0035,.0,abs(X-sp))*UP(.165,y));
              vec2 t=vec2((y-.205)/.225,(p.x+.0195)/.039); vec2 dx=dFdx(t),dy=dFdy(t); T=BOX(t)*textureGrad(tLogo,vec2(t.x,.5+t.y*.5),dx*vec2(1.,.5),dy*vec2(1.,.5)).r;
              vec2 e=vec2((-p.x+.043)/.086,(y+.034)/.086); TR=BOX(e)*textureGrad(tLogo,e*vec2(.25,.5),dFdx(e)*vec2(.25,.5),dFdy(e)*vec2(.25,.5)).r;
              rib=(1.-UP(.060,y))+UP(.150,X)*UP(.10,y);
            } else {
              float w=mix(.022,.092,smoothstep(.02,.33,y))*(1.-smoothstep(.36,.42,y)*.8); float zone=(1.-UP(w,X))*(1.-UP(.40,y)); float gr=smoothstep(-.02,.30,y);
              vec2 q=vec2(X*95.,(y-X*.45)*110.); q.x+=.5*floor(q.y); vec2 f=abs(fract(q)-.5); R=zone*mix(gr*.8,smoothstep(.08,-.08,max(f.x,f.y)-.46*gr-.02),smoothstep(1.1,.35,fwidth(y)*110.));
              s.alb=mix(vec3(.020),vec3(.045,.045,.05),zone); float fl=w+.034; W=UP(fl,X)*(1.-UP(.21-(X-.05)*.5,y))*UP(.075+(X-.10)*.35,y);
              vec2 e=vec2((p.x+.055)/.11,(y-.300)/.11); T=BOX(e)*textureGrad(tLogo,e*vec2(.25,.5),dFdx(e)*vec2(.25,.5),dFdy(e)*vec2(.25,.5)).r; R*=1.-T;
              vec2 t=vec2((X-.045)/.085,(y-.405+(X-.045)*.18)/.018); if(p.x<0.) t.x=1.-t.x; T=max(T,BOX(t)*textureGrad(tLogo,vec2(t.x,.5+t.y*.5),dFdx(t)*vec2(1.,.5),dFdy(t)*vec2(1.,.5)).r);
              rib=(1.-UP(.012,y)); s.ao*=1.-.7*smoothstep(.0035,.0015,X)*UP(.0,y); } }
          else if(pt==1){ s.alb=vec3(.020); rib=UP(.055,y); s.ao*=1.-.4*smoothstep(.0030,.0010,X)*(1.-UP(.05,y)); }
          else { vec2 d=normalize(vec2(p.x*o,p.z)+1e-5); s.alb=vec3(.020); float da=fwidth(d.x)+fwidth(d.y)+.01;
            #define SIDE(v,e) smoothstep(-da,da,dot(d,v)-(e))
            if(pt==2){ float f=SIDE(vec2(.80,.60),.30+.25*smoothstep(.12,.29,y)); W=f*UP(.112,y)*(1.-UP(.232+.02*d.x,y)); R=SIDE(vec2(.80,.60),.10)*UP(.074,y-.02*d.x)*(1.-UP(.112,y)); rib=SIDE(vec2(-.6,-.8),.3)*UP(.03,y)*(1.-UP(.20,y)); }
            else if(pt==3){ float f=SIDE(vec2(.92,.39),.22+.5*smoothstep(.14,.225,y)); W=f*(1.-UP(.222,y))*UP(.052-.012*d.x,y); float an=atan(d.y,d.x)*.045; vec2 t=vec2((y-.055)/.15,(an+.004)/.030); t.x=o>0.?t.x:1.-t.x; TR=.0; T=0.; float L=BOX(t)*textureGrad(tLogo,vec2(t.x,.5+t.y*.5),dFdx(t)*vec2(1.,.5),dFdy(t)*vec2(1.,.5)).r; TR=L; }
            else if(pt==4){ float f=SIDE(vec2(.72,.69),.12+.10*smoothstep(.0,.2,y)); W=f*(1.-UP(.262,y))*UP(.098-.05*d.x,y); R=SIDE(vec2(.72,.69),-.12)*UP(.262,y)*(1.-UP(.290,y)); float an=atan(d.y,d.x)*.082; vec2 t=vec2((y-.082)/.165,(an-.020)/.040); t.x=o>0.?t.x:1.-t.x; TR=BOX(t)*textureGrad(tLogo,vec2(t.x,.5+t.y*.5),dFdx(t)*vec2(1.,.5),dFdy(t)*vec2(1.,.5)).r; rib=SIDE(vec2(0.,-1.),.2)*UP(.28,y); }
            else { s.alb=vec3(.021); rib=SIDE(vec2(0.,-1.),.35)*(1.-UP(.20,y)); } }
          vec3 red=vec3(.52,.024,.008);
          // perforacja bia\u0142ej sk\xF3ry
          vec3 ln=abs(cross(dFdx(p),dFdy(p))); vec2 pq=(ln.x>max(ln.z,ln.y)?p.zy:ln.z>ln.y?p.xy:p.xz)*190.; pq.x+=.5*floor(pq.y); vec2 pf=fract(pq)-.5; float pw=max(fwidth(pq.x),fwidth(pq.y)); float perf=smoothstep(.26,.18,length(pf))*smoothstep(.9,.3,pw)*W;
          s.alb=mix(s.alb,vec3(.41,.41,.405),W); s.alb=mix(s.alb,red,R); s.alb=mix(s.alb,vec3(.44),T); s.alb=mix(s.alb,W>.5?vec3(.30,.02,.01):red,TR); s.alb*=1.-.75*perf; s.ao*=1.-.35*perf;
          s.ao*=1.-.45*W*(1.-W)*4.; // szew na styku paneli
          float rw=max(fwidth(y)*330.,.01); float rk=clamp(rib,0.,1.)*smoothstep(1.4,.5,rw*3.3); s.ao*=1.-.35*rk*(.5+.5*sin(y*1100.)); { vec3 dpx=dFdx(vW),dpy=dFdy(vW),r1=cross(dpy,N),r2=cross(N,dpx); float dt=dot(dpx,r1),dh=-cos(y*1100.)*.55*rk; N=normalize(abs(dt)*N-sign(dt)*(dh*dFdx(y)*r1+dh*dFdy(y)*r2)); } s.rough=mix(s.rough,.62,clamp(rib,0.,1.));
          vec3 q3=vL*340.; float fw=max(fwidth(q3.x)+fwidth(q3.z),fwidth(q3.y)),g=smoothstep(1.4,.4,fw); vec3 b3=vec3(tnoise(q3.yz+q3.x*.7),tnoise(q3.xz+q3.y*.7),tnoise(q3.xy+q3.z*.7))-.5; N=normalize(N+b3*.12*g*near); }
        #endif
        else if(k==3||k==4){ // lakier: warstwa bezbarwna + sk\xF3rka pomara\u0144czy
          vec3 b=vec3(tnoise(vL.yz*60.),tnoise(vL.xz*60.),tnoise(vL.xy*60.))-.5; N=normalize(N+b*.02*near); s.spec=1.25; if(k==4) kick*=.35; }
        
        #ifdef RIDER
        s.emi=vec3(0.); kick=0.;
        #endif
        if(k==5) s.emi=vC*vM.z*(.35+uBrake*1.6);
        else if(k==6) s.emi=vC*vM.z*(.25+uLamp);
        else if(k==0){ s.rough*=.85+.3*tnoise(vL.xy*50.+vL.z*40.); }
        s.n=N; vec3 c=shade(s,vW,gn,V,vec3(0.),0.,kick); oCol=vec4(min(c,vec3(45.)),1.); }`,uniforms:{uKick:{value:1},tLogo:{value:i.RIDER?Rv():null},...i.SKIN?{uB:{value:Array.from({length:10},()=>new ce)}}:{}}})}function xf(){return yi({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"in float aA; in float aS; out float vA,vS; out vec2 vP; void main(){ vA=aA; vS=aS; vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:To+_i+"in float vA,vS; in vec2 vP; void main(){ float t=.7+.5*vnoise(vP*22.); oCol=vec4(vec3(.004),clamp(vA*t*smoothstep(1.,.65,abs(vS)),0.,.82)); }"})}function yf(){return yi({transparent:!0,depthWrite:!1,vertexShader:"in vec4 iP; in vec4 iQ; out vec2 vU; out float vA,vK; out vec3 vW; void main(){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iQ.y),s=sin(iQ.y); vec2 p=mat2(c,s,-s,c)*position.xy; vW=iP.xyz+(R*p.x+U*p.y)*iP.w; vU=position.xy; vA=iQ.x; vK=iQ.z; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Gi+_i+`in vec2 vU; in float vA,vK; in vec3 vW; void main(){ float r=length(vU); float n=fbm(vU*1.9+vK*37.); float a=smoothstep(1.,.1,r+(n-.5)*.9)*vA; if(a<.004) discard; vec4 cm=cityMap(vW,vec3(0.)); vec3 V=normalize(cameraPosition-vW); float ph=.35+1.4*pow(max(dot(-V,uSunDir),0.),4.);
      vec3 L=vW-uHeadP; vec3 c=envDiff(vec3(0,1,0))*cm.a*.75+cm.rgb*uLamp*.4+uSunCol*.16*ph*sunShadow(vW,vec3(0,1,0))+uTailC*.3/(.4+dot(vW-uTailP,vW-uTailP)); oCol=vec4(c*(.75+.4*n),a); }`})}var Va=Math.min,Ga=Math.max,tr=Math.abs,Mf=Math.hypot,Br=(i,t=0,e=1)=>Va(e,Ga(t,i)),Ha=(i,t,e)=>i+(t-i)*e,Qe=(i,t,e)=>{let n=Br((e-i)/(t-i));return n*n*(3-2*n)},Pv=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),xs=i=>{let t=i-Math.floor(i),e=1-tr(2*t-1);return e*Math.sqrt(e)},ei=10,_f=new Float64Array(5);function Hr(i,t){let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=Qe(0,1,(t-n[0])/(s[0]-n[0]))*.5+Br((t-n[0])/(s[0]-n[0]))*.5;for(let o=0;o<5;o++)_f[o]=Ha(n[o+1]||0,s[o+1]||0,r);return _f}function Vr(i,t,e,n){let s=e[0],r=t-e[4],o=r>0?e[1]:e[2],a=tr(i-e[3])/s,c=tr(r)/o,l=(a**n+c**n)**(1/n);return l<.001?-Va(s,o):(l-1)/Mf((a/l)**(n-1)/s,(c/l)**(n-1)/o)}var Iv=[[-.06,.139,.102,.098],[.02,.14,.1,.096],[.09,.143,.104,.1],[.17,.163,.11,.112],[.25,.184,.114,.122],[.31,.192,.108,.122],[.36,.178,.092,.112],[.42,.13,.075,.09]],Lv=[[-.11,.118,.085,.105],[-.05,.137,.098,.104],[.03,.14,.1,.116],[.09,.142,.1,.102],[.15,.134,.1,.097]],Dv=i=>.045*Math.sqrt(Br((i-.165)/.16))+.006*Qe(.3,.44,i);function Uv(i,t,e){let n=Vr(i,e,Hr(Iv,t),3.1);n=ln(n,t-(.405-.3*Ga(0,i-.05)),.035),n=ln(n,-(t+.07),.02),n=Ke(n,Ln(i-.15+(t-.23)*-.22,t-.215,e+.05,.036,.115,.052,.026),.035);{let a=i-.092,c=e+.103,l=.94*a-.34*c,h=.34*a+.94*c;n=Ke(n,Ln(l,t-.292,h,.062,.078,.018,.014),.034)}n=Ke(n,Ln(i-.078,t-.262,e-.094,.074,.052,.022,.016),.024),n=Ke(n,Wa(i,t,e,[.03,.44,-.016],[.178,.372,-.022],.05,.042),.04),n=Ke(n,Wa(i,t,e,[0,.36,-.012],[0,.474,.014],.072,.065),.035);let s=e<0?1:0;return n-=s*(.005*Qe(.007,-.003,i-Dv(t))*Qe(.15,.17,t)*Qe(.47,.44,t)),n+=s*.0065*Pv(i,0,.02)*Qe(.16,.1,t)*Qe(0,.04,t),n-=.0048*xs((t*1.25+e*.9)*21)*Qe(.075,.125,i)*Qe(.02,.06,t)*Qe(.2,.13,t),n-=(1-s)*.0042*xs((t-i*.7)*20)*Qe(.03,.08,t)*Qe(.21,.15,t),n}function Nv(i,t,e){let n=Vr(i,e,Hr(Lv,t),2.8);n=ln(n,t-.16,.02),n=ln(n,-(t+.092),.03);let s=Qe(0,-.05,e);return n=Ke(n,qa(i-.056,t+.02,e+.04,.064,.092,.062),.07),n=Ke(n,Wa(i,t,e,[.05,.055,-.044],[.086,-.04,-.03],.04,.046),.06),n-=s*.0022*xs((t-i*.9)*17)*Qe(-.03,-.07,t),n-=.0045*xs((t+i*.8)*19)*(e>0?1:0)*Qe(-.09,-.04,t)*Qe(.09,.04,t),n}var Fv=[[-.06,.052,.054,.056],[0,.064,.06,.064],[.05,.066,.06,.066],[.11,.056,.055,.06],[.17,.05,.054,.056],[.23,.046,.048,.05],[.3,.044,.044,.046]];function zv(i,t,e){let n=Vr(i,e,Hr(Fv,t),2.7);return n=ln(n,-(t+.058),.035),n=ln(n,t-.312,.025),n=Ke(n,Ln(i-.026,t-.03,e+.002,.046,.06,.05,.024),.022),n=Ke(n,Ln(i,t-.15,e-.026,.03,.055,.026,.018),.02),n=Ke(n,Ln(i-.008,t-.14,e+.036,.03,.06,.022,.016),.02),n-.005*xs((t+e*.5)*21)*Qe(.17,.21,t)*Qe(.3,.27,t)*(e>0?1:.35)}var Ov=[[-.04,.044,.044,.046],[.02,.048,.046,.05],[.07,.05,.047,.05],[.13,.043,.042,.044],[.2,.034,.035,.035],[.27,.03,.032,.031]];function kv(i,t,e){let n=Vr(i,e,Hr(Ov,t),2.7);return n=ln(n,-(t+.044),.03),n=ln(n,t-.268,.01),n=Ke(n,Ln(i-.012,t-.07,e+.01,.038,.072,.034,.02),.02),n-.005*xs((t-e*.6)*21)*Qe(0,.03,t)*Qe(.11,.07,t)*(e>0?1:0)}var Bv=[[-.08,.07,.078,.08],[0,.081,.086,.088],[.1,.089,.09,.09,0,.002],[.2,.08,.086,.078,0,.004],[.29,.067,.072,.066,0,.003],[.37,.058,.062,.058],[.47,.054,.058,.052]];function Hv(i,t,e){let n=Vr(i,e,Hr(Bv,t),2.7);return n=ln(n,-(t+.085),.04),n=ln(n,t-.47,.03),n=Ke(n,Ln(i-.034,t-.19,e-.03,.042,.13,.046,.026),.022),n=Ke(n,Ln(i+.028,t-.27,e-.04,.03,.065,.034,.02),.022),n=Ke(n,Ln(i,t-.428,e-.012,.052,.046,.05,.022),.018),n-.006*xs((t-e*.9)*17)*Qe(-.03,.01,t)*Qe(.12,.06,t)*(e>0?1:.3)-.005*xs((t+e*.5)*19)*(e<0?1:0)*Qe(.3,.34,t)*Qe(.45,.42,t)}var Vv=[[-.05,.05,.05,.046],[.02,.055,.052,.052],[.09,.056,.048,.066,0,-.004],[.15,.055,.046,.07,0,-.006],[.22,.049,.044,.058,0,-.004],[.3,.044,.044,.046],[.36,.044,.044,.046]];function Gv(i,t,e){let n=Vr(i,e,Hr(Vv,t),2.6);return n=ln(n,-(t+.052),.03),n=ln(n,t-.345,.01),n=Ke(n,ln(Ln(i,t-.115,e-.03,.036,.115,.026,.01),tr(i)*.8+e-.074,.006),.014),n=Ke(n,Ln(i+.018,t-.125,e+.044,.026,.07,.026,.018),.02),n-.005*xs((t-e*.7)*19)*Qe(.01,.04,t)*Qe(.1,.07,t)*(e<0?1:0)}function bf(i,t,e=.01){let n=[0,1,2,4,6,8].map($=>i[$].clone().invert().elements),s=new Float64Array(6),r=[Nv,Uv,zv,kv,Hv,Gv],o=[[-.05,.1,.235],[.02,.44,.275],[0,.28,.115],[0,.25,.085],[0,.43,.145],[0,.34,.11]],a=new Float64Array(6),c=($,H,Y)=>{let I=tr($),ft=9;for(let wt=0;wt<6;wt++){let w=n[wt],b=o[wt],Q=w[0]*I+w[4]*H+w[8]*Y+w[12],st=w[1]*I+w[5]*H+w[9]*Y+w[13],dt=w[2]*I+w[6]*H+w[10]*Y+w[14],ot=st-Br(st,b[0],b[1]);a[wt]=Math.sqrt(Q*Q+ot*ot+dt*dt)-b[2],ft=Va(ft,a[wt]+.16)}let ht=9;for(let wt=0;wt<6;wt++){if(a[wt]>ht+.07||a[wt]>ft+.07){s[wt]=a[wt];continue}let w=n[wt],b=w[0]*I+w[4]*H+w[8]*Y+w[12],Q=w[1]*I+w[5]*H+w[9]*Y+w[13],st=w[2]*I+w[6]*H+w[10]*Y+w[14];s[wt]=wt<2?r[wt](tr(b),Q,st):r[wt](-b,Q,st),s[wt]<ht&&(ht=s[wt])}let _t=Ke(s[0],s[1],.045),bt=Ke(s[2],s[3],.026),Ct=Ke(s[4],s[5],.02);return _t=Ke(_t,Ct,.034),Va(Ke(_t,s[2],.04),bt)},l=[-.46,.22,-.62],h=[.46,1.5,.42],p=[0,1,2].map($=>Math.ceil((h[$]-l[$])/e/4)*4+1),[u,d,v]=p,M=new Float32Array(u*d*v).fill(1),x=new Int32Array(u*d*v).fill(-1),f=($,H,Y)=>(Y*d+H)*u+$,A=e*3.47*1.25+.012,_=new Uint8Array((u-1>>2)*(d-1>>2)*(v-1>>2)),m=u-1>>2,N=d-1>>2,P=new Uint8Array(M.length);for(let $=0;$<v-1;$+=4)for(let H=0;H<d-1;H+=4)for(let Y=u-5;Y>=0;Y-=4){if(Y+4<=u>>1){let ht=_[(($>>2)*N+(H>>2))*m+(u-5-Y>>2)];_[(($>>2)*N+(H>>2))*m+(Y>>2)]=ht;for(let _t=$;_t<=$+4;_t++)for(let bt=H;bt<=H+4;bt++)for(let Ct=Y;Ct<=Y+4;Ct++){let wt=f(Ct,bt,_t);P[wt]||(M[wt]=M[f(u-1-Ct,bt,_t)],ht&&(P[wt]=1))}continue}let I=c(l[0]+(Y+2)*e,l[1]+(H+2)*e,l[2]+($+2)*e),ft=tr(I)<A;_[(($>>2)*N+(H>>2))*m+(Y>>2)]=ft?1:0;for(let ht=$;ht<=$+4;ht++)for(let _t=H;_t<=H+4;_t++)for(let bt=Y;bt<=Y+4;bt++){let Ct=f(bt,_t,ht);P[Ct]||(ft?(M[Ct]=c(l[0]+bt*e,l[1]+_t*e,l[2]+ht*e),P[Ct]=1):M[Ct]=I)}}let U=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],k=new Float32Array(8),g=[],y=[],T=[],F=[],C=e*.45,L=[],X=[0,1,3,2,5,4,7,6,9,8];for(let $=0;$<v-1;$++)for(let H=0;H<d-1;H++)for(let Y=u-2;Y>=0;Y--){if(Y<u-1>>1){let lt=x[f(u-2-Y,H,$)];if(lt>=0){x[f(Y,H,$)]=g.length;let St=g[lt],Rt=y[lt];g.push([-St[0],St[1],St[2]]),y.push([-Rt[0],Rt[1],Rt[2]]),T.push(T[lt]),F.push(Float32Array.from(X,qt=>F[lt][qt]))}continue}if(!_[(($>>2)*N+(H>>2))*m+(Y>>2)])continue;let I=0;for(let lt=0;lt<8;lt++)k[lt]=M[f(Y+(lt&1),H+(lt>>1&1),$+(lt>>2))],k[lt]<0&&(I|=1<<lt);if(I===0||I===255)continue;let ft=0,ht=0,_t=0,bt=0;for(let[lt,St]of U)if(k[lt]<0!=k[St]<0){let Rt=k[lt]/(k[lt]-k[St]);ft+=Ha(lt&1,St&1,Rt),ht+=Ha(lt>>1&1,St>>1&1,Rt),_t+=Ha(lt>>2,St>>2,Rt),bt++}ft=l[0]+(Y+ft/bt)*e,ht=l[1]+(H+ht/bt)*e,_t=l[2]+($+_t/bt)*e;let Ct=0,wt=0,w=0,b=1;for(let lt=0;lt<2&&(Ct=c(ft+C,ht,_t)-c(ft-C,ht,_t),wt=c(ft,ht+C,_t)-c(ft,ht-C,_t),w=c(ft,ht,_t+C)-c(ft,ht,_t-C),b=Mf(Ct,wt,w)||1,!lt);lt++){let St=Br(c(ft,ht,_t)/(b/(2*C)),-e*.6,e*.6);ft-=Ct/b*St,ht-=wt/b*St,_t-=w/b*St}Ct/=b,wt/=b,w/=b;let Q=0,st=1;for(let lt of[.014,.035,.07,.12])Q+=Ga(0,lt-c(ft+Ct*lt,ht+wt*lt,_t+w*lt))/lt*st,st*=.75;c(ft,ht,_t);let dt=ft>=0?0:1,ot=new Float32Array(ei),Tt=[0,1,2+dt,4+dt,6+dt,8+dt],ut=0;for(let lt=1;lt<6;lt++)s[lt]<s[ut]&&(ut=lt);let vt=[[0,1,4],[1,0,2],[2,1,3],[3,2],[4,0,5],[5,4]][ut],Ut=0;for(let lt of vt){let St=Math.exp(-(s[lt]-s[ut])/.012);ot[Tt[lt]]=St,Ut+=St}for(let lt=0;lt<ei;lt++)ot[lt]/=Ut;x[f(Y,H,$)]=g.length,g.push([ft,ht,_t]),y.push([Ct,wt,w]),T.push(Br(1-Q*.4,.12,1)),F.push(ot)}let D=($,H,Y,I)=>{$<0||H<0||Y<0||I<0||L.push([$,H,Y],[$,Y,I])},j=($,H,Y,I,ft)=>ft?D($,I,Y,H):D($,H,Y,I);for(let $=1;$<v-1;$++)for(let H=1;H<d-1;H++)for(let Y=1;Y<u-1;Y++){let I=x[f(Y,H,$)];if(I<0)continue;let ft=M[f(Y,H,$)]<0;ft!==M[f(Y+1,H,$)]<0&&j(I,x[f(Y,H-1,$)],x[f(Y,H-1,$-1)],x[f(Y,H,$-1)],!ft),ft!==M[f(Y,H+1,$)]<0&&j(I,x[f(Y,H,$-1)],x[f(Y-1,H,$-1)],x[f(Y-1,H,$)],!ft),ft!==M[f(Y,H,$+1)]<0&&j(I,x[f(Y-1,H,$)],x[f(Y-1,H-1,$)],x[f(Y,H-1,$)],!ft)}let R=g.length,q=[];{let $=new Set;for(let H of L)for(let Y=0;Y<3;Y++){let I=H[Y],ft=H[(Y+1)%3],ht=I<ft?I*R+ft:ft*R+I;$.has(ht)||($.add(ht),q.push(I,ft))}}let G=new Float32Array(R*ei),Z=new Float32Array(R*ei);F.forEach(($,H)=>G.set($,H*ei));let S=new Float32Array(R).fill(1);for(let $ of q)S[$]++;for(let $=0;$<14;$++){Z.set(G);for(let H=0;H<q.length;H+=2){let Y=q[H]*ei,I=q[H+1]*ei;for(let ft=0;ft<ei;ft++)Z[Y+ft]+=G[I+ft],Z[I+ft]+=G[Y+ft]}for(let H=0;H<R;H++){let Y=1/S[H];for(let I=0;I<ei;I++)Z[H*ei+I]*=Y}[G,Z]=[Z,G]}let E=F.map(($,H)=>G.subarray(H*ei,(H+1)*ei)).map($=>{let H=[...$.keys()].sort((I,ft)=>$[ft]-$[I]).slice(0,4),Y=H.reduce((I,ft)=>I+$[ft],0);return[H,H.map(I=>$[I]/Y)]}),z=F.map($=>$.indexOf(Ga(...$))),W=new $e({...Vn,aRest:3,aBi:4,aBw:4}),V=new Map,rt=i.map($=>$.clone().invert()),it=new tt,et=($,H)=>{let Y=$*16+H,I=V.get(Y);if(I!==void 0)return I;it.set(...g[$]).applyMatrix4(rt[H]);let ft=t(H);return I=W.v({position:g[$],normal:y[$],uv:[0,0],aCol:ft[0],aMat:ft[1],aAO:T[$],aRest:[it.x,it.y,it.z],aBi:E[$][0],aBw:E[$][1]}),V.set(Y,I),I};for(let $ of L){let H=$.map(I=>z[I]),Y=H[0]===H[1]||H[0]===H[2]?H[0]:H[1];W.tri(...$.map(I=>et(I,Y)))}return{buf:W,field:c,inv:rt}}var Wi=Math.hypot,Sf=Math.min,Gr=Math.max,Ae=i=>(i-185)/430-.677,Ee=i=>(612-i)/430,Ya=i=>(i+.677)*430+185,wf=i=>612-i*430;function Wr(i,t=2,e=!0){let n=i.map(s=>[s[0],s[1],s[2]||0]);for(let s=0;s<t;s++){let r=[],o=n.length;for(let a=0;a<(e?o:o-1);a++){let c=n[a],l=n[(a+1)%o];c[2]||!e&&a===0?r.push(c):r.push([c[0]*.75+l[0]*.25,c[1]*.75+l[1]*.25,0]),!l[2]&&(e||a<o-2)?r.push([c[0]*.25+l[0]*.75,c[1]*.25+l[1]*.75,0]):!e&&a===o-2&&r.push(l)}n=r}return n}var Ef=i=>i.filter((t,e)=>{let n=i[(e+1)%i.length];return Wi(t[0]-n[0],t[1]-n[1])>1e-5}),Wv=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},qv=(i,t)=>{let e=Wi(t[0]-i[0],t[1]-i[1])||1;return[(t[1]-i[1])/e,-(t[0]-i[0])/e]},Xa=(i,t,e,n)=>{let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=(o[t]-e)*n,l=(a[t]-e)*n;if(c>=0&&s.push(o),c>=0!=l>=0){let h=c/(c-l);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s};function pe(i,t,e){let n=e.it??2,s=Ef(Wr(t,n).map(_=>[Ae(_[0]),Ee(_[1])]));Wv(s)<0&&s.reverse();let r=s.length,o=typeof e.w=="function"?(_,m)=>e.w(Ya(m),wf(_)):()=>e.w,a=typeof e.m=="function"?(_,m)=>e.m(Ya(m),wf(_)):()=>e.m,[c,l]=e.bev||[.006,.006],h=e.steps||1,p=e.rim,u=e.side?[e.side]:[1,-1],d=s.map((_,m)=>qv(_,s[(m+1)%r])),v=s.map((_,m)=>{let N=d[(m+r-1)%r],P=d[m],U=N[0]+P[0],k=N[1]+P[1],g=Wi(U,k)||1;U/=g,k/=g;let y=Gr(.5,U*P[0]+k*P[1]);return[U,k,1/y,N[0]*P[0]+N[1]*P[1]<.8]}),M=_=>s.map((m,N)=>[m[0]-v[N][0]*v[N][2]*_,m[1]-v[N][1]*v[N][2]*_]),x=(_,m)=>{let P=(o(_+.004,m)-o(_-.004,m))/.008,U=(o(_,m+.004)-o(_,m-.004))/(2*.004),k=Wi(1,P,U);return[1/k,-P/k,-U/k]},f=i.idx.length,A=(_,m,N,P,U,k)=>i.v({position:[_*m,N,P],normal:[_*U[0],U[1],U[2]],uv:[P,N],aCol:k[0],aMat:k[1],aAO:1});for(let _ of u){let m=M(c),N=e.h||.016,P=1e9,U=-1e9,k=1e9,g=-1e9;for(let E of m)P=Sf(P,E[0]),U=Gr(U,E[0]),k=Sf(k,E[1]),g=Gr(g,E[1]);let y=new Map,T=(E,z)=>{let W=Math.round(E*2e5)+"_"+Math.round(z*2e5),V=y.get(W);return V===void 0&&(V=A(_,o(z,E),z,E,x(z,E),a(z,E)),y.set(W,V)),V},F=Math.ceil((U-P)/N),C=Math.ceil((g-k)/N);for(let E=0;E<F;E++){let z=Xa(Xa(m,0,P+E*N,1),0,P+(E+1)*N,-1);if(!(z.length<3))for(let W=0;W<C;W++){let V=Ef(Xa(Xa(z,1,k+W*N,1),1,k+(W+1)*N,-1));if(V.length<3)continue;let rt=V.map(it=>new Lt(it[0],it[1]));for(let it of Fi.triangulateShape(rt,[]))i.idx.push(...it.map(et=>T(V[et][0],V[et][1])))}}let L=E=>{let z=E/h*Math.PI/2;return h===1?{r:c*(1-E),d:l*E}:{r:c*(1-Math.sin(z)),d:l*(1-Math.cos(z)),th:z}},X=(E,z,W,V,rt,it,et)=>{for(let $=0;$<r;$++){let H=($+1)%r,Y=d[$],I=v[$][3]?Y:v[$],ft=v[H][3]?Y:v[H];if(Wi(s[H][0]-s[$][0],s[H][1]-s[$][1])<1e-6)continue;let ht=[[E,z,$,I,rt],[E,z,H,ft,rt],[W,V,H,ft,it],[W,V,$,I,it]].map(([_t,bt,Ct,wt,w])=>A(_,bt(Ct),_t[Ct][1],_t[Ct][0],w(wt,Ct),et(Ct)));i.idx.push(ht[0],ht[1],ht[2],ht[0],ht[2],ht[3])}},D=M(c*.5).map(E=>o(E[1],E[0])),j=s.map(E=>p||a(E[1],E[0])),R=(E,z,W,V)=>{let rt=x(m[z][1],m[z][0]),it=[rt[0]*W,rt[1]*W+E[1]*V,rt[2]*W+E[0]*V],et=Wi(...it);return[it[0]/et,it[1]/et,it[2]/et]},q=m.map(E=>o(E[1],E[0]));for(let E=0;E<h;E++){let z=L(E),W=L(E+1),V=h===1?.785:z.th,rt=h===1?.785:W.th;X(M(z.r),it=>(E?D[it]:q[it])-z.d,M(W.r),it=>D[it]-W.d,(it,et)=>R(it,et,Math.cos(V),Math.sin(V)),(it,et)=>R(it,et,Math.cos(rt),Math.sin(rt)),it=>j[it])}let G=D.map(E=>E-l),Z=e.crown||0,S=e.inner!==void 0?1:Z?4:1,B=E=>1-(1-E)**2;for(let E=0;E<S;E++){let z=E/S,W=(E+1)/S,V=et=>e.inner??0,rt=et=>s.map(($,H)=>[$[0]+v[H][0]*Z*B(et),$[1]+v[H][1]*Z*B(et)]),it=et=>($,H)=>{let Y=Z?2*Z*(1-et)/Gr(.03,G[H]):0,I=Wi(1,Y);return[Y/I,$[1]/I,$[0]/I]};X(rt(z),et=>G[et]+(V(et)-G[et])*z,rt(W),et=>G[et]+(V(et)-G[et])*W,it(z),it(W),et=>j[et])}if(e.inner!==void 0){let E=s.map(W=>new Lt(W[0],W[1])),z=s.map(W=>A(_,e.inner,W[1],W[0],[-1,0,0],p||a(W[1],W[0])));for(let W of Fi.triangulateShape(E,[]))i.idx.push(...W.map(V=>z[V]))}}Ps(i,f)}function Ps(i,t=0){let e=i.d.position,n=i.d.normal,s=i.idx;for(let r=t;r<s.length;r+=3){let[o,a,c]=[s[r]*3,s[r+1]*3,s[r+2]*3],l=e[a]-e[o],h=e[a+1]-e[o+1],p=e[a+2]-e[o+2],u=e[c]-e[o],d=e[c+1]-e[o+1],v=e[c+2]-e[o+2];if((h*v-p*d)*(n[o]+n[a]+n[c])+(p*u-l*v)*(n[o+1]+n[a+1]+n[c+1])+(l*d-h*u)*(n[o+2]+n[a+2]+n[c+2])<0){let x=s[r+1];s[r+1]=s[r+2],s[r+2]=x}}}var Xv={4:[[0,4,0,1.4,2,1.4],[1.6,2.4,1.6,0]],0:[[0,0,0,4,2.2,4,2.2,0,0,0]],1:[[.6,4,.6,0]],S:[[2,4,0,4,0,2,2,2,2,0,0,0]],V:[[0,4,1,0,2,4]],A:[[0,0,1,4,2,0],[.5,1.3,1.5,1.3]],R:[[0,0,0,4,2,4,2,2,0,2],[1,2,2,0]],T:[[0,4,2,4],[1,4,1,0]],P:[[0,0,0,4,2,4,2,2,0,2]],I:[[1,4,1,0]],L:[[0,4,0,0,2,0]],E:[[2,4,0,4,0,0,2,0],[0,2,1.6,2]],N:[[0,0,0,4,2,0,2,4]],H:[[0,0,0,4],[2,0,2,4],[0,2,2,2]],U:[[0,4,0,0,2,0,2,4]],Q:[[0,0,0,4,2,4,2,0,0,0],[1.3,1,2.4,-.6]],W:[[0,4,.5,0,1,3,1.5,0,2,4]]};function qr(i,t,e,n,s,r,o,a,c,l=.55,h=3.1,p=1){let u=s/4,d=Math.cos(r),v=Math.sin(r),M=i.idx.length,x=a<0?1:-1,f=0;for(let A of t){for(let _ of Xv[A]||[])for(let m=0;m<_.length-2;m+=2){let[N,P,U,k]=[_[m],_[m+1],_[m+2],_[m+3]],g=Wi(U-N,k-P),y=(U-N)/g*l/2,T=(k-P)/g*l/2;N-=y,P-=T,U+=y,k+=T;let F=[[N-T,P+y],[N+T,P-y],[U+T,k-y],[U-T,k+y]].map(([C,L])=>{let X=(f+C)*u*p,D=(4-L)*u,j=e+x*(X*d-D*v),R=n+X*v+D*d;return i.v({position:[a*o(j,R),Ee(R),Ae(j)],normal:[a,0,0],uv:[0,0],aCol:c[0],aMat:c[1],aAO:1})});i.idx.push(F[0],F[1],F[2],F[0],F[2],F[3])}f+=(A==="1"||A==="I")&&p>1?1.9:h}Ps(i,M)}function Ro(i,t,e=1.25,n=.0135,s=[-.45,0,-1.08],r=[68,104,152]){let o=new Uint8Array(r[0]*r[1]*r[2]),a=(l,h,p)=>{let u=(l-s[0])/n|0,d=(h-s[1])/n|0,v=(p-s[2])/n|0;return u<0||d<0||v<0||u>=r[0]||d>=r[1]||v>=r[2]?-1:(v*r[1]+d)*r[0]+u};for(let l of i){let h=l.d.position,p=l.idx;for(let u=0;u<p.length;u+=3){let d=p[u]*3,v=p[u+1]*3,M=p[u+2]*3,x=Gr(Wi(h[v]-h[d],h[v+1]-h[d+1],h[v+2]-h[d+2]),Wi(h[M]-h[d],h[M+1]-h[d+1],h[M+2]-h[d+2]),Wi(h[M]-h[v],h[M+1]-h[v+1],h[M+2]-h[v+2])),f=Math.ceil(x/n)||1;for(let A=0;A<=f;A++)for(let _=0;_<=f-A;_++){let m=A/f,N=_/f,P=1-m-N,U=a(h[d]*P+h[v]*m+h[M]*N,h[d+1]*P+h[v+1]*m+h[M+1]*N,h[d+2]*P+h[v+2]*m+h[M+2]*N);U>=0&&(o[U]=1)}}}let c=[];for(let l=0;l<30;l++){let h=1-(l+.5)/15,p=Math.sqrt(1-h*h),u=l*2.39996;c.push([Math.cos(u)*p,h,Math.sin(u)*p])}for(let l of t){let h=l.d.position,p=l.d.normal,u=l.d.aAO;for(let d=0;d<u.length;d++){let v=h[d*3],M=h[d*3+1],x=h[d*3+2],f=p[d*3],A=p[d*3+1],_=p[d*3+2],m=0,N=0;for(let P of c){let U=P[0]*f+P[1]*A+P[2]*_;if(!(U<.15)){N+=U;for(let k=1;k<8;k++){let g=n*(.7+k),y=a(v+f*n*1.3+P[0]*g,M+A*n*1.3+P[1]*g,x+_*n*1.3+P[2]*g);if(y>=0&&o[y]){m+=U*(1-k/10);break}}}}u[d]*=Gr(.1,1-m/N*e)}}}var Be=tt,If=Math.hypot,Ls=Math.min,hn=Math.max,Mi=Math.abs,Is=Math.PI,sn=(i,t=0,e=1)=>Ls(e,hn(t,i)),Le=(i,t,e)=>i+(t-i)*e,_n=(i,t,e)=>{let n=sn((e-i)/(t-i));return n*n*(3-2*n)},Tf=(i,t,e)=>Math.exp(-(((i-t)/e)**2));var Yv=i=>612-i*430;function Af(i,t){let e=n=>{let s=0;for(;s<i.length-2&&n>i[s+1][0];)s++;let r=i[hn(0,s-1)],o=i[s],a=i[s+1],c=i[Ls(i.length-1,s+2)],l=sn((n-o[0])/(a[0]-o[0]));return o.map((h,p)=>{let u=(a[p]-r[p])/(a[0]-r[0]||1)*(a[0]-o[0]),d=(c[p]-o[p])/(c[0]-o[0]||1)*(a[0]-o[0]),v=l*l,M=v*l;return(2*M-3*v+1)*h+(M-2*v+l)*u+(3*v-2*M)*a[p]+(M-v)*d})};return(n,s,r=0)=>{let o=e(s),a=Math.cos(n),c=Math.sin(n),l=2/(o[6]||2.4),h=hn(.002,o[1]),p=hn(.002,c>0?o[2]:o[3]),u=h*Math.sign(a)*Mi(a)**l,d=p*Math.sign(c)*Mi(c)**l,v=u/(h*h),M=d/(p*p),x=If(v,M)||1;v/=x,M/=x;let f=r+(t?t(n,s,u,d):0);return[u+(o[4]||0)+v*f,s,d+(o[5]||0)+M*f]}}function Rf(i,t,e,n,s,r,o,a=3){let c=[];for(let d=0;d<=r;d++)for(let v=0;v<=s;v++)c.push(t(v/s*2*Is,Le(e,n,d/r)));let l=i.n,h=i.idx.length,p=s+1,u=(d,v)=>[d[0]-v[0],d[1]-v[1],d[2]-v[2]];for(let d=0;d<=r;d++)for(let v=0;v<=s;v++){let M=c[d*p+v],x=u(c[d*p+(v+1>s?1:v+1)],c[d*p+(v?v-1:s-1)]),f=u(c[Ls(r,d+1)*p+v],c[hn(0,d-1)*p+v]),A=[f[1]*x[2]-f[2]*x[1],f[2]*x[0]-f[0]*x[2],f[0]*x[1]-f[1]*x[0]],_=If(...A)||1;A=A.map(P=>P/_);let m=v/s*2*Is;A[0]*Math.cos(m)+A[2]*Math.sin(m)<0&&(A=A.map(P=>-P));let N=o(m,M[1],M[0],M[2]);i.v({position:M,normal:A,uv:[v/s,M[1]],aCol:N[0],aMat:N[1],aAO:1})}for(let d=0;d<r;d++)for(let v=0;v<s;v++){let M=l+d*p+v;i.quad(M,M+p,M+p+1,M+1)}for(let[d,v,M]of[[1,0,-1],[2,r,1]])if(a&d){let x=[0,0,0];for(let _=0;_<s;_++)for(let m=0;m<3;m++)x[m]+=c[v*p+_][m]/s;let f=o(0,x[1],x[0],x[2]),A=i.v({position:x,normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1});for(let _=0;_<s;_++){let m=l+v*p+_,N=i.v({position:c[v*p+_],normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1});_===s-1&&i.v({position:c[v*p],normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1}),i.tri(A,N,N+1)}}Ps(i,h)}function Xr(i,t,e,n,s,r){let o=new Ur(new gs(t.map(a=>new Lt(a[0],a[1]))),{depth:e,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:1});Mn(i,o,s,r,1)}var xh=(i,t=-.2)=>Ro([i],[i],1,.0125,[-.32,t,-.32],[52,80,52]),Cf=(i,t=1)=>[[1,1,1],[i,.52,t,8]];function Pf(i,t,e,n){let s=(r,o=20)=>Array.from({length:o},(a,c)=>[Math.cos(c/o*6.2832)*r,Math.sin(c/o*6.2832)*r]);Xr(i,s(t),.01,.006,J.armor,e),n&&Xr(i,s(t*.9),.015,.0025,J.sRed,e),Xr(i,s(t*.78),.0165,.003,J.armor,e),Xr(i,[[-t*.46,t*.34],[0,t*.16],[t*.46,t*.34],[t*.3,-t*.06],[0,-t*.48],[-t*.3,-t*.06]].map(r=>[-r[0],-r[1]]),.0205,.0012,J.sWhite,e)}function Lf({mesh:i,flesh:t,body:e,steerIn:n,PIV:s}){let r=new fn,o=new fn,a=new fn;e.add(r),r.add(o),o.add(a),o.position.set(0,.115,-.008);{let w=new $e(Vn);a.position.set(0,.434,.024),a.scale.setScalar(.93),Rf(w,Af([[-.03,.052,.05,.055,0,0,2],[.03,.054,.052,.056,0,.004,2],[.08,.056,.054,.058,0,.008,2]]),-.03,.08,20,6,()=>J.pants2);let b=(st,dt,ot)=>ln(ln(Mi(dt-.15+(ot-.1)*.1)-.043,-(ot-.03-Mi(st)*.1),.006),Mi(st)-.2,.002),Q=(st,dt,ot)=>{let Tt=Mi(st),ut=qa(st,dt-.15,ot+.004,.124,.134,.146);return ut=Ke(ut,Ln(st,dt-.16,ot+.072,.078,.07,.078,.03),.05),ut=Ke(ut,ln(Ln(st,dt-.078,ot-.07,.088,.04,.088,.03),Tt*.62+(ot-.1)*.8-.062,.012),.022),ut=ln(ut,-(dt-.036-ot*.1),.006),ut=Ke(ut,ln(Ln(st,dt-.236,ot+.115,.052,.01,.05,.006),-(dt-.222),.004),.012),ut=Ke(ut,ln(Ln(Tt-.036,dt-.28,ot-.012,.012,.012,.058,.005),dt-.292,.003),.006),ln(ut,-ln(b(st,dt,ot),-(ut+.009),.002),.002)};Df(w,Q,[-.15,.01,-.18],[.15,.312,.19],.0078,(st,dt,ot)=>{let Tt=Mi(st),ut=dt-.15+(ot-.1)*.1;return Mi(ut)<.0445&&ot>.026?J.helmetB:dt<.05?J.helmetB:dt<.095-ot*.12?J.helmetB:dt-.17>Mi(ot+.02)*-.2&&Tt<.018?J.helmetB:dt-.125+ot*.32<0&&ot<.04?J.helmetB:J.helmet});for(let st of[-1,1]){let dt=[];for(let ot=0;ot<=16;ot++){let Tt=Le(Is,1.22,ot/16),ut=.05,vt=.22;for(let Ut=0;Ut<18;Ut++){let lt=(ut+vt)/2,St=Math.cos(Tt)*lt;Q(st*Math.sin(Tt)*lt,.125-St*.32,St)<0?ut=lt:vt=lt}dt.push([st*Math.sin(Tt)*(ut+6e-4),.125-Math.cos(Tt)*ut*.32,Math.cos(Tt)*(ut+6e-4)])}an(w,dt,.0052,J.sRed,40,6,1)}{let ot=w.n,Tt=w.idx.length;for(let ut=0;ut<=8;ut++)for(let vt=0;vt<=36;vt++){let Ut=Le(-1.38,1.38,vt/36),lt=Le(-.31,.33,ut/8),St=[Math.sin(Ut)*Math.cos(lt)*.1255,.15-(Math.cos(Ut)*.144-.1)*.1+Math.sin(lt)*.134,-.004+Math.cos(Ut)*Math.cos(lt)*.1475];w.v({position:St,normal:[Math.sin(Ut)*Math.cos(lt),Math.sin(lt),Math.cos(Ut)*Math.cos(lt)],uv:[0,0],aCol:J.visor[0],aMat:J.visor[1],aAO:1})}for(let ut=0;ut<8;ut++)for(let vt=0;vt<36;vt++){let Ut=ot+ut*37+vt;w.quad(Ut,Ut+1,Ut+36+2,Ut+36+1)}Ps(w,Tt);for(let ut of[-.32,.34])an(w,Array.from({length:13},(vt,Ut)=>{let lt=Le(-1.36,1.36,Ut/12);return[Math.sin(lt)*Math.cos(ut)*.1275,.15-(Math.cos(lt)*.144-.1)*.1+Math.sin(ut)*.134,-.004+Math.cos(lt)*Math.cos(ut)*.1495]}),.0032,J.helmetB,30,5,1)}for(let st of[-1,1]){oe(w,[st*.112,.15,.012],[st*.131,.15,.012],.024,.02,J.armor,8,1),oe(w,[st*.129,.15,.012],[st*.1325,.15,.012],.009,.008,J.steel,6,1);for(let dt=0;dt<3;dt++)ze(w,st*(.03+dt*.013),.086-dt*.002,.1505-dt*.009,.0045,.01,.004,J.dark,0,st*.5);ze(w,st*.036,.292,.045,.008,.003,.014,J.dark,.28)}for(let st=-1;st<=1;st++)ze(w,st*.024,.168,-.152,.008,.013,.004,J.dark,-.1);xh(w,-.1),i(w.geo(),a)}let c=.285,l=.262,h=.425,p=.425,u=[],d=[.202,.352,-.014],v=[.096,-.032,.01];for(let w of[1,-1]){let b=new $e(Vn),Q=new fn,st=[.293,1.0512,.2795],dt=[.388,1.0512,.237],ot=new Be(dt[0]-st[0],0,dt[2]-st[2]).normalize(),Tt=new Be(-ot.z,0,ot.x).normalize();Tt.z<0&&Tt.negate();let ut=(zt,K,At)=>{let yt=new Be(Le(st[0],dt[0],zt),st[1],Le(st[2],dt[2],zt)).addScaledVector(Tt,Math.cos(At)*K);return[w*yt.x,yt.y+Math.sin(At)*K,yt.z]};for(let zt=0;zt<4;zt++){let K=.16+zt*.235,At=.0285;zt===0?an(b,[ut(K,.044,1.9),ut(K,.05,1.1),ut(K,.068,.55),ut(K,.08,.12),ut(K,.076,-.18)],.0098,J.glove,14,8,1):an(b,[ut(K,.042,2),ut(K,.041,1.25),ut(K,.037,.45),ut(K,At+.003,-.5),ut(K,At,-1.4),ut(K,At,-2.1)],.01-zt*4e-4,J.glove,18,8,1);let Mt=ut(K,.049,1.55);oe(b,Mt,ut(K,.056,1.5),.0088,.006,J.sWhite,6,1)}an(b,[ut(.02,.046,2.6),ut(-.06,.04,3.3),ut(-.02,.032,4.1),ut(.12,.03,4.7)],.0108,J.glove,12,8,1);let vt=[w*.345,1.082,.178];{let zt=ut(.08,.04,1.9),K=ut(.93,.038,1.9),At=ut(.93,.034,3.4),yt=ut(.08,.034,3.4),Mt=(ne,De)=>[vt[0]+ne,vt[1]+De,vt[2]+.004],Dt=[[zt,Mt(-w*.027,.017)],[K,Mt(w*.025,.017)],[At,Mt(w*.025,-.017)],[yt,Mt(-w*.027,-.017)]],Vt=b.idx.length;for(let ne=0;ne<4;ne++){let De=Dt[ne],ve=Dt[(ne+1)%4],rn=[De[0],ve[0],ve[1],De[1]],Gn=new Be(...rn[1]).sub(new Be(...rn[0])),ns=new Be(...rn[3]).sub(new Be(...rn[0])),jn=Gn.cross(ns).normalize(),Dn=new Be(...rn[0]).add(new Be(...rn[2])).multiplyScalar(.5),Si=new Be(...zt).add(new Be(...At)).add(new Be(...Dt[0][1])).add(new Be(...Dt[2][1])).multiplyScalar(.25);jn.dot(Dn.sub(Si))<0&&jn.negate();let tn=rn.map(qi=>b.v({position:qi,normal:[jn.x,jn.y,jn.z],uv:[0,0],aCol:J.leather[0],aMat:J.leather[1],aAO:1}));b.quad(...tn)}for(let ne of Dt.flatMap((De,ve)=>[[De[0],De[1]],[De[0],Dt[(ve+1)%4][0]]]))oe(b,ne[0],ne[1],.0085,.0085,J.leather,7,1);Ps(b,Vt);let ee=[(zt[0]+K[0]+vt[0]*2)/4,(zt[1]+K[1])/4+vt[1]/2+.014,(zt[2]+K[2])/4+vt[2]/2];ze(b,ee[0],ee[1],ee[2]+.004,.027,.005,.021,J.sWhite,-.1,0,0,1),ze(b,ee[0],ee[1]+.005,ee[2]+.004,.017,.003,.013,J.sRed,-.1,0,0,1)}oe(b,[vt[0],vt[1]-.002,vt[2]+.014],[vt[0]+w*.004,vt[1]+.01,vt[2]-.036],.034,.04,J.leather,14,1),oe(b,[vt[0]+w*.001,vt[1]+.003,vt[2]-.006],[vt[0]+w*.002,vt[1]+.006,vt[2]-.018],.0385,.0395,J.armor,14,1),Ro([b],[b],.9,.008,[w>0?.2:-.5,.95,.08],[40,34,40]),n.add(Q),Q.position.set(...vt);let Ut=new $e(Vn),lt=Af([[.28,.05,.05,.052,0,0,2.4],[.34,.049,.049,.052,0,0,2.4],[.4,.045,.05,.048,0,.004,2.4],[.44,.04,.048,.044,0,.008,2.3]],(zt,K)=>-.002*Tf(K,.345,.004));Rf(Ut,lt,.275,.44,26,18,(zt,K,At,yt)=>K<.3?J.leather:yt>.012?J.sWhite:J.leather);for(let zt of[.325,.372]){for(let yt=0;yt<22;yt++){let Mt=yt/22*2*Is;oe(Ut,lt(Mt,zt,.001),lt(Mt+2*Is/22,zt,.001),.0065,.0065,J.leather,4,1)}let K=M(w),At=lt(K>0?0:Is,zt,.004);ze(Ut,At[0],zt,0,.005,.012,.014,J.redD,0,0,0,1)}xh(Ut,-.12);let St=new $e(Vn),Rt=(zt,K,At)=>[Ya(zt),Yv(K),At],qt=zt=>Ae(zt);pe(St,[Rt(-.052,.075,1),Rt(.046,.078,1),Rt(.052,.045),Rt(.075,.008),Rt(.12,-.022),Rt(.168,-.036),Rt(.196,-.056),Rt(.197,-.074,1),Rt(-.07,-.074,1),Rt(-.077,-.045),Rt(-.066,0),Rt(-.058,.04)],{w:(zt,K)=>{let At=qt(zt),yt=Ee(K);return Le(.036,.046,_n(-.02,.11,At))-.02*_n(.14,.2,At)-.012*_n(-.045,.05,yt)*_n(0,.08,At)-.014*_n(-.05,0,yt)*_n(.05,.15,At)+.004*_n(-.05,-.075,yt)},bev:[.013,.014],steps:2,m:(zt,K)=>{let At=qt(zt),yt=Ee(K);return At>.135?J.leather:At<-.035?yt>.012&&yt<.04?J.redD:J.leather:yt<-.028+At*.12?J.sWhite:J.leather},crown:.004,h:.011}),pe(St,[Rt(-.08,-.07,1),Rt(.2,-.07,1),Rt(.201,-.082,1),Rt(.18,-.089,1),Rt(.055,-.089,1),Rt(.04,-.083,1),Rt(.008,-.083,1),Rt(.002,-.1,1),Rt(-.074,-.1,1),Rt(-.081,-.092,1)],{w:zt=>{let K=qt(zt);return Le(.039,.05,_n(-.02,.11,K))-.019*_n(.14,.205,K)-.006*Tf(K,.025,.03)},bev:[.003,.003],m:J.pants2,it:0,h:.012});for(let zt=0;zt<5;zt++){let K=.056+zt*.013,At=.026-zt*.0125;oe(St,[-.022,At,K],[.022,At,K],.0032,.0032,J.pants2,5,1)}ze(St,0,-.02,.128,.024,.004,.022,J.pants2,.32,0,0,1);for(let zt of[-1,1])ze(St,zt*.0415,.022,-.004,.004,.022,.022,J.armor,.1,0,0,1),oe(St,[zt*.042,.024,-.002],[zt*.048,.024,-.002],.008,.007,J.steel,8,1);xh(St,-.14);let Nt=()=>{let zt=new fn;return e.add(zt),zt};i(b.geo(),Q).position.set(-vt[0],-vt[1],-vt[2]);let Qt=[Nt(),i(Ut.geo(),e),i(St.geo(),e)];u.push({s:w,arm:[Nt(),Nt()],hand:Q,leg:Qt,wr:new Be(...vt),off:0})}function M(w){return-w}let x=new Be,f=new Be,A=new Be,_=new Be,m=new Be,N=new ce,P=new ce,U=new Be,k=new Be,g=new Be,y=new Be,T=(w,b,Q,st)=>{_.subVectors(Q,b).normalize(),A.crossVectors(_,st).normalize(),m.crossVectors(A,_),N.makeBasis(A,_,m),w.position.copy(b),w.quaternion.setFromRotationMatrix(N)},F=(w,b,Q,st,dt,ot)=>{let Tt=x.subVectors(b,w),ut=Ls(Tt.length(),(Q+st)*.999);Tt.normalize();let vt=(Q*Q-st*st+ut*ut)/(2*ut),Ut=Math.sqrt(hn(0,Q*Q-vt*vt));return f.copy(dt).addScaledVector(Tt,-dt.dot(Tt)).normalize(),ot.copy(w).addScaledVector(Tt,vt).addScaledVector(f,Ut)},C={},L=(w,b,Q,st,dt)=>{let ot=C[w]||(C[w]=[b,0]);for(let Tt=hn(1,Math.ceil(dt*120)),ut=dt/Tt;Tt--;)ot[1]+=((b-ot[0])*Q*Q-ot[1]*2*st*Q)*ut,ot[0]+=ot[1]*ut;return ot[0]},X=(w,b,Q)=>Math.sin(w*b+Q)*.5+Math.sin(w*b*1.73+Q*2.1)*.3+Math.sin(w*b*2.91+Q*.7)*.2,D=0,j=null,R=0,q=0,G=0,Z=0,S=0,B=0,E={t:2,y:0,p:0,hold:0},z=new ce,W=new In,V=new In,rt=new Be,it=new Be(0,0,1),et=new ce,$=(w,b)=>.01*X(b,2.3,1)*sn(w.speed/6)*(1-w.slide)+.05*X(b,.5,4)*w.foot*sn(1-w.speed)*.4;function H(w,b,Q,st,dt=!1){let ot=w.slide,Tt=w.donut||0,ut=w.speed,vt=w.foot,Ut=w.footSide,lt=1-ot,St=w.grounded?0:1,Rt=dt?0:1,qt=Le(w.lean,w.steer*.95*sn(ut/6),.72),Nt=sn(Mi(qt)*1.75)*lt*(1-vt),le=sn(w.beta,-1.1,1.1)*sn(ut/4),Qt=sn(w.aLong,-11,8),zt=sn(Qt/5)*(1-.6*ot),K=sn(-Qt/9),At=sn((Qt-B)/hn(b,.001)*.02,-1,1);B=Qt,j===null&&(j=w.cue),w.cue!==j&&(j=w.cue,D=1),D=hn(0,D-b*2.6),w.shiftT&&!q&&(G=1),q=w.shiftT,G=hn(0,G-b*5),ut>.15&&(R=(R+ut*b/.8)%1),Z=ut<.4&&w.throttle<.08?Z+b:0;let yt=sn(ut/9)*Rt,Mt=_n(12,32,ut)*Rt,Dt=sn(1-ut/1.5)*Rt,Vt=Math.sin(Q*Le(1.7,2.5,yt))*Rt,ee=sn(w.suspV,-2.5,2.5)*Rt;if(E.t-=b,E.t<0&&Rt)if(E.hold)E.hold=0,E.y=E.p=0,E.t=Le(1.6,3.2,Math.random())*(Dt>.5?1:1.7);else{let ie=Math.random(),en=Math.random()<.5?-1:1;E.hold=1,ie<.28?(E.y=0,E.p=.3,E.t=.45):(E.y=en*Le(.35,.85,Math.random())*Le(.55,1,Dt),E.p=Le(-.05,.1,Math.random()),E.t=Le(.5,1.5,Math.random())*Le(.6,1,Dt))}let ne=Rt*(1-Nt)*lt*(1-.5*Mt),De=L("gy",E.y*ne,9,.85,b),ve=L("gp",E.p*ne,9,.85,b),rn=Math.sin(Q*90)*.0012*(w.rpm/9e3)*Rt,Gn=L("hx",qt*.118*lt*(1-vt)+Ut*.035*vt-w.lean*.15*ot+w.steer*.1*Tt,11.5,.72,b)+.01*X(Q,.43,2)*ne*Le(.6,1.5,Dt),ns=L("hz",-.335-.035*zt-.09*sn(w.up||0)+.06*K-.03*_n(20,38,ut)+.085*ot+.05*Tt+.055*vt,9,.65,b)+.008*X(Q,.31,5)*ne,jn=L("hy",.9-w.susp*.55+.085*St+.04*ot+.02*D+.014*sn(-w.suspV,0,3)+.012*Nt,13,.42,b)+rn;r.position.set(Gn,jn,ns),r.rotation.set(L("hp",.43+.07*zt+.1*_n(18,40,ut)-.05*K-.17*vt-.1*ot,9,.7,b),L("hyw",qt*.24*lt*(1-vt)+le*.2,11,.75,b),L("hr",-qt*.07*lt*(1-vt)+w.lean*.34*ot,11,.7,b)+.014*X(Q,.43,2)*ne*(1+Dt),"YXZ");let Dn=L("cp",.3+.3*zt+.3*_n(14,38,ut)-.2*K-At*.1+.1*Nt-.12*ot-.12*St+.42*sn(w.up||0,-.2,.6)+.1*D-.15*vt,9,.55,b)+Vt*Le(.007,.017,Dt)+.01*X(Q,6.1,1)*Mt+L("sv",ee*.035,14,.4,b)+.035*G*(1-G)*4;o.rotation.set(Dn,L("cy",qt*.16*lt*(1-vt)+le*.42+w.delta*.3,11,.6,b)+.02*X(Q,.57,3)*ne*(1+1.4*Dt)+De*.16,L("cr",-qt*.12*lt*(1-vt)+w.lean*.5*ot+w.steer*.1*Tt,11,.6,b)+.013*X(Q,4.7,6)*Mt+.014*X(Q,.5,8)*ne,"YXZ");let Si=L("ly",sn(le*.62+qt*.75*lt*(1-vt)+w.steer*.55*Tt,-.95,.95),12,.8,b),tn=L("lr",w.lean*.62+qt*.1*lt,11,.75,b),qi=r.rotation.x+Dn;a.rotation.set(-qi*.86+.04+.85*sn(w.up||0,-.2,.6)+ve+L("np",K*.1-zt*.05-ee*.05,13,.35,b)+.016*X(Q,7.3,2)*Mt-Vt*.01,Si+De,tn+.022*X(Q,.8,9)*ne+.012*X(Q,5.9,4)*Mt,"YXZ"),r.updateMatrix(),o.updateMatrix(),P.makeRotationFromQuaternion(st),S=L("rest",Z>2.6&&Z%17<11.5?1:0,5.5,.95,b);let wi=u.map(ie=>ie.wr.clone().sub(s).applyMatrix4(P).add(s)),Xi=ie=>new Be(ie.s*(d[0]-.012*Nt*(ie.s===Math.sign(qt)?1:0)),d[1]+Vt*Le(.002,.006,Dt)+.01*zt+.008*K+.004*X(Q,1.1,ie.s*3)*ne,d[2]+.016*K+.01*zt).applyMatrix4(o.matrix).applyMatrix4(r.matrix);u.forEach((ie,en)=>{ie.off=ie.s>0?sn(S):0,ie.off>.001&&(z.makeRotationFromQuaternion(ie.leg[0].quaternion).setPosition(ie.leg[0].position),rt.set(-ie.s*.012,.215,.128).applyMatrix4(z),wi[en].lerp(rt,ie.off),wi[en].y+=.07*Math.sin(Is*ie.off))});for(let ie=0;ie<7;ie++){let en=0;if(u.forEach((Wn,Ei)=>{Wn.off<.5&&(en=hn(en,Xi(Wn).distanceTo(wi[Ei])-(c+l)*.985))}),en<=0)break;let re=1-sn(en*3.5,.08,.45);o.rotation.x+=Ls(en,.1)*1.1,o.rotation.y*=re,o.rotation.z*=re,r.rotation.y*=re,r.position.x*=re,r.position.z+=Ls(en,.1)*.5,r.updateMatrix(),o.updateMatrix()}u.forEach((ie,en)=>{let re=ie.s,Wn=Xi(ie),Ei=wi[en],Ii=Math.sign(qt||1)===re?1:0;U.set(re*(.8+.45*ot+.3*zt-.25*Nt*Ii+.1*X(Q,2.7,re)*Mt+.05*X(Q,.7,re*2)*ne),-.78+.7*ot+.15*zt-.25*Nt*Ii+.2*Nt*(1-Ii)-.25*vt+.1*X(Q,3.3,re*4)*Mt-.5*ie.off,-.4-.5*ie.off),F(Wn,Ei,c,l,U,g),k.set(-re*.25,.35,1),T(ie.arm[0],Wn,g,k),T(ie.arm[1],g,Ei,k.set(-re*.7,.25,.7)),ie.off>.001?(et.copy(P).invert(),rt.copy(Ei).sub(s).applyMatrix4(et).add(s),ie.hand.position.copy(rt),_.set(0,1,0).applyQuaternion(ie.leg[0].quaternion),W.setFromUnitVectors(it,_),ie.hand.quaternion.copy(V).slerp(W,ie.off*.9)):(ie.hand.position.copy(ie.wr),ie.hand.quaternion.copy(V));let O=Math.sign(w.lean||1)===re,ct=O?hn(sn((ot-.18)*1.6)*(ut>3||Tt>.2?1:0),Tt):0,pt=re===Ut?vt*(1-Tt)*(St?0:1):0,gt=L("ft"+en,hn(ct,pt),9,.62,b),at=L("kn"+en,Ii?Nt*sn(ut/5)*(1-.45*_n(.62,.95,Mi(w.lean))):-.1*Nt,13,.58,b),Pt=pt>ct&&re===Ut,Bt=new Be(re*v[0],v[1],v[2]).applyMatrix4(r.matrix),Zt=w.lean,Xt=Pt?_n(.15,.5,ut)*(1-_n(1.7,2.6,ut)):0,se=R<.6,he=se?Le(.27,-.21,R/.6):Le(-.21,.27,_n(0,1,(R-.6)/.4)),$t=se?0:.06*Math.sin((R-.6)/.4*Is),_e=Math.sin(Q*23+en)*.012*gt*sn(ut/6),Te=Pt?.32:.5,Oe=Pt?Le(Le(-.05,.2,_n(.8,3,ut)),he,Xt):Le(.34,.2,Tt),bn=Pt?.1+$t*Xt+_n(1.8,3.4,ut)*(.035+.02*Math.sin(Q*17)):hn(.1,.115+Math.tan(Mi(Zt))*Te*.95)+_e,ue=new Be(re*Le(.19+.012*hn(0,at),Te,gt),Le(.412+.01*hn(0,at),bn,gt)+(St?.02:0),Le(-.272-.018*hn(0,at),Oe,gt)),Kt=Math.cos(w.lean),Un=Math.sin(w.lean),fe=e.position.y+Ls((ue.z-.07)*w.pitch,(ue.z+.19)*w.pitch),Cn=kt=>(.106+(Pt?$t*Xt+_n(1.8,3.4,ut)*(.03+.02*Math.sin(Q*17)):0)*gt+.008+.045*(1-gt)*Mi(Un)-fe+kt*Un)/Kt;St||(ue.y=hn(ue.y,Cn(ue.x)));let Ti=ue.distanceTo(Bt),Sn=(h+p)*.985;Ti>Sn&&ue.lerp(Bt,1-Sn/Ti);let nt=Le(.17+1.75*hn(0,at)+.8*Ls(0,at)+.05*X(Q,.61,re*5)*ne+.12*Dt,1,gt),mt=Cn(0)+.03;if(U.set(re*nt,.55,Le(1,.85,gt)),F(Bt,ue,h,p,U,g),!St)for(let kt=0;kt<6&&g.y<Cn(g.x)-.035;kt++)U.x*=.72,U.y+=.12,F(Bt,ue,h,p,U,g);T(ie.leg[0],Bt,g,k.set(re*.1,1,.5)),T(ie.leg[1],g,ue,k.set(re*Le(.12+.55*hn(0,at),.5,gt),.25,1));let Et=re*Le(.12+.42*hn(0,at),.42,gt),It=Le(.1+(re<0?.16*K:0)-(re>0?.5*G*(1-G)*2:0)+.02*X(Q,.9,re*7)*ne,.03,gt);y.set(-Math.sin(Zt)*gt,1,0).normalize(),m.set(Math.sin(Et),-Math.sin(It),Math.cos(Et)).normalize(),A.crossVectors(y,m).normalize(),_.crossVectors(m,A),N.makeBasis(A,_,m),ie.leg[2].position.copy(ue),ie.leg[2].quaternion.setFromRotationMatrix(N)}),ft&&ht((ie,en)=>I[en].multiplyMatrices(ie,ft.inv[en]))}let Y=Array.from({length:ei},()=>new ce),I=t.uB?t.uB.value:Array.from({length:ei},()=>new ce),ft=null;function ht(w){Y[0].copy(r.matrix),Y[1].multiplyMatrices(r.matrix,o.matrix),u.forEach((b,Q)=>{[b.arm[0],b.arm[1],b.leg[0],b.leg[1]].forEach((st,dt)=>{st.updateMatrix(),Y[2+dt*2+Q].copy(st.matrix)})}),Y.forEach(w)}H({slide:0,donut:0,speed:13,foot:0,footSide:1,lean:0,steer:0,beta:0,aLong:0,grounded:!0,cue:0,shiftT:0,throttle:.3,suspV:0,susp:0,rpm:3e3,delta:0,pitch:0},1/60,0,new In,!0);let bt=[];ht((w,b)=>{bt[b]=w.clone()}),ft=bf(bt,w=>w<2?Cf(w===0?1:0):Cf(1+(w>>1),M(w&1?-1:1)));let Ct=new Ge(ft.buf.geo(),t.mat);t.depth&&(Ct.userData.depthMat=t.depth),e.add(Ct);let wt=(w,b,Q,st,dt)=>{let ot=bt[w],Tt=new Be(0,b,0).applyMatrix4(ot),ut=new Be(Q,0,st).normalize().transformDirection(ot),vt=.01;for(let lt=0;lt<60;lt++){let St=ft.field(Tt.x+ut.x*vt,Tt.y+ut.y*vt,Tt.z+ut.z*vt);if(St>-4e-4)break;vt+=hn(8e-4,-St*.6)}let Ut=new Be(Q,0,st).normalize();return Jn(Ut.x*(vt-dt),b,Ut.z*(vt-dt),0,Math.atan2(Ut.x,Ut.z),0)};u.forEach((w,b)=>{let Q=M(w.s),st=new $e(Vn),dt=wt(2+b,.026,Q,.1,.008);Xr(st,[[-.036,-.046],[-.046,-.008],[-.034,.044],[0,.058],[.034,.044],[.046,-.008],[.036,-.046],[0,-.056]],.006,.006,J.alu2,dt),Xr(st,[[-.018,-.024],[-.02,.008],[0,.03],[.02,.008],[.018,-.024]],.0115,.003,J.sRed,dt),i(st.geo(),w.arm[0]),st=new $e(Vn),Pf(st,.034,wt(4+b,.002,Q*.45,-.9,.008),0),i(st.geo(),w.arm[1]),st=new $e(Vn),Pf(st,.054,wt(8+b,.02,Q*.62,.78,.009),1);let ot=new fn;i(st.geo(),ot),w.leg[1].add(ot)});for(let w in C)delete C[w];return j=null,B=0,{update:H,micro:$,parts:[r,...u.flatMap(w=>[...w.arm,w.hand,...w.leg]),Ct]}}var Vn={position:3,normal:3,uv:2,aCol:3,aMat:4,aAO:1},bi=tt,Us=Math.hypot,Za=Math.min,Ds=Math.max,Yr=Math.abs,yh=(i,t=0,e=1)=>Za(e,Ds(t,i)),Zv=(i,t,e)=>{let n=yh((e-i)/(t-i));return n*n*(3-2*n)},ai=(i,t,e)=>i+(t-i)*e,Ke=(i,t,e)=>{let n=Ds(e-Yr(i-t),0)/e;return Za(i,t)-n*n*e*.25},ln=(i,t,e)=>-Ke(-i,-t,e),Ln=(i,t,e,n,s,r,o)=>{let a=Yr(i)-n+o,c=Yr(t)-s+o,l=Yr(e)-r+o;return Us(Ds(a,0),Ds(c,0),Ds(l,0))+Za(Ds(a,c,l),0)-o},qa=(i,t,e,n,s,r)=>{let o=Us(i/n,t/s,e/r),a=Us(i/n/n,t/s/s,e/r/r);return a<1e-6?-Za(n,s,r):o*(o-1)/a},Wa=(i,t,e,n,s,r,o)=>{let a=s[0]-n[0],c=s[1]-n[1],l=s[2]-n[2],h=i-n[0],p=t-n[1],u=e-n[2],d=yh((h*a+p*c+u*l)/(a*a+c*c+l*l));return Us(h-a*d,p-c*d,u-l*d)-ai(r,o,d)};var J={black:[[.016,.016,.018],[0,.42,0,3]],gloss:[[.012,.012,.014],[0,.2,0,3]],bronze:[[.31,.225,.165],[.7,.36,0,0]],brown:[[.1,.062,.036],[.35,.4,0,3]],steel:[[.55,.54,.52],[1,.28,0,0]],chrome:[[.75,.75,.76],[1,.1,0,0]],alu:[[.38,.38,.39],[1,.42,0,0]],dark:[[.03,.03,.032],[.6,.5,0,0]],frame:[[.02,.02,.022],[.4,.4,0,0]],rubber:[[.016,.016,.017],[0,.85,0,0]],knob:[[.024,.024,.025],[0,.8,0,0]],tread:[[.02,.02,.021],[0,.85,0,1]],seat:[[.022,.021,.021],[0,.72,0,2]],yellow:[[.75,.85,.02],[0,.45,.25,0]],heat:[[.42,.3,.2],[1,.3,0,0]],led:[[1,.96,.9],[0,.2,14,0]],ring:[[1,.97,.92],[0,.2,9,0]],tail:[[1,.03,.015],[0,.3,11,5]],amber:[[.8,.3,.03],[0,.3,.5,0]],lcd:[[.35,.7,.9],[0,.2,1.1,0]],glass:[[.01,.012,.014],[0,.06,0,0]],plate:[[.34,.34,.33],[0,.6,0,0]],disc:[[.46,.46,.47],[.55,.38,0,0]],shell:[[.046,.047,.049],[.2,.34,0,3]],bronze2:[[.2,.16,.13],[.5,.36,0,3]],badge:[[.62,.62,.6],[.3,.35,0,0]],badge2:[[.42,.3,.21],[.8,.25,0,0]],alu2:[[.075,.075,.08],[.8,.42,0,0]],fork:[[.022,.022,.024],[.5,.24,0,3]],white:[[.72,.72,.7],[0,.35,0,3]],red:[[.55,.03,.025],[.3,.3,0,3]],amber2:[[.55,.2,.05],[.7,.3,0,0]],reflex:[[.85,.3,.02],[0,.15,.12,0]],jacket:[[.03,.033,.038],[0,.8,0,2]],jacket2:[[.085,.055,.03],[0,.75,0,2]],jeans:[[.022,.03,.052],[0,.85,0,2]],glove:[[.02,.018,.016],[0,.6,0,2]],boot:[[.035,.02,.012],[0,.5,0,2]],sole:[[.3,.27,.2],[0,.9,0,0]],pack:[[.055,.058,.05],[0,.85,0,2]],sRed:[[.5,.024,.008],[0,.38,0,3]],redD:[[.26,.012,.005],[0,.5,0,7]],sWhite:[[.4,.4,.395],[0,.4,0,3]],leather:[[.02,.02,.022],[0,.42,0,7]],leather2:[[.42,.41,.39],[0,.5,0,7]],leather3:[[.145,.07,.032],[0,.46,0,7]],tex:[[.055,.058,.066],[0,.78,0,7]],pants:[[.052,.076,.125],[0,.8,0,7]],pants2:[[.03,.031,.034],[0,.7,0,7]],armor:[[.028,.029,.031],[0,.32,0,3]],bootL:[[.05,.042,.036],[0,.42,0,7]],piping:[[.62,.7,.04],[0,.5,0,0]],helmet:[[.4,.4,.395],[0,.22,0,3]],helmetB:[[.015,.015,.017],[0,.25,0,3]],visor:[[.01,.012,.016],[.2,.05,0,0]],bone:[[.7,.68,.6],[0,.6,0,2]]};function Mn(i,t,e,n,s=1){let r=t.attributes.position,o=t.attributes.normal,a=t.attributes.uv,c=i.n,l=new bi,h=new bi,p=new de;n=n||new ce,p.getNormalMatrix(n);for(let u=0;u<r.count;u++)l.fromBufferAttribute(r,u).applyMatrix4(n),h.fromBufferAttribute(o,u).applyMatrix3(p).normalize(),i.v({position:[l.x,l.y,l.z],normal:[h.x,h.y,h.z],uv:a?[a.getX(u),a.getY(u)]:[0,0],aCol:e[0],aMat:e[1],aAO:typeof s=="function"?s(l):s});if(t.index)for(let u=0;u<t.index.count;u++)i.idx.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)i.idx.push(c+u)}var Jn=(i,t,e,n=0,s=0,r=0,o=1)=>new ce().compose(new bi(i,t,e),new In().setFromEuler(new pi(n,s,r)),typeof o=="number"?new bi(o,o,o):new bi(...o));function an(i,t,e,n,s=24,r=8,o=.8){let a=new mo(t.map(c=>new bi(...c)),!1,"centripetal");Mn(i,new Pa(a,s,e,r),n,null,o)}function oe(i,t,e,n,s,r,o=10,a=.85){let c=new bi(...t),l=new bi(...e),h=l.clone().sub(c),p=h.length(),u=new In().setFromUnitVectors(new bi(0,1,0),h.normalize());Mn(i,new ms(s,n,p,o,1),r,new ce().compose(c.add(l).multiplyScalar(.5),u,new bi(1,1,1)),a)}var ze=(i,t,e,n,s,r,o,a,c=0,l=0,h=0,p=.85)=>Mn(i,new mi(s*2,r*2,o*2),a,Jn(t,e,n,c,l,h),p);function Df(i,t,e,n,s,r,o){let a=[0,1,2].map(A=>Math.ceil((n[A]-e[A])/s)+1),[c,l,h]=a,p=new Float32Array(c*l*h),u=new Int32Array(c*l*h).fill(-1),d=(A,_,m)=>(m*l+_)*c+A;for(let A=0;A<h;A++)for(let _=0;_<l;_++)for(let m=0;m<c;m++)p[d(m,_,A)]=t(e[0]+m*s,e[1]+_*s,e[2]+A*s);let v=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],M=new Float32Array(8),x=o||t,f=s*.5;for(let A=0;A<h-1;A++)for(let _=0;_<l-1;_++)for(let m=0;m<c-1;m++){let N=0;for(let R=0;R<8;R++)M[R]=p[d(m+(R&1),_+(R>>1&1),A+(R>>2))],M[R]<0&&(N|=1<<R);if(N===0||N===255)continue;let P=0,U=0,k=0,g=0;for(let[R,q]of v)if(M[R]<0!=M[q]<0){let G=M[R]/(M[R]-M[q]);P+=ai(R&1,q&1,G),U+=ai(R>>1&1,q>>1&1,G),k+=ai(R>>2,q>>2,G),g++}P=e[0]+(m+P/g)*s,U=e[1]+(_+U/g)*s,k=e[2]+(A+k/g)*s;let y=t(P+f,U,k)-t(P-f,U,k),T=t(P,U+f,k)-t(P,U-f,k),F=t(P,U,k+f)-t(P,U,k-f),C=Us(y,T,F)||1;y/=C,T/=C,F/=C;let L=t(P,U,k);P-=y*L*.8,U-=T*L*.8,k-=F*L*.8;let X=0,D=1;for(let R of[.012,.03,.06,.11])X+=Ds(0,R-x(P+y*R,U+T*R,k+F*R))/R*D,D*=.7;let j=r(P,U,k,y,T,F);u[d(m,_,A)]=i.v({position:[P,U,k],normal:[y,T,F],uv:[P,U],aCol:j[0],aMat:j[1],aAO:yh(1-X*.42,.12,1)})}for(let A=0;A<h-1;A++)for(let _=0;_<l-1;_++)for(let m=0;m<c-1;m++){let N=p[d(m,_,A)]<0,P=(U,k,g,y,T)=>{U<0||k<0||g<0||y<0||(T?i.quad(U,y,g,k):i.quad(U,k,g,y))};_&&A&&N!==p[d(m+1,_,A)]<0&&P(u[d(m,_,A)],u[d(m,_-1,A)],u[d(m,_-1,A-1)],u[d(m,_,A-1)],!N),m&&A&&N!==p[d(m,_+1,A)]<0&&P(u[d(m,_,A)],u[d(m,_,A-1)],u[d(m-1,_,A-1)],u[d(m-1,_,A)],!N),m&&_&&N!==p[d(m,_,A+1)]<0&&P(u[d(m,_,A)],u[d(m-1,_,A)],u[d(m-1,_-1,A)],u[d(m,_-1,A)],!N)}}function er(i,t,e,n=.9){for(let s=0;s<t.length-1;s++){let[r,o,a,c]=t[s],[l,h,p]=t[s+1],u=Us(l-r,h-o)||1,d=(h-o)/u,v=-(l-r)/u,M=i.n,x=m=>{let N=t[m],P=t[m+1],U=Us(P[0]-N[0],P[1]-N[1])||1;return[(P[1]-N[1])/U,-(P[0]-N[0])/U]},f=(m,N)=>{if(!t[m]||!t[N+1]||m<0||t[m][3]!==t[N][3])return null;let P=x(m),U=x(N);return P[0]*U[0]+P[1]*U[1]>.6?[(P[0]+U[0])/2,(P[1]+U[1])/2]:null},A=f(s-1,s)||[d,v],_=f(s,s+1)||[d,v];for(let m=0;m<=e;m++){let N=m/e*6.283185,P=Math.cos(N),U=Math.sin(N);i.v({position:[o,P*r,U*r],normal:[A[1],P*A[0],U*A[0]],uv:[m/e,a],aCol:c[0],aMat:c[1],aAO:n}),i.v({position:[h,P*l,U*l],normal:[_[1],P*_[0],U*_[0]],uv:[m/e,p],aCol:c[0],aMat:c[1],aAO:n})}for(let m=0;m<e;m++){let N=M+m*2;i.quad(N,N+2,N+3,N+1)}}}function Uf(i,t,e,n,s){let r=new $e(Vn),o=t/2,a=J.tread,c=J.rubber,l=[];for(let d=0;d<=10;d++){let v=d/5-1;l.push([i-.011-.034*v*v-.012*v**4,o*v*.985,v,c])}er(r,[...l,[i-.062,o*.98,0,c],[e+.012,o*.72,0,c],[e+.004,o*.66,0,c]],72,.95),er(r,[[e+.004,-o*.66,0,c],[e+.012,-o*.72,0,c],[i-.062,-o*.98,0,c],[i-.046,-o*.985,0,c]],72,.95);{let v=[[0,.3,1],[.62,.27,0],[-.62,.27,0]];for(let M=0;M<30;M++)for(let[x,f,A]of v){let _=(M+(A?.5:0))/30*6.2832,m=i-.034*x*x-.012*x**4-.008,N=-Math.atan(.068*x/o*1.25),P=new ce().makeRotationX(_).multiply(Jn(x*o,m,0,0,0,N));Mn(r,new mi(f*2*o,.017,6.2832*i/30*(A?.74:.7)),J.knob,P,1)}for(let M=0;M<30;M++)for(let x of[-1,1]){let f=(M+.5)/30*6.2832;Mn(r,new mi(.01,.026,6.2832*i/30*.62),J.knob,new ce().makeRotationX(f).multiply(Jn(x*(o*.975),i-.057,0,0,0,x*.16)),1)}}let h=J.gloss,p=o*.7;er(r,[[e-.006,-p,0,h],[e+.008,-p,0,h],[e+.008,-p+.012,0,h],[e-.012,-p*.5,0,h],[e-.012,p*.5,0,h],[e+.008,p-.012,0,h],[e+.008,p,0,h],[e-.006,p,0,h],[e-.026,p*.42,0,h],[e-.026,-p*.42,0,h],[e-.006,-p,0,h]].reverse(),56,.7),er(r,[[0,-o*.62,0,J.dark],[.034,-o*.62,0,J.dark],[.034,-o*.5,0,J.dark],[.05,-o*.46,0,J.dark],[.05,-o*.38,0,J.dark],[.028,-o*.3,0,J.dark],[.028,o*.3,0,J.dark],[.05,o*.38,0,J.dark],[.05,o*.46,0,J.dark],[.034,o*.5,0,J.dark],[.034,o*.62,0,J.dark],[0,o*.62,0,J.dark]],20,.7);for(let d=0;d<32;d++){let v=d/32*6.2832,M=d%2?1:-1,x=v+(d%4<2?.42:-.42);oe(r,[M*o*.42,Math.cos(x)*.046,Math.sin(x)*.046],[M*.012,Math.cos(v)*(e-.02),Math.sin(v)*(e-.02)],.0021,.0021,J.black,4,1)}let u=s?-o-.012:o+.02;er(r,[[n*.74,u-.0025,0,J.disc],[n,u-.0025,0,J.disc],[n,u+.0025,0,J.disc],[n*.74,u+.0025,0,J.disc],[n*.74,u-.0025,0,J.disc]].reverse(),40,.85),er(r,[[n*.74,u-.0025,0,J.disc],[n,u-.0025,0,J.disc],[n,u+.0025,0,J.disc],[n*.74,u+.0025,0,J.disc]].map(d=>[d[0],d[1],0,J.disc]),40,.85);for(let d=0;d<6;d++){let v=d/6*6.2832;oe(r,[u,Math.cos(v)*.04,Math.sin(v)*.04],[u,Math.cos(v+.3)*n*.78,Math.sin(v+.3)*n*.78],.007,.005,J.bronze,6,.8)}for(let d=0;d<30;d++){let v=d/30*6.2832,M=n*(.8+.13*(d%3)/2);oe(r,[u-.003,Math.cos(v)*M,Math.sin(v)*M],[u+.003,Math.cos(v)*M,Math.sin(v)*M],.0042,.0042,J.dark,6,.4)}if(s)for(let d of[0,1])er(r,[[.05,o*.66,0,J.dark],[.098,o*.66,0,J.dark],[.102,o*.66+.006,0,J.dark],[.05,o*.66+.006,0,J.dark],[.05,o*.66,0,J.dark]][d?"reverse":"slice"](),44,.7);return r.geo()}function Nf(i,t=i,e=null){let n=new fn,s=new fn,r=new fn,o=new fn,a=new fn;n.add(s),s.add(r);let c=(S,B)=>{let E=new Ge(S,i);return B.add(E),E},l=25*Math.PI/180,h=new bi(0,Math.cos(l),-Math.sin(l)),p=new bi(0,.9,.347),u=.68,d=-.677,v=.293,M=.306,x=S=>u-(S-v)*Math.tan(l),f=new $e(Vn),A=new $e(Vn),_=(S,B,E)=>[E,Ee(B),Ae(S)],m=(S,B,E)=>Zv(B,E,S),N=(S,B)=>{let E=ai(.066,.104,m(S,150,390));E=ai(E,.137,m(S,400,500)),E-=.034*m(S,545,618),E-=.045*m(B,232,210)*m(S,430,470),E-=.022*m(B,285,372);let z=m(S+(B-250)*.9,452,466)*(1-m(S,592,604))*m(B,224,230)*(1-m(B,262,280));return E-.017*z};pe(f,[[455,213,1],[490,211],[540,210],[572,212],[590,222],[604,238],[613,256,1],[603,271],[590,285],[574,291],[535,296],[495,301],[462,305],[441,312],[424,324],[404,343],[393,356],[384,363],[373,366,1],[340,346],[302,320],[282,303],[277,294],[283,286],[298,284],[380,286],[394,281],[408,266],[436,236]],{w:N,bev:[.009,.008],steps:2,m:J.shell,crown:.012,h:.0125}),pe(f,[[146,270,1],[158,257,1],[200,259],[262,265],[330,272],[385,279],[402,276,1],[400,340],[374,368,1],[353,367],[334,363,1],[290,336],[250,311],[231,299],[208,289],[180,279]],{w:(S,B)=>N(S,B)-.0055,bev:[.007,.007],m:J.bronze2,h:.016});for(let S of[-1,1]){let B=(E,z)=>N(E,z)+8e-4;an(f,Wr([[392,291],[385,289],[300,288],[287,292],[287,300],[304,313]],2,!1).map(E=>_(E[0],E[1],S*B(...E))),.0011,J.badge,40,4,1),qr(f,"SVARTPILEN",S<0?306:350,291.5,4.4,0,B,S,J.badge,.7,3.2),oe(f,_(379,351,S*.1),_(379,351,S*(N(379,351)+.003)),.0155,.0155,J.dark,6),oe(f,_(379,351,S*.1),_(379,351,S*(N(379,351)+.0045)),.007,.007,J.black,6)}pe(f,[[508,228],[574,230],[589,232],[589,249],[574,249],[508,246],[496,245],[496,228]],{w:(S,B)=>N(S,224)*.4+N(S,285)*.6+.0015,inner:.1,bev:[.0025,.002],m:J.black,h:.03});for(let S of[-1,1])qr(f,"401",S<0?521:577,233,11.5,0,(B,E)=>N(B,224)*.4+N(B,285)*.6+.003,S,J.badge,.85,4,2.45);let k=[[155,256,1],[155,246],[160,237],[171,232],[215,231],[262,231,1],[273,231],[284,238],[299,248],[318,253],[345,255],[366,253],[383,245],[402,231],[422,220],[447,212,1],[436,235],[410,263],[397,275],[384,278],[330,271],[262,264],[200,258]],g=(S,B)=>ai(.07,.113,m(S,150,285))-.043*m(S,335,440)+.006*m(B,236,262);pe(f,k,{w:g,bev:[.0135,.02],steps:3,m:(S,B)=>Yr(S-264)<1.1?J.dark:J.seat,crown:.006,h:.014});for(let S of[-1,1])an(f,[[157,243],[205,243],[216,245],[226,252],[239,263]].map(B=>_(B[0],B[1],S*(g(...B)+6e-4))),.0013,J.yellow,24,4,1),pe(f,[[168,259,1],[173,249,1],[203,250,1],[209,260,1]],{w:(B,E)=>g(B,E)+.004,inner:.05,bev:[.004,.003],m:J.badge,it:0,h:.05,side:S});for(let S of[172,188,204,220,236,250])oe(f,_(S,230.4,-.055),_(S,230.4,.055),.0016,.0016,J.black,4,.8);pe(f,[[150,272,1],[160,262,1],[178,264,1],[205,284,1],[190,291,1],[165,284,1]],{w:.046,m:J.black,it:0,bev:[.006,.006],h:.05}),ze(f,0,Ee(268),Ae(151)-.003,.058,.0105,.007,J.black,.25),ze(f,0,Ee(268),Ae(151)-.008,.052,.0055,.005,J.tail,.25);{pe(f,[[441,206,1],[447,202,1],[578,203,1],[587,206,1],[585,212,1],[548,210,1],[470,209,1],[445,212,1]],{w:(B,E)=>.082-.012*m(B,545,590),inner:.05,m:J.black,it:0,bev:[.004,.003],h:.04});for(let B of[447,480,514,548,580])ze(f,0,Ee(206.5),Ae(B),.055,.0045,.01,J.black,.02);for(let[B,E]of[[470,215],[550,217]])for(let z of[-1,1])ze(f,z*.055,Ee(E),Ae(B),.012,.014,.02,J.dark,-.3)}pe(f,[[583,213,1],[603,211,1],[611,222],[618,240],[617,249,1],[612,255,1],[603,236],[594,224]],{w:(S,B)=>.098-.03*m(B,235,210),bev:[.006,.006],m:J.bronze2,it:1,crown:.008}),pe(f,[[580,302,1],[604,299,1],[617,312,1],[612,335,1],[585,347,1]],{w:.118,inner:.06,m:J.shell,it:0,bev:[.009,.008],h:.03}),pe(f,[[624,344,1],[643,349,1],[640,362,1],[617,421,1],[600,414,1],[600,400,1]],{w:.135,inner:.118,m:J.black,it:0,bev:[.006,.005],h:.03});{let S=[630,352],B=[610,412],E=26;for(let z=0;z<=E;z++){let W=z/E,V=ai(S[0],B[0],W),rt=ai(S[1],B[1],W);ze(f,0,Ee(rt),Ae(V)+.004,.118,.0012,.017,J.alu,-.32,0,0,.8)}ze(f,0,Ee(382),Ae(618),.117,.072,.009,J.dark,.32)}for(let S of[-1,1]){let B=[];for(let E=0;E<=28;E++){let z=E/28*6.2832,W=Math.cos(z)*5,V=Math.sin(z)*5+(Math.sin(z)>=0?19:-19),rt=.37;B.push(_(616.5+W*Math.cos(rt)-V*Math.sin(rt),386+W*Math.sin(rt)+V*Math.cos(rt),S*.1362))}an(f,B,.0021,J.yellow,80,5,1)}for(let S of[-1,1]){let B=(z,W,V=.0125,rt=J.frame)=>oe(f,_(z[0],z[1],S*z[2]),_(W[0],W[1],S*W[2]),V,V,rt,9,.9);B([640,248,.03],[606,282,.098],.0165),B([606,282,.098],[448,378,.118],.0165),B([448,378,.118],[418,336,.1],.0115),B([636,268,.03],[612,334,.1],.0125),B([612,334,.1],[570,366,.122]),B([570,366,.122],[508,405,.124]),B([508,405,.124],[450,418,.122]),B([427,334,.1],[562,299,.112],.0085),B([578,300,.105],[580,358,.118],.0105),B([487,360,.118],[572,362,.122],.0095),B([475,366,.12],[505,404,.124],.0095),B([448,378,.118],[450,418,.122],.013),B([418,336,.1],[370,366,.085],.011),B([448,378,.11],[350,340,.075],.0095),pe(f,[[432,372,1],[454,372,1],[456,395,1],[438,418,1],[432,446,1],[414,452,1],[410,432,1],[424,404,1]],{w:.128,inner:.112,m:J.frame,it:0,bev:[.004,.004],side:S,h:.05}),pe(f,[[552,390,1],[588,366,1],[591,384,1],[578,410,1],[574,446,1],[562,450,1],[562,410,1]],{w:.132,inner:.118,m:J.frame,it:0,bev:[.004,.004],side:S,h:.05});for(let[z,W]of[[559,391],[586,373],[569,443],[443,384],[444,410],[420,440]])oe(f,_(z,W,S*.12),_(z,W,S*.1365),.0065,.0055,J.steel,6,1);pe(f,[[300,437,1],[313,433,1],[331,444,1],[351,467,1],[420,463,1],[431,447,1],[439,456,1],[441,484,1],[431,495,1],[352,491,1],[341,480,1],[318,470,1]],{w:.134,inner:.118,m:J.black,it:0,bev:[.006,.005],side:S,h:.05});for(let[z,W,V]of[[429,460,.0105],[420,494,.008],[434,490,.008],[413,505,.007],[350,485,.009]])oe(f,_(z,W,S*.13),_(z,W,S*.142),V,V*.85,J.steel,10,1);oe(f,_(374,478,S*.13),_(374,478,S*.225),.0095,.0105,J.steel,8,1),ze(f,S*.19,Ee(475),Ae(374),.036,.0055,.018,J.dark);for(let z=0;z<5;z++)ze(f,S*(.162+z*.014),Ee(473),Ae(374),.0025,.005,.017,J.steel);oe(f,_(430,497,S*.14),_(478,512,S*.15),.006,.005,J.dark,6),oe(f,_(478,512,S*.14),_(478,512,S*.2),.0065,.0065,J.steel,7);let E=(z,W)=>ai(.122,.098,m(z,210,400));pe(f,[[418,452,1],[424,478,1],[345,482,1],[262,492],[205,502],[175,500],[170,484],[182,474],[262,462],[330,450,1]],{w:E,inner:.084,m:J.black,it:1,bev:[.006,.005],side:S,h:.03}),pe(f,[[402,418,1],[412,432,1],[330,450,1],[240,470,1],[226,466,1],[320,430,1]],{w:z=>E(z)-.006,inner:.086,m:J.black,it:0,bev:[.005,.004],side:S,h:.05}),oe(f,_(184,487,S*.1),_(184,487,S*.137),.019,.017,J.steel,6,1),oe(f,_(184,487,S*.1),_(184,487,S*.142),.009,.009,J.dark,10,1)}oe(f,_(644,205,0),_(662,252,0),.031,.031,J.frame,14),pe(f,[[402,462,1],[440,432,1],[500,424,1],[566,430,1],[588,470,1],[592,505,1],[560,534,1],[440,534,1],[402,512,1]],{w:(S,B)=>.118-.02*m(S,545,590)-.02*m(S,440,405),m:J.dark,it:0,bev:[.012,.01],h:.02}),pe(f,[[507,408,1],[562,402,1],[570,436,1],[512,440,1]],{w:.086,m:J.dark,it:0,bev:[.004,.004],h:.05});for(let S=0;S<5;S++)pe(f,[[504+S,410+S*5.4,1],[565+S*1.2,403.5+S*5.4,1],[565.4+S*1.2,405.8+S*5.4,1],[504.4+S,412.3+S*5.4,1]],{w:.1,m:J.alu2,it:0,bev:[.001,.001],h:.1});pe(f,[[508,356,1],[520,348,1],[566,350,1],[578,366,1],[566,402,1],[506,408,1]],{w:.09,m:(S,B)=>B<370?J.bronze2:J.dark,it:0,bev:[.01,.008],h:.02}),pe(f,[[452,385,1],[500,372,1],[506,402,1],[462,418,1]],{w:.06,m:J.dark,it:1,bev:[.006,.006],h:.05});for(let S of[-1,1]){let B=S<0?485:500,E=479,z=S<0?.15:.14,W=S<0?.081:.071,V=(it,et,$,H,Y=36,I=it)=>oe(f,_(B,E,S*et),_(B,E,S*$),it,I,H,Y,1);if(pe(f,S<0?[[449,462,1],[455,444,1],[474,436,1],[522,439,1],[539,462,1],[540,480,1],[527,505,1],[511,531,1],[480,531,1],[450,521,1],[446,492,1]]:[[462,452,1],[490,440,1],[528,446,1],[540,474,1],[530,506,1],[500,524,1],[466,510,1]],{w:z-.013,inner:.1,m:J.bronze,it:0,bev:[.006,.006],side:S,h:.05}),V(W,.1,z+.004,J.bronze),V(W,z+.004,z+.013,J.bronze,36,W-.009),V(W*.62,z+.012,z+.0145,J.bronze2),V(W*.52,z+.0145,z+.0155,J.bronze),S<0){qr(f,"H",B-5.5,E-10,20,0,()=>z+.0163,S,J.badge2,.62),an(f,Wr([[471,465],[499,465],[499,493],[471,493]],2).concat([[474.5,465]]).map(it=>_(it[0],it[1],S*(z+.0157))),.0016,J.badge2,40,4,1);for(let it of[-7,0,7])ze(f,S*(z+.016),Ee(462.5-(it?0:1.5)),Ae(B+it),.001,.0055,.004,J.badge2)}let rt=S<0?[[450,462],[457,443],[482,434],[524,438],[540,474],[529,502],[512,529],[486,533],[461,526],[447,494]]:[[462,452],[490,440],[528,446],[540,474],[530,506],[500,524],[466,510]];for(let[it,et]of rt)oe(f,_(it,et,S*.11),_(it,et,S*(z-.008)),.0095,.0085,J.bronze,8,1),oe(f,_(it,et,S*(z-.009)),_(it,et,S*(z-.003)),.0052,.0045,J.steel,6,1);if(S<0){for(let[it,et]of[[492,520],[504,517],[515,511]])oe(f,_(it,et,S*(z-.01)),_(it+5,et-14,S*(z-.01)),.003,.003,J.bronze2,5,1);oe(f,_(462,504,-.12),_(462,504,-.146),.013,.012,J.dark,14,1),oe(f,_(534,461,-.12),_(534,461,-.15),.015,.014,J.dark,8,1),oe(f,_(537,523,-.09),_(537,523,-.12),.024,.022,J.dark,20,1)}}pe(f,[[446,330,1],[500,312,1],[566,298,1],[574,352,1],[508,352,1],[470,372,1],[446,366,1]],{w:S=>.066-.012*m(S,520,570),m:J.black,it:0,bev:[.012,.01],h:.03});for(let S of[-1,1])an(f,[_(436,352,S*.06),_(480,330,S*.078),_(520,318,S*.075),_(566,306,S*.07),_(612,296,S*.05)],.0042,J.rubber,20,5),an(f,[_(470,410,S*.1),_(482,380,S*.09),_(500,344,S*.078),_(540,330,S*.07)],.0035,J.rubber,16,5),ze(f,S*.07,Ee(330),Ae(486),.006,.012,.02,J.dark,.3),oe(f,_(526,372,S*.088),_(526,372,S*.1),.022,.019,J.alu2,16);pe(f,[[405,462,1],[440,455,1],[452,480,1],[440,512,1],[408,506,1]],{w:.134,inner:.1,m:J.black,it:0,bev:[.007,.006],side:1,h:.05});for(let S of[1,-1]){let B=_(420,484-S*13,.108),E=_(184,481-S*41,.108);oe(f,B,E,.0078,.0078,J.dark,6,.8)}pe(f,[[205,444,1],[215,434,1],[400,463,1],[398,471,1]],{w:.118,inner:.1,m:J.black,it:0,bev:[.004,.003],side:1,h:.08}),pe(f,[[432,547,1],[452,524,1],[540,522,1],[596,499,1],[604,524,1],[579,546,1]],{w:S=>.112-.03*m(S,550,604),m:J.black,it:0,bev:[.008,.008],h:.03});for(let S of[-1,1])for(let[B,E]of[[448,541],[501,542],[544,539],[567,533],[584,520]])oe(f,_(B,E,S*.09),_(B,E,S*.115),.0055,.005,J.steel,6,1);an(f,[_(566,392,-.02),_(594,398,-.03),_(606,430,-.05),_(604,480,-.06),_(588,515,-.05),_(560,528,-.03)],.021,J.heat,34,12,1),pe(f,[[330,508],[342,497],[368,494,1],[402,505,1],[410,532,1],[388,541,1],[350,536,1]],{w:.118,m:J.dark,it:1,bev:[.014,.012],steps:2,h:.03}),an(f,[_(372,518,-.1),_(352,517,-.122),_(332,512,-.142),_(312,503,-.155)],.023,J.steel,20,14,1);for(let S of[349,356])oe(f,_(S,517,-.112),_(S+3,517.5,-.114),.0265,.0265,J.steel,18,1);{let S=[[168,393,1],[201,396,1],[213,409,1],[232,427,1],[287,457,1],[326,498,1],[312,523,1],[256,508,1],[232,486,1],[170,441,1],[159,434,1],[158,414,1]],B=(E,z)=>.213-.038*m(E,235,325)-.006*m(E,185,158)-.012*m(Yr(z-418-(E-180)*.52),14,40);pe(f,S,{w:B,inner:.128,m:(E,z)=>J.black,it:0,bev:[.018,.016],side:-1,h:.02}),an(f,[[199,397.5],[187,416],[172,440]].map(([E,z])=>_(E,z,-(B(E,z)-(z<400||z>435?.008:-8e-4)))),.0022,J.dark,10,5,.6),oe(f,_(172,404,-.17),_(164,398,-.17),.029,.029,J.dark,18,.5),oe(f,_(165,399,-.17),_(161.5,396.5,-.17),.031,.031,J.steel,18,1),oe(f,_(162.5,397.2,-.17),_(161,396,-.17),.026,.026,J.rubber,18,.15),qr(f,"HUSQVARNA",226,452,7.5,.62,(E,z)=>B(E,z)+8e-4,-1,J.badge,.62,3),an(f,Wr([[232,485],[238,480],[262,493],[271,488],[268,477],[252,468]],2,!1).map(E=>_(E[0],E[1],-(B(...E)+6e-4))),.0011,J.badge2,30,4,1),ze(f,-.128,Ee(424),Ae(262),.012,.03,.012,J.dark,.5)}{let S=[366,356],B=[334,434],E=(V,rt,it)=>{let et=B[0]-S[0],$=B[1]-S[1],H=Us(et,$),Y=-$/H,I=et/H;return _(S[0]+et*V+Y*Math.cos(it)*rt,S[1]+$*V+I*Math.cos(it)*rt,-.045+Math.sin(it)*rt/430)},z=[];for(let V=0;V<=90;V++)z.push(E(.12+.66*V/90,16,V/90*6*6.2832));an(f,z,.0062,J.white,190,7,1);let W=(V,rt,it,et)=>oe(f,E(V,0,0),E(rt,0,0),it,it,et,16,.9);W(0,1.08,.015,J.dark),W(.06,.12,.041,J.white),W(.78,.84,.041,J.white),W(.84,.92,.03,J.amber2),W(.92,.97,.034,J.dark)}pe(f,[[262,367,1],[274,374],[294,396],[308,420],[313,442,1],[301,446,1],[290,424],[276,397],[258,376,1]],{w:.062,m:J.black,it:1,bev:[.008,.008],crown:.006}),pe(f,[[116,357,1],[114,372],[96,392],[76,424],[62,452],[56,470],[38,481,1],[36,466],[44,434],[66,396],[92,368],[108,358]],{w:S=>.082-.018*m(S,60,34),m:J.black,it:2,bev:[.01,.012],crown:.004,h:.02}),pe(f,[[36,366,1],[92,367,1],[78,388,1],[57,428,1],[28,441,1],[33,419,1],[50,397,1],[51,374,1]],{w:.034,m:J.black,it:0,bev:[.004,.004],h:.05});for(let S of[-1,1])an(f,[_(184,474,S*.128),_(150,420,S*.13),_(112,384,S*.105),_(92,380,S*.06)],.0085,J.dark,18,7),oe(f,_(52,384,S*.03),_(50,384,S*.105),.0055,.0045,J.dark,6),ze(f,S*.122,Ee(384),Ae(49),.021,.01,.011,J.black),ze(f,S*.123,Ee(384),Ae(44),.018,.0075,.003,J.amber);ze(f,0,Ee(406),Ae(35),.078,.058,.0025,J.plate,.36),ze(f,0,Ee(406),Ae(35)+.003,.083,.063,.0015,J.dark,.36),ze(f,0,Ee(368),Ae(40),.03,.006,.012,J.dark);{let S=new $e(Vn);qr(S,"NA 401",0,0,20,0,()=>0,-1,J.dark,.75,3.6);let B=S.d.position,E=Ae(0),z=Ee(10),W=0;for(let $=2;$<B.length;$+=3)W=Ds(W,B[$]-E);let V=Jn(0,Ee(406),Ae(35),.36),rt=new bi,it=f.n;for(let $=0;$<S.n;$++)rt.set(-(B[$*3+2]-E-W/2)*.6,(B[$*3+1]-z)*.95,-.0036).applyMatrix4(V),f.v({position:[rt.x,rt.y,rt.z],normal:[0,.35,-.94],uv:[0,0],aCol:J.dark[0],aMat:J.dark[1],aAO:1});let et=f.idx.length;f.idx.push(...S.idx.map($=>$+it)),Ps(f,et)}o.position.copy(p),a.position.copy(p).negate(),o.add(a),r.add(o);for(let S of[-1,1]){let B=S*.099,E=(W,V=0)=>{let rt=(W-205)/275;return _(641+rt*123+V,W,B)},z=(W,V,rt,it,et=18,$=rt)=>oe(A,E(W),E(V),rt,$,it,et,1);z(200,372,.0275,J.fork),z(372,380,.0295,J.steel),z(380,392,.0265,J.steel),z(392,398,.0285,J.red),z(398,463,.0215,J.chrome),z(458,480,.0275,J.dark),z(480,500,.024,J.dark,18,.018),z(197,201,.0245,J.steel),ze(A,B-S*.002,Ee(496),Ae(769),.017,.022,.022,J.dark,.42),oe(A,_(770,497,S*.08),_(770,497,S*.124),.013,.012,J.steel,6,1),pe(A,[[702,384,1],[709,381,1],[742,466,1],[741,478,1],[735,474,1]],{w:.112,inner:.088,m:J.black,it:0,bev:[.003,.003],side:S,h:.05}),pe(A,[[738,376,1],[745,380,1],[782,463,1],[775,470,1],[764,452,1]],{w:.112,inner:.088,m:J.black,it:0,bev:[.003,.003],side:S,h:.05}),pe(A,[[694,334,1],[704,330,1],[719,364,1],[709,369,1]],{w:.1305,inner:.12,m:J.reflex,it:0,bev:[.002,.002],side:S,h:.05}),an(A,[_(626,186,S*.03),_(624,183,S*.1),_(612,164,S*.19),_(600,160,S*.27),_(578,160,S*.395)],.0112,J.dark,22,10,1),oe(A,_(598,160,S*.28),_(578,160,S*.395),.0172,.0165,J.rubber,14,1);for(let W=0;W<7;W++){let V=W/6.5,rt=_(ai(596,580,V),160,S*ai(.29,.385,V)),it=_(ai(596,580,V)-.7,160,S*(ai(.29,.385,V)+.005));oe(A,rt,it,.0182,.0182,J.rubber,12,1)}oe(A,_(578,160,S*.395),_(575.5,160,S*.409),.0172,.015,J.steel,14,1),ze(A,S*.262,Ee(163),Ae(603),.019,.022,.024,J.black,0,S*.4),oe(A,_(601,160,S*.273),_(600,160,S*.281),.025,.025,J.dark,16),an(A,[_(613,163,S*.245),_(620,166,S*.29),_(612,167,S*.392)],.0055,J.dark,12,6,1),ze(A,S*.225,Ee(155),Ae(618),.022,.012,.017,J.black,0,S*.3),an(A,[_(606,150,S*.245),_(603,125,S*.262),_(598,92,S*.3)],.0052,J.dark,12,7,1);{let W=Jn(S*.318,Ee(67),Ae(596),-.1,S*-.1,S*-.1),V=[[-.04,-.052],[.03,-.056],[.05,-.018],[.048,.04],[.026,.058],[-.03,.052],[-.05,.016]].map(H=>[H[0]*S,H[1]]),rt=Wr(V,2),it=rt.map(H=>new Lt(H[0],H[1])),et=new Ca(new gs(it));Mn(A,et,J.visor,W.clone().multiply(Jn(0,0,-.0035,0,Math.PI,0,[-1,1,1])),1);let $=new Ur(new gs(it),{depth:.006,bevelEnabled:!0,bevelThickness:.013,bevelSize:-.018,bevelOffset:.004,bevelSegments:3});Mn(A,$,J.black,W.clone().multiply(Jn(0,0,.01)))}oe(A,_(626,200,S*.045),_(626,184,S*.045),.013,.012,J.dark,10),ze(A,S*.045,Ee(184),Ae(626),.014,.012,.016,J.dark),pe(A,[[664,214,1],[676,207,1],[692,212,1],[696,246,1],[690,288,1],[680,290,1],[676,250,1]],{w:.072,inner:.06,m:J.dark,it:0,bev:[.003,.003],side:S,h:.05}),oe(A,_(686,262,S*.06),_(686,262,S*.084),.009,.008,J.steel,8,1),an(A,[_(672,236,S*.08),_(690,246,S*.12),_(700,249,S*.145)],.0055,J.dark,8,6),ze(A,S*.155,Ee(249),Ae(702),.02,.01,.011,J.black),ze(A,S*.156,Ee(249),Ae(707),.017,.0075,.003,J.amber)}pe(A,[[622,208,1],[652,196,1],[662,208,1],[630,222,1]],{w:.124,m:J.dark,it:0,bev:[.006,.006],h:.06}),pe(A,[[672,300,1],[699,291,1],[707,304,1],[679,316,1]],{w:.126,m:J.dark,it:0,bev:[.006,.006],h:.06});{let S=Jn(0,Ee(258),Ae(704),-.05),B=(z,W,V,rt,it,et=44)=>{let $=new ms(W,z,rt-V,et,1);Mn(A,$,it,S.clone().multiply(Jn(0,0,(V+rt)/2,Math.PI/2)),1)},E=(z,W,V=0)=>Mn(A,z,W,S.clone().multiply(Jn(0,0,V)),1);B(.052,.082,-.058,-.02,J.black),B(.082,.0965,-.02,-.006,J.black),B(.0985,.0985,-.006,.02,J.black),B(.0985,.094,.02,.026,J.dark),E(new Dr(.092,44),J.glass,.0265),E(new yo(.074,.084,48),J.ring,.0275),E(new Dr(.026,24),J.led,.0275),E(new yo(.03,.034,32),J.steel,.0275);for(let z of[-1,1])E(new ki(.04,.005),J.steel,.0276)}{let S=Jn(0,Ee(191),Ae(683),-1.14),B=(E,z,W,V,rt)=>Mn(A,new ms(z,E,V-W,36),rt,S.clone().multiply(Jn(0,0,-(W+V)/2,Math.PI/2)),1);B(.05,.04,.004,.026,J.black),B(.056,.056,-.01,.004,J.black),Mn(A,new Dr(.05,36),J.glass,S.clone().multiply(Jn(0,0,.0105)),1),Mn(A,new ki(.062,.04),J.lcd,S.clone().multiply(Jn(0,.002,.0112)),1)}ze(A,0,Ee(212),Ae(668),.02,.02,.03,J.dark),pe(A,[[814,364,1],[790,357],[760,354],[733,357],[704,368],[674,392],[650,420],[637,442,1],[655,444,1],[672,420],[700,391],[735,374],[762,369],[790,370],[811,373,1]],{w:S=>.07-.022*m(S,760,814)-.012*m(S,690,640),m:J.black,it:2,bev:[.012,.009],crown:.006,h:.02});for(let S of[-1,1])pe(A,[[702,378,1],[742,366,1],[752,384,1],[716,396,1]],{w:.092,inner:.062,m:J.black,it:0,bev:[.004,.004],side:S,h:.05});pe(A,[[694,462,1],[704,452,1],[714,466,1],[712,484,1],[686,492,1],[684,474,1]],{w:.112,inner:.066,m:J.dark,it:0,bev:[.006,.006],side:1,h:.05}),an(A,[_(700,460,.1),_(676,400,.1),_(680,330,.07),_(660,270,.06),_(640,200,.1),_(618,160,.2)],.0035,J.rubber,30,6),an(A,[_(616,160,-.2),_(650,190,-.1),_(662,240,-.06),_(640,300,-.05)],.0035,J.rubber,20,6),Ro([f,A],[f,A]),c(f.geo(),r),c(A.geo(),a);let T=new fn;T.position.set(0,v,u),a.add(T);let F=c(Uf(v,.112,.222,.157,!1),T),C=new fn;C.position.set(0,M,d),s.add(C);let L=c(Uf(M,.15,.222,.113,!0),C),X=Lf({mesh:(S,B)=>{let E=new Ge(S,t);return B.add(E),E},flesh:e||{mat:t},body:r,steerIn:a,PIV:p}),D=new In;function j(S,B,E){n.position.set(S.x,S.y,S.z),n.rotation.set(0,S.yaw,0),s.rotation.set(-S.slopePitch,0,-S.lean);let z=.045*Math.sin(S.lean);s.position.set(-z,0,0);let W=-S.pitch,V=Math.sin(W),rt=Math.cos(W),it=S.pitch>0?d:0,et=S.pitch>0?M:0;r.rotation.set(W,0,0),r.position.set(0,S.susp+et-(et*rt-it*V),it-(et*V+it*rt));let $=S.pitch>0?Math.min(.025,(u-d)*S.pitch):u*S.pitch;D.setFromAxisAngle(h,S.delta*1.05+X.micro(S,E)),o.quaternion.copy(D),T.position.y=v-S.susp*.9-$,F.rotation.x=S.wheelF,L.rotation.x=S.wheelR,X.update(S,B,E,D)}n.traverse(S=>{S.isMesh&&(S.frustumCulled=!1)});let R=new yn;R.position.set(0,.823,.56),a.add(R);let q=new yn;q.position.set(0,.8,-.79),r.add(q);let G=new yn;G.position.set(0,.03,d),s.add(G);let Z=X.parts;return{root:n,update:j,headL:R,tailL:q,contact:G,steerIn:a,riderParts:Z}}var Zr=(i,t,e,n=0,s=0,r=0)=>new ce().compose(new tt(i,t,e),new In().setFromEuler(new pi(n,s,r)),new tt(1,1,1)),$a=[[1,1,1],[0,.24,0,4]],nr=[[.012,.014,.017],[0,.06,0,0]],Co=[[.02,.02,.022],[0,.6,0,0]];function Of(i,t,e,n){for(let s of[1,-1])for(let r=0;r<e;r++){let o=t.map(c=>[c.p[r],c.p[r+1],c.z]),a=[];for(let c=0;c<t.length-1;c++){let l=o[c],h=o[c+1],p=new tt(l[0][0],l[0][1],l[2]),u=new tt(l[1][0],l[1][1],l[2]),d=new tt(h[0][0],h[0][1],h[2]),v=new tt(h[1][0],h[1][1],h[2]),M=u.sub(d).cross(v.sub(p)).normalize();M.lengthSq()<.5&&M.set(0,1,0),a.push(M)}for(let c=0;c<t.length-1;c++){let l=n(r,c),h=v=>{let M=a[c].clone();return a[v]&&a[v].dot(a[c])>.55&&n(r,v)===l&&M.add(a[v]),M.normalize()},p=h(c-1),u=h(c+1),d=i.n;for(let[v,M,x]of[[o[c][0],o[c][2],p],[o[c][1],o[c][2],p],[o[c+1][1],o[c+1][2],u],[o[c+1][0],o[c+1][2],u]])i.v({position:[v[0]*s,v[1],M],normal:[x.x*s,x.y,x.z],uv:[0,0],aCol:l[0],aMat:l[1],aAO:.45+.55*Math.min(1,v[1]/.7)});s>0?i.quad(d,d+1,d+2,d+3):i.quad(d,d+3,d+2,d+1)}}}function Ff(i){let t=new $e(Vn),e=i?[[-2.2,.9,1,1.02,.8,.5],[-2.16,.95,1.62,1.72,.86,.7],[-1.3,.97,1.78,1.86,.9,.74],[.6,.97,1.78,1.86,.9,.74],[1.25,1,1.25,1.3,.9,.74],[1.95,.85,.9,.95,.86,.7],[2.2,.55,.6,.62,.74,.6]]:[[-2.12,.82,.84,.86,.74,.5],[-2.02,.93,.97,1,.84,.62],[-1.5,.95,1.32,1.38,.88,.6],[-.8,.94,1.42,1.47,.9,.62],[.15,.92,1.4,1.45,.9,.62],[1,.9,.93,.95,.89,.72],[1.75,.78,.8,.83,.86,.66],[2.1,.56,.58,.6,.76,.56]],n=e.map(([l,h,p,u,d,v])=>({z:l,p:[[0,u],[v*.85,u-.01],[v,p],[d,h],[d+.02,h-.12],[d,.42],[d-.08,.24],[0,.22]]}));Of(t,n,7,(l,h)=>{if(l===6||l===5)return Co;let p=i?h>=1&&h<=3:h>=1&&h<=4;return l===2&&p||l<=1&&!i&&(h===4||h===1)||l<=1&&i&&h===3?nr:$a});for(let[l,h]of[[e[0][0],-1],[e.at(-1)[0],1]]){let p=h<0?n[0].p:n.at(-1).p,u=t.n,d=[...p.map(v=>[v[0],v[1]]),...p.slice(1,-1).reverse().map(v=>[-v[0],v[1]])];for(let v of d)t.v({position:[v[0],v[1],l],normal:[0,0,h],uv:[0,0],aCol:$a[0],aMat:$a[1],aAO:.8});for(let v=1;v<d.length-1;v++)h>0?t.tri(u,u+v+1,u+v):t.tri(u,u+v,u+v+1)}let s=(l,h,p,u,d,v,M)=>Mn(t,new mi(u,d,v),M,Zr(l,h,p)),r=[[1,.93,.8],[0,.2,7,6]],o=[[1,.03,.02],[0,.3,3.4,6]],a=i?2.16:2.02,c=i?-2.2:-2.08;for(let l of[-1,1])s(l*.56,.6,a+.02,.3,.07,.1,r),s(l*.56,.8,c-.01,.34,.06,.08,o),s(l*.97,.98,i?.95:.72,.16,.11,.08,$a);s(0,.78,c-.03,1,.02,.04,o),s(0,.5,c-.06,.5,.11,.02,J.plate),s(0,.42,a+.11,.5,.11,.02,J.plate);for(let l of[-1,1])for(let h of[-1.32,1.32]){Mn(t,new ms(.32,.32,.2,16),J.rubber,Zr(l*.79,.32,h,0,0,Math.PI/2),.7),Mn(t,new ms(.2,.2,.012,10),J.alu,Zr(l*.895,.32,h,0,0,Math.PI/2));for(let p=0;p<5;p++)Mn(t,new mi(.014,.05,.1),J.dark,Zr(l*.903,.32,h,p*1.2566).multiply(Zr(0,0,.13)))}return t.geo()}function zf(i){let t=new $e(Vn),e=8.6,n=[[.62,.72,.8],[0,.25,0,3]],s=[[.02,.075,.22],[0,.25,0,3]],r=[[1,.84,.6],[0,.1,.85,6]],o=(l,h,p,u,d,v,M)=>Mn(t,new mi(u,d,v),M,Zr(l,h,p)),a=i?1.3:0,c=[[-e/2,1],[e/2-a,1],...i?[[e/2-.5,.93],[e/2,.72]]:[]].map(([l,h])=>({z:l,p:[[0,3.42],[.95*h,3.38],[1.2*h,3.05],[1.24*h,1.05],[1.24*h,.55],[1.18*h,.28],[0,.28]]}));Of(t,c,6,(l,h)=>l===2&&h>0?nr:l>=3?l===3?s:Co:n);{let l=c.at(-1).p,h=t.n,p=[...l,...l.slice(1,-1).reverse().map(u=>[-u[0],u[1]])];for(let u of p)t.v({position:[u[0],u[1],e/2],normal:[0,0,1],uv:[0,0],aCol:i?nr[0]:Co[0],aMat:i?nr[1]:Co[1],aAO:1});for(let u=1;u<p.length-1;u++)t.tri(h,h+u+1,h+u)}for(let l of[-1,1]){for(let h=0;h<5;h++){let p=-e/2+1+h*(e-a-1.2)/5+.3;o(l*1.225,2.05,p,.03,1.25,h%2?1.25:1,r),h%2&&o(l*1.235,1.05,p,.02,.8,1.1,nr)}i&&o(l*.62,.82,e/2+.02,.3,.12,.06,[[1,.95,.85],[0,.2,9,6]])}return i&&o(0,3,e/2+.02,.9,.22,.04,[[1,.55,.1],[0,.3,2.2,6]]),o(0,3.55,0,1.1,.22,3.2,J.alu),t.geo()}function kf(i,t,e,n=16){let s=Ff(!1),r=Ff(!0),o=i.world,a=Math.random,c=new ae,l=new yn,h=new Map;i.parked.forEach(D=>{let j=(D[0]/150|0)+","+(D[1]/150|0)+(D[4]<.22?"v":"c");h.has(j)||h.set(j,[]),h.get(j).push(D)});let p=[];for(let[D,j]of h){let R=new ps(D.endsWith("v")?r:s,t,j.length);j.forEach((q,G)=>{l.position.set(q[0],0,q[1]),l.rotation.set(0,q[2],0),l.updateMatrix(),R.setMatrixAt(G,l.matrix),R.setColorAt(G,c.setRGB(...q[3]))}),R.computeBoundingSphere(),e.add(R),p.push(R)}let u=new Map,d=D=>D+"";for(let D of i.edges)for(let[j,R]of[[D.a,D.b],[D.b,D.a]])u.has(d(j))||u.set(d(j),[]),u.get(d(j)).push({to:R,e:D});let v=[new ps(s,t,n),new ps(r,t,n)];v.forEach(D=>{D.frustumCulled=!1,D.instanceMatrix.setUsage(Bu),e.add(D)});let M=["#c9ccd0","#15181c","#6b1c1a","#2a4c70","#b7b2a6","#44505a"],x=[];for(let D=0;D<n;D++){let j=i.edges[(D*7+3)%i.edges.length],R=D%2,q={a:R?j.a:j.b,b:R?j.b:j.a,e:j,s:j.L*.5,v:0,van:D%4===0,col:M[D%6],prev:null,x:0,z:0,yaw:0,top:9+a()*4};x.push(q),v[q.van?1:0].setColorAt(D,c.set(q.col)),v[q.van?0:1].setColorAt(D,c.set(q.col))}let f=(D,j,R)=>{let q=i.node(...D.a),G=i.node(...D.b),Z=Math.hypot(G[0]-q[0],G[1]-q[1]),S=(G[0]-q[0])/Z,B=(G[1]-q[1])/Z,E=Math.min(D.e.w*.42,2.9);return R.L=Z,R.x=q[0]+S*j-B*E,R.z=q[1]+B*j+S*E,R.tx=S,R.tz=B,R},A={},_={},m=D=>{let j=u.get(d(D.b)).filter(R=>d(R.to)!==d(D.a));return j[a()*j.length|0]||u.get(d(D.b))[0]},N=11,P=[0,.5].map((D,j)=>({s:D,dir:j?-1:1,v:7.5,stop:0})),U=[0];for(let D=0;D<i.tram.length;D++){let j=i.tram[D],R=i.tram[(D+1)%i.tram.length];U.push(U[D]+Math.hypot(R[0]-j[0],R[1]-j[1]))}let k=U.at(-1),g=(D,j)=>{D=(D%k+k)%k;let R=0,q=U.length-1;for(;q-R>1;){let z=R+q>>1;U[z]<=D?R=z:q=z}let G=i.tram[R],Z=i.tram[(R+1)%i.tram.length],S=i.tramN[R],B=i.tramN[(R+1)%i.tram.length],E=(D-U[R])/(U[R+1]-U[R]);return[G[0]+(Z[0]-G[0])*E+(S[0]+(B[0]-S[0])*E)*j,G[1]+(Z[1]-G[1])*E+(S[1]+(B[1]-S[1])*E)*j]},y=zf(!0),T=zf(!1),F=P.map(()=>[y,T,T,y].map(D=>{let j=new Ge(D,t);return e.add(j),j})),C=o.dyn,L=(D,j,R,q,G,Z,S,B,E)=>{let z=[Math.sin(q),Math.cos(q)],W=[z[1],-z[0]];D.cx=j,D.cz=R,D.vx=S,D.vz=B,D.top=E,D.pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([it,et])=>[j+z[0]*et*G+W[0]*it*Z,R+z[1]*et*G+W[1]*it*Z]);let V=D.pts;return(V[1][0]-V[0][0])*(V[2][1]-V[0][1])-(V[1][1]-V[0][1])*(V[2][0]-V[0][0])<0&&V.reverse(),D.nrm=V.map((it,et)=>{let $=V[(et+1)%4],H=Math.hypot($[0]-it[0],$[1]-it[1]);return[($[1]-it[1])/H,-($[0]-it[0])/H]}),D};function X(D,j){C.length=0,x.forEach((R,q)=>{f(R,R.s,A);let G=R.top,Z=A.L,S=Z-R.s;S<26&&(G=Math.min(G,5.2));let B=[Math.sin(R.yaw),Math.cos(R.yaw)],E=(it,et,$)=>{let H=it-R.x,Y=et-R.z,I=H*B[0]+Y*B[1],ft=Math.abs(H*B[1]-Y*B[0]);I>0&&I<$&&ft<2.1&&(G=Math.min(G,Math.max(0,(I-6.2)*.9)))};E(j.x,j.z,20);for(let it of x)it!==R&&(Math.sin(it.yaw)*B[0]+Math.cos(it.yaw)*B[1]>.3||q>x.indexOf(it))&&E(it.x,it.z,15);for(let it of F)for(let et of it)E(et.position.x,et.position.z,16);R.wait=G<.4?(R.wait||0)+D:0,R.wait>6&&(G=3),R.v+=Math.max(-9*D,Math.min(2.6*D,G-R.v)),R.s+=R.v*D,R.next||(R.next=m(R));let z,W;if(S<N){let it={a:R.b,b:R.next.to,e:R.next.e};f(R,Z-N,A),f(it,N,_);let et=Math.min(1,(R.s-(Z-N))/(N*1.6)),$=A.x+A.tx*N,H=A.z+A.tz*N,Y=_.x-_.tx*N,I=_.z-_.tz*N,ft=($+Y)/2,ht=(H+I)/2,_t=1-et;z=_t*_t*A.x+2*_t*et*ft+et*et*_.x,W=_t*_t*A.z+2*_t*et*ht+et*et*_.z,et>=1&&(R.a=R.b,R.b=R.next.to,R.e=R.next.e,R.s=N,R.next=null)}else z=A.x,W=A.z;let V=z-R.x,rt=W-R.z;if(V*V+rt*rt>1e-5&&V*V+rt*rt<25){let it=Math.atan2(V,rt);R.yaw+=Math.atan2(Math.sin(it-R.yaw),Math.cos(it-R.yaw))*Math.min(1,D*9)}else V*V+rt*rt>=25&&(R.yaw=Math.atan2(A.tx,A.tz));R.x=z,R.z=W,l.position.set(z,0,W),l.rotation.set(0,R.yaw,0),l.scale.setScalar(1),l.updateMatrix(),v[R.van?1:0].setMatrixAt(q,l.matrix),l.scale.setScalar(0),l.updateMatrix(),v[R.van?0:1].setMatrixAt(q,l.matrix),C.push(L(R.box||(R.box={}),z,W,R.yaw,2.15,.92,Math.sin(R.yaw)*R.v,Math.cos(R.yaw)*R.v,1.45))}),v.forEach(R=>R.instanceMatrix.needsUpdate=!0),P.forEach((R,q)=>{let G=1.75*R.dir,Z=g(R.s*k+R.dir*7,G),S=Math.hypot(Z[0]-j.x,Z[1]-j.z),B=g(R.s*k,G),E=(j.x-B[0])*(Z[0]-B[0])+(j.z-B[1])*(Z[1]-B[1])>0,z=S<14&&E?0:8;R.v+=Math.max(-5*D,Math.min(1.2*D,z-R.v)),R.s=(R.s+R.dir*R.v*D/k+1)%1,F[q].forEach((W,V)=>{let rt=R.s*k-R.dir*V*8.95,it=g(rt+4.3*R.dir,G),et=g(rt-4.3*R.dir,G),$=Math.atan2(it[0]-et[0],it[1]-et[1]);W.position.set((it[0]+et[0])/2,0,(it[1]+et[1])/2),W.rotation.y=V===3?$+Math.PI:$,C.push(L(W.box||(W.box={}),W.position.x,W.position.z,$,4.5,1.27,Math.sin($)*R.v,Math.cos($)*R.v,3.4))})})}return{update:X,parked:p,live:v,cars:x,tm:F}}var _h=620,Pi=Math.random,Ka=class{constructor(){let t=new Fr;t.setAttribute("position",new be([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.P=new ts(new Float32Array(_h*4),4),this.Q=new ts(new Float32Array(_h*4),4),t.setAttribute("iP",this.P),t.setAttribute("iQ",this.Q),t.instanceCount=0,this.g=t,this.m=new Tn({glslVersion:Oi,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAsp:{value:2}},vertexShader:"in vec4 iP,iQ; uniform float uAsp; out vec2 p; out vec2 k; void main(){ p=position.xy*1.15; k=iQ.zw; float c=cos(iQ.y),s=sin(iQ.y); vec2 q=mat2(c,s,-s,c)*(p*vec2(1.,iQ.x))*iP.z; gl_Position=vec4(iP.x*2.-1.+q.x*2./uAsp,iP.y*2.-1.+q.y*2.,0.,1.); }",fragmentShader:"in vec2 p; in vec2 k; layout(location=0) out vec4 o; void main(){ float a=atan(p.y,p.x); float r=length(p)*(1.+k.y*(.10*sin(a*2.+k.x*20.)+.06*sin(a*3.-k.x*37.))); if(r>1.) discard; float h=1.-r*r; vec2 n=p*(.35+.65*r*r); o=vec4(n*.43+.5,h,smoothstep(1.,.72,r)); }"}),this.scene=new Qi;let e=new Ge(t,this.m);e.frustumCulled=!1,this.scene.add(e),this.cam=new ji,this.rt=new xn(2,2,{depthBuffer:!1}),this.d=[],this.mist=0,this.seed=0,this.c0=new ae().setRGB(.5,.5,0,gi)}size(t,e){this.rt.setSize(Math.max(2,t),Math.max(2,e)),this.m.uniforms.uAsp.value=t/e}get on(){return this.d.length>0||this.mist>.01}splash(t,e=.5){this.mist<.04&&(this.seed=Pi()*90),this.mist=Math.min(1,this.mist+.04+t*.17);let n=12+Math.round(t*62*(.6+Pi()*.8)),s=this.m.uniforms.uAsp.value;for(let r=0;r<n&&this.d.length<_h;r++){let o=Math.PI*(.5+(Pi()+Pi()-1)*.62),a=.1+Pi()**.75*(.55+.55*t),c=Math.cos(o),l=Math.sin(o),h=Pi(),p=h<.05?.0058+Pi()*.0032:.0022+h*h*.0062,u=.05+Pi()*.09,d=e+c*a*1.5/s*1.3,v=.04+l*a;this.d.push({x:d,y:v,r:p,vx:c*.5/s,vy:l*.5,an:Math.atan2(-c,l),hit:u,l:-Pi()*.08,L:.16+Pi()*.34+p*26,k:Pi(),st:1.6+Pi()*2.4})}}update(t,e){let n=Math.min(1,e/30);this.mist=Math.max(0,this.mist-t*(.75+.55*n));let s=0;for(let r of this.d)r.l+=t,!(r.l>r.L||r.y<-.02||r.y>1.02)&&(r.l>=0&&(r.hit>0?(r.hit-=t,r.x+=r.vx*t,r.y+=r.vy*t):(r.st+=(1.05-r.st)*Math.min(1,t*11),r.x+=(r.x-.5)*n*.1*t,r.y+=((r.y-.45)*n*.08-r.r*1.5)*t)),this.d[s++]=r);this.d.length=s,this.d.forEach((r,o)=>{let a=Math.max(0,r.l)/r.L;this.P.setXYZW(o,r.x,r.y,r.l<0?0:r.r*Math.min(1,r.l*26+.4)*Math.sqrt(1-a*a),0),this.Q.setXYZW(o,r.st,r.an*Math.min(1,Math.max(0,r.st-1)),r.k,.7)}),this.g.instanceCount=s,this.P.needsUpdate=this.Q.needsUpdate=!0}render(t){t.setRenderTarget(this.rt),t.setClearColor(this.c0,0),t.clear(),t.render(this.scene,this.cam),t.setClearColor(0,0)}};var $v=Hi,Kv="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Ja=[{name:"niska",px:55e4,msaa:0,steps:8,refl:.34,shadow:1024,bloom:4,ao:5,blur:0},{name:"\u015Brednia",px:95e4,msaa:2,steps:11,refl:.42,shadow:1536,bloom:5,ao:7,blur:0},{name:"wysoka",px:15e5,msaa:4,steps:15,refl:.5,shadow:2048,bloom:5,ao:9,blur:1},{name:"ultra",px:29e5,msaa:4,steps:20,refl:.6,shadow:2048,bloom:6,ao:11,blur:1}],Mh=`
uniform vec4 uFog;            // g\u0119sto\u015B\u0107, wysoko\u015B\u0107, zamglenie sta\u0142e, si\u0142a \u015Bwiat\u0142a
uniform vec3 uCam; uniform mat4 uIP,uCW; uniform highp sampler2D tDepth; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 rayV(vec2 uv){ vec4 p=uIP*vec4(uv*2.-1.,1.,1.); return p.xyz/-p.z; }
float optD(float y0,float dy,float t){ float a=max(y0,0.)/uFog.y; float k=dy*t/uFog.y; float e=abs(k)<1e-3?1.:(1.-exp(-clamp(k,-20.,40.)))/k; return uFog.x*exp(-a)*e*t+uFog.z*t; }
`,ja=class{constructor(t,e){this.r=t,this.scene=e,this.depthMat=Ba(),this.quad=new Ge(new ki(2,2)),this.quad.frustumCulled=!1,this.qs=new Qi,this.qs.add(this.quad),this.qc=new ji,this.shCam=new fo(-1,1,1,-1,1,900),this.refCam=new Fn,this.bias=new ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.farRT=this.shadowRT(2048),this.dirtyFar=!0,this.u={uFog:{value:new ke(.004,18,4e-4,1)},uCam:{value:new tt},uIP:{value:new ce},uCW:{value:new ce},tDepth:{value:null},uNF:{value:new Lt}};let n=(r,o,a)=>new Tn({glslVersion:Oi,vertexShader:Kv,fragmentShader:`layout(location=0) out vec4 o; in vec2 vUv;
`+o,uniforms:r,depthTest:!1,depthWrite:!1,defines:a||{}});this.mAtmo=n({...Kn,...this.u,uRes:{value:new Lt}},Gi+Mh+`uniform vec2 uRes;
      vec3 vp(vec2 uv){ return rayV(uv)*linZ(textureLod(tDepth,uv,0.).r); }
      void main(){
        float d=textureLod(tDepth,vUv,0.).r; float z=linZ(d); vec3 rv=rayV(vUv); float rl=length(rv); vec3 rd=mat3(uCW)*rv/rl; float t=z*rl;
        float j=ign(gl_FragCoord.xy);
        // --- mg\u0142a: marsz po promieniu z pr\xF3bkowaniem mapy cieni i mapy latarni ---
        const float MAXD=120.; float tm=min(t,MAXD); vec3 L=vec3(0.); float Tr=1.; float c=dot(rd,uSunDir);
        float ph=mix(.08,(1.-.5776)/(12.566*pow(1.5776-1.52*c,1.5))*1.25,.8); vec3 amb=envDiff(vec3(0,1,0))*.30;
        float p0=0.; for(int i=0;i<STEPS;i++){ float f=(float(i)+1.)/float(STEPS); float p1=tm*f*f; float s=mix(p0,p1,j),ds=p1-p0; p0=p1; vec3 q=uCam+rd*s;
          float y=max(q.y,0.); float wisp=.45+1.1*tnoise(q.xz*.085+vec2(uTime*.12,q.y*.2-uTime*.05)); float den=(uFog.x*exp(-y/uFog.y)*wisp+uFog.z);
          vec3 ls; vec3 sc=(uShNearM*vec4(q,1.)).xyz; vec2 e=abs(sc.xy-.5); float sh; if(max(e.x,e.y)<.49) sh=texture(uShNear,sc); else sh=texture(uShFar,(uShFarM*vec4(q,1.)).xyz);
          vec4 cm=texture(uCity,(q.xz-uCityR.xy)*uCityR.zw); ls=uSunCol*ph*sh+amb*mix(cm.a,1.,clamp(q.y/20.,0.,1.))+cm.rgb*uLamp*.62*smoothstep(11.,5.5,q.y);
          vec3 h=q-uHeadP; float hd=length(h); float cs=dot(h/max(hd,.01),uHeadD); ls+=uHeadC*smoothstep(.86,.985,cs)*.10/(1.+hd*hd*.05);
          float a=den*ds; L+=Tr*(1.-exp(-a))*ls*uFog.w; Tr*=exp(-a); }
        if(t>MAXD){ float o1=optD(uCam.y,rd.y,MAXD),o2=optD(uCam.y,rd.y,min(t,d>=1.?2600.:t)); vec3 hc=skyGrad(normalize(vec3(rd.x,max(rd.y,0.)*.4+.03,rd.z)))*.8; L+=hc*(exp(-o1)-exp(-o2)); }
        // --- SSAO ---
        float ao=0.; if(z<70.){ vec2 px=1./uRes; vec3 P=rv*z; vec3 r=vp(vUv+vec2(px.x,0.)),l=vp(vUv-vec2(px.x,0.)),u=vp(vUv+vec2(0.,px.y)),b=vp(vUv-vec2(0.,px.y));
          vec3 dx=abs(r.z-P.z)<abs(P.z-l.z)?r-P:P-l,dy=abs(u.z-P.z)<abs(P.z-b.z)?u-P:P-b; vec3 n=normalize(cross(dx,dy)); float R=mix(.35,1.1,smoothstep(4.,16.,z)); float pr=min(R/z*.9,.22);
          for(int i=0;i<AOS;i++){ float a=(float(i)+j)*2.39996+j*6.28,q=sqrt((float(i)+.5)/float(AOS))*pr; vec3 v=vp(vUv+vec2(cos(a),sin(a)*uRes.x/uRes.y)*q)-P; float vv=dot(v,v); ao+=max(dot(v,n)-.012*z*.2-.01,0.)/(vv+.02*R)*smoothstep(R*R*2.2,0.,vv); }
          ao=clamp(1.-ao/float(AOS)*R*2.6,0.,1.); ao=mix(ao,1.,smoothstep(45.,70.,z)); } else ao=1.;
        o=vec4(L,ao); }`),this.mBlur=n({t:{value:null},uPx:{value:new Lt},...this.u},Mh+`uniform sampler2D t; uniform vec2 uPx;
      void main(){ float z=linZ(textureLod(tDepth,vUv,0.).r); vec4 s=vec4(0.); float w=0.; for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){ vec2 u=vUv+(vec2(x,y)+.5)*uPx; float q=linZ(textureLod(tDepth,u,0.).r); float k=1./(1.+abs(q-z)*22./z*2.); s+=textureLod(t,u,0.)*k; w+=k; } o=s/w; }`);let s=Mh+`uniform sampler2D tS,tA; uniform vec2 uHalf; 
      vec4 atmo(vec2 uv,float z){ vec2 q=uv/uHalf-.5; vec2 i=floor(q),f=q-i; vec4 s=vec4(0.); float w=0.; for(int k=0;k<4;k++){ vec2 g=vec2(k&1,k>>1); vec2 u=(i+g+.5)*uHalf; float d=linZ(textureLod(tDepth,u,0.).r); float b=(k%2==1?f.x:1.-f.x)*(k>1?f.y:1.-f.y)+.02; b/=1.+abs(d-z)*30./z; s+=textureLod(tA,u,0.)*b; w+=b; } return s/w; }
      float trans(vec2 uv,float d){ float z=linZ(d); vec3 rv=rayV(uv); float l=length(rv); vec3 rd=mat3(uCW)*rv/l; return exp(-optD(uCam.y,rd.y,d>=1.?2600.:z*l)); }
      vec3 scene(vec2 uv){ float d=textureLod(tDepth,uv,0.).r; vec4 a=atmo(uv,linZ(d)); vec3 c=textureLod(tS,uv,0.).rgb; float lum=dot(c,vec3(.3,.6,.1)); float ao=mix(a.a,1.,smoothstep(1.2,3.5,lum)); return c*ao*trans(uv,d)+a.rgb; }`;this.mPre=n({...this.u,tS:{value:null},tA:{value:null},uHalf:{value:new Lt},uPx:{value:new Lt}},s+`uniform vec2 uPx;
      void main(){ vec3 s=vec3(0.); float w=0.; for(int i=0;i<5;i++){ vec2 q=i==0?vec2(0.):vec2(i==1||i==3?-1.:1.,i<3?-1.:1.); vec3 c=textureLod(tS,vUv+q*uPx,0.).rgb; float d=textureLod(tDepth,vUv+q*uPx,0.).r; c=min(c,vec3(24.))*trans(vUv,d); float k=1./(1.+max(c.r,max(c.g,c.b))); s+=c*k; w+=k; } vec3 c=s/w+textureLod(tA,vUv,0.).rgb*.6; float l=max(c.r,max(c.g,c.b)); float kn=clamp(l-.75,0.,.9); kn=kn*kn/3.6; o=vec4(c*max(kn,l-1.2)/max(l,1e-3),1.); }`),this.mDown=n({t:{value:null},uPx:{value:new Lt}},`uniform sampler2D t; uniform vec2 uPx; #define S(x,y) textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb
      void main(){ vec3 c=S(0.,0.)*.125+(S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))*.125+(S(-2.,0.)+S(2.,0.)+S(0.,-2.)+S(0.,2.))*.0625+(S(-2.,-2.)+S(2.,-2.)+S(-2.,2.)+S(2.,2.))*.03125; o=vec4(c,1.); }`.replace("#define",`
#define`).replace(`.rgb
`,`.rgb
`)),this.mUp=n({t:{value:null},uPx:{value:new Lt},k:{value:1}},`uniform sampler2D t; uniform vec2 uPx; uniform float k;
      vec3 S(float x,float y){ return textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb; }
      void main(){ o=vec4((S(0.,0.)*4.+(S(-1.,0.)+S(1.,0.)+S(0.,-1.)+S(0.,1.))*2.+S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))/16.*k,1.); }`),this.mUp.blending=ca,this.mUp.transparent=!0,this.mFinal=n({...this.u,tS:{value:null},tA:{value:null},tB:{value:null},uHalf:{value:new Lt},uExp:{value:1},uSpd:{value:0},uRush:{value:0},uTime:Kn.uTime,uFade:{value:0},tW:{value:null},uDrops:{value:0},uGr:{value:1},uMist:{value:new tt},uTint:{value:new ae(1,1,1)},uC:{value:new Lt(.5,.45)}},To+s+`uniform sampler2D tB,tW; uniform float uDrops,uGr; uniform vec3 uMist; uniform float uExp,uSpd,uRush,uTime,uFade; uniform vec3 uTint; uniform vec2 uC;
      vec3 aces(vec3 c){ // ACES RRT+ODT, dopasowanie Stephena Hilla
        c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c; vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.432951)+.238081; c=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      // mikrokrople: siatka kom\xF3rek, w ka\u017Cdej najwy\u017Cej jedna kropelka; znikaj\u0105 po kolei, gdy mgie\u0142ka schnie
      vec3 mist(vec2 u,float n){ vec2 q=u*n,c=floor(q); vec2 h=h22(c+uMist.y),f=fract(q)-.5-(h-.5)*.55; float s=h21(c*1.7+uMist.y+7.),lim=uMist.x*(.35+.65*smoothstep(1.15,.1,vUv.y+.25*abs(vUv.x-.5))); float r=mix(.12,.31,s*s)*smoothstep(lim,lim-.12,h21(c+uMist.y+31.)); float d=length(f); return r<.02?vec3(0.):vec3(f/r,1.)*smoothstep(r,r*.72,d); }
      void main(){ vec2 uv=vUv; vec4 dw=vec4(0.); float dm=0.; vec3 mi=vec3(0.); if(uMist.x>.01){ vec2 u=vUv*vec2(uMist.z,1.); mi=mist(u,46.); vec3 m2=mist(u+.37,86.); mi=mi.z>.0?mi:m2; } if(uDrops>.5){ dw=texture(tW,vUv); dm=smoothstep(.02,.30,dw.b); if(dm>0.) uv=clamp(vUv-(dw.rg-.5)*.16*dm,.003,.997); } if(dm<=0.) uv=clamp(uv-mi.xy*.042*mi.z,.003,.997); vec3 c=scene(uv); vec2 r=vUv-uC; float e=dot(r,r);
        // rozmycie p\u0119du: przy dodaniu gazu i du\u017Cej pr\u0119dko\u015Bci obraz rozci\u0105ga si\u0119 od punktu, w kt\xF3ry jedziesz
        float k=uSpd*smoothstep(.035,.40,e); if(k>.015&&dm<.01){ vec3 s=vec3(0.); float j=ign(gl_FragCoord.xy+fract(uTime)*50.),wt=0.; for(int i=0;i<BN;i++){ float g=(float(i)+j)/float(BN),w=1.-.45*g; vec2 q=vUv-r*k*.30*g; s+=min(textureLod(tS,q,0.).rgb*trans(q,textureLod(tDepth,q,0.).r)+textureLod(tA,q,0.).rgb,vec3(12.))*w; wt+=w; } c=mix(c,s/wt,smoothstep(.015,.10,k)); }
        // smugi \u015Bwiat\u0142a: jasne punkty ci\u0105gn\u0105 si\u0119 promieni\u015Bcie, a szum po k\u0105cie dzieli je na w\u0142\xF3kna
        if(uRush>.01&&dm<.01){ float asp=float(textureSize(tS,0).x)/float(textureSize(tS,0).y); vec2 ra=r*vec2(asp,1.); float an=atan(ra.y,ra.x),lr=log(length(ra)+.02),m=uRush*smoothstep(.02,.22,e); vec3 st=vec3(0.); float j=ign(gl_FragCoord.yx+fract(uTime)*70.); for(int i=0;i<8;i++){ float g=(float(i)+j)/8.; vec3 b=texture(tB,vUv-r*(.05+.62*g)).rgb; st+=max(min(b,vec3(4.))-.16,vec3(0.))*(1.-g*.8); }
          float fi=vnoise(vec2(an*46.+80.,lr*1.6-uTime*5.)),fj=vnoise(vec2(an*118.+300.,lr*1.1-uTime*8.)); vec3 loc=texture(tB,vUv-r*.35).rgb; c+=st/8.*m*(.65+8.*fi*fi*fi); c+=m*smoothstep(.70,.98,fj)*(loc*1.2+vec3(.034,.032,.030)); }
        c+=texture(tB,uv).rgb*.85; if(dm>0.){ vec2 dn=dw.rg-.5; c*=mix(1.,.78+.40*dw.b,dm); c+=dm*(smoothstep(.09,.0,length(dn-vec2(-.13,.15)))*(.12+c*1.6)+smoothstep(.12,.36,-dn.y)*(.03+.35*c)); } else if(mi.z>0.){ c*=mix(1.,.84,mi.z); c+=mi.z*(smoothstep(.55,.0,length(mi.xy-vec2(-.35,.42)))*(.07+c*1.2)+smoothstep(.2,.9,-mi.y)*(.05+.40*c)); } if(uMist.x>.01){ float ve=uMist.x*(.35+.65*smoothstep(1.,.0,vUv.y+abs(vUv.x-.5)*.5))*(.75+.5*vnoise(vUv*vec2(uMist.z,1.)*5.+uMist.y)); c=c*(1.-.07*ve)+ve*(texture(tB,vUv).rgb*.22+vec3(.006,.007,.008)); } c*=uExp*uTint*(1.-e*.55);
        c=aces(c); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.08); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); { float fr=floor(uTime*24.); vec2 gp=gl_FragCoord.xy*uGr; float g1=h21(floor(gp)+fr*17.3)-.5,g2=vnoise(gp*.45+fr*9.1)-.5,lm=dot(c,vec3(.3,.6,.1)); c+=(g1*.052+g2*.050)*(.35+.65*smoothstep(1.,.15,lm))*smoothstep(-.02,.10,lm); } c+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.008; o=vec4(c*(1.-uFade),1.); }`,{BN:8}),this.tier=-1,this.lens=new Ka}shadowRT(t){let e=new xn(t,t,{generateMipmaps:!1});return e.depthTexture=new Xs(t,t,Ji),e.depthTexture.compareFunction=Ua,e.depthTexture.minFilter=e.depthTexture.magFilter=vn,e}setTier(t){this.tier=t,this.size(this.w,this.h,!0)}size(t,e,n){var u;if(!n&&t===this.w&&e===this.h)return;this.w=t,this.h=e;let s=Ja[this.tier];if(!s||!t)return;let r=Math.min(window.devicePixelRatio||1,3),o=Math.min(r,Math.sqrt(s.px/(t*e))),a=Math.max(2,Math.round(t*o)),c=Math.max(2,Math.round(e*o));this.r.setPixelRatio(1),this.r.setSize(a,c,!1),this.W=a,this.H=c;for(let d of[this.main,this.refl,this.atA,this.atB,this.nearRT,...this.bl||[]])d&&((u=d.depthTexture)==null||u.dispose(),d.dispose());let l={type:$v,depthBuffer:!1,minFilter:vn,magFilter:vn};this.main=new xn(a,c,{...l,depthBuffer:!0,samples:s.msaa}),this.main.depthTexture=new Xs(a,c,Ji),this.refl=new xn(Math.round(a*s.refl),Math.round(c*s.refl),{...l,depthBuffer:!0,generateMipmaps:!0,minFilter:ui}),this.lens.size(a,c);let h=a>>1,p=c>>1;this.atA=new xn(h,p,l),this.atB=new xn(h,p,l),this.hw=h,this.hh=p,this.bl=[];for(let d=0;d<s.bloom;d++)this.bl.push(new xn(Math.max(1,h>>d),Math.max(1,p>>d),l));this.nearRT=this.shadowRT(s.shadow),Kn.uShNear.value=this.nearRT.depthTexture,Kn.uShFar.value=this.farRT.depthTexture,Kn.uRefl.value=this.refl.texture,Object.assign(this.mAtmo.defines,{STEPS:s.steps,AOS:s.ao}),this.mAtmo.needsUpdate=!0,this.mFinal.defines.BN=s.blur?12:8,this.mFinal.needsUpdate=!0}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}shadow(t,e,n,s,r,o,a){let c=this.shCam,l=Kn.uSunDir.value,h=330;c.left=c.bottom=-r,c.right=c.top=r,c.near=1,c.far=760,c.up.set(0,1,0),c.position.set(0,0,0).add(l),c.lookAt(0,0,0),c.updateMatrixWorld();let p=new tt(e,n,s).applyQuaternion(c.quaternion.clone().invert()),u=2*r/t.width;p.x=Math.round(p.x/u)*u,p.y=Math.round(p.y/u)*u,p.applyQuaternion(c.quaternion),c.position.copy(p).addScaledVector(l,h),c.updateMatrixWorld(),c.updateProjectionMatrix(),o.multiplyMatrices(this.bias,c.projectionMatrix).multiply(c.matrixWorldInverse);let d=[],v=[];this.scene.traverse(M=>{!M.isMesh||!M.visible||(M.userData.noShadow||!a(M)?(M.visible=!1,d.push(M)):(v.push([M,M.material]),M.material=M.userData.depthMat||this.depthMat))}),this.r.setRenderTarget(t),this.r.clear(),this.r.render(this.scene,c);for(let M of d)M.visible=!0;for(let[M,x]of v)M.material=x}reflect(t){let e=this.refCam,n=0;t.updateMatrixWorld();let s=new tt().setFromMatrixPosition(t.matrixWorld),r=new tt(0,0,-1).transformDirection(t.matrixWorld),o=new tt(0,1,0).transformDirection(t.matrixWorld);s.y=2*n-s.y,r.y*=-1,o.y*=-1,e.position.copy(s),e.up.copy(o),e.lookAt(s.clone().add(r)),e.projectionMatrix.copy(t.projectionMatrix),e.updateMatrixWorld(),Kn.uReflM.value.multiplyMatrices(this.bias,e.projectionMatrix).multiply(e.matrixWorldInverse);let a=new Ni(new tt(0,1,0),.02).applyMatrix4(e.matrixWorldInverse),c=new ke(a.normal.x,a.normal.y,a.normal.z,a.constant),l=e.projectionMatrix.elements,h=new ke((Math.sign(c.x)+l[8])/l[0],(Math.sign(c.y)+l[9])/l[5],-1,(1+l[10])/l[14]);c.multiplyScalar(2/c.dot(h)),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let p=[];this.scene.traverse(u=>{u.visible&&u.userData.noRefl&&(u.visible=!1,p.push(u))}),this.r.setRenderTarget(this.refl),this.r.clear(),this.r.render(this.scene,e);for(let u of p)u.visible=!0}render(t,e,n){let s=this.r,r=Ja[this.tier];s.autoClear=!1,this.dirtyFar&&(this.shadow(this.farRT,432,10,250,610,Kn.uShFarM.value,l=>l.userData.static),this.dirtyFar=!1),this.shadow(this.nearRT,e.x,e.y,e.z,44,Kn.uShNearM.value,()=>!0),this.reflect(t),s.setRenderTarget(this.main),s.clear(),s.render(this.scene,t);let o=this.u;o.uCam.value.setFromMatrixPosition(t.matrixWorld),o.uIP.value.copy(t.projectionMatrixInverse),o.uCW.value.copy(t.matrixWorld),o.uNF.value.set(t.near,t.far),o.tDepth.value=this.main.depthTexture,this.mAtmo.uniforms.uRes.value.set(this.hw,this.hh),this.pass(this.mAtmo,this.atA),this.mBlur.uniforms.t.value=this.atA.texture,this.mBlur.uniforms.uPx.value.set(1/this.hw,1/this.hh),this.pass(this.mBlur,this.atB);let a=this.mPre.uniforms;a.tS.value=this.main.texture,a.tA.value=this.atB.texture,a.uHalf.value.set(1/this.hw,1/this.hh),a.uPx.value.set(1/this.W,1/this.H),this.pass(this.mPre,this.bl[0]);for(let l=1;l<r.bloom;l++)this.mDown.uniforms.t.value=this.bl[l-1].texture,this.mDown.uniforms.uPx.value.set(1/this.bl[l-1].width,1/this.bl[l-1].height),this.pass(this.mDown,this.bl[l]);for(let l=r.bloom-1;l>0;l--)this.mUp.uniforms.t.value=this.bl[l].texture,this.mUp.uniforms.k.value=.72,this.mUp.uniforms.uPx.value.set(1/this.bl[l].width,1/this.bl[l].height),this.pass(this.mUp,this.bl[l-1]);let c=this.mFinal.uniforms;c.tS.value=this.main.texture,c.tA.value=this.atB.texture,c.tB.value=this.bl[0].texture,c.uHalf.value.set(1/this.hw,1/this.hh),c.uSpd.value=n.speed,c.uRush.value=n.rush||0,c.uFade.value=n.fade,c.uGr.value=Math.min(1,720/this.H),c.uDrops.value=this.lens.d.length?1:0,c.uMist.value.set(this.lens.mist,this.lens.seed,this.lens.m.uniforms.uAsp.value),this.lens.d.length&&(this.lens.render(s),c.tW.value=this.lens.rt.texture),this.pass(this.mFinal,null)}};var Qa=class{constructor(){this.on=!0}start(){var f,A,_;if(this.c){(A=(f=this.c).resume)==null||A.call(f);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.sampleRate,s=this.out=e.createGain(),r=e.createDynamicsCompressor();s.gain.value=0,s.connect(r),r.connect(e.destination);let o=16,a=Math.round(n/50),c=e.createBuffer(1,a*o,n),l=c.getChannelData(0);for(let m=0;m<o;m++){let N=.85+Math.random()*.3;for(let P=0;P<a;P++){let U=P/n,k=Math.exp(-U*210)*Math.sin(2*Math.PI*118*U*(1+.5*Math.exp(-U*90)))*1.1+Math.exp(-U*420)*(Math.random()*2-1)*.55+Math.exp(-((U-.01)**2)*9e4)*-.35+.1*Math.sin(2*Math.PI*25*U);l[m*a+P]+=k*N*.8}}let h=this.eng=e.createBufferSource();h.buffer=c,h.loop=!0;let p=e.createWaveShaper(),u=new Float32Array(257);for(let m=0;m<257;m++)u[m]=Math.tanh((m/128-1)*2.6);p.curve=u,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.Q.value=1.2;let d=e.createBiquadFilter();d.type="peaking",d.frequency.value=240,d.gain.value=7,d.Q.value=1,this.eg=e.createGain(),h.connect(p),p.connect(d),d.connect(this.lp),this.lp.connect(this.eg),this.eg.connect(s),h.start();let v=e.createBuffer(1,n*2,n),M=v.getChannelData(0);for(let m=0;m<M.length;m++)M[m]=Math.random()*2-1;this.nb=v;let x=(m,N,P)=>{let U=e.createBufferSource();U.buffer=v,U.loop=!0;let k=e.createBiquadFilter();k.type=m,k.frequency.value=N,k.Q.value=P;let g=e.createGain();return g.gain.value=0,U.connect(k),k.connect(g),g.connect(s),U.start(),{fl:k,g}};this.sq=x("bandpass",1150,7),this.sq2=x("bandpass",760,2.2),this.wind=x("lowpass",500,.4),this.road=x("highpass",3200,.3),(_=e.resume)==null||_.call(e)}set(t,e){this.c&&t.setTargetAtTime(e,this.c.currentTime,.035)}update(t,e,n){if(!this.c)return;this.set(this.out.gain,this.on&&e?.85:0);let s=t.rpm;this.eng.playbackRate.setTargetAtTime(s/6e3*(t.shiftT?.93:1),this.c.currentTime,.02),this.set(this.lp.frequency,420+2600*t.throttle*(s/9e3)+s*.09),this.set(this.eg.gain,.2+.26*t.throttle+.05*s/9e3);let r=t.slide*Math.min(1,t.speed/14);this.set(this.sq.g.gain,r*.16*(1-n*.45)),this.set(this.sq.fl.frequency,900+420*Math.abs(t.beta)+t.speed*9),this.set(this.sq2.g.gain,r*.26);let o=Math.min(1,t.speed/45);this.set(this.wind.g.gain,o*o*.34),this.set(this.wind.fl.frequency,260+1100*o),this.set(this.road.g.gain,n*Math.min(1,t.speed/18)*.045*(t.grounded?1:.1))}hit(t,e=220){if(!this.c||!this.on)return;let n=this.c,s=n.createBufferSource(),r=n.createGain(),o=n.createBiquadFilter();s.buffer=this.nb,o.type="lowpass",o.frequency.value=e,r.gain.setValueAtTime(Math.min(1.4,t),n.currentTime),r.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),s.connect(o),o.connect(r),r.connect(this.out),s.start(0,Math.random()),s.stop(n.currentTime+.4)}chime(t=0){if(!this.c||!this.on)return;let e=this.c;[0,4,7].forEach((n,s)=>{let r=e.createOscillator(),o=e.createGain();r.type="triangle",r.frequency.value=440*2**((n+t)/12),o.gain.setValueAtTime(0,e.currentTime+s*.07),o.gain.linearRampToValueAtTime(.09,e.currentTime+s*.07+.01),o.gain.exponentialRampToValueAtTime(.001,e.currentTime+s*.07+.5),r.connect(o),o.connect(this.out),r.start(e.currentTime+s*.07),r.stop(e.currentTime+s*.07+.55)})}};var tc=class{constructor(t,e){this.on=t;let n=window.OsloApp;if(this.app=n&&n.vibrate?n:null,this.vib="vibrate"in navigator,!this.app&&!this.vib&&e&&/iP(hone|od)|Mac/.test(navigator.platform||navigator.userAgent)){let s=this.lab=document.createElement("label"),r=document.createElement("input");r.type="checkbox",r.setAttribute("switch",""),r.tabIndex=-1,s.style.cssText="position:absolute;left:-99px;top:0;opacity:0;pointer-events:none",s.setAttribute("aria-hidden","true"),s.append(r),document.body.append(s)}this.ok=!!this.app||e&&this.vib||!!this.lab,this.busy=0,this.t=0,this.next=0,this.n=0}raw(t,e){if(!(!this.on||!this.ok)){this.n++;try{this.app?this.app.vibrate(Math.round(t),Math.max(1,Math.min(255,Math.round(e*255)))):this.lab?this.lab.click():navigator.vibrate(Math.max(5,Math.round(t*(.3+.7*e))))}catch{}}}hit(t,e){this.t<this.busy&&e<this.pow||(this.pow=e,this.busy=this.t+t/1e3+.03,this.raw(t,e))}update(t,e){this.t+=t,!(this.t<this.busy||this.t<this.next||e<.06)&&(this.next=this.t+(this.lab?.13:.075),this.raw(48,Math.min(1,e)))}};var te=i=>document.getElementById(i),un=Kn,Ye=(i,t,e)=>Math.min(e,Math.max(t,i)),mn={get(i,t){try{return JSON.parse(localStorage.getItem("oslodrift."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("oslodrift."+i,JSON.stringify(t))}catch{}}},Jv=()=>new Promise(i=>setTimeout(i,0)),ir=async(i,t)=>{te("bar").style.transform=`scaleX(${i})`,te("loadtxt").textContent=t,await Jv()},ec={dusk:{label:"Zmierzch",sun:[-.62,.235,.75],col:[12,6,2.5],zen:[.11,.24,.52],hor:[.52,.46,.53],glow:[1.9,.74,.22],gnd:[.05,.052,.064],rim:[2.3,1.3,.72],lamp:.8,lit:.42,fog:[.0048,15,32e-5,1],exp:1.08,cloud:[.4,.85,1,0],stars:0,wet:.32,head:11},night:{label:"Noc",sun:[-.5,.62,.6],col:[.34,.48,.8],zen:[.006,.012,.03],hor:[.045,.05,.075],glow:[.05,.06,.085],gnd:[.012,.012,.016],rim:[.55,.78,1.3],lamp:1.25,lit:.5,fog:[.0075,12,3e-4,1],exp:1.5,cloud:[.46,.7,2,0],stars:1.6,wet:.4,head:16},dawn:{label:"Mg\u0142a",sun:[.74,.2,.62],col:[9,6,3.9],zen:[.24,.33,.44],hor:[.62,.56,.53],glow:[1.5,.85,.42],gnd:[.08,.076,.072],rim:[1,.85,.7],lamp:.55,lit:.25,fog:[.0125,15,7e-4,1.25],exp:1.2,cloud:[.36,.7,.8,0],stars:0,wet:.3,head:8}},Kr=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,Sh=te("stage"),$r=!1,bh=i=>$r?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY];function Bf(){let i=innerWidth,t=innerHeight;if(!i||!t)return null;$r=Kr&&t>i;let e=$r?t:i,n=$r?i:t,s=document.documentElement.classList;return Sh.style.cssText=$r?`width:${e}px;height:${n}px;transform:translateX(${i}px) rotate(90deg)`:"",s.toggle("rot",$r),s.toggle("port",e<n),s.toggle("low",n<440),s.toggle("touch",Kr),[e,n]}Bf();async function jv(){var Cn,Ti,Sn;await ir(.05,"Uruchamiam silnik");try{await Promise.race([document.fonts.load('800 40px "Familjen Grotesk"'),new Promise(nt=>setTimeout(nt,1500))])}catch{}let i=te("gl"),t;try{t=new Ma({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{return Po("Ta gra potrzebuje WebGL 2. Otw\xF3rz j\u0105 w aktualnej przegl\u0105darce Chrome, Safari lub Firefox.")}let e=t.getContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return Po("Ta karta graficzna nie obs\u0142uguje renderowania HDR, kt\xF3rego gra wymaga.");e.getExtension("OES_texture_float_linear"),t.outputColorSpace=gi,t.toneMapping=Ki,t.info.autoReset=!1,i.addEventListener("webglcontextlost",nt=>{nt.preventDefault(),Po("Przegl\u0105darka zwolni\u0142a pami\u0119\u0107 grafiki. Od\u015Bwie\u017C stron\u0119, \u017Ceby jecha\u0107 dalej.")});let n=matchMedia("(pointer:coarse)").matches,s=new Qi,r=new Fn(60,1,.25,5200),o=new ja(t,s);await ir(.15,"Licz\u0119 tekstury: asfalt, ceg\u0142a, bruk");let a=Qu(t,n?512:1024);await ir(.35,"Stawiam kwarta\u0142y i Operahuset");let c=af(),l=c.world;un.uCity.value=c.map,un.uCityR.value.copy(c.mapRect);{let{o:nt,u:mt}=c.opera;un.uOpera.value.set(nt[0],nt[1],mt[0],mt[1])}await ir(.55,"Gasz\u0119 i zapalam latarnie");let h=lf(a),p=vh(a),u=(nt,mt,Et={})=>{let It=new Ge(nt,mt);return Object.assign(It.userData,Et),s.add(It),It.matrixAutoUpdate=!1,It},d=[];for(let nt of c.chunks.values())u(nt.geo(),h,{static:1}),nt.detail&&d.push(u(nt.detail.geo(),h,{noRefl:1}));u(c.posts.geo(),h,{}),u(c.surf.geo(),p,{noRefl:1,noShadow:1});{let nt=vh(a);nt.polygonOffsetFactor=-1,nt.polygonOffsetUnits=-2,u(c.marks.geo(),nt,{noRefl:1,noShadow:1}).renderOrder=1}u(c.signs.geo(),gf(ef()),{noShadow:1});{let nt=new ps(new _o(.26,10,6).scale(1,.32,1),vf(),c.bulbs.length),mt=new yn;c.bulbs.forEach((Et,It)=>{mt.position.set(Et[0],Et[1],Et[2]),mt.updateMatrix(),nt.setMatrixAt(It,mt.matrix)}),nt.computeBoundingSphere(),nt.userData.noShadow=1,s.add(nt)}k(),g(),y();{let nt=u(new _o(1,32,20),pf(),{noShadow:1});nt.frustumCulled=!1,nt.renderOrder=-1}await ir(.72,"Skr\u0119cam Svartpilena 401");let v=Ao(),M=Ao();M.side=zn,M.uniforms.uKick.value=.35,v.uniforms.uKick.value=.18;let x=Ao({RIDER:1});x.side=zn;let f=Ao({RIDER:1,SKIN:1}),A=Nf(M,x,{mat:f,uB:f.uniforms.uB,depth:Ba({SKIN:1},f.uniforms.uB)});s.add(A.root);let _=kf(c,v,s,16),m=new za(l),N=new Oa,P=new Qa,U=T();P.on=mn.get("sound",!0);function k(){let nt=new $e({position:3,normal:3,uv:2,aR:1}),mt=5,Et=()=>(mt=mt*16807%2147483647)/2147483647;for(let me=0;me<74;me++){let Ve=Et()*6.283,Ce=Et()*2-1,Ot=Math.cbrt(Et())*.95,Ht=Math.sqrt(1-Ce*Ce),Gt=new tt(Math.cos(Ve)*Ht,Ce,Math.sin(Ve)*Ht),Xe=new tt(Gt.x*Ot*1.75,4.7+Gt.y*Ot*2.15,Gt.z*Ot*1.75),ge=.75+Et()*.45,Ne=new tt(Et()-.5,Et()-.5,Et()-.5).normalize(),wn=new tt().crossVectors(Ne,new tt(Et()-.5,Et()+.2,Et()-.5)).normalize(),ci=Gt.clone().multiplyScalar(.85).add(new tt(0,.3,0)).normalize(),ni=(Ai,sr)=>{let Jr=Xe.clone().addScaledVector(Ne,Ai*ge).addScaledVector(wn,sr*ge);return{position:[Jr.x,Jr.y,Jr.z],normal:[ci.x,ci.y,ci.z],uv:[Ai*.5+.5,sr*.5+.5],aR:.35+.65*Ot}},nn=nt.v(ni(-1,-1));nt.v(ni(1,-1)),nt.v(ni(1,1)),nt.v(ni(-1,1)),nt.quad(nn,nn+1,nn+2,nn+3)}let It=wo(),kt={col:[.1,.085,.07],par:[0,.95,0,0]};pn(It,0,0,0,3.4,.17,.1,7,kt);for(let me=0;me<5;me++){let Ve=me*1.26,Ce=It.n;pn(It,0,0,0,2.2,.06,.03,5,kt);for(let Ot=Ce;Ot<It.n;Ot++){let Ht=It.d.position,Gt=Ht[Ot*3+1];Ht[Ot*3]+=Math.cos(Ve)*Gt*.42,Ht[Ot*3+2]+=Math.sin(Ve)*Gt*.42,Ht[Ot*3+1]=Gt*.9+2.9}}let Yt=tf(),Jt=ff(Yt),Me=df(Yt),Re=nt.geo(),Ue=It.geo(),Je=new Map,He=new yn;c.trees.forEach(me=>{let Ve=(me[0]/170|0)+","+(me[1]/170|0);Je.has(Ve)||Je.set(Ve,[]),Je.get(Ve).push(me)});for(let me of Je.values())for(let[Ve,Ce]of[[Ue,h],[Re,Jt]]){let Ot=new ps(Ve,Ce,me.length);me.forEach((Ht,Gt)=>{He.position.set(Ht[0],.1,Ht[1]),He.rotation.y=Ht[0]*7,He.scale.set(Ht[2],Ht[2]*(1+.16*Math.sin(Ht[1])),Ht[2]),He.updateMatrix(),Ot.setMatrixAt(Gt,He.matrix)}),Ot.computeBoundingSphere(),Ce===Jt&&(Ot.userData.depthMat=Me),s.add(Ot)}}function g(){let nt=new $e({position:3,aD:1}),mt=c.coast,Et=[-1,5,14,34,80,400,3800];for(let kt=0;kt<mt.length-1;kt++)for(let Yt=0;Yt<Et.length-1;Yt++){let Jt=(Re,Ue)=>{let[Je,He]=mt[Re],me=[He[0]-Je[0],He[1]-Je[1]],Ve=Math.hypot(...me),Ce=Ye((Ue-80)/400,0,1),Ot=me[0]/Ve*(1-Ce)+(Re/(mt.length-1)-.5)*1.8*Ce,Ht=me[1]/Ve*(1-Ce)+Ce;return{position:[He[0]+Ot*Ue,mh,He[1]+Ht*Ue],aD:Math.max(0,Ue)}},Me=nt.v(Jt(kt,Et[Yt]));nt.v(Jt(kt+1,Et[Yt])),nt.v(Jt(kt+1,Et[Yt+1])),nt.v(Jt(kt,Et[Yt+1])),nt.quad(Me,Me+3,Me+2,Me+1)}let It=u(nt.geo(),uf(),{noRefl:1,noShadow:1});It.renderOrder=2}function y(){let nt=new $e({position:3,normal:3,aCol:3}),mt=432,Et=245,It=96,kt=22,Yt=(Ot,Ht)=>Math.sin(Ot*.0021+1.3)*Math.cos(Ht*.0017)+.5*Math.sin(Ot*.0052+Ht*.0041)+.25*Math.sin(Ot*.013-Ht*.011)+.1*Math.sin(Ot*.04+Ht*.037),Jt=[],Me=(Ot,Ht)=>{let Gt=Ot/It*Math.PI*2,Xe=Ht/kt,ge=1+6*Xe**1.7,Ne=mt+Math.cos(Gt)*575*ge,wn=Et+Math.sin(Gt)*385*ge,ci=Math.sin(Gt),ni=Ye((ci-.12)/.3,0,1),nn=Ye((ge-1.05)/2.6,0,1),Ai=(18+330*nn**1.25)*(.62+.38*Yt(Ne,wn))*Ye((ge-1)*9,0,1)-1.5*Ye(1.2-ge,0,1),sr=-30+75*Ye(Yt(Ne*1.7+300,wn*1.7)-.25,0,1)*Ye(ge-2.2,0,1)+120*Ye(ge-4.6,0,1);return[Ne,Ai*(1-ni)+sr*ni,wn]};for(let Ot=0;Ot<=kt;Ot++)for(let Ht=0;Ht<=It;Ht++){let Gt=Me(Ht,Ot),Xe=Me(Ht+.5,Ot),ge=Me(Ht,Ot+.5),Ne=new tt(ge[0]-Gt[0],ge[1]-Gt[1],ge[2]-Gt[2]).cross(new tt(Xe[0]-Gt[0],Xe[1]-Gt[1],Xe[2]-Gt[2])).normalize();Ne.y<0&&Ne.negate(),nt.v({position:Gt,normal:[Ne.x,Ne.y,Ne.z],aCol:Gt[1]<60?[.07,.08,.045]:[.03,.052,.034]})}for(let Ot=0;Ot<kt;Ot++)for(let Ht=0;Ht<It;Ht++){let Gt=Ot*(It+1)+Ht;nt.quad(Gt,Gt+1,Gt+It+2,Gt+It+1)}let Re=-760,Ue=-1e3,Je=215,He=[.55,.56,.57],me=[];for(let Ot=0;Ot<=14;Ot++){let Ht=Ot/14;me.push([Re+Ht*170,Je+118*(1-Ht)**1.9+12,Ue+Ht*60])}let Ve=(Ot,Ht,Gt)=>{let Xe=new tt(Ht[0]-Ot[0],Ht[1]-Ot[1],Ht[2]-Ot[2]).cross(new tt(Gt[0]-Ot[0],Gt[1]-Ot[1],Gt[2]-Ot[2])).normalize(),ge=nt.n;for(let Ne of[Ot,Ht,Gt])nt.v({position:Ne,normal:[Xe.x,Xe.y,Xe.z],aCol:He});nt.tri(ge,ge+1,ge+2),nt.tri(ge,ge+2,ge+1)};for(let Ot=0;Ot<14;Ot++)for(let[Ht,Gt,Xe,ge]of[[0,0,-7,7],[0,-9-5*(1-Ot/14),7,7],[0,-9-5*(1-Ot/14),-7,-7]]){let Ne=me[Ot],wn=me[Ot+1],ci=[Ne[0]-Xe*.35,Ne[1]+Ht,Ne[2]+Xe],ni=[Ne[0]-ge*.35,Ne[1]+Gt,Ne[2]+ge],nn=[wn[0]-ge*.35,wn[1]+Gt,wn[2]+ge],Ai=[wn[0]-Xe*.35,wn[1]+Ht,wn[2]+Xe];Ve(ci,ni,nn),Ve(ci,nn,Ai)}for(let Ot of[-1,1])Ve([Re+6,Je+118,Ue-6*Ot],[Re+22,Je-40,Ue-6*Ot],[Re+6,Je-40,Ue-6*Ot]);let Ce=u(nt.geo(),mf(),{noShadow:1,noRefl:1});Ce.material.side=zn,Ce.frustumCulled=!1}function T(){let mt=new Fr;mt.setAttribute("position",new be([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),mt.setIndex([0,1,2,0,2,3]);let Et=new ts(new Float32Array(380*4),4),It=new ts(new Float32Array(380*4),4);mt.setAttribute("iP",Et),mt.setAttribute("iQ",It),mt.instanceCount=380;let kt=new Ge(mt,yf());kt.frustumCulled=!1,kt.renderOrder=5,Object.assign(kt.userData,{noShadow:1,noRefl:1}),s.add(kt);let Yt=Array.from({length:380},()=>({l:0})),Jt=0,Me=520,Re=new En,Ue=new Float32Array(Me*12),Je=new Float32Array(Me*4),He=new Float32Array(Me*4),me=[];for(let Ht=0;Ht<Me;Ht++)me.push(Ht*4,Ht*4+1,Ht*4+2,Ht*4,Ht*4+2,Ht*4+3),He.set([-1,1,1,-1],Ht*4);Re.setIndex(me),Re.setAttribute("position",new On(Ue,3)),Re.setAttribute("aA",new On(Je,1)),Re.setAttribute("aS",new On(He,1));let Ve=new Ge(Re,xf());Ve.frustumCulled=!1,Ve.renderOrder=1.5,Object.assign(Ve.userData,{noShadow:1,noRefl:1}),s.add(Ve);let Ce=0,Ot=null;return{puff(Ht,Gt,Xe,ge,Ne,wn,ci,ni,nn,Ai,sr=0){let Jr=Yt[Jt++%380];Object.assign(Jr,{x:Ht,y:Gt,z:Xe,vx:ge,vy:Ne,vz:wn,s:ci,gr:ni,a:nn,fall:sr,l:Ai,L:Ai,rot:Math.random()*6,rv:Math.random()-.5,k:Math.random()})},skid(Ht,Gt,Xe,ge,Ne){if(Ne<.04){Ot=null;return}let wn=.058,ci=Math.cos(ge),ni=-Math.sin(ge),nn=[Ht-ci*wn,Gt+.018,Xe-ni*wn,Ht+ci*wn,Gt+.018,Xe+ni*wn,Ne];if(!Ot){Ot=nn;return}if(Math.hypot(nn[0]-Ot[0],nn[2]-Ot[2])<.22)return;if(Math.hypot(nn[0]-Ot[0],nn[2]-Ot[2])>4){Ot=nn;return}let Ai=Ce++%Me;Ue.set([Ot[0],Ot[1],Ot[2],Ot[3],Ot[4],Ot[5],nn[3],nn[4],nn[5],nn[0],nn[1],nn[2]],Ai*12),Je.set([Ot[6],Ot[6],Ne,Ne],Ai*4),Ot=nn,Re.attributes.position.needsUpdate=Re.attributes.aA.needsUpdate=!0},update(Ht){Yt.forEach((Gt,Xe)=>{if(Gt.l>0){Gt.l-=Ht,Gt.vy-=Gt.fall*Ht,Gt.x+=Gt.vx*Ht,Gt.y+=Gt.vy*Ht,Gt.fall&&Gt.y<.02&&(Gt.l=Math.min(Gt.l,.04)),Gt.z+=Gt.vz*Ht;let ge=Math.exp((Gt.fall?-.5:-1.7)*Ht);Gt.vx*=ge,Gt.vy*=ge,Gt.vz*=ge,Gt.s+=Gt.gr*Ht,Gt.rot+=Gt.rv*Ht;let Ne=Math.max(0,Gt.l/Gt.L);Et.setXYZW(Xe,Gt.x,Gt.y,Gt.z,Gt.s),It.setXYZW(Xe,Gt.a*Ne*Ne*Math.min(1,(1-Ne)*9+.15),Gt.rot,Gt.k,0)}else Et.setXYZW(Xe,0,-50,0,0),It.setXYZW(Xe,0,0,0,0)}),Et.needsUpdate=It.needsUpdate=!0}}}let F=mn.get("time","dusk");ec[F]||(F="dusk");function C(nt){F=nt;let mt=ec[nt],Et=(It,kt)=>un[It].value.setRGB(...kt,gi);un.uSunDir.value.set(...mt.sun).normalize(),Et("uSunCol",mt.col),Et("uZen",mt.zen),Et("uHor",mt.hor),Et("uGlow",mt.glow),Et("uGnd",mt.gnd),Et("uRim",mt.rim),un.uLamp.value=mt.lamp,un.uLit.value=mt.lit,un.uStars.value=mt.stars,un.uWet.value=mt.wet,un.uCloud.value.set(...mt.cloud),un.uHeadC.value.setRGB(1,.93,.82,gi).multiplyScalar(mt.head),o.u.uFog.value.set(...mt.fog),o.mFinal.uniforms.uExp.value=mt.exp,o.dirtyFar=!0,mn.set("time",nt),document.querySelectorAll("#times button").forEach(It=>It.setAttribute("aria-pressed",It.dataset.t===nt))}te("times").innerHTML=Object.entries(ec).map(([nt,mt])=>`<button data-t="${nt}">${mt.label}</button>`).join(""),te("times").onclick=nt=>{let mt=nt.target.dataset.t;mt&&C(mt)},C(F);let L=mn.get("tier","auto"),X=L==="auto"?n?1:2:Ye(L|0,0,3),D=0,j=0,R=0,q=te("quality"),G=["Auto",...Ja.map(nt=>nt.name[0].toUpperCase()+nt.name.slice(1))],Z=()=>q.textContent="Jako\u015B\u0107: "+G[L==="auto"?0:L+1].toLowerCase();Z(),q.onclick=()=>{L=L==="auto"?0:L>=3?"auto":L+1,L!=="auto"&&(X=L,o.setTier(X)),mn.set("tier",L),Z()};let S=()=>{let nt=Bf();if(!nt)return;let[mt,Et]=nt;o.size(mt,Et),r.aspect=mt/Et,N.aspect=mt/Et,N.fovBase=mt>Et?50:64,r.updateProjectionMatrix()};o.tier=X,S(),addEventListener("resize",S),addEventListener("orientationchange",()=>{setTimeout(S,120),setTimeout(S,450)}),document.addEventListener("fullscreenchange",()=>setTimeout(S,60));let B={steer:0,gas:0,brake:0,lift:0},E=new Set,z={steer:0,gas:0,brake:0,lift:0},W=(nt,mt)=>{let Et=Math.max(0,Math.abs(mt)-.34-.55*Math.abs(nt))/.5;return Math.sign(mt)*Math.min(1,Et)},V=new Map,rt=te("stick"),it=te("knob"),et=te("pad"),$=44,H=null,Y=0,I=0,ft=nt=>{let[mt,Et]=bh(nt),It=rt.offsetWidth/2,kt=rt.offsetLeft+It,Yt=rt.offsetTop+It;H=nt.pointerId,Y=mt,I=Et;let Jt=Math.hypot(mt-kt,Et-Yt)>It*1.05,Me=Sh.offsetHeight,Re=Jt?Math.max(It+6,mt)-kt:0,Ue=Jt?Ye(Et,It+6,Me-It-6)-Yt:0;rt.style.transform=`translate(${Re}px,${Ue}px)`,rt.classList.add("on"),z.steer=0},ht=nt=>{let[mt,Et]=bh(nt),It=mt-Y,kt=Et-I,Yt=Math.hypot(It,kt);Yt>$&&(It*=$/Yt,kt*=$/Yt),it.style.transform=`translate(${It}px,${kt}px) rotateY(${It*.35}deg) rotateX(${-kt*.35}deg)`;let Jt=Ye(Yt>$?(mt-Y)/$:It/$,-1,1),Me=Math.max(0,(Math.abs(Jt)-.07)/.93);z.steer=Math.sign(Jt)*Me**1.5,z.lift=W(It/$,kt/$)},_t=()=>{H=null,z.steer=z.lift=0,it.style.transform=rt.style.transform="",rt.classList.remove("on")},bt=nt=>{let mt=null,Et=1e9;for(let It of["gas","brake"]){let kt=te("b-"+It).getBoundingClientRect(),Yt=Math.hypot(nt.clientX-kt.left-kt.width/2,nt.clientY-kt.top-kt.height/2)-kt.width/2;Yt<Et&&(Et=Yt,mt=It)}return Et<60?mt:null},Ct=()=>{let nt=new Set(V.values());for(let mt of["gas","brake"])nt.has(mt)&&!z[mt]&&tn.hit(10,.3),z[mt]=nt.has(mt)?1:0,te("b-"+mt).classList.toggle("on",nt.has(mt))};et.addEventListener("pointerdown",nt=>{if(vt){nt.preventDefault();try{et.setPointerCapture(nt.pointerId)}catch{}bh(nt)[0]<Sh.offsetWidth*.48?H===null&&ft(nt):(V.set(nt.pointerId,bt(nt)),Ct())}}),et.addEventListener("pointermove",nt=>{nt.pointerId===H?ht(nt):V.has(nt.pointerId)&&(V.set(nt.pointerId,bt(nt)),Ct())});let wt=nt=>{nt.pointerId===H&&_t(),V.delete(nt.pointerId)&&Ct()};et.addEventListener("pointerup",wt),et.addEventListener("pointercancel",wt),addEventListener("contextmenu",nt=>nt.preventDefault());for(let nt of["touchstart","touchmove"])et.addEventListener(nt,mt=>mt.preventDefault(),{passive:!1});addEventListener("gesturestart",nt=>nt.preventDefault());let w=()=>{E.clear(),V.clear(),Ct(),_t()};addEventListener("keydown",nt=>{let mt=nt.key.toLowerCase();[" ","arrowup","arrowdown","arrowleft","arrowright"].includes(mt)&&vt&&nt.preventDefault(),nt.repeat||((mt==="escape"||mt==="p")&&(vt?ie():Ut&&Xi()),mt==="r"&&vt&&jn()),E.add(mt)}),addEventListener("keyup",nt=>E.delete(nt.key.toLowerCase())),addEventListener("blur",w);let b=()=>{var Jt,Me,Re,Ue;let nt=(...Je)=>Je.some(He=>E.has(He))?1:0,mt=0,Et=nt("arrowright","d")-nt("arrowleft","a")+z.steer,It=Math.max(nt("arrowup","w"),z.gas),kt=Math.max(nt("arrowdown","s"," "),z.brake),Yt=navigator.getGamepads?[...navigator.getGamepads()].find(Je=>Je&&Je.connected):null;if(Yt){let Je=Yt.axes[0]||0;Math.abs(Je)>.12&&(Et+=Je),mt=W(Je,Yt.axes[1]||0),It=Math.max(It,((Jt=Yt.buttons[7])==null?void 0:Jt.value)||0,((Me=Yt.buttons[0])==null?void 0:Me.value)||0),kt=Math.max(kt,((Re=Yt.buttons[6])==null?void 0:Re.value)||0,((Ue=Yt.buttons[1])==null?void 0:Ue.value)||0)}B.steer=Ye(Et,-1,1),B.gas=It,B.brake=kt,B.lift=Ye(nt("shift","q")+z.lift+mt,-1,1)},Q=document.documentElement,st=!window.OsloApp&&!!(Q.requestFullscreen||Q.webkitRequestFullscreen)&&document.fullscreenEnabled!==!1,dt=mn.get("fs",Kr),ot=()=>te("fs").textContent="Pe\u0142ny ekran: "+(dt?"tak":"nie");te("fs").hidden=!st,ot();let Tt=async()=>{var nt,mt;if(!(!st||!dt)){try{document.fullscreenElement||document.webkitFullscreenElement||await(Q.requestFullscreen?Q.requestFullscreen({navigationUI:"hide"}):Q.webkitRequestFullscreen()),await((mt=(nt=screen.orientation)==null?void 0:nt.lock)==null?void 0:mt.call(nt,"landscape"))}catch{}setTimeout(S,80)}};te("fs").onclick=async()=>{if(dt=!dt,mn.set("fs",dt),ot(),dt)Tt();else try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}};let ut=0,vt=!1,Ut=!1,lt=0,St=0,Rt=0,qt=0,Nt=null,le=mn.get("best",0),Qt=mn.get("total",0),zt=new Set(mn.get("seen",[])),K=0,At=1,yt=0,Mt=0,Dt=0,Vt="",ee=0,ne=0,De=mn.get("drifted",!1),ve=mn.get("flown",!1),rn=!1,Gn=0,ns=()=>{let nt=c.node(4,Fe),mt=c.node(5,Fe),Et=Math.atan2(mt[0]-nt[0],mt[1]-nt[1]),It=Math.hypot(mt[0]-nt[0],mt[1]-nt[1]),kt=-(mt[1]-nt[1])/It,Yt=(mt[0]-nt[0])/It;m.reset(nt[0]+(mt[0]-nt[0])*.3+kt*3.4,nt[1]+(mt[1]-nt[1])*.3+Yt*3.4,Et),N.reset()};ns();let jn=()=>{if(!Nt)return ns();let nt=1e9,mt=null;for(let Et of c.edges)for(let It=.25;It<.8;It+=.25){let kt=Et.A[0]+(Et.B[0]-Et.A[0])*It,Yt=Et.A[1]+(Et.B[1]-Et.A[1])*It,Jt=Math.hypot(kt-Nt[0],Yt-Nt[1]);Jt<nt&&(nt=Jt,mt=[kt,Yt,Math.atan2(Et.t[0],Et.t[1])])}Math.cos(mt[2]-Nt[2])<0&&(mt[2]+=Math.PI),m.reset(...mt),N.reset()},Dn=(nt,mt)=>{te("t1").textContent=nt,te("t2").textContent=mt||"",te("toast").classList.add("on"),Dt=2.6},Si=nt=>{let mt=Math.round(K*At);if(nt&&mt>60){Qt+=mt,mn.set("total",Qt);let Et=mt>le;Et&&(le=mt,mn.set("best",le)),te("dl").textContent=Et?"Nowy rekord driftu":mt>4e3?"Prawdziwy viking":mt>1500?"Pi\u0119knie":"Zaliczone",te("dp").textContent="+"+mt.toLocaleString("pl-PL"),te("drift").className="on done",P.chime(Et?5:0),setTimeout(()=>{K||(te("drift").className="")},1500)}else!nt&&mt>60?(te("dl").textContent="Drift stracony",te("drift").className="on lost",setTimeout(()=>{K||(te("drift").className="")},1200)):te("drift").className="";K=0,At=1,Mt=0,te("tot").textContent=Qt.toLocaleString("pl-PL")};te("tot").textContent=Qt.toLocaleString("pl-PL"),te("snd").textContent="D\u017Awi\u0119k: "+(P.on?"tak":"nie"),te("snd").onclick=()=>{P.on=!P.on,mn.set("sound",P.on),te("snd").textContent="D\u017Awi\u0119k: "+(P.on?"tak":"nie")};let tn=new tc(mn.get("hap",!0),Kr),qi=te("hap");qi.hidden=!tn.ok;let wi=()=>qi.textContent="Wibracje: "+(tn.on?"tak":"nie");wi(),qi.onclick=()=>{tn.on=!tn.on,mn.set("hap",tn.on),wi(),tn.hit(40,.7)};function Xi(){Tt(),Ut=vt=!0,document.body.className="play",P.start(),qt=0,te("go").textContent="Jed\u017A dalej",te("best").textContent=""}function ie(){vt=!1,document.body.className="menu started",w(),te("best").textContent=`Rekord driftu ${le.toLocaleString("pl-PL")} pkt. Odkryte miejsca: ${zt.size} z ${c.places.length}.`}te("road").onclick=()=>{jn(),Xi()},te("go").onclick=Xi,te("pause").onclick=ie,document.addEventListener("visibilitychange",()=>{document.hidden&&vt&&ie()});let en=te("map"),re=en.getContext("2d"),Wn=2,Ei=document.createElement("canvas"),Ii=c.minX-20,O=-150;Ei.width=(c.maxX-Ii+20)*Wn,Ei.height=860*Wn;{let nt=Ei.getContext("2d");nt.scale(Wn,Wn),nt.translate(-Ii,-O),nt.fillStyle="#4b5661",nt.fillRect(Ii,O,2e3,1e3),nt.fillStyle="#16384a",nt.beginPath(),c.coast.forEach((Jt,Me)=>nt[Me?"lineTo":"moveTo"](Jt[1][0],Jt[1][1])),nt.lineTo(3e3,2e3),nt.lineTo(-1e3,2e3),nt.fill();let mt=(Jt,Me)=>{nt.fillStyle=Me,nt.beginPath(),Jt.forEach((Re,Ue)=>nt[Ue?"lineTo":"moveTo"](Re[0],Re[1])),nt.closePath(),nt.fill()};for(let Jt of c.cells)mt(c.slabs[c.cells.indexOf(Jt)].pts,Jt.k==="park"||Jt.k==="palace"?"#2f5a3b":"#1d242b");for(let Jt of c.polys)Jt.solid&&mt(Jt.pts,"#2b343d");let{o:Et,u:It,v:kt}=c.opera,Yt=(Jt,Me)=>[Et[0]+It[0]*Jt+kt[0]*Me,Et[1]+It[1]*Jt+kt[1]*Me];mt([Yt(-46,0),Yt(46,0),Yt(46,100),Yt(-46,100)],"#e9e6df"),nt.fillStyle="#ffd23c";for(let Jt of c.places)nt.beginPath(),nt.arc(Jt[1],Jt[2],6,0,7),nt.fill()}let ct=()=>{let nt=en.width,mt=nt/260;re.setTransform(1,0,0,1,0,0),re.fillStyle="#1d242b",re.fillRect(0,0,nt,nt),re.translate(nt/2,nt*.6),re.rotate(N.yaw+Math.PI),re.scale(mt/Wn,mt/Wn),re.drawImage(Ei,-(m.x-Ii)*Wn,-(m.z-O)*Wn),re.setTransform(1,0,0,1,0,0),re.fillStyle="#fff";for(let Et of _.cars){let It=Et.x-m.x,kt=Et.z-m.z,Yt=N.yaw+Math.PI,Jt=nt/2+(It*Math.cos(Yt)-kt*Math.sin(Yt))*mt,Me=nt*.6+(It*Math.sin(Yt)+kt*Math.cos(Yt))*mt;re.globalAlpha=.7,re.fillRect(Jt-2,Me-2,4,4)}re.globalAlpha=1,re.translate(nt/2,nt*.6),re.rotate(-js(m.yaw-N.yaw)),re.fillStyle="#e4ff1a",re.beginPath(),re.moveTo(0,-13),re.lineTo(9,10),re.lineTo(0,5),re.lineTo(-9,10),re.fill()},pt=new tt,gt=new tt,at=new tt,Pt=0,Bt=0,Zt=0,Xt=0,se=0,he=0,$t=!0;function _e(nt){if(vt){if(b(),St>0&&(B.steer=B.gas=B.brake=B.lift=0),m.step(nt,B),l.collide(m.x,m.z,.3,m.y)===null&&m.grounded&&!m.hop&&m.y>-.1&&(!Nt||Math.hypot(Nt[0]-m.x,Nt[1]-m.z)>6)&&(Nt=[m.x,m.z,m.yaw]),m.impact>2&&(N.shake=Math.min(1,m.impact/12),P.hit(m.impact/9,260+m.impact*40),m.impact>5&&K&&Si(!1),tn.hit(Math.min(160,30+m.impact*9),Ye(m.impact/11,.3,1))),m.landed>2.5&&(N.shake=Math.min(.9,m.landed/12),P.hit(m.landed/12,160),tn.hit(45,Ye(m.landed/9,.3,1))),m.y<-.95&&St<=0&&!c.land(m.x,m.z)){St=1.25,P.hit(1.2,900),tn.hit(260,1),o.lens.splash(1),o.lens.splash(1),K&&Si(!1),Dn("Plusk!","Oslofjord ma dzi\u015B 9 stopni");for(let Ce=0;Ce<46;Ce++){let Ot=Math.random()*6.28,Ht=1+Math.random()*4;U.puff(m.x,mh+.1,m.z,Math.cos(Ot)*Ht+m.vx*.2,3+Math.random()*6,Math.sin(Ot)*Ht+m.vz*.2,.3,1.3,.6,1.2)}}if(m.thump>1&&(tn.hit(28,Ye(m.thump/6,.3,.9)),P.hit(m.thump/10,220),N.shake=Math.max(N.shake,Ye(m.thump/10,0,.5))),m.jumped>5&&m.up>-.25){let Ce=Math.round(m.jumped),Ot=Ce*12;K&&Si(!0),Qt+=Ot,mn.set("total",Qt),te("tot").textContent=Qt.toLocaleString("pl-PL"),te("dl").textContent=`Skok ${Ce} m`,te("dp").textContent="+"+Ot.toLocaleString("pl-PL"),te("drift").className="on done",P.chime(2),setTimeout(()=>{K||(te("drift").className="")},1600),ve||(ve=!0,mn.set("flown",!0))}!ve&&De&&!rn&&B.gas>.5&&m.speed>12&&m.slide<.1&&Dt<=0&&(Gn+=nt,Gn>7&&(rn=!0,Dn("Skok",Kr?"Poci\u0105gnij ga\u0142k\u0119 do siebie i wjed\u017A w auto z ko\u0142em w g\xF3rze":"Trzymaj Shift i wjed\u017A w auto z ko\u0142em w g\xF3rze"))),ut=B.gas>.5&&m.speed<.7?ut+nt:0,ut>2.2&&St<=0&&(ut=0,lt=1,jn()),St>0?(St-=nt,m.vx*=Math.exp(-3*nt),m.vz*=Math.exp(-3*nt),m.y=Math.max(-3.2,m.y),lt=Ye(1.4-St*1.6,0,1),St<=0&&jn()):lt=Math.max(0,lt-nt*2.2),m.cue!==ee&&(ee=m.cue,tn.hit(35,.8),N.shake=Math.max(N.shake,.28)),De||(m.slide>.5&&m.sliding&&(De=!0,mn.set("drifted",!0)),ne=Math.abs(B.steer)>.45&&B.gas>.5&&m.speed>9&&!m.sliding?ne+nt:Math.min(ne,0),ne>.7&&(ne=-9,Dn("Drift",Kr?"Nadal skr\u0119caj, pu\u015B\u0107 A i od razu wci\u015Bnij znowu":"Nadal skr\u0119caj, pu\u015B\u0107 gaz i od razu dodaj")));let He=Math.abs(m.beta)*57.3,me=m.donut>.5;(me||m.slide>.25&&m.speed>6)&&m.grounded?(yt=.9,Mt+=nt,K+=me?Math.abs(m.r)*nt*70:He*m.speed*nt*.9,At=1+Math.min(4,Math.floor(Mt/1.4)*.5)):K&&(yt-=nt,(yt<=0||m.speed<1.5)&&Si(!0)),K>30&&(te("drift").className="on",te("dl").textContent=(me?`K\xF3\u0142ko ${Math.floor(m.spun/6.283)+1}`:`Drift ${He.toFixed(0)}\xB0`)+(At>1?`  \xD7${At.toLocaleString("pl-PL")}`:""),te("dp").textContent=Math.round(K*At).toLocaleString("pl-PL"));for(let Ce of c.places)Math.hypot(Ce[1]-m.x,Ce[2]-m.z)<Ce[3]&&(zt.has(Ce[0])||(zt.add(Ce[0]),mn.set("seen",[...zt]),Dn(Ce[0],`Odkryte miejsca: ${zt.size} z ${c.places.length}`),P.chime(3)))}Dt>0&&(Dt-=nt,Dt<=0&&te("toast").classList.remove("on")),_.update(nt,m),A.update(m,nt,Rt),(vt||!Ut)&&N.update(nt,m,l),A.root.updateMatrixWorld(!0),A.contact.getWorldPosition(pt);let mt=un.uWet.value,Et=m.speed,It=m.grounded&&m.y<.08&&vt,kt=Math.sin(m.yaw),Yt=Math.cos(m.yaw),Jt=It?gh(pt.x,pt.z):0,Me=It?gh(pt.x+kt*1.36,pt.z+Yt*1.36):0,Re=m.grounded?m.slide:0;for(U.skid(pt.x,l.height(pt.x,pt.z,m.y),pt.z,m.yaw,Re>.15?Re*.75:0),Bt+=nt*(Re*46+(mt*.25+Jt)*Ye((m.speed-7)/20,0,1)*24)*(m.grounded&&vt?1:0);Bt>1;){Bt--;let He=()=>Math.random()-.5,me=Re>.15;U.puff(pt.x+He()*.2,pt.y+.08,pt.z+He()*.2,m.vx*(me?.3:.5)+He()*1.4,.5+Math.random()*(me?1.1:1.6),m.vz*(me?.3:.5)+He()*1.4,me?.16:.1,me?1.15:.8,me?.3*Re+.06:.1,me?1.25:.6)}let Ue=Ye((Et-2.5)/14,0,1),Je=(He,me,Ve,Ce)=>{for(Zt+=nt*Ve*Ue*190;Zt>1;){Zt--;let Ot=Math.random()<.5?-1:1,Ht=Math.random,Gt=(.6+Ht()*1.9)*(.5+Ue),Xe=Ce*(1.2+Ht()*2.4)*Ue,ge=Ht()<.3;U.puff(He+Yt*Ot*.06,.05,me-kt*Ot*.06,m.vx*.35+Yt*Ot*Gt-kt*Xe,(1+Ht()*2.6)*(.45+Ue),m.vz*.35-kt*Ot*Gt-Yt*Xe,ge?.13:.014+Ht()*.026,ge?1.5:.03,ge?.34:.8,ge?.5:.5+Ht()*.35,ge?4:9.8)}};if(Me>.1&&Je(pt.x+kt*1.36,pt.z+Yt*1.36,Me,0),Jt>.1&&Je(pt.x,pt.z,Jt,1),vt){if(Xt=Math.max(0,Xt-nt),Jt>.25&&Ue>.08&&Xt<=0){at.copy(pt).project(r);let Ve=se<.25;o.lens.splash(Jt*Ue*(Ve?1:.55),Ye(at.x*.5+.5,.1,.9)),Xt=Ve?.06:.1+.16*(1-Ue),Ve&&(P.hit(.25+.5*Ue,1900),tn.hit(55,.45+.5*Ue))}se=Jt,m.shiftT&&!he&&tn.hit(22,.42),he=m.shiftT;let He=m.foot>.8&&Et<2;He&&!$t&&Et>.2&&tn.hit(16,.35),$t=He;let me=Math.abs(m.suspV);me>.55&&m.grounded&&m.landed<1&&tn.hit(24,Ye(me*.5,.25,.8)),tn.update(nt,Math.max(Re>.12?.16+.42*Re*Ye(Et/12,.4,1):0,m.donut*.6,m.burn>.3?.5:0,Jt*Ue*.7))}o.lens.update(nt,vt?Et:0),U.update(nt)}let Te=0;function Oe(nt){if(un.uTime.value=Rt,un.uBrake.value+=((vt&&B.brake?1:0)-un.uBrake.value)*Math.min(1,nt*18),Ut)r.position.set(...N.pos),r.up.set(0,1,0),r.lookAt(...N.look),r.rotateZ(-N.roll*-1),r.fov=N.fov;else{let It=Rt*.16+2.2+m.yaw,kt=r.aspect<1,Yt=kt?4.8:4.5;r.position.set(m.x+Math.sin(It)*Yt,m.y+1+.25*Math.sin(Rt*.3),m.z+Math.cos(It)*Yt);let Jt=kt?0:-1.02;r.up.set(0,1,0),r.lookAt(m.x-Math.cos(It)*Jt,m.y+(kt?.28:.82),m.z+Math.sin(It)*Jt),r.fov=kt?50:42}r.updateProjectionMatrix(),r.updateMatrixWorld(),A.headL.getWorldPosition(un.uHeadP.value),un.uHeadD.value.set(0,-.085,1).transformDirection(A.steerIn.matrixWorld),A.tailL.getWorldPosition(un.uTailP.value),un.uTailC.value.setRGB(1,.05,.03,gi).multiplyScalar(.25+un.uBrake.value*.8);for(let It of d){let kt=It.geometry.boundingSphere;It.visible=kt.center.distanceTo(r.position)<kt.radius+75}let mt=Ut?N.yaw:0,Et=Ut?24:0;gt.set(m.x+Math.sin(mt)*Et,m.y+2,m.z+Math.cos(mt)*Et),t.info.reset();{let It=vt&&m.grounded?Ye((m.aLong-2.2)/5,0,1)*m.throttle*(1-.75*m.slide)*Ye(m.speed/7,0,1):0;Te+=(It*.55+N.push*N.push*.25*Ye(m.speed/10,0,1)-Te)*Math.min(1,nt*(It>Te?7:4))}o.render(r,gt,{speed:Ut?Ye((m.speed-16)/34,0,1)*(1-.6*m.slide)*.75+Te:0,rush:Ut?Ye((m.speed-25)/21,0,1):0,fade:lt})}function bn(nt){let mt=Ye(m.rpm/11e3,0,1);if(te("rpm").style.strokeDasharray=`${(mt*100).toFixed(1)} 1000`,te("dash").classList.toggle("lim",m.rpm>9300),Pt+=nt,Pt<.06)return;Pt=0,te("kmh").textContent=Math.round(m.kmh),te("gear").textContent=m.speed<.5&&!B.gas?"N":m.gear+1,ct();let Et=c.street(m.x,m.z);Et&&Et!==Vt&&(Vt=Et,te("street").textContent=Et)}function ue(nt){if(requestAnimationFrame(ue),window.__manual)return;let mt=qt?(nt-qt)/1e3:1/60;qt=nt;let Et=Math.min(mt,.05);if(Rt+=Et,!(Ut&&!vt&&(P.update(m,!1,0),document.hidden))&&((vt||!Ut)&&_e(Et),P.update(m,vt,Math.max(un.uWet.value*.3,se)),Oe(Et),vt&&bn(Et),L==="auto"&&mt<1&&(D+=mt,j++,R-=mt,D>1.6))){let It=D/j*1e3;D=j=0,R<0&&(Un&&Math.abs(It-33.4)<1.6&&It>Un*.93?(Kt=X+1,o.setTier(++X),R=1e9,Un=0):It>25&&X>0?(Un=It,o.setTier(--X),R=4,Kt=X):It<17.6&&X<Math.min(3,Kt)&&(o.setTier(++X),R=5))}}let Kt=n?2:3,Un=0;R=3,await ir(.88,"Kompiluj\u0119 shadery"),_e(1/60),Oe(1/60),await ir(1,"Gotowe");let fe=(Cn=window.claude)==null?void 0:Cn.hot;(Ti=fe==null?void 0:fe.snapshot)==null||Ti.call(fe,()=>({x:m.x,z:m.z,yaw:m.yaw,started:Ut})),(Sn=fe==null?void 0:fe.ready)==null||Sn.call(fe,nt=>{nt&&nt.started&&(m.reset(nt.x,nt.z,nt.yaw),N.reset(),Ut=!0,ie(),te("go").textContent="Jed\u017A dalej")}),document.body.className="menu",requestAnimationFrame(ue),window.__back=()=>vt?(ie(),!0):!1,window.__game={hap:tn,bike:A,phys:m,chase:N,inp:B,keys:E,C:c,G:un,pipe:o,cam:r,traffic:_,renderer:t,TIMES:ec,setTime:C,play:Xi,step(nt,mt=1/60){for(let Et=0;Et<nt;Et++)Rt+=mt,_e(mt)},draw:()=>{Oe(1/60),bn(1)},setTier:nt=>{X=nt,L=nt,o.setTier(nt)},get tier(){return X},setCam:(nt,mt,Et=45)=>{r.position.set(...nt),r.up.set(0,1,0),r.lookAt(...mt),r.fov=Et,r.updateProjectionMatrix(),r.updateMatrixWorld(),gt.set(...mt),t.info.reset(),o.render(r,gt,{speed:0,fade:0})},info:()=>({calls:t.info.render.calls,tris:t.info.render.triangles})}}function Po(i){document.body.className="load",te("loadtxt").textContent=i,te("bar").parentElement.style.display="none"}addEventListener("error",i=>{document.body.className==="load"&&Po("Gra nie wystartowa\u0142a: "+i.message)});jv().catch(i=>{console.error(i),Po("Gra nie wystartowa\u0142a: "+i.message)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
