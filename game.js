(()=>{var td=0,Lh=1,ed=2;var Fu=1,nd=2,ls=3,Rs=0,$n=1,Gn=2,As=0,Pr=1,da=2,Dh=3,Uh=4,nh=5,Js=100,id=101,sd=102,rd=103,od=104,ad=200,ih=201,cd=202,ld=203,zc=204,uo=205,hd=206,ud=207,fd=208,dd=209,pd=210,md=211,gd=212,vd=213,xd=214,Oc=0,Bc=1,Hc=2,Ur=3,Vc=4,Gc=5,Wc=6,qc=7,ku=0,yd=1,_d=2,Ki=0,Md=1,bd=2,wd=3,Sd=4,Ed=5,Td=6,Ad=7;var zu=300,Nr=301,Fr=302,Xc=303,Yc=304,ka=306,Cs=1e3,us=1001,Zc=1002,vi=1003,Rd=1004;var Fo=1005;var An=1006,rc=1007;var mi=1008;var Oi=1009,Ou=1010,Bu=1011,fo=1012,sh=1013,Ji=1014,Zi=1015,Gi=1016,rh=1017,oh=1018,kr=1020,Hu=35902,Vu=1021,Gu=1022,gi=1023,Wu=1024,qu=1025,Ir=1026,zr=1027,Mo=1028,ah=1029,Xu=1030,ch=1031;var lh=1033,ca=33776,la=33777,ha=33778,ua=33779,Kc=35840,Jc=35841,$c=35842,jc=35843,Qc=36196,tl=37492,el=37496,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,cl=37814,ll=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,fa=36492,gl=36494,vl=36495,Yu=36283,xl=36284,yl=36285,_l=36286;var pa=2300,Ml=2301,oc=2302,Nh=2400,Fh=2401,kh=2402;var Cd=3200,Pd=3201;var Id=0,Ld=1,Yi="",oi="srgb",yi="srgb-linear",za="linear",tn="srgb";var dr=7680;var zh=519,Dd=512,Ud=513,Nd=514,Oa=515,Fd=516,kd=517,zd=518,Od=519,Oh=35044,Zu=35048;var Bi="300 es",fs=2e3,ma=2001,Ps=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,bl=180/Math.PI;function qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function Hn(i,t,e){return Math.max(t,Math.min(e,i))}function Bd(i,t){return(i%t+t)%t}function cc(i,t,e){return(1-e)*i+e*t}function Qr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],y=s[0],g=s[3],m=s[6],R=s[1],M=s[4],_=s[7],S=s[2],b=s[5],P=s[8];return r[0]=o*y+a*R+c*S,r[3]=o*g+a*M+c*b,r[6]=o*m+a*_+c*P,r[1]=l*y+u*R+f*S,r[4]=l*g+u*M+f*b,r[7]=l*m+u*_+f*P,r[2]=d*y+h*R+p*S,r[5]=d*g+h*M+p*b,r[8]=d*m+h*_+p*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,d=a*c-u*r,h=l*r-o*c,p=e*f+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*l-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=h*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lc.makeScale(t,e)),this}rotate(t){return this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lc=new Me;function Ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=ga("canvas");return i.style.display="block",i}var Bh={};function oo(i){i in Bh||(Bh[i]=!0,console.warn(i))}function Vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var We={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===tn&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===tn&&(i.r=Lr(i.r),i.g=Lr(i.g),i.b=Lr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?za:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hh=[.64,.33,.3,.6,.15,.06],Vh=[.2126,.7152,.0722],Gh=[.3127,.329],Wh=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[yi]:{primaries:Hh,whitePoint:Gh,transfer:za,toXYZ:Wh,fromXYZ:qh,luminanceCoefficients:Vh,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:Hh,whitePoint:Gh,transfer:tn,toXYZ:Wh,fromXYZ:qh,luminanceCoefficients:Vh,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}});var pr,wl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{pr===void 0&&(pr=ga("canvas")),pr.width=t.width,pr.height=t.height;let n=pr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=pr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,va=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hc(s[o].image)):r.push(hc(s[o]))}else r=hc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xd=0,ai=class i extends Ps{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=us,s=us,r=An,o=mi,a=gi,c=Oi,l=i.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=qr(),this.name="",this.source=new va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case Zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case Zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=zu;ai.DEFAULT_ANISOTROPY=1;var Je=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],p=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(h+1)/2,S=(m+1)/2,b=(u+d)/4,P=(f+y)/4,F=(p+g)/4;return M>_&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=P/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=F/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=P/r,s=F/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(R)<.001&&(R=1),this.x=(g-p)/R,this.y=(f-y)/R,this.z=(d-u)/R,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ai(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new va(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xa=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],h=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=p,t[e+3]=y;return}if(f!==y||c!==d||l!==h||u!==p){let g=1-a,m=c*d+l*h+u*p+f*y,R=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let S=Math.sqrt(M),b=Math.atan2(S,m*R);g=Math.sin(g*b)/S,a=Math.sin(a*b)/S}let _=a*R;if(c=c*g+d*_,l=l*g+h*_,u=u*g+p*_,f=f*g+y*_,g===1-a){let S=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=S,l*=S,u*=S,f*=S}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],d=r[o+1],h=r[o+2],p=r[o+3];return t[e]=a*p+u*f+c*h-l*d,t[e+1]=c*p+u*d+l*f-a*h,t[e+2]=l*p+u*h+a*d-c*f,t[e+3]=u*p-a*f-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),h=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f+d*h*p;break;case"YZX":this._x=d*u*f+l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f-d*h*p;break;case"XZY":this._x=d*u*f-l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f+d*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new j,Xh=new On,ps=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(to),zo.subVectors(this.max,to),mr.subVectors(t.a,to),gr.subVectors(t.b,to),vr.subVectors(t.c,to),Ms.subVectors(gr,mr),bs.subVectors(vr,gr),Gs.subVectors(mr,vr);let e=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Gs.z,Gs.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Gs.z,0,-Gs.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Gs.y,Gs.x,0];return!fc(e,mr,gr,vr,zo)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,mr,gr,vr,zo))?!1:(Oo.crossVectors(Ms,bs),e=[Oo.x,Oo.y,Oo.z],fc(e,mr,gr,vr,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ss=[new j,new j,new j,new j,new j,new j,new j,new j],Ui=new j,ko=new ps,mr=new j,gr=new j,vr=new j,Ms=new j,bs=new j,Gs=new j,to=new j,zo=new j,Oo=new j,Ws=new j;function fc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),c=t.dot(Ws),l=e.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Yd=new ps,eo=new j,dc=new j,Qs=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let e=eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(dc)),this.expandByPoint(eo.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},rs=new j,pc=new j,Bo=new j,ws=new j,mc=new j,Ho=new j,gc=new j,Tl=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pc.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),ws.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bo),a=ws.dot(this.direction),c=-ws.dot(Bo),l=ws.lengthSq(),u=Math.abs(1-o*o),f,d,h,p;if(u>0)if(f=o*c-a,d=o*a-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let y=1/u;f*=y,d*=y,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(pc).addScaledVector(Bo,d),h}intersectSphere(t,e){rs.subVectors(t.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,n,s,r){mc.subVectors(e,t),Ho.subVectors(n,t),gc.crossVectors(mc,Ho);let o=this.direction.dot(gc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,t);let c=a*this.direction.dot(Ho.crossVectors(ws,Ho));if(c<0)return null;let l=a*this.direction.dot(mc.cross(ws));if(l<0||c+l>o)return null;let u=-a*ws.dot(gc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,c,l,u,f,d,h,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,d,h,p,y,g)}set(t,e,n,s,r,o,a,c,l,u,f,d,h,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,p=a*u,y=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=h+p*l,e[5]=d-y*l,e[9]=-a*c,e[2]=y-d*l,e[6]=p+h*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,h=c*f,p=l*u,y=l*f;e[0]=d+y*a,e[4]=p*a-h,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-p,e[6]=y+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,h=c*f,p=l*u,y=l*f;e[0]=d-y*a,e[4]=-o*f,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*u,e[9]=y-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,h=o*f,p=a*u,y=a*f;e[0]=c*u,e[4]=p*l-h,e[8]=d*l+y,e[1]=c*f,e[5]=y*l+d,e[9]=h*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,h=o*l,p=a*c,y=a*l;e[0]=c*u,e[4]=y-d*f,e[8]=p*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*f+p,e[10]=d-y*f}else if(t.order==="XZY"){let d=o*c,h=o*l,p=a*c,y=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+y,e[5]=o*u,e[9]=h*f-p,e[2]=p*f-h,e[6]=a*u,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Kd)}lookAt(t,e,n){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Ss.crossVectors(n,di),Ss.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Ss.crossVectors(n,di)),Ss.normalize(),Vo.crossVectors(di,Ss),s[0]=Ss.x,s[4]=Vo.x,s[8]=di.x,s[1]=Ss.y,s[5]=Vo.y,s[9]=di.y,s[2]=Ss.z,s[6]=Vo.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],y=n[6],g=n[10],m=n[14],R=n[3],M=n[7],_=n[11],S=n[15],b=s[0],P=s[4],F=s[8],v=s[12],x=s[1],T=s[5],N=s[9],I=s[13],k=s[2],q=s[6],L=s[10],G=s[14],A=s[3],B=s[7],W=s[11],X=s[15];return r[0]=o*b+a*x+c*k+l*A,r[4]=o*P+a*T+c*q+l*B,r[8]=o*F+a*N+c*L+l*W,r[12]=o*v+a*I+c*G+l*X,r[1]=u*b+f*x+d*k+h*A,r[5]=u*P+f*T+d*q+h*B,r[9]=u*F+f*N+d*L+h*W,r[13]=u*v+f*I+d*G+h*X,r[2]=p*b+y*x+g*k+m*A,r[6]=p*P+y*T+g*q+m*B,r[10]=p*F+y*N+g*L+m*W,r[14]=p*v+y*I+g*G+m*X,r[3]=R*b+M*x+_*k+S*A,r[7]=R*P+M*T+_*q+S*B,r[11]=R*F+M*N+_*L+S*W,r[15]=R*v+M*I+_*G+S*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],h=t[14],p=t[3],y=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*h-n*c*h)+y*(+e*c*h-e*l*d+r*o*d-s*o*h+s*l*u-r*c*u)+g*(+e*l*f-e*a*h-r*o*f+n*o*h+r*a*u-n*l*u)+m*(-s*a*u-e*c*f+e*a*d+s*o*f-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],h=t[11],p=t[12],y=t[13],g=t[14],m=t[15],R=f*g*l-y*d*l+y*c*h-a*g*h-f*c*m+a*d*m,M=p*d*l-u*g*l-p*c*h+o*g*h+u*c*m-o*d*m,_=u*y*l-p*f*l+p*a*h-o*y*h-u*a*m+o*f*m,S=p*f*c-u*y*c-p*a*d+o*y*d+u*a*g-o*f*g,b=e*R+n*M+s*_+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/b;return t[0]=R*P,t[1]=(y*d*r-f*g*r-y*s*h+n*g*h+f*s*m-n*d*m)*P,t[2]=(a*g*r-y*c*r+y*s*l-n*g*l-a*s*m+n*c*m)*P,t[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*h-n*c*h)*P,t[4]=M*P,t[5]=(u*g*r-p*d*r+p*s*h-e*g*h-u*s*m+e*d*m)*P,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*P,t[7]=(o*d*r-u*c*r+u*s*l-e*d*l-o*s*h+e*c*h)*P,t[8]=_*P,t[9]=(p*f*r-u*y*r-p*n*h+e*y*h+u*n*m-e*f*m)*P,t[10]=(o*y*r-p*a*r+p*n*l-e*y*l-o*n*m+e*a*m)*P,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*h-e*a*h)*P,t[12]=S*P,t[13]=(u*y*s-p*f*s+p*n*d-e*y*d-u*n*g+e*f*g)*P,t[14]=(p*a*s-o*y*s-p*n*c+e*y*c+o*n*g-e*a*g)*P,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,d=r*l,h=r*u,p=r*f,y=o*u,g=o*f,m=a*f,R=c*l,M=c*u,_=c*f,S=n.x,b=n.y,P=n.z;return s[0]=(1-(y+m))*S,s[1]=(h+_)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(h-_)*b,s[5]=(1-(d+m))*b,s[6]=(g+R)*b,s[7]=0,s[8]=(p+M)*P,s[9]=(g-R)*P,s[10]=(1-(d+y))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ni.copy(this);let l=1/r,u=1/o,f=1/a;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=f,Ni.elements[9]*=f,Ni.elements[10]*=f,e.setFromRotationMatrix(Ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=fs){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),h,p;if(a===fs)h=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ma)h=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fs){let c=this.elements,l=1/(e-t),u=1/(n-s),f=1/(o-r),d=(e+t)*l,h=(n+s)*u,p,y;if(a===fs)p=(o+r)*f,y=-2*f;else if(a===ma)p=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=y,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new j,Ni=new de,Zd=new j(0,0,0),Kd=new j(1,1,1),Ss=new j,Vo=new j,di=new j,Yh=new de,Zh=new On,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Hn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,Kh=new j,yr=new On,os=new de,Go=new j,no=new j,$d=new j,jd=new On,Jh=new j(1,0,0),$h=new j(0,1,0),jh=new j(0,0,1),Qh={type:"added"},Qd={type:"removed"},_r={type:"childadded",child:null},vc={type:"childremoved",child:null},Cn=class i extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new xi,n=new On,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Me}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Go.copy(t):Go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(no,Go,this.up):os.lookAt(Go,no,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(os),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),_r.child=t,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Cn.DEFAULT_UP=new j(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new j,as=new j,xc=new j,cs=new j,Mr=new j,br=new j,tu=new j,yc=new j,_c=new j,Mc=new j,bc=new Je,wc=new Je,Sc=new Je,$s=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fi.subVectors(s,e),as.subVectors(n,e),xc.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(as),c=Fi.dot(xc),l=as.dot(as),u=as.dot(xc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-h-p,p,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(o,cs.y),c.addScaledVector(a,cs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return bc.setScalar(0),wc.setScalar(0),Sc.setScalar(0),bc.fromBufferAttribute(t,e),wc.fromBufferAttribute(t,n),Sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bc,r.x),o.addScaledVector(wc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(t,e,n,s){return Fi.subVectors(n,e),as.subVectors(t,e),Fi.cross(as).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Fi.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),br.subVectors(r,n),yc.subVectors(t,n);let c=Mr.dot(yc),l=br.dot(yc);if(c<=0&&l<=0)return e.copy(n);_c.subVectors(t,s);let u=Mr.dot(_c),f=br.dot(_c);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Mr,o);Mc.subVectors(t,r);let h=Mr.dot(Mc),p=br.dot(Mc);if(p>=0&&h<=p)return e.copy(r);let y=h*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(br,a);let g=u*p-h*f;if(g<=0&&f-u>=0&&h-p>=0)return tu.subVectors(r,s),a=(f-u)/(f-u+(h-p)),e.copy(s).addScaledVector(tu,a);let m=1/(g+y+d);return o=y*m,a=d*m,e.copy(n).addScaledVector(Mr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function Ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=n,We.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=We.workingColorSpace){if(t=Bd(t,1),e=Hn(e,0,1),n=Hn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ec(o,r,t+1/3),this.g=Ec(o,r,t),this.b=Ec(o,r,t-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(t,e=oi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return We.fromWorkingColorSpace(Jn.copy(this),t),Math.round(Hn(Jn.r*255,0,255))*65536+Math.round(Hn(Jn.g*255,0,255))*256+Math.round(Hn(Jn.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.fromWorkingColorSpace(Jn.copy(this),e);let n=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=We.workingColorSpace){return We.fromWorkingColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=oi){We.fromWorkingColorSpace(Jn.copy(this),t);let e=Jn.r,n=Jn.g,s=Jn.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL(Wo);let n=cc(Es.h,Wo.h,e),s=cc(Es.s,Wo.s,e),r=cc(Es.l,Wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ge;ge.NAMES=Ju;var t0=0,Or=class extends Ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=qr(),this.name="",this.blending=Pr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=uo,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(n.blending=this.blending),this.side!==Rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zc&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==Js&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_a=class extends Or{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hs=e0();function e0(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function n0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Hn(i,-65504,65504),hs.floatView[0]=i;let t=hs.uint32View[0],e=t>>23&511;return hs.baseTable[e]+((t&8388607)>>hs.shiftTable[e])}function i0(i){let t=i>>10;return hs.uint32View[0]=hs.mantissaTable[hs.offsetTable[t]+(i&1023)]+hs.exponentTable[t],hs.floatView[0]}var $u={toHalfFloat:n0,fromHalfFloat:i0},Tn=new j,qo=new Ot,Wn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oh,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix3(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ri(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qr(e,this.array)),e}setX(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qr(e,this.array)),e}setY(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qr(e,this.array)),e}setW(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),n=ri(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),n=ri(n,this.array),s=ri(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),n=ri(n,this.array),s=ri(s,this.array),r=ri(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oh&&(t.usage=this.usage),t}};var Ma=class extends Wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ba=class extends Wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Fe=class extends Wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},s0=0,Ci=new de,Tc=new Cn,wr=new j,pi=new ps,io=new ps,zn=new j,Dn=class i extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?ba:Ma)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,n){return Ci.makeTranslation(t,e,n),this.applyMatrix4(Ci),this}scale(t,e,n){return Ci.makeScale(t,e,n),this.applyMatrix4(Ci),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];io.setFromBufferAttribute(a),this.morphTargetsRelative?(zn.addVectors(pi.min,io.min),pi.expandByPoint(zn),zn.addVectors(pi.max,io.max),pi.expandByPoint(zn)):(pi.expandByPoint(io.min),pi.expandByPoint(io.max))}pi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)zn.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(t,l),zn.add(wr)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new j,c[F]=new j;let l=new j,u=new j,f=new j,d=new Ot,h=new Ot,p=new Ot,y=new j,g=new j;function m(F,v,x){l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,v),f.fromBufferAttribute(n,x),d.fromBufferAttribute(r,F),h.fromBufferAttribute(r,v),p.fromBufferAttribute(r,x),u.sub(l),f.sub(l),h.sub(d),p.sub(d);let T=1/(h.x*p.y-p.x*h.y);isFinite(T)&&(y.copy(u).multiplyScalar(p.y).addScaledVector(f,-h.y).multiplyScalar(T),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-p.x).multiplyScalar(T),a[F].add(y),a[v].add(y),a[x].add(y),c[F].add(g),c[v].add(g),c[x].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let F=0,v=R.length;F<v;++F){let x=R[F],T=x.start,N=x.count;for(let I=T,k=T+N;I<k;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new j,_=new j,S=new j,b=new j;function P(F){S.fromBufferAttribute(s,F),b.copy(S);let v=a[F];M.copy(v),M.sub(S.multiplyScalar(S.dot(v))).normalize(),_.crossVectors(b,v);let T=_.dot(c[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,T)}for(let F=0,v=R.length;F<v;++F){let x=R[F],T=x.start,N=x.count;for(let I=T,k=T+N;I<k;I+=3)P(t.getX(I+0)),P(t.getX(I+1)),P(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,l=new j,u=new j,f=new j;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,p=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?h=c[y]*a.data.stride+a.offset:h=c[y]*u;for(let m=0;m<u;m++)d[p++]=l[h++]}return new Wn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=t(d,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new de,qs=new Tl,Xo=new Qs,nu=new j,Yo=new j,Zo=new j,Ko=new j,Ac=new j,Jo=new j,iu=new j,$o=new j,je=class extends Cn{constructor(t=new Dn,e=new _a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Ac.fromBufferAttribute(f,t),o?Jo.addScaledVector(Ac,u):Jo.addScaledVector(Ac.sub(e),u))}e.add(Jo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(Xo.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Xo,nu)===null||qs.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),qs.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],R=Math.max(g.start,h.start),M=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let _=R,S=M;_<S;_+=3){let b=a.getX(_),P=a.getX(_+1),F=a.getX(_+2);s=jo(this,m,t,n,l,u,f,b,P,F),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let g=p,m=y;g<m;g+=3){let R=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);s=jo(this,o,t,n,l,u,f,R,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],R=Math.max(g.start,h.start),M=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let _=R,S=M;_<S;_+=3){let b=_,P=_+1,F=_+2;s=jo(this,m,t,n,l,u,f,b,P,F),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),y=Math.min(c.count,h.start+h.count);for(let g=p,m=y;g<m;g+=3){let R=g,M=g+1,_=g+2;s=jo(this,o,t,n,l,u,f,R,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function r0(i,t,e,n,s,r,o,a){let c;if(t.side===$n?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Rs,a),c===null)return null;$o.copy(a),$o.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo($o);return l<e.near||l>e.far?null:{distance:l,point:$o.clone(),object:i}}function jo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Yo),i.getVertexPosition(c,Zo),i.getVertexPosition(l,Ko);let u=r0(i,t,e,n,Yo,Zo,Ko,iu);if(u){let f=new j;$s.getBarycoord(iu,Yo,Zo,Ko,f),s&&(u.uv=$s.getInterpolatedAttribute(s,a,c,l,f,new Ot)),r&&(u.uv1=$s.getInterpolatedAttribute(r,a,c,l,f,new Ot)),o&&(u.normal=$s.getInterpolatedAttribute(o,a,c,l,f,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new j,materialIndex:0};$s.getNormal(Yo,Zo,Ko,d.normal),u.face=d,u.barycoord=f}return u}var ni=class i extends Dn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(f,2));function p(y,g,m,R,M,_,S,b,P,F,v){let x=_/P,T=S/F,N=_/2,I=S/2,k=b/2,q=P+1,L=F+1,G=0,A=0,B=new j;for(let W=0;W<L;W++){let X=W*T-I;for(let it=0;it<q;it++){let ht=it*x-N;B[y]=ht*R,B[g]=X*M,B[m]=k,l.push(B.x,B.y,B.z),B[y]=0,B[g]=0,B[m]=b>0?1:-1,u.push(B.x,B.y,B.z),f.push(it/P),f.push(1-W/F),G+=1}}for(let W=0;W<F;W++)for(let X=0;X<P;X++){let it=d+X+q*W,ht=d+X+q*(W+1),U=d+(X+1)+q*(W+1),w=d+(X+1)+q*W;c.push(it,ht,w),c.push(ht,U,w),A+=6}a.addGroup(h,A,v),h+=A,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ei(i){let t={};for(let e=0;e<i.length;e++){let n=Br(i[e]);for(let s in n)t[s]=n[s]}return t}function o0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ju(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var a0={clone:Br,merge:ei},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Or{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$i=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=fs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new j,su=new Ot,ru=new Ot,Vn=class extends $i{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ac*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sr=-90,Er=1,Al=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(Sr,Er,t,e);s.layers=this.layers,this.add(s);let r=new Vn(Sr,Er,t,e);r.layers=this.layers,this.add(r);let o=new Vn(Sr,Er,t,e);o.layers=this.layers,this.add(o);let a=new Vn(Sr,Er,t,e);a.layers=this.layers,this.add(a);let c=new Vn(Sr,Er,t,e);c.layers=this.layers,this.add(c);let l=new Vn(Sr,Er,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===fs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wa=class extends ai{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Nr,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rl=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:As});r.uniforms.tEquirect.value=e;let o=new je(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=An),new Al(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rc=new j,h0=new j,u0=new Me,ki=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rc.subVectors(n,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||u0.getNormalMatrix(t),s=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new Qs,Qo=new j,Sa=class{constructor(t=new ki,e=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],d=s[7],h=s[8],p=s[9],y=s[10],g=s[11],m=s[12],R=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,d-l,g-h,_-m).normalize(),n[1].setComponents(c+r,d+l,g+h,_+m).normalize(),n[2].setComponents(c+o,d+u,g+p,_+R).normalize(),n[3].setComponents(c-o,d-u,g-p,_-R).normalize(),n[4].setComponents(c-a,d-f,g-y,_-M).normalize(),e===fs)n[5].setComponents(c+a,d+f,g+y,_+M).normalize();else if(e===ma)n[5].setComponents(a,f,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function f0(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<f.length;h++){let p=f[d],y=f[h];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,f[d]=y)}f.length=d+1;for(let h=0,p=f.length;h<p;h++){let y=f[h];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Hi=class i extends Dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,d=e/c,h=[],p=[],y=[],g=[];for(let m=0;m<u;m++){let R=m*d-o;for(let M=0;M<l;M++){let _=M*f-r;p.push(_,-R,0),y.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let R=0;R<a;R++){let M=R+l*m,_=R+l*(m+1),S=R+1+l*(m+1),b=R+1+l*m;h.push(M,_,b),h.push(_,S,b)}this.setIndex(h),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(y,3)),this.setAttribute("uv",new Fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,k0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:v0,alphatest_pars_fragment:x0,aomap_fragment:y0,aomap_pars_fragment:_0,batching_pars_vertex:M0,batching_vertex:b0,begin_vertex:w0,beginnormal_vertex:S0,bsdfs:E0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:N0,common:F0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:z0,displacementmap_pars_vertex:O0,displacementmap_vertex:B0,emissivemap_fragment:H0,emissivemap_pars_fragment:V0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:q0,envmap_common_pars_fragment:X0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rp,envmap_vertex:K0,fog_vertex:J0,fog_pars_vertex:$0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:op,lights_toon_pars_fragment:ap,lights_phong_fragment:cp,lights_phong_pars_fragment:lp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:dp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:xp,map_fragment:yp,map_pars_fragment:_p,map_particle_fragment:Mp,map_particle_pars_fragment:bp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:Ep,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Op,opaque_fragment:Bp,packing:Hp,premultiplied_alpha_fragment:Vp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:qp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Jp,shadowmask_pars_fragment:$p,skinbase_vertex:jp,skinning_pars_vertex:Qp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:cm,uv_pars_vertex:lm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:vm,depth_vert:xm,depth_frag:ym,distanceRGBA_vert:_m,distanceRGBA_frag:Mm,equirect_vert:bm,equirect_frag:wm,linedashed_vert:Sm,linedashed_frag:Em,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:km,meshtoon_vert:zm,meshtoon_frag:Om,points_vert:Bm,points_frag:Hm,shadow_vert:Vm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:qm},ee={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Xi={basic:{uniforms:ei([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:ei([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new ge(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:ei([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:ei([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:ei([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new ge(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:ei([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:ei([ee.points,ee.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:ei([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:ei([ee.common,ee.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:ei([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:ei([ee.sprite,ee.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:ei([ee.common,ee.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:ei([ee.lights,ee.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Xi.physical={uniforms:ei([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var ta={r:0,b:0,g:0},Ys=new xi,Xm=new de;function Ym(i,t,e,n,s,r,o){let a=new ge(0),c=r===!0?0:1,l,u,f=null,d=0,h=null;function p(R){let M=R.isScene===!0?R.background:null;return M&&M.isTexture&&(M=(R.backgroundBlurriness>0?e:t).get(M)),M}function y(R){let M=!1,_=p(R);_===null?m(a,c):_&&_.isColor&&(m(_,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(R,M){let _=p(M);_&&(_.isCubeTexture||_.mapping===ka)?(u===void 0&&(u=new je(new ni(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Br(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,b,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ys.copy(M.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(Ys)),u.material.toneMapped=We.getTransfer(_.colorSpace)!==tn,(f!==_||d!==_.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,h=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new je(new Hi(2,2),new Un({name:"BackgroundMaterial",uniforms:Br(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=We.getTransfer(_.colorSpace)!==tn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function m(R,M){R.getRGB(ta,ju(i)),n.buffers.color.setClear(ta.r,ta.g,ta.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,m(a,c)},render:y,addToRenderList:g}}function Zm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(x,T,N,I,k){let q=!1,L=f(I,N,T);r!==L&&(r=L,l(r.object)),q=h(x,I,N,k),q&&p(x,I,N,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(x,T,N,I),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function f(x,T,N){let I=N.wireframe===!0,k=n[x.id];k===void 0&&(k={},n[x.id]=k);let q=k[T.id];q===void 0&&(q={},k[T.id]=q);let L=q[I];return L===void 0&&(L=d(c()),q[I]=L),L}function d(x){let T=[],N=[],I=[];for(let k=0;k<e;k++)T[k]=0,N[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:I,object:x,attributes:{},index:null}}function h(x,T,N,I){let k=r.attributes,q=T.attributes,L=0,G=N.getAttributes();for(let A in G)if(G[A].location>=0){let W=k[A],X=q[A];if(X===void 0&&(A==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),A==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;L++}return r.attributesNum!==L||r.index!==I}function p(x,T,N,I){let k={},q=T.attributes,L=0,G=N.getAttributes();for(let A in G)if(G[A].location>=0){let W=q[A];W===void 0&&(A==="instanceMatrix"&&x.instanceMatrix&&(W=x.instanceMatrix),A==="instanceColor"&&x.instanceColor&&(W=x.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),k[A]=X,L++}r.attributes=k,r.attributesNum=L,r.index=I}function y(){let x=r.newAttributes;for(let T=0,N=x.length;T<N;T++)x[T]=0}function g(x){m(x,0)}function m(x,T){let N=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;N[x]=1,I[x]===0&&(i.enableVertexAttribArray(x),I[x]=1),k[x]!==T&&(i.vertexAttribDivisor(x,T),k[x]=T)}function R(){let x=r.newAttributes,T=r.enabledAttributes;for(let N=0,I=T.length;N<I;N++)T[N]!==x[N]&&(i.disableVertexAttribArray(N),T[N]=0)}function M(x,T,N,I,k,q,L){L===!0?i.vertexAttribIPointer(x,T,N,k,q):i.vertexAttribPointer(x,T,N,I,k,q)}function _(x,T,N,I){y();let k=I.attributes,q=N.getAttributes(),L=T.defaultAttributeValues;for(let G in q){let A=q[G];if(A.location>=0){let B=k[G];if(B===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(B=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(B=x.instanceColor)),B!==void 0){let W=B.normalized,X=B.itemSize,it=t.get(B);if(it===void 0)continue;let ht=it.buffer,U=it.type,w=it.bytesPerElement,z=U===i.INT||U===i.UNSIGNED_INT||B.gpuType===sh;if(B.isInterleavedBufferAttribute){let H=B.data,K=H.stride,$=B.offset;if(H.isInstancedInterleavedBuffer){for(let tt=0;tt<A.locationSize;tt++)m(A.location+tt,H.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let tt=0;tt<A.locationSize;tt++)g(A.location+tt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let tt=0;tt<A.locationSize;tt++)M(A.location+tt,X/A.locationSize,U,W,K*w,($+X/A.locationSize*tt)*w,z)}else{if(B.isInstancedBufferAttribute){for(let H=0;H<A.locationSize;H++)m(A.location+H,B.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let H=0;H<A.locationSize;H++)g(A.location+H);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let H=0;H<A.locationSize;H++)M(A.location+H,X/A.locationSize,U,W,X*w,X/A.locationSize*H*w,z)}}else if(L!==void 0){let W=L[G];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(A.location,W);break;case 3:i.vertexAttrib3fv(A.location,W);break;case 4:i.vertexAttrib4fv(A.location,W);break;default:i.vertexAttrib1fv(A.location,W)}}}}R()}function S(){F();for(let x in n){let T=n[x];for(let N in T){let I=T[N];for(let k in I)u(I[k].object),delete I[k];delete T[N]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;let T=n[x.id];for(let N in T){let I=T[N];for(let k in I)u(I[k].object),delete I[k];delete T[N]}delete n[x.id]}function P(x){for(let T in n){let N=n[T];if(N[x.id]===void 0)continue;let I=N[x.id];for(let k in I)u(I[k].object),delete I[k];delete N[x.id]}}function F(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:g,disableUnusedAttributes:R}}function Km(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let p=0;p<f;p++)h+=u[p];e.update(h,n,1)}function c(l,u,f,d){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<l.length;p++)o(l[p],u[p],d[p]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let p=0;for(let y=0;y<f;y++)p+=u[y]*d[y];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==gi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let F=P===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Oi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Zi&&!F)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:R,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:S,maxSamples:b}}function $m(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ki,a=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let R=r?0:n,M=R*4,_=m.clippingState||null;c.value=_,_=u(p,d,M,h);for(let S=0;S!==M;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=c.value,p!==!0||g===null){let m=h+y*4,R=d.matrixWorldInverse;a.getNormalMatrix(R),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=h;M!==y;++M,_+=4)o.copy(f[M]).applyMatrix4(R,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function jm(i){let t=new WeakMap;function e(o,a){return a===Xc?o.mapping=Nr:a===Yc&&(o.mapping=Fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xc||a===Yc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Rl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var po=class extends $i{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rr=4,ou=[.125,.215,.35,.446,.526,.582],js=20,Cc=new po,au=new ge,Pc=null,Ic=0,Lc=0,Dc=!1,Ks=(1+Math.sqrt(5))/2,Tr=1/Ks,cu=[new j(-Ks,Tr,0),new j(Ks,Tr,0),new j(-Tr,0,Ks),new j(Tr,0,Ks),new j(0,Ks,-Tr),new j(0,Ks,Tr),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Ea=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pc,Ic,Lc),this._renderer.xr.enabled=Dc,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Gi,format:gi,colorSpace:yi,depthBuffer:!1},s=lu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=t1(r,t,e)}return s}_compileMaterial(t){let e=new je(this._lodPlanes[0],t);this._renderer.compile(e,Cc)}_sceneToCubeUV(t,e,n,s){let a=new Vn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(au),u.toneMapping=Ki,u.autoClear=!1;let h=new _a({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),p=new je(new ni,h),y=!1,g=t.background;g?g.isColor&&(h.color.copy(g),t.background=null,y=!0):(h.color.copy(au),y=!0);for(let m=0;m<6;m++){let R=m%3;R===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):R===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let M=this._cubeSize;ea(s,R*M,m>2?M:0,M,M),u.setRenderTarget(s),y&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Nr||t.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ea(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Cc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cu[(s-r-1)%cu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new je(this._lodPlanes[s],l),d=l.uniforms,h=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*js-1),y=r/p,g=isFinite(r)?1+Math.floor(u*y):js;g>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${js}`);let m=[],R=0;for(let P=0;P<js;++P){let F=P/y,v=Math.exp(-F*F/2);m.push(v),P===0?R+=v:P<g&&(R+=2*v)}for(let P=0;P<m.length;P++)m[P]=m[P]/R;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-n;let _=this._sizeLods[s],S=3*_*(s>M-Rr?s-M+Rr:0),b=4*(this._cubeSize-_);ea(e,S,b,3*_,2*_),c.setRenderTarget(e),c.render(f,Cc)}};function Qm(i){let t=[],e=[],n=[],s=i,r=i-Rr+1+ou.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Rr?c=ou[o-i+Rr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,p=6,y=3,g=2,m=1,R=new Float32Array(y*p*h),M=new Float32Array(g*p*h),_=new Float32Array(m*p*h);for(let b=0;b<h;b++){let P=b%3*2/3-1,F=b>2?0:-1,v=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];R.set(v,y*p*b),M.set(d,g*p*b);let x=[b,b,b,b,b,b];_.set(x,m*p*b)}let S=new Dn;S.setAttribute("position",new Wn(R,y)),S.setAttribute("uv",new Wn(M,g)),S.setAttribute("faceIndex",new Wn(_,m)),t.push(S),s>Rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lu(i,t,e){let n=new Rn(i,t,e);return n.texture.mapping=ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t1(i,t,e){let n=new Float32Array(js),s=new j(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hh(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function hu(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function uu(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function e1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xc||c===Yc,u=c===Nr||c===Fr;if(l||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ea(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new Ea(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function n1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i1(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let y=d.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}d.removeEventListener("dispose",o),delete s[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let h=f.morphAttributes;for(let p in h){let y=h[p];for(let g=0,m=y.length;g<m;g++)t.update(y[g],i.ARRAY_BUFFER)}}function l(f){let d=[],h=f.index,p=f.attributes.position,y=0;if(h!==null){let R=h.array;y=h.version;for(let M=0,_=R.length;M<_;M+=3){let S=R[M+0],b=R[M+1],P=R[M+2];d.push(S,b,b,P,P,S)}}else if(p!==void 0){let R=p.array;y=p.version;for(let M=0,_=R.length/3-1;M<_;M+=3){let S=M+0,b=M+1,P=M+2;d.push(S,b,b,P,P,S)}}else return;let g=new(Ku(d)?ba:Ma)(d,1);g.version=y;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function s1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function l(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*o,p),e.update(h,n,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=h[m];e.update(g,n,1)}function f(d,h,p,y){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,h[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,y,0,p);let m=0;for(let R=0;R<p;R++)m+=h[R]*y[R];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function r1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,t,e){let n=new WeakMap,s=new Je;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let v=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],M=0;h===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*f),P=new xa(b,_,S,f);P.type=Zi,P.needsUpdate=!0;let F=M*4;for(let x=0;x<f;x++){let T=g[x],N=m[x],I=R[x],k=_*S*4*x;for(let q=0;q<T.count;q++){let L=q*F;h===!0&&(s.fromBufferAttribute(T,q),b[k+L+0]=s.x,b[k+L+1]=s.y,b[k+L+2]=s.z,b[k+L+3]=0),p===!0&&(s.fromBufferAttribute(N,q),b[k+L+4]=s.x,b[k+L+5]=s.y,b[k+L+6]=s.z,b[k+L+7]=0),y===!0&&(s.fromBufferAttribute(I,q),b[k+L+8]=s.x,b[k+L+9]=s.y,b[k+L+10]=s.z,b[k+L+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new Ot(_,S)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let y=0;y<l.length;y++)h+=l[y];let p=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function a1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var tr=class extends ai{constructor(t,e,n,s,r,o,a,c,l,u=Ir){if(u!==Ir&&u!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ir&&(n=Ji),n===void 0&&u===zr&&(n=kr),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:vi,this.minFilter=c!==void 0?c:vi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tf=new ai,fu=new tr(1,1),ef=new xa,nf=new El,sf=new wa,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),vu=new Float32Array(4);function Xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ba(i,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2fv(this.addr,t),Fn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Nn(e,t))return;i.uniform3fv(this.addr,t),Fn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4fv(this.addr,t),Fn(e,t)}}function f1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fn(e,t)}else{if(Nn(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),Fn(e,n)}}function d1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fn(e,t)}else{if(Nn(e,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),Fn(e,n)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fn(e,t)}else{if(Nn(e,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),Fn(e,n)}}function m1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2iv(this.addr,t),Fn(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3iv(this.addr,t),Fn(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4iv(this.addr,t),Fn(e,t)}}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2uiv(this.addr,t),Fn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3uiv(this.addr,t),Fn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4uiv(this.addr,t),Fn(e,t)}}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fu.compareFunction=Oa,r=fu):r=tf,e.setTexture2D(t||r,s)}function S1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nf,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sf,s)}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ef,s)}function A1(i){switch(i){case 5126:return c1;case 35664:return l1;case 35665:return h1;case 35666:return u1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return x1;case 5125:return y1;case 36294:return _1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return T1}}function R1(i,t){i.uniform1fv(this.addr,t)}function C1(i,t){let e=Xr(t,this.size,2);i.uniform2fv(this.addr,e)}function P1(i,t){let e=Xr(t,this.size,3);i.uniform3fv(this.addr,e)}function I1(i,t){let e=Xr(t,this.size,4);i.uniform4fv(this.addr,e)}function L1(i,t){let e=Xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D1(i,t){let e=Xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U1(i,t){let e=Xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N1(i,t){i.uniform1iv(this.addr,t)}function F1(i,t){i.uniform2iv(this.addr,t)}function k1(i,t){i.uniform3iv(this.addr,t)}function z1(i,t){i.uniform4iv(this.addr,t)}function O1(i,t){i.uniform1uiv(this.addr,t)}function B1(i,t){i.uniform2uiv(this.addr,t)}function H1(i,t){i.uniform3uiv(this.addr,t)}function V1(i,t){i.uniform4uiv(this.addr,t)}function G1(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||tf,r[o])}function W1(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nf,r[o])}function q1(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sf,r[o])}function X1(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ef,r[o])}function Y1(i){switch(i){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return D1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return F1;case 35668:case 35672:return k1;case 35669:case 35673:return z1;case 5125:return O1;case 36294:return B1;case 36295:return H1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return X1}}var Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A1(e.type)}},Pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y1(e.type)}},Il=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function xu(i,t){i.seq.push(t),i.map[t.id]=t}function Z1(i,t,e){let n=i.name,s=n.length;for(Uc.lastIndex=0;;){let r=Uc.exec(n),o=Uc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xu(e,l===void 0?new Cl(a,i,t):new Pl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Il(a),xu(e,f)),e=f}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Z1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function yu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K1=37297,J1=0;function $1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var _u=new Me;function j1(i){We._getMatrix(_u,We.workingColorSpace,i);let t=`mat3( ${_u.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(i)){case za:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$1(i.getShaderSource(t),o)}else return s}function Q1(i,t){let e=j1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,t){let e;switch(t){case Md:e="Linear";break;case bd:e="Reinhard";break;case wd:e="Cineon";break;case Sd:e="ACESFilmic";break;case Td:e="AgX";break;case Ad:e="Neutral";break;case Ed:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var na=new j;function eg(){We.getLuminanceCoefficients(na);let i=na.x.toFixed(4),t=na.y.toFixed(4),e=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ao(i){return i!==""}function bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(rg,ag)}var og=new Map;function ag(i,t){let e=Se[t];if(e===void 0){let n=og.get(t);if(n!==void 0)e=Se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ll(e)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(cg,lg)}function lg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ls&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Nr:case Fr:t="ENVMAP_TYPE_CUBE";break;case ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fr&&(t="ENVMAP_MODE_REFRACTION"),t}function dg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ku:t="ENVMAP_BLENDING_MULTIPLY";break;case yd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function pg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=hg(e),l=ug(e),u=fg(e),f=dg(e),d=pg(e),h=ng(e),p=ig(r),y=s.createProgram(),g,m,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ao).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ao).join(`
`),m.length>0&&(m+=`
`)):(g=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),m=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Se.tonemapping_pars_fragment:"",e.toneMapping!==Ki?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,Q1("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),o=Ll(o),o=bu(o,e),o=wu(o,e),a=Ll(a),a=bu(a,e),a=wu(a,e),o=Su(o),a=Su(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Bi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=R+g+o,_=R+m+a,S=yu(s,s.VERTEX_SHADER,M),b=yu(s,s.FRAGMENT_SHADER,_);s.attachShader(y,S),s.attachShader(y,b),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(T){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(y).trim(),I=s.getShaderInfoLog(S).trim(),k=s.getShaderInfoLog(b).trim(),q=!0,L=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,b);else{let G=Mu(s,S,"vertex"),A=Mu(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+G+`
`+A)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||k==="")&&(L=!1);L&&(T.diagnostics={runnable:q,programLog:N,vertexShader:{log:I,prefix:g},fragmentShader:{log:k,prefix:m}})}s.deleteShader(S),s.deleteShader(b),F=new Dr(s,y),v=sg(s,y)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let v;this.getAttributes=function(){return v===void 0&&P(this),v};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,K1)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=b,this}var gg=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ul(t),e.set(t,n)),n}},Ul=class{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}};function vg(i,t,e,n,s,r,o){let a=new ya,c=new Dl,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,x,T,N,I){let k=N.fog,q=I.geometry,L=v.isMeshStandardMaterial?N.environment:null,G=(v.isMeshStandardMaterial?e:t).get(v.envMap||L),A=G&&G.mapping===ka?G.image.height:null,B=p[v.type];v.precision!==null&&(h=s.getMaxPrecision(v.precision),h!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let W=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,X=W!==void 0?W.length:0,it=0;q.morphAttributes.position!==void 0&&(it=1),q.morphAttributes.normal!==void 0&&(it=2),q.morphAttributes.color!==void 0&&(it=3);let ht,U,w,z;if(B){let ae=Xi[B];ht=ae.vertexShader,U=ae.fragmentShader}else ht=v.vertexShader,U=v.fragmentShader,c.update(v),w=c.getVertexShaderID(v),z=c.getFragmentShaderID(v);let H=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),$=I.isInstancedMesh===!0,tt=I.isBatchedMesh===!0,mt=!!v.map,nt=!!v.matcap,V=!!G,E=!!v.aoMap,Y=!!v.lightMap,Q=!!v.bumpMap,ft=!!v.normalMap,wt=!!v.displacementMap,Nt=!!v.emissiveMap,Ft=!!v.metalnessMap,O=!!v.roughnessMap,C=v.anisotropy>0,st=v.clearcoat>0,vt=v.dispersion>0,Z=v.iridescence>0,rt=v.sheen>0,St=v.transmission>0,_t=C&&!!v.anisotropyMap,Et=st&&!!v.clearcoatMap,Rt=st&&!!v.clearcoatNormalMap,Mt=st&&!!v.clearcoatRoughnessMap,dt=Z&&!!v.iridescenceMap,lt=Z&&!!v.iridescenceThicknessMap,Dt=rt&&!!v.sheenColorMap,Ct=rt&&!!v.sheenRoughnessMap,Zt=!!v.specularMap,Ut=!!v.specularColorMap,Qt=!!v.specularIntensityMap,et=St&&!!v.transmissionMap,Bt=St&&!!v.thicknessMap,bt=!!v.gradientMap,ut=!!v.alphaMap,Tt=v.alphaTest>0,Pt=!!v.alphaHash,Xt=!!v.extensions,fe=Ki;v.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(fe=i.toneMapping);let _e={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:ht,fragmentShader:U,defines:v.defines,customVertexShaderID:w,customFragmentShaderID:z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:tt,batchingColor:tt&&I._colorsTexture!==null,instancing:$,instancingColor:$&&I.instanceColor!==null,instancingMorph:$&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:yi,alphaToCoverage:!!v.alphaToCoverage,map:mt,matcap:nt,envMap:V,envMapMode:V&&G.mapping,envMapCubeUVHeight:A,aoMap:E,lightMap:Y,bumpMap:Q,normalMap:ft,displacementMap:d&&wt,emissiveMap:Nt,normalMapObjectSpace:ft&&v.normalMapType===Ld,normalMapTangentSpace:ft&&v.normalMapType===Id,metalnessMap:Ft,roughnessMap:O,anisotropy:C,anisotropyMap:_t,clearcoat:st,clearcoatMap:Et,clearcoatNormalMap:Rt,clearcoatRoughnessMap:Mt,dispersion:vt,iridescence:Z,iridescenceMap:dt,iridescenceThicknessMap:lt,sheen:rt,sheenColorMap:Dt,sheenRoughnessMap:Ct,specularMap:Zt,specularColorMap:Ut,specularIntensityMap:Qt,transmission:St,transmissionMap:et,thicknessMap:Bt,gradientMap:bt,opaque:v.transparent===!1&&v.blending===Pr&&v.alphaToCoverage===!1,alphaMap:ut,alphaTest:Tt,alphaHash:Pt,combine:v.combine,mapUv:mt&&y(v.map.channel),aoMapUv:E&&y(v.aoMap.channel),lightMapUv:Y&&y(v.lightMap.channel),bumpMapUv:Q&&y(v.bumpMap.channel),normalMapUv:ft&&y(v.normalMap.channel),displacementMapUv:wt&&y(v.displacementMap.channel),emissiveMapUv:Nt&&y(v.emissiveMap.channel),metalnessMapUv:Ft&&y(v.metalnessMap.channel),roughnessMapUv:O&&y(v.roughnessMap.channel),anisotropyMapUv:_t&&y(v.anisotropyMap.channel),clearcoatMapUv:Et&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&y(v.sheenRoughnessMap.channel),specularMapUv:Zt&&y(v.specularMap.channel),specularColorMapUv:Ut&&y(v.specularColorMap.channel),specularIntensityMapUv:Qt&&y(v.specularIntensityMap.channel),transmissionMapUv:et&&y(v.transmissionMap.channel),thicknessMapUv:Bt&&y(v.thicknessMap.channel),alphaMapUv:ut&&y(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ft||C),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(mt||ut),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:K,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:it,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:mt&&v.map.isVideoTexture===!0&&We.getTransfer(v.map.colorSpace)===tn,decodeVideoTextureEmissive:Nt&&v.emissiveMap.isVideoTexture===!0&&We.getTransfer(v.emissiveMap.colorSpace)===tn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Gn,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&v.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function m(v){let x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)x.push(T),x.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(R(x,v),M(x,v),x.push(i.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function R(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function M(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let x=p[v.type],T;if(x){let N=Xi[x];T=a0.clone(N.uniforms)}else T=v.uniforms;return T}function S(v,x){let T;for(let N=0,I=u.length;N<I;N++){let k=u[N];if(k.cacheKey===x){T=k,++T.usedTimes;break}}return T===void 0&&(T=new mg(i,x,v,r),u.push(T)),T}function b(v){if(--v.usedTimes===0){let x=u.indexOf(v);u[x]=u[u.length-1],u.pop(),v.destroy()}}function P(v){c.remove(v)}function F(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:P,programs:u,dispose:F}}function xg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Tu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Au(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,h,p,y,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:h,groupOrder:p,renderOrder:f.renderOrder,z:y,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=h,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=y,m.group=g),t++,m}function a(f,d,h,p,y,g){let m=o(f,d,h,p,y,g);h.transmission>0?n.push(m):h.transparent===!0?s.push(m):e.push(m)}function c(f,d,h,p,y,g){let m=o(f,d,h,p,y,g);h.transmission>0?n.unshift(m):h.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||yg),n.length>1&&n.sort(d||Tu),s.length>1&&s.sort(d||Tu)}function u(){for(let f=t,d=i.length;f<d;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function _g(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Au,i.set(n,[o])):s>=r.length?(o=new Au,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new ge};break;case"SpotLight":e={position:new j,direction:new j,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wg=0;function Sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Eg(i){let t=new Mg,e=bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new de,o=new de;function a(l){let u=0,f=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let h=0,p=0,y=0,g=0,m=0,R=0,M=0,_=0,S=0,b=0,P=0;l.sort(Sg);for(let v=0,x=l.length;v<x;v++){let T=l[v],N=T.color,I=T.intensity,k=T.distance,q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=N.r*I,f+=N.g*I,d+=N.b*I;else if(T.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(T.sh.coefficients[L],I);P++}else if(T.isDirectionalLight){let L=t.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,A=e.get(T);A.shadowIntensity=G.intensity,A.shadowBias=G.bias,A.shadowNormalBias=G.normalBias,A.shadowRadius=G.radius,A.shadowMapSize=G.mapSize,n.directionalShadow[h]=A,n.directionalShadowMap[h]=q,n.directionalShadowMatrix[h]=T.shadow.matrix,R++}n.directional[h]=L,h++}else if(T.isSpotLight){let L=t.get(T);L.position.setFromMatrixPosition(T.matrixWorld),L.color.copy(N).multiplyScalar(I),L.distance=k,L.coneCos=Math.cos(T.angle),L.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),L.decay=T.decay,n.spot[y]=L;let G=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,G.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[y]=G.matrix,T.castShadow){let A=e.get(T);A.shadowIntensity=G.intensity,A.shadowBias=G.bias,A.shadowNormalBias=G.normalBias,A.shadowRadius=G.radius,A.shadowMapSize=G.mapSize,n.spotShadow[y]=A,n.spotShadowMap[y]=q,_++}y++}else if(T.isRectAreaLight){let L=t.get(T);L.color.copy(N).multiplyScalar(I),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=L,g++}else if(T.isPointLight){let L=t.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),L.distance=T.distance,L.decay=T.decay,T.castShadow){let G=T.shadow,A=e.get(T);A.shadowIntensity=G.intensity,A.shadowBias=G.bias,A.shadowNormalBias=G.normalBias,A.shadowRadius=G.radius,A.shadowMapSize=G.mapSize,A.shadowCameraNear=G.camera.near,A.shadowCameraFar=G.camera.far,n.pointShadow[p]=A,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=T.shadow.matrix,M++}n.point[p]=L,p++}else if(T.isHemisphereLight){let L=t.get(T);L.skyColor.copy(T.color).multiplyScalar(I),L.groundColor.copy(T.groundColor).multiplyScalar(I),n.hemi[m]=L,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ee.LTC_FLOAT_1,n.rectAreaLTC2=ee.LTC_FLOAT_2):(n.rectAreaLTC1=ee.LTC_HALF_1,n.rectAreaLTC2=ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==h||F.pointLength!==p||F.spotLength!==y||F.rectAreaLength!==g||F.hemiLength!==m||F.numDirectionalShadows!==R||F.numPointShadows!==M||F.numSpotShadows!==_||F.numSpotMaps!==S||F.numLightProbes!==P)&&(n.directional.length=h,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=P,F.directionalLength=h,F.pointLength=p,F.spotLength=y,F.rectAreaLength=g,F.hemiLength=m,F.numDirectionalShadows=R,F.numPointShadows=M,F.numSpotShadows=_,F.numSpotMaps=S,F.numLightProbes=P,n.version=wg++)}function c(l,u){let f=0,d=0,h=0,p=0,y=0,g=u.matrixWorldInverse;for(let m=0,R=l.length;m<R;m++){let M=l[m];if(M.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(M.isSpotLight){let _=n.spot[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(M.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function Ru(i){let t=new Eg(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Tg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ru(i),t.set(s,[a])):r>=o.length?(a=new Ru(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nl=class extends Or{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends Or{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Cg(i,t,e){let n=new Sa,s=new Ot,r=new Ot,o=new Je,a=new Nl({depthPacking:Pd}),c=new Fl,l={},u=e.maxTextureSize,f={[Rs]:$n,[$n]:Rs,[Gn]:Gn},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new Dn;p.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new je(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let m=this.type;this.render=function(b,P,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let v=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),N=i.state;N.setBlending(As),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=m!==ls&&this.type===ls,k=m===ls&&this.type!==ls;for(let q=0,L=b.length;q<L;q++){let G=b[q],A=G.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let B=A.getFrameExtents();if(s.multiply(B),r.copy(A.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,A.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,A.mapSize.y=r.y)),A.map===null||I===!0||k===!0){let X=this.type!==ls?{minFilter:vi,magFilter:vi}:{};A.map!==null&&A.map.dispose(),A.map=new Rn(s.x,s.y,X),A.map.texture.name=G.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let W=A.getViewportCount();for(let X=0;X<W;X++){let it=A.getViewport(X);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),N.viewport(o),A.updateMatrices(G,X),n=A.getFrustum(),_(P,F,A.camera,G,this.type)}A.isPointLightShadow!==!0&&this.type===ls&&R(A,F),A.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(v,x,T)};function R(b,P){let F=t.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Rn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(P,null,F,d,y,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(P,null,F,h,y,null)}function M(b,P,F,v){let x=null,T=F.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)x=T;else if(x=F.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let N=x.uuid,I=P.uuid,k=l[N];k===void 0&&(k={},l[N]=k);let q=k[I];q===void 0&&(q=x.clone(),k[I]=q,P.addEventListener("dispose",S)),x=q}if(x.visible=P.visible,x.wireframe=P.wireframe,v===ls?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:f[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,F.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=i.properties.get(x);N.light=F}return x}function _(b,P,F,v,x){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===ls)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld);let I=t.update(b),k=b.material;if(Array.isArray(k)){let q=I.groups;for(let L=0,G=q.length;L<G;L++){let A=q[L],B=k[A.materialIndex];if(B&&B.visible){let W=M(b,B,v,x);b.onBeforeShadow(i,b,P,F,I,W,A),i.renderBufferDirect(F,null,I,W,b,A),b.onAfterShadow(i,b,P,F,I,W,A)}}}else if(k.visible){let q=M(b,k,v,x);b.onBeforeShadow(i,b,P,F,I,q,null),i.renderBufferDirect(F,null,I,q,b,null),b.onAfterShadow(i,b,P,F,I,q,null)}}let N=b.children;for(let I=0,k=N.length;I<k;I++)_(N[I],P,F,v,x)}function S(b){b.target.removeEventListener("dispose",S);for(let F in l){let v=l[F],x=b.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}var Pg={[Oc]:Bc,[Hc]:Wc,[Vc]:qc,[Ur]:Gc,[Bc]:Oc,[Wc]:Hc,[qc]:Vc,[Gc]:Ur};function Ig(i,t){function e(){let et=!1,Bt=new Je,bt=null,ut=new Je(0,0,0,0);return{setMask:function(Tt){bt!==Tt&&!et&&(i.colorMask(Tt,Tt,Tt,Tt),bt=Tt)},setLocked:function(Tt){et=Tt},setClear:function(Tt,Pt,Xt,fe,_e){_e===!0&&(Tt*=fe,Pt*=fe,Xt*=fe),Bt.set(Tt,Pt,Xt,fe),ut.equals(Bt)===!1&&(i.clearColor(Tt,Pt,Xt,fe),ut.copy(Bt))},reset:function(){et=!1,bt=null,ut.set(-1,0,0,0)}}}function n(){let et=!1,Bt=!1,bt=null,ut=null,Tt=null;return{setReversed:function(Pt){if(Bt!==Pt){let Xt=t.get("EXT_clip_control");Bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let fe=Tt;Tt=null,this.setClear(fe)}Bt=Pt},getReversed:function(){return Bt},setTest:function(Pt){Pt?H(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Pt){bt!==Pt&&!et&&(i.depthMask(Pt),bt=Pt)},setFunc:function(Pt){if(Bt&&(Pt=Pg[Pt]),ut!==Pt){switch(Pt){case Oc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Gc:i.depthFunc(i.GEQUAL);break;case Wc:i.depthFunc(i.GREATER);break;case qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Pt}},setLocked:function(Pt){et=Pt},setClear:function(Pt){Tt!==Pt&&(Bt&&(Pt=1-Pt),i.clearDepth(Pt),Tt=Pt)},reset:function(){et=!1,bt=null,ut=null,Tt=null,Bt=!1}}}function s(){let et=!1,Bt=null,bt=null,ut=null,Tt=null,Pt=null,Xt=null,fe=null,_e=null;return{setTest:function(ae){et||(ae?H(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(ae){Bt!==ae&&!et&&(i.stencilMask(ae),Bt=ae)},setFunc:function(ae,De,ie){(bt!==ae||ut!==De||Tt!==ie)&&(i.stencilFunc(ae,De,ie),bt=ae,ut=De,Tt=ie)},setOp:function(ae,De,ie){(Pt!==ae||Xt!==De||fe!==ie)&&(i.stencilOp(ae,De,ie),Pt=ae,Xt=De,fe=ie)},setLocked:function(ae){et=ae},setClear:function(ae){_e!==ae&&(i.clearStencil(ae),_e=ae)},reset:function(){et=!1,Bt=null,bt=null,ut=null,Tt=null,Pt=null,Xt=null,fe=null,_e=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],p=null,y=!1,g=null,m=null,R=null,M=null,_=null,S=null,b=null,P=new ge(0,0,0),F=0,v=!1,x=null,T=null,N=null,I=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,G=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(A)[1]),L=G>=1):A.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),L=G>=2);let B=null,W={},X=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),ht=new Je().fromArray(X),U=new Je().fromArray(it);function w(et,Bt,bt,ut){let Tt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(et,Pt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<bt;Xt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Bt,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(Bt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Pt}let z={};z[i.TEXTURE_2D]=w(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=w(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=w(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=w(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(Ur),Q(!1),ft(Lh),H(i.CULL_FACE),E(As);function H(et){u[et]!==!0&&(i.enable(et),u[et]=!0)}function K(et){u[et]!==!1&&(i.disable(et),u[et]=!1)}function $(et,Bt){return f[et]!==Bt?(i.bindFramebuffer(et,Bt),f[et]=Bt,et===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Bt),et===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Bt),!0):!1}function tt(et,Bt){let bt=h,ut=!1;if(et){bt=d.get(Bt),bt===void 0&&(bt=[],d.set(Bt,bt));let Tt=et.textures;if(bt.length!==Tt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Xt=Tt.length;Pt<Xt;Pt++)bt[Pt]=i.COLOR_ATTACHMENT0+Pt;bt.length=Tt.length,ut=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(bt)}function mt(et){return p!==et?(i.useProgram(et),p=et,!0):!1}let nt={[Js]:i.FUNC_ADD,[id]:i.FUNC_SUBTRACT,[sd]:i.FUNC_REVERSE_SUBTRACT};nt[rd]=i.MIN,nt[od]=i.MAX;let V={[ad]:i.ZERO,[ih]:i.ONE,[cd]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[fd]:i.DST_COLOR,[hd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function E(et,Bt,bt,ut,Tt,Pt,Xt,fe,_e,ae){if(et===As){y===!0&&(K(i.BLEND),y=!1);return}if(y===!1&&(H(i.BLEND),y=!0),et!==nh){if(et!==g||ae!==v){if((m!==Js||_!==Js)&&(i.blendEquation(i.FUNC_ADD),m=Js,_=Js),ae)switch(et){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case da:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case da:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}R=null,M=null,S=null,b=null,P.set(0,0,0),F=0,g=et,v=ae}return}Tt=Tt||Bt,Pt=Pt||bt,Xt=Xt||ut,(Bt!==m||Tt!==_)&&(i.blendEquationSeparate(nt[Bt],nt[Tt]),m=Bt,_=Tt),(bt!==R||ut!==M||Pt!==S||Xt!==b)&&(i.blendFuncSeparate(V[bt],V[ut],V[Pt],V[Xt]),R=bt,M=ut,S=Pt,b=Xt),(fe.equals(P)===!1||_e!==F)&&(i.blendColor(fe.r,fe.g,fe.b,_e),P.copy(fe),F=_e),g=et,v=!1}function Y(et,Bt){et.side===Gn?K(i.CULL_FACE):H(i.CULL_FACE);let bt=et.side===$n;Bt&&(bt=!bt),Q(bt),et.blending===Pr&&et.transparent===!1?E(As):E(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let ut=et.stencilWrite;a.setTest(ut),ut&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),Nt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(et){x!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),x=et)}function ft(et){et!==td?(H(i.CULL_FACE),et!==T&&(et===Lh?i.cullFace(i.BACK):et===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),T=et}function wt(et){et!==N&&(L&&i.lineWidth(et),N=et)}function Nt(et,Bt,bt){et?(H(i.POLYGON_OFFSET_FILL),(I!==Bt||k!==bt)&&(i.polygonOffset(Bt,bt),I=Bt,k=bt)):K(i.POLYGON_OFFSET_FILL)}function Ft(et){et?H(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function O(et){et===void 0&&(et=i.TEXTURE0+q-1),B!==et&&(i.activeTexture(et),B=et)}function C(et,Bt,bt){bt===void 0&&(B===null?bt=i.TEXTURE0+q-1:bt=B);let ut=W[bt];ut===void 0&&(ut={type:void 0,texture:void 0},W[bt]=ut),(ut.type!==et||ut.texture!==Bt)&&(B!==bt&&(i.activeTexture(bt),B=bt),i.bindTexture(et,Bt||z[et]),ut.type=et,ut.texture=Bt)}function st(){let et=W[B];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function vt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Rt(){try{i.texStorage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function lt(){try{i.texImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Dt(et){ht.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),ht.copy(et))}function Ct(et){U.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),U.copy(et))}function Zt(et,Bt){let bt=l.get(Bt);bt===void 0&&(bt=new WeakMap,l.set(Bt,bt));let ut=bt.get(et);ut===void 0&&(ut=i.getUniformBlockIndex(Bt,et.name),bt.set(et,ut))}function Ut(et,Bt){let ut=l.get(Bt).get(et);c.get(Bt)!==ut&&(i.uniformBlockBinding(Bt,ut,et.__bindingPointIndex),c.set(Bt,ut))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,W={},f={},d=new WeakMap,h=[],p=null,y=!1,g=null,m=null,R=null,M=null,_=null,S=null,b=null,P=new ge(0,0,0),F=0,v=!1,x=null,T=null,N=null,I=null,k=null,ht.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:K,bindFramebuffer:$,drawBuffers:tt,useProgram:mt,setBlending:E,setMaterial:Y,setFlipSided:Q,setCullFace:ft,setLineWidth:wt,setPolygonOffset:Nt,setScissorTest:Ft,activeTexture:O,bindTexture:C,unbindTexture:st,compressedTexImage2D:vt,compressedTexImage3D:Z,texImage2D:dt,texImage3D:lt,updateUBOMapping:Zt,uniformBlockBinding:Ut,texStorage2D:Rt,texStorage3D:Mt,texSubImage2D:rt,texSubImage3D:St,compressedTexSubImage2D:_t,compressedTexSubImage3D:Et,scissor:Dt,viewport:Ct,reset:Qt}}function Cu(i,t,e,n){let s=Lg(n);switch(e){case Vu:return i*t;case Wu:return i*t;case qu:return i*t*2;case Mo:return i*t/s.components*s.byteLength;case ah:return i*t/s.components*s.byteLength;case Xu:return i*t*2/s.components*s.byteLength;case ch:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case lh:return i*t*4/s.components*s.byteLength;case ca:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:case jc:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case $c:return Math.max(i,8)*Math.max(t,8)/2;case Qc:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fa:case gl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yu:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(i){switch(i){case Oi:case Ou:return{byteLength:1,components:1};case fo:case Bu:case Gi:return{byteLength:2,components:1};case rh:case oh:return{byteLength:2,components:4};case Ji:case sh:case Zi:return{byteLength:4,components:1};case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Dg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,C){return h?new OffscreenCanvas(O,C):ga("canvas")}function y(O,C,st){let vt=1,Z=Ft(O);if((Z.width>st||Z.height>st)&&(vt=st/Math.max(Z.width,Z.height)),vt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let rt=Math.floor(vt*Z.width),St=Math.floor(vt*Z.height);f===void 0&&(f=p(rt,St));let _t=C?p(rt,St):f;return _t.width=rt,_t.height=St,_t.getContext("2d").drawImage(O,0,0,rt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+rt+"x"+St+")."),_t}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),O;return O}function g(O){return O.generateMipmaps}function m(O){i.generateMipmap(O)}function R(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(O,C,st,vt,Z=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let rt=C;if(C===i.RED&&(st===i.FLOAT&&(rt=i.R32F),st===i.HALF_FLOAT&&(rt=i.R16F),st===i.UNSIGNED_BYTE&&(rt=i.R8)),C===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(rt=i.R8UI),st===i.UNSIGNED_SHORT&&(rt=i.R16UI),st===i.UNSIGNED_INT&&(rt=i.R32UI),st===i.BYTE&&(rt=i.R8I),st===i.SHORT&&(rt=i.R16I),st===i.INT&&(rt=i.R32I)),C===i.RG&&(st===i.FLOAT&&(rt=i.RG32F),st===i.HALF_FLOAT&&(rt=i.RG16F),st===i.UNSIGNED_BYTE&&(rt=i.RG8)),C===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(rt=i.RG8UI),st===i.UNSIGNED_SHORT&&(rt=i.RG16UI),st===i.UNSIGNED_INT&&(rt=i.RG32UI),st===i.BYTE&&(rt=i.RG8I),st===i.SHORT&&(rt=i.RG16I),st===i.INT&&(rt=i.RG32I)),C===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),st===i.UNSIGNED_INT&&(rt=i.RGB32UI),st===i.BYTE&&(rt=i.RGB8I),st===i.SHORT&&(rt=i.RGB16I),st===i.INT&&(rt=i.RGB32I)),C===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),st===i.UNSIGNED_INT&&(rt=i.RGBA32UI),st===i.BYTE&&(rt=i.RGBA8I),st===i.SHORT&&(rt=i.RGBA16I),st===i.INT&&(rt=i.RGBA32I)),C===i.RGB&&st===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),C===i.RGBA){let St=Z?za:We.getTransfer(vt);st===i.FLOAT&&(rt=i.RGBA32F),st===i.HALF_FLOAT&&(rt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(rt=St===tn?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(O,C){let st;return O?C===null||C===Ji||C===kr?st=i.DEPTH24_STENCIL8:C===Zi?st=i.DEPTH32F_STENCIL8:C===fo&&(st=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ji||C===kr?st=i.DEPTH_COMPONENT24:C===Zi?st=i.DEPTH_COMPONENT32F:C===fo&&(st=i.DEPTH_COMPONENT16),st}function S(O,C){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==vi&&O.minFilter!==An?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function b(O){let C=O.target;C.removeEventListener("dispose",b),F(C),C.isVideoTexture&&u.delete(C)}function P(O){let C=O.target;C.removeEventListener("dispose",P),x(C)}function F(O){let C=n.get(O);if(C.__webglInit===void 0)return;let st=O.source,vt=d.get(st);if(vt){let Z=vt[C.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&v(O),Object.keys(vt).length===0&&d.delete(st)}n.remove(O)}function v(O){let C=n.get(O);i.deleteTexture(C.__webglTexture);let st=O.source,vt=d.get(st);delete vt[C.__cacheKey],o.memory.textures--}function x(O){let C=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(C.__webglFramebuffer[vt]))for(let Z=0;Z<C.__webglFramebuffer[vt].length;Z++)i.deleteFramebuffer(C.__webglFramebuffer[vt][Z]);else i.deleteFramebuffer(C.__webglFramebuffer[vt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[vt])}else{if(Array.isArray(C.__webglFramebuffer))for(let vt=0;vt<C.__webglFramebuffer.length;vt++)i.deleteFramebuffer(C.__webglFramebuffer[vt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let vt=0;vt<C.__webglColorRenderbuffer.length;vt++)C.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[vt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let st=O.textures;for(let vt=0,Z=st.length;vt<Z;vt++){let rt=n.get(st[vt]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(st[vt])}n.remove(O)}let T=0;function N(){T=0}function I(){let O=T;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),T+=1,O}function k(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function q(O,C){let st=n.get(O);if(O.isVideoTexture&&wt(O),O.isRenderTargetTexture===!1&&O.version>0&&st.__version!==O.version){let vt=O.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(st,O,C);return}}e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+C)}function L(O,C){let st=n.get(O);if(O.version>0&&st.__version!==O.version){U(st,O,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+C)}function G(O,C){let st=n.get(O);if(O.version>0&&st.__version!==O.version){U(st,O,C);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+C)}function A(O,C){let st=n.get(O);if(O.version>0&&st.__version!==O.version){w(st,O,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+C)}let B={[Cs]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[Zc]:i.MIRRORED_REPEAT},W={[vi]:i.NEAREST,[Rd]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[rc]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},X={[Dd]:i.NEVER,[Od]:i.ALWAYS,[Ud]:i.LESS,[Oa]:i.LEQUAL,[Nd]:i.EQUAL,[zd]:i.GEQUAL,[Fd]:i.GREATER,[kd]:i.NOTEQUAL};function it(O,C){if(C.type===Zi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===An||C.magFilter===rc||C.magFilter===Fo||C.magFilter===mi||C.minFilter===An||C.minFilter===rc||C.minFilter===Fo||C.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,B[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,B[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,B[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,W[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,W[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,X[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===vi||C.minFilter!==Fo&&C.minFilter!==mi||C.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ht(O,C){let st=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",b));let vt=C.source,Z=d.get(vt);Z===void 0&&(Z={},d.set(vt,Z));let rt=k(C);if(rt!==O.__cacheKey){Z[rt]===void 0&&(Z[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,st=!0),Z[rt].usedTimes++;let St=Z[O.__cacheKey];St!==void 0&&(Z[O.__cacheKey].usedTimes--,St.usedTimes===0&&v(C)),O.__cacheKey=rt,O.__webglTexture=Z[rt].texture}return st}function U(O,C,st){let vt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(vt=i.TEXTURE_3D);let Z=ht(O,C),rt=C.source;e.bindTexture(vt,O.__webglTexture,i.TEXTURE0+st);let St=n.get(rt);if(rt.version!==St.__version||Z===!0){e.activeTexture(i.TEXTURE0+st);let _t=We.getPrimaries(We.workingColorSpace),Et=C.colorSpace===Yi?null:We.getPrimaries(C.colorSpace),Rt=C.colorSpace===Yi||_t===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Mt=y(C.image,!1,s.maxTextureSize);Mt=Nt(C,Mt);let dt=r.convert(C.format,C.colorSpace),lt=r.convert(C.type),Dt=M(C.internalFormat,dt,lt,C.colorSpace,C.isVideoTexture);it(vt,C);let Ct,Zt=C.mipmaps,Ut=C.isVideoTexture!==!0,Qt=St.__version===void 0||Z===!0,et=rt.dataReady,Bt=S(C,Mt);if(C.isDepthTexture)Dt=_(C.format===zr,C.type),Qt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,Dt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,Mt.width,Mt.height,0,dt,lt,null));else if(C.isDataTexture)if(Zt.length>0){Ut&&Qt&&e.texStorage2D(i.TEXTURE_2D,Bt,Dt,Zt[0].width,Zt[0].height);for(let bt=0,ut=Zt.length;bt<ut;bt++)Ct=Zt[bt],Ut?et&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Ct.width,Ct.height,dt,lt,Ct.data):e.texImage2D(i.TEXTURE_2D,bt,Dt,Ct.width,Ct.height,0,dt,lt,Ct.data);C.generateMipmaps=!1}else Ut?(Qt&&e.texStorage2D(i.TEXTURE_2D,Bt,Dt,Mt.width,Mt.height),et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,dt,lt,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,Mt.width,Mt.height,0,dt,lt,Mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ut&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Dt,Zt[0].width,Zt[0].height,Mt.depth);for(let bt=0,ut=Zt.length;bt<ut;bt++)if(Ct=Zt[bt],C.format!==gi)if(dt!==null)if(Ut){if(et)if(C.layerUpdates.size>0){let Tt=Cu(Ct.width,Ct.height,C.format,C.type);for(let Pt of C.layerUpdates){let Xt=Ct.data.subarray(Pt*Tt/Ct.data.BYTES_PER_ELEMENT,(Pt+1)*Tt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Pt,Ct.width,Ct.height,1,dt,Xt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,Ct.width,Ct.height,Mt.depth,dt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,Dt,Ct.width,Ct.height,Mt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,Ct.width,Ct.height,Mt.depth,dt,lt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,Dt,Ct.width,Ct.height,Mt.depth,0,dt,lt,Ct.data)}else{Ut&&Qt&&e.texStorage2D(i.TEXTURE_2D,Bt,Dt,Zt[0].width,Zt[0].height);for(let bt=0,ut=Zt.length;bt<ut;bt++)Ct=Zt[bt],C.format!==gi?dt!==null?Ut?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,Ct.width,Ct.height,dt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,Dt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?et&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Ct.width,Ct.height,dt,lt,Ct.data):e.texImage2D(i.TEXTURE_2D,bt,Dt,Ct.width,Ct.height,0,dt,lt,Ct.data)}else if(C.isDataArrayTexture)if(Ut){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Dt,Mt.width,Mt.height,Mt.depth),et)if(C.layerUpdates.size>0){let bt=Cu(Mt.width,Mt.height,C.format,C.type);for(let ut of C.layerUpdates){let Tt=Mt.data.subarray(ut*bt/Mt.data.BYTES_PER_ELEMENT,(ut+1)*bt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,Mt.width,Mt.height,1,dt,lt,Tt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,dt,lt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,Mt.width,Mt.height,Mt.depth,0,dt,lt,Mt.data);else if(C.isData3DTexture)Ut?(Qt&&e.texStorage3D(i.TEXTURE_3D,Bt,Dt,Mt.width,Mt.height,Mt.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,dt,lt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,Mt.width,Mt.height,Mt.depth,0,dt,lt,Mt.data);else if(C.isFramebufferTexture){if(Qt)if(Ut)e.texStorage2D(i.TEXTURE_2D,Bt,Dt,Mt.width,Mt.height);else{let bt=Mt.width,ut=Mt.height;for(let Tt=0;Tt<Bt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Dt,bt,ut,0,dt,lt,null),bt>>=1,ut>>=1}}else if(Zt.length>0){if(Ut&&Qt){let bt=Ft(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,Dt,bt.width,bt.height)}for(let bt=0,ut=Zt.length;bt<ut;bt++)Ct=Zt[bt],Ut?et&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,dt,lt,Ct):e.texImage2D(i.TEXTURE_2D,bt,Dt,dt,lt,Ct);C.generateMipmaps=!1}else if(Ut){if(Qt){let bt=Ft(Mt);e.texStorage2D(i.TEXTURE_2D,Bt,Dt,bt.width,bt.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,lt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,dt,lt,Mt);g(C)&&m(vt),St.__version=rt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function w(O,C,st){if(C.image.length!==6)return;let vt=ht(O,C),Z=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+st);let rt=n.get(Z);if(Z.version!==rt.__version||vt===!0){e.activeTexture(i.TEXTURE0+st);let St=We.getPrimaries(We.workingColorSpace),_t=C.colorSpace===Yi?null:We.getPrimaries(C.colorSpace),Et=C.colorSpace===Yi||St===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Rt=C.isCompressedTexture||C.image[0].isCompressedTexture,Mt=C.image[0]&&C.image[0].isDataTexture,dt=[];for(let ut=0;ut<6;ut++)!Rt&&!Mt?dt[ut]=y(C.image[ut],!0,s.maxCubemapSize):dt[ut]=Mt?C.image[ut].image:C.image[ut],dt[ut]=Nt(C,dt[ut]);let lt=dt[0],Dt=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),Zt=M(C.internalFormat,Dt,Ct,C.colorSpace),Ut=C.isVideoTexture!==!0,Qt=rt.__version===void 0||vt===!0,et=Z.dataReady,Bt=S(C,lt);it(i.TEXTURE_CUBE_MAP,C);let bt;if(Rt){Ut&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Zt,lt.width,lt.height);for(let ut=0;ut<6;ut++){bt=dt[ut].mipmaps;for(let Tt=0;Tt<bt.length;Tt++){let Pt=bt[Tt];C.format!==gi?Dt!==null?Ut?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,Pt.width,Pt.height,Dt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,Zt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,Pt.width,Pt.height,Dt,Ct,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,Zt,Pt.width,Pt.height,0,Dt,Ct,Pt.data)}}}else{if(bt=C.mipmaps,Ut&&Qt){bt.length>0&&Bt++;let ut=Ft(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Zt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(Mt){Ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,dt[ut].width,dt[ut].height,Dt,Ct,dt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Zt,dt[ut].width,dt[ut].height,0,Dt,Ct,dt[ut].data);for(let Tt=0;Tt<bt.length;Tt++){let Xt=bt[Tt].image[ut].image;Ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,Xt.width,Xt.height,Dt,Ct,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,Zt,Xt.width,Xt.height,0,Dt,Ct,Xt.data)}}else{Ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Dt,Ct,dt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Zt,Dt,Ct,dt[ut]);for(let Tt=0;Tt<bt.length;Tt++){let Pt=bt[Tt];Ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,Dt,Ct,Pt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,Zt,Dt,Ct,Pt.image[ut])}}}g(C)&&m(i.TEXTURE_CUBE_MAP),rt.__version=Z.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function z(O,C,st,vt,Z,rt){let St=r.convert(st.format,st.colorSpace),_t=r.convert(st.type),Et=M(st.internalFormat,St,_t,st.colorSpace),Rt=n.get(C),Mt=n.get(st);if(Mt.__renderTarget=C,!Rt.__hasExternalTextures){let dt=Math.max(1,C.width>>rt),lt=Math.max(1,C.height>>rt);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,rt,Et,dt,lt,C.depth,0,St,_t,null):e.texImage2D(Z,rt,Et,dt,lt,0,St,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Z,Mt.__webglTexture,0,Q(C)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,Z,Mt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(O,C,st){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){let vt=C.depthTexture,Z=vt&&vt.isDepthTexture?vt.type:null,rt=_(C.stencilBuffer,Z),St=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=Q(C);ft(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,rt,C.width,C.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,rt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,rt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,O)}else{let vt=C.textures;for(let Z=0;Z<vt.length;Z++){let rt=vt[Z],St=r.convert(rt.format,rt.colorSpace),_t=r.convert(rt.type),Et=M(rt.internalFormat,St,_t,rt.colorSpace),Rt=Q(C);st&&ft(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Et,C.width,C.height):ft(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,Et,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Et,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let vt=n.get(C.depthTexture);vt.__renderTarget=C,(!vt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),q(C.depthTexture,0);let Z=vt.__webglTexture,rt=Q(C);if(C.depthTexture.format===Ir)ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(C.depthTexture.format===zr)ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function $(O){let C=n.get(O),st=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let vt=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),vt){let Z=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,vt.removeEventListener("dispose",Z)};vt.addEventListener("dispose",Z),C.__depthDisposeCallback=Z}C.__boundDepthTexture=vt}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");K(C.__webglFramebuffer,O)}else if(st){C.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[vt]),C.__webglDepthbuffer[vt]===void 0)C.__webglDepthbuffer[vt]=i.createRenderbuffer(),H(C.__webglDepthbuffer[vt],O,!1);else{let Z=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=C.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),H(C.__webglDepthbuffer,O,!1);else{let vt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(O,C,st){let vt=n.get(O);C!==void 0&&z(vt.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&$(O)}function mt(O){let C=O.texture,st=n.get(O),vt=n.get(C);O.addEventListener("dispose",P);let Z=O.textures,rt=O.isWebGLCubeRenderTarget===!0,St=Z.length>1;if(St||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=C.version,o.memory.textures++),rt){st.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0){st.__webglFramebuffer[_t]=[];for(let Et=0;Et<C.mipmaps.length;Et++)st.__webglFramebuffer[_t][Et]=i.createFramebuffer()}else st.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){st.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)st.__webglFramebuffer[_t]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(St)for(let _t=0,Et=Z.length;_t<Et;_t++){let Rt=n.get(Z[_t]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&ft(O)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let _t=0;_t<Z.length;_t++){let Et=Z[_t];st.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[_t]);let Rt=r.convert(Et.format,Et.colorSpace),Mt=r.convert(Et.type),dt=M(Et.internalFormat,Rt,Mt,Et.colorSpace,O.isXRRenderTarget===!0),lt=Q(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,dt,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,st.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),H(st.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),it(i.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)z(st.__webglFramebuffer[_t][Et],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Et);else z(st.__webglFramebuffer[_t],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(C)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let _t=0,Et=Z.length;_t<Et;_t++){let Rt=Z[_t],Mt=n.get(Rt);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),it(i.TEXTURE_2D,Rt),z(st.__webglFramebuffer,O,Rt,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),g(Rt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(_t=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,vt.__webglTexture),it(_t,C),C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)z(st.__webglFramebuffer[Et],O,C,i.COLOR_ATTACHMENT0,_t,Et);else z(st.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,_t,0);g(C)&&m(_t),e.unbindTexture()}O.depthBuffer&&$(O)}function nt(O){let C=O.textures;for(let st=0,vt=C.length;st<vt;st++){let Z=C[st];if(g(Z)){let rt=R(O),St=n.get(Z).__webglTexture;e.bindTexture(rt,St),m(rt),e.unbindTexture()}}}let V=[],E=[];function Y(O){if(O.samples>0){if(ft(O)===!1){let C=O.textures,st=O.width,vt=O.height,Z=i.COLOR_BUFFER_BIT,rt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(O),_t=C.length>1;if(_t)for(let Et=0;Et<C.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Et=0;Et<C.length;Et++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Rt=n.get(C[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,st,vt,0,0,st,vt,Z,i.NEAREST),c===!0&&(V.length=0,E.length=0,V.push(i.COLOR_ATTACHMENT0+Et),O.depthBuffer&&O.resolveDepthBuffer===!1&&(V.push(rt),E.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Et=0;Et<C.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Rt=n.get(C[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Q(O){return Math.min(s.maxSamples,O.samples)}function ft(O){let C=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function wt(O){let C=o.render.frame;u.get(O)!==C&&(u.set(O,C),O.update())}function Nt(O,C){let st=O.colorSpace,vt=O.format,Z=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||st!==yi&&st!==Yi&&(We.getTransfer(st)===tn?(vt!==gi||Z!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),C}function Ft(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=L,this.setTexture3D=G,this.setTextureCube=A,this.rebindTextures=tt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=z,this.useMultisampledRTT=ft}function Ug(i,t){function e(n,s=Yi){let r,o=We.getTransfer(s);if(n===Oi)return i.UNSIGNED_BYTE;if(n===rh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.BYTE;if(n===Bu)return i.SHORT;if(n===fo)return i.UNSIGNED_SHORT;if(n===sh)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Zi)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===gi)return i.RGBA;if(n===Wu)return i.LUMINANCE;if(n===qu)return i.LUMINANCE_ALPHA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===Mo)return i.RED;if(n===ah)return i.RED_INTEGER;if(n===Xu)return i.RG;if(n===ch)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===ca||n===la||n===ha||n===ua)if(o===tn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Jc||n===$c||n===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qc||n===tl)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===gl||n===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fa)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yu||n===xl||n===yl||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kl=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_n=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(l,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;l.inputState.pinching&&d>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ai,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:Fg,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Ps{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,p=null,y=new zl,g=e.getContextAttributes(),m=null,R=null,M=[],_=[],S=new Ot,b=null,P=new Vn;P.viewport=new Je;let F=new Vn;F.viewport=new Je;let v=[P,F],x=new kl,T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let w=M[U];return w===void 0&&(w=new co,M[U]=w),w.getTargetRaySpace()},this.getControllerGrip=function(U){let w=M[U];return w===void 0&&(w=new co,M[U]=w),w.getGripSpace()},this.getHand=function(U){let w=M[U];return w===void 0&&(w=new co,M[U]=w),w.getHandSpace()};function I(U){let w=_.indexOf(U.inputSource);if(w===-1)return;let z=M[w];z!==void 0&&(z.update(U.inputSource,U.frame,l||o),z.dispatchEvent({type:U.type,data:U.inputSource}))}function k(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let U=0;U<M.length;U++){let w=_[U];w!==null&&(_[U]=null,M[U].disconnect(w))}T=null,N=null,y.reset(),t.setRenderTarget(m),h=null,d=null,f=null,s=null,R=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let w={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,w),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),R=new Rn(h.framebufferWidth,h.framebufferHeight,{format:gi,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let w=null,z=null,H=null;g.depth&&(H=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,w=g.stencil?zr:Ir,z=g.stencil?kr:Ji);let K={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(K),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new Rn(d.textureWidth,d.textureHeight,{format:gi,type:Oi,depthTexture:new tr(d.textureWidth,d.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,w),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function q(U){for(let w=0;w<U.removed.length;w++){let z=U.removed[w],H=_.indexOf(z);H>=0&&(_[H]=null,M[H].disconnect(z))}for(let w=0;w<U.added.length;w++){let z=U.added[w],H=_.indexOf(z);if(H===-1){for(let $=0;$<M.length;$++)if($>=_.length){_.push(z),H=$;break}else if(_[$]===null){_[$]=z,H=$;break}if(H===-1)break}let K=M[H];K&&K.connect(z)}}let L=new j,G=new j;function A(U,w,z){L.setFromMatrixPosition(w.matrixWorld),G.setFromMatrixPosition(z.matrixWorld);let H=L.distanceTo(G),K=w.projectionMatrix.elements,$=z.projectionMatrix.elements,tt=K[14]/(K[10]-1),mt=K[14]/(K[10]+1),nt=(K[9]+1)/K[5],V=(K[9]-1)/K[5],E=(K[8]-1)/K[0],Y=($[8]+1)/$[0],Q=tt*E,ft=tt*Y,wt=H/(-E+Y),Nt=wt*-E;if(w.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Nt),U.translateZ(wt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),K[10]===-1)U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Ft=tt+wt,O=mt+wt,C=Q-Nt,st=ft+(H-Nt),vt=nt*mt/O*Ft,Z=V*mt/O*Ft;U.projectionMatrix.makePerspective(C,st,vt,Z,Ft,O),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function B(U,w){w===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(w.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let w=U.near,z=U.far;y.texture!==null&&(y.depthNear>0&&(w=y.depthNear),y.depthFar>0&&(z=y.depthFar)),x.near=F.near=P.near=w,x.far=F.far=P.far=z,(T!==x.near||N!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,N=x.far),P.layers.mask=U.layers.mask|2,F.layers.mask=U.layers.mask|4,x.layers.mask=P.layers.mask|F.layers.mask;let H=U.parent,K=x.cameras;B(x,H);for(let $=0;$<K.length;$++)B(K[$],H);K.length===2?A(x,P,F):x.projectionMatrix.copy(P.projectionMatrix),W(U,x,H)};function W(U,w,z){z===null?U.matrix.copy(w.matrixWorld):(U.matrix.copy(z.matrixWorld),U.matrix.invert(),U.matrix.multiply(w.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=bl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(U){c=U,d!==null&&(d.fixedFoveation=U),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=U)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let X=null;function it(U,w){if(u=w.getViewerPose(l||o),p=w,u!==null){let z=u.views;h!==null&&(t.setRenderTargetFramebuffer(R,h.framebuffer),t.setRenderTarget(R));let H=!1;z.length!==x.cameras.length&&(x.cameras.length=0,H=!0);for(let $=0;$<z.length;$++){let tt=z[$],mt=null;if(h!==null)mt=h.getViewport(tt);else{let V=f.getViewSubImage(d,tt);mt=V.viewport,$===0&&(t.setRenderTargetTextures(R,V.colorTexture,d.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(R))}let nt=v[$];nt===void 0&&(nt=new Vn,nt.layers.enable($),nt.viewport=new Je,v[$]=nt),nt.matrix.fromArray(tt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(tt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(mt.x,mt.y,mt.width,mt.height),$===0&&(x.matrix.copy(nt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),H===!0&&x.cameras.push(nt)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let $=f.getDepthInformation(z[0]);$&&$.isValid&&$.texture&&y.init(t,$,s.renderState)}}for(let z=0;z<M.length;z++){let H=_[z],K=M[z];H!==null&&K!==void 0&&K.update(H,w,l||o)}X&&X(U,w),w.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:w}),p=null}let ht=new Qu;ht.setAnimationLoop(it),this.setAnimationLoop=function(U){X=U},this.dispose=function(){}}},Zs=new xi,zg=new de;function Og(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ju(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,R,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,R,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let R=t.get(m),M=R.envMap,_=R.envMapRotation;M&&(g.envMap.value=M,Zs.copy(_),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),g.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(Zs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,R,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*R,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,R){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let R=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,M){let _=M.program;n.uniformBlockBinding(R,_)}function l(R,M){let _=s[R.id];_===void 0&&(p(R),_=u(R),s[R.id]=_,R.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(R,S);let b=t.render.frame;r[R.id]!==b&&(d(R),r[R.id]=b)}function u(R){let M=f();R.__bindingPointIndex=M;let _=i.createBuffer(),S=R.__size,b=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function f(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let M=s[R.id],_=R.uniforms,S=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,P=_.length;b<P;b++){let F=Array.isArray(_[b])?_[b]:[_[b]];for(let v=0,x=F.length;v<x;v++){let T=F[v];if(h(T,b,v,S)===!0){let N=T.__offset,I=Array.isArray(T.value)?T.value:[T.value],k=0;for(let q=0;q<I.length;q++){let L=I[q],G=y(L);typeof L=="number"||typeof L=="boolean"?(T.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,N+k,T.__data)):L.isMatrix3?(T.__data[0]=L.elements[0],T.__data[1]=L.elements[1],T.__data[2]=L.elements[2],T.__data[3]=0,T.__data[4]=L.elements[3],T.__data[5]=L.elements[4],T.__data[6]=L.elements[5],T.__data[7]=0,T.__data[8]=L.elements[6],T.__data[9]=L.elements[7],T.__data[10]=L.elements[8],T.__data[11]=0):(L.toArray(T.__data,k),k+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(R,M,_,S){let b=R.value,P=M+"_"+_;if(S[P]===void 0)return typeof b=="number"||typeof b=="boolean"?S[P]=b:S[P]=b.clone(),!0;{let F=S[P];if(typeof b=="number"||typeof b=="boolean"){if(F!==b)return S[P]=b,!0}else if(F.equals(b)===!1)return F.copy(b),!0}return!1}function p(R){let M=R.uniforms,_=0,S=16;for(let P=0,F=M.length;P<F;P++){let v=Array.isArray(M[P])?M[P]:[M[P]];for(let x=0,T=v.length;x<T;x++){let N=v[x],I=Array.isArray(N.value)?N.value:[N.value];for(let k=0,q=I.length;k<q;k++){let L=I[k],G=y(L),A=_%S,B=A%G.boundary,W=A+B;_+=B,W!==0&&S-W<G.storage&&(_+=S-W),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=G.storage}}}let b=_%S;return b>0&&(_+=S-b),R.__size=_,R.__cache={},this}function y(R){let M={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(M.boundary=4,M.storage=4):R.isVector2?(M.boundary=8,M.storage=8):R.isVector3||R.isColor?(M.boundary=16,M.storage=12):R.isVector4?(M.boundary=16,M.storage=16):R.isMatrix3?(M.boundary=48,M.storage=48):R.isMatrix4?(M.boundary=64,M.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),M}function g(R){let M=R.target;M.removeEventListener("dispose",g);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ta=class{constructor(t={}){let{canvas:e=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,R=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Ki,this.toneMappingExposure=1;let _=this,S=!1,b=0,P=0,F=null,v=-1,x=null,T=new Je,N=new Je,I=null,k=new ge(0),q=0,L=e.width,G=e.height,A=1,B=null,W=null,X=new Je(0,0,L,G),it=new Je(0,0,L,G),ht=!1,U=new Sa,w=!1,z=!1,H=new de,K=new de,$=new j,tt=new Je,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function V(){return F===null?A:1}let E=n;function Y(D,ct){return e.getContext(D,ct)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),E===null){let ct="webgl2";if(E=Y(ct,D),E===null)throw Y(ct)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Q,ft,wt,Nt,Ft,O,C,st,vt,Z,rt,St,_t,Et,Rt,Mt,dt,lt,Dt,Ct,Zt,Ut,Qt,et;function Bt(){Q=new n1(E),Q.init(),Ut=new Ug(E,Q),ft=new Jm(E,Q,t,Ut),wt=new Ig(E,Q),ft.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Nt=new r1(E),Ft=new xg,O=new Dg(E,Q,wt,Ft,ft,Ut,Nt),C=new jm(_),st=new e1(_),vt=new f0(E),Qt=new Zm(E,vt),Z=new i1(E,vt,Nt,Qt),rt=new a1(E,Z,vt,Nt),Dt=new o1(E,ft,O),Mt=new $m(Ft),St=new vg(_,C,st,Q,ft,Qt,Mt),_t=new Og(_,Ft),Et=new _g,Rt=new Tg(Q),lt=new Ym(_,C,st,wt,rt,h,c),dt=new Cg(_,rt,ft),et=new Bg(E,Nt,ft,wt),Ct=new Km(E,Q,Nt),Zt=new s1(E,Q,Nt),Nt.programs=St.programs,_.capabilities=ft,_.extensions=Q,_.properties=Ft,_.renderLists=Et,_.shadowMap=dt,_.state=wt,_.info=Nt}Bt();let bt=new Ol(_,E);this.xr=bt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let D=Q.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Q.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(D){D!==void 0&&(A=D,this.setSize(L,G,!1))},this.getSize=function(D){return D.set(L,G)},this.setSize=function(D,ct,xt=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,G=ct,e.width=Math.floor(D*A),e.height=Math.floor(ct*A),xt===!0&&(e.style.width=D+"px",e.style.height=ct+"px"),this.setViewport(0,0,D,ct)},this.getDrawingBufferSize=function(D){return D.set(L*A,G*A).floor()},this.setDrawingBufferSize=function(D,ct,xt){L=D,G=ct,A=xt,e.width=Math.floor(D*xt),e.height=Math.floor(ct*xt),this.setViewport(0,0,D,ct)},this.getCurrentViewport=function(D){return D.copy(T)},this.getViewport=function(D){return D.copy(X)},this.setViewport=function(D,ct,xt,yt){D.isVector4?X.set(D.x,D.y,D.z,D.w):X.set(D,ct,xt,yt),wt.viewport(T.copy(X).multiplyScalar(A).round())},this.getScissor=function(D){return D.copy(it)},this.setScissor=function(D,ct,xt,yt){D.isVector4?it.set(D.x,D.y,D.z,D.w):it.set(D,ct,xt,yt),wt.scissor(N.copy(it).multiplyScalar(A).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(D){wt.setScissorTest(ht=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){W=D},this.getClearColor=function(D){return D.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(D=!0,ct=!0,xt=!0){let yt=0;if(D){let at=!1;if(F!==null){let zt=F.texture.format;at=zt===lh||zt===ch||zt===ah}if(at){let zt=F.texture.type,Jt=zt===Oi||zt===Ji||zt===fo||zt===kr||zt===rh||zt===oh,qt=lt.getClearColor(),ne=lt.getClearAlpha(),le=qt.r,ue=qt.g,se=qt.b;Jt?(p[0]=le,p[1]=ue,p[2]=se,p[3]=ne,E.clearBufferuiv(E.COLOR,0,p)):(y[0]=le,y[1]=ue,y[2]=se,y[3]=ne,E.clearBufferiv(E.COLOR,0,y))}else yt|=E.COLOR_BUFFER_BIT}ct&&(yt|=E.DEPTH_BUFFER_BIT),xt&&(yt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(yt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Et.dispose(),Rt.dispose(),Ft.dispose(),C.dispose(),st.dispose(),rt.dispose(),Qt.dispose(),et.dispose(),St.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Xe),bt.removeEventListener("sessionend",Zn),on.stop()};function ut(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let D=Nt.autoReset,ct=dt.enabled,xt=dt.autoUpdate,yt=dt.needsUpdate,at=dt.type;Bt(),Nt.autoReset=D,dt.enabled=ct,dt.autoUpdate=xt,dt.needsUpdate=yt,dt.type=at}function Pt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Xt(D){let ct=D.target;ct.removeEventListener("dispose",Xt),fe(ct)}function fe(D){_e(D),Ft.remove(D)}function _e(D){let ct=Ft.get(D).programs;ct!==void 0&&(ct.forEach(function(xt){St.releaseProgram(xt)}),D.isShaderMaterial&&St.releaseShaderCache(D))}this.renderBufferDirect=function(D,ct,xt,yt,at,zt){ct===null&&(ct=mt);let Jt=at.isMesh&&at.matrixWorld.determinant()<0,qt=En(D,ct,xt,yt,at);wt.setMaterial(yt,Jt);let ne=xt.index,le=1;if(yt.wireframe===!0){if(ne=Z.getWireframeAttribute(xt),ne===void 0)return;le=2}let ue=xt.drawRange,se=xt.attributes.position,Te=ue.start*le,J=(ue.start+ue.count)*le;zt!==null&&(Te=Math.max(Te,zt.start*le),J=Math.min(J,(zt.start+zt.count)*le)),ne!==null?(Te=Math.max(Te,0),J=Math.min(J,ne.count)):se!=null&&(Te=Math.max(Te,0),J=Math.min(J,se.count));let pt=J-Te;if(pt<0||pt===1/0)return;Qt.setup(at,yt,qt,xt,ne);let At,It=Ct;if(ne!==null&&(At=vt.get(ne),It=Zt,It.setIndex(At)),at.isMesh)yt.wireframe===!0?(wt.setLineWidth(yt.wireframeLinewidth*V()),It.setMode(E.LINES)):It.setMode(E.TRIANGLES);else if(at.isLine){let Lt=yt.linewidth;Lt===void 0&&(Lt=1),wt.setLineWidth(Lt*V()),at.isLineSegments?It.setMode(E.LINES):at.isLineLoop?It.setMode(E.LINE_LOOP):It.setMode(E.LINE_STRIP)}else at.isPoints?It.setMode(E.POINTS):at.isSprite&&It.setMode(E.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)It.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))It.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Lt=at._multiDrawStarts,te=at._multiDrawCounts,Wt=at._multiDrawCount,oe=ne?vt.get(ne).bytesPerElement:1,xe=Ft.get(yt).currentProgram.getUniforms();for(let pe=0;pe<Wt;pe++)xe.setValue(E,"_gl_DrawID",pe),It.render(Lt[pe]/oe,te[pe])}else if(at.isInstancedMesh)It.renderInstances(Te,pt,at.count);else if(xt.isInstancedBufferGeometry){let Lt=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,te=Math.min(xt.instanceCount,Lt);It.renderInstances(Te,pt,te)}else It.render(Te,pt)};function ae(D,ct,xt){D.transparent===!0&&D.side===Gn&&D.forceSinglePass===!1?(D.side=$n,D.needsUpdate=!0,Ge(D,ct,xt),D.side=Rs,D.needsUpdate=!0,Ge(D,ct,xt),D.side=Gn):Ge(D,ct,xt)}this.compile=function(D,ct,xt=null){xt===null&&(xt=D),m=Rt.get(xt),m.init(ct),M.push(m),xt.traverseVisible(function(at){at.isLight&&at.layers.test(ct.layers)&&(m.pushLight(at),at.castShadow&&m.pushShadow(at))}),D!==xt&&D.traverseVisible(function(at){at.isLight&&at.layers.test(ct.layers)&&(m.pushLight(at),at.castShadow&&m.pushShadow(at))}),m.setupLights();let yt=new Set;return D.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let zt=at.material;if(zt)if(Array.isArray(zt))for(let Jt=0;Jt<zt.length;Jt++){let qt=zt[Jt];ae(qt,xt,at),yt.add(qt)}else ae(zt,xt,at),yt.add(zt)}),M.pop(),m=null,yt},this.compileAsync=function(D,ct,xt=null){let yt=this.compile(D,ct,xt);return new Promise(at=>{function zt(){if(yt.forEach(function(Jt){Ft.get(Jt).currentProgram.isReady()&&yt.delete(Jt)}),yt.size===0){at(D);return}setTimeout(zt,10)}Q.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let De=null;function ie(D){De&&De(D)}function Xe(){on.stop()}function Zn(){on.start()}let on=new Qu;on.setAnimationLoop(ie),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(D){De=D,bt.setAnimationLoop(D),D===null?on.stop():on.start()},bt.addEventListener("sessionstart",Xe),bt.addEventListener("sessionend",Zn),this.render=function(D,ct){if(ct!==void 0&&ct.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ct.parent===null&&ct.matrixWorldAutoUpdate===!0&&ct.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(ct),ct=bt.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,ct,F),m=Rt.get(D,M.length),m.init(ct),M.push(m),K.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),U.setFromProjectionMatrix(K),z=this.localClippingEnabled,w=Mt.init(this.clippingPlanes,z),g=Et.get(D,R.length),g.init(),R.push(g),bt.enabled===!0&&bt.isPresenting===!0){let zt=_.xr.getDepthSensingMesh();zt!==null&&an(zt,ct,-1/0,_.sortObjects)}an(D,ct,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(B,W),nt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,nt&&lt.addToRenderList(g,D),this.info.render.frame++,w===!0&&Mt.beginShadows();let xt=m.state.shadowsArray;dt.render(xt,D,ct),w===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let yt=g.opaque,at=g.transmissive;if(m.setupLights(),ct.isArrayCamera){let zt=ct.cameras;if(at.length>0)for(let Jt=0,qt=zt.length;Jt<qt;Jt++){let ne=zt[Jt];Be(yt,at,D,ne)}nt&&lt.render(D);for(let Jt=0,qt=zt.length;Jt<qt;Jt++){let ne=zt[Jt];wn(g,D,ne,ne.viewport)}}else at.length>0&&Be(yt,at,D,ct),nt&&lt.render(D),wn(g,D,ct);F!==null&&(O.updateMultisampleRenderTarget(F),O.updateRenderTargetMipmap(F)),D.isScene===!0&&D.onAfterRender(_,D,ct),Qt.resetDefaultState(),v=-1,x=null,M.pop(),M.length>0?(m=M[M.length-1],w===!0&&Mt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function an(D,ct,xt,yt){if(D.visible===!1)return;if(D.layers.test(ct.layers)){if(D.isGroup)xt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ct);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||U.intersectsSprite(D)){yt&&tt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(K);let Jt=rt.update(D),qt=D.material;qt.visible&&g.push(D,Jt,qt,xt,tt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||U.intersectsObject(D))){let Jt=rt.update(D),qt=D.material;if(yt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),tt.copy(D.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),tt.copy(Jt.boundingSphere.center)),tt.applyMatrix4(D.matrixWorld).applyMatrix4(K)),Array.isArray(qt)){let ne=Jt.groups;for(let le=0,ue=ne.length;le<ue;le++){let se=ne[le],Te=qt[se.materialIndex];Te&&Te.visible&&g.push(D,Jt,Te,xt,tt.z,se)}}else qt.visible&&g.push(D,Jt,qt,xt,tt.z,null)}}let zt=D.children;for(let Jt=0,qt=zt.length;Jt<qt;Jt++)an(zt[Jt],ct,xt,yt)}function wn(D,ct,xt,yt){let at=D.opaque,zt=D.transmissive,Jt=D.transparent;m.setupLightsView(xt),w===!0&&Mt.setGlobalState(_.clippingPlanes,xt),yt&&wt.viewport(T.copy(yt)),at.length>0&&nn(at,ct,xt),zt.length>0&&nn(zt,ct,xt),Jt.length>0&&nn(Jt,ct,xt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Be(D,ct,xt,yt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[yt.id]===void 0&&(m.state.transmissionRenderTarget[yt.id]=new Rn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Gi:Oi,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let zt=m.state.transmissionRenderTarget[yt.id],Jt=yt.viewport||T;zt.setSize(Jt.z,Jt.w);let qt=_.getRenderTarget();_.setRenderTarget(zt),_.getClearColor(k),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),nt&&lt.render(xt);let ne=_.toneMapping;_.toneMapping=Ki;let le=yt.viewport;if(yt.viewport!==void 0&&(yt.viewport=void 0),m.setupLightsView(yt),w===!0&&Mt.setGlobalState(_.clippingPlanes,yt),nn(D,xt,yt),O.updateMultisampleRenderTarget(zt),O.updateRenderTargetMipmap(zt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let se=0,Te=ct.length;se<Te;se++){let J=ct[se],pt=J.object,At=J.geometry,It=J.material,Lt=J.group;if(It.side===Gn&&pt.layers.test(yt.layers)){let te=It.side;It.side=$n,It.needsUpdate=!0,sn(pt,xt,yt,At,It,Lt),It.side=te,It.needsUpdate=!0,ue=!0}}ue===!0&&(O.updateMultisampleRenderTarget(zt),O.updateRenderTargetMipmap(zt))}_.setRenderTarget(qt),_.setClearColor(k,q),le!==void 0&&(yt.viewport=le),_.toneMapping=ne}function nn(D,ct,xt){let yt=ct.isScene===!0?ct.overrideMaterial:null;for(let at=0,zt=D.length;at<zt;at++){let Jt=D[at],qt=Jt.object,ne=Jt.geometry,le=yt===null?Jt.material:yt,ue=Jt.group;qt.layers.test(xt.layers)&&sn(qt,ct,xt,ne,le,ue)}}function sn(D,ct,xt,yt,at,zt){D.onBeforeRender(_,ct,xt,yt,at,zt),D.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),at.onBeforeRender(_,ct,xt,yt,D,zt),at.transparent===!0&&at.side===Gn&&at.forceSinglePass===!1?(at.side=$n,at.needsUpdate=!0,_.renderBufferDirect(xt,ct,yt,at,D,zt),at.side=Rs,at.needsUpdate=!0,_.renderBufferDirect(xt,ct,yt,at,D,zt),at.side=Gn):_.renderBufferDirect(xt,ct,yt,at,D,zt),D.onAfterRender(_,ct,xt,yt,at,zt)}function Ge(D,ct,xt){ct.isScene!==!0&&(ct=mt);let yt=Ft.get(D),at=m.state.lights,zt=m.state.shadowsArray,Jt=at.state.version,qt=St.getParameters(D,at.state,zt,ct,xt),ne=St.getProgramCacheKey(qt),le=yt.programs;yt.environment=D.isMeshStandardMaterial?ct.environment:null,yt.fog=ct.fog,yt.envMap=(D.isMeshStandardMaterial?st:C).get(D.envMap||yt.environment),yt.envMapRotation=yt.environment!==null&&D.envMap===null?ct.environmentRotation:D.envMapRotation,le===void 0&&(D.addEventListener("dispose",Xt),le=new Map,yt.programs=le);let ue=le.get(ne);if(ue!==void 0){if(yt.currentProgram===ue&&yt.lightsStateVersion===Jt)return gn(D,qt),ue}else qt.uniforms=St.getUniforms(D),D.onBeforeCompile(qt,_),ue=St.acquireProgram(qt,ne),le.set(ne,ue),yt.uniforms=qt.uniforms;let se=yt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(se.clippingPlanes=Mt.uniform),gn(D,qt),yt.needsLights=Ue(D),yt.lightsStateVersion=Jt,yt.needsLights&&(se.ambientLightColor.value=at.state.ambient,se.lightProbe.value=at.state.probe,se.directionalLights.value=at.state.directional,se.directionalLightShadows.value=at.state.directionalShadow,se.spotLights.value=at.state.spot,se.spotLightShadows.value=at.state.spotShadow,se.rectAreaLights.value=at.state.rectArea,se.ltc_1.value=at.state.rectAreaLTC1,se.ltc_2.value=at.state.rectAreaLTC2,se.pointLights.value=at.state.point,se.pointLightShadows.value=at.state.pointShadow,se.hemisphereLights.value=at.state.hemi,se.directionalShadowMap.value=at.state.directionalShadowMap,se.directionalShadowMatrix.value=at.state.directionalShadowMatrix,se.spotShadowMap.value=at.state.spotShadowMap,se.spotLightMatrix.value=at.state.spotLightMatrix,se.spotLightMap.value=at.state.spotLightMap,se.pointShadowMap.value=at.state.pointShadowMap,se.pointShadowMatrix.value=at.state.pointShadowMatrix),yt.currentProgram=ue,yt.uniformsList=null,ue}function Sn(D){if(D.uniformsList===null){let ct=D.currentProgram.getUniforms();D.uniformsList=Dr.seqWithValue(ct.seq,D.uniforms)}return D.uniformsList}function gn(D,ct){let xt=Ft.get(D);xt.outputColorSpace=ct.outputColorSpace,xt.batching=ct.batching,xt.batchingColor=ct.batchingColor,xt.instancing=ct.instancing,xt.instancingColor=ct.instancingColor,xt.instancingMorph=ct.instancingMorph,xt.skinning=ct.skinning,xt.morphTargets=ct.morphTargets,xt.morphNormals=ct.morphNormals,xt.morphColors=ct.morphColors,xt.morphTargetsCount=ct.morphTargetsCount,xt.numClippingPlanes=ct.numClippingPlanes,xt.numIntersection=ct.numClipIntersection,xt.vertexAlphas=ct.vertexAlphas,xt.vertexTangents=ct.vertexTangents,xt.toneMapping=ct.toneMapping}function En(D,ct,xt,yt,at){ct.isScene!==!0&&(ct=mt),O.resetTextureUnits();let zt=ct.fog,Jt=yt.isMeshStandardMaterial?ct.environment:null,qt=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:yi,ne=(yt.isMeshStandardMaterial?st:C).get(yt.envMap||Jt),le=yt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,ue=!!xt.attributes.tangent&&(!!yt.normalMap||yt.anisotropy>0),se=!!xt.morphAttributes.position,Te=!!xt.morphAttributes.normal,J=!!xt.morphAttributes.color,pt=Ki;yt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(pt=_.toneMapping);let At=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,It=At!==void 0?At.length:0,Lt=Ft.get(yt),te=m.state.lights;if(w===!0&&(z===!0||D!==x)){let Ce=D===x&&yt.id===v;Mt.setState(yt,D,Ce)}let Wt=!1;yt.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==te.state.version||Lt.outputColorSpace!==qt||at.isBatchedMesh&&Lt.batching===!1||!at.isBatchedMesh&&Lt.batching===!0||at.isBatchedMesh&&Lt.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&Lt.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&Lt.instancing===!1||!at.isInstancedMesh&&Lt.instancing===!0||at.isSkinnedMesh&&Lt.skinning===!1||!at.isSkinnedMesh&&Lt.skinning===!0||at.isInstancedMesh&&Lt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Lt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Lt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Lt.instancingMorph===!1&&at.morphTexture!==null||Lt.envMap!==ne||yt.fog===!0&&Lt.fog!==zt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Mt.numPlanes||Lt.numIntersection!==Mt.numIntersection)||Lt.vertexAlphas!==le||Lt.vertexTangents!==ue||Lt.morphTargets!==se||Lt.morphNormals!==Te||Lt.morphColors!==J||Lt.toneMapping!==pt||Lt.morphTargetsCount!==It)&&(Wt=!0):(Wt=!0,Lt.__version=yt.version);let oe=Lt.currentProgram;Wt===!0&&(oe=Ge(yt,ct,at));let xe=!1,pe=!1,Ne=!1,re=oe.getUniforms(),he=Lt.uniforms;if(wt.useProgram(oe.program)&&(xe=!0,pe=!0,Ne=!0),yt.id!==v&&(v=yt.id,pe=!0),xe||x!==D){wt.buffers.depth.getReversed()?(H.copy(D.projectionMatrix),Gd(H),Wd(H),re.setValue(E,"projectionMatrix",H)):re.setValue(E,"projectionMatrix",D.projectionMatrix),re.setValue(E,"viewMatrix",D.matrixWorldInverse);let Ht=re.map.cameraPosition;Ht!==void 0&&Ht.setValue(E,$.setFromMatrixPosition(D.matrixWorld)),ft.logarithmicDepthBuffer&&re.setValue(E,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(yt.isMeshPhongMaterial||yt.isMeshToonMaterial||yt.isMeshLambertMaterial||yt.isMeshBasicMaterial||yt.isMeshStandardMaterial||yt.isShaderMaterial)&&re.setValue(E,"isOrthographic",D.isOrthographicCamera===!0),x!==D&&(x=D,pe=!0,Ne=!0)}if(at.isSkinnedMesh){re.setOptional(E,at,"bindMatrix"),re.setOptional(E,at,"bindMatrixInverse");let Ce=at.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),re.setValue(E,"boneTexture",Ce.boneTexture,O))}at.isBatchedMesh&&(re.setOptional(E,at,"batchingTexture"),re.setValue(E,"batchingTexture",at._matricesTexture,O),re.setOptional(E,at,"batchingIdTexture"),re.setValue(E,"batchingIdTexture",at._indirectTexture,O),re.setOptional(E,at,"batchingColorTexture"),at._colorsTexture!==null&&re.setValue(E,"batchingColorTexture",at._colorsTexture,O));let ve=xt.morphAttributes;if((ve.position!==void 0||ve.normal!==void 0||ve.color!==void 0)&&Dt.update(at,xt,oe),(pe||Lt.receiveShadow!==at.receiveShadow)&&(Lt.receiveShadow=at.receiveShadow,re.setValue(E,"receiveShadow",at.receiveShadow)),yt.isMeshGouraudMaterial&&yt.envMap!==null&&(he.envMap.value=ne,he.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1),yt.isMeshStandardMaterial&&yt.envMap===null&&ct.environment!==null&&(he.envMapIntensity.value=ct.environmentIntensity),pe&&(re.setValue(E,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&ce(he,Ne),zt&&yt.fog===!0&&_t.refreshFogUniforms(he,zt),_t.refreshMaterialUniforms(he,yt,A,G,m.state.transmissionRenderTarget[D.id]),Dr.upload(E,Sn(Lt),he,O)),yt.isShaderMaterial&&yt.uniformsNeedUpdate===!0&&(Dr.upload(E,Sn(Lt),he,O),yt.uniformsNeedUpdate=!1),yt.isSpriteMaterial&&re.setValue(E,"center",at.center),re.setValue(E,"modelViewMatrix",at.modelViewMatrix),re.setValue(E,"normalMatrix",at.normalMatrix),re.setValue(E,"modelMatrix",at.matrixWorld),yt.isShaderMaterial||yt.isRawShaderMaterial){let Ce=yt.uniformsGroups;for(let Ht=0,Vt=Ce.length;Ht<Vt;Ht++){let Yt=Ce[Ht];et.update(Yt,oe),et.bind(Yt,oe)}}return oe}function ce(D,ct){D.ambientLightColor.needsUpdate=ct,D.lightProbe.needsUpdate=ct,D.directionalLights.needsUpdate=ct,D.directionalLightShadows.needsUpdate=ct,D.pointLights.needsUpdate=ct,D.pointLightShadows.needsUpdate=ct,D.spotLights.needsUpdate=ct,D.spotLightShadows.needsUpdate=ct,D.rectAreaLights.needsUpdate=ct,D.hemisphereLights.needsUpdate=ct}function Ue(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(D,ct,xt){Ft.get(D.texture).__webglTexture=ct,Ft.get(D.depthTexture).__webglTexture=xt;let yt=Ft.get(D);yt.__hasExternalTextures=!0,yt.__autoAllocateDepthBuffer=xt===void 0,yt.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),yt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,ct){let xt=Ft.get(D);xt.__webglFramebuffer=ct,xt.__useDefaultFramebuffer=ct===void 0},this.setRenderTarget=function(D,ct=0,xt=0){F=D,b=ct,P=xt;let yt=!0,at=null,zt=!1,Jt=!1;if(D){let ne=Ft.get(D);if(ne.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(E.FRAMEBUFFER,null),yt=!1;else if(ne.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(ne.__hasExternalTextures)O.rebindTextures(D,Ft.get(D.texture).__webglTexture,Ft.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let se=D.depthTexture;if(ne.__boundDepthTexture!==se){if(se!==null&&Ft.has(se)&&(D.width!==se.image.width||D.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}let le=D.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Jt=!0);let ue=Ft.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ue[ct])?at=ue[ct][xt]:at=ue[ct],zt=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?at=Ft.get(D).__webglMultisampledFramebuffer:Array.isArray(ue)?at=ue[xt]:at=ue,T.copy(D.viewport),N.copy(D.scissor),I=D.scissorTest}else T.copy(X).multiplyScalar(A).floor(),N.copy(it).multiplyScalar(A).floor(),I=ht;if(wt.bindFramebuffer(E.FRAMEBUFFER,at)&&yt&&wt.drawBuffers(D,at),wt.viewport(T),wt.scissor(N),wt.setScissorTest(I),zt){let ne=Ft.get(D.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ne.__webglTexture,xt)}else if(Jt){let ne=Ft.get(D.texture),le=ct||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,ne.__webglTexture,xt||0,le)}v=-1},this.readRenderTargetPixels=function(D,ct,xt,yt,at,zt,Jt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Ft.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Jt!==void 0&&(qt=qt[Jt]),qt){wt.bindFramebuffer(E.FRAMEBUFFER,qt);try{let ne=D.texture,le=ne.format,ue=ne.type;if(!ft.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ct>=0&&ct<=D.width-yt&&xt>=0&&xt<=D.height-at&&E.readPixels(ct,xt,yt,at,Ut.convert(le),Ut.convert(ue),zt)}finally{let ne=F!==null?Ft.get(F).__webglFramebuffer:null;wt.bindFramebuffer(E.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(D,ct,xt,yt,at,zt,Jt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Ft.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Jt!==void 0&&(qt=qt[Jt]),qt){let ne=D.texture,le=ne.format,ue=ne.type;if(!ft.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ct>=0&&ct<=D.width-yt&&xt>=0&&xt<=D.height-at){wt.bindFramebuffer(E.FRAMEBUFFER,qt);let se=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,se),E.bufferData(E.PIXEL_PACK_BUFFER,zt.byteLength,E.STREAM_READ),E.readPixels(ct,xt,yt,at,Ut.convert(le),Ut.convert(ue),0);let Te=F!==null?Ft.get(F).__webglFramebuffer:null;wt.bindFramebuffer(E.FRAMEBUFFER,Te);let J=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Vd(E,J,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,se),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,zt),E.deleteBuffer(se),E.deleteSync(J),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ct=null,xt=0){D.isTexture!==!0&&(oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ct=arguments[0]||null,D=arguments[1]);let yt=Math.pow(2,-xt),at=Math.floor(D.image.width*yt),zt=Math.floor(D.image.height*yt),Jt=ct!==null?ct.x:0,qt=ct!==null?ct.y:0;O.setTexture2D(D,0),E.copyTexSubImage2D(E.TEXTURE_2D,xt,0,0,Jt,qt,at,zt),wt.unbindTexture()},this.copyTextureToTexture=function(D,ct,xt=null,yt=null,at=0){D.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture function signature has changed."),yt=arguments[0]||null,D=arguments[1],ct=arguments[2],at=arguments[3]||0,xt=null);let zt,Jt,qt,ne,le,ue,se,Te,J,pt=D.isCompressedTexture?D.mipmaps[at]:D.image;xt!==null?(zt=xt.max.x-xt.min.x,Jt=xt.max.y-xt.min.y,qt=xt.isBox3?xt.max.z-xt.min.z:1,ne=xt.min.x,le=xt.min.y,ue=xt.isBox3?xt.min.z:0):(zt=pt.width,Jt=pt.height,qt=pt.depth||1,ne=0,le=0,ue=0),yt!==null?(se=yt.x,Te=yt.y,J=yt.z):(se=0,Te=0,J=0);let At=Ut.convert(ct.format),It=Ut.convert(ct.type),Lt;ct.isData3DTexture?(O.setTexture3D(ct,0),Lt=E.TEXTURE_3D):ct.isDataArrayTexture||ct.isCompressedArrayTexture?(O.setTexture2DArray(ct,0),Lt=E.TEXTURE_2D_ARRAY):(O.setTexture2D(ct,0),Lt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,ct.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ct.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,ct.unpackAlignment);let te=E.getParameter(E.UNPACK_ROW_LENGTH),Wt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),oe=E.getParameter(E.UNPACK_SKIP_PIXELS),xe=E.getParameter(E.UNPACK_SKIP_ROWS),pe=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,pt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,pt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ne),E.pixelStorei(E.UNPACK_SKIP_ROWS,le),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ue);let Ne=D.isDataArrayTexture||D.isData3DTexture,re=ct.isDataArrayTexture||ct.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let he=Ft.get(D),ve=Ft.get(ct),Ce=Ft.get(he.__renderTarget),Ht=Ft.get(ve.__renderTarget);wt.bindFramebuffer(E.READ_FRAMEBUFFER,Ce.__webglFramebuffer),wt.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Vt=0;Vt<qt;Vt++)Ne&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ft.get(D).__webglTexture,at,ue+Vt),D.isDepthTexture?(re&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ft.get(ct).__webglTexture,at,J+Vt),E.blitFramebuffer(ne,le,zt,Jt,se,Te,zt,Jt,E.DEPTH_BUFFER_BIT,E.NEAREST)):re?E.copyTexSubImage3D(Lt,at,se,Te,J+Vt,ne,le,zt,Jt):E.copyTexSubImage2D(Lt,at,se,Te,J+Vt,ne,le,zt,Jt);wt.bindFramebuffer(E.READ_FRAMEBUFFER,null),wt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else re?D.isDataTexture||D.isData3DTexture?E.texSubImage3D(Lt,at,se,Te,J,zt,Jt,qt,At,It,pt.data):ct.isCompressedArrayTexture?E.compressedTexSubImage3D(Lt,at,se,Te,J,zt,Jt,qt,At,pt.data):E.texSubImage3D(Lt,at,se,Te,J,zt,Jt,qt,At,It,pt):D.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,at,se,Te,zt,Jt,At,It,pt.data):D.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,at,se,Te,pt.width,pt.height,At,pt.data):E.texSubImage2D(E.TEXTURE_2D,at,se,Te,zt,Jt,At,It,pt);E.pixelStorei(E.UNPACK_ROW_LENGTH,te),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Wt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,oe),E.pixelStorei(E.UNPACK_SKIP_ROWS,xe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,pe),at===0&&ct.generateMipmaps&&E.generateMipmap(Lt),wt.unbindTexture()},this.copyTextureToTexture3D=function(D,ct,xt=null,yt=null,at=0){return D.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),xt=arguments[0]||null,yt=arguments[1]||null,D=arguments[2],ct=arguments[3],at=arguments[4]||0),oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ct,xt,yt,at)},this.initRenderTarget=function(D){Ft.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),wt.unbindTexture()},this.resetState=function(){b=0,P=0,F=null,wt.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=We._getDrawingBufferColorSpace(t),e.unpackColorSpace=We._getUnpackColorSpace()}};var ji=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var er=class extends ai{constructor(t=null,e=1,n=1,s,r,o,a,c,l=vi,u=vi,f,d){super(null,o,a,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class extends Wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new de,Pu=new de,ia=[],Iu=new ps,Hg=new de,so=new je,ro=new Qs,ms=class extends je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Iu.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),ro.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),t.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Pu.multiplyMatrices(n,Ar),so.matrixWorld=Pu,so.raycast(t,ia);for(let o=0,a=ia.length;o<a;o++){let c=ia[o];c.instanceId=r,c.object=this,e.push(c)}ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new er(new Float32Array(s*this.count),s,this.count,Mo,Zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var nr=class extends ai{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ot:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new j,s=[],r=[],o=[],a=new j,c=new de;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new j)}r[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Hn(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Hn(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},mo=class extends Pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var sa=new j,Nc=new uh,Fc=new uh,kc=new uh,go=class extends Pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new j){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(sa.subVectors(s[0],s[1]).add(s[0]),l=sa);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),h),y=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Nc.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,p,y,g),Fc.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,p,y,g),kc.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,p,y,g)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Fc.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),kc.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(Nc.calc(c),Fc.calc(c),kc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Vg(i,t){let e=1-i;return e*e*t}function Gg(i,t){return 2*(1-i)*i*t}function Wg(i,t){return i*i*t}function lo(i,t,e,n){return Vg(i,t)+Gg(i,e)+Wg(i,n)}function qg(i,t){let e=1-i;return e*e*e*t}function Xg(i,t){let e=1-i;return 3*e*e*i*t}function Yg(i,t){return 3*(1-i)*i*i*t}function Zg(i,t){return i*i*i*t}function ho(i,t,e,n,s){return qg(i,t)+Xg(i,e)+Yg(i,n)+Zg(i,s)}var Aa=class extends Pi{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(t,s.x,r.x,o.x,a.x),ho(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends Pi{constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(t,s.x,r.x,o.x,a.x),ho(t,s.y,r.y,o.y,a.y),ho(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends Pi{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends Pi{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Pi{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(lo(t,s.x,r.x,o.x),lo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Pi{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(lo(t,s.x,r.x,o.x),lo(t,s.y,r.y,o.y),lo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Lu(a,c.x,l.x,u.x,f.x),Lu(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},La=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:go,CubicBezierCurve:Aa,CubicBezierCurve3:Hl,EllipseCurve:mo,LineCurve:Ra,LineCurve3:Vl,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Pa,SplineCurve:Ia}),Gl=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new La[s.type]().fromJSON(s))}return this}},Da=class extends Gl{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ra(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ca(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Aa(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new mo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Hr=class i extends Dn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new j,u=new Ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=n+f/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gs=class i extends Dn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],p=0,y=[],g=n/2,m=0;R(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Fe(f,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(h,2));function R(){let _=new j,S=new j,b=0,P=(e-t)/n;for(let F=0;F<=r;F++){let v=[],x=F/r,T=x*(e-t)+t;for(let N=0;N<=s;N++){let I=N/s,k=I*c+a,q=Math.sin(k),L=Math.cos(k);S.x=T*q,S.y=-x*n+g,S.z=T*L,f.push(S.x,S.y,S.z),_.set(q,P,L).normalize(),d.push(_.x,_.y,_.z),h.push(I,1-x),v.push(p++)}y.push(v)}for(let F=0;F<s;F++)for(let v=0;v<r;v++){let x=y[v][F],T=y[v+1][F],N=y[v+1][F+1],I=y[v][F+1];(t>0||v!==0)&&(u.push(x,T,I),b+=3),(e>0||v!==r-1)&&(u.push(T,N,I),b+=3)}l.addGroup(m,b,0),m+=b}function M(_){let S=p,b=new Ot,P=new j,F=0,v=_===!0?t:e,x=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*x,0),d.push(0,x,0),h.push(.5,.5),p++;let T=p;for(let N=0;N<=s;N++){let k=N/s*c+a,q=Math.cos(k),L=Math.sin(k);P.x=v*L,P.y=g*x,P.z=v*q,f.push(P.x,P.y,P.z),d.push(0,x,0),b.x=q*.5+.5,b.y=L*.5*x+.5,h.push(b.x,b.y),p++}for(let N=0;N<s;N++){let I=S+N,k=T+N;_===!0?u.push(k,k+1,I):u.push(k+1,k,I),F+=3}l.addGroup(m,F,_===!0?1:2),m+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vs=class extends Da{constructor(t){super(t),this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Da().fromJSON(s))}return this}},Kg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,d,h;if(n&&(r=tv(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let p=e;p<s;p+=e)f=i[p],d=i[p+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>u&&(u=d);h=Math.max(l-a,u-c),h=h!==0?32767/h:0}return vo(r,o,e,a,c,h,0),o}};function rf(i,t,e,n,s){let r,o;if(s===uv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Du(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Du(r,i[r],i[r+1],o);return o&&Ha(o,o.next)&&(yo(o),o=o.next),o}function ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ha(e,e.next)||vn(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?$g(i,n,s,r):Jg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),yo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jg(ir(i),t,e),vo(i,t,e,n,s,r,2)):o===2&&Qg(i,t,e,n,s,r):vo(ir(i),t,e,n,s,r,1);break}}}function Jg(i){let t=i.prev,e=i,n=i.next;if(vn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&Cr(s,a,r,c,o,l,p.x,p.y)&&vn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $g(i,t,e,n){let s=i.prev,r=i,o=i.next;if(vn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,d=o.y,h=a<c?a<l?a:l:c<l?c:l,p=u<f?u<d?u:d:f<d?f:d,y=a>c?a>l?a:l:c>l?c:l,g=u>f?u>d?u:d:f>d?f:d,m=Wl(h,p,t,e,n),R=Wl(y,g,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=R;){if(M.x>=h&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Cr(a,u,c,f,l,d,M.x,M.y)&&vn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=h&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Cr(a,u,c,f,l,d,_.x,_.y)&&vn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=h&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Cr(a,u,c,f,l,d,M.x,M.y)&&vn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=R;){if(_.x>=h&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Cr(a,u,c,f,l,d,_.x,_.y)&&vn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ha(s,r)&&of(s,n,n.next,r)&&xo(s,r)&&xo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),yo(n),yo(n.next),n=i=r),n=n.next}while(n!==i);return ir(n)}function Qg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cv(o,a)){let c=af(o,a);o=ir(o,o.next),c=ir(c,c.next),vo(o,t,e,n,s,r,0),vo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tv(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=rf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(av(l));for(s.sort(ev),r=0;r<s.length;r++)e=nv(s[r],e);return e}function ev(i,t){return i.x-t.x}function nv(i,t){let e=iv(i,t);if(!e)return t;let n=af(e,i);return ir(n,n.next),ir(e,e.next)}function iv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Cr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),xo(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&sv(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function sv(i,t){return vn(i.prev,i,t.prev)<0&&vn(t.next,i,i.next)<0}function rv(i,t,e,n){let s=i;do s.z===0&&(s.z=Wl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ov(s)}function ov(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Wl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function av(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function cv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lv(i,t)&&(xo(i,t)&&xo(t,i)&&hv(i,t)&&(vn(i.prev,i,t.prev)||vn(i,t.prev,t))||Ha(i,t)&&vn(i.prev,i,i.next)>0&&vn(t.prev,t,t.next)>0)}function vn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ha(i,t){return i.x===t.x&&i.y===t.y}function of(i,t,e,n){let s=oa(vn(i,t,e)),r=oa(vn(i,t,n)),o=oa(vn(e,n,i)),a=oa(vn(e,n,t));return!!(s!==r&&o!==a||s===0&&ra(i,e,t)||r===0&&ra(i,n,t)||o===0&&ra(e,i,n)||a===0&&ra(e,t,n))}function ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oa(i){return i>0?1:i<0?-1:0}function lv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xo(i,t){return vn(i.prev,i,i.next)<0?vn(i,t,i.next)>=0&&vn(i,i.prev,t)>=0:vn(i,t,i.prev)<0||vn(i,i.next,t)<0}function hv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function af(i,t){let e=new ql(i.i,i.x,i.y),n=new ql(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Du(i,t,e,n){let s=new ql(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ql(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function uv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uu(t),Nu(n,t);let o=t.length;e.forEach(Uu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Nu(n,e[c]);let a=Kg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vr=class i extends Dn{constructor(t=new vs([new Ot(.5,.5),new Ot(-.5,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:fv,M,_=!1,S,b,P,F;m&&(M=m.getSpacedPoints(u),_=!0,d=!1,S=m.computeFrenetFrames(u,!1),b=new j,P=new j,F=new j),d||(g=0,h=0,p=0,y=0);let v=a.extractPoints(l),x=v.shape,T=v.holes;if(!zi.isClockWise(x)){x=x.reverse();for(let nt=0,V=T.length;nt<V;nt++){let E=T[nt];zi.isClockWise(E)&&(T[nt]=E.reverse())}}let I=zi.triangulateShape(x,T),k=x;for(let nt=0,V=T.length;nt<V;nt++){let E=T[nt];x=x.concat(E)}function q(nt,V,E){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(V,E)}let L=x.length,G=I.length;function A(nt,V,E){let Y,Q,ft,wt=nt.x-V.x,Nt=nt.y-V.y,Ft=E.x-nt.x,O=E.y-nt.y,C=wt*wt+Nt*Nt,st=wt*O-Nt*Ft;if(Math.abs(st)>Number.EPSILON){let vt=Math.sqrt(C),Z=Math.sqrt(Ft*Ft+O*O),rt=V.x-Nt/vt,St=V.y+wt/vt,_t=E.x-O/Z,Et=E.y+Ft/Z,Rt=((_t-rt)*O-(Et-St)*Ft)/(wt*O-Nt*Ft);Y=rt+wt*Rt-nt.x,Q=St+Nt*Rt-nt.y;let Mt=Y*Y+Q*Q;if(Mt<=2)return new Ot(Y,Q);ft=Math.sqrt(Mt/2)}else{let vt=!1;wt>Number.EPSILON?Ft>Number.EPSILON&&(vt=!0):wt<-Number.EPSILON?Ft<-Number.EPSILON&&(vt=!0):Math.sign(Nt)===Math.sign(O)&&(vt=!0),vt?(Y=-Nt,Q=wt,ft=Math.sqrt(C)):(Y=wt,Q=Nt,ft=Math.sqrt(C/2))}return new Ot(Y/ft,Q/ft)}let B=[];for(let nt=0,V=k.length,E=V-1,Y=nt+1;nt<V;nt++,E++,Y++)E===V&&(E=0),Y===V&&(Y=0),B[nt]=A(k[nt],k[E],k[Y]);let W=[],X,it=B.concat();for(let nt=0,V=T.length;nt<V;nt++){let E=T[nt];X=[];for(let Y=0,Q=E.length,ft=Q-1,wt=Y+1;Y<Q;Y++,ft++,wt++)ft===Q&&(ft=0),wt===Q&&(wt=0),X[Y]=A(E[Y],E[ft],E[wt]);W.push(X),it=it.concat(X)}for(let nt=0;nt<g;nt++){let V=nt/g,E=h*Math.cos(V*Math.PI/2),Y=p*Math.sin(V*Math.PI/2)+y;for(let Q=0,ft=k.length;Q<ft;Q++){let wt=q(k[Q],B[Q],Y);H(wt.x,wt.y,-E)}for(let Q=0,ft=T.length;Q<ft;Q++){let wt=T[Q];X=W[Q];for(let Nt=0,Ft=wt.length;Nt<Ft;Nt++){let O=q(wt[Nt],X[Nt],Y);H(O.x,O.y,-E)}}}let ht=p+y;for(let nt=0;nt<L;nt++){let V=d?q(x[nt],it[nt],ht):x[nt];_?(P.copy(S.normals[0]).multiplyScalar(V.x),b.copy(S.binormals[0]).multiplyScalar(V.y),F.copy(M[0]).add(P).add(b),H(F.x,F.y,F.z)):H(V.x,V.y,0)}for(let nt=1;nt<=u;nt++)for(let V=0;V<L;V++){let E=d?q(x[V],it[V],ht):x[V];_?(P.copy(S.normals[nt]).multiplyScalar(E.x),b.copy(S.binormals[nt]).multiplyScalar(E.y),F.copy(M[nt]).add(P).add(b),H(F.x,F.y,F.z)):H(E.x,E.y,f/u*nt)}for(let nt=g-1;nt>=0;nt--){let V=nt/g,E=h*Math.cos(V*Math.PI/2),Y=p*Math.sin(V*Math.PI/2)+y;for(let Q=0,ft=k.length;Q<ft;Q++){let wt=q(k[Q],B[Q],Y);H(wt.x,wt.y,f+E)}for(let Q=0,ft=T.length;Q<ft;Q++){let wt=T[Q];X=W[Q];for(let Nt=0,Ft=wt.length;Nt<Ft;Nt++){let O=q(wt[Nt],X[Nt],Y);_?H(O.x,O.y+M[u-1].y,M[u-1].x+E):H(O.x,O.y,f+E)}}}U(),w();function U(){let nt=s.length/3;if(d){let V=0,E=L*V;for(let Y=0;Y<G;Y++){let Q=I[Y];K(Q[2]+E,Q[1]+E,Q[0]+E)}V=u+g*2,E=L*V;for(let Y=0;Y<G;Y++){let Q=I[Y];K(Q[0]+E,Q[1]+E,Q[2]+E)}}else{for(let V=0;V<G;V++){let E=I[V];K(E[2],E[1],E[0])}for(let V=0;V<G;V++){let E=I[V];K(E[0]+L*u,E[1]+L*u,E[2]+L*u)}}n.addGroup(nt,s.length/3-nt,0)}function w(){let nt=s.length/3,V=0;z(k,V),V+=k.length;for(let E=0,Y=T.length;E<Y;E++){let Q=T[E];z(Q,V),V+=Q.length}n.addGroup(nt,s.length/3-nt,1)}function z(nt,V){let E=nt.length;for(;--E>=0;){let Y=E,Q=E-1;Q<0&&(Q=nt.length-1);for(let ft=0,wt=u+g*2;ft<wt;ft++){let Nt=L*ft,Ft=L*(ft+1),O=V+Y+Nt,C=V+Q+Nt,st=V+Q+Ft,vt=V+Y+Ft;$(O,C,st,vt)}}}function H(nt,V,E){c.push(nt),c.push(V),c.push(E)}function K(nt,V,E){tt(nt),tt(V),tt(E);let Y=s.length/3,Q=R.generateTopUV(n,s,Y-3,Y-2,Y-1);mt(Q[0]),mt(Q[1]),mt(Q[2])}function $(nt,V,E,Y){tt(nt),tt(V),tt(Y),tt(V),tt(E),tt(Y);let Q=s.length/3,ft=R.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);mt(ft[0]),mt(ft[1]),mt(ft[3]),mt(ft[1]),mt(ft[2]),mt(ft[3])}function tt(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function mt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new La[s.type]().fromJSON(s)),new i(n,t.options)}},fv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ot(r,o),new Ot(a,c),new Ot(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],h=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ot(o,1-c),new Ot(l,1-f),new Ot(d,1-p),new Ot(y,1-m)]:[new Ot(a,1-c),new Ot(u,1-f),new Ot(h,1-p),new Ot(g,1-m)]}};function dv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _o=class i extends Dn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=t,d=(e-t)/s,h=new j,p=new Ot;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;h.x=f*Math.cos(m),h.y=f*Math.sin(m),c.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let R=m+g,M=R,_=R+n+1,S=R+n+2,b=R+1;a.push(M,_,b),a.push(_,S,b)}}this.setIndex(a),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ua=class i extends Dn{constructor(t=new vs([new Ot(0,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(o,2));function l(u){let f=s.length/3,d=u.extractPoints(e),h=d.shape,p=d.holes;zi.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,m=p.length;g<m;g++){let R=p[g];zi.isClockWise(R)===!0&&(p[g]=R.reverse())}let y=zi.triangulateShape(h,p);for(let g=0,m=p.length;g<m;g++){let R=p[g];h=h.concat(R)}for(let g=0,m=h.length;g<m;g++){let R=h[g];s.push(R.x,R.y,0),r.push(0,0,1),o.push(R.x,R.y)}for(let g=0,m=y.length;g<m;g++){let R=y[g],M=R[0]+f,_=R[1]+f,S=R[2]+f;n.push(M,_,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function pv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Is=class i extends Dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new j,d=new j,h=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let R=[],M=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let b=S/e;f.x=-t*Math.cos(s+b*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+b*r)*Math.sin(o+M*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(b+_,1-M),R.push(l++)}u.push(R)}for(let m=0;m<n;m++)for(let R=0;R<e;R++){let M=u[m][R+1],_=u[m][R],S=u[m+1][R],b=u[m+1][R+1];(m!==0||o>0)&&h.push(M,_,b),(m!==n-1||c<Math.PI)&&h.push(_,S,b)}this.setIndex(h),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(y,3)),this.setAttribute("uv",new Fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Na=class i extends Dn{constructor(t=new Pa(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new j,c=new j,l=new Ot,u=new j,f=[],d=[],h=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Fe(f,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(h,2));function y(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),R(),m()}function g(M){u=t.getPointAt(M/e,u);let _=o.normals[M],S=o.binormals[M];for(let b=0;b<=s;b++){let P=b/s*Math.PI*2,F=Math.sin(P),v=-Math.cos(P);c.x=v*_.x+F*S.x,c.y=v*_.y+F*S.y,c.z=v*_.z+F*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let S=(s+1)*(M-1)+(_-1),b=(s+1)*M+(_-1),P=(s+1)*M+_,F=(s+1)*(M-1)+_;p.push(S,b,F),p.push(b,P,F)}}function R(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)l.x=M/e,l.y=_/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new La[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function aa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends Gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:r=t,a=2*e-n;break;case kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fh:o=t,c=2*n-e;break;case kh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,R=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,M=(-1-h)*g+(1.5+h)*y+.5*p,_=h*g-h*y;for(let S=0;S!==a;++S)r[S]=m*o[u+S]+R*o[l+S]+M*o[c+S]+_*o[f+S];return r}},Yl=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},Zl=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=aa(e,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:aa(t.times,Array),values:aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case Ml:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&mv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[d+p]||y!==e[h+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=Ml;var sr=class extends Vi{constructor(t,e,n){super(t,e,n)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=pa;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Vi{};Kl.prototype.ValueTypeName="color";var Jl=class extends Vi{};Jl.prototype.ValueTypeName="number";var $l=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)On.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fa=class extends Vi{InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Vi{constructor(t,e,n){super(t,e,n)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=pa;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Vi{};jl.prototype.ValueTypeName="vector";var Ql=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],p=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null}}},gv=new Ql,th=class{constructor(t){this.manager=t!==void 0?t:gv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};th.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var fh="\\[\\]\\.:\\/",vv=new RegExp("["+fh+"]","g"),dh="[^"+fh+"]",xv="[^"+fh.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",dh),_v=/(WCOD+)?/.source.replace("WCOD",xv),Mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),wv=new RegExp("^"+yv+_v+Mv+bv+"$"),Sv=["material","materials","bones","map"],eh=class{constructor(t,e,n){let s=n||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},dn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(t){let e=wv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=eh;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var $t=(i,t,e)=>Math.min(e,Math.max(t,i)),kn=(i,t,e)=>i+(t-i)*e,ke=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),or=i=>Math.atan2(Math.sin(i),Math.cos(i)),Wa={mass:242,wheelbase:1.357,a:.72,b:.637,inertia:62,rWheel:.306,gears:[2.667,1.857,1.421,1.143,.93,.76],vmax:50.55555555555556,primary:2.667,final:3,muF:1.62,muFGrip:1.86,muGrip:2.1,torque:Ev,top:10300,up:9300,dn:5200,idle:1600,quick:1,lat:14.8,boost:.55,tc:1,sh:.33,muSlide:1.14},cf={...Wa,mass:262,wheelbase:1.44,a:.735,b:.705,inertia:66,rWheel:.312,gears:[2.714,2.118,1.789,1.524,1.364,1.25],primary:1.8,final:2.5625,vmax:280/3.6,torque:i=>i>14600?0:62+59*Math.sin($t((i/1e3-1.5)/9.5,0,1)*Math.PI/2)-2.2*Math.max(0,i/1e3-12)**2,top:14700,up:13600,dn:8200,idle:1800,quick:1.45,lat:16.2,boost:.35,tc:.2,sh:.1};function Ev(i){if(i>10200)return 0;let t=i/1e3,e=22+15*Math.sin($t((t-1.5)/5.5,0,1)*Math.PI/2);return t<7?e:37-.75*(t-7)**2}var Va=class{constructor(t,e=Wa){this.world=t,this.S=e,this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,y:this.world.height(t,e,99),yaw:n,vx:0,vz:0,vy:0,r:0,steer:0,delta:0,lean:0,leanV:0,pitch:0,pitchV:0,susp:0,suspV:0,foot:1,footSide:1,beta:0,gear:0,rpm:1600,throttle:0,shiftT:0,drift:0,slide:0,air:0,wheelF:0,wheelR:0,spinR:0,ax:0,az:0,aLong:0,aLat:0,slopePitch:0,impact:0,landed:0,grounded:!0,speed:0,up:0,upV:0,nose:0,hop:!1,wasUp:0,jumped:0,jx:t,jz:e,thump:0,loose:0,sliding:!1,kick:0,offT:9,onT:0,calmT:0,kickDir:0,cue:this.cue||0,donut:0,spun:0,burn:0,skid:0,skidT:0,ctrT:0,sit:0,sitT:9,sitS:this.sitS||1,brk:0,brkS:this.brkS||1})}get kmh(){return this.speed*3.6}step(t,e){let n=this.S,s=Math.max(1,Math.ceil(t/(1/120)));this.impact=0,this.landed=0,this.jumped=0,this.thump=0;for(let r=0;r<s;r++)this.sub(t/s,e,n)}sub(t,e,n){let s=this.world,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.vx*r+this.vz*o,c=this.vx*o-this.vz*r,l=Math.hypot(a,c),u=Math.abs(a);this.throttle=ke(this.throttle,e.gas,e.gas>this.throttle?5:10,t);let f=Math.max(this.loose,this.skid),d=kn(kn(3.1,1.9,$t(l/32,0,1))*kn(1,n.quick,$t(l/40,0,1)),8,f),h=-e.steer-this.steer;this.steer+=$t(h*(1-Math.exp(-(6+(8-3.8)*2*f)*t)),-d*t,d*t);let p=Math.abs(this.steer)>.22&&Math.abs(e.steer)>.25;e.gas<.15?(this.offT=this.onT>.25||this.offT>0?this.offT+t:9,this.onT>.25&&(this.offT=t),this.onT=0):(!this.sliding&&this.onT===0&&this.offT>.05&&this.offT<1.3&&p&&this.grounded&&e.brake<.3&&(this.sliding=!0,this.kick=$t(l/7,0,1),this.calmT=0,this.kickDir=Math.sign(this.steer),this.cue++),this.offT=0,this.onT+=t);let y=this.grounded&&this.up<.1&&!this.donut&&e.gas<.3?$t((e.brake-.45)/.35,0,1)*$t((l-3.5)/4,0,1)*(a>0?1:0):0;!this.sliding&&this.skid>.25&&Math.abs(this.beta)>.2&&e.gas>.4&&e.brake<.3&&l>6&&p&&(this.sliding=!0,this.kick=.15,this.calmT=0,this.kickDir=Math.sign(this.steer),this.cue++),this.sitT+=t,(this.sitT>.38||!this.grounded)&&(this.sit=ke(this.sit,0,this.grounded?3.4:12,t)),this.sit>.3&&Math.abs(this.steer)>.2&&(this.sitS=-Math.sign(this.steer)),this.brk<.03&&y>.1?this.brkS=Math.abs(this.steer)>.08?-Math.sign(this.steer):-this.brkS:Math.abs(this.steer)>(-this.steer*this.brkS<0?.58:.2)&&(this.brkS=-Math.sign(this.steer)),this.brk=ke(this.brk,y,y>this.brk?7:6,t);let g=Math.max(y,this.grounded?this.sit*.95*$t((l-3)/4,0,1):0);if(this.skid=ke(this.skid,g,g>this.skid?9:5,t),this.skidT=this.skid>.05?this.skidT+t:0,this.burn=e.gas>.5&&e.brake>.5&&l<8&&this.grounded?1:0,this.burn&&p&&!this.sliding&&(this.sliding=!0,this.kick=0,this.calmT=0,this.cue++),this.sliding){let E=Math.abs(this.beta),Y=this.steer*this.beta>0&&Math.abs(this.steer)>.15;this.ctrT=Y&&!this.donut?this.ctrT+t:this.ctrT>.12&&E<.14?this.ctrT:0,this.ctrT>.12&&E<.12&&!this.donut&&(this.sliding=!1,this.ctrT=0),this.calmT=this.kick<.05&&E<.12&&this.donut<.2?this.calmT+t:0,(this.offT>.55||this.calmT>.35||l<4.5&&!p||!this.grounded&&this.air>.4)&&(this.sliding=!1)}let m=$t((Math.abs(this.steer)-.74)/.18,0,1),R=this.sliding&&this.throttle>.3&&m>.3&&l<9.5&&this.grounded;this.donut=R?Math.min(1,this.donut+t*1.7):Math.max(0,this.donut-t*3.2),this.kick=Math.max(0,this.kick-t/.55),this.loose=ke(this.loose,this.sliding?1:0,this.sliding?14:3.2,t);let M=n.gears[this.gear]*n.primary*n.final,_=Math.max(a,0)/n.rWheel*M*9.549,S=this.slide*this.throttle*1800+(this.donut+this.burn)*this.throttle*4200+(this.gear===0?this.throttle*2600*$t(1-u/6,0,1):0);this.rpm=ke(this.rpm,$t(_+S*n.top/10300,n.idle,n.top),22,t),this.shiftT=Math.max(0,this.shiftT-t),this.shiftT||(_>n.up&&this.gear<5?(this.gear++,this.shiftT=.16):this.gear>0&&_<n.dn-(1-this.throttle)*1200&&(this.gear--,this.shiftT=.1));let b=l>2?Math.atan2(c,Math.max(u,.5))*Math.sign(a||1):0;this.beta=b;let P=n.lat+2.4*this.slide,F=Math.min(.62,Math.atan(n.wheelbase*P/Math.max(l*l,4))+kn(.05,.1,this.loose)),v=$t(b*kn(.35,.95,f),-.85,.85),x=$t(this.steer*F*(1-.5*$t(this.up/.12,0,1))+(l>3?v:0),-.95,.95);this.delta=ke(this.delta,kn(x,this.steer*.62,this.donut),14,t);let T=$t(e.lift||0,-1,1),N=Math.max(0,T)*kn(.2,.58,this.throttle)*$t((l-1.5)/4,0,1)*(1-e.brake)*(1-this.slide)*(1-this.donut)*(1-.8*this.sit);this.hop&&this.grounded&&(N*=.35),this.grounded||(N=$t(.1+T*.42+this.vy*.012,-.3,.55));let I=this.grounded?6.2:4.6;this.upV+=((N-this.up)*I*I-this.upV*2*.72*I)*t,this.up+=this.upV*t,this.grounded&&this.up<0&&(this.upV<-.5&&(this.thump=Math.max(this.thump,-this.upV),this.suspV+=$t(this.upV*.5,-1.2,0)),this.up=0,this.upV=Math.max(0,this.upV));let k=$t(this.up/.12,0,1),q=0,L=0,G=0,A=0;if(this.grounded){let E=n.mass*9.81*n.b/n.wheelbase,Y=n.mass*9.81*n.a/n.wheelbase,Q=$t(this.aLong*n.mass*(this.aLong>0?n.sh:.33),-Y*.8,E*.75),ft=E-Q,wt=Y+Q;A=this.shiftT?0:n.torque(this.rpm)*M/n.rWheel*this.throttle*.94*(1+n.boost*$t((a-22)/18,0,1)),A*=kn(1,n.tc,Math.max(this.slide,this.loose*.8)*$t((l-9)/5,0,1)),a>n.vmax&&(A=0);let Nt=e.brake*.35*(1-this.donut),Ft=kn(n.muFGrip,n.muF,this.loose)*s.grip,O=kn(n.muGrip,n.muSlide,this.loose)*s.grip,C=-e.brake*(1-k)*(1-this.donut)*Ft*ft*.8*Math.sign(a),st=Math.min(A,O*wt*.93)-Nt*O*wt*.55*Math.sign(a),vt=(1-this.throttle)*130*$t((u-2)/6,0,1)*Math.sign(a);st-=vt;let Z=Math.atan2(c+n.a*this.r,Math.max(u,1.5))-this.delta*Math.sign(a||1),rt=Math.atan2(c-n.b*this.r,Math.max(u,1.5)),St=(Ut,Qt,et)=>Math.sin(et*Math.atan(Qt*Ut)),_t=$t(st/(O*wt),-1,1),Et=Math.sqrt(Math.max(.1,1-_t*_t*.95));Et=kn(Math.max(Et,.86),Et,this.loose)*(1-.45*this.kick*this.loose)*(1-.5*this.skid);let Rt=-Ft*ft*St(Z,11,1.35)*Math.sqrt(1-.5*e.brake**2)*$t(u/3,0,1),Mt=-O*wt*Et*St(rt,9,1.42),dt=.27*l*l+26,lt=Math.cos(this.delta),Dt=Math.sin(this.delta);if(q=(st+C*lt-Rt*Dt*.55)/n.mass,L=(Mt+Rt*lt)/n.mass,G=(n.a*Rt*lt-n.b*Mt)/n.inertia,G-=(this.r-a*Math.tan(this.delta)/n.wheelbase*$t(60/Math.max(l*l,60),0,1))*1.5*(1-this.loose),this.kick>0&&l>5&&(G+=this.kickDir*this.kick*11),l>.3&&(q-=dt/n.mass*a/l,L-=dt/n.mass*c/l),this.slide>.05&&l>5){let Ut=this.slide*this.throttle*(4.6+3.2*Math.abs(this.steer)*$t((l-9)/7,0,1))/l;q+=a*Ut,L+=c*Ut}let Ct=Math.max(0,Math.abs(b)-1.2);if(l>4&&(G+=Math.sign(b)*Ct*42-this.r*(1.7+Ct*5)),this.slide>.02&&l>5){let Ut=Math.sign(b),Qt=$t(-this.steer*Ut,-1,1),et=$t(this.throttle*1.5,0,1)*this.loose,Bt=$t(-Qt*2,0,1)*this.slide*this.loose;if(Bt>0){let fe=(L*Math.cos(b)-q*Math.sin(b)-this.steer*17)*Bt;L-=fe*Math.cos(b),q+=fe*Math.sin(b)}let bt=Ut*$t((Qt>0?.1+.96*Qt**.7:.1+.36*$t(-Qt*4,0,1)-.95*$t((-Qt-.55)/.3,0,1))*et,-.5,1.06),Tt=$t((L*Math.cos(b)-q*Math.sin(b))/l,-1.6,1.6)-$t((bt-b)*5.2,-2.6,2.6);G+=(Tt-this.r)*(21*this.slide+30*Bt);let Pt=-Ut*this.slide*$t(Qt+.35,0,1)*(5.8+3.2*m)*(1-Bt);q-=Pt*Math.sin(b)*-1*.6,L+=Pt*Math.cos(b);let Xt=7.5*(1-.55*$t((l-10)/6,0,1))*m*$t(Qt*3,0,1)*this.throttle*this.loose/l;q-=a*Xt,L-=c*Xt}if(this.skid>.02||this.sitT<1.5){let Ut=$t(1-Math.abs(this.steer)*2.2,0,1),Qt=Math.max(this.sitT<1.5?.45*Ut:0,this.skid*(1-this.slide*this.throttle),this.skid*this.sit*(1-this.loose)),et=this.brkS*this.brk*(.72+.2*Math.sin(this.skidT*5.2-.8))*Ut*$t((l-2)/7,0,1),Bt=(L*Math.cos(b)-q*Math.sin(b)-this.steer*17*$t(l/7,0,1))*Math.max((this.sitT<1.5||this.brk>.05?1:Qt)*Ut,this.skid*(1-this.loose));L-=Bt*Math.cos(b),q+=Bt*Math.sin(b);let bt=-this.steer*this.brkS<0&&this.brk>.3?this.brkS*.45*(1-Ut):-this.steer*kn(1.9,.55,this.sit),ut=$t(bt+this.sitS*.36*this.sit,-1.18,1.18)+et*(1-this.sit)-b*.9*Ut*(1-this.sit)*(1-this.brk),Tt=$t((L*Math.cos(b)-q*Math.sin(b))/l,-1.4,1.4);G+=(Tt-$t((ut-b)*7,-3.8,3.8)-this.r)*22*Qt}if(l>.5&&a>0){let Ut=e.brake*(1-.6*k)*(1-this.donut)*(1-this.throttle)*4.4*$t(l/3,0,1)*(1-.35*$t(Math.abs(b)/.9,0,1))/l;q-=a*Ut,L-=c*Ut}let Zt=s.gradient(this.x,this.z,this.y);q-=9.81*(Zt[0]*r+Zt[1]*o),L-=9.81*(Zt[0]*o-Zt[1]*r),this.slopePitch=ke(this.slopePitch,this.hop&&l>2?$t(Math.atan(this.vy/l),-.5,.55):Math.atan(Zt[0]*r+Zt[1]*o),14,t)}else G=-this.r*1.2,this.slopePitch=ke(this.slopePitch,$t(this.vy*.02,-.35,.3),1.6,t);if(this.aLong=ke(this.aLong,q,14,t),this.aLat=ke(this.aLat,L,14,t),a+=q*t,c+=L*t,this.r+=G*t,this.donut>0&&this.grounded){let E=Math.sign(this.steer||1)*(1.9+1.7*this.throttle),Y=9*this.donut;this.r=ke(this.r,E,Y,t),a=ke(a,Math.abs(E)*.62,Y*.6,t),c=ke(c,-E*.7,Y*.6,t),this.donut>.5&&(this.spun+=Math.abs(this.r)*t)}else this.spun=0;let B=this.grounded?$t(1-(l-2)/4,0,1)*(1-this.donut):0;B>0&&(this.r=ke(this.r,a*Math.tan(this.delta)/n.wheelbase,25*B,t),c=ke(c,0,20*B,t)),this.rv<0&&e.brake>.5&&e.gas<.1&&!this.donut&&a<.6?(this.rv=a>this.rv*.35-.05?Math.min(a,-.4):this.rv,this.rv=Math.max(this.rv-2.6*t,-2.1),a=this.rv):(this.rv=0,e.brake>.3&&u<.6&&e.gas<.1&&!this.donut?(a=ke(a,0,8,t),this.revT=(this.revT||0)+t,e.brake>.8&&this.revT>.25&&(this.rv=-.4)):this.revT=0),this.r=$t(this.r,-4,4),this.yaw=or(this.yaw+this.r*t);let W=Math.sin(this.yaw),X=Math.cos(this.yaw),it=a*r+c*o,ht=a*o-c*r;this.ax=(it-this.vx)/t,this.az=(ht-this.vz)/t,this.vx=it,this.vz=ht;let U=this.x+this.vx*t,w=this.z+this.vz*t,z=s.height(U,w,this.y),H=0;if(s.car&&(this.hop||this.up>.09||!this.grounded)){let E=s.car(U,w),Y=Math.hypot(this.vx,this.vz);if(!this.hop&&E&&this.grounded&&Y>4.2){let Q=s.car(U+this.vx/Y*.95,w+this.vz/Y*.95);Q&&Q.d<.12&&(this.hop=!0,this.thump=Math.max(this.thump,2+Y*.1))}if(!this.grounded&&!this.hop&&this.y>1&&(this.hop=!0),this.hop){let Q=E?$t((1.1-E.d)/1.9,0,1):0,ft=Q>0?1.42*(1-(1-Q)**1.55):0;ft>0&&!this.grounded&&ft>this.y+.75?this.hop=!1:(z=Math.max(z,ft),H=ft),!E&&this.grounded&&this.y<.35&&(this.hop=!1)}}if(z-this.y>.55&&!this.hop){let E=s.wallNormal(U,w,this.y,this.vx,this.vz);this.bounce(E[0],E[1]),U=this.x,w=this.z}else if(this.grounded){let E=(z-this.y)/t;if(z<this.y-.02&&E<this.vy-6*t-1.2||this.hop&&this.y>.9&&E<this.vy*.72&&this.vy>1.5)this.grounded=!1,this.air=0,this.jx=U,this.jz=w,this.hop&&this.vy>0&&(this.vy=$t(1.6+l*.27+Math.max(0,T)*1,2.4,8.4));else{let Y=z-this.y;Y>.03&&Y<.4&&(this.suspV-=Math.min(2,Y*l*1.1)),this.vy=$t(E,-9,9),this.y=ke(this.y,z,60,t)}}this.grounded||(this.air+=t,this.vy-=9.81*1.25*t,this.y+=this.vy*t,this.y<=z&&(this.landed=Math.max(this.landed,-this.vy),this.air>.35&&H<.25?(this.sit=$t(-this.vy/8,.45,1),this.sitT=0,this.sitS=Math.abs(this.steer)>.15?-Math.sign(this.steer):-this.sitS,this.suspV=-.9-.5*this.sit):this.suspV-=$t(-this.vy*.8,0,5),this.y=z,this.grounded=!0,this.vy=0,this.air>.35&&(this.jumped=Math.hypot(U-this.jx,w-this.jz)))),this.x=U,this.z=w;for(let E=0;E<2;E++){let Y=s.collide(this.x,this.z,.55,this.y,this.hop);if(!Y)break;this.x+=Y.nx*Y.depth,this.z+=Y.nz*Y.depth,this.bounce(Y.nx,Y.nz,Y.vx||0,Y.vz||0)}this.speed=Math.hypot(this.vx,this.vz);let K=Math.abs(this.beta),$=this.grounded&&this.speed>5?$t((K-.14)/.2,0,1):0;this.slide=ke(this.slide,Math.max($,this.donut),8,t);let tt=this.aLat*Math.cos(this.beta)-this.aLong*Math.sin(this.beta)*.4,mt=Math.atan2(tt,9.81)*kn(.94,.62,this.slide)+this.steer*.06;mt=$t(mt,-.95,.95)*$t(this.speed/5,0,1),mt=kn(mt,this.steer*.46,this.donut),this.grounded||(mt=this.steer*.35);let nt=this.grounded&&this.donut<.1&&this.slide<.3&&this.burn<.1&&(this.speed<1.2||this.speed<5&&e.gas<.15);nt&&this.foot<.05&&(this.footSide=this.steer<-.25||this.lean<-.12?-1:1),this.foot=ke(this.foot,nt?1:0,nt?6:7,t),mt+=this.footSide*.085*this.foot*$t(1-this.speed/3.2,0,1),this.leanV+=((mt-this.lean)*52-this.leanV*12.5)*t,this.lean+=this.leanV*t;let V=$t(this.aLong*.006,-.05,.03)+$t(this.aLong-4.8,0,3)*.05*(1-this.slide);this.pitchV+=((V-this.nose)*120-this.pitchV*14)*t,this.nose+=this.pitchV*t,this.pitch=this.nose+this.up,this.suspV+=((-.15*this.sit-this.susp)*kn(260,110,this.sit)-this.suspV*17)*t,this.susp=$t(this.susp+this.suspV*t,-.11-.06*this.sit,.06),this.wheelF+=this.speed*Math.sign(a||1)/.293*t,this.spinR=ke(this.spinR,a*(1+this.slide*this.throttle*.7)+Math.max(this.donut,this.burn)*this.throttle*15,20,t)*(1-.35*this.skid),this.wheelR+=this.spinR/n.rWheel*t}bounce(t,e,n=0,s=0){let r=(this.vx-n)*t+(this.vz-s)*e;if(r>=0)return;let o=1.28;this.vx-=r*t*o,this.vz-=r*e*o;let a=$t(1+r*.018,.55,1);this.vx*=a,this.vz*=a,this.impact=Math.max(this.impact,-r);let c=Math.atan2(this.vx,this.vz);this.yaw+=$t(or(c-this.yaw),-.25,.25)*$t(-r/8,0,1),this.r*=.6}},Tv=.956,Ga=class{constructor(){this.aspect=.5,this.fovBase=62,this.snap=!0,this.shake=0,this.t=0}reset(){this.snap=!0}update(t,e,n){t=Math.min(t,.05),this.t+=t;let s=this.aspect>=.8,r=e.donut||0;this.snap&&(Object.assign(this,{yaw:e.yaw,yawV:0,ex:0,ez:0,vx:0,vz:0,roll:0,rollV:0,fov:this.fovBase,y:e.y,dist:s?2.6:3.3,driftK:0,back:1,swing:0,swingV:0,fax:0,faz:0,room:0,hv:0,hb:0,push:0,spin:0,gas0:0}),this.snap=!1),this.driftK=ke(this.driftK,e.slide,e.slide>this.driftK?5:2.2,t),this.spin=ke(this.spin,r,r>this.spin?3:1.6,t);let o=e.speed>2.5?Math.atan2(e.vx,e.vz):e.yaw,a=e.speed>2.5&&Math.cos(o-e.yaw)<0?e.yaw:o,c=a+or(e.yaw-a)*.22,l=Math.max(1,Math.ceil(t/(1/120))),u=t/l,f=kn(4.2,2.6,this.driftK)*(1-.94*this.spin),d=kn(3.3,2.5,this.driftK),h=kn(.62,1.35,this.driftK)*(1-.75*this.spin),p=s?1.15:.8;this.fax=ke(this.fax,$t(e.ax,-16,16),12,t),this.faz=ke(this.faz,$t(e.az,-16,16),12,t);for(let K=0;K<l;K++){this.yawV+=(or(c-this.yaw)*f*f-this.yawV*2*.8*Math.max(f,1.4))*u,this.yaw+=this.yawV*u,this.vx+=(-this.ex*d*d-this.vx*2*.6*d-this.fax*h*p)*u,this.vz+=(-this.ez*d*d-this.vz*2*.6*d-this.faz*h*p)*u,this.ex+=this.vx*u,this.ez+=this.vz*u,this.rollV+=((e.lean*kn(.4,.46,this.driftK)*(1-.7*this.spin)-this.roll)*24-this.rollV*7)*u,this.roll+=this.rollV*u;let $=this.fax*Math.cos(this.yaw)-this.faz*Math.sin(this.yaw),tt=(e.steer||0)*3.2*$t(e.speed/9,0,1)*(1-.6*this.spin);this.swingV+=(($*h*1.1+tt)*p-this.swing*d*d-this.swingV*2*.62*d)*u,this.swing+=this.swingV*u,this.hv+=(((e.aLong||0)*.016-$t(e.vy||0,-6,6)*.05-this.hb)*46-this.hv*9)*u,this.hb+=this.hv*u}this.yaw=or(this.yaw),this.y=ke(this.y,e.y,e.grounded?9:6,t),e.throttle>.5&&this.gas0<.5&&(this.push=1),this.gas0=e.throttle,this.push=Math.max(0,this.push-t*1.5);let y=Math.sin(this.yaw),g=Math.cos(this.yaw),m=this.swing,R=this.ex*y+this.ez*g,M=$t(e.speed/46,0,1),_=$t((e.up||0)/.5,0,1),S=e.grounded?0:$t((e.air||0)*3,0,1);this.fov=ke(this.fov,this.fovBase+17*M+4*this.driftK+5*this.push*this.push,4,t);let b=$t((e.speed-9)/37,0,1)**.85*(1-.8*this.driftK)*(1-.7*_)*(1-S)*(1-.6*(e.skid||0));this.close=ke(this.close||0,b,3,t),this.dist=ke(this.dist,(s?2.6:3.3)-(s?1.05:1.2)*b+(s?.3:.9)*this.driftK+.55*this.spin+.75*_+1.1*S,4,t);let P=this.dist*Tv,F=Math.tan(this.fov*Math.PI/360)*this.aspect*P,v=1.5*Math.max(0,Math.sin(e.lean-this.roll)*Math.sign(m||1)*-1);this.room=ke(this.room,v,8,t);let x=Math.max(F*.2,Math.min(F*.86-.25-this.room,F*(s&&m>0?.4:.5))),T=(K,$)=>$*Math.tanh(K/$);m=T(m,x),R=R<0?T(R,.55):Math.min(R,.55),this.latOut=m,this.halfW=F,this.shake=Math.max(0,this.shake-t*2.4);let N=this.shake*this.shake*.13+M*M*.006+this.driftK*.004+this.spin*.004,I=Math.sin(this.t*47)+Math.sin(this.t*31.3),k=Math.sin(this.t*53.1)+Math.sin(this.t*38.7);this.pin=ke(this.pin??1,this.tight?0:1,this.tight?14:3,t),m*=this.pin,R*=this.pin;let q=e.x+m*g+R*y,L=e.z-m*y+R*g,G=(s?1.5:1.62)+.12*this.driftK+.45*this.spin+$t(this.hb,-.22,.2)+.06*this.close,A,B,W=1;this.tight=!0;for(let K of[1,.8,.62,.46,.3,.14])if(W=K,!n.solid(q-y*P*K,L-g*P*K,.45,this.y+G)){this.tight=K<.4;break}this.back=W<this.back?ke(this.back,W,14,t):ke(this.back,W,3,t),A=q-y*P*this.back,B=L-g*P*this.back;let X=$t((.5-this.back)/.36,0,1)*1.7,it=n.height(A,B,this.y+1.5),ht=K=>{var $;return n.car?(($=n.car(A+y*K,B+g*K))==null?void 0:$.d)??2:2},U=Math.min(ht(0),ht(.9));this.over=ke(this.over||0,Math.max(e.hop?1:0,$t((.9-U)/.9,0,1)),16,t);let w=Math.max(this.y+G,it+.6,this.y+G+(it+1.95-this.y-G)*this.over)+X,z=this.y+(s?1.1+(.4-(this.air=ke(this.air||0,S,6,t))*.62)*$t(e.speed/26,0,1):1.4)-.16*Math.max(e.skid||0,this.driftK)-$t(this.hb,-.22,.2)*.9+$t(e.pitch-.02,0,.12)*1.3,H=10/(P*this.back);return this.pos=[A+I*N*g,w+k*N,B-I*N*y],this.look=[A+y*10,w+(z-w)*H+k*N,B+g*10],this}};var Av=`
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
`,Rv={asphalt:{rep:2,rough:[.94,.62],nrm:.8,body:`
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
    A=mix(vec3(.7),vec3(1.12),s)*(.7+.4*g)*mix(.45,1.,smoothstep(.0,.14,f.y)*smoothstep(0.,.25,w));`}};function lf(i,t){let e=new je(new Hi(2,2));e.frustumCulled=!1;let n=new ji;n.add(e);let s=new $i,r="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",o=(u,f,d)=>{let h=new Rn(u,u,{type:f,depthBuffer:!1,wrapS:Cs,wrapT:Cs,generateMipmaps:!0,minFilter:mi,magFilter:An});return h.texture.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),h},a={},c=1,l=8;for(let[u,f]of Object.entries(Rv)){let d=o(t,Gi),h=o(t,Oi),p=new Un({glslVersion:Bi,vertexShader:r,uniforms:{uSeed:{value:c++*13.7}},fragmentShader:Av+`void main(){ vec2 uv=vUv; vec3 A=vec3(1.); float H=0.; ${f.body} o=vec4(A,clamp(H,0.,1.)); }`});e.material=p,i.setRenderTarget(d),i.render(n,s);let y=new Un({glslVersion:Bi,vertexShader:r,uniforms:{t:{value:d.texture},k:{value:f.nrm},r:{value:new Ot(...f.rough)}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; uniform float k; uniform vec2 r;
      float H(vec2 d){ return textureLod(t,vUv+d/float(textureSize(t,0).x),0.).a; }
      void main(){ float s=float(textureSize(t,0).x)/512.;
        float dx=(H(vec2(1,-1)*s)+2.*H(vec2(1,0)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(-1,0)*s)+H(vec2(-1,1)*s));
        float dy=(H(vec2(-1,1)*s)+2.*H(vec2(0,1)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(0,-1)*s)+H(vec2(1,-1)*s));
        vec3 n=normalize(vec3(-vec2(dx,dy)*k*.5,1.));
        float h=H(vec2(0)),oc=0.; for(int i=0;i<16;i++){ float a=float(i)*2.4,q=(1.5+float(i)*.85)*s; oc+=max(H(vec2(cos(a),sin(a))*q)-h,0.); }
        o=vec4(n.xy*.5+.5,mix(r.x,r.y,h),clamp(1.-oc/16.*2.6,.12,1.)); }`});e.material=y,i.setRenderTarget(h),i.render(n,s),a[u]={a:d.texture,b:h.texture,rep:f.rep},p.dispose(),y.dispose()}return i.setRenderTarget(null),a}function hf(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<150;r++){let o=n()*6.28,a=Math.sqrt(n())*104,c=128+Math.cos(o)*a,l=128+Math.sin(o)*a,u=9+n()*9,f=130+n()*125|0;t.fillStyle=`rgb(${f},${f},${f})`,t.save(),t.translate(c,l),t.rotate(n()*6.28),t.beginPath(),t.moveTo(0,-u),t.quadraticCurveTo(u*.75,-u*.1,0,u),t.quadraticCurveTo(-u*.75,-u*.1,0,-u),t.fill(),t.restore()}let s=new nr(i);return s.anisotropy=4,s}var ph=["KAFFEBAR","BAKERI","BOKHANDEL","APOTEK","SYKKEL","VINMONOPOL","KINO","FRIS\xD8R","PLATEBAR","FISK & SKALL","HOTELL","BLOMSTER","RAMEN","KL\xC6R","MATHALL","GALLERI","JAZZKJELLER","OPTIKER","BURGER","MUSEUM","BAR","ISKREM","VERKSTED","TEATER"];function uf(){let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.textAlign="center",t.textBaseline="middle";let e=["#ffd9a0","#ff5a3c","#7fe0ff","#fff4e0","#ffcf3a","#ff7ab0","#9dffcf"];ph.forEach((s,r)=>{let o=r%2*512+256,a=(r>>1)*85.33+42.6,c=['800 52px "Familjen Grotesk",Arial,sans-serif',"italic 700 54px Georgia,serif",'700 50px "Trebuchet MS",Arial,sans-serif'][r%3];t.font=c,t.fillStyle=e[r%e.length];let l=t.measureText(s).width,u=Math.min(1,470/l);t.save(),t.translate(o,a),t.scale(u,1),t.fillText(s,0,2),t.restore()});let n=new nr(i);return n.anisotropy=8,n.colorSpace=oi,n}var _i=9,Ze=6,xh=-1.1,Cv=96,gh=84,ff=3.4,Pv=["Ullev\xE5lsveien","Pilestredet","Grensen","Karl Johans gate","R\xE5dhusgata","Dronning Eufemias gate","Operagata"],Iv=["Bygd\xF8y all\xE9","Drammensveien","Universitetsgata","Akersgata","Kirkegata","Skippergata","Storgata","Torggata","Markveien","Trondheimsveien"],vh=(i,t,e)=>Math.min(e,Math.max(t,i)),bo=20230401,Qn=()=>{bo=bo+1831565813|0;let i=Math.imul(bo^bo>>>15,1|bo);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},jn=(i,t)=>i+(t-i)*Qn(),xs=i=>i[Qn()*i.length|0],Oe=i=>{let t=new ge(i);return[t.r,t.g,t.b]},qe=(i,t)=>[i[0]-t[0],i[1]-t[1]],gt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e],ze=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],ts=i=>Math.hypot(i[0],i[1]),Mn=i=>{let t=ts(i)||1;return[i[0]/t,i[1]/t]},Mi=(i,t)=>{let e=Mn(qe(t,i));return[e[1],-e[0]]},$e=class{constructor(t){this.attrs=t,this.d={};for(let e in t)this.d[e]=[];this.idx=[],this.n=0}v(t){for(let e in this.attrs){let n=t[e];if(typeof n=="number")this.d[e].push(n);else for(let s=0;s<this.attrs[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.idx.push(t,e,n)}quad(t,e,n,s){this.idx.push(t,e,n,t,n,s)}geo(){let t=new Dn;for(let e in this.attrs)t.setAttribute(e,new Fe(this.d[e],this.attrs[e]));return t.setIndex(this.idx),t.computeBoundingSphere(),t}},Lv={position:3,normal:3,uv:2,aCol:3,aPar:4,aSty:1},df={position:3,normal:3,aTyp:1,aCol:3},Dv={position:3,normal:3,uv:2,aK:1},So=()=>new $e(Lv),Ee={plaster:0,brick:1,glass:2,barcode:3,funkis:4,palace:5,blind:8,blindBrick:9,tile:10,metal:11,gen:12,emi:13},cn={asphalt:0,mark:1,rail:2,cobble:3,paving:4,kerb:5,grass:6,marble:7,seabed:8,quay:9};function qn(i,t,e,n,s,r){let o=ts(qe(e,t));if(o<.05||s-n<.02)return;let a=Mi(t,e),c=[a[0],0,a[1]],l=r.col,u=r.sty,f=Math.max(1,Math.round(o/(r.bay||2.7))),d=[o/f,r.fh||3.3,r.floors||5,r.seed||0],h=r.base??n,p=i.v({position:[e[0],n,e[1]],normal:c,uv:[0,n-h],aCol:l,aPar:d,aSty:u});i.v({position:[t[0],n,t[1]],normal:c,uv:[o,n-h],aCol:l,aPar:d,aSty:u}),i.v({position:[t[0],s,t[1]],normal:c,uv:[o,s-h],aCol:l,aPar:d,aSty:u}),i.v({position:[e[0],s,e[1]],normal:c,uv:[0,s-h],aCol:l,aPar:d,aSty:u}),i.quad(p,p+1,p+2,p+3)}function Qe(i,t,e){let n=new j(...t[0]),s=new j(...t[1]),r=new j(...t[2]),o=s.clone().sub(n).cross(r.clone().sub(n)).normalize(),a=t;e.up!==void 0&&o.y*e.up<0&&(o.negate(),a=[...t].reverse());let c=new j(o.z,0,-o.x);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();let l=new j().crossVectors(o,c),u=-1;for(let f of a){let d=new j(...f),h=i.v({position:f,normal:[o.x,o.y,o.z],uv:[d.dot(c),d.dot(l)],aCol:e.col,aPar:e.par||[0,.8,0,0],aSty:e.sty??Ee.gen});u<0&&(u=h)}for(let f=1;f<a.length-1;f++)i.tri(u,u+f,u+f+1)}function Xn(i,t,e,n,s){let[r,o,a]=t,[c,l,u]=n,f=[e[0],e[1]],d=[-e[1],e[0]],h=(y,g,m)=>[r+f[0]*y*c+d[0]*m*u,o+g*l,a+f[1]*y*c+d[1]*m*u];[[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],[[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,1]],[[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]]].forEach((y,g)=>{g===3&&s.nobot||Qe(i,y.map(m=>h(...m)),s)})}function bn(i,t,e,n,s,r,o,a,c,l){let u=i.n,f=(r-o)/Math.max(.01,s-n);for(let d=0;d<=a;d++){let h=d/a*Math.PI*2,p=Math.cos(h),y=Math.sin(h),g=(a-d)/a*Math.PI*2*Math.max(r,o),m=new j(p,f,y).normalize();i.v({position:[t+p*r,n,e+y*r],normal:[m.x,m.y,m.z],uv:[g,c.v0||0],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??Ee.gen}),i.v({position:[t+p*o,s,e+y*o],normal:[m.x,m.y,m.z],uv:[g,(c.v0||0)+s-n],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??Ee.gen})}for(let d=0;d<a;d++){let h=u+d*2;i.quad(h,h+1,h+3,h+2)}l&&Qe(i,Array.from({length:a},(d,h)=>{let p=h/a*Math.PI*2;return[t+Math.cos(p)*o,s,e+Math.sin(p)*o]}),{...c,up:1})}function ci(i,t,e,n=[1,1,1]){let s=new j(...t[0]),r=new j(...t[1]),o=new j(...t[2]),a=r.sub(s).cross(o.sub(s)).normalize(),c=t;a.y<-.01&&(a.negate(),c=[...t].reverse());let l=i.n;for(let u of c)i.v({position:u,normal:[a.x,a.y,a.z],aTyp:e,aCol:n});for(let u=1;u<c.length-1;u++)i.tri(l,l+u,l+u+1)}var Gt=(i,t)=>[i[0],t,i[1]];function wo(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[(s+e-1)%e],o=i[s],a=i[(s+1)%e],c=Mi(r,o),l=Mi(o,a),u=t[(s+e-1)%e],f=t[s],d=gt(o,c,-u),h=gt(o,l,-f),p=Mn(qe(o,r)),y=Mn(qe(a,o)),g=p[0]*y[1]-p[1]*y[0];if(Math.abs(g)<.001){n.push(d);continue}let m=qe(h,d),R=(m[0]*y[1]-m[1]*y[0])/g;n.push(gt(d,p,R))}return n}function mh(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=t[r],a=i[r];if(!o){s.push(a);continue}let c=gt(a,Mn(qe(i[(r+n-1)%n],a)),o),l=gt(a,Mn(qe(i[(r+1)%n],a)),o);for(let u=0;u<=e;u++){let f=u/e;s.push(ze(ze(c,a,f),ze(a,l,f),f))}}return s}var Yr=(i,t,e)=>{let n=-1e9,s=0,r=i.pts,o=i.nrm;for(let a=0;a<r.length;a++){let c=(t-r[a][0])*o[a][0]+(e-r[a][1])*o[a][1];c>n&&(n=c,s=a)}return i.k=s,n};function Yn(i,t){let e={pts:i,nrm:i.map((r,o)=>Mi(r,i[(o+1)%i.length])),...t},n=i.map(r=>r[0]),s=i.map(r=>r[1]);return e.bb=[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)],e}var Eo=class i{constructor(t){this.c=t,this.m=new Map}add(t,e,n){let s=this.c;for(let r=Math.floor((e[0]-n)/s);r<=Math.floor((e[2]+n)/s);r++)for(let o=Math.floor((e[1]-n)/s);o<=Math.floor((e[3]+n)/s);o++){let a=r*4096+o;this.m.has(a)||this.m.set(a,[]),this.m.get(a).push(t)}}at(t,e){return this.m.get(Math.floor(t/this.c)*4096+Math.floor(e/this.c))||i.E}};Eo.E=[];var pf=["#c9a36a","#b0705a","#d8c39a","#8f9a86","#c98a63","#9a5a4a","#d9cdb8","#7d8d97","#c2a88c","#b8bfae","#d2a24f","#94625a"].map(Oe),qa=["#8c5140","#744435","#966350","#64483e"].map(Oe),Uv=[[Ee.tile,Oe("#7a3b2a")],[Ee.tile,Oe("#3b3a3e")],[Ee.metal,Oe("#3e4448")],[Ee.metal,Oe("#5f8f7c")],[Ee.tile,Oe("#5b2f26")]],Nv=["#d9dbdd","#1c1f24","#5e646c","#7a1f1c","#274a6b","#c9c4b8","#2f4a3c"].map(Oe);function gf(){let i={polys:[],slabs:[],lamps:[],trees:[],parked:[],chunks:new Map,signs:new $e(Dv),surf:new $e(df),marks:new $e(df),glow:[],places:[],bulbs:[],posts:So()},t=(v,x)=>[v*Cv+13*Math.sin(x*.9+v*.45)+7*Math.sin(x*1.7),x*gh+15*Math.sin(v*.72+.6)+8*Math.sin(v*1.5+x*.8)];i.node=t;let e=v=>[7,6.5,6,8.5,7,9.5,9][v],n=v=>[6.5,7.5,6,6.5,6,7.5,6,7.5,6,6.5][v],s=(v,x)=>v>=0&&v<=_i&&x>=0&&x<=Ze,r=(v,x)=>s(v,x)&&s(v+1,x)&&!(x===3&&v===0)?e(x):0,o=(v,x)=>s(v,x)&&s(v,x+1)?n(v):0;Object.assign(i,{hE:r,vE:o});let a=(v,x)=>{let T=(v+2>>1)+","+(x+2>>1);return i.chunks.has(T)||i.chunks.set(T,So()),i.chunks.get(T)},c=v=>v.detail||(v.detail=So());function l(){let v=Qn();return v<.55?{sty:Ee.plaster,col:xs(pf),bay:jn(2.3,3),fh:3.6,floors:4+(Qn()*2|0),gf:4.4}:v<.78?{sty:Ee.brick,col:xs(qa),bay:jn(2.4,3.1),fh:3.4,floors:4+(Qn()*3|0),gf:4.2}:v<.9?{sty:Ee.funkis,col:xs([Oe("#d8d6cf"),Oe("#b9bdb9"),Oe("#cbb892")]),bay:3.2,fh:3.2,floors:5+(Qn()*2|0),gf:4}:{sty:Ee.glass,col:xs([Oe("#33414a"),Oe("#4a4038"),Oe("#2c3338")]),bay:1.5,fh:3.5,floors:6+(Qn()*2|0),gf:4.4}}function u(v,x,T,N,I,k,q){let L=Math.floor(Qn()*900)+1,G=k.gf+k.fh*k.floors,A=.1,B={...k,seed:L,base:A},W=Mi(x,T),X=ts(qe(T,x)),it=k.sty===Ee.glass||k.sty===Ee.funkis;qn(v,x,T,A,A+G,B);let ht={sty:k.sty===Ee.brick?Ee.blindBrick:Ee.blind,col:k.col.map(V=>V*.8),seed:L};q?qn(v,T,I,A,A+G,ht):qn(v,T,N,A,A+G,ht),q||qn(v,N,I,A,A+G,{...B,seed:L+2e3}),qn(v,I,x,A,A+G,ht);let U=A+G,w=Mn(qe(T,x)),z=ze(x,T,.5),H=k.col.map(V=>Math.min(1,V*1.15+.04)),K=(V,E,Y,Q)=>Xn(v,[z[0]+W[0]*Y*.5,V,z[1]+W[1]*Y*.5],w,[X/2+(it?0:.06),E/2,Y/2],{col:Q,par:[0,.8,0,0]});it?K(U+.25,.5,.06,[.12,.12,.13]):(K(U-.2,.55,.5,H),K(U-.65,.2,.28,H),K(A+k.gf-.02,.22,.2,H));let $=xs(Uv),tt=jn(3.2,5);if(q){let V=gt(z,W,-1.2),E=Math.min(2.6,X*.34),Y=H;bn(v,V[0],V[1],A+k.gf+k.fh,U+2.6,E,E,14,{sty:k.sty,col:Y,par:[E*2*Math.PI/8,k.fh,9,L],v0:k.gf+k.fh}),bn(v,V[0],V[1],A+k.gf+k.fh-1.4,A+k.gf+k.fh,.4,E,14,{col:Y});let Q=Oe("#4f8f7a"),ft={sty:Ee.metal,col:Q,par:[.6,.5,0,0]};bn(v,V[0],V[1],U+2.6,U+3,E+.3,E+.3,14,{col:Y},!0),bn(v,V[0],V[1],U+3,U+5,E+.15,E*.72,14,ft),bn(v,V[0],V[1],U+5,U+7.6,E*.72,.1,14,ft),bn(v,V[0],V[1],U+7.4,U+10,.06,.03,6,{col:[.4,.35,.2],par:[1,.4,0,0]});let wt=Gt(ze(z,I,.45),U+tt),Nt={sty:$[0],col:$[1],up:1};Qe(v,[Gt(x,U),Gt(T,U),wt],Nt),Qe(v,[Gt(T,U),Gt(I,U),wt],Nt),Qe(v,[Gt(I,U),Gt(x,U),wt],Nt)}else if(it){Qe(v,[Gt(x,U),Gt(T,U),Gt(N,U),Gt(I,U)],{col:[.16,.16,.17],up:1,par:[0,.9,0,0]});let V=ze(z,ze(I,N,.5),.5);Xn(v,[V[0],U+1.2,V[1]],w,[X*.22,1.2,2.4],{col:[.3,.31,.32],par:[.3,.6,0,0]})}else{let V=Gt(ze(x,I,.5),U+tt),E=Gt(ze(T,N,.5),U+tt),Y={sty:$[0],col:$[1],up:1},Q=gt(x,W,.35),ft=gt(T,W,.35);Qe(v,[Gt(Q,U+.02),Gt(ft,U+.02),E,V],Y),Qe(v,[Gt(I,U),Gt(N,U),E,V],Y),Qe(v,[Gt(x,U),V,Gt(I,U)],{col:ht.col,sty:ht.sty}),Qe(v,[Gt(N,U),E,Gt(T,U)],{col:ht.col,sty:ht.sty});let wt=Math.floor(X/5);for(let O=0;O<wt;O++)if(Qn()<.8){let C=gt(gt(x,w,(O+.5)*X/wt),W,-1.5),st=gt(C,w,-.75),vt=gt(C,w,.75),Z=gt(C,W,-2.2),rt={sty:Ee.funkis,col:H,bay:1.5,fh:1.7,floors:1,seed:L+O+4e3},St=gt(st,W,.5),_t=gt(vt,W,.5);qn(v,St,_t,U+.5,U+2.2,rt);let Et=gt(st,W,-2),Rt=gt(vt,W,-2);qn(v,_t,Rt,U+.5,U+2.2,ht),qn(v,Et,St,U+.5,U+2.2,ht);let Mt=Gt(gt(C,W,.65),U+2.95),dt=Gt(Z,U+2.95);Qe(v,[Gt(gt(St,W,.1),U+2.2),Mt,dt,Gt(Et,U+2.2)],Y),Qe(v,[Gt(gt(_t,W,.1),U+2.2),Mt,dt,Gt(Rt,U+2.2)],Y),Qe(v,[Gt(St,U+2.2),Gt(_t,U+2.2),Gt(gt(C,W,.5),U+2.95)].reverse(),{col:H})}let Nt=ze(x,I,.5),Ft=gt(Nt,w,X*jn(.2,.8));Xn(v,[Ft[0],U+tt+.5,Ft[1]],w,[.6,1.2,.45],{sty:Ee.blindBrick,col:qa[1]})}let mt=c(v);if(!q&&(k.sty===Ee.glass||f(L)<.62)){if(Qn()<.75)d(gt(z,W,.14),w,W,A+k.gf-.62,Math.min(X*.7,5.2),.62);else{let V=gt(gt(x,w,X*jn(.25,.75)),W,.75);d(V,W,[-w[0],-w[1]],4.3,1.3,.3,!0),d(V,[-W[0],-W[1]],w,4.3,1.3,.3,!0,i.signs.lastS)}if(i.glow.push([z[0]+W[0]*2.2,z[1]+W[1]*2.2,X*.42,[1,.62,.32],.42]),Qn()<.4){let V=gt(x,w,.6),E=gt(T,w,-.6),Y=xs([Oe("#8c2f22"),Oe("#24463d"),Oe("#c8b590"),Oe("#26364d")]);Qe(mt,[Gt(gt(V,W,.1),3.6),Gt(gt(E,W,.1),3.6),Gt(gt(E,W,1.4),2.75),Gt(gt(V,W,1.4),2.75)],{col:Y,up:1,par:[0,.95,0,0]}),Qe(mt,[Gt(gt(V,W,.1),3.58),Gt(gt(E,W,.1),3.58),Gt(gt(E,W,1.4),2.73),Gt(gt(V,W,1.4),2.73)],{col:Y.map(Q=>Q*.5),up:-1,par:[0,.95,0,0]})}}if(!q&&!it&&Qn()<.45){let V=Math.max(1,Math.round(X/k.bay)),E=X/V,Y=Qn()*V|0;for(let Q=1;Q<k.floors;Q++){let ft=gt(gt(x,w,(Y+.5)*E),W,.5),wt=A+k.gf+k.fh*Q+.2;Xn(mt,[ft[0],wt,ft[1]],w,[1.1,.09,.5],{col:H});for(let Ft of[-1,1])Xn(mt,[ft[0]+w[0]*Ft*1.05,wt+.55,ft[1]+w[1]*Ft*1.05],w,[.03,.5,.48],{col:[.02,.02,.022],par:[.5,.5,0,0]});let Nt=gt(ft,W,.47);for(let Ft=-4;Ft<=4;Ft++)Xn(mt,[Nt[0]+w[0]*Ft*.26,wt+.52,Nt[1]+w[1]*Ft*.26],w,[.018,.5,.018],{col:[.02,.02,.022],par:[.5,.5,0,0],nobot:!0});Xn(mt,[Nt[0],wt+1.03,Nt[1]],w,[1.1,.03,.03],{col:[.02,.02,.022],par:[.5,.5,0,0]})}}return G}let f=v=>{let x=Math.sin(v*91.17)*43758.5;return x-Math.floor(x)};function d(v,x,T,N,I,k,q,L){let G=i.signs,A=L??Qn()*ph.length|0;G.lastS=A;let B=A%2*.5,W=1-(A>>1)/12,X=W-1/12,it=[T[0],0,T[1]],ht=jn(.7,1.3),U=I/2,w=(H,K)=>q?[v[0]+x[0]*K*k,N-H*U,v[1]+x[1]*K*k]:[v[0]+x[0]*H*U,N+K*k/2,v[1]+x[1]*H*U],z=G.v({position:w(1,-1),normal:it,uv:[B,X],aK:ht});G.v({position:w(-1,-1),normal:it,uv:[B+.5,X],aK:ht}),G.v({position:w(-1,1),normal:it,uv:[B+.5,W],aK:ht}),G.v({position:w(1,1),normal:it,uv:[B,W],aK:ht}),G.quad(z,z+1,z+2,z+3)}let h=(v,x)=>x===Ze-1&&v>=4&&v<=6?"barcode":v===2&&x===Ze-1?"radhus":v===0&&(x===2||x===3)?"palace":v===5&&x===1||v===7&&x===3||v===3&&x===3?"park":"block",p=[];for(let v=-1;v<Ze;v++)for(let x=-1;x<=_i;x++){let T=[t(x,v),t(x+1,v),t(x+1,v+1),t(x,v+1)];x===-1&&(T[0]=[T[1][0]-62,T[1][1]],T[3]=[T[2][0]-62,T[2][1]]),x===_i&&(T[1]=[T[0][0]+62,T[0][1]],T[2]=[T[3][0]+62,T[3][1]]),v===-1&&(T[0]=[T[3][0],T[3][1]-62],T[1]=[T[2][0],T[2][1]-62]),v===-1&&x===-1&&(T[2]=gt(T[2],[-9,-9])),v===-1&&x===_i&&(T[3]=gt(T[3],[9,-9]));let N=[r(x,v),o(x+1,v),r(x,v+1),o(x,v)];p.push({i:x,j:v,q:T,w:N,k:s(x,v)&&s(x+1,v+1)?h(x,v):"block"})}for(let v of p){let{i:x,j:T,w:N}=v,I=a(x,T),k=wo(v.q,N),q=X=>N[(X+3)%4]>0&&N[X]>0,L=mh(k,[0,1,2,3].map(X=>q(X)?6.5:0),6);v.slab=k;let G=v.k==="park"||v.k==="palace"?cn.grass:cn.paving,A=mh(wo(k,N.map(X=>X?.32:0)),[0,1,2,3].map(X=>q(X)?6.25:0),6),B=[0,1].map(X=>k.reduce((it,ht)=>it+ht[X],0)/4);if(G===cn.grass){let X=mh(wo(k,N.map(it=>it?3.6:0)),[0,1,2,3].map(it=>q(it)?6:0),6);for(let it=0;it<A.length;it++){let ht=(it+1)%A.length;ci(i.surf,[Gt(A[it],.13),Gt(A[ht],.13),Gt(X[ht],.13),Gt(X[it],.13)],cn.paving)}ci(i.surf,X.map(it=>Gt(it,.13)),cn.grass)}else ci(i.surf,A.map(X=>Gt(X,.13)),G);for(let X=0;X<L.length;X++){let it=(X+1)%L.length,ht=L[X],U=L[it];ci(i.surf,[Gt(ht,.13),Gt(U,.13),Gt(A[it],.13),Gt(A[X],.13)],cn.kerb);let w=Mi(ht,U),z=i.surf.n;for(let[H,K]of[[U,0],[ht,0],[ht,.13],[U,.13]])i.surf.v({position:Gt(H,K),normal:[w[0],0,w[1]],aTyp:cn.kerb,aCol:[1,1,1]});i.surf.quad(z,z+1,z+2,z+3)}i.slabs.push(Yn(L));let W=wo(k,N.map(X=>X?ff:0));if(v.inn=W,v.ctr=B,v.k==="block"){let X=[0,1,2,3].map(w=>q(w)?jn(9,11):0),it=12.5,ht=wo(W,N.map(w=>w?it:0)),U=[];for(let w=0;w<4;w++){let z=W[w],H=W[(w+1)%4],K=Mn(qe(H,z)),$=gt(z,K,X[w]),tt=gt(H,K,-X[(w+1)%4]);if(X[w]){let Q=Mn(qe(W[(w+3)%4],z)),ft=gt(z,Q,X[w]),wt=l();wt.sty!==Ee.brick&&(wt={sty:Ee.plaster,col:xs(pf),bay:2.5,fh:3.6,floors:5,gf:4.4}),u(I,ft,$,$,ht[w],wt,!0),U.push(ft)}if(U.push($),X[(w+1)%4]===0&&U.push(tt),!N[w])continue;let mt=ht[w],nt=ht[(w+1)%4],V=ts(qe(tt,$)),E=Math.max(1,Math.round(V/jn(14,19))),Y=[0];for(let Q=1;Q<E;Q++)Y.push((Q+jn(-.18,.18))/E);Y.push(1);for(let Q=0;Q<E;Q++)u(I,ze($,tt,Y[Q]),ze($,tt,Y[Q+1]),ze(mt,nt,Y[Q+1]),ze(mt,nt,Y[Q]),l())}i.polys.push(Yn(U.filter((w,z)=>ts(qe(w,U[(z+1)%U.length]))>.05),{top:26,solid:!0}))}if(v.k==="barcode"){let[X,it,ht,U]=W,w=3;for(let z=0;z<w;z++){let H=(z+.04)/w,K=(z+.72+.1*f(x*3+z))/w,$=[52,66,44,72,58,40,63,49,69][((x-4)*3+z)%9],tt=[ze(X,it,H),ze(X,it,K),ze(U,ht,K),ze(U,ht,H)],mt=xs([Oe("#e6e4df"),Oe("#1d1e21"),Oe("#6b4030"),Oe("#d4d2cc"),Oe("#3b4a55")]),nt={sty:z%3===1?Ee.glass:Ee.barcode,col:mt,bay:1.35,fh:3.7,floors:$/3.7|0,seed:5e3+x*10+z,base:.1};for(let Q=0;Q<4;Q++)qn(I,tt[Q],tt[(Q+1)%4],.1,$,nt);Qe(I,tt.map(Q=>Gt(Q,$)),{col:[.2,.2,.2],up:1,par:[0,.9,0,0]});let V=ze(ze(tt[0],tt[1],.5),ze(tt[2],tt[3],.5),.5);Xn(I,[V[0],$+1.6,V[1]],Mn(qe(tt[1],tt[0])),[5,1.6,9],{col:[.25,.26,.28],par:[.4,.5,0,0]}),i.polys.push(Yn(tt,{top:$,solid:!0}));let E=Mi(tt[2],tt[3]),Y=ze(tt[2],tt[3],.5);i.glow.push([Y[0]+E[0]*3,Y[1]+E[1]*3,9,[1,.75,.5],.5])}}if(v.k==="radhus"){let X=Mn(qe(W[1],W[0])),it=[-X[1],X[0]],ht=gt(B,it,-8),U=(H,K,$,tt,mt,nt,V)=>{let E=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Y,Q])=>gt(gt(ht,X,H+Y*$),it,K+Q*tt));for(let Y=0;Y<4;Y++)qn(I,E[Y],E[(Y+1)%4],.1,mt,{sty:nt,col:qa[0],bay:V,fh:4,floors:mt/4|0,seed:7e3+H,base:.1});return Qe(I,E.map(Y=>Gt(Y,mt)),{col:[.18,.1,.08],up:1}),i.polys.push(Yn(E,{top:mt,solid:!0})),E};U(0,6,15,12,21,Ee.brick,3),U(-22,-4,8.5,13,58,Ee.brick,4.2),U(22,-4,8.5,13,62,Ee.brick,4.2);let w=gt(gt(ht,X,22),it,9.2);bn(I,0,0,0,0,0,0,3,{col:[0,0,0]});let z=Array.from({length:28},(H,K)=>{let $=K/28*6.283;return[w[0]+X[0]*Math.cos($)*4.6,50+Math.sin($)*4.6,w[1]+X[1]*Math.cos($)*4.6]});Qe(I,z,{col:Oe("#ffd9a0"),sty:Ee.emi,par:[.55,0,0,0]});for(let[H,K,$]of[[1,3.8,.16],[2.5,2.6,.22]]){let tt=[Math.cos(H),Math.sin(H)],mt=[-tt[1],tt[0]],nt=gt(w,it,.06),V=(E,Y)=>[nt[0]+X[0]*(tt[0]*Y+mt[0]*E),50+tt[1]*Y+mt[1]*E,nt[1]+X[1]*(tt[0]*Y+mt[0]*E)];Qe(I,[V(-$,-.5),V($,-.5),V($,K),V(-$,K)],{col:[.01,.01,.01]})}i.places.push(["R\xE5dhuset",ht[0],ht[1],48]);for(let H of[-1,1])for(let K=0;K<2;K++)i.trees.push([...gt(gt(B,X,H*(30-K*12)),it,27),1])}if(v.k==="park"){let X=Mn(qe(W[1],W[0])),it=[-X[1],X[0]],ht=x===5;for(let[U,w]of[[X,it],[it,X]]){let z=gt(B,U,-60),H=gt(B,U,60);kv(i,W,z,H,w,2.4)}for(let U=0;U<26;U++){let w=gt(gt(B,X,jn(-36,36)),it,jn(-29,29)),z=qe(w,B),H=Math.abs(z[0]*X[0]+z[1]*X[1]),K=Math.abs(z[0]*it[0]+z[1]*it[1]);H>5&&K>5&&i.trees.every($=>Math.hypot($[0]-w[0],$[1]-w[1])>6)&&i.trees.push([...w,jn(.85,1.35)])}if(bn(I,B[0],B[1],.13,.9,3.4,3.2,24,{col:[.36,.35,.34]},!0),bn(I,B[0],B[1],.9,1.7,2.1,1.9,24,{col:[.36,.35,.34]},!0),ht)for(let U=0;U<9;U++)bn(I,B[0],B[1],1.7+U*1.3,3+U*1.3,1.05-U*.05+U%2*.12,1.05-U*.05,10,{col:[.42,.41,.4]},U===8);else bn(I,B[0],B[1],1.7,4.6,.7,.5,12,{col:[.3,.3,.3]},!0),bn(I,B[0],B[1],4.6,6.6,.45,.25,10,{col:Oe("#4f8f7a"),par:[.7,.5,0,0]},!0);i.polys.push(Yn(Array.from({length:10},(U,w)=>[B[0]+Math.cos(w*.6283)*3.4,B[1]+Math.sin(w*.6283)*3.4]),{top:14})),i.places.push([ht?"Vigelandsparken":x===3?"Studenterlunden":"Sofienbergparken",B[0],B[1],34])}}{let v=t(0,3),x=t(1,3),T=Mn(qe(x,v)),N=[-T[1],T[0]],I=gt(v,T,41),k=a(0,3),q=Oe("#e3c98d"),L=(A,B,W,X,it,ht={})=>{let U=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([tt,mt])=>gt(gt(I,T,A+tt*W),N,B+mt*X));for(let tt=0;tt<4;tt++)qn(k,U[tt],U[(tt+1)%4],.1,it,{sty:Ee.palace,col:q,bay:3,fh:4.6,floors:3,seed:8001,base:.1,...ht});let w=2.4,z=U.map(tt=>Gt(tt,it)),H=Gt(gt(gt(I,T,A),N,B-X+W),it+w),K=Gt(gt(gt(I,T,A),N,B+X-W),it+w),$={sty:Ee.metal,col:Oe("#50565a"),up:1};Qe(k,[z[0],z[1],H],$),Qe(k,[z[1],z[2],K,H],$),Qe(k,[z[2],z[3],K],$),Qe(k,[z[3],z[0],H,K],$);for(let tt=0;tt<4;tt++){let mt=U[tt],nt=U[(tt+1)%4],V=Mn(qe(nt,mt)),E=ze(mt,nt,.5),Y=Mi(mt,nt);Xn(k,[E[0]+Y[0]*.3,it-.2,E[1]+Y[1]*.3],V,[ts(qe(nt,mt))/2+.5,.4,.4],{col:[.75,.7,.6]})}i.polys.push(Yn(U,{top:it+2,solid:!0}))};L(-8,0,8,42,15),L(-16,-34,14,8,15),L(-16,34,14,8,15);for(let A=-3;A<=3;A++){let B=gt(gt(I,T,5),N,A*3);bn(k,B[0],B[1],5,14,.55,.48,12,{col:[.78,.74,.66]})}{let A=gt(I,T,2.8);Xn(k,[A[0],2.6,A[1]],T,[3,2.5,11],{col:[.72,.68,.58]}),Xn(k,[A[0],14.6,A[1]],T,[3,.7,11],{col:[.78,.74,.66]});let B=gt(I,T,5.8),W=[gt(B,N,-11),gt(B,N,11)];Qe(k,[Gt(W[0],15.3),Gt(W[1],15.3),Gt(B,18.6)].reverse(),{col:[.78,.74,.66]}),Qe(k,[Gt(W[0],15.3),Gt(B,18.6),Gt(I,18.6),Gt(gt(I,N,-11),15.3)],{sty:Ee.metal,col:Oe("#50565a"),up:1}),Qe(k,[Gt(W[1],15.3),Gt(B,18.6),Gt(I,18.6),Gt(gt(I,N,11),15.3)],{sty:Ee.metal,col:Oe("#50565a"),up:1}),i.polys.push(Yn([[-1,-1],[1,-1],[1,1],[-1,1]].map(([X,it])=>gt(gt(I,T,3+X*3),N,it*11)),{top:19,solid:!0}))}ci(i.marks,[gt(gt(I,T,6),N,-24),gt(gt(I,T,46),N,-9),gt(gt(I,T,46),N,9),gt(gt(I,T,6),N,24)].map(A=>Gt(A,.16)),cn.cobble,[1.25,1.1,.92]);let G=gt(I,T,27);bn(k,G[0],G[1],.13,3.6,1.8,1.4,4,{col:[.34,.33,.32]},!0),bn(k,G[0],G[1],3.6,5.6,.55,.7,8,{col:Oe("#4f8f7a"),par:[.7,.5,0,0]},!0),i.polys.push(Yn(Array.from({length:8},(A,B)=>[G[0]+Math.cos(B*.785)*1.8,G[1]+Math.sin(B*.785)*1.8]),{top:6}));for(let A=0;A<90;A++){let B=jn(-32,44),W=jn(-72,72);if(B>2&&Math.abs(W)<28||Math.abs(W)<48&&B<6)continue;let X=gt(gt(I,T,B),N,W);Fv(p,X,5)&&i.trees.every(it=>Math.hypot(it[0]-X[0],it[1]-X[1])>6.5)&&i.trees.push([...X,jn(.9,1.5)])}for(let A of[-36,-24,-13,13,24,36]){let B=gt(gt(I,T,9),N,A);i.glow.push([B[0],B[1],13,[1,.78,.5],.85])}for(let A of[-1,1])for(let B of[16,34])mf(i,gt(gt(I,T,B),N,A*15),[-N[0]*A,-N[1]*A]);i.places.push(["Slottet",gt(I,T,16)[0],gt(I,T,16)[1],46])}let y=[];for(let v=0;v<=_i;v++){let x=t(v,Ze),T=t(Math.max(0,v-1),Ze),N=t(Math.min(_i,v+1),Ze),I=Mi(N,T);y.push([gt(x,I,e(Ze)),gt(x,I,e(Ze)+27)])}{let v=y[0],x=y[_i];y.unshift([[v[0][0]-60,v[0][1]],[v[1][0]-60,v[1][1]]]),y.push([[x[0][0]+60,x[0][1]],[x[1][0]+60,x[1][1]]])}i.coast=y;for(let v=0;v<y.length-1;v++){let[x,T]=y[v],[N,I]=y[v+1],k=Mn(qe(T,x)),q=Mn(qe(I,N)),L=6;for(let B=0;B<L;B++){let W=B/L,X=(B+1)/L,it=ze(x,T,W),ht=ze(N,I,W),U=ze(N,I,X),w=ze(x,T,X);ci(i.surf,[Gt(it,.13),Gt(ht,.13),Gt(U,.13),Gt(w,.13)],B===0||B===L-1?cn.kerb:cn.paving)}for(let[B,W,X,it,ht]of[[x,N,0,.13,cn.kerb],[I,T,-5,.13,cn.quay]]){let U=Mi(B,W),w=i.surf.n,z=ht===cn.kerb?[W,B]:[W,B],H=(ht===cn.kerb,U);for(let[K,$]of[[z[0],X],[z[1],X],[z[1],it],[z[0],it]])i.surf.v({position:Gt(K,$),normal:[H[0],0,H[1]],aTyp:ht,aCol:[1,1,1]});i.surf.quad(w,w+1,w+2,w+3)}ci(i.surf,[Gt(T,-2.7),Gt(I,-2.7),Gt(gt(I,q,60),-9),Gt(gt(T,k,60),-9)],cn.seabed),i.slabs.push(Yn([x,N,I,T]));let G=ts(qe(I,T)),A=Math.floor(G/9);for(let B=0;B<A;B++){let W=gt(ze(T,I,(B+.5)/A),k,-.7);bn(i.posts,W[0],W[1],.13,.62,.16,.2,8,{col:[.03,.03,.032],par:[.6,.5,0,0]},!0)}}i.land=(v,x)=>{for(let T=0;T<y.length-1;T++){let N=y[T][1],I=y[T+1][1];if(v>=N[0]&&v<=I[0])return x<N[1]+(I[1]-N[1])*(v-N[0])/(I[0]-N[0])}return x<y[0][1][1]},i.minX=t(0,3)[0]-60,i.maxX=t(_i,3)[0]+60;for(let v of[0,1]){let x=t(v?_i:0,Ze),T=t(v?_i:0,Ze-1),N=x[0]+(v?15:-60),I=a(v?_i:-1,Ze),k=[[N,x[1]-12],[N+45,x[1]-12],[N+45,x[1]+33],[N,x[1]+33]];for(let q=0;q<4;q++)qn(I,k[q],k[(q+1)%4],.1,16,{sty:Ee.brick,col:qa[2],bay:3.4,fh:4,floors:4,seed:9e3+v,base:.1});Qe(I,k.map(q=>Gt(q,16)),{col:[.2,.18,.17],up:1}),i.polys.push(Yn(k,{top:16,solid:!0}))}i.patches=[];{let v=y[6][1],x=y[7][1],T=Mn(qe(x,v)),N=[-T[1],T[0]],I=gt(ze(v,x,.5),N,-1.5),k=a(5,Ze),q=(it,ht)=>gt(gt(I,T,it),N,ht),L=(it,ht,U)=>Gt(q(it,ht),U),G=Oe("#ece9e2");i.opera={o:I,u:T,v:N};let A=(it,ht,U,w,z,H,K=6)=>{i.patches.push({x0:it,x1:ht,z0:U,z1:w,h0:z,k:(H-z)/(w-U)});let $=Math.max(2,Math.round((ht-it)/8));for(let tt=0;tt<K;tt++)for(let mt=0;mt<$;mt++){let nt=tt/K,V=(tt+1)/K,E=it+(ht-it)*mt/$,Y=it+(ht-it)*(mt+1)/$,Q=wt=>z+(H-z)*wt,ft=wt=>U+(w-U)*wt;ci(i.surf,[L(E,ft(nt),Q(nt)),L(Y,ft(nt),Q(nt)),L(Y,ft(V),Q(V)),L(E,ft(V),Q(V))],cn.marble)}},B=9.13;A(-20,20,0,20,.14,.14,3),A(-46,-20,0,46,.14,B),A(20,46,0,46,.14,B),A(-46,46,46,62,B,B,2),A(-20,20,20,46,B+.02,B+.02,3),A(-46,46,62,110,B,-4,8);let W=(it,ht)=>{let U=[L(it,0,-5),L(it,110,-5),L(it,62,B),L(it,46,B),L(it,0,.14)],w=[T[0]*ht,0,T[1]*ht],z=i.surf.n;for(let H of ht<0?U:[...U].reverse())i.surf.v({position:H,normal:w,aTyp:cn.marble,aCol:[.9,.9,.9]});for(let H=1;H<4;H++)i.surf.tri(z,z+H,z+H+1)};W(-46,-1),W(46,1);for(let it of[-1,1]){let ht=q(20*it,20),U=q(20*it,46);it<0?qn(k,ht,U,.1,B,{sty:Ee.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1}):qn(k,U,ht,.1,B,{sty:Ee.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1})}qn(k,q(-20,20),q(20,20),.1,B-.9,{sty:Ee.glass,col:[.45,.46,.46],bay:1.7,fh:8.4,floors:1,seed:8600,base:.1});{let it=q(0,19.2);Xn(k,[it[0],B-.42,it[1]],T,[20,.45,1.4],{col:G,par:[0,.35,0,0]})}let X=[[-15,30],[15,30],[15,58],[-15,58]].map(it=>q(...it));for(let it=0;it<4;it++)qn(k,X[it],X[(it+1)%4],B,B+12,{sty:Ee.metal,col:Oe("#c9cbcc"),seed:1});Qe(k,X.map(it=>Gt(it,B+12)),{col:G,up:1}),i.polys.push(Yn(X,{top:B+12,bot:B-1,solid:!0}));{let it=q(0,12);i.glow.push([it[0],it[1],16,[1,.7,.4],.9]),i.places.push(["Operahuset",q(0,30)[0],q(0,30)[1],52])}{let it=y[8][1],ht=y[9][1],U=Mn(qe(ht,it)),w=[-U[1],U[0]],z=gt(ze(it,ht,.42),w,-13),H=44,K=a(8,Ze),$=[[-13,-8],[13,-8],[13,8],[-13,8]].map(([nt,V])=>gt(gt(z,U,nt),w,V));for(let nt=0;nt<4;nt++)qn(K,$[nt],$[(nt+1)%4],.1,H,{sty:Ee.barcode,col:Oe("#a9b3b5"),bay:2.2,fh:1.6,floors:27,seed:8700,base:.1});let tt=$.map(nt=>gt(nt,U,5)),mt={sty:Ee.glass,col:Oe("#8b989c"),par:[2.2,1.6,9,8701]};for(let nt=0;nt<4;nt++){let V=(nt+1)%4;Qe(K,[Gt($[V],H),Gt($[nt],H),Gt(tt[nt],H+16),Gt(tt[V],H+16)],mt)}Qe(K,tt.map(nt=>Gt(nt,H+16)),{col:[.3,.3,.3],up:1}),i.polys.push(Yn($,{top:H,solid:!0})),i.places.push(["MUNCH",z[0],z[1],34])}i.places.push(["Barcode",t(5,Ze-1)[0],t(5,Ze-1)[1]+42,60])}let g=40;{let v=i.minX-g,x=i.maxX+g,T=t(4,0)[1]-110,N=24;for(let I=v;I<x;I+=N)for(let k=T;k<Ze*gh+60;k+=N){let q=[[I,k],[I+N,k],[I+N,k+N],[I,k+N]];if(q.every(G=>!i.land(G[0],G[1]+14)))continue;let L=q.map(G=>{let A=G[1];for(let B=0;B<y.length-1;B++){let W=y[B][0],X=y[B+1][0];G[0]>=W[0]&&G[0]<=X[0]&&(A=Math.min(A,W[1]+(X[1]-W[1])*(G[0]-W[0])/(X[0]-W[0])+4))}return[G[0],A]});ci(i.surf,[L[0],L[1],L[2],L[3]].map(G=>Gt(G,0)),cn.asphalt)}}let m=(v,x,T,N,I,k)=>{let q=Mi(v,x);ci(i.marks,[gt(v,q,T),gt(x,q,T),gt(x,q,-T),gt(v,q,-T)].map(L=>Gt(L,N)),I,k)},R=new Set,M=(v,x)=>[v,x].sort().join("|"),_=[];for(let v=1;v<8;v++)_.push([v,1]);for(let v=1;v<4;v++)_.push([8,v]);for(let v=8;v>1;v--)_.push([v,4]);for(let v=4;v>1;v--)_.push([1,v]);_.forEach((v,x)=>R.add(M(v+"",_[(x+1)%_.length]+"")));let S=i.edges=[];for(let v=0;v<=Ze;v++)for(let x=0;x<=_i;x++)x<_i&&r(x,v)&&S.push({a:[x,v],b:[x+1,v],w:r(x,v),row:v,name:Pv[v]}),v<Ze&&S.push({a:[x,v],b:[x,v+1],w:o(x,v),col:x,name:Iv[x]});for(let v of S){let x=t(...v.a),T=t(...v.b),N=ts(qe(T,x)),I=Mn(qe(T,x)),k=Mi(x,T);v.A=x,v.B=T,v.t=I,v.L=N;let q=(v.row!==void 0?n(v.a[0]):e(v.a[1]))+7,L=(v.row!==void 0?n(v.b[0]):e(v.b[1]))+7;v.c0=q,v.c1=L;let G=R.has(M(v.a+"",v.b+""));if(v.row===3){let W=q-4.5,X=L-4.5,it=6;for(let ht=0;ht<it;ht++)m(gt(x,I,W+(N-W-X)*ht/it),gt(x,I,W+(N-W-X)*(ht+1)/it),v.w-.02,.012,cn.cobble)}else{for(let W=q+2;W<N-L-2;W+=7.5)G||m(gt(x,I,W),gt(x,I,Math.min(W+3.4,N-L)),.07,.014,cn.mark);if(v.row===Ze||v.row===Ze-1)for(let W of[-1,1])m(gt(gt(x,I,q),k,W*(v.w-.45)),gt(gt(T,I,-L),k,W*(v.w-.45)),.06,.014,cn.mark)}for(let[W,X,it]of[[x,1,q],[T,-1,L]]){let ht=gt(W,I,X*(it-2.2)),U=Math.floor(v.w*2/1);if((v.a[0]*7+v.a[1]*3+(X>0?1:2))%3&&v.row!==3)for(let z=0;z<U;z++){let H=gt(ht,k,(z+.5)/U*2*v.w-v.w);m(gt(H,I,-1.5),gt(H,I,1.5),.25,.016,cn.mark)}let w=gt(W,I,X*(it+.1));ci(i.marks,[gt(gt(w,k,X*.1),I,-.2),gt(gt(w,k,X*(v.w-.3)),I,-.2),gt(gt(w,k,X*(v.w-.3)),I,.2),gt(gt(w,k,X*.1),I,.2)].map(z=>Gt(z,.015)),cn.mark)}let A=Math.max(2,Math.round(N/27));for(let W=0;W<A;W++){let X=gt(x,I,(W+.5)*N/A);if(v.row===Ze||v.row===Ze-1||v.row===3)for(let ht of[-1,1]){let U=gt(X,k,ht*(v.w+.7));mf(i,U,[-k[0]*ht,-k[1]*ht])}else i.lamps.push([X[0],7.4,X[1],1]),i.bulbs.push([X[0],7.35,X[1],1]),Xn(i.posts,[X[0],7.62,X[1]],k,[.34,.14,.34],{col:[.03,.03,.03]}),Xn(i.posts,[X[0],8,X[1]],k,[v.w+ff,.014,.014],{col:[.02,.02,.02]})}if(!G&&v.row!==3&&v.row!==Ze){for(let W of[-1,1])for(let X=q+5;X<N-L-5;X+=5.7)if(Qn()<.42){let it=gt(gt(x,I,X),k,W*(v.w-1.15)),ht=Math.atan2(I[0],I[1])+(W<0?0:Math.PI);i.parked.push([it[0],it[1],ht,xs(Nv),Qn()])}}if(v.row===3||v.row===Ze||v.col===1||v.col===5)for(let W of[-1,1])for(let X=q+7;X<N-L-4;X+=13.5)v.row,i.trees.push([...gt(gt(x,I,X),k,W*(v.w+1.25)),jn(.7,.95)])}{let v=_.map(k=>t(...k)),x=v.length,T=[];for(let k=0;k<x;k++){let q=v[(k+x-1)%x],L=v[k],G=v[(k+1)%x],A=Mn(qe(q,L)),B=Mn(qe(G,L)),W=A[0]*B[0]+A[1]*B[1]<-.7,X=W?18:17,it=gt(L,A,X),ht=gt(L,B,X);for(let U=0;U<=10;U++){let w=U/10;T.push(ze(ze(it,L,w),ze(L,ht,w),w))}}let N=[];for(let k=0;k<T.length;k++){let q=T[k],L=T[(k+1)%T.length],G=Math.max(1,Math.round(ts(qe(L,q))/8));for(let A=0;A<G;A++)N.push(ze(q,L,A/G))}i.tram=N;let I=N.map((k,q)=>{let L=N[(q+N.length-1)%N.length],G=N[(q+1)%N.length];return Mi(L,G)});i.tramN=I;for(let k of[-1.75,1.75])for(let q of[-.72,.72])for(let L=0;L<N.length;L++){let G=(L+1)%N.length,A=gt(N[L],I[L],k+q),B=gt(N[G],I[G],k+q),W=.045;ci(i.marks,[gt(A,I[L],W),gt(B,I[G],W),gt(B,I[G],-W),gt(A,I[L],-W)].map(X=>Gt(X,.017)),cn.rail),ci(i.marks,[gt(A,I[L],.11),gt(B,I[G],.11),gt(B,I[G],W),gt(A,I[L],W)].map(X=>Gt(X,.013)),cn.asphalt,[.35,.35,.35])}for(let k of[-1.75,1.75])for(let q=0;q<N.length;q++){let L=(q+1)%N.length,G=gt(N[q],I[q],k),A=gt(N[L],I[L],k),B=ze(G,A,.5),W=Mn(qe(A,G));Xn(i.posts,[B[0],5.9,B[1]],W,[ts(qe(A,G))/2,.012,.012],{col:[.02,.02,.02]})}}i.lamps.push(...[-1,1].flatMap(v=>[8,30,52].map(x=>{let{o:T,u:N,v:I}=i.opera,k=gt(gt(T,N,v*45),I,x);return[k[0],.8+x*.17,k[1],.35]})));let b=new Eo(16),P=new Eo(16);for(let v of i.trees)i.polys.push(Yn(Array.from({length:6},(x,T)=>[v[0]+Math.cos(T*1.047)*.22,v[1]+Math.sin(T*1.047)*.22]),{top:6}));for(let v of i.parked){let x=[Math.sin(v[2]),Math.cos(v[2])],T=[x[1],-x[0]],N=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,q])=>gt(gt([v[0],v[1]],x,q*2.15),T,k*.88)),I=(N[1][0]-N[0][0])*(N[2][1]-N[0][1])-(N[1][1]-N[0][1])*(N[2][0]-N[0][0]);i.polys.push(Yn(I>0?N:N.reverse(),{top:1.4}))}for(let v of i.polys)b.add(v,v.bb,1.5);for(let v of i.slabs)P.add(v,v.bb,.5);let F=i.world={grip:1,dyn:[],patch(v,x,T){let{o:N,u:I,v:k}=i.opera,q=v-N[0],L=x-N[1],G=q*I[0]+L*I[1],A=q*k[0]+L*k[1];if(G<-46||G>46||A<0||A>110)return null;let B=null,W=-99,X=null,it=99;for(let ht of i.patches)if(G>=ht.x0&&G<=ht.x1&&A>=ht.z0&&A<=ht.z1){let U=ht.h0+ht.k*(A-ht.z0);U<=T+.55?U>W&&(W=U,B=ht):U<it&&(it=U,X=ht)}return F.ph=B?W:it,B||X},height(v,x,T=0){if(F.patch(v,x,T))return F.ph;for(let N of P.at(v,x)){let I=Yr(N,v,x);if(I<0)return .13*vh(-I/.22,0,1)}return i.land(v,x)?0:-4},gradient(v,x,T){let N=F.patch(v,x,T);if(!N||!N.k)return[0,0];let I=i.opera.v;return[N.k*I[0],N.k*I[1]]},wallNormal(v,x,T,N,I){let k=0,q=0;for(let G=0;G<16;G++){let A=G*.3927,B=Math.cos(A),W=Math.sin(A);F.height(v+B*.9,x+W*.9,T)-T<.55&&(k+=B,q+=W)}let L=Math.hypot(k,q);if(L<.1){let G=Math.hypot(N,I)||1;return[-N/G,-I/G]}return[k/L,q/L]},car(v,x){let T=null,N=I=>{if(I.top>1.5||I.solid)return;let k=Yr(I,v,x);k<1.15&&(!T||k<T.d)&&(T={d:k})};for(let I of b.at(v,x))N(I);for(let I of F.dyn)Math.abs(I.cx-v)<6&&Math.abs(I.cz-x)<6&&N(I);return T},collide(v,x,T,N,I){let k=null,q=(L,G,A)=>{if(I&&!L.solid&&L.top<=1.5||N>L.top-.3||L.bot!==void 0&&N<L.bot)return;let B=Yr(L,v,x);B<T&&(!k||T-B>k.depth)&&(k={nx:L.nrm[L.k][0],nz:L.nrm[L.k][1],depth:T-B,vx:G,vz:A,p:L})};for(let L of b.at(v,x))q(L,0,0);for(let L of F.dyn)Math.abs(L.cx-v)<20&&Math.abs(L.cz-x)<20&&q(L,L.vx,L.vz);return k},solid(v,x,T,N){for(let I of b.at(v,x))if(I.solid&&N<I.top&&!(I.bot!==void 0&&N<I.bot)&&Yr(I,v,x)<T)return!0;return!1}};return i.street=(v,x)=>{let T=null,N=14;for(let I of S){let k=v-I.A[0],q=x-I.A[1],L=k*I.t[0]+q*I.t[1];if(L<-4||L>I.L+4)continue;let G=Math.abs(k*I.t[1]-q*I.t[0]);G<N&&(N=G,T=I)}return T&&T.name},i.cells=p,i.mkPoly=Yn,i.H=b,zv(i,p),i}function Fv(i,t,e){return i.some(n=>n.k==="palace"&&Yr(Yn(n.inn),t[0],t[1])<-e*.3)}function kv(i,t,e,n,s,r){let o=Yn(t),a=0,c=1,l=qe(n,e);for(let d=0;d<4;d++){let h=o.nrm[d],p=o.pts[d],y=l[0]*h[0]+l[1]*h[1],g=(p[0]-e[0])*h[0]+(p[1]-e[1])*h[1];if(Math.abs(y)<1e-6)continue;let m=g/y;y>0?c=Math.min(c,m):a=Math.max(a,m)}let u=gt(e,l,a),f=gt(e,l,c);ci(i.marks,[gt(u,s,r),gt(f,s,r),gt(f,s,-r),gt(u,s,-r)].map(d=>Gt(d,.15)),cn.paving)}function mf(i,t,e){let n=i.posts,s={col:[.025,.027,.03],par:[.7,.45,0,0]};bn(n,t[0],t[1],.1,.8,.11,.09,8,s),bn(n,t[0],t[1],.8,7.2,.07,.05,8,s);let r=gt(t,e,1.7),o=gt(t,e,.85);Xn(n,[o[0],7.2,o[1]],e,[.9,.035,.035],s),Xn(n,[r[0],7.2,r[1]],e,[.36,.06,.15],s),i.lamps.push([r[0],7.1,r[1],.8]),i.bulbs.push([r[0],7.12,r[1],.8])}function zv(i,t){let e=i.minX-30,n=i.maxX+30,s=i.node(4,0)[1]-95,r=Ze*gh+175,o=1024,a=768,c=(n-e)/o,l=(r-s)/a,u=new Float32Array(o*a*3),f=(S,b,P,F)=>{let v=Math.max(0,(S-P-e)/c|0),x=Math.min(o-1,(S+P-e)/c|0),T=Math.max(0,(b-P-s)/l|0),N=Math.min(a-1,(b+P-s)/l|0);for(let I=T;I<=N;I++)for(let k=v;k<=x;k++){let q=Math.hypot(e+(k+.5)*c-S,s+(I+.5)*l-b);q<P&&F((I*o+k)*3,q)}},d=[1,.66,.34];for(let[S,b,P,F]of i.lamps)f(S,P,24,(v,x)=>{let T=Math.max(b,3),N=F*1.1*T*T*T/Math.pow(x*x+T*T,1.5)*(1-(x/24)**2);for(let I=0;I<3;I++)u[v+I]+=N*d[I]});for(let[S,b,P,F,v]of i.glow)f(S,b,P+3,(x,T)=>{let N=v*(1-T/(P+3))**1.6;for(let I=0;I<3;I++)u[x+I]+=N*F[I]});let h=4,p=o/h,y=a/h,g=new Float32Array(p*y),m=new Float32Array(p*y);for(let S of i.polys)if(S.top>8){let b=Math.max(0,(S.bb[0]-e)/c/h|0),P=Math.min(p-1,(S.bb[2]-e)/c/h|0),F=Math.max(0,(S.bb[1]-s)/l/h|0),v=Math.min(y-1,(S.bb[3]-s)/l/h|0);for(let x=F;x<=v;x++)for(let T=b;T<=P;T++)Yr(S,e+(T+.5)*c*h,s+(x+.5)*l*h)<0&&(g[x*p+T]=Math.max(g[x*p+T],S.top))}for(let S of i.trees){let b=(S[0]-e)/c/h|0,P=(S[1]-s)/l/h|0;b>=0&&P>=0&&b<p&&P<y&&(g[P*p+b]=Math.max(g[P*p+b],4.5))}for(let S=0;S<y;S++)for(let b=0;b<p;b++){if(g[S*p+b]>8){m[S*p+b]=-1;continue}let P=0;for(let F=0;F<12;F++){let v=Math.cos(F*.5236),x=Math.sin(F*.5236),T=0;for(let N=1;N<13;N++){let I=b+v*N|0,k=S+x*N|0;if(I<0||k<0||I>=p||k>=y)break;T=Math.max(T,g[k*p+I]/(N*c*h))}P+=1/(1+T*T)}m[S*p+b]=P/12}for(let S=0;S<5;S++){let b=m.slice();for(let P=1;P<y-1;P++)for(let F=1;F<p-1;F++)if(b[P*p+F]<0){let v=0,x=0;for(let T=-1;T<=1;T++)for(let N=-1;N<=1;N++){let I=b[(P+T)*p+F+N];I>=0&&(v+=I,x++)}x&&(m[P*p+F]=v/x)}}let R=new Uint16Array(o*a*4),M=$u.toHalfFloat;for(let S=0;S<a;S++)for(let b=0;b<o;b++){let P=S*o+b,F=vh((b+.5)/h-.5,0,p-1.001),v=vh((S+.5)/h-.5,0,y-1.001),x=F|0,T=v|0,N=F-x,I=v-T,k=(q,L)=>Math.max(.3,m[Math.min(y-1,L)*p+Math.min(p-1,q)]);for(let q=0;q<3;q++)R[P*4+q]=M(Math.min(6,u[P*3+q]));R[P*4+3]=M((k(x,T)*(1-N)+k(x+1,T)*N)*(1-I)+(k(x,T+1)*(1-N)+k(x+1,T+1)*N)*I)}let _=new er(R,o,a,gi,Gi);_.minFilter=_.magFilter=An,_.needsUpdate=!0,i.map=_,i.mapRect=new Je(e,s,1/(n-e),1/(r-s))}var To=`
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec3 h23(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`,Wi=To+`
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
`,Ls=`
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
`;var vf=new Uint8Array(65536);function Ov(){let i=vf,t=1234567;for(let n=0;n<i.length;n++)t=t*48271%2147483647,i[n]=t>>8&255;let e=new er(i,256,256,Mo);return e.wrapS=e.wrapT=Cs,e.minFilter=e.magFilter=An,e.needsUpdate=!0,e}var ti={};for(let[i,t]of Object.entries({uSunDir:new j(0,1,0),uSunCol:new ge,uZen:new ge,uHor:new ge,uGlow:new ge,uGnd:new ge,uRim:new ge,uTime:0,uLamp:1,uWet:1,uCaus:1,uLit:.4,uShNear:null,uShFar:null,uShNearM:new de,uShFarM:new de,uCity:null,uCityR:new Je,uHeadP:new j,uHeadD:new j(0,0,1),uHeadC:new ge,uTailP:new j,uTailC:new ge,uRefl:null,uReflM:new de,uOpera:new Je,uBrake:0,uStars:0,uNoise:Ov()}))ti[i]={value:t};var ar=[.6,.655],Bv=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,c)=>vf[(c&255)*256+(a&255)]/255;return(o(e,n)*(1-s)+o(e+1,n)*s)*(1-r)+(o(e,n+1)*(1-s)+o(e+1,n+1)*s)*r};function yh(i,t){let e=i*.16+7.3,n=t*.16+7.3,s=.5,r=0;for(let a=0;a<4;a++)r+=s*Bv(e,n),[e,n]=[1.6*e-1.2*n,1.2*e+1.6*n],s*=.5;let o=Math.min(1,Math.max(0,(r-ar[0])/(ar[1]-ar[0])));return o*o*(3-2*o)}var bi=i=>new Un({glslVersion:Bi,...i,uniforms:{...ti,...i.uniforms||{}}}),wi=`layout(location=0) out vec4 oCol;
`;function xf(i){return bi({uniforms:{pA:{value:i.plaster.a},pB:{value:i.plaster.b},bA:{value:i.brick.a},bB:{value:i.brick.b},tA:{value:i.tile.a},tB:{value:i.tile.b}},vertexShader:Ls+`in vec3 aCol; in vec4 aPar; in float aSty; out vec3 vW,vN,vC; out vec2 vUv; flat out vec4 vP; flat out float vS;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vUv=uv; vC=aCol; vP=aPar; vS=aSty; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Wi+wi+`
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
      }`})}var yf=`
uniform sampler2D uRefl; uniform mat4 uReflM;
vec3 planar(vec3 p,vec2 off,float r){ vec4 q=uReflM*vec4(p,1.); vec2 u=q.xy/q.w+off; float l=r*5.5; 
  vec3 c=textureLod(uRefl,u,l).rgb*.4; float st=.012+r*.11; c+=textureLod(uRefl,u+vec2(0.,st*.55),l+.4).rgb*.3+textureLod(uRefl,u-vec2(0.,st*.55),l+.4).rgb*.3; return c; }
`;function _h(i){let t={};for(let[e,n]of[["a","asphalt"],["p","paving"],["c","cobble"]])t[e+"A"]={value:i[n].a},t[e+"B"]={value:i[n].b};return bi({uniforms:t,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:0,vertexShader:Ls+`in float aTyp; in vec3 aCol; out vec3 vW,vN,vC; flat out float vT;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vT=aTyp; vC=aCol; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Wi+yf+wi+`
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
        float pud=smoothstep(${ar[0]},${ar[1]},low+(.5-hgt)*.16)*pk; float damp_=max(wetK*smoothstep(.25,.6,low+.15),smoothstep(${(ar[0]-.09).toFixed(3)},${ar[0]},low)*pk*.9);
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
      }`})}function _f(){return bi({transparent:!0,depthWrite:!0,vertexShader:"in float aD; out vec3 vW; out float vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vD=aD; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:Wi+yf+wi+`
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
      }`,blending:nh,blendSrc:ih,blendDst:uo})}function Mf(i){return bi({side:Gn,uniforms:{tL:{value:i}},vertexShader:Ls+`in float aR; uniform float uTime; out vec3 vW,vN; out vec2 vUv; out float vR,vI;
      void main(){ vec4 w=wpos(); 
        #ifdef USE_INSTANCING
          vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071);
        #else
          vI=0.;
        #endif
        w.xz+=sin(uTime*1.7+w.x*.7+w.y*2.+aR*6.)*.035*(w.y*.2); vW=w.xyz; vN=wnrm(normal); vUv=uv; vR=aR; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Wi+wi+`in vec3 vW,vN; in vec2 vUv; in float vR,vI; uniform sampler2D tL;
      void main(){ vec4 t=texture(tL,vUv); if(t.a<.42) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
        Surf s; vec3 au=mix(vec3(.55,.30,.045),vec3(.62,.42,.07),vR); vec3 gr=mix(vec3(.10,.16,.03),vec3(.2,.24,.05),vR); s.alb=mix(gr,au,smoothstep(.25,.75,vI+.25*(vR-.5)))*(.35+.75*t.r)*(.55+.45*smoothstep(-.9,.6,N.y)); s.n=N; s.rough=.75; s.metal=0.; s.ao=.55+.45*vR; s.spec=.6; s.emi=vec3(0.);
        vec3 c=shade(s,vW,vec3(0,1,0),V,vec3(0.),0.,.25); float bk=pow(max(dot(-V,uSunDir),0.),3.); c+=s.alb*uSunCol*(.10+bk*.5)*sunShadow(vW,vec3(0,1,0));
        oCol=vec4(c,1.); }`})}function bf(i){return bi({side:Gn,uniforms:{tL:{value:i}},vertexShader:Ls+"out vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:wi+"in vec2 vUv; uniform sampler2D tL; void main(){ if(texture(tL,vUv).a<.42) discard; oCol=vec4(1.); }"})}var Xa=(i={},t)=>bi({defines:i,uniforms:t?{uB:t}:{},side:Gn,vertexShader:Ls+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:wi+"void main(){ oCol=vec4(1.); }"});function wf(){return bi({side:$n,depthWrite:!1,vertexShader:"out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:Wi+wi+`in vec3 vD; uniform float uStars; uniform vec4 uCloud;
      void main(){ vec3 d=normalize(vD); vec3 c=skyGrad(d); float s=max(dot(d,uSunDir),0.);
        if(d.y>.01){ vec2 p=d.xz/(d.y+.12)*1.15; float t=uTime*.006; float n=fbm(p*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float cl=smoothstep(uCloud.x,uCloud.x+.32,n)*smoothstep(.01,.16,d.y);
          float n2=fbm((p+normalize(uSunDir.xz)*.22)*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float lit=clamp(.5+(n-n2)*3.2,0.,1.);
          vec3 cc=mix(uZen*.55+uHor*.28,uGlow*1.05+uHor*.6,lit*(.35+.65*pow(s,1.5))); cc+=uGlow*pow(s,14.)*(1.-cl)*.9; c=mix(c,cc,cl*uCloud.y);
          vec2 g=floor(d.xz/(d.y+.3)*190.); float st=step(.9965,h21(g)); c+=st*uStars*(1.-cl)*h21(g+3.)*(.6+.4*sin(uTime*3.+h21(g)*40.)); }
        c+=uSunCol*smoothstep(.99955,.99985,dot(d,uSunDir))*uCloud.z*1.6;
        oCol=vec4(min(c,vec3(40.)),1.); }`,uniforms:{uCloud:ti.uCloud||(ti.uCloud={value:new Je(.42,.8,1,0)})}})}function Sf(){return bi({vertexShader:"in vec3 aCol; out vec3 vW,vN,vC; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vC=aCol; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Wi+wi+`in vec3 vW,vN,vC; void main(){ vec3 N=normalize(vN+ (vec3(tnoise(vW.xz*.09),.5,tnoise(vW.zx*.11))-.5)*1.1); float n=fbm(vW.xz*.05); vec3 al=vC*(.5+n);
      vec3 c=al*(envDiff(N)+uSunCol/PI*max(dot(N,uSunDir),0.)); vec2 g=floor(vW.xz/14.); float li=step(.975,h21(g))*step(vW.y,120.)*step(length(fract(vW.xz/14.)-.5),.28); c+=li*vec3(1.,.6,.3)*uLamp*1.6*step(.12,vC.g+.1); oCol=vec4(c,1.); }`})}function Ef(i){return bi({uniforms:{tS:{value:i}},vertexShader:"in float aK; out vec2 vUv; out float vK; void main(){ vUv=uv; vK=aK; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:wi+"in vec2 vUv; in float vK; uniform sampler2D tS; uniform float uLamp; void main(){ vec3 t=texture(tS,vUv).rgb; vec3 g=textureLod(tS,vUv,4.).rgb; oCol=vec4(t*t*(1.6+4.2*uLamp)*vK+g*.25*uLamp+vec3(.012),1.); }"})}function Tf(){return bi({vertexShader:Ls+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:wi+"uniform float uLamp; void main(){ oCol=vec4(vec3(1.,.72,.42)*(.4+uLamp*15.),1.); }"})}function Hv(){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,512),t.strokeStyle=t.fillStyle="#fff",t.lineWidth=34,t.lineJoin="round",t.lineCap="butt";let e={D:[[[0,0],[70,0],[100,30],[100,130],[70,160],[0,160],[0,48]]],A:[[[0,160],[0,40],[32,0],[100,0],[100,160]],[[0,98],[100,98]]],I:[[[0,0],[0,160]]],N:[[[0,160],[0,0],[68,0],[100,34],[100,160]]],E:[[[104,0],[24,0],[0,24],[0,136],[24,160],[104,160]],[[0,80],[92,80]]],S:[[[104,0],[24,0],[0,22],[0,58],[22,80],[78,80],[100,102],[100,138],[76,160],[-4,160]]]},n=40;t.setTransform(1,0,-.1,1,24,48);for(let r of"DAINESE"){for(let o of e[r])t.beginPath(),o.forEach((a,c)=>t[c?"lineTo":"moveTo"](n+a[0],a[1])),t.stroke();n+=r==="I"?44:146}t.setTransform(1,0,0,1,0,256),t.beginPath(),t.moveTo(10,34),t.quadraticCurveTo(128,78,246,34),t.quadraticCurveTo(206,150,128,236),t.quadraticCurveTo(50,150,10,34),t.fill(),t.fillStyle="#000";for(let r of[-1,1])t.beginPath(),t.moveTo(128+r*74,74),t.quadraticCurveTo(128+r*40,92,128+r*12,92),t.lineTo(128+r*12,190),t.quadraticCurveTo(128+r*22,132,128+r*74,74),t.fill();let s=new nr(i);return s.colorSpace=Yi,s.anisotropy=8,s.wrapS=s.wrapT=us,s.generateMipmaps=!0,s.minFilter=mi,s}function Ao(i={}){return bi({defines:i,vertexShader:Ls+`in vec3 aCol; in vec4 aMat; in float aAO; out vec3 vW,vN,vC,vL; out float vA; flat out vec4 vM; out vec2 vUv;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vC=aCol; vM=aMat; vA=aAO; vL=position; vUv=uv;
        #ifdef SKIN
          vL=aRest;
        #endif
        #ifdef USE_INSTANCING_COLOR
          if(int(aMat.w+.5)==4) vC=instanceColor;
        #endif
        gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Wi+wi+`in vec3 vW,vN,vC,vL; in float vA; flat in vec4 vM; in vec2 vUv; uniform float uBrake; uniform float uKick; uniform sampler2D tLogo; uniform float uFit;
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
        else if(k==9){ // w\u0142osy: pasma wzd\u0142u\u017C, po\u0142ysk rozci\u0105gni\u0119ty w poprzek
          float fw=fwidth(vUv.x)*60.,g=smoothstep(1.5,.3,fw),a=tnoise(vec2(vUv.x*60.,vUv.y*1.6)),b=tnoise(vec2(vUv.x*17.+3.,vUv.y*1.1+7.)); s.alb*=.55+.6*b+.5*(a-.5)*g; s.rough=.46+.12*a; s.ao*=.55+.45*b; s.spec=.7; vec3 r1=normalize(cross(N,normalize(dFdx(vW)+1e-9))); N=normalize(N+cross(N,r1)*(b-.5)*.7+r1*(a-.5)*.5*g*near); }
        #ifdef RIDER
        else if(k==8&&uFit>.5){ // czarny sk\xF3rzany komplet: kurtka z zamkami, dopasowane spodnie, wysokie sznurowane buty
          int pt=int(vM.x+.5); float o=vM.z>0.?1.:-1.; vec3 p=vL; s.metal=0.; s.emi=vec3(0.); s.spec=1.1; float X=abs(p.x),y=p.y,aa=max(fwidth(y),max(fwidth(p.x),fwidth(p.z)))*.75+1e-5,seam=0.,zip=0.,cr=0.,met=0.,h=0.; vec2 d=normalize(vec2(p.x*o,p.z)+1e-5); float an=atan(d.y,d.x),m=tnoise(vL.xy*9.+vL.z*7.);
          #define LN(v,w) (1.-smoothstep((w),(w)+aa,abs(v)))
          #define SG(q,a,b) length((q)-(a)-((b)-(a))*clamp(dot((q)-(a),(b)-(a))/dot((b)-(a),(b)-(a)),0.,1.))
          s.alb=vec3(.0135,.0150,.0170); s.rough=.33+.10*m;
          if(pt==0){ vec2 q=vec2(X,y); cr=.35+.65*smoothstep(.10,.02,y)+.5*smoothstep(.12,.16,X)*smoothstep(.2,.3,y);
            if(p.z>0.){ zip=max(LN(p.x,.0032),max(LN(SG(q,vec2(.036,.262),vec2(.094,.286)),.0028),LN(SG(q,vec2(.066,.035),vec2(.086,.105)),.0028))); seam=max(LN(X-mix(.060,.085,smoothstep(.02,.28,y)),.0011),LN(y-.345+X*.25,.0011)); }
            else seam=max(max(LN(X-mix(.040,.082,smoothstep(.02,.33,y)),.0011)*(1.-smoothstep(.325,.335,y)),LN(y-.330-X*.10,.0012)),0.);
            seam=max(seam,LN(y-.405+X*.12,.0012)); }
          else if(pt==1){ float jk=smoothstep(-aa,aa,y-.072); cr=.35+.5*smoothstep(-.02,-.07,y)*step(0.,p.z)+.3*jk; seam=max(LN(y-.078,.0010),LN(p.x,.0010)*(1.-jk)); s.ao*=1.-.55*smoothstep(.010,.0,.072-y)*(1.-jk); h+=.0022*jk; if(p.z>0.) zip=LN(p.x,.0032)*jk; }
          else if(pt==2){ cr=.55+.45*smoothstep(.14,.22,y); seam=max(LN((an+1.9)*.045,.0011),LN(y+.004+.02*d.x,.0012)); }
          else if(pt==3){ cr=max(1.-smoothstep(.06,.12,y)*.6,smoothstep(.15,.20,y)); seam=LN((an+1.9)*.034,.0011); zip=LN((an+.5)*.029,.0026)*smoothstep(-aa,aa,y-.165); }
          else if(pt==4){ cr=.9*smoothstep(.09,.02,y)+.7*smoothstep(.33,.40,y); seam=max(LN((an-.05)*.07,.0011),LN((an+2.6)*.07,.0010)); }
          else { float bt=smoothstep(-aa,aa,y-.028); cr=.35+.55*smoothstep(.16,.26,y)+.5*(1.-bt); h+=.0026*bt; s.ao*=1.-.5*smoothstep(.008,.0,.028-y)*(1.-bt); seam=LN(y-.034,.0011); s.rough=mix(s.rough,.27+.10*m,bt);
            // sznurowanie z ty\u0142u cholewki
            float u=(atan(d.x,-d.y))*.046,v=(y-.045)/.017,f=fract(v),band=step(.045,y)*smoothstep(.022,.020,abs(u)); float x1=(f-.5)*.034,lc=max(LN(u-x1,.0014),LN(u+x1,.0014))*step(abs(u),.0165); float ey=1.-smoothstep(.0022,.0022+aa,length(vec2(abs(u)-.0165,(f-.5)*.017))); met=max(met,ey*band); h+=.0014*lc*band; s.ao*=1.-.45*band*(1.-lc)*step(abs(u),.0145); }
          // zamek: srebrne z\u0105bki na czarnej ta\u015Bmie
          float tw=smoothstep(.0008,.0003,fwidth(y)); met=max(met,zip*mix(.55,.35+.65*step(.45,fract((y+p.x*.6)*330.)),tw)); s.ao*=1.-.5*seam;
          // zagniecenia sk\xF3ry uk\u0142adaj\u0105 si\u0119 w poprzek ko\u0144czyn i mocniej w zgi\u0119ciach
          vec2 cq=vec2(pt<2?p.x*13.:an*.9,y*46.+(pt<2?abs(p.x)*22.:sin(an+float(pt))*1.6)); float w=tnoise(cq+tnoise(cq*.6)*1.4); w=1.-abs(2.*w-1.); h+=(w*w*.0022+tnoise(cq*2.3)*.0007)*cr*(1.-met); h-=.0006*seam;
          vec3 dpx=dFdx(vW),dpy=dFdy(vW),r1=cross(dpy,N),r2=cross(N,dpx); float dt=dot(dpx,r1); vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2); float gl=length(gr)/max(abs(dt),1e-12); N=normalize(abs(dt)*N-gr*min(1.,.8/max(gl,1e-4)));
          vec3 q3=vL*340.; float g=smoothstep(1.4,.4,max(fwidth(q3.x)+fwidth(q3.z),fwidth(q3.y))); vec3 b3=vec3(tnoise(q3.yz+q3.x*.7),tnoise(q3.xz+q3.y*.7),tnoise(q3.xy+q3.z*.7))-.5; N=normalize(N+b3*.10*g*near);
          s.alb=mix(s.alb,vec3(.60,.60,.62),met); s.metal=met; s.rough=mix(s.rough,.26,met); }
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
        s.n=N; vec3 c=shade(s,vW,gn,V,vec3(0.),0.,kick); oCol=vec4(min(c,vec3(45.)),1.); }`,uniforms:{uKick:{value:1},tLogo:{value:i.RIDER?Hv():null},uFit:{value:0},...i.SKIN?{uB:{value:Array.from({length:10},()=>new de)}}:{}}})}function Af(){return bi({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"in float aA; in float aS; out float vA,vS; out vec2 vP; void main(){ vA=aA; vS=aS; vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:To+wi+"in float vA,vS; in vec2 vP; void main(){ float t=.7+.5*vnoise(vP*22.); oCol=vec4(vec3(.004),clamp(vA*t*smoothstep(1.,.65,abs(vS)),0.,.82)); }"})}function Rf(){return bi({transparent:!0,depthWrite:!1,vertexShader:"in vec4 iP; in vec4 iQ; out vec2 vU; out float vA,vK; out vec3 vW; void main(){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iQ.y),s=sin(iQ.y); vec2 p=mat2(c,s,-s,c)*position.xy; vW=iP.xyz+(R*p.x+U*p.y)*iP.w; vU=position.xy; vA=iQ.x; vK=iQ.z; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Wi+wi+`in vec2 vU; in float vA,vK; in vec3 vW; void main(){ float r=length(vU); float n=fbm(vU*1.9+vK*37.); float a=smoothstep(1.,.1,r+(n-.5)*.9)*vA; if(a<.004) discard; vec4 cm=cityMap(vW,vec3(0.)); vec3 V=normalize(cameraPosition-vW); float ph=.35+1.4*pow(max(dot(-V,uSunDir),0.),4.);
      vec3 L=vW-uHeadP; vec3 c=envDiff(vec3(0,1,0))*cm.a*.75+cm.rgb*uLamp*.4+uSunCol*.16*ph*sunShadow(vW,vec3(0,1,0))+uTailC*.3/(.4+dot(vW-uTailP,vW-uTailP)); oCol=vec4(c*(.75+.4*n),a); }`})}var Ds=Math.min,cr=Math.max,Ns=Math.abs,Ro=Math.hypot,lr=(i,t=0,e=1)=>Ds(e,cr(t,i)),Us=(i,t,e)=>i+(t-i)*e,en=(i,t,e)=>{let n=lr((e-i)/(t-i));return n*n*(3-2*n)},Pf=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),ys=i=>{let t=i-Math.floor(i),e=1-Ns(2*t-1);return e*Math.sqrt(e)},ii=10,Cf=new Float64Array(5);function Fs(i,t){let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=en(0,1,(t-n[0])/(s[0]-n[0]))*.5+lr((t-n[0])/(s[0]-n[0]))*.5;for(let o=0;o<5;o++)Cf[o]=Us(n[o+1]||0,s[o+1]||0,r);return Cf}function ks(i,t,e,n){let s=e[0],r=t-e[4],o=r>0?e[1]:e[2],a=Ns(i-e[3])/s,c=Ns(r)/o,l=(a**n+c**n)**(1/n);return l<.001?-Ds(s,o):(l-1)/Ro((a/l)**(n-1)/s,(c/l)**(n-1)/o)}var Gv=[[-.06,.139,.102,.098],[.02,.14,.1,.096],[.09,.143,.104,.1],[.17,.163,.11,.112],[.25,.184,.114,.122],[.31,.192,.108,.122],[.36,.178,.092,.112],[.42,.13,.075,.09]],Wv=[[-.11,.118,.085,.105],[-.05,.137,.098,.104],[.03,.14,.1,.116],[.09,.142,.1,.102],[.15,.134,.1,.097]],qv=i=>.045*Math.sqrt(lr((i-.165)/.16))+.006*en(.3,.44,i);function Xv(i,t,e){let n=ks(i,e,Fs(Gv,t),3.1);n=ln(n,t-(.405-.3*cr(0,i-.05)),.035),n=ln(n,-(t+.07),.02),n=Ke(n,Bn(i-.15+(t-.23)*-.22,t-.215,e+.05,.036,.115,.052,.026),.035);{let a=i-.092,c=e+.103,l=.94*a-.34*c,u=.34*a+.94*c;n=Ke(n,Bn(l,t-.292,u,.062,.078,.018,.014),.034)}n=Ke(n,Bn(i-.078,t-.262,e-.094,.074,.052,.022,.016),.024),n=Ke(n,Co(i,t,e,[.03,.44,-.016],[.178,.372,-.022],.05,.042),.04),n=Ke(n,Co(i,t,e,[0,.36,-.012],[0,.474,.014],.072,.065),.035);let s=e<0?1:0;return n-=s*(.005*en(.007,-.003,i-qv(t))*en(.15,.17,t)*en(.47,.44,t)),n+=s*.0065*Pf(i,0,.02)*en(.16,.1,t)*en(0,.04,t),n-=.0048*ys((t*1.25+e*.9)*21)*en(.075,.125,i)*en(.02,.06,t)*en(.2,.13,t),n-=(1-s)*.0042*ys((t-i*.7)*20)*en(.03,.08,t)*en(.21,.15,t),n}function Yv(i,t,e){let n=ks(i,e,Fs(Wv,t),2.8);n=ln(n,t-.16,.02),n=ln(n,-(t+.092),.03);let s=en(0,-.05,e);return n=Ke(n,hr(i-.056,t+.02,e+.04,.064,.092,.062),.07),n=Ke(n,Co(i,t,e,[.05,.055,-.044],[.086,-.04,-.03],.04,.046),.06),n-=s*.0022*ys((t-i*.9)*17)*en(-.03,-.07,t),n-=.0045*ys((t+i*.8)*19)*(e>0?1:0)*en(-.09,-.04,t)*en(.09,.04,t),n}var Zv=[[-.06,.052,.054,.056],[0,.064,.06,.064],[.05,.066,.06,.066],[.11,.056,.055,.06],[.17,.05,.054,.056],[.23,.046,.048,.05],[.3,.044,.044,.046]];function Kv(i,t,e){let n=ks(i,e,Fs(Zv,t),2.7);return n=ln(n,-(t+.058),.035),n=ln(n,t-.312,.025),n=Ke(n,Bn(i-.026,t-.03,e+.002,.046,.06,.05,.024),.022),n=Ke(n,Bn(i,t-.15,e-.026,.03,.055,.026,.018),.02),n=Ke(n,Bn(i-.008,t-.14,e+.036,.03,.06,.022,.016),.02),n-.005*ys((t+e*.5)*21)*en(.17,.21,t)*en(.3,.27,t)*(e>0?1:.35)}var Jv=[[-.04,.044,.044,.046],[.02,.048,.046,.05],[.07,.05,.047,.05],[.13,.043,.042,.044],[.2,.034,.035,.035],[.27,.03,.032,.031]];function $v(i,t,e){let n=ks(i,e,Fs(Jv,t),2.7);return n=ln(n,-(t+.044),.03),n=ln(n,t-.268,.01),n=Ke(n,Bn(i-.012,t-.07,e+.01,.038,.072,.034,.02),.02),n-.005*ys((t-e*.6)*21)*en(0,.03,t)*en(.11,.07,t)*(e>0?1:0)}var jv=[[-.08,.07,.078,.08],[0,.081,.086,.088],[.1,.089,.09,.09,0,.002],[.2,.08,.086,.078,0,.004],[.29,.067,.072,.066,0,.003],[.37,.058,.062,.058],[.47,.054,.058,.052]];function Qv(i,t,e){let n=ks(i,e,Fs(jv,t),2.7);return n=ln(n,-(t+.085),.04),n=ln(n,t-.47,.03),n=Ke(n,Bn(i-.034,t-.19,e-.03,.042,.13,.046,.026),.022),n=Ke(n,Bn(i+.028,t-.27,e-.04,.03,.065,.034,.02),.022),n=Ke(n,Bn(i,t-.428,e-.012,.052,.046,.05,.022),.018),n-.006*ys((t-e*.9)*17)*en(-.03,.01,t)*en(.12,.06,t)*(e>0?1:.3)-.005*ys((t+e*.5)*19)*(e<0?1:0)*en(.3,.34,t)*en(.45,.42,t)}var tx=[[-.05,.05,.05,.046],[.02,.055,.052,.052],[.09,.056,.048,.066,0,-.004],[.15,.055,.046,.07,0,-.006],[.22,.049,.044,.058,0,-.004],[.3,.044,.044,.046],[.36,.044,.044,.046]];function ex(i,t,e){let n=ks(i,e,Fs(tx,t),2.6);return n=ln(n,-(t+.052),.03),n=ln(n,t-.345,.01),n=Ke(n,ln(Bn(i,t-.115,e-.03,.036,.115,.026,.01),Ns(i)*.8+e-.074,.006),.014),n=Ke(n,Bn(i+.018,t-.125,e+.044,.026,.07,.026,.018),.02),n-.005*ys((t-e*.7)*19)*en(.01,.04,t)*en(.1,.07,t)*(e<0?1:0)}var nx=[[-.12,.112,.08,.096],[-.06,.148,.09,.118],[-.01,.159,.093,.125],[.04,.152,.09,.116],[.09,.129,.081,.096],[.14,.105,.074,.078],[.19,.096,.072,.071],[.24,.1,.076,.073],[.3,.114,.084,.079],[.36,.13,.087,.085],[.42,.138,.083,.085],[.465,.134,.073,.081],[.51,.104,.059,.07],[.545,.066,.05,.057],[.6,.047,.046,.047]],ix=[[-.06,.04,.042,.044],[0,.048,.046,.049],[.05,.046,.045,.048],[.12,.041,.041,.045],[.2,.036,.037,.039],[.3,.033,.033,.035]],sx=[[-.04,.033,.033,.035],[.03,.036,.035,.037],[.08,.036,.034,.036],[.15,.03,.03,.031],[.22,.025,.026,.026],[.27,.024,.025,.025]],rx=[[-.08,.072,.076,.086],[0,.085,.085,.093],[.1,.087,.087,.089],[.2,.076,.079,.076,0,.003],[.3,.061,.064,.06,0,.002],[.4,.049,.053,.049],[.47,.047,.051,.046]],ox=[[-.05,.043,.044,.041],[.03,.046,.044,.048],[.1,.047,.04,.059,0,-.004],[.16,.045,.038,.058,0,-.005],[.24,.037,.034,.043,0,-.003],[.36,.033,.034,.036]];function ax(i){let t=(f,d,h)=>{let p=i[f].elements;return[p[5]*d+p[9]*h+p[13],p[6]*d+p[10]*h+p[14]]},e=[t(0,-.22,0),t(0,-.13,0),t(0,-.05,0),t(0,.04,.002),t(1,.06,.004),t(1,.16,.002),t(1,.27,0),t(1,.37,-.003),t(1,.46,.01),t(1,.53,.024)],n=[];for(let f=1;f<e.length-2;f++)for(let d=0;d<5;d++){let h=d/5,p=h*h,y=p*h;n.push([0,1].map(g=>.5*(2*e[f][g]+(e[f+1][g]-e[f-1][g])*h+(2*e[f-1][g]-5*e[f][g]+4*e[f+1][g]-e[f+2][g])*p+(3*e[f][g]-e[f-1][g]-3*e[f+1][g]+e[f+2][g])*y)))}n.push(e[e.length-2]);for(let f=0;f<5;f++){let d=n.map(h=>[...h]);for(let h=1;h<n.length-1;h++)for(let p=0;p<2;p++)n[h][p]=(d[h-1][p]+2*d[h][p]+d[h+1][p])/4}let s=n.length,r=[0],o=n.map((f,d)=>{let h=n[cr(0,d-1)],p=n[Ds(s-1,d+1)],y=Ro(p[0]-h[0],p[1]-h[1]);return[(p[0]-h[0])/y,(p[1]-h[1])/y]});for(let f=1;f<s;f++)r.push(r[f-1]+Ro(n[f][0]-n[f-1][0],n[f][1]-n[f-1][1]));let a=t(0,0,0),c=0,l=9;for(let f=0;f<s;f++){let d=Ro(n[f][0]-a[0],n[f][1]-a[1]);d<l&&(l=d,c=r[f])}let u=[0,0];return(f,d,h)=>{let p=1e9,y=0,g=0;for(let v=0;v<s-1;v++){let x=n[v],T=n[v+1],N=T[0]-x[0],I=T[1]-x[1],k=lr(((d-x[0])*N+(h-x[1])*I)/(N*N+I*I)),q=(x[0]+N*k-d)**2+(x[1]+I*k-h)**2;q<p&&(p=q,y=v,g=k)}let m=Us(o[y][0],o[y+1][0],g),R=Us(o[y][1],o[y+1][1],g),M=Us(n[y][0],n[y+1][0],g),_=Us(n[y][1],n[y+1][1],g),S=-(d-M)*R+(h-_)*m,b=(d-M)*m+(h-_)*R,P=r[y]+(r[y+1]-r[y])*g-c,F=ks(f,S,Fs(nx,P),2.35);return F=ln(F,Ns(b)-.004,.02),F=Ke(F,hr(f-.054,P-.352,S-.052,.056,.056,.043),.045),F=Ke(F,hr(f-.078,P-.405,S+.06,.054,.08,.032),.045),F=Ke(F,hr(f-.06,P+.03,S+.04,.066,.082,.066),.06),F+=S<0?.0024*Pf(f,0,.03)*en(.06,.14,P)*en(.46,.38,P):0,u[0]=F,u[1]=P,u}}var cx=(i,t,e)=>Co(i,t,e,[.018,.43,-.008],[.14,.362,-.014],.034,.034),Ya=(i,t,e,n=2.1)=>(s,r,o)=>ln(ln(ks(s,o,Fs(i,r),n),-(r-t),.03),r-e,.02),lx=Ya(ix,-.046,.312),hx=Ya(sx,-.036,.268),ux=Ya(rx,-.085,.47),fx=Ya(ox,-.045,.345);function If(i,t,e=.01,n=!1){let s=[0,1,2,4,6,8].map(V=>i[V].clone().invert().elements),r=new Float64Array(6),o=n?ax(i):null,a=n?[null,null,lx,hx,ux,fx]:[Yv,Xv,Kv,$v,Qv,ex],c=[[-.05,.1,.235],[.02,.44,.275],[0,.28,.115],[0,.25,.085],[0,.43,.145],[0,.34,.11]],l=new Float64Array(6),u=(V,E,Y)=>{let Q=Ns(V),ft=9;for(let C=0;C<6;C++){let st=s[C],vt=c[C],Z=st[0]*Q+st[4]*E+st[8]*Y+st[12],rt=st[1]*Q+st[5]*E+st[9]*Y+st[13],St=st[2]*Q+st[6]*E+st[10]*Y+st[14],_t=rt-lr(rt,vt[0],vt[1]);l[C]=Math.sqrt(Z*Z+_t*_t+St*St)-vt[2],ft=Ds(ft,l[C]+.16)}let wt=9;if(o){if(Ds(l[0],l[1])>ft+.07)r[0]=l[0],r[1]=l[1];else{let[C,st]=o(Q,E,Y),vt=s[1],Z=st>.34?Ke(C,cx(vt[0]*Q+vt[4]*E+vt[8]*Y+vt[12],vt[1]*Q+vt[5]*E+vt[9]*Y+vt[13],vt[2]*Q+vt[6]*E+vt[10]*Y+vt[14]),.045):C;r[0]=Z+cr(0,st-.125)*.14,r[1]=Z+cr(0,.125-st)*.14}wt=Ds(r[0],r[1])}for(let C=o?2:0;C<6;C++){if(l[C]>wt+.07||l[C]>ft+.07){r[C]=l[C];continue}let st=s[C],vt=st[0]*Q+st[4]*E+st[8]*Y+st[12],Z=st[1]*Q+st[5]*E+st[9]*Y+st[13],rt=st[2]*Q+st[6]*E+st[10]*Y+st[14];r[C]=C<2?a[C](Ns(vt),Z,rt):a[C](-vt,Z,rt),r[C]<wt&&(wt=r[C])}let Nt=o?Ds(r[0],r[1]):Ke(r[0],r[1],.045),Ft=Ke(r[2],r[3],.026),O=Ke(r[4],r[5],.02);return Nt=Ke(Nt,O,.034),Ds(Ke(Nt,r[2],.04),Ft)},f=[-.46,.22,-.62],d=[.46,1.5,.42],h=[0,1,2].map(V=>Math.ceil((d[V]-f[V])/e/4)*4+1),[p,y,g]=h,m=new Float32Array(p*y*g).fill(1),R=new Int32Array(p*y*g).fill(-1),M=(V,E,Y)=>(Y*y+E)*p+V,_=e*3.47*1.25+.012,S=new Uint8Array((p-1>>2)*(y-1>>2)*(g-1>>2)),b=p-1>>2,P=y-1>>2,F=new Uint8Array(m.length);for(let V=0;V<g-1;V+=4)for(let E=0;E<y-1;E+=4)for(let Y=p-5;Y>=0;Y-=4){if(Y+4<=p>>1){let wt=S[((V>>2)*P+(E>>2))*b+(p-5-Y>>2)];S[((V>>2)*P+(E>>2))*b+(Y>>2)]=wt;for(let Nt=V;Nt<=V+4;Nt++)for(let Ft=E;Ft<=E+4;Ft++)for(let O=Y;O<=Y+4;O++){let C=M(O,Ft,Nt);F[C]||(m[C]=m[M(p-1-O,Ft,Nt)],wt&&(F[C]=1))}continue}let Q=u(f[0]+(Y+2)*e,f[1]+(E+2)*e,f[2]+(V+2)*e),ft=Ns(Q)<_;S[((V>>2)*P+(E>>2))*b+(Y>>2)]=ft?1:0;for(let wt=V;wt<=V+4;wt++)for(let Nt=E;Nt<=E+4;Nt++)for(let Ft=Y;Ft<=Y+4;Ft++){let O=M(Ft,Nt,wt);F[O]||(ft?(m[O]=u(f[0]+Ft*e,f[1]+Nt*e,f[2]+wt*e),F[O]=1):m[O]=Q)}}let v=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],x=new Float32Array(8),T=[],N=[],I=[],k=[],q=e*.45,L=[],G=[0,1,3,2,5,4,7,6,9,8];for(let V=0;V<g-1;V++)for(let E=0;E<y-1;E++)for(let Y=p-2;Y>=0;Y--){if(Y<p-1>>1){let lt=R[M(p-2-Y,E,V)];if(lt>=0){R[M(Y,E,V)]=T.length;let Dt=T[lt],Ct=N[lt];T.push([-Dt[0],Dt[1],Dt[2]]),N.push([-Ct[0],Ct[1],Ct[2]]),I.push(I[lt]),k.push(Float32Array.from(G,Zt=>k[lt][Zt]))}continue}if(!S[((V>>2)*P+(E>>2))*b+(Y>>2)])continue;let Q=0;for(let lt=0;lt<8;lt++)x[lt]=m[M(Y+(lt&1),E+(lt>>1&1),V+(lt>>2))],x[lt]<0&&(Q|=1<<lt);if(Q===0||Q===255)continue;let ft=0,wt=0,Nt=0,Ft=0;for(let[lt,Dt]of v)if(x[lt]<0!=x[Dt]<0){let Ct=x[lt]/(x[lt]-x[Dt]);ft+=Us(lt&1,Dt&1,Ct),wt+=Us(lt>>1&1,Dt>>1&1,Ct),Nt+=Us(lt>>2,Dt>>2,Ct),Ft++}ft=f[0]+(Y+ft/Ft)*e,wt=f[1]+(E+wt/Ft)*e,Nt=f[2]+(V+Nt/Ft)*e;let O=0,C=0,st=0,vt=1;for(let lt=0;lt<2&&(O=u(ft+q,wt,Nt)-u(ft-q,wt,Nt),C=u(ft,wt+q,Nt)-u(ft,wt-q,Nt),st=u(ft,wt,Nt+q)-u(ft,wt,Nt-q),vt=Ro(O,C,st)||1,!lt);lt++){let Dt=lr(u(ft,wt,Nt)/(vt/(2*q)),-e*.6,e*.6);ft-=O/vt*Dt,wt-=C/vt*Dt,Nt-=st/vt*Dt}O/=vt,C/=vt,st/=vt;let Z=0,rt=1;for(let lt of[.014,.035,.07,.12])Z+=cr(0,lt-u(ft+O*lt,wt+C*lt,Nt+st*lt))/lt*rt,rt*=.75;u(ft,wt,Nt);let St=ft>=0?0:1,_t=new Float32Array(ii),Et=[0,1,2+St,4+St,6+St,8+St],Rt=0;for(let lt=1;lt<6;lt++)r[lt]<r[Rt]&&(Rt=lt);let Mt=[[0,1,4],[1,0,2],[2,1,3],[3,2],[4,0,5],[5,4]][Rt],dt=0;for(let lt of Mt){let Dt=Math.exp(-(r[lt]-r[Rt])/.012);_t[Et[lt]]=Dt,dt+=Dt}for(let lt=0;lt<ii;lt++)_t[lt]/=dt;R[M(Y,E,V)]=T.length,T.push([ft,wt,Nt]),N.push([O,C,st]),I.push(lr(1-Z*.4,.12,1)),k.push(_t)}let A=(V,E,Y,Q)=>{V<0||E<0||Y<0||Q<0||L.push([V,E,Y],[V,Y,Q])},B=(V,E,Y,Q,ft)=>ft?A(V,Q,Y,E):A(V,E,Y,Q);for(let V=1;V<g-1;V++)for(let E=1;E<y-1;E++)for(let Y=1;Y<p-1;Y++){let Q=R[M(Y,E,V)];if(Q<0)continue;let ft=m[M(Y,E,V)]<0;ft!==m[M(Y+1,E,V)]<0&&B(Q,R[M(Y,E-1,V)],R[M(Y,E-1,V-1)],R[M(Y,E,V-1)],!ft),ft!==m[M(Y,E+1,V)]<0&&B(Q,R[M(Y,E,V-1)],R[M(Y-1,E,V-1)],R[M(Y-1,E,V)],!ft),ft!==m[M(Y,E,V+1)]<0&&B(Q,R[M(Y-1,E,V)],R[M(Y-1,E-1,V)],R[M(Y,E-1,V)],!ft)}let W=T.length,X=[];{let V=new Set;for(let E of L)for(let Y=0;Y<3;Y++){let Q=E[Y],ft=E[(Y+1)%3],wt=Q<ft?Q*W+ft:ft*W+Q;V.has(wt)||(V.add(wt),X.push(Q,ft))}}let it=new Float32Array(W*ii),ht=new Float32Array(W*ii);k.forEach((V,E)=>it.set(V,E*ii));let U=new Float32Array(W).fill(1);for(let V of X)U[V]++;for(let V=0;V<14;V++){ht.set(it);for(let E=0;E<X.length;E+=2){let Y=X[E]*ii,Q=X[E+1]*ii;for(let ft=0;ft<ii;ft++)ht[Y+ft]+=it[Q+ft],ht[Q+ft]+=it[Y+ft]}for(let E=0;E<W;E++){let Y=1/U[E];for(let Q=0;Q<ii;Q++)ht[E*ii+Q]*=Y}[it,ht]=[ht,it]}let z=k.map((V,E)=>it.subarray(E*ii,(E+1)*ii)).map(V=>{let E=[...V.keys()].sort((Q,ft)=>V[ft]-V[Q]).slice(0,4),Y=E.reduce((Q,ft)=>Q+V[ft],0);return[E,E.map(Q=>V[Q]/Y)]}),H=k.map(V=>V.indexOf(cr(...V))),K=new $e({...Pn,aRest:3,aBi:4,aBw:4}),$=new Map,tt=i.map(V=>V.clone().invert()),mt=new j,nt=(V,E)=>{let Y=V*16+E,Q=$.get(Y);if(Q!==void 0)return Q;mt.set(...T[V]).applyMatrix4(tt[E]);let ft=t(E);return Q=K.v({position:T[V],normal:N[V],uv:[0,0],aCol:ft[0],aMat:ft[1],aAO:I[V],aRest:[mt.x,mt.y,mt.z],aBi:z[V][0],aBw:z[V][1]}),$.set(Y,Q),Q};for(let V of L){let E=V.map(Q=>H[Q]),Y=E[0]===E[1]||E[0]===E[2]?E[0]:E[1];K.tri(...V.map(Q=>nt(Q,Y)))}return{buf:K,field:u,inv:tt}}var qi=Math.hypot,Lf=Math.min,Zr=Math.max,Le=i=>(i-185)/430-.677,Pe=i=>(612-i)/430,Ka=i=>(i+.677)*430+185,Df=i=>612-i*430;function _s(i,t=2,e=!0){let n=i.map(s=>[s[0],s[1],s[2]||0]);for(let s=0;s<t;s++){let r=[],o=n.length;for(let a=0;a<(e?o:o-1);a++){let c=n[a],l=n[(a+1)%o];c[2]||!e&&a===0?r.push(c):r.push([c[0]*.75+l[0]*.25,c[1]*.75+l[1]*.25,0]),!l[2]&&(e||a<o-2)?r.push([c[0]*.25+l[0]*.75,c[1]*.25+l[1]*.75,0]):!e&&a===o-2&&r.push(l)}n=r}return n}var Uf=i=>i.filter((t,e)=>{let n=i[(e+1)%i.length];return qi(t[0]-n[0],t[1]-n[1])>1e-5}),dx=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},px=(i,t)=>{let e=qi(t[0]-i[0],t[1]-i[1])||1;return[(t[1]-i[1])/e,-(t[0]-i[0])/e]},Za=(i,t,e,n)=>{let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=(o[t]-e)*n,l=(a[t]-e)*n;if(c>=0&&s.push(o),c>=0!=l>=0){let u=c/(c-l);s.push([o[0]+(a[0]-o[0])*u,o[1]+(a[1]-o[1])*u])}}return s};function ye(i,t,e){let n=e.it??2,s=Uf(_s(t,n).map(M=>[Le(M[0]),Pe(M[1])]));dx(s)<0&&s.reverse();let r=s.length,o=typeof e.w=="function"?(M,_)=>e.w(Ka(_),Df(M)):()=>e.w,a=typeof e.m=="function"?(M,_)=>e.m(Ka(_),Df(M)):()=>e.m,[c,l]=e.bev||[.006,.006],u=e.steps||1,f=e.rim,d=e.side?[e.side]:[1,-1],h=s.map((M,_)=>px(M,s[(_+1)%r])),p=s.map((M,_)=>{let S=h[(_+r-1)%r],b=h[_],P=S[0]+b[0],F=S[1]+b[1],v=qi(P,F)||1;P/=v,F/=v;let x=Zr(.5,P*b[0]+F*b[1]);return[P,F,1/x,S[0]*b[0]+S[1]*b[1]<.8]}),y=M=>s.map((_,S)=>[_[0]-p[S][0]*p[S][2]*M,_[1]-p[S][1]*p[S][2]*M]),g=(M,_)=>{let b=(o(M+.004,_)-o(M-.004,_))/.008,P=(o(M,_+.004)-o(M,_-.004))/(2*.004),F=qi(1,b,P);return[1/F,-b/F,-P/F]},m=i.idx.length,R=(M,_,S,b,P,F)=>i.v({position:[M*_,S,b],normal:[M*P[0],P[1],P[2]],uv:[b,S],aCol:F[0],aMat:F[1],aAO:1});for(let M of d){let _=y(c),S=e.h||.016,b=1e9,P=-1e9,F=1e9,v=-1e9;for(let U of _)b=Lf(b,U[0]),P=Zr(P,U[0]),F=Lf(F,U[1]),v=Zr(v,U[1]);let x=new Map,T=(U,w)=>{let z=Math.round(U*2e5)+"_"+Math.round(w*2e5),H=x.get(z);return H===void 0&&(H=R(M,o(w,U),w,U,g(w,U),a(w,U)),x.set(z,H)),H},N=Math.ceil((P-b)/S),I=Math.ceil((v-F)/S);for(let U=0;U<N;U++){let w=Za(Za(_,0,b+U*S,1),0,b+(U+1)*S,-1);if(!(w.length<3))for(let z=0;z<I;z++){let H=Uf(Za(Za(w,1,F+z*S,1),1,F+(z+1)*S,-1));if(H.length<3)continue;let K=H.map($=>new Ot($[0],$[1]));for(let $ of zi.triangulateShape(K,[]))i.idx.push(...$.map(tt=>T(H[tt][0],H[tt][1])))}}let k=U=>{let w=U/u*Math.PI/2;return u===1?{r:c*(1-U),d:l*U}:{r:c*(1-Math.sin(w)),d:l*(1-Math.cos(w)),th:w}},q=(U,w,z,H,K,$,tt)=>{for(let mt=0;mt<r;mt++){let nt=(mt+1)%r,V=h[mt],E=p[mt][3]?V:p[mt],Y=p[nt][3]?V:p[nt];if(qi(s[nt][0]-s[mt][0],s[nt][1]-s[mt][1])<1e-6)continue;let Q=[[U,w,mt,E,K],[U,w,nt,Y,K],[z,H,nt,Y,$],[z,H,mt,E,$]].map(([ft,wt,Nt,Ft,O])=>R(M,wt(Nt),ft[Nt][1],ft[Nt][0],O(Ft,Nt),tt(Nt)));i.idx.push(Q[0],Q[1],Q[2],Q[0],Q[2],Q[3])}},L=y(c*.5).map(U=>o(U[1],U[0])),G=s.map(U=>f||a(U[1],U[0])),A=(U,w,z,H)=>{let K=g(_[w][1],_[w][0]),$=[K[0]*z,K[1]*z+U[1]*H,K[2]*z+U[0]*H],tt=qi(...$);return[$[0]/tt,$[1]/tt,$[2]/tt]},B=_.map(U=>o(U[1],U[0]));for(let U=0;U<u;U++){let w=k(U),z=k(U+1),H=u===1?.785:w.th,K=u===1?.785:z.th;q(y(w.r),$=>(U?L[$]:B[$])-w.d,y(z.r),$=>L[$]-z.d,($,tt)=>A($,tt,Math.cos(H),Math.sin(H)),($,tt)=>A($,tt,Math.cos(K),Math.sin(K)),$=>G[$])}let W=L.map(U=>U-l),X=e.crown||0,it=e.inner!==void 0?1:X?4:1,ht=U=>1-(1-U)**2;for(let U=0;U<it;U++){let w=U/it,z=(U+1)/it,H=tt=>e.inner??0,K=tt=>s.map((mt,nt)=>[mt[0]+p[nt][0]*X*ht(tt),mt[1]+p[nt][1]*X*ht(tt)]),$=tt=>(mt,nt)=>{let V=X?2*X*(1-tt)/Zr(.03,W[nt]):0,E=qi(1,V);return[V/E,mt[1]/E,mt[0]/E]};q(K(w),tt=>W[tt]+(H(tt)-W[tt])*w,K(z),tt=>W[tt]+(H(tt)-W[tt])*z,$(w),$(z),tt=>G[tt])}if(e.inner!==void 0){let U=s.map(z=>new Ot(z[0],z[1])),w=s.map(z=>R(M,e.inner,z[1],z[0],[-1,0,0],f||a(z[1],z[0])));for(let z of zi.triangulateShape(U,[]))i.idx.push(...z.map(H=>w[H]))}}zs(i,m)}function zs(i,t=0){let e=i.d.position,n=i.d.normal,s=i.idx;for(let r=t;r<s.length;r+=3){let[o,a,c]=[s[r]*3,s[r+1]*3,s[r+2]*3],l=e[a]-e[o],u=e[a+1]-e[o+1],f=e[a+2]-e[o+2],d=e[c]-e[o],h=e[c+1]-e[o+1],p=e[c+2]-e[o+2];if((u*p-f*h)*(n[o]+n[a]+n[c])+(f*d-l*p)*(n[o+1]+n[a+1]+n[c+1])+(l*h-u*d)*(n[o+2]+n[a+2]+n[c+2])<0){let g=s[r+1];s[r+1]=s[r+2],s[r+2]=g}}}var mx={D:[[0,0,0,4,1.4,4,2,3.2,2,.8,1.4,0,0,0]],C:[[2,4,0,4,0,0,2,0]],4:[[0,4,0,1.4,2,1.4],[1.6,2.4,1.6,0]],0:[[0,0,0,4,2.2,4,2.2,0,0,0]],1:[[.6,4,.6,0]],S:[[2,4,0,4,0,2,2,2,2,0,0,0]],V:[[0,4,1,0,2,4]],A:[[0,0,1,4,2,0],[.5,1.3,1.5,1.3]],R:[[0,0,0,4,2,4,2,2,0,2],[1,2,2,0]],T:[[0,4,2,4],[1,4,1,0]],P:[[0,0,0,4,2,4,2,2,0,2]],I:[[1,4,1,0]],L:[[0,4,0,0,2,0]],E:[[2,4,0,4,0,0,2,0],[0,2,1.6,2]],N:[[0,0,0,4,2,0,2,4]],H:[[0,0,0,4],[2,0,2,4],[0,2,2,2]],U:[[0,4,0,0,2,0,2,4]],Q:[[0,0,0,4,2,4,2,0,0,0],[1.3,1,2.4,-.6]],W:[[0,4,.5,0,1,3,1.5,0,2,4]]};function Os(i,t,e,n,s,r,o,a,c,l=.55,u=3.1,f=1){let d=s/4,h=Math.cos(r),p=Math.sin(r),y=i.idx.length,g=a<0?1:-1,m=0;for(let R of t){for(let M of mx[R]||[])for(let _=0;_<M.length-2;_+=2){let[S,b,P,F]=[M[_],M[_+1],M[_+2],M[_+3]],v=qi(P-S,F-b),x=(P-S)/v*l/2,T=(F-b)/v*l/2;S-=x,b-=T,P+=x,F+=T;let N=[[S-T,b+x],[S+T,b-x],[P+T,F-x],[P-T,F+x]].map(([I,k])=>{let q=(m+I)*d*f,L=(4-k)*d,G=e+g*(q*h-L*p),A=n+q*p+L*h;return i.v({position:[a*o(G,A),Pe(A),Le(G)],normal:[a,0,0],uv:[0,0],aCol:c[0],aMat:c[1],aAO:1})});i.idx.push(N[0],N[1],N[2],N[0],N[2],N[3])}m+=(R==="1"||R==="I")&&f>1?1.9:u}zs(i,y)}function Po(i,t,e=1.25,n=.0135,s=[-.45,0,-1.08],r=[68,104,152]){let o=new Uint8Array(r[0]*r[1]*r[2]),a=(l,u,f)=>{let d=(l-s[0])/n|0,h=(u-s[1])/n|0,p=(f-s[2])/n|0;return d<0||h<0||p<0||d>=r[0]||h>=r[1]||p>=r[2]?-1:(p*r[1]+h)*r[0]+d};for(let l of i){let u=l.d.position,f=l.idx;for(let d=0;d<f.length;d+=3){let h=f[d]*3,p=f[d+1]*3,y=f[d+2]*3,g=Zr(qi(u[p]-u[h],u[p+1]-u[h+1],u[p+2]-u[h+2]),qi(u[y]-u[h],u[y+1]-u[h+1],u[y+2]-u[h+2]),qi(u[y]-u[p],u[y+1]-u[p+1],u[y+2]-u[p+2])),m=Math.ceil(g/n)||1;for(let R=0;R<=m;R++)for(let M=0;M<=m-R;M++){let _=R/m,S=M/m,b=1-_-S,P=a(u[h]*b+u[p]*_+u[y]*S,u[h+1]*b+u[p+1]*_+u[y+1]*S,u[h+2]*b+u[p+2]*_+u[y+2]*S);P>=0&&(o[P]=1)}}}let c=[];for(let l=0;l<30;l++){let u=1-(l+.5)/15,f=Math.sqrt(1-u*u),d=l*2.39996;c.push([Math.cos(d)*f,u,Math.sin(d)*f])}for(let l of t){let u=l.d.position,f=l.d.normal,d=l.d.aAO;for(let h=0;h<d.length;h++){let p=u[h*3],y=u[h*3+1],g=u[h*3+2],m=f[h*3],R=f[h*3+1],M=f[h*3+2],_=0,S=0;for(let b of c){let P=b[0]*m+b[1]*R+b[2]*M;if(!(P<.15)){S+=P;for(let F=1;F<8;F++){let v=n*(.7+F),x=a(p+m*n*1.3+b[0]*v,y+R*n*1.3+b[1]*v,g+M*n*1.3+b[2]*v);if(x>=0&&o[x]){_+=P*(1-F/10);break}}}}d[h]*=Zr(.1,1-_/S*e)}}}var Ae=j,Bf=Math.hypot,hi=Math.min,pn=Math.max,li=Math.abs,es=Math.PI,fn=(i,t=0,e=1)=>hi(e,pn(t,i)),Ve=(i,t,e)=>i+(t-i)*e,xn=(i,t,e)=>{let n=fn((e-i)/(t-i));return n*n*(3-2*n)},me,gx={helmet:[[.014,.024,.03],[0,.1,0,3]],helmetB:[[.01,.01,.011],[0,.3,0,3]],redD:[[.018,.019,.021],[0,.4,0,7]],sRed:[[.03,.03,.033],[0,.3,0,3]],sWhite:[[.045,.045,.048],[0,.4,0,3]]},Nf=(i,t,e)=>Math.exp(-(((i-t)/e)**2));var vx=i=>612-i*430;function Ff(i,t){let e=n=>{let s=0;for(;s<i.length-2&&n>i[s+1][0];)s++;let r=i[pn(0,s-1)],o=i[s],a=i[s+1],c=i[hi(i.length-1,s+2)],l=fn((n-o[0])/(a[0]-o[0]));return o.map((u,f)=>{let d=(a[f]-r[f])/(a[0]-r[0]||1)*(a[0]-o[0]),h=(c[f]-o[f])/(c[0]-o[0]||1)*(a[0]-o[0]),p=l*l,y=p*l;return(2*y-3*p+1)*u+(y-2*p+l)*d+(3*p-2*y)*a[f]+(y-p)*h})};return(n,s,r=0)=>{let o=e(s),a=Math.cos(n),c=Math.sin(n),l=2/(o[6]||2.4),u=pn(.002,o[1]),f=pn(.002,c>0?o[2]:o[3]),d=u*Math.sign(a)*li(a)**l,h=f*Math.sign(c)*li(c)**l,p=d/(u*u),y=h/(f*f),g=Bf(p,y)||1;p/=g,y/=g;let m=r+(t?t(n,s,d,h):0);return[d+(o[4]||0)+p*m,s,h+(o[5]||0)+y*m]}}function kf(i,t,e,n,s,r,o,a=3){let c=[];for(let h=0;h<=r;h++)for(let p=0;p<=s;p++)c.push(t(p/s*2*es,Ve(e,n,h/r)));let l=i.n,u=i.idx.length,f=s+1,d=(h,p)=>[h[0]-p[0],h[1]-p[1],h[2]-p[2]];for(let h=0;h<=r;h++)for(let p=0;p<=s;p++){let y=c[h*f+p],g=d(c[h*f+(p+1>s?1:p+1)],c[h*f+(p?p-1:s-1)]),m=d(c[hi(r,h+1)*f+p],c[pn(0,h-1)*f+p]),R=[m[1]*g[2]-m[2]*g[1],m[2]*g[0]-m[0]*g[2],m[0]*g[1]-m[1]*g[0]],M=Bf(...R)||1;R=R.map(b=>b/M);let _=p/s*2*es;R[0]*Math.cos(_)+R[2]*Math.sin(_)<0&&(R=R.map(b=>-b));let S=o(_,y[1],y[0],y[2]);i.v({position:y,normal:R,uv:[p/s,y[1]],aCol:S[0],aMat:S[1],aAO:1})}for(let h=0;h<r;h++)for(let p=0;p<s;p++){let y=l+h*f+p;i.quad(y,y+f,y+f+1,y+1)}for(let[h,p,y]of[[1,0,-1],[2,r,1]])if(a&h){let g=[0,0,0];for(let M=0;M<s;M++)for(let _=0;_<3;_++)g[_]+=c[p*f+M][_]/s;let m=o(0,g[1],g[0],g[2]),R=i.v({position:g,normal:[0,y,0],uv:[0,0],aCol:m[0],aMat:m[1],aAO:1});for(let M=0;M<s;M++){let _=l+p*f+M,S=i.v({position:c[p*f+M],normal:[0,y,0],uv:[0,0],aCol:m[0],aMat:m[1],aAO:1});M===s-1&&i.v({position:c[p*f],normal:[0,y,0],uv:[0,0],aCol:m[0],aMat:m[1],aAO:1}),i.tri(R,S,S+1)}}zs(i,u)}function Kr(i,t,e,n,s,r){let o=new Vr(new vs(t.map(a=>new Ot(a[0],a[1]))),{depth:e,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:1});mn(i,o,s,r,1)}var Mh=(i,t=-.2)=>Po([i],[i],1,.0125,[-.32,t,-.32],[52,80,52]),zf=(i,t=1)=>[[1,1,1],[i,.52,t,8]];function Of(i,t,e,n){let s=(r,o=20)=>Array.from({length:o},(a,c)=>[Math.cos(c/o*6.2832)*r,Math.sin(c/o*6.2832)*r]);Kr(i,s(t),.01,.006,me.armor,e),n&&Kr(i,s(t*.9),.015,.0025,me.sRed,e),Kr(i,s(t*.78),.0165,.003,me.armor,e),Kr(i,[[-t*.46,t*.34],[0,t*.16],[t*.46,t*.34],[t*.3,-t*.06],[0,-t*.48],[-t*.3,-t*.06]].map(r=>[-r[0],-r[1]]),.0205,.0012,me.sWhite,e)}function Hf({mesh:i,flesh:t,body:e,steerIn:n,PIV:s,girl:r=!1}){me=r?{...ot,...gx}:ot;let o=r?{g:[-.045,-.145,.14],f:[.182,.478,-.315],hy:-.012,hz:.03,hp:.1,cp:.06,max:1.08}:{g:[0,0,0],f:[.19,.412,-.272],hy:0,hz:0,hp:0,cp:0,max:9},a=new _n,c=new _n,l=new _n;e.add(a),a.add(c),c.add(l),c.position.set(0,.115,-.008);{let Z=new $e(Pn);l.position.set(0,.434,.024),l.scale.setScalar(r?.86:.93),kf(Z,Ff([[-.03,.052,.05,.055,0,0,2],[.03,.054,.052,.056,0,.004,2],[.08,.056,.054,.058,0,.008,2]]),-.03,.08,20,6,()=>me.pants2);let rt=(_t,Et,Rt)=>ln(ln(li(Et-.15+(Rt-.1)*.1)-.043,-(Rt-.03-li(_t)*.1),.006),li(_t)-.2,.002),St=(_t,Et,Rt)=>{let Mt=li(_t),dt=hr(_t,Et-.15,Rt+.004,.124,.134,.146);return dt=Ke(dt,Bn(_t,Et-.16,Rt+.072,.078,.07,.078,.03),.05),dt=Ke(dt,ln(Bn(_t,Et-.078,Rt-.07,.088,.04,.088,.03),Mt*.62+(Rt-.1)*.8-.062,.012),.022),dt=ln(dt,-(Et-.036-Rt*.1),.006),dt=Ke(dt,ln(Bn(_t,Et-.236,Rt+.115,.052,.01,.05,.006),-(Et-.222),.004),.012),r||(dt=Ke(dt,ln(Bn(Mt-.036,Et-.28,Rt-.012,.012,.012,.058,.005),Et-.292,.003),.006)),ln(dt,-ln(rt(_t,Et,Rt),-(dt+.009),.002),.002)};if(Vf(Z,St,[-.15,.01,-.18],[.15,.312,.19],.0078,(_t,Et,Rt)=>{let Mt=li(_t),dt=Et-.15+(Rt-.1)*.1;return li(dt)<.0445&&Rt>.026||Et<.05||Et<.095-Rt*.12||Et-.17>li(Rt+.02)*-.2&&Mt<.018||Et-.125+Rt*.32<0&&Rt<.04?me.helmetB:me.helmet}),!r)for(let _t of[-1,1]){let Et=[];for(let Rt=0;Rt<=16;Rt++){let Mt=Ve(es,1.22,Rt/16),dt=.05,lt=.22;for(let Dt=0;Dt<18;Dt++){let Ct=(dt+lt)/2,Zt=Math.cos(Mt)*Ct;St(_t*Math.sin(Mt)*Ct,.125-Zt*.32,Zt)<0?dt=Ct:lt=Ct}Et.push([_t*Math.sin(Mt)*(dt+6e-4),.125-Math.cos(Mt)*dt*.32,Math.cos(Mt)*(dt+6e-4)])}Ie(Z,Et,.0052,me.sRed,40,6,1)}{let Rt=Z.n,Mt=Z.idx.length;for(let dt=0;dt<=8;dt++)for(let lt=0;lt<=36;lt++){let Dt=Ve(-1.38,1.38,lt/36),Ct=Ve(-.31,.33,dt/8),Zt=[Math.sin(Dt)*Math.cos(Ct)*.1255,.15-(Math.cos(Dt)*.144-.1)*.1+Math.sin(Ct)*.134,-.004+Math.cos(Dt)*Math.cos(Ct)*.1475];Z.v({position:Zt,normal:[Math.sin(Dt)*Math.cos(Ct),Math.sin(Ct),Math.cos(Dt)*Math.cos(Ct)],uv:[0,0],aCol:me.visor[0],aMat:me.visor[1],aAO:1})}for(let dt=0;dt<8;dt++)for(let lt=0;lt<36;lt++){let Dt=Rt+dt*37+lt;Z.quad(Dt,Dt+1,Dt+36+2,Dt+36+1)}zs(Z,Mt);for(let dt of[-.32,.34])Ie(Z,Array.from({length:13},(lt,Dt)=>{let Ct=Ve(-1.36,1.36,Dt/12);return[Math.sin(Ct)*Math.cos(dt)*.1275,.15-(Math.cos(Ct)*.144-.1)*.1+Math.sin(dt)*.134,-.004+Math.cos(Ct)*Math.cos(dt)*.1495]}),.0032,me.helmetB,30,5,1)}for(let _t of[-1,1]){jt(Z,[_t*.112,.15,.012],[_t*.131,.15,.012],.024,.02,me.armor,8,1),jt(Z,[_t*.129,.15,.012],[_t*.1325,.15,.012],.009,.008,me.steel,6,1);for(let Et=0;Et<3;Et++)we(Z,_t*(.03+Et*.013),.086-Et*.002,.1505-Et*.009,.0045,.01,.004,me.dark,0,_t*.5);r||we(Z,_t*.036,.292,.045,.008,.003,.014,me.dark,.28)}for(let _t=-1;_t<=1;_t++)we(Z,_t*.024,.168,-.152,.008,.013,.004,me.dark,-.1);Mh(Z,-.1),i(Z.geo(),l)}let u=.285,f=.262,d=.425,h=.425,p=[],y=r?[.15,.352,-.014]:[.202,.352,-.014],g=r?[.088,-.032,.008]:[.096,-.032,.01];for(let Z of[1,-1]){let rt=new $e(Pn),St=new _n,_t=[.293+o.g[0],1.0512+o.g[1],.2795+o.g[2]],Et=[.388+o.g[0],1.0512+o.g[1],.237+o.g[2]],Rt=new Ae(Et[0]-_t[0],0,Et[2]-_t[2]).normalize(),Mt=new Ae(-Rt.z,0,Rt.x).normalize();Mt.z<0&&Mt.negate();let dt=(ut,Tt,Pt)=>{let Xt=new Ae(Ve(_t[0],Et[0],ut),_t[1],Ve(_t[2],Et[2],ut)).addScaledVector(Mt,Math.cos(Pt)*Tt);return[Z*Xt.x,Xt.y+Math.sin(Pt)*Tt,Xt.z]};for(let ut=0;ut<4;ut++){let Tt=.16+ut*.235,Pt=.0285;ut===0?Ie(rt,[dt(Tt,.044,1.9),dt(Tt,.05,1.1),dt(Tt,.068,.55),dt(Tt,.08,.12),dt(Tt,.076,-.18)],.0098,me.glove,14,8,1):Ie(rt,[dt(Tt,.042,2),dt(Tt,.041,1.25),dt(Tt,.037,.45),dt(Tt,Pt+.003,-.5),dt(Tt,Pt,-1.4),dt(Tt,Pt,-2.1)],.01-ut*4e-4,me.glove,18,8,1);let fe=dt(Tt,.049,1.55);jt(rt,fe,dt(Tt,.056,1.5),.0088,.006,me.sWhite,6,1)}Ie(rt,[dt(.02,.046,2.6),dt(-.06,.04,3.3),dt(-.02,.032,4.1),dt(.12,.03,4.7)],.0108,me.glove,12,8,1);let lt=[Z*(.345+o.g[0]),1.082+o.g[1],.178+o.g[2]];{let ut=dt(.08,.04,1.9),Tt=dt(.93,.038,1.9),Pt=dt(.93,.034,3.4),Xt=dt(.08,.034,3.4),fe=(ie,Xe)=>[lt[0]+ie,lt[1]+Xe,lt[2]+.004],_e=[[ut,fe(-Z*.027,.017)],[Tt,fe(Z*.025,.017)],[Pt,fe(Z*.025,-.017)],[Xt,fe(-Z*.027,-.017)]],ae=rt.idx.length;for(let ie=0;ie<4;ie++){let Xe=_e[ie],Zn=_e[(ie+1)%4],on=[Xe[0],Zn[0],Zn[1],Xe[1]],an=new Ae(...on[1]).sub(new Ae(...on[0])),wn=new Ae(...on[3]).sub(new Ae(...on[0])),Be=an.cross(wn).normalize(),nn=new Ae(...on[0]).add(new Ae(...on[2])).multiplyScalar(.5),sn=new Ae(...ut).add(new Ae(...Pt)).add(new Ae(..._e[0][1])).add(new Ae(..._e[2][1])).multiplyScalar(.25);Be.dot(nn.sub(sn))<0&&Be.negate();let Ge=on.map(Sn=>rt.v({position:Sn,normal:[Be.x,Be.y,Be.z],uv:[0,0],aCol:me.leather[0],aMat:me.leather[1],aAO:1}));rt.quad(...Ge)}for(let ie of _e.flatMap((Xe,Zn)=>[[Xe[0],Xe[1]],[Xe[0],_e[(Zn+1)%4][0]]]))jt(rt,ie[0],ie[1],.0085,.0085,me.leather,7,1);zs(rt,ae);let De=[(ut[0]+Tt[0]+lt[0]*2)/4,(ut[1]+Tt[1])/4+lt[1]/2+.014,(ut[2]+Tt[2])/4+lt[2]/2];we(rt,De[0],De[1],De[2]+.004,.027,.005,.021,me.sWhite,-.1,0,0,1),we(rt,De[0],De[1]+.005,De[2]+.004,.017,.003,.013,me.sRed,-.1,0,0,1)}jt(rt,[lt[0],lt[1]-.002,lt[2]+.014],[lt[0]+Z*.004,lt[1]+.01,lt[2]-.036],.034,.04,me.leather,14,1),jt(rt,[lt[0]+Z*.001,lt[1]+.003,lt[2]-.006],[lt[0]+Z*.002,lt[1]+.006,lt[2]-.018],.0385,.0395,me.armor,14,1),Po([rt],[rt],.9,.008,[Z>0?.2+o.g[0]:-.5+o.g[0],.95+o.g[1],.08+o.g[2]],[40,34,40]),n.add(St),St.position.set(...lt);let Dt=new $e(Pn),Ct=Ff([[.28,.05,.05,.052,0,0,2.4],[.34,.049,.049,.052,0,0,2.4],[.4,.045,.05,.048,0,.004,2.4],[.44,.04,.048,.044,0,.008,2.3]],(ut,Tt)=>-.002*Nf(Tt,.345,.004));kf(Dt,Ct,.275,.44,26,18,(ut,Tt,Pt,Xt)=>Tt<.3?me.leather:Xt>.012?me.sWhite:me.leather);for(let ut of[.325,.372]){for(let Xt=0;Xt<22;Xt++){let fe=Xt/22*2*es;jt(Dt,Ct(fe,ut,.001),Ct(fe+2*es/22,ut,.001),.0065,.0065,me.leather,4,1)}let Tt=m(Z),Pt=Ct(Tt>0?0:es,ut,.004);we(Dt,Pt[0],ut,0,.005,.012,.014,me.redD,0,0,0,1)}Mh(Dt,-.12);let Zt=new $e(Pn),Ut=(ut,Tt,Pt)=>[Ka(ut),vx(Tt),Pt],Qt=ut=>Le(ut);ye(Zt,[Ut(-.052,.075,1),Ut(.046,.078,1),Ut(.052,.045),Ut(.075,.008),Ut(.12,-.022),Ut(.168,-.036),Ut(.196,-.056),Ut(.197,-.074,1),Ut(-.07,-.074,1),Ut(-.077,-.045),Ut(-.066,0),Ut(-.058,.04)],{w:(ut,Tt)=>{let Pt=Qt(ut),Xt=Pe(Tt);return Ve(.036,.046,xn(-.02,.11,Pt))-.02*xn(.14,.2,Pt)-.012*xn(-.045,.05,Xt)*xn(0,.08,Pt)-.014*xn(-.05,0,Xt)*xn(.05,.15,Pt)+.004*xn(-.05,-.075,Xt)},bev:[.013,.014],steps:2,m:(ut,Tt)=>{let Pt=Qt(ut),Xt=Pe(Tt);return Pt>.135?me.leather:Pt<-.035?Xt>.012&&Xt<.04?me.redD:me.leather:Xt<-.028+Pt*.12?me.sWhite:me.leather},crown:.004,h:.011}),ye(Zt,[Ut(-.08,-.07,1),Ut(.2,-.07,1),Ut(.201,-.082,1),Ut(.18,-.089,1),Ut(.055,-.089,1),Ut(.04,-.083,1),Ut(.008,-.083,1),Ut(.002,-.1,1),Ut(-.074,-.1,1),Ut(-.081,-.092,1)],{w:ut=>{let Tt=Qt(ut);return Ve(.039,.05,xn(-.02,.11,Tt))-.019*xn(.14,.205,Tt)-.006*Nf(Tt,.025,.03)},bev:[.003,.003],m:me.pants2,it:0,h:.012});for(let ut=0;ut<5;ut++){let Tt=.056+ut*.013,Pt=.026-ut*.0125;jt(Zt,[-.022,Pt,Tt],[.022,Pt,Tt],.0032,.0032,me.pants2,5,1)}we(Zt,0,-.02,.128,.024,.004,.022,me.pants2,.32,0,0,1);for(let ut of[-1,1])we(Zt,ut*.0415,.022,-.004,.004,.022,.022,me.armor,.1,0,0,1),jt(Zt,[ut*.042,.024,-.002],[ut*.048,.024,-.002],.008,.007,me.steel,8,1);Mh(Zt,-.14);let et=()=>{let ut=new _n;return e.add(ut),ut};i(rt.geo(),St).position.set(-lt[0],-lt[1],-lt[2]);let bt=[et(),i(Dt.geo(),e),i(Zt.geo(),e)];p.push({s:Z,arm:[et(),et()],hand:St,leg:bt,wr:new Ae(...lt),off:0})}function m(Z){return-Z}let R=new Ae,M=new Ae,_=new Ae,S=new Ae,b=new Ae,P=new de,F=new de,v=new Ae,x=new Ae,T=new Ae,N=new Ae,I=(Z,rt,St,_t)=>{S.subVectors(St,rt).normalize(),_.crossVectors(S,_t).normalize(),b.crossVectors(_,S),P.makeBasis(_,S,b),Z.position.copy(rt),Z.quaternion.setFromRotationMatrix(P)},k=(Z,rt,St,_t,Et,Rt)=>{let Mt=R.subVectors(rt,Z),dt=hi(Mt.length(),(St+_t)*.999);Mt.normalize();let lt=(St*St-_t*_t+dt*dt)/(2*dt),Dt=Math.sqrt(pn(0,St*St-lt*lt));return M.copy(Et).addScaledVector(Mt,-Et.dot(Mt)).normalize(),Rt.copy(Z).addScaledVector(Mt,lt).addScaledVector(M,Dt)},q={},L=(Z,rt,St,_t,Et)=>{let Rt=q[Z]||(q[Z]=[rt,0]);for(let Mt=pn(1,Math.ceil(Et*120)),dt=Et/Mt;Mt--;)Rt[1]+=((rt-Rt[0])*St*St-Rt[1]*2*_t*St)*dt,Rt[0]+=Rt[1]*dt;return Rt[0]},G=(Z,rt,St)=>Math.sin(Z*rt+St)*.5+Math.sin(Z*rt*1.73+St*2.1)*.3+Math.sin(Z*rt*2.91+St*.7)*.2,A=0,B=null,W=0,X=0,it=0,ht=0,U=0,w=0,z={t:2,y:0,p:0,hold:0},H=new de,K=new On,$=new On,tt=new Ae,mt=new Ae(0,0,1),nt=new de,V=(Z,rt)=>.01*G(rt,2.3,1)*fn(Z.speed/6)*(1-Z.slide)+.05*G(rt,.5,4)*Z.foot*fn(1-Z.speed)*.4;function E(Z,rt,St,_t,Et=!1){let Rt=Z.slide,Mt=Z.donut||0,dt=Z.speed,lt=Z.foot,Dt=Z.footSide,Ct=1-Rt,Zt=Z.grounded?0:1,Ut=Et?0:1,Qt=Ve(Z.lean,Z.steer*.95*fn(dt/6),.72),et=fn(li(Qt)*1.75)*Ct*(1-lt),Bt=fn(Z.beta,-1.1,1.1)*fn(dt/4),bt=fn(Z.aLong,-11,8),ut=fn(bt/5)*(1-.6*Rt),Tt=fn(-bt/9),Pt=fn((bt-w)/pn(rt,.001)*.02,-1,1);w=bt,B===null&&(B=Z.cue),Z.cue!==B&&(B=Z.cue,A=1),A=pn(0,A-rt*2.6),Z.shiftT&&!X&&(it=1),X=Z.shiftT,it=pn(0,it-rt*5),dt>.15&&(W=(W+dt*rt/.8)%1),ht=dt<.4&&Z.throttle<.08?ht+rt:0;let Xt=fn(dt/9)*Ut,fe=xn(12,32,dt)*Ut,_e=fn(1-dt/1.5)*Ut,ae=Math.sin(St*Ve(1.7,2.5,Xt))*Ut,De=fn(Z.suspV,-2.5,2.5)*Ut;if(z.t-=rt,z.t<0&&Ut)if(z.hold)z.hold=0,z.y=z.p=0,z.t=Ve(1.6,3.2,Math.random())*(_e>.5?1:1.7);else{let ce=Math.random(),Ue=Math.random()<.5?-1:1;z.hold=1,ce<.28?(z.y=0,z.p=.3,z.t=.45):(z.y=Ue*Ve(.35,.85,Math.random())*Ve(.55,1,_e),z.p=Ve(-.05,.1,Math.random()),z.t=Ve(.5,1.5,Math.random())*Ve(.6,1,_e))}let ie=Ut*(1-et)*Ct*(1-.5*fe),Xe=L("gy",z.y*ie,9,.85,rt),Zn=L("gp",z.p*ie,9,.85,rt),on=Math.sin(St*90)*.0012*(Z.rpm/9e3)*Ut,an=L("hx",Qt*.118*Ct*(1-lt)+Dt*.035*lt-Z.lean*.15*Rt+Z.steer*.1*Mt,11.5,.72,rt)+.01*G(St,.43,2)*ie*Ve(.6,1.5,_e),wn=L("hz",-.335+o.hz-.035*ut-.09*fn(Z.up||0)+.06*Tt-.03*xn(20,38,dt)+.085*Rt+.05*Mt+.055*lt,9,.65,rt)+.008*G(St,.31,5)*ie,Be=L("hy",.9+o.hy-Z.susp*.55*(1-(Z.sit||0))+.085*Zt+.04*Rt+.02*A+.014*fn(-Z.suspV,0,3)+.012*et,13,.42,rt)+on;a.position.set(an,Be,wn),a.rotation.set(L("hp",.43+o.hp+.07*ut+.1*xn(18,40,dt)-.05*Tt-.17*lt-.1*Rt,9,.7,rt),L("hyw",Qt*.24*Ct*(1-lt)+Bt*.2,11,.75,rt),L("hr",-Qt*.07*Ct*(1-lt)+Z.lean*.34*Rt,11,.7,rt)+.014*G(St,.43,2)*ie*(1+_e),"YXZ");let nn=L("cp",hi(o.max-a.rotation.x,.3+o.cp+.3*ut+.3*xn(14,38,dt)-.2*Tt-Pt*.1+.1*et-.12*Rt-.12*Zt+.42*fn(Z.up||0,-.2,.6)+.1*A-.15*lt),9,.55,rt)+ae*Ve(.007,.017,_e)+.01*G(St,6.1,1)*fe+L("sv",De*.035,14,.4,rt)+.035*it*(1-it)*4;if(c.rotation.set(nn,L("cy",Qt*.16*Ct*(1-lt)+Bt*.42+Z.delta*.3,11,.6,rt)+.02*G(St,.57,3)*ie*(1+1.4*_e)+Xe*.16,L("cr",-Qt*.12*Ct*(1-lt)+Z.lean*.5*Rt+Z.steer*.1*Mt,11,.6,rt)+.013*G(St,4.7,6)*fe+.014*G(St,.5,8)*ie,"YXZ"),r){let ce=a.rotation.x+c.rotation.x;a.rotation.x=ce*.7,c.rotation.x=ce*.3}let sn=L("ly",fn(Bt*.62+Qt*.75*Ct*(1-lt)+Z.steer*.55*Mt,-.95,.95),12,.8,rt),Ge=L("lr",Z.lean*.62+Qt*.1*Ct,11,.75,rt),Sn=a.rotation.x+nn;l.rotation.set(-Sn*.86+.04+.85*fn(Z.up||0,-.2,.6)+Zn+L("np",Tt*.1-ut*.05-De*.05,13,.35,rt)+.016*G(St,7.3,2)*fe-ae*.01,sn+Xe,Ge+.022*G(St,.8,9)*ie+.012*G(St,5.9,4)*fe,"YXZ"),a.updateMatrix(),c.updateMatrix(),F.makeRotationFromQuaternion(_t),U=L("rest",ht>2.6&&ht%17<11.5?1:0,5.5,.95,rt);let gn=p.map(ce=>ce.wr.clone().sub(s).applyMatrix4(F).add(s)),En=ce=>new Ae(ce.s*(y[0]-.012*et*(ce.s===Math.sign(Qt)?1:0)),y[1]+ae*Ve(.002,.006,_e)+.01*ut+.008*Tt+.004*G(St,1.1,ce.s*3)*ie,y[2]+.016*Tt+.01*ut).applyMatrix4(c.matrix).applyMatrix4(a.matrix);p.forEach((ce,Ue)=>{ce.off=ce.s>0?fn(U):0,ce.off>.001&&(H.makeRotationFromQuaternion(ce.leg[0].quaternion).setPosition(ce.leg[0].position),tt.set(-ce.s*.012,.215,.128).applyMatrix4(H),gn[Ue].lerp(tt,ce.off),gn[Ue].y+=.07*Math.sin(es*ce.off))}),Et&&r&&p.forEach((ce,Ue)=>{let D=En(ce);tt.copy(gn[Ue]).sub(D).setLength(.492),gn[Ue].copy(D).add(tt)});for(let ce=0;ce<7;ce++){let Ue=0;if(p.forEach((ct,xt)=>{ct.off<.5&&(Ue=pn(Ue,En(ct).distanceTo(gn[xt])-(u+f)*.985))}),Ue<=0)break;let D=1-fn(Ue*3.5,.08,.45);r?(a.rotation.x+=hi(Ue,.1)*.7,c.rotation.x+=hi(Ue,.1)*.4):c.rotation.x+=hi(Ue,.1)*1.1,c.rotation.y*=D,c.rotation.z*=D,a.rotation.y*=D,a.position.x*=D,a.position.z+=hi(Ue,.1)*.5,a.updateMatrix(),c.updateMatrix()}p.forEach((ce,Ue)=>{let D=ce.s,ct=En(ce),xt=gn[Ue],yt=Math.sign(Qt||1)===D?1:0;v.set(D*((r?.42:.8)+.45*Rt+(r?.08:.3)*ut-.25*et*yt+.1*G(St,2.7,D)*fe+.05*G(St,.7,D*2)*ie),(r?-.95:-.78)+.7*Rt+.15*ut-.25*et*yt+.2*et*(1-yt)-.25*lt+.1*G(St,3.3,D*4)*fe-.5*ce.off,-.4-.5*ce.off),k(ct,xt,u,f,v,T),x.set(-D*.25,.35,1),I(ce.arm[0],ct,T,x),I(ce.arm[1],T,xt,x.set(-D*.7,.25,.7)),ce.off>.001?(nt.copy(F).invert(),tt.copy(xt).sub(s).applyMatrix4(nt).add(s),ce.hand.position.copy(tt),S.set(0,1,0).applyQuaternion(ce.leg[0].quaternion),K.setFromUnitVectors(mt,S),ce.hand.quaternion.copy($).slerp(K,ce.off*.9)):(ce.hand.position.copy(ce.wr),ce.hand.quaternion.copy($));let at=Math.sign(Z.lean||1)===D,zt=at?pn(fn((Rt-.18)*1.6)*(dt>3||Mt>.2?1:0),Mt):0,Jt=D===Dt?lt*(1-Mt)*(Zt?0:1):0,qt=L("ft"+Ue,pn(zt,Jt),9,.62,rt),ne=L("kn"+Ue,yt?et*fn(dt/5)*(1-.45*xn(.62,.95,li(Z.lean))):-.1*et,13,.58,rt),le=Jt>zt&&D===Dt,ue=new Ae(D*g[0],g[1],g[2]).applyMatrix4(a.matrix),se=Z.lean,Te=le?xn(.15,.5,dt)*(1-xn(1.7,2.6,dt)):0,J=W<.6,pt=J?Ve(.27,-.21,W/.6):Ve(-.21,.27,xn(0,1,(W-.6)/.4)),At=J?0:.06*Math.sin((W-.6)/.4*es),It=Math.sin(St*23+Ue)*.012*qt*fn(dt/6),Lt=le?.32:.5,te=le?Ve(Ve(-.05,.2,xn(.8,3,dt)),pt,Te):Ve(.34,.2,Mt),Wt=le?.1+At*Te+xn(1.8,3.4,dt)*(.035+.02*Math.sin(St*17)):pn(.1,.115+Math.tan(li(se))*Lt*.95)+It,oe=new Ae(D*Ve(o.f[0]+.012*pn(0,ne),Lt,qt),Ve(o.f[1]+.01*pn(0,ne),Wt,qt)+(Zt?.02:0),Ve(o.f[2]-.018*pn(0,ne),te,qt)),xe=Math.cos(Z.lean),pe=Math.sin(Z.lean),Ne=e.position.y+hi((oe.z-.07)*Z.pitch,(oe.z+.19)*Z.pitch),re=He=>(.106+(le?At*Te+xn(1.8,3.4,dt)*(.03+.02*Math.sin(St*17)):0)*qt+.008+.045*(1-qt)*li(pe)-Ne+He*pe)/xe;Zt||(oe.y=pn(oe.y,re(oe.x)));let he=oe.distanceTo(ue),ve=(d+h)*.985;he>ve&&oe.lerp(ue,1-ve/he);let Ce=Ve(.17+1.75*pn(0,ne)+.8*hi(0,ne)+.05*G(St,.61,D*5)*ie+.12*_e,1,qt),Ht=re(0)+.03;if(v.set(D*Ce,.55,Ve(1,.85,qt)),k(ue,oe,d,h,v,T),!Zt)for(let He=0;He<6&&T.y<re(T.x)-.035;He++)v.x*=.72,v.y+=.12,k(ue,oe,d,h,v,T);I(ce.leg[0],ue,T,x.set(D*.1,1,.5)),I(ce.leg[1],T,oe,x.set(D*Ve(.12+.55*pn(0,ne),.5,qt),.25,1));let Vt=D*Ve(.12+.42*pn(0,ne),.42,qt),Yt=Ve(.1+(D<0?.16*Tt:0)-(D>0?.5*it*(1-it)*2:0)+.02*G(St,.9,D*7)*ie,.03,qt);N.set(-Math.sin(se)*qt,1,0).normalize(),b.set(Math.sin(Vt),-Math.sin(Yt),Math.cos(Vt)).normalize(),_.crossVectors(N,b).normalize(),S.crossVectors(b,_),P.makeBasis(_,S,b),ce.leg[2].position.copy(oe),ce.leg[2].quaternion.setFromRotationMatrix(P)}),Y&&Y(Z,rt,St),Nt&&Ft((ce,Ue)=>wt[Ue].multiplyMatrices(ce,Nt.inv[Ue]))}let Y=null,Q=null;if(r){let Et=new Ae(0,.04,-.078),Rt=Array.from({length:9},()=>new Ae),Mt=Rt.map(()=>new Ae),dt=new de,lt=new de,Dt=new de,Ct=new Ae,Zt=new Ae,Ut=new Ae,Qt=new Ae,et=new Ae,Bt=new $e(Pn),bt=0,ut=Xt=>[[.022,.013,.009],[0,.45,0,9]];for(let Xt=0;Xt<7;Xt++){let fe=Bt.n,_e=ut(Xt);for(let ae=0;ae<9;ae++)for(let De=0;De<=12;De++)Bt.v({position:[0,0,0],normal:[0,1,0],uv:[De/12+Xt*.37,ae/9],aCol:_e[0],aMat:_e[1],aAO:Ve(.55,1,ae/9)});for(let ae=0;ae<8;ae++)for(let De=0;De<12;De++){let ie=fe+ae*13+De;Bt.quad(ie,ie+1,ie+12+2,ie+12+1)}}Q=i(Bt.geo(),e);let Tt=Q.geometry.attributes.position,Pt=Q.geometry.attributes.normal;Y=(Xt,fe,_e)=>{l.updateMatrix(),lt.multiplyMatrices(a.matrix,c.matrix),dt.multiplyMatrices(lt,l.matrix),Dt.copy(lt).invert(),et.copy(Et).applyMatrix4(dt);let ae=Xt.speed,De=Xt.beta||0,ie=!bt||et.distanceTo(Rt[0])>.6,Xe=ie?.008:fe/pn(1,Math.ceil(fe/.0085)),Zn=ie?140:Math.round(fe/Xe),on=1.4+ae*.13;ie&&(bt=1,Rt.forEach((an,wn)=>{an.set(et.x,et.y-wn*.022*.8,et.z-wn*.022*.6),Mt[wn].copy(an)}));for(let an=0;an<Zn;an++){let wn=_e+an*Xe,Be=3+ae*.62,nn=hi(1,ae/16)*(2.2+ae*.1);for(let sn=1;sn<9;sn++){let Ge=Rt[sn],Sn=Mt[sn],gn=sn/9;Ct.copy(Ge).sub(Sn).multiplyScalar(Math.exp(-(ie?14:2.2)*Xe)).clampLength(0,.05),Sn.copy(Ge),Ge.add(Ct);let En=Math.sin(De)*ae-(Xt.r||0)*.5,ce=-Math.cos(De)*ae,Ue=Math.sin(wn*Be-sn*.85)+.6*Math.sin(wn*Be*1.7-sn*1.3+2);Ct.set(Math.sin(Xt.lean)*-9.8+on*(En-Ct.x/Xe)*.55+Ue*nn*gn,-9.8*Math.cos(Xt.lean)+on*(.1*ae-Ct.y/Xe)*.45+Math.cos(wn*Be*1.2-sn*.9)*nn*.8*gn,on*(ce*.55-Ct.z/Xe)*.55);let D=Ct.length();D>260&&Ct.multiplyScalar(260/D),Ge.addScaledVector(Ct,Xe*Xe)}Rt[0].copy(et),Ut.set(0,-.55,-.83).transformDirection(dt),Rt[1].lerp(Qt.copy(et).addScaledVector(Ut,.022),.5);for(let sn=0;sn<5;sn++)for(let Ge=1;Ge<9;Ge++){let Sn=Ct.subVectors(Rt[Ge],Rt[Ge-1]),gn=Sn.length()||1e-4,En=(gn-.022)/gn;Ge===1?Rt[Ge].addScaledVector(Sn,-En):(Rt[Ge].addScaledVector(Sn,-En*.6),Rt[Ge-1].addScaledVector(Sn,En*.4)),Qt.copy(Rt[Ge]).applyMatrix4(Dt),Qt.y>-.1&&Qt.y<.43&&Qt.z>-.122&&li(Qt.x)<.15&&(Qt.z=-.122,Rt[Ge].copy(Qt.applyMatrix4(lt)),Mt[Ge].lerp(Rt[Ge],.35))}}for(let an=0;an<7;an++){let wn=an/6*2-1,Be=1-.1*(an*.618%1);for(let nn=0;nn<9;nn++){let sn=nn/8;Zt.subVectors(Rt[hi(8,nn+1)],Rt[pn(0,nn-1)]).normalize(),Ut.set(1,0,0).addScaledVector(Zt,-Zt.x).normalize(),Qt.crossVectors(Zt,Ut);let Ge=hi(1,sn/Be),Sn=1+.1*Math.sin(an*2.4+sn*4+_e*(2+ae*.3))*sn,gn=wn*(.05+.008*Math.sin(es*sn))*Sn,En=-.01*(1-wn*wn)+.004*Math.sin(an*5.1),ce=(.02+.004*Math.sin(es*sn))*(1-.55*xn(.75,1,Ge)),Ue=.018*(1-.85*xn(.6,1,Ge))+.001,D=Rt[nn].x+Ut.x*gn+Qt.x*En,ct=Rt[nn].y+Ut.y*gn+Qt.y*En,xt=Rt[nn].z+Ut.z*gn+Qt.z*En;for(let yt=0;yt<=12;yt++){let at=yt/12*6.2832,zt=Ut.x*Math.cos(at)+Qt.x*Math.sin(at),Jt=Ut.y*Math.cos(at)+Qt.y*Math.sin(at),qt=Ut.z*Math.cos(at)+Qt.z*Math.sin(at),ne=(an*9+nn)*13+yt,le=Math.cos(at),ue=Math.sin(at);Tt.setXYZ(ne,D+Ut.x*le*ce+Qt.x*ue*Ue,ct+Ut.y*le*ce+Qt.y*ue*Ue,xt+Ut.z*le*ce+Qt.z*ue*Ue),Pt.setXYZ(ne,zt,Jt,qt)}}}Tt.needsUpdate=Pt.needsUpdate=!0}}let ft=Array.from({length:ii},()=>new de),wt=t.uB?t.uB.value:Array.from({length:ii},()=>new de),Nt=null;function Ft(Z){ft[0].copy(a.matrix),ft[1].multiplyMatrices(a.matrix,c.matrix),p.forEach((rt,St)=>{[rt.arm[0],rt.arm[1],rt.leg[0],rt.leg[1]].forEach((_t,Et)=>{_t.updateMatrix(),ft[2+Et*2+St].copy(_t.matrix)})}),ft.forEach(Z)}E({slide:0,donut:0,speed:13,foot:0,footSide:1,lean:0,steer:0,beta:0,aLong:0,grounded:!0,cue:0,shiftT:0,throttle:.3,suspV:0,susp:0,rpm:3e3,delta:0,pitch:0},1/60,0,new On,!0);let C=[];Ft((Z,rt)=>{C[rt]=Z.clone()}),Nt=If(C,Z=>Z<2?zf(Z===0?1:0):zf(1+(Z>>1),m(Z&1?-1:1)),.01,r);let st=new je(Nt.buf.geo(),t.mat);t.depth&&(st.userData.depthMat=t.depth),e.add(st);let vt=(Z,rt,St,_t,Et)=>{let Rt=C[Z],Mt=new Ae(0,rt,0).applyMatrix4(Rt),dt=new Ae(St,0,_t).normalize().transformDirection(Rt),lt=.01;for(let Ct=0;Ct<60;Ct++){let Zt=Nt.field(Mt.x+dt.x*lt,Mt.y+dt.y*lt,Mt.z+dt.z*lt);if(Zt>-4e-4)break;lt+=pn(8e-4,-Zt*.6)}let Dt=new Ae(St,0,_t).normalize();return In(Dt.x*(lt-Et),rt,Dt.z*(lt-Et),0,Math.atan2(Dt.x,Dt.z),0)};p.forEach((Z,rt)=>{let St=m(Z.s),_t=new $e(Pn),Et=vt(2+rt,.026,St,.1,.008);if(r||(Kr(_t,[[-.036,-.046],[-.046,-.008],[-.034,.044],[0,.058],[.034,.044],[.046,-.008],[.036,-.046],[0,-.056]],.006,.006,me.alu2,Et),Kr(_t,[[-.018,-.024],[-.02,.008],[0,.03],[.02,.008],[.018,-.024]],.0115,.003,me.sRed,Et),i(_t.geo(),Z.arm[0]),_t=new $e(Pn),Of(_t,.034,vt(4+rt,.002,St*.45,-.9,.008),0),i(_t.geo(),Z.arm[1])),r)return;_t=new $e(Pn),Of(_t,.054,vt(8+rt,.02,St*.62,.78,.009),1);let Rt=new _n;i(_t.geo(),Rt),Z.leg[1].add(Rt)});for(let Z in q)delete q[Z];return B=null,w=0,{update:E,micro:V,parts:[a,...p.flatMap(Z=>[...Z.arm,Z.hand,...Z.leg]),st,...Q?[Q]:[]]}}var xx=Math.min,yx=Math.max;var Sh=(i,t=0,e=1)=>xx(e,yx(t,i)),hn=(i,t,e)=>{let n=Sh((i-t)/(e-t));return n*n*(3-2*n)},ns=(i,t,e)=>i+(t-i)*e,Io=1.8484,Eh=i=>(i-122)*Io+175.1,Th=i=>612-(337-i)*Io,bh=i=>(i-175.1)/Io+122,wh=i=>337-(612-i)/Io,Si=i=>Le(Eh(i)),Ei=i=>Pe(Th(i)),Kt=(i,t,e)=>[e,Ei(t),Si(i)],Ja={RAKE:21*Math.PI/180,PIV:[0,.9,.495],FZ:.74,RZ:-.7,FR:.293,RR:.312},kt,Gf=()=>kt={...ot,red:[[.46,.007,.005],[0,.22,0,3]],redD:[[.33,.005,.004],[0,.26,0,3]],grey:[[.085,.085,.09],[.3,.42,0,3]],can:[[.2,.2,.205],[.8,.4,0,0]],cover:[[.27,.235,.175],[.75,.38,0,0]],slick:[[.017,.017,.018],[0,.62,0,0]],smoke:[[.028,.03,.034],[.1,.06,0,0]]};function Ah(i,t,e,n,s){Gf();let r=new $e(Pn),o=t/2,a=kt.slick,c=kt.gloss,l=o*.74,u=[];for(let f=0;f<=14;f++){let d=f/7-1;u.push([i-(s?.05:.036)*d*d-.01*d**4,o*d,d,a])}Ti(r,[...u,[i-.08,o*.97,0,a],[e+.012,o*.76,0,a],[e+.004,o*.72,0,a]],80,.95),Ti(r,[[e+.004,-o*.72,0,a],[e+.012,-o*.76,0,a],[i-.08,-o*.97,0,a],[i-(s?.06:.046),-o,0,a]],80,.95);for(let f=0;f<22;f++)for(let d of[-1,1]){let h=(f+(d>0?.5:0))/22*6.2832,p=(y,g)=>{let m=i-(s?.05:.036)*y*y-.01*y**4+4e-4,R=h+g;return[d*o*y,Math.cos(R)*m,Math.sin(R)*m]};jt(r,p(.42,0),p(.88,.1),.0022,.0014,kt.rubber,4,.3)}Ti(r,[[e-.006,-l,0,c],[e+.008,-l,0,c],[e+.008,-l+.01,0,c],[e-.012,-l*.6,0,c],[e-.012,l*.6,0,c],[e+.008,l-.01,0,c],[e+.008,l,0,c],[e-.006,l,0,c],[e-.022,l*.5,0,c],[e-.022,-l*.5,0,c],[e-.006,-l,0,c]].reverse(),60,.75),Ti(r,[[0,-o*.7,0,kt.dark],[.04,-o*.7,0,kt.dark],[.046,-o*.4,0,kt.dark],[.046,o*.4,0,kt.dark],[.04,o*.7,0,kt.dark],[0,o*.7,0,kt.dark]],24,.8);for(let f=0;f<5;f++){let d=f/5*6.2832,h=(p,y,g)=>[g,Math.cos(d+y)*p,Math.sin(d+y)*p];for(let p of[-.012,.012])jt(r,h(.036,0,p),h(e*.52,0,p*.8),.013,.01,c,6,.9);for(let p of[-1,1])jt(r,h(e*.5,0,0),h(e-.014,p*.23,0),.0115,.0085,c,6,.95)}for(let f of s?[-o*.78]:[-o-.012,o+.012]){for(let d of[0,1]){let h=[[n*.72,f-.0025,0,kt.disc],[n,f-.0025,0,kt.disc],[n,f+.0025,0,kt.disc],[n*.72,f+.0025,0,kt.disc]];Ti(r,d?h.reverse():h,44,.9)}for(let d=0;d<10;d++){let h=d/10*6.2832;jt(r,[f,Math.cos(h)*.045,Math.sin(h)*.045],[f,Math.cos(h+.2)*n*.76,Math.sin(h+.2)*n*.76],.006,.005,kt.dark,5,.8)}for(let d=0;d<40;d++){let h=d/40*6.2832,p=n*(.78+.15*(d%3)/2);jt(r,[f-.003,Math.cos(h)*p,Math.sin(h)*p],[f+.003,Math.cos(h)*p,Math.sin(h)*p],.004,.004,kt.dark,6,.4)}}return r.geo()}function Wf(i,t){Gf();let e=(h,p,y)=>ye(h,p.map(g=>[Eh(g[0]),Th(g[1]),g[2]]),{...y,w:typeof y.w=="function"?(g,m)=>y.w(bh(g),wh(m)):y.w,m:typeof y.m=="function"?(g,m)=>y.m(bh(g),wh(m)):y.m}),n=(h,p,y,g,m,R,M,_,S,b,P)=>Os(i,h,Eh(p),Th(y),g*Io,m,(F,v)=>R(bh(F),wh(v))+.0012,M,_,S,b,P);e(i,[[253,150,1],[254,139],[259,129],[268,122],[285,117],[300,113],[320,113],[345,117],[362,122],[372,131],[368,138],[352,144],[335,152],[312,167,1],[309,158,1],[284,157],[262,154]],{w:(h,p)=>{let y=ns(.08,.15,hn(h,250,302))-.055*hn(h,335,374),g=Sh((133-p)/20);return y*(1-.5*g*g)-.014*hn(p,126,134)*(1-hn(h,312,326))},bev:[.014,.016],steps:3,m:kt.red,crown:.014,h:.012}),e(i,[[254,158,1],[284,156,1],[311,157,1],[313,167],[335,154],[354,146],[370,139],[380,140],[375,153],[352,158],[334,168],[300,186],[291,188],[270,174],[252,172]],{w:h=>.112+.036*hn(h,280,330)-.03*hn(h,345,380),bev:[.006,.006],it:1,m:kt.grey,h:.02});for(let h of[-1,1])for(let[p,y]of[[293,187],[307,163],[377,146]])jt(i,Kt(p,y,h*.1),Kt(p,y,h*.146),.01,.009,kt.steel,10,1);e(i,[[168,121,1],[178,133],[190,142],[203,146],[230,147],[249,145],[255,150],[254,160],[231,167],[212,161],[195,153],[180,145],[170,133]],{w:h=>ns(.075,.122,hn(h,170,222))-.04*hn(h,228,254),bev:[.014,.018],steps:3,m:kt.seat,crown:.005,h:.014}),e(i,[[149,104,1],[165,108],[170,121],[174,133,1],[160,124],[150,113,1]],{w:h=>ns(.055,.07,hn(h,148,172)),bev:[.01,.012],steps:2,m:kt.seat,h:.02});let o=h=>ns(.04,.092,hn(h,105,165))+.03*hn(h,170,245);e(i,[[107,102,1],[126,102],[150,105],[158,115],[168,131],[182,147],[205,157],[228,166],[252,160],[271,169,1],[257,172],[242,178],[225,181],[205,174],[185,163],[172,157],[155,145],[142,130],[128,114]],{w:o,bev:[.008,.008],steps:2,m:kt.red,crown:.01,h:.014}),e(i,[[174,161,1],[196,170],[219,182],[217,192,1],[203,190],[190,178]],{w:h=>.078+.02*hn(h,175,215),bev:[.007,.007],m:kt.redD,it:1,h:.02}),e(i,[[140,130,1],[172,157],[205,174],[228,181],[255,172],[272,172],[292,186],[282,196],[240,192],[215,184],[178,164],[150,145]],{w:.078,m:kt.black,it:1,bev:[.006,.006],h:.02});for(let h of[-1,1])Ie(i,[Kt(109,103,h*.012),Kt(112,104.5,h*.03),Kt(122,109,h*.046),Kt(133,117,h*.058)],.0045,kt.tail,16,6,1),Ie(i,_s([[170,134],[184,148],[206,158],[229,167]],1,!1).map(p=>Kt(p[0],p[1]+1.5,h*(o(p[0])+4e-4))),.0013,kt.dark,20,4,1);e(i,[[77,125,1],[83,123],[100,127],[135,127],[143,131,1],[140,137,1],[125,134],[106,133],[93,141],[81,153],[71,170,1],[62,172,1],[68,158],[80,138],[86,132]],{w:.022,m:kt.black,it:1,bev:[.004,.004],h:.03}),we(i,0,Ei(160),Si(68)-.012,.076,.056,.0025,kt.plate,.42),we(i,0,Ei(160),Si(68)-.009,.081,.061,.0015,kt.dark,.42);for(let h of[-1,1])jt(i,Kt(82,141,h*.02),Kt(80,141,h*.085),.005,.004,kt.dark,6),we(i,h*.1,Ei(141),Si(79),.02,.008,.01,kt.black),we(i,h*.1,Ei(141),Si(79)-.01,.017,.006,.003,kt.amber);let a=(h,p)=>p-(221-(h-318)*.39),c=(h,p)=>ns(.15,.188,hn(h,300,350))-.062*hn(h,372,446)-.02*hn(p,170,150)+.012*hn(a(h,p),3,-3)-.068*hn(p,232,307)-.01*hn(h,300,246);e(i,[[315,168,1],[331,159],[355,154],[370,153,1],[374,158],[388,160],[412,157],[447,148,1],[449,166],[444,180],[431,201,1],[418,204],[405,212],[395,225],[388,242],[383,265],[376,307,1],[336,306,1],[325,297],[300,286],[256,275],[244,259,1],[262,250,1],[266,262],[275,268],[290,269],[302,262],[307,248],[303,233],[297,228,1],[311,219],[319,200],[317,180]],{w:c,inner:.088,bev:[.007,.007],steps:2,m:(h,p)=>a(h,p)<0?kt.red:kt.redD,h:.011});let l=(h=0)=>(p,y)=>c(p,y)+h;e(i,[[384,173,1],[397,175],[410,187,1],[394,183,1]],{w:l(.003),inner:.1,m:kt.black,it:0,bev:[.002,.002],h:.03}),e(i,[[359,233,1],[362,250],[364.5,272],[365,290,1],[360,280],[357,256]],{w:l(.0025),inner:.1,m:kt.black,it:1,bev:[.001,.001],h:.03});for(let h of[-1,1]){let p=Math.atan2(-24,41);n("DUCATI",h<0?367:407,h<0?208:185,9.2,h<0?p:-p,c,h,kt.black,.95,3,1.15),n("V4",h<0?297:314,273,6.5,h<0?.16:-.16,c,h,kt.black,.9,3,1.2),Ie(i,_s([[326,190],[340,174],[356,164],[400,158],[443,151]],2,!1).map(y=>Kt(y[0],y[1]+2,h*c(y[0],y[1]+2))),.0013,kt.redD,40,4,.7)}e(i,[[441,172,1],[462,176],[479,180,1],[477,198,1],[446,195,1],[440,188]],{w:.232,inner:.225,m:kt.red,it:1,bev:[.0025,.0025],h:.03});for(let h of[-1,1])for(let[p,y]of[[176,.1],[194,.118]])mn(i,new ni(.232-y,.007,.085),kt.red,In(h*(.232+y)/2,Ei(p),Si(459),.1,0,0),1);let u=(h,p)=>ns(.128,.022,Sh((h-440)/46)**1.7)-.03*hn(p,140,112);e(i,[[431,112,1],[446,126],[463,137],[475,151],[486,171,1],[479,177],[473,183],[458,185],[444,178,1],[447,160],[446,147],[441,138]],{w:u,bev:[.008,.008],steps:2,m:kt.red,crown:.01,h:.01}),e(i,[[455,153,1],[465,152],[483,168,1],[474,171],[463,166],[457,160]],{w:(h,p)=>u(h,p)+.0028,inner:.015,m:kt.black,it:1,bev:[.002,.002],h:.012});for(let h of[-1,1])Ie(i,[[459,154],[466,155],[474,161],[480,167]].map(p=>Kt(p[0],p[1],h*(u(...p)+.0035))),.0034,kt.ring,14,6,1),jt(i,Kt(467,163,h*(u(467,163)-.01)),Kt(468.5,163.4,h*(u(467,163)+.004)),.011,.011,kt.led,12,1);e(i,[[398,92,1],[407,81],[420,71],[440,98],[456,122],[466,138,1],[447,126],[432,113],[416,99]],{w:(h,p)=>ns(.03,.112,hn(p,70,128))-.035*hn(h,440,466),bev:[.004,.005],steps:2,m:kt.smoke,crown:.012,h:.016}),e(i,[[372,158,1],[374,144],[398,138,1],[415,136],[428,122],[420,104,1],[434,114],[444,138],[446,150,1],[412,158]],{w:.074,m:kt.black,it:0,bev:[.005,.005],h:.03}),we(i,0,Ei(111),Si(417),.058,.032,.006,kt.black,-.55),we(i,0,Ei(111)+.003,Si(417)-.006,.05,.025,.003,kt.lcd,-.55);for(let h of[-1,1])Ie(i,[Kt(430,120,h*.1),Kt(420,112,h*.16),Kt(409,104,h*.215)],.008,kt.red,10,8,1),mn(i,new Is(1,18,10),kt.red,In(h*.238,Ei(100),Si(406),.3,h*.15,0,[.058,.028,.016]),1),mn(i,new Is(1,16,8),kt.glass,In(h*.238,Ei(100),Si(406)-.01,.3,h*.15,0,[.051,.023,.011]),1);e(i,[[230,193,1],[262,180,1],[320,176,1],[335,200,1],[335,278,1],[262,276,1],[236,262,1],[226,230,1]],{w:h=>.1-.02*hn(h,250,226),m:kt.dark,it:0,bev:[.012,.012],h:.03}),e(i,[[326,160,1],[418,162,1],[404,212,1],[384,240,1],[370,300,1],[326,298,1]],{w:.09,m:kt.black,it:0,bev:[.006,.006],h:.04});for(let h=0;h<24;h++)we(i,0,Ei(214+h*3.4),Si(386-h*.55)+.012,.088,.0012,.014,kt.alu,-.15,0,0,.7);for(let h of[-1,1]){let g=h<0?.168:.16,m=h<0?.084:.074,R=(_,S,b,P,F=_,v=40)=>jt(i,Kt(286,248,h*S),Kt(286,248,h*b),_,F,P,v,1);R(m,.09,g-.006,kt.cover),R(m,g-.006,g+.003,kt.cover,m-.009),R(m*.6,g+.002,g+.005,kt.cover,m*.57),R(m*.4,g+.004,g+.0062,kt.cover,m*.38);for(let _=0;_<8;_++){let S=_/8*6.2832;jt(i,Kt(286+Math.cos(S)*m/.0043*.93,248+Math.sin(S)*m/.0043*.93,h*.12),Kt(286+Math.cos(S)*m/.0043*.93,248+Math.sin(S)*m/.0043*.93,h*(g+5e-4)),.006,.005,kt.steel,6,1)}jt(i,Kt(276,208,h*.07),Kt(292,188,h*.12),.01,.01,kt.alu,8,1),Ie(i,[Kt(244,196,h*.09),Kt(262,206,h*.108),Kt(280,212,h*.112),Kt(300,222,h*.1)],.007,kt.rubber,18,7,.9),Ie(i,[Kt(236,216,h*.085),Kt(256,224,h*.105),Kt(268,232,h*.11)],.005,kt.rubber,14,6,.9);let M=_=>ns(.14,.125,hn(_,110,215));e(i,[[213,222,1],[192,222],[160,237],[125,249],[104,256],[102,266],[126,262],[162,249],[196,243],[216,246,1]],{w:M,inner:.108,side:h,m:kt.black,it:1,bev:[.006,.005],h:.03}),e(i,[[102,262],[126,266],[166,262],[200,262],[214,256,1],[215,271,1],[166,272],[126,276],[104,273]],{w:M,inner:.108,side:h,m:kt.black,it:1,bev:[.006,.005],h:.03}),e(i,[[192,214,1],[224,204,1],[232,240,1],[226,268,1],[200,271,1]],{w:.122,inner:.06,side:h,m:kt.black,it:0,bev:[.01,.01],h:.04}),jt(i,Kt(122,263,h*.1),Kt(122,263,h*.15),.02,.018,kt.steel,8,1),jt(i,Kt(122,263,h*.1),Kt(122,263,h*.154),.009,.008,kt.dark,10,1),e(i,[[200,226,1],[216,232],[226,238],[250,233],[260,236],[261,247],[251,251],[232,250],[224,262,1],[216,252,1],[214,244]],{w:.148,inner:.136,side:h,m:kt.grey,it:1,bev:[.003,.003],h:.03});for(let[_,S]of[[255,241],[221,247]])jt(i,Kt(_,S,h*.12),Kt(_,S,h*.154),.011,.01,kt.steel,12,1);jt(i,Kt(221,249,h*.145),Kt(221,249,h*.222),.0085,.0095,kt.steel,10,1);for(let _=0;_<5;_++)jt(i,Kt(221,249,h*(.165+_*.012)),Kt(221,249,h*(.168+_*.012)),.0108,.0108,kt.dark,10,1);Ie(i,[Kt(222,254,h*.15),Kt(236,258,h*.155),Kt(250,256,h*.158)],.005,kt.dark,10,6,1),jt(i,Kt(250,256,h*.15),Kt(250,256,h*.195),.0065,.0065,kt.steel,8,1)}for(let h of[1,-1])jt(i,Kt(218,246-h*7,.12),Kt(122,263-h*18,.12),.0075,.0075,kt.dark,6,.8);{let h=[214,206],p=[250,188],y=[];for(let g=0;g<=70;g++){let m=g/70,R=m*5*6.2832;y.push([Math.sin(R)*.027,Ei(ns(h[1],p[1],m))+Math.cos(R)*.024,Si(ns(h[0],p[0],m))-Math.cos(R)*.013])}Ie(i,y,.0055,kt.steel,150,6,1)}e(i,[[194,285,1],[214,276],[231,266],[246,268],[259,277],[290,285],[304,298],[303,307,1],[212,307,1],[198,297]],{w:(h,p)=>.138-.022*hn(p,292,307)-.02*hn(h,212,194),bev:[.012,.012],steps:2,m:kt.can,it:1,h:.02}),e(i,[[286,285,1],[311,287],[329,295],[338,307,1],[299,307,1]],{w:.124,m:kt.black,it:1,bev:[.008,.008],h:.03});for(let h of[-1,1])jt(i,Kt(206,292,h*.08),Kt(196.5,295,h*.083),.028,.03,kt.can,20,1),jt(i,Kt(200,294,h*.082),Kt(196,295.2,h*.083),.024,.024,kt.rubber,18,.12);e(i,[[143,183,1],[160,187],[180,197],[193,208],[198,218,1],[186,222],[177,211],[160,198]],{w:.07,m:kt.grey,it:2,bev:[.008,.008],crown:.006});let d=h=>401.5+(h-125)*.3835;for(let h of[-1,1]){let p=h*.106,y=(g,m,R,M,_=R)=>jt(t,Kt(d(g),g,p),Kt(d(m),m,p),R,_,M,18,1);y(118,170,.0275,kt.dark),y(170,232,.0265,kt.can),y(232,236,.029,kt.dark),y(236,262,.0215,kt.chrome),y(258,282,.027,kt.dark,.022),jt(t,Kt(458,270,h*.07),Kt(458,270,h*.13),.017,.015,kt.steel,12,1),e(t,[[421,256,1],[431,251],[441,262],[438,282,1],[425,284],[418,271]],{w:.104,inner:.058,side:h,m:kt.can,it:1,bev:[.006,.006],h:.03});for(let g of[262,274])jt(t,Kt(429,g,h*.09),Kt(429,g,h*.107),.009,.008,kt.dark,12,1);jt(t,Kt(432,247,h*.1),Kt(432,247,h*.112),.024,.024,kt.reflex,18,1),jt(t,Kt(d(126),126,p-h*.02),Kt(d(126),126,p+h*.028),.034,.034,kt.dark,18,1),Ie(t,[Kt(396,125,h*.125),Kt(388,125.5,h*.19),Kt(382.6,126.3,h*.248),Kt(372.6,126.3,h*.343)],.0115,kt.dark,16,10,1),jt(t,Kt(382,126.3,h*.252),Kt(372.6,126.3,h*.343),.0168,.0162,kt.rubber,14,1),jt(t,Kt(372.6,126.3,h*.343),Kt(371,126.3,h*.36),.0172,.015,kt.steel,12,1),jt(t,Kt(383.5,126.3,h*.238),Kt(382,126.3,h*.248),.025,.025,kt.dark,14,1),Ie(t,[Kt(390,127,h*.205),Kt(394,128,h*.25),Kt(388,129,h*.345)],.0052,kt.dark,12,6,1),we(t,h*.222,Ei(125),Si(386),.02,.017,.02,kt.black,0,h*.4),jt(t,Kt(392,121,h*.165),Kt(392,113,h*.165),.015,.014,kt.dark,12,1),Ie(t,[Kt(394,122,h*.15),Kt(410,140,h*.1),Kt(424,190,h*.085),Kt(432,250,h*.1)],.0038,kt.rubber,24,6,1)}e(t,[[388,118,1],[410,113,1],[413,121,1],[392,127,1]],{w:.126,m:kt.grey,it:0,bev:[.005,.005],h:.05}),e(t,[[416,168,1],[428,165,1],[432,175,1],[420,179,1]],{w:.126,m:kt.dark,it:0,bev:[.005,.005],h:.05}),jt(t,Kt(395,112,0),Kt(422,180,0),.028,.028,kt.dark,14,1),e(t,[[430,203,1],[442,199],[458,198],[475,203],[490,210],[503,217,1],[490,218],[477,216],[462,212],[444,212]],{w:h=>.068-.02*hn(h,478,503),m:kt.grey,it:2,bev:[.01,.01],crown:.006,h:.02}),e(t,[[440,210,1],[470,214],[467,232],[464,248],[470,268],[462,272,1],[452,246]],{w:.08,inner:.066,m:kt.grey,it:1,bev:[.004,.004],h:.03})}var Pn={position:3,normal:3,uv:2,aCol:3,aMat:4,aAO:1},Ai=j,Hs=Math.hypot,$a=Math.min,Bs=Math.max,Jr=Math.abs,Rh=(i,t=0,e=1)=>$a(e,Bs(t,i)),_x=(i,t,e)=>{let n=Rh((e-i)/(t-i));return n*n*(3-2*n)},ui=(i,t,e)=>i+(t-i)*e,Ke=(i,t,e)=>{let n=Bs(e-Jr(i-t),0)/e;return $a(i,t)-n*n*e*.25},ln=(i,t,e)=>-Ke(-i,-t,e),Bn=(i,t,e,n,s,r,o)=>{let a=Jr(i)-n+o,c=Jr(t)-s+o,l=Jr(e)-r+o;return Hs(Bs(a,0),Bs(c,0),Bs(l,0))+$a(Bs(a,c,l),0)-o},hr=(i,t,e,n,s,r)=>{let o=Hs(i/n,t/s,e/r),a=Hs(i/n/n,t/s/s,e/r/r);return a<1e-6?-$a(n,s,r):o*(o-1)/a},Co=(i,t,e,n,s,r,o)=>{let a=s[0]-n[0],c=s[1]-n[1],l=s[2]-n[2],u=i-n[0],f=t-n[1],d=e-n[2],h=Rh((u*a+f*c+d*l)/(a*a+c*c+l*l));return Hs(u-a*h,f-c*h,d-l*h)-ui(r,o,h)};var ot={black:[[.016,.016,.018],[0,.42,0,3]],gloss:[[.012,.012,.014],[0,.2,0,3]],bronze:[[.31,.225,.165],[.7,.36,0,0]],brown:[[.1,.062,.036],[.35,.4,0,3]],steel:[[.55,.54,.52],[1,.28,0,0]],chrome:[[.75,.75,.76],[1,.1,0,0]],alu:[[.38,.38,.39],[1,.42,0,0]],dark:[[.03,.03,.032],[.6,.5,0,0]],frame:[[.02,.02,.022],[.4,.4,0,0]],rubber:[[.016,.016,.017],[0,.85,0,0]],knob:[[.024,.024,.025],[0,.8,0,0]],tread:[[.02,.02,.021],[0,.85,0,1]],seat:[[.022,.021,.021],[0,.72,0,2]],yellow:[[.75,.85,.02],[0,.45,.25,0]],heat:[[.42,.3,.2],[1,.3,0,0]],led:[[1,.96,.9],[0,.2,14,0]],ring:[[1,.97,.92],[0,.2,9,0]],tail:[[1,.03,.015],[0,.3,11,5]],amber:[[.8,.3,.03],[0,.3,.5,0]],lcd:[[.35,.7,.9],[0,.2,1.1,0]],glass:[[.01,.012,.014],[0,.06,0,0]],plate:[[.34,.34,.33],[0,.6,0,0]],disc:[[.46,.46,.47],[.55,.38,0,0]],shell:[[.046,.047,.049],[.2,.34,0,3]],bronze2:[[.2,.16,.13],[.5,.36,0,3]],badge:[[.62,.62,.6],[.3,.35,0,0]],badge2:[[.42,.3,.21],[.8,.25,0,0]],alu2:[[.075,.075,.08],[.8,.42,0,0]],fork:[[.022,.022,.024],[.5,.24,0,3]],white:[[.72,.72,.7],[0,.35,0,3]],red:[[.55,.03,.025],[.3,.3,0,3]],amber2:[[.55,.2,.05],[.7,.3,0,0]],reflex:[[.85,.3,.02],[0,.15,.12,0]],jacket:[[.03,.033,.038],[0,.8,0,2]],jacket2:[[.085,.055,.03],[0,.75,0,2]],jeans:[[.022,.03,.052],[0,.85,0,2]],glove:[[.02,.018,.016],[0,.6,0,2]],boot:[[.035,.02,.012],[0,.5,0,2]],sole:[[.3,.27,.2],[0,.9,0,0]],pack:[[.055,.058,.05],[0,.85,0,2]],sRed:[[.5,.024,.008],[0,.38,0,3]],redD:[[.26,.012,.005],[0,.5,0,7]],sWhite:[[.4,.4,.395],[0,.4,0,3]],leather:[[.02,.02,.022],[0,.42,0,7]],leather2:[[.42,.41,.39],[0,.5,0,7]],leather3:[[.145,.07,.032],[0,.46,0,7]],tex:[[.055,.058,.066],[0,.78,0,7]],pants:[[.052,.076,.125],[0,.8,0,7]],pants2:[[.03,.031,.034],[0,.7,0,7]],armor:[[.028,.029,.031],[0,.32,0,3]],bootL:[[.05,.042,.036],[0,.42,0,7]],piping:[[.62,.7,.04],[0,.5,0,0]],helmet:[[.4,.4,.395],[0,.22,0,3]],helmetB:[[.015,.015,.017],[0,.25,0,3]],visor:[[.01,.012,.016],[.2,.05,0,0]],bone:[[.7,.68,.6],[0,.6,0,2]]};function mn(i,t,e,n,s=1){let r=t.attributes.position,o=t.attributes.normal,a=t.attributes.uv,c=i.n,l=new Ai,u=new Ai,f=new Me;n=n||new de,f.getNormalMatrix(n);for(let d=0;d<r.count;d++)l.fromBufferAttribute(r,d).applyMatrix4(n),u.fromBufferAttribute(o,d).applyMatrix3(f).normalize(),i.v({position:[l.x,l.y,l.z],normal:[u.x,u.y,u.z],uv:a?[a.getX(d),a.getY(d)]:[0,0],aCol:e[0],aMat:e[1],aAO:typeof s=="function"?s(l):s});if(t.index)for(let d=0;d<t.index.count;d++)i.idx.push(c+t.index.getX(d));else for(let d=0;d<r.count;d++)i.idx.push(c+d)}var In=(i,t,e,n=0,s=0,r=0,o=1)=>new de().compose(new Ai(i,t,e),new On().setFromEuler(new xi(n,s,r)),typeof o=="number"?new Ai(o,o,o):new Ai(...o));function Ie(i,t,e,n,s=24,r=8,o=.8){let a=new go(t.map(c=>new Ai(...c)),!1,"centripetal");mn(i,new Na(a,s,e,r),n,null,o)}function jt(i,t,e,n,s,r,o=10,a=.85){let c=new Ai(...t),l=new Ai(...e),u=l.clone().sub(c),f=u.length(),d=new On().setFromUnitVectors(new Ai(0,1,0),u.normalize());mn(i,new gs(s,n,f,o,1),r,new de().compose(c.add(l).multiplyScalar(.5),d,new Ai(1,1,1)),a)}var we=(i,t,e,n,s,r,o,a,c=0,l=0,u=0,f=.85)=>mn(i,new ni(s*2,r*2,o*2),a,In(t,e,n,c,l,u),f);function Vf(i,t,e,n,s,r,o){let a=[0,1,2].map(R=>Math.ceil((n[R]-e[R])/s)+1),[c,l,u]=a,f=new Float32Array(c*l*u),d=new Int32Array(c*l*u).fill(-1),h=(R,M,_)=>(_*l+M)*c+R;for(let R=0;R<u;R++)for(let M=0;M<l;M++)for(let _=0;_<c;_++)f[h(_,M,R)]=t(e[0]+_*s,e[1]+M*s,e[2]+R*s);let p=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],y=new Float32Array(8),g=o||t,m=s*.5;for(let R=0;R<u-1;R++)for(let M=0;M<l-1;M++)for(let _=0;_<c-1;_++){let S=0;for(let A=0;A<8;A++)y[A]=f[h(_+(A&1),M+(A>>1&1),R+(A>>2))],y[A]<0&&(S|=1<<A);if(S===0||S===255)continue;let b=0,P=0,F=0,v=0;for(let[A,B]of p)if(y[A]<0!=y[B]<0){let W=y[A]/(y[A]-y[B]);b+=ui(A&1,B&1,W),P+=ui(A>>1&1,B>>1&1,W),F+=ui(A>>2,B>>2,W),v++}b=e[0]+(_+b/v)*s,P=e[1]+(M+P/v)*s,F=e[2]+(R+F/v)*s;let x=t(b+m,P,F)-t(b-m,P,F),T=t(b,P+m,F)-t(b,P-m,F),N=t(b,P,F+m)-t(b,P,F-m),I=Hs(x,T,N)||1;x/=I,T/=I,N/=I;let k=t(b,P,F);b-=x*k*.8,P-=T*k*.8,F-=N*k*.8;let q=0,L=1;for(let A of[.012,.03,.06,.11])q+=Bs(0,A-g(b+x*A,P+T*A,F+N*A))/A*L,L*=.7;let G=r(b,P,F,x,T,N);d[h(_,M,R)]=i.v({position:[b,P,F],normal:[x,T,N],uv:[b,P],aCol:G[0],aMat:G[1],aAO:Rh(1-q*.42,.12,1)})}for(let R=0;R<u-1;R++)for(let M=0;M<l-1;M++)for(let _=0;_<c-1;_++){let S=f[h(_,M,R)]<0,b=(P,F,v,x,T)=>{P<0||F<0||v<0||x<0||(T?i.quad(P,x,v,F):i.quad(P,F,v,x))};M&&R&&S!==f[h(_+1,M,R)]<0&&b(d[h(_,M,R)],d[h(_,M-1,R)],d[h(_,M-1,R-1)],d[h(_,M,R-1)],!S),_&&R&&S!==f[h(_,M+1,R)]<0&&b(d[h(_,M,R)],d[h(_,M,R-1)],d[h(_-1,M,R-1)],d[h(_-1,M,R)],!S),_&&M&&S!==f[h(_,M,R+1)]<0&&b(d[h(_,M,R)],d[h(_-1,M,R)],d[h(_-1,M-1,R)],d[h(_,M-1,R)],!S)}}function Ti(i,t,e,n=.9){for(let s=0;s<t.length-1;s++){let[r,o,a,c]=t[s],[l,u,f]=t[s+1],d=Hs(l-r,u-o)||1,h=(u-o)/d,p=-(l-r)/d,y=i.n,g=_=>{let S=t[_],b=t[_+1],P=Hs(b[0]-S[0],b[1]-S[1])||1;return[(b[1]-S[1])/P,-(b[0]-S[0])/P]},m=(_,S)=>{if(!t[_]||!t[S+1]||_<0||t[_][3]!==t[S][3])return null;let b=g(_),P=g(S);return b[0]*P[0]+b[1]*P[1]>.6?[(b[0]+P[0])/2,(b[1]+P[1])/2]:null},R=m(s-1,s)||[h,p],M=m(s,s+1)||[h,p];for(let _=0;_<=e;_++){let S=_/e*6.283185,b=Math.cos(S),P=Math.sin(S);i.v({position:[o,b*r,P*r],normal:[R[1],b*R[0],P*R[0]],uv:[_/e,a],aCol:c[0],aMat:c[1],aAO:n}),i.v({position:[u,b*l,P*l],normal:[M[1],b*M[0],P*M[0]],uv:[_/e,f],aCol:c[0],aMat:c[1],aAO:n})}for(let _=0;_<e;_++){let S=y+_*2;i.quad(S,S+2,S+3,S+1)}}}function qf(i,t,e,n,s){let r=new $e(Pn),o=t/2,a=ot.tread,c=ot.rubber,l=[];for(let h=0;h<=10;h++){let p=h/5-1;l.push([i-.011-.034*p*p-.012*p**4,o*p*.985,p,c])}Ti(r,[...l,[i-.062,o*.98,0,c],[e+.012,o*.72,0,c],[e+.004,o*.66,0,c]],72,.95),Ti(r,[[e+.004,-o*.66,0,c],[e+.012,-o*.72,0,c],[i-.062,-o*.98,0,c],[i-.046,-o*.985,0,c]],72,.95);{let p=[[0,.3,1],[.62,.27,0],[-.62,.27,0]];for(let y=0;y<30;y++)for(let[g,m,R]of p){let M=(y+(R?.5:0))/30*6.2832,_=i-.034*g*g-.012*g**4-.008,S=-Math.atan(.068*g/o*1.25),b=new de().makeRotationX(M).multiply(In(g*o,_,0,0,0,S));mn(r,new ni(m*2*o,.017,6.2832*i/30*(R?.74:.7)),ot.knob,b,1)}for(let y=0;y<30;y++)for(let g of[-1,1]){let m=(y+.5)/30*6.2832;mn(r,new ni(.01,.026,6.2832*i/30*.62),ot.knob,new de().makeRotationX(m).multiply(In(g*(o*.975),i-.057,0,0,0,g*.16)),1)}}let u=ot.gloss,f=o*.7;Ti(r,[[e-.006,-f,0,u],[e+.008,-f,0,u],[e+.008,-f+.012,0,u],[e-.012,-f*.5,0,u],[e-.012,f*.5,0,u],[e+.008,f-.012,0,u],[e+.008,f,0,u],[e-.006,f,0,u],[e-.026,f*.42,0,u],[e-.026,-f*.42,0,u],[e-.006,-f,0,u]].reverse(),56,.7),Ti(r,[[0,-o*.62,0,ot.dark],[.034,-o*.62,0,ot.dark],[.034,-o*.5,0,ot.dark],[.05,-o*.46,0,ot.dark],[.05,-o*.38,0,ot.dark],[.028,-o*.3,0,ot.dark],[.028,o*.3,0,ot.dark],[.05,o*.38,0,ot.dark],[.05,o*.46,0,ot.dark],[.034,o*.5,0,ot.dark],[.034,o*.62,0,ot.dark],[0,o*.62,0,ot.dark]],20,.7);for(let h=0;h<32;h++){let p=h/32*6.2832,y=h%2?1:-1,g=p+(h%4<2?.42:-.42);jt(r,[y*o*.42,Math.cos(g)*.046,Math.sin(g)*.046],[y*.012,Math.cos(p)*(e-.02),Math.sin(p)*(e-.02)],.0021,.0021,ot.black,4,1)}let d=s?-o-.012:o+.02;Ti(r,[[n*.74,d-.0025,0,ot.disc],[n,d-.0025,0,ot.disc],[n,d+.0025,0,ot.disc],[n*.74,d+.0025,0,ot.disc],[n*.74,d-.0025,0,ot.disc]].reverse(),40,.85),Ti(r,[[n*.74,d-.0025,0,ot.disc],[n,d-.0025,0,ot.disc],[n,d+.0025,0,ot.disc],[n*.74,d+.0025,0,ot.disc]].map(h=>[h[0],h[1],0,ot.disc]),40,.85);for(let h=0;h<6;h++){let p=h/6*6.2832;jt(r,[d,Math.cos(p)*.04,Math.sin(p)*.04],[d,Math.cos(p+.3)*n*.78,Math.sin(p+.3)*n*.78],.007,.005,ot.bronze,6,.8)}for(let h=0;h<30;h++){let p=h/30*6.2832,y=n*(.8+.13*(h%3)/2);jt(r,[d-.003,Math.cos(p)*y,Math.sin(p)*y],[d+.003,Math.cos(p)*y,Math.sin(p)*y],.0042,.0042,ot.dark,6,.4)}if(s)for(let h of[0,1])Ti(r,[[.05,o*.66,0,ot.dark],[.098,o*.66,0,ot.dark],[.102,o*.66+.006,0,ot.dark],[.05,o*.66+.006,0,ot.dark],[.05,o*.66,0,ot.dark]][h?"reverse":"slice"](),44,.7);return r.geo()}function Xf(i,t=i,e=null,n="svart"){let s=n==="pani",r=new _n,o=new _n,a=new _n,c=new _n,l=new _n;r.add(o),o.add(a);let u=(B,W)=>{let X=new je(B,i);return W.add(X),X},f=s?Ja.RAKE:25*Math.PI/180,d=new Ai(0,Math.cos(f),-Math.sin(f)),h=new Ai(...s?Ja.PIV:[0,.9,.347]),{FZ:p,RZ:y,FR:g,RR:m}=s?Ja:{FZ:.68,RZ:-.677,FR:.293,RR:.306},R=B=>p-(B-g)*Math.tan(f),M=new $e(Pn),_=new $e(Pn),S=(B,W,X)=>[X,Pe(W),Le(B)],b=(B,W,X)=>_x(W,X,B);c.position.copy(h),l.position.copy(h).negate(),c.add(l),a.add(c),s?Wf(M,_):P();function P(){let B=(w,z)=>{let H=ui(.066,.104,b(w,150,390));H=ui(H,.137,b(w,400,500)),H-=.034*b(w,545,618),H-=.045*b(z,232,210)*b(w,430,470),H-=.022*b(z,285,372);let K=b(w+(z-250)*.9,452,466)*(1-b(w,592,604))*b(z,224,230)*(1-b(z,262,280));return H-.017*K};ye(M,[[455,213,1],[490,211],[540,210],[572,212],[590,222],[604,238],[613,256,1],[603,271],[590,285],[574,291],[535,296],[495,301],[462,305],[441,312],[424,324],[404,343],[393,356],[384,363],[373,366,1],[340,346],[302,320],[282,303],[277,294],[283,286],[298,284],[380,286],[394,281],[408,266],[436,236]],{w:B,bev:[.009,.008],steps:2,m:ot.shell,crown:.012,h:.0125}),ye(M,[[146,270,1],[158,257,1],[200,259],[262,265],[330,272],[385,279],[402,276,1],[400,340],[374,368,1],[353,367],[334,363,1],[290,336],[250,311],[231,299],[208,289],[180,279]],{w:(w,z)=>B(w,z)-.0055,bev:[.007,.007],m:ot.bronze2,h:.016});for(let w of[-1,1]){let z=(H,K)=>B(H,K)+8e-4;Ie(M,_s([[392,291],[385,289],[300,288],[287,292],[287,300],[304,313]],2,!1).map(H=>S(H[0],H[1],w*z(...H))),.0011,ot.badge,40,4,1),Os(M,"SVARTPILEN",w<0?306:350,291.5,4.4,0,z,w,ot.badge,.7,3.2),jt(M,S(379,351,w*.1),S(379,351,w*(B(379,351)+.003)),.0155,.0155,ot.dark,6),jt(M,S(379,351,w*.1),S(379,351,w*(B(379,351)+.0045)),.007,.007,ot.black,6)}ye(M,[[508,228],[574,230],[589,232],[589,249],[574,249],[508,246],[496,245],[496,228]],{w:(w,z)=>B(w,224)*.4+B(w,285)*.6+.0015,inner:.1,bev:[.0025,.002],m:ot.black,h:.03});for(let w of[-1,1])Os(M,"401",w<0?521:577,233,11.5,0,(z,H)=>B(z,224)*.4+B(z,285)*.6+.003,w,ot.badge,.85,4,2.45);let it=[[155,256,1],[155,246],[160,237],[171,232],[215,231],[262,231,1],[273,231],[284,238],[299,248],[318,253],[345,255],[366,253],[383,245],[402,231],[422,220],[447,212,1],[436,235],[410,263],[397,275],[384,278],[330,271],[262,264],[200,258]],ht=(w,z)=>ui(.07,.113,b(w,150,285))-.043*b(w,335,440)+.006*b(z,236,262);ye(M,it,{w:ht,bev:[.0135,.02],steps:3,m:(w,z)=>Jr(w-264)<1.1?ot.dark:ot.seat,crown:.006,h:.014});for(let w of[-1,1])Ie(M,[[157,243],[205,243],[216,245],[226,252],[239,263]].map(z=>S(z[0],z[1],w*(ht(...z)+6e-4))),.0013,ot.yellow,24,4,1),ye(M,[[168,259,1],[173,249,1],[203,250,1],[209,260,1]],{w:(z,H)=>ht(z,H)+.004,inner:.05,bev:[.004,.003],m:ot.badge,it:0,h:.05,side:w});for(let w of[172,188,204,220,236,250])jt(M,S(w,230.4,-.055),S(w,230.4,.055),.0016,.0016,ot.black,4,.8);ye(M,[[150,272,1],[160,262,1],[178,264,1],[205,284,1],[190,291,1],[165,284,1]],{w:.046,m:ot.black,it:0,bev:[.006,.006],h:.05}),we(M,0,Pe(268),Le(151)-.003,.058,.0105,.007,ot.black,.25),we(M,0,Pe(268),Le(151)-.008,.052,.0055,.005,ot.tail,.25);{ye(M,[[441,206,1],[447,202,1],[578,203,1],[587,206,1],[585,212,1],[548,210,1],[470,209,1],[445,212,1]],{w:(z,H)=>.082-.012*b(z,545,590),inner:.05,m:ot.black,it:0,bev:[.004,.003],h:.04});for(let z of[447,480,514,548,580])we(M,0,Pe(206.5),Le(z),.055,.0045,.01,ot.black,.02);for(let[z,H]of[[470,215],[550,217]])for(let K of[-1,1])we(M,K*.055,Pe(H),Le(z),.012,.014,.02,ot.dark,-.3)}ye(M,[[583,213,1],[603,211,1],[611,222],[618,240],[617,249,1],[612,255,1],[603,236],[594,224]],{w:(w,z)=>.098-.03*b(z,235,210),bev:[.006,.006],m:ot.bronze2,it:1,crown:.008}),ye(M,[[580,302,1],[604,299,1],[617,312,1],[612,335,1],[585,347,1]],{w:.118,inner:.06,m:ot.shell,it:0,bev:[.009,.008],h:.03}),ye(M,[[624,344,1],[643,349,1],[640,362,1],[617,421,1],[600,414,1],[600,400,1]],{w:.135,inner:.118,m:ot.black,it:0,bev:[.006,.005],h:.03});{let w=[630,352],z=[610,412],H=26;for(let K=0;K<=H;K++){let $=K/H,tt=ui(w[0],z[0],$),mt=ui(w[1],z[1],$);we(M,0,Pe(mt),Le(tt)+.004,.118,.0012,.017,ot.alu,-.32,0,0,.8)}we(M,0,Pe(382),Le(618),.117,.072,.009,ot.dark,.32)}for(let w of[-1,1]){let z=[];for(let H=0;H<=28;H++){let K=H/28*6.2832,$=Math.cos(K)*5,tt=Math.sin(K)*5+(Math.sin(K)>=0?19:-19),mt=.37;z.push(S(616.5+$*Math.cos(mt)-tt*Math.sin(mt),386+$*Math.sin(mt)+tt*Math.cos(mt),w*.1362))}Ie(M,z,.0021,ot.yellow,80,5,1)}for(let w of[-1,1]){let z=(K,$,tt=.0125,mt=ot.frame)=>jt(M,S(K[0],K[1],w*K[2]),S($[0],$[1],w*$[2]),tt,tt,mt,9,.9);z([640,248,.03],[606,282,.098],.0165),z([606,282,.098],[448,378,.118],.0165),z([448,378,.118],[418,336,.1],.0115),z([636,268,.03],[612,334,.1],.0125),z([612,334,.1],[570,366,.122]),z([570,366,.122],[508,405,.124]),z([508,405,.124],[450,418,.122]),z([427,334,.1],[562,299,.112],.0085),z([578,300,.105],[580,358,.118],.0105),z([487,360,.118],[572,362,.122],.0095),z([475,366,.12],[505,404,.124],.0095),z([448,378,.118],[450,418,.122],.013),z([418,336,.1],[370,366,.085],.011),z([448,378,.11],[350,340,.075],.0095),ye(M,[[432,372,1],[454,372,1],[456,395,1],[438,418,1],[432,446,1],[414,452,1],[410,432,1],[424,404,1]],{w:.128,inner:.112,m:ot.frame,it:0,bev:[.004,.004],side:w,h:.05}),ye(M,[[552,390,1],[588,366,1],[591,384,1],[578,410,1],[574,446,1],[562,450,1],[562,410,1]],{w:.132,inner:.118,m:ot.frame,it:0,bev:[.004,.004],side:w,h:.05});for(let[K,$]of[[559,391],[586,373],[569,443],[443,384],[444,410],[420,440]])jt(M,S(K,$,w*.12),S(K,$,w*.1365),.0065,.0055,ot.steel,6,1);ye(M,[[300,437,1],[313,433,1],[331,444,1],[351,467,1],[420,463,1],[431,447,1],[439,456,1],[441,484,1],[431,495,1],[352,491,1],[341,480,1],[318,470,1]],{w:.134,inner:.118,m:ot.black,it:0,bev:[.006,.005],side:w,h:.05});for(let[K,$,tt]of[[429,460,.0105],[420,494,.008],[434,490,.008],[413,505,.007],[350,485,.009]])jt(M,S(K,$,w*.13),S(K,$,w*.142),tt,tt*.85,ot.steel,10,1);jt(M,S(374,478,w*.13),S(374,478,w*.225),.0095,.0105,ot.steel,8,1),we(M,w*.19,Pe(475),Le(374),.036,.0055,.018,ot.dark);for(let K=0;K<5;K++)we(M,w*(.162+K*.014),Pe(473),Le(374),.0025,.005,.017,ot.steel);jt(M,S(430,497,w*.14),S(478,512,w*.15),.006,.005,ot.dark,6),jt(M,S(478,512,w*.14),S(478,512,w*.2),.0065,.0065,ot.steel,7);let H=(K,$)=>ui(.122,.098,b(K,210,400));ye(M,[[418,452,1],[424,478,1],[345,482,1],[262,492],[205,502],[175,500],[170,484],[182,474],[262,462],[330,450,1]],{w:H,inner:.084,m:ot.black,it:1,bev:[.006,.005],side:w,h:.03}),ye(M,[[402,418,1],[412,432,1],[330,450,1],[240,470,1],[226,466,1],[320,430,1]],{w:K=>H(K)-.006,inner:.086,m:ot.black,it:0,bev:[.005,.004],side:w,h:.05}),jt(M,S(184,487,w*.1),S(184,487,w*.137),.019,.017,ot.steel,6,1),jt(M,S(184,487,w*.1),S(184,487,w*.142),.009,.009,ot.dark,10,1)}jt(M,S(644,205,0),S(662,252,0),.031,.031,ot.frame,14),ye(M,[[402,462,1],[440,432,1],[500,424,1],[566,430,1],[588,470,1],[592,505,1],[560,534,1],[440,534,1],[402,512,1]],{w:(w,z)=>.118-.02*b(w,545,590)-.02*b(w,440,405),m:ot.dark,it:0,bev:[.012,.01],h:.02}),ye(M,[[507,408,1],[562,402,1],[570,436,1],[512,440,1]],{w:.086,m:ot.dark,it:0,bev:[.004,.004],h:.05});for(let w=0;w<5;w++)ye(M,[[504+w,410+w*5.4,1],[565+w*1.2,403.5+w*5.4,1],[565.4+w*1.2,405.8+w*5.4,1],[504.4+w,412.3+w*5.4,1]],{w:.1,m:ot.alu2,it:0,bev:[.001,.001],h:.1});ye(M,[[508,356,1],[520,348,1],[566,350,1],[578,366,1],[566,402,1],[506,408,1]],{w:.09,m:(w,z)=>z<370?ot.bronze2:ot.dark,it:0,bev:[.01,.008],h:.02}),ye(M,[[452,385,1],[500,372,1],[506,402,1],[462,418,1]],{w:.06,m:ot.dark,it:1,bev:[.006,.006],h:.05});for(let w of[-1,1]){let z=w<0?485:500,H=479,K=w<0?.15:.14,$=w<0?.081:.071,tt=(nt,V,E,Y,Q=36,ft=nt)=>jt(M,S(z,H,w*V),S(z,H,w*E),nt,ft,Y,Q,1);if(ye(M,w<0?[[449,462,1],[455,444,1],[474,436,1],[522,439,1],[539,462,1],[540,480,1],[527,505,1],[511,531,1],[480,531,1],[450,521,1],[446,492,1]]:[[462,452,1],[490,440,1],[528,446,1],[540,474,1],[530,506,1],[500,524,1],[466,510,1]],{w:K-.013,inner:.1,m:ot.bronze,it:0,bev:[.006,.006],side:w,h:.05}),tt($,.1,K+.004,ot.bronze),tt($,K+.004,K+.013,ot.bronze,36,$-.009),tt($*.62,K+.012,K+.0145,ot.bronze2),tt($*.52,K+.0145,K+.0155,ot.bronze),w<0){Os(M,"H",z-5.5,H-10,20,0,()=>K+.0163,w,ot.badge2,.62),Ie(M,_s([[471,465],[499,465],[499,493],[471,493]],2).concat([[474.5,465]]).map(nt=>S(nt[0],nt[1],w*(K+.0157))),.0016,ot.badge2,40,4,1);for(let nt of[-7,0,7])we(M,w*(K+.016),Pe(462.5-(nt?0:1.5)),Le(z+nt),.001,.0055,.004,ot.badge2)}let mt=w<0?[[450,462],[457,443],[482,434],[524,438],[540,474],[529,502],[512,529],[486,533],[461,526],[447,494]]:[[462,452],[490,440],[528,446],[540,474],[530,506],[500,524],[466,510]];for(let[nt,V]of mt)jt(M,S(nt,V,w*.11),S(nt,V,w*(K-.008)),.0095,.0085,ot.bronze,8,1),jt(M,S(nt,V,w*(K-.009)),S(nt,V,w*(K-.003)),.0052,.0045,ot.steel,6,1);if(w<0){for(let[nt,V]of[[492,520],[504,517],[515,511]])jt(M,S(nt,V,w*(K-.01)),S(nt+5,V-14,w*(K-.01)),.003,.003,ot.bronze2,5,1);jt(M,S(462,504,-.12),S(462,504,-.146),.013,.012,ot.dark,14,1),jt(M,S(534,461,-.12),S(534,461,-.15),.015,.014,ot.dark,8,1),jt(M,S(537,523,-.09),S(537,523,-.12),.024,.022,ot.dark,20,1)}}ye(M,[[446,330,1],[500,312,1],[566,298,1],[574,352,1],[508,352,1],[470,372,1],[446,366,1]],{w:w=>.066-.012*b(w,520,570),m:ot.black,it:0,bev:[.012,.01],h:.03});for(let w of[-1,1])Ie(M,[S(436,352,w*.06),S(480,330,w*.078),S(520,318,w*.075),S(566,306,w*.07),S(612,296,w*.05)],.0042,ot.rubber,20,5),Ie(M,[S(470,410,w*.1),S(482,380,w*.09),S(500,344,w*.078),S(540,330,w*.07)],.0035,ot.rubber,16,5),we(M,w*.07,Pe(330),Le(486),.006,.012,.02,ot.dark,.3),jt(M,S(526,372,w*.088),S(526,372,w*.1),.022,.019,ot.alu2,16);ye(M,[[405,462,1],[440,455,1],[452,480,1],[440,512,1],[408,506,1]],{w:.134,inner:.1,m:ot.black,it:0,bev:[.007,.006],side:1,h:.05});for(let w of[1,-1]){let z=S(420,484-w*13,.108),H=S(184,481-w*41,.108);jt(M,z,H,.0078,.0078,ot.dark,6,.8)}ye(M,[[205,444,1],[215,434,1],[400,463,1],[398,471,1]],{w:.118,inner:.1,m:ot.black,it:0,bev:[.004,.003],side:1,h:.08}),ye(M,[[432,547,1],[452,524,1],[540,522,1],[596,499,1],[604,524,1],[579,546,1]],{w:w=>.112-.03*b(w,550,604),m:ot.black,it:0,bev:[.008,.008],h:.03});for(let w of[-1,1])for(let[z,H]of[[448,541],[501,542],[544,539],[567,533],[584,520]])jt(M,S(z,H,w*.09),S(z,H,w*.115),.0055,.005,ot.steel,6,1);Ie(M,[S(566,392,-.02),S(594,398,-.03),S(606,430,-.05),S(604,480,-.06),S(588,515,-.05),S(560,528,-.03)],.021,ot.heat,34,12,1),ye(M,[[330,508],[342,497],[368,494,1],[402,505,1],[410,532,1],[388,541,1],[350,536,1]],{w:.118,m:ot.dark,it:1,bev:[.014,.012],steps:2,h:.03}),Ie(M,[S(372,518,-.1),S(352,517,-.122),S(332,512,-.142),S(312,503,-.155)],.023,ot.steel,20,14,1);for(let w of[349,356])jt(M,S(w,517,-.112),S(w+3,517.5,-.114),.0265,.0265,ot.steel,18,1);{let w=[[168,393,1],[201,396,1],[213,409,1],[232,427,1],[287,457,1],[326,498,1],[312,523,1],[256,508,1],[232,486,1],[170,441,1],[159,434,1],[158,414,1]],z=(H,K)=>.213-.038*b(H,235,325)-.006*b(H,185,158)-.012*b(Jr(K-418-(H-180)*.52),14,40);ye(M,w,{w:z,inner:.128,m:(H,K)=>ot.black,it:0,bev:[.018,.016],side:-1,h:.02}),Ie(M,[[199,397.5],[187,416],[172,440]].map(([H,K])=>S(H,K,-(z(H,K)-(K<400||K>435?.008:-8e-4)))),.0022,ot.dark,10,5,.6),jt(M,S(172,404,-.17),S(164,398,-.17),.029,.029,ot.dark,18,.5),jt(M,S(165,399,-.17),S(161.5,396.5,-.17),.031,.031,ot.steel,18,1),jt(M,S(162.5,397.2,-.17),S(161,396,-.17),.026,.026,ot.rubber,18,.15),Os(M,"HUSQVARNA",226,452,7.5,.62,(H,K)=>z(H,K)+8e-4,-1,ot.badge,.62,3),Ie(M,_s([[232,485],[238,480],[262,493],[271,488],[268,477],[252,468]],2,!1).map(H=>S(H[0],H[1],-(z(...H)+6e-4))),.0011,ot.badge2,30,4,1),we(M,-.128,Pe(424),Le(262),.012,.03,.012,ot.dark,.5)}{let w=[366,356],z=[334,434],H=(tt,mt,nt)=>{let V=z[0]-w[0],E=z[1]-w[1],Y=Hs(V,E),Q=-E/Y,ft=V/Y;return S(w[0]+V*tt+Q*Math.cos(nt)*mt,w[1]+E*tt+ft*Math.cos(nt)*mt,-.045+Math.sin(nt)*mt/430)},K=[];for(let tt=0;tt<=90;tt++)K.push(H(.12+.66*tt/90,16,tt/90*6*6.2832));Ie(M,K,.0062,ot.white,190,7,1);let $=(tt,mt,nt,V)=>jt(M,H(tt,0,0),H(mt,0,0),nt,nt,V,16,.9);$(0,1.08,.015,ot.dark),$(.06,.12,.041,ot.white),$(.78,.84,.041,ot.white),$(.84,.92,.03,ot.amber2),$(.92,.97,.034,ot.dark)}ye(M,[[262,367,1],[274,374],[294,396],[308,420],[313,442,1],[301,446,1],[290,424],[276,397],[258,376,1]],{w:.062,m:ot.black,it:1,bev:[.008,.008],crown:.006}),ye(M,[[116,357,1],[114,372],[96,392],[76,424],[62,452],[56,470],[38,481,1],[36,466],[44,434],[66,396],[92,368],[108,358]],{w:w=>.082-.018*b(w,60,34),m:ot.black,it:2,bev:[.01,.012],crown:.004,h:.02}),ye(M,[[36,366,1],[92,367,1],[78,388,1],[57,428,1],[28,441,1],[33,419,1],[50,397,1],[51,374,1]],{w:.034,m:ot.black,it:0,bev:[.004,.004],h:.05});for(let w of[-1,1])Ie(M,[S(184,474,w*.128),S(150,420,w*.13),S(112,384,w*.105),S(92,380,w*.06)],.0085,ot.dark,18,7),jt(M,S(52,384,w*.03),S(50,384,w*.105),.0055,.0045,ot.dark,6),we(M,w*.122,Pe(384),Le(49),.021,.01,.011,ot.black),we(M,w*.123,Pe(384),Le(44),.018,.0075,.003,ot.amber);we(M,0,Pe(406),Le(35),.078,.058,.0025,ot.plate,.36),we(M,0,Pe(406),Le(35)+.003,.083,.063,.0015,ot.dark,.36),we(M,0,Pe(368),Le(40),.03,.006,.012,ot.dark);{let w=new $e(Pn);Os(w,"NA 401",0,0,20,0,()=>0,-1,ot.dark,.75,3.6);let z=w.d.position,H=Le(0),K=Pe(10),$=0;for(let E=2;E<z.length;E+=3)$=Bs($,z[E]-H);let tt=In(0,Pe(406),Le(35),.36),mt=new Ai,nt=M.n;for(let E=0;E<w.n;E++)mt.set(-(z[E*3+2]-H-$/2)*.6,(z[E*3+1]-K)*.95,-.0036).applyMatrix4(tt),M.v({position:[mt.x,mt.y,mt.z],normal:[0,.35,-.94],uv:[0,0],aCol:ot.dark[0],aMat:ot.dark[1],aAO:1});let V=M.idx.length;M.idx.push(...w.idx.map(E=>E+nt)),zs(M,V)}for(let w of[-1,1]){let z=w*.099,H=($,tt=0)=>{let mt=($-205)/275;return S(641+mt*123+tt,$,z)},K=($,tt,mt,nt,V=18,E=mt)=>jt(_,H($),H(tt),mt,E,nt,V,1);K(200,372,.0275,ot.fork),K(372,380,.0295,ot.steel),K(380,392,.0265,ot.steel),K(392,398,.0285,ot.red),K(398,463,.0215,ot.chrome),K(458,480,.0275,ot.dark),K(480,500,.024,ot.dark,18,.018),K(197,201,.0245,ot.steel),we(_,z-w*.002,Pe(496),Le(769),.017,.022,.022,ot.dark,.42),jt(_,S(770,497,w*.08),S(770,497,w*.124),.013,.012,ot.steel,6,1),ye(_,[[702,384,1],[709,381,1],[742,466,1],[741,478,1],[735,474,1]],{w:.112,inner:.088,m:ot.black,it:0,bev:[.003,.003],side:w,h:.05}),ye(_,[[738,376,1],[745,380,1],[782,463,1],[775,470,1],[764,452,1]],{w:.112,inner:.088,m:ot.black,it:0,bev:[.003,.003],side:w,h:.05}),ye(_,[[694,334,1],[704,330,1],[719,364,1],[709,369,1]],{w:.1305,inner:.12,m:ot.reflex,it:0,bev:[.002,.002],side:w,h:.05}),Ie(_,[S(626,186,w*.03),S(624,183,w*.1),S(612,164,w*.19),S(600,160,w*.27),S(578,160,w*.395)],.0112,ot.dark,22,10,1),jt(_,S(598,160,w*.28),S(578,160,w*.395),.0172,.0165,ot.rubber,14,1);for(let $=0;$<7;$++){let tt=$/6.5,mt=S(ui(596,580,tt),160,w*ui(.29,.385,tt)),nt=S(ui(596,580,tt)-.7,160,w*(ui(.29,.385,tt)+.005));jt(_,mt,nt,.0182,.0182,ot.rubber,12,1)}jt(_,S(578,160,w*.395),S(575.5,160,w*.409),.0172,.015,ot.steel,14,1),we(_,w*.262,Pe(163),Le(603),.019,.022,.024,ot.black,0,w*.4),jt(_,S(601,160,w*.273),S(600,160,w*.281),.025,.025,ot.dark,16),Ie(_,[S(613,163,w*.245),S(620,166,w*.29),S(612,167,w*.392)],.0055,ot.dark,12,6,1),we(_,w*.225,Pe(155),Le(618),.022,.012,.017,ot.black,0,w*.3),Ie(_,[S(606,150,w*.245),S(603,125,w*.262),S(598,92,w*.3)],.0052,ot.dark,12,7,1);{let $=In(w*.318,Pe(67),Le(596),-.1,w*-.1,w*-.1),tt=[[-.04,-.052],[.03,-.056],[.05,-.018],[.048,.04],[.026,.058],[-.03,.052],[-.05,.016]].map(Y=>[Y[0]*w,Y[1]]),mt=_s(tt,2),nt=mt.map(Y=>new Ot(Y[0],Y[1])),V=new Ua(new vs(nt));mn(_,V,ot.visor,$.clone().multiply(In(0,0,-.0035,0,Math.PI,0,[-1,1,1])),1);let E=new Vr(new vs(nt),{depth:.006,bevelEnabled:!0,bevelThickness:.013,bevelSize:-.018,bevelOffset:.004,bevelSegments:3});mn(_,E,ot.black,$.clone().multiply(In(0,0,.01)))}jt(_,S(626,200,w*.045),S(626,184,w*.045),.013,.012,ot.dark,10),we(_,w*.045,Pe(184),Le(626),.014,.012,.016,ot.dark),ye(_,[[664,214,1],[676,207,1],[692,212,1],[696,246,1],[690,288,1],[680,290,1],[676,250,1]],{w:.072,inner:.06,m:ot.dark,it:0,bev:[.003,.003],side:w,h:.05}),jt(_,S(686,262,w*.06),S(686,262,w*.084),.009,.008,ot.steel,8,1),Ie(_,[S(672,236,w*.08),S(690,246,w*.12),S(700,249,w*.145)],.0055,ot.dark,8,6),we(_,w*.155,Pe(249),Le(702),.02,.01,.011,ot.black),we(_,w*.156,Pe(249),Le(707),.017,.0075,.003,ot.amber)}ye(_,[[622,208,1],[652,196,1],[662,208,1],[630,222,1]],{w:.124,m:ot.dark,it:0,bev:[.006,.006],h:.06}),ye(_,[[672,300,1],[699,291,1],[707,304,1],[679,316,1]],{w:.126,m:ot.dark,it:0,bev:[.006,.006],h:.06});{let w=In(0,Pe(258),Le(704),-.05),z=(K,$,tt,mt,nt,V=44)=>{let E=new gs($,K,mt-tt,V,1);mn(_,E,nt,w.clone().multiply(In(0,0,(tt+mt)/2,Math.PI/2)),1)},H=(K,$,tt=0)=>mn(_,K,$,w.clone().multiply(In(0,0,tt)),1);z(.052,.082,-.058,-.02,ot.black),z(.082,.0965,-.02,-.006,ot.black),z(.0985,.0985,-.006,.02,ot.black),z(.0985,.094,.02,.026,ot.dark),H(new Hr(.092,44),ot.glass,.0265),H(new _o(.074,.084,48),ot.ring,.0275),H(new Hr(.026,24),ot.led,.0275),H(new _o(.03,.034,32),ot.steel,.0275);for(let K of[-1,1])H(new Hi(.04,.005),ot.steel,.0276)}{let w=In(0,Pe(191),Le(683),-1.14),z=(H,K,$,tt,mt)=>mn(_,new gs(K,H,tt-$,36),mt,w.clone().multiply(In(0,0,-($+tt)/2,Math.PI/2)),1);z(.05,.04,.004,.026,ot.black),z(.056,.056,-.01,.004,ot.black),mn(_,new Hr(.05,36),ot.glass,w.clone().multiply(In(0,0,.0105)),1),mn(_,new Hi(.062,.04),ot.lcd,w.clone().multiply(In(0,.002,.0112)),1)}we(_,0,Pe(212),Le(668),.02,.02,.03,ot.dark),ye(_,[[814,364,1],[790,357],[760,354],[733,357],[704,368],[674,392],[650,420],[637,442,1],[655,444,1],[672,420],[700,391],[735,374],[762,369],[790,370],[811,373,1]],{w:w=>.07-.022*b(w,760,814)-.012*b(w,690,640),m:ot.black,it:2,bev:[.012,.009],crown:.006,h:.02});for(let w of[-1,1])ye(_,[[702,378,1],[742,366,1],[752,384,1],[716,396,1]],{w:.092,inner:.062,m:ot.black,it:0,bev:[.004,.004],side:w,h:.05});ye(_,[[694,462,1],[704,452,1],[714,466,1],[712,484,1],[686,492,1],[684,474,1]],{w:.112,inner:.066,m:ot.dark,it:0,bev:[.006,.006],side:1,h:.05}),Ie(_,[S(700,460,.1),S(676,400,.1),S(680,330,.07),S(660,270,.06),S(640,200,.1),S(618,160,.2)],.0035,ot.rubber,30,6),Ie(_,[S(616,160,-.2),S(650,190,-.1),S(662,240,-.06),S(640,300,-.05)],.0035,ot.rubber,20,6)}Po([M,_],[M,_]),u(M.geo(),a),u(_.geo(),l);let F=new _n;F.position.set(0,g,p),l.add(F);let v=u(s?Ah(g,.122,.216,.165,!1):qf(g,.112,.222,.157,!1),F),x=new _n;x.position.set(0,m,y),o.add(x);let T=u(s?Ah(m,.196,.216,.122,!0):qf(m,.15,.222,.113,!0),x),N=Hf({mesh:(B,W)=>{let X=new je(B,t);return W.add(X),X},flesh:e||{mat:t},body:a,steerIn:l,PIV:h,girl:s}),I=new On;function k(B,W,X){r.position.set(B.x,B.y,B.z),r.rotation.set(0,B.yaw,0),o.rotation.set(-B.slopePitch,0,-B.lean);let it=.045*Math.sin(B.lean);o.position.set(-it,0,0);let ht=-B.pitch,U=Math.sin(ht),w=Math.cos(ht),z=B.pitch>0?y:0,H=B.pitch>0?m:0;a.rotation.set(ht,0,0),a.position.set(0,B.susp+H-(H*w-z*U),z-(H*U+z*w));let K=B.pitch>0?Math.min(.025,(p-y)*B.pitch):p*B.pitch;I.setFromAxisAngle(d,B.delta*1.05+N.micro(B,X)),c.quaternion.copy(I),F.position.y=g-B.susp*.9-K,v.rotation.x=B.wheelF,T.rotation.x=B.wheelR,N.update(B,W,X,I)}r.traverse(B=>{B.isMesh&&(B.frustumCulled=!1)});let q=new Cn;s?(q.position.set(0,.74,1),a.add(q)):(q.position.set(0,.823,.56),l.add(q));let L=new Cn;L.position.set(0,s?1:.8,s?-.84:-.79),a.add(L);let G=new Cn;G.position.set(0,.03,y),o.add(G);let A=N.parts;return{root:r,update:k,headL:q,tailL:L,contact:G,steerIn:l,riderParts:A}}var $r=(i,t,e,n=0,s=0,r=0)=>new de().compose(new j(i,t,e),new On().setFromEuler(new xi(n,s,r)),new j(1,1,1)),ja=[[1,1,1],[0,.24,0,4]],ur=[[.012,.014,.017],[0,.06,0,0]],Lo=[[.02,.02,.022],[0,.6,0,0]];function Kf(i,t,e,n){for(let s of[1,-1])for(let r=0;r<e;r++){let o=t.map(c=>[c.p[r],c.p[r+1],c.z]),a=[];for(let c=0;c<t.length-1;c++){let l=o[c],u=o[c+1],f=new j(l[0][0],l[0][1],l[2]),d=new j(l[1][0],l[1][1],l[2]),h=new j(u[0][0],u[0][1],u[2]),p=new j(u[1][0],u[1][1],u[2]),y=d.sub(h).cross(p.sub(f)).normalize();y.lengthSq()<.5&&y.set(0,1,0),a.push(y)}for(let c=0;c<t.length-1;c++){let l=n(r,c),u=p=>{let y=a[c].clone();return a[p]&&a[p].dot(a[c])>.55&&n(r,p)===l&&y.add(a[p]),y.normalize()},f=u(c-1),d=u(c+1),h=i.n;for(let[p,y,g]of[[o[c][0],o[c][2],f],[o[c][1],o[c][2],f],[o[c+1][1],o[c+1][2],d],[o[c+1][0],o[c+1][2],d]])i.v({position:[p[0]*s,p[1],y],normal:[g.x*s,g.y,g.z],uv:[0,0],aCol:l[0],aMat:l[1],aAO:.45+.55*Math.min(1,p[1]/.7)});s>0?i.quad(h,h+1,h+2,h+3):i.quad(h,h+3,h+2,h+1)}}}function Yf(i){let t=new $e(Pn),e=i?[[-2.2,.9,1,1.02,.8,.5],[-2.16,.95,1.62,1.72,.86,.7],[-1.3,.97,1.78,1.86,.9,.74],[.6,.97,1.78,1.86,.9,.74],[1.25,1,1.25,1.3,.9,.74],[1.95,.85,.9,.95,.86,.7],[2.2,.55,.6,.62,.74,.6]]:[[-2.12,.82,.84,.86,.74,.5],[-2.02,.93,.97,1,.84,.62],[-1.5,.95,1.32,1.38,.88,.6],[-.8,.94,1.42,1.47,.9,.62],[.15,.92,1.4,1.45,.9,.62],[1,.9,.93,.95,.89,.72],[1.75,.78,.8,.83,.86,.66],[2.1,.56,.58,.6,.76,.56]],n=e.map(([l,u,f,d,h,p])=>({z:l,p:[[0,d],[p*.85,d-.01],[p,f],[h,u],[h+.02,u-.12],[h,.42],[h-.08,.24],[0,.22]]}));Kf(t,n,7,(l,u)=>{if(l===6||l===5)return Lo;let f=i?u>=1&&u<=3:u>=1&&u<=4;return l===2&&f||l<=1&&!i&&(u===4||u===1)||l<=1&&i&&u===3?ur:ja});for(let[l,u]of[[e[0][0],-1],[e.at(-1)[0],1]]){let f=u<0?n[0].p:n.at(-1).p,d=t.n,h=[...f.map(p=>[p[0],p[1]]),...f.slice(1,-1).reverse().map(p=>[-p[0],p[1]])];for(let p of h)t.v({position:[p[0],p[1],l],normal:[0,0,u],uv:[0,0],aCol:ja[0],aMat:ja[1],aAO:.8});for(let p=1;p<h.length-1;p++)u>0?t.tri(d,d+p+1,d+p):t.tri(d,d+p,d+p+1)}let s=(l,u,f,d,h,p,y)=>mn(t,new ni(d,h,p),y,$r(l,u,f)),r=[[1,.93,.8],[0,.2,7,6]],o=[[1,.03,.02],[0,.3,3.4,6]],a=i?2.16:2.02,c=i?-2.2:-2.08;for(let l of[-1,1])s(l*.56,.6,a+.02,.3,.07,.1,r),s(l*.56,.8,c-.01,.34,.06,.08,o),s(l*.97,.98,i?.95:.72,.16,.11,.08,ja);s(0,.78,c-.03,1,.02,.04,o),s(0,.5,c-.06,.5,.11,.02,ot.plate),s(0,.42,a+.11,.5,.11,.02,ot.plate);for(let l of[-1,1])for(let u of[-1.32,1.32]){mn(t,new gs(.32,.32,.2,16),ot.rubber,$r(l*.79,.32,u,0,0,Math.PI/2),.7),mn(t,new gs(.2,.2,.012,10),ot.alu,$r(l*.895,.32,u,0,0,Math.PI/2));for(let f=0;f<5;f++)mn(t,new ni(.014,.05,.1),ot.dark,$r(l*.903,.32,u,f*1.2566).multiply($r(0,0,.13)))}return t.geo()}function Zf(i){let t=new $e(Pn),e=8.6,n=[[.62,.72,.8],[0,.25,0,3]],s=[[.02,.075,.22],[0,.25,0,3]],r=[[1,.84,.6],[0,.1,.85,6]],o=(l,u,f,d,h,p,y)=>mn(t,new ni(d,h,p),y,$r(l,u,f)),a=i?1.3:0,c=[[-e/2,1],[e/2-a,1],...i?[[e/2-.5,.93],[e/2,.72]]:[]].map(([l,u])=>({z:l,p:[[0,3.42],[.95*u,3.38],[1.2*u,3.05],[1.24*u,1.05],[1.24*u,.55],[1.18*u,.28],[0,.28]]}));Kf(t,c,6,(l,u)=>l===2&&u>0?ur:l>=3?l===3?s:Lo:n);{let l=c.at(-1).p,u=t.n,f=[...l,...l.slice(1,-1).reverse().map(d=>[-d[0],d[1]])];for(let d of f)t.v({position:[d[0],d[1],e/2],normal:[0,0,1],uv:[0,0],aCol:i?ur[0]:Lo[0],aMat:i?ur[1]:Lo[1],aAO:1});for(let d=1;d<f.length-1;d++)t.tri(u,u+d+1,u+d)}for(let l of[-1,1]){for(let u=0;u<5;u++){let f=-e/2+1+u*(e-a-1.2)/5+.3;o(l*1.225,2.05,f,.03,1.25,u%2?1.25:1,r),u%2&&o(l*1.235,1.05,f,.02,.8,1.1,ur)}i&&o(l*.62,.82,e/2+.02,.3,.12,.06,[[1,.95,.85],[0,.2,9,6]])}return i&&o(0,3,e/2+.02,.9,.22,.04,[[1,.55,.1],[0,.3,2.2,6]]),o(0,3.55,0,1.1,.22,3.2,ot.alu),t.geo()}function Jf(i,t,e,n=16){let s=Yf(!1),r=Yf(!0),o=i.world,a=Math.random,c=new ge,l=new Cn,u=new Map;i.parked.forEach(L=>{let G=(L[0]/150|0)+","+(L[1]/150|0)+(L[4]<.22?"v":"c");u.has(G)||u.set(G,[]),u.get(G).push(L)});let f=[];for(let[L,G]of u){let A=new ms(L.endsWith("v")?r:s,t,G.length);G.forEach((B,W)=>{l.position.set(B[0],0,B[1]),l.rotation.set(0,B[2],0),l.updateMatrix(),A.setMatrixAt(W,l.matrix),A.setColorAt(W,c.setRGB(...B[3]))}),A.computeBoundingSphere(),e.add(A),f.push(A)}let d=new Map,h=L=>L+"";for(let L of i.edges)for(let[G,A]of[[L.a,L.b],[L.b,L.a]])d.has(h(G))||d.set(h(G),[]),d.get(h(G)).push({to:A,e:L});let p=[new ms(s,t,n),new ms(r,t,n)];p.forEach(L=>{L.frustumCulled=!1,L.instanceMatrix.setUsage(Zu),e.add(L)});let y=["#c9ccd0","#15181c","#6b1c1a","#2a4c70","#b7b2a6","#44505a"],g=[];for(let L=0;L<n;L++){let G=i.edges[(L*7+3)%i.edges.length],A=L%2,B={a:A?G.a:G.b,b:A?G.b:G.a,e:G,s:G.L*.5,v:0,van:L%4===0,col:y[L%6],prev:null,x:0,z:0,yaw:0,top:9+a()*4};g.push(B),p[B.van?1:0].setColorAt(L,c.set(B.col)),p[B.van?0:1].setColorAt(L,c.set(B.col))}let m=(L,G,A)=>{let B=i.node(...L.a),W=i.node(...L.b),X=Math.hypot(W[0]-B[0],W[1]-B[1]),it=(W[0]-B[0])/X,ht=(W[1]-B[1])/X,U=Math.min(L.e.w*.42,2.9);return A.L=X,A.x=B[0]+it*G-ht*U,A.z=B[1]+ht*G+it*U,A.tx=it,A.tz=ht,A},R={},M={},_=L=>{let G=d.get(h(L.b)).filter(A=>h(A.to)!==h(L.a));return G[a()*G.length|0]||d.get(h(L.b))[0]},S=11,b=[0,.5].map((L,G)=>({s:L,dir:G?-1:1,v:7.5,stop:0})),P=[0];for(let L=0;L<i.tram.length;L++){let G=i.tram[L],A=i.tram[(L+1)%i.tram.length];P.push(P[L]+Math.hypot(A[0]-G[0],A[1]-G[1]))}let F=P.at(-1),v=(L,G)=>{L=(L%F+F)%F;let A=0,B=P.length-1;for(;B-A>1;){let w=A+B>>1;P[w]<=L?A=w:B=w}let W=i.tram[A],X=i.tram[(A+1)%i.tram.length],it=i.tramN[A],ht=i.tramN[(A+1)%i.tram.length],U=(L-P[A])/(P[A+1]-P[A]);return[W[0]+(X[0]-W[0])*U+(it[0]+(ht[0]-it[0])*U)*G,W[1]+(X[1]-W[1])*U+(it[1]+(ht[1]-it[1])*U)*G]},x=Zf(!0),T=Zf(!1),N=b.map(()=>[x,T,T,x].map(L=>{let G=new je(L,t);return e.add(G),G})),I=o.dyn,k=(L,G,A,B,W,X,it,ht,U)=>{let w=[Math.sin(B),Math.cos(B)],z=[w[1],-w[0]];L.cx=G,L.cz=A,L.vx=it,L.vz=ht,L.top=U,L.pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([$,tt])=>[G+w[0]*tt*W+z[0]*$*X,A+w[1]*tt*W+z[1]*$*X]);let H=L.pts;return(H[1][0]-H[0][0])*(H[2][1]-H[0][1])-(H[1][1]-H[0][1])*(H[2][0]-H[0][0])<0&&H.reverse(),L.nrm=H.map(($,tt)=>{let mt=H[(tt+1)%4],nt=Math.hypot(mt[0]-$[0],mt[1]-$[1]);return[(mt[1]-$[1])/nt,-(mt[0]-$[0])/nt]}),L};function q(L,G){I.length=0,g.forEach((A,B)=>{m(A,A.s,R);let W=A.top,X=R.L,it=X-A.s;it<26&&(W=Math.min(W,5.2));let ht=[Math.sin(A.yaw),Math.cos(A.yaw)],U=($,tt,mt)=>{let nt=$-A.x,V=tt-A.z,E=nt*ht[0]+V*ht[1],Y=Math.abs(nt*ht[1]-V*ht[0]);E>0&&E<mt&&Y<2.1&&(W=Math.min(W,Math.max(0,(E-6.2)*.9)))};U(G.x,G.z,20);for(let $ of g)$!==A&&(Math.sin($.yaw)*ht[0]+Math.cos($.yaw)*ht[1]>.3||B>g.indexOf($))&&U($.x,$.z,15);for(let $ of N)for(let tt of $)U(tt.position.x,tt.position.z,16);A.wait=W<.4?(A.wait||0)+L:0,A.wait>6&&(W=3),A.v+=Math.max(-9*L,Math.min(2.6*L,W-A.v)),A.s+=A.v*L,A.next||(A.next=_(A));let w,z;if(it<S){let $={a:A.b,b:A.next.to,e:A.next.e};m(A,X-S,R),m($,S,M);let tt=Math.min(1,(A.s-(X-S))/(S*1.6)),mt=R.x+R.tx*S,nt=R.z+R.tz*S,V=M.x-M.tx*S,E=M.z-M.tz*S,Y=(mt+V)/2,Q=(nt+E)/2,ft=1-tt;w=ft*ft*R.x+2*ft*tt*Y+tt*tt*M.x,z=ft*ft*R.z+2*ft*tt*Q+tt*tt*M.z,tt>=1&&(A.a=A.b,A.b=A.next.to,A.e=A.next.e,A.s=S,A.next=null)}else w=R.x,z=R.z;let H=w-A.x,K=z-A.z;if(H*H+K*K>1e-5&&H*H+K*K<25){let $=Math.atan2(H,K);A.yaw+=Math.atan2(Math.sin($-A.yaw),Math.cos($-A.yaw))*Math.min(1,L*9)}else H*H+K*K>=25&&(A.yaw=Math.atan2(R.tx,R.tz));A.x=w,A.z=z,l.position.set(w,0,z),l.rotation.set(0,A.yaw,0),l.scale.setScalar(1),l.updateMatrix(),p[A.van?1:0].setMatrixAt(B,l.matrix),l.scale.setScalar(0),l.updateMatrix(),p[A.van?0:1].setMatrixAt(B,l.matrix),I.push(k(A.box||(A.box={}),w,z,A.yaw,2.15,.92,Math.sin(A.yaw)*A.v,Math.cos(A.yaw)*A.v,1.45))}),p.forEach(A=>A.instanceMatrix.needsUpdate=!0),b.forEach((A,B)=>{let W=1.75*A.dir,X=v(A.s*F+A.dir*7,W),it=Math.hypot(X[0]-G.x,X[1]-G.z),ht=v(A.s*F,W),U=(G.x-ht[0])*(X[0]-ht[0])+(G.z-ht[1])*(X[1]-ht[1])>0,w=it<14&&U?0:8;A.v+=Math.max(-5*L,Math.min(1.2*L,w-A.v)),A.s=(A.s+A.dir*A.v*L/F+1)%1,N[B].forEach((z,H)=>{let K=A.s*F-A.dir*H*8.95,$=v(K+4.3*A.dir,W),tt=v(K-4.3*A.dir,W),mt=Math.atan2($[0]-tt[0],$[1]-tt[1]);z.position.set(($[0]+tt[0])/2,0,($[1]+tt[1])/2),z.rotation.y=H===3?mt+Math.PI:mt,I.push(k(z.box||(z.box={}),z.position.x,z.position.z,mt,4.5,1.27,Math.sin(mt)*A.v,Math.cos(mt)*A.v,3.4))})})}return{update:q,parked:f,live:p,cars:g,tm:N}}var Ch=620,Li=Math.random,Qa=class{constructor(){let t=new Wr;t.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.P=new Qi(new Float32Array(Ch*4),4),this.Q=new Qi(new Float32Array(Ch*4),4),t.setAttribute("iP",this.P),t.setAttribute("iQ",this.Q),t.instanceCount=0,this.g=t,this.m=new Un({glslVersion:Bi,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAsp:{value:2}},vertexShader:"in vec4 iP,iQ; uniform float uAsp; out vec2 p; out vec2 k; void main(){ p=position.xy*1.15; k=iQ.zw; float c=cos(iQ.y),s=sin(iQ.y); vec2 q=mat2(c,s,-s,c)*(p*vec2(1.,iQ.x))*iP.z; gl_Position=vec4(iP.x*2.-1.+q.x*2./uAsp,iP.y*2.-1.+q.y*2.,0.,1.); }",fragmentShader:"in vec2 p; in vec2 k; layout(location=0) out vec4 o; void main(){ float a=atan(p.y,p.x); float r=length(p)*(1.+k.y*(.10*sin(a*2.+k.x*20.)+.06*sin(a*3.-k.x*37.))); if(r>1.) discard; float h=1.-r*r; vec2 n=p*(.35+.65*r*r); o=vec4(n*.43+.5,h,smoothstep(1.,.72,r)); }"}),this.scene=new ji;let e=new je(t,this.m);e.frustumCulled=!1,this.scene.add(e),this.cam=new $i,this.rt=new Rn(2,2,{depthBuffer:!1}),this.d=[],this.mist=0,this.seed=0,this.c0=new ge().setRGB(.5,.5,0,yi)}size(t,e){this.rt.setSize(Math.max(2,t),Math.max(2,e)),this.m.uniforms.uAsp.value=t/e}get on(){return this.d.length>0||this.mist>.01}splash(t,e=.5){this.mist<.04&&(this.seed=Li()*90),this.mist=Math.min(1,this.mist+.08+t*.3);let n=16+Math.round(t*80*(.6+Li()*.8)),s=this.m.uniforms.uAsp.value;for(let r=0;r<n&&this.d.length<Ch;r++){let o=Math.PI*(.5+(Li()+Li()-1)*.62),a=.1+Li()**.75*(.55+.55*t),c=Math.cos(o),l=Math.sin(o),u=Li(),f=u<.07?.01+Li()*.0055:.0036+u*u*.0098,d=.05+Li()*.09,h=e+c*a*1.5/s*1.3,p=.04+l*a;this.d.push({x:h,y:p,r:f,vx:c*.5/s,vy:l*.5,an:Math.atan2(-c,l),hit:d,l:-Li()*.08,L:.16+Li()*.34+f*16,k:Li(),st:1.6+Li()*2.4})}}update(t,e){let n=Math.min(1,e/30);this.mist=Math.max(0,this.mist-t*(1.15+.6*n));let s=0;for(let r of this.d)r.l+=t,!(r.l>r.L||r.y<-.02||r.y>1.02)&&(r.l>=0&&(r.hit>0?(r.hit-=t,r.x+=r.vx*t,r.y+=r.vy*t):(r.st+=(1.05-r.st)*Math.min(1,t*11),r.x+=(r.x-.5)*n*.1*t,r.y+=((r.y-.45)*n*.08-r.r*1.5)*t)),this.d[s++]=r);this.d.length=s,this.d.forEach((r,o)=>{let a=Math.max(0,r.l)/r.L;this.P.setXYZW(o,r.x,r.y,r.l<0?0:r.r*Math.min(1,r.l*26+.4)*Math.sqrt(1-a*a),0),this.Q.setXYZW(o,r.st,r.an*Math.min(1,Math.max(0,r.st-1)),r.k,.7)}),this.g.instanceCount=s,this.P.needsUpdate=this.Q.needsUpdate=!0}render(t){t.setRenderTarget(this.rt),t.setClearColor(this.c0,0),t.clear(),t.render(this.scene,this.cam),t.setClearColor(0,0)}};var Mx=Gi,bx="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",tc=[{name:"niska",px:55e4,msaa:0,steps:8,refl:.34,shadow:1024,bloom:4,ao:5,blur:0},{name:"\u015Brednia",px:95e4,msaa:2,steps:11,refl:.42,shadow:1536,bloom:5,ao:7,blur:0},{name:"wysoka",px:15e5,msaa:4,steps:15,refl:.5,shadow:2048,bloom:5,ao:9,blur:1},{name:"ultra",px:29e5,msaa:4,steps:20,refl:.6,shadow:2048,bloom:6,ao:11,blur:1}],Ph=`
uniform vec4 uFog;            // g\u0119sto\u015B\u0107, wysoko\u015B\u0107, zamglenie sta\u0142e, si\u0142a \u015Bwiat\u0142a
uniform vec3 uCam; uniform mat4 uIP,uCW; uniform highp sampler2D tDepth; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 rayV(vec2 uv){ vec4 p=uIP*vec4(uv*2.-1.,1.,1.); return p.xyz/-p.z; }
float optD(float y0,float dy,float t){ float a=max(y0,0.)/uFog.y; float k=dy*t/uFog.y; float e=abs(k)<1e-3?1.:(1.-exp(-clamp(k,-20.,40.)))/k; return uFog.x*exp(-a)*e*t+uFog.z*t; }
`,ec=class{constructor(t,e){this.r=t,this.scene=e,this.depthMat=Xa(),this.quad=new je(new Hi(2,2)),this.quad.frustumCulled=!1,this.qs=new ji,this.qs.add(this.quad),this.qc=new $i,this.shCam=new po(-1,1,1,-1,1,900),this.refCam=new Vn,this.bias=new de().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.farRT=this.shadowRT(2048),this.dirtyFar=!0,this.u={uFog:{value:new Je(.004,18,4e-4,1)},uCam:{value:new j},uIP:{value:new de},uCW:{value:new de},tDepth:{value:null},uNF:{value:new Ot}};let n=(r,o,a)=>new Un({glslVersion:Bi,vertexShader:bx,fragmentShader:`layout(location=0) out vec4 o; in vec2 vUv;
`+o,uniforms:r,depthTest:!1,depthWrite:!1,defines:a||{}});this.mAtmo=n({...ti,...this.u,uRes:{value:new Ot}},Wi+Ph+`uniform vec2 uRes;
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
        o=vec4(L,ao); }`),this.mBlur=n({t:{value:null},uPx:{value:new Ot},...this.u},Ph+`uniform sampler2D t; uniform vec2 uPx;
      void main(){ float z=linZ(textureLod(tDepth,vUv,0.).r); vec4 s=vec4(0.); float w=0.; for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){ vec2 u=vUv+(vec2(x,y)+.5)*uPx; float q=linZ(textureLod(tDepth,u,0.).r); float k=1./(1.+abs(q-z)*22./z*2.); s+=textureLod(t,u,0.)*k; w+=k; } o=s/w; }`);let s=Ph+`uniform sampler2D tS,tA; uniform vec2 uHalf; 
      vec4 atmo(vec2 uv,float z){ vec2 q=uv/uHalf-.5; vec2 i=floor(q),f=q-i; vec4 s=vec4(0.); float w=0.; for(int k=0;k<4;k++){ vec2 g=vec2(k&1,k>>1); vec2 u=(i+g+.5)*uHalf; float d=linZ(textureLod(tDepth,u,0.).r); float b=(k%2==1?f.x:1.-f.x)*(k>1?f.y:1.-f.y)+.02; b/=1.+abs(d-z)*30./z; s+=textureLod(tA,u,0.)*b; w+=b; } return s/w; }
      float trans(vec2 uv,float d){ float z=linZ(d); vec3 rv=rayV(uv); float l=length(rv); vec3 rd=mat3(uCW)*rv/l; return exp(-optD(uCam.y,rd.y,d>=1.?2600.:z*l)); }
      vec3 scene(vec2 uv){ float d=textureLod(tDepth,uv,0.).r; vec4 a=atmo(uv,linZ(d)); vec3 c=textureLod(tS,uv,0.).rgb; float lum=dot(c,vec3(.3,.6,.1)); float ao=mix(a.a,1.,smoothstep(1.2,3.5,lum)); return c*ao*trans(uv,d)+a.rgb; }`;this.mPre=n({...this.u,tS:{value:null},tA:{value:null},uHalf:{value:new Ot},uPx:{value:new Ot}},s+`uniform vec2 uPx;
      void main(){ vec3 s=vec3(0.); float w=0.; for(int i=0;i<5;i++){ vec2 q=i==0?vec2(0.):vec2(i==1||i==3?-1.:1.,i<3?-1.:1.); vec3 c=textureLod(tS,vUv+q*uPx,0.).rgb; float d=textureLod(tDepth,vUv+q*uPx,0.).r; c=min(c,vec3(24.))*trans(vUv,d); float k=1./(1.+max(c.r,max(c.g,c.b))); s+=c*k; w+=k; } vec3 c=s/w+textureLod(tA,vUv,0.).rgb*.6; float l=max(c.r,max(c.g,c.b)); float kn=clamp(l-.75,0.,.9); kn=kn*kn/3.6; o=vec4(c*max(kn,l-1.2)/max(l,1e-3),1.); }`),this.mDown=n({t:{value:null},uPx:{value:new Ot}},`uniform sampler2D t; uniform vec2 uPx; #define S(x,y) textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb
      void main(){ vec3 c=S(0.,0.)*.125+(S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))*.125+(S(-2.,0.)+S(2.,0.)+S(0.,-2.)+S(0.,2.))*.0625+(S(-2.,-2.)+S(2.,-2.)+S(-2.,2.)+S(2.,2.))*.03125; o=vec4(c,1.); }`.replace("#define",`
#define`).replace(`.rgb
`,`.rgb
`)),this.mUp=n({t:{value:null},uPx:{value:new Ot},k:{value:1}},`uniform sampler2D t; uniform vec2 uPx; uniform float k;
      vec3 S(float x,float y){ return textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb; }
      void main(){ o=vec4((S(0.,0.)*4.+(S(-1.,0.)+S(1.,0.)+S(0.,-1.)+S(0.,1.))*2.+S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))/16.*k,1.); }`),this.mUp.blending=da,this.mUp.transparent=!0,this.mFinal=n({...this.u,tS:{value:null},tA:{value:null},tB:{value:null},uHalf:{value:new Ot},uExp:{value:1},uSpd:{value:0},uRush:{value:0},uNear:{value:0},uTime:ti.uTime,uFade:{value:0},tW:{value:null},uDrops:{value:0},uGr:{value:1},uMist:{value:new j},uTint:{value:new ge(1,1,1)},uC:{value:new Ot(.5,.45)}},To+s+`uniform sampler2D tB,tW; uniform float uDrops,uGr; uniform vec3 uMist; uniform float uExp,uSpd,uRush,uNear,uTime,uFade; uniform vec3 uTint; uniform vec2 uC;
      vec3 aces(vec3 c){ // ACES RRT+ODT, dopasowanie Stephena Hilla
        c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c; vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.432951)+.238081; c=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      // mikrokrople: siatka kom\xF3rek, w ka\u017Cdej najwy\u017Cej jedna kropelka; znikaj\u0105 po kolei, gdy mgie\u0142ka schnie
      vec3 mist(vec2 u,float n){ vec2 q=u*n,c=floor(q); vec2 h=h22(c+uMist.y),f=fract(q)-.5-(h-.5)*.55; float s=h21(c*1.7+uMist.y+7.),lim=uMist.x*(.35+.65*smoothstep(1.15,.1,vUv.y+.25*abs(vUv.x-.5))); float r=mix(.13,.37,s*s)*smoothstep(lim,lim-.12,h21(c+uMist.y+31.)); float d=length(f); return r<.02?vec3(0.):vec3(f/r,1.)*smoothstep(r,r*.72,d); }
      void main(){ vec2 uv=vUv; vec4 dw=vec4(0.); float dm=0.; vec3 mi=vec3(0.); if(uMist.x>.01){ vec2 u=vUv*vec2(uMist.z,1.); mi=mist(u,28.); vec3 m2=mist(u+.37,54.); mi=mi.z>.0?mi:m2; } if(uDrops>.5){ dw=texture(tW,vUv); dm=smoothstep(.02,.30,dw.b); if(dm>0.) uv=clamp(vUv-(dw.rg-.5)*.16*dm,.003,.997); } if(dm<=0.) uv=clamp(uv-mi.xy*.062*mi.z,.003,.997); vec3 c=scene(uv); vec2 r=vUv-uC; float e=dot(r,r);
        // rozmycie p\u0119du: przy dodaniu gazu i du\u017Cej pr\u0119dko\u015Bci obraz rozci\u0105ga si\u0119 od punktu, w kt\xF3ry jedziesz
        float pz=linZ(textureLod(tDepth,uv,0.).r); float k=uSpd*smoothstep(.035,.40,e)*smoothstep(uNear,uNear+.5,pz); if(k>.015&&dm<.01){ vec3 s=vec3(0.); float j=ign(gl_FragCoord.xy+fract(uTime)*50.),wt=0.; for(int i=0;i<BN;i++){ float g=(float(i)+j)/float(BN),w=1.-.45*g; vec2 q=vUv-r*k*.30*g; w*=smoothstep(uNear-.15,uNear+.2,linZ(textureLod(tDepth,q,0.).r))+.002; s+=min(textureLod(tS,q,0.).rgb*trans(q,textureLod(tDepth,q,0.).r)+textureLod(tA,q,0.).rgb,vec3(12.))*w; wt+=w; } c=mix(c,s/wt,smoothstep(.015,.10,k)); }
        // smugi \u015Bwiat\u0142a: jasne punkty ci\u0105gn\u0105 si\u0119 promieni\u015Bcie, a szum po k\u0105cie dzieli je na w\u0142\xF3kna
        if(uRush>.01&&dm<.01){ float asp=float(textureSize(tS,0).x)/float(textureSize(tS,0).y); vec2 ra=r*vec2(asp,1.); float an=atan(ra.y,ra.x),lr=log(length(ra)+.02),m=uRush*smoothstep(.02,.22,e); vec3 st=vec3(0.); float j=ign(gl_FragCoord.yx+fract(uTime)*70.); for(int i=0;i<8;i++){ float g=(float(i)+j)/8.; vec3 b=texture(tB,vUv-r*(.05+.62*g)).rgb; st+=max(min(b,vec3(4.))-.16,vec3(0.))*(1.-g*.8); }
          float fi=vnoise(vec2(an*46.+80.,lr*1.6-uTime*5.)),fj=vnoise(vec2(an*118.+300.,lr*1.1-uTime*8.)); vec3 loc=texture(tB,vUv-r*.35).rgb; c+=st/8.*m*(.65+8.*fi*fi*fi); c+=m*smoothstep(.70,.98,fj)*(loc*1.2+vec3(.034,.032,.030)); }
        c+=texture(tB,uv).rgb*.85; if(dm>0.){ vec2 dn=dw.rg-.5; c*=mix(1.,.78+.40*dw.b,dm); c+=dm*(smoothstep(.09,.0,length(dn-vec2(-.13,.15)))*(.12+c*1.6)+smoothstep(.12,.36,-dn.y)*(.03+.35*c)); } else if(mi.z>0.){ c*=mix(1.,.84,mi.z); c+=mi.z*(smoothstep(.55,.0,length(mi.xy-vec2(-.35,.42)))*(.12+c*1.45)+smoothstep(.2,.9,-mi.y)*(.05+.40*c)); } if(uMist.x>.01){ float ve=uMist.x*(.35+.65*smoothstep(1.,.0,vUv.y+abs(vUv.x-.5)*.5))*(.75+.5*vnoise(vUv*vec2(uMist.z,1.)*5.+uMist.y)); c=c*(1.-.10*ve)+ve*(texture(tB,vUv).rgb*.32+vec3(.009,.010,.012)); } c*=uExp*uTint*(1.-e*.55);
        c=aces(c); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.08); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); { float fr=floor(uTime*24.); vec2 gp=gl_FragCoord.xy*uGr; float g1=h21(floor(gp)+fr*17.3)-.5,g2=vnoise(gp*.45+fr*9.1)-.5,lm=dot(c,vec3(.3,.6,.1)); c+=(g1*.052+g2*.050)*(.32+.78*uRush)*(.35+.65*smoothstep(1.,.15,lm))*smoothstep(-.02,.10,lm); } c+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.008; o=vec4(c*(1.-uFade),1.); }`,{BN:8}),this.tier=-1,this.lens=new Qa}shadowRT(t){let e=new Rn(t,t,{generateMipmaps:!1});return e.depthTexture=new tr(t,t,Ji),e.depthTexture.compareFunction=Oa,e.depthTexture.minFilter=e.depthTexture.magFilter=An,e}setTier(t){this.tier=t,this.size(this.w,this.h,!0)}size(t,e,n){var d;if(!n&&t===this.w&&e===this.h)return;this.w=t,this.h=e;let s=tc[this.tier];if(!s||!t)return;let r=Math.min(window.devicePixelRatio||1,3),o=Math.min(r,Math.sqrt(s.px/(t*e))),a=Math.max(2,Math.round(t*o)),c=Math.max(2,Math.round(e*o));this.r.setPixelRatio(1),this.r.setSize(a,c,!1),this.W=a,this.H=c;for(let h of[this.main,this.refl,this.atA,this.atB,this.nearRT,...this.bl||[]])h&&((d=h.depthTexture)==null||d.dispose(),h.dispose());let l={type:Mx,depthBuffer:!1,minFilter:An,magFilter:An};this.main=new Rn(a,c,{...l,depthBuffer:!0,samples:s.msaa}),this.main.depthTexture=new tr(a,c,Ji),this.refl=new Rn(Math.round(a*s.refl),Math.round(c*s.refl),{...l,depthBuffer:!0,generateMipmaps:!0,minFilter:mi}),this.lens.size(a,c);let u=a>>1,f=c>>1;this.atA=new Rn(u,f,l),this.atB=new Rn(u,f,l),this.hw=u,this.hh=f,this.bl=[];for(let h=0;h<s.bloom;h++)this.bl.push(new Rn(Math.max(1,u>>h),Math.max(1,f>>h),l));this.nearRT=this.shadowRT(s.shadow),ti.uShNear.value=this.nearRT.depthTexture,ti.uShFar.value=this.farRT.depthTexture,ti.uRefl.value=this.refl.texture,Object.assign(this.mAtmo.defines,{STEPS:s.steps,AOS:s.ao}),this.mAtmo.needsUpdate=!0,this.mFinal.defines.BN=s.blur?12:8,this.mFinal.needsUpdate=!0}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}shadow(t,e,n,s,r,o,a){let c=this.shCam,l=ti.uSunDir.value,u=330;c.left=c.bottom=-r,c.right=c.top=r,c.near=1,c.far=760,c.up.set(0,1,0),c.position.set(0,0,0).add(l),c.lookAt(0,0,0),c.updateMatrixWorld();let f=new j(e,n,s).applyQuaternion(c.quaternion.clone().invert()),d=2*r/t.width;f.x=Math.round(f.x/d)*d,f.y=Math.round(f.y/d)*d,f.applyQuaternion(c.quaternion),c.position.copy(f).addScaledVector(l,u),c.updateMatrixWorld(),c.updateProjectionMatrix(),o.multiplyMatrices(this.bias,c.projectionMatrix).multiply(c.matrixWorldInverse);let h=[],p=[];this.scene.traverse(y=>{!y.isMesh||!y.visible||(y.userData.noShadow||!a(y)?(y.visible=!1,h.push(y)):(p.push([y,y.material]),y.material=y.userData.depthMat||this.depthMat))}),this.r.setRenderTarget(t),this.r.clear(),this.r.render(this.scene,c);for(let y of h)y.visible=!0;for(let[y,g]of p)y.material=g}reflect(t){let e=this.refCam,n=0;t.updateMatrixWorld();let s=new j().setFromMatrixPosition(t.matrixWorld),r=new j(0,0,-1).transformDirection(t.matrixWorld),o=new j(0,1,0).transformDirection(t.matrixWorld);s.y=2*n-s.y,r.y*=-1,o.y*=-1,e.position.copy(s),e.up.copy(o),e.lookAt(s.clone().add(r)),e.projectionMatrix.copy(t.projectionMatrix),e.updateMatrixWorld(),ti.uReflM.value.multiplyMatrices(this.bias,e.projectionMatrix).multiply(e.matrixWorldInverse);let a=new ki(new j(0,1,0),.02).applyMatrix4(e.matrixWorldInverse),c=new Je(a.normal.x,a.normal.y,a.normal.z,a.constant),l=e.projectionMatrix.elements,u=new Je((Math.sign(c.x)+l[8])/l[0],(Math.sign(c.y)+l[9])/l[5],-1,(1+l[10])/l[14]);c.multiplyScalar(2/c.dot(u)),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let f=[];this.scene.traverse(d=>{d.visible&&d.userData.noRefl&&(d.visible=!1,f.push(d))}),this.r.setRenderTarget(this.refl),this.r.clear(),this.r.render(this.scene,e);for(let d of f)d.visible=!0}render(t,e,n){let s=this.r,r=tc[this.tier];s.autoClear=!1,this.dirtyFar&&(this.shadow(this.farRT,432,10,250,610,ti.uShFarM.value,l=>l.userData.static),this.dirtyFar=!1),this.shadow(this.nearRT,e.x,e.y,e.z,44,ti.uShNearM.value,()=>!0),this.reflect(t),s.setRenderTarget(this.main),s.clear(),s.render(this.scene,t);let o=this.u;o.uCam.value.setFromMatrixPosition(t.matrixWorld),o.uIP.value.copy(t.projectionMatrixInverse),o.uCW.value.copy(t.matrixWorld),o.uNF.value.set(t.near,t.far),o.tDepth.value=this.main.depthTexture,this.mAtmo.uniforms.uRes.value.set(this.hw,this.hh),this.pass(this.mAtmo,this.atA),this.mBlur.uniforms.t.value=this.atA.texture,this.mBlur.uniforms.uPx.value.set(1/this.hw,1/this.hh),this.pass(this.mBlur,this.atB);let a=this.mPre.uniforms;a.tS.value=this.main.texture,a.tA.value=this.atB.texture,a.uHalf.value.set(1/this.hw,1/this.hh),a.uPx.value.set(1/this.W,1/this.H),this.pass(this.mPre,this.bl[0]);for(let l=1;l<r.bloom;l++)this.mDown.uniforms.t.value=this.bl[l-1].texture,this.mDown.uniforms.uPx.value.set(1/this.bl[l-1].width,1/this.bl[l-1].height),this.pass(this.mDown,this.bl[l]);for(let l=r.bloom-1;l>0;l--)this.mUp.uniforms.t.value=this.bl[l].texture,this.mUp.uniforms.k.value=.72,this.mUp.uniforms.uPx.value.set(1/this.bl[l].width,1/this.bl[l].height),this.pass(this.mUp,this.bl[l-1]);let c=this.mFinal.uniforms;c.tS.value=this.main.texture,c.tA.value=this.atB.texture,c.tB.value=this.bl[0].texture,c.uHalf.value.set(1/this.hw,1/this.hh),c.uSpd.value=n.speed,c.uRush.value=n.rush||0,c.uNear.value=n.near||0,c.uFade.value=n.fade,c.uGr.value=Math.min(1,720/this.H),c.uDrops.value=this.lens.d.length?1:0,c.uMist.value.set(this.lens.mist,this.lens.seed,this.lens.m.uniforms.uAsp.value),this.lens.d.length&&(this.lens.render(s),c.tW.value=this.lens.rt.texture),this.pass(this.mFinal,null)}};var nc=class{constructor(){this.on=!0}start(){var m,R,M;if(this.c){(R=(m=this.c).resume)==null||R.call(m);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.sampleRate,s=this.out=e.createGain(),r=e.createDynamicsCompressor();s.gain.value=0,s.connect(r),r.connect(e.destination);let o=16,a=Math.round(n/50),c=e.createBuffer(1,a*o,n),l=c.getChannelData(0);for(let _=0;_<o;_++){let S=.85+Math.random()*.3;for(let b=0;b<a;b++){let P=b/n,F=Math.exp(-P*210)*Math.sin(2*Math.PI*118*P*(1+.5*Math.exp(-P*90)))*1.1+Math.exp(-P*420)*(Math.random()*2-1)*.55+Math.exp(-((P-.01)**2)*9e4)*-.35+.1*Math.sin(2*Math.PI*25*P);l[_*a+b]+=F*S*.8}}let u=this.eng=e.createBufferSource();u.buffer=c,u.loop=!0;let f=e.createWaveShaper(),d=new Float32Array(257);for(let _=0;_<257;_++)d[_]=Math.tanh((_/128-1)*2.6);f.curve=d,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.Q.value=1.2;let h=e.createBiquadFilter();h.type="peaking",h.frequency.value=240,h.gain.value=7,h.Q.value=1,this.eg=e.createGain(),u.connect(f),f.connect(h),h.connect(this.lp),this.lp.connect(this.eg),this.eg.connect(s),u.start();let p=e.createBuffer(1,n*2,n),y=p.getChannelData(0);for(let _=0;_<y.length;_++)y[_]=Math.random()*2-1;this.nb=p;let g=(_,S,b)=>{let P=e.createBufferSource();P.buffer=p,P.loop=!0;let F=e.createBiquadFilter();F.type=_,F.frequency.value=S,F.Q.value=b;let v=e.createGain();return v.gain.value=0,P.connect(F),F.connect(v),v.connect(s),P.start(),{fl:F,g:v}};this.sq=g("bandpass",1150,7),this.sq2=g("bandpass",760,2.2),this.wind=g("lowpass",500,.4),this.road=g("highpass",3200,.3),(M=e.resume)==null||M.call(e)}set(t,e){this.c&&t.setTargetAtTime(e,this.c.currentTime,.035)}update(t,e,n){if(!this.c)return;this.set(this.out.gain,this.on&&e?.85:0);let s=this.v4?1:0,r=s?t.rpm*.66:t.rpm;this.eng.playbackRate.setTargetAtTime((s?t.rpm/6e3*1.75:r/6e3)*(t.shiftT?.93:1),this.c.currentTime,.02),this.set(this.lp.frequency,420+2600*t.throttle*(r/9e3)+r*.09+s*900),this.set(this.eg.gain,.2+.26*t.throttle+.05*r/9e3);let o=Math.max(t.slide,(t.skid||0)*.85)*Math.min(1,t.speed/14);this.set(this.sq.g.gain,o*.16*(1-n*.45)),this.set(this.sq.fl.frequency,900+420*Math.abs(t.beta)+t.speed*9),this.set(this.sq2.g.gain,o*.26);let a=Math.min(1,t.speed/45);this.set(this.wind.g.gain,a*a*.34),this.set(this.wind.fl.frequency,260+1100*a),this.set(this.road.g.gain,n*Math.min(1,t.speed/18)*.045*(t.grounded?1:.1))}hit(t,e=220){if(!this.c||!this.on)return;let n=this.c,s=n.createBufferSource(),r=n.createGain(),o=n.createBiquadFilter();s.buffer=this.nb,o.type="lowpass",o.frequency.value=e,r.gain.setValueAtTime(Math.min(1.4,t),n.currentTime),r.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),s.connect(o),o.connect(r),r.connect(this.out),s.start(0,Math.random()),s.stop(n.currentTime+.4)}chime(t=0){if(!this.c||!this.on)return;let e=this.c;[0,4,7].forEach((n,s)=>{let r=e.createOscillator(),o=e.createGain();r.type="triangle",r.frequency.value=440*2**((n+t)/12),o.gain.setValueAtTime(0,e.currentTime+s*.07),o.gain.linearRampToValueAtTime(.09,e.currentTime+s*.07+.01),o.gain.exponentialRampToValueAtTime(.001,e.currentTime+s*.07+.5),r.connect(o),o.connect(this.out),r.start(e.currentTime+s*.07),r.stop(e.currentTime+s*.07+.55)})}};var ic=class{constructor(t,e){this.on=t;let n=window.OsloApp;if(this.app=n&&n.vibrate?n:null,this.vib="vibrate"in navigator,!this.app&&!this.vib&&e&&/iP(hone|od)|Mac/.test(navigator.platform||navigator.userAgent)){let s=this.lab=document.createElement("label"),r=document.createElement("input");r.type="checkbox",r.setAttribute("switch",""),r.tabIndex=-1,s.style.cssText="position:absolute;left:-99px;top:0;opacity:0;pointer-events:none",s.setAttribute("aria-hidden","true"),s.append(r),document.body.append(s)}this.ok=!!this.app||e&&this.vib||!!this.lab,this.busy=0,this.t=0,this.next=0,this.n=0}raw(t,e){if(!(!this.on||!this.ok)){this.n++;try{this.app?this.app.vibrate(Math.round(t),Math.max(1,Math.min(255,Math.round(e*255)))):this.lab?this.lab.click():navigator.vibrate(Math.max(5,Math.round(t*(.3+.7*e))))}catch{}}}hit(t,e){this.t<this.busy&&e<this.pow||(this.pow=e,this.busy=this.t+t/1e3+.03,this.raw(t,e))}update(t,e){this.t+=t,!(this.t<this.busy||this.t<this.next||e<.06)&&(this.next=this.t+(this.lab?.13:.075),this.raw(48,Math.min(1,e)))}};var Re=i=>document.getElementById(i),yn=ti,rn=(i,t,e)=>Math.min(e,Math.max(t,i)),Di={get(i,t){try{return JSON.parse(localStorage.getItem("oslodrift."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("oslodrift."+i,JSON.stringify(t))}catch{}}},wx=()=>new Promise(i=>setTimeout(i,0)),Vs=async(i,t)=>{Re("bar").style.transform=`scaleX(${i})`,Re("loadtxt").textContent=t,await wx()},sc={dusk:{label:"Zmierzch",sun:[-.62,.235,.75],col:[12,6,2.5],zen:[.11,.24,.52],hor:[.52,.46,.53],glow:[1.9,.74,.22],gnd:[.05,.052,.064],rim:[2.3,1.3,.72],lamp:.8,lit:.42,fog:[.0048,15,32e-5,1],exp:1.08,cloud:[.4,.85,1,0],stars:0,wet:.32,head:11},night:{label:"Noc",sun:[-.5,.62,.6],col:[.34,.48,.8],zen:[.006,.012,.03],hor:[.045,.05,.075],glow:[.05,.06,.085],gnd:[.012,.012,.016],rim:[.55,.78,1.3],lamp:1.25,lit:.5,fog:[.0075,12,3e-4,1],exp:1.5,cloud:[.46,.7,2,0],stars:1.6,wet:.4,head:16},dawn:{label:"Mg\u0142a",sun:[.74,.2,.62],col:[9,6,3.9],zen:[.24,.33,.44],hor:[.62,.56,.53],glow:[1.5,.85,.42],gnd:[.08,.076,.072],rim:[1,.85,.7],lamp:.55,lit:.25,fog:[.0125,15,7e-4,1.25],exp:1.2,cloud:[.36,.7,.8,0],stars:0,wet:.3,head:8}},Uo=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,Ih=Re("stage"),is=0,Do=i=>{let t=i.clientX,e=i.clientY,n=innerWidth,s=innerHeight;return is===90?[e,n-t]:is===180?[n-t,s-e]:is===270?[s-e,t]:[t,e]},$f=90,jf=!1,Sx=()=>{var i;return((typeof window.orientation=="number"?window.orientation:((i=screen.orientation)==null?void 0:i.angle)||0)+360)%360};function Qf(){let i=innerWidth,t=innerHeight;if(!i||!t)return null;let e=t>i,n=Sx();Uo&&!e&&n%180&&(!jf||document.body.className!=="play")&&($f=n,jf=!0),is=Uo?n%180!==0==!e?($f-n+360)%360:e?90:0:0;let s=is%180!==0,r=s?t:i,o=s?i:t,a=document.documentElement.classList;Ih.style.cssText=is?`width:${r}px;height:${o}px;transform:translate(${is===270?0:i}px,${is===90?0:t}px) rotate(${is}deg)`:"";for(let c of[90,180,270])a.toggle("rot"+c,is===c);return a.toggle("port",r<o),a.toggle("low",o<440),a.toggle("touch",Uo),[r,o]}Qf();async function Ex(){var ne,le,ue,se,Te;await Vs(.05,"Uruchamiam silnik");try{await Promise.race([document.fonts.load('800 40px "Familjen Grotesk"'),new Promise(J=>setTimeout(J,1500))])}catch{}let i=Re("gl"),t;try{t=new Ta({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{return No("Ta gra potrzebuje WebGL 2. Otw\xF3rz j\u0105 w aktualnej przegl\u0105darce Chrome, Safari lub Firefox.")}let e=t.getContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return No("Ta karta graficzna nie obs\u0142uguje renderowania HDR, kt\xF3rego gra wymaga.");e.getExtension("OES_texture_float_linear"),t.outputColorSpace=yi,t.toneMapping=Ki,t.info.autoReset=!1,i.addEventListener("webglcontextlost",J=>{J.preventDefault(),No("Przegl\u0105darka zwolni\u0142a pami\u0119\u0107 grafiki. Od\u015Bwie\u017C stron\u0119, \u017Ceby jecha\u0107 dalej.")});let n=matchMedia("(pointer:coarse)").matches,s=new ji,r=new Vn(60,1,.25,5200),o=new ec(t,s);await Vs(.15,"Licz\u0119 tekstury: asfalt, ceg\u0142a, bruk");let a=lf(t,n?512:1024);await Vs(.35,"Stawiam kwarta\u0142y i Operahuset");let c=gf(),l=c.world;yn.uCity.value=c.map,yn.uCityR.value.copy(c.mapRect);{let{o:J,u:pt}=c.opera;yn.uOpera.value.set(J[0],J[1],pt[0],pt[1])}await Vs(.55,"Gasz\u0119 i zapalam latarnie");let u=xf(a),f=_h(a),d=(J,pt,At={})=>{let It=new je(J,pt);return Object.assign(It.userData,At),s.add(It),It.matrixAutoUpdate=!1,It},h=[];for(let J of c.chunks.values())d(J.geo(),u,{static:1}),J.detail&&h.push(d(J.detail.geo(),u,{noRefl:1}));d(c.posts.geo(),u,{}),d(c.surf.geo(),f,{noRefl:1,noShadow:1});{let J=_h(a);J.polygonOffsetFactor=-1,J.polygonOffsetUnits=-2,d(c.marks.geo(),J,{noRefl:1,noShadow:1}).renderOrder=1}d(c.signs.geo(),Ef(uf()),{noShadow:1});{let J=new ms(new Is(.26,10,6).scale(1,.32,1),Tf(),c.bulbs.length),pt=new Cn;c.bulbs.forEach((At,It)=>{pt.position.set(At[0],At[1],At[2]),pt.updateMatrix(),J.setMatrixAt(It,pt.matrix)}),J.computeBoundingSphere(),J.userData.noShadow=1,s.add(J)}T(),N(),I();{let J=d(new Is(1,32,20),wf(),{noShadow:1});J.frustumCulled=!1,J.renderOrder=-1}await Vs(.68,"Skr\u0119cam Svartpilena 401");let p=Ao(),y=Ao();y.side=Gn,y.uniforms.uKick.value=.35,p.uniforms.uKick.value=.18;let g=Ao({RIDER:1});g.side=Gn;let m=(J,pt)=>{let At=Ao({RIDER:1,SKIN:1});At.uniforms.uFit.value=pt;let It=Xf(y,g,{mat:At,uB:At.uniforms.uB,depth:Xa({SKIN:1},At.uniforms.uB)},J);return It.root.visible=!1,s.add(It.root),It},R=[{name:"Husqvarna Svartpilen 401",top:182,spec:Wa,v4:0,bike:m("svart",0)}];await Vs(.78,"Skr\u0119cam Panigale V4"),R.push({name:"Ducati Panigale V4",top:280,spec:cf,v4:1,bike:m("pani",1)});let M=0,_=R[0].bike,S=Jf(c,p,s,16),b=new Va(l),P=new Ga,F=new nc,v=k();F.on=Di.get("sound",!0);function x(J){M=(J+R.length)%R.length;let pt=R[M];R.forEach(At=>At.bike.root.visible=At===pt),_=pt.bike,b.S=pt.spec,b.gear=0,F.v4=pt.v4,Di.set("ride",M),Re("who").textContent=pt.name,Re("vmax").textContent=pt.top+" km/h"}x(Di.get("ride",0)|0),Re("prev").onclick=()=>x(M-1),Re("next").onclick=()=>x(M+1);{let J=null,pt=Re("menu");pt.addEventListener("pointerdown",At=>{J=Dt||At.target.closest("button")?null:Do(At)[0]}),pt.addEventListener("pointerup",At=>{if(J===null)return;let It=Do(At)[0]-J;J=null,Math.abs(It)>40&&x(M+(It<0?1:-1))})}function T(){let J=new $e({position:3,normal:3,uv:2,aR:1}),pt=5,At=()=>(pt=pt*16807%2147483647)/2147483647;for(let he=0;he<74;he++){let ve=At()*6.283,Ce=At()*2-1,Ht=Math.cbrt(At())*.95,Vt=Math.sqrt(1-Ce*Ce),Yt=new j(Math.cos(ve)*Vt,Ce,Math.sin(ve)*Vt),He=new j(Yt.x*Ht*1.75,4.7+Yt.y*Ht*2.15,Yt.z*Ht*1.75),be=.75+At()*.45,Ye=new j(At()-.5,At()-.5,At()-.5).normalize(),Ln=new j().crossVectors(Ye,new j(At()-.5,At()+.2,At()-.5)).normalize(),fi=Yt.clone().multiplyScalar(.85).add(new j(0,.3,0)).normalize(),si=(Ri,fr)=>{let jr=He.clone().addScaledVector(Ye,Ri*be).addScaledVector(Ln,fr*be);return{position:[jr.x,jr.y,jr.z],normal:[fi.x,fi.y,fi.z],uv:[Ri*.5+.5,fr*.5+.5],aR:.35+.65*Ht}},un=J.v(si(-1,-1));J.v(si(1,-1)),J.v(si(1,1)),J.v(si(-1,1)),J.quad(un,un+1,un+2,un+3)}let It=So(),Lt={col:[.1,.085,.07],par:[0,.95,0,0]};bn(It,0,0,0,3.4,.17,.1,7,Lt);for(let he=0;he<5;he++){let ve=he*1.26,Ce=It.n;bn(It,0,0,0,2.2,.06,.03,5,Lt);for(let Ht=Ce;Ht<It.n;Ht++){let Vt=It.d.position,Yt=Vt[Ht*3+1];Vt[Ht*3]+=Math.cos(ve)*Yt*.42,Vt[Ht*3+2]+=Math.sin(ve)*Yt*.42,Vt[Ht*3+1]=Yt*.9+2.9}}let te=hf(),Wt=Mf(te),oe=bf(te),xe=J.geo(),pe=It.geo(),Ne=new Map,re=new Cn;c.trees.forEach(he=>{let ve=(he[0]/170|0)+","+(he[1]/170|0);Ne.has(ve)||Ne.set(ve,[]),Ne.get(ve).push(he)});for(let he of Ne.values())for(let[ve,Ce]of[[pe,u],[xe,Wt]]){let Ht=new ms(ve,Ce,he.length);he.forEach((Vt,Yt)=>{re.position.set(Vt[0],.1,Vt[1]),re.rotation.y=Vt[0]*7,re.scale.set(Vt[2],Vt[2]*(1+.16*Math.sin(Vt[1])),Vt[2]),re.updateMatrix(),Ht.setMatrixAt(Yt,re.matrix)}),Ht.computeBoundingSphere(),Ce===Wt&&(Ht.userData.depthMat=oe),s.add(Ht)}}function N(){let J=new $e({position:3,aD:1}),pt=c.coast,At=[-1,5,14,34,80,400,3800];for(let Lt=0;Lt<pt.length-1;Lt++)for(let te=0;te<At.length-1;te++){let Wt=(xe,pe)=>{let[Ne,re]=pt[xe],he=[re[0]-Ne[0],re[1]-Ne[1]],ve=Math.hypot(...he),Ce=rn((pe-80)/400,0,1),Ht=he[0]/ve*(1-Ce)+(xe/(pt.length-1)-.5)*1.8*Ce,Vt=he[1]/ve*(1-Ce)+Ce;return{position:[re[0]+Ht*pe,xh,re[1]+Vt*pe],aD:Math.max(0,pe)}},oe=J.v(Wt(Lt,At[te]));J.v(Wt(Lt+1,At[te])),J.v(Wt(Lt+1,At[te+1])),J.v(Wt(Lt,At[te+1])),J.quad(oe,oe+3,oe+2,oe+1)}let It=d(J.geo(),_f(),{noRefl:1,noShadow:1});It.renderOrder=2}function I(){let J=new $e({position:3,normal:3,aCol:3}),pt=432,At=245,It=96,Lt=22,te=(Ht,Vt)=>Math.sin(Ht*.0021+1.3)*Math.cos(Vt*.0017)+.5*Math.sin(Ht*.0052+Vt*.0041)+.25*Math.sin(Ht*.013-Vt*.011)+.1*Math.sin(Ht*.04+Vt*.037),Wt=[],oe=(Ht,Vt)=>{let Yt=Ht/It*Math.PI*2,He=Vt/Lt,be=1+6*He**1.7,Ye=pt+Math.cos(Yt)*575*be,Ln=At+Math.sin(Yt)*385*be,fi=Math.sin(Yt),si=rn((fi-.12)/.3,0,1),un=rn((be-1.05)/2.6,0,1),Ri=(18+330*un**1.25)*(.62+.38*te(Ye,Ln))*rn((be-1)*9,0,1)-1.5*rn(1.2-be,0,1),fr=-30+75*rn(te(Ye*1.7+300,Ln*1.7)-.25,0,1)*rn(be-2.2,0,1)+120*rn(be-4.6,0,1);return[Ye,Ri*(1-si)+fr*si,Ln]};for(let Ht=0;Ht<=Lt;Ht++)for(let Vt=0;Vt<=It;Vt++){let Yt=oe(Vt,Ht),He=oe(Vt+.5,Ht),be=oe(Vt,Ht+.5),Ye=new j(be[0]-Yt[0],be[1]-Yt[1],be[2]-Yt[2]).cross(new j(He[0]-Yt[0],He[1]-Yt[1],He[2]-Yt[2])).normalize();Ye.y<0&&Ye.negate(),J.v({position:Yt,normal:[Ye.x,Ye.y,Ye.z],aCol:Yt[1]<60?[.07,.08,.045]:[.03,.052,.034]})}for(let Ht=0;Ht<Lt;Ht++)for(let Vt=0;Vt<It;Vt++){let Yt=Ht*(It+1)+Vt;J.quad(Yt,Yt+1,Yt+It+2,Yt+It+1)}let xe=-760,pe=-1e3,Ne=215,re=[.55,.56,.57],he=[];for(let Ht=0;Ht<=14;Ht++){let Vt=Ht/14;he.push([xe+Vt*170,Ne+118*(1-Vt)**1.9+12,pe+Vt*60])}let ve=(Ht,Vt,Yt)=>{let He=new j(Vt[0]-Ht[0],Vt[1]-Ht[1],Vt[2]-Ht[2]).cross(new j(Yt[0]-Ht[0],Yt[1]-Ht[1],Yt[2]-Ht[2])).normalize(),be=J.n;for(let Ye of[Ht,Vt,Yt])J.v({position:Ye,normal:[He.x,He.y,He.z],aCol:re});J.tri(be,be+1,be+2),J.tri(be,be+2,be+1)};for(let Ht=0;Ht<14;Ht++)for(let[Vt,Yt,He,be]of[[0,0,-7,7],[0,-9-5*(1-Ht/14),7,7],[0,-9-5*(1-Ht/14),-7,-7]]){let Ye=he[Ht],Ln=he[Ht+1],fi=[Ye[0]-He*.35,Ye[1]+Vt,Ye[2]+He],si=[Ye[0]-be*.35,Ye[1]+Yt,Ye[2]+be],un=[Ln[0]-be*.35,Ln[1]+Yt,Ln[2]+be],Ri=[Ln[0]-He*.35,Ln[1]+Vt,Ln[2]+He];ve(fi,si,un),ve(fi,un,Ri)}for(let Ht of[-1,1])ve([xe+6,Ne+118,pe-6*Ht],[xe+22,Ne-40,pe-6*Ht],[xe+6,Ne-40,pe-6*Ht]);let Ce=d(J.geo(),Sf(),{noShadow:1,noRefl:1});Ce.material.side=Gn,Ce.frustumCulled=!1}function k(){let pt=new Wr;pt.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),pt.setIndex([0,1,2,0,2,3]);let At=new Qi(new Float32Array(380*4),4),It=new Qi(new Float32Array(380*4),4);pt.setAttribute("iP",At),pt.setAttribute("iQ",It),pt.instanceCount=380;let Lt=new je(pt,Rf());Lt.frustumCulled=!1,Lt.renderOrder=5,Object.assign(Lt.userData,{noShadow:1,noRefl:1}),s.add(Lt);let te=Array.from({length:380},()=>({l:0})),Wt=0,oe=520,xe=new Dn,pe=new Float32Array(oe*12),Ne=new Float32Array(oe*4),re=new Float32Array(oe*4),he=[];for(let Vt=0;Vt<oe;Vt++)he.push(Vt*4,Vt*4+1,Vt*4+2,Vt*4,Vt*4+2,Vt*4+3),re.set([-1,1,1,-1],Vt*4);xe.setIndex(he),xe.setAttribute("position",new Wn(pe,3)),xe.setAttribute("aA",new Wn(Ne,1)),xe.setAttribute("aS",new Wn(re,1));let ve=new je(xe,Af());ve.frustumCulled=!1,ve.renderOrder=1.5,Object.assign(ve.userData,{noShadow:1,noRefl:1}),s.add(ve);let Ce=0,Ht=null;return{puff(Vt,Yt,He,be,Ye,Ln,fi,si,un,Ri,fr=0){let jr=te[Wt++%380];Object.assign(jr,{x:Vt,y:Yt,z:He,vx:be,vy:Ye,vz:Ln,s:fi,gr:si,a:un,fall:fr,l:Ri,L:Ri,rot:Math.random()*6,rv:Math.random()-.5,k:Math.random()})},skid(Vt,Yt,He,be,Ye){if(Ye<.04){Ht=null;return}let Ln=.058,fi=Math.cos(be),si=-Math.sin(be),un=[Vt-fi*Ln,Yt+.018,He-si*Ln,Vt+fi*Ln,Yt+.018,He+si*Ln,Ye];if(!Ht){Ht=un;return}if(Math.hypot(un[0]-Ht[0],un[2]-Ht[2])<.22)return;if(Math.hypot(un[0]-Ht[0],un[2]-Ht[2])>4){Ht=un;return}let Ri=Ce++%oe;pe.set([Ht[0],Ht[1],Ht[2],Ht[3],Ht[4],Ht[5],un[3],un[4],un[5],un[0],un[1],un[2]],Ri*12),Ne.set([Ht[6],Ht[6],Ye,Ye],Ri*4),Ht=un,xe.attributes.position.needsUpdate=xe.attributes.aA.needsUpdate=!0},update(Vt){te.forEach((Yt,He)=>{if(Yt.l>0){Yt.l-=Vt,Yt.vy-=Yt.fall*Vt,Yt.x+=Yt.vx*Vt,Yt.y+=Yt.vy*Vt,Yt.fall&&Yt.y<.02&&(Yt.l=Math.min(Yt.l,.04)),Yt.z+=Yt.vz*Vt;let be=Math.exp((Yt.fall?-.5:-1.7)*Vt);Yt.vx*=be,Yt.vy*=be,Yt.vz*=be,Yt.s+=Yt.gr*Vt,Yt.rot+=Yt.rv*Vt;let Ye=Math.max(0,Yt.l/Yt.L);At.setXYZW(He,Yt.x,Yt.y,Yt.z,Yt.s),It.setXYZW(He,Yt.a*Ye*Ye*Math.min(1,(1-Ye)*9+.15),Yt.rot,Yt.k,0)}else At.setXYZW(He,0,-50,0,0),It.setXYZW(He,0,0,0,0)}),At.needsUpdate=It.needsUpdate=!0}}}let q=Di.get("time","dusk");sc[q]||(q="dusk");function L(J){q=J;let pt=sc[J],At=(It,Lt)=>yn[It].value.setRGB(...Lt,yi);yn.uSunDir.value.set(...pt.sun).normalize(),At("uSunCol",pt.col),At("uZen",pt.zen),At("uHor",pt.hor),At("uGlow",pt.glow),At("uGnd",pt.gnd),At("uRim",pt.rim),yn.uLamp.value=pt.lamp,yn.uLit.value=pt.lit,yn.uStars.value=pt.stars,yn.uWet.value=pt.wet,yn.uCloud.value.set(...pt.cloud),yn.uHeadC.value.setRGB(1,.93,.82,yi).multiplyScalar(pt.head),o.u.uFog.value.set(...pt.fog),o.mFinal.uniforms.uExp.value=pt.exp,o.dirtyFar=!0,Di.set("time",J),document.querySelectorAll("#times button").forEach(It=>It.setAttribute("aria-pressed",It.dataset.t===J))}Re("times").innerHTML=Object.entries(sc).map(([J,pt])=>`<button data-t="${J}">${pt.label}</button>`).join(""),Re("times").onclick=J=>{let pt=J.target.dataset.t;pt&&L(pt)},L(q);let G=Di.get("tier","auto"),A=G==="auto"?n?1:2:rn(G|0,0,3),B=0,W=0,X=0,it=Re("quality"),ht=["Auto",...tc.map(J=>J.name[0].toUpperCase()+J.name.slice(1))],U=()=>it.textContent="Jako\u015B\u0107: "+ht[G==="auto"?0:G+1].toLowerCase();U(),it.onclick=()=>{G=G==="auto"?0:G>=3?"auto":G+1,G!=="auto"&&(A=G,o.setTier(A)),Di.set("tier",G),U()};let w=()=>{let J=Qf();if(!J)return;let[pt,At]=J;o.size(pt,At),r.aspect=pt/At,P.aspect=pt/At,P.fovBase=pt>At?50:64,r.updateProjectionMatrix()};o.tier=A,w(),addEventListener("resize",w);let z=()=>{w(),setTimeout(w,120),setTimeout(w,450)};addEventListener("orientationchange",z),(le=(ne=screen.orientation)==null?void 0:ne.addEventListener)==null||le.call(ne,"change",z),document.addEventListener("fullscreenchange",()=>setTimeout(w,60));let H={steer:0,gas:0,brake:0,lift:0},K=new Set,$={steer:0,gas:0,brake:0,lift:0},tt=(J,pt)=>{let At=Math.max(0,Math.abs(pt)-.34-.55*Math.abs(J))/.5;return Math.sign(pt)*Math.min(1,At)},mt=new Map,nt=Re("stick"),V=Re("knob"),E=Re("pad"),Y=44,Q=null,ft=0,wt=0,Nt=J=>{let[pt,At]=Do(J),It=nt.offsetWidth/2,Lt=nt.offsetLeft+It,te=nt.offsetTop+It;Q=J.pointerId,ft=pt,wt=At;let Wt=Math.hypot(pt-Lt,At-te)>It*1.05,oe=Ih.offsetHeight,xe=Wt?Math.max(It+6,pt)-Lt:0,pe=Wt?rn(At,It+6,oe-It-6)-te:0;nt.style.transform=`translate(${xe}px,${pe}px)`,nt.classList.add("on"),$.steer=0},Ft=J=>{let[pt,At]=Do(J),It=pt-ft,Lt=At-wt,te=Math.hypot(It,Lt);te>Y&&(It*=Y/te,Lt*=Y/te),V.style.transform=`translate(${It}px,${Lt}px) rotateY(${It*.35}deg) rotateX(${-Lt*.35}deg)`;let Wt=rn(te>Y?(pt-ft)/Y:It/Y,-1,1),oe=Math.max(0,(Math.abs(Wt)-.07)/.93);$.steer=Math.sign(Wt)*oe**1.5,$.lift=tt(It/Y,Lt/Y)},O=()=>{Q=null,$.steer=$.lift=0,V.style.transform=nt.style.transform="",nt.classList.remove("on")},C=J=>{let pt=null,At=1e9;for(let It of["gas","brake"]){let Lt=Re("b-"+It).getBoundingClientRect(),te=Math.hypot(J.clientX-Lt.left-Lt.width/2,J.clientY-Lt.top-Lt.height/2)-Lt.width/2;te<At&&(At=te,pt=It)}return At<60?pt:null},st=()=>{let J=new Set(mt.values());for(let pt of["gas","brake"])J.has(pt)&&!$[pt]&&Pt.hit(10,.3),$[pt]=J.has(pt)?1:0,Re("b-"+pt).classList.toggle("on",J.has(pt))};E.addEventListener("pointerdown",J=>{if(lt){J.preventDefault();try{E.setPointerCapture(J.pointerId)}catch{}Do(J)[0]<Ih.offsetWidth*.48?Q===null&&Nt(J):(mt.set(J.pointerId,C(J)),st())}}),E.addEventListener("pointermove",J=>{J.pointerId===Q?Ft(J):mt.has(J.pointerId)&&(mt.set(J.pointerId,C(J)),st())});let vt=J=>{J.pointerId===Q&&O(),mt.delete(J.pointerId)&&st()};E.addEventListener("pointerup",vt),E.addEventListener("pointercancel",vt),addEventListener("contextmenu",J=>J.preventDefault());for(let J of["touchstart","touchmove"])E.addEventListener(J,pt=>pt.preventDefault(),{passive:!1});addEventListener("gesturestart",J=>J.preventDefault());let Z=()=>{K.clear(),mt.clear(),st(),O()};addEventListener("keydown",J=>{let pt=J.key.toLowerCase();[" ","arrowup","arrowdown","arrowleft","arrowright"].includes(pt)&&lt&&J.preventDefault(),J.repeat||((pt==="escape"||pt==="p")&&(lt?ae():Dt&&_e()),pt==="r"&&lt&&Tt()),K.add(pt)}),addEventListener("keyup",J=>K.delete(J.key.toLowerCase())),addEventListener("blur",Z);let rt=()=>{var Wt,oe,xe,pe;let J=(...Ne)=>Ne.some(re=>K.has(re))?1:0,pt=0,At=J("arrowright","d")-J("arrowleft","a")+$.steer,It=Math.max(J("arrowup","w"),$.gas),Lt=Math.max(J("arrowdown","s"," "),$.brake),te=navigator.getGamepads?[...navigator.getGamepads()].find(Ne=>Ne&&Ne.connected):null;if(te){let Ne=te.axes[0]||0;Math.abs(Ne)>.12&&(At+=Ne),pt=tt(Ne,te.axes[1]||0),It=Math.max(It,((Wt=te.buttons[7])==null?void 0:Wt.value)||0,((oe=te.buttons[0])==null?void 0:oe.value)||0),Lt=Math.max(Lt,((xe=te.buttons[6])==null?void 0:xe.value)||0,((pe=te.buttons[1])==null?void 0:pe.value)||0)}H.steer=rn(At,-1,1),H.gas=It,H.brake=Lt,H.lift=rn(J("shift","q")+$.lift+pt,-1,1)},St=document.documentElement,_t=!window.OsloApp&&!!(St.requestFullscreen||St.webkitRequestFullscreen)&&document.fullscreenEnabled!==!1,Et=Di.get("fs",Uo),Rt=()=>Re("fs").textContent="Pe\u0142ny ekran: "+(Et?"tak":"nie");Re("fs").hidden=!_t,Rt();let Mt=async()=>{var J,pt;if(!(!_t||!Et)){try{document.fullscreenElement||document.webkitFullscreenElement||await(St.requestFullscreen?St.requestFullscreen({navigationUI:"hide"}):St.webkitRequestFullscreen()),await((pt=(J=screen.orientation)==null?void 0:J.lock)==null?void 0:pt.call(J,"landscape"))}catch{}setTimeout(w,80)}};Re("fs").onclick=async()=>{if(Et=!Et,Di.set("fs",Et),Rt(),Et)Mt();else try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}};let dt=0,lt=!1,Dt=!1,Ct=0,Zt=0,Ut=0,Qt=0,et=null,Bt="",bt=0,ut=()=>{let J=c.node(4,Ze),pt=c.node(5,Ze),At=Math.atan2(pt[0]-J[0],pt[1]-J[1]),It=Math.hypot(pt[0]-J[0],pt[1]-J[1]),Lt=-(pt[1]-J[1])/It,te=(pt[0]-J[0])/It;b.reset(J[0]+(pt[0]-J[0])*.3+Lt*3.4,J[1]+(pt[1]-J[1])*.3+te*3.4,At),P.reset()};ut();let Tt=()=>{if(!et)return ut();let J=1e9,pt=null;for(let At of c.edges)for(let It=.25;It<.8;It+=.25){let Lt=At.A[0]+(At.B[0]-At.A[0])*It,te=At.A[1]+(At.B[1]-At.A[1])*It,Wt=Math.hypot(Lt-et[0],te-et[1]);Wt<J&&(J=Wt,pt=[Lt,te,Math.atan2(At.t[0],At.t[1])])}Math.cos(pt[2]-et[2])<0&&(pt[2]+=Math.PI),b.reset(...pt),P.reset()};Re("snd").textContent="D\u017Awi\u0119k: "+(F.on?"tak":"nie"),Re("snd").onclick=()=>{F.on=!F.on,Di.set("sound",F.on),Re("snd").textContent="D\u017Awi\u0119k: "+(F.on?"tak":"nie")};let Pt=new ic(Di.get("hap",!0),Uo),Xt=Re("hap");Xt.hidden=!Pt.ok;let fe=()=>Xt.textContent="Wibracje: "+(Pt.on?"tak":"nie");fe(),Xt.onclick=()=>{Pt.on=!Pt.on,Di.set("hap",Pt.on),fe(),Pt.hit(40,.7)};function _e(){Mt(),Dt=lt=!0,document.body.className="play",F.start(),Qt=0,Re("go").textContent="Jed\u017A dalej"}function ae(){lt=!1,document.body.className="menu started",Z()}Re("road").onclick=()=>{Tt(),_e()},Re("swap").onclick=()=>{Dt=lt=!1,document.body.className="menu",Re("go").textContent="Jed\u017A",ut(),et=null},Re("go").onclick=_e,Re("pause").onclick=ae,document.addEventListener("visibilitychange",()=>{document.hidden&&lt&&ae()});let De=Re("map"),ie=De.getContext("2d"),Xe=2,Zn=document.createElement("canvas"),on=c.minX-20,an=-150;Zn.width=(c.maxX-on+20)*Xe,Zn.height=860*Xe;{let J=Zn.getContext("2d");J.scale(Xe,Xe),J.translate(-on,-an),J.fillStyle="#4b5661",J.fillRect(on,an,2e3,1e3),J.fillStyle="#16384a",J.beginPath(),c.coast.forEach((Wt,oe)=>J[oe?"lineTo":"moveTo"](Wt[1][0],Wt[1][1])),J.lineTo(3e3,2e3),J.lineTo(-1e3,2e3),J.fill();let pt=(Wt,oe)=>{J.fillStyle=oe,J.beginPath(),Wt.forEach((xe,pe)=>J[pe?"lineTo":"moveTo"](xe[0],xe[1])),J.closePath(),J.fill()};for(let Wt of c.cells)pt(c.slabs[c.cells.indexOf(Wt)].pts,Wt.k==="park"||Wt.k==="palace"?"#2f5a3b":"#1d242b");for(let Wt of c.polys)Wt.solid&&pt(Wt.pts,"#2b343d");let{o:At,u:It,v:Lt}=c.opera,te=(Wt,oe)=>[At[0]+It[0]*Wt+Lt[0]*oe,At[1]+It[1]*Wt+Lt[1]*oe];pt([te(-46,0),te(46,0),te(46,100),te(-46,100)],"#e9e6df")}let wn=()=>{let J=De.width,pt=J/260;ie.setTransform(1,0,0,1,0,0),ie.fillStyle="#1d242b",ie.fillRect(0,0,J,J),ie.translate(J/2,J*.6),ie.rotate(P.yaw+Math.PI),ie.scale(pt/Xe,pt/Xe),ie.drawImage(Zn,-(b.x-on)*Xe,-(b.z-an)*Xe),ie.setTransform(1,0,0,1,0,0),ie.fillStyle="#fff";for(let At of S.cars){let It=At.x-b.x,Lt=At.z-b.z,te=P.yaw+Math.PI,Wt=J/2+(It*Math.cos(te)-Lt*Math.sin(te))*pt,oe=J*.6+(It*Math.sin(te)+Lt*Math.cos(te))*pt;ie.globalAlpha=.7,ie.fillRect(Wt-2,oe-2,4,4)}ie.globalAlpha=1,ie.translate(J/2,J*.6),ie.rotate(-or(b.yaw-P.yaw)),ie.fillStyle="#e4ff1a",ie.beginPath(),ie.moveTo(0,-13),ie.lineTo(9,10),ie.lineTo(0,5),ie.lineTo(-9,10),ie.fill()},Be=new j,nn=new j,sn=new j,Ge=0,Sn=0,gn=0,En=0,ce=0,Ue=0,D=!0;function ct(J){if(lt){if(rt(),Zt>0&&(H.steer=H.gas=H.brake=H.lift=0),b.step(J,H),l.collide(b.x,b.z,.3,b.y)===null&&b.grounded&&!b.hop&&b.y>-.1&&(!et||Math.hypot(et[0]-b.x,et[1]-b.z)>6)&&(et=[b.x,b.z,b.yaw]),b.impact>2&&(P.shake=Math.min(1,b.impact/12),F.hit(b.impact/9,260+b.impact*40),Pt.hit(Math.min(160,30+b.impact*9),rn(b.impact/11,.3,1))),b.landed>2.5){let re=b.sit>.4?.5:1;if(P.shake=Math.min(.9,b.landed/12*re),F.hit(b.landed/12*(.4+.6*re),130),Pt.hit(45,rn(b.landed/9,.3,1)),re<1)for(let he=0;he<16;he++){let ve=Math.random()*6.28,Ce=.8+Math.random()*1.6;v.puff(b.x+Math.cos(ve)*.3,b.y+.1,b.z+Math.sin(ve)*.3,b.vx*.45+Math.cos(ve)*Ce,.3+Math.random()*.7,b.vz*.45+Math.sin(ve)*Ce,.2,1.3,.26,1.1)}}if(b.y<-.95&&Zt<=0&&!c.land(b.x,b.z)){Zt=1.25,F.hit(1.2,900),Pt.hit(260,1),o.lens.splash(1),o.lens.splash(1);for(let re=0;re<46;re++){let he=Math.random()*6.28,ve=1+Math.random()*4;v.puff(b.x,xh+.1,b.z,Math.cos(he)*ve+b.vx*.2,3+Math.random()*6,Math.sin(he)*ve+b.vz*.2,.3,1.3,.6,1.2)}}b.thump>1&&(Pt.hit(28,rn(b.thump/6,.3,.9)),F.hit(b.thump/10,220),P.shake=Math.max(P.shake,rn(b.thump/10,0,.5))),dt=H.gas>.5&&b.speed<.7?dt+J:0,dt>2.2&&Zt<=0&&(dt=0,Ct=1,Tt()),Zt>0?(Zt-=J,b.vx*=Math.exp(-3*J),b.vz*=Math.exp(-3*J),b.y=Math.max(-3.2,b.y),Ct=rn(1.4-Zt*1.6,0,1),Zt<=0&&Tt()):Ct=Math.max(0,Ct-J*2.2),b.cue!==bt&&(bt=b.cue,Pt.hit(35,.8),P.shake=Math.max(P.shake,.28))}S.update(J,b),_.update(b,J,Ut),(lt||!Dt)&&P.update(J,b,l),_.root.updateMatrixWorld(!0),_.contact.getWorldPosition(Be);let pt=yn.uWet.value,At=b.speed,It=b.grounded&&b.y<.08&&lt,Lt=Math.sin(b.yaw),te=Math.cos(b.yaw),Wt=It?yh(Be.x,Be.z):0,oe=It?yh(Be.x+Lt*1.36,Be.z+te*1.36):0,xe=b.grounded?Math.max(b.slide,b.skid*rn(At/7,0,1)):0;for(v.skid(Be.x,l.height(Be.x,Be.z,b.y),Be.z,b.yaw,xe>.15?xe*.75:0),Sn+=J*(xe*(46+34*b.brk)+(pt*.25+Wt)*rn((b.speed-7)/20,0,1)*24)*(b.grounded&&lt?1:0);Sn>1;){Sn--;let re=()=>Math.random()-.5,he=xe>.15;v.puff(Be.x+re()*.2,Be.y+.08,Be.z+re()*.2,b.vx*(he?.3:.5)+re()*1.4,.5+Math.random()*(he?1.1:1.6),b.vz*(he?.3:.5)+re()*1.4,he?.16:.1,he?1.15:.8,he?.3*xe+.06:.1,he?1.25:.6)}let pe=rn((At-2.5)/14,0,1),Ne=(re,he,ve,Ce)=>{for(gn+=J*ve*pe*190;gn>1;){gn--;let Ht=Math.random()<.5?-1:1,Vt=Math.random,Yt=(.6+Vt()*1.9)*(.5+pe),He=Ce*(1.2+Vt()*2.4)*pe,be=Vt()<.3;v.puff(re+te*Ht*.06,.05,he-Lt*Ht*.06,b.vx*.35+te*Ht*Yt-Lt*He,(1+Vt()*2.6)*(.45+pe),b.vz*.35-Lt*Ht*Yt-te*He,be?.13:.014+Vt()*.026,be?1.5:.03,be?.34:.8,be?.5:.5+Vt()*.35,be?4:9.8)}};if(oe>.1&&Ne(Be.x+Lt*1.36,Be.z+te*1.36,oe,0),Wt>.1&&Ne(Be.x,Be.z,Wt,1),lt){if(En=Math.max(0,En-J),Wt>.25&&pe>.08&&En<=0){sn.copy(Be).project(r);let ve=ce<.25;o.lens.splash(Wt*pe*(ve?1:.55),rn(sn.x*.5+.5,.1,.9)),En=ve?.06:.1+.16*(1-pe),ve&&(F.hit(.25+.5*pe,1900),Pt.hit(55,.45+.5*pe))}ce=Wt,b.shiftT&&!Ue&&Pt.hit(22,.42),Ue=b.shiftT;let re=b.foot>.8&&At<2;re&&!D&&At>.2&&Pt.hit(16,.35),D=re;let he=Math.abs(b.suspV);he>.55&&b.grounded&&b.landed<1&&Pt.hit(24,rn(he*.5,.25,.8)),Pt.update(J,Math.max(xe>.12?.16+.42*xe*rn(At/12,.4,1):0,b.donut*.6,b.burn>.3?.5:0,Wt*pe*.7))}o.lens.update(J,lt?At:0),v.update(J)}function xt(J){if(yn.uTime.value=Ut,yn.uBrake.value+=((lt&&H.brake?1:0)-yn.uBrake.value)*Math.min(1,J*18),Dt)r.position.set(...P.pos),r.up.set(0,1,0),r.lookAt(...P.look),r.rotateZ(-P.roll*-1),r.fov=P.fov;else{let te=Ut*.16+2.2+b.yaw,Wt=r.aspect<1,oe=Wt?4.8:4;r.position.set(b.x+Math.sin(te)*oe,b.y+1+.25*Math.sin(Ut*.3),b.z+Math.cos(te)*oe);let xe=0;r.up.set(0,1,0),r.lookAt(b.x-Math.cos(te)*xe,b.y+(Wt?.55:.62),b.z+Math.sin(te)*xe),r.fov=Wt?50:42}r.updateProjectionMatrix(),r.updateMatrixWorld(),_.headL.getWorldPosition(yn.uHeadP.value),yn.uHeadD.value.set(0,-.085,1).transformDirection(_.steerIn.matrixWorld),_.tailL.getWorldPosition(yn.uTailP.value),yn.uTailC.value.setRGB(1,.05,.03,yi).multiplyScalar(.25+yn.uBrake.value*.8);for(let te of h){let Wt=te.geometry.boundingSphere;te.visible=Wt.center.distanceTo(r.position)<Wt.radius+75}let pt=Dt?P.yaw:0,At=Dt?24:0;nn.set(b.x+Math.sin(pt)*At,b.y+2,b.z+Math.cos(pt)*At),t.info.reset();let It=Dt?rn((b.speed-27.8)/22.2,0,1):0,Lt=Dt?rn((b.speed-50)/27.8,0,1):0;o.render(r,nn,{speed:(It*(.55+.5*It)+.22*Lt)*(1-.5*b.slide),rush:It*(1+.45*Lt),near:P.dist*.956+.55,fade:Ct})}function yt(J){let pt=rn(b.rpm/(b.S.top*1.068),0,1);if(Re("rpm").style.strokeDasharray=`${(pt*100).toFixed(1)} 1000`,Re("dash").classList.toggle("lim",b.rpm>b.S.up),Ge+=J,Ge<.06)return;Ge=0,Re("kmh").textContent=Math.round(b.kmh),Re("gear").textContent=b.speed<.5&&!H.gas?"N":b.gear+1,wn();let At=c.street(b.x,b.z);At&&At!==Bt&&(Bt=At,Re("street").textContent=At)}function at(J){if(requestAnimationFrame(at),window.__manual)return;let pt=Qt?(J-Qt)/1e3:1/60;Qt=J;let At=Math.min(pt,.05);if(Ut+=At,!(Dt&&!lt&&(F.update(b,!1,0),document.hidden))&&((lt||!Dt)&&ct(At),F.update(b,lt,Math.max(yn.uWet.value*.3,ce)),xt(At),lt&&yt(At),G==="auto"&&pt<1&&(B+=pt,W++,X-=pt,B>1.6))){let It=B/W*1e3;B=W=0,X<0&&(Jt&&Math.abs(It-33.4)<1.6&&It>Jt*.93?(zt=A+1,o.setTier(++A),X=1e9,Jt=0):It>25&&A>0?(Jt=It,o.setTier(--A),X=4,zt=A):It<17.6&&A<Math.min(3,zt)&&(o.setTier(++A),X=5))}}let zt=n?2:3,Jt=0;X=3,await Vs(.88,"Kompiluj\u0119 shadery"),ct(1/60),xt(1/60),await Vs(1,"Gotowe");let qt=(ue=window.claude)==null?void 0:ue.hot;(se=qt==null?void 0:qt.snapshot)==null||se.call(qt,()=>({x:b.x,z:b.z,yaw:b.yaw,started:Dt})),(Te=qt==null?void 0:qt.ready)==null||Te.call(qt,J=>{J&&J.started&&(b.reset(J.x,J.z,J.yaw),P.reset(),Dt=!0,ae(),Re("go").textContent="Jed\u017A dalej")}),document.body.className="menu",requestAnimationFrame(at),window.__back=()=>lt?(ae(),!0):!1,window.__game={hap:Pt,get bike(){return _},choose:x,RIDES:R,phys:b,chase:P,inp:H,keys:K,C:c,G:yn,pipe:o,cam:r,traffic:S,renderer:t,TIMES:sc,setTime:L,play:_e,step(J,pt=1/60){for(let At=0;At<J;At++)Ut+=pt,ct(pt)},draw:()=>{xt(1/60),yt(1)},setTier:J=>{A=J,G=J,o.setTier(J)},get tier(){return A},setCam:(J,pt,At=45)=>{r.position.set(...J),r.up.set(0,1,0),r.lookAt(...pt),r.fov=At,r.updateProjectionMatrix(),r.updateMatrixWorld(),nn.set(...pt),t.info.reset(),o.render(r,nn,{speed:0,fade:0})},info:()=>({calls:t.info.render.calls,tris:t.info.render.triangles})}}function No(i){document.body.className="load",Re("loadtxt").textContent=i,Re("bar").parentElement.style.display="none"}addEventListener("error",i=>{document.body.className==="load"&&No("Gra nie wystartowa\u0142a: "+i.message)});Ex().catch(i=>{console.error(i),No("Gra nie wystartowa\u0142a: "+i.message)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
