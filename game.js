(()=>{var zf=0,yh=1,Of=2;var Su=1,kf=2,is=3,Ms=0,Wn=1,Fn=2,_s=0,vr=1,sa=2,_h=3,Mh=4,Kl=5,zs=100,Bf=101,Hf=102,Vf=103,Gf=104,Wf=200,$l=201,qf=202,Xf=203,Ic=204,io=205,Yf=206,Zf=207,Kf=208,$f=209,Jf=210,jf=211,Qf=212,td=213,ed=214,Lc=0,Dc=1,Uc=2,Mr=3,Nc=4,Fc=5,zc=6,Oc=7,wu=0,nd=1,id=2,Wi=0,sd=1,rd=2,od=3,ad=4,cd=5,ld=6,hd=7;var Eu=300,br=301,Sr=302,kc=303,Bc=304,Ra=306,bs=1e3,rs=1001,Hc=1002,fi=1003,ud=1004;var Ao=1005;var vn=1006,ja=1007;var hi=1008;var Di=1009,Tu=1010,Au=1011,so=1012,Jl=1013,qi=1014,Gi=1015,zi=1016,jl=1017,Ql=1018,wr=1020,Ru=35902,Cu=1021,Pu=1022,ui=1023,Iu=1024,Lu=1025,xr=1026,Er=1027,po=1028,th=1029,Du=1030,eh=1031;var nh=1033,Qo=33776,ta=33777,ea=33778,na=33779,Vc=35840,Gc=35841,Wc=35842,qc=35843,Xc=36196,Yc=37492,Zc=37496,Kc=37808,$c=37809,Jc=37810,jc=37811,Qc=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,cl=37821,ia=36492,ll=36494,hl=36495,Uu=36283,ul=36284,fl=36285,dl=36286;var ra=2300,pl=2301,Qa=2302,bh=2400,Sh=2401,wh=2402;var fd=3200,dd=3201;var pd=0,md=1,Vi="",ni="srgb",mi="srgb-linear",Ca="linear",Ye="srgb";var tr=7680;var Eh=519,gd=512,vd=513,xd=514,Pa=515,yd=516,_d=517,Md=518,bd=519,Th=35044,Nu=35048;var Ui="300 es",os=2e3,oa=2001,Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,ml=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Un(i,t,e){return Math.max(t,Math.min(e,i))}function Sd(i,t){return(i%t+t)%t}function ec(i,t,e){return(1-e)*i+e*t}function qr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],d=n[5],v=n[8],M=s[0],x=s[3],f=s[6],A=s[1],_=s[4],g=s[7],L=s[2],C=s[5],D=s[8];return r[0]=o*M+a*A+c*L,r[3]=o*x+a*_+c*C,r[6]=o*f+a*g+c*D,r[1]=l*M+h*A+p*L,r[4]=l*x+h*_+p*C,r[7]=l*f+h*g+p*D,r[2]=u*M+d*A+v*L,r[5]=u*x+d*_+v*C,r[8]=u*f+d*g+v*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,d=l*r-o*c,v=e*p+n*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=p*M,t[1]=(s*l-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nc.makeScale(t,e)),this}rotate(t){return this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new de;function Fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=aa("canvas");return i.style.display="block",i}var Ah={};function jr(i){i in Ah||(Ah[i]=!0,console.warn(i))}function Ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Td(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ad(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Pe={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ye&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ye&&(i.r=yr(i.r),i.g=yr(i.g),i.b=yr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?Ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rh=[.64,.33,.3,.6,.15,.06],Ch=[.2126,.7152,.0722],Ph=[.3127,.329],Ih=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pe.define({[mi]:{primaries:Rh,whitePoint:Ph,transfer:Ca,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:Ch,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:Rh,whitePoint:Ph,transfer:Ye,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:Ch,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}});var er,gl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{er===void 0&&(er=aa("canvas")),er.width=t.width,er.height=t.height;let n=er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ic(s[o].image)):r.push(ic(s[o]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cd=0,ii=class i extends Ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rs,s=rs,r=vn,o=hi,a=ui,c=Di,l=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Lr(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Eu;ii.DEFAULT_ANISOTROPY=1;var ke=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],v=c[9],M=c[2],x=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-M)<.01&&Math.abs(v-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+M)<.1&&Math.abs(v+x)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,g=(d+1)/2,L=(f+1)/2,C=(h+u)/4,D=(p+M)/4,k=(v+x)/4;return _>g&&_>L?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=D/n):g>L?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=C/s,r=k/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=D/r,s=k/r),this.set(n,s,r,e),this}let A=Math.sqrt((x-v)*(x-v)+(p-M)*(p-M)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(x-v)/A,this.y=(p-M)/A,this.z=(u-h)/A,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ii(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],d=r[o+1],v=r[o+2],M=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=v,t[e+3]=M;return}if(p!==M||c!==u||l!==d||h!==v){let x=1-a,f=c*u+l*d+h*v+p*M,A=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let L=Math.sqrt(_),C=Math.atan2(L,f*A);x=Math.sin(x*C)/L,a=Math.sin(a*C)/L}let g=a*A;if(c=c*x+u*g,l=l*x+d*g,h=h*x+v*g,p=p*x+M*g,x===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=L,l*=L,h*=L,p*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*p+c*d-l*u,t[e+1]=c*v+h*u+l*p-a*d,t[e+2]=l*v+h*d+a*u-c*p,t[e+3]=h*v-a*p-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),d=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*d*v,this._y=l*d*p-u*h*v,this._z=l*h*v+u*d*p,this._w=l*h*p-u*d*v;break;case"YXZ":this._x=u*h*p+l*d*v,this._y=l*d*p-u*h*v,this._z=l*h*v-u*d*p,this._w=l*h*p+u*d*v;break;case"ZXY":this._x=u*h*p-l*d*v,this._y=l*d*p+u*h*v,this._z=l*h*v+u*d*p,this._w=l*h*p-u*d*v;break;case"ZYX":this._x=u*h*p-l*d*v,this._y=l*d*p+u*h*v,this._z=l*h*v-u*d*p,this._w=l*h*p+u*d*v;break;case"YZX":this._x=u*h*p+l*d*v,this._y=l*d*p+u*h*v,this._z=l*h*v-u*d*p,this._w=l*h*p-u*d*v;break;case"XZY":this._x=u*h*p-l*d*v,this._y=l*d*p-u*h*v,this._z=l*h*v+u*d*p,this._w=l*h*p+u*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Un(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),p=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*p+this._w*u,this._x=n*p+this._x*u,this._y=s*p+this._y*u,this._z=r*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new Q,Dh=new Pn,cs=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),Co.subVectors(this.max,Xr),nr.subVectors(t.a,Xr),ir.subVectors(t.b,Xr),sr.subVectors(t.c,Xr),ps.subVectors(ir,nr),ms.subVectors(sr,ir),Ps.subVectors(nr,sr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ps.z,Ps.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ps.z,0,-Ps.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ps.y,Ps.x,0];return!rc(e,nr,ir,sr,Co)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,nr,ir,sr,Co))?!1:(Po.crossVectors(ps,ms),e=[Po.x,Po.y,Po.z],rc(e,nr,ir,sr,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ji=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ri=new Q,Ro=new cs,nr=new Q,ir=new Q,sr=new Q,ps=new Q,ms=new Q,Ps=new Q,Xr=new Q,Co=new Q,Po=new Q,Is=new Q;function rc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=t.dot(Is),l=e.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pd=new cs,Yr=new Q,oc=new Q,Bs=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(oc)),this.expandByPoint(Yr.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qi=new Q,ac=new Q,Io=new Q,gs=new Q,cc=new Q,Lo=new Q,lc=new Q,yl=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ac.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=gs.dot(this.direction),c=-gs.dot(Io),l=gs.lengthSq(),h=Math.abs(1-o*o),p,u,d,v;if(h>0)if(p=o*c-a,u=o*a-c,v=r*h,p>=0)if(u>=-v)if(u<=v){let M=1/h;p*=M,u*=M,d=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u<=-v?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l):u<=v?(p=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ac).addScaledVector(Io,u),d}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){cc.subVectors(e,t),Lo.subVectors(n,t),lc.crossVectors(cc,Lo);let o=this.direction.dot(lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,t);let c=a*this.direction.dot(Lo.crossVectors(gs,Lo));if(c<0)return null;let l=a*this.direction.dot(cc.cross(gs));if(l<0||c+l>o)return null;let h=-a*gs.dot(lc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,c,l,h,p,u,d,v,M,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,d,v,M,x)}set(t,e,n,s,r,o,a,c,l,h,p,u,d,v,M,x){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=v,f[11]=M,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*p,v=a*h,M=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=d+v*l,e[5]=u-M*l,e[9]=-a*c,e[2]=M-u*l,e[6]=v+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*p,v=l*h,M=l*p;e[0]=u+M*a,e[4]=v*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=M+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*p,v=l*h,M=l*p;e[0]=u-M*a,e[4]=-o*p,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*p,v=a*h,M=a*p;e[0]=c*h,e[4]=v*l-d,e[8]=u*l+M,e[1]=c*p,e[5]=M*l+u,e[9]=d*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,v=a*c,M=a*l;e[0]=c*h,e[4]=M-u*p,e[8]=v*p+d,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*p+v,e[10]=u-M*p}else if(t.order==="XZY"){let u=o*c,d=o*l,v=a*c,M=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+M,e[5]=o*h,e[9]=d*p-v,e[2]=v*p-d,e[6]=a*h,e[10]=M*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Id,t,Ld)}lookAt(t,e,n){let s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),vs.crossVectors(n,ci),vs.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),vs.crossVectors(n,ci)),vs.normalize(),Do.crossVectors(ci,vs),s[0]=vs.x,s[4]=Do.x,s[8]=ci.x,s[1]=vs.y,s[5]=Do.y,s[9]=ci.y,s[2]=vs.z,s[6]=Do.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],d=n[13],v=n[2],M=n[6],x=n[10],f=n[14],A=n[3],_=n[7],g=n[11],L=n[15],C=s[0],D=s[4],k=s[8],m=s[12],y=s[1],T=s[5],N=s[9],P=s[13],U=s[2],G=s[6],z=s[10],Y=s[14],R=s[3],X=s[7],q=s[11],$=s[15];return r[0]=o*C+a*y+c*U+l*R,r[4]=o*D+a*T+c*G+l*X,r[8]=o*k+a*N+c*z+l*q,r[12]=o*m+a*P+c*Y+l*$,r[1]=h*C+p*y+u*U+d*R,r[5]=h*D+p*T+u*G+d*X,r[9]=h*k+p*N+u*z+d*q,r[13]=h*m+p*P+u*Y+d*$,r[2]=v*C+M*y+x*U+f*R,r[6]=v*D+M*T+x*G+f*X,r[10]=v*k+M*N+x*z+f*q,r[14]=v*m+M*P+x*Y+f*$,r[3]=A*C+_*y+g*U+L*R,r[7]=A*D+_*T+g*G+L*X,r[11]=A*k+_*N+g*z+L*q,r[15]=A*m+_*P+g*Y+L*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],d=t[14],v=t[3],M=t[7],x=t[11],f=t[15];return v*(+r*c*p-s*l*p-r*a*u+n*l*u+s*a*d-n*c*d)+M*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+x*(+e*l*p-e*a*d-r*o*p+n*o*d+r*a*h-n*l*h)+f*(-s*a*h-e*c*p+e*a*u+s*o*p-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],d=t[11],v=t[12],M=t[13],x=t[14],f=t[15],A=p*x*l-M*u*l+M*c*d-a*x*d-p*c*f+a*u*f,_=v*u*l-h*x*l-v*c*d+o*x*d+h*c*f-o*u*f,g=h*M*l-v*p*l+v*a*d-o*M*d-h*a*f+o*p*f,L=v*p*c-h*M*c-v*a*u+o*M*u+h*a*x-o*p*x,C=e*A+n*_+s*g+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=A*D,t[1]=(M*u*r-p*x*r-M*s*d+n*x*d+p*s*f-n*u*f)*D,t[2]=(a*x*r-M*c*r+M*s*l-n*x*l-a*s*f+n*c*f)*D,t[3]=(p*c*r-a*u*r-p*s*l+n*u*l+a*s*d-n*c*d)*D,t[4]=_*D,t[5]=(h*x*r-v*u*r+v*s*d-e*x*d-h*s*f+e*u*f)*D,t[6]=(v*c*r-o*x*r-v*s*l+e*x*l+o*s*f-e*c*f)*D,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*D,t[8]=g*D,t[9]=(v*p*r-h*M*r-v*n*d+e*M*d+h*n*f-e*p*f)*D,t[10]=(o*M*r-v*a*r+v*n*l-e*M*l-o*n*f+e*a*f)*D,t[11]=(h*a*r-o*p*r-h*n*l+e*p*l+o*n*d-e*a*d)*D,t[12]=L*D,t[13]=(h*M*s-v*p*s+v*n*u-e*M*u-h*n*x+e*p*x)*D,t[14]=(v*a*s-o*M*s-v*n*c+e*M*c+o*n*x-e*a*x)*D,t[15]=(o*p*s-h*a*s+h*n*c-e*p*c-o*n*u+e*a*u)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,d=r*h,v=r*p,M=o*h,x=o*p,f=a*p,A=c*l,_=c*h,g=c*p,L=n.x,C=n.y,D=n.z;return s[0]=(1-(M+f))*L,s[1]=(d+g)*L,s[2]=(v-_)*L,s[3]=0,s[4]=(d-g)*C,s[5]=(1-(u+f))*C,s[6]=(x+A)*C,s[7]=0,s[8]=(v+_)*D,s[9]=(x-A)*D,s[10]=(1-(u+M))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ci.copy(this);let l=1/r,h=1/o,p=1/a;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=p,Ci.elements[9]*=p,Ci.elements[10]*=p,e.setFromRotationMatrix(Ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=os){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),d,v;if(a===os)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===oa)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=os){let c=this.elements,l=1/(e-t),h=1/(n-s),p=1/(o-r),u=(e+t)*l,d=(n+s)*h,v,M;if(a===os)v=(o+r)*p,M=-2*p;else if(a===oa)v=r*p,M=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=M,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new Q,Ci=new le,Id=new Q(0,0,0),Ld=new Q(1,1,1),vs=new Q,Do=new Q,ci=new Q,Uh=new le,Nh=new Pn,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Un(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dd=0,Fh=new Q,or=new Pn,ts=new le,Uo=new Q,Zr=new Q,Ud=new Q,Nd=new Pn,zh=new Q(1,0,0),Oh=new Q(0,1,0),kh=new Q(0,0,1),Bh={type:"added"},Fd={type:"removed"},ar={type:"childadded",child:null},hc={type:"childremoved",child:null},yn=class i extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new di,n=new Pn,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new de}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(zh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Zr,Uo,this.up):ts.lookAt(Uo,Zr,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),or.setFromRotationMatrix(ts),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),ar.child=t,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new Q(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new Q,es=new Q,uc=new Q,ns=new Q,cr=new Q,lr=new Q,Hh=new Q,fc=new Q,dc=new Q,pc=new Q,mc=new ke,gc=new ke,vc=new ke,Os=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),es.subVectors(n,e),uc.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(es),c=Pi.dot(uc),l=es.dot(es),h=es.dot(uc),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(l*c-a*h)*u,v=(o*h-a*c)*u;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ns.x),c.addScaledVector(o,ns.y),c.addScaledVector(a,ns.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return mc.setScalar(0),gc.setScalar(0),vc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mc,r.x),o.addScaledVector(gc,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),es.subVectors(t,e),Pi.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Pi.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),lr.subVectors(r,n),fc.subVectors(t,n);let c=cr.dot(fc),l=lr.dot(fc);if(c<=0&&l<=0)return e.copy(n);dc.subVectors(t,s);let h=cr.dot(dc),p=lr.dot(dc);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(cr,o);pc.subVectors(t,r);let d=cr.dot(pc),v=lr.dot(pc);if(v>=0&&d<=v)return e.copy(r);let M=d*l-c*v;if(M<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(lr,a);let x=h*v-d*p;if(x<=0&&p-h>=0&&d-v>=0)return Hh.subVectors(r,s),a=(p-h)/(p-h+(d-v)),e.copy(s).addScaledVector(Hh,a);let f=1/(x+M+u);return o=M*f,a=u*f,e.copy(n).addScaledVector(cr,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},No={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=Sd(t,1),e=Un(e,0,1),n=Un(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return Pe.toWorkingColorSpace(this,s),this}setStyle(t,e=ni){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){let n=zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return Pe.fromWorkingColorSpace(Gn.copy(this),t),Math.round(Un(Gn.r*255,0,255))*65536+Math.round(Un(Gn.g*255,0,255))*256+Math.round(Un(Gn.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.fromWorkingColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.fromWorkingColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=ni){Pe.fromWorkingColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(No);let n=ec(xs.h,No.h,e),s=ec(xs.s,No.s,e),r=ec(xs.l,No.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new ae;ae.NAMES=zu;var zd=0,Tr=class extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Lr(),this.name="",this.blending=vr,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=io,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(n.blending=this.blending),this.side!==Ms&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ua=class extends Tr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ss=Od();function Od(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function kd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Un(i,-65504,65504),ss.floatView[0]=i;let t=ss.uint32View[0],e=t>>23&511;return ss.baseTable[e]+((t&8388607)>>ss.shiftTable[e])}function Bd(i){let t=i>>10;return ss.uint32View[0]=ss.mantissaTable[ss.offsetTable[t]+(i&1023)]+ss.exponentTable[t],ss.floatView[0]}var Ou={toHalfFloat:kd,fromHalfFloat:Bd},gn=new Q,Fo=new It,zn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ei(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qr(e,this.array)),e}setX(t,e){return this.normalized&&(e=ei(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qr(e,this.array)),e}setY(t,e){return this.normalized&&(e=ei(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ei(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qr(e,this.array)),e}setW(t,e){return this.normalized&&(e=ei(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ei(e,this.array),n=ei(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ei(e,this.array),n=ei(n,this.array),s=ei(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ei(e,this.array),n=ei(n,this.array),s=ei(s,this.array),r=ei(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Th&&(t.usage=this.usage),t}};var fa=class extends zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends zn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hd=0,Ei=new le,yc=new yn,hr=new Q,li=new cs,Kr=new cs,Cn=new Q,En=class i extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?da:fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,n){return Ei.makeTranslation(t,e,n),this.applyMatrix4(Ei),this}scale(t,e,n){return Ei.makeScale(t,e,n),this.applyMatrix4(Ei),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(li.min,Kr.min),li.expandByPoint(Cn),Cn.addVectors(li.max,Kr.max),li.expandByPoint(Cn)):(li.expandByPoint(Kr.min),li.expandByPoint(Kr.max))}li.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Cn.fromBufferAttribute(a,l),c&&(hr.fromBufferAttribute(t,l),Cn.add(hr)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<n.count;k++)a[k]=new Q,c[k]=new Q;let l=new Q,h=new Q,p=new Q,u=new It,d=new It,v=new It,M=new Q,x=new Q;function f(k,m,y){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,m),p.fromBufferAttribute(n,y),u.fromBufferAttribute(r,k),d.fromBufferAttribute(r,m),v.fromBufferAttribute(r,y),h.sub(l),p.sub(l),d.sub(u),v.sub(u);let T=1/(d.x*v.y-v.x*d.y);isFinite(T)&&(M.copy(h).multiplyScalar(v.y).addScaledVector(p,-d.y).multiplyScalar(T),x.copy(p).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(T),a[k].add(M),a[m].add(M),a[y].add(M),c[k].add(x),c[m].add(x),c[y].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let k=0,m=A.length;k<m;++k){let y=A[k],T=y.start,N=y.count;for(let P=T,U=T+N;P<U;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new Q,g=new Q,L=new Q,C=new Q;function D(k){L.fromBufferAttribute(s,k),C.copy(L);let m=a[k];_.copy(m),_.sub(L.multiplyScalar(L.dot(m))).normalize(),g.crossVectors(C,m);let T=g.dot(c[k])<0?-1:1;o.setXYZW(k,_.x,_.y,_.z,T)}for(let k=0,m=A.length;k<m;++k){let y=A[k],T=y.start,N=y.count;for(let P=T,U=T+N;P<U;P+=3)D(t.getX(P+0)),D(t.getX(P+1)),D(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,c=new Q,l=new Q,h=new Q,p=new Q;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),M=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),d=0,v=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*h;for(let f=0;f<h;f++)u[v++]=l[d++]}return new zn(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vh=new le,Ls=new yl,zo=new Bs,Gh=new Q,Oo=new Q,ko=new Q,Bo=new Q,_c=new Q,Ho=new Q,Wh=new Q,Vo=new Q,Ge=class extends yn{constructor(t=new En,e=new ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(_c.fromBufferAttribute(p,t),o?Ho.addScaledVector(_c,h):Ho.addScaledVector(_c.sub(e),h))}e.add(Ho)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(zo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(zo,Gh)===null||Ls.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(Vh.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(Vh),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=u.length;v<M;v++){let x=u[v],f=o[x.materialIndex],A=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let g=A,L=_;g<L;g+=3){let C=a.getX(g),D=a.getX(g+1),k=a.getX(g+2);s=Go(this,f,t,n,l,h,p,C,D,k),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let x=v,f=M;x<f;x+=3){let A=a.getX(x),_=a.getX(x+1),g=a.getX(x+2);s=Go(this,o,t,n,l,h,p,A,_,g),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,M=u.length;v<M;v++){let x=u[v],f=o[x.materialIndex],A=Math.max(x.start,d.start),_=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let g=A,L=_;g<L;g+=3){let C=g,D=g+1,k=g+2;s=Go(this,f,t,n,l,h,p,C,D,k),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let x=v,f=M;x<f;x+=3){let A=x,_=x+1,g=x+2;s=Go(this,o,t,n,l,h,p,A,_,g),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Vd(i,t,e,n,s,r,o,a){let c;if(t.side===Wn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ms,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vo);return l<e.near||l>e.far?null:{distance:l,point:Vo.clone(),object:i}}function Go(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Oo),i.getVertexPosition(c,ko),i.getVertexPosition(l,Bo);let h=Vd(i,t,e,n,Oo,ko,Bo,Wh);if(h){let p=new Q;Os.getBarycoord(Wh,Oo,ko,Bo,p),s&&(h.uv=Os.getInterpolatedAttribute(s,a,c,l,p,new It)),r&&(h.uv1=Os.getInterpolatedAttribute(r,a,c,l,p,new It)),o&&(h.normal=Os.getInterpolatedAttribute(o,a,c,l,p,new Q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new Q,materialIndex:0};Os.getNormal(Oo,ko,Bo,u.normal),h.face=u,h.barycoord=p}return h}var pi=class i extends En{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,d=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(p,2));function v(M,x,f,A,_,g,L,C,D,k,m){let y=g/D,T=L/k,N=g/2,P=L/2,U=C/2,G=D+1,z=k+1,Y=0,R=0,X=new Q;for(let q=0;q<z;q++){let $=q*T-P;for(let S=0;S<G;S++){let B=S*y-N;X[M]=B*A,X[x]=$*_,X[f]=U,l.push(X.x,X.y,X.z),X[M]=0,X[x]=0,X[f]=C>0?1:-1,h.push(X.x,X.y,X.z),p.push(S/D),p.push(1-q/k),Y+=1}}for(let q=0;q<k;q++)for(let $=0;$<D;$++){let S=u+$+G*q,B=u+$+G*(q+1),E=u+($+1)+G*(q+1),F=u+($+1)+G*q;c.push(S,B,F),c.push(B,E,F),R+=6}a.addGroup(d,R,m),d+=R,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $n(i){let t={};for(let e=0;e<i.length;e++){let n=Ar(i[e]);for(let s in n)t[s]=n[s]}return t}function Gd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var Wd={clone:Ar,merge:$n},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Tr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=Gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xi=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=os}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new Q,qh=new It,Xh=new It,Nn=class extends Xi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,qh,Xh),e.subVectors(Xh,qh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,fr=1,_l=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(ur,fr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(ur,fr,t,e);r.layers=this.layers,this.add(r);let o=new Nn(ur,fr,t,e);o.layers=this.layers,this.add(o);let a=new Nn(ur,fr,t,e);a.layers=this.layers,this.add(a);let c=new Nn(ur,fr,t,e);c.layers=this.layers,this.add(c);let l=new Nn(ur,fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===os)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},pa=class extends ii{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:br,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ml=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:_s});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=vn),new _l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Mc=new Q,Yd=new Q,Zd=new de,Ii=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zd.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new Bs,Wo=new Q,ma=class{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=os){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],p=s[6],u=s[7],d=s[8],v=s[9],M=s[10],x=s[11],f=s[12],A=s[13],_=s[14],g=s[15];if(n[0].setComponents(c-r,u-l,x-d,g-f).normalize(),n[1].setComponents(c+r,u+l,x+d,g+f).normalize(),n[2].setComponents(c+o,u+h,x+v,g+A).normalize(),n[3].setComponents(c-o,u-h,x-v,g-A).normalize(),n[4].setComponents(c-a,u-p,x-M,g-_).normalize(),e===os)n[5].setComponents(c+a,u+p,x+M,g+_).normalize();else if(e===oa)n[5].setComponents(a,p,M,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){return Ds.center.set(0,0,0),Ds.radius=.7071067811865476,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<p.length;d++){let v=p[u],M=p[d];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,v=p.length;d<v;d++){let M=p[d];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ni=class i extends En{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,d=[],v=[],M=[],x=[];for(let f=0;f<h;f++){let A=f*u-o;for(let _=0;_<l;_++){let g=_*p-r;v.push(g,-A,0),M.push(0,0,1),x.push(_/a),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<a;A++){let _=A+l*f,g=A+l*(f+1),L=A+1+l*(f+1),C=A+1+l*f;d.push(_,g,C),d.push(g,L,C)}this.setIndex(d),this.setAttribute("position",new we(v,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yp=`#define PI 3.141592653589793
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
} // validated`,_p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,fm=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,ym=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,bm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,Am=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:$d,alphahash_pars_fragment:Jd,alphamap_fragment:jd,alphamap_pars_fragment:Qd,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:cp,iridescence_fragment:lp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:dp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:vp,color_vertex:xp,common:yp,cube_uv_reflection_fragment:_p,defaultnormal_vertex:Mp,displacementmap_pars_vertex:bp,displacementmap_vertex:Sp,emissivemap_fragment:wp,emissivemap_pars_fragment:Ep,colorspace_fragment:Tp,colorspace_pars_fragment:Ap,envmap_fragment:Rp,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Pp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Vp,envmap_vertex:Lp,fog_vertex:Dp,fog_pars_vertex:Up,fog_fragment:Np,fog_pars_fragment:Fp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Op,lights_lambert_fragment:kp,lights_lambert_pars_fragment:Bp,lights_pars_begin:Hp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Wp,lights_phong_fragment:qp,lights_phong_pars_fragment:Xp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Kp,lights_fragment_maps:$p,lights_fragment_end:Jp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:c0,morphcolor_vertex:l0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:f0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:v0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:b0,opaque_fragment:S0,packing:w0,premultiplied_alpha_fragment:E0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:z0,skinnormal_vertex:O0,specularmap_fragment:k0,specularmap_pars_fragment:B0,tonemapping_fragment:H0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:q0,uv_pars_vertex:X0,uv_vertex:Y0,worldpos_vertex:Z0,background_vert:K0,background_frag:$0,backgroundCube_vert:J0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:tm,depth_vert:em,depth_frag:nm,distanceRGBA_vert:im,distanceRGBA_frag:sm,equirect_vert:rm,equirect_frag:om,linedashed_vert:am,linedashed_frag:cm,meshbasic_vert:lm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:fm,meshmatcap_vert:dm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:vm,meshphong_frag:xm,meshphysical_vert:ym,meshphysical_frag:_m,meshtoon_vert:Mm,meshtoon_frag:bm,points_vert:Sm,points_frag:wm,shadow_vert:Em,shadow_frag:Tm,sprite_vert:Am,sprite_frag:Rm},qt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Hi={basic:{uniforms:$n([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:$n([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:$n([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:$n([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:$n([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:$n([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:$n([qt.points,qt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:$n([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:$n([qt.common,qt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:$n([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:$n([qt.sprite,qt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:$n([qt.common,qt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:$n([qt.lights,qt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Hi.physical={uniforms:$n([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var qo={r:0,b:0,g:0},Us=new di,Cm=new le;function Pm(i,t,e,n,s,r,o){let a=new ae(0),c=r===!0?0:1,l,h,p=null,u=0,d=null;function v(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?e:t).get(_)),_}function M(A){let _=!1,g=v(A);g===null?f(a,c):g&&g.isColor&&(f(g,1),_=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,_){let g=v(_);g&&(g.isCubeTexture||g.mapping===Ra)?(h===void 0&&(h=new Ge(new pi(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Ar(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Us.copy(_.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(Us)),h.material.toneMapped=Pe.getTransfer(g.colorSpace)!==Ye,(p!==g||u!==g.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,p=g,u=g.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ge(new Ni(2,2),new Tn({name:"BackgroundMaterial",uniforms:Ar(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(g.colorSpace)!==Ye,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(p!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function f(A,_){A.getRGB(qo,ku(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(A,_=1){a.set(A),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,f(a,c)},render:M,addToRenderList:x}}function Im(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,T,N,P,U){let G=!1,z=p(P,N,T);r!==z&&(r=z,l(r.object)),G=d(y,P,N,U),G&&v(y,P,N,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,g(y,T,N,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function p(y,T,N){let P=N.wireframe===!0,U=n[y.id];U===void 0&&(U={},n[y.id]=U);let G=U[T.id];G===void 0&&(G={},U[T.id]=G);let z=G[P];return z===void 0&&(z=u(c()),G[P]=z),z}function u(y){let T=[],N=[],P=[];for(let U=0;U<e;U++)T[U]=0,N[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:P,object:y,attributes:{},index:null}}function d(y,T,N,P){let U=r.attributes,G=T.attributes,z=0,Y=N.getAttributes();for(let R in Y)if(Y[R].location>=0){let q=U[R],$=G[R];if($===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),q===void 0||q.attribute!==$||$&&q.data!==$.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function v(y,T,N,P){let U={},G=T.attributes,z=0,Y=N.getAttributes();for(let R in Y)if(Y[R].location>=0){let q=G[R];q===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));let $={};$.attribute=q,q&&q.data&&($.data=q.data),U[R]=$,z++}r.attributes=U,r.attributesNum=z,r.index=P}function M(){let y=r.newAttributes;for(let T=0,N=y.length;T<N;T++)y[T]=0}function x(y){f(y,0)}function f(y,T){let N=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;N[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),U[y]!==T&&(i.vertexAttribDivisor(y,T),U[y]=T)}function A(){let y=r.newAttributes,T=r.enabledAttributes;for(let N=0,P=T.length;N<P;N++)T[N]!==y[N]&&(i.disableVertexAttribArray(N),T[N]=0)}function _(y,T,N,P,U,G,z){z===!0?i.vertexAttribIPointer(y,T,N,U,G):i.vertexAttribPointer(y,T,N,P,U,G)}function g(y,T,N,P){M();let U=P.attributes,G=N.getAttributes(),z=T.defaultAttributeValues;for(let Y in G){let R=G[Y];if(R.location>=0){let X=U[Y];if(X===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){let q=X.normalized,$=X.itemSize,S=t.get(X);if(S===void 0)continue;let B=S.buffer,E=S.type,F=S.bytesPerElement,H=E===i.INT||E===i.UNSIGNED_INT||X.gpuType===Jl;if(X.isInterleavedBufferAttribute){let V=X.data,ut=V.stride,nt=X.offset;if(V.isInstancedInterleavedBuffer){for(let it=0;it<R.locationSize;it++)f(R.location+it,V.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let it=0;it<R.locationSize;it++)x(R.location+it);i.bindBuffer(i.ARRAY_BUFFER,B);for(let it=0;it<R.locationSize;it++)_(R.location+it,$/R.locationSize,E,q,ut*F,(nt+$/R.locationSize*it)*F,H)}else{if(X.isInstancedBufferAttribute){for(let V=0;V<R.locationSize;V++)f(R.location+V,X.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let V=0;V<R.locationSize;V++)x(R.location+V);i.bindBuffer(i.ARRAY_BUFFER,B);for(let V=0;V<R.locationSize;V++)_(R.location+V,$/R.locationSize,E,q,$*F,$/R.locationSize*V*F,H)}}else if(z!==void 0){let q=z[Y];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(R.location,q);break;case 3:i.vertexAttrib3fv(R.location,q);break;case 4:i.vertexAttrib4fv(R.location,q);break;default:i.vertexAttrib1fv(R.location,q)}}}}A()}function L(){k();for(let y in n){let T=n[y];for(let N in T){let P=T[N];for(let U in P)h(P[U].object),delete P[U];delete T[N]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let N in T){let P=T[N];for(let U in P)h(P[U].object),delete P[U];delete T[N]}delete n[y.id]}function D(y){for(let T in n){let N=n[T];if(N[y.id]===void 0)continue;let P=N[y.id];for(let U in P)h(P[U].object),delete P[U];delete N[y.id]}}function k(){m(),o=!0,r!==s&&(r=s,l(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:m,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:M,enableAttribute:x,disableUnusedAttributes:A}}function Lm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,p){p!==0&&(i.drawArraysInstanced(n,l,h,p),e.update(h,n,p))}function a(l,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let d=0;for(let v=0;v<p;v++)d+=h[v];e.update(d,n,1)}function c(l,h,p,u){if(p===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)o(l[v],h[v],u[v]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,p);let v=0;for(let M=0;M<p;M++)v+=h[M]*u[M];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==ui&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let k=D===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Di&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Gi&&!k)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:A,maxVaryings:_,maxFragmentUniforms:g,vertexTextures:L,maxSamples:C}}function Um(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ii,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){let v=p.clippingPlanes,M=p.clipIntersection,x=p.clipShadows,f=i.get(p);if(!s||v===null||v.length===0||r&&!x)r?h(null):l();else{let A=r?0:n,_=A*4,g=f.clippingState||null;c.value=g,g=h(v,u,_,d);for(let L=0;L!==_;++L)g[L]=e[L];f.clippingState=g,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,d,v){let M=p!==null?p.length:0,x=null;if(M!==0){if(x=c.value,v!==!0||x===null){let f=d+M*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(x===null||x.length<f)&&(x=new Float32Array(f));for(let _=0,g=d;_!==M;++_,g+=4)o.copy(p[_]).applyMatrix4(A,a),o.normal.toArray(x,g),x[g+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}function Nm(i){let t=new WeakMap;function e(o,a){return a===kc?o.mapping=br:a===Bc&&(o.mapping=Sr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===kc||a===Bc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ml(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ro=class extends Xi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mr=4,Yh=[.125,.215,.35,.446,.526,.582],ks=20,bc=new ro,Zh=new ae,Sc=null,wc=0,Ec=0,Tc=!1,Fs=(1+Math.sqrt(5))/2,dr=1/Fs,Kh=[new Q(-Fs,dr,0),new Q(Fs,dr,0),new Q(-dr,0,Fs),new Q(dr,0,Fs),new Q(0,Fs,-dr),new Q(0,Fs,dr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sc,wc,Ec),this._renderer.xr.enabled=Tc,t.scissorTest=!1,Xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===Sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:zi,format:ui,colorSpace:mi,depthBuffer:!1},s=$h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fm(r)),this._blurMaterial=zm(r,t,e)}return s}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,bc)}_sceneToCubeUV(t,e,n,s){let a=new Nn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(Zh),h.toneMapping=Wi,h.autoClear=!1;let d=new ua({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),v=new Ge(new pi,d),M=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,M=!0):(d.color.copy(Zh),M=!0);for(let f=0;f<6;f++){let A=f%3;A===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):A===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;Xo(s,A*_,f>2?_:0,_,_),h.setRenderTarget(s),M&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=p,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===br||t.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Xo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,bc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kh[(s-r-1)%Kh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new Ge(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ks-1),M=r/v,x=isFinite(r)?1+Math.floor(h*M):ks;x>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ks}`);let f=[],A=0;for(let D=0;D<ks;++D){let k=D/M,m=Math.exp(-k*k/2);f.push(m),D===0?A+=m:D<x&&(A+=2*m)}for(let D=0;D<f.length;D++)f[D]=f[D]/A;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=v,u.mipInt.value=_-n;let g=this._sizeLods[s],L=3*g*(s>_-mr?s-_+mr:0),C=4*(this._cubeSize-g);Xo(e,L,C,3*g,2*g),c.setRenderTarget(e),c.render(p,bc)}};function Fm(i){let t=[],e=[],n=[],s=i,r=i-mr+1+Yh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-mr?c=Yh[o-i+mr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,p=1+l,u=[h,h,p,h,p,p,h,h,p,p,h,p],d=6,v=6,M=3,x=2,f=1,A=new Float32Array(M*v*d),_=new Float32Array(x*v*d),g=new Float32Array(f*v*d);for(let C=0;C<d;C++){let D=C%3*2/3-1,k=C>2?0:-1,m=[D,k,0,D+2/3,k,0,D+2/3,k+1,0,D,k,0,D+2/3,k+1,0,D,k+1,0];A.set(m,M*v*C),_.set(u,x*v*C);let y=[C,C,C,C,C,C];g.set(y,f*v*C)}let L=new En;L.setAttribute("position",new zn(A,M)),L.setAttribute("uv",new zn(_,x)),L.setAttribute("faceIndex",new zn(g,f)),t.push(L),s>mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $h(i,t,e){let n=new xn(i,t,e);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zm(i,t,e){let n=new Float32Array(ks),s=new Q(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ih(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Jh(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function jh(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function ih(){return`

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
	`}function Om(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===kc||c===Bc,h=c===br||c===Sr;if(l||h){let p=t.get(a),u=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ga(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ga(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function km(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,t,e,n){let s={},r=new WeakMap;function o(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);for(let v in u.morphAttributes){let M=u.morphAttributes[v];for(let x=0,f=M.length;x<f;x++)t.remove(M[x])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(p,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(p){let u=p.attributes;for(let v in u)t.update(u[v],i.ARRAY_BUFFER);let d=p.morphAttributes;for(let v in d){let M=d[v];for(let x=0,f=M.length;x<f;x++)t.update(M[x],i.ARRAY_BUFFER)}}function l(p){let u=[],d=p.index,v=p.attributes.position,M=0;if(d!==null){let A=d.array;M=d.version;for(let _=0,g=A.length;_<g;_+=3){let L=A[_+0],C=A[_+1],D=A[_+2];u.push(L,C,C,D,D,L)}}else if(v!==void 0){let A=v.array;M=v.version;for(let _=0,g=A.length/3-1;_<g;_+=3){let L=_+0,C=_+1,D=_+2;u.push(L,C,C,D,D,L)}}else return;let x=new(Fu(u)?da:fa)(u,1);x.version=M;let f=r.get(p);f&&t.remove(f),r.set(p,x)}function h(p){let u=r.get(p);if(u){let d=p.index;d!==null&&u.version<d.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:h}}function Hm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,u*o,v),e.update(d,n,v))}function h(u,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,v);let x=0;for(let f=0;f<v;f++)x+=d[f];e.update(x,n,1)}function p(u,d,v,M){if(v===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<u.length;f++)l(u[f]/o,d[f],M[f]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,M,0,v);let f=0;for(let A=0;A<v;A++)f+=d[A]*M[A];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Vm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,t,e){let n=new WeakMap,s=new ke;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let m=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",m)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],_=0;d===!0&&(_=1),v===!0&&(_=2),M===!0&&(_=3);let g=a.attributes.position.count*_,L=1;g>t.maxTextureSize&&(L=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let C=new Float32Array(g*L*4*p),D=new la(C,g,L,p);D.type=Gi,D.needsUpdate=!0;let k=_*4;for(let y=0;y<p;y++){let T=x[y],N=f[y],P=A[y],U=g*L*4*y;for(let G=0;G<T.count;G++){let z=G*k;d===!0&&(s.fromBufferAttribute(T,G),C[U+z+0]=s.x,C[U+z+1]=s.y,C[U+z+2]=s.z,C[U+z+3]=0),v===!0&&(s.fromBufferAttribute(N,G),C[U+z+4]=s.x,C[U+z+5]=s.y,C[U+z+6]=s.z,C[U+z+7]=0),M===!0&&(s.fromBufferAttribute(P,G),C[U+z+8]=s.x,C[U+z+9]=s.y,C[U+z+10]=s.z,C[U+z+11]=P.itemSize===4?s.w:1)}}u={count:p,texture:D,size:new It(g,L)},n.set(a,u),a.addEventListener("dispose",m)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let v=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,p=t.get(c,h);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return p}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Hs=class extends ii{constructor(t,e,n,s,r,o,a,c,l,h=xr){if(h!==xr&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xr&&(n=qi),n===void 0&&h===Er&&(n=wr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fi,this.minFilter=c!==void 0?c:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hu=new ii,Qh=new Hs(1,1),Vu=new la,Gu=new xl,Wu=new pa,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),Rn(e,n)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),Rn(e,n)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),Rn(e,n)}}function jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qh.compareFunction=Pa,r=Qh):r=Hu,e.setTexture2D(t||r,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gu,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wu,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vu,s)}function h1(i){switch(i){case 5126:return qm;case 35664:return Xm;case 35665:return Ym;case 35666:return Zm;case 35674:return Km;case 35675:return $m;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}function u1(i,t){i.uniform1fv(this.addr,t)}function f1(i,t){let e=Dr(t,this.size,2);i.uniform2fv(this.addr,e)}function d1(i,t){let e=Dr(t,this.size,3);i.uniform3fv(this.addr,e)}function p1(i,t){let e=Dr(t,this.size,4);i.uniform4fv(this.addr,e)}function m1(i,t){let e=Dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g1(i,t){let e=Dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v1(i,t){let e=Dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x1(i,t){i.uniform1iv(this.addr,t)}function y1(i,t){i.uniform2iv(this.addr,t)}function _1(i,t){i.uniform3iv(this.addr,t)}function M1(i,t){i.uniform4iv(this.addr,t)}function b1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function w1(i,t){i.uniform3uiv(this.addr,t)}function E1(i,t){i.uniform4uiv(this.addr,t)}function T1(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hu,r[o])}function A1(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gu,r[o])}function R1(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wu,r[o])}function C1(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vu,r[o])}function P1(i){switch(i){case 5126:return u1;case 35664:return f1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return v1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return _1;case 35669:case 35673:return M1;case 5125:return b1;case 36294:return S1;case 36295:return w1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}var bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h1(e.type)}},Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P1(e.type)}},wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function ru(i,t){i.seq.push(t),i.map[t.id]=t}function I1(i,t,e){let n=i.name,s=n.length;for(Ac.lastIndex=0;;){let r=Ac.exec(n),o=Ac.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ru(e,l===void 0?new bl(a,i,t):new Sl(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new wl(a),ru(e,p)),e=p}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);I1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ou(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L1=37297,D1=0;function U1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var au=new de;function N1(i){Pe._getMatrix(au,Pe.workingColorSpace,i);let t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case Ca:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+U1(i.getShaderSource(t),o)}else return s}function F1(i,t){let e=N1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z1(i,t){let e;switch(t){case sd:e="Linear";break;case rd:e="Reinhard";break;case od:e="Cineon";break;case ad:e="ACESFilmic";break;case ld:e="AgX";break;case hd:e="Neutral";break;case cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new Q;function O1(){Pe.getLuminanceCoefficients(Yo);let i=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function B1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qr(i){return i!==""}function lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(V1,W1)}var G1=new Map;function W1(i,t){let e=ye[t];if(e===void 0){let n=G1.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(q1,X1)}function X1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Y1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===is&&(t="SHADOWMAP_TYPE_VSM"),t}function Z1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case Sr:t="ENVMAP_TYPE_CUBE";break;case Ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function K1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Sr&&(t="ENVMAP_MODE_REFRACTION"),t}function $1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wu:t="ENVMAP_BLENDING_MULTIPLY";break;case nd:t="ENVMAP_BLENDING_MIX";break;case id:t="ENVMAP_BLENDING_ADD";break}return t}function J1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function j1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Y1(e),l=Z1(e),h=K1(e),p=$1(e),u=J1(e),d=k1(e),v=B1(r),M=s.createProgram(),x,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qr).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qr).join(`
`),f.length>0&&(f+=`
`)):(x=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),f=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?ye.tonemapping_pars_fragment:"",e.toneMapping!==Wi?z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,F1("linearToOutputTexel",e.outputColorSpace),O1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=El(o),o=lu(o,e),o=hu(o,e),a=El(a),a=lu(a,e),a=hu(a,e),o=uu(o),a=uu(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Ui?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ui?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=A+x+o,g=A+f+a,L=ou(s,s.VERTEX_SHADER,_),C=ou(s,s.FRAGMENT_SHADER,g);s.attachShader(M,L),s.attachShader(M,C),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function D(T){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(M).trim(),P=s.getShaderInfoLog(L).trim(),U=s.getShaderInfoLog(C).trim(),G=!0,z=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,L,C);else{let Y=cu(s,L,"vertex"),R=cu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+Y+`
`+R)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(P===""||U==="")&&(z=!1);z&&(T.diagnostics={runnable:G,programLog:N,vertexShader:{log:P,prefix:x},fragmentShader:{log:U,prefix:f}})}s.deleteShader(L),s.deleteShader(C),k=new _r(s,M),m=H1(s,M)}let k;this.getUniforms=function(){return k===void 0&&D(this),k};let m;this.getAttributes=function(){return m===void 0&&D(this),m};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,L1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D1++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=C,this}var Q1=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Al(t),e.set(t,n)),n}},Al=class{constructor(t){this.id=Q1++,this.code=t,this.usedTimes=0}};function tg(i,t,e,n,s,r,o){let a=new ha,c=new Tl,l=new Set,h=[],p=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,y,T,N,P){let U=N.fog,G=P.geometry,z=m.isMeshStandardMaterial?N.environment:null,Y=(m.isMeshStandardMaterial?e:t).get(m.envMap||z),R=Y&&Y.mapping===Ra?Y.image.height:null,X=v[m.type];m.precision!==null&&(d=s.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$=q!==void 0?q.length:0,S=0;G.morphAttributes.position!==void 0&&(S=1),G.morphAttributes.normal!==void 0&&(S=2),G.morphAttributes.color!==void 0&&(S=3);let B,E,F,H;if(X){let ge=Hi[X];B=ge.vertexShader,E=ge.fragmentShader}else B=m.vertexShader,E=m.fragmentShader,c.update(m),F=c.getVertexShaderID(m),H=c.getFragmentShaderID(m);let V=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),nt=P.isInstancedMesh===!0,it=P.isBatchedMesh===!0,tt=!!m.map,W=!!m.matcap,Z=!!Y,I=!!m.aoMap,ft=!!m.lightMap,ht=!!m.bumpMap,_t=!!m.normalMap,Mt=!!m.displacementMap,Ct=!!m.emissiveMap,St=!!m.metalnessMap,w=!!m.roughnessMap,b=m.anisotropy>0,j=m.clearcoat>0,st=m.dispersion>0,dt=m.iridescence>0,at=m.sheen>0,Tt=m.transmission>0,rt=b&&!!m.anisotropyMap,vt=j&&!!m.clearcoatMap,Ft=j&&!!m.clearcoatNormalMap,ct=j&&!!m.clearcoatRoughnessMap,wt=dt&&!!m.iridescenceMap,Pt=dt&&!!m.iridescenceThicknessMap,Xt=at&&!!m.sheenColorMap,zt=at&&!!m.sheenRoughnessMap,ce=!!m.specularMap,te=!!m.specularColorMap,Dt=!!m.specularIntensityMap,J=Tt&&!!m.transmissionMap,At=Tt&&!!m.thicknessMap,xt=!!m.gradientMap,bt=!!m.alphaMap,Ut=m.alphaTest>0,Vt=!!m.alphaHash,jt=!!m.extensions,oe=Wi;m.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(oe=i.toneMapping);let ze={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:B,fragmentShader:E,defines:m.defines,customVertexShaderID:F,customFragmentShaderID:H,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:it,batchingColor:it&&P._colorsTexture!==null,instancing:nt,instancingColor:nt&&P.instanceColor!==null,instancingMorph:nt&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:mi,alphaToCoverage:!!m.alphaToCoverage,map:tt,matcap:W,envMap:Z,envMapMode:Z&&Y.mapping,envMapCubeUVHeight:R,aoMap:I,lightMap:ft,bumpMap:ht,normalMap:_t,displacementMap:u&&Mt,emissiveMap:Ct,normalMapObjectSpace:_t&&m.normalMapType===md,normalMapTangentSpace:_t&&m.normalMapType===pd,metalnessMap:St,roughnessMap:w,anisotropy:b,anisotropyMap:rt,clearcoat:j,clearcoatMap:vt,clearcoatNormalMap:Ft,clearcoatRoughnessMap:ct,dispersion:st,iridescence:dt,iridescenceMap:wt,iridescenceThicknessMap:Pt,sheen:at,sheenColorMap:Xt,sheenRoughnessMap:zt,specularMap:ce,specularColorMap:te,specularIntensityMap:Dt,transmission:Tt,transmissionMap:J,thicknessMap:At,gradientMap:xt,opaque:m.transparent===!1&&m.blending===vr&&m.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ut,alphaHash:Vt,combine:m.combine,mapUv:tt&&M(m.map.channel),aoMapUv:I&&M(m.aoMap.channel),lightMapUv:ft&&M(m.lightMap.channel),bumpMapUv:ht&&M(m.bumpMap.channel),normalMapUv:_t&&M(m.normalMap.channel),displacementMapUv:Mt&&M(m.displacementMap.channel),emissiveMapUv:Ct&&M(m.emissiveMap.channel),metalnessMapUv:St&&M(m.metalnessMap.channel),roughnessMapUv:w&&M(m.roughnessMap.channel),anisotropyMapUv:rt&&M(m.anisotropyMap.channel),clearcoatMapUv:vt&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&M(m.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:zt&&M(m.sheenRoughnessMap.channel),specularMapUv:ce&&M(m.specularMap.channel),specularColorMapUv:te&&M(m.specularColorMap.channel),specularIntensityMapUv:Dt&&M(m.specularIntensityMap.channel),transmissionMapUv:J&&M(m.transmissionMap.channel),thicknessMapUv:At&&M(m.thicknessMap.channel),alphaMapUv:bt&&M(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(_t||b),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(tt||bt),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:ut,skinning:P.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:S,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:tt&&m.map.isVideoTexture===!0&&Pe.getTransfer(m.map.colorSpace)===Ye,decodeVideoTextureEmissive:Ct&&m.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(m.emissiveMap.colorSpace)===Ye,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Fn,flipSided:m.side===Wn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:jt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&m.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function f(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)y.push(T),y.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(A(y,m),_(y,m),y.push(i.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function A(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapCubeUVHeight),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.morphAttributeCount),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function _(m,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),m.push(a.mask)}function g(m){let y=v[m.type],T;if(y){let N=Hi[y];T=Wd.clone(N.uniforms)}else T=m.uniforms;return T}function L(m,y){let T;for(let N=0,P=h.length;N<P;N++){let U=h[N];if(U.cacheKey===y){T=U,++T.usedTimes;break}}return T===void 0&&(T=new j1(i,y,m,r),h.push(T)),T}function C(m){if(--m.usedTimes===0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),m.destroy()}}function D(m){c.remove(m)}function k(){c.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:g,acquireProgram:L,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:k}}function eg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,u,d,v,M,x){let f=i[t];return f===void 0?(f={id:p.id,object:p,geometry:u,material:d,groupOrder:v,renderOrder:p.renderOrder,z:M,group:x},i[t]=f):(f.id=p.id,f.object=p,f.geometry=u,f.material=d,f.groupOrder=v,f.renderOrder=p.renderOrder,f.z=M,f.group=x),t++,f}function a(p,u,d,v,M,x){let f=o(p,u,d,v,M,x);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(p,u,d,v,M,x){let f=o(p,u,d,v,M,x);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(p,u){e.length>1&&e.sort(p||ng),n.length>1&&n.sort(u||du),s.length>1&&s.sort(u||du)}function h(){for(let p=t,u=i.length;p<u;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ig(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new pu,i.set(n,[o])):s>=r.length?(o=new pu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new ae};break;case"SpotLight":e={position:new Q,direction:new Q,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var og=0;function ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cg(i){let t=new sg,e=rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Q);let s=new Q,r=new le,o=new le;function a(l){let h=0,p=0,u=0;for(let m=0;m<9;m++)n.probe[m].set(0,0,0);let d=0,v=0,M=0,x=0,f=0,A=0,_=0,g=0,L=0,C=0,D=0;l.sort(ag);for(let m=0,y=l.length;m<y;m++){let T=l[m],N=T.color,P=T.intensity,U=T.distance,G=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=N.r*P,p+=N.g*P,u+=N.b*P;else if(T.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(T.sh.coefficients[z],P);D++}else if(T.isDirectionalLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Y=T.shadow,R=e.get(T);R.shadowIntensity=Y.intensity,R.shadowBias=Y.bias,R.shadowNormalBias=Y.normalBias,R.shadowRadius=Y.radius,R.shadowMapSize=Y.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=T.shadow.matrix,A++}n.directional[d]=z,d++}else if(T.isSpotLight){let z=t.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(N).multiplyScalar(P),z.distance=U,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,n.spot[M]=z;let Y=T.shadow;if(T.map&&(n.spotLightMap[L]=T.map,L++,Y.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[M]=Y.matrix,T.castShadow){let R=e.get(T);R.shadowIntensity=Y.intensity,R.shadowBias=Y.bias,R.shadowNormalBias=Y.normalBias,R.shadowRadius=Y.radius,R.shadowMapSize=Y.mapSize,n.spotShadow[M]=R,n.spotShadowMap[M]=G,g++}M++}else if(T.isRectAreaLight){let z=t.get(T);z.color.copy(N).multiplyScalar(P),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=z,x++}else if(T.isPointLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){let Y=T.shadow,R=e.get(T);R.shadowIntensity=Y.intensity,R.shadowBias=Y.bias,R.shadowNormalBias=Y.normalBias,R.shadowRadius=Y.radius,R.shadowMapSize=Y.mapSize,R.shadowCameraNear=Y.camera.near,R.shadowCameraFar=Y.camera.far,n.pointShadow[v]=R,n.pointShadowMap[v]=G,n.pointShadowMatrix[v]=T.shadow.matrix,_++}n.point[v]=z,v++}else if(T.isHemisphereLight){let z=t.get(T);z.skyColor.copy(T.color).multiplyScalar(P),z.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[f]=z,f++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let k=n.hash;(k.directionalLength!==d||k.pointLength!==v||k.spotLength!==M||k.rectAreaLength!==x||k.hemiLength!==f||k.numDirectionalShadows!==A||k.numPointShadows!==_||k.numSpotShadows!==g||k.numSpotMaps!==L||k.numLightProbes!==D)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=x,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=g+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=D,k.directionalLength=d,k.pointLength=v,k.spotLength=M,k.rectAreaLength=x,k.hemiLength=f,k.numDirectionalShadows=A,k.numPointShadows=_,k.numSpotShadows=g,k.numSpotMaps=L,k.numLightProbes=D,n.version=og++)}function c(l,h){let p=0,u=0,d=0,v=0,M=0,x=h.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){let _=l[f];if(_.isDirectionalLight){let g=n.directional[p];g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(x),p++}else if(_.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(x),g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let g=n.rectArea[v];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),g.halfWidth.set(_.width*.5,0,0),g.halfHeight.set(0,_.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let g=n.point[u];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let g=n.hemi[M];g.direction.setFromMatrixPosition(_.matrixWorld),g.direction.transformDirection(x),M++}}}return{setup:a,setupView:c,state:n}}function mu(i){let t=new cg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function lg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new mu(i),t.set(s,[a])):r>=o.length?(a=new mu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rl=class extends Tr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends Tr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function fg(i,t,e){let n=new ma,s=new It,r=new It,o=new ke,a=new Rl({depthPacking:dd}),c=new Cl,l={},h=e.maxTextureSize,p={[Ms]:Wn,[Wn]:Ms,[Fn]:Fn},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new En;v.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ge(v,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let f=this.type;this.render=function(C,D,k){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;let m=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),N=i.state;N.setBlending(_s),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=f!==is&&this.type===is,U=f===is&&this.type!==is;for(let G=0,z=C.length;G<z;G++){let Y=C[G],R=Y.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let X=R.getFrameExtents();if(s.multiply(X),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,R.mapSize.y=r.y)),R.map===null||P===!0||U===!0){let $=this.type!==is?{minFilter:fi,magFilter:fi}:{};R.map!==null&&R.map.dispose(),R.map=new xn(s.x,s.y,$),R.map.texture.name=Y.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let q=R.getViewportCount();for(let $=0;$<q;$++){let S=R.getViewport($);o.set(r.x*S.x,r.y*S.y,r.x*S.z,r.y*S.w),N.viewport(o),R.updateMatrices(Y,$),n=R.getFrustum(),g(D,k,R.camera,Y,this.type)}R.isPointLightShadow!==!0&&this.type===is&&A(R,k),R.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(m,y,T)};function A(C,D){let k=t.update(M);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new xn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(D,null,k,u,M,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(D,null,k,d,M,null)}function _(C,D,k,m){let y=null,T=k.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)y=T;else if(y=k.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let N=y.uuid,P=D.uuid,U=l[N];U===void 0&&(U={},l[N]=U);let G=U[P];G===void 0&&(G=y.clone(),U[P]=G,D.addEventListener("dispose",L)),y=G}if(y.visible=D.visible,y.wireframe=D.wireframe,m===is?y.side=D.shadowSide!==null?D.shadowSide:D.side:y.side=D.shadowSide!==null?D.shadowSide:p[D.side],y.alphaMap=D.alphaMap,y.alphaTest=D.alphaTest,y.map=D.map,y.clipShadows=D.clipShadows,y.clippingPlanes=D.clippingPlanes,y.clipIntersection=D.clipIntersection,y.displacementMap=D.displacementMap,y.displacementScale=D.displacementScale,y.displacementBias=D.displacementBias,y.wireframeLinewidth=D.wireframeLinewidth,y.linewidth=D.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=k}return y}function g(C,D,k,m,y){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===is)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,C.matrixWorld);let P=t.update(C),U=C.material;if(Array.isArray(U)){let G=P.groups;for(let z=0,Y=G.length;z<Y;z++){let R=G[z],X=U[R.materialIndex];if(X&&X.visible){let q=_(C,X,m,y);C.onBeforeShadow(i,C,D,k,P,q,R),i.renderBufferDirect(k,null,P,q,C,R),C.onAfterShadow(i,C,D,k,P,q,R)}}}else if(U.visible){let G=_(C,U,m,y);C.onBeforeShadow(i,C,D,k,P,G,null),i.renderBufferDirect(k,null,P,G,C,null),C.onAfterShadow(i,C,D,k,P,G,null)}}let N=C.children;for(let P=0,U=N.length;P<U;P++)g(N[P],D,k,m,y)}function L(C){C.target.removeEventListener("dispose",L);for(let k in l){let m=l[k],y=C.target.uuid;y in m&&(m[y].dispose(),delete m[y])}}}var dg={[Lc]:Dc,[Uc]:zc,[Nc]:Oc,[Mr]:Fc,[Dc]:Lc,[zc]:Uc,[Oc]:Nc,[Fc]:Mr};function pg(i,t){function e(){let J=!1,At=new ke,xt=null,bt=new ke(0,0,0,0);return{setMask:function(Ut){xt!==Ut&&!J&&(i.colorMask(Ut,Ut,Ut,Ut),xt=Ut)},setLocked:function(Ut){J=Ut},setClear:function(Ut,Vt,jt,oe,ze){ze===!0&&(Ut*=oe,Vt*=oe,jt*=oe),At.set(Ut,Vt,jt,oe),bt.equals(At)===!1&&(i.clearColor(Ut,Vt,jt,oe),bt.copy(At))},reset:function(){J=!1,xt=null,bt.set(-1,0,0,0)}}}function n(){let J=!1,At=!1,xt=null,bt=null,Ut=null;return{setReversed:function(Vt){if(At!==Vt){let jt=t.get("EXT_clip_control");At?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let oe=Ut;Ut=null,this.setClear(oe)}At=Vt},getReversed:function(){return At},setTest:function(Vt){Vt?V(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Vt){xt!==Vt&&!J&&(i.depthMask(Vt),xt=Vt)},setFunc:function(Vt){if(At&&(Vt=dg[Vt]),bt!==Vt){switch(Vt){case Lc:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Vt}},setLocked:function(Vt){J=Vt},setClear:function(Vt){Ut!==Vt&&(At&&(Vt=1-Vt),i.clearDepth(Vt),Ut=Vt)},reset:function(){J=!1,xt=null,bt=null,Ut=null,At=!1}}}function s(){let J=!1,At=null,xt=null,bt=null,Ut=null,Vt=null,jt=null,oe=null,ze=null;return{setTest:function(ge){J||(ge?V(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ge){At!==ge&&!J&&(i.stencilMask(ge),At=ge)},setFunc:function(ge,tn,Dn){(xt!==ge||bt!==tn||Ut!==Dn)&&(i.stencilFunc(ge,tn,Dn),xt=ge,bt=tn,Ut=Dn)},setOp:function(ge,tn,Dn){(Vt!==ge||jt!==tn||oe!==Dn)&&(i.stencilOp(ge,tn,Dn),Vt=ge,jt=tn,oe=Dn)},setLocked:function(ge){J=ge},setClear:function(ge){ze!==ge&&(i.clearStencil(ge),ze=ge)},reset:function(){J=!1,At=null,xt=null,bt=null,Ut=null,Vt=null,jt=null,oe=null,ze=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},p={},u=new WeakMap,d=[],v=null,M=!1,x=null,f=null,A=null,_=null,g=null,L=null,C=null,D=new ae(0,0,0),k=0,m=!1,y=null,T=null,N=null,P=null,U=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(R)[1]),z=Y>=1):R.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),z=Y>=2);let X=null,q={},$=i.getParameter(i.SCISSOR_BOX),S=i.getParameter(i.VIEWPORT),B=new ke().fromArray($),E=new ke().fromArray(S);function F(J,At,xt,bt){let Ut=new Uint8Array(4),Vt=i.createTexture();i.bindTexture(J,Vt),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<xt;jt++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(At+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Vt}let H={};H[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Mr),ht(!1),_t(yh),V(i.CULL_FACE),I(_s);function V(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function ut(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function nt(J,At){return p[J]!==At?(i.bindFramebuffer(J,At),p[J]=At,J===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=At),J===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=At),!0):!1}function it(J,At){let xt=d,bt=!1;if(J){xt=u.get(At),xt===void 0&&(xt=[],u.set(At,xt));let Ut=J.textures;if(xt.length!==Ut.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Vt=0,jt=Ut.length;Vt<jt;Vt++)xt[Vt]=i.COLOR_ATTACHMENT0+Vt;xt.length=Ut.length,bt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(xt)}function tt(J){return v!==J?(i.useProgram(J),v=J,!0):!1}let W={[zs]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};W[Vf]=i.MIN,W[Gf]=i.MAX;let Z={[Wf]:i.ZERO,[$l]:i.ONE,[qf]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Jf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[Xf]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[$f]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[Qf]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function I(J,At,xt,bt,Ut,Vt,jt,oe,ze,ge){if(J===_s){M===!0&&(ut(i.BLEND),M=!1);return}if(M===!1&&(V(i.BLEND),M=!0),J!==Kl){if(J!==x||ge!==m){if((f!==zs||g!==zs)&&(i.blendEquation(i.FUNC_ADD),f=zs,g=zs),ge)switch(J){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}A=null,_=null,L=null,C=null,D.set(0,0,0),k=0,x=J,m=ge}return}Ut=Ut||At,Vt=Vt||xt,jt=jt||bt,(At!==f||Ut!==g)&&(i.blendEquationSeparate(W[At],W[Ut]),f=At,g=Ut),(xt!==A||bt!==_||Vt!==L||jt!==C)&&(i.blendFuncSeparate(Z[xt],Z[bt],Z[Vt],Z[jt]),A=xt,_=bt,L=Vt,C=jt),(oe.equals(D)===!1||ze!==k)&&(i.blendColor(oe.r,oe.g,oe.b,ze),D.copy(oe),k=ze),x=J,m=!1}function ft(J,At){J.side===Fn?ut(i.CULL_FACE):V(i.CULL_FACE);let xt=J.side===Wn;At&&(xt=!xt),ht(xt),J.blending===vr&&J.transparent===!1?I(_s):I(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let bt=J.stencilWrite;a.setTest(bt),bt&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ct(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(J){y!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),y=J)}function _t(J){J!==zf?(V(i.CULL_FACE),J!==T&&(J===yh?i.cullFace(i.BACK):J===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),T=J}function Mt(J){J!==N&&(z&&i.lineWidth(J),N=J)}function Ct(J,At,xt){J?(V(i.POLYGON_OFFSET_FILL),(P!==At||U!==xt)&&(i.polygonOffset(At,xt),P=At,U=xt)):ut(i.POLYGON_OFFSET_FILL)}function St(J){J?V(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function w(J){J===void 0&&(J=i.TEXTURE0+G-1),X!==J&&(i.activeTexture(J),X=J)}function b(J,At,xt){xt===void 0&&(X===null?xt=i.TEXTURE0+G-1:xt=X);let bt=q[xt];bt===void 0&&(bt={type:void 0,texture:void 0},q[xt]=bt),(bt.type!==J||bt.texture!==At)&&(X!==xt&&(i.activeTexture(xt),X=xt),i.bindTexture(J,At||H[J]),bt.type=J,bt.texture=At)}function j(){let J=q[X];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ft(){try{i.texStorage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Xt(J){B.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),B.copy(J))}function zt(J){E.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),E.copy(J))}function ce(J,At){let xt=l.get(At);xt===void 0&&(xt=new WeakMap,l.set(At,xt));let bt=xt.get(J);bt===void 0&&(bt=i.getUniformBlockIndex(At,J.name),xt.set(J,bt))}function te(J,At){let bt=l.get(At).get(J);c.get(At)!==bt&&(i.uniformBlockBinding(At,bt,J.__bindingPointIndex),c.set(At,bt))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,q={},p={},u=new WeakMap,d=[],v=null,M=!1,x=null,f=null,A=null,_=null,g=null,L=null,C=null,D=new ae(0,0,0),k=0,m=!1,y=null,T=null,N=null,P=null,U=null,B.set(0,0,i.canvas.width,i.canvas.height),E.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:ut,bindFramebuffer:nt,drawBuffers:it,useProgram:tt,setBlending:I,setMaterial:ft,setFlipSided:ht,setCullFace:_t,setLineWidth:Mt,setPolygonOffset:Ct,setScissorTest:St,activeTexture:w,bindTexture:b,unbindTexture:j,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:wt,texImage3D:Pt,updateUBOMapping:ce,uniformBlockBinding:te,texStorage2D:Ft,texStorage3D:ct,texSubImage2D:at,texSubImage3D:Tt,compressedTexSubImage2D:rt,compressedTexSubImage3D:vt,scissor:Xt,viewport:zt,reset:Dt}}function gu(i,t,e,n){let s=mg(n);switch(e){case Cu:return i*t;case Iu:return i*t;case Lu:return i*t*2;case po:return i*t/s.components*s.byteLength;case th:return i*t/s.components*s.byteLength;case Du:return i*t*2/s.components*s.byteLength;case eh:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case nh:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case qc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Wc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ia:case ll:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uu:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mg(i){switch(i){case Di:case Tu:return{byteLength:1,components:1};case so:case Au:case zi:return{byteLength:2,components:1};case jl:case Ql:return{byteLength:2,components:4};case qi:case Jl:case Gi:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap,p,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,b){return d?new OffscreenCanvas(w,b):aa("canvas")}function M(w,b,j){let st=1,dt=St(w);if((dt.width>j||dt.height>j)&&(st=j/Math.max(dt.width,dt.height)),st<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let at=Math.floor(st*dt.width),Tt=Math.floor(st*dt.height);p===void 0&&(p=v(at,Tt));let rt=b?v(at,Tt):p;return rt.width=at,rt.height=Tt,rt.getContext("2d").drawImage(w,0,0,at,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+at+"x"+Tt+")."),rt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),w;return w}function x(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(w,b,j,st,dt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let at=b;if(b===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8)),b===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),b===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8)),b===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),b===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),b===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),b===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),b===i.RGBA){let Tt=dt?Ca:Pe.getTransfer(st);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=Tt===Ye?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function g(w,b){let j;return w?b===null||b===qi||b===wr?j=i.DEPTH24_STENCIL8:b===Gi?j=i.DEPTH32F_STENCIL8:b===so&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===wr?j=i.DEPTH_COMPONENT24:b===Gi?j=i.DEPTH_COMPONENT32F:b===so&&(j=i.DEPTH_COMPONENT16),j}function L(w,b){return x(w)===!0||w.isFramebufferTexture&&w.minFilter!==fi&&w.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function C(w){let b=w.target;b.removeEventListener("dispose",C),k(b),b.isVideoTexture&&h.delete(b)}function D(w){let b=w.target;b.removeEventListener("dispose",D),y(b)}function k(w){let b=n.get(w);if(b.__webglInit===void 0)return;let j=w.source,st=u.get(j);if(st){let dt=st[b.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&m(w),Object.keys(st).length===0&&u.delete(j)}n.remove(w)}function m(w){let b=n.get(w);i.deleteTexture(b.__webglTexture);let j=w.source,st=u.get(j);delete st[b.__cacheKey],o.memory.textures--}function y(w){let b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let dt=0;dt<b.__webglFramebuffer[st].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[st][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)i.deleteFramebuffer(b.__webglFramebuffer[st]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let j=w.textures;for(let st=0,dt=j.length;st<dt;st++){let at=n.get(j[st]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(j[st])}n.remove(w)}let T=0;function N(){T=0}function P(){let w=T;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),T+=1,w}function U(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function G(w,b){let j=n.get(w);if(w.isVideoTexture&&Mt(w),w.isRenderTargetTexture===!1&&w.version>0&&j.__version!==w.version){let st=w.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E(j,w,b);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+b)}function z(w,b){let j=n.get(w);if(w.version>0&&j.__version!==w.version){E(j,w,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+b)}function Y(w,b){let j=n.get(w);if(w.version>0&&j.__version!==w.version){E(j,w,b);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+b)}function R(w,b){let j=n.get(w);if(w.version>0&&j.__version!==w.version){F(j,w,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+b)}let X={[bs]:i.REPEAT,[rs]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},q={[fi]:i.NEAREST,[ud]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},$={[gd]:i.NEVER,[bd]:i.ALWAYS,[vd]:i.LESS,[Pa]:i.LEQUAL,[xd]:i.EQUAL,[Md]:i.GEQUAL,[yd]:i.GREATER,[_d]:i.NOTEQUAL};function S(w,b){if(b.type===Gi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===vn||b.magFilter===ja||b.magFilter===Ao||b.magFilter===hi||b.minFilter===vn||b.minFilter===ja||b.minFilter===Ao||b.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,X[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,X[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,X[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,q[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,q[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,$[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fi||b.minFilter!==Ao&&b.minFilter!==hi||b.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function B(w,b){let j=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",C));let st=b.source,dt=u.get(st);dt===void 0&&(dt={},u.set(st,dt));let at=U(b);if(at!==w.__cacheKey){dt[at]===void 0&&(dt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),dt[at].usedTimes++;let Tt=dt[w.__cacheKey];Tt!==void 0&&(dt[w.__cacheKey].usedTimes--,Tt.usedTimes===0&&m(b)),w.__cacheKey=at,w.__webglTexture=dt[at].texture}return j}function E(w,b,j){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let dt=B(w,b),at=b.source;e.bindTexture(st,w.__webglTexture,i.TEXTURE0+j);let Tt=n.get(at);if(at.version!==Tt.__version||dt===!0){e.activeTexture(i.TEXTURE0+j);let rt=Pe.getPrimaries(Pe.workingColorSpace),vt=b.colorSpace===Vi?null:Pe.getPrimaries(b.colorSpace),Ft=b.colorSpace===Vi||rt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ct=M(b.image,!1,s.maxTextureSize);ct=Ct(b,ct);let wt=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),Xt=_(b.internalFormat,wt,Pt,b.colorSpace,b.isVideoTexture);S(st,b);let zt,ce=b.mipmaps,te=b.isVideoTexture!==!0,Dt=Tt.__version===void 0||dt===!0,J=at.dataReady,At=L(b,ct);if(b.isDepthTexture)Xt=g(b.format===Er,b.type),Dt&&(te?e.texStorage2D(i.TEXTURE_2D,1,Xt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Xt,ct.width,ct.height,0,wt,Pt,null));else if(b.isDataTexture)if(ce.length>0){te&&Dt&&e.texStorage2D(i.TEXTURE_2D,At,Xt,ce[0].width,ce[0].height);for(let xt=0,bt=ce.length;xt<bt;xt++)zt=ce[xt],te?J&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,zt.width,zt.height,wt,Pt,zt.data):e.texImage2D(i.TEXTURE_2D,xt,Xt,zt.width,zt.height,0,wt,Pt,zt.data);b.generateMipmaps=!1}else te?(Dt&&e.texStorage2D(i.TEXTURE_2D,At,Xt,ct.width,ct.height),J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,wt,Pt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,ct.width,ct.height,0,wt,Pt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Xt,ce[0].width,ce[0].height,ct.depth);for(let xt=0,bt=ce.length;xt<bt;xt++)if(zt=ce[xt],b.format!==ui)if(wt!==null)if(te){if(J)if(b.layerUpdates.size>0){let Ut=gu(zt.width,zt.height,b.format,b.type);for(let Vt of b.layerUpdates){let jt=zt.data.subarray(Vt*Ut/zt.data.BYTES_PER_ELEMENT,(Vt+1)*Ut/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Vt,zt.width,zt.height,1,wt,jt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,zt.width,zt.height,ct.depth,wt,zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Xt,zt.width,zt.height,ct.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,zt.width,zt.height,ct.depth,wt,Pt,zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Xt,zt.width,zt.height,ct.depth,0,wt,Pt,zt.data)}else{te&&Dt&&e.texStorage2D(i.TEXTURE_2D,At,Xt,ce[0].width,ce[0].height);for(let xt=0,bt=ce.length;xt<bt;xt++)zt=ce[xt],b.format!==ui?wt!==null?te?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,zt.width,zt.height,wt,zt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Xt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?J&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,zt.width,zt.height,wt,Pt,zt.data):e.texImage2D(i.TEXTURE_2D,xt,Xt,zt.width,zt.height,0,wt,Pt,zt.data)}else if(b.isDataArrayTexture)if(te){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Xt,ct.width,ct.height,ct.depth),J)if(b.layerUpdates.size>0){let xt=gu(ct.width,ct.height,b.format,b.type);for(let bt of b.layerUpdates){let Ut=ct.data.subarray(bt*xt/ct.data.BYTES_PER_ELEMENT,(bt+1)*xt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,ct.width,ct.height,1,wt,Pt,Ut)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,wt,Pt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ct.width,ct.height,ct.depth,0,wt,Pt,ct.data);else if(b.isData3DTexture)te?(Dt&&e.texStorage3D(i.TEXTURE_3D,At,Xt,ct.width,ct.height,ct.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,wt,Pt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,ct.width,ct.height,ct.depth,0,wt,Pt,ct.data);else if(b.isFramebufferTexture){if(Dt)if(te)e.texStorage2D(i.TEXTURE_2D,At,Xt,ct.width,ct.height);else{let xt=ct.width,bt=ct.height;for(let Ut=0;Ut<At;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Xt,xt,bt,0,wt,Pt,null),xt>>=1,bt>>=1}}else if(ce.length>0){if(te&&Dt){let xt=St(ce[0]);e.texStorage2D(i.TEXTURE_2D,At,Xt,xt.width,xt.height)}for(let xt=0,bt=ce.length;xt<bt;xt++)zt=ce[xt],te?J&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,wt,Pt,zt):e.texImage2D(i.TEXTURE_2D,xt,Xt,wt,Pt,zt);b.generateMipmaps=!1}else if(te){if(Dt){let xt=St(ct);e.texStorage2D(i.TEXTURE_2D,At,Xt,xt.width,xt.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Pt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Xt,wt,Pt,ct);x(b)&&f(st),Tt.__version=at.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function F(w,b,j){if(b.image.length!==6)return;let st=B(w,b),dt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+j);let at=n.get(dt);if(dt.version!==at.__version||st===!0){e.activeTexture(i.TEXTURE0+j);let Tt=Pe.getPrimaries(Pe.workingColorSpace),rt=b.colorSpace===Vi?null:Pe.getPrimaries(b.colorSpace),vt=b.colorSpace===Vi||Tt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Ft=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,wt=[];for(let bt=0;bt<6;bt++)!Ft&&!ct?wt[bt]=M(b.image[bt],!0,s.maxCubemapSize):wt[bt]=ct?b.image[bt].image:b.image[bt],wt[bt]=Ct(b,wt[bt]);let Pt=wt[0],Xt=r.convert(b.format,b.colorSpace),zt=r.convert(b.type),ce=_(b.internalFormat,Xt,zt,b.colorSpace),te=b.isVideoTexture!==!0,Dt=at.__version===void 0||st===!0,J=dt.dataReady,At=L(b,Pt);S(i.TEXTURE_CUBE_MAP,b);let xt;if(Ft){te&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ce,Pt.width,Pt.height);for(let bt=0;bt<6;bt++){xt=wt[bt].mipmaps;for(let Ut=0;Ut<xt.length;Ut++){let Vt=xt[Ut];b.format!==ui?Xt!==null?te?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,0,0,Vt.width,Vt.height,Xt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,ce,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,0,0,Vt.width,Vt.height,Xt,zt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,ce,Vt.width,Vt.height,0,Xt,zt,Vt.data)}}}else{if(xt=b.mipmaps,te&&Dt){xt.length>0&&At++;let bt=St(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ce,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(ct){te?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,wt[bt].width,wt[bt].height,Xt,zt,wt[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ce,wt[bt].width,wt[bt].height,0,Xt,zt,wt[bt].data);for(let Ut=0;Ut<xt.length;Ut++){let jt=xt[Ut].image[bt].image;te?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,0,0,jt.width,jt.height,Xt,zt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,ce,jt.width,jt.height,0,Xt,zt,jt.data)}}else{te?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Xt,zt,wt[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ce,Xt,zt,wt[bt]);for(let Ut=0;Ut<xt.length;Ut++){let Vt=xt[Ut];te?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,0,0,Xt,zt,Vt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,ce,Xt,zt,Vt.image[bt])}}}x(b)&&f(i.TEXTURE_CUBE_MAP),at.__version=dt.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function H(w,b,j,st,dt,at){let Tt=r.convert(j.format,j.colorSpace),rt=r.convert(j.type),vt=_(j.internalFormat,Tt,rt,j.colorSpace),Ft=n.get(b),ct=n.get(j);if(ct.__renderTarget=b,!Ft.__hasExternalTextures){let wt=Math.max(1,b.width>>at),Pt=Math.max(1,b.height>>at);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,at,vt,wt,Pt,b.depth,0,Tt,rt,null):e.texImage2D(dt,at,vt,wt,Pt,0,Tt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),_t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,dt,ct.__webglTexture,0,ht(b)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,dt,ct.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(w,b,j){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){let st=b.depthTexture,dt=st&&st.isDepthTexture?st.type:null,at=g(b.stencilBuffer,dt),Tt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=ht(b);_t(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,at,b.width,b.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,w)}else{let st=b.textures;for(let dt=0;dt<st.length;dt++){let at=st[dt],Tt=r.convert(at.format,at.colorSpace),rt=r.convert(at.type),vt=_(at.internalFormat,Tt,rt,at.colorSpace),Ft=ht(b);j&&_t(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,vt,b.width,b.height):_t(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,vt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,vt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(b.depthTexture);st.__renderTarget=b,(!st.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let dt=st.__webglTexture,at=ht(b);if(b.depthTexture.format===xr)_t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(b.depthTexture.format===Er)_t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function nt(w){let b=n.get(w),j=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let st=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",dt)};st.addEventListener("dispose",dt),b.__depthDisposeCallback=dt}b.__boundDepthTexture=st}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");ut(b.__webglFramebuffer,w)}else if(j){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),V(b.__webglDepthbuffer[st],w,!1);else{let dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),V(b.__webglDepthbuffer,w,!1);else{let st=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(w,b,j){let st=n.get(w);b!==void 0&&H(st.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&nt(w)}function tt(w){let b=w.texture,j=n.get(w),st=n.get(b);w.addEventListener("dispose",D);let dt=w.textures,at=w.isWebGLCubeRenderTarget===!0,Tt=dt.length>1;if(Tt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,o.memory.textures++),at){j.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0){j.__webglFramebuffer[rt]=[];for(let vt=0;vt<b.mipmaps.length;vt++)j.__webglFramebuffer[rt][vt]=i.createFramebuffer()}else j.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){j.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)j.__webglFramebuffer[rt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let rt=0,vt=dt.length;rt<vt;rt++){let Ft=n.get(dt[rt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&_t(w)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let rt=0;rt<dt.length;rt++){let vt=dt[rt];j.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let Ft=r.convert(vt.format,vt.colorSpace),ct=r.convert(vt.type),wt=_(vt.internalFormat,Ft,ct,vt.colorSpace,w.isXRRenderTarget===!0),Pt=ht(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,wt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,j.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),V(j.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),S(i.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)H(j.__webglFramebuffer[rt][vt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt);else H(j.__webglFramebuffer[rt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);x(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,vt=dt.length;rt<vt;rt++){let Ft=dt[rt],ct=n.get(Ft);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),S(i.TEXTURE_2D,Ft),H(j.__webglFramebuffer,w,Ft,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),x(Ft)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(rt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,st.__webglTexture),S(rt,b),b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)H(j.__webglFramebuffer[vt],w,b,i.COLOR_ATTACHMENT0,rt,vt);else H(j.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,rt,0);x(b)&&f(rt),e.unbindTexture()}w.depthBuffer&&nt(w)}function W(w){let b=w.textures;for(let j=0,st=b.length;j<st;j++){let dt=b[j];if(x(dt)){let at=A(w),Tt=n.get(dt).__webglTexture;e.bindTexture(at,Tt),f(at),e.unbindTexture()}}}let Z=[],I=[];function ft(w){if(w.samples>0){if(_t(w)===!1){let b=w.textures,j=w.width,st=w.height,dt=i.COLOR_BUFFER_BIT,at=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(w),rt=b.length>1;if(rt)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);let Ft=n.get(b[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,j,st,0,0,j,st,dt,i.NEAREST),c===!0&&(Z.length=0,I.length=0,Z.push(i.COLOR_ATTACHMENT0+vt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Z.push(at),I.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);let Ft=n.get(b[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ht(w){return Math.min(s.maxSamples,w.samples)}function _t(w){let b=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Mt(w){let b=o.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function Ct(w,b){let j=w.colorSpace,st=w.format,dt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||j!==mi&&j!==Vi&&(Pe.getTransfer(j)===Ye?(st!==ui||dt!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),b}function St(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=R,this.rebindTextures=it,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=H,this.useMultisampledRTT=_t}function vg(i,t){function e(n,s=Vi){let r,o=Pe.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.BYTE;if(n===Au)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Gi)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===ui)return i.RGBA;if(n===Iu)return i.LUMINANCE;if(n===Lu)return i.LUMINANCE_ALPHA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===th)return i.RED_INTEGER;if(n===Du)return i.RG;if(n===eh)return i.RG_INTEGER;if(n===nh)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Wc||n===qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===Yc)return o===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kc||n===$c||n===Jc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===ll||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ia)return o===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uu||n===ul||n===fl||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pl=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},dn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),f=this._getHandJoint(l,M);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,v=.005;l.inputState.pinching&&u>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_g=`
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

}`,Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ii,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:yg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ll=class extends Ss{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,v=null,M=new Il,x=e.getContextAttributes(),f=null,A=null,_=[],g=[],L=new It,C=null,D=new Nn;D.viewport=new ke;let k=new Nn;k.viewport=new ke;let m=[D,k],y=new Pl,T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let F=_[E];return F===void 0&&(F=new to,_[E]=F),F.getTargetRaySpace()},this.getControllerGrip=function(E){let F=_[E];return F===void 0&&(F=new to,_[E]=F),F.getGripSpace()},this.getHand=function(E){let F=_[E];return F===void 0&&(F=new to,_[E]=F),F.getHandSpace()};function P(E){let F=g.indexOf(E.inputSource);if(F===-1)return;let H=_[F];H!==void 0&&(H.update(E.inputSource,E.frame,l||o),H.dispatchEvent({type:E.type,data:E.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let E=0;E<_.length;E++){let F=g[E];F!==null&&(g[E]=null,_[E].disconnect(F))}T=null,N=null,M.reset(),t.setRenderTarget(f),d=null,u=null,p=null,s=null,A=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(E){l=E},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let F={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new xn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let F=null,H=null,V=null;x.depth&&(V=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=x.stencil?Er:xr,H=x.stencil?wr:qi);let ut={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};p=new XRWebGLBinding(s,e),u=p.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new xn(u.textureWidth,u.textureHeight,{format:ui,type:Di,depthTexture:new Hs(u.textureWidth,u.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function G(E){for(let F=0;F<E.removed.length;F++){let H=E.removed[F],V=g.indexOf(H);V>=0&&(g[V]=null,_[V].disconnect(H))}for(let F=0;F<E.added.length;F++){let H=E.added[F],V=g.indexOf(H);if(V===-1){for(let nt=0;nt<_.length;nt++)if(nt>=g.length){g.push(H),V=nt;break}else if(g[nt]===null){g[nt]=H,V=nt;break}if(V===-1)break}let ut=_[V];ut&&ut.connect(H)}}let z=new Q,Y=new Q;function R(E,F,H){z.setFromMatrixPosition(F.matrixWorld),Y.setFromMatrixPosition(H.matrixWorld);let V=z.distanceTo(Y),ut=F.projectionMatrix.elements,nt=H.projectionMatrix.elements,it=ut[14]/(ut[10]-1),tt=ut[14]/(ut[10]+1),W=(ut[9]+1)/ut[5],Z=(ut[9]-1)/ut[5],I=(ut[8]-1)/ut[0],ft=(nt[8]+1)/nt[0],ht=it*I,_t=it*ft,Mt=V/(-I+ft),Ct=Mt*-I;if(F.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(Ct),E.translateZ(Mt),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),ut[10]===-1)E.projectionMatrix.copy(F.projectionMatrix),E.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let St=it+Mt,w=tt+Mt,b=ht-Ct,j=_t+(V-Ct),st=W*tt/w*St,dt=Z*tt/w*St;E.projectionMatrix.makePerspective(b,j,st,dt,St,w),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function X(E,F){F===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(F.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let F=E.near,H=E.far;M.texture!==null&&(M.depthNear>0&&(F=M.depthNear),M.depthFar>0&&(H=M.depthFar)),y.near=k.near=D.near=F,y.far=k.far=D.far=H,(T!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,N=y.far),D.layers.mask=E.layers.mask|2,k.layers.mask=E.layers.mask|4,y.layers.mask=D.layers.mask|k.layers.mask;let V=E.parent,ut=y.cameras;X(y,V);for(let nt=0;nt<ut.length;nt++)X(ut[nt],V);ut.length===2?R(y,D,k):y.projectionMatrix.copy(D.projectionMatrix),q(E,y,V)};function q(E,F,H){H===null?E.matrix.copy(F.matrixWorld):(E.matrix.copy(H.matrixWorld),E.matrix.invert(),E.matrix.multiply(F.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(F.projectionMatrix),E.projectionMatrixInverse.copy(F.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=ml*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(E){c=E,u!==null&&(u.fixedFoveation=E),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=E)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let $=null;function S(E,F){if(h=F.getViewerPose(l||o),v=F,h!==null){let H=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let V=!1;H.length!==y.cameras.length&&(y.cameras.length=0,V=!0);for(let nt=0;nt<H.length;nt++){let it=H[nt],tt=null;if(d!==null)tt=d.getViewport(it);else{let Z=p.getViewSubImage(u,it);tt=Z.viewport,nt===0&&(t.setRenderTargetTextures(A,Z.colorTexture,u.ignoreDepthValues?void 0:Z.depthStencilTexture),t.setRenderTarget(A))}let W=m[nt];W===void 0&&(W=new Nn,W.layers.enable(nt),W.viewport=new ke,m[nt]=W),W.matrix.fromArray(it.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(it.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(tt.x,tt.y,tt.width,tt.height),nt===0&&(y.matrix.copy(W.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),V===!0&&y.cameras.push(W)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let nt=p.getDepthInformation(H[0]);nt&&nt.isValid&&nt.texture&&M.init(t,nt,s.renderState)}}for(let H=0;H<_.length;H++){let V=g[H],ut=_[H];V!==null&&ut!==void 0&&ut.update(V,F,l||o)}$&&$(E,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),v=null}let B=new Bu;B.setAnimationLoop(S),this.setAnimationLoop=function(E){$=E},this.dispose=function(){}}},Ns=new di,Mg=new le;function bg(i,t){function e(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,ku(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,A,_,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(x,f):f.isMeshToonMaterial?(r(x,f),p(x,f)):f.isMeshPhongMaterial?(r(x,f),h(x,f)):f.isMeshStandardMaterial?(r(x,f),u(x,f),f.isMeshPhysicalMaterial&&d(x,f,g)):f.isMeshMatcapMaterial?(r(x,f),v(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),M(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?c(x,f,A,_):f.isSpriteMaterial?l(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,e(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Wn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,e(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Wn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,e(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,e(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let A=t.get(f),_=A.envMap,g=A.envMapRotation;_&&(x.envMap.value=_,Ns.copy(g),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),x.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Ns)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,A,_){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*A,x.scale.value=_*.5,f.map&&(x.map.value=f.map,e(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function l(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function p(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function u(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function d(x,f,A){x.ior.value=f.ior,f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Wn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,f){f.matcap&&(x.matcap.value=f.matcap)}function M(x,f){let A=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,_){let g=_.program;n.uniformBlockBinding(A,g)}function l(A,_){let g=s[A.id];g===void 0&&(v(A),g=h(A),s[A.id]=g,A.addEventListener("dispose",x));let L=_.program;n.updateUBOMapping(A,L);let C=t.render.frame;r[A.id]!==C&&(u(A),r[A.id]=C)}function h(A){let _=p();A.__bindingPointIndex=_;let g=i.createBuffer(),L=A.__size,C=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,g),g}function p(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let _=s[A.id],g=A.uniforms,L=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,D=g.length;C<D;C++){let k=Array.isArray(g[C])?g[C]:[g[C]];for(let m=0,y=k.length;m<y;m++){let T=k[m];if(d(T,C,m,L)===!0){let N=T.__offset,P=Array.isArray(T.value)?T.value:[T.value],U=0;for(let G=0;G<P.length;G++){let z=P[G],Y=M(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,N+U,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,_,g,L){let C=A.value,D=_+"_"+g;if(L[D]===void 0)return typeof C=="number"||typeof C=="boolean"?L[D]=C:L[D]=C.clone(),!0;{let k=L[D];if(typeof C=="number"||typeof C=="boolean"){if(k!==C)return L[D]=C,!0}else if(k.equals(C)===!1)return k.copy(C),!0}return!1}function v(A){let _=A.uniforms,g=0,L=16;for(let D=0,k=_.length;D<k;D++){let m=Array.isArray(_[D])?_[D]:[_[D]];for(let y=0,T=m.length;y<T;y++){let N=m[y],P=Array.isArray(N.value)?N.value:[N.value];for(let U=0,G=P.length;U<G;U++){let z=P[U],Y=M(z),R=g%L,X=R%Y.boundary,q=R+X;g+=X,q!==0&&L-q<Y.storage&&(g+=L-q),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=g,g+=Y.storage}}}let C=g%L;return C>0&&(g+=L-C),A.__size=g,A.__cache={},this}function M(A){let _={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(_.boundary=4,_.storage=4):A.isVector2?(_.boundary=8,_.storage=8):A.isVector3||A.isColor?(_.boundary=16,_.storage=12):A.isVector4?(_.boundary=16,_.storage=16):A.isMatrix3?(_.boundary=48,_.storage=48):A.isMatrix4?(_.boundary=64,_.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),_}function x(A){let _=A.target;_.removeEventListener("dispose",x);let g=o.indexOf(_.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var va=class{constructor(t={}){let{canvas:e=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),M=new Int32Array(4),x=null,f=null,A=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ni,this.toneMapping=Wi,this.toneMappingExposure=1;let g=this,L=!1,C=0,D=0,k=null,m=-1,y=null,T=new ke,N=new ke,P=null,U=new ae(0),G=0,z=e.width,Y=e.height,R=1,X=null,q=null,$=new ke(0,0,z,Y),S=new ke(0,0,z,Y),B=!1,E=new ma,F=!1,H=!1,V=new le,ut=new le,nt=new Q,it=new ke,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function Z(){return k===null?R:1}let I=n;function ft(O,lt){return e.getContext(O,lt)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),I===null){let lt="webgl2";if(I=ft(lt,O),I===null)throw ft(lt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let ht,_t,Mt,Ct,St,w,b,j,st,dt,at,Tt,rt,vt,Ft,ct,wt,Pt,Xt,zt,ce,te,Dt,J;function At(){ht=new km(I),ht.init(),te=new vg(I,ht),_t=new Dm(I,ht,t,te),Mt=new pg(I,ht),_t.reverseDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),Ct=new Vm(I),St=new eg,w=new gg(I,ht,Mt,St,_t,te,Ct),b=new Nm(g),j=new Om(g),st=new Kd(I),Dt=new Im(I,st),dt=new Bm(I,st,Ct,Dt),at=new Wm(I,dt,st,Ct),Xt=new Gm(I,_t,w),ct=new Um(St),Tt=new tg(g,b,j,ht,_t,Dt,ct),rt=new bg(g,St),vt=new ig,Ft=new lg(ht),Pt=new Pm(g,b,j,Mt,at,d,c),wt=new fg(g,at,_t),J=new Sg(I,Ct,_t,Mt),zt=new Lm(I,ht,Ct),ce=new Hm(I,ht,Ct),Ct.programs=Tt.programs,g.capabilities=_t,g.extensions=ht,g.properties=St,g.renderLists=vt,g.shadowMap=wt,g.state=Mt,g.info=Ct}At();let xt=new Ll(g,I);this.xr=xt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let O=ht.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=ht.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(O){O!==void 0&&(R=O,this.setSize(z,Y,!1))},this.getSize=function(O){return O.set(z,Y)},this.setSize=function(O,lt,yt=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=O,Y=lt,e.width=Math.floor(O*R),e.height=Math.floor(lt*R),yt===!0&&(e.style.width=O+"px",e.style.height=lt+"px"),this.setViewport(0,0,O,lt)},this.getDrawingBufferSize=function(O){return O.set(z*R,Y*R).floor()},this.setDrawingBufferSize=function(O,lt,yt){z=O,Y=lt,R=yt,e.width=Math.floor(O*yt),e.height=Math.floor(lt*yt),this.setViewport(0,0,O,lt)},this.getCurrentViewport=function(O){return O.copy(T)},this.getViewport=function(O){return O.copy($)},this.setViewport=function(O,lt,yt,mt){O.isVector4?$.set(O.x,O.y,O.z,O.w):$.set(O,lt,yt,mt),Mt.viewport(T.copy($).multiplyScalar(R).round())},this.getScissor=function(O){return O.copy(S)},this.setScissor=function(O,lt,yt,mt){O.isVector4?S.set(O.x,O.y,O.z,O.w):S.set(O,lt,yt,mt),Mt.scissor(N.copy(S).multiplyScalar(R).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(O){Mt.setScissorTest(B=O)},this.setOpaqueSort=function(O){X=O},this.setTransparentSort=function(O){q=O},this.getClearColor=function(O){return O.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(O=!0,lt=!0,yt=!0){let mt=0;if(O){let ot=!1;if(k!==null){let Rt=k.texture.format;ot=Rt===nh||Rt===eh||Rt===th}if(ot){let Rt=k.texture.type,Gt=Rt===Di||Rt===qi||Rt===so||Rt===wr||Rt===jl||Rt===Ql,Zt=Pt.getClearColor(),Yt=Pt.getClearAlpha(),ee=Zt.r,he=Zt.g,Kt=Zt.b;Gt?(v[0]=ee,v[1]=he,v[2]=Kt,v[3]=Yt,I.clearBufferuiv(I.COLOR,0,v)):(M[0]=ee,M[1]=he,M[2]=Kt,M[3]=Yt,I.clearBufferiv(I.COLOR,0,M))}else mt|=I.COLOR_BUFFER_BIT}lt&&(mt|=I.DEPTH_BUFFER_BIT),yt&&(mt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),vt.dispose(),Ft.dispose(),St.dispose(),b.dispose(),j.dispose(),at.dispose(),Dt.dispose(),J.dispose(),Tt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",sn),xt.removeEventListener("sessionend",jn),Kn.stop()};function bt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let O=Ct.autoReset,lt=wt.enabled,yt=wt.autoUpdate,mt=wt.needsUpdate,ot=wt.type;At(),Ct.autoReset=O,wt.enabled=lt,wt.autoUpdate=yt,wt.needsUpdate=mt,wt.type=ot}function Vt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function jt(O){let lt=O.target;lt.removeEventListener("dispose",jt),oe(lt)}function oe(O){ze(O),St.remove(O)}function ze(O){let lt=St.get(O).programs;lt!==void 0&&(lt.forEach(function(yt){Tt.releaseProgram(yt)}),O.isShaderMaterial&&Tt.releaseShaderCache(O))}this.renderBufferDirect=function(O,lt,yt,mt,ot,Rt){lt===null&&(lt=tt);let Gt=ot.isMesh&&ot.matrixWorld.determinant()<0,Zt=Ji(O,lt,yt,mt,ot);Mt.setMaterial(mt,Gt);let Yt=yt.index,ee=1;if(mt.wireframe===!0){if(Yt=dt.getWireframeAttribute(yt),Yt===void 0)return;ee=2}let he=yt.drawRange,Kt=yt.attributes.position,Me=he.start*ee,Re=(he.start+he.count)*ee;Rt!==null&&(Me=Math.max(Me,Rt.start*ee),Re=Math.min(Re,(Rt.start+Rt.count)*ee)),Yt!==null?(Me=Math.max(Me,0),Re=Math.min(Re,Yt.count)):Kt!=null&&(Me=Math.max(Me,0),Re=Math.min(Re,Kt.count));let be=Re-Me;if(be<0||be===1/0)return;Dt.setup(ot,mt,Zt,yt,Yt);let Sn,ue=zt;if(Yt!==null&&(Sn=st.get(Yt),ue=ce,ue.setIndex(Sn)),ot.isMesh)mt.wireframe===!0?(Mt.setLineWidth(mt.wireframeLinewidth*Z()),ue.setMode(I.LINES)):ue.setMode(I.TRIANGLES);else if(ot.isLine){let $t=mt.linewidth;$t===void 0&&($t=1),Mt.setLineWidth($t*Z()),ot.isLineSegments?ue.setMode(I.LINES):ot.isLineLoop?ue.setMode(I.LINE_LOOP):ue.setMode(I.LINE_STRIP)}else ot.isPoints?ue.setMode(I.POINTS):ot.isSprite&&ue.setMode(I.TRIANGLES);if(ot.isBatchedMesh)if(ot._multiDrawInstances!==null)ue.renderMultiDrawInstances(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount,ot._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ue.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let $t=ot._multiDrawStarts,et=ot._multiDrawCounts,pt=ot._multiDrawCount,Et=Yt?st.get(Yt).bytesPerElement:1,Lt=St.get(mt).currentProgram.getUniforms();for(let kt=0;kt<pt;kt++)Lt.setValue(I,"_gl_DrawID",kt),ue.render($t[kt]/Et,et[kt])}else if(ot.isInstancedMesh)ue.renderInstances(Me,be,ot.count);else if(yt.isInstancedBufferGeometry){let $t=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,et=Math.min(yt.instanceCount,$t);ue.renderInstances(Me,be,et)}else ue.render(Me,be)};function ge(O,lt,yt){O.transparent===!0&&O.side===Fn&&O.forceSinglePass===!1?(O.side=Wn,O.needsUpdate=!0,ie(O,lt,yt),O.side=Ms,O.needsUpdate=!0,ie(O,lt,yt),O.side=Fn):ie(O,lt,yt)}this.compile=function(O,lt,yt=null){yt===null&&(yt=O),f=Ft.get(yt),f.init(lt),_.push(f),yt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(lt.layers)&&(f.pushLight(ot),ot.castShadow&&f.pushShadow(ot))}),O!==yt&&O.traverseVisible(function(ot){ot.isLight&&ot.layers.test(lt.layers)&&(f.pushLight(ot),ot.castShadow&&f.pushShadow(ot))}),f.setupLights();let mt=new Set;return O.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Rt=ot.material;if(Rt)if(Array.isArray(Rt))for(let Gt=0;Gt<Rt.length;Gt++){let Zt=Rt[Gt];ge(Zt,yt,ot),mt.add(Zt)}else ge(Rt,yt,ot),mt.add(Rt)}),_.pop(),f=null,mt},this.compileAsync=function(O,lt,yt=null){let mt=this.compile(O,lt,yt);return new Promise(ot=>{function Rt(){if(mt.forEach(function(Gt){St.get(Gt).currentProgram.isReady()&&mt.delete(Gt)}),mt.size===0){ot(O);return}setTimeout(Rt,10)}ht.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let tn=null;function Dn(O){tn&&tn(O)}function sn(){Kn.stop()}function jn(){Kn.start()}let Kn=new Bu;Kn.setAnimationLoop(Dn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(O){tn=O,xt.setAnimationLoop(O),O===null?Kn.stop():Kn.start()},xt.addEventListener("sessionstart",sn),xt.addEventListener("sessionend",jn),this.render=function(O,lt){if(lt!==void 0&&lt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),lt.parent===null&&lt.matrixWorldAutoUpdate===!0&&lt.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(lt),lt=xt.getCamera()),O.isScene===!0&&O.onBeforeRender(g,O,lt,k),f=Ft.get(O,_.length),f.init(lt),_.push(f),ut.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),E.setFromProjectionMatrix(ut),H=this.localClippingEnabled,F=ct.init(this.clippingPlanes,H),x=vt.get(O,A.length),x.init(),A.push(x),xt.enabled===!0&&xt.isPresenting===!0){let Rt=g.xr.getDepthSensingMesh();Rt!==null&&bi(Rt,lt,-1/0,g.sortObjects)}bi(O,lt,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(X,q),W=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,W&&Pt.addToRenderList(x,O),this.info.render.frame++,F===!0&&ct.beginShadows();let yt=f.state.shadowsArray;wt.render(yt,O,lt),F===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let mt=x.opaque,ot=x.transmissive;if(f.setupLights(),lt.isArrayCamera){let Rt=lt.cameras;if(ot.length>0)for(let Gt=0,Zt=Rt.length;Gt<Zt;Gt++){let Yt=Rt[Gt];$i(mt,ot,O,Yt)}W&&Pt.render(O);for(let Gt=0,Zt=Rt.length;Gt<Zt;Gt++){let Yt=Rt[Gt];Si(x,O,Yt,Yt.viewport)}}else ot.length>0&&$i(mt,ot,O,lt),W&&Pt.render(O),Si(x,O,lt);k!==null&&(w.updateMultisampleRenderTarget(k),w.updateRenderTargetMipmap(k)),O.isScene===!0&&O.onAfterRender(g,O,lt),Dt.resetDefaultState(),m=-1,y=null,_.pop(),_.length>0?(f=_[_.length-1],F===!0&&ct.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?x=A[A.length-1]:x=null};function bi(O,lt,yt,mt){if(O.visible===!1)return;if(O.layers.test(lt.layers)){if(O.isGroup)yt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(lt);else if(O.isLight)f.pushLight(O),O.castShadow&&f.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||E.intersectsSprite(O)){mt&&it.setFromMatrixPosition(O.matrixWorld).applyMatrix4(ut);let Gt=at.update(O),Zt=O.material;Zt.visible&&x.push(O,Gt,Zt,yt,it.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||E.intersectsObject(O))){let Gt=at.update(O),Zt=O.material;if(mt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),it.copy(O.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),it.copy(Gt.boundingSphere.center)),it.applyMatrix4(O.matrixWorld).applyMatrix4(ut)),Array.isArray(Zt)){let Yt=Gt.groups;for(let ee=0,he=Yt.length;ee<he;ee++){let Kt=Yt[ee],Me=Zt[Kt.materialIndex];Me&&Me.visible&&x.push(O,Gt,Me,yt,it.z,Kt)}}else Zt.visible&&x.push(O,Gt,Zt,yt,it.z,null)}}let Rt=O.children;for(let Gt=0,Zt=Rt.length;Gt<Zt;Gt++)bi(Rt[Gt],lt,yt,mt)}function Si(O,lt,yt,mt){let ot=O.opaque,Rt=O.transmissive,Gt=O.transparent;f.setupLightsView(yt),F===!0&&ct.setGlobalState(g.clippingPlanes,yt),mt&&Mt.viewport(T.copy(mt)),ot.length>0&&Oe(ot,lt,yt),Rt.length>0&&Oe(Rt,lt,yt),Gt.length>0&&Oe(Gt,lt,yt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function $i(O,lt,yt,mt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[mt.id]===void 0&&(f.state.transmissionRenderTarget[mt.id]=new xn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?zi:Di,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));let Rt=f.state.transmissionRenderTarget[mt.id],Gt=mt.viewport||T;Rt.setSize(Gt.z,Gt.w);let Zt=g.getRenderTarget();g.setRenderTarget(Rt),g.getClearColor(U),G=g.getClearAlpha(),G<1&&g.setClearColor(16777215,.5),g.clear(),W&&Pt.render(yt);let Yt=g.toneMapping;g.toneMapping=Wi;let ee=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),f.setupLightsView(mt),F===!0&&ct.setGlobalState(g.clippingPlanes,mt),Oe(O,yt,mt),w.updateMultisampleRenderTarget(Rt),w.updateRenderTargetMipmap(Rt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Kt=0,Me=lt.length;Kt<Me;Kt++){let Re=lt[Kt],be=Re.object,Sn=Re.geometry,ue=Re.material,$t=Re.group;if(ue.side===Fn&&be.layers.test(mt.layers)){let et=ue.side;ue.side=Wn,ue.needsUpdate=!0,Qn(be,yt,mt,Sn,ue,$t),ue.side=et,ue.needsUpdate=!0,he=!0}}he===!0&&(w.updateMultisampleRenderTarget(Rt),w.updateRenderTargetMipmap(Rt))}g.setRenderTarget(Zt),g.setClearColor(U,G),ee!==void 0&&(mt.viewport=ee),g.toneMapping=Yt}function Oe(O,lt,yt){let mt=lt.isScene===!0?lt.overrideMaterial:null;for(let ot=0,Rt=O.length;ot<Rt;ot++){let Gt=O[ot],Zt=Gt.object,Yt=Gt.geometry,ee=mt===null?Gt.material:mt,he=Gt.group;Zt.layers.test(yt.layers)&&Qn(Zt,lt,yt,Yt,ee,he)}}function Qn(O,lt,yt,mt,ot,Rt){O.onBeforeRender(g,lt,yt,mt,ot,Rt),O.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ot.onBeforeRender(g,lt,yt,mt,O,Rt),ot.transparent===!0&&ot.side===Fn&&ot.forceSinglePass===!1?(ot.side=Wn,ot.needsUpdate=!0,g.renderBufferDirect(yt,lt,mt,ot,O,Rt),ot.side=Ms,ot.needsUpdate=!0,g.renderBufferDirect(yt,lt,mt,ot,O,Rt),ot.side=Fn):g.renderBufferDirect(yt,lt,mt,ot,O,Rt),O.onAfterRender(g,lt,yt,mt,ot,Rt)}function ie(O,lt,yt){lt.isScene!==!0&&(lt=tt);let mt=St.get(O),ot=f.state.lights,Rt=f.state.shadowsArray,Gt=ot.state.version,Zt=Tt.getParameters(O,ot.state,Rt,lt,yt),Yt=Tt.getProgramCacheKey(Zt),ee=mt.programs;mt.environment=O.isMeshStandardMaterial?lt.environment:null,mt.fog=lt.fog,mt.envMap=(O.isMeshStandardMaterial?j:b).get(O.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&O.envMap===null?lt.environmentRotation:O.envMapRotation,ee===void 0&&(O.addEventListener("dispose",jt),ee=new Map,mt.programs=ee);let he=ee.get(Yt);if(he!==void 0){if(mt.currentProgram===he&&mt.lightsStateVersion===Gt)return De(O,Zt),he}else Zt.uniforms=Tt.getUniforms(O),O.onBeforeCompile(Zt,g),he=Tt.acquireProgram(Zt,Yt),ee.set(Yt,he),mt.uniforms=Zt.uniforms;let Kt=mt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Kt.clippingPlanes=ct.uniform),De(O,Zt),mt.needsLights=Ai(O),mt.lightsStateVersion=Gt,mt.needsLights&&(Kt.ambientLightColor.value=ot.state.ambient,Kt.lightProbe.value=ot.state.probe,Kt.directionalLights.value=ot.state.directional,Kt.directionalLightShadows.value=ot.state.directionalShadow,Kt.spotLights.value=ot.state.spot,Kt.spotLightShadows.value=ot.state.spotShadow,Kt.rectAreaLights.value=ot.state.rectArea,Kt.ltc_1.value=ot.state.rectAreaLTC1,Kt.ltc_2.value=ot.state.rectAreaLTC2,Kt.pointLights.value=ot.state.point,Kt.pointLightShadows.value=ot.state.pointShadow,Kt.hemisphereLights.value=ot.state.hemi,Kt.directionalShadowMap.value=ot.state.directionalShadowMap,Kt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Kt.spotShadowMap.value=ot.state.spotShadowMap,Kt.spotLightMatrix.value=ot.state.spotLightMatrix,Kt.spotLightMap.value=ot.state.spotLightMap,Kt.pointShadowMap.value=ot.state.pointShadowMap,Kt.pointShadowMatrix.value=ot.state.pointShadowMatrix),mt.currentProgram=he,mt.uniformsList=null,he}function Je(O){if(O.uniformsList===null){let lt=O.currentProgram.getUniforms();O.uniformsList=_r.seqWithValue(lt.seq,O.uniforms)}return O.uniformsList}function De(O,lt){let yt=St.get(O);yt.outputColorSpace=lt.outputColorSpace,yt.batching=lt.batching,yt.batchingColor=lt.batchingColor,yt.instancing=lt.instancing,yt.instancingColor=lt.instancingColor,yt.instancingMorph=lt.instancingMorph,yt.skinning=lt.skinning,yt.morphTargets=lt.morphTargets,yt.morphNormals=lt.morphNormals,yt.morphColors=lt.morphColors,yt.morphTargetsCount=lt.morphTargetsCount,yt.numClippingPlanes=lt.numClippingPlanes,yt.numIntersection=lt.numClipIntersection,yt.vertexAlphas=lt.vertexAlphas,yt.vertexTangents=lt.vertexTangents,yt.toneMapping=lt.toneMapping}function Ji(O,lt,yt,mt,ot){lt.isScene!==!0&&(lt=tt),w.resetTextureUnits();let Rt=lt.fog,Gt=mt.isMeshStandardMaterial?lt.environment:null,Zt=k===null?g.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:mi,Yt=(mt.isMeshStandardMaterial?j:b).get(mt.envMap||Gt),ee=mt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,he=!!yt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),Kt=!!yt.morphAttributes.position,Me=!!yt.morphAttributes.normal,Re=!!yt.morphAttributes.color,be=Wi;mt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(be=g.toneMapping);let Sn=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,ue=Sn!==void 0?Sn.length:0,$t=St.get(mt),et=f.state.lights;if(F===!0&&(H===!0||O!==y)){let Qt=O===y&&mt.id===m;ct.setState(mt,O,Qt)}let pt=!1;mt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==et.state.version||$t.outputColorSpace!==Zt||ot.isBatchedMesh&&$t.batching===!1||!ot.isBatchedMesh&&$t.batching===!0||ot.isBatchedMesh&&$t.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&$t.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&$t.instancing===!1||!ot.isInstancedMesh&&$t.instancing===!0||ot.isSkinnedMesh&&$t.skinning===!1||!ot.isSkinnedMesh&&$t.skinning===!0||ot.isInstancedMesh&&$t.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&$t.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&$t.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&$t.instancingMorph===!1&&ot.morphTexture!==null||$t.envMap!==Yt||mt.fog===!0&&$t.fog!==Rt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ct.numPlanes||$t.numIntersection!==ct.numIntersection)||$t.vertexAlphas!==ee||$t.vertexTangents!==he||$t.morphTargets!==Kt||$t.morphNormals!==Me||$t.morphColors!==Re||$t.toneMapping!==be||$t.morphTargetsCount!==ue)&&(pt=!0):(pt=!0,$t.__version=mt.version);let Et=$t.currentProgram;pt===!0&&(Et=ie(mt,lt,ot));let Lt=!1,kt=!1,Jt=!1,Bt=Et.getUniforms(),se=$t.uniforms;if(Mt.useProgram(Et.program)&&(Lt=!0,kt=!0,Jt=!0),mt.id!==m&&(m=mt.id,kt=!0),Lt||y!==O){Mt.buffers.depth.getReversed()?(V.copy(O.projectionMatrix),Td(V),Ad(V),Bt.setValue(I,"projectionMatrix",V)):Bt.setValue(I,"projectionMatrix",O.projectionMatrix),Bt.setValue(I,"viewMatrix",O.matrixWorldInverse);let qe=Bt.map.cameraPosition;qe!==void 0&&qe.setValue(I,nt.setFromMatrixPosition(O.matrixWorld)),_t.logarithmicDepthBuffer&&Bt.setValue(I,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&Bt.setValue(I,"isOrthographic",O.isOrthographicCamera===!0),y!==O&&(y=O,kt=!0,Jt=!0)}if(ot.isSkinnedMesh){Bt.setOptional(I,ot,"bindMatrix"),Bt.setOptional(I,ot,"bindMatrixInverse");let Qt=ot.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Bt.setValue(I,"boneTexture",Qt.boneTexture,w))}ot.isBatchedMesh&&(Bt.setOptional(I,ot,"batchingTexture"),Bt.setValue(I,"batchingTexture",ot._matricesTexture,w),Bt.setOptional(I,ot,"batchingIdTexture"),Bt.setValue(I,"batchingIdTexture",ot._indirectTexture,w),Bt.setOptional(I,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Bt.setValue(I,"batchingColorTexture",ot._colorsTexture,w));let ve=yt.morphAttributes;if((ve.position!==void 0||ve.normal!==void 0||ve.color!==void 0)&&Xt.update(ot,yt,Et),(kt||$t.receiveShadow!==ot.receiveShadow)&&($t.receiveShadow=ot.receiveShadow,Bt.setValue(I,"receiveShadow",ot.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(se.envMap.value=Yt,se.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&lt.environment!==null&&(se.envMapIntensity.value=lt.environmentIntensity),kt&&(Bt.setValue(I,"toneMappingExposure",g.toneMappingExposure),$t.needsLights&&en(se,Jt),Rt&&mt.fog===!0&&rt.refreshFogUniforms(se,Rt),rt.refreshMaterialUniforms(se,mt,R,Y,f.state.transmissionRenderTarget[O.id]),_r.upload(I,Je($t),se,w)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(_r.upload(I,Je($t),se,w),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&Bt.setValue(I,"center",ot.center),Bt.setValue(I,"modelViewMatrix",ot.modelViewMatrix),Bt.setValue(I,"normalMatrix",ot.normalMatrix),Bt.setValue(I,"modelMatrix",ot.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){let Qt=mt.uniformsGroups;for(let qe=0,Se=Qt.length;qe<Se;qe++){let fe=Qt[qe];J.update(fe,Et),J.bind(fe,Et)}}return Et}function en(O,lt){O.ambientLightColor.needsUpdate=lt,O.lightProbe.needsUpdate=lt,O.directionalLights.needsUpdate=lt,O.directionalLightShadows.needsUpdate=lt,O.pointLights.needsUpdate=lt,O.pointLightShadows.needsUpdate=lt,O.spotLights.needsUpdate=lt,O.spotLightShadows.needsUpdate=lt,O.rectAreaLights.needsUpdate=lt,O.hemisphereLights.needsUpdate=lt}function Ai(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(O,lt,yt){St.get(O.texture).__webglTexture=lt,St.get(O.depthTexture).__webglTexture=yt;let mt=St.get(O);mt.__hasExternalTextures=!0,mt.__autoAllocateDepthBuffer=yt===void 0,mt.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),mt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,lt){let yt=St.get(O);yt.__webglFramebuffer=lt,yt.__useDefaultFramebuffer=lt===void 0},this.setRenderTarget=function(O,lt=0,yt=0){k=O,C=lt,D=yt;let mt=!0,ot=null,Rt=!1,Gt=!1;if(O){let Yt=St.get(O);if(Yt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(I.FRAMEBUFFER,null),mt=!1;else if(Yt.__webglFramebuffer===void 0)w.setupRenderTarget(O);else if(Yt.__hasExternalTextures)w.rebindTextures(O,St.get(O.texture).__webglTexture,St.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Kt=O.depthTexture;if(Yt.__boundDepthTexture!==Kt){if(Kt!==null&&St.has(Kt)&&(O.width!==Kt.image.width||O.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(O)}}let ee=O.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Gt=!0);let he=St.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(he[lt])?ot=he[lt][yt]:ot=he[lt],Rt=!0):O.samples>0&&w.useMultisampledRTT(O)===!1?ot=St.get(O).__webglMultisampledFramebuffer:Array.isArray(he)?ot=he[yt]:ot=he,T.copy(O.viewport),N.copy(O.scissor),P=O.scissorTest}else T.copy($).multiplyScalar(R).floor(),N.copy(S).multiplyScalar(R).floor(),P=B;if(Mt.bindFramebuffer(I.FRAMEBUFFER,ot)&&mt&&Mt.drawBuffers(O,ot),Mt.viewport(T),Mt.scissor(N),Mt.setScissorTest(P),Rt){let Yt=St.get(O.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Yt.__webglTexture,yt)}else if(Gt){let Yt=St.get(O.texture),ee=lt||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,yt||0,ee)}m=-1},this.readRenderTargetPixels=function(O,lt,yt,mt,ot,Rt,Gt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=St.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Gt!==void 0&&(Zt=Zt[Gt]),Zt){Mt.bindFramebuffer(I.FRAMEBUFFER,Zt);try{let Yt=O.texture,ee=Yt.format,he=Yt.type;if(!_t.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}lt>=0&&lt<=O.width-mt&&yt>=0&&yt<=O.height-ot&&I.readPixels(lt,yt,mt,ot,te.convert(ee),te.convert(he),Rt)}finally{let Yt=k!==null?St.get(k).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(O,lt,yt,mt,ot,Rt,Gt){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=St.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Gt!==void 0&&(Zt=Zt[Gt]),Zt){let Yt=O.texture,ee=Yt.format,he=Yt.type;if(!_t.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(lt>=0&&lt<=O.width-mt&&yt>=0&&yt<=O.height-ot){Mt.bindFramebuffer(I.FRAMEBUFFER,Zt);let Kt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.bufferData(I.PIXEL_PACK_BUFFER,Rt.byteLength,I.STREAM_READ),I.readPixels(lt,yt,mt,ot,te.convert(ee),te.convert(he),0);let Me=k!==null?St.get(k).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Me);let Re=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ed(I,Re,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Rt),I.deleteBuffer(Kt),I.deleteSync(Re),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,lt=null,yt=0){O.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),lt=arguments[0]||null,O=arguments[1]);let mt=Math.pow(2,-yt),ot=Math.floor(O.image.width*mt),Rt=Math.floor(O.image.height*mt),Gt=lt!==null?lt.x:0,Zt=lt!==null?lt.y:0;w.setTexture2D(O,0),I.copyTexSubImage2D(I.TEXTURE_2D,yt,0,0,Gt,Zt,ot,Rt),Mt.unbindTexture()},this.copyTextureToTexture=function(O,lt,yt=null,mt=null,ot=0){O.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),mt=arguments[0]||null,O=arguments[1],lt=arguments[2],ot=arguments[3]||0,yt=null);let Rt,Gt,Zt,Yt,ee,he,Kt,Me,Re,be=O.isCompressedTexture?O.mipmaps[ot]:O.image;yt!==null?(Rt=yt.max.x-yt.min.x,Gt=yt.max.y-yt.min.y,Zt=yt.isBox3?yt.max.z-yt.min.z:1,Yt=yt.min.x,ee=yt.min.y,he=yt.isBox3?yt.min.z:0):(Rt=be.width,Gt=be.height,Zt=be.depth||1,Yt=0,ee=0,he=0),mt!==null?(Kt=mt.x,Me=mt.y,Re=mt.z):(Kt=0,Me=0,Re=0);let Sn=te.convert(lt.format),ue=te.convert(lt.type),$t;lt.isData3DTexture?(w.setTexture3D(lt,0),$t=I.TEXTURE_3D):lt.isDataArrayTexture||lt.isCompressedArrayTexture?(w.setTexture2DArray(lt,0),$t=I.TEXTURE_2D_ARRAY):(w.setTexture2D(lt,0),$t=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,lt.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,lt.unpackAlignment);let et=I.getParameter(I.UNPACK_ROW_LENGTH),pt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Et=I.getParameter(I.UNPACK_SKIP_PIXELS),Lt=I.getParameter(I.UNPACK_SKIP_ROWS),kt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,be.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,be.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yt),I.pixelStorei(I.UNPACK_SKIP_ROWS,ee),I.pixelStorei(I.UNPACK_SKIP_IMAGES,he);let Jt=O.isDataArrayTexture||O.isData3DTexture,Bt=lt.isDataArrayTexture||lt.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){let se=St.get(O),ve=St.get(lt),Qt=St.get(se.__renderTarget),qe=St.get(ve.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Se=0;Se<Zt;Se++)Jt&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(O).__webglTexture,ot,he+Se),O.isDepthTexture?(Bt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(lt).__webglTexture,ot,Re+Se),I.blitFramebuffer(Yt,ee,Rt,Gt,Kt,Me,Rt,Gt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Bt?I.copyTexSubImage3D($t,ot,Kt,Me,Re+Se,Yt,ee,Rt,Gt):I.copyTexSubImage2D($t,ot,Kt,Me,Re+Se,Yt,ee,Rt,Gt);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Bt?O.isDataTexture||O.isData3DTexture?I.texSubImage3D($t,ot,Kt,Me,Re,Rt,Gt,Zt,Sn,ue,be.data):lt.isCompressedArrayTexture?I.compressedTexSubImage3D($t,ot,Kt,Me,Re,Rt,Gt,Zt,Sn,be.data):I.texSubImage3D($t,ot,Kt,Me,Re,Rt,Gt,Zt,Sn,ue,be):O.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ot,Kt,Me,Rt,Gt,Sn,ue,be.data):O.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ot,Kt,Me,be.width,be.height,Sn,be.data):I.texSubImage2D(I.TEXTURE_2D,ot,Kt,Me,Rt,Gt,Sn,ue,be);I.pixelStorei(I.UNPACK_ROW_LENGTH,et),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Et),I.pixelStorei(I.UNPACK_SKIP_ROWS,Lt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kt),ot===0&&lt.generateMipmaps&&I.generateMipmap($t),Mt.unbindTexture()},this.copyTextureToTexture3D=function(O,lt,yt=null,mt=null,ot=0){return O.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),yt=arguments[0]||null,mt=arguments[1]||null,O=arguments[2],lt=arguments[3],ot=arguments[4]||0),jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,lt,yt,mt,ot)},this.initRenderTarget=function(O){St.get(O).__webglFramebuffer===void 0&&w.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?w.setTextureCube(O,0):O.isData3DTexture?w.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?w.setTexture2DArray(O,0):w.setTexture2D(O,0),Mt.unbindTexture()},this.resetState=function(){C=0,D=0,k=null,Mt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Yi=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Vs=class extends ii{constructor(t=null,e=1,n=1,s,r,o,a,c,l=fi,h=fi,p,u){super(null,o,a,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class extends zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new le,vu=new le,Zo=[],xu=new cs,wg=new le,$r=new Ge,Jr=new Bs,ls=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),xu.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Jr.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),vu.multiplyMatrices(n,pr),$r.matrixWorld=vu,$r.raycast(t,Zo);for(let o=0,a=Zo.length;o<a;o++){let c=Zo[o];c.instanceId=r,c.object=this,e.push(c)}Zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,po,Gi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gs=class extends ii{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new Q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new Q,s=[],r=[],o=[],a=new Q,c=new le;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new Q)}r[0]=new Q,o[0]=new Q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(Un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Un(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oo=class extends Ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*p+this.aX,l=u*p+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dl=class extends oo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+p)+(c-a)/p;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ko=new Q,Rc=new sh,Cc=new sh,Pc=new sh,ao=class extends Ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ko.subVectors(s[0],s[1]).add(s[0]),l=Ko);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ko),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(p),d),M=Math.pow(p.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);M<1e-4&&(M=1),v<1e-4&&(v=M),x<1e-4&&(x=M),Rc.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,v,M,x),Cc.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,v,M,x),Pc.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,v,M,x)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),Cc.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),Pc.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(Rc.calc(c),Cc.calc(c),Pc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Eg(i,t){let e=1-i;return e*e*t}function Tg(i,t){return 2*(1-i)*i*t}function Ag(i,t){return i*i*t}function eo(i,t,e,n){return Eg(i,t)+Tg(i,e)+Ag(i,n)}function Rg(i,t){let e=1-i;return e*e*e*t}function Cg(i,t){let e=1-i;return 3*e*e*i*t}function Pg(i,t){return 3*(1-i)*i*i*t}function Ig(i,t){return i*i*i*t}function no(i,t,e,n,s){return Rg(i,t)+Cg(i,e)+Pg(i,n)+Ig(i,s)}var xa=class extends Ti{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends Ti{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y),no(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends Ti{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Ti{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Ti{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Ti{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y),eo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(yu(a,c.x,l.x,h.x,p.x),yu(a,c.y,l.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:ao,CubicBezierCurve:xa,CubicBezierCurve3:Ul,EllipseCurve:oo,LineCurve:ya,LineCurve3:Nl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:Ma,SplineCurve:ba}),Fl=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Sa[s.type]().fromJSON(s))}return this}},wa=class extends Fl{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ya(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xa(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ba(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new oo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Rr=class i extends En{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Q,h=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let d=n+p/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hs=class i extends En{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],v=0,M=[],x=n/2,f=0;A(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function A(){let g=new Q,L=new Q,C=0,D=(e-t)/n;for(let k=0;k<=r;k++){let m=[],y=k/r,T=y*(e-t)+t;for(let N=0;N<=s;N++){let P=N/s,U=P*c+a,G=Math.sin(U),z=Math.cos(U);L.x=T*G,L.y=-y*n+x,L.z=T*z,p.push(L.x,L.y,L.z),g.set(G,D,z).normalize(),u.push(g.x,g.y,g.z),d.push(P,1-y),m.push(v++)}M.push(m)}for(let k=0;k<s;k++)for(let m=0;m<r;m++){let y=M[m][k],T=M[m+1][k],N=M[m+1][k+1],P=M[m][k+1];(t>0||m!==0)&&(h.push(y,T,P),C+=3),(e>0||m!==r-1)&&(h.push(T,N,P),C+=3)}l.addGroup(f,C,0),f+=C}function _(g){let L=v,C=new It,D=new Q,k=0,m=g===!0?t:e,y=g===!0?1:-1;for(let N=1;N<=s;N++)p.push(0,x*y,0),u.push(0,y,0),d.push(.5,.5),v++;let T=v;for(let N=0;N<=s;N++){let U=N/s*c+a,G=Math.cos(U),z=Math.sin(U);D.x=m*z,D.y=x*y,D.z=m*G,p.push(D.x,D.y,D.z),u.push(0,y,0),C.x=G*.5+.5,C.y=z*.5*y+.5,d.push(C.x,C.y),v++}for(let N=0;N<s;N++){let P=L+N,U=T+N;g===!0?h.push(U,U+1,P):h.push(U+1,U,P),k+=3}l.addGroup(f,k,g===!0?1:2),f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var us=class extends wa{constructor(t){super(t),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}},Lg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,p,u,d;if(n&&(r=zg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let v=e;v<s;v+=e)p=i[v],u=i[v+1],p<a&&(a=p),u<c&&(c=u),p>l&&(l=p),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return co(r,o,e,a,c,d,0),o}};function qu(i,t,e,n,s){let r,o;if(s===Zg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=_u(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=_u(r,i[r],i[r+1],o);return o&&La(o,o.next)&&(ho(o),o=o.next),o}function Ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(La(e,e.next)||an(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function co(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Vg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Ug(i,n,s,r):Dg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ho(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ng(Ws(i),t,e),co(i,t,e,n,s,r,2)):o===2&&Fg(i,t,e,n,s,r):co(Ws(i),t,e,n,s,r,1);break}}}function Dg(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,p=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=u&&v.y>=p&&v.y<=d&&gr(s,a,r,c,o,l,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Ug(i,t,e,n){let s=i.prev,r=i,o=i.next;if(an(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,p=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,v=h<p?h<u?h:u:p<u?p:u,M=a>c?a>l?a:l:c>l?c:l,x=h>p?h>u?h:u:p>u?p:u,f=zl(d,v,t,e,n),A=zl(M,x,t,e,n),_=i.prevZ,g=i.nextZ;for(;_&&_.z>=f&&g&&g.z<=A;){if(_.x>=d&&_.x<=M&&_.y>=v&&_.y<=x&&_!==s&&_!==o&&gr(a,h,c,p,l,u,_.x,_.y)&&an(_.prev,_,_.next)>=0||(_=_.prevZ,g.x>=d&&g.x<=M&&g.y>=v&&g.y<=x&&g!==s&&g!==o&&gr(a,h,c,p,l,u,g.x,g.y)&&an(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;_&&_.z>=f;){if(_.x>=d&&_.x<=M&&_.y>=v&&_.y<=x&&_!==s&&_!==o&&gr(a,h,c,p,l,u,_.x,_.y)&&an(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;g&&g.z<=A;){if(g.x>=d&&g.x<=M&&g.y>=v&&g.y<=x&&g!==s&&g!==o&&gr(a,h,c,p,l,u,g.x,g.y)&&an(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Ng(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!La(s,r)&&Xu(s,n,n.next,r)&&lo(s,r)&&lo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ho(n),ho(n.next),n=i=r),n=n.next}while(n!==i);return Ws(n)}function Fg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qg(o,a)){let c=Yu(o,a);o=Ws(o,o.next),c=Ws(c,c.next),co(o,t,e,n,s,r,0),co(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zg(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=qu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Wg(l));for(s.sort(Og),r=0;r<s.length;r++)e=kg(s[r],e);return e}function Og(i,t){return i.x-t.x}function kg(i,t){let e=Bg(i,t);if(!e)return t;let n=Yu(e,i);return Ws(n,n.next),Ws(e,e.next)}function Bg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,p;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&gr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(p=Math.abs(o-e.y)/(r-e.x),lo(e,i)&&(p<h||p===h&&(e.x>s.x||e.x===s.x&&Hg(s,e)))&&(s=e,h=p)),e=e.next;while(e!==a);return s}function Hg(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function Vg(i,t,e,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gg(s)}function Gg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xg(i,t)&&(lo(i,t)&&lo(t,i)&&Yg(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||La(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function La(i,t){return i.x===t.x&&i.y===t.y}function Xu(i,t,e,n){let s=Jo(an(i,t,e)),r=Jo(an(i,t,n)),o=Jo(an(e,n,i)),a=Jo(an(e,n,t));return!!(s!==r&&o!==a||s===0&&$o(i,e,t)||r===0&&$o(i,n,t)||o===0&&$o(e,i,n)||a===0&&$o(e,t,n))}function $o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function Xg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function Yg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yu(i,t){let e=new Ol(i.i,i.x,i.y),n=new Ol(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _u(i,t,e,n){let s=new Ol(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ol(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Li=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mu(t),bu(n,t);let o=t.length;e.forEach(Mu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,bu(n,e[c]);let a=Lg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Mu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Cr=class i extends En{constructor(t=new us([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Kg,_,g=!1,L,C,D,k;f&&(_=f.getSpacedPoints(h),g=!0,u=!1,L=f.computeFrenetFrames(h,!1),C=new Q,D=new Q,k=new Q),u||(x=0,d=0,v=0,M=0);let m=a.extractPoints(l),y=m.shape,T=m.holes;if(!Li.isClockWise(y)){y=y.reverse();for(let W=0,Z=T.length;W<Z;W++){let I=T[W];Li.isClockWise(I)&&(T[W]=I.reverse())}}let P=Li.triangulateShape(y,T),U=y;for(let W=0,Z=T.length;W<Z;W++){let I=T[W];y=y.concat(I)}function G(W,Z,I){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Z,I)}let z=y.length,Y=P.length;function R(W,Z,I){let ft,ht,_t,Mt=W.x-Z.x,Ct=W.y-Z.y,St=I.x-W.x,w=I.y-W.y,b=Mt*Mt+Ct*Ct,j=Mt*w-Ct*St;if(Math.abs(j)>Number.EPSILON){let st=Math.sqrt(b),dt=Math.sqrt(St*St+w*w),at=Z.x-Ct/st,Tt=Z.y+Mt/st,rt=I.x-w/dt,vt=I.y+St/dt,Ft=((rt-at)*w-(vt-Tt)*St)/(Mt*w-Ct*St);ft=at+Mt*Ft-W.x,ht=Tt+Ct*Ft-W.y;let ct=ft*ft+ht*ht;if(ct<=2)return new It(ft,ht);_t=Math.sqrt(ct/2)}else{let st=!1;Mt>Number.EPSILON?St>Number.EPSILON&&(st=!0):Mt<-Number.EPSILON?St<-Number.EPSILON&&(st=!0):Math.sign(Ct)===Math.sign(w)&&(st=!0),st?(ft=-Ct,ht=Mt,_t=Math.sqrt(b)):(ft=Mt,ht=Ct,_t=Math.sqrt(b/2))}return new It(ft/_t,ht/_t)}let X=[];for(let W=0,Z=U.length,I=Z-1,ft=W+1;W<Z;W++,I++,ft++)I===Z&&(I=0),ft===Z&&(ft=0),X[W]=R(U[W],U[I],U[ft]);let q=[],$,S=X.concat();for(let W=0,Z=T.length;W<Z;W++){let I=T[W];$=[];for(let ft=0,ht=I.length,_t=ht-1,Mt=ft+1;ft<ht;ft++,_t++,Mt++)_t===ht&&(_t=0),Mt===ht&&(Mt=0),$[ft]=R(I[ft],I[_t],I[Mt]);q.push($),S=S.concat($)}for(let W=0;W<x;W++){let Z=W/x,I=d*Math.cos(Z*Math.PI/2),ft=v*Math.sin(Z*Math.PI/2)+M;for(let ht=0,_t=U.length;ht<_t;ht++){let Mt=G(U[ht],X[ht],ft);V(Mt.x,Mt.y,-I)}for(let ht=0,_t=T.length;ht<_t;ht++){let Mt=T[ht];$=q[ht];for(let Ct=0,St=Mt.length;Ct<St;Ct++){let w=G(Mt[Ct],$[Ct],ft);V(w.x,w.y,-I)}}}let B=v+M;for(let W=0;W<z;W++){let Z=u?G(y[W],S[W],B):y[W];g?(D.copy(L.normals[0]).multiplyScalar(Z.x),C.copy(L.binormals[0]).multiplyScalar(Z.y),k.copy(_[0]).add(D).add(C),V(k.x,k.y,k.z)):V(Z.x,Z.y,0)}for(let W=1;W<=h;W++)for(let Z=0;Z<z;Z++){let I=u?G(y[Z],S[Z],B):y[Z];g?(D.copy(L.normals[W]).multiplyScalar(I.x),C.copy(L.binormals[W]).multiplyScalar(I.y),k.copy(_[W]).add(D).add(C),V(k.x,k.y,k.z)):V(I.x,I.y,p/h*W)}for(let W=x-1;W>=0;W--){let Z=W/x,I=d*Math.cos(Z*Math.PI/2),ft=v*Math.sin(Z*Math.PI/2)+M;for(let ht=0,_t=U.length;ht<_t;ht++){let Mt=G(U[ht],X[ht],ft);V(Mt.x,Mt.y,p+I)}for(let ht=0,_t=T.length;ht<_t;ht++){let Mt=T[ht];$=q[ht];for(let Ct=0,St=Mt.length;Ct<St;Ct++){let w=G(Mt[Ct],$[Ct],ft);g?V(w.x,w.y+_[h-1].y,_[h-1].x+I):V(w.x,w.y,p+I)}}}E(),F();function E(){let W=s.length/3;if(u){let Z=0,I=z*Z;for(let ft=0;ft<Y;ft++){let ht=P[ft];ut(ht[2]+I,ht[1]+I,ht[0]+I)}Z=h+x*2,I=z*Z;for(let ft=0;ft<Y;ft++){let ht=P[ft];ut(ht[0]+I,ht[1]+I,ht[2]+I)}}else{for(let Z=0;Z<Y;Z++){let I=P[Z];ut(I[2],I[1],I[0])}for(let Z=0;Z<Y;Z++){let I=P[Z];ut(I[0]+z*h,I[1]+z*h,I[2]+z*h)}}n.addGroup(W,s.length/3-W,0)}function F(){let W=s.length/3,Z=0;H(U,Z),Z+=U.length;for(let I=0,ft=T.length;I<ft;I++){let ht=T[I];H(ht,Z),Z+=ht.length}n.addGroup(W,s.length/3-W,1)}function H(W,Z){let I=W.length;for(;--I>=0;){let ft=I,ht=I-1;ht<0&&(ht=W.length-1);for(let _t=0,Mt=h+x*2;_t<Mt;_t++){let Ct=z*_t,St=z*(_t+1),w=Z+ft+Ct,b=Z+ht+Ct,j=Z+ht+St,st=Z+ft+St;nt(w,b,j,st)}}}function V(W,Z,I){c.push(W),c.push(Z),c.push(I)}function ut(W,Z,I){it(W),it(Z),it(I);let ft=s.length/3,ht=A.generateTopUV(n,s,ft-3,ft-2,ft-1);tt(ht[0]),tt(ht[1]),tt(ht[2])}function nt(W,Z,I,ft){it(W),it(Z),it(ft),it(Z),it(I),it(ft);let ht=s.length/3,_t=A.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);tt(_t[0]),tt(_t[1]),tt(_t[3]),tt(_t[1]),tt(_t[2]),tt(_t[3])}function it(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function tt(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $g(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sa[s.type]().fromJSON(s)),new i(n,t.options)}},Kg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new It(r,o),new It(a,c),new It(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],p=t[n*3+2],u=t[s*3],d=t[s*3+1],v=t[s*3+2],M=t[r*3],x=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new It(o,1-c),new It(l,1-p),new It(u,1-v),new It(M,1-f)]:[new It(a,1-c),new It(h,1-p),new It(d,1-v),new It(x,1-f)]}};function $g(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var uo=class i extends En{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],p=t,u=(e-t)/s,d=new Q,v=new It;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let f=r+x/n*o;d.x=p*Math.cos(f),d.y=p*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,h.push(v.x,v.y)}p+=u}for(let M=0;M<s;M++){let x=M*(n+1);for(let f=0;f<n;f++){let A=f+x,_=A,g=A+n+1,L=A+n+2,C=A+1;a.push(_,g,C),a.push(g,L,C)}}this.setIndex(a),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ea=class i extends En{constructor(t=new us([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(o,2));function l(h){let p=s.length/3,u=h.extractPoints(e),d=u.shape,v=u.holes;Li.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,f=v.length;x<f;x++){let A=v[x];Li.isClockWise(A)===!0&&(v[x]=A.reverse())}let M=Li.triangulateShape(d,v);for(let x=0,f=v.length;x<f;x++){let A=v[x];d=d.concat(A)}for(let x=0,f=d.length;x<f;x++){let A=d[x];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let x=0,f=M.length;x<f;x++){let A=M[x],_=A[0]+p,g=A[1]+p,L=A[2]+p;n.push(_,g,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Jg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Jg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var fo=class i extends En{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new Q,u=new Q,d=[],v=[],M=[],x=[];for(let f=0;f<=n;f++){let A=[],_=f/n,g=0;f===0&&o===0?g=.5/e:f===n&&c===Math.PI&&(g=-.5/e);for(let L=0;L<=e;L++){let C=L/e;p.x=-t*Math.cos(s+C*r)*Math.sin(o+_*a),p.y=t*Math.cos(o+_*a),p.z=t*Math.sin(s+C*r)*Math.sin(o+_*a),v.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),x.push(C+g,1-_),A.push(l++)}h.push(A)}for(let f=0;f<n;f++)for(let A=0;A<e;A++){let _=h[f][A+1],g=h[f][A],L=h[f+1][A],C=h[f+1][A+1];(f!==0||o>0)&&d.push(_,g,C),(f!==n-1||c<Math.PI)&&d.push(g,L,C)}this.setIndex(d),this.setAttribute("position",new we(v,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ta=class i extends En{constructor(t=new Ma(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Q,c=new Q,l=new It,h=new Q,p=[],u=[],d=[],v=[];M(),this.setIndex(v),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function M(){for(let _=0;_<e;_++)x(_);x(r===!1?e:0),A(),f()}function x(_){h=t.getPointAt(_/e,h);let g=o.normals[_],L=o.binormals[_];for(let C=0;C<=s;C++){let D=C/s*Math.PI*2,k=Math.sin(D),m=-Math.cos(D);c.x=m*g.x+k*L.x,c.y=m*g.y+k*L.y,c.z=m*g.z+k*L.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,p.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=e;_++)for(let g=1;g<=s;g++){let L=(s+1)*(_-1)+(g-1),C=(s+1)*_+(g-1),D=(s+1)*_+g,k=(s+1)*(_-1)+g;v.push(L,C,k),v.push(C,D,k)}}function A(){for(let _=0;_<=e;_++)for(let g=0;g<=s;g++)l.x=_/e,l.y=g/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function jo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Pr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kl=class extends Pr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sh:r=t,a=2*e-n;break;case wh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sh:o=t,c=2*n-e;break;case wh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),M=v*v,x=M*v,f=-u*x+2*u*M-u*v,A=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*v+1,_=(-1-d)*x+(1.5+d)*M+.5*v,g=d*x-d*M;for(let L=0;L!==a;++L)r[L]=f*o[h+L]+A*o[l+L]+_*o[c+L]+g*o[p+L];return r}},Bl=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},Hl=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jo(e,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jo(t.times,Array),values:jo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&jg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,d=p+n;for(let v=0;v!==n;++v){let M=e[p+v];if(M!==e[u+v]||M!==e[d+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=pl;var qs=class extends Fi{constructor(t,e,n){super(t,e,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=ra;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Fi{};Vl.prototype.ValueTypeName="color";var Gl=class extends Fi{};Gl.prototype.ValueTypeName="number";var Wl=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Pn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Aa=class extends Fi{InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Fi{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=ra;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Fi{};ql.prototype.ValueTypeName="vector";var Xl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],v=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null}}},Qg=new Xl,Yl=class{constructor(t){this.manager=t!==void 0?t:Qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends En{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rh="\\[\\]\\.:\\/",tv=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",ev="[^"+rh.replace("\\.","")+"]",nv=/((?:WC+[\/:])*)/.source.replace("WC",oh),iv=/(WCOD+)?/.source.replace("WCOD",ev),sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),rv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),ov=new RegExp("^"+nv+iv+sv+rv+"$"),av=["material","materials","bones","map"],Zl=class{constructor(t,e,n){let s=n||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},rn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tv,"")}static parseTrackName(t){let e=ov.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Zl;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var pe=(i,t,e)=>Math.min(e,Math.max(t,i)),si=(i,t,e)=>i+(t-i)*e,Ze=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Ys=i=>Math.atan2(Math.sin(i),Math.cos(i)),cv={mass:242,wheelbase:1.357,a:.72,b:.637,inertia:62,rWheel:.306,gears:[2.667,1.857,1.421,1.143,.957,.84],primary:2.667,final:3,muF:1.62,muFGrip:1.86,muGrip:2.1,muSlide:1.14};function lv(i){if(i>10200)return 0;let t=i/1e3,e=22+15*Math.sin(pe((t-1.5)/5.5,0,1)*Math.PI/2);return t<7?e:37-.75*(t-7)**2}var Da=class{constructor(t){this.world=t,this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,y:this.world.height(t,e,99),yaw:n,vx:0,vz:0,vy:0,r:0,steer:0,delta:0,lean:0,leanV:0,pitch:0,pitchV:0,susp:0,suspV:0,foot:1,footSide:1,beta:0,gear:0,rpm:1600,throttle:0,shiftT:0,drift:0,slide:0,air:0,wheelF:0,wheelR:0,spinR:0,ax:0,az:0,aLong:0,aLat:0,slopePitch:0,impact:0,landed:0,grounded:!0,speed:0,loose:0,sliding:!1,kick:0,offT:9,onT:0,calmT:0,kickDir:0,cue:this.cue||0,donut:0,spun:0,burn:0})}get kmh(){return this.speed*3.6}step(t,e){let n=cv,s=Math.max(1,Math.ceil(t/(1/120)));this.impact=0,this.landed=0;for(let r=0;r<s;r++)this.sub(t/s,e,n)}sub(t,e,n){let s=this.world,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.vx*r+this.vz*o,c=this.vx*o-this.vz*r,l=Math.hypot(a,c),h=Math.abs(a);this.throttle=Ze(this.throttle,e.gas,e.gas>this.throttle?5:10,t);let p=si(si(3.1,1.9,pe(l/32,0,1)),3.8,this.loose),u=-e.steer-this.steer;this.steer+=pe(u*(1-Math.exp(-6*t)),-p*t,p*t);let d=Math.abs(this.steer)>.22&&Math.abs(e.steer)>.25;if(e.gas<.15?(this.offT=this.onT>.25||this.offT>0?this.offT+t:9,this.onT>.25&&(this.offT=t),this.onT=0):(!this.sliding&&this.onT===0&&this.offT>.05&&this.offT<1.3&&d&&this.grounded&&e.brake<.3&&(this.sliding=!0,this.kick=pe(l/7,0,1),this.calmT=0,this.kickDir=Math.sign(this.steer),this.cue++),this.offT=0,this.onT+=t),this.burn=e.gas>.5&&e.brake>.5&&l<8&&this.grounded?1:0,this.burn&&d&&!this.sliding&&(this.sliding=!0,this.kick=0,this.calmT=0,this.cue++),this.sliding){let H=Math.abs(this.beta);this.calmT=this.kick<.05&&H<.12&&this.donut<.2?this.calmT+t:0,(this.offT>.55||this.calmT>.35||l<4.5&&!d||!this.grounded&&this.air>.4)&&(this.sliding=!1)}let v=pe((Math.abs(this.steer)-.74)/.18,0,1),M=this.sliding&&this.throttle>.3&&v>.3&&l<9.5&&this.grounded;this.donut=M?Math.min(1,this.donut+t*1.7):Math.max(0,this.donut-t*3.2),this.kick=Math.max(0,this.kick-t/.55),this.loose=Ze(this.loose,this.sliding?1:0,this.sliding?14:3.2,t);let x=n.gears[this.gear]*n.primary*n.final,f=Math.max(a,0)/n.rWheel*x*9.549,A=this.slide*this.throttle*1800+(this.donut+this.burn)*this.throttle*4200+(this.gear===0?this.throttle*2600*pe(1-h/6,0,1):0);this.rpm=Ze(this.rpm,pe(f+A,1600,10300),22,t),this.shiftT=Math.max(0,this.shiftT-t),this.shiftT||(f>9300&&this.gear<5?(this.gear++,this.shiftT=.16):this.gear>0&&f<5200-(1-this.throttle)*1200&&(this.gear--,this.shiftT=.1));let _=l>2?Math.atan2(c,Math.max(h,.5))*Math.sign(a||1):0;this.beta=_;let g=14.8+2.4*this.slide,L=Math.min(.62,Math.atan(n.wheelbase*g/Math.max(l*l,4))+si(.05,.1,this.loose)),C=pe(_*si(.35,.95,this.loose),-.85,.85),D=pe(this.steer*L+(l>3?C:0),-.95,.95);this.delta=Ze(this.delta,si(D,this.steer*.62,this.donut),14,t);let k=0,m=0,y=0,T=0;if(this.grounded){let H=n.mass*9.81*n.b/n.wheelbase,V=n.mass*9.81*n.a/n.wheelbase,ut=pe(this.aLong*n.mass*.33,-V*.8,H*.75),nt=H-ut,it=V+ut;T=this.shiftT?0:lv(this.rpm)*x/n.rWheel*this.throttle*.94,a>47&&(T=0);let tt=e.brake*.35*(1-this.donut),W=si(n.muFGrip,n.muF,this.loose)*s.grip,Z=si(n.muGrip,n.muSlide,this.loose)*s.grip,I=-e.brake*(1-this.donut)*W*nt*.8*Math.sign(a),ft=Math.min(T,Z*it*.93)-tt*Z*it*.55*Math.sign(a),ht=(1-this.throttle)*130*pe((h-2)/6,0,1)*Math.sign(a);ft-=ht;let _t=Math.atan2(c+n.a*this.r,Math.max(h,1.5))-this.delta*Math.sign(a||1),Mt=Math.atan2(c-n.b*this.r,Math.max(h,1.5)),Ct=(vt,Ft,ct)=>Math.sin(ct*Math.atan(Ft*vt)),St=pe(ft/(Z*it),-1,1),w=Math.sqrt(Math.max(.1,1-St*St*.95));w=si(Math.max(w,.86),w,this.loose)*(1-.45*this.kick*this.loose);let b=-W*nt*Ct(_t,11,1.35)*Math.sqrt(1-.5*e.brake**2)*pe(h/3,0,1),j=-Z*it*w*Ct(Mt,9,1.42),st=.32*l*l+26,dt=Math.cos(this.delta),at=Math.sin(this.delta);if(k=(ft+I*dt-b*at*.55)/n.mass,m=(j+b*dt)/n.mass,y=(n.a*b*dt-n.b*j)/n.inertia,y-=(this.r-a*Math.tan(this.delta)/n.wheelbase*pe(60/Math.max(l*l,60),0,1))*1.5*(1-this.loose),this.kick>0&&l>5&&(y+=this.kickDir*this.kick*11),l>.3&&(k-=st/n.mass*a/l,m-=st/n.mass*c/l),this.slide>.05&&l>5){let vt=this.slide*this.throttle*4.6/l;k+=a*vt,m+=c*vt}let Tt=Math.max(0,Math.abs(_)-1.2);if(l>4&&(y+=Math.sign(_)*Tt*42-this.r*(1.7+Tt*5)),this.slide>.02&&l>5){let vt=Math.sign(_),Ft=pe(-this.steer*vt,-1,1),ct=pe(this.throttle*1.5,0,1)*this.loose,wt=vt*pe((Ft>0?.1+.96*Ft**.7:.1+.3*Ft)*ct,0,1.06),Xt=pe((m*Math.cos(_)-k*Math.sin(_))/l,-1.6,1.6)-pe((wt-_)*5.2,-2.6,2.6);y+=(Xt-this.r)*21*this.slide;let zt=-vt*this.slide*pe(Ft+.35,0,1)*(5.8+3.2*v);k-=zt*Math.sin(_)*-1*.6,m+=zt*Math.cos(_);let ce=7.5*v*this.throttle*this.loose/l;k-=a*ce,m-=c*ce}let rt=s.gradient(this.x,this.z,this.y);k-=9.81*(rt[0]*r+rt[1]*o),m-=9.81*(rt[0]*o-rt[1]*r),this.slopePitch=Ze(this.slopePitch,Math.atan(rt[0]*r+rt[1]*o),14,t)}else y=-this.r*1.2,this.slopePitch=Ze(this.slopePitch,pe(this.vy*.02,-.35,.3),1.6,t);if(this.aLong=Ze(this.aLong,k,14,t),this.aLat=Ze(this.aLat,m,14,t),a+=k*t,c+=m*t,this.r+=y*t,this.donut>0&&this.grounded){let H=Math.sign(this.steer||1)*(1.9+1.7*this.throttle),V=9*this.donut;this.r=Ze(this.r,H,V,t),a=Ze(a,Math.abs(H)*.62,V*.6,t),c=Ze(c,-H*.7,V*.6,t),this.donut>.5&&(this.spun+=Math.abs(this.r)*t)}else this.spun=0;let N=this.grounded?pe(1-(l-2)/4,0,1)*(1-this.donut):0;N>0&&(this.r=Ze(this.r,a*Math.tan(this.delta)/n.wheelbase,25*N,t),c=Ze(c,0,20*N,t)),e.brake>.3&&h<.6&&e.gas<.1&&!this.donut?(a=Ze(a,e.brake>.8&&this.revT>.35?-2.4:0,8,t),this.revT=(this.revT||0)+t):a<-.3&&e.brake>.8?a=Math.max(a-2*t,-2.6):this.revT=0,this.r=pe(this.r,-4,4),this.yaw=Ys(this.yaw+this.r*t);let P=Math.sin(this.yaw),U=Math.cos(this.yaw),G=a*r+c*o,z=a*o-c*r;this.ax=(G-this.vx)/t,this.az=(z-this.vz)/t,this.vx=G,this.vz=z;let Y=this.x+this.vx*t,R=this.z+this.vz*t,X=s.height(Y,R,this.y);if(X-this.y>.55){let H=s.wallNormal(Y,R,this.y,this.vx,this.vz);this.bounce(H[0],H[1]),Y=this.x,R=this.z}else if(this.grounded){let H=(X-this.y)/t;if(X<this.y-.02&&H<this.vy-6*t-1.2)this.grounded=!1,this.air=0;else{let V=X-this.y;V>.03&&V<.4&&(this.suspV-=Math.min(2,V*l*1.1)),this.vy=pe(H,-9,9),this.y=Ze(this.y,X,60,t)}}this.grounded||(this.air+=t,this.vy-=9.81*1.25*t,this.y+=this.vy*t,this.y<=X&&(this.landed=Math.max(this.landed,-this.vy),this.suspV-=pe(-this.vy*.8,0,5),this.y=X,this.grounded=!0,this.vy=0)),this.x=Y,this.z=R;for(let H=0;H<2;H++){let V=s.collide(this.x,this.z,.55,this.y);if(!V)break;this.x+=V.nx*V.depth,this.z+=V.nz*V.depth,this.bounce(V.nx,V.nz,V.vx||0,V.vz||0)}this.speed=Math.hypot(this.vx,this.vz);let q=Math.abs(this.beta),$=this.grounded&&this.speed>5?pe((q-.14)/.2,0,1):0;this.slide=Ze(this.slide,Math.max($,this.donut),8,t);let S=this.aLat*Math.cos(this.beta)-this.aLong*Math.sin(this.beta)*.4,B=Math.atan2(S,9.81)*si(.94,.62,this.slide)+this.steer*.06;B=pe(B,-.95,.95)*pe(this.speed/5,0,1),B=si(B,this.steer*.46,this.donut),this.grounded||(B=this.steer*.35);let E=this.grounded&&this.donut<.1&&this.slide<.3&&this.burn<.1&&(this.speed<1.2||this.speed<5&&e.gas<.15);E&&this.foot<.05&&(this.footSide=this.steer<-.25||this.lean<-.12?-1:1),this.foot=Ze(this.foot,E?1:0,E?6:7,t),B+=this.footSide*.085*this.foot*pe(1-this.speed/3.2,0,1),this.leanV+=((B-this.lean)*52-this.leanV*12.5)*t,this.lean+=this.leanV*t;let F=pe(this.aLong*.006,-.05,.03)+pe(this.aLong-4.8,0,3)*.05*(1-this.slide);this.pitchV+=((F-this.pitch)*120-this.pitchV*14)*t,this.pitch+=this.pitchV*t,this.suspV+=(-this.susp*260-this.suspV*17)*t,this.susp=pe(this.susp+this.suspV*t,-.11,.06),this.wheelF+=this.speed*Math.sign(a||1)/.293*t,this.spinR=Ze(this.spinR,a*(1+this.slide*this.throttle*.7)+Math.max(this.donut,this.burn)*this.throttle*15,20,t),this.wheelR+=this.spinR/n.rWheel*t}bounce(t,e,n=0,s=0){let r=(this.vx-n)*t+(this.vz-s)*e;if(r>=0)return;let o=1.28;this.vx-=r*t*o,this.vz-=r*e*o;let a=pe(1+r*.018,.55,1);this.vx*=a,this.vz*=a,this.impact=Math.max(this.impact,-r);let c=Math.atan2(this.vx,this.vz);this.yaw+=pe(Ys(c-this.yaw),-.25,.25)*pe(-r/8,0,1),this.r*=.6}},Ua=class{constructor(){this.aspect=.5,this.fovBase=62,this.snap=!0,this.shake=0,this.t=0}reset(){this.snap=!0}update(t,e,n){t=Math.min(t,.05),this.t+=t;let s=this.aspect>=.8,r=e.donut||0;this.snap&&(Object.assign(this,{yaw:e.yaw,yawV:0,ex:0,ez:0,vx:0,vz:0,roll:0,rollV:0,fov:this.fovBase,y:e.y,dist:s?2.6:3.3,driftK:0,back:1,swing:0,swingV:0,fax:0,faz:0,room:0,hv:0,hb:0,push:0,spin:0,gas0:0}),this.snap=!1),this.driftK=Ze(this.driftK,e.slide,e.slide>this.driftK?5:2.2,t),this.spin=Ze(this.spin,r,r>this.spin?3:1.6,t);let o=e.speed>2.5?Math.atan2(e.vx,e.vz):e.yaw,a=e.speed>2.5&&Math.cos(o-e.yaw)<0?e.yaw:o,c=a+Ys(e.yaw-a)*.22,l=Math.max(1,Math.ceil(t/(1/120))),h=t/l,p=si(4.2,2.6,this.driftK)*(1-.94*this.spin),u=si(3.3,2.5,this.driftK),d=si(.62,1.35,this.driftK)*(1-.75*this.spin),v=s?1.15:.8;this.fax=Ze(this.fax,pe(e.ax,-16,16),12,t),this.faz=Ze(this.faz,pe(e.az,-16,16),12,t);for(let S=0;S<l;S++){this.yawV+=(Ys(c-this.yaw)*p*p-this.yawV*2*.8*Math.max(p,1.4))*h,this.yaw+=this.yawV*h,this.vx+=(-this.ex*u*u-this.vx*2*.6*u-this.fax*d*v)*h,this.vz+=(-this.ez*u*u-this.vz*2*.6*u-this.faz*d*v)*h,this.ex+=this.vx*h,this.ez+=this.vz*h,this.rollV+=((e.lean*si(.26,.36,this.driftK)*(1-.7*this.spin)-this.roll)*24-this.rollV*7)*h,this.roll+=this.rollV*h;let B=this.fax*Math.cos(this.yaw)-this.faz*Math.sin(this.yaw),E=(e.steer||0)*3.2*pe(e.speed/9,0,1)*(1-.6*this.spin);this.swingV+=((B*d*1.1+E)*v-this.swing*u*u-this.swingV*2*.62*u)*h,this.swing+=this.swingV*h,this.hv+=(((e.aLong||0)*.016-pe(e.vy||0,-6,6)*.05-this.hb)*46-this.hv*9)*h,this.hb+=this.hv*h}this.yaw=Ys(this.yaw),this.y=Ze(this.y,e.y,e.grounded?9:3.2,t),e.throttle>.5&&this.gas0<.5&&(this.push=1),this.gas0=e.throttle,this.push=Math.max(0,this.push-t*1.5);let M=Math.sin(this.yaw),x=Math.cos(this.yaw),f=this.swing,A=this.ex*M+this.ez*x,_=pe(e.speed/42,0,1);this.fov=Ze(this.fov,this.fovBase+17*_+4*this.driftK+5*this.push*this.push,4,t),this.dist=Ze(this.dist,(s?2.6:3.3)+.45*_+(s?.3:.9)*this.driftK+.55*this.spin,3,t);let g=this.dist,L=Math.tan(this.fov*Math.PI/360)*this.aspect*g,C=1.5*Math.max(0,Math.sin(e.lean-this.roll)*Math.sign(f||1)*-1);this.room=Ze(this.room,C,8,t);let D=Math.max(L*.2,Math.min(L*.86-.25-this.room,L*(s&&f>0?.4:.5)));f=((S,B)=>B*Math.tanh(S/B))(f,D),A=pe(A,-1.3,.55),this.latOut=f,this.halfW=L,this.shake=Math.max(0,this.shake-t*2.4);let m=this.shake*this.shake*.13+_*_*.006+this.driftK*.004+this.spin*.004,y=Math.sin(this.t*47)+Math.sin(this.t*31.3),T=Math.sin(this.t*53.1)+Math.sin(this.t*38.7),N=e.x+f*x+A*M,P=e.z-f*M+A*x,U=(s?1.3:1.5)+.12*this.driftK+.45*this.spin+pe(this.hb,-.22,.2),G,z,Y=1;for(let S of[1,.8,.62,.46])if(Y=S,!n.solid(N-M*g*S,P-x*g*S,.45,this.y+U))break;this.back=Y<this.back?Ze(this.back,Y,14,t):Ze(this.back,Y,3,t),G=N-M*g*this.back,z=P-x*g*this.back;let R=n.height(G,z,this.y+1.5),X=Math.max(this.y+U,R+.6),q=this.y+.9-pe(this.hb,-.22,.2)*.9+Math.max(0,e.pitch-.02)*1.3,$=10/(g*this.back);return this.pos=[G+y*m*x,X+T*m,z-y*m*M],this.look=[G+M*10,X+(q-X)*$+T*m,z+x*10],this}};var hv=`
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
`,uv={asphalt:{rep:2,rough:[.94,.62],nrm:.8,body:`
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
    A=mix(vec3(.7),vec3(1.12),s)*(.7+.4*g)*mix(.45,1.,smoothstep(.0,.14,f.y)*smoothstep(0.,.25,w));`}};function Zu(i,t){let e=new Ge(new Ni(2,2));e.frustumCulled=!1;let n=new Yi;n.add(e);let s=new Xi,r="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",o=(h,p,u)=>{let d=new xn(h,h,{type:p,depthBuffer:!1,wrapS:bs,wrapT:bs,generateMipmaps:!0,minFilter:hi,magFilter:vn});return d.texture.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),d},a={},c=1,l=8;for(let[h,p]of Object.entries(uv)){let u=o(t,zi),d=o(t,Di),v=new Tn({glslVersion:Ui,vertexShader:r,uniforms:{uSeed:{value:c++*13.7}},fragmentShader:hv+`void main(){ vec2 uv=vUv; vec3 A=vec3(1.); float H=0.; ${p.body} o=vec4(A,clamp(H,0.,1.)); }`});e.material=v,i.setRenderTarget(u),i.render(n,s);let M=new Tn({glslVersion:Ui,vertexShader:r,uniforms:{t:{value:u.texture},k:{value:p.nrm},r:{value:new It(...p.rough)}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; uniform float k; uniform vec2 r;
      float H(vec2 d){ return textureLod(t,vUv+d/float(textureSize(t,0).x),0.).a; }
      void main(){ float s=float(textureSize(t,0).x)/512.;
        float dx=(H(vec2(1,-1)*s)+2.*H(vec2(1,0)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(-1,0)*s)+H(vec2(-1,1)*s));
        float dy=(H(vec2(-1,1)*s)+2.*H(vec2(0,1)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(0,-1)*s)+H(vec2(1,-1)*s));
        vec3 n=normalize(vec3(-vec2(dx,dy)*k*.5,1.));
        float h=H(vec2(0)),oc=0.; for(int i=0;i<16;i++){ float a=float(i)*2.4,q=(1.5+float(i)*.85)*s; oc+=max(H(vec2(cos(a),sin(a))*q)-h,0.); }
        o=vec4(n.xy*.5+.5,mix(r.x,r.y,h),clamp(1.-oc/16.*2.6,.12,1.)); }`});e.material=M,i.setRenderTarget(d),i.render(n,s),a[h]={a:u.texture,b:d.texture,rep:p.rep},v.dispose(),M.dispose()}return i.setRenderTarget(null),a}function Ku(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<150;r++){let o=n()*6.28,a=Math.sqrt(n())*104,c=128+Math.cos(o)*a,l=128+Math.sin(o)*a,h=9+n()*9,p=130+n()*125|0;t.fillStyle=`rgb(${p},${p},${p})`,t.save(),t.translate(c,l),t.rotate(n()*6.28),t.beginPath(),t.moveTo(0,-h),t.quadraticCurveTo(h*.75,-h*.1,0,h),t.quadraticCurveTo(-h*.75,-h*.1,0,-h),t.fill(),t.restore()}let s=new Gs(i);return s.anisotropy=4,s}var ah=["KAFFEBAR","BAKERI","BOKHANDEL","APOTEK","SYKKEL","VINMONOPOL","KINO","FRIS\xD8R","PLATEBAR","FISK & SKALL","HOTELL","BLOMSTER","RAMEN","KL\xC6R","MATHALL","GALLERI","JAZZKJELLER","OPTIKER","BURGER","MUSEUM","BAR","ISKREM","VERKSTED","TEATER"];function $u(){let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.textAlign="center",t.textBaseline="middle";let e=["#ffd9a0","#ff5a3c","#7fe0ff","#fff4e0","#ffcf3a","#ff7ab0","#9dffcf"];ah.forEach((s,r)=>{let o=r%2*512+256,a=(r>>1)*85.33+42.6,c=['800 52px "Familjen Grotesk",Arial,sans-serif',"italic 700 54px Georgia,serif",'700 50px "Trebuchet MS",Arial,sans-serif'][r%3];t.font=c,t.fillStyle=e[r%e.length];let l=t.measureText(s).width,h=Math.min(1,470/l);t.save(),t.translate(o,a),t.scale(h,1),t.fillText(s,0,2),t.restore()});let n=new Gs(i);return n.anisotropy=8,n.colorSpace=ni,n}var gi=9,Ne=6,uh=-1.1,fv=96,lh=84,Ju=3.4,dv=["Ullev\xE5lsveien","Pilestredet","Grensen","Karl Johans gate","R\xE5dhusgata","Dronning Eufemias gate","Operagata"],pv=["Bygd\xF8y all\xE9","Drammensveien","Universitetsgata","Akersgata","Kirkegata","Skippergata","Storgata","Torggata","Markveien","Trondheimsveien"],hh=(i,t,e)=>Math.min(e,Math.max(t,i)),mo=20230401,Xn=()=>{mo=mo+1831565813|0;let i=Math.imul(mo^mo>>>15,1|mo);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},qn=(i,t)=>i+(t-i)*Xn(),fs=i=>i[Xn()*i.length|0],Te=i=>{let t=new ae(i);return[t.r,t.g,t.b]},Ie=(i,t)=>[i[0]-t[0],i[1]-t[1]],gt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e],Ee=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],Ki=i=>Math.hypot(i[0],i[1]),pn=i=>{let t=Ki(i)||1;return[i[0]/t,i[1]/t]},vi=(i,t)=>{let e=pn(Ie(t,i));return[e[1],-e[0]]},Ke=class{constructor(t){this.attrs=t,this.d={};for(let e in t)this.d[e]=[];this.idx=[],this.n=0}v(t){for(let e in this.attrs){let n=t[e];if(typeof n=="number")this.d[e].push(n);else for(let s=0;s<this.attrs[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.idx.push(t,e,n)}quad(t,e,n,s){this.idx.push(t,e,n,t,n,s)}geo(){let t=new En;for(let e in this.attrs)t.setAttribute(e,new we(this.d[e],this.attrs[e]));return t.setIndex(this.idx),t.computeBoundingSphere(),t}},mv={position:3,normal:3,uv:2,aCol:3,aPar:4,aSty:1},ju={position:3,normal:3,aTyp:1,aCol:3},gv={position:3,normal:3,uv:2,aK:1},vo=()=>new Ke(mv),_e={plaster:0,brick:1,glass:2,barcode:3,funkis:4,palace:5,blind:8,blindBrick:9,tile:10,metal:11,gen:12,emi:13},Qe={asphalt:0,mark:1,rail:2,cobble:3,paving:4,kerb:5,grass:6,marble:7,seabed:8,quay:9};function On(i,t,e,n,s,r){let o=Ki(Ie(e,t));if(o<.05||s-n<.02)return;let a=vi(t,e),c=[a[0],0,a[1]],l=r.col,h=r.sty,p=Math.max(1,Math.round(o/(r.bay||2.7))),u=[o/p,r.fh||3.3,r.floors||5,r.seed||0],d=r.base??n,v=i.v({position:[e[0],n,e[1]],normal:c,uv:[0,n-d],aCol:l,aPar:u,aSty:h});i.v({position:[t[0],n,t[1]],normal:c,uv:[o,n-d],aCol:l,aPar:u,aSty:h}),i.v({position:[t[0],s,t[1]],normal:c,uv:[o,s-d],aCol:l,aPar:u,aSty:h}),i.v({position:[e[0],s,e[1]],normal:c,uv:[0,s-d],aCol:l,aPar:u,aSty:h}),i.quad(v,v+1,v+2,v+3)}function We(i,t,e){let n=new Q(...t[0]),s=new Q(...t[1]),r=new Q(...t[2]),o=s.clone().sub(n).cross(r.clone().sub(n)).normalize(),a=t;e.up!==void 0&&o.y*e.up<0&&(o.negate(),a=[...t].reverse());let c=new Q(o.z,0,-o.x);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();let l=new Q().crossVectors(o,c),h=-1;for(let p of a){let u=new Q(...p),d=i.v({position:p,normal:[o.x,o.y,o.z],uv:[u.dot(c),u.dot(l)],aCol:e.col,aPar:e.par||[0,.8,0,0],aSty:e.sty??_e.gen});h<0&&(h=d)}for(let p=1;p<a.length-1;p++)i.tri(h,h+p,h+p+1)}function kn(i,t,e,n,s){let[r,o,a]=t,[c,l,h]=n,p=[e[0],e[1]],u=[-e[1],e[0]],d=(M,x,f)=>[r+p[0]*M*c+u[0]*f*h,o+x*l,a+p[1]*M*c+u[1]*f*h];[[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],[[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,1]],[[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]]].forEach((M,x)=>{x===3&&s.nobot||We(i,M.map(f=>d(...f)),s)})}function mn(i,t,e,n,s,r,o,a,c,l){let h=i.n,p=(r-o)/Math.max(.01,s-n);for(let u=0;u<=a;u++){let d=u/a*Math.PI*2,v=Math.cos(d),M=Math.sin(d),x=(a-u)/a*Math.PI*2*Math.max(r,o),f=new Q(v,p,M).normalize();i.v({position:[t+v*r,n,e+M*r],normal:[f.x,f.y,f.z],uv:[x,c.v0||0],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??_e.gen}),i.v({position:[t+v*o,s,e+M*o],normal:[f.x,f.y,f.z],uv:[x,(c.v0||0)+s-n],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??_e.gen})}for(let u=0;u<a;u++){let d=h+u*2;i.quad(d,d+1,d+3,d+2)}l&&We(i,Array.from({length:a},(u,d)=>{let v=d/a*Math.PI*2;return[t+Math.cos(v)*o,s,e+Math.sin(v)*o]}),{...c,up:1})}function ri(i,t,e,n=[1,1,1]){let s=new Q(...t[0]),r=new Q(...t[1]),o=new Q(...t[2]),a=r.sub(s).cross(o.sub(s)).normalize(),c=t;a.y<-.01&&(a.negate(),c=[...t].reverse());let l=i.n;for(let h of c)i.v({position:h,normal:[a.x,a.y,a.z],aTyp:e,aCol:n});for(let h=1;h<c.length-1;h++)i.tri(l,l+h,l+h+1)}var Nt=(i,t)=>[i[0],t,i[1]];function go(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[(s+e-1)%e],o=i[s],a=i[(s+1)%e],c=vi(r,o),l=vi(o,a),h=t[(s+e-1)%e],p=t[s],u=gt(o,c,-h),d=gt(o,l,-p),v=pn(Ie(o,r)),M=pn(Ie(a,o)),x=v[0]*M[1]-v[1]*M[0];if(Math.abs(x)<.001){n.push(u);continue}let f=Ie(d,u),A=(f[0]*M[1]-f[1]*M[0])/x;n.push(gt(u,v,A))}return n}function ch(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=t[r],a=i[r];if(!o){s.push(a);continue}let c=gt(a,pn(Ie(i[(r+n-1)%n],a)),o),l=gt(a,pn(Ie(i[(r+1)%n],a)),o);for(let h=0;h<=e;h++){let p=h/e;s.push(Ee(Ee(c,a,p),Ee(a,l,p),p))}}return s}var xo=(i,t,e)=>{let n=-1e9,s=0,r=i.pts,o=i.nrm;for(let a=0;a<r.length;a++){let c=(t-r[a][0])*o[a][0]+(e-r[a][1])*o[a][1];c>n&&(n=c,s=a)}return i.k=s,n};function Bn(i,t){let e={pts:i,nrm:i.map((r,o)=>vi(r,i[(o+1)%i.length])),...t},n=i.map(r=>r[0]),s=i.map(r=>r[1]);return e.bb=[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)],e}var yo=class i{constructor(t){this.c=t,this.m=new Map}add(t,e,n){let s=this.c;for(let r=Math.floor((e[0]-n)/s);r<=Math.floor((e[2]+n)/s);r++)for(let o=Math.floor((e[1]-n)/s);o<=Math.floor((e[3]+n)/s);o++){let a=r*4096+o;this.m.has(a)||this.m.set(a,[]),this.m.get(a).push(t)}}at(t,e){return this.m.get(Math.floor(t/this.c)*4096+Math.floor(e/this.c))||i.E}};yo.E=[];var Qu=["#c9a36a","#b0705a","#d8c39a","#8f9a86","#c98a63","#9a5a4a","#d9cdb8","#7d8d97","#c2a88c","#b8bfae","#d2a24f","#94625a"].map(Te),Na=["#8c5140","#744435","#966350","#64483e"].map(Te),vv=[[_e.tile,Te("#7a3b2a")],[_e.tile,Te("#3b3a3e")],[_e.metal,Te("#3e4448")],[_e.metal,Te("#5f8f7c")],[_e.tile,Te("#5b2f26")]],xv=["#d9dbdd","#1c1f24","#5e646c","#7a1f1c","#274a6b","#c9c4b8","#2f4a3c"].map(Te);function ef(){let i={polys:[],slabs:[],lamps:[],trees:[],parked:[],chunks:new Map,signs:new Ke(gv),surf:new Ke(ju),marks:new Ke(ju),glow:[],places:[],bulbs:[],posts:vo()},t=(m,y)=>[m*fv+13*Math.sin(y*.9+m*.45)+7*Math.sin(y*1.7),y*lh+15*Math.sin(m*.72+.6)+8*Math.sin(m*1.5+y*.8)];i.node=t;let e=m=>[7,6.5,6,8.5,7,9.5,9][m],n=m=>[6.5,7.5,6,6.5,6,7.5,6,7.5,6,6.5][m],s=(m,y)=>m>=0&&m<=gi&&y>=0&&y<=Ne,r=(m,y)=>s(m,y)&&s(m+1,y)&&!(y===3&&m===0)?e(y):0,o=(m,y)=>s(m,y)&&s(m,y+1)?n(m):0;Object.assign(i,{hE:r,vE:o});let a=(m,y)=>{let T=(m+2>>1)+","+(y+2>>1);return i.chunks.has(T)||i.chunks.set(T,vo()),i.chunks.get(T)},c=m=>m.detail||(m.detail=vo());function l(){let m=Xn();return m<.55?{sty:_e.plaster,col:fs(Qu),bay:qn(2.3,3),fh:3.6,floors:4+(Xn()*2|0),gf:4.4}:m<.78?{sty:_e.brick,col:fs(Na),bay:qn(2.4,3.1),fh:3.4,floors:4+(Xn()*3|0),gf:4.2}:m<.9?{sty:_e.funkis,col:fs([Te("#d8d6cf"),Te("#b9bdb9"),Te("#cbb892")]),bay:3.2,fh:3.2,floors:5+(Xn()*2|0),gf:4}:{sty:_e.glass,col:fs([Te("#33414a"),Te("#4a4038"),Te("#2c3338")]),bay:1.5,fh:3.5,floors:6+(Xn()*2|0),gf:4.4}}function h(m,y,T,N,P,U,G){let z=Math.floor(Xn()*900)+1,Y=U.gf+U.fh*U.floors,R=.1,X={...U,seed:z,base:R},q=vi(y,T),$=Ki(Ie(T,y)),S=U.sty===_e.glass||U.sty===_e.funkis;On(m,y,T,R,R+Y,X);let B={sty:U.sty===_e.brick?_e.blindBrick:_e.blind,col:U.col.map(Z=>Z*.8),seed:z};G?On(m,T,P,R,R+Y,B):On(m,T,N,R,R+Y,B),G||On(m,N,P,R,R+Y,{...X,seed:z+2e3}),On(m,P,y,R,R+Y,B);let E=R+Y,F=pn(Ie(T,y)),H=Ee(y,T,.5),V=U.col.map(Z=>Math.min(1,Z*1.15+.04)),ut=(Z,I,ft,ht)=>kn(m,[H[0]+q[0]*ft*.5,Z,H[1]+q[1]*ft*.5],F,[$/2+(S?0:.06),I/2,ft/2],{col:ht,par:[0,.8,0,0]});S?ut(E+.25,.5,.06,[.12,.12,.13]):(ut(E-.2,.55,.5,V),ut(E-.65,.2,.28,V),ut(R+U.gf-.02,.22,.2,V));let nt=fs(vv),it=qn(3.2,5);if(G){let Z=gt(H,q,-1.2),I=Math.min(2.6,$*.34),ft=V;mn(m,Z[0],Z[1],R+U.gf+U.fh,E+2.6,I,I,14,{sty:U.sty,col:ft,par:[I*2*Math.PI/8,U.fh,9,z],v0:U.gf+U.fh}),mn(m,Z[0],Z[1],R+U.gf+U.fh-1.4,R+U.gf+U.fh,.4,I,14,{col:ft});let ht=Te("#4f8f7a"),_t={sty:_e.metal,col:ht,par:[.6,.5,0,0]};mn(m,Z[0],Z[1],E+2.6,E+3,I+.3,I+.3,14,{col:ft},!0),mn(m,Z[0],Z[1],E+3,E+5,I+.15,I*.72,14,_t),mn(m,Z[0],Z[1],E+5,E+7.6,I*.72,.1,14,_t),mn(m,Z[0],Z[1],E+7.4,E+10,.06,.03,6,{col:[.4,.35,.2],par:[1,.4,0,0]});let Mt=Nt(Ee(H,P,.45),E+it),Ct={sty:nt[0],col:nt[1],up:1};We(m,[Nt(y,E),Nt(T,E),Mt],Ct),We(m,[Nt(T,E),Nt(P,E),Mt],Ct),We(m,[Nt(P,E),Nt(y,E),Mt],Ct)}else if(S){We(m,[Nt(y,E),Nt(T,E),Nt(N,E),Nt(P,E)],{col:[.16,.16,.17],up:1,par:[0,.9,0,0]});let Z=Ee(H,Ee(P,N,.5),.5);kn(m,[Z[0],E+1.2,Z[1]],F,[$*.22,1.2,2.4],{col:[.3,.31,.32],par:[.3,.6,0,0]})}else{let Z=Nt(Ee(y,P,.5),E+it),I=Nt(Ee(T,N,.5),E+it),ft={sty:nt[0],col:nt[1],up:1},ht=gt(y,q,.35),_t=gt(T,q,.35);We(m,[Nt(ht,E+.02),Nt(_t,E+.02),I,Z],ft),We(m,[Nt(P,E),Nt(N,E),I,Z],ft),We(m,[Nt(y,E),Z,Nt(P,E)],{col:B.col,sty:B.sty}),We(m,[Nt(N,E),I,Nt(T,E)],{col:B.col,sty:B.sty});let Mt=Math.floor($/5);for(let w=0;w<Mt;w++)if(Xn()<.8){let b=gt(gt(y,F,(w+.5)*$/Mt),q,-1.5),j=gt(b,F,-.75),st=gt(b,F,.75),dt=gt(b,q,-2.2),at={sty:_e.funkis,col:V,bay:1.5,fh:1.7,floors:1,seed:z+w+4e3},Tt=gt(j,q,.5),rt=gt(st,q,.5);On(m,Tt,rt,E+.5,E+2.2,at);let vt=gt(j,q,-2),Ft=gt(st,q,-2);On(m,rt,Ft,E+.5,E+2.2,B),On(m,vt,Tt,E+.5,E+2.2,B);let ct=Nt(gt(b,q,.65),E+2.95),wt=Nt(dt,E+2.95);We(m,[Nt(gt(Tt,q,.1),E+2.2),ct,wt,Nt(vt,E+2.2)],ft),We(m,[Nt(gt(rt,q,.1),E+2.2),ct,wt,Nt(Ft,E+2.2)],ft),We(m,[Nt(Tt,E+2.2),Nt(rt,E+2.2),Nt(gt(b,q,.5),E+2.95)].reverse(),{col:V})}let Ct=Ee(y,P,.5),St=gt(Ct,F,$*qn(.2,.8));kn(m,[St[0],E+it+.5,St[1]],F,[.6,1.2,.45],{sty:_e.blindBrick,col:Na[1]})}let tt=c(m);if(!G&&(U.sty===_e.glass||p(z)<.62)){if(Xn()<.75)u(gt(H,q,.14),F,q,R+U.gf-.62,Math.min($*.7,5.2),.62);else{let Z=gt(gt(y,F,$*qn(.25,.75)),q,.75);u(Z,q,[-F[0],-F[1]],4.3,1.3,.3,!0),u(Z,[-q[0],-q[1]],F,4.3,1.3,.3,!0,i.signs.lastS)}if(i.glow.push([H[0]+q[0]*2.2,H[1]+q[1]*2.2,$*.42,[1,.62,.32],.42]),Xn()<.4){let Z=gt(y,F,.6),I=gt(T,F,-.6),ft=fs([Te("#8c2f22"),Te("#24463d"),Te("#c8b590"),Te("#26364d")]);We(tt,[Nt(gt(Z,q,.1),3.6),Nt(gt(I,q,.1),3.6),Nt(gt(I,q,1.4),2.75),Nt(gt(Z,q,1.4),2.75)],{col:ft,up:1,par:[0,.95,0,0]}),We(tt,[Nt(gt(Z,q,.1),3.58),Nt(gt(I,q,.1),3.58),Nt(gt(I,q,1.4),2.73),Nt(gt(Z,q,1.4),2.73)],{col:ft.map(ht=>ht*.5),up:-1,par:[0,.95,0,0]})}}if(!G&&!S&&Xn()<.45){let Z=Math.max(1,Math.round($/U.bay)),I=$/Z,ft=Xn()*Z|0;for(let ht=1;ht<U.floors;ht++){let _t=gt(gt(y,F,(ft+.5)*I),q,.5),Mt=R+U.gf+U.fh*ht+.2;kn(tt,[_t[0],Mt,_t[1]],F,[1.1,.09,.5],{col:V});for(let St of[-1,1])kn(tt,[_t[0]+F[0]*St*1.05,Mt+.55,_t[1]+F[1]*St*1.05],F,[.03,.5,.48],{col:[.02,.02,.022],par:[.5,.5,0,0]});let Ct=gt(_t,q,.47);for(let St=-4;St<=4;St++)kn(tt,[Ct[0]+F[0]*St*.26,Mt+.52,Ct[1]+F[1]*St*.26],F,[.018,.5,.018],{col:[.02,.02,.022],par:[.5,.5,0,0],nobot:!0});kn(tt,[Ct[0],Mt+1.03,Ct[1]],F,[1.1,.03,.03],{col:[.02,.02,.022],par:[.5,.5,0,0]})}}return Y}let p=m=>{let y=Math.sin(m*91.17)*43758.5;return y-Math.floor(y)};function u(m,y,T,N,P,U,G,z){let Y=i.signs,R=z??Xn()*ah.length|0;Y.lastS=R;let X=R%2*.5,q=1-(R>>1)/12,$=q-1/12,S=[T[0],0,T[1]],B=qn(.7,1.3),E=P/2,F=(V,ut)=>G?[m[0]+y[0]*ut*U,N-V*E,m[1]+y[1]*ut*U]:[m[0]+y[0]*V*E,N+ut*U/2,m[1]+y[1]*V*E],H=Y.v({position:F(1,-1),normal:S,uv:[X,$],aK:B});Y.v({position:F(-1,-1),normal:S,uv:[X+.5,$],aK:B}),Y.v({position:F(-1,1),normal:S,uv:[X+.5,q],aK:B}),Y.v({position:F(1,1),normal:S,uv:[X,q],aK:B}),Y.quad(H,H+1,H+2,H+3)}let d=(m,y)=>y===Ne-1&&m>=4&&m<=6?"barcode":m===2&&y===Ne-1?"radhus":m===0&&(y===2||y===3)?"palace":m===5&&y===1||m===7&&y===3||m===3&&y===3?"park":"block",v=[];for(let m=-1;m<Ne;m++)for(let y=-1;y<=gi;y++){let T=[t(y,m),t(y+1,m),t(y+1,m+1),t(y,m+1)];y===-1&&(T[0]=[T[1][0]-62,T[1][1]],T[3]=[T[2][0]-62,T[2][1]]),y===gi&&(T[1]=[T[0][0]+62,T[0][1]],T[2]=[T[3][0]+62,T[3][1]]),m===-1&&(T[0]=[T[3][0],T[3][1]-62],T[1]=[T[2][0],T[2][1]-62]),m===-1&&y===-1&&(T[2]=gt(T[2],[-9,-9])),m===-1&&y===gi&&(T[3]=gt(T[3],[9,-9]));let N=[r(y,m),o(y+1,m),r(y,m+1),o(y,m)];v.push({i:y,j:m,q:T,w:N,k:s(y,m)&&s(y+1,m+1)?d(y,m):"block"})}for(let m of v){let{i:y,j:T,w:N}=m,P=a(y,T),U=go(m.q,N),G=$=>N[($+3)%4]>0&&N[$]>0,z=ch(U,[0,1,2,3].map($=>G($)?6.5:0),6);m.slab=U;let Y=m.k==="park"||m.k==="palace"?Qe.grass:Qe.paving,R=ch(go(U,N.map($=>$?.32:0)),[0,1,2,3].map($=>G($)?6.25:0),6),X=[0,1].map($=>U.reduce((S,B)=>S+B[$],0)/4);if(Y===Qe.grass){let $=ch(go(U,N.map(S=>S?3.6:0)),[0,1,2,3].map(S=>G(S)?6:0),6);for(let S=0;S<R.length;S++){let B=(S+1)%R.length;ri(i.surf,[Nt(R[S],.13),Nt(R[B],.13),Nt($[B],.13),Nt($[S],.13)],Qe.paving)}ri(i.surf,$.map(S=>Nt(S,.13)),Qe.grass)}else ri(i.surf,R.map($=>Nt($,.13)),Y);for(let $=0;$<z.length;$++){let S=($+1)%z.length,B=z[$],E=z[S];ri(i.surf,[Nt(B,.13),Nt(E,.13),Nt(R[S],.13),Nt(R[$],.13)],Qe.kerb);let F=vi(B,E),H=i.surf.n;for(let[V,ut]of[[E,0],[B,0],[B,.13],[E,.13]])i.surf.v({position:Nt(V,ut),normal:[F[0],0,F[1]],aTyp:Qe.kerb,aCol:[1,1,1]});i.surf.quad(H,H+1,H+2,H+3)}i.slabs.push(Bn(z));let q=go(U,N.map($=>$?Ju:0));if(m.inn=q,m.ctr=X,m.k==="block"){let $=[0,1,2,3].map(F=>G(F)?qn(9,11):0),S=12.5,B=go(q,N.map(F=>F?S:0)),E=[];for(let F=0;F<4;F++){let H=q[F],V=q[(F+1)%4],ut=pn(Ie(V,H)),nt=gt(H,ut,$[F]),it=gt(V,ut,-$[(F+1)%4]);if($[F]){let ht=pn(Ie(q[(F+3)%4],H)),_t=gt(H,ht,$[F]),Mt=l();Mt.sty!==_e.brick&&(Mt={sty:_e.plaster,col:fs(Qu),bay:2.5,fh:3.6,floors:5,gf:4.4}),h(P,_t,nt,nt,B[F],Mt,!0),E.push(_t)}if(E.push(nt),$[(F+1)%4]===0&&E.push(it),!N[F])continue;let tt=B[F],W=B[(F+1)%4],Z=Ki(Ie(it,nt)),I=Math.max(1,Math.round(Z/qn(14,19))),ft=[0];for(let ht=1;ht<I;ht++)ft.push((ht+qn(-.18,.18))/I);ft.push(1);for(let ht=0;ht<I;ht++)h(P,Ee(nt,it,ft[ht]),Ee(nt,it,ft[ht+1]),Ee(tt,W,ft[ht+1]),Ee(tt,W,ft[ht]),l())}i.polys.push(Bn(E.filter((F,H)=>Ki(Ie(F,E[(H+1)%E.length]))>.05),{top:26,solid:!0}))}if(m.k==="barcode"){let[$,S,B,E]=q,F=3;for(let H=0;H<F;H++){let V=(H+.04)/F,ut=(H+.72+.1*p(y*3+H))/F,nt=[52,66,44,72,58,40,63,49,69][((y-4)*3+H)%9],it=[Ee($,S,V),Ee($,S,ut),Ee(E,B,ut),Ee(E,B,V)],tt=fs([Te("#e6e4df"),Te("#1d1e21"),Te("#6b4030"),Te("#d4d2cc"),Te("#3b4a55")]),W={sty:H%3===1?_e.glass:_e.barcode,col:tt,bay:1.35,fh:3.7,floors:nt/3.7|0,seed:5e3+y*10+H,base:.1};for(let ht=0;ht<4;ht++)On(P,it[ht],it[(ht+1)%4],.1,nt,W);We(P,it.map(ht=>Nt(ht,nt)),{col:[.2,.2,.2],up:1,par:[0,.9,0,0]});let Z=Ee(Ee(it[0],it[1],.5),Ee(it[2],it[3],.5),.5);kn(P,[Z[0],nt+1.6,Z[1]],pn(Ie(it[1],it[0])),[5,1.6,9],{col:[.25,.26,.28],par:[.4,.5,0,0]}),i.polys.push(Bn(it,{top:nt,solid:!0}));let I=vi(it[2],it[3]),ft=Ee(it[2],it[3],.5);i.glow.push([ft[0]+I[0]*3,ft[1]+I[1]*3,9,[1,.75,.5],.5])}}if(m.k==="radhus"){let $=pn(Ie(q[1],q[0])),S=[-$[1],$[0]],B=gt(X,S,-8),E=(V,ut,nt,it,tt,W,Z)=>{let I=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ft,ht])=>gt(gt(B,$,V+ft*nt),S,ut+ht*it));for(let ft=0;ft<4;ft++)On(P,I[ft],I[(ft+1)%4],.1,tt,{sty:W,col:Na[0],bay:Z,fh:4,floors:tt/4|0,seed:7e3+V,base:.1});return We(P,I.map(ft=>Nt(ft,tt)),{col:[.18,.1,.08],up:1}),i.polys.push(Bn(I,{top:tt,solid:!0})),I};E(0,6,15,12,21,_e.brick,3),E(-22,-4,8.5,13,58,_e.brick,4.2),E(22,-4,8.5,13,62,_e.brick,4.2);let F=gt(gt(B,$,22),S,9.2);mn(P,0,0,0,0,0,0,3,{col:[0,0,0]});let H=Array.from({length:28},(V,ut)=>{let nt=ut/28*6.283;return[F[0]+$[0]*Math.cos(nt)*4.6,50+Math.sin(nt)*4.6,F[1]+$[1]*Math.cos(nt)*4.6]});We(P,H,{col:Te("#ffd9a0"),sty:_e.emi,par:[.55,0,0,0]});for(let[V,ut,nt]of[[1,3.8,.16],[2.5,2.6,.22]]){let it=[Math.cos(V),Math.sin(V)],tt=[-it[1],it[0]],W=gt(F,S,.06),Z=(I,ft)=>[W[0]+$[0]*(it[0]*ft+tt[0]*I),50+it[1]*ft+tt[1]*I,W[1]+$[1]*(it[0]*ft+tt[0]*I)];We(P,[Z(-nt,-.5),Z(nt,-.5),Z(nt,ut),Z(-nt,ut)],{col:[.01,.01,.01]})}i.places.push(["R\xE5dhuset",B[0],B[1],48]);for(let V of[-1,1])for(let ut=0;ut<2;ut++)i.trees.push([...gt(gt(X,$,V*(30-ut*12)),S,27),1])}if(m.k==="park"){let $=pn(Ie(q[1],q[0])),S=[-$[1],$[0]],B=y===5;for(let[E,F]of[[$,S],[S,$]]){let H=gt(X,E,-60),V=gt(X,E,60);_v(i,q,H,V,F,2.4)}for(let E=0;E<26;E++){let F=gt(gt(X,$,qn(-36,36)),S,qn(-29,29)),H=Ie(F,X),V=Math.abs(H[0]*$[0]+H[1]*$[1]),ut=Math.abs(H[0]*S[0]+H[1]*S[1]);V>5&&ut>5&&i.trees.every(nt=>Math.hypot(nt[0]-F[0],nt[1]-F[1])>6)&&i.trees.push([...F,qn(.85,1.35)])}if(mn(P,X[0],X[1],.13,.9,3.4,3.2,24,{col:[.36,.35,.34]},!0),mn(P,X[0],X[1],.9,1.7,2.1,1.9,24,{col:[.36,.35,.34]},!0),B)for(let E=0;E<9;E++)mn(P,X[0],X[1],1.7+E*1.3,3+E*1.3,1.05-E*.05+E%2*.12,1.05-E*.05,10,{col:[.42,.41,.4]},E===8);else mn(P,X[0],X[1],1.7,4.6,.7,.5,12,{col:[.3,.3,.3]},!0),mn(P,X[0],X[1],4.6,6.6,.45,.25,10,{col:Te("#4f8f7a"),par:[.7,.5,0,0]},!0);i.polys.push(Bn(Array.from({length:10},(E,F)=>[X[0]+Math.cos(F*.6283)*3.4,X[1]+Math.sin(F*.6283)*3.4]),{top:14})),i.places.push([B?"Vigelandsparken":y===3?"Studenterlunden":"Sofienbergparken",X[0],X[1],34])}}{let m=t(0,3),y=t(1,3),T=pn(Ie(y,m)),N=[-T[1],T[0]],P=gt(m,T,41),U=a(0,3),G=Te("#e3c98d"),z=(R,X,q,$,S,B={})=>{let E=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([it,tt])=>gt(gt(P,T,R+it*q),N,X+tt*$));for(let it=0;it<4;it++)On(U,E[it],E[(it+1)%4],.1,S,{sty:_e.palace,col:G,bay:3,fh:4.6,floors:3,seed:8001,base:.1,...B});let F=2.4,H=E.map(it=>Nt(it,S)),V=Nt(gt(gt(P,T,R),N,X-$+q),S+F),ut=Nt(gt(gt(P,T,R),N,X+$-q),S+F),nt={sty:_e.metal,col:Te("#50565a"),up:1};We(U,[H[0],H[1],V],nt),We(U,[H[1],H[2],ut,V],nt),We(U,[H[2],H[3],ut],nt),We(U,[H[3],H[0],V,ut],nt);for(let it=0;it<4;it++){let tt=E[it],W=E[(it+1)%4],Z=pn(Ie(W,tt)),I=Ee(tt,W,.5),ft=vi(tt,W);kn(U,[I[0]+ft[0]*.3,S-.2,I[1]+ft[1]*.3],Z,[Ki(Ie(W,tt))/2+.5,.4,.4],{col:[.75,.7,.6]})}i.polys.push(Bn(E,{top:S+2,solid:!0}))};z(-8,0,8,42,15),z(-16,-34,14,8,15),z(-16,34,14,8,15);for(let R=-3;R<=3;R++){let X=gt(gt(P,T,5),N,R*3);mn(U,X[0],X[1],5,14,.55,.48,12,{col:[.78,.74,.66]})}{let R=gt(P,T,2.8);kn(U,[R[0],2.6,R[1]],T,[3,2.5,11],{col:[.72,.68,.58]}),kn(U,[R[0],14.6,R[1]],T,[3,.7,11],{col:[.78,.74,.66]});let X=gt(P,T,5.8),q=[gt(X,N,-11),gt(X,N,11)];We(U,[Nt(q[0],15.3),Nt(q[1],15.3),Nt(X,18.6)].reverse(),{col:[.78,.74,.66]}),We(U,[Nt(q[0],15.3),Nt(X,18.6),Nt(P,18.6),Nt(gt(P,N,-11),15.3)],{sty:_e.metal,col:Te("#50565a"),up:1}),We(U,[Nt(q[1],15.3),Nt(X,18.6),Nt(P,18.6),Nt(gt(P,N,11),15.3)],{sty:_e.metal,col:Te("#50565a"),up:1}),i.polys.push(Bn([[-1,-1],[1,-1],[1,1],[-1,1]].map(([$,S])=>gt(gt(P,T,3+$*3),N,S*11)),{top:19,solid:!0}))}ri(i.marks,[gt(gt(P,T,6),N,-24),gt(gt(P,T,46),N,-9),gt(gt(P,T,46),N,9),gt(gt(P,T,6),N,24)].map(R=>Nt(R,.16)),Qe.cobble,[1.25,1.1,.92]);let Y=gt(P,T,27);mn(U,Y[0],Y[1],.13,3.6,1.8,1.4,4,{col:[.34,.33,.32]},!0),mn(U,Y[0],Y[1],3.6,5.6,.55,.7,8,{col:Te("#4f8f7a"),par:[.7,.5,0,0]},!0),i.polys.push(Bn(Array.from({length:8},(R,X)=>[Y[0]+Math.cos(X*.785)*1.8,Y[1]+Math.sin(X*.785)*1.8]),{top:6}));for(let R=0;R<90;R++){let X=qn(-32,44),q=qn(-72,72);if(X>2&&Math.abs(q)<28||Math.abs(q)<48&&X<6)continue;let $=gt(gt(P,T,X),N,q);yv(v,$,5)&&i.trees.every(S=>Math.hypot(S[0]-$[0],S[1]-$[1])>6.5)&&i.trees.push([...$,qn(.9,1.5)])}for(let R of[-36,-24,-13,13,24,36]){let X=gt(gt(P,T,9),N,R);i.glow.push([X[0],X[1],13,[1,.78,.5],.85])}for(let R of[-1,1])for(let X of[16,34])tf(i,gt(gt(P,T,X),N,R*15),[-N[0]*R,-N[1]*R]);i.places.push(["Slottet",gt(P,T,16)[0],gt(P,T,16)[1],46])}let M=[];for(let m=0;m<=gi;m++){let y=t(m,Ne),T=t(Math.max(0,m-1),Ne),N=t(Math.min(gi,m+1),Ne),P=vi(N,T);M.push([gt(y,P,e(Ne)),gt(y,P,e(Ne)+27)])}{let m=M[0],y=M[gi];M.unshift([[m[0][0]-60,m[0][1]],[m[1][0]-60,m[1][1]]]),M.push([[y[0][0]+60,y[0][1]],[y[1][0]+60,y[1][1]]])}i.coast=M;for(let m=0;m<M.length-1;m++){let[y,T]=M[m],[N,P]=M[m+1],U=pn(Ie(T,y)),G=pn(Ie(P,N)),z=6;for(let X=0;X<z;X++){let q=X/z,$=(X+1)/z,S=Ee(y,T,q),B=Ee(N,P,q),E=Ee(N,P,$),F=Ee(y,T,$);ri(i.surf,[Nt(S,.13),Nt(B,.13),Nt(E,.13),Nt(F,.13)],X===0||X===z-1?Qe.kerb:Qe.paving)}for(let[X,q,$,S,B]of[[y,N,0,.13,Qe.kerb],[P,T,-5,.13,Qe.quay]]){let E=vi(X,q),F=i.surf.n,H=B===Qe.kerb?[q,X]:[q,X],V=(B===Qe.kerb,E);for(let[ut,nt]of[[H[0],$],[H[1],$],[H[1],S],[H[0],S]])i.surf.v({position:Nt(ut,nt),normal:[V[0],0,V[1]],aTyp:B,aCol:[1,1,1]});i.surf.quad(F,F+1,F+2,F+3)}ri(i.surf,[Nt(T,-2.7),Nt(P,-2.7),Nt(gt(P,G,60),-9),Nt(gt(T,U,60),-9)],Qe.seabed),i.slabs.push(Bn([y,N,P,T]));let Y=Ki(Ie(P,T)),R=Math.floor(Y/9);for(let X=0;X<R;X++){let q=gt(Ee(T,P,(X+.5)/R),U,-.7);mn(i.posts,q[0],q[1],.13,.62,.16,.2,8,{col:[.03,.03,.032],par:[.6,.5,0,0]},!0)}}i.land=(m,y)=>{for(let T=0;T<M.length-1;T++){let N=M[T][1],P=M[T+1][1];if(m>=N[0]&&m<=P[0])return y<N[1]+(P[1]-N[1])*(m-N[0])/(P[0]-N[0])}return y<M[0][1][1]},i.minX=t(0,3)[0]-60,i.maxX=t(gi,3)[0]+60;for(let m of[0,1]){let y=t(m?gi:0,Ne),T=t(m?gi:0,Ne-1),N=y[0]+(m?15:-60),P=a(m?gi:-1,Ne),U=[[N,y[1]-12],[N+45,y[1]-12],[N+45,y[1]+33],[N,y[1]+33]];for(let G=0;G<4;G++)On(P,U[G],U[(G+1)%4],.1,16,{sty:_e.brick,col:Na[2],bay:3.4,fh:4,floors:4,seed:9e3+m,base:.1});We(P,U.map(G=>Nt(G,16)),{col:[.2,.18,.17],up:1}),i.polys.push(Bn(U,{top:16,solid:!0}))}i.patches=[];{let m=M[6][1],y=M[7][1],T=pn(Ie(y,m)),N=[-T[1],T[0]],P=gt(Ee(m,y,.5),N,-1.5),U=a(5,Ne),G=(S,B)=>gt(gt(P,T,S),N,B),z=(S,B,E)=>Nt(G(S,B),E),Y=Te("#ece9e2");i.opera={o:P,u:T,v:N};let R=(S,B,E,F,H,V,ut=6)=>{i.patches.push({x0:S,x1:B,z0:E,z1:F,h0:H,k:(V-H)/(F-E)});let nt=Math.max(2,Math.round((B-S)/8));for(let it=0;it<ut;it++)for(let tt=0;tt<nt;tt++){let W=it/ut,Z=(it+1)/ut,I=S+(B-S)*tt/nt,ft=S+(B-S)*(tt+1)/nt,ht=Mt=>H+(V-H)*Mt,_t=Mt=>E+(F-E)*Mt;ri(i.surf,[z(I,_t(W),ht(W)),z(ft,_t(W),ht(W)),z(ft,_t(Z),ht(Z)),z(I,_t(Z),ht(Z))],Qe.marble)}},X=9.13;R(-20,20,0,20,.14,.14,3),R(-46,-20,0,46,.14,X),R(20,46,0,46,.14,X),R(-46,46,46,62,X,X,2),R(-20,20,20,46,X+.02,X+.02,3),R(-46,46,62,110,X,-4,8);let q=(S,B)=>{let E=[z(S,0,-5),z(S,110,-5),z(S,62,X),z(S,46,X),z(S,0,.14)],F=[T[0]*B,0,T[1]*B],H=i.surf.n;for(let V of B<0?E:[...E].reverse())i.surf.v({position:V,normal:F,aTyp:Qe.marble,aCol:[.9,.9,.9]});for(let V=1;V<4;V++)i.surf.tri(H,H+V,H+V+1)};q(-46,-1),q(46,1);for(let S of[-1,1]){let B=G(20*S,20),E=G(20*S,46);S<0?On(U,B,E,.1,X,{sty:_e.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1}):On(U,E,B,.1,X,{sty:_e.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1})}On(U,G(-20,20),G(20,20),.1,X-.9,{sty:_e.glass,col:[.45,.46,.46],bay:1.7,fh:8.4,floors:1,seed:8600,base:.1});{let S=G(0,19.2);kn(U,[S[0],X-.42,S[1]],T,[20,.45,1.4],{col:Y,par:[0,.35,0,0]})}let $=[[-15,30],[15,30],[15,58],[-15,58]].map(S=>G(...S));for(let S=0;S<4;S++)On(U,$[S],$[(S+1)%4],X,X+12,{sty:_e.metal,col:Te("#c9cbcc"),seed:1});We(U,$.map(S=>Nt(S,X+12)),{col:Y,up:1}),i.polys.push(Bn($,{top:X+12,bot:X-1,solid:!0}));{let S=G(0,12);i.glow.push([S[0],S[1],16,[1,.7,.4],.9]),i.places.push(["Operahuset",G(0,30)[0],G(0,30)[1],52])}{let S=M[8][1],B=M[9][1],E=pn(Ie(B,S)),F=[-E[1],E[0]],H=gt(Ee(S,B,.42),F,-13),V=44,ut=a(8,Ne),nt=[[-13,-8],[13,-8],[13,8],[-13,8]].map(([W,Z])=>gt(gt(H,E,W),F,Z));for(let W=0;W<4;W++)On(ut,nt[W],nt[(W+1)%4],.1,V,{sty:_e.barcode,col:Te("#a9b3b5"),bay:2.2,fh:1.6,floors:27,seed:8700,base:.1});let it=nt.map(W=>gt(W,E,5)),tt={sty:_e.glass,col:Te("#8b989c"),par:[2.2,1.6,9,8701]};for(let W=0;W<4;W++){let Z=(W+1)%4;We(ut,[Nt(nt[Z],V),Nt(nt[W],V),Nt(it[W],V+16),Nt(it[Z],V+16)],tt)}We(ut,it.map(W=>Nt(W,V+16)),{col:[.3,.3,.3],up:1}),i.polys.push(Bn(nt,{top:V,solid:!0})),i.places.push(["MUNCH",H[0],H[1],34])}i.places.push(["Barcode",t(5,Ne-1)[0],t(5,Ne-1)[1]+42,60])}let x=40;{let m=i.minX-x,y=i.maxX+x,T=t(4,0)[1]-110,N=24;for(let P=m;P<y;P+=N)for(let U=T;U<Ne*lh+60;U+=N){let G=[[P,U],[P+N,U],[P+N,U+N],[P,U+N]];if(G.every(Y=>!i.land(Y[0],Y[1]+14)))continue;let z=G.map(Y=>{let R=Y[1];for(let X=0;X<M.length-1;X++){let q=M[X][0],$=M[X+1][0];Y[0]>=q[0]&&Y[0]<=$[0]&&(R=Math.min(R,q[1]+($[1]-q[1])*(Y[0]-q[0])/($[0]-q[0])+4))}return[Y[0],R]});ri(i.surf,[z[0],z[1],z[2],z[3]].map(Y=>Nt(Y,0)),Qe.asphalt)}}let f=(m,y,T,N,P,U)=>{let G=vi(m,y);ri(i.marks,[gt(m,G,T),gt(y,G,T),gt(y,G,-T),gt(m,G,-T)].map(z=>Nt(z,N)),P,U)},A=new Set,_=(m,y)=>[m,y].sort().join("|"),g=[];for(let m=1;m<8;m++)g.push([m,1]);for(let m=1;m<4;m++)g.push([8,m]);for(let m=8;m>1;m--)g.push([m,4]);for(let m=4;m>1;m--)g.push([1,m]);g.forEach((m,y)=>A.add(_(m+"",g[(y+1)%g.length]+"")));let L=i.edges=[];for(let m=0;m<=Ne;m++)for(let y=0;y<=gi;y++)y<gi&&r(y,m)&&L.push({a:[y,m],b:[y+1,m],w:r(y,m),row:m,name:dv[m]}),m<Ne&&L.push({a:[y,m],b:[y,m+1],w:o(y,m),col:y,name:pv[y]});for(let m of L){let y=t(...m.a),T=t(...m.b),N=Ki(Ie(T,y)),P=pn(Ie(T,y)),U=vi(y,T);m.A=y,m.B=T,m.t=P,m.L=N;let G=(m.row!==void 0?n(m.a[0]):e(m.a[1]))+7,z=(m.row!==void 0?n(m.b[0]):e(m.b[1]))+7;m.c0=G,m.c1=z;let Y=A.has(_(m.a+"",m.b+""));if(m.row===3){let q=G-4.5,$=z-4.5,S=6;for(let B=0;B<S;B++)f(gt(y,P,q+(N-q-$)*B/S),gt(y,P,q+(N-q-$)*(B+1)/S),m.w-.02,.012,Qe.cobble)}else{for(let q=G+2;q<N-z-2;q+=7.5)Y||f(gt(y,P,q),gt(y,P,Math.min(q+3.4,N-z)),.07,.014,Qe.mark);if(m.row===Ne||m.row===Ne-1)for(let q of[-1,1])f(gt(gt(y,P,G),U,q*(m.w-.45)),gt(gt(T,P,-z),U,q*(m.w-.45)),.06,.014,Qe.mark)}for(let[q,$,S]of[[y,1,G],[T,-1,z]]){let B=gt(q,P,$*(S-2.2)),E=Math.floor(m.w*2/1);if((m.a[0]*7+m.a[1]*3+($>0?1:2))%3&&m.row!==3)for(let H=0;H<E;H++){let V=gt(B,U,(H+.5)/E*2*m.w-m.w);f(gt(V,P,-1.5),gt(V,P,1.5),.25,.016,Qe.mark)}let F=gt(q,P,$*(S+.1));ri(i.marks,[gt(gt(F,U,$*.1),P,-.2),gt(gt(F,U,$*(m.w-.3)),P,-.2),gt(gt(F,U,$*(m.w-.3)),P,.2),gt(gt(F,U,$*.1),P,.2)].map(H=>Nt(H,.015)),Qe.mark)}let R=Math.max(2,Math.round(N/27));for(let q=0;q<R;q++){let $=gt(y,P,(q+.5)*N/R);if(m.row===Ne||m.row===Ne-1||m.row===3)for(let B of[-1,1]){let E=gt($,U,B*(m.w+.7));tf(i,E,[-U[0]*B,-U[1]*B])}else i.lamps.push([$[0],7.4,$[1],1]),i.bulbs.push([$[0],7.35,$[1],1]),kn(i.posts,[$[0],7.62,$[1]],U,[.34,.14,.34],{col:[.03,.03,.03]}),kn(i.posts,[$[0],8,$[1]],U,[m.w+Ju,.014,.014],{col:[.02,.02,.02]})}if(!Y&&m.row!==3&&m.row!==Ne){for(let q of[-1,1])for(let $=G+5;$<N-z-5;$+=5.7)if(Xn()<.42){let S=gt(gt(y,P,$),U,q*(m.w-1.15)),B=Math.atan2(P[0],P[1])+(q<0?0:Math.PI);i.parked.push([S[0],S[1],B,fs(xv),Xn()])}}if(m.row===3||m.row===Ne||m.col===1||m.col===5)for(let q of[-1,1])for(let $=G+7;$<N-z-4;$+=13.5)m.row,i.trees.push([...gt(gt(y,P,$),U,q*(m.w+1.25)),qn(.7,.95)])}{let m=g.map(U=>t(...U)),y=m.length,T=[];for(let U=0;U<y;U++){let G=m[(U+y-1)%y],z=m[U],Y=m[(U+1)%y],R=pn(Ie(G,z)),X=pn(Ie(Y,z)),q=R[0]*X[0]+R[1]*X[1]<-.7,$=q?18:17,S=gt(z,R,$),B=gt(z,X,$);for(let E=0;E<=10;E++){let F=E/10;T.push(Ee(Ee(S,z,F),Ee(z,B,F),F))}}let N=[];for(let U=0;U<T.length;U++){let G=T[U],z=T[(U+1)%T.length],Y=Math.max(1,Math.round(Ki(Ie(z,G))/8));for(let R=0;R<Y;R++)N.push(Ee(G,z,R/Y))}i.tram=N;let P=N.map((U,G)=>{let z=N[(G+N.length-1)%N.length],Y=N[(G+1)%N.length];return vi(z,Y)});i.tramN=P;for(let U of[-1.75,1.75])for(let G of[-.72,.72])for(let z=0;z<N.length;z++){let Y=(z+1)%N.length,R=gt(N[z],P[z],U+G),X=gt(N[Y],P[Y],U+G),q=.045;ri(i.marks,[gt(R,P[z],q),gt(X,P[Y],q),gt(X,P[Y],-q),gt(R,P[z],-q)].map($=>Nt($,.017)),Qe.rail),ri(i.marks,[gt(R,P[z],.11),gt(X,P[Y],.11),gt(X,P[Y],q),gt(R,P[z],q)].map($=>Nt($,.013)),Qe.asphalt,[.35,.35,.35])}for(let U of[-1.75,1.75])for(let G=0;G<N.length;G++){let z=(G+1)%N.length,Y=gt(N[G],P[G],U),R=gt(N[z],P[z],U),X=Ee(Y,R,.5),q=pn(Ie(R,Y));kn(i.posts,[X[0],5.9,X[1]],q,[Ki(Ie(R,Y))/2,.012,.012],{col:[.02,.02,.02]})}}i.lamps.push(...[-1,1].flatMap(m=>[8,30,52].map(y=>{let{o:T,u:N,v:P}=i.opera,U=gt(gt(T,N,m*45),P,y);return[U[0],.8+y*.17,U[1],.35]})));let C=new yo(16),D=new yo(16);for(let m of i.trees)i.polys.push(Bn(Array.from({length:6},(y,T)=>[m[0]+Math.cos(T*1.047)*.22,m[1]+Math.sin(T*1.047)*.22]),{top:6}));for(let m of i.parked){let y=[Math.sin(m[2]),Math.cos(m[2])],T=[y[1],-y[0]],N=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([U,G])=>gt(gt([m[0],m[1]],y,G*2.15),T,U*.88)),P=(N[1][0]-N[0][0])*(N[2][1]-N[0][1])-(N[1][1]-N[0][1])*(N[2][0]-N[0][0]);i.polys.push(Bn(P>0?N:N.reverse(),{top:1.4}))}for(let m of i.polys)C.add(m,m.bb,1.5);for(let m of i.slabs)D.add(m,m.bb,.5);let k=i.world={grip:1,dyn:[],patch(m,y,T){let{o:N,u:P,v:U}=i.opera,G=m-N[0],z=y-N[1],Y=G*P[0]+z*P[1],R=G*U[0]+z*U[1];if(Y<-46||Y>46||R<0||R>110)return null;let X=null,q=-99,$=null,S=99;for(let B of i.patches)if(Y>=B.x0&&Y<=B.x1&&R>=B.z0&&R<=B.z1){let E=B.h0+B.k*(R-B.z0);E<=T+.55?E>q&&(q=E,X=B):E<S&&(S=E,$=B)}return k.ph=X?q:S,X||$},height(m,y,T=0){if(k.patch(m,y,T))return k.ph;for(let N of D.at(m,y)){let P=xo(N,m,y);if(P<0)return .13*hh(-P/.22,0,1)}return i.land(m,y)?0:-4},gradient(m,y,T){let N=k.patch(m,y,T);if(!N||!N.k)return[0,0];let P=i.opera.v;return[N.k*P[0],N.k*P[1]]},wallNormal(m,y,T,N,P){let U=0,G=0;for(let Y=0;Y<16;Y++){let R=Y*.3927,X=Math.cos(R),q=Math.sin(R);k.height(m+X*.9,y+q*.9,T)-T<.55&&(U+=X,G+=q)}let z=Math.hypot(U,G);if(z<.1){let Y=Math.hypot(N,P)||1;return[-N/Y,-P/Y]}return[U/z,G/z]},collide(m,y,T,N){let P=null,U=(G,z,Y)=>{if(N>G.top-.3||G.bot!==void 0&&N<G.bot)return;let R=xo(G,m,y);R<T&&(!P||T-R>P.depth)&&(P={nx:G.nrm[G.k][0],nz:G.nrm[G.k][1],depth:T-R,vx:z,vz:Y,p:G})};for(let G of C.at(m,y))U(G,0,0);for(let G of k.dyn)Math.abs(G.cx-m)<20&&Math.abs(G.cz-y)<20&&U(G,G.vx,G.vz);return P},solid(m,y,T,N){for(let P of C.at(m,y))if(P.solid&&N<P.top&&!(P.bot!==void 0&&N<P.bot)&&xo(P,m,y)<T)return!0;return!1}};return i.street=(m,y)=>{let T=null,N=14;for(let P of L){let U=m-P.A[0],G=y-P.A[1],z=U*P.t[0]+G*P.t[1];if(z<-4||z>P.L+4)continue;let Y=Math.abs(U*P.t[1]-G*P.t[0]);Y<N&&(N=Y,T=P)}return T&&T.name},i.cells=v,i.mkPoly=Bn,i.H=C,Mv(i,v),i}function yv(i,t,e){return i.some(n=>n.k==="palace"&&xo(Bn(n.inn),t[0],t[1])<-e*.3)}function _v(i,t,e,n,s,r){let o=Bn(t),a=0,c=1,l=Ie(n,e);for(let u=0;u<4;u++){let d=o.nrm[u],v=o.pts[u],M=l[0]*d[0]+l[1]*d[1],x=(v[0]-e[0])*d[0]+(v[1]-e[1])*d[1];if(Math.abs(M)<1e-6)continue;let f=x/M;M>0?c=Math.min(c,f):a=Math.max(a,f)}let h=gt(e,l,a),p=gt(e,l,c);ri(i.marks,[gt(h,s,r),gt(p,s,r),gt(p,s,-r),gt(h,s,-r)].map(u=>Nt(u,.15)),Qe.paving)}function tf(i,t,e){let n=i.posts,s={col:[.025,.027,.03],par:[.7,.45,0,0]};mn(n,t[0],t[1],.1,.8,.11,.09,8,s),mn(n,t[0],t[1],.8,7.2,.07,.05,8,s);let r=gt(t,e,1.7),o=gt(t,e,.85);kn(n,[o[0],7.2,o[1]],e,[.9,.035,.035],s),kn(n,[r[0],7.2,r[1]],e,[.36,.06,.15],s),i.lamps.push([r[0],7.1,r[1],.8]),i.bulbs.push([r[0],7.12,r[1],.8])}function Mv(i,t){let e=i.minX-30,n=i.maxX+30,s=i.node(4,0)[1]-95,r=Ne*lh+175,o=1024,a=768,c=(n-e)/o,l=(r-s)/a,h=new Float32Array(o*a*3),p=(L,C,D,k)=>{let m=Math.max(0,(L-D-e)/c|0),y=Math.min(o-1,(L+D-e)/c|0),T=Math.max(0,(C-D-s)/l|0),N=Math.min(a-1,(C+D-s)/l|0);for(let P=T;P<=N;P++)for(let U=m;U<=y;U++){let G=Math.hypot(e+(U+.5)*c-L,s+(P+.5)*l-C);G<D&&k((P*o+U)*3,G)}},u=[1,.66,.34];for(let[L,C,D,k]of i.lamps)p(L,D,24,(m,y)=>{let T=Math.max(C,3),N=k*1.1*T*T*T/Math.pow(y*y+T*T,1.5)*(1-(y/24)**2);for(let P=0;P<3;P++)h[m+P]+=N*u[P]});for(let[L,C,D,k,m]of i.glow)p(L,C,D+3,(y,T)=>{let N=m*(1-T/(D+3))**1.6;for(let P=0;P<3;P++)h[y+P]+=N*k[P]});let d=4,v=o/d,M=a/d,x=new Float32Array(v*M),f=new Float32Array(v*M);for(let L of i.polys)if(L.top>8){let C=Math.max(0,(L.bb[0]-e)/c/d|0),D=Math.min(v-1,(L.bb[2]-e)/c/d|0),k=Math.max(0,(L.bb[1]-s)/l/d|0),m=Math.min(M-1,(L.bb[3]-s)/l/d|0);for(let y=k;y<=m;y++)for(let T=C;T<=D;T++)xo(L,e+(T+.5)*c*d,s+(y+.5)*l*d)<0&&(x[y*v+T]=Math.max(x[y*v+T],L.top))}for(let L of i.trees){let C=(L[0]-e)/c/d|0,D=(L[1]-s)/l/d|0;C>=0&&D>=0&&C<v&&D<M&&(x[D*v+C]=Math.max(x[D*v+C],4.5))}for(let L=0;L<M;L++)for(let C=0;C<v;C++){if(x[L*v+C]>8){f[L*v+C]=-1;continue}let D=0;for(let k=0;k<12;k++){let m=Math.cos(k*.5236),y=Math.sin(k*.5236),T=0;for(let N=1;N<13;N++){let P=C+m*N|0,U=L+y*N|0;if(P<0||U<0||P>=v||U>=M)break;T=Math.max(T,x[U*v+P]/(N*c*d))}D+=1/(1+T*T)}f[L*v+C]=D/12}for(let L=0;L<5;L++){let C=f.slice();for(let D=1;D<M-1;D++)for(let k=1;k<v-1;k++)if(C[D*v+k]<0){let m=0,y=0;for(let T=-1;T<=1;T++)for(let N=-1;N<=1;N++){let P=C[(D+T)*v+k+N];P>=0&&(m+=P,y++)}y&&(f[D*v+k]=m/y)}}let A=new Uint16Array(o*a*4),_=Ou.toHalfFloat;for(let L=0;L<a;L++)for(let C=0;C<o;C++){let D=L*o+C,k=hh((C+.5)/d-.5,0,v-1.001),m=hh((L+.5)/d-.5,0,M-1.001),y=k|0,T=m|0,N=k-y,P=m-T,U=(G,z)=>Math.max(.3,f[Math.min(M-1,z)*v+Math.min(v-1,G)]);for(let G=0;G<3;G++)A[D*4+G]=_(Math.min(6,h[D*3+G]));A[D*4+3]=_((U(y,T)*(1-N)+U(y+1,T)*N)*(1-P)+(U(y,T+1)*(1-N)+U(y+1,T+1)*N)*P)}let g=new Vs(A,o,a,ui,zi);g.minFilter=g.magFilter=vn,g.needsUpdate=!0,i.map=g,i.mapRect=new ke(e,s,1/(n-e),1/(r-s))}var _o=`
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec3 h23(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`,ki=_o+`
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
`,ws=`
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
`;var nf=new Uint8Array(65536);function bv(){let i=nf,t=1234567;for(let n=0;n<i.length;n++)t=t*48271%2147483647,i[n]=t>>8&255;let e=new Vs(i,256,256,po);return e.wrapS=e.wrapT=bs,e.minFilter=e.magFilter=vn,e.needsUpdate=!0,e}var Yn={};for(let[i,t]of Object.entries({uSunDir:new Q(0,1,0),uSunCol:new ae,uZen:new ae,uHor:new ae,uGlow:new ae,uGnd:new ae,uRim:new ae,uTime:0,uLamp:1,uWet:1,uCaus:1,uLit:.4,uShNear:null,uShFar:null,uShNearM:new le,uShFarM:new le,uCity:null,uCityR:new ke,uHeadP:new Q,uHeadD:new Q(0,0,1),uHeadC:new ae,uTailP:new Q,uTailC:new ae,uRefl:null,uReflM:new le,uOpera:new ke,uBrake:0,uStars:0,uNoise:bv()}))Yn[i]={value:t};var Zs=[.6,.655],Sv=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,c)=>nf[(c&255)*256+(a&255)]/255;return(o(e,n)*(1-s)+o(e+1,n)*s)*(1-r)+(o(e,n+1)*(1-s)+o(e+1,n+1)*s)*r};function fh(i,t){let e=i*.16+7.3,n=t*.16+7.3,s=.5,r=0;for(let a=0;a<4;a++)r+=s*Sv(e,n),[e,n]=[1.6*e-1.2*n,1.2*e+1.6*n],s*=.5;let o=Math.min(1,Math.max(0,(r-Zs[0])/(Zs[1]-Zs[0])));return o*o*(3-2*o)}var xi=i=>new Tn({glslVersion:Ui,...i,uniforms:{...Yn,...i.uniforms||{}}}),yi=`layout(location=0) out vec4 oCol;
`;function sf(i){return xi({uniforms:{pA:{value:i.plaster.a},pB:{value:i.plaster.b},bA:{value:i.brick.a},bB:{value:i.brick.b},tA:{value:i.tile.a},tB:{value:i.tile.b}},vertexShader:ws+`in vec3 aCol; in vec4 aPar; in float aSty; out vec3 vW,vN,vC; out vec2 vUv; flat out vec4 vP; flat out float vS;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vUv=uv; vC=aCol; vP=aPar; vS=aSty; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:ki+yi+`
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
      }`})}var rf=`
uniform sampler2D uRefl; uniform mat4 uReflM;
vec3 planar(vec3 p,vec2 off,float r){ vec4 q=uReflM*vec4(p,1.); vec2 u=q.xy/q.w+off; float l=r*5.5; 
  vec3 c=textureLod(uRefl,u,l).rgb*.4; float st=.012+r*.11; c+=textureLod(uRefl,u+vec2(0.,st*.55),l+.4).rgb*.3+textureLod(uRefl,u-vec2(0.,st*.55),l+.4).rgb*.3; return c; }
`;function dh(i){let t={};for(let[e,n]of[["a","asphalt"],["p","paving"],["c","cobble"]])t[e+"A"]={value:i[n].a},t[e+"B"]={value:i[n].b};return xi({uniforms:t,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:0,vertexShader:ws+`in float aTyp; in vec3 aCol; out vec3 vW,vN,vC; flat out float vT;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vT=aTyp; vC=aCol; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:ki+rf+yi+`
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
        float pud=smoothstep(${Zs[0]},${Zs[1]},low+(.5-hgt)*.16)*pk; float damp_=max(wetK*smoothstep(.25,.6,low+.15),smoothstep(${(Zs[0]-.09).toFixed(3)},${Zs[0]},low)*pk*.9);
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
      }`})}function of(){return xi({transparent:!0,depthWrite:!0,vertexShader:"in float aD; out vec3 vW; out float vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vD=aD; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:ki+rf+yi+`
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
      }`,blending:Kl,blendSrc:$l,blendDst:io})}function af(i){return xi({side:Fn,uniforms:{tL:{value:i}},vertexShader:ws+`in float aR; uniform float uTime; out vec3 vW,vN; out vec2 vUv; out float vR,vI;
      void main(){ vec4 w=wpos(); 
        #ifdef USE_INSTANCING
          vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071);
        #else
          vI=0.;
        #endif
        w.xz+=sin(uTime*1.7+w.x*.7+w.y*2.+aR*6.)*.035*(w.y*.2); vW=w.xyz; vN=wnrm(normal); vUv=uv; vR=aR; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:ki+yi+`in vec3 vW,vN; in vec2 vUv; in float vR,vI; uniform sampler2D tL;
      void main(){ vec4 t=texture(tL,vUv); if(t.a<.42) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
        Surf s; vec3 au=mix(vec3(.55,.30,.045),vec3(.62,.42,.07),vR); vec3 gr=mix(vec3(.10,.16,.03),vec3(.2,.24,.05),vR); s.alb=mix(gr,au,smoothstep(.25,.75,vI+.25*(vR-.5)))*(.35+.75*t.r)*(.55+.45*smoothstep(-.9,.6,N.y)); s.n=N; s.rough=.75; s.metal=0.; s.ao=.55+.45*vR; s.spec=.6; s.emi=vec3(0.);
        vec3 c=shade(s,vW,vec3(0,1,0),V,vec3(0.),0.,.25); float bk=pow(max(dot(-V,uSunDir),0.),3.); c+=s.alb*uSunCol*(.10+bk*.5)*sunShadow(vW,vec3(0,1,0));
        oCol=vec4(c,1.); }`})}function cf(i){return xi({side:Fn,uniforms:{tL:{value:i}},vertexShader:ws+"out vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:yi+"in vec2 vUv; uniform sampler2D tL; void main(){ if(texture(tL,vUv).a<.42) discard; oCol=vec4(1.); }"})}var Fa=(i={},t)=>xi({defines:i,uniforms:t?{uB:t}:{},side:Fn,vertexShader:ws+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:yi+"void main(){ oCol=vec4(1.); }"});function lf(){return xi({side:Wn,depthWrite:!1,vertexShader:"out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:ki+yi+`in vec3 vD; uniform float uStars; uniform vec4 uCloud;
      void main(){ vec3 d=normalize(vD); vec3 c=skyGrad(d); float s=max(dot(d,uSunDir),0.);
        if(d.y>.01){ vec2 p=d.xz/(d.y+.12)*1.15; float t=uTime*.006; float n=fbm(p*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float cl=smoothstep(uCloud.x,uCloud.x+.32,n)*smoothstep(.01,.16,d.y);
          float n2=fbm((p+normalize(uSunDir.xz)*.22)*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float lit=clamp(.5+(n-n2)*3.2,0.,1.);
          vec3 cc=mix(uZen*.55+uHor*.28,uGlow*1.05+uHor*.6,lit*(.35+.65*pow(s,1.5))); cc+=uGlow*pow(s,14.)*(1.-cl)*.9; c=mix(c,cc,cl*uCloud.y);
          vec2 g=floor(d.xz/(d.y+.3)*190.); float st=step(.9965,h21(g)); c+=st*uStars*(1.-cl)*h21(g+3.)*(.6+.4*sin(uTime*3.+h21(g)*40.)); }
        c+=uSunCol*smoothstep(.99955,.99985,dot(d,uSunDir))*uCloud.z*1.6;
        oCol=vec4(min(c,vec3(40.)),1.); }`,uniforms:{uCloud:Yn.uCloud||(Yn.uCloud={value:new ke(.42,.8,1,0)})}})}function hf(){return xi({vertexShader:"in vec3 aCol; out vec3 vW,vN,vC; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vC=aCol; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:ki+yi+`in vec3 vW,vN,vC; void main(){ vec3 N=normalize(vN+ (vec3(tnoise(vW.xz*.09),.5,tnoise(vW.zx*.11))-.5)*1.1); float n=fbm(vW.xz*.05); vec3 al=vC*(.5+n);
      vec3 c=al*(envDiff(N)+uSunCol/PI*max(dot(N,uSunDir),0.)); vec2 g=floor(vW.xz/14.); float li=step(.975,h21(g))*step(vW.y,120.)*step(length(fract(vW.xz/14.)-.5),.28); c+=li*vec3(1.,.6,.3)*uLamp*1.6*step(.12,vC.g+.1); oCol=vec4(c,1.); }`})}function uf(i){return xi({uniforms:{tS:{value:i}},vertexShader:"in float aK; out vec2 vUv; out float vK; void main(){ vUv=uv; vK=aK; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:yi+"in vec2 vUv; in float vK; uniform sampler2D tS; uniform float uLamp; void main(){ vec3 t=texture(tS,vUv).rgb; vec3 g=textureLod(tS,vUv,4.).rgb; oCol=vec4(t*t*(1.6+4.2*uLamp)*vK+g*.25*uLamp+vec3(.012),1.); }"})}function ff(){return xi({vertexShader:ws+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:yi+"uniform float uLamp; void main(){ oCol=vec4(vec3(1.,.72,.42)*(.4+uLamp*15.),1.); }"})}function wv(){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,512),t.strokeStyle=t.fillStyle="#fff",t.lineWidth=34,t.lineJoin="round",t.lineCap="butt";let e={D:[[[0,0],[70,0],[100,30],[100,130],[70,160],[0,160],[0,48]]],A:[[[0,160],[0,40],[32,0],[100,0],[100,160]],[[0,98],[100,98]]],I:[[[0,0],[0,160]]],N:[[[0,160],[0,0],[68,0],[100,34],[100,160]]],E:[[[104,0],[24,0],[0,24],[0,136],[24,160],[104,160]],[[0,80],[92,80]]],S:[[[104,0],[24,0],[0,22],[0,58],[22,80],[78,80],[100,102],[100,138],[76,160],[-4,160]]]},n=40;t.setTransform(1,0,-.1,1,24,48);for(let r of"DAINESE"){for(let o of e[r])t.beginPath(),o.forEach((a,c)=>t[c?"lineTo":"moveTo"](n+a[0],a[1])),t.stroke();n+=r==="I"?44:146}t.setTransform(1,0,0,1,0,256),t.beginPath(),t.moveTo(10,34),t.quadraticCurveTo(128,78,246,34),t.quadraticCurveTo(206,150,128,236),t.quadraticCurveTo(50,150,10,34),t.fill(),t.fillStyle="#000";for(let r of[-1,1])t.beginPath(),t.moveTo(128+r*74,74),t.quadraticCurveTo(128+r*40,92,128+r*12,92),t.lineTo(128+r*12,190),t.quadraticCurveTo(128+r*22,132,128+r*74,74),t.fill();let s=new Gs(i);return s.colorSpace=Vi,s.anisotropy=8,s.wrapS=s.wrapT=rs,s.generateMipmaps=!0,s.minFilter=hi,s}function Mo(i={}){return xi({defines:i,vertexShader:ws+`in vec3 aCol; in vec4 aMat; in float aAO; out vec3 vW,vN,vC,vL; out float vA; flat out vec4 vM; out vec2 vUv;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vC=aCol; vM=aMat; vA=aAO; vL=position; vUv=uv;
        #ifdef SKIN
          vL=aRest;
        #endif
        #ifdef USE_INSTANCING_COLOR
          if(int(aMat.w+.5)==4) vC=instanceColor;
        #endif
        gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:ki+yi+`in vec3 vW,vN,vC,vL; in float vA; flat in vec4 vM; in vec2 vUv; uniform float uBrake; uniform float uKick; uniform sampler2D tLogo;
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
          else if(pt==1){ s.alb=vec3(.020); rib=UP(.055,y); s.ao*=1.-.6*smoothstep(.0030,.0010,X)*(1.-UP(.05,y)); }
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
        s.n=N; vec3 c=shade(s,vW,gn,V,vec3(0.),0.,kick); oCol=vec4(min(c,vec3(45.)),1.); }`,uniforms:{uKick:{value:1},tLogo:{value:i.RIDER?wv():null},...i.SKIN?{uB:{value:Array.from({length:10},()=>new le)}}:{}}})}function df(){return xi({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"in float aA; in float aS; out float vA,vS; out vec2 vP; void main(){ vA=aA; vS=aS; vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:_o+yi+"in float vA,vS; in vec2 vP; void main(){ float t=.7+.5*vnoise(vP*22.); oCol=vec4(vec3(.004),clamp(vA*t*smoothstep(1.,.65,abs(vS)),0.,.82)); }"})}function pf(){return xi({transparent:!0,depthWrite:!1,vertexShader:"in vec4 iP; in vec4 iQ; out vec2 vU; out float vA,vK; out vec3 vW; void main(){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iQ.y),s=sin(iQ.y); vec2 p=mat2(c,s,-s,c)*position.xy; vW=iP.xyz+(R*p.x+U*p.y)*iP.w; vU=position.xy; vA=iQ.x; vK=iQ.z; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:ki+yi+`in vec2 vU; in float vA,vK; in vec3 vW; void main(){ float r=length(vU); float n=fbm(vU*1.9+vK*37.); float a=smoothstep(1.,.1,r+(n-.5)*.9)*vA; if(a<.004) discard; vec4 cm=cityMap(vW,vec3(0.)); vec3 V=normalize(cameraPosition-vW); float ph=.35+1.4*pow(max(dot(-V,uSunDir),0.),4.);
      vec3 L=vW-uHeadP; vec3 c=envDiff(vec3(0,1,0))*cm.a*.75+cm.rgb*uLamp*.4+uSunCol*.16*ph*sunShadow(vW,vec3(0,1,0))+uTailC*.3/(.4+dot(vW-uTailP,vW-uTailP)); oCol=vec4(c*(.75+.4*n),a); }`})}var Oa=Math.min,ka=Math.max,Ks=Math.abs,gf=Math.hypot,Ur=(i,t=0,e=1)=>Oa(e,ka(t,i)),za=(i,t,e)=>i+(t-i)*e,je=(i,t,e)=>{let n=Ur((e-i)/(t-i));return n*n*(3-2*n)},vf=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),ds=i=>{let t=i-Math.floor(i),e=1-Ks(2*t-1);return e*Math.sqrt(e)},Jn=10,mf=new Float64Array(5);function Nr(i,t){let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=je(0,1,(t-n[0])/(s[0]-n[0]))*.5+Ur((t-n[0])/(s[0]-n[0]))*.5;for(let o=0;o<5;o++)mf[o]=za(n[o+1]||0,s[o+1]||0,r);return mf}function Fr(i,t,e,n){let s=e[0],r=t-e[4],o=r>0?e[1]:e[2],a=Ks(i-e[3])/s,c=Ks(r)/o,l=(a**n+c**n)**(1/n);return l<.001?-Oa(s,o):(l-1)/gf((a/l)**(n-1)/s,(c/l)**(n-1)/o)}var Tv=[[-.06,.134,.102,.098],[.02,.134,.1,.096],[.09,.143,.104,.1],[.17,.163,.11,.112],[.25,.184,.114,.122],[.31,.192,.108,.122],[.36,.178,.092,.112],[.42,.13,.075,.09]],Av=[[-.11,.118,.085,.105],[-.05,.15,.098,.112],[.03,.15,.1,.116],[.09,.142,.1,.102],[.15,.134,.1,.097]],Rv=i=>.045*Math.sqrt(Ur((i-.165)/.16))+.006*je(.3,.44,i);function Cv(i,t,e){let n=Fr(i,e,Nr(Tv,t),3.1);n=cn(n,t-(.405-.3*ka(0,i-.05)),.035),n=cn(n,-(t+.07),.02),n=$e(n,In(i-.15+(t-.23)*-.22,t-.215,e+.05,.036,.115,.052,.026),.035);{let a=i-.092,c=e+.103,l=.94*a-.34*c,h=.34*a+.94*c;n=$e(n,In(l,t-.292,h,.062,.078,.018,.014),.034)}n=$e(n,In(i-.078,t-.262,e-.094,.074,.052,.022,.016),.024),n=$e(n,Ba(i,t,e,[.03,.44,-.016],[.178,.372,-.022],.05,.042),.04),n=$e(n,Ba(i,t,e,[0,.36,-.012],[0,.474,.014],.072,.065),.035);let s=e<0?1:0;return n-=s*(.005*je(.007,-.003,i-Rv(t))*je(.15,.17,t)*je(.47,.44,t)),n+=s*.0065*vf(i,0,.02)*je(.16,.1,t)*je(0,.04,t),n-=.0048*ds((t*1.25+e*.9)*21)*je(.075,.125,i)*je(.02,.06,t)*je(.2,.13,t),n-=(1-s)*.0042*ds((t-i*.7)*20)*je(.03,.08,t)*je(.21,.15,t),n}function Pv(i,t,e){let n=Fr(i,e,Nr(Av,t),2.8);n=cn(n,t-.16,.02),n=cn(n,-(t+.092),.03);let s=je(0,-.05,e);return n=$e(n,Ha(i-.062,t+.032,e+.064,.076,.092,.068),.045),n=$e(n,Ba(i,t,e,[.05,.05,-.058],[.098,-.04,-.044],.044,.052),.045),n+=s*.0055*vf(i,0,.015)*je(.055,-.02,t),n-=s*.0022*ds((t-i*.9)*17)*je(-.03,-.07,t),n-=.0045*ds((t+i*.8)*19)*(e>0?1:0)*je(-.09,-.04,t)*je(.09,.04,t),n}var Iv=[[-.06,.052,.054,.056],[0,.064,.06,.064],[.05,.066,.06,.066],[.11,.056,.055,.06],[.17,.05,.054,.056],[.23,.046,.048,.05],[.3,.044,.044,.046]];function Lv(i,t,e){let n=Fr(i,e,Nr(Iv,t),2.7);return n=cn(n,-(t+.058),.035),n=cn(n,t-.312,.025),n=$e(n,In(i-.026,t-.03,e+.002,.046,.06,.05,.024),.022),n=$e(n,In(i,t-.15,e-.026,.03,.055,.026,.018),.02),n=$e(n,In(i-.008,t-.14,e+.036,.03,.06,.022,.016),.02),n-.005*ds((t+e*.5)*21)*je(.17,.21,t)*je(.3,.27,t)*(e>0?1:.35)}var Dv=[[-.04,.044,.044,.046],[.02,.048,.046,.05],[.07,.05,.047,.05],[.13,.043,.042,.044],[.2,.034,.035,.035],[.27,.03,.032,.031]];function Uv(i,t,e){let n=Fr(i,e,Nr(Dv,t),2.7);return n=cn(n,-(t+.044),.03),n=cn(n,t-.268,.01),n=$e(n,In(i-.012,t-.07,e+.01,.038,.072,.034,.02),.02),n-.005*ds((t-e*.6)*21)*je(0,.03,t)*je(.11,.07,t)*(e>0?1:0)}var Nv=[[-.08,.078,.078,.088],[0,.088,.086,.096],[.1,.089,.09,.09,0,.002],[.2,.08,.086,.078,0,.004],[.29,.067,.072,.066,0,.003],[.37,.058,.062,.058],[.47,.054,.058,.052]];function Fv(i,t,e){let n=Fr(i,e,Nr(Nv,t),2.7);return n=cn(n,-(t+.085),.04),n=cn(n,t-.47,.03),n=$e(n,In(i-.034,t-.19,e-.03,.042,.13,.046,.026),.022),n=$e(n,In(i+.028,t-.27,e-.04,.03,.065,.034,.02),.022),n=$e(n,In(i,t-.428,e-.012,.052,.046,.05,.022),.018),n-.006*ds((t-e*.9)*17)*je(-.03,.01,t)*je(.12,.06,t)*(e>0?1:.3)-.005*ds((t+e*.5)*19)*(e<0?1:0)*je(.3,.34,t)*je(.45,.42,t)}var zv=[[-.05,.05,.05,.046],[.02,.055,.052,.052],[.09,.056,.048,.066,0,-.004],[.15,.055,.046,.07,0,-.006],[.22,.049,.044,.058,0,-.004],[.3,.044,.044,.046],[.36,.044,.044,.046]];function Ov(i,t,e){let n=Fr(i,e,Nr(zv,t),2.6);return n=cn(n,-(t+.052),.03),n=cn(n,t-.345,.01),n=$e(n,cn(In(i,t-.115,e-.03,.036,.115,.026,.01),Ks(i)*.8+e-.074,.006),.014),n=$e(n,In(i+.018,t-.125,e+.044,.026,.07,.026,.018),.02),n-.005*ds((t-e*.7)*19)*je(.01,.04,t)*je(.1,.07,t)*(e<0?1:0)}function xf(i,t,e=.01){let n=[0,1,2,4,6,8].map(tt=>i[tt].clone().invert().elements),s=new Float64Array(6),r=[Pv,Cv,Lv,Uv,Fv,Ov],o=[[-.05,.1,.235],[.02,.44,.275],[0,.28,.115],[0,.25,.085],[0,.43,.145],[0,.34,.11]],a=new Float64Array(6),c=(tt,W,Z)=>{let I=Ks(tt),ft=9;for(let St=0;St<6;St++){let w=n[St],b=o[St],j=w[0]*I+w[4]*W+w[8]*Z+w[12],st=w[1]*I+w[5]*W+w[9]*Z+w[13],dt=w[2]*I+w[6]*W+w[10]*Z+w[14],at=st-Ur(st,b[0],b[1]);a[St]=Math.sqrt(j*j+at*at+dt*dt)-b[2],ft=Oa(ft,a[St]+.16)}let ht=9;for(let St=0;St<6;St++){if(a[St]>ht+.07||a[St]>ft+.07){s[St]=a[St];continue}let w=n[St],b=w[0]*I+w[4]*W+w[8]*Z+w[12],j=w[1]*I+w[5]*W+w[9]*Z+w[13],st=w[2]*I+w[6]*W+w[10]*Z+w[14];s[St]=St<2?r[St](Ks(b),j,st):r[St](-b,j,st),s[St]<ht&&(ht=s[St])}let _t=$e(s[0],s[1],.045),Mt=$e(s[2],s[3],.026),Ct=$e(s[4],s[5],.02);return _t=$e(_t,Ct,.034),Oa($e(_t,s[2],.04),Mt)},l=[-.46,.22,-.62],h=[.46,1.5,.42],p=[0,1,2].map(tt=>Math.ceil((h[tt]-l[tt])/e/4)*4+1),[u,d,v]=p,M=new Float32Array(u*d*v).fill(1),x=new Int32Array(u*d*v).fill(-1),f=(tt,W,Z)=>(Z*d+W)*u+tt,A=e*3.47*1.25+.012,_=new Uint8Array((u-1>>2)*(d-1>>2)*(v-1>>2)),g=u-1>>2,L=d-1>>2,C=new Uint8Array(M.length);for(let tt=0;tt<v-1;tt+=4)for(let W=0;W<d-1;W+=4)for(let Z=u-5;Z>=0;Z-=4){if(Z+4<=u>>1){let ht=_[((tt>>2)*L+(W>>2))*g+(u-5-Z>>2)];_[((tt>>2)*L+(W>>2))*g+(Z>>2)]=ht;for(let _t=tt;_t<=tt+4;_t++)for(let Mt=W;Mt<=W+4;Mt++)for(let Ct=Z;Ct<=Z+4;Ct++){let St=f(Ct,Mt,_t);C[St]||(M[St]=M[f(u-1-Ct,Mt,_t)],ht&&(C[St]=1))}continue}let I=c(l[0]+(Z+2)*e,l[1]+(W+2)*e,l[2]+(tt+2)*e),ft=Ks(I)<A;_[((tt>>2)*L+(W>>2))*g+(Z>>2)]=ft?1:0;for(let ht=tt;ht<=tt+4;ht++)for(let _t=W;_t<=W+4;_t++)for(let Mt=Z;Mt<=Z+4;Mt++){let Ct=f(Mt,_t,ht);C[Ct]||(ft?(M[Ct]=c(l[0]+Mt*e,l[1]+_t*e,l[2]+ht*e),C[Ct]=1):M[Ct]=I)}}let D=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],k=new Float32Array(8),m=[],y=[],T=[],N=[],P=e*.45,U=[],G=[0,1,3,2,5,4,7,6,9,8];for(let tt=0;tt<v-1;tt++)for(let W=0;W<d-1;W++)for(let Z=u-2;Z>=0;Z--){if(Z<u-1>>1){let ct=x[f(u-2-Z,W,tt)];if(ct>=0){x[f(Z,W,tt)]=m.length;let wt=m[ct],Pt=y[ct];m.push([-wt[0],wt[1],wt[2]]),y.push([-Pt[0],Pt[1],Pt[2]]),T.push(T[ct]),N.push(Float32Array.from(G,Xt=>N[ct][Xt]))}continue}if(!_[((tt>>2)*L+(W>>2))*g+(Z>>2)])continue;let I=0;for(let ct=0;ct<8;ct++)k[ct]=M[f(Z+(ct&1),W+(ct>>1&1),tt+(ct>>2))],k[ct]<0&&(I|=1<<ct);if(I===0||I===255)continue;let ft=0,ht=0,_t=0,Mt=0;for(let[ct,wt]of D)if(k[ct]<0!=k[wt]<0){let Pt=k[ct]/(k[ct]-k[wt]);ft+=za(ct&1,wt&1,Pt),ht+=za(ct>>1&1,wt>>1&1,Pt),_t+=za(ct>>2,wt>>2,Pt),Mt++}ft=l[0]+(Z+ft/Mt)*e,ht=l[1]+(W+ht/Mt)*e,_t=l[2]+(tt+_t/Mt)*e;let Ct=0,St=0,w=0,b=1;for(let ct=0;ct<2&&(Ct=c(ft+P,ht,_t)-c(ft-P,ht,_t),St=c(ft,ht+P,_t)-c(ft,ht-P,_t),w=c(ft,ht,_t+P)-c(ft,ht,_t-P),b=gf(Ct,St,w)||1,!ct);ct++){let wt=Ur(c(ft,ht,_t)/(b/(2*P)),-e*.6,e*.6);ft-=Ct/b*wt,ht-=St/b*wt,_t-=w/b*wt}Ct/=b,St/=b,w/=b;let j=0,st=1;for(let ct of[.014,.035,.07,.12])j+=ka(0,ct-c(ft+Ct*ct,ht+St*ct,_t+w*ct))/ct*st,st*=.75;c(ft,ht,_t);let dt=ft>=0?0:1,at=new Float32Array(Jn),Tt=[0,1,2+dt,4+dt,6+dt,8+dt],rt=0;for(let ct=1;ct<6;ct++)s[ct]<s[rt]&&(rt=ct);let vt=[[0,1,4],[1,0,2],[2,1,3],[3,2],[4,0,5],[5,4]][rt],Ft=0;for(let ct of vt){let wt=Math.exp(-(s[ct]-s[rt])/.012);at[Tt[ct]]=wt,Ft+=wt}for(let ct=0;ct<Jn;ct++)at[ct]/=Ft;x[f(Z,W,tt)]=m.length,m.push([ft,ht,_t]),y.push([Ct,St,w]),T.push(Ur(1-j*.4,.12,1)),N.push(at)}let z=(tt,W,Z,I)=>{tt<0||W<0||Z<0||I<0||U.push([tt,W,Z],[tt,Z,I])},Y=(tt,W,Z,I,ft)=>ft?z(tt,I,Z,W):z(tt,W,Z,I);for(let tt=1;tt<v-1;tt++)for(let W=1;W<d-1;W++)for(let Z=1;Z<u-1;Z++){let I=x[f(Z,W,tt)];if(I<0)continue;let ft=M[f(Z,W,tt)]<0;ft!==M[f(Z+1,W,tt)]<0&&Y(I,x[f(Z,W-1,tt)],x[f(Z,W-1,tt-1)],x[f(Z,W,tt-1)],!ft),ft!==M[f(Z,W+1,tt)]<0&&Y(I,x[f(Z,W,tt-1)],x[f(Z-1,W,tt-1)],x[f(Z-1,W,tt)],!ft),ft!==M[f(Z,W,tt+1)]<0&&Y(I,x[f(Z-1,W,tt)],x[f(Z-1,W-1,tt)],x[f(Z,W-1,tt)],!ft)}let R=m.length,X=[];{let tt=new Set;for(let W of U)for(let Z=0;Z<3;Z++){let I=W[Z],ft=W[(Z+1)%3],ht=I<ft?I*R+ft:ft*R+I;tt.has(ht)||(tt.add(ht),X.push(I,ft))}}let q=new Float32Array(R*Jn),$=new Float32Array(R*Jn);N.forEach((tt,W)=>q.set(tt,W*Jn));let S=new Float32Array(R).fill(1);for(let tt of X)S[tt]++;for(let tt=0;tt<14;tt++){$.set(q);for(let W=0;W<X.length;W+=2){let Z=X[W]*Jn,I=X[W+1]*Jn;for(let ft=0;ft<Jn;ft++)$[Z+ft]+=q[I+ft],$[I+ft]+=q[Z+ft]}for(let W=0;W<R;W++){let Z=1/S[W];for(let I=0;I<Jn;I++)$[W*Jn+I]*=Z}[q,$]=[$,q]}let E=N.map((tt,W)=>q.subarray(W*Jn,(W+1)*Jn)).map(tt=>{let W=[...tt.keys()].sort((I,ft)=>tt[ft]-tt[I]).slice(0,4),Z=W.reduce((I,ft)=>I+tt[ft],0);return[W,W.map(I=>tt[I]/Z)]}),F=N.map(tt=>tt.indexOf(ka(...tt))),H=new Ke({...Hn,aRest:3,aBi:4,aBw:4}),V=new Map,ut=i.map(tt=>tt.clone().invert()),nt=new Q,it=(tt,W)=>{let Z=tt*16+W,I=V.get(Z);if(I!==void 0)return I;nt.set(...m[tt]).applyMatrix4(ut[W]);let ft=t(W);return I=H.v({position:m[tt],normal:y[tt],uv:[0,0],aCol:ft[0],aMat:ft[1],aAO:T[tt],aRest:[nt.x,nt.y,nt.z],aBi:E[tt][0],aBw:E[tt][1]}),V.set(Z,I),I};for(let tt of U){let W=tt.map(I=>F[I]),Z=W[0]===W[1]||W[0]===W[2]?W[0]:W[1];H.tri(...tt.map(I=>it(I,Z)))}return{buf:H,field:c,inv:ut}}var Bi=Math.hypot,yf=Math.min,zr=Math.max,Ce=i=>(i-185)/430-.677,Ae=i=>(612-i)/430,Ga=i=>(i+.677)*430+185,_f=i=>612-i*430;function Or(i,t=2,e=!0){let n=i.map(s=>[s[0],s[1],s[2]||0]);for(let s=0;s<t;s++){let r=[],o=n.length;for(let a=0;a<(e?o:o-1);a++){let c=n[a],l=n[(a+1)%o];c[2]||!e&&a===0?r.push(c):r.push([c[0]*.75+l[0]*.25,c[1]*.75+l[1]*.25,0]),!l[2]&&(e||a<o-2)?r.push([c[0]*.25+l[0]*.75,c[1]*.25+l[1]*.75,0]):!e&&a===o-2&&r.push(l)}n=r}return n}var Mf=i=>i.filter((t,e)=>{let n=i[(e+1)%i.length];return Bi(t[0]-n[0],t[1]-n[1])>1e-5}),kv=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},Bv=(i,t)=>{let e=Bi(t[0]-i[0],t[1]-i[1])||1;return[(t[1]-i[1])/e,-(t[0]-i[0])/e]},Va=(i,t,e,n)=>{let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=(o[t]-e)*n,l=(a[t]-e)*n;if(c>=0&&s.push(o),c>=0!=l>=0){let h=c/(c-l);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s};function me(i,t,e){let n=e.it??2,s=Mf(Or(t,n).map(_=>[Ce(_[0]),Ae(_[1])]));kv(s)<0&&s.reverse();let r=s.length,o=typeof e.w=="function"?(_,g)=>e.w(Ga(g),_f(_)):()=>e.w,a=typeof e.m=="function"?(_,g)=>e.m(Ga(g),_f(_)):()=>e.m,[c,l]=e.bev||[.006,.006],h=e.steps||1,p=e.rim,u=e.side?[e.side]:[1,-1],d=s.map((_,g)=>Bv(_,s[(g+1)%r])),v=s.map((_,g)=>{let L=d[(g+r-1)%r],C=d[g],D=L[0]+C[0],k=L[1]+C[1],m=Bi(D,k)||1;D/=m,k/=m;let y=zr(.5,D*C[0]+k*C[1]);return[D,k,1/y,L[0]*C[0]+L[1]*C[1]<.8]}),M=_=>s.map((g,L)=>[g[0]-v[L][0]*v[L][2]*_,g[1]-v[L][1]*v[L][2]*_]),x=(_,g)=>{let C=(o(_+.004,g)-o(_-.004,g))/.008,D=(o(_,g+.004)-o(_,g-.004))/(2*.004),k=Bi(1,C,D);return[1/k,-C/k,-D/k]},f=i.idx.length,A=(_,g,L,C,D,k)=>i.v({position:[_*g,L,C],normal:[_*D[0],D[1],D[2]],uv:[C,L],aCol:k[0],aMat:k[1],aAO:1});for(let _ of u){let g=M(c),L=e.h||.016,C=1e9,D=-1e9,k=1e9,m=-1e9;for(let E of g)C=yf(C,E[0]),D=zr(D,E[0]),k=yf(k,E[1]),m=zr(m,E[1]);let y=new Map,T=(E,F)=>{let H=Math.round(E*2e5)+"_"+Math.round(F*2e5),V=y.get(H);return V===void 0&&(V=A(_,o(F,E),F,E,x(F,E),a(F,E)),y.set(H,V)),V},N=Math.ceil((D-C)/L),P=Math.ceil((m-k)/L);for(let E=0;E<N;E++){let F=Va(Va(g,0,C+E*L,1),0,C+(E+1)*L,-1);if(!(F.length<3))for(let H=0;H<P;H++){let V=Mf(Va(Va(F,1,k+H*L,1),1,k+(H+1)*L,-1));if(V.length<3)continue;let ut=V.map(nt=>new It(nt[0],nt[1]));for(let nt of Li.triangulateShape(ut,[]))i.idx.push(...nt.map(it=>T(V[it][0],V[it][1])))}}let U=E=>{let F=E/h*Math.PI/2;return h===1?{r:c*(1-E),d:l*E}:{r:c*(1-Math.sin(F)),d:l*(1-Math.cos(F)),th:F}},G=(E,F,H,V,ut,nt,it)=>{for(let tt=0;tt<r;tt++){let W=(tt+1)%r,Z=d[tt],I=v[tt][3]?Z:v[tt],ft=v[W][3]?Z:v[W];if(Bi(s[W][0]-s[tt][0],s[W][1]-s[tt][1])<1e-6)continue;let ht=[[E,F,tt,I,ut],[E,F,W,ft,ut],[H,V,W,ft,nt],[H,V,tt,I,nt]].map(([_t,Mt,Ct,St,w])=>A(_,Mt(Ct),_t[Ct][1],_t[Ct][0],w(St,Ct),it(Ct)));i.idx.push(ht[0],ht[1],ht[2],ht[0],ht[2],ht[3])}},z=M(c*.5).map(E=>o(E[1],E[0])),Y=s.map(E=>p||a(E[1],E[0])),R=(E,F,H,V)=>{let ut=x(g[F][1],g[F][0]),nt=[ut[0]*H,ut[1]*H+E[1]*V,ut[2]*H+E[0]*V],it=Bi(...nt);return[nt[0]/it,nt[1]/it,nt[2]/it]},X=g.map(E=>o(E[1],E[0]));for(let E=0;E<h;E++){let F=U(E),H=U(E+1),V=h===1?.785:F.th,ut=h===1?.785:H.th;G(M(F.r),nt=>(E?z[nt]:X[nt])-F.d,M(H.r),nt=>z[nt]-H.d,(nt,it)=>R(nt,it,Math.cos(V),Math.sin(V)),(nt,it)=>R(nt,it,Math.cos(ut),Math.sin(ut)),nt=>Y[nt])}let q=z.map(E=>E-l),$=e.crown||0,S=e.inner!==void 0?1:$?4:1,B=E=>1-(1-E)**2;for(let E=0;E<S;E++){let F=E/S,H=(E+1)/S,V=it=>e.inner??0,ut=it=>s.map((tt,W)=>[tt[0]+v[W][0]*$*B(it),tt[1]+v[W][1]*$*B(it)]),nt=it=>(tt,W)=>{let Z=$?2*$*(1-it)/zr(.03,q[W]):0,I=Bi(1,Z);return[Z/I,tt[1]/I,tt[0]/I]};G(ut(F),it=>q[it]+(V(it)-q[it])*F,ut(H),it=>q[it]+(V(it)-q[it])*H,nt(F),nt(H),it=>Y[it])}if(e.inner!==void 0){let E=s.map(H=>new It(H[0],H[1])),F=s.map(H=>A(_,e.inner,H[1],H[0],[-1,0,0],p||a(H[1],H[0])));for(let H of Li.triangulateShape(E,[]))i.idx.push(...H.map(V=>F[V]))}}Es(i,f)}function Es(i,t=0){let e=i.d.position,n=i.d.normal,s=i.idx;for(let r=t;r<s.length;r+=3){let[o,a,c]=[s[r]*3,s[r+1]*3,s[r+2]*3],l=e[a]-e[o],h=e[a+1]-e[o+1],p=e[a+2]-e[o+2],u=e[c]-e[o],d=e[c+1]-e[o+1],v=e[c+2]-e[o+2];if((h*v-p*d)*(n[o]+n[a]+n[c])+(p*u-l*v)*(n[o+1]+n[a+1]+n[c+1])+(l*d-h*u)*(n[o+2]+n[a+2]+n[c+2])<0){let x=s[r+1];s[r+1]=s[r+2],s[r+2]=x}}}var Hv={4:[[0,4,0,1.4,2,1.4],[1.6,2.4,1.6,0]],0:[[0,0,0,4,2.2,4,2.2,0,0,0]],1:[[.6,4,.6,0]],S:[[2,4,0,4,0,2,2,2,2,0,0,0]],V:[[0,4,1,0,2,4]],A:[[0,0,1,4,2,0],[.5,1.3,1.5,1.3]],R:[[0,0,0,4,2,4,2,2,0,2],[1,2,2,0]],T:[[0,4,2,4],[1,4,1,0]],P:[[0,0,0,4,2,4,2,2,0,2]],I:[[1,4,1,0]],L:[[0,4,0,0,2,0]],E:[[2,4,0,4,0,0,2,0],[0,2,1.6,2]],N:[[0,0,0,4,2,0,2,4]],H:[[0,0,0,4],[2,0,2,4],[0,2,2,2]],U:[[0,4,0,0,2,0,2,4]],Q:[[0,0,0,4,2,4,2,0,0,0],[1.3,1,2.4,-.6]],W:[[0,4,.5,0,1,3,1.5,0,2,4]]};function kr(i,t,e,n,s,r,o,a,c,l=.55,h=3.1,p=1){let u=s/4,d=Math.cos(r),v=Math.sin(r),M=i.idx.length,x=a<0?1:-1,f=0;for(let A of t){for(let _ of Hv[A]||[])for(let g=0;g<_.length-2;g+=2){let[L,C,D,k]=[_[g],_[g+1],_[g+2],_[g+3]],m=Bi(D-L,k-C),y=(D-L)/m*l/2,T=(k-C)/m*l/2;L-=y,C-=T,D+=y,k+=T;let N=[[L-T,C+y],[L+T,C-y],[D+T,k-y],[D-T,k+y]].map(([P,U])=>{let G=(f+P)*u*p,z=(4-U)*u,Y=e+x*(G*d-z*v),R=n+G*v+z*d;return i.v({position:[a*o(Y,R),Ae(R),Ce(Y)],normal:[a,0,0],uv:[0,0],aCol:c[0],aMat:c[1],aAO:1})});i.idx.push(N[0],N[1],N[2],N[0],N[2],N[3])}f+=(A==="1"||A==="I")&&p>1?1.9:h}Es(i,M)}function bo(i,t,e=1.25,n=.0135,s=[-.45,0,-1.08],r=[68,104,152]){let o=new Uint8Array(r[0]*r[1]*r[2]),a=(l,h,p)=>{let u=(l-s[0])/n|0,d=(h-s[1])/n|0,v=(p-s[2])/n|0;return u<0||d<0||v<0||u>=r[0]||d>=r[1]||v>=r[2]?-1:(v*r[1]+d)*r[0]+u};for(let l of i){let h=l.d.position,p=l.idx;for(let u=0;u<p.length;u+=3){let d=p[u]*3,v=p[u+1]*3,M=p[u+2]*3,x=zr(Bi(h[v]-h[d],h[v+1]-h[d+1],h[v+2]-h[d+2]),Bi(h[M]-h[d],h[M+1]-h[d+1],h[M+2]-h[d+2]),Bi(h[M]-h[v],h[M+1]-h[v+1],h[M+2]-h[v+2])),f=Math.ceil(x/n)||1;for(let A=0;A<=f;A++)for(let _=0;_<=f-A;_++){let g=A/f,L=_/f,C=1-g-L,D=a(h[d]*C+h[v]*g+h[M]*L,h[d+1]*C+h[v+1]*g+h[M+1]*L,h[d+2]*C+h[v+2]*g+h[M+2]*L);D>=0&&(o[D]=1)}}}let c=[];for(let l=0;l<30;l++){let h=1-(l+.5)/15,p=Math.sqrt(1-h*h),u=l*2.39996;c.push([Math.cos(u)*p,h,Math.sin(u)*p])}for(let l of t){let h=l.d.position,p=l.d.normal,u=l.d.aAO;for(let d=0;d<u.length;d++){let v=h[d*3],M=h[d*3+1],x=h[d*3+2],f=p[d*3],A=p[d*3+1],_=p[d*3+2],g=0,L=0;for(let C of c){let D=C[0]*f+C[1]*A+C[2]*_;if(!(D<.15)){L+=D;for(let k=1;k<8;k++){let m=n*(.7+k),y=a(v+f*n*1.3+C[0]*m,M+A*n*1.3+C[1]*m,x+_*n*1.3+C[2]*m);if(y>=0&&o[y]){g+=D*(1-k/10);break}}}}u[d]*=zr(.1,1-g/L*e)}}}var Be=Q,Af=Math.hypot,As=Math.min,hn=Math.max,_i=Math.abs,Ts=Math.PI,ln=(i,t=0,e=1)=>As(e,hn(t,i)),Le=(i,t,e)=>i+(t-i)*e,_n=(i,t,e)=>{let n=ln((e-i)/(t-i));return n*n*(3-2*n)},bf=(i,t,e)=>Math.exp(-(((i-t)/e)**2));var Vv=i=>612-i*430;function Sf(i,t){let e=n=>{let s=0;for(;s<i.length-2&&n>i[s+1][0];)s++;let r=i[hn(0,s-1)],o=i[s],a=i[s+1],c=i[As(i.length-1,s+2)],l=ln((n-o[0])/(a[0]-o[0]));return o.map((h,p)=>{let u=(a[p]-r[p])/(a[0]-r[0]||1)*(a[0]-o[0]),d=(c[p]-o[p])/(c[0]-o[0]||1)*(a[0]-o[0]),v=l*l,M=v*l;return(2*M-3*v+1)*h+(M-2*v+l)*u+(3*v-2*M)*a[p]+(M-v)*d})};return(n,s,r=0)=>{let o=e(s),a=Math.cos(n),c=Math.sin(n),l=2/(o[6]||2.4),h=hn(.002,o[1]),p=hn(.002,c>0?o[2]:o[3]),u=h*Math.sign(a)*_i(a)**l,d=p*Math.sign(c)*_i(c)**l,v=u/(h*h),M=d/(p*p),x=Af(v,M)||1;v/=x,M/=x;let f=r+(t?t(n,s,u,d):0);return[u+(o[4]||0)+v*f,s,d+(o[5]||0)+M*f]}}function wf(i,t,e,n,s,r,o,a=3){let c=[];for(let d=0;d<=r;d++)for(let v=0;v<=s;v++)c.push(t(v/s*2*Ts,Le(e,n,d/r)));let l=i.n,h=i.idx.length,p=s+1,u=(d,v)=>[d[0]-v[0],d[1]-v[1],d[2]-v[2]];for(let d=0;d<=r;d++)for(let v=0;v<=s;v++){let M=c[d*p+v],x=u(c[d*p+(v+1>s?1:v+1)],c[d*p+(v?v-1:s-1)]),f=u(c[As(r,d+1)*p+v],c[hn(0,d-1)*p+v]),A=[f[1]*x[2]-f[2]*x[1],f[2]*x[0]-f[0]*x[2],f[0]*x[1]-f[1]*x[0]],_=Af(...A)||1;A=A.map(C=>C/_);let g=v/s*2*Ts;A[0]*Math.cos(g)+A[2]*Math.sin(g)<0&&(A=A.map(C=>-C));let L=o(g,M[1],M[0],M[2]);i.v({position:M,normal:A,uv:[v/s,M[1]],aCol:L[0],aMat:L[1],aAO:1})}for(let d=0;d<r;d++)for(let v=0;v<s;v++){let M=l+d*p+v;i.quad(M,M+p,M+p+1,M+1)}for(let[d,v,M]of[[1,0,-1],[2,r,1]])if(a&d){let x=[0,0,0];for(let _=0;_<s;_++)for(let g=0;g<3;g++)x[g]+=c[v*p+_][g]/s;let f=o(0,x[1],x[0],x[2]),A=i.v({position:x,normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1});for(let _=0;_<s;_++){let g=l+v*p+_,L=i.v({position:c[v*p+_],normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1});_===s-1&&i.v({position:c[v*p],normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1}),i.tri(A,L,L+1)}}Es(i,h)}function Br(i,t,e,n,s,r){let o=new Cr(new us(t.map(a=>new It(a[0],a[1]))),{depth:e,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:1});Mn(i,o,s,r,1)}var ph=(i,t=-.2)=>bo([i],[i],1,.0125,[-.32,t,-.32],[52,80,52]),Ef=(i,t=1)=>[[1,1,1],[i,.52,t,8]];function Tf(i,t,e,n){let s=(r,o=20)=>Array.from({length:o},(a,c)=>[Math.cos(c/o*6.2832)*r,Math.sin(c/o*6.2832)*r]);Br(i,s(t),.01,.006,K.armor,e),n&&Br(i,s(t*.9),.015,.0025,K.sRed,e),Br(i,s(t*.78),.0165,.003,K.armor,e),Br(i,[[-t*.46,t*.34],[0,t*.16],[t*.46,t*.34],[t*.3,-t*.06],[0,-t*.48],[-t*.3,-t*.06]].map(r=>[-r[0],-r[1]]),.0205,.0012,K.sWhite,e)}function Rf({mesh:i,flesh:t,body:e,steerIn:n,PIV:s}){let r=new dn,o=new dn,a=new dn;e.add(r),r.add(o),o.add(a),o.position.set(0,.115,-.008);{let w=new Ke(Hn);a.position.set(0,.434,.024),a.scale.setScalar(.93),wf(w,Sf([[-.03,.052,.05,.055,0,0,2],[.03,.054,.052,.056,0,.004,2],[.08,.056,.054,.058,0,.008,2]]),-.03,.08,20,6,()=>K.pants2);let b=(st,dt,at)=>cn(cn(_i(dt-.15+(at-.1)*.1)-.043,-(at-.03-_i(st)*.1),.006),_i(st)-.2,.002),j=(st,dt,at)=>{let Tt=_i(st),rt=Ha(st,dt-.15,at+.004,.124,.134,.146);return rt=$e(rt,In(st,dt-.16,at+.072,.078,.07,.078,.03),.05),rt=$e(rt,cn(In(st,dt-.078,at-.07,.088,.04,.088,.03),Tt*.62+(at-.1)*.8-.062,.012),.022),rt=cn(rt,-(dt-.036-at*.1),.006),rt=$e(rt,cn(In(st,dt-.236,at+.115,.052,.01,.05,.006),-(dt-.222),.004),.012),rt=$e(rt,cn(In(Tt-.036,dt-.28,at-.012,.012,.012,.058,.005),dt-.292,.003),.006),cn(rt,-cn(b(st,dt,at),-(rt+.009),.002),.002)};Cf(w,j,[-.15,.01,-.18],[.15,.312,.19],.0078,(st,dt,at)=>{let Tt=_i(st),rt=dt-.15+(at-.1)*.1;return _i(rt)<.0445&&at>.026?K.helmetB:dt<.05?K.helmetB:dt<.095-at*.12?K.helmetB:dt-.17>_i(at+.02)*-.2&&Tt<.018?K.helmetB:dt-.125+at*.32<0&&at<.04?K.helmetB:K.helmet});for(let st of[-1,1]){let dt=[];for(let at=0;at<=16;at++){let Tt=Le(Ts,1.22,at/16),rt=.05,vt=.22;for(let Ft=0;Ft<18;Ft++){let ct=(rt+vt)/2,wt=Math.cos(Tt)*ct;j(st*Math.sin(Tt)*ct,.125-wt*.32,wt)<0?rt=ct:vt=ct}dt.push([st*Math.sin(Tt)*(rt+6e-4),.125-Math.cos(Tt)*rt*.32,Math.cos(Tt)*(rt+6e-4)])}on(w,dt,.0052,K.sRed,40,6,1)}{let at=w.n,Tt=w.idx.length;for(let rt=0;rt<=8;rt++)for(let vt=0;vt<=36;vt++){let Ft=Le(-1.38,1.38,vt/36),ct=Le(-.31,.33,rt/8),wt=[Math.sin(Ft)*Math.cos(ct)*.1255,.15-(Math.cos(Ft)*.144-.1)*.1+Math.sin(ct)*.134,-.004+Math.cos(Ft)*Math.cos(ct)*.1475];w.v({position:wt,normal:[Math.sin(Ft)*Math.cos(ct),Math.sin(ct),Math.cos(Ft)*Math.cos(ct)],uv:[0,0],aCol:K.visor[0],aMat:K.visor[1],aAO:1})}for(let rt=0;rt<8;rt++)for(let vt=0;vt<36;vt++){let Ft=at+rt*37+vt;w.quad(Ft,Ft+1,Ft+36+2,Ft+36+1)}Es(w,Tt);for(let rt of[-.32,.34])on(w,Array.from({length:13},(vt,Ft)=>{let ct=Le(-1.36,1.36,Ft/12);return[Math.sin(ct)*Math.cos(rt)*.1275,.15-(Math.cos(ct)*.144-.1)*.1+Math.sin(rt)*.134,-.004+Math.cos(ct)*Math.cos(rt)*.1495]}),.0032,K.helmetB,30,5,1)}for(let st of[-1,1]){re(w,[st*.112,.15,.012],[st*.131,.15,.012],.024,.02,K.armor,8,1),re(w,[st*.129,.15,.012],[st*.1325,.15,.012],.009,.008,K.steel,6,1);for(let dt=0;dt<3;dt++)Fe(w,st*(.03+dt*.013),.086-dt*.002,.1505-dt*.009,.0045,.01,.004,K.dark,0,st*.5);Fe(w,st*.036,.292,.045,.008,.003,.014,K.dark,.28)}for(let st=-1;st<=1;st++)Fe(w,st*.024,.168,-.152,.008,.013,.004,K.dark,-.1);ph(w,-.1),i(w.geo(),a)}let c=.285,l=.262,h=.425,p=.425,u=[],d=[.202,.352,-.014],v=[.096,-.032,.01];for(let w of[1,-1]){let b=new Ke(Hn),j=new dn,st=[.293,1.0512,.2795],dt=[.388,1.0512,.237],at=new Be(dt[0]-st[0],0,dt[2]-st[2]).normalize(),Tt=new Be(-at.z,0,at.x).normalize();Tt.z<0&&Tt.negate();let rt=(Dt,J,At)=>{let xt=new Be(Le(st[0],dt[0],Dt),st[1],Le(st[2],dt[2],Dt)).addScaledVector(Tt,Math.cos(At)*J);return[w*xt.x,xt.y+Math.sin(At)*J,xt.z]};for(let Dt=0;Dt<4;Dt++){let J=.16+Dt*.235,At=.0285;Dt===0?on(b,[rt(J,.044,1.9),rt(J,.05,1.1),rt(J,.068,.55),rt(J,.08,.12),rt(J,.076,-.18)],.0098,K.glove,14,8,1):on(b,[rt(J,.042,2),rt(J,.041,1.25),rt(J,.037,.45),rt(J,At+.003,-.5),rt(J,At,-1.4),rt(J,At,-2.1)],.01-Dt*4e-4,K.glove,18,8,1);let bt=rt(J,.049,1.55);re(b,bt,rt(J,.056,1.5),.0088,.006,K.sWhite,6,1)}on(b,[rt(.02,.046,2.6),rt(-.06,.04,3.3),rt(-.02,.032,4.1),rt(.12,.03,4.7)],.0108,K.glove,12,8,1);let vt=[w*.345,1.082,.178];{let Dt=rt(.08,.04,1.9),J=rt(.93,.038,1.9),At=rt(.93,.034,3.4),xt=rt(.08,.034,3.4),bt=(oe,ze)=>[vt[0]+oe,vt[1]+ze,vt[2]+.004],Ut=[[Dt,bt(-w*.027,.017)],[J,bt(w*.025,.017)],[At,bt(w*.025,-.017)],[xt,bt(-w*.027,-.017)]],Vt=b.idx.length;for(let oe=0;oe<4;oe++){let ze=Ut[oe],ge=Ut[(oe+1)%4],tn=[ze[0],ge[0],ge[1],ze[1]],Dn=new Be(...tn[1]).sub(new Be(...tn[0])),sn=new Be(...tn[3]).sub(new Be(...tn[0])),jn=Dn.cross(sn).normalize(),Kn=new Be(...tn[0]).add(new Be(...tn[2])).multiplyScalar(.5),bi=new Be(...Dt).add(new Be(...At)).add(new Be(...Ut[0][1])).add(new Be(...Ut[2][1])).multiplyScalar(.25);jn.dot(Kn.sub(bi))<0&&jn.negate();let Si=tn.map($i=>b.v({position:$i,normal:[jn.x,jn.y,jn.z],uv:[0,0],aCol:K.leather[0],aMat:K.leather[1],aAO:1}));b.quad(...Si)}for(let oe of Ut.flatMap((ze,ge)=>[[ze[0],ze[1]],[ze[0],Ut[(ge+1)%4][0]]]))re(b,oe[0],oe[1],.0085,.0085,K.leather,7,1);Es(b,Vt);let jt=[(Dt[0]+J[0]+vt[0]*2)/4,(Dt[1]+J[1])/4+vt[1]/2+.014,(Dt[2]+J[2])/4+vt[2]/2];Fe(b,jt[0],jt[1],jt[2]+.004,.027,.005,.021,K.sWhite,-.1,0,0,1),Fe(b,jt[0],jt[1]+.005,jt[2]+.004,.017,.003,.013,K.sRed,-.1,0,0,1)}re(b,[vt[0],vt[1]-.002,vt[2]+.014],[vt[0]+w*.004,vt[1]+.01,vt[2]-.036],.034,.04,K.leather,14,1),re(b,[vt[0]+w*.001,vt[1]+.003,vt[2]-.006],[vt[0]+w*.002,vt[1]+.006,vt[2]-.018],.0385,.0395,K.armor,14,1),bo([b],[b],.9,.008,[w>0?.2:-.5,.95,.08],[40,34,40]),n.add(j),j.position.set(...vt);let Ft=new Ke(Hn),ct=Sf([[.28,.05,.05,.052,0,0,2.4],[.34,.049,.049,.052,0,0,2.4],[.4,.045,.05,.048,0,.004,2.4],[.44,.04,.048,.044,0,.008,2.3]],(Dt,J)=>-.002*bf(J,.345,.004));wf(Ft,ct,.275,.44,26,18,(Dt,J,At,xt)=>J<.3?K.leather:xt>.012?K.sWhite:K.leather);for(let Dt of[.325,.372]){for(let xt=0;xt<22;xt++){let bt=xt/22*2*Ts;re(Ft,ct(bt,Dt,.001),ct(bt+2*Ts/22,Dt,.001),.0065,.0065,K.leather,4,1)}let J=M(w),At=ct(J>0?0:Ts,Dt,.004);Fe(Ft,At[0],Dt,0,.005,.012,.014,K.redD,0,0,0,1)}ph(Ft,-.12);let wt=new Ke(Hn),Pt=(Dt,J,At)=>[Ga(Dt),Vv(J),At],Xt=Dt=>Ce(Dt);me(wt,[Pt(-.052,.075,1),Pt(.046,.078,1),Pt(.052,.045),Pt(.075,.008),Pt(.12,-.022),Pt(.168,-.036),Pt(.196,-.056),Pt(.197,-.074,1),Pt(-.07,-.074,1),Pt(-.077,-.045),Pt(-.066,0),Pt(-.058,.04)],{w:(Dt,J)=>{let At=Xt(Dt),xt=Ae(J);return Le(.036,.046,_n(-.02,.11,At))-.02*_n(.14,.2,At)-.012*_n(-.045,.05,xt)*_n(0,.08,At)-.014*_n(-.05,0,xt)*_n(.05,.15,At)+.004*_n(-.05,-.075,xt)},bev:[.013,.014],steps:2,m:(Dt,J)=>{let At=Xt(Dt),xt=Ae(J);return At>.135?K.leather:At<-.035?xt>.012&&xt<.04?K.redD:K.leather:xt<-.028+At*.12?K.sWhite:K.leather},crown:.004,h:.011}),me(wt,[Pt(-.08,-.07,1),Pt(.2,-.07,1),Pt(.201,-.082,1),Pt(.18,-.089,1),Pt(.055,-.089,1),Pt(.04,-.083,1),Pt(.008,-.083,1),Pt(.002,-.1,1),Pt(-.074,-.1,1),Pt(-.081,-.092,1)],{w:Dt=>{let J=Xt(Dt);return Le(.039,.05,_n(-.02,.11,J))-.019*_n(.14,.205,J)-.006*bf(J,.025,.03)},bev:[.003,.003],m:K.pants2,it:0,h:.012});for(let Dt=0;Dt<5;Dt++){let J=.056+Dt*.013,At=.026-Dt*.0125;re(wt,[-.022,At,J],[.022,At,J],.0032,.0032,K.pants2,5,1)}Fe(wt,0,-.02,.128,.024,.004,.022,K.pants2,.32,0,0,1);for(let Dt of[-1,1])Fe(wt,Dt*.0415,.022,-.004,.004,.022,.022,K.armor,.1,0,0,1),re(wt,[Dt*.042,.024,-.002],[Dt*.048,.024,-.002],.008,.007,K.steel,8,1);ph(wt,-.14);let zt=()=>{let Dt=new dn;return e.add(Dt),Dt};i(b.geo(),j).position.set(-vt[0],-vt[1],-vt[2]);let te=[zt(),i(Ft.geo(),e),i(wt.geo(),e)];u.push({s:w,arm:[zt(),zt()],hand:j,leg:te,wr:new Be(...vt),off:0})}function M(w){return-w}let x=new Be,f=new Be,A=new Be,_=new Be,g=new Be,L=new le,C=new le,D=new Be,k=new Be,m=new Be,y=new Be,T=(w,b,j,st)=>{_.subVectors(j,b).normalize(),A.crossVectors(_,st).normalize(),g.crossVectors(A,_),L.makeBasis(A,_,g),w.position.copy(b),w.quaternion.setFromRotationMatrix(L)},N=(w,b,j,st,dt,at)=>{let Tt=x.subVectors(b,w),rt=As(Tt.length(),(j+st)*.999);Tt.normalize();let vt=(j*j-st*st+rt*rt)/(2*rt),Ft=Math.sqrt(hn(0,j*j-vt*vt));return f.copy(dt).addScaledVector(Tt,-dt.dot(Tt)).normalize(),at.copy(w).addScaledVector(Tt,vt).addScaledVector(f,Ft)},P={},U=(w,b,j,st,dt)=>{let at=P[w]||(P[w]=[b,0]);for(let Tt=hn(1,Math.ceil(dt*120)),rt=dt/Tt;Tt--;)at[1]+=((b-at[0])*j*j-at[1]*2*st*j)*rt,at[0]+=at[1]*rt;return at[0]},G=(w,b,j)=>Math.sin(w*b+j)*.5+Math.sin(w*b*1.73+j*2.1)*.3+Math.sin(w*b*2.91+j*.7)*.2,z=0,Y=null,R=0,X=0,q=0,$=0,S=0,B=0,E={t:2,y:0,p:0,hold:0},F=new le,H=new Pn,V=new Pn,ut=new Be,nt=new Be(0,0,1),it=new le,tt=(w,b)=>.01*G(b,2.3,1)*ln(w.speed/6)*(1-w.slide)+.05*G(b,.5,4)*w.foot*ln(1-w.speed)*.4;function W(w,b,j,st,dt=!1){let at=w.slide,Tt=w.donut||0,rt=w.speed,vt=w.foot,Ft=w.footSide,ct=1-at,wt=w.grounded?0:1,Pt=dt?0:1,Xt=Le(w.lean,w.steer*.95*ln(rt/6),.72),zt=ln(_i(Xt)*1.75)*ct*(1-vt),ce=ln(w.beta,-1.1,1.1)*ln(rt/4),te=ln(w.aLong,-11,8),Dt=ln(te/5)*(1-.6*at),J=ln(-te/9),At=ln((te-B)/hn(b,.001)*.02,-1,1);B=te,Y===null&&(Y=w.cue),w.cue!==Y&&(Y=w.cue,z=1),z=hn(0,z-b*2.6),w.shiftT&&!X&&(q=1),X=w.shiftT,q=hn(0,q-b*5),rt>.15&&(R=(R+rt*b/.8)%1),$=rt<.4&&w.throttle<.08?$+b:0;let xt=ln(rt/9)*Pt,bt=_n(12,32,rt)*Pt,Ut=ln(1-rt/1.5)*Pt,Vt=Math.sin(j*Le(1.7,2.5,xt))*Pt,jt=ln(w.suspV,-2.5,2.5)*Pt;if(E.t-=b,E.t<0&&Pt)if(E.hold)E.hold=0,E.y=E.p=0,E.t=Le(1.6,3.2,Math.random())*(Ut>.5?1:1.7);else{let ie=Math.random(),Je=Math.random()<.5?-1:1;E.hold=1,ie<.28?(E.y=0,E.p=.3,E.t=.45):(E.y=Je*Le(.35,.85,Math.random())*Le(.55,1,Ut),E.p=Le(-.05,.1,Math.random()),E.t=Le(.5,1.5,Math.random())*Le(.6,1,Ut))}let oe=Pt*(1-zt)*ct*(1-.5*bt),ze=U("gy",E.y*oe,9,.85,b),ge=U("gp",E.p*oe,9,.85,b),tn=Math.sin(j*90)*.0012*(w.rpm/9e3)*Pt,Dn=U("hx",Xt*.118*ct*(1-vt)+Ft*.035*vt-w.lean*.15*at+w.steer*.1*Tt,11.5,.72,b)+.01*G(j,.43,2)*oe*Le(.6,1.5,Ut),sn=U("hz",-.335-.035*Dt+.06*J-.03*_n(20,38,rt)+.085*at+.05*Tt+.055*vt,9,.65,b)+.008*G(j,.31,5)*oe,jn=U("hy",.9-w.susp*.55+.085*wt+.04*at+.02*z+.014*ln(-w.suspV,0,3)+.012*zt,13,.42,b)+tn;r.position.set(Dn,jn,sn),r.rotation.set(U("hp",.43+.07*Dt+.1*_n(18,40,rt)-.05*J-.17*vt-.1*at,9,.7,b),U("hyw",Xt*.24*ct*(1-vt)+ce*.2,11,.75,b),U("hr",-Xt*.07*ct*(1-vt)+w.lean*.34*at,11,.7,b)+.014*G(j,.43,2)*oe*(1+Ut),"YXZ");let Kn=U("cp",.3+.3*Dt+.3*_n(14,38,rt)-.2*J-At*.1+.1*zt-.12*at-.12*wt+.1*z-.15*vt,9,.55,b)+Vt*Le(.007,.017,Ut)+.01*G(j,6.1,1)*bt+U("sv",jt*.035,14,.4,b)+.035*q*(1-q)*4;o.rotation.set(Kn,U("cy",Xt*.16*ct*(1-vt)+ce*.42+w.delta*.3,11,.6,b)+.02*G(j,.57,3)*oe*(1+1.4*Ut)+ze*.16,U("cr",-Xt*.12*ct*(1-vt)+w.lean*.5*at+w.steer*.1*Tt,11,.6,b)+.013*G(j,4.7,6)*bt+.014*G(j,.5,8)*oe,"YXZ");let bi=U("ly",ln(ce*.62+Xt*.75*ct*(1-vt)+w.steer*.55*Tt,-.95,.95),12,.8,b),Si=U("lr",w.lean*.62+Xt*.1*ct,11,.75,b),$i=r.rotation.x+Kn;a.rotation.set(-$i*.86+.04+ge+U("np",J*.1-Dt*.05-jt*.05,13,.35,b)+.016*G(j,7.3,2)*bt-Vt*.01,bi+ze,Si+.022*G(j,.8,9)*oe+.012*G(j,5.9,4)*bt,"YXZ"),r.updateMatrix(),o.updateMatrix(),C.makeRotationFromQuaternion(st),S=U("rest",$>2.6&&$%17<11.5?1:0,5.5,.95,b);let Oe=u.map(ie=>ie.wr.clone().sub(s).applyMatrix4(C).add(s)),Qn=ie=>new Be(ie.s*(d[0]-.012*zt*(ie.s===Math.sign(Xt)?1:0)),d[1]+Vt*Le(.002,.006,Ut)+.01*Dt+.008*J+.004*G(j,1.1,ie.s*3)*oe,d[2]+.016*J+.01*Dt).applyMatrix4(o.matrix).applyMatrix4(r.matrix);u.forEach((ie,Je)=>{ie.off=ie.s>0?ln(S):0,ie.off>.001&&(F.makeRotationFromQuaternion(ie.leg[0].quaternion).setPosition(ie.leg[0].position),ut.set(-ie.s*.012,.215,.128).applyMatrix4(F),Oe[Je].lerp(ut,ie.off),Oe[Je].y+=.07*Math.sin(Ts*ie.off))});for(let ie=0;ie<7;ie++){let Je=0;if(u.forEach((Ji,en)=>{Ji.off<.5&&(Je=hn(Je,Qn(Ji).distanceTo(Oe[en])-(c+l)*.985))}),Je<=0)break;let De=1-ln(Je*3.5,.08,.45);o.rotation.x+=As(Je,.1)*1.1,o.rotation.y*=De,o.rotation.z*=De,r.rotation.y*=De,r.position.x*=De,r.position.z+=As(Je,.1)*.5,r.updateMatrix(),o.updateMatrix()}u.forEach((ie,Je)=>{let De=ie.s,Ji=Qn(ie),en=Oe[Je],Ai=Math.sign(Xt||1)===De?1:0;D.set(De*(.8+.45*at+.3*Dt-.25*zt*Ai+.1*G(j,2.7,De)*bt+.05*G(j,.7,De*2)*oe),-.78+.7*at+.15*Dt-.25*zt*Ai+.2*zt*(1-Ai)-.25*vt+.1*G(j,3.3,De*4)*bt-.5*ie.off,-.4-.5*ie.off),N(Ji,en,c,l,D,m),k.set(-De*.25,.35,1),T(ie.arm[0],Ji,m,k),T(ie.arm[1],m,en,k.set(-De*.7,.25,.7)),ie.off>.001?(it.copy(C).invert(),ut.copy(en).sub(s).applyMatrix4(it).add(s),ie.hand.position.copy(ut),_.set(0,1,0).applyQuaternion(ie.leg[0].quaternion),H.setFromUnitVectors(nt,_),ie.hand.quaternion.copy(V).slerp(H,ie.off*.9)):(ie.hand.position.copy(ie.wr),ie.hand.quaternion.copy(V));let O=Math.sign(w.lean||1)===De,lt=O?hn(ln((at-.18)*1.6)*(rt>3||Tt>.2?1:0),Tt):0,yt=De===Ft?vt*(1-Tt)*(wt?0:1):0,mt=U("ft"+Je,hn(lt,yt),9,.62,b),ot=U("kn"+Je,Ai?zt*ln(rt/5)*(1-.45*_n(.62,.95,_i(w.lean))):-.1*zt,13,.58,b),Rt=yt>lt&&De===Ft,Gt=new Be(De*v[0],v[1],v[2]).applyMatrix4(r.matrix),Zt=w.lean,Yt=Rt?_n(.15,.5,rt)*(1-_n(1.7,2.6,rt)):0,ee=R<.6,he=ee?Le(.27,-.21,R/.6):Le(-.21,.27,_n(0,1,(R-.6)/.4)),Kt=ee?0:.06*Math.sin((R-.6)/.4*Ts),Me=Math.sin(j*23+Je)*.012*mt*ln(rt/6),Re=Rt?.32:.5,be=Rt?Le(Le(-.05,.2,_n(.8,3,rt)),he,Yt):Le(.34,.2,Tt),Sn=Rt?.1+Kt*Yt+_n(1.8,3.4,rt)*(.035+.02*Math.sin(j*17)):hn(.1,.115+Math.tan(_i(Zt))*Re*.95)+Me,ue=new Be(De*Le(.19+.012*hn(0,ot),Re,mt),Le(.412+.01*hn(0,ot),Sn,mt)+(wt?.02:0),Le(-.272-.018*hn(0,ot),be,mt)),$t=Math.cos(w.lean),et=Math.sin(w.lean),pt=e.position.y+As((ue.z-.07)*w.pitch,(ue.z+.19)*w.pitch),Et=Qt=>(.106+(Rt?Kt*Yt+_n(1.8,3.4,rt)*(.03+.02*Math.sin(j*17)):0)*mt+.008+.045*(1-mt)*_i(et)-pt+Qt*et)/$t;wt||(ue.y=hn(ue.y,Et(ue.x)));let Lt=ue.distanceTo(Gt),kt=(h+p)*.985;Lt>kt&&ue.lerp(Gt,1-kt/Lt);let Jt=Le(.17+1.75*hn(0,ot)+.8*As(0,ot)+.05*G(j,.61,De*5)*oe+.12*Ut,1,mt),Bt=Et(0)+.03;if(D.set(De*Jt,.55,Le(1,.85,mt)),N(Gt,ue,h,p,D,m),!wt)for(let Qt=0;Qt<6&&m.y<Et(m.x)-.035;Qt++)D.x*=.72,D.y+=.12,N(Gt,ue,h,p,D,m);T(ie.leg[0],Gt,m,k.set(De*.1,1,.5)),T(ie.leg[1],m,ue,k.set(De*Le(.12+.55*hn(0,ot),.5,mt),.25,1));let se=De*Le(.12+.42*hn(0,ot),.42,mt),ve=Le(.1+(De<0?.16*J:0)-(De>0?.5*q*(1-q)*2:0)+.02*G(j,.9,De*7)*oe,.03,mt);y.set(-Math.sin(Zt)*mt,1,0).normalize(),g.set(Math.sin(se),-Math.sin(ve),Math.cos(se)).normalize(),A.crossVectors(y,g).normalize(),_.crossVectors(g,A),L.makeBasis(A,_,g),ie.leg[2].position.copy(ue),ie.leg[2].quaternion.setFromRotationMatrix(L)}),ft&&ht((ie,Je)=>I[Je].multiplyMatrices(ie,ft.inv[Je]))}let Z=Array.from({length:Jn},()=>new le),I=t.uB?t.uB.value:Array.from({length:Jn},()=>new le),ft=null;function ht(w){Z[0].copy(r.matrix),Z[1].multiplyMatrices(r.matrix,o.matrix),u.forEach((b,j)=>{[b.arm[0],b.arm[1],b.leg[0],b.leg[1]].forEach((st,dt)=>{st.updateMatrix(),Z[2+dt*2+j].copy(st.matrix)})}),Z.forEach(w)}W({slide:0,donut:0,speed:13,foot:0,footSide:1,lean:0,steer:0,beta:0,aLong:0,grounded:!0,cue:0,shiftT:0,throttle:.3,suspV:0,susp:0,rpm:3e3,delta:0,pitch:0},1/60,0,new Pn,!0);let Mt=[];ht((w,b)=>{Mt[b]=w.clone()}),ft=xf(Mt,w=>w<2?Ef(w===0?1:0):Ef(1+(w>>1),M(w&1?-1:1)));let Ct=new Ge(ft.buf.geo(),t.mat);t.depth&&(Ct.userData.depthMat=t.depth),e.add(Ct);let St=(w,b,j,st,dt)=>{let at=Mt[w],Tt=new Be(0,b,0).applyMatrix4(at),rt=new Be(j,0,st).normalize().transformDirection(at),vt=.01;for(let ct=0;ct<60;ct++){let wt=ft.field(Tt.x+rt.x*vt,Tt.y+rt.y*vt,Tt.z+rt.z*vt);if(wt>-4e-4)break;vt+=hn(8e-4,-wt*.6)}let Ft=new Be(j,0,st).normalize();return Zn(Ft.x*(vt-dt),b,Ft.z*(vt-dt),0,Math.atan2(Ft.x,Ft.z),0)};u.forEach((w,b)=>{let j=M(w.s),st=new Ke(Hn),dt=St(2+b,.026,j,.1,.008);Br(st,[[-.036,-.046],[-.046,-.008],[-.034,.044],[0,.058],[.034,.044],[.046,-.008],[.036,-.046],[0,-.056]],.006,.006,K.alu2,dt),Br(st,[[-.018,-.024],[-.02,.008],[0,.03],[.02,.008],[.018,-.024]],.0115,.003,K.sRed,dt),i(st.geo(),w.arm[0]),st=new Ke(Hn),Tf(st,.034,St(4+b,.002,j*.45,-.9,.008),0),i(st.geo(),w.arm[1]),st=new Ke(Hn),Tf(st,.054,St(8+b,.02,j*.62,.78,.009),1);let at=new dn;i(st.geo(),at),w.leg[1].add(at)});for(let w in P)delete P[w];return Y=null,B=0,{update:W,micro:tt,parts:[r,...u.flatMap(w=>[...w.arm,w.hand,...w.leg]),Ct]}}var Hn={position:3,normal:3,uv:2,aCol:3,aMat:4,aAO:1},Mi=Q,Cs=Math.hypot,Wa=Math.min,Rs=Math.max,Hr=Math.abs,mh=(i,t=0,e=1)=>Wa(e,Rs(t,i)),Gv=(i,t,e)=>{let n=mh((e-i)/(t-i));return n*n*(3-2*n)},oi=(i,t,e)=>i+(t-i)*e,$e=(i,t,e)=>{let n=Rs(e-Hr(i-t),0)/e;return Wa(i,t)-n*n*e*.25},cn=(i,t,e)=>-$e(-i,-t,e),In=(i,t,e,n,s,r,o)=>{let a=Hr(i)-n+o,c=Hr(t)-s+o,l=Hr(e)-r+o;return Cs(Rs(a,0),Rs(c,0),Rs(l,0))+Wa(Rs(a,c,l),0)-o},Ha=(i,t,e,n,s,r)=>{let o=Cs(i/n,t/s,e/r),a=Cs(i/n/n,t/s/s,e/r/r);return a<1e-6?-Wa(n,s,r):o*(o-1)/a},Ba=(i,t,e,n,s,r,o)=>{let a=s[0]-n[0],c=s[1]-n[1],l=s[2]-n[2],h=i-n[0],p=t-n[1],u=e-n[2],d=mh((h*a+p*c+u*l)/(a*a+c*c+l*l));return Cs(h-a*d,p-c*d,u-l*d)-oi(r,o,d)};var K={black:[[.016,.016,.018],[0,.42,0,3]],gloss:[[.012,.012,.014],[0,.2,0,3]],bronze:[[.31,.225,.165],[.7,.36,0,0]],brown:[[.1,.062,.036],[.35,.4,0,3]],steel:[[.55,.54,.52],[1,.28,0,0]],chrome:[[.75,.75,.76],[1,.1,0,0]],alu:[[.38,.38,.39],[1,.42,0,0]],dark:[[.03,.03,.032],[.6,.5,0,0]],frame:[[.02,.02,.022],[.4,.4,0,0]],rubber:[[.016,.016,.017],[0,.85,0,0]],knob:[[.024,.024,.025],[0,.8,0,0]],tread:[[.02,.02,.021],[0,.85,0,1]],seat:[[.022,.021,.021],[0,.72,0,2]],yellow:[[.75,.85,.02],[0,.45,.25,0]],heat:[[.42,.3,.2],[1,.3,0,0]],led:[[1,.96,.9],[0,.2,14,0]],ring:[[1,.97,.92],[0,.2,9,0]],tail:[[1,.03,.015],[0,.3,11,5]],amber:[[.8,.3,.03],[0,.3,.5,0]],lcd:[[.35,.7,.9],[0,.2,1.1,0]],glass:[[.01,.012,.014],[0,.06,0,0]],plate:[[.34,.34,.33],[0,.6,0,0]],disc:[[.46,.46,.47],[.55,.38,0,0]],shell:[[.046,.047,.049],[.2,.34,0,3]],bronze2:[[.2,.16,.13],[.5,.36,0,3]],badge:[[.62,.62,.6],[.3,.35,0,0]],badge2:[[.42,.3,.21],[.8,.25,0,0]],alu2:[[.075,.075,.08],[.8,.42,0,0]],fork:[[.022,.022,.024],[.5,.24,0,3]],white:[[.72,.72,.7],[0,.35,0,3]],red:[[.55,.03,.025],[.3,.3,0,3]],amber2:[[.55,.2,.05],[.7,.3,0,0]],reflex:[[.85,.3,.02],[0,.15,.12,0]],jacket:[[.03,.033,.038],[0,.8,0,2]],jacket2:[[.085,.055,.03],[0,.75,0,2]],jeans:[[.022,.03,.052],[0,.85,0,2]],glove:[[.02,.018,.016],[0,.6,0,2]],boot:[[.035,.02,.012],[0,.5,0,2]],sole:[[.3,.27,.2],[0,.9,0,0]],pack:[[.055,.058,.05],[0,.85,0,2]],sRed:[[.5,.024,.008],[0,.38,0,3]],redD:[[.26,.012,.005],[0,.5,0,7]],sWhite:[[.4,.4,.395],[0,.4,0,3]],leather:[[.02,.02,.022],[0,.42,0,7]],leather2:[[.42,.41,.39],[0,.5,0,7]],leather3:[[.145,.07,.032],[0,.46,0,7]],tex:[[.055,.058,.066],[0,.78,0,7]],pants:[[.052,.076,.125],[0,.8,0,7]],pants2:[[.03,.031,.034],[0,.7,0,7]],armor:[[.028,.029,.031],[0,.32,0,3]],bootL:[[.05,.042,.036],[0,.42,0,7]],piping:[[.62,.7,.04],[0,.5,0,0]],helmet:[[.4,.4,.395],[0,.22,0,3]],helmetB:[[.015,.015,.017],[0,.25,0,3]],visor:[[.01,.012,.016],[.2,.05,0,0]],bone:[[.7,.68,.6],[0,.6,0,2]]};function Mn(i,t,e,n,s=1){let r=t.attributes.position,o=t.attributes.normal,a=t.attributes.uv,c=i.n,l=new Mi,h=new Mi,p=new de;n=n||new le,p.getNormalMatrix(n);for(let u=0;u<r.count;u++)l.fromBufferAttribute(r,u).applyMatrix4(n),h.fromBufferAttribute(o,u).applyMatrix3(p).normalize(),i.v({position:[l.x,l.y,l.z],normal:[h.x,h.y,h.z],uv:a?[a.getX(u),a.getY(u)]:[0,0],aCol:e[0],aMat:e[1],aAO:typeof s=="function"?s(l):s});if(t.index)for(let u=0;u<t.index.count;u++)i.idx.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)i.idx.push(c+u)}var Zn=(i,t,e,n=0,s=0,r=0,o=1)=>new le().compose(new Mi(i,t,e),new Pn().setFromEuler(new di(n,s,r)),typeof o=="number"?new Mi(o,o,o):new Mi(...o));function on(i,t,e,n,s=24,r=8,o=.8){let a=new ao(t.map(c=>new Mi(...c)),!1,"centripetal");Mn(i,new Ta(a,s,e,r),n,null,o)}function re(i,t,e,n,s,r,o=10,a=.85){let c=new Mi(...t),l=new Mi(...e),h=l.clone().sub(c),p=h.length(),u=new Pn().setFromUnitVectors(new Mi(0,1,0),h.normalize());Mn(i,new hs(s,n,p,o,1),r,new le().compose(c.add(l).multiplyScalar(.5),u,new Mi(1,1,1)),a)}var Fe=(i,t,e,n,s,r,o,a,c=0,l=0,h=0,p=.85)=>Mn(i,new pi(s*2,r*2,o*2),a,Zn(t,e,n,c,l,h),p);function Cf(i,t,e,n,s,r,o){let a=[0,1,2].map(A=>Math.ceil((n[A]-e[A])/s)+1),[c,l,h]=a,p=new Float32Array(c*l*h),u=new Int32Array(c*l*h).fill(-1),d=(A,_,g)=>(g*l+_)*c+A;for(let A=0;A<h;A++)for(let _=0;_<l;_++)for(let g=0;g<c;g++)p[d(g,_,A)]=t(e[0]+g*s,e[1]+_*s,e[2]+A*s);let v=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],M=new Float32Array(8),x=o||t,f=s*.5;for(let A=0;A<h-1;A++)for(let _=0;_<l-1;_++)for(let g=0;g<c-1;g++){let L=0;for(let R=0;R<8;R++)M[R]=p[d(g+(R&1),_+(R>>1&1),A+(R>>2))],M[R]<0&&(L|=1<<R);if(L===0||L===255)continue;let C=0,D=0,k=0,m=0;for(let[R,X]of v)if(M[R]<0!=M[X]<0){let q=M[R]/(M[R]-M[X]);C+=oi(R&1,X&1,q),D+=oi(R>>1&1,X>>1&1,q),k+=oi(R>>2,X>>2,q),m++}C=e[0]+(g+C/m)*s,D=e[1]+(_+D/m)*s,k=e[2]+(A+k/m)*s;let y=t(C+f,D,k)-t(C-f,D,k),T=t(C,D+f,k)-t(C,D-f,k),N=t(C,D,k+f)-t(C,D,k-f),P=Cs(y,T,N)||1;y/=P,T/=P,N/=P;let U=t(C,D,k);C-=y*U*.8,D-=T*U*.8,k-=N*U*.8;let G=0,z=1;for(let R of[.012,.03,.06,.11])G+=Rs(0,R-x(C+y*R,D+T*R,k+N*R))/R*z,z*=.7;let Y=r(C,D,k,y,T,N);u[d(g,_,A)]=i.v({position:[C,D,k],normal:[y,T,N],uv:[C,D],aCol:Y[0],aMat:Y[1],aAO:mh(1-G*.42,.12,1)})}for(let A=0;A<h-1;A++)for(let _=0;_<l-1;_++)for(let g=0;g<c-1;g++){let L=p[d(g,_,A)]<0,C=(D,k,m,y,T)=>{D<0||k<0||m<0||y<0||(T?i.quad(D,y,m,k):i.quad(D,k,m,y))};_&&A&&L!==p[d(g+1,_,A)]<0&&C(u[d(g,_,A)],u[d(g,_-1,A)],u[d(g,_-1,A-1)],u[d(g,_,A-1)],!L),g&&A&&L!==p[d(g,_+1,A)]<0&&C(u[d(g,_,A)],u[d(g,_,A-1)],u[d(g-1,_,A-1)],u[d(g-1,_,A)],!L),g&&_&&L!==p[d(g,_,A+1)]<0&&C(u[d(g,_,A)],u[d(g-1,_,A)],u[d(g-1,_-1,A)],u[d(g,_-1,A)],!L)}}function $s(i,t,e,n=.9){for(let s=0;s<t.length-1;s++){let[r,o,a,c]=t[s],[l,h,p]=t[s+1],u=Cs(l-r,h-o)||1,d=(h-o)/u,v=-(l-r)/u,M=i.n,x=g=>{let L=t[g],C=t[g+1],D=Cs(C[0]-L[0],C[1]-L[1])||1;return[(C[1]-L[1])/D,-(C[0]-L[0])/D]},f=(g,L)=>{if(!t[g]||!t[L+1]||g<0||t[g][3]!==t[L][3])return null;let C=x(g),D=x(L);return C[0]*D[0]+C[1]*D[1]>.6?[(C[0]+D[0])/2,(C[1]+D[1])/2]:null},A=f(s-1,s)||[d,v],_=f(s,s+1)||[d,v];for(let g=0;g<=e;g++){let L=g/e*6.283185,C=Math.cos(L),D=Math.sin(L);i.v({position:[o,C*r,D*r],normal:[A[1],C*A[0],D*A[0]],uv:[g/e,a],aCol:c[0],aMat:c[1],aAO:n}),i.v({position:[h,C*l,D*l],normal:[_[1],C*_[0],D*_[0]],uv:[g/e,p],aCol:c[0],aMat:c[1],aAO:n})}for(let g=0;g<e;g++){let L=M+g*2;i.quad(L,L+2,L+3,L+1)}}}function Pf(i,t,e,n,s){let r=new Ke(Hn),o=t/2,a=K.tread,c=K.rubber,l=[];for(let d=0;d<=10;d++){let v=d/5-1;l.push([i-.011-.034*v*v-.012*v**4,o*v*.985,v,c])}$s(r,[...l,[i-.062,o*.98,0,c],[e+.012,o*.72,0,c],[e+.004,o*.66,0,c]],72,.95),$s(r,[[e+.004,-o*.66,0,c],[e+.012,-o*.72,0,c],[i-.062,-o*.98,0,c],[i-.046,-o*.985,0,c]],72,.95);{let v=[[0,.3,1],[.62,.27,0],[-.62,.27,0]];for(let M=0;M<30;M++)for(let[x,f,A]of v){let _=(M+(A?.5:0))/30*6.2832,g=i-.034*x*x-.012*x**4-.008,L=-Math.atan(.068*x/o*1.25),C=new le().makeRotationX(_).multiply(Zn(x*o,g,0,0,0,L));Mn(r,new pi(f*2*o,.017,6.2832*i/30*(A?.74:.7)),K.knob,C,1)}for(let M=0;M<30;M++)for(let x of[-1,1]){let f=(M+.5)/30*6.2832;Mn(r,new pi(.01,.026,6.2832*i/30*.62),K.knob,new le().makeRotationX(f).multiply(Zn(x*(o*.975),i-.057,0,0,0,x*.16)),1)}}let h=K.gloss,p=o*.7;$s(r,[[e-.006,-p,0,h],[e+.008,-p,0,h],[e+.008,-p+.012,0,h],[e-.012,-p*.5,0,h],[e-.012,p*.5,0,h],[e+.008,p-.012,0,h],[e+.008,p,0,h],[e-.006,p,0,h],[e-.026,p*.42,0,h],[e-.026,-p*.42,0,h],[e-.006,-p,0,h]].reverse(),56,.7),$s(r,[[0,-o*.62,0,K.dark],[.034,-o*.62,0,K.dark],[.034,-o*.5,0,K.dark],[.05,-o*.46,0,K.dark],[.05,-o*.38,0,K.dark],[.028,-o*.3,0,K.dark],[.028,o*.3,0,K.dark],[.05,o*.38,0,K.dark],[.05,o*.46,0,K.dark],[.034,o*.5,0,K.dark],[.034,o*.62,0,K.dark],[0,o*.62,0,K.dark]],20,.7);for(let d=0;d<32;d++){let v=d/32*6.2832,M=d%2?1:-1,x=v+(d%4<2?.42:-.42);re(r,[M*o*.42,Math.cos(x)*.046,Math.sin(x)*.046],[M*.012,Math.cos(v)*(e-.02),Math.sin(v)*(e-.02)],.0021,.0021,K.black,4,1)}let u=s?-o-.012:o+.02;$s(r,[[n*.74,u-.0025,0,K.disc],[n,u-.0025,0,K.disc],[n,u+.0025,0,K.disc],[n*.74,u+.0025,0,K.disc],[n*.74,u-.0025,0,K.disc]].reverse(),40,.85),$s(r,[[n*.74,u-.0025,0,K.disc],[n,u-.0025,0,K.disc],[n,u+.0025,0,K.disc],[n*.74,u+.0025,0,K.disc]].map(d=>[d[0],d[1],0,K.disc]),40,.85);for(let d=0;d<6;d++){let v=d/6*6.2832;re(r,[u,Math.cos(v)*.04,Math.sin(v)*.04],[u,Math.cos(v+.3)*n*.78,Math.sin(v+.3)*n*.78],.007,.005,K.bronze,6,.8)}for(let d=0;d<30;d++){let v=d/30*6.2832,M=n*(.8+.13*(d%3)/2);re(r,[u-.003,Math.cos(v)*M,Math.sin(v)*M],[u+.003,Math.cos(v)*M,Math.sin(v)*M],.0042,.0042,K.dark,6,.4)}if(s)for(let d of[0,1])$s(r,[[.05,o*.66,0,K.dark],[.098,o*.66,0,K.dark],[.102,o*.66+.006,0,K.dark],[.05,o*.66+.006,0,K.dark],[.05,o*.66,0,K.dark]][d?"reverse":"slice"](),44,.7);return r.geo()}function If(i,t=i,e=null){let n=new dn,s=new dn,r=new dn,o=new dn,a=new dn;n.add(s),s.add(r);let c=(S,B)=>{let E=new Ge(S,i);return B.add(E),E},l=25*Math.PI/180,h=new Mi(0,Math.cos(l),-Math.sin(l)),p=new Mi(0,.9,.347),u=.68,d=-.677,v=.293,M=.306,x=S=>u-(S-v)*Math.tan(l),f=new Ke(Hn),A=new Ke(Hn),_=(S,B,E)=>[E,Ae(B),Ce(S)],g=(S,B,E)=>Gv(B,E,S),L=(S,B)=>{let E=oi(.066,.104,g(S,150,390));E=oi(E,.137,g(S,400,500)),E-=.034*g(S,545,618),E-=.045*g(B,232,210)*g(S,430,470),E-=.022*g(B,285,372);let F=g(S+(B-250)*.9,452,466)*(1-g(S,592,604))*g(B,224,230)*(1-g(B,262,280));return E-.017*F};me(f,[[455,213,1],[490,211],[540,210],[572,212],[590,222],[604,238],[613,256,1],[603,271],[590,285],[574,291],[535,296],[495,301],[462,305],[441,312],[424,324],[404,343],[393,356],[384,363],[373,366,1],[340,346],[302,320],[282,303],[277,294],[283,286],[298,284],[380,286],[394,281],[408,266],[436,236]],{w:L,bev:[.009,.008],steps:2,m:K.shell,crown:.012,h:.0125}),me(f,[[146,270,1],[158,257,1],[200,259],[262,265],[330,272],[385,279],[402,276,1],[400,340],[374,368,1],[353,367],[334,363,1],[290,336],[250,311],[231,299],[208,289],[180,279]],{w:(S,B)=>L(S,B)-.0055,bev:[.007,.007],m:K.bronze2,h:.016});for(let S of[-1,1]){let B=(E,F)=>L(E,F)+8e-4;on(f,Or([[392,291],[385,289],[300,288],[287,292],[287,300],[304,313]],2,!1).map(E=>_(E[0],E[1],S*B(...E))),.0011,K.badge,40,4,1),kr(f,"SVARTPILEN",S<0?306:350,291.5,4.4,0,B,S,K.badge,.7,3.2),re(f,_(379,351,S*.1),_(379,351,S*(L(379,351)+.003)),.0155,.0155,K.dark,6),re(f,_(379,351,S*.1),_(379,351,S*(L(379,351)+.0045)),.007,.007,K.black,6)}me(f,[[508,228],[574,230],[589,232],[589,249],[574,249],[508,246],[496,245],[496,228]],{w:(S,B)=>L(S,224)*.4+L(S,285)*.6+.0015,inner:.1,bev:[.0025,.002],m:K.black,h:.03});for(let S of[-1,1])kr(f,"401",S<0?521:577,233,11.5,0,(B,E)=>L(B,224)*.4+L(B,285)*.6+.003,S,K.badge,.85,4,2.45);let k=[[155,256,1],[155,246],[160,237],[171,232],[215,231],[262,231,1],[273,231],[284,238],[299,248],[318,253],[345,255],[366,253],[383,245],[402,231],[422,220],[447,212,1],[436,235],[410,263],[397,275],[384,278],[330,271],[262,264],[200,258]],m=(S,B)=>oi(.07,.113,g(S,150,285))-.043*g(S,335,440)+.006*g(B,236,262);me(f,k,{w:m,bev:[.0135,.02],steps:3,m:(S,B)=>Hr(S-264)<1.1?K.dark:K.seat,crown:.006,h:.014});for(let S of[-1,1])on(f,[[157,243],[205,243],[216,245],[226,252],[239,263]].map(B=>_(B[0],B[1],S*(m(...B)+6e-4))),.0013,K.yellow,24,4,1),me(f,[[168,259,1],[173,249,1],[203,250,1],[209,260,1]],{w:(B,E)=>m(B,E)+.004,inner:.05,bev:[.004,.003],m:K.badge,it:0,h:.05,side:S});for(let S of[172,188,204,220,236,250])re(f,_(S,230.4,-.055),_(S,230.4,.055),.0016,.0016,K.black,4,.8);me(f,[[150,272,1],[160,262,1],[178,264,1],[205,284,1],[190,291,1],[165,284,1]],{w:.046,m:K.black,it:0,bev:[.006,.006],h:.05}),Fe(f,0,Ae(268),Ce(151)-.003,.058,.0105,.007,K.black,.25),Fe(f,0,Ae(268),Ce(151)-.008,.052,.0055,.005,K.tail,.25);{me(f,[[441,206,1],[447,202,1],[578,203,1],[587,206,1],[585,212,1],[548,210,1],[470,209,1],[445,212,1]],{w:(B,E)=>.082-.012*g(B,545,590),inner:.05,m:K.black,it:0,bev:[.004,.003],h:.04});for(let B of[447,480,514,548,580])Fe(f,0,Ae(206.5),Ce(B),.055,.0045,.01,K.black,.02);for(let[B,E]of[[470,215],[550,217]])for(let F of[-1,1])Fe(f,F*.055,Ae(E),Ce(B),.012,.014,.02,K.dark,-.3)}me(f,[[583,213,1],[603,211,1],[611,222],[618,240],[617,249,1],[612,255,1],[603,236],[594,224]],{w:(S,B)=>.098-.03*g(B,235,210),bev:[.006,.006],m:K.bronze2,it:1,crown:.008}),me(f,[[580,302,1],[604,299,1],[617,312,1],[612,335,1],[585,347,1]],{w:.118,inner:.06,m:K.shell,it:0,bev:[.009,.008],h:.03}),me(f,[[624,344,1],[643,349,1],[640,362,1],[617,421,1],[600,414,1],[600,400,1]],{w:.135,inner:.118,m:K.black,it:0,bev:[.006,.005],h:.03});{let S=[630,352],B=[610,412],E=26;for(let F=0;F<=E;F++){let H=F/E,V=oi(S[0],B[0],H),ut=oi(S[1],B[1],H);Fe(f,0,Ae(ut),Ce(V)+.004,.118,.0012,.017,K.alu,-.32,0,0,.8)}Fe(f,0,Ae(382),Ce(618),.117,.072,.009,K.dark,.32)}for(let S of[-1,1]){let B=[];for(let E=0;E<=28;E++){let F=E/28*6.2832,H=Math.cos(F)*5,V=Math.sin(F)*5+(Math.sin(F)>=0?19:-19),ut=.37;B.push(_(616.5+H*Math.cos(ut)-V*Math.sin(ut),386+H*Math.sin(ut)+V*Math.cos(ut),S*.1362))}on(f,B,.0021,K.yellow,80,5,1)}for(let S of[-1,1]){let B=(F,H,V=.0125,ut=K.frame)=>re(f,_(F[0],F[1],S*F[2]),_(H[0],H[1],S*H[2]),V,V,ut,9,.9);B([640,248,.03],[606,282,.098],.0165),B([606,282,.098],[448,378,.118],.0165),B([448,378,.118],[418,336,.1],.0115),B([636,268,.03],[612,334,.1],.0125),B([612,334,.1],[570,366,.122]),B([570,366,.122],[508,405,.124]),B([508,405,.124],[450,418,.122]),B([427,334,.1],[562,299,.112],.0085),B([578,300,.105],[580,358,.118],.0105),B([487,360,.118],[572,362,.122],.0095),B([475,366,.12],[505,404,.124],.0095),B([448,378,.118],[450,418,.122],.013),B([418,336,.1],[370,366,.085],.011),B([448,378,.11],[350,340,.075],.0095),me(f,[[432,372,1],[454,372,1],[456,395,1],[438,418,1],[432,446,1],[414,452,1],[410,432,1],[424,404,1]],{w:.128,inner:.112,m:K.frame,it:0,bev:[.004,.004],side:S,h:.05}),me(f,[[552,390,1],[588,366,1],[591,384,1],[578,410,1],[574,446,1],[562,450,1],[562,410,1]],{w:.132,inner:.118,m:K.frame,it:0,bev:[.004,.004],side:S,h:.05});for(let[F,H]of[[559,391],[586,373],[569,443],[443,384],[444,410],[420,440]])re(f,_(F,H,S*.12),_(F,H,S*.1365),.0065,.0055,K.steel,6,1);me(f,[[300,437,1],[313,433,1],[331,444,1],[351,467,1],[420,463,1],[431,447,1],[439,456,1],[441,484,1],[431,495,1],[352,491,1],[341,480,1],[318,470,1]],{w:.134,inner:.118,m:K.black,it:0,bev:[.006,.005],side:S,h:.05});for(let[F,H,V]of[[429,460,.0105],[420,494,.008],[434,490,.008],[413,505,.007],[350,485,.009]])re(f,_(F,H,S*.13),_(F,H,S*.142),V,V*.85,K.steel,10,1);re(f,_(374,478,S*.13),_(374,478,S*.225),.0095,.0105,K.steel,8,1),Fe(f,S*.19,Ae(475),Ce(374),.036,.0055,.018,K.dark);for(let F=0;F<5;F++)Fe(f,S*(.162+F*.014),Ae(473),Ce(374),.0025,.005,.017,K.steel);re(f,_(430,497,S*.14),_(478,512,S*.15),.006,.005,K.dark,6),re(f,_(478,512,S*.14),_(478,512,S*.2),.0065,.0065,K.steel,7);let E=(F,H)=>oi(.122,.098,g(F,210,400));me(f,[[418,452,1],[424,478,1],[345,482,1],[262,492],[205,502],[175,500],[170,484],[182,474],[262,462],[330,450,1]],{w:E,inner:.084,m:K.black,it:1,bev:[.006,.005],side:S,h:.03}),me(f,[[402,418,1],[412,432,1],[330,450,1],[240,470,1],[226,466,1],[320,430,1]],{w:F=>E(F)-.006,inner:.086,m:K.black,it:0,bev:[.005,.004],side:S,h:.05}),re(f,_(184,487,S*.1),_(184,487,S*.137),.019,.017,K.steel,6,1),re(f,_(184,487,S*.1),_(184,487,S*.142),.009,.009,K.dark,10,1)}re(f,_(644,205,0),_(662,252,0),.031,.031,K.frame,14),me(f,[[402,462,1],[440,432,1],[500,424,1],[566,430,1],[588,470,1],[592,505,1],[560,534,1],[440,534,1],[402,512,1]],{w:(S,B)=>.118-.02*g(S,545,590)-.02*g(S,440,405),m:K.dark,it:0,bev:[.012,.01],h:.02}),me(f,[[507,408,1],[562,402,1],[570,436,1],[512,440,1]],{w:.086,m:K.dark,it:0,bev:[.004,.004],h:.05});for(let S=0;S<5;S++)me(f,[[504+S,410+S*5.4,1],[565+S*1.2,403.5+S*5.4,1],[565.4+S*1.2,405.8+S*5.4,1],[504.4+S,412.3+S*5.4,1]],{w:.1,m:K.alu2,it:0,bev:[.001,.001],h:.1});me(f,[[508,356,1],[520,348,1],[566,350,1],[578,366,1],[566,402,1],[506,408,1]],{w:.09,m:(S,B)=>B<370?K.bronze2:K.dark,it:0,bev:[.01,.008],h:.02}),me(f,[[452,385,1],[500,372,1],[506,402,1],[462,418,1]],{w:.06,m:K.dark,it:1,bev:[.006,.006],h:.05});for(let S of[-1,1]){let B=S<0?485:500,E=479,F=S<0?.15:.14,H=S<0?.081:.071,V=(nt,it,tt,W,Z=36,I=nt)=>re(f,_(B,E,S*it),_(B,E,S*tt),nt,I,W,Z,1);if(me(f,S<0?[[449,462,1],[455,444,1],[474,436,1],[522,439,1],[539,462,1],[540,480,1],[527,505,1],[511,531,1],[480,531,1],[450,521,1],[446,492,1]]:[[462,452,1],[490,440,1],[528,446,1],[540,474,1],[530,506,1],[500,524,1],[466,510,1]],{w:F-.013,inner:.1,m:K.bronze,it:0,bev:[.006,.006],side:S,h:.05}),V(H,.1,F+.004,K.bronze),V(H,F+.004,F+.013,K.bronze,36,H-.009),V(H*.62,F+.012,F+.0145,K.bronze2),V(H*.52,F+.0145,F+.0155,K.bronze),S<0){kr(f,"H",B-5.5,E-10,20,0,()=>F+.0163,S,K.badge2,.62),on(f,Or([[471,465],[499,465],[499,493],[471,493]],2).concat([[474.5,465]]).map(nt=>_(nt[0],nt[1],S*(F+.0157))),.0016,K.badge2,40,4,1);for(let nt of[-7,0,7])Fe(f,S*(F+.016),Ae(462.5-(nt?0:1.5)),Ce(B+nt),.001,.0055,.004,K.badge2)}let ut=S<0?[[450,462],[457,443],[482,434],[524,438],[540,474],[529,502],[512,529],[486,533],[461,526],[447,494]]:[[462,452],[490,440],[528,446],[540,474],[530,506],[500,524],[466,510]];for(let[nt,it]of ut)re(f,_(nt,it,S*.11),_(nt,it,S*(F-.008)),.0095,.0085,K.bronze,8,1),re(f,_(nt,it,S*(F-.009)),_(nt,it,S*(F-.003)),.0052,.0045,K.steel,6,1);if(S<0){for(let[nt,it]of[[492,520],[504,517],[515,511]])re(f,_(nt,it,S*(F-.01)),_(nt+5,it-14,S*(F-.01)),.003,.003,K.bronze2,5,1);re(f,_(462,504,-.12),_(462,504,-.146),.013,.012,K.dark,14,1),re(f,_(534,461,-.12),_(534,461,-.15),.015,.014,K.dark,8,1),re(f,_(537,523,-.09),_(537,523,-.12),.024,.022,K.dark,20,1)}}me(f,[[446,330,1],[500,312,1],[566,298,1],[574,352,1],[508,352,1],[470,372,1],[446,366,1]],{w:S=>.066-.012*g(S,520,570),m:K.black,it:0,bev:[.012,.01],h:.03});for(let S of[-1,1])on(f,[_(436,352,S*.06),_(480,330,S*.078),_(520,318,S*.075),_(566,306,S*.07),_(612,296,S*.05)],.0042,K.rubber,20,5),on(f,[_(470,410,S*.1),_(482,380,S*.09),_(500,344,S*.078),_(540,330,S*.07)],.0035,K.rubber,16,5),Fe(f,S*.07,Ae(330),Ce(486),.006,.012,.02,K.dark,.3),re(f,_(526,372,S*.088),_(526,372,S*.1),.022,.019,K.alu2,16);me(f,[[405,462,1],[440,455,1],[452,480,1],[440,512,1],[408,506,1]],{w:.134,inner:.1,m:K.black,it:0,bev:[.007,.006],side:1,h:.05});for(let S of[1,-1]){let B=_(420,484-S*13,.108),E=_(184,481-S*41,.108);re(f,B,E,.0078,.0078,K.dark,6,.8)}me(f,[[205,444,1],[215,434,1],[400,463,1],[398,471,1]],{w:.118,inner:.1,m:K.black,it:0,bev:[.004,.003],side:1,h:.08}),me(f,[[432,547,1],[452,524,1],[540,522,1],[596,499,1],[604,524,1],[579,546,1]],{w:S=>.112-.03*g(S,550,604),m:K.black,it:0,bev:[.008,.008],h:.03});for(let S of[-1,1])for(let[B,E]of[[448,541],[501,542],[544,539],[567,533],[584,520]])re(f,_(B,E,S*.09),_(B,E,S*.115),.0055,.005,K.steel,6,1);on(f,[_(566,392,-.02),_(594,398,-.03),_(606,430,-.05),_(604,480,-.06),_(588,515,-.05),_(560,528,-.03)],.021,K.heat,34,12,1),me(f,[[330,508],[342,497],[368,494,1],[402,505,1],[410,532,1],[388,541,1],[350,536,1]],{w:.118,m:K.dark,it:1,bev:[.014,.012],steps:2,h:.03}),on(f,[_(372,518,-.1),_(352,517,-.122),_(332,512,-.142),_(312,503,-.155)],.023,K.steel,20,14,1);for(let S of[349,356])re(f,_(S,517,-.112),_(S+3,517.5,-.114),.0265,.0265,K.steel,18,1);{let S=[[168,393,1],[201,396,1],[213,409,1],[232,427,1],[287,457,1],[326,498,1],[312,523,1],[256,508,1],[232,486,1],[170,441,1],[159,434,1],[158,414,1]],B=(E,F)=>.213-.038*g(E,235,325)-.006*g(E,185,158)-.012*g(Hr(F-418-(E-180)*.52),14,40);me(f,S,{w:B,inner:.128,m:(E,F)=>K.black,it:0,bev:[.018,.016],side:-1,h:.02}),on(f,[[199,397.5],[187,416],[172,440]].map(([E,F])=>_(E,F,-(B(E,F)-(F<400||F>435?.008:-8e-4)))),.0022,K.dark,10,5,.6),re(f,_(172,404,-.17),_(164,398,-.17),.029,.029,K.dark,18,.5),re(f,_(165,399,-.17),_(161.5,396.5,-.17),.031,.031,K.steel,18,1),re(f,_(162.5,397.2,-.17),_(161,396,-.17),.026,.026,K.rubber,18,.15),kr(f,"HUSQVARNA",226,452,7.5,.62,(E,F)=>B(E,F)+8e-4,-1,K.badge,.62,3),on(f,Or([[232,485],[238,480],[262,493],[271,488],[268,477],[252,468]],2,!1).map(E=>_(E[0],E[1],-(B(...E)+6e-4))),.0011,K.badge2,30,4,1),Fe(f,-.128,Ae(424),Ce(262),.012,.03,.012,K.dark,.5)}{let S=[366,356],B=[334,434],E=(V,ut,nt)=>{let it=B[0]-S[0],tt=B[1]-S[1],W=Cs(it,tt),Z=-tt/W,I=it/W;return _(S[0]+it*V+Z*Math.cos(nt)*ut,S[1]+tt*V+I*Math.cos(nt)*ut,-.045+Math.sin(nt)*ut/430)},F=[];for(let V=0;V<=90;V++)F.push(E(.12+.66*V/90,16,V/90*6*6.2832));on(f,F,.0062,K.white,190,7,1);let H=(V,ut,nt,it)=>re(f,E(V,0,0),E(ut,0,0),nt,nt,it,16,.9);H(0,1.08,.015,K.dark),H(.06,.12,.041,K.white),H(.78,.84,.041,K.white),H(.84,.92,.03,K.amber2),H(.92,.97,.034,K.dark)}me(f,[[262,367,1],[274,374],[294,396],[308,420],[313,442,1],[301,446,1],[290,424],[276,397],[258,376,1]],{w:.062,m:K.black,it:1,bev:[.008,.008],crown:.006}),me(f,[[116,357,1],[114,372],[96,392],[76,424],[62,452],[56,470],[38,481,1],[36,466],[44,434],[66,396],[92,368],[108,358]],{w:S=>.082-.018*g(S,60,34),m:K.black,it:2,bev:[.01,.012],crown:.004,h:.02}),me(f,[[36,366,1],[92,367,1],[78,388,1],[57,428,1],[28,441,1],[33,419,1],[50,397,1],[51,374,1]],{w:.034,m:K.black,it:0,bev:[.004,.004],h:.05});for(let S of[-1,1])on(f,[_(184,474,S*.128),_(150,420,S*.13),_(112,384,S*.105),_(92,380,S*.06)],.0085,K.dark,18,7),re(f,_(52,384,S*.03),_(50,384,S*.105),.0055,.0045,K.dark,6),Fe(f,S*.122,Ae(384),Ce(49),.021,.01,.011,K.black),Fe(f,S*.123,Ae(384),Ce(44),.018,.0075,.003,K.amber);Fe(f,0,Ae(406),Ce(35),.078,.058,.0025,K.plate,.36),Fe(f,0,Ae(406),Ce(35)+.003,.083,.063,.0015,K.dark,.36),Fe(f,0,Ae(368),Ce(40),.03,.006,.012,K.dark);{let S=new Ke(Hn);kr(S,"NA 401",0,0,20,0,()=>0,-1,K.dark,.75,3.6);let B=S.d.position,E=Ce(0),F=Ae(10),H=0;for(let tt=2;tt<B.length;tt+=3)H=Rs(H,B[tt]-E);let V=Zn(0,Ae(406),Ce(35),.36),ut=new Mi,nt=f.n;for(let tt=0;tt<S.n;tt++)ut.set(-(B[tt*3+2]-E-H/2)*.6,(B[tt*3+1]-F)*.95,-.0036).applyMatrix4(V),f.v({position:[ut.x,ut.y,ut.z],normal:[0,.35,-.94],uv:[0,0],aCol:K.dark[0],aMat:K.dark[1],aAO:1});let it=f.idx.length;f.idx.push(...S.idx.map(tt=>tt+nt)),Es(f,it)}o.position.copy(p),a.position.copy(p).negate(),o.add(a),r.add(o);for(let S of[-1,1]){let B=S*.099,E=(H,V=0)=>{let ut=(H-205)/275;return _(641+ut*123+V,H,B)},F=(H,V,ut,nt,it=18,tt=ut)=>re(A,E(H),E(V),ut,tt,nt,it,1);F(200,372,.0275,K.fork),F(372,380,.0295,K.steel),F(380,392,.0265,K.steel),F(392,398,.0285,K.red),F(398,463,.0215,K.chrome),F(458,480,.0275,K.dark),F(480,500,.024,K.dark,18,.018),F(197,201,.0245,K.steel),Fe(A,B-S*.002,Ae(496),Ce(769),.017,.022,.022,K.dark,.42),re(A,_(770,497,S*.08),_(770,497,S*.124),.013,.012,K.steel,6,1),me(A,[[702,384,1],[709,381,1],[742,466,1],[741,478,1],[735,474,1]],{w:.112,inner:.088,m:K.black,it:0,bev:[.003,.003],side:S,h:.05}),me(A,[[738,376,1],[745,380,1],[782,463,1],[775,470,1],[764,452,1]],{w:.112,inner:.088,m:K.black,it:0,bev:[.003,.003],side:S,h:.05}),me(A,[[694,334,1],[704,330,1],[719,364,1],[709,369,1]],{w:.1305,inner:.12,m:K.reflex,it:0,bev:[.002,.002],side:S,h:.05}),on(A,[_(626,186,S*.03),_(624,183,S*.1),_(612,164,S*.19),_(600,160,S*.27),_(578,160,S*.395)],.0112,K.dark,22,10,1),re(A,_(598,160,S*.28),_(578,160,S*.395),.0172,.0165,K.rubber,14,1);for(let H=0;H<7;H++){let V=H/6.5,ut=_(oi(596,580,V),160,S*oi(.29,.385,V)),nt=_(oi(596,580,V)-.7,160,S*(oi(.29,.385,V)+.005));re(A,ut,nt,.0182,.0182,K.rubber,12,1)}re(A,_(578,160,S*.395),_(575.5,160,S*.409),.0172,.015,K.steel,14,1),Fe(A,S*.262,Ae(163),Ce(603),.019,.022,.024,K.black,0,S*.4),re(A,_(601,160,S*.273),_(600,160,S*.281),.025,.025,K.dark,16),on(A,[_(613,163,S*.245),_(620,166,S*.29),_(612,167,S*.392)],.0055,K.dark,12,6,1),Fe(A,S*.225,Ae(155),Ce(618),.022,.012,.017,K.black,0,S*.3),on(A,[_(606,150,S*.245),_(603,125,S*.262),_(598,92,S*.3)],.0052,K.dark,12,7,1);{let H=Zn(S*.318,Ae(67),Ce(596),-.1,S*-.1,S*-.1),V=[[-.04,-.052],[.03,-.056],[.05,-.018],[.048,.04],[.026,.058],[-.03,.052],[-.05,.016]].map(W=>[W[0]*S,W[1]]),ut=Or(V,2),nt=ut.map(W=>new It(W[0],W[1])),it=new Ea(new us(nt));Mn(A,it,K.visor,H.clone().multiply(Zn(0,0,-.0035,0,Math.PI,0,[-1,1,1])),1);let tt=new Cr(new us(nt),{depth:.006,bevelEnabled:!0,bevelThickness:.013,bevelSize:-.018,bevelOffset:.004,bevelSegments:3});Mn(A,tt,K.black,H.clone().multiply(Zn(0,0,.01)))}re(A,_(626,200,S*.045),_(626,184,S*.045),.013,.012,K.dark,10),Fe(A,S*.045,Ae(184),Ce(626),.014,.012,.016,K.dark),me(A,[[664,214,1],[676,207,1],[692,212,1],[696,246,1],[690,288,1],[680,290,1],[676,250,1]],{w:.072,inner:.06,m:K.dark,it:0,bev:[.003,.003],side:S,h:.05}),re(A,_(686,262,S*.06),_(686,262,S*.084),.009,.008,K.steel,8,1),on(A,[_(672,236,S*.08),_(690,246,S*.12),_(700,249,S*.145)],.0055,K.dark,8,6),Fe(A,S*.155,Ae(249),Ce(702),.02,.01,.011,K.black),Fe(A,S*.156,Ae(249),Ce(707),.017,.0075,.003,K.amber)}me(A,[[622,208,1],[652,196,1],[662,208,1],[630,222,1]],{w:.124,m:K.dark,it:0,bev:[.006,.006],h:.06}),me(A,[[672,300,1],[699,291,1],[707,304,1],[679,316,1]],{w:.126,m:K.dark,it:0,bev:[.006,.006],h:.06});{let S=Zn(0,Ae(258),Ce(704),-.05),B=(F,H,V,ut,nt,it=44)=>{let tt=new hs(H,F,ut-V,it,1);Mn(A,tt,nt,S.clone().multiply(Zn(0,0,(V+ut)/2,Math.PI/2)),1)},E=(F,H,V=0)=>Mn(A,F,H,S.clone().multiply(Zn(0,0,V)),1);B(.052,.082,-.058,-.02,K.black),B(.082,.0965,-.02,-.006,K.black),B(.0985,.0985,-.006,.02,K.black),B(.0985,.094,.02,.026,K.dark),E(new Rr(.092,44),K.glass,.0265),E(new uo(.074,.084,48),K.ring,.0275),E(new Rr(.026,24),K.led,.0275),E(new uo(.03,.034,32),K.steel,.0275);for(let F of[-1,1])E(new Ni(.04,.005),K.steel,.0276)}{let S=Zn(0,Ae(191),Ce(683),-1.14),B=(E,F,H,V,ut)=>Mn(A,new hs(F,E,V-H,36),ut,S.clone().multiply(Zn(0,0,-(H+V)/2,Math.PI/2)),1);B(.05,.04,.004,.026,K.black),B(.056,.056,-.01,.004,K.black),Mn(A,new Rr(.05,36),K.glass,S.clone().multiply(Zn(0,0,.0105)),1),Mn(A,new Ni(.062,.04),K.lcd,S.clone().multiply(Zn(0,.002,.0112)),1)}Fe(A,0,Ae(212),Ce(668),.02,.02,.03,K.dark),me(A,[[814,364,1],[790,357],[760,354],[733,357],[704,368],[674,392],[650,420],[637,442,1],[655,444,1],[672,420],[700,391],[735,374],[762,369],[790,370],[811,373,1]],{w:S=>.07-.022*g(S,760,814)-.012*g(S,690,640),m:K.black,it:2,bev:[.012,.009],crown:.006,h:.02});for(let S of[-1,1])me(A,[[702,378,1],[742,366,1],[752,384,1],[716,396,1]],{w:.092,inner:.062,m:K.black,it:0,bev:[.004,.004],side:S,h:.05});me(A,[[694,462,1],[704,452,1],[714,466,1],[712,484,1],[686,492,1],[684,474,1]],{w:.112,inner:.066,m:K.dark,it:0,bev:[.006,.006],side:1,h:.05}),on(A,[_(700,460,.1),_(676,400,.1),_(680,330,.07),_(660,270,.06),_(640,200,.1),_(618,160,.2)],.0035,K.rubber,30,6),on(A,[_(616,160,-.2),_(650,190,-.1),_(662,240,-.06),_(640,300,-.05)],.0035,K.rubber,20,6),bo([f,A],[f,A]),c(f.geo(),r),c(A.geo(),a);let T=new dn;T.position.set(0,v,u),a.add(T);let N=c(Pf(v,.112,.222,.157,!1),T),P=new dn;P.position.set(0,M,d),s.add(P);let U=c(Pf(M,.15,.222,.113,!0),P),G=Rf({mesh:(S,B)=>{let E=new Ge(S,t);return B.add(E),E},flesh:e||{mat:t},body:r,steerIn:a,PIV:p}),z=new Pn;function Y(S,B,E){n.position.set(S.x,S.y,S.z),n.rotation.set(0,S.yaw,0),s.rotation.set(-S.slopePitch,0,-S.lean);let F=.045*Math.sin(S.lean);s.position.set(-F,0,0);let H=-S.pitch,V=Math.sin(H),ut=Math.cos(H),nt=S.pitch>0?d:0,it=S.pitch>0?M:0;r.rotation.set(H,0,0),r.position.set(0,S.susp+it-(it*ut-nt*V),nt-(it*V+nt*ut));let tt=S.pitch>0?Math.min(.025,(u-d)*S.pitch):u*S.pitch;z.setFromAxisAngle(h,S.delta*1.05+G.micro(S,E)),o.quaternion.copy(z),T.position.y=v-S.susp*.9-tt,N.rotation.x=S.wheelF,U.rotation.x=S.wheelR,G.update(S,B,E,z)}n.traverse(S=>{S.isMesh&&(S.frustumCulled=!1)});let R=new yn;R.position.set(0,.823,.56),a.add(R);let X=new yn;X.position.set(0,.8,-.79),r.add(X);let q=new yn;q.position.set(0,.03,d),s.add(q);let $=G.parts;return{root:n,update:Y,headL:R,tailL:X,contact:q,steerIn:a,riderParts:$}}var Vr=(i,t,e,n=0,s=0,r=0)=>new le().compose(new Q(i,t,e),new Pn().setFromEuler(new di(n,s,r)),new Q(1,1,1)),qa=[[1,1,1],[0,.24,0,4]],Js=[[.012,.014,.017],[0,.06,0,0]],So=[[.02,.02,.022],[0,.6,0,0]];function Uf(i,t,e,n){for(let s of[1,-1])for(let r=0;r<e;r++){let o=t.map(c=>[c.p[r],c.p[r+1],c.z]),a=[];for(let c=0;c<t.length-1;c++){let l=o[c],h=o[c+1],p=new Q(l[0][0],l[0][1],l[2]),u=new Q(l[1][0],l[1][1],l[2]),d=new Q(h[0][0],h[0][1],h[2]),v=new Q(h[1][0],h[1][1],h[2]),M=u.sub(d).cross(v.sub(p)).normalize();M.lengthSq()<.5&&M.set(0,1,0),a.push(M)}for(let c=0;c<t.length-1;c++){let l=n(r,c),h=v=>{let M=a[c].clone();return a[v]&&a[v].dot(a[c])>.55&&n(r,v)===l&&M.add(a[v]),M.normalize()},p=h(c-1),u=h(c+1),d=i.n;for(let[v,M,x]of[[o[c][0],o[c][2],p],[o[c][1],o[c][2],p],[o[c+1][1],o[c+1][2],u],[o[c+1][0],o[c+1][2],u]])i.v({position:[v[0]*s,v[1],M],normal:[x.x*s,x.y,x.z],uv:[0,0],aCol:l[0],aMat:l[1],aAO:.45+.55*Math.min(1,v[1]/.7)});s>0?i.quad(d,d+1,d+2,d+3):i.quad(d,d+3,d+2,d+1)}}}function Lf(i){let t=new Ke(Hn),e=i?[[-2.2,.9,1,1.02,.8,.5],[-2.16,.95,1.62,1.72,.86,.7],[-1.3,.97,1.78,1.86,.9,.74],[.6,.97,1.78,1.86,.9,.74],[1.25,1,1.25,1.3,.9,.74],[1.95,.85,.9,.95,.86,.7],[2.2,.55,.6,.62,.74,.6]]:[[-2.12,.82,.84,.86,.74,.5],[-2.02,.93,.97,1,.84,.62],[-1.5,.95,1.32,1.38,.88,.6],[-.8,.94,1.42,1.47,.9,.62],[.15,.92,1.4,1.45,.9,.62],[1,.9,.93,.95,.89,.72],[1.75,.78,.8,.83,.86,.66],[2.1,.56,.58,.6,.76,.56]],n=e.map(([l,h,p,u,d,v])=>({z:l,p:[[0,u],[v*.85,u-.01],[v,p],[d,h],[d+.02,h-.12],[d,.42],[d-.08,.24],[0,.22]]}));Uf(t,n,7,(l,h)=>{if(l===6||l===5)return So;let p=i?h>=1&&h<=3:h>=1&&h<=4;return l===2&&p||l<=1&&!i&&(h===4||h===1)||l<=1&&i&&h===3?Js:qa});for(let[l,h]of[[e[0][0],-1],[e.at(-1)[0],1]]){let p=h<0?n[0].p:n.at(-1).p,u=t.n,d=[...p.map(v=>[v[0],v[1]]),...p.slice(1,-1).reverse().map(v=>[-v[0],v[1]])];for(let v of d)t.v({position:[v[0],v[1],l],normal:[0,0,h],uv:[0,0],aCol:qa[0],aMat:qa[1],aAO:.8});for(let v=1;v<d.length-1;v++)h>0?t.tri(u,u+v+1,u+v):t.tri(u,u+v,u+v+1)}let s=(l,h,p,u,d,v,M)=>Mn(t,new pi(u,d,v),M,Vr(l,h,p)),r=[[1,.93,.8],[0,.2,7,6]],o=[[1,.03,.02],[0,.3,3.4,6]],a=i?2.16:2.02,c=i?-2.2:-2.08;for(let l of[-1,1])s(l*.56,.6,a+.02,.3,.07,.1,r),s(l*.56,.8,c-.01,.34,.06,.08,o),s(l*.97,.98,i?.95:.72,.16,.11,.08,qa);s(0,.78,c-.03,1,.02,.04,o),s(0,.5,c-.06,.5,.11,.02,K.plate),s(0,.42,a+.11,.5,.11,.02,K.plate);for(let l of[-1,1])for(let h of[-1.32,1.32]){Mn(t,new hs(.32,.32,.2,16),K.rubber,Vr(l*.79,.32,h,0,0,Math.PI/2),.7),Mn(t,new hs(.2,.2,.012,10),K.alu,Vr(l*.895,.32,h,0,0,Math.PI/2));for(let p=0;p<5;p++)Mn(t,new pi(.014,.05,.1),K.dark,Vr(l*.903,.32,h,p*1.2566).multiply(Vr(0,0,.13)))}return t.geo()}function Df(i){let t=new Ke(Hn),e=8.6,n=[[.62,.72,.8],[0,.25,0,3]],s=[[.02,.075,.22],[0,.25,0,3]],r=[[1,.84,.6],[0,.1,.85,6]],o=(l,h,p,u,d,v,M)=>Mn(t,new pi(u,d,v),M,Vr(l,h,p)),a=i?1.3:0,c=[[-e/2,1],[e/2-a,1],...i?[[e/2-.5,.93],[e/2,.72]]:[]].map(([l,h])=>({z:l,p:[[0,3.42],[.95*h,3.38],[1.2*h,3.05],[1.24*h,1.05],[1.24*h,.55],[1.18*h,.28],[0,.28]]}));Uf(t,c,6,(l,h)=>l===2&&h>0?Js:l>=3?l===3?s:So:n);{let l=c.at(-1).p,h=t.n,p=[...l,...l.slice(1,-1).reverse().map(u=>[-u[0],u[1]])];for(let u of p)t.v({position:[u[0],u[1],e/2],normal:[0,0,1],uv:[0,0],aCol:i?Js[0]:So[0],aMat:i?Js[1]:So[1],aAO:1});for(let u=1;u<p.length-1;u++)t.tri(h,h+u+1,h+u)}for(let l of[-1,1]){for(let h=0;h<5;h++){let p=-e/2+1+h*(e-a-1.2)/5+.3;o(l*1.225,2.05,p,.03,1.25,h%2?1.25:1,r),h%2&&o(l*1.235,1.05,p,.02,.8,1.1,Js)}i&&o(l*.62,.82,e/2+.02,.3,.12,.06,[[1,.95,.85],[0,.2,9,6]])}return i&&o(0,3,e/2+.02,.9,.22,.04,[[1,.55,.1],[0,.3,2.2,6]]),o(0,3.55,0,1.1,.22,3.2,K.alu),t.geo()}function Nf(i,t,e,n=16){let s=Lf(!1),r=Lf(!0),o=i.world,a=Math.random,c=new ae,l=new yn,h=new Map;i.parked.forEach(z=>{let Y=(z[0]/150|0)+","+(z[1]/150|0)+(z[4]<.22?"v":"c");h.has(Y)||h.set(Y,[]),h.get(Y).push(z)});let p=[];for(let[z,Y]of h){let R=new ls(z.endsWith("v")?r:s,t,Y.length);Y.forEach((X,q)=>{l.position.set(X[0],0,X[1]),l.rotation.set(0,X[2],0),l.updateMatrix(),R.setMatrixAt(q,l.matrix),R.setColorAt(q,c.setRGB(...X[3]))}),R.computeBoundingSphere(),e.add(R),p.push(R)}let u=new Map,d=z=>z+"";for(let z of i.edges)for(let[Y,R]of[[z.a,z.b],[z.b,z.a]])u.has(d(Y))||u.set(d(Y),[]),u.get(d(Y)).push({to:R,e:z});let v=[new ls(s,t,n),new ls(r,t,n)];v.forEach(z=>{z.frustumCulled=!1,z.instanceMatrix.setUsage(Nu),e.add(z)});let M=["#c9ccd0","#15181c","#6b1c1a","#2a4c70","#b7b2a6","#44505a"],x=[];for(let z=0;z<n;z++){let Y=i.edges[(z*7+3)%i.edges.length],R=z%2,X={a:R?Y.a:Y.b,b:R?Y.b:Y.a,e:Y,s:Y.L*.5,v:0,van:z%4===0,col:M[z%6],prev:null,x:0,z:0,yaw:0,top:9+a()*4};x.push(X),v[X.van?1:0].setColorAt(z,c.set(X.col)),v[X.van?0:1].setColorAt(z,c.set(X.col))}let f=(z,Y,R)=>{let X=i.node(...z.a),q=i.node(...z.b),$=Math.hypot(q[0]-X[0],q[1]-X[1]),S=(q[0]-X[0])/$,B=(q[1]-X[1])/$,E=Math.min(z.e.w*.42,2.9);return R.L=$,R.x=X[0]+S*Y-B*E,R.z=X[1]+B*Y+S*E,R.tx=S,R.tz=B,R},A={},_={},g=z=>{let Y=u.get(d(z.b)).filter(R=>d(R.to)!==d(z.a));return Y[a()*Y.length|0]||u.get(d(z.b))[0]},L=11,C=[0,.5].map((z,Y)=>({s:z,dir:Y?-1:1,v:7.5,stop:0})),D=[0];for(let z=0;z<i.tram.length;z++){let Y=i.tram[z],R=i.tram[(z+1)%i.tram.length];D.push(D[z]+Math.hypot(R[0]-Y[0],R[1]-Y[1]))}let k=D.at(-1),m=(z,Y)=>{z=(z%k+k)%k;let R=0,X=D.length-1;for(;X-R>1;){let F=R+X>>1;D[F]<=z?R=F:X=F}let q=i.tram[R],$=i.tram[(R+1)%i.tram.length],S=i.tramN[R],B=i.tramN[(R+1)%i.tram.length],E=(z-D[R])/(D[R+1]-D[R]);return[q[0]+($[0]-q[0])*E+(S[0]+(B[0]-S[0])*E)*Y,q[1]+($[1]-q[1])*E+(S[1]+(B[1]-S[1])*E)*Y]},y=Df(!0),T=Df(!1),N=C.map(()=>[y,T,T,y].map(z=>{let Y=new Ge(z,t);return e.add(Y),Y})),P=o.dyn,U=(z,Y,R,X,q,$,S,B,E)=>{let F=[Math.sin(X),Math.cos(X)],H=[F[1],-F[0]];z.cx=Y,z.cz=R,z.vx=S,z.vz=B,z.top=E,z.pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([nt,it])=>[Y+F[0]*it*q+H[0]*nt*$,R+F[1]*it*q+H[1]*nt*$]);let V=z.pts;return(V[1][0]-V[0][0])*(V[2][1]-V[0][1])-(V[1][1]-V[0][1])*(V[2][0]-V[0][0])<0&&V.reverse(),z.nrm=V.map((nt,it)=>{let tt=V[(it+1)%4],W=Math.hypot(tt[0]-nt[0],tt[1]-nt[1]);return[(tt[1]-nt[1])/W,-(tt[0]-nt[0])/W]}),z};function G(z,Y){P.length=0,x.forEach((R,X)=>{f(R,R.s,A);let q=R.top,$=A.L,S=$-R.s;S<26&&(q=Math.min(q,5.2));let B=[Math.sin(R.yaw),Math.cos(R.yaw)],E=(nt,it,tt)=>{let W=nt-R.x,Z=it-R.z,I=W*B[0]+Z*B[1],ft=Math.abs(W*B[1]-Z*B[0]);I>0&&I<tt&&ft<2.1&&(q=Math.min(q,Math.max(0,(I-6.2)*.9)))};E(Y.x,Y.z,20);for(let nt of x)nt!==R&&(Math.sin(nt.yaw)*B[0]+Math.cos(nt.yaw)*B[1]>.3||X>x.indexOf(nt))&&E(nt.x,nt.z,15);for(let nt of N)for(let it of nt)E(it.position.x,it.position.z,16);R.wait=q<.4?(R.wait||0)+z:0,R.wait>6&&(q=3),R.v+=Math.max(-9*z,Math.min(2.6*z,q-R.v)),R.s+=R.v*z,R.next||(R.next=g(R));let F,H;if(S<L){let nt={a:R.b,b:R.next.to,e:R.next.e};f(R,$-L,A),f(nt,L,_);let it=Math.min(1,(R.s-($-L))/(L*1.6)),tt=A.x+A.tx*L,W=A.z+A.tz*L,Z=_.x-_.tx*L,I=_.z-_.tz*L,ft=(tt+Z)/2,ht=(W+I)/2,_t=1-it;F=_t*_t*A.x+2*_t*it*ft+it*it*_.x,H=_t*_t*A.z+2*_t*it*ht+it*it*_.z,it>=1&&(R.a=R.b,R.b=R.next.to,R.e=R.next.e,R.s=L,R.next=null)}else F=A.x,H=A.z;let V=F-R.x,ut=H-R.z;if(V*V+ut*ut>1e-5&&V*V+ut*ut<25){let nt=Math.atan2(V,ut);R.yaw+=Math.atan2(Math.sin(nt-R.yaw),Math.cos(nt-R.yaw))*Math.min(1,z*9)}else V*V+ut*ut>=25&&(R.yaw=Math.atan2(A.tx,A.tz));R.x=F,R.z=H,l.position.set(F,0,H),l.rotation.set(0,R.yaw,0),l.scale.setScalar(1),l.updateMatrix(),v[R.van?1:0].setMatrixAt(X,l.matrix),l.scale.setScalar(0),l.updateMatrix(),v[R.van?0:1].setMatrixAt(X,l.matrix),P.push(U(R.box||(R.box={}),F,H,R.yaw,2.15,.92,Math.sin(R.yaw)*R.v,Math.cos(R.yaw)*R.v,1.45))}),v.forEach(R=>R.instanceMatrix.needsUpdate=!0),C.forEach((R,X)=>{let q=1.75*R.dir,$=m(R.s*k+R.dir*7,q),S=Math.hypot($[0]-Y.x,$[1]-Y.z),B=m(R.s*k,q),E=(Y.x-B[0])*($[0]-B[0])+(Y.z-B[1])*($[1]-B[1])>0,F=S<14&&E?0:8;R.v+=Math.max(-5*z,Math.min(1.2*z,F-R.v)),R.s=(R.s+R.dir*R.v*z/k+1)%1,N[X].forEach((H,V)=>{let ut=R.s*k-R.dir*V*8.95,nt=m(ut+4.3*R.dir,q),it=m(ut-4.3*R.dir,q),tt=Math.atan2(nt[0]-it[0],nt[1]-it[1]);H.position.set((nt[0]+it[0])/2,0,(nt[1]+it[1])/2),H.rotation.y=V===3?tt+Math.PI:tt,P.push(U(H.box||(H.box={}),H.position.x,H.position.z,tt,4.5,1.27,Math.sin(tt)*R.v,Math.cos(tt)*R.v,3.4))})})}return{update:G,parked:p,live:v,cars:x,tm:N}}var wo=90,bn=Math.random,Xa=class{constructor(){let t=new Ir;t.setAttribute("position",new we([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.P=new Zi(new Float32Array(wo*4),4),this.Q=new Zi(new Float32Array(wo*4),4),t.setAttribute("iP",this.P),t.setAttribute("iQ",this.Q),t.instanceCount=0,this.g=t,this.m=new Tn({glslVersion:Ui,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAsp:{value:2}},vertexShader:"in vec4 iP,iQ; uniform float uAsp; out vec2 p; out vec2 k; void main(){ p=position.xy*1.15; k=iQ.zw; float c=cos(iQ.y),s=sin(iQ.y); vec2 q=mat2(c,s,-s,c)*(p*vec2(1.,iQ.x))*iP.z; gl_Position=vec4(iP.x*2.-1.+q.x*2./uAsp,iP.y*2.-1.+q.y*2.,0.,1.); }",fragmentShader:"in vec2 p; in vec2 k; layout(location=0) out vec4 o; void main(){ float a=atan(p.y,p.x); float r=length(p)*(1.+k.y*(.10*sin(a*2.+k.x*20.)+.06*sin(a*3.-k.x*37.))); if(r>1.) discard; float h=1.-r*r; vec2 n=p*(.35+.65*r*r); o=vec4(n*.43+.5,h,smoothstep(1.,.72,r)); }"}),this.scene=new Yi;let e=new Ge(t,this.m);e.frustumCulled=!1,this.scene.add(e),this.cam=new Xi,this.rt=new xn(2,2,{depthBuffer:!1}),this.d=[],this.level=0,this.c0=new ae().setRGB(.5,.5,0,mi)}size(t,e){this.rt.setSize(Math.max(2,Math.round(t*.5)),Math.max(2,Math.round(e*.5))),this.m.uniforms.uAsp.value=t/e}splash(t,e=.5){let n=1+Math.round(t*5*(.5+bn()));for(let s=0;s<n&&this.d.length<wo;s++){let r=bn()*6.28,o=bn()<.16+.16*t,a=o?.034+bn()*.06*t:.005+bn()**2*.02,c=.5+bn()*1.2,l=e+(bn()-.5)*.75,h=.12+bn()**.8*.8;this.d.push({x:l,y:h,r:a,vx:(l-e)*c*1.3+Math.cos(r)*.1,vy:(.25+bn()*.5)*c,hit:.09+bn()*.05,l:0,L:o?1.3+bn()*1.1:.8+bn()*1.8,k:bn(),st:1,slip:0,big:o})}}update(t,e){let n=Math.min(1,e/30);this.level=0,this.d=this.d.filter(s=>{if(s.l+=t,s.l>s.L||s.y<-.1||s.y>1.1)return!1;if(s.hit>0)s.hit-=t,s.x+=s.vx*t,s.y+=s.vy*t,s.st=1.7;else{s.slip-=t,s.slip<-.25&&bn()<t*5&&(s.slip=.12+bn()*.35);let r=s.slip>0?s.r*9:s.r*1.2;s.y-=r*t*(1-.5*n),s.x+=(s.x-.5)*n*.16*t,s.y+=(s.y-.45)*n*.1*t,s.st+=((s.slip>0?1.75:1.12)-s.st)*Math.min(1,t*9),s.big&&s.slip>0&&bn()<t*9&&this.d.length<wo&&(this.trail=[...this.trail||[],{x:s.x+(bn()-.5)*s.r*.4,y:s.y+s.r*1.2,r:s.r*(.13+bn()*.16),vx:0,vy:0,hit:0,l:0,L:.5+bn()*.8,k:bn(),st:1,slip:-9,big:!1}])}return!0}),this.trail&&(this.d.push(...this.trail),this.trail=null),this.d.length=Math.min(this.d.length,wo),this.d.forEach((s,r)=>{let o=s.l/s.L,a=s.r*Math.min(1,s.l*22+.35)*Math.sqrt(1-o*o);this.P.setXYZW(r,s.x,s.y,a,0),this.Q.setXYZW(r,s.st,s.hit>0?Math.atan2(-s.vx,s.vy):0,s.k,s.hit>0?1.5:.75)}),this.g.instanceCount=this.d.length,this.P.needsUpdate=this.Q.needsUpdate=!0}render(t){t.setRenderTarget(this.rt),t.setClearColor(this.c0,0),t.clear(),t.render(this.scene,this.cam),t.setClearColor(0,0)}};var Wv=zi,qv="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Ya=[{name:"niska",px:55e4,msaa:0,steps:8,refl:.34,shadow:1024,bloom:4,ao:5,blur:0},{name:"\u015Brednia",px:95e4,msaa:2,steps:11,refl:.42,shadow:1536,bloom:5,ao:7,blur:0},{name:"wysoka",px:15e5,msaa:4,steps:15,refl:.5,shadow:2048,bloom:5,ao:9,blur:1},{name:"ultra",px:29e5,msaa:4,steps:20,refl:.6,shadow:2048,bloom:6,ao:11,blur:1}],gh=`
uniform vec4 uFog;            // g\u0119sto\u015B\u0107, wysoko\u015B\u0107, zamglenie sta\u0142e, si\u0142a \u015Bwiat\u0142a
uniform vec3 uCam; uniform mat4 uIP,uCW; uniform highp sampler2D tDepth; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 rayV(vec2 uv){ vec4 p=uIP*vec4(uv*2.-1.,1.,1.); return p.xyz/-p.z; }
float optD(float y0,float dy,float t){ float a=max(y0,0.)/uFog.y; float k=dy*t/uFog.y; float e=abs(k)<1e-3?1.:(1.-exp(-clamp(k,-20.,40.)))/k; return uFog.x*exp(-a)*e*t+uFog.z*t; }
`,Za=class{constructor(t,e){this.r=t,this.scene=e,this.depthMat=Fa(),this.quad=new Ge(new Ni(2,2)),this.quad.frustumCulled=!1,this.qs=new Yi,this.qs.add(this.quad),this.qc=new Xi,this.shCam=new ro(-1,1,1,-1,1,900),this.refCam=new Nn,this.bias=new le().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.farRT=this.shadowRT(2048),this.dirtyFar=!0,this.u={uFog:{value:new ke(.004,18,4e-4,1)},uCam:{value:new Q},uIP:{value:new le},uCW:{value:new le},tDepth:{value:null},uNF:{value:new It}};let n=(r,o,a)=>new Tn({glslVersion:Ui,vertexShader:qv,fragmentShader:`layout(location=0) out vec4 o; in vec2 vUv;
`+o,uniforms:r,depthTest:!1,depthWrite:!1,defines:a||{}});this.mAtmo=n({...Yn,...this.u,uRes:{value:new It}},ki+gh+`uniform vec2 uRes;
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
        o=vec4(L,ao); }`),this.mBlur=n({t:{value:null},uPx:{value:new It},...this.u},gh+`uniform sampler2D t; uniform vec2 uPx;
      void main(){ float z=linZ(textureLod(tDepth,vUv,0.).r); vec4 s=vec4(0.); float w=0.; for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){ vec2 u=vUv+(vec2(x,y)+.5)*uPx; float q=linZ(textureLod(tDepth,u,0.).r); float k=1./(1.+abs(q-z)*22./z*2.); s+=textureLod(t,u,0.)*k; w+=k; } o=s/w; }`);let s=gh+`uniform sampler2D tS,tA; uniform vec2 uHalf; 
      vec4 atmo(vec2 uv,float z){ vec2 q=uv/uHalf-.5; vec2 i=floor(q),f=q-i; vec4 s=vec4(0.); float w=0.; for(int k=0;k<4;k++){ vec2 g=vec2(k&1,k>>1); vec2 u=(i+g+.5)*uHalf; float d=linZ(textureLod(tDepth,u,0.).r); float b=(k%2==1?f.x:1.-f.x)*(k>1?f.y:1.-f.y)+.02; b/=1.+abs(d-z)*30./z; s+=textureLod(tA,u,0.)*b; w+=b; } return s/w; }
      float trans(vec2 uv,float d){ float z=linZ(d); vec3 rv=rayV(uv); float l=length(rv); vec3 rd=mat3(uCW)*rv/l; return exp(-optD(uCam.y,rd.y,d>=1.?2600.:z*l)); }
      vec3 scene(vec2 uv){ float d=textureLod(tDepth,uv,0.).r; vec4 a=atmo(uv,linZ(d)); vec3 c=textureLod(tS,uv,0.).rgb; float lum=dot(c,vec3(.3,.6,.1)); float ao=mix(a.a,1.,smoothstep(1.2,3.5,lum)); return c*ao*trans(uv,d)+a.rgb; }`;this.mPre=n({...this.u,tS:{value:null},tA:{value:null},uHalf:{value:new It},uPx:{value:new It}},s+`uniform vec2 uPx;
      void main(){ vec3 s=vec3(0.); float w=0.; for(int i=0;i<5;i++){ vec2 q=i==0?vec2(0.):vec2(i==1||i==3?-1.:1.,i<3?-1.:1.); vec3 c=textureLod(tS,vUv+q*uPx,0.).rgb; float d=textureLod(tDepth,vUv+q*uPx,0.).r; c=min(c,vec3(24.))*trans(vUv,d); float k=1./(1.+max(c.r,max(c.g,c.b))); s+=c*k; w+=k; } vec3 c=s/w+textureLod(tA,vUv,0.).rgb*.6; float l=max(c.r,max(c.g,c.b)); float kn=clamp(l-.75,0.,.9); kn=kn*kn/3.6; o=vec4(c*max(kn,l-1.2)/max(l,1e-3),1.); }`),this.mDown=n({t:{value:null},uPx:{value:new It}},`uniform sampler2D t; uniform vec2 uPx; #define S(x,y) textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb
      void main(){ vec3 c=S(0.,0.)*.125+(S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))*.125+(S(-2.,0.)+S(2.,0.)+S(0.,-2.)+S(0.,2.))*.0625+(S(-2.,-2.)+S(2.,-2.)+S(-2.,2.)+S(2.,2.))*.03125; o=vec4(c,1.); }`.replace("#define",`
#define`).replace(`.rgb
`,`.rgb
`)),this.mUp=n({t:{value:null},uPx:{value:new It},k:{value:1}},`uniform sampler2D t; uniform vec2 uPx; uniform float k;
      vec3 S(float x,float y){ return textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb; }
      void main(){ o=vec4((S(0.,0.)*4.+(S(-1.,0.)+S(1.,0.)+S(0.,-1.)+S(0.,1.))*2.+S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))/16.*k,1.); }`),this.mUp.blending=sa,this.mUp.transparent=!0,this.mFinal=n({...this.u,tS:{value:null},tA:{value:null},tB:{value:null},uHalf:{value:new It},uExp:{value:1},uSpd:{value:0},uTime:Yn.uTime,uFade:{value:0},tW:{value:null},uDrops:{value:0},uTint:{value:new ae(1,1,1)},uC:{value:new It(.5,.45)}},_o+s+`uniform sampler2D tB,tW; uniform float uDrops; uniform float uExp,uSpd,uTime,uFade; uniform vec3 uTint; uniform vec2 uC;
      vec3 aces(vec3 c){ // ACES RRT+ODT, dopasowanie Stephena Hilla
        c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c; vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.432951)+.238081; c=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      void main(){ vec2 uv=vUv; vec4 dw=vec4(0.); float dm=0.; if(uDrops>.5){ dw=texture(tW,vUv); dm=smoothstep(.02,.30,dw.b); if(dm>0.) uv=clamp(vUv-(dw.rg-.5)*.30*dm,.003,.997); } vec3 c=scene(uv); vec2 r=vUv-uC; float e=dot(r,r);
        #if RBLUR
        float k=uSpd*smoothstep(.05,.42,e); if(k>.02&&dm<.01){ vec3 s=c; float j=ign(gl_FragCoord.xy); for(int i=1;i<5;i++) s+=scene(vUv-r*k*.04*(float(i)-.5+j)); c=s/5.; }
        #endif
        c+=texture(tB,uv).rgb*.85; if(dm>0.){ vec2 dn=dw.rg-.5; c*=mix(1.,.78+.40*dw.b,dm); c+=dm*(smoothstep(.09,.0,length(dn-vec2(-.13,.15)))*(.12+c*1.6)+smoothstep(.12,.36,-dn.y)*(.03+.35*c)); } c*=uExp*uTint*(1.-e*.55);
        c=aces(c); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.08); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.018; o=vec4(c*(1.-uFade),1.); }`,{RBLUR:1}),this.tier=-1,this.lens=new Xa}shadowRT(t){let e=new xn(t,t,{generateMipmaps:!1});return e.depthTexture=new Hs(t,t,qi),e.depthTexture.compareFunction=Pa,e.depthTexture.minFilter=e.depthTexture.magFilter=vn,e}setTier(t){this.tier=t,this.size(this.w,this.h,!0)}size(t,e,n){var u;if(!n&&t===this.w&&e===this.h)return;this.w=t,this.h=e;let s=Ya[this.tier];if(!s||!t)return;let r=Math.min(window.devicePixelRatio||1,3),o=Math.min(r,Math.sqrt(s.px/(t*e))),a=Math.max(2,Math.round(t*o)),c=Math.max(2,Math.round(e*o));this.r.setPixelRatio(1),this.r.setSize(a,c,!1),this.W=a,this.H=c;for(let d of[this.main,this.refl,this.atA,this.atB,this.nearRT,...this.bl||[]])d&&((u=d.depthTexture)==null||u.dispose(),d.dispose());let l={type:Wv,depthBuffer:!1,minFilter:vn,magFilter:vn};this.main=new xn(a,c,{...l,depthBuffer:!0,samples:s.msaa}),this.main.depthTexture=new Hs(a,c,qi),this.refl=new xn(Math.round(a*s.refl),Math.round(c*s.refl),{...l,depthBuffer:!0,generateMipmaps:!0,minFilter:hi}),this.lens.size(a,c);let h=a>>1,p=c>>1;this.atA=new xn(h,p,l),this.atB=new xn(h,p,l),this.hw=h,this.hh=p,this.bl=[];for(let d=0;d<s.bloom;d++)this.bl.push(new xn(Math.max(1,h>>d),Math.max(1,p>>d),l));this.nearRT=this.shadowRT(s.shadow),Yn.uShNear.value=this.nearRT.depthTexture,Yn.uShFar.value=this.farRT.depthTexture,Yn.uRefl.value=this.refl.texture,Object.assign(this.mAtmo.defines,{STEPS:s.steps,AOS:s.ao}),this.mAtmo.needsUpdate=!0,this.mFinal.defines.RBLUR=s.blur,this.mFinal.needsUpdate=!0}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}shadow(t,e,n,s,r,o,a){let c=this.shCam,l=Yn.uSunDir.value,h=330;c.left=c.bottom=-r,c.right=c.top=r,c.near=1,c.far=760,c.up.set(0,1,0),c.position.set(0,0,0).add(l),c.lookAt(0,0,0),c.updateMatrixWorld();let p=new Q(e,n,s).applyQuaternion(c.quaternion.clone().invert()),u=2*r/t.width;p.x=Math.round(p.x/u)*u,p.y=Math.round(p.y/u)*u,p.applyQuaternion(c.quaternion),c.position.copy(p).addScaledVector(l,h),c.updateMatrixWorld(),c.updateProjectionMatrix(),o.multiplyMatrices(this.bias,c.projectionMatrix).multiply(c.matrixWorldInverse);let d=[],v=[];this.scene.traverse(M=>{!M.isMesh||!M.visible||(M.userData.noShadow||!a(M)?(M.visible=!1,d.push(M)):(v.push([M,M.material]),M.material=M.userData.depthMat||this.depthMat))}),this.r.setRenderTarget(t),this.r.clear(),this.r.render(this.scene,c);for(let M of d)M.visible=!0;for(let[M,x]of v)M.material=x}reflect(t){let e=this.refCam,n=0;t.updateMatrixWorld();let s=new Q().setFromMatrixPosition(t.matrixWorld),r=new Q(0,0,-1).transformDirection(t.matrixWorld),o=new Q(0,1,0).transformDirection(t.matrixWorld);s.y=2*n-s.y,r.y*=-1,o.y*=-1,e.position.copy(s),e.up.copy(o),e.lookAt(s.clone().add(r)),e.projectionMatrix.copy(t.projectionMatrix),e.updateMatrixWorld(),Yn.uReflM.value.multiplyMatrices(this.bias,e.projectionMatrix).multiply(e.matrixWorldInverse);let a=new Ii(new Q(0,1,0),.02).applyMatrix4(e.matrixWorldInverse),c=new ke(a.normal.x,a.normal.y,a.normal.z,a.constant),l=e.projectionMatrix.elements,h=new ke((Math.sign(c.x)+l[8])/l[0],(Math.sign(c.y)+l[9])/l[5],-1,(1+l[10])/l[14]);c.multiplyScalar(2/c.dot(h)),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let p=[];this.scene.traverse(u=>{u.visible&&u.userData.noRefl&&(u.visible=!1,p.push(u))}),this.r.setRenderTarget(this.refl),this.r.clear(),this.r.render(this.scene,e);for(let u of p)u.visible=!0}render(t,e,n){let s=this.r,r=Ya[this.tier];s.autoClear=!1,this.dirtyFar&&(this.shadow(this.farRT,432,10,250,610,Yn.uShFarM.value,l=>l.userData.static),this.dirtyFar=!1),this.shadow(this.nearRT,e.x,e.y,e.z,44,Yn.uShNearM.value,()=>!0),this.reflect(t),s.setRenderTarget(this.main),s.clear(),s.render(this.scene,t);let o=this.u;o.uCam.value.setFromMatrixPosition(t.matrixWorld),o.uIP.value.copy(t.projectionMatrixInverse),o.uCW.value.copy(t.matrixWorld),o.uNF.value.set(t.near,t.far),o.tDepth.value=this.main.depthTexture,this.mAtmo.uniforms.uRes.value.set(this.hw,this.hh),this.pass(this.mAtmo,this.atA),this.mBlur.uniforms.t.value=this.atA.texture,this.mBlur.uniforms.uPx.value.set(1/this.hw,1/this.hh),this.pass(this.mBlur,this.atB);let a=this.mPre.uniforms;a.tS.value=this.main.texture,a.tA.value=this.atB.texture,a.uHalf.value.set(1/this.hw,1/this.hh),a.uPx.value.set(1/this.W,1/this.H),this.pass(this.mPre,this.bl[0]);for(let l=1;l<r.bloom;l++)this.mDown.uniforms.t.value=this.bl[l-1].texture,this.mDown.uniforms.uPx.value.set(1/this.bl[l-1].width,1/this.bl[l-1].height),this.pass(this.mDown,this.bl[l]);for(let l=r.bloom-1;l>0;l--)this.mUp.uniforms.t.value=this.bl[l].texture,this.mUp.uniforms.k.value=.72,this.mUp.uniforms.uPx.value.set(1/this.bl[l].width,1/this.bl[l].height),this.pass(this.mUp,this.bl[l-1]);let c=this.mFinal.uniforms;c.tS.value=this.main.texture,c.tA.value=this.atB.texture,c.tB.value=this.bl[0].texture,c.uHalf.value.set(1/this.hw,1/this.hh),c.uSpd.value=n.speed,c.uFade.value=n.fade,c.uDrops.value=this.lens.d.length?1:0,this.lens.d.length&&(this.lens.render(s),c.tW.value=this.lens.rt.texture),this.pass(this.mFinal,null)}};var Ka=class{constructor(){this.on=!0}start(){var f,A,_;if(this.c){(A=(f=this.c).resume)==null||A.call(f);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.sampleRate,s=this.out=e.createGain(),r=e.createDynamicsCompressor();s.gain.value=0,s.connect(r),r.connect(e.destination);let o=16,a=Math.round(n/50),c=e.createBuffer(1,a*o,n),l=c.getChannelData(0);for(let g=0;g<o;g++){let L=.85+Math.random()*.3;for(let C=0;C<a;C++){let D=C/n,k=Math.exp(-D*210)*Math.sin(2*Math.PI*118*D*(1+.5*Math.exp(-D*90)))*1.1+Math.exp(-D*420)*(Math.random()*2-1)*.55+Math.exp(-((D-.01)**2)*9e4)*-.35+.1*Math.sin(2*Math.PI*25*D);l[g*a+C]+=k*L*.8}}let h=this.eng=e.createBufferSource();h.buffer=c,h.loop=!0;let p=e.createWaveShaper(),u=new Float32Array(257);for(let g=0;g<257;g++)u[g]=Math.tanh((g/128-1)*2.6);p.curve=u,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.Q.value=1.2;let d=e.createBiquadFilter();d.type="peaking",d.frequency.value=240,d.gain.value=7,d.Q.value=1,this.eg=e.createGain(),h.connect(p),p.connect(d),d.connect(this.lp),this.lp.connect(this.eg),this.eg.connect(s),h.start();let v=e.createBuffer(1,n*2,n),M=v.getChannelData(0);for(let g=0;g<M.length;g++)M[g]=Math.random()*2-1;this.nb=v;let x=(g,L,C)=>{let D=e.createBufferSource();D.buffer=v,D.loop=!0;let k=e.createBiquadFilter();k.type=g,k.frequency.value=L,k.Q.value=C;let m=e.createGain();return m.gain.value=0,D.connect(k),k.connect(m),m.connect(s),D.start(),{fl:k,g:m}};this.sq=x("bandpass",1150,7),this.sq2=x("bandpass",760,2.2),this.wind=x("lowpass",500,.4),this.road=x("highpass",3200,.3),(_=e.resume)==null||_.call(e)}set(t,e){this.c&&t.setTargetAtTime(e,this.c.currentTime,.035)}update(t,e,n){if(!this.c)return;this.set(this.out.gain,this.on&&e?.85:0);let s=t.rpm;this.eng.playbackRate.setTargetAtTime(s/6e3*(t.shiftT?.93:1),this.c.currentTime,.02),this.set(this.lp.frequency,420+2600*t.throttle*(s/9e3)+s*.09),this.set(this.eg.gain,.2+.26*t.throttle+.05*s/9e3);let r=t.slide*Math.min(1,t.speed/14);this.set(this.sq.g.gain,r*.16*(1-n*.45)),this.set(this.sq.fl.frequency,900+420*Math.abs(t.beta)+t.speed*9),this.set(this.sq2.g.gain,r*.26);let o=Math.min(1,t.speed/45);this.set(this.wind.g.gain,o*o*.34),this.set(this.wind.fl.frequency,260+1100*o),this.set(this.road.g.gain,n*Math.min(1,t.speed/18)*.045*(t.grounded?1:.1))}hit(t,e=220){if(!this.c||!this.on)return;let n=this.c,s=n.createBufferSource(),r=n.createGain(),o=n.createBiquadFilter();s.buffer=this.nb,o.type="lowpass",o.frequency.value=e,r.gain.setValueAtTime(Math.min(1.4,t),n.currentTime),r.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),s.connect(o),o.connect(r),r.connect(this.out),s.start(0,Math.random()),s.stop(n.currentTime+.4)}chime(t=0){if(!this.c||!this.on)return;let e=this.c;[0,4,7].forEach((n,s)=>{let r=e.createOscillator(),o=e.createGain();r.type="triangle",r.frequency.value=440*2**((n+t)/12),o.gain.setValueAtTime(0,e.currentTime+s*.07),o.gain.linearRampToValueAtTime(.09,e.currentTime+s*.07+.01),o.gain.exponentialRampToValueAtTime(.001,e.currentTime+s*.07+.5),r.connect(o),o.connect(this.out),r.start(e.currentTime+s*.07),r.stop(e.currentTime+s*.07+.55)})}};var $a=class{constructor(t,e){this.on=t;let n=window.OsloApp;if(this.app=n&&n.vibrate?n:null,this.vib="vibrate"in navigator,!this.app&&!this.vib&&e&&/iP(hone|od)|Mac/.test(navigator.platform||navigator.userAgent)){let s=this.lab=document.createElement("label"),r=document.createElement("input");r.type="checkbox",r.setAttribute("switch",""),r.tabIndex=-1,s.style.cssText="position:absolute;left:-99px;top:0;opacity:0;pointer-events:none",s.setAttribute("aria-hidden","true"),s.append(r),document.body.append(s)}this.ok=!!this.app||e&&this.vib||!!this.lab,this.busy=0,this.t=0,this.next=0,this.n=0}raw(t,e){if(!(!this.on||!this.ok)){this.n++;try{this.app?this.app.vibrate(Math.round(t),Math.max(1,Math.min(255,Math.round(e*255)))):this.lab?this.lab.click():navigator.vibrate(Math.max(5,Math.round(t*(.3+.7*e))))}catch{}}}hit(t,e){this.t<this.busy&&e<this.pow||(this.pow=e,this.busy=this.t+t/1e3+.03,this.raw(t,e))}update(t,e){this.t+=t,!(this.t<this.busy||this.t<this.next||e<.06)&&(this.next=this.t+(this.lab?.13:.075),this.raw(48,Math.min(1,e)))}};var ne=i=>document.getElementById(i),un=Yn,fn=(i,t,e)=>Math.min(e,Math.max(t,i)),Ln={get(i,t){try{return JSON.parse(localStorage.getItem("oslodrift."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("oslodrift."+i,JSON.stringify(t))}catch{}}},Xv=()=>new Promise(i=>setTimeout(i,0)),js=async(i,t)=>{ne("bar").style.transform=`scaleX(${i})`,ne("loadtxt").textContent=t,await Xv()},Ja={dusk:{label:"Zmierzch",sun:[-.62,.235,.75],col:[12,6,2.5],zen:[.11,.24,.52],hor:[.52,.46,.53],glow:[1.9,.74,.22],gnd:[.05,.052,.064],rim:[2.3,1.3,.72],lamp:.8,lit:.42,fog:[.0048,15,32e-5,1],exp:1.08,cloud:[.4,.85,1,0],stars:0,wet:.32,head:11},night:{label:"Noc",sun:[-.5,.62,.6],col:[.34,.48,.8],zen:[.006,.012,.03],hor:[.045,.05,.075],glow:[.05,.06,.085],gnd:[.012,.012,.016],rim:[.55,.78,1.3],lamp:1.25,lit:.5,fog:[.0075,12,3e-4,1],exp:1.5,cloud:[.46,.7,2,0],stars:1.6,wet:.4,head:16},dawn:{label:"Mg\u0142a",sun:[.74,.2,.62],col:[9,6,3.9],zen:[.24,.33,.44],hor:[.62,.56,.53],glow:[1.5,.85,.42],gnd:[.08,.076,.072],rim:[1,.85,.7],lamp:.55,lit:.25,fog:[.0125,15,7e-4,1.25],exp:1.2,cloud:[.36,.7,.8,0],stars:0,wet:.3,head:8}},Eo=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,xh=ne("stage"),Gr=!1,vh=i=>Gr?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY];function Ff(){let i=innerWidth,t=innerHeight;if(!i||!t)return null;Gr=Eo&&t>i;let e=Gr?t:i,n=Gr?i:t,s=document.documentElement.classList;return xh.style.cssText=Gr?`width:${e}px;height:${n}px;transform:translateX(${i}px) rotate(90deg)`:"",s.toggle("rot",Gr),s.toggle("port",e<n),s.toggle("low",n<440),s.toggle("touch",Eo),[e,n]}Ff();async function Yv(){var Sn,ue,$t;await js(.05,"Uruchamiam silnik");try{await Promise.race([document.fonts.load('800 40px "Familjen Grotesk"'),new Promise(et=>setTimeout(et,1500))])}catch{}let i=ne("gl"),t;try{t=new va({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{return To("Ta gra potrzebuje WebGL 2. Otw\xF3rz j\u0105 w aktualnej przegl\u0105darce Chrome, Safari lub Firefox.")}let e=t.getContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return To("Ta karta graficzna nie obs\u0142uguje renderowania HDR, kt\xF3rego gra wymaga.");e.getExtension("OES_texture_float_linear"),t.outputColorSpace=mi,t.toneMapping=Wi,t.info.autoReset=!1,i.addEventListener("webglcontextlost",et=>{et.preventDefault(),To("Przegl\u0105darka zwolni\u0142a pami\u0119\u0107 grafiki. Od\u015Bwie\u017C stron\u0119, \u017Ceby jecha\u0107 dalej.")});let n=matchMedia("(pointer:coarse)").matches,s=new Yi,r=new Nn(60,1,.25,5200),o=new Za(t,s);await js(.15,"Licz\u0119 tekstury: asfalt, ceg\u0142a, bruk");let a=Zu(t,n?512:1024);await js(.35,"Stawiam kwarta\u0142y i Operahuset");let c=ef(),l=c.world;un.uCity.value=c.map,un.uCityR.value.copy(c.mapRect);{let{o:et,u:pt}=c.opera;un.uOpera.value.set(et[0],et[1],pt[0],pt[1])}await js(.55,"Gasz\u0119 i zapalam latarnie");let h=sf(a),p=dh(a),u=(et,pt,Et={})=>{let Lt=new Ge(et,pt);return Object.assign(Lt.userData,Et),s.add(Lt),Lt.matrixAutoUpdate=!1,Lt},d=[];for(let et of c.chunks.values())u(et.geo(),h,{static:1}),et.detail&&d.push(u(et.detail.geo(),h,{noRefl:1}));u(c.posts.geo(),h,{}),u(c.surf.geo(),p,{noRefl:1,noShadow:1});{let et=dh(a);et.polygonOffsetFactor=-1,et.polygonOffsetUnits=-2,u(c.marks.geo(),et,{noRefl:1,noShadow:1}).renderOrder=1}u(c.signs.geo(),uf($u()),{noShadow:1});{let et=new ls(new fo(.26,10,6).scale(1,.32,1),ff(),c.bulbs.length),pt=new yn;c.bulbs.forEach((Et,Lt)=>{pt.position.set(Et[0],Et[1],Et[2]),pt.updateMatrix(),et.setMatrixAt(Lt,pt.matrix)}),et.computeBoundingSphere(),et.userData.noShadow=1,s.add(et)}k(),m(),y();{let et=u(new fo(1,32,20),lf(),{noShadow:1});et.frustumCulled=!1,et.renderOrder=-1}await js(.72,"Skr\u0119cam Svartpilena 401");let v=Mo(),M=Mo();M.side=Fn,M.uniforms.uKick.value=.35,v.uniforms.uKick.value=.18;let x=Mo({RIDER:1});x.side=Fn;let f=Mo({RIDER:1,SKIN:1}),A=If(M,x,{mat:f,uB:f.uniforms.uB,depth:Fa({SKIN:1},f.uniforms.uB)});s.add(A.root);let _=Nf(c,v,s,16),g=new Da(l),L=new Ua,C=new Ka,D=T();C.on=Ln.get("sound",!0);function k(){let et=new Ke({position:3,normal:3,uv:2,aR:1}),pt=5,Et=()=>(pt=pt*16807%2147483647)/2147483647;for(let fe=0;fe<74;fe++){let He=Et()*6.283,Ve=Et()*2-1,Ot=Math.cbrt(Et())*.95,Ht=Math.sqrt(1-Ve*Ve),Wt=new Q(Math.cos(He)*Ht,Ve,Math.sin(He)*Ht),Xe=new Q(Wt.x*Ot*1.75,4.7+Wt.y*Ot*2.15,Wt.z*Ot*1.75),xe=.75+Et()*.45,Ue=new Q(Et()-.5,Et()-.5,Et()-.5).normalize(),wn=new Q().crossVectors(Ue,new Q(Et()-.5,Et()+.2,Et()-.5)).normalize(),ai=Wt.clone().multiplyScalar(.85).add(new Q(0,.3,0)).normalize(),ti=(wi,Qs)=>{let Wr=Xe.clone().addScaledVector(Ue,wi*xe).addScaledVector(wn,Qs*xe);return{position:[Wr.x,Wr.y,Wr.z],normal:[ai.x,ai.y,ai.z],uv:[wi*.5+.5,Qs*.5+.5],aR:.35+.65*Ot}},nn=et.v(ti(-1,-1));et.v(ti(1,-1)),et.v(ti(1,1)),et.v(ti(-1,1)),et.quad(nn,nn+1,nn+2,nn+3)}let Lt=vo(),kt={col:[.1,.085,.07],par:[0,.95,0,0]};mn(Lt,0,0,0,3.4,.17,.1,7,kt);for(let fe=0;fe<5;fe++){let He=fe*1.26,Ve=Lt.n;mn(Lt,0,0,0,2.2,.06,.03,5,kt);for(let Ot=Ve;Ot<Lt.n;Ot++){let Ht=Lt.d.position,Wt=Ht[Ot*3+1];Ht[Ot*3]+=Math.cos(He)*Wt*.42,Ht[Ot*3+2]+=Math.sin(He)*Wt*.42,Ht[Ot*3+1]=Wt*.9+2.9}}let Jt=Ku(),Bt=af(Jt),se=cf(Jt),ve=et.geo(),Qt=Lt.geo(),qe=new Map,Se=new yn;c.trees.forEach(fe=>{let He=(fe[0]/170|0)+","+(fe[1]/170|0);qe.has(He)||qe.set(He,[]),qe.get(He).push(fe)});for(let fe of qe.values())for(let[He,Ve]of[[Qt,h],[ve,Bt]]){let Ot=new ls(He,Ve,fe.length);fe.forEach((Ht,Wt)=>{Se.position.set(Ht[0],.1,Ht[1]),Se.rotation.y=Ht[0]*7,Se.scale.set(Ht[2],Ht[2]*(1+.16*Math.sin(Ht[1])),Ht[2]),Se.updateMatrix(),Ot.setMatrixAt(Wt,Se.matrix)}),Ot.computeBoundingSphere(),Ve===Bt&&(Ot.userData.depthMat=se),s.add(Ot)}}function m(){let et=new Ke({position:3,aD:1}),pt=c.coast,Et=[-1,5,14,34,80,400,3800];for(let kt=0;kt<pt.length-1;kt++)for(let Jt=0;Jt<Et.length-1;Jt++){let Bt=(ve,Qt)=>{let[qe,Se]=pt[ve],fe=[Se[0]-qe[0],Se[1]-qe[1]],He=Math.hypot(...fe),Ve=fn((Qt-80)/400,0,1),Ot=fe[0]/He*(1-Ve)+(ve/(pt.length-1)-.5)*1.8*Ve,Ht=fe[1]/He*(1-Ve)+Ve;return{position:[Se[0]+Ot*Qt,uh,Se[1]+Ht*Qt],aD:Math.max(0,Qt)}},se=et.v(Bt(kt,Et[Jt]));et.v(Bt(kt+1,Et[Jt])),et.v(Bt(kt+1,Et[Jt+1])),et.v(Bt(kt,Et[Jt+1])),et.quad(se,se+3,se+2,se+1)}let Lt=u(et.geo(),of(),{noRefl:1,noShadow:1});Lt.renderOrder=2}function y(){let et=new Ke({position:3,normal:3,aCol:3}),pt=432,Et=245,Lt=96,kt=22,Jt=(Ot,Ht)=>Math.sin(Ot*.0021+1.3)*Math.cos(Ht*.0017)+.5*Math.sin(Ot*.0052+Ht*.0041)+.25*Math.sin(Ot*.013-Ht*.011)+.1*Math.sin(Ot*.04+Ht*.037),Bt=[],se=(Ot,Ht)=>{let Wt=Ot/Lt*Math.PI*2,Xe=Ht/kt,xe=1+6*Xe**1.7,Ue=pt+Math.cos(Wt)*575*xe,wn=Et+Math.sin(Wt)*385*xe,ai=Math.sin(Wt),ti=fn((ai-.12)/.3,0,1),nn=fn((xe-1.05)/2.6,0,1),wi=(18+330*nn**1.25)*(.62+.38*Jt(Ue,wn))*fn((xe-1)*9,0,1)-1.5*fn(1.2-xe,0,1),Qs=-30+75*fn(Jt(Ue*1.7+300,wn*1.7)-.25,0,1)*fn(xe-2.2,0,1)+120*fn(xe-4.6,0,1);return[Ue,wi*(1-ti)+Qs*ti,wn]};for(let Ot=0;Ot<=kt;Ot++)for(let Ht=0;Ht<=Lt;Ht++){let Wt=se(Ht,Ot),Xe=se(Ht+.5,Ot),xe=se(Ht,Ot+.5),Ue=new Q(xe[0]-Wt[0],xe[1]-Wt[1],xe[2]-Wt[2]).cross(new Q(Xe[0]-Wt[0],Xe[1]-Wt[1],Xe[2]-Wt[2])).normalize();Ue.y<0&&Ue.negate(),et.v({position:Wt,normal:[Ue.x,Ue.y,Ue.z],aCol:Wt[1]<60?[.07,.08,.045]:[.03,.052,.034]})}for(let Ot=0;Ot<kt;Ot++)for(let Ht=0;Ht<Lt;Ht++){let Wt=Ot*(Lt+1)+Ht;et.quad(Wt,Wt+1,Wt+Lt+2,Wt+Lt+1)}let ve=-760,Qt=-1e3,qe=215,Se=[.55,.56,.57],fe=[];for(let Ot=0;Ot<=14;Ot++){let Ht=Ot/14;fe.push([ve+Ht*170,qe+118*(1-Ht)**1.9+12,Qt+Ht*60])}let He=(Ot,Ht,Wt)=>{let Xe=new Q(Ht[0]-Ot[0],Ht[1]-Ot[1],Ht[2]-Ot[2]).cross(new Q(Wt[0]-Ot[0],Wt[1]-Ot[1],Wt[2]-Ot[2])).normalize(),xe=et.n;for(let Ue of[Ot,Ht,Wt])et.v({position:Ue,normal:[Xe.x,Xe.y,Xe.z],aCol:Se});et.tri(xe,xe+1,xe+2),et.tri(xe,xe+2,xe+1)};for(let Ot=0;Ot<14;Ot++)for(let[Ht,Wt,Xe,xe]of[[0,0,-7,7],[0,-9-5*(1-Ot/14),7,7],[0,-9-5*(1-Ot/14),-7,-7]]){let Ue=fe[Ot],wn=fe[Ot+1],ai=[Ue[0]-Xe*.35,Ue[1]+Ht,Ue[2]+Xe],ti=[Ue[0]-xe*.35,Ue[1]+Wt,Ue[2]+xe],nn=[wn[0]-xe*.35,wn[1]+Wt,wn[2]+xe],wi=[wn[0]-Xe*.35,wn[1]+Ht,wn[2]+Xe];He(ai,ti,nn),He(ai,nn,wi)}for(let Ot of[-1,1])He([ve+6,qe+118,Qt-6*Ot],[ve+22,qe-40,Qt-6*Ot],[ve+6,qe-40,Qt-6*Ot]);let Ve=u(et.geo(),hf(),{noShadow:1,noRefl:1});Ve.material.side=Fn,Ve.frustumCulled=!1}function T(){let pt=new Ir;pt.setAttribute("position",new we([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),pt.setIndex([0,1,2,0,2,3]);let Et=new Zi(new Float32Array(380*4),4),Lt=new Zi(new Float32Array(380*4),4);pt.setAttribute("iP",Et),pt.setAttribute("iQ",Lt),pt.instanceCount=380;let kt=new Ge(pt,pf());kt.frustumCulled=!1,kt.renderOrder=5,Object.assign(kt.userData,{noShadow:1,noRefl:1}),s.add(kt);let Jt=Array.from({length:380},()=>({l:0})),Bt=0,se=520,ve=new En,Qt=new Float32Array(se*12),qe=new Float32Array(se*4),Se=new Float32Array(se*4),fe=[];for(let Ht=0;Ht<se;Ht++)fe.push(Ht*4,Ht*4+1,Ht*4+2,Ht*4,Ht*4+2,Ht*4+3),Se.set([-1,1,1,-1],Ht*4);ve.setIndex(fe),ve.setAttribute("position",new zn(Qt,3)),ve.setAttribute("aA",new zn(qe,1)),ve.setAttribute("aS",new zn(Se,1));let He=new Ge(ve,df());He.frustumCulled=!1,He.renderOrder=1.5,Object.assign(He.userData,{noShadow:1,noRefl:1}),s.add(He);let Ve=0,Ot=null;return{puff(Ht,Wt,Xe,xe,Ue,wn,ai,ti,nn,wi,Qs=0){let Wr=Jt[Bt++%380];Object.assign(Wr,{x:Ht,y:Wt,z:Xe,vx:xe,vy:Ue,vz:wn,s:ai,gr:ti,a:nn,fall:Qs,l:wi,L:wi,rot:Math.random()*6,rv:Math.random()-.5,k:Math.random()})},skid(Ht,Wt,Xe,xe,Ue){if(Ue<.04){Ot=null;return}let wn=.058,ai=Math.cos(xe),ti=-Math.sin(xe),nn=[Ht-ai*wn,Wt+.018,Xe-ti*wn,Ht+ai*wn,Wt+.018,Xe+ti*wn,Ue];if(!Ot){Ot=nn;return}if(Math.hypot(nn[0]-Ot[0],nn[2]-Ot[2])<.22)return;if(Math.hypot(nn[0]-Ot[0],nn[2]-Ot[2])>4){Ot=nn;return}let wi=Ve++%se;Qt.set([Ot[0],Ot[1],Ot[2],Ot[3],Ot[4],Ot[5],nn[3],nn[4],nn[5],nn[0],nn[1],nn[2]],wi*12),qe.set([Ot[6],Ot[6],Ue,Ue],wi*4),Ot=nn,ve.attributes.position.needsUpdate=ve.attributes.aA.needsUpdate=!0},update(Ht){Jt.forEach((Wt,Xe)=>{if(Wt.l>0){Wt.l-=Ht,Wt.vy-=Wt.fall*Ht,Wt.x+=Wt.vx*Ht,Wt.y+=Wt.vy*Ht,Wt.fall&&Wt.y<.02&&(Wt.l=Math.min(Wt.l,.04)),Wt.z+=Wt.vz*Ht;let xe=Math.exp((Wt.fall?-.5:-1.7)*Ht);Wt.vx*=xe,Wt.vy*=xe,Wt.vz*=xe,Wt.s+=Wt.gr*Ht,Wt.rot+=Wt.rv*Ht;let Ue=Math.max(0,Wt.l/Wt.L);Et.setXYZW(Xe,Wt.x,Wt.y,Wt.z,Wt.s),Lt.setXYZW(Xe,Wt.a*Ue*Ue*Math.min(1,(1-Ue)*9+.15),Wt.rot,Wt.k,0)}else Et.setXYZW(Xe,0,-50,0,0),Lt.setXYZW(Xe,0,0,0,0)}),Et.needsUpdate=Lt.needsUpdate=!0}}}let N=Ln.get("time","dusk");Ja[N]||(N="dusk");function P(et){N=et;let pt=Ja[et],Et=(Lt,kt)=>un[Lt].value.setRGB(...kt,mi);un.uSunDir.value.set(...pt.sun).normalize(),Et("uSunCol",pt.col),Et("uZen",pt.zen),Et("uHor",pt.hor),Et("uGlow",pt.glow),Et("uGnd",pt.gnd),Et("uRim",pt.rim),un.uLamp.value=pt.lamp,un.uLit.value=pt.lit,un.uStars.value=pt.stars,un.uWet.value=pt.wet,un.uCloud.value.set(...pt.cloud),un.uHeadC.value.setRGB(1,.93,.82,mi).multiplyScalar(pt.head),o.u.uFog.value.set(...pt.fog),o.mFinal.uniforms.uExp.value=pt.exp,o.dirtyFar=!0,Ln.set("time",et),document.querySelectorAll("#times button").forEach(Lt=>Lt.setAttribute("aria-pressed",Lt.dataset.t===et))}ne("times").innerHTML=Object.entries(Ja).map(([et,pt])=>`<button data-t="${et}">${pt.label}</button>`).join(""),ne("times").onclick=et=>{let pt=et.target.dataset.t;pt&&P(pt)},P(N);let U=Ln.get("tier","auto"),G=U==="auto"?n?1:2:fn(U|0,0,3),z=0,Y=0,R=0,X=ne("quality"),q=["Auto",...Ya.map(et=>et.name[0].toUpperCase()+et.name.slice(1))],$=()=>X.textContent="Jako\u015B\u0107: "+q[U==="auto"?0:U+1].toLowerCase();$(),X.onclick=()=>{U=U==="auto"?0:U>=3?"auto":U+1,U!=="auto"&&(G=U,o.setTier(G)),Ln.set("tier",U),$()};let S=()=>{let et=Ff();if(!et)return;let[pt,Et]=et;o.size(pt,Et),r.aspect=pt/Et,L.aspect=pt/Et,L.fovBase=pt>Et?50:64,r.updateProjectionMatrix()};o.tier=G,S(),addEventListener("resize",S),addEventListener("orientationchange",()=>{setTimeout(S,120),setTimeout(S,450)}),document.addEventListener("fullscreenchange",()=>setTimeout(S,60));let B={steer:0,gas:0,brake:0},E=new Set,F={steer:0,gas:0,brake:0},H=new Map,V=ne("stick"),ut=ne("knob"),nt=ne("pad"),it=44,tt=null,W=0,Z=0,I=et=>{let[pt,Et]=vh(et),Lt=V.offsetWidth/2,kt=V.offsetLeft+Lt,Jt=V.offsetTop+Lt;tt=et.pointerId,W=pt,Z=Et;let Bt=Math.hypot(pt-kt,Et-Jt)>Lt*1.05,se=xh.offsetHeight,ve=Bt?Math.max(Lt+6,pt)-kt:0,Qt=Bt?fn(Et,Lt+6,se-Lt-6)-Jt:0;V.style.transform=`translate(${ve}px,${Qt}px)`,V.classList.add("on"),F.steer=0},ft=et=>{let[pt,Et]=vh(et),Lt=pt-W,kt=Et-Z,Jt=Math.hypot(Lt,kt);Jt>it&&(Lt*=it/Jt,kt*=it/Jt),ut.style.transform=`translate(${Lt}px,${kt}px) rotateY(${Lt*.35}deg) rotateX(${-kt*.35}deg)`;let Bt=fn(Jt>it?(pt-W)/it:Lt/it,-1,1),se=Math.max(0,(Math.abs(Bt)-.07)/.93);F.steer=Math.sign(Bt)*se**1.5},ht=()=>{tt=null,F.steer=0,ut.style.transform=V.style.transform="",V.classList.remove("on")},_t=et=>{let pt=null,Et=1e9;for(let Lt of["gas","brake"]){let kt=ne("b-"+Lt).getBoundingClientRect(),Jt=Math.hypot(et.clientX-kt.left-kt.width/2,et.clientY-kt.top-kt.height/2)-kt.width/2;Jt<Et&&(Et=Jt,pt=Lt)}return Et<60?pt:null},Mt=()=>{let et=new Set(H.values());for(let pt of["gas","brake"])et.has(pt)&&!F[pt]&&sn.hit(10,.3),F[pt]=et.has(pt)?1:0,ne("b-"+pt).classList.toggle("on",et.has(pt))};nt.addEventListener("pointerdown",et=>{if(rt){et.preventDefault();try{nt.setPointerCapture(et.pointerId)}catch{}vh(et)[0]<xh.offsetWidth*.48?tt===null&&I(et):(H.set(et.pointerId,_t(et)),Mt())}}),nt.addEventListener("pointermove",et=>{et.pointerId===tt?ft(et):H.has(et.pointerId)&&(H.set(et.pointerId,_t(et)),Mt())});let Ct=et=>{et.pointerId===tt&&ht(),H.delete(et.pointerId)&&Mt()};nt.addEventListener("pointerup",Ct),nt.addEventListener("pointercancel",Ct),addEventListener("contextmenu",et=>et.preventDefault());for(let et of["touchstart","touchmove"])nt.addEventListener(et,pt=>pt.preventDefault(),{passive:!1});addEventListener("gesturestart",et=>et.preventDefault());let St=()=>{E.clear(),H.clear(),Mt(),ht()};addEventListener("keydown",et=>{let pt=et.key.toLowerCase();[" ","arrowup","arrowdown","arrowleft","arrowright"].includes(pt)&&rt&&et.preventDefault(),et.repeat||((pt==="escape"||pt==="p")&&(rt?Si():vt&&bi()),pt==="r"&&rt&&ge()),E.add(pt)}),addEventListener("keyup",et=>E.delete(et.key.toLowerCase())),addEventListener("blur",St);let w=()=>{var Jt,Bt,se,ve;let et=(...Qt)=>Qt.some(qe=>E.has(qe))?1:0,pt=et("arrowright","d")-et("arrowleft","a")+F.steer,Et=Math.max(et("arrowup","w"),F.gas),Lt=Math.max(et("arrowdown","s"," "),F.brake),kt=navigator.getGamepads?[...navigator.getGamepads()].find(Qt=>Qt&&Qt.connected):null;if(kt){let Qt=kt.axes[0]||0;Math.abs(Qt)>.12&&(pt+=Qt),Et=Math.max(Et,((Jt=kt.buttons[7])==null?void 0:Jt.value)||0,((Bt=kt.buttons[0])==null?void 0:Bt.value)||0),Lt=Math.max(Lt,((se=kt.buttons[6])==null?void 0:se.value)||0,((ve=kt.buttons[1])==null?void 0:ve.value)||0)}B.steer=fn(pt,-1,1),B.gas=Et,B.brake=Lt},b=document.documentElement,j=!window.OsloApp&&!!(b.requestFullscreen||b.webkitRequestFullscreen)&&document.fullscreenEnabled!==!1,st=Ln.get("fs",Eo),dt=()=>ne("fs").textContent="Pe\u0142ny ekran: "+(st?"tak":"nie");ne("fs").hidden=!j,dt();let at=async()=>{var et,pt;if(!(!j||!st)){try{document.fullscreenElement||document.webkitFullscreenElement||await(b.requestFullscreen?b.requestFullscreen({navigationUI:"hide"}):b.webkitRequestFullscreen()),await((pt=(et=screen.orientation)==null?void 0:et.lock)==null?void 0:pt.call(et,"landscape"))}catch{}setTimeout(S,80)}};ne("fs").onclick=async()=>{if(st=!st,Ln.set("fs",st),dt(),st)at();else try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}};let Tt=0,rt=!1,vt=!1,Ft=0,ct=0,wt=0,Pt=0,Xt=null,zt=Ln.get("best",0),ce=Ln.get("total",0),te=new Set(Ln.get("seen",[])),Dt=0,J=1,At=0,xt=0,bt=0,Ut="",Vt=0,jt=0,oe=Ln.get("drifted",!1),ze=()=>{let et=c.node(4,Ne),pt=c.node(5,Ne),Et=Math.atan2(pt[0]-et[0],pt[1]-et[1]),Lt=Math.hypot(pt[0]-et[0],pt[1]-et[1]),kt=-(pt[1]-et[1])/Lt,Jt=(pt[0]-et[0])/Lt;g.reset(et[0]+(pt[0]-et[0])*.3+kt*3.4,et[1]+(pt[1]-et[1])*.3+Jt*3.4,Et),L.reset()};ze();let ge=()=>{if(!Xt)return ze();let et=1e9,pt=null;for(let Et of c.edges)for(let Lt=.25;Lt<.8;Lt+=.25){let kt=Et.A[0]+(Et.B[0]-Et.A[0])*Lt,Jt=Et.A[1]+(Et.B[1]-Et.A[1])*Lt,Bt=Math.hypot(kt-Xt[0],Jt-Xt[1]);Bt<et&&(et=Bt,pt=[kt,Jt,Math.atan2(Et.t[0],Et.t[1])])}Math.cos(pt[2]-Xt[2])<0&&(pt[2]+=Math.PI),g.reset(...pt),L.reset()},tn=(et,pt)=>{ne("t1").textContent=et,ne("t2").textContent=pt||"",ne("toast").classList.add("on"),bt=2.6},Dn=et=>{let pt=Math.round(Dt*J);if(et&&pt>60){ce+=pt,Ln.set("total",ce);let Et=pt>zt;Et&&(zt=pt,Ln.set("best",zt)),ne("dl").textContent=Et?"Nowy rekord driftu":pt>4e3?"Prawdziwy viking":pt>1500?"Pi\u0119knie":"Zaliczone",ne("dp").textContent="+"+pt.toLocaleString("pl-PL"),ne("drift").className="on done",C.chime(Et?5:0),setTimeout(()=>{Dt||(ne("drift").className="")},1500)}else!et&&pt>60?(ne("dl").textContent="Drift stracony",ne("drift").className="on lost",setTimeout(()=>{Dt||(ne("drift").className="")},1200)):ne("drift").className="";Dt=0,J=1,xt=0,ne("tot").textContent=ce.toLocaleString("pl-PL")};ne("tot").textContent=ce.toLocaleString("pl-PL"),ne("snd").textContent="D\u017Awi\u0119k: "+(C.on?"tak":"nie"),ne("snd").onclick=()=>{C.on=!C.on,Ln.set("sound",C.on),ne("snd").textContent="D\u017Awi\u0119k: "+(C.on?"tak":"nie")};let sn=new $a(Ln.get("hap",!0),Eo),jn=ne("hap");jn.hidden=!sn.ok;let Kn=()=>jn.textContent="Wibracje: "+(sn.on?"tak":"nie");Kn(),jn.onclick=()=>{sn.on=!sn.on,Ln.set("hap",sn.on),Kn(),sn.hit(40,.7)};function bi(){at(),vt=rt=!0,document.body.className="play",C.start(),Pt=0,ne("go").textContent="Jed\u017A dalej",ne("best").textContent=""}function Si(){rt=!1,document.body.className="menu started",St(),ne("best").textContent=`Rekord driftu ${zt.toLocaleString("pl-PL")} pkt. Odkryte miejsca: ${te.size} z ${c.places.length}.`}ne("road").onclick=()=>{ge(),bi()},ne("go").onclick=bi,ne("pause").onclick=Si,document.addEventListener("visibilitychange",()=>{document.hidden&&rt&&Si()});let $i=ne("map"),Oe=$i.getContext("2d"),Qn=2,ie=document.createElement("canvas"),Je=c.minX-20,De=-150;ie.width=(c.maxX-Je+20)*Qn,ie.height=860*Qn;{let et=ie.getContext("2d");et.scale(Qn,Qn),et.translate(-Je,-De),et.fillStyle="#4b5661",et.fillRect(Je,De,2e3,1e3),et.fillStyle="#16384a",et.beginPath(),c.coast.forEach((Bt,se)=>et[se?"lineTo":"moveTo"](Bt[1][0],Bt[1][1])),et.lineTo(3e3,2e3),et.lineTo(-1e3,2e3),et.fill();let pt=(Bt,se)=>{et.fillStyle=se,et.beginPath(),Bt.forEach((ve,Qt)=>et[Qt?"lineTo":"moveTo"](ve[0],ve[1])),et.closePath(),et.fill()};for(let Bt of c.cells)pt(c.slabs[c.cells.indexOf(Bt)].pts,Bt.k==="park"||Bt.k==="palace"?"#2f5a3b":"#1d242b");for(let Bt of c.polys)Bt.solid&&pt(Bt.pts,"#2b343d");let{o:Et,u:Lt,v:kt}=c.opera,Jt=(Bt,se)=>[Et[0]+Lt[0]*Bt+kt[0]*se,Et[1]+Lt[1]*Bt+kt[1]*se];pt([Jt(-46,0),Jt(46,0),Jt(46,100),Jt(-46,100)],"#e9e6df"),et.fillStyle="#ffd23c";for(let Bt of c.places)et.beginPath(),et.arc(Bt[1],Bt[2],6,0,7),et.fill()}let Ji=()=>{let et=$i.width,pt=et/260;Oe.setTransform(1,0,0,1,0,0),Oe.fillStyle="#1d242b",Oe.fillRect(0,0,et,et),Oe.translate(et/2,et*.6),Oe.rotate(L.yaw+Math.PI),Oe.scale(pt/Qn,pt/Qn),Oe.drawImage(ie,-(g.x-Je)*Qn,-(g.z-De)*Qn),Oe.setTransform(1,0,0,1,0,0),Oe.fillStyle="#fff";for(let Et of _.cars){let Lt=Et.x-g.x,kt=Et.z-g.z,Jt=L.yaw+Math.PI,Bt=et/2+(Lt*Math.cos(Jt)-kt*Math.sin(Jt))*pt,se=et*.6+(Lt*Math.sin(Jt)+kt*Math.cos(Jt))*pt;Oe.globalAlpha=.7,Oe.fillRect(Bt-2,se-2,4,4)}Oe.globalAlpha=1,Oe.translate(et/2,et*.6),Oe.rotate(-Ys(g.yaw-L.yaw)),Oe.fillStyle="#e4ff1a",Oe.beginPath(),Oe.moveTo(0,-13),Oe.lineTo(9,10),Oe.lineTo(0,5),Oe.lineTo(-9,10),Oe.fill()},en=new Q,Ai=new Q,O=new Q,lt=0,yt=0,mt=0,ot=0,Rt=0,Gt=0,Zt=!0;function Yt(et){if(rt){if(w(),ct>0&&(B.steer=B.gas=B.brake=0),g.step(et,B),l.collide(g.x,g.z,.3,g.y)===null&&g.grounded&&g.y>-.1&&(!Xt||Math.hypot(Xt[0]-g.x,Xt[1]-g.z)>6)&&(Xt=[g.x,g.z,g.yaw]),g.impact>2&&(L.shake=Math.min(1,g.impact/12),C.hit(g.impact/9,260+g.impact*40),g.impact>5&&Dt&&Dn(!1),sn.hit(Math.min(160,30+g.impact*9),fn(g.impact/11,.3,1))),g.landed>2.5&&(L.shake=Math.min(.9,g.landed/12),C.hit(g.landed/12,160),sn.hit(45,fn(g.landed/9,.3,1))),g.y<-.95&&ct<=0&&!c.land(g.x,g.z)){ct=1.25,C.hit(1.2,900),sn.hit(260,1),o.lens.splash(1),o.lens.splash(1),Dt&&Dn(!1),tn("Plusk!","Oslofjord ma dzi\u015B 9 stopni");for(let Ve=0;Ve<46;Ve++){let Ot=Math.random()*6.28,Ht=1+Math.random()*4;D.puff(g.x,uh+.1,g.z,Math.cos(Ot)*Ht+g.vx*.2,3+Math.random()*6,Math.sin(Ot)*Ht+g.vz*.2,.3,1.3,.6,1.2)}}Tt=B.gas>.5&&g.speed<.7?Tt+et:0,Tt>2.2&&ct<=0&&(Tt=0,Ft=1,ge()),ct>0?(ct-=et,g.vx*=Math.exp(-3*et),g.vz*=Math.exp(-3*et),g.y=Math.max(-3.2,g.y),Ft=fn(1.4-ct*1.6,0,1),ct<=0&&ge()):Ft=Math.max(0,Ft-et*2.2),g.cue!==Vt&&(Vt=g.cue,sn.hit(35,.8),L.shake=Math.max(L.shake,.28)),oe||(g.slide>.5&&g.sliding&&(oe=!0,Ln.set("drifted",!0)),jt=Math.abs(B.steer)>.45&&B.gas>.5&&g.speed>9&&!g.sliding?jt+et:Math.min(jt,0),jt>.7&&(jt=-9,tn("Drift",Eo?"Nadal skr\u0119caj, pu\u015B\u0107 A i od razu wci\u015Bnij znowu":"Nadal skr\u0119caj, pu\u015B\u0107 gaz i od razu dodaj")));let Se=Math.abs(g.beta)*57.3,fe=g.donut>.5;(fe||g.slide>.25&&g.speed>6)&&g.grounded?(At=.9,xt+=et,Dt+=fe?Math.abs(g.r)*et*70:Se*g.speed*et*.9,J=1+Math.min(4,Math.floor(xt/1.4)*.5)):Dt&&(At-=et,(At<=0||g.speed<1.5)&&Dn(!0)),Dt>30&&(ne("drift").className="on",ne("dl").textContent=(fe?`K\xF3\u0142ko ${Math.floor(g.spun/6.283)+1}`:`Drift ${Se.toFixed(0)}\xB0`)+(J>1?`  \xD7${J.toLocaleString("pl-PL")}`:""),ne("dp").textContent=Math.round(Dt*J).toLocaleString("pl-PL"));for(let Ve of c.places)Math.hypot(Ve[1]-g.x,Ve[2]-g.z)<Ve[3]&&(te.has(Ve[0])||(te.add(Ve[0]),Ln.set("seen",[...te]),tn(Ve[0],`Odkryte miejsca: ${te.size} z ${c.places.length}`),C.chime(3)))}bt>0&&(bt-=et,bt<=0&&ne("toast").classList.remove("on")),_.update(et,g),A.update(g,et,wt),(rt||!vt)&&L.update(et,g,l),A.root.updateMatrixWorld(!0),A.contact.getWorldPosition(en);let pt=un.uWet.value,Et=g.speed,Lt=g.grounded&&g.y<.08&&rt,kt=Math.sin(g.yaw),Jt=Math.cos(g.yaw),Bt=Lt?fh(en.x,en.z):0,se=Lt?fh(en.x+kt*1.36,en.z+Jt*1.36):0,ve=g.grounded?g.slide:0;for(D.skid(en.x,l.height(en.x,en.z,g.y),en.z,g.yaw,ve>.15?ve*.75:0),yt+=et*(ve*46+(pt*.25+Bt)*fn((g.speed-7)/20,0,1)*24)*(g.grounded&&rt?1:0);yt>1;){yt--;let Se=()=>Math.random()-.5,fe=ve>.15;D.puff(en.x+Se()*.2,en.y+.08,en.z+Se()*.2,g.vx*(fe?.3:.5)+Se()*1.4,.5+Math.random()*(fe?1.1:1.6),g.vz*(fe?.3:.5)+Se()*1.4,fe?.16:.1,fe?1.15:.8,fe?.3*ve+.06:.1,fe?1.25:.6)}let Qt=fn((Et-2.5)/14,0,1),qe=(Se,fe,He,Ve)=>{for(mt+=et*He*Qt*190;mt>1;){mt--;let Ot=Math.random()<.5?-1:1,Ht=Math.random,Wt=(.6+Ht()*1.9)*(.5+Qt),Xe=Ve*(1.2+Ht()*2.4)*Qt,xe=Ht()<.3;D.puff(Se+Jt*Ot*.06,.05,fe-kt*Ot*.06,g.vx*.35+Jt*Ot*Wt-kt*Xe,(1+Ht()*2.6)*(.45+Qt),g.vz*.35-kt*Ot*Wt-Jt*Xe,xe?.13:.014+Ht()*.026,xe?1.5:.03,xe?.34:.8,xe?.5:.5+Ht()*.35,xe?4:9.8)}};if(se>.1&&qe(en.x+kt*1.36,en.z+Jt*1.36,se,0),Bt>.1&&qe(en.x,en.z,Bt,1),rt){if(ot=Math.max(0,ot-et),Bt>.25&&Qt>.08&&ot<=0){O.copy(en).project(r);let He=Rt<.25;o.lens.splash(Bt*Qt*(He?1:.55),fn(O.x*.5+.5,.1,.9)),ot=He?.06:.1+.16*(1-Qt),He&&(C.hit(.25+.5*Qt,1900),sn.hit(55,.45+.5*Qt))}Rt=Bt,g.shiftT&&!Gt&&sn.hit(22,.42),Gt=g.shiftT;let Se=g.foot>.8&&Et<2;Se&&!Zt&&Et>.2&&sn.hit(16,.35),Zt=Se;let fe=Math.abs(g.suspV);fe>.55&&g.grounded&&g.landed<1&&sn.hit(24,fn(fe*.5,.25,.8)),sn.update(et,Math.max(ve>.12?.16+.42*ve*fn(Et/12,.4,1):0,g.donut*.6,g.burn>.3?.5:0,Bt*Qt*.7))}o.lens.update(et,rt?Et:0),D.update(et)}function ee(et){if(un.uTime.value=wt,un.uBrake.value+=((rt&&B.brake?1:0)-un.uBrake.value)*Math.min(1,et*18),vt)r.position.set(...L.pos),r.up.set(0,1,0),r.lookAt(...L.look),r.rotateZ(-L.roll*-1),r.fov=L.fov;else{let Lt=wt*.16+2.2+g.yaw,kt=r.aspect<1,Jt=kt?4.8:4.5;r.position.set(g.x+Math.sin(Lt)*Jt,g.y+1+.25*Math.sin(wt*.3),g.z+Math.cos(Lt)*Jt);let Bt=kt?0:-1.02;r.up.set(0,1,0),r.lookAt(g.x-Math.cos(Lt)*Bt,g.y+(kt?.28:.82),g.z+Math.sin(Lt)*Bt),r.fov=kt?50:42}r.updateProjectionMatrix(),r.updateMatrixWorld(),A.headL.getWorldPosition(un.uHeadP.value),un.uHeadD.value.set(0,-.085,1).transformDirection(A.steerIn.matrixWorld),A.tailL.getWorldPosition(un.uTailP.value),un.uTailC.value.setRGB(1,.05,.03,mi).multiplyScalar(.25+un.uBrake.value*.8);for(let Lt of d){let kt=Lt.geometry.boundingSphere;Lt.visible=kt.center.distanceTo(r.position)<kt.radius+75}let pt=vt?L.yaw:0,Et=vt?24:0;Ai.set(g.x+Math.sin(pt)*Et,g.y+2,g.z+Math.cos(pt)*Et),t.info.reset(),o.render(r,Ai,{speed:vt?fn((g.speed-14)/28,0,1):0,fade:Ft})}function he(et){if(lt+=et,lt<.06)return;lt=0,ne("kmh").textContent=Math.round(g.kmh),ne("gear").textContent=g.speed<.5&&!B.gas?"N":g.gear+1;let pt=fn(g.rpm/10200,0,1);ne("rpm").style.strokeDashoffset=100-pt*100,ne("rpm").style.stroke=pt>.88?"#ff4b2b":"#e4ff1a",Ji();let Et=c.street(g.x,g.z);Et&&Et!==Ut&&(Ut=Et,ne("street").textContent=Et)}function Kt(et){if(requestAnimationFrame(Kt),window.__manual)return;let pt=Pt?(et-Pt)/1e3:1/60;Pt=et;let Et=Math.min(pt,.05);if(wt+=Et,!(vt&&!rt&&(C.update(g,!1,0),document.hidden))&&((rt||!vt)&&Yt(Et),C.update(g,rt,Math.max(un.uWet.value*.3,Rt)),ee(Et),rt&&he(Et),U==="auto"&&pt<1&&(z+=pt,Y++,R-=pt,z>1.6))){let Lt=z/Y*1e3;z=Y=0,R<0&&(Re&&Math.abs(Lt-33.4)<1.6&&Lt>Re*.93?(Me=G+1,o.setTier(++G),R=1e9,Re=0):Lt>25&&G>0?(Re=Lt,o.setTier(--G),R=4,Me=G):Lt<17.6&&G<Math.min(3,Me)&&(o.setTier(++G),R=5))}}let Me=n?2:3,Re=0;R=3,await js(.88,"Kompiluj\u0119 shadery"),Yt(1/60),ee(1/60),await js(1,"Gotowe");let be=(Sn=window.claude)==null?void 0:Sn.hot;(ue=be==null?void 0:be.snapshot)==null||ue.call(be,()=>({x:g.x,z:g.z,yaw:g.yaw,started:vt})),($t=be==null?void 0:be.ready)==null||$t.call(be,et=>{et&&et.started&&(g.reset(et.x,et.z,et.yaw),L.reset(),vt=!0,Si(),ne("go").textContent="Jed\u017A dalej")}),document.body.className="menu",requestAnimationFrame(Kt),window.__back=()=>rt?(Si(),!0):!1,window.__game={hap:sn,bike:A,phys:g,chase:L,inp:B,keys:E,C:c,G:un,pipe:o,cam:r,traffic:_,renderer:t,TIMES:Ja,setTime:P,play:bi,step(et,pt=1/60){for(let Et=0;Et<et;Et++)wt+=pt,Yt(pt)},draw:()=>{ee(1/60),he(1)},setTier:et=>{G=et,U=et,o.setTier(et)},get tier(){return G},setCam:(et,pt,Et=45)=>{r.position.set(...et),r.up.set(0,1,0),r.lookAt(...pt),r.fov=Et,r.updateProjectionMatrix(),r.updateMatrixWorld(),Ai.set(...pt),t.info.reset(),o.render(r,Ai,{speed:0,fade:0})},info:()=>({calls:t.info.render.calls,tris:t.info.render.triangles})}}function To(i){document.body.className="load",ne("loadtxt").textContent=i,ne("bar").parentElement.style.display="none"}addEventListener("error",i=>{document.body.className==="load"&&To("Gra nie wystartowa\u0142a: "+i.message)});Yv().catch(i=>{console.error(i),To("Gra nie wystartowa\u0142a: "+i.message)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
