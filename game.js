(()=>{var Pf=0,uh=1,If=2;var mu=1,Lf=2,Ji=3,ps=0,Dn=1,wn=2,ds=0,hr=1,Ko=2,fh=3,dh=4,Bl=5,Ps=100,Df=101,Uf=102,Nf=103,Ff=104,zf=200,Hl=201,kf=202,Of=203,bc=204,Jr=205,Bf=206,Hf=207,Vf=208,Gf=209,Wf=210,qf=211,Xf=212,Yf=213,Zf=214,Sc=0,wc=1,Ec=2,pr=3,Tc=4,Ac=5,Rc=6,Cc=7,gu=0,Kf=1,Jf=2,Ni=0,$f=1,jf=2,Qf=3,td=4,ed=5,nd=6,id=7;var vu=300,mr=301,gr=302,Pc=303,Ic=304,ya=306,ms=1e3,ji=1001,Lc=1002,jn=1003,sd=1004;var xo=1005;var cn=1006,Ga=1007;var Jn=1008;var _i=1009,xu=1010,yu=1011,$r=1012,Vl=1013,Fi=1014,Ui=1015,wi=1016,Gl=1017,Wl=1018,vr=1020,_u=35902,Mu=1021,bu=1022,$n=1023,Su=1024,wu=1025,ur=1026,xr=1027,oo=1028,ql=1029,Eu=1030,Xl=1031;var Yl=1033,Wo=33776,qo=33777,Xo=33778,Yo=33779,Dc=35840,Uc=35841,Nc=35842,Fc=35843,zc=36196,kc=37492,Oc=37496,Bc=37808,Hc=37809,Vc=37810,Gc=37811,Wc=37812,qc=37813,Xc=37814,Yc=37815,Zc=37816,Kc=37817,Jc=37818,$c=37819,jc=37820,Qc=37821,Zo=36492,tl=36494,el=36495,Tu=36283,nl=36284,il=36285,sl=36286;var Jo=2300,rl=2301,Wa=2302,ph=2400,mh=2401,gh=2402;var rd=3200,od=3201;var ad=0,cd=1,Di="",Vn="srgb",ei="srgb-linear",_a="linear",He="srgb";var Ys=7680;var vh=519,ld=512,hd=513,ud=514,Ma=515,fd=516,dd=517,pd=518,md=519,xh=35044,Au=35048;var Mi="300 es",Qi=2e3,$o=2001,gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qa=Math.PI/180,ol=180/Math.PI;function Er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function bn(i,t,e){return Math.max(t,Math.min(e,i))}function gd(i,t){return(i%t+t)%t}function Xa(i,t,e){return(1-e)*i+e*t}function kr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],d=n[5],g=n[8],M=s[0],x=s[3],f=s[6],A=s[1],_=s[4],v=s[7],L=s[2],I=s[5],N=s[8];return r[0]=o*M+a*A+c*L,r[3]=o*x+a*_+c*I,r[6]=o*f+a*v+c*N,r[1]=l*M+h*A+p*L,r[4]=l*x+h*_+p*I,r[7]=l*f+h*v+p*N,r[2]=u*M+d*A+g*L,r[5]=u*x+d*_+g*I,r[8]=u*f+d*v+g*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*p+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=p*M,t[1]=(s*l-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new ve;function Ru(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=jo("canvas");return i.style.display="block",i}var yh={};function qr(i){i in yh||(yh[i]=!0,console.warn(i))}function xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _d(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ce={enabled:!0,workingColorSpace:ei,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===He&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===He&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?_a:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _h=[.64,.33,.3,.6,.15,.06],Mh=[.2126,.7152,.0722],bh=[.3127,.329],Sh=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce.define({[ei]:{primaries:_h,whitePoint:bh,transfer:_a,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:Mh,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:_h,whitePoint:bh,transfer:He,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:Mh,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}});var Zs,al=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zs===void 0&&(Zs=jo("canvas")),Zs.width=t.width,Zs.height=t.height;let n=Zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Md=0,Qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Za(s[o].image)):r.push(Za(s[o]))}else r=Za(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,Gn=class i extends gs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ji,s=ji,r=cn,o=Jn,a=$n,c=_i,l=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Er(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=vu;Gn.DEFAULT_ANISOTROPY=1;var Fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],g=c[9],M=c[2],x=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-M)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+M)<.1&&Math.abs(g+x)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(d+1)/2,L=(f+1)/2,I=(h+u)/4,N=(p+M)/4,O=(g+x)/4;return _>v&&_>L?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=I/n,r=N/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=I/s,r=O/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=N/r,s=O/r),this.set(n,s,r,e),this}let A=Math.sqrt((x-g)*(x-g)+(p-M)*(p-M)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(x-g)/A,this.y=(p-M)/A,this.z=(u-h)/A,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends gs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],M=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=M;return}if(p!==M||c!==u||l!==d||h!==g){let x=1-a,f=c*u+l*d+h*g+p*M,A=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let L=Math.sqrt(_),I=Math.atan2(L,f*A);x=Math.sin(x*I)/L,a=Math.sin(a*I)/L}let v=a*A;if(c=c*x+u*v,l=l*x+d*v,h=h*x+g*v,p=p*x+M*v,x===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=L,l*=L,h*=L,p*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*p+c*d-l*u,t[e+1]=c*g+h*u+l*p-a*d,t[e+2]=l*g+h*d+a*u-c*p,t[e+3]=h*g-a*p-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*d*g,this._y=l*d*p-u*h*g,this._z=l*h*g+u*d*p,this._w=l*h*p-u*d*g;break;case"YXZ":this._x=u*h*p+l*d*g,this._y=l*d*p-u*h*g,this._z=l*h*g-u*d*p,this._w=l*h*p+u*d*g;break;case"ZXY":this._x=u*h*p-l*d*g,this._y=l*d*p+u*h*g,this._z=l*h*g+u*d*p,this._w=l*h*p-u*d*g;break;case"ZYX":this._x=u*h*p-l*d*g,this._y=l*d*p+u*h*g,this._z=l*h*g-u*d*p,this._w=l*h*p+u*d*g;break;case"YZX":this._x=u*h*p+l*d*g,this._y=l*d*p+u*h*g,this._z=l*h*g-u*d*p,this._w=l*h*p-u*d*g;break;case"XZY":this._x=u*h*p-l*d*g,this._y=l*d*p-u*h*g,this._z=l*h*g+u*d*p,this._w=l*h*p+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),p=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*p+this._w*u,this._x=n*p+this._x*u,this._y=s*p+this._y*u,this._z=r*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new Q,Eh=new _n,es=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),_o.subVectors(this.max,Or),Ks.subVectors(t.a,Or),Js.subVectors(t.b,Or),$s.subVectors(t.c,Or),as.subVectors(Js,Ks),cs.subVectors($s,Js),Ss.subVectors(Ks,$s);let e=[0,-as.z,as.y,0,-cs.z,cs.y,0,-Ss.z,Ss.y,as.z,0,-as.x,cs.z,0,-cs.x,Ss.z,0,-Ss.x,-as.y,as.x,0,-cs.y,cs.x,0,-Ss.y,Ss.x,0];return!Ja(e,Ks,Js,$s,_o)||(e=[1,0,0,0,1,0,0,0,1],!Ja(e,Ks,Js,$s,_o))?!1:(Mo.crossVectors(as,cs),e=[Mo.x,Mo.y,Mo.z],Ja(e,Ks,Js,$s,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],mi=new Q,yo=new es,Ks=new Q,Js=new Q,$s=new Q,as=new Q,cs=new Q,Ss=new Q,Or=new Q,_o=new Q,Mo=new Q,ws=new Q;function Ja(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),l=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sd=new es,Br=new Q,$a=new Q,Ds=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add($a)),this.expandByPoint(Br.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new Q,ja=new Q,bo=new Q,ls=new Q,Qa=new Q,So=new Q,tc=new Q,hl=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ja.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(ja);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=ls.dot(this.direction),c=-ls.dot(bo),l=ls.lengthSq(),h=Math.abs(1-o*o),p,u,d,g;if(h>0)if(p=o*c-a,u=o*a-c,g=r*h,p>=0)if(u>=-g)if(u<=g){let M=1/h;p*=M,u*=M,d=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u<=-g?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l):u<=g?(p=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ja).addScaledVector(bo,u),d}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){Qa.subVectors(e,t),So.subVectors(n,t),tc.crossVectors(Qa,So);let o=this.direction.dot(tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,t);let c=a*this.direction.dot(So.crossVectors(ls,So));if(c<0)return null;let l=a*this.direction.dot(Qa.cross(ls));if(l<0||c+l>o)return null;let h=-a*ls.dot(tc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,o,a,c,l,h,p,u,d,g,M,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,d,g,M,x)}set(t,e,n,s,r,o,a,c,l,h,p,u,d,g,M,x){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=g,f[11]=M,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*p,g=a*h,M=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=d+g*l,e[5]=u-M*l,e[9]=-a*c,e[2]=M-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*p,g=l*h,M=l*p;e[0]=u+M*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=M+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*p,g=l*h,M=l*p;e[0]=u-M*a,e[4]=-o*p,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*p,g=a*h,M=a*p;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+M,e[1]=c*p,e[5]=M*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,M=a*l;e[0]=c*h,e[4]=M-u*p,e[8]=g*p+d,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*p+g,e[10]=u-M*p}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,M=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+M,e[5]=o*h,e[9]=d*p-g,e[2]=g*p-d,e[6]=a*h,e[10]=M*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Ed)}lookAt(t,e,n){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),hs.crossVectors(n,Zn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),hs.crossVectors(n,Zn)),hs.normalize(),wo.crossVectors(Zn,hs),s[0]=hs.x,s[4]=wo.x,s[8]=Zn.x,s[1]=hs.y,s[5]=wo.y,s[9]=Zn.y,s[2]=hs.z,s[6]=wo.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],d=n[13],g=n[2],M=n[6],x=n[10],f=n[14],A=n[3],_=n[7],v=n[11],L=n[15],I=s[0],N=s[4],O=s[8],m=s[12],y=s[1],T=s[5],z=s[9],P=s[13],D=s[2],W=s[6],U=s[10],Z=s[14],R=s[3],X=s[7],q=s[11],J=s[15];return r[0]=o*I+a*y+c*D+l*R,r[4]=o*N+a*T+c*W+l*X,r[8]=o*O+a*z+c*U+l*q,r[12]=o*m+a*P+c*Z+l*J,r[1]=h*I+p*y+u*D+d*R,r[5]=h*N+p*T+u*W+d*X,r[9]=h*O+p*z+u*U+d*q,r[13]=h*m+p*P+u*Z+d*J,r[2]=g*I+M*y+x*D+f*R,r[6]=g*N+M*T+x*W+f*X,r[10]=g*O+M*z+x*U+f*q,r[14]=g*m+M*P+x*Z+f*J,r[3]=A*I+_*y+v*D+L*R,r[7]=A*N+_*T+v*W+L*X,r[11]=A*O+_*z+v*U+L*q,r[15]=A*m+_*P+v*Z+L*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],d=t[14],g=t[3],M=t[7],x=t[11],f=t[15];return g*(+r*c*p-s*l*p-r*a*u+n*l*u+s*a*d-n*c*d)+M*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+x*(+e*l*p-e*a*d-r*o*p+n*o*d+r*a*h-n*l*h)+f*(-s*a*h-e*c*p+e*a*u+s*o*p-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],d=t[11],g=t[12],M=t[13],x=t[14],f=t[15],A=p*x*l-M*u*l+M*c*d-a*x*d-p*c*f+a*u*f,_=g*u*l-h*x*l-g*c*d+o*x*d+h*c*f-o*u*f,v=h*M*l-g*p*l+g*a*d-o*M*d-h*a*f+o*p*f,L=g*p*c-h*M*c-g*a*u+o*M*u+h*a*x-o*p*x,I=e*A+n*_+s*v+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=A*N,t[1]=(M*u*r-p*x*r-M*s*d+n*x*d+p*s*f-n*u*f)*N,t[2]=(a*x*r-M*c*r+M*s*l-n*x*l-a*s*f+n*c*f)*N,t[3]=(p*c*r-a*u*r-p*s*l+n*u*l+a*s*d-n*c*d)*N,t[4]=_*N,t[5]=(h*x*r-g*u*r+g*s*d-e*x*d-h*s*f+e*u*f)*N,t[6]=(g*c*r-o*x*r-g*s*l+e*x*l+o*s*f-e*c*f)*N,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*N,t[8]=v*N,t[9]=(g*p*r-h*M*r-g*n*d+e*M*d+h*n*f-e*p*f)*N,t[10]=(o*M*r-g*a*r+g*n*l-e*M*l-o*n*f+e*a*f)*N,t[11]=(h*a*r-o*p*r-h*n*l+e*p*l+o*n*d-e*a*d)*N,t[12]=L*N,t[13]=(h*M*s-g*p*s+g*n*u-e*M*u-h*n*x+e*p*x)*N,t[14]=(g*a*s-o*M*s-g*n*c+e*M*c+o*n*x-e*a*x)*N,t[15]=(o*p*s-h*a*s+h*n*c-e*p*c-o*n*u+e*a*u)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,d=r*h,g=r*p,M=o*h,x=o*p,f=a*p,A=c*l,_=c*h,v=c*p,L=n.x,I=n.y,N=n.z;return s[0]=(1-(M+f))*L,s[1]=(d+v)*L,s[2]=(g-_)*L,s[3]=0,s[4]=(d-v)*I,s[5]=(1-(u+f))*I,s[6]=(x+A)*I,s[7]=0,s[8]=(g+_)*N,s[9]=(x-A)*N,s[10]=(1-(u+M))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gi.copy(this);let l=1/r,h=1/o,p=1/a;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=p,gi.elements[9]*=p,gi.elements[10]*=p,e.setFromRotationMatrix(gi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(a===Qi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===$o)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qi){let c=this.elements,l=1/(e-t),h=1/(n-s),p=1/(o-r),u=(e+t)*l,d=(n+s)*h,g,M;if(a===Qi)g=(o+r)*p,M=-2*p;else if(a===$o)g=r*p,M=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=M,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new Q,gi=new ue,wd=new Q(0,0,0),Ed=new Q(1,1,1),hs=new Q,wo=new Q,Zn=new Q,Th=new ue,Ah=new _n,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(bn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Td=0,Rh=new Q,Qs=new _n,Yi=new ue,Eo=new Q,Hr=new Q,Ad=new Q,Rd=new _n,Ch=new Q(1,0,0),Ph=new Q(0,1,0),Ih=new Q(0,0,1),Lh={type:"added"},Cd={type:"removed"},tr={type:"childadded",child:null},ec={type:"childremoved",child:null},hn=class i extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new Qn,n=new _n,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new ve}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Hr,Eo,this.up):Yi.lookAt(Eo,Hr,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Yi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};hn.DEFAULT_UP=new Q(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new Q,Zi=new Q,nc=new Q,Ki=new Q,er=new Q,nr=new Q,Dh=new Q,ic=new Q,sc=new Q,rc=new Q,oc=new Fe,ac=new Fe,cc=new Fe,Is=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),Zi.subVectors(n,e),nc.subVectors(t,e);let o=vi.dot(vi),a=vi.dot(Zi),c=vi.dot(nc),l=Zi.dot(Zi),h=Zi.dot(nc),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),Zi.subVectors(t,e),vi.cross(Zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),vi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),nr.subVectors(r,n),ic.subVectors(t,n);let c=er.dot(ic),l=nr.dot(ic);if(c<=0&&l<=0)return e.copy(n);sc.subVectors(t,s);let h=er.dot(sc),p=nr.dot(sc);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(er,o);rc.subVectors(t,r);let d=er.dot(rc),g=nr.dot(rc);if(g>=0&&d<=g)return e.copy(r);let M=d*l-c*g;if(M<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(nr,a);let x=h*g-d*p;if(x<=0&&p-h>=0&&d-g>=0)return Dh.subVectors(r,s),a=(p-h)/(p-h+(d-g)),e.copy(s).addScaledVector(Dh,a);let f=1/(x+M+u);return o=M*f,a=u*f,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},To={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=gd(t,1),e=bn(e,0,1),n=bn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lc(o,r,t+1/3),this.g=lc(o,r,t),this.b=lc(o,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){let n=Cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return Ce.fromWorkingColorSpace(Ln.copy(this),t),Math.round(bn(Ln.r*255,0,255))*65536+Math.round(bn(Ln.g*255,0,255))*256+Math.round(bn(Ln.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Vn){Ce.fromWorkingColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(To);let n=Xa(us.h,To.h,e),s=Xa(us.s,To.s,e),r=Xa(us.l,To.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new he;he.NAMES=Cu;var Pd=0,yr=class extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Er(),this.name="",this.blending=hr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Jr,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Jr&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},na=class extends yr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$i=Id();function Id(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Ld(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=bn(i,-65504,65504),$i.floatView[0]=i;let t=$i.uint32View[0],e=t>>23&511;return $i.baseTable[e]+((t&8388607)>>$i.shiftTable[e])}function Dd(i){let t=i>>10;return $i.uint32View[0]=$i.mantissaTable[$i.offsetTable[t]+(i&1023)]+$i.exponentTable[t],$i.floatView[0]}var Pu={toHalfFloat:Ld,fromHalfFloat:Dd},an=new Q,Ao=new Ft,En=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xh&&(t.usage=this.usage),t}};var ia=class extends En{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends En{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends En{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ud=0,ui=new ue,hc=new hn,ir=new Q,Kn=new es,Vr=new es,yn=new Q,pn=class i extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ru(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Kn.min,Vr.min),Kn.expandByPoint(yn),yn.addVectors(Kn.max,Vr.max),Kn.expandByPoint(yn)):(Kn.expandByPoint(Vr.min),Kn.expandByPoint(Vr.max))}Kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)yn.fromBufferAttribute(a,l),c&&(ir.fromBufferAttribute(t,l),yn.add(ir)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let O=0;O<n.count;O++)a[O]=new Q,c[O]=new Q;let l=new Q,h=new Q,p=new Q,u=new Ft,d=new Ft,g=new Ft,M=new Q,x=new Q;function f(O,m,y){l.fromBufferAttribute(n,O),h.fromBufferAttribute(n,m),p.fromBufferAttribute(n,y),u.fromBufferAttribute(r,O),d.fromBufferAttribute(r,m),g.fromBufferAttribute(r,y),h.sub(l),p.sub(l),d.sub(u),g.sub(u);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(p,-d.y).multiplyScalar(T),x.copy(p).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[O].add(M),a[m].add(M),a[y].add(M),c[O].add(x),c[m].add(x),c[y].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,m=A.length;O<m;++O){let y=A[O],T=y.start,z=y.count;for(let P=T,D=T+z;P<D;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new Q,v=new Q,L=new Q,I=new Q;function N(O){L.fromBufferAttribute(s,O),I.copy(L);let m=a[O];_.copy(m),_.sub(L.multiplyScalar(L.dot(m))).normalize(),v.crossVectors(I,m);let T=v.dot(c[O])<0?-1:1;o.setXYZW(O,_.x,_.y,_.z,T)}for(let O=0,m=A.length;O<m;++O){let y=A[O],T=y.start,z=y.count;for(let P=T,D=T+z;P<D;P+=3)N(t.getX(P+0)),N(t.getX(P+1)),N(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,c=new Q,l=new Q,h=new Q,p=new Q;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),M=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*h;for(let f=0;f<h;f++)u[g++]=l[d++]}return new En(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new ue,Es=new hl,Ro=new Ds,Nh=new Q,Co=new Q,Po=new Q,Io=new Q,uc=new Q,Lo=new Q,Fh=new Q,Do=new Q,Oe=class extends hn{constructor(t=new pn,e=new na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(uc.fromBufferAttribute(p,t),o?Lo.addScaledVector(uc,h):Lo.addScaledVector(uc.sub(e),h))}e.add(Lo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Ro.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Ro,Nh)===null||Es.origin.distanceToSquared(Nh)>(t.far-t.near)**2))&&(Uh.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){let x=u[g],f=o[x.materialIndex],A=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let v=A,L=_;v<L;v+=3){let I=a.getX(v),N=a.getX(v+1),O=a.getX(v+2);s=Uo(this,f,t,n,l,h,p,I,N,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let x=g,f=M;x<f;x+=3){let A=a.getX(x),_=a.getX(x+1),v=a.getX(x+2);s=Uo(this,o,t,n,l,h,p,A,_,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){let x=u[g],f=o[x.materialIndex],A=Math.max(x.start,d.start),_=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let v=A,L=_;v<L;v+=3){let I=v,N=v+1,O=v+2;s=Uo(this,f,t,n,l,h,p,I,N,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let x=g,f=M;x<f;x+=3){let A=x,_=x+1,v=x+2;s=Uo(this,o,t,n,l,h,p,A,_,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Nd(i,t,e,n,s,r,o,a){let c;if(t.side===Dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ps,a),c===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Do);return l<e.near||l>e.far?null:{distance:l,point:Do.clone(),object:i}}function Uo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Co),i.getVertexPosition(c,Po),i.getVertexPosition(l,Io);let h=Nd(i,t,e,n,Co,Po,Io,Fh);if(h){let p=new Q;Is.getBarycoord(Fh,Co,Po,Io,p),s&&(h.uv=Is.getInterpolatedAttribute(s,a,c,l,p,new Ft)),r&&(h.uv1=Is.getInterpolatedAttribute(r,a,c,l,p,new Ft)),o&&(h.normal=Is.getInterpolatedAttribute(o,a,c,l,p,new Q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new Q,materialIndex:0};Is.getNormal(Co,Po,Io,u.normal),h.face=u,h.barycoord=p}return h}var ti=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(p,2));function g(M,x,f,A,_,v,L,I,N,O,m){let y=v/N,T=L/O,z=v/2,P=L/2,D=I/2,W=N+1,U=O+1,Z=0,R=0,X=new Q;for(let q=0;q<U;q++){let J=q*T-P;for(let w=0;w<W;w++){let G=w*y-z;X[M]=G*A,X[x]=J*_,X[f]=D,l.push(X.x,X.y,X.z),X[M]=0,X[x]=0,X[f]=I>0?1:-1,h.push(X.x,X.y,X.z),p.push(w/N),p.push(1-q/O),Z+=1}}for(let q=0;q<O;q++)for(let J=0;J<N;J++){let w=u+J+W*q,G=u+J+W*(q+1),S=u+(J+1)+W*(q+1),F=u+(J+1)+W*q;c.push(w,G,F),c.push(G,S,F),R+=6}a.addGroup(d,R,m),d+=R,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function Fd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var zd={clone:_r,merge:kn},kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends yr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=Fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},zi=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new Q,zh=new Ft,kh=new Ft,Sn=class extends zi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,zh,kh),e.subVectors(kh,zh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sr=-90,rr=1,ul=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new Sn(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new Sn(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new Sn(sr,rr,t,e);a.layers=this.layers,this.add(a);let c=new Sn(sr,rr,t,e);c.layers=this.layers,this.add(c);let l=new Sn(sr,rr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ra=class extends Gn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:mr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fl=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:ds});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===Jn&&(e.minFilter=cn),new ul(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},fc=new Q,Bd=new Q,Hd=new ve,xi=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fc.subVectors(n,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(fc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hd.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new Ds,No=new Q,oa=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],p=s[6],u=s[7],d=s[8],g=s[9],M=s[10],x=s[11],f=s[12],A=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,x-d,v-f).normalize(),n[1].setComponents(c+r,u+l,x+d,v+f).normalize(),n[2].setComponents(c+o,u+h,x+g,v+A).normalize(),n[3].setComponents(c-o,u-h,x-g,v-A).normalize(),n[4].setComponents(c-a,u-p,x-M,v-_).normalize(),e===Qi)n[5].setComponents(c+a,u+p,x+M,v+_).normalize();else if(e===$o)n[5].setComponents(a,p,M,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<p.length;d++){let g=p[u],M=p[d];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,g=p.length;d<g;d++){let M=p[d];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bi=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,d=[],g=[],M=[],x=[];for(let f=0;f<h;f++){let A=f*u-o;for(let _=0;_<l;_++){let v=_*p-r;g.push(v,-A,0),M.push(0,0,1),x.push(_/a),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<a;A++){let _=A+l*f,v=A+l*(f+1),L=A+1+l*(f+1),I=A+1+l*f;d.push(_,v,I),d.push(v,L,I)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(M,3)),this.setAttribute("uv",new Se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,Hp=`struct PhysicalMaterial {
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
}`,Vp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,f0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,K0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,om=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,hm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,fm=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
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
}`,gm=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,ym=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Gd,alphahash_pars_fragment:Wd,alphamap_fragment:qd,alphamap_pars_fragment:Xd,alphatest_fragment:Yd,alphatest_pars_fragment:Zd,aomap_fragment:Kd,aomap_pars_fragment:Jd,batching_pars_vertex:$d,batching_vertex:jd,begin_vertex:Qd,beginnormal_vertex:tp,bsdfs:ep,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:op,clipping_planes_vertex:ap,color_fragment:cp,color_pars_fragment:lp,color_pars_vertex:hp,color_vertex:up,common:fp,cube_uv_reflection_fragment:dp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:vp,emissivemap_pars_fragment:xp,colorspace_fragment:yp,colorspace_pars_fragment:_p,envmap_fragment:Mp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Sp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Np,envmap_vertex:Ep,fog_vertex:Tp,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Up,lights_toon_fragment:Fp,lights_toon_pars_fragment:zp,lights_phong_fragment:kp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Vp,lights_fragment_maps:Gp,lights_fragment_end:Wp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Zp,map_fragment:Kp,map_pars_fragment:Jp,map_particle_fragment:$p,map_particle_pars_fragment:jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:t0,morphinstance_vertex:e0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:s0,morphtarget_vertex:r0,normal_fragment_begin:o0,normal_fragment_maps:a0,normal_pars_fragment:c0,normal_pars_vertex:l0,normal_vertex:h0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:f0,clearcoat_normal_fragment_maps:d0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:v0,premultiplied_alpha_fragment:x0,project_vertex:y0,dithering_fragment:_0,dithering_pars_fragment:M0,roughnessmap_fragment:b0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:E0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:R0,skinning_pars_vertex:C0,skinning_vertex:P0,skinnormal_vertex:I0,specularmap_fragment:L0,specularmap_pars_fragment:D0,tonemapping_fragment:U0,tonemapping_pars_fragment:N0,transmission_fragment:F0,transmission_pars_fragment:z0,uv_pars_fragment:k0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:H0,background_vert:V0,background_frag:G0,backgroundCube_vert:W0,backgroundCube_frag:q0,cube_vert:X0,cube_frag:Y0,depth_vert:Z0,depth_frag:K0,distanceRGBA_vert:J0,distanceRGBA_frag:$0,equirect_vert:j0,equirect_frag:Q0,linedashed_vert:tm,linedashed_frag:em,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:om,meshmatcap_frag:am,meshnormal_vert:cm,meshnormal_frag:lm,meshphong_vert:hm,meshphong_frag:um,meshphysical_vert:fm,meshphysical_frag:dm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:vm,shadow_vert:xm,shadow_frag:ym,sprite_vert:_m,sprite_frag:Mm},Yt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Li={basic:{uniforms:kn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:kn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new he(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:kn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:kn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:kn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new he(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:kn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:kn([Yt.points,Yt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:kn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:kn([Yt.common,Yt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:kn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:kn([Yt.sprite,Yt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:kn([Yt.common,Yt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:kn([Yt.lights,Yt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Li.physical={uniforms:kn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Fo={r:0,b:0,g:0},As=new Qn,bm=new ue;function Sm(i,t,e,n,s,r,o){let a=new he(0),c=r===!0?0:1,l,h,p=null,u=0,d=null;function g(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?e:t).get(_)),_}function M(A){let _=!1,v=g(A);v===null?f(a,c):v&&v.isColor&&(f(v,1),_=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===ya)?(h===void 0&&(h=new Oe(new ti(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:_r(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(_.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(As)),h.material.toneMapped=Ce.getTransfer(v.colorSpace)!==He,(p!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,p=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Oe(new bi(2,2),new mn({name:"BackgroundMaterial",uniforms:_r(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(v.colorSpace)!==He,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(p!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function f(A,_){A.getRGB(Fo,Iu(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(A,_=1){a.set(A),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,f(a,c)},render:M,addToRenderList:x}}function wm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,T,z,P,D){let W=!1,U=p(P,z,T);r!==U&&(r=U,l(r.object)),W=d(y,P,z,D),W&&g(y,P,z,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(y,T,z,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function p(y,T,z){let P=z.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let W=D[T.id];W===void 0&&(W={},D[T.id]=W);let U=W[P];return U===void 0&&(U=u(c()),W[P]=U),U}function u(y){let T=[],z=[],P=[];for(let D=0;D<e;D++)T[D]=0,z[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:z,attributeDivisors:P,object:y,attributes:{},index:null}}function d(y,T,z,P){let D=r.attributes,W=T.attributes,U=0,Z=z.getAttributes();for(let R in Z)if(Z[R].location>=0){let q=D[R],J=W[R];if(J===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function g(y,T,z,P){let D={},W=T.attributes,U=0,Z=z.getAttributes();for(let R in Z)if(Z[R].location>=0){let q=W[R];q===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),D[R]=J,U++}r.attributes=D,r.attributesNum=U,r.index=P}function M(){let y=r.newAttributes;for(let T=0,z=y.length;T<z;T++)y[T]=0}function x(y){f(y,0)}function f(y,T){let z=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;z[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),D[y]!==T&&(i.vertexAttribDivisor(y,T),D[y]=T)}function A(){let y=r.newAttributes,T=r.enabledAttributes;for(let z=0,P=T.length;z<P;z++)T[z]!==y[z]&&(i.disableVertexAttribArray(z),T[z]=0)}function _(y,T,z,P,D,W,U){U===!0?i.vertexAttribIPointer(y,T,z,D,W):i.vertexAttribPointer(y,T,z,P,D,W)}function v(y,T,z,P){M();let D=P.attributes,W=z.getAttributes(),U=T.defaultAttributeValues;for(let Z in W){let R=W[Z];if(R.location>=0){let X=D[Z];if(X===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){let q=X.normalized,J=X.itemSize,w=t.get(X);if(w===void 0)continue;let G=w.buffer,S=w.type,F=w.bytesPerElement,V=S===i.INT||S===i.UNSIGNED_INT||X.gpuType===Vl;if(X.isInterleavedBufferAttribute){let Y=X.data,ot=Y.stride,nt=X.offset;if(Y.isInstancedInterleavedBuffer){for(let it=0;it<R.locationSize;it++)f(R.location+it,Y.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let it=0;it<R.locationSize;it++)x(R.location+it);i.bindBuffer(i.ARRAY_BUFFER,G);for(let it=0;it<R.locationSize;it++)_(R.location+it,J/R.locationSize,S,q,ot*F,(nt+J/R.locationSize*it)*F,V)}else{if(X.isInstancedBufferAttribute){for(let Y=0;Y<R.locationSize;Y++)f(R.location+Y,X.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Y=0;Y<R.locationSize;Y++)x(R.location+Y);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Y=0;Y<R.locationSize;Y++)_(R.location+Y,J/R.locationSize,S,q,J*F,J/R.locationSize*Y*F,V)}}else if(U!==void 0){let q=U[Z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(R.location,q);break;case 3:i.vertexAttrib3fv(R.location,q);break;case 4:i.vertexAttrib4fv(R.location,q);break;default:i.vertexAttrib1fv(R.location,q)}}}}A()}function L(){O();for(let y in n){let T=n[y];for(let z in T){let P=T[z];for(let D in P)h(P[D].object),delete P[D];delete T[z]}delete n[y]}}function I(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let z in T){let P=T[z];for(let D in P)h(P[D].object),delete P[D];delete T[z]}delete n[y.id]}function N(y){for(let T in n){let z=n[T];if(z[y.id]===void 0)continue;let P=z[y.id];for(let D in P)h(P[D].object),delete P[D];delete z[y.id]}}function O(){m(),o=!0,r!==s&&(r=s,l(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:m,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:N,initAttributes:M,enableAttribute:x,disableUnusedAttributes:A}}function Em(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,p){p!==0&&(i.drawArraysInstanced(n,l,h,p),e.update(h,n,p))}function a(l,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let d=0;for(let g=0;g<p;g++)d+=h[g];e.update(d,n,1)}function c(l,h,p,u){if(p===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,p);let g=0;for(let M=0;M<p;M++)g+=h[M]*u[M];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==$n&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let O=N===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==_i&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Ui&&!O)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:A,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:L,maxSamples:I}}function Am(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xi,a=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){let g=p.clippingPlanes,M=p.clipIntersection,x=p.clipShadows,f=i.get(p);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{let A=r?0:n,_=A*4,v=f.clippingState||null;c.value=v,v=h(g,u,_,d);for(let L=0;L!==_;++L)v[L]=e[L];f.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,d,g){let M=p!==null?p.length:0,x=null;if(M!==0){if(x=c.value,g!==!0||x===null){let f=d+M*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(x===null||x.length<f)&&(x=new Float32Array(f));for(let _=0,v=d;_!==M;++_,v+=4)o.copy(p[_]).applyMatrix4(A,a),o.normal.toArray(x,v),x[v+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}function Rm(i){let t=new WeakMap;function e(o,a){return a===Pc?o.mapping=mr:a===Ic&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pc||a===Ic)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new fl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jr=class extends zi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cr=4,Oh=[.125,.215,.35,.446,.526,.582],Ls=20,dc=new jr,Bh=new he,pc=null,mc=0,gc=0,vc=!1,Cs=(1+Math.sqrt(5))/2,or=1/Cs,Hh=[new Q(-Cs,or,0),new Q(Cs,or,0),new Q(-or,0,Cs),new Q(or,0,Cs),new Q(0,Cs,-or),new Q(0,Cs,or),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],aa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=vc,t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:wi,format:$n,colorSpace:ei,depthBuffer:!1},s=Vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cm(r)),this._blurMaterial=Pm(r,t,e)}return s}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,dc)}_sceneToCubeUV(t,e,n,s){let a=new Sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(Bh),h.toneMapping=Ni,h.autoClear=!1;let d=new na({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),g=new Oe(new ti,d),M=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,M=!0):(d.color.copy(Bh),M=!0);for(let f=0;f<6;f++){let A=f%3;A===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):A===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;zo(s,A*_,f>2?_:0,_,_),h.setRenderTarget(s),M&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=p,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===mr||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;zo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,dc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hh[(s-r-1)%Hh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new Oe(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),M=r/g,x=isFinite(r)?1+Math.floor(h*M):Ls;x>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ls}`);let f=[],A=0;for(let N=0;N<Ls;++N){let O=N/M,m=Math.exp(-O*O/2);f.push(m),N===0?A+=m:N<x&&(A+=2*m)}for(let N=0;N<f.length;N++)f[N]=f[N]/A;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let v=this._sizeLods[s],L=3*v*(s>_-cr?s-_+cr:0),I=4*(this._cubeSize-v);zo(e,L,I,3*v,2*v),c.setRenderTarget(e),c.render(p,dc)}};function Cm(i){let t=[],e=[],n=[],s=i,r=i-cr+1+Oh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-cr?c=Oh[o-i+cr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,p=1+l,u=[h,h,p,h,p,p,h,h,p,p,h,p],d=6,g=6,M=3,x=2,f=1,A=new Float32Array(M*g*d),_=new Float32Array(x*g*d),v=new Float32Array(f*g*d);for(let I=0;I<d;I++){let N=I%3*2/3-1,O=I>2?0:-1,m=[N,O,0,N+2/3,O,0,N+2/3,O+1,0,N,O,0,N+2/3,O+1,0,N,O+1,0];A.set(m,M*g*I),_.set(u,x*g*I);let y=[I,I,I,I,I,I];v.set(y,f*g*I)}let L=new pn;L.setAttribute("position",new En(A,M)),L.setAttribute("uv",new En(_,x)),L.setAttribute("faceIndex",new En(v,f)),t.push(L),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vh(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pm(i,t,e){let n=new Float32Array(Ls),s=new Q(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Gh(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Wh(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}function Im(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Pc||c===Ic,h=c===mr||c===gr;if(l||h){let p=t.get(a),u=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new aa(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new aa(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Lm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Dm(i,t,e,n){let s={},r=new WeakMap;function o(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let M=u.morphAttributes[g];for(let x=0,f=M.length;x<f;x++)t.remove(M[x])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(p,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(p){let u=p.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=p.morphAttributes;for(let g in d){let M=d[g];for(let x=0,f=M.length;x<f;x++)t.update(M[x],i.ARRAY_BUFFER)}}function l(p){let u=[],d=p.index,g=p.attributes.position,M=0;if(d!==null){let A=d.array;M=d.version;for(let _=0,v=A.length;_<v;_+=3){let L=A[_+0],I=A[_+1],N=A[_+2];u.push(L,I,I,N,N,L)}}else if(g!==void 0){let A=g.array;M=g.version;for(let _=0,v=A.length/3-1;_<v;_+=3){let L=_+0,I=_+1,N=_+2;u.push(L,I,I,N,N,L)}}else return;let x=new(Ru(u)?sa:ia)(u,1);x.version=M;let f=r.get(p);f&&t.remove(f),r.set(p,x)}function h(p){let u=r.get(p);if(u){let d=p.index;d!==null&&u.version<d.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:h}}function Um(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let x=0;for(let f=0;f<g;f++)x+=d[f];e.update(x,n,1)}function p(u,d,g,M){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<u.length;f++)l(u[f]/o,d[f],M[f]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,M,0,g);let f=0;for(let A=0;A<g;A++)f+=d[A]*M[A];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Nm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fm(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let m=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",m)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),M===!0&&(_=3);let v=a.attributes.position.count*_,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let I=new Float32Array(v*L*4*p),N=new ta(I,v,L,p);N.type=Ui,N.needsUpdate=!0;let O=_*4;for(let y=0;y<p;y++){let T=x[y],z=f[y],P=A[y],D=v*L*4*y;for(let W=0;W<T.count;W++){let U=W*O;d===!0&&(s.fromBufferAttribute(T,W),I[D+U+0]=s.x,I[D+U+1]=s.y,I[D+U+2]=s.z,I[D+U+3]=0),g===!0&&(s.fromBufferAttribute(z,W),I[D+U+4]=s.x,I[D+U+5]=s.y,I[D+U+6]=s.z,I[D+U+7]=0),M===!0&&(s.fromBufferAttribute(P,W),I[D+U+8]=s.x,I[D+U+9]=s.y,I[D+U+10]=s.z,I[D+U+11]=P.itemSize===4?s.w:1)}}u={count:p,texture:N,size:new Ft(v,L)},n.set(a,u),a.addEventListener("dispose",m)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function zm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,p=t.get(c,h);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return p}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Us=class extends Gn{constructor(t,e,n,s,r,o,a,c,l,h=ur){if(h!==ur&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ur&&(n=Fi),n===void 0&&h===xr&&(n=vr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:jn,this.minFilter=c!==void 0?c:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Du=new Gn,qh=new Us(1,1),Uu=new ta,Nu=new ll,Fu=new ra,Xh=[],Yh=[],Zh=new Float32Array(16),Kh=new Float32Array(9),Jh=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xh[s];if(r===void 0&&(r=new Float32Array(s),Xh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ba(i,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function Vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),vn(e,n)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),vn(e,n)}}function Wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),vn(e,n)}}function qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function Km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qh.compareFunction=Ma,r=qh):r=Du,e.setTexture2D(t||r,s)}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nu,s)}function e1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fu,s)}function n1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uu,s)}function i1(i){switch(i){case 5126:return km;case 35664:return Om;case 35665:return Bm;case 35666:return Hm;case 35674:return Vm;case 35675:return Gm;case 35676:return Wm;case 5124:case 35670:return qm;case 35667:case 35671:return Xm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Km;case 36294:return Jm;case 36295:return $m;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}function s1(i,t){i.uniform1fv(this.addr,t)}function r1(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function o1(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function a1(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function c1(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l1(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h1(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u1(i,t){i.uniform1iv(this.addr,t)}function f1(i,t){i.uniform2iv(this.addr,t)}function d1(i,t){i.uniform3iv(this.addr,t)}function p1(i,t){i.uniform4iv(this.addr,t)}function m1(i,t){i.uniform1uiv(this.addr,t)}function g1(i,t){i.uniform2uiv(this.addr,t)}function v1(i,t){i.uniform3uiv(this.addr,t)}function x1(i,t){i.uniform4uiv(this.addr,t)}function y1(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Du,r[o])}function _1(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nu,r[o])}function M1(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Fu,r[o])}function b1(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Uu,r[o])}function S1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return c1;case 35675:return l1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return v1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return b1}}var dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i1(e.type)}},pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S1(e.type)}},ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function $h(i,t){i.seq.push(t),i.map[t.id]=t}function w1(i,t,e){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),o=xc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){$h(e,l===void 0?new dl(a,i,t):new pl(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new ml(a),$h(e,p)),e=p}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);w1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function jh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var E1=37297,T1=0;function A1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qh=new ve;function R1(i){Ce._getMatrix(Qh,Ce.workingColorSpace,i);let t=`mat3( ${Qh.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case _a:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+A1(i.getShaderSource(t),o)}else return s}function C1(i,t){let e=R1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function P1(i,t){let e;switch(t){case $f:e="Linear";break;case jf:e="Reinhard";break;case Qf:e="Cineon";break;case td:e="ACESFilmic";break;case nd:e="AgX";break;case id:e="Neutral";break;case ed:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ko=new Q;function I1(){Ce.getLuminanceCoefficients(ko);let i=ko.x.toFixed(4),t=ko.y.toFixed(4),e=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function D1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xr(i){return i!==""}function eu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(N1,z1)}var F1=new Map;function z1(i,t){let e=ye[t];if(e===void 0){let n=F1.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}var k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(i){return i.replace(k1,O1)}function O1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function B1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function H1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===gr&&(t="ENVMAP_MODE_REFRACTION"),t}function G1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gu:t="ENVMAP_BLENDING_MULTIPLY";break;case Kf:t="ENVMAP_BLENDING_MIX";break;case Jf:t="ENVMAP_BLENDING_ADD";break}return t}function W1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function q1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=B1(e),l=H1(e),h=V1(e),p=G1(e),u=W1(e),d=L1(e),g=D1(r),M=s.createProgram(),x,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),f.length>0&&(f+=`
`)):(x=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),f=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ye.tonemapping_pars_fragment:"",e.toneMapping!==Ni?P1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,C1("linearToOutputTexel",e.outputColorSpace),I1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=gl(o),o=eu(o,e),o=nu(o,e),a=gl(a),a=eu(a,e),a=nu(a,e),o=iu(o),a=iu(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Mi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=A+x+o,v=A+f+a,L=jh(s,s.VERTEX_SHADER,_),I=jh(s,s.FRAGMENT_SHADER,v);s.attachShader(M,L),s.attachShader(M,I),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function N(T){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(M).trim(),P=s.getShaderInfoLog(L).trim(),D=s.getShaderInfoLog(I).trim(),W=!0,U=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,L,I);else{let Z=tu(s,L,"vertex"),R=tu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+Z+`
`+R)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(P===""||D==="")&&(U=!1);U&&(T.diagnostics={runnable:W,programLog:z,vertexShader:{log:P,prefix:x},fragmentShader:{log:D,prefix:f}})}s.deleteShader(L),s.deleteShader(I),O=new dr(s,M),m=U1(s,M)}let O;this.getUniforms=function(){return O===void 0&&N(this),O};let m;this.getAttributes=function(){return m===void 0&&N(this),m};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,E1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=I,this}var X1=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xl(t),e.set(t,n)),n}},xl=class{constructor(t){this.id=X1++,this.code=t,this.usedTimes=0}};function Y1(i,t,e,n,s,r,o){let a=new ea,c=new vl,l=new Set,h=[],p=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,y,T,z,P){let D=z.fog,W=P.geometry,U=m.isMeshStandardMaterial?z.environment:null,Z=(m.isMeshStandardMaterial?e:t).get(m.envMap||U),R=Z&&Z.mapping===ya?Z.image.height:null,X=g[m.type];m.precision!==null&&(d=s.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,J=q!==void 0?q.length:0,w=0;W.morphAttributes.position!==void 0&&(w=1),W.morphAttributes.normal!==void 0&&(w=2),W.morphAttributes.color!==void 0&&(w=3);let G,S,F,V;if(X){let de=Li[X];G=de.vertexShader,S=de.fragmentShader}else G=m.vertexShader,S=m.fragmentShader,c.update(m),F=c.getVertexShaderID(m),V=c.getFragmentShaderID(m);let Y=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),nt=P.isInstancedMesh===!0,it=P.isBatchedMesh===!0,tt=!!m.map,B=!!m.matcap,H=!!Z,C=!!m.aoMap,ft=!!m.lightMap,ht=!!m.bumpMap,Mt=!!m.normalMap,St=!!m.displacementMap,Nt=!!m.emissiveMap,wt=!!m.metalnessMap,E=!!m.roughnessMap,b=m.anisotropy>0,et=m.clearcoat>0,st=m.dispersion>0,mt=m.iridescence>0,at=m.sheen>0,Tt=m.transmission>0,dt=b&&!!m.anisotropyMap,yt=et&&!!m.clearcoatMap,Pt=et&&!!m.clearcoatNormalMap,lt=et&&!!m.clearcoatRoughnessMap,Et=mt&&!!m.iridescenceMap,Ct=mt&&!!m.iridescenceThicknessMap,Kt=at&&!!m.sheenColorMap,Bt=at&&!!m.sheenRoughnessMap,jt=!!m.specularMap,te=!!m.specularColorMap,Vt=!!m.specularIntensityMap,$=Tt&&!!m.transmissionMap,Rt=Tt&&!!m.thicknessMap,pt=!!m.gradientMap,bt=!!m.alphaMap,kt=m.alphaTest>0,Wt=!!m.alphaHash,ne=!!m.extensions,le=Ni;m.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(le=i.toneMapping);let ie={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:S,defines:m.defines,customVertexShaderID:F,customFragmentShaderID:V,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:it,batchingColor:it&&P._colorsTexture!==null,instancing:nt,instancingColor:nt&&P.instanceColor!==null,instancingMorph:nt&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ei,alphaToCoverage:!!m.alphaToCoverage,map:tt,matcap:B,envMap:H,envMapMode:H&&Z.mapping,envMapCubeUVHeight:R,aoMap:C,lightMap:ft,bumpMap:ht,normalMap:Mt,displacementMap:u&&St,emissiveMap:Nt,normalMapObjectSpace:Mt&&m.normalMapType===cd,normalMapTangentSpace:Mt&&m.normalMapType===ad,metalnessMap:wt,roughnessMap:E,anisotropy:b,anisotropyMap:dt,clearcoat:et,clearcoatMap:yt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:lt,dispersion:st,iridescence:mt,iridescenceMap:Et,iridescenceThicknessMap:Ct,sheen:at,sheenColorMap:Kt,sheenRoughnessMap:Bt,specularMap:jt,specularColorMap:te,specularIntensityMap:Vt,transmission:Tt,transmissionMap:$,thicknessMap:Rt,gradientMap:pt,opaque:m.transparent===!1&&m.blending===hr&&m.alphaToCoverage===!1,alphaMap:bt,alphaTest:kt,alphaHash:Wt,combine:m.combine,mapUv:tt&&M(m.map.channel),aoMapUv:C&&M(m.aoMap.channel),lightMapUv:ft&&M(m.lightMap.channel),bumpMapUv:ht&&M(m.bumpMap.channel),normalMapUv:Mt&&M(m.normalMap.channel),displacementMapUv:St&&M(m.displacementMap.channel),emissiveMapUv:Nt&&M(m.emissiveMap.channel),metalnessMapUv:wt&&M(m.metalnessMap.channel),roughnessMapUv:E&&M(m.roughnessMap.channel),anisotropyMapUv:dt&&M(m.anisotropyMap.channel),clearcoatMapUv:yt&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&M(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&M(m.sheenRoughnessMap.channel),specularMapUv:jt&&M(m.specularMap.channel),specularColorMapUv:te&&M(m.specularColorMap.channel),specularIntensityMapUv:Vt&&M(m.specularIntensityMap.channel),transmissionMapUv:$&&M(m.transmissionMap.channel),thicknessMapUv:Rt&&M(m.thicknessMap.channel),alphaMapUv:bt&&M(m.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Mt||b),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!W.attributes.uv&&(tt||bt),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:ot,skinning:P.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:w,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:tt&&m.map.isVideoTexture===!0&&Ce.getTransfer(m.map.colorSpace)===He,decodeVideoTextureEmissive:Nt&&m.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(m.emissiveMap.colorSpace)===He,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===wn,flipSided:m.side===Dn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ne&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&m.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function f(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)y.push(T),y.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(A(y,m),_(y,m),y.push(i.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function A(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapCubeUVHeight),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.morphAttributeCount),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function _(m,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),m.push(a.mask)}function v(m){let y=g[m.type],T;if(y){let z=Li[y];T=zd.clone(z.uniforms)}else T=m.uniforms;return T}function L(m,y){let T;for(let z=0,P=h.length;z<P;z++){let D=h[z];if(D.cacheKey===y){T=D,++T.usedTimes;break}}return T===void 0&&(T=new q1(i,y,m,r),h.push(T)),T}function I(m){if(--m.usedTimes===0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),m.destroy()}}function N(m){c.remove(m)}function O(){c.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:v,acquireProgram:L,releaseProgram:I,releaseShaderCache:N,programs:h,dispose:O}}function Z1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function K1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,u,d,g,M,x){let f=i[t];return f===void 0?(f={id:p.id,object:p,geometry:u,material:d,groupOrder:g,renderOrder:p.renderOrder,z:M,group:x},i[t]=f):(f.id=p.id,f.object=p,f.geometry=u,f.material=d,f.groupOrder=g,f.renderOrder=p.renderOrder,f.z=M,f.group=x),t++,f}function a(p,u,d,g,M,x){let f=o(p,u,d,g,M,x);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(p,u,d,g,M,x){let f=o(p,u,d,g,M,x);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(p,u){e.length>1&&e.sort(p||K1),n.length>1&&n.sort(u||ru),s.length>1&&s.sort(u||ru)}function h(){for(let p=t,u=i.length;p<u;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function J1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ou,i.set(n,[o])):s>=r.length?(o=new ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new he};break;case"SpotLight":e={position:new Q,direction:new Q,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function j1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Q1=0;function tg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function eg(i){let t=new $1,e=j1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Q);let s=new Q,r=new ue,o=new ue;function a(l){let h=0,p=0,u=0;for(let m=0;m<9;m++)n.probe[m].set(0,0,0);let d=0,g=0,M=0,x=0,f=0,A=0,_=0,v=0,L=0,I=0,N=0;l.sort(tg);for(let m=0,y=l.length;m<y;m++){let T=l[m],z=T.color,P=T.intensity,D=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=z.r*P,p+=z.g*P,u+=z.b*P;else if(T.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(T.sh.coefficients[U],P);N++}else if(T.isDirectionalLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Z=T.shadow,R=e.get(T);R.shadowIntensity=Z.intensity,R.shadowBias=Z.bias,R.shadowNormalBias=Z.normalBias,R.shadowRadius=Z.radius,R.shadowMapSize=Z.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=T.shadow.matrix,A++}n.directional[d]=U,d++}else if(T.isSpotLight){let U=t.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(z).multiplyScalar(P),U.distance=D,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,n.spot[M]=U;let Z=T.shadow;if(T.map&&(n.spotLightMap[L]=T.map,L++,Z.updateMatrices(T),T.castShadow&&I++),n.spotLightMatrix[M]=Z.matrix,T.castShadow){let R=e.get(T);R.shadowIntensity=Z.intensity,R.shadowBias=Z.bias,R.shadowNormalBias=Z.normalBias,R.shadowRadius=Z.radius,R.shadowMapSize=Z.mapSize,n.spotShadow[M]=R,n.spotShadowMap[M]=W,v++}M++}else if(T.isRectAreaLight){let U=t.get(T);U.color.copy(z).multiplyScalar(P),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=U,x++}else if(T.isPointLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){let Z=T.shadow,R=e.get(T);R.shadowIntensity=Z.intensity,R.shadowBias=Z.bias,R.shadowNormalBias=Z.normalBias,R.shadowRadius=Z.radius,R.shadowMapSize=Z.mapSize,R.shadowCameraNear=Z.camera.near,R.shadowCameraFar=Z.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=U,g++}else if(T.isHemisphereLight){let U=t.get(T);U.skyColor.copy(T.color).multiplyScalar(P),U.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[f]=U,f++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let O=n.hash;(O.directionalLength!==d||O.pointLength!==g||O.spotLength!==M||O.rectAreaLength!==x||O.hemiLength!==f||O.numDirectionalShadows!==A||O.numPointShadows!==_||O.numSpotShadows!==v||O.numSpotMaps!==L||O.numLightProbes!==N)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=x,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=N,O.directionalLength=d,O.pointLength=g,O.spotLength=M,O.rectAreaLength=x,O.hemiLength=f,O.numDirectionalShadows=A,O.numPointShadows=_,O.numSpotShadows=v,O.numSpotMaps=L,O.numLightProbes=N,n.version=Q1++)}function c(l,h){let p=0,u=0,d=0,g=0,M=0,x=h.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){let _=l[f];if(_.isDirectionalLight){let v=n.directional[p];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),p++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let v=n.hemi[M];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(x),M++}}}return{setup:a,setupView:c,state:n}}function au(i){let t=new eg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ng(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new au(i),t.set(s,[a])):r>=o.length?(a=new au(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yl=class extends yr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends yr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sg=`uniform sampler2D shadow_pass;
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
}`;function rg(i,t,e){let n=new oa,s=new Ft,r=new Ft,o=new Fe,a=new yl({depthPacking:od}),c=new _l,l={},h=e.maxTextureSize,p={[ps]:Dn,[Dn]:ps,[wn]:wn},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:ig,fragmentShader:sg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Oe(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let f=this.type;this.render=function(I,N,O){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;let m=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ds),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=f!==Ji&&this.type===Ji,D=f===Ji&&this.type!==Ji;for(let W=0,U=I.length;W<U;W++){let Z=I[W],R=Z.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let X=R.getFrameExtents();if(s.multiply(X),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,R.mapSize.y=r.y)),R.map===null||P===!0||D===!0){let J=this.type!==Ji?{minFilter:jn,magFilter:jn}:{};R.map!==null&&R.map.dispose(),R.map=new ln(s.x,s.y,J),R.map.texture.name=Z.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let q=R.getViewportCount();for(let J=0;J<q;J++){let w=R.getViewport(J);o.set(r.x*w.x,r.y*w.y,r.x*w.z,r.y*w.w),z.viewport(o),R.updateMatrices(Z,J),n=R.getFrustum(),v(N,O,R.camera,Z,this.type)}R.isPointLightShadow!==!0&&this.type===Ji&&A(R,O),R.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(m,y,T)};function A(I,N){let O=t.update(M);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ln(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(N,null,O,u,M,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(N,null,O,d,M,null)}function _(I,N,O,m){let y=null,T=O.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(T!==void 0)y=T;else if(y=O.isPointLight===!0?c:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let z=y.uuid,P=N.uuid,D=l[z];D===void 0&&(D={},l[z]=D);let W=D[P];W===void 0&&(W=y.clone(),D[P]=W,N.addEventListener("dispose",L)),y=W}if(y.visible=N.visible,y.wireframe=N.wireframe,m===Ji?y.side=N.shadowSide!==null?N.shadowSide:N.side:y.side=N.shadowSide!==null?N.shadowSide:p[N.side],y.alphaMap=N.alphaMap,y.alphaTest=N.alphaTest,y.map=N.map,y.clipShadows=N.clipShadows,y.clippingPlanes=N.clippingPlanes,y.clipIntersection=N.clipIntersection,y.displacementMap=N.displacementMap,y.displacementScale=N.displacementScale,y.displacementBias=N.displacementBias,y.wireframeLinewidth=N.wireframeLinewidth,y.linewidth=N.linewidth,O.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=i.properties.get(y);z.light=O}return y}function v(I,N,O,m,y){if(I.visible===!1)return;if(I.layers.test(N.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===Ji)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,I.matrixWorld);let P=t.update(I),D=I.material;if(Array.isArray(D)){let W=P.groups;for(let U=0,Z=W.length;U<Z;U++){let R=W[U],X=D[R.materialIndex];if(X&&X.visible){let q=_(I,X,m,y);I.onBeforeShadow(i,I,N,O,P,q,R),i.renderBufferDirect(O,null,P,q,I,R),I.onAfterShadow(i,I,N,O,P,q,R)}}}else if(D.visible){let W=_(I,D,m,y);I.onBeforeShadow(i,I,N,O,P,W,null),i.renderBufferDirect(O,null,P,W,I,null),I.onAfterShadow(i,I,N,O,P,W,null)}}let z=I.children;for(let P=0,D=z.length;P<D;P++)v(z[P],N,O,m,y)}function L(I){I.target.removeEventListener("dispose",L);for(let O in l){let m=l[O],y=I.target.uuid;y in m&&(m[y].dispose(),delete m[y])}}}var og={[Sc]:wc,[Ec]:Rc,[Tc]:Cc,[pr]:Ac,[wc]:Sc,[Rc]:Ec,[Cc]:Tc,[Ac]:pr};function ag(i,t){function e(){let $=!1,Rt=new Fe,pt=null,bt=new Fe(0,0,0,0);return{setMask:function(kt){pt!==kt&&!$&&(i.colorMask(kt,kt,kt,kt),pt=kt)},setLocked:function(kt){$=kt},setClear:function(kt,Wt,ne,le,ie){ie===!0&&(kt*=le,Wt*=le,ne*=le),Rt.set(kt,Wt,ne,le),bt.equals(Rt)===!1&&(i.clearColor(kt,Wt,ne,le),bt.copy(Rt))},reset:function(){$=!1,pt=null,bt.set(-1,0,0,0)}}}function n(){let $=!1,Rt=!1,pt=null,bt=null,kt=null;return{setReversed:function(Wt){if(Rt!==Wt){let ne=t.get("EXT_clip_control");Rt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let le=kt;kt=null,this.setClear(le)}Rt=Wt},getReversed:function(){return Rt},setTest:function(Wt){Wt?Y(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Wt){pt!==Wt&&!$&&(i.depthMask(Wt),pt=Wt)},setFunc:function(Wt){if(Rt&&(Wt=og[Wt]),bt!==Wt){switch(Wt){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Wt}},setLocked:function(Wt){$=Wt},setClear:function(Wt){kt!==Wt&&(Rt&&(Wt=1-Wt),i.clearDepth(Wt),kt=Wt)},reset:function(){$=!1,pt=null,bt=null,kt=null,Rt=!1}}}function s(){let $=!1,Rt=null,pt=null,bt=null,kt=null,Wt=null,ne=null,le=null,ie=null;return{setTest:function(de){$||(de?Y(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(de){Rt!==de&&!$&&(i.stencilMask(de),Rt=de)},setFunc:function(de,We,xn){(pt!==de||bt!==We||kt!==xn)&&(i.stencilFunc(de,We,xn),pt=de,bt=We,kt=xn)},setOp:function(de,We,xn){(Wt!==de||ne!==We||le!==xn)&&(i.stencilOp(de,We,xn),Wt=de,ne=We,le=xn)},setLocked:function(de){$=de},setClear:function(de){ie!==de&&(i.clearStencil(de),ie=de)},reset:function(){$=!1,Rt=null,pt=null,bt=null,kt=null,Wt=null,ne=null,le=null,ie=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},p={},u=new WeakMap,d=[],g=null,M=!1,x=null,f=null,A=null,_=null,v=null,L=null,I=null,N=new he(0,0,0),O=0,m=!1,y=null,T=null,z=null,P=null,D=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Z=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(R)[1]),U=Z>=1):R.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),U=Z>=2);let X=null,q={},J=i.getParameter(i.SCISSOR_BOX),w=i.getParameter(i.VIEWPORT),G=new Fe().fromArray(J),S=new Fe().fromArray(w);function F($,Rt,pt,bt){let kt=new Uint8Array(4),Wt=i.createTexture();i.bindTexture($,Wt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<pt;ne++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(Rt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Wt}let V={};V[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(pr),ht(!1),Mt(uh),Y(i.CULL_FACE),C(ds);function Y($){h[$]!==!0&&(i.enable($),h[$]=!0)}function ot($){h[$]!==!1&&(i.disable($),h[$]=!1)}function nt($,Rt){return p[$]!==Rt?(i.bindFramebuffer($,Rt),p[$]=Rt,$===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Rt),$===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function it($,Rt){let pt=d,bt=!1;if($){pt=u.get(Rt),pt===void 0&&(pt=[],u.set(Rt,pt));let kt=$.textures;if(pt.length!==kt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,ne=kt.length;Wt<ne;Wt++)pt[Wt]=i.COLOR_ATTACHMENT0+Wt;pt.length=kt.length,bt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(pt)}function tt($){return g!==$?(i.useProgram($),g=$,!0):!1}let B={[Ps]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};B[Nf]=i.MIN,B[Ff]=i.MAX;let H={[zf]:i.ZERO,[Hl]:i.ONE,[kf]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[Wf]:i.SRC_ALPHA_SATURATE,[Vf]:i.DST_COLOR,[Bf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[Jr]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Hf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[Yf]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function C($,Rt,pt,bt,kt,Wt,ne,le,ie,de){if($===ds){M===!0&&(ot(i.BLEND),M=!1);return}if(M===!1&&(Y(i.BLEND),M=!0),$!==Bl){if($!==x||de!==m){if((f!==Ps||v!==Ps)&&(i.blendEquation(i.FUNC_ADD),f=Ps,v=Ps),de)switch($){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}A=null,_=null,L=null,I=null,N.set(0,0,0),O=0,x=$,m=de}return}kt=kt||Rt,Wt=Wt||pt,ne=ne||bt,(Rt!==f||kt!==v)&&(i.blendEquationSeparate(B[Rt],B[kt]),f=Rt,v=kt),(pt!==A||bt!==_||Wt!==L||ne!==I)&&(i.blendFuncSeparate(H[pt],H[bt],H[Wt],H[ne]),A=pt,_=bt,L=Wt,I=ne),(le.equals(N)===!1||ie!==O)&&(i.blendColor(le.r,le.g,le.b,ie),N.copy(le),O=ie),x=$,m=!1}function ft($,Rt){$.side===wn?ot(i.CULL_FACE):Y(i.CULL_FACE);let pt=$.side===Dn;Rt&&(pt=!pt),ht(pt),$.blending===hr&&$.transparent===!1?C(ds):C($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let bt=$.stencilWrite;a.setTest(bt),bt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Nt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht($){y!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),y=$)}function Mt($){$!==Pf?(Y(i.CULL_FACE),$!==T&&($===uh?i.cullFace(i.BACK):$===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),T=$}function St($){$!==z&&(U&&i.lineWidth($),z=$)}function Nt($,Rt,pt){$?(Y(i.POLYGON_OFFSET_FILL),(P!==Rt||D!==pt)&&(i.polygonOffset(Rt,pt),P=Rt,D=pt)):ot(i.POLYGON_OFFSET_FILL)}function wt($){$?Y(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function E($){$===void 0&&($=i.TEXTURE0+W-1),X!==$&&(i.activeTexture($),X=$)}function b($,Rt,pt){pt===void 0&&(X===null?pt=i.TEXTURE0+W-1:pt=X);let bt=q[pt];bt===void 0&&(bt={type:void 0,texture:void 0},q[pt]=bt),(bt.type!==$||bt.texture!==Rt)&&(X!==pt&&(i.activeTexture(pt),X=pt),i.bindTexture($,Rt||V[$]),bt.type=$,bt.texture=Rt)}function et(){let $=q[X];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Kt($){G.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),G.copy($))}function Bt($){S.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),S.copy($))}function jt($,Rt){let pt=l.get(Rt);pt===void 0&&(pt=new WeakMap,l.set(Rt,pt));let bt=pt.get($);bt===void 0&&(bt=i.getUniformBlockIndex(Rt,$.name),pt.set($,bt))}function te($,Rt){let bt=l.get(Rt).get($);c.get(Rt)!==bt&&(i.uniformBlockBinding(Rt,bt,$.__bindingPointIndex),c.set(Rt,bt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,q={},p={},u=new WeakMap,d=[],g=null,M=!1,x=null,f=null,A=null,_=null,v=null,L=null,I=null,N=new he(0,0,0),O=0,m=!1,y=null,T=null,z=null,P=null,D=null,G.set(0,0,i.canvas.width,i.canvas.height),S.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:ot,bindFramebuffer:nt,drawBuffers:it,useProgram:tt,setBlending:C,setMaterial:ft,setFlipSided:ht,setCullFace:Mt,setLineWidth:St,setPolygonOffset:Nt,setScissorTest:wt,activeTexture:E,bindTexture:b,unbindTexture:et,compressedTexImage2D:st,compressedTexImage3D:mt,texImage2D:Et,texImage3D:Ct,updateUBOMapping:jt,uniformBlockBinding:te,texStorage2D:Pt,texStorage3D:lt,texSubImage2D:at,texSubImage3D:Tt,compressedTexSubImage2D:dt,compressedTexSubImage3D:yt,scissor:Kt,viewport:Bt,reset:Vt}}function cu(i,t,e,n){let s=cg(n);switch(e){case Mu:return i*t;case Su:return i*t;case wu:return i*t*2;case oo:return i*t/s.components*s.byteLength;case ql:return i*t/s.components*s.byteLength;case Eu:return i*t*2/s.components*s.byteLength;case Xl:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case Yl:return i*t*4/s.components*s.byteLength;case Wo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Fc:return Math.max(i,16)*Math.max(t,8)/4;case Dc:case Nc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zo:case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tu:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cg(i){switch(i){case _i:case xu:return{byteLength:1,components:1};case $r:case yu:case wi:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case Fi:case Vl:case Ui:return{byteLength:4,components:1};case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function lg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,h=new WeakMap,p,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return d?new OffscreenCanvas(E,b):jo("canvas")}function M(E,b,et){let st=1,mt=wt(E);if((mt.width>et||mt.height>et)&&(st=et/Math.max(mt.width,mt.height)),st<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let at=Math.floor(st*mt.width),Tt=Math.floor(st*mt.height);p===void 0&&(p=g(at,Tt));let dt=b?g(at,Tt):p;return dt.width=at,dt.height=Tt,dt.getContext("2d").drawImage(E,0,0,at,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+at+"x"+Tt+")."),dt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),E;return E}function x(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(E,b,et,st,mt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let at=b;if(b===i.RED&&(et===i.FLOAT&&(at=i.R32F),et===i.HALF_FLOAT&&(at=i.R16F),et===i.UNSIGNED_BYTE&&(at=i.R8)),b===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(at=i.R8UI),et===i.UNSIGNED_SHORT&&(at=i.R16UI),et===i.UNSIGNED_INT&&(at=i.R32UI),et===i.BYTE&&(at=i.R8I),et===i.SHORT&&(at=i.R16I),et===i.INT&&(at=i.R32I)),b===i.RG&&(et===i.FLOAT&&(at=i.RG32F),et===i.HALF_FLOAT&&(at=i.RG16F),et===i.UNSIGNED_BYTE&&(at=i.RG8)),b===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(at=i.RG8UI),et===i.UNSIGNED_SHORT&&(at=i.RG16UI),et===i.UNSIGNED_INT&&(at=i.RG32UI),et===i.BYTE&&(at=i.RG8I),et===i.SHORT&&(at=i.RG16I),et===i.INT&&(at=i.RG32I)),b===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(at=i.RGB8UI),et===i.UNSIGNED_SHORT&&(at=i.RGB16UI),et===i.UNSIGNED_INT&&(at=i.RGB32UI),et===i.BYTE&&(at=i.RGB8I),et===i.SHORT&&(at=i.RGB16I),et===i.INT&&(at=i.RGB32I)),b===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),et===i.UNSIGNED_INT&&(at=i.RGBA32UI),et===i.BYTE&&(at=i.RGBA8I),et===i.SHORT&&(at=i.RGBA16I),et===i.INT&&(at=i.RGBA32I)),b===i.RGB&&et===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),b===i.RGBA){let Tt=mt?_a:Ce.getTransfer(st);et===i.FLOAT&&(at=i.RGBA32F),et===i.HALF_FLOAT&&(at=i.RGBA16F),et===i.UNSIGNED_BYTE&&(at=Tt===He?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(E,b){let et;return E?b===null||b===Fi||b===vr?et=i.DEPTH24_STENCIL8:b===Ui?et=i.DEPTH32F_STENCIL8:b===$r&&(et=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Fi||b===vr?et=i.DEPTH_COMPONENT24:b===Ui?et=i.DEPTH_COMPONENT32F:b===$r&&(et=i.DEPTH_COMPONENT16),et}function L(E,b){return x(E)===!0||E.isFramebufferTexture&&E.minFilter!==jn&&E.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function I(E){let b=E.target;b.removeEventListener("dispose",I),O(b),b.isVideoTexture&&h.delete(b)}function N(E){let b=E.target;b.removeEventListener("dispose",N),y(b)}function O(E){let b=n.get(E);if(b.__webglInit===void 0)return;let et=E.source,st=u.get(et);if(st){let mt=st[b.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&m(E),Object.keys(st).length===0&&u.delete(et)}n.remove(E)}function m(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let et=E.source,st=u.get(et);delete st[b.__cacheKey],o.memory.textures--}function y(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let mt=0;mt<b.__webglFramebuffer[st].length;mt++)i.deleteFramebuffer(b.__webglFramebuffer[st][mt]);else i.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)i.deleteFramebuffer(b.__webglFramebuffer[st]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let et=E.textures;for(let st=0,mt=et.length;st<mt;st++){let at=n.get(et[st]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(et[st])}n.remove(E)}let T=0;function z(){T=0}function P(){let E=T;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),T+=1,E}function D(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function W(E,b){let et=n.get(E);if(E.isVideoTexture&&St(E),E.isRenderTargetTexture===!1&&E.version>0&&et.__version!==E.version){let st=E.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{S(et,E,b);return}}e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+b)}function U(E,b){let et=n.get(E);if(E.version>0&&et.__version!==E.version){S(et,E,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+b)}function Z(E,b){let et=n.get(E);if(E.version>0&&et.__version!==E.version){S(et,E,b);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+b)}function R(E,b){let et=n.get(E);if(E.version>0&&et.__version!==E.version){F(et,E,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+b)}let X={[ms]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[Lc]:i.MIRRORED_REPEAT},q={[jn]:i.NEAREST,[sd]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},J={[ld]:i.NEVER,[md]:i.ALWAYS,[hd]:i.LESS,[Ma]:i.LEQUAL,[ud]:i.EQUAL,[pd]:i.GEQUAL,[fd]:i.GREATER,[dd]:i.NOTEQUAL};function w(E,b){if(b.type===Ui&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===cn||b.magFilter===Ga||b.magFilter===xo||b.magFilter===Jn||b.minFilter===cn||b.minFilter===Ga||b.minFilter===xo||b.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,X[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,X[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,X[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,q[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,q[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===jn||b.minFilter!==xo&&b.minFilter!==Jn||b.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function G(E,b){let et=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",I));let st=b.source,mt=u.get(st);mt===void 0&&(mt={},u.set(st,mt));let at=D(b);if(at!==E.__cacheKey){mt[at]===void 0&&(mt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),mt[at].usedTimes++;let Tt=mt[E.__cacheKey];Tt!==void 0&&(mt[E.__cacheKey].usedTimes--,Tt.usedTimes===0&&m(b)),E.__cacheKey=at,E.__webglTexture=mt[at].texture}return et}function S(E,b,et){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let mt=G(E,b),at=b.source;e.bindTexture(st,E.__webglTexture,i.TEXTURE0+et);let Tt=n.get(at);if(at.version!==Tt.__version||mt===!0){e.activeTexture(i.TEXTURE0+et);let dt=Ce.getPrimaries(Ce.workingColorSpace),yt=b.colorSpace===Di?null:Ce.getPrimaries(b.colorSpace),Pt=b.colorSpace===Di||dt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let lt=M(b.image,!1,s.maxTextureSize);lt=Nt(b,lt);let Et=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),Kt=_(b.internalFormat,Et,Ct,b.colorSpace,b.isVideoTexture);w(st,b);let Bt,jt=b.mipmaps,te=b.isVideoTexture!==!0,Vt=Tt.__version===void 0||mt===!0,$=at.dataReady,Rt=L(b,lt);if(b.isDepthTexture)Kt=v(b.format===xr,b.type),Vt&&(te?e.texStorage2D(i.TEXTURE_2D,1,Kt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,lt.width,lt.height,0,Et,Ct,null));else if(b.isDataTexture)if(jt.length>0){te&&Vt&&e.texStorage2D(i.TEXTURE_2D,Rt,Kt,jt[0].width,jt[0].height);for(let pt=0,bt=jt.length;pt<bt;pt++)Bt=jt[pt],te?$&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Bt.width,Bt.height,Et,Ct,Bt.data):e.texImage2D(i.TEXTURE_2D,pt,Kt,Bt.width,Bt.height,0,Et,Ct,Bt.data);b.generateMipmaps=!1}else te?(Vt&&e.texStorage2D(i.TEXTURE_2D,Rt,Kt,lt.width,lt.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Et,Ct,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,lt.width,lt.height,0,Et,Ct,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Kt,jt[0].width,jt[0].height,lt.depth);for(let pt=0,bt=jt.length;pt<bt;pt++)if(Bt=jt[pt],b.format!==$n)if(Et!==null)if(te){if($)if(b.layerUpdates.size>0){let kt=cu(Bt.width,Bt.height,b.format,b.type);for(let Wt of b.layerUpdates){let ne=Bt.data.subarray(Wt*kt/Bt.data.BYTES_PER_ELEMENT,(Wt+1)*kt/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Wt,Bt.width,Bt.height,1,Et,ne)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Bt.width,Bt.height,lt.depth,Et,Bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Kt,Bt.width,Bt.height,lt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Bt.width,Bt.height,lt.depth,Et,Ct,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Kt,Bt.width,Bt.height,lt.depth,0,Et,Ct,Bt.data)}else{te&&Vt&&e.texStorage2D(i.TEXTURE_2D,Rt,Kt,jt[0].width,jt[0].height);for(let pt=0,bt=jt.length;pt<bt;pt++)Bt=jt[pt],b.format!==$n?Et!==null?te?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Bt.width,Bt.height,Et,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Kt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?$&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Bt.width,Bt.height,Et,Ct,Bt.data):e.texImage2D(i.TEXTURE_2D,pt,Kt,Bt.width,Bt.height,0,Et,Ct,Bt.data)}else if(b.isDataArrayTexture)if(te){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Kt,lt.width,lt.height,lt.depth),$)if(b.layerUpdates.size>0){let pt=cu(lt.width,lt.height,b.format,b.type);for(let bt of b.layerUpdates){let kt=lt.data.subarray(bt*pt/lt.data.BYTES_PER_ELEMENT,(bt+1)*pt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,lt.width,lt.height,1,Et,Ct,kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Et,Ct,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,lt.width,lt.height,lt.depth,0,Et,Ct,lt.data);else if(b.isData3DTexture)te?(Vt&&e.texStorage3D(i.TEXTURE_3D,Rt,Kt,lt.width,lt.height,lt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Et,Ct,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,lt.width,lt.height,lt.depth,0,Et,Ct,lt.data);else if(b.isFramebufferTexture){if(Vt)if(te)e.texStorage2D(i.TEXTURE_2D,Rt,Kt,lt.width,lt.height);else{let pt=lt.width,bt=lt.height;for(let kt=0;kt<Rt;kt++)e.texImage2D(i.TEXTURE_2D,kt,Kt,pt,bt,0,Et,Ct,null),pt>>=1,bt>>=1}}else if(jt.length>0){if(te&&Vt){let pt=wt(jt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Kt,pt.width,pt.height)}for(let pt=0,bt=jt.length;pt<bt;pt++)Bt=jt[pt],te?$&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Et,Ct,Bt):e.texImage2D(i.TEXTURE_2D,pt,Kt,Et,Ct,Bt);b.generateMipmaps=!1}else if(te){if(Vt){let pt=wt(lt);e.texStorage2D(i.TEXTURE_2D,Rt,Kt,pt.width,pt.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ct,lt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Et,Ct,lt);x(b)&&f(st),Tt.__version=at.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function F(E,b,et){if(b.image.length!==6)return;let st=G(E,b),mt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+et);let at=n.get(mt);if(mt.version!==at.__version||st===!0){e.activeTexture(i.TEXTURE0+et);let Tt=Ce.getPrimaries(Ce.workingColorSpace),dt=b.colorSpace===Di?null:Ce.getPrimaries(b.colorSpace),yt=b.colorSpace===Di||Tt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Pt=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let bt=0;bt<6;bt++)!Pt&&!lt?Et[bt]=M(b.image[bt],!0,s.maxCubemapSize):Et[bt]=lt?b.image[bt].image:b.image[bt],Et[bt]=Nt(b,Et[bt]);let Ct=Et[0],Kt=r.convert(b.format,b.colorSpace),Bt=r.convert(b.type),jt=_(b.internalFormat,Kt,Bt,b.colorSpace),te=b.isVideoTexture!==!0,Vt=at.__version===void 0||st===!0,$=mt.dataReady,Rt=L(b,Ct);w(i.TEXTURE_CUBE_MAP,b);let pt;if(Pt){te&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,jt,Ct.width,Ct.height);for(let bt=0;bt<6;bt++){pt=Et[bt].mipmaps;for(let kt=0;kt<pt.length;kt++){let Wt=pt[kt];b.format!==$n?Kt!==null?te?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,0,0,Wt.width,Wt.height,Kt,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,jt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,0,0,Wt.width,Wt.height,Kt,Bt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,jt,Wt.width,Wt.height,0,Kt,Bt,Wt.data)}}}else{if(pt=b.mipmaps,te&&Vt){pt.length>0&&Rt++;let bt=wt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,jt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(lt){te?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Et[bt].width,Et[bt].height,Kt,Bt,Et[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,jt,Et[bt].width,Et[bt].height,0,Kt,Bt,Et[bt].data);for(let kt=0;kt<pt.length;kt++){let ne=pt[kt].image[bt].image;te?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,0,0,ne.width,ne.height,Kt,Bt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,jt,ne.width,ne.height,0,Kt,Bt,ne.data)}}else{te?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Kt,Bt,Et[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,jt,Kt,Bt,Et[bt]);for(let kt=0;kt<pt.length;kt++){let Wt=pt[kt];te?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,0,0,Kt,Bt,Wt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,jt,Kt,Bt,Wt.image[bt])}}}x(b)&&f(i.TEXTURE_CUBE_MAP),at.__version=mt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function V(E,b,et,st,mt,at){let Tt=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),yt=_(et.internalFormat,Tt,dt,et.colorSpace),Pt=n.get(b),lt=n.get(et);if(lt.__renderTarget=b,!Pt.__hasExternalTextures){let Et=Math.max(1,b.width>>at),Ct=Math.max(1,b.height>>at);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,at,yt,Et,Ct,b.depth,0,Tt,dt,null):e.texImage2D(mt,at,yt,Et,Ct,0,Tt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,mt,lt.__webglTexture,0,ht(b)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,mt,lt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(E,b,et){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let st=b.depthTexture,mt=st&&st.isDepthTexture?st.type:null,at=v(b.stencilBuffer,mt),Tt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=ht(b);Mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,at,b.width,b.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,E)}else{let st=b.textures;for(let mt=0;mt<st.length;mt++){let at=st[mt],Tt=r.convert(at.format,at.colorSpace),dt=r.convert(at.type),yt=_(at.internalFormat,Tt,dt,at.colorSpace),Pt=ht(b);et&&Mt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,yt,b.width,b.height):Mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,yt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(b.depthTexture);st.__renderTarget=b,(!st.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let mt=st.__webglTexture,at=ht(b);if(b.depthTexture.format===ur)Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(b.depthTexture.format===xr)Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function nt(E){let b=n.get(E),et=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let st=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",mt)};st.addEventListener("dispose",mt),b.__depthDisposeCallback=mt}b.__boundDepthTexture=st}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");ot(b.__webglFramebuffer,E)}else if(et){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),Y(b.__webglDepthbuffer[st],E,!1);else{let mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Y(b.__webglDepthbuffer,E,!1);else{let st=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(E,b,et){let st=n.get(E);b!==void 0&&V(st.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&nt(E)}function tt(E){let b=E.texture,et=n.get(E),st=n.get(b);E.addEventListener("dispose",N);let mt=E.textures,at=E.isWebGLCubeRenderTarget===!0,Tt=mt.length>1;if(Tt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,o.memory.textures++),at){et.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){et.__webglFramebuffer[dt]=[];for(let yt=0;yt<b.mipmaps.length;yt++)et.__webglFramebuffer[dt][yt]=i.createFramebuffer()}else et.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){et.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)et.__webglFramebuffer[dt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let dt=0,yt=mt.length;dt<yt;dt++){let Pt=n.get(mt[dt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Mt(E)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let dt=0;dt<mt.length;dt++){let yt=mt[dt];et.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[dt]);let Pt=r.convert(yt.format,yt.colorSpace),lt=r.convert(yt.type),Et=_(yt.internalFormat,Pt,lt,yt.colorSpace,E.isXRRenderTarget===!0),Ct=ht(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,et.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(et.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),w(i.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)V(et.__webglFramebuffer[dt][yt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt);else V(et.__webglFramebuffer[dt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);x(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let dt=0,yt=mt.length;dt<yt;dt++){let Pt=mt[dt],lt=n.get(Pt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),w(i.TEXTURE_2D,Pt),V(et.__webglFramebuffer,E,Pt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),x(Pt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),w(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)V(et.__webglFramebuffer[yt],E,b,i.COLOR_ATTACHMENT0,dt,yt);else V(et.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,dt,0);x(b)&&f(dt),e.unbindTexture()}E.depthBuffer&&nt(E)}function B(E){let b=E.textures;for(let et=0,st=b.length;et<st;et++){let mt=b[et];if(x(mt)){let at=A(E),Tt=n.get(mt).__webglTexture;e.bindTexture(at,Tt),f(at),e.unbindTexture()}}}let H=[],C=[];function ft(E){if(E.samples>0){if(Mt(E)===!1){let b=E.textures,et=E.width,st=E.height,mt=i.COLOR_BUFFER_BIT,at=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(E),dt=b.length>1;if(dt)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let Pt=n.get(b[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,et,st,0,0,et,st,mt,i.NEAREST),c===!0&&(H.length=0,C.length=0,H.push(i.COLOR_ATTACHMENT0+yt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(H.push(at),C.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let Pt=n.get(b[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ht(E){return Math.min(s.maxSamples,E.samples)}function Mt(E){let b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Nt(E,b){let et=E.colorSpace,st=E.format,mt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||et!==ei&&et!==Di&&(Ce.getTransfer(et)===He?(st!==$n||mt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),b}function wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=z,this.setTexture2D=W,this.setTexture2DArray=U,this.setTexture3D=Z,this.setTextureCube=R,this.rebindTextures=it,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=V,this.useMultisampledRTT=Mt}function hg(i,t){function e(n,s=Di){let r,o=Ce.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.BYTE;if(n===yu)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===bu)return i.RGB;if(n===$n)return i.RGBA;if(n===Su)return i.LUMINANCE;if(n===wu)return i.LUMINANCE_ALPHA;if(n===ur)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===oo)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===Eu)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===Wo||n===qo||n===Xo||n===Yo)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dc||n===Uc||n===Nc||n===Fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===kc||n===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===kc)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===Zc||n===Kc||n===Jc||n===$c||n===jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tu||n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ml=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},sn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),f=this._getHandJoint(l,M);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dg=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:fg,fragmentShader:dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sl=class extends gs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,g=null,M=new bl,x=e.getContextAttributes(),f=null,A=null,_=[],v=[],L=new Ft,I=null,N=new Sn;N.viewport=new Fe;let O=new Sn;O.viewport=new Fe;let m=[N,O],y=new Ml,T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(S){let F=_[S];return F===void 0&&(F=new Yr,_[S]=F),F.getTargetRaySpace()},this.getControllerGrip=function(S){let F=_[S];return F===void 0&&(F=new Yr,_[S]=F),F.getGripSpace()},this.getHand=function(S){let F=_[S];return F===void 0&&(F=new Yr,_[S]=F),F.getHandSpace()};function P(S){let F=v.indexOf(S.inputSource);if(F===-1)return;let V=_[F];V!==void 0&&(V.update(S.inputSource,S.frame,l||o),V.dispatchEvent({type:S.type,data:S.inputSource}))}function D(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",W);for(let S=0;S<_.length;S++){let F=v[S];F!==null&&(v[S]=null,_[S].disconnect(F))}T=null,z=null,M.reset(),t.setRenderTarget(f),d=null,u=null,p=null,s=null,A=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(S){r=S,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(S){a=S,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(S){l=S},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(S){if(s=S,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",D),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let F={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new ln(d.framebufferWidth,d.framebufferHeight,{format:$n,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let F=null,V=null,Y=null;x.depth&&(Y=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=x.stencil?xr:ur,V=x.stencil?vr:Fi);let ot={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};p=new XRWebGLBinding(s,e),u=p.createProjectionLayer(ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new ln(u.textureWidth,u.textureHeight,{format:$n,type:_i,depthTexture:new Us(u.textureWidth,u.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function W(S){for(let F=0;F<S.removed.length;F++){let V=S.removed[F],Y=v.indexOf(V);Y>=0&&(v[Y]=null,_[Y].disconnect(V))}for(let F=0;F<S.added.length;F++){let V=S.added[F],Y=v.indexOf(V);if(Y===-1){for(let nt=0;nt<_.length;nt++)if(nt>=v.length){v.push(V),Y=nt;break}else if(v[nt]===null){v[nt]=V,Y=nt;break}if(Y===-1)break}let ot=_[Y];ot&&ot.connect(V)}}let U=new Q,Z=new Q;function R(S,F,V){U.setFromMatrixPosition(F.matrixWorld),Z.setFromMatrixPosition(V.matrixWorld);let Y=U.distanceTo(Z),ot=F.projectionMatrix.elements,nt=V.projectionMatrix.elements,it=ot[14]/(ot[10]-1),tt=ot[14]/(ot[10]+1),B=(ot[9]+1)/ot[5],H=(ot[9]-1)/ot[5],C=(ot[8]-1)/ot[0],ft=(nt[8]+1)/nt[0],ht=it*C,Mt=it*ft,St=Y/(-C+ft),Nt=St*-C;if(F.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(Nt),S.translateZ(St),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),ot[10]===-1)S.projectionMatrix.copy(F.projectionMatrix),S.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let wt=it+St,E=tt+St,b=ht-Nt,et=Mt+(Y-Nt),st=B*tt/E*wt,mt=H*tt/E*wt;S.projectionMatrix.makePerspective(b,et,st,mt,wt,E),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}}function X(S,F){F===null?S.matrixWorld.copy(S.matrix):S.matrixWorld.multiplyMatrices(F.matrixWorld,S.matrix),S.matrixWorldInverse.copy(S.matrixWorld).invert()}this.updateCamera=function(S){if(s===null)return;let F=S.near,V=S.far;M.texture!==null&&(M.depthNear>0&&(F=M.depthNear),M.depthFar>0&&(V=M.depthFar)),y.near=O.near=N.near=F,y.far=O.far=N.far=V,(T!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,z=y.far),N.layers.mask=S.layers.mask|2,O.layers.mask=S.layers.mask|4,y.layers.mask=N.layers.mask|O.layers.mask;let Y=S.parent,ot=y.cameras;X(y,Y);for(let nt=0;nt<ot.length;nt++)X(ot[nt],Y);ot.length===2?R(y,N,O):y.projectionMatrix.copy(N.projectionMatrix),q(S,y,Y)};function q(S,F,V){V===null?S.matrix.copy(F.matrixWorld):(S.matrix.copy(V.matrixWorld),S.matrix.invert(),S.matrix.multiply(F.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(F.projectionMatrix),S.projectionMatrixInverse.copy(F.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=ol*2*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(S){c=S,u!==null&&(u.fixedFoveation=S),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=S)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let J=null;function w(S,F){if(h=F.getViewerPose(l||o),g=F,h!==null){let V=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Y=!1;V.length!==y.cameras.length&&(y.cameras.length=0,Y=!0);for(let nt=0;nt<V.length;nt++){let it=V[nt],tt=null;if(d!==null)tt=d.getViewport(it);else{let H=p.getViewSubImage(u,it);tt=H.viewport,nt===0&&(t.setRenderTargetTextures(A,H.colorTexture,u.ignoreDepthValues?void 0:H.depthStencilTexture),t.setRenderTarget(A))}let B=m[nt];B===void 0&&(B=new Sn,B.layers.enable(nt),B.viewport=new Fe,m[nt]=B),B.matrix.fromArray(it.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(it.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(tt.x,tt.y,tt.width,tt.height),nt===0&&(y.matrix.copy(B.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Y===!0&&y.cameras.push(B)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){let nt=p.getDepthInformation(V[0]);nt&&nt.isValid&&nt.texture&&M.init(t,nt,s.renderState)}}for(let V=0;V<_.length;V++){let Y=v[V],ot=_[V];Y!==null&&ot!==void 0&&ot.update(Y,F,l||o)}J&&J(S,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let G=new Lu;G.setAnimationLoop(w),this.setAnimationLoop=function(S){J=S},this.dispose=function(){}}},Rs=new Qn,pg=new ue;function mg(i,t){function e(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,Iu(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,A,_,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(x,f):f.isMeshToonMaterial?(r(x,f),p(x,f)):f.isMeshPhongMaterial?(r(x,f),h(x,f)):f.isMeshStandardMaterial?(r(x,f),u(x,f),f.isMeshPhysicalMaterial&&d(x,f,v)):f.isMeshMatcapMaterial?(r(x,f),g(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),M(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?c(x,f,A,_):f.isSpriteMaterial?l(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,e(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Dn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,e(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Dn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,e(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,e(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let A=t.get(f),_=A.envMap,v=A.envMapRotation;_&&(x.envMap.value=_,Rs.copy(v),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),x.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Rs)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,A,_){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*A,x.scale.value=_*.5,f.map&&(x.map.value=f.map,e(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function l(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function p(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function u(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function d(x,f,A){x.ior.value=f.ior,f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,f){f.matcap&&(x.matcap.value=f.matcap)}function M(x,f){let A=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,_){let v=_.program;n.uniformBlockBinding(A,v)}function l(A,_){let v=s[A.id];v===void 0&&(g(A),v=h(A),s[A.id]=v,A.addEventListener("dispose",x));let L=_.program;n.updateUBOMapping(A,L);let I=t.render.frame;r[A.id]!==I&&(u(A),r[A.id]=I)}function h(A){let _=p();A.__bindingPointIndex=_;let v=i.createBuffer(),L=A.__size,I=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function p(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let _=s[A.id],v=A.uniforms,L=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let I=0,N=v.length;I<N;I++){let O=Array.isArray(v[I])?v[I]:[v[I]];for(let m=0,y=O.length;m<y;m++){let T=O[m];if(d(T,I,m,L)===!0){let z=T.__offset,P=Array.isArray(T.value)?T.value:[T.value],D=0;for(let W=0;W<P.length;W++){let U=P[W],Z=M(U);typeof U=="number"||typeof U=="boolean"?(T.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,z+D,T.__data)):U.isMatrix3?(T.__data[0]=U.elements[0],T.__data[1]=U.elements[1],T.__data[2]=U.elements[2],T.__data[3]=0,T.__data[4]=U.elements[3],T.__data[5]=U.elements[4],T.__data[6]=U.elements[5],T.__data[7]=0,T.__data[8]=U.elements[6],T.__data[9]=U.elements[7],T.__data[10]=U.elements[8],T.__data[11]=0):(U.toArray(T.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,_,v,L){let I=A.value,N=_+"_"+v;if(L[N]===void 0)return typeof I=="number"||typeof I=="boolean"?L[N]=I:L[N]=I.clone(),!0;{let O=L[N];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return L[N]=I,!0}else if(O.equals(I)===!1)return O.copy(I),!0}return!1}function g(A){let _=A.uniforms,v=0,L=16;for(let N=0,O=_.length;N<O;N++){let m=Array.isArray(_[N])?_[N]:[_[N]];for(let y=0,T=m.length;y<T;y++){let z=m[y],P=Array.isArray(z.value)?z.value:[z.value];for(let D=0,W=P.length;D<W;D++){let U=P[D],Z=M(U),R=v%L,X=R%Z.boundary,q=R+X;v+=X,q!==0&&L-q<Z.storage&&(v+=L-q),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Z.storage}}}let I=v%L;return I>0&&(v+=L-I),A.__size=v,A.__cache={},this}function M(A){let _={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(_.boundary=4,_.storage=4):A.isVector2?(_.boundary=8,_.storage=8):A.isVector3||A.isColor?(_.boundary=16,_.storage=12):A.isVector4?(_.boundary=16,_.storage=16):A.isMatrix3?(_.boundary=48,_.storage=48):A.isMatrix4?(_.boundary=64,_.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),_}function x(A){let _=A.target;_.removeEventListener("dispose",x);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ca=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),M=new Int32Array(4),x=null,f=null,A=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vn,this.toneMapping=Ni,this.toneMappingExposure=1;let v=this,L=!1,I=0,N=0,O=null,m=-1,y=null,T=new Fe,z=new Fe,P=null,D=new he(0),W=0,U=e.width,Z=e.height,R=1,X=null,q=null,J=new Fe(0,0,U,Z),w=new Fe(0,0,U,Z),G=!1,S=new oa,F=!1,V=!1,Y=new ue,ot=new ue,nt=new Q,it=new Fe,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function H(){return O===null?R:1}let C=n;function ft(k,ut){return e.getContext(k,ut)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),C===null){let ut="webgl2";if(C=ft(ut,k),C===null)throw ft(ut)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let ht,Mt,St,Nt,wt,E,b,et,st,mt,at,Tt,dt,yt,Pt,lt,Et,Ct,Kt,Bt,jt,te,Vt,$;function Rt(){ht=new Lm(C),ht.init(),te=new hg(C,ht),Mt=new Tm(C,ht,t,te),St=new ag(C,ht),Mt.reverseDepthBuffer&&u&&St.buffers.depth.setReversed(!0),Nt=new Nm(C),wt=new Z1,E=new lg(C,ht,St,wt,Mt,te,Nt),b=new Rm(v),et=new Im(v),st=new Vd(C),Vt=new wm(C,st),mt=new Dm(C,st,Nt,Vt),at=new zm(C,mt,st,Nt),Kt=new Fm(C,Mt,E),lt=new Am(wt),Tt=new Y1(v,b,et,ht,Mt,Vt,lt),dt=new mg(v,wt),yt=new J1,Pt=new ng(ht),Ct=new Sm(v,b,et,St,at,d,c),Et=new rg(v,at,Mt),$=new gg(C,Nt,Mt,St),Bt=new Em(C,ht,Nt),jt=new Um(C,ht,Nt),Nt.programs=Tt.programs,v.capabilities=Mt,v.extensions=ht,v.properties=wt,v.renderLists=yt,v.shadowMap=Et,v.state=St,v.info=Nt}Rt();let pt=new Sl(v,C);this.xr=pt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let k=ht.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=ht.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(k){k!==void 0&&(R=k,this.setSize(U,Z,!1))},this.getSize=function(k){return k.set(U,Z)},this.setSize=function(k,ut,xt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=k,Z=ut,e.width=Math.floor(k*R),e.height=Math.floor(ut*R),xt===!0&&(e.style.width=k+"px",e.style.height=ut+"px"),this.setViewport(0,0,k,ut)},this.getDrawingBufferSize=function(k){return k.set(U*R,Z*R).floor()},this.setDrawingBufferSize=function(k,ut,xt){U=k,Z=ut,R=xt,e.width=Math.floor(k*xt),e.height=Math.floor(ut*xt),this.setViewport(0,0,k,ut)},this.getCurrentViewport=function(k){return k.copy(T)},this.getViewport=function(k){return k.copy(J)},this.setViewport=function(k,ut,xt,gt){k.isVector4?J.set(k.x,k.y,k.z,k.w):J.set(k,ut,xt,gt),St.viewport(T.copy(J).multiplyScalar(R).round())},this.getScissor=function(k){return k.copy(w)},this.setScissor=function(k,ut,xt,gt){k.isVector4?w.set(k.x,k.y,k.z,k.w):w.set(k,ut,xt,gt),St.scissor(z.copy(w).multiplyScalar(R).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(k){St.setScissorTest(G=k)},this.setOpaqueSort=function(k){X=k},this.setTransparentSort=function(k){q=k},this.getClearColor=function(k){return k.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(k=!0,ut=!0,xt=!0){let gt=0;if(k){let rt=!1;if(O!==null){let Lt=O.texture.format;rt=Lt===Yl||Lt===Xl||Lt===ql}if(rt){let Lt=O.texture.type,Xt=Lt===_i||Lt===Fi||Lt===$r||Lt===vr||Lt===Gl||Lt===Wl,Qt=Ct.getClearColor(),Jt=Ct.getClearAlpha(),re=Qt.r,j=Qt.g,ct=Qt.b;Xt?(g[0]=re,g[1]=j,g[2]=ct,g[3]=Jt,C.clearBufferuiv(C.COLOR,0,g)):(M[0]=re,M[1]=j,M[2]=ct,M[3]=Jt,C.clearBufferiv(C.COLOR,0,M))}else gt|=C.COLOR_BUFFER_BIT}ut&&(gt|=C.DEPTH_BUFFER_BIT),xt&&(gt|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),yt.dispose(),Pt.dispose(),wt.dispose(),b.dispose(),et.dispose(),at.dispose(),Vt.dispose(),$.dispose(),Tt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Ri),pt.removeEventListener("sessionend",ci),ke.stop()};function bt(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let k=Nt.autoReset,ut=Et.enabled,xt=Et.autoUpdate,gt=Et.needsUpdate,rt=Et.type;Rt(),Nt.autoReset=k,Et.enabled=ut,Et.autoUpdate=xt,Et.needsUpdate=gt,Et.type=rt}function Wt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function ne(k){let ut=k.target;ut.removeEventListener("dispose",ne),le(ut)}function le(k){ie(k),wt.remove(k)}function ie(k){let ut=wt.get(k).programs;ut!==void 0&&(ut.forEach(function(xt){Tt.releaseProgram(xt)}),k.isShaderMaterial&&Tt.releaseShaderCache(k))}this.renderBufferDirect=function(k,ut,xt,gt,rt,Lt){ut===null&&(ut=tt);let Xt=rt.isMesh&&rt.matrixWorld.determinant()<0,Qt=Pi(k,ut,xt,gt,rt);St.setMaterial(gt,Xt);let Jt=xt.index,re=1;if(gt.wireframe===!0){if(Jt=mt.getWireframeAttribute(xt),Jt===void 0)return;re=2}let j=xt.drawRange,ct=xt.attributes.position,_t=j.start*re,At=(j.start+j.count)*re;Lt!==null&&(_t=Math.max(_t,Lt.start*re),At=Math.min(At,(Lt.start+Lt.count)*re)),Jt!==null?(_t=Math.max(_t,0),At=Math.min(At,Jt.count)):ct!=null&&(_t=Math.max(_t,0),At=Math.min(At,ct.count));let Ot=At-_t;if(Ot<0||Ot===1/0)return;Vt.setup(rt,gt,Qt,xt,Jt);let qt,zt=Bt;if(Jt!==null&&(qt=st.get(Jt),zt=jt,zt.setIndex(qt)),rt.isMesh)gt.wireframe===!0?(St.setLineWidth(gt.wireframeLinewidth*H()),zt.setMode(C.LINES)):zt.setMode(C.TRIANGLES);else if(rt.isLine){let It=gt.linewidth;It===void 0&&(It=1),St.setLineWidth(It*H()),rt.isLineSegments?zt.setMode(C.LINES):rt.isLineLoop?zt.setMode(C.LINE_LOOP):zt.setMode(C.LINE_STRIP)}else rt.isPoints?zt.setMode(C.POINTS):rt.isSprite&&zt.setMode(C.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)zt.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))zt.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let It=rt._multiDrawStarts,fe=rt._multiDrawCounts,$t=rt._multiDrawCount,ge=Jt?st.get(Jt).bytesPerElement:1,me=wt.get(gt).currentProgram.getUniforms();for(let ee=0;ee<$t;ee++)me.setValue(C,"_gl_DrawID",ee),zt.render(It[ee]/ge,fe[ee])}else if(rt.isInstancedMesh)zt.renderInstances(_t,Ot,rt.count);else if(xt.isInstancedBufferGeometry){let It=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,fe=Math.min(xt.instanceCount,It);zt.renderInstances(_t,Ot,fe)}else zt.render(_t,Ot)};function de(k,ut,xt){k.transparent===!0&&k.side===wn&&k.forceSinglePass===!1?(k.side=Dn,k.needsUpdate=!0,se(k,ut,xt),k.side=ps,k.needsUpdate=!0,se(k,ut,xt),k.side=wn):se(k,ut,xt)}this.compile=function(k,ut,xt=null){xt===null&&(xt=k),f=Pt.get(xt),f.init(ut),_.push(f),xt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(ut.layers)&&(f.pushLight(rt),rt.castShadow&&f.pushShadow(rt))}),k!==xt&&k.traverseVisible(function(rt){rt.isLight&&rt.layers.test(ut.layers)&&(f.pushLight(rt),rt.castShadow&&f.pushShadow(rt))}),f.setupLights();let gt=new Set;return k.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Lt=rt.material;if(Lt)if(Array.isArray(Lt))for(let Xt=0;Xt<Lt.length;Xt++){let Qt=Lt[Xt];de(Qt,xt,rt),gt.add(Qt)}else de(Lt,xt,rt),gt.add(Lt)}),_.pop(),f=null,gt},this.compileAsync=function(k,ut,xt=null){let gt=this.compile(k,ut,xt);return new Promise(rt=>{function Lt(){if(gt.forEach(function(Xt){wt.get(Xt).currentProgram.isReady()&&gt.delete(Xt)}),gt.size===0){rt(k);return}setTimeout(Lt,10)}ht.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let We=null;function xn(k){We&&We(k)}function Ri(){ke.stop()}function ci(){ke.start()}let ke=new Lu;ke.setAnimationLoop(xn),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(k){We=k,pt.setAnimationLoop(k),k===null?ke.stop():ke.start()},pt.addEventListener("sessionstart",Ri),pt.addEventListener("sessionend",ci),this.render=function(k,ut){if(ut!==void 0&&ut.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(ut),ut=pt.getCamera()),k.isScene===!0&&k.onBeforeRender(v,k,ut,O),f=Pt.get(k,_.length),f.init(ut),_.push(f),ot.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),S.setFromProjectionMatrix(ot),V=this.localClippingEnabled,F=lt.init(this.clippingPlanes,V),x=yt.get(k,A.length),x.init(),A.push(x),pt.enabled===!0&&pt.isPresenting===!0){let Lt=v.xr.getDepthSensingMesh();Lt!==null&&li(Lt,ut,-1/0,v.sortObjects)}li(k,ut,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(X,q),B=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,B&&Ct.addToRenderList(x,k),this.info.render.frame++,F===!0&&lt.beginShadows();let xt=f.state.shadowsArray;Et.render(xt,k,ut),F===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let gt=x.opaque,rt=x.transmissive;if(f.setupLights(),ut.isArrayCamera){let Lt=ut.cameras;if(rt.length>0)for(let Xt=0,Qt=Lt.length;Xt<Qt;Xt++){let Jt=Lt[Xt];Ci(gt,rt,k,Jt)}B&&Ct.render(k);for(let Xt=0,Qt=Lt.length;Xt<Qt;Xt++){let Jt=Lt[Xt];Gi(x,k,Jt,Jt.viewport)}}else rt.length>0&&Ci(gt,rt,k,ut),B&&Ct.render(k),Gi(x,k,ut);O!==null&&(E.updateMultisampleRenderTarget(O),E.updateRenderTargetMipmap(O)),k.isScene===!0&&k.onAfterRender(v,k,ut),Vt.resetDefaultState(),m=-1,y=null,_.pop(),_.length>0?(f=_[_.length-1],F===!0&&lt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?x=A[A.length-1]:x=null};function li(k,ut,xt,gt){if(k.visible===!1)return;if(k.layers.test(ut.layers)){if(k.isGroup)xt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ut);else if(k.isLight)f.pushLight(k),k.castShadow&&f.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||S.intersectsSprite(k)){gt&&it.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ot);let Xt=at.update(k),Qt=k.material;Qt.visible&&x.push(k,Xt,Qt,xt,it.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||S.intersectsObject(k))){let Xt=at.update(k),Qt=k.material;if(gt&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),it.copy(k.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),it.copy(Xt.boundingSphere.center)),it.applyMatrix4(k.matrixWorld).applyMatrix4(ot)),Array.isArray(Qt)){let Jt=Xt.groups;for(let re=0,j=Jt.length;re<j;re++){let ct=Jt[re],_t=Qt[ct.materialIndex];_t&&_t.visible&&x.push(k,Xt,_t,xt,it.z,ct)}}else Qt.visible&&x.push(k,Xt,Qt,xt,it.z,null)}}let Lt=k.children;for(let Xt=0,Qt=Lt.length;Xt<Qt;Xt++)li(Lt[Xt],ut,xt,gt)}function Gi(k,ut,xt,gt){let rt=k.opaque,Lt=k.transmissive,Xt=k.transparent;f.setupLightsView(xt),F===!0&&lt.setGlobalState(v.clippingPlanes,xt),gt&&St.viewport(T.copy(gt)),rt.length>0&&Xn(rt,ut,xt),Lt.length>0&&Xn(Lt,ut,xt),Xt.length>0&&Xn(Xt,ut,xt),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Ci(k,ut,xt,gt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[gt.id]===void 0&&(f.state.transmissionRenderTarget[gt.id]=new ln(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?wi:_i,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let Lt=f.state.transmissionRenderTarget[gt.id],Xt=gt.viewport||T;Lt.setSize(Xt.z,Xt.w);let Qt=v.getRenderTarget();v.setRenderTarget(Lt),v.getClearColor(D),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),B&&Ct.render(xt);let Jt=v.toneMapping;v.toneMapping=Ni;let re=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),f.setupLightsView(gt),F===!0&&lt.setGlobalState(v.clippingPlanes,gt),Xn(k,xt,gt),E.updateMultisampleRenderTarget(Lt),E.updateRenderTargetMipmap(Lt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let j=!1;for(let ct=0,_t=ut.length;ct<_t;ct++){let At=ut[ct],Ot=At.object,qt=At.geometry,zt=At.material,It=At.group;if(zt.side===wn&&Ot.layers.test(gt.layers)){let fe=zt.side;zt.side=Dn,zt.needsUpdate=!0,Wi(Ot,xt,gt,qt,zt,It),zt.side=fe,zt.needsUpdate=!0,j=!0}}j===!0&&(E.updateMultisampleRenderTarget(Lt),E.updateRenderTargetMipmap(Lt))}v.setRenderTarget(Qt),v.setClearColor(D,W),re!==void 0&&(gt.viewport=re),v.toneMapping=Jt}function Xn(k,ut,xt){let gt=ut.isScene===!0?ut.overrideMaterial:null;for(let rt=0,Lt=k.length;rt<Lt;rt++){let Xt=k[rt],Qt=Xt.object,Jt=Xt.geometry,re=gt===null?Xt.material:gt,j=Xt.group;Qt.layers.test(xt.layers)&&Wi(Qt,ut,xt,Jt,re,j)}}function Wi(k,ut,xt,gt,rt,Lt){k.onBeforeRender(v,ut,xt,gt,rt,Lt),k.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),rt.onBeforeRender(v,ut,xt,gt,k,Lt),rt.transparent===!0&&rt.side===wn&&rt.forceSinglePass===!1?(rt.side=Dn,rt.needsUpdate=!0,v.renderBufferDirect(xt,ut,gt,rt,k,Lt),rt.side=ps,rt.needsUpdate=!0,v.renderBufferDirect(xt,ut,gt,rt,k,Lt),rt.side=wn):v.renderBufferDirect(xt,ut,gt,rt,k,Lt),k.onAfterRender(v,ut,xt,gt,rt,Lt)}function se(k,ut,xt){ut.isScene!==!0&&(ut=tt);let gt=wt.get(k),rt=f.state.lights,Lt=f.state.shadowsArray,Xt=rt.state.version,Qt=Tt.getParameters(k,rt.state,Lt,ut,xt),Jt=Tt.getProgramCacheKey(Qt),re=gt.programs;gt.environment=k.isMeshStandardMaterial?ut.environment:null,gt.fog=ut.fog,gt.envMap=(k.isMeshStandardMaterial?et:b).get(k.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&k.envMap===null?ut.environmentRotation:k.envMapRotation,re===void 0&&(k.addEventListener("dispose",ne),re=new Map,gt.programs=re);let j=re.get(Jt);if(j!==void 0){if(gt.currentProgram===j&&gt.lightsStateVersion===Xt)return Ne(k,Qt),j}else Qt.uniforms=Tt.getUniforms(k),k.onBeforeCompile(Qt,v),j=Tt.acquireProgram(Qt,Jt),re.set(Jt,j),gt.uniforms=Qt.uniforms;let ct=gt.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(ct.clippingPlanes=lt.uniform),Ne(k,Qt),gt.needsLights=Ii(k),gt.lightsStateVersion=Xt,gt.needsLights&&(ct.ambientLightColor.value=rt.state.ambient,ct.lightProbe.value=rt.state.probe,ct.directionalLights.value=rt.state.directional,ct.directionalLightShadows.value=rt.state.directionalShadow,ct.spotLights.value=rt.state.spot,ct.spotLightShadows.value=rt.state.spotShadow,ct.rectAreaLights.value=rt.state.rectArea,ct.ltc_1.value=rt.state.rectAreaLTC1,ct.ltc_2.value=rt.state.rectAreaLTC2,ct.pointLights.value=rt.state.point,ct.pointLightShadows.value=rt.state.pointShadow,ct.hemisphereLights.value=rt.state.hemi,ct.directionalShadowMap.value=rt.state.directionalShadowMap,ct.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ct.spotShadowMap.value=rt.state.spotShadowMap,ct.spotLightMatrix.value=rt.state.spotLightMatrix,ct.spotLightMap.value=rt.state.spotLightMap,ct.pointShadowMap.value=rt.state.pointShadowMap,ct.pointShadowMatrix.value=rt.state.pointShadowMatrix),gt.currentProgram=j,gt.uniformsList=null,j}function qe(k){if(k.uniformsList===null){let ut=k.currentProgram.getUniforms();k.uniformsList=dr.seqWithValue(ut.seq,k.uniforms)}return k.uniformsList}function Ne(k,ut){let xt=wt.get(k);xt.outputColorSpace=ut.outputColorSpace,xt.batching=ut.batching,xt.batchingColor=ut.batchingColor,xt.instancing=ut.instancing,xt.instancingColor=ut.instancingColor,xt.instancingMorph=ut.instancingMorph,xt.skinning=ut.skinning,xt.morphTargets=ut.morphTargets,xt.morphNormals=ut.morphNormals,xt.morphColors=ut.morphColors,xt.morphTargetsCount=ut.morphTargetsCount,xt.numClippingPlanes=ut.numClippingPlanes,xt.numIntersection=ut.numClipIntersection,xt.vertexAlphas=ut.vertexAlphas,xt.vertexTangents=ut.vertexTangents,xt.toneMapping=ut.toneMapping}function Pi(k,ut,xt,gt,rt){ut.isScene!==!0&&(ut=tt),E.resetTextureUnits();let Lt=ut.fog,Xt=gt.isMeshStandardMaterial?ut.environment:null,Qt=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ei,Jt=(gt.isMeshStandardMaterial?et:b).get(gt.envMap||Xt),re=gt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,j=!!xt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),ct=!!xt.morphAttributes.position,_t=!!xt.morphAttributes.normal,At=!!xt.morphAttributes.color,Ot=Ni;gt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ot=v.toneMapping);let qt=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,zt=qt!==void 0?qt.length:0,It=wt.get(gt),fe=f.state.lights;if(F===!0&&(V===!0||k!==y)){let Ut=k===y&&gt.id===m;lt.setState(gt,k,Ut)}let $t=!1;gt.version===It.__version?(It.needsLights&&It.lightsStateVersion!==fe.state.version||It.outputColorSpace!==Qt||rt.isBatchedMesh&&It.batching===!1||!rt.isBatchedMesh&&It.batching===!0||rt.isBatchedMesh&&It.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&It.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&It.instancing===!1||!rt.isInstancedMesh&&It.instancing===!0||rt.isSkinnedMesh&&It.skinning===!1||!rt.isSkinnedMesh&&It.skinning===!0||rt.isInstancedMesh&&It.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&It.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&It.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&It.instancingMorph===!1&&rt.morphTexture!==null||It.envMap!==Jt||gt.fog===!0&&It.fog!==Lt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==lt.numPlanes||It.numIntersection!==lt.numIntersection)||It.vertexAlphas!==re||It.vertexTangents!==j||It.morphTargets!==ct||It.morphNormals!==_t||It.morphColors!==At||It.toneMapping!==Ot||It.morphTargetsCount!==zt)&&($t=!0):($t=!0,It.__version=gt.version);let ge=It.currentProgram;$t===!0&&(ge=se(gt,ut,rt));let me=!1,ee=!1,pe=!1,oe=ge.getUniforms(),Dt=It.uniforms;if(St.useProgram(ge.program)&&(me=!0,ee=!0,pe=!0),gt.id!==m&&(m=gt.id,ee=!0),me||y!==k){St.buffers.depth.getReversed()?(Y.copy(k.projectionMatrix),yd(Y),_d(Y),oe.setValue(C,"projectionMatrix",Y)):oe.setValue(C,"projectionMatrix",k.projectionMatrix),oe.setValue(C,"viewMatrix",k.matrixWorldInverse);let Me=oe.map.cameraPosition;Me!==void 0&&Me.setValue(C,nt.setFromMatrixPosition(k.matrixWorld)),Mt.logarithmicDepthBuffer&&oe.setValue(C,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&oe.setValue(C,"isOrthographic",k.isOrthographicCamera===!0),y!==k&&(y=k,ee=!0,pe=!0)}if(rt.isSkinnedMesh){oe.setOptional(C,rt,"bindMatrix"),oe.setOptional(C,rt,"bindMatrixInverse");let Ut=rt.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),oe.setValue(C,"boneTexture",Ut.boneTexture,E))}rt.isBatchedMesh&&(oe.setOptional(C,rt,"batchingTexture"),oe.setValue(C,"batchingTexture",rt._matricesTexture,E),oe.setOptional(C,rt,"batchingIdTexture"),oe.setValue(C,"batchingIdTexture",rt._indirectTexture,E),oe.setOptional(C,rt,"batchingColorTexture"),rt._colorsTexture!==null&&oe.setValue(C,"batchingColorTexture",rt._colorsTexture,E));let Gt=xt.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&Kt.update(rt,xt,ge),(ee||It.receiveShadow!==rt.receiveShadow)&&(It.receiveShadow=rt.receiveShadow,oe.setValue(C,"receiveShadow",rt.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(Dt.envMap.value=Jt,Dt.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&ut.environment!==null&&(Dt.envMapIntensity.value=ut.environmentIntensity),ee&&(oe.setValue(C,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&pi(Dt,pe),Lt&&gt.fog===!0&&dt.refreshFogUniforms(Dt,Lt),dt.refreshMaterialUniforms(Dt,gt,R,Z,f.state.transmissionRenderTarget[k.id]),dr.upload(C,qe(It),Dt,E)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(dr.upload(C,qe(It),Dt,E),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&oe.setValue(C,"center",rt.center),oe.setValue(C,"modelViewMatrix",rt.modelViewMatrix),oe.setValue(C,"normalMatrix",rt.normalMatrix),oe.setValue(C,"modelMatrix",rt.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){let Ut=gt.uniformsGroups;for(let Me=0,ae=Ut.length;Me<ae;Me++){let be=Ut[Me];$.update(be,ge),$.bind(be,ge)}}return ge}function pi(k,ut){k.ambientLightColor.needsUpdate=ut,k.lightProbe.needsUpdate=ut,k.directionalLights.needsUpdate=ut,k.directionalLightShadows.needsUpdate=ut,k.pointLights.needsUpdate=ut,k.pointLightShadows.needsUpdate=ut,k.spotLights.needsUpdate=ut,k.spotLightShadows.needsUpdate=ut,k.rectAreaLights.needsUpdate=ut,k.hemisphereLights.needsUpdate=ut}function Ii(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(k,ut,xt){wt.get(k.texture).__webglTexture=ut,wt.get(k.depthTexture).__webglTexture=xt;let gt=wt.get(k);gt.__hasExternalTextures=!0,gt.__autoAllocateDepthBuffer=xt===void 0,gt.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),gt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,ut){let xt=wt.get(k);xt.__webglFramebuffer=ut,xt.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(k,ut=0,xt=0){O=k,I=ut,N=xt;let gt=!0,rt=null,Lt=!1,Xt=!1;if(k){let Jt=wt.get(k);if(Jt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(C.FRAMEBUFFER,null),gt=!1;else if(Jt.__webglFramebuffer===void 0)E.setupRenderTarget(k);else if(Jt.__hasExternalTextures)E.rebindTextures(k,wt.get(k.texture).__webglTexture,wt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let ct=k.depthTexture;if(Jt.__boundDepthTexture!==ct){if(ct!==null&&wt.has(ct)&&(k.width!==ct.image.width||k.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(k)}}let re=k.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Xt=!0);let j=wt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(j[ut])?rt=j[ut][xt]:rt=j[ut],Lt=!0):k.samples>0&&E.useMultisampledRTT(k)===!1?rt=wt.get(k).__webglMultisampledFramebuffer:Array.isArray(j)?rt=j[xt]:rt=j,T.copy(k.viewport),z.copy(k.scissor),P=k.scissorTest}else T.copy(J).multiplyScalar(R).floor(),z.copy(w).multiplyScalar(R).floor(),P=G;if(St.bindFramebuffer(C.FRAMEBUFFER,rt)&&gt&&St.drawBuffers(k,rt),St.viewport(T),St.scissor(z),St.setScissorTest(P),Lt){let Jt=wt.get(k.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Jt.__webglTexture,xt)}else if(Xt){let Jt=wt.get(k.texture),re=ut||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Jt.__webglTexture,xt||0,re)}m=-1},this.readRenderTargetPixels=function(k,ut,xt,gt,rt,Lt,Xt){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=wt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Xt!==void 0&&(Qt=Qt[Xt]),Qt){St.bindFramebuffer(C.FRAMEBUFFER,Qt);try{let Jt=k.texture,re=Jt.format,j=Jt.type;if(!Mt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(j)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=k.width-gt&&xt>=0&&xt<=k.height-rt&&C.readPixels(ut,xt,gt,rt,te.convert(re),te.convert(j),Lt)}finally{let Jt=O!==null?wt.get(O).__webglFramebuffer:null;St.bindFramebuffer(C.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(k,ut,xt,gt,rt,Lt,Xt){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=wt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Xt!==void 0&&(Qt=Qt[Xt]),Qt){let Jt=k.texture,re=Jt.format,j=Jt.type;if(!Mt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(j))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ut>=0&&ut<=k.width-gt&&xt>=0&&xt<=k.height-rt){St.bindFramebuffer(C.FRAMEBUFFER,Qt);let ct=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ct),C.bufferData(C.PIXEL_PACK_BUFFER,Lt.byteLength,C.STREAM_READ),C.readPixels(ut,xt,gt,rt,te.convert(re),te.convert(j),0);let _t=O!==null?wt.get(O).__webglFramebuffer:null;St.bindFramebuffer(C.FRAMEBUFFER,_t);let At=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await xd(C,At,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ct),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Lt),C.deleteBuffer(ct),C.deleteSync(At),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,ut=null,xt=0){k.isTexture!==!0&&(qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ut=arguments[0]||null,k=arguments[1]);let gt=Math.pow(2,-xt),rt=Math.floor(k.image.width*gt),Lt=Math.floor(k.image.height*gt),Xt=ut!==null?ut.x:0,Qt=ut!==null?ut.y:0;E.setTexture2D(k,0),C.copyTexSubImage2D(C.TEXTURE_2D,xt,0,0,Xt,Qt,rt,Lt),St.unbindTexture()},this.copyTextureToTexture=function(k,ut,xt=null,gt=null,rt=0){k.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture function signature has changed."),gt=arguments[0]||null,k=arguments[1],ut=arguments[2],rt=arguments[3]||0,xt=null);let Lt,Xt,Qt,Jt,re,j,ct,_t,At,Ot=k.isCompressedTexture?k.mipmaps[rt]:k.image;xt!==null?(Lt=xt.max.x-xt.min.x,Xt=xt.max.y-xt.min.y,Qt=xt.isBox3?xt.max.z-xt.min.z:1,Jt=xt.min.x,re=xt.min.y,j=xt.isBox3?xt.min.z:0):(Lt=Ot.width,Xt=Ot.height,Qt=Ot.depth||1,Jt=0,re=0,j=0),gt!==null?(ct=gt.x,_t=gt.y,At=gt.z):(ct=0,_t=0,At=0);let qt=te.convert(ut.format),zt=te.convert(ut.type),It;ut.isData3DTexture?(E.setTexture3D(ut,0),It=C.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(E.setTexture2DArray(ut,0),It=C.TEXTURE_2D_ARRAY):(E.setTexture2D(ut,0),It=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,ut.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,ut.unpackAlignment);let fe=C.getParameter(C.UNPACK_ROW_LENGTH),$t=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ge=C.getParameter(C.UNPACK_SKIP_PIXELS),me=C.getParameter(C.UNPACK_SKIP_ROWS),ee=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ot.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ot.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Jt),C.pixelStorei(C.UNPACK_SKIP_ROWS,re),C.pixelStorei(C.UNPACK_SKIP_IMAGES,j);let pe=k.isDataArrayTexture||k.isData3DTexture,oe=ut.isDataArrayTexture||ut.isData3DTexture;if(k.isRenderTargetTexture||k.isDepthTexture){let Dt=wt.get(k),Gt=wt.get(ut),Ut=wt.get(Dt.__renderTarget),Me=wt.get(Gt.__renderTarget);St.bindFramebuffer(C.READ_FRAMEBUFFER,Ut.__webglFramebuffer),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ae=0;ae<Qt;ae++)pe&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,wt.get(k).__webglTexture,rt,j+ae),k.isDepthTexture?(oe&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,wt.get(ut).__webglTexture,rt,At+ae),C.blitFramebuffer(Jt,re,Lt,Xt,ct,_t,Lt,Xt,C.DEPTH_BUFFER_BIT,C.NEAREST)):oe?C.copyTexSubImage3D(It,rt,ct,_t,At+ae,Jt,re,Lt,Xt):C.copyTexSubImage2D(It,rt,ct,_t,At+ae,Jt,re,Lt,Xt);St.bindFramebuffer(C.READ_FRAMEBUFFER,null),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else oe?k.isDataTexture||k.isData3DTexture?C.texSubImage3D(It,rt,ct,_t,At,Lt,Xt,Qt,qt,zt,Ot.data):ut.isCompressedArrayTexture?C.compressedTexSubImage3D(It,rt,ct,_t,At,Lt,Xt,Qt,qt,Ot.data):C.texSubImage3D(It,rt,ct,_t,At,Lt,Xt,Qt,qt,zt,Ot):k.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,rt,ct,_t,Lt,Xt,qt,zt,Ot.data):k.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,rt,ct,_t,Ot.width,Ot.height,qt,Ot.data):C.texSubImage2D(C.TEXTURE_2D,rt,ct,_t,Lt,Xt,qt,zt,Ot);C.pixelStorei(C.UNPACK_ROW_LENGTH,fe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,$t),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ge),C.pixelStorei(C.UNPACK_SKIP_ROWS,me),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ee),rt===0&&ut.generateMipmaps&&C.generateMipmap(It),St.unbindTexture()},this.copyTextureToTexture3D=function(k,ut,xt=null,gt=null,rt=0){return k.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),xt=arguments[0]||null,gt=arguments[1]||null,k=arguments[2],ut=arguments[3],rt=arguments[4]||0),qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,ut,xt,gt,rt)},this.initRenderTarget=function(k){wt.get(k).__webglFramebuffer===void 0&&E.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?E.setTextureCube(k,0):k.isData3DTexture?E.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?E.setTexture2DArray(k,0):E.setTexture2D(k,0),St.unbindTexture()},this.resetState=function(){I=0,N=0,O=null,St.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var ki=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ns=class extends Gn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=jn,h=jn,p,u){super(null,o,a,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class extends En{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new ue,lu=new ue,Oo=[],hu=new es,vg=new ue,Gr=new Oe,Wr=new Ds,ns=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),hu.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Wr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),lu.multiplyMatrices(n,ar),Gr.matrixWorld=lu,Gr.raycast(t,Oo);for(let o=0,a=Oo.length;o<a;o++){let c=Oo[o];c.instanceId=r,c.object=this,e.push(c)}Oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(s*this.count),s,this.count,oo,Ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Fs=class extends Gn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ft:new Q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new Q,s=[],r=[],o=[],a=new Q,c=new ue;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new Q)}r[0]=new Q,o[0]=new Q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(bn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(bn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends fi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*p+this.aX,l=u*p+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wl=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+p)+(c-a)/p;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Bo=new Q,yc=new Kl,_c=new Kl,Mc=new Kl,to=class extends fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),l=Bo);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(p),d),M=Math.pow(p.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);M<1e-4&&(M=1),g<1e-4&&(g=M),x<1e-4&&(x=M),yc.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,g,M,x),_c.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,g,M,x),Mc.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,g,M,x)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),_c.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),Mc.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(yc.calc(c),_c.calc(c),Mc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function xg(i,t){let e=1-i;return e*e*t}function yg(i,t){return 2*(1-i)*i*t}function _g(i,t){return i*i*t}function Zr(i,t,e,n){return xg(i,t)+yg(i,e)+_g(i,n)}function Mg(i,t){let e=1-i;return e*e*e*t}function bg(i,t){let e=1-i;return 3*e*e*i*t}function Sg(i,t){return 3*(1-i)*i*i*t}function wg(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return Mg(i,t)+bg(i,e)+Sg(i,n)+wg(i,s)}var la=class extends fi{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},El=class extends fi{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y),Kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends fi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends fi{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends fi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends fi{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(uu(a,c.x,l.x,h.x,p.x),uu(a,c.y,l.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:to,CubicBezierCurve:la,CubicBezierCurve3:El,EllipseCurve:Qr,LineCurve:ha,LineCurve3:Tl,QuadraticBezierCurve:ua,QuadraticBezierCurve3:fa,SplineCurve:da}),Al=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pa[s.type]().fromJSON(s))}return this}},ma=class extends Al{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new la(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Qr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Mr=class i extends pn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Q,h=new Ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let d=n+p/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},is=class i extends pn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],g=0,M=[],x=n/2,f=0;A(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2));function A(){let v=new Q,L=new Q,I=0,N=(e-t)/n;for(let O=0;O<=r;O++){let m=[],y=O/r,T=y*(e-t)+t;for(let z=0;z<=s;z++){let P=z/s,D=P*c+a,W=Math.sin(D),U=Math.cos(D);L.x=T*W,L.y=-y*n+x,L.z=T*U,p.push(L.x,L.y,L.z),v.set(W,N,U).normalize(),u.push(v.x,v.y,v.z),d.push(P,1-y),m.push(g++)}M.push(m)}for(let O=0;O<s;O++)for(let m=0;m<r;m++){let y=M[m][O],T=M[m+1][O],z=M[m+1][O+1],P=M[m][O+1];(t>0||m!==0)&&(h.push(y,T,P),I+=3),(e>0||m!==r-1)&&(h.push(T,z,P),I+=3)}l.addGroup(f,I,0),f+=I}function _(v){let L=g,I=new Ft,N=new Q,O=0,m=v===!0?t:e,y=v===!0?1:-1;for(let z=1;z<=s;z++)p.push(0,x*y,0),u.push(0,y,0),d.push(.5,.5),g++;let T=g;for(let z=0;z<=s;z++){let D=z/s*c+a,W=Math.cos(D),U=Math.sin(D);N.x=m*U,N.y=x*y,N.z=m*W,p.push(N.x,N.y,N.z),u.push(0,y,0),I.x=W*.5+.5,I.y=U*.5*y+.5,d.push(I.x,I.y),g++}for(let z=0;z<s;z++){let P=L+z,D=T+z;v===!0?h.push(D,D+1,P):h.push(D+1,D,P),O+=3}l.addGroup(f,O,v===!0?1:2),f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ss=class extends ma{constructor(t){super(t),this.uuid=Er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}},Eg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,p,u,d;if(n&&(r=Pg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)p=i[g],u=i[g+1],p<a&&(a=p),u<c&&(c=u),p>l&&(l=p),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return eo(r,o,e,a,c,d,0),o}};function zu(i,t,e,n,s){let r,o;if(s===Hg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=fu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=fu(r,i[r],i[r+1],o);return o&&Sa(o,o.next)&&(io(o),o=o.next),o}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Sa(e,e.next)||Qe(e.prev,e,e.next)===0)){if(io(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function eo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ng(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Ag(i,n,s,r):Tg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),io(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Rg(zs(i),t,e),eo(i,t,e,n,s,r,2)):o===2&&Cg(i,t,e,n,s,r):eo(zs(i),t,e,n,s,r,1);break}}}function Tg(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,p=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=p&&g.y<=d&&lr(s,a,r,c,o,l,g.x,g.y)&&Qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ag(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,p=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<p?h<u?h:u:p<u?p:u,M=a>c?a>l?a:l:c>l?c:l,x=h>p?h>u?h:u:p>u?p:u,f=Rl(d,g,t,e,n),A=Rl(M,x,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=f&&v&&v.z<=A;){if(_.x>=d&&_.x<=M&&_.y>=g&&_.y<=x&&_!==s&&_!==o&&lr(a,h,c,p,l,u,_.x,_.y)&&Qe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=M&&v.y>=g&&v.y<=x&&v!==s&&v!==o&&lr(a,h,c,p,l,u,v.x,v.y)&&Qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=f;){if(_.x>=d&&_.x<=M&&_.y>=g&&_.y<=x&&_!==s&&_!==o&&lr(a,h,c,p,l,u,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=A;){if(v.x>=d&&v.x<=M&&v.y>=g&&v.y<=x&&v!==s&&v!==o&&lr(a,h,c,p,l,u,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Rg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Sa(s,r)&&ku(s,n,n.next,r)&&no(s,r)&&no(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),io(n),io(n.next),n=i=r),n=n.next}while(n!==i);return zs(n)}function Cg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kg(o,a)){let c=Ou(o,a);o=zs(o,o.next),c=zs(c,c.next),eo(o,t,e,n,s,r,0),eo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pg(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=zu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(zg(l));for(s.sort(Ig),r=0;r<s.length;r++)e=Lg(s[r],e);return e}function Ig(i,t){return i.x-t.x}function Lg(i,t){let e=Dg(i,t);if(!e)return t;let n=Ou(e,i);return zs(n,n.next),zs(e,e.next)}function Dg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,p;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&lr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(p=Math.abs(o-e.y)/(r-e.x),no(e,i)&&(p<h||p===h&&(e.x>s.x||e.x===s.x&&Ug(s,e)))&&(s=e,h=p)),e=e.next;while(e!==a);return s}function Ug(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function Ng(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fg(s)}function Fg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function kg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Og(i,t)&&(no(i,t)&&no(t,i)&&Bg(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||Sa(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Sa(i,t){return i.x===t.x&&i.y===t.y}function ku(i,t,e,n){let s=Vo(Qe(i,t,e)),r=Vo(Qe(i,t,n)),o=Vo(Qe(e,n,i)),a=Vo(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Ho(i,e,t)||r===0&&Ho(i,n,t)||o===0&&Ho(e,i,n)||a===0&&Ho(e,t,n))}function Ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vo(i){return i>0?1:i<0?-1:0}function Og(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ku(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function no(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function Bg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ou(i,t){let e=new Cl(i.i,i.x,i.y),n=new Cl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fu(i,t,e,n){let s=new Cl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];du(t),pu(n,t);let o=t.length;e.forEach(du);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,pu(n,e[c]);let a=Eg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function du(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var br=class i extends pn{constructor(t=new ss([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Vg,_,v=!1,L,I,N,O;f&&(_=f.getSpacedPoints(h),v=!0,u=!1,L=f.computeFrenetFrames(h,!1),I=new Q,N=new Q,O=new Q),u||(x=0,d=0,g=0,M=0);let m=a.extractPoints(l),y=m.shape,T=m.holes;if(!yi.isClockWise(y)){y=y.reverse();for(let B=0,H=T.length;B<H;B++){let C=T[B];yi.isClockWise(C)&&(T[B]=C.reverse())}}let P=yi.triangulateShape(y,T),D=y;for(let B=0,H=T.length;B<H;B++){let C=T[B];y=y.concat(C)}function W(B,H,C){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(H,C)}let U=y.length,Z=P.length;function R(B,H,C){let ft,ht,Mt,St=B.x-H.x,Nt=B.y-H.y,wt=C.x-B.x,E=C.y-B.y,b=St*St+Nt*Nt,et=St*E-Nt*wt;if(Math.abs(et)>Number.EPSILON){let st=Math.sqrt(b),mt=Math.sqrt(wt*wt+E*E),at=H.x-Nt/st,Tt=H.y+St/st,dt=C.x-E/mt,yt=C.y+wt/mt,Pt=((dt-at)*E-(yt-Tt)*wt)/(St*E-Nt*wt);ft=at+St*Pt-B.x,ht=Tt+Nt*Pt-B.y;let lt=ft*ft+ht*ht;if(lt<=2)return new Ft(ft,ht);Mt=Math.sqrt(lt/2)}else{let st=!1;St>Number.EPSILON?wt>Number.EPSILON&&(st=!0):St<-Number.EPSILON?wt<-Number.EPSILON&&(st=!0):Math.sign(Nt)===Math.sign(E)&&(st=!0),st?(ft=-Nt,ht=St,Mt=Math.sqrt(b)):(ft=St,ht=Nt,Mt=Math.sqrt(b/2))}return new Ft(ft/Mt,ht/Mt)}let X=[];for(let B=0,H=D.length,C=H-1,ft=B+1;B<H;B++,C++,ft++)C===H&&(C=0),ft===H&&(ft=0),X[B]=R(D[B],D[C],D[ft]);let q=[],J,w=X.concat();for(let B=0,H=T.length;B<H;B++){let C=T[B];J=[];for(let ft=0,ht=C.length,Mt=ht-1,St=ft+1;ft<ht;ft++,Mt++,St++)Mt===ht&&(Mt=0),St===ht&&(St=0),J[ft]=R(C[ft],C[Mt],C[St]);q.push(J),w=w.concat(J)}for(let B=0;B<x;B++){let H=B/x,C=d*Math.cos(H*Math.PI/2),ft=g*Math.sin(H*Math.PI/2)+M;for(let ht=0,Mt=D.length;ht<Mt;ht++){let St=W(D[ht],X[ht],ft);Y(St.x,St.y,-C)}for(let ht=0,Mt=T.length;ht<Mt;ht++){let St=T[ht];J=q[ht];for(let Nt=0,wt=St.length;Nt<wt;Nt++){let E=W(St[Nt],J[Nt],ft);Y(E.x,E.y,-C)}}}let G=g+M;for(let B=0;B<U;B++){let H=u?W(y[B],w[B],G):y[B];v?(N.copy(L.normals[0]).multiplyScalar(H.x),I.copy(L.binormals[0]).multiplyScalar(H.y),O.copy(_[0]).add(N).add(I),Y(O.x,O.y,O.z)):Y(H.x,H.y,0)}for(let B=1;B<=h;B++)for(let H=0;H<U;H++){let C=u?W(y[H],w[H],G):y[H];v?(N.copy(L.normals[B]).multiplyScalar(C.x),I.copy(L.binormals[B]).multiplyScalar(C.y),O.copy(_[B]).add(N).add(I),Y(O.x,O.y,O.z)):Y(C.x,C.y,p/h*B)}for(let B=x-1;B>=0;B--){let H=B/x,C=d*Math.cos(H*Math.PI/2),ft=g*Math.sin(H*Math.PI/2)+M;for(let ht=0,Mt=D.length;ht<Mt;ht++){let St=W(D[ht],X[ht],ft);Y(St.x,St.y,p+C)}for(let ht=0,Mt=T.length;ht<Mt;ht++){let St=T[ht];J=q[ht];for(let Nt=0,wt=St.length;Nt<wt;Nt++){let E=W(St[Nt],J[Nt],ft);v?Y(E.x,E.y+_[h-1].y,_[h-1].x+C):Y(E.x,E.y,p+C)}}}S(),F();function S(){let B=s.length/3;if(u){let H=0,C=U*H;for(let ft=0;ft<Z;ft++){let ht=P[ft];ot(ht[2]+C,ht[1]+C,ht[0]+C)}H=h+x*2,C=U*H;for(let ft=0;ft<Z;ft++){let ht=P[ft];ot(ht[0]+C,ht[1]+C,ht[2]+C)}}else{for(let H=0;H<Z;H++){let C=P[H];ot(C[2],C[1],C[0])}for(let H=0;H<Z;H++){let C=P[H];ot(C[0]+U*h,C[1]+U*h,C[2]+U*h)}}n.addGroup(B,s.length/3-B,0)}function F(){let B=s.length/3,H=0;V(D,H),H+=D.length;for(let C=0,ft=T.length;C<ft;C++){let ht=T[C];V(ht,H),H+=ht.length}n.addGroup(B,s.length/3-B,1)}function V(B,H){let C=B.length;for(;--C>=0;){let ft=C,ht=C-1;ht<0&&(ht=B.length-1);for(let Mt=0,St=h+x*2;Mt<St;Mt++){let Nt=U*Mt,wt=U*(Mt+1),E=H+ft+Nt,b=H+ht+Nt,et=H+ht+wt,st=H+ft+wt;nt(E,b,et,st)}}}function Y(B,H,C){c.push(B),c.push(H),c.push(C)}function ot(B,H,C){it(B),it(H),it(C);let ft=s.length/3,ht=A.generateTopUV(n,s,ft-3,ft-2,ft-1);tt(ht[0]),tt(ht[1]),tt(ht[2])}function nt(B,H,C,ft){it(B),it(H),it(ft),it(H),it(C),it(ft);let ht=s.length/3,Mt=A.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);tt(Mt[0]),tt(Mt[1]),tt(Mt[3]),tt(Mt[1]),tt(Mt[2]),tt(Mt[3])}function it(B){s.push(c[B*3+0]),s.push(c[B*3+1]),s.push(c[B*3+2])}function tt(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pa[s.type]().fromJSON(s)),new i(n,t.options)}},Vg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Ft(r,o),new Ft(a,c),new Ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],p=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],M=t[r*3],x=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ft(o,1-c),new Ft(l,1-p),new Ft(u,1-g),new Ft(M,1-f)]:[new Ft(a,1-c),new Ft(h,1-p),new Ft(d,1-g),new Ft(x,1-f)]}};function Gg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var so=class i extends pn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],p=t,u=(e-t)/s,d=new Q,g=new Ft;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let f=r+x/n*o;d.x=p*Math.cos(f),d.y=p*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}p+=u}for(let M=0;M<s;M++){let x=M*(n+1);for(let f=0;f<n;f++){let A=f+x,_=A,v=A+n+1,L=A+n+2,I=A+1;a.push(_,v,I),a.push(v,L,I)}}this.setIndex(a),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ga=class i extends pn{constructor(t=new ss([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(o,2));function l(h){let p=s.length/3,u=h.extractPoints(e),d=u.shape,g=u.holes;yi.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,f=g.length;x<f;x++){let A=g[x];yi.isClockWise(A)===!0&&(g[x]=A.reverse())}let M=yi.triangulateShape(d,g);for(let x=0,f=g.length;x<f;x++){let A=g[x];d=d.concat(A)}for(let x=0,f=d.length;x<f;x++){let A=d[x];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let x=0,f=M.length;x<f;x++){let A=M[x],_=A[0]+p,v=A[1]+p,L=A[2]+p;n.push(_,v,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Wg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ro=class i extends pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new Q,u=new Q,d=[],g=[],M=[],x=[];for(let f=0;f<=n;f++){let A=[],_=f/n,v=0;f===0&&o===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){let I=L/e;p.x=-t*Math.cos(s+I*r)*Math.sin(o+_*a),p.y=t*Math.cos(o+_*a),p.z=t*Math.sin(s+I*r)*Math.sin(o+_*a),g.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),x.push(I+v,1-_),A.push(l++)}h.push(A)}for(let f=0;f<n;f++)for(let A=0;A<e;A++){let _=h[f][A+1],v=h[f][A],L=h[f+1][A],I=h[f+1][A+1];(f!==0||o>0)&&d.push(_,v,I),(f!==n-1||c<Math.PI)&&d.push(v,L,I)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(M,3)),this.setAttribute("uv",new Se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var va=class i extends pn{constructor(t=new fa(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Q,c=new Q,l=new Ft,h=new Q,p=[],u=[],d=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2));function M(){for(let _=0;_<e;_++)x(_);x(r===!1?e:0),A(),f()}function x(_){h=t.getPointAt(_/e,h);let v=o.normals[_],L=o.binormals[_];for(let I=0;I<=s;I++){let N=I/s*Math.PI*2,O=Math.sin(N),m=-Math.cos(N);c.x=m*v.x+O*L.x,c.y=m*v.y+O*L.y,c.z=m*v.z+O*L.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,p.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let L=(s+1)*(_-1)+(v-1),I=(s+1)*_+(v-1),N=(s+1)*_+v,O=(s+1)*(_-1)+v;g.push(L,I,O),g.push(I,N,O)}}function A(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)l.x=_/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Go(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pl=class extends Sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:r=t,a=2*e-n;break;case gh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:o=t,c=2*n-e;break;case gh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),M=g*g,x=M*g,f=-u*x+2*u*M-u*g,A=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*g+1,_=(-1-d)*x+(1.5+d)*M+.5*g,v=d*x-d*M;for(let L=0;L!==a;++L)r[L]=f*o[h+L]+A*o[l+L]+_*o[c+L]+v*o[p+L];return r}},Il=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},Ll=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Go(e,this.TimeBufferType),this.values=Go(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Go(t.times,Array),values:Go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&qg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,d=p+n;for(let g=0;g!==n;++g){let M=e[p+g];if(M!==e[u+g]||M!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=rl;var ks=class extends Si{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Jo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Si{};Dl.prototype.ValueTypeName="color";var Ul=class extends Si{};Ul.prototype.ValueTypeName="number";var Nl=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)_n.slerpFlat(r,0,o,l-a,o,l,c);return r}},xa=class extends Si{InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Si{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Jo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Si{};Fl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],g=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Xg=new zl,kl=class{constructor(t){this.manager=t!==void 0?t:Xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Jl="\\[\\]\\.:\\/",Yg=new RegExp("["+Jl+"]","g"),$l="[^"+Jl+"]",Zg="[^"+Jl.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",$l),Jg=/(WCOD+)?/.source.replace("WCOD",Zg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),Qg=new RegExp("^"+Kg+Jg+$g+jg+"$"),tv=["material","materials","bones","map"],Ol=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(t){let e=Qg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Ol;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Zt=(i,t,e)=>Math.min(e,Math.max(t,i)),Tn=(i,t,e)=>i+(t-i)*e,we=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Bs=i=>Math.atan2(Math.sin(i),Math.cos(i)),ev={mass:242,wheelbase:1.357,a:.72,b:.637,inertia:62,rWheel:.306,gears:[2.667,1.857,1.421,1.143,.93,.76],vmax:50.55555555555556,primary:2.667,final:3,muF:1.62,muFGrip:1.86,muGrip:2.1,muSlide:1.14};function nv(i){if(i>10200)return 0;let t=i/1e3,e=22+15*Math.sin(Zt((t-1.5)/5.5,0,1)*Math.PI/2);return t<7?e:37-.75*(t-7)**2}var wa=class{constructor(t){this.world=t,this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,y:this.world.height(t,e,99),yaw:n,vx:0,vz:0,vy:0,r:0,steer:0,delta:0,lean:0,leanV:0,pitch:0,pitchV:0,susp:0,suspV:0,foot:1,footSide:1,beta:0,gear:0,rpm:1600,throttle:0,shiftT:0,drift:0,slide:0,air:0,wheelF:0,wheelR:0,spinR:0,ax:0,az:0,aLong:0,aLat:0,slopePitch:0,impact:0,landed:0,grounded:!0,speed:0,up:0,upV:0,nose:0,hop:!1,wasUp:0,jumped:0,jx:t,jz:e,thump:0,loose:0,sliding:!1,kick:0,offT:9,onT:0,calmT:0,kickDir:0,cue:this.cue||0,donut:0,spun:0,burn:0,skid:0,skidT:0,sit:0,sitT:9,sitS:this.sitS||1,brk:0,brkS:this.brkS||1})}get kmh(){return this.speed*3.6}step(t,e){let n=ev,s=Math.max(1,Math.ceil(t/(1/120)));this.impact=0,this.landed=0,this.jumped=0,this.thump=0;for(let r=0;r<s;r++)this.sub(t/s,e,n)}sub(t,e,n){let s=this.world,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.vx*r+this.vz*o,c=this.vx*o-this.vz*r,l=Math.hypot(a,c),h=Math.abs(a);this.throttle=we(this.throttle,e.gas,e.gas>this.throttle?5:10,t);let p=Tn(Tn(3.1,1.9,Zt(l/32,0,1)),3.8,this.loose),u=-e.steer-this.steer;this.steer+=Zt(u*(1-Math.exp(-6*t)),-p*t,p*t);let d=Math.abs(this.steer)>.22&&Math.abs(e.steer)>.25;e.gas<.15?(this.offT=this.onT>.25||this.offT>0?this.offT+t:9,this.onT>.25&&(this.offT=t),this.onT=0):(!this.sliding&&this.onT===0&&this.offT>.05&&this.offT<1.3&&d&&this.grounded&&e.brake<.3&&(this.sliding=!0,this.kick=Zt(l/7,0,1),this.calmT=0,this.kickDir=Math.sign(this.steer),this.cue++),this.offT=0,this.onT+=t);let g=this.grounded&&this.up<.1&&!this.donut&&e.gas<.3?Zt((e.brake-.45)/.35,0,1)*Zt((l-3.5)/4,0,1)*(a>0?1:0):0;!this.sliding&&this.skid>.25&&Math.abs(this.beta)>.2&&e.gas>.4&&e.brake<.3&&l>6&&d&&(this.sliding=!0,this.kick=.15,this.calmT=0,this.kickDir=Math.sign(this.steer),this.cue++),this.sitT+=t,(this.sitT>.38||!this.grounded)&&(this.sit=we(this.sit,0,this.grounded?3.4:12,t)),this.sit>.3&&Math.abs(this.steer)>.2&&(this.sitS=-Math.sign(this.steer)),this.brk<.03&&g>.1?this.brkS=Math.abs(this.steer)>.08?-Math.sign(this.steer):-this.brkS:Math.abs(this.steer)>.2&&(this.brkS=-Math.sign(this.steer)),this.brk=we(this.brk,g,g>this.brk?7:6,t);let M=Math.max(g,this.grounded?this.sit*.95*Zt((l-3)/4,0,1):0);if(this.skid=we(this.skid,M,M>this.skid?9:5,t),this.skidT=this.skid>.05?this.skidT+t:0,this.burn=e.gas>.5&&e.brake>.5&&l<8&&this.grounded?1:0,this.burn&&d&&!this.sliding&&(this.sliding=!0,this.kick=0,this.calmT=0,this.cue++),this.sliding){let H=Math.abs(this.beta);this.calmT=this.kick<.05&&H<.12&&this.donut<.2?this.calmT+t:0,(this.offT>.55||this.calmT>.35||l<4.5&&!d||!this.grounded&&this.air>.4)&&(this.sliding=!1)}let x=Zt((Math.abs(this.steer)-.74)/.18,0,1),f=this.sliding&&this.throttle>.3&&x>.3&&l<9.5&&this.grounded;this.donut=f?Math.min(1,this.donut+t*1.7):Math.max(0,this.donut-t*3.2),this.kick=Math.max(0,this.kick-t/.55),this.loose=we(this.loose,this.sliding?1:0,this.sliding?14:3.2,t);let A=n.gears[this.gear]*n.primary*n.final,_=Math.max(a,0)/n.rWheel*A*9.549,v=this.slide*this.throttle*1800+(this.donut+this.burn)*this.throttle*4200+(this.gear===0?this.throttle*2600*Zt(1-h/6,0,1):0);this.rpm=we(this.rpm,Zt(_+v,1600,10300),22,t),this.shiftT=Math.max(0,this.shiftT-t),this.shiftT||(_>9300&&this.gear<5?(this.gear++,this.shiftT=.16):this.gear>0&&_<5200-(1-this.throttle)*1200&&(this.gear--,this.shiftT=.1));let L=l>2?Math.atan2(c,Math.max(h,.5))*Math.sign(a||1):0;this.beta=L;let I=14.8+2.4*this.slide,N=Math.min(.62,Math.atan(n.wheelbase*I/Math.max(l*l,4))+Tn(.05,.1,this.loose)),O=Zt(L*Tn(.35,.95,this.loose),-.85,.85),m=Zt(this.steer*N*(1-.5*Zt(this.up/.12,0,1))+(l>3?O:0),-.95,.95);this.delta=we(this.delta,Tn(m,this.steer*.62,this.donut),14,t);let y=Zt(e.lift||0,-1,1),T=Math.max(0,y)*Tn(.2,.58,this.throttle)*Zt((l-1.5)/4,0,1)*(1-e.brake)*(1-this.slide)*(1-this.donut)*(1-.8*this.sit);this.hop&&this.grounded&&(T*=.35),this.grounded||(T=Zt(.1+y*.42+this.vy*.012,-.3,.55));let z=this.grounded?6.2:4.6;this.upV+=((T-this.up)*z*z-this.upV*2*.72*z)*t,this.up+=this.upV*t,this.grounded&&this.up<0&&(this.upV<-.5&&(this.thump=Math.max(this.thump,-this.upV),this.suspV+=Zt(this.upV*.5,-1.2,0)),this.up=0,this.upV=Math.max(0,this.upV));let P=Zt(this.up/.12,0,1),D=0,W=0,U=0,Z=0;if(this.grounded){let H=n.mass*9.81*n.b/n.wheelbase,C=n.mass*9.81*n.a/n.wheelbase,ft=Zt(this.aLong*n.mass*.33,-C*.8,H*.75),ht=H-ft,Mt=C+ft;Z=this.shiftT?0:nv(this.rpm)*A/n.rWheel*this.throttle*.94*(1+.55*Zt((a-22)/18,0,1)),a>n.vmax&&(Z=0);let St=e.brake*.35*(1-this.donut),Nt=Tn(n.muFGrip,n.muF,this.loose)*s.grip,wt=Tn(n.muGrip,n.muSlide,this.loose)*s.grip,E=-e.brake*(1-P)*(1-this.donut)*Nt*ht*.8*Math.sign(a),b=Math.min(Z,wt*Mt*.93)-St*wt*Mt*.55*Math.sign(a),et=(1-this.throttle)*130*Zt((h-2)/6,0,1)*Math.sign(a);b-=et;let st=Math.atan2(c+n.a*this.r,Math.max(h,1.5))-this.delta*Math.sign(a||1),mt=Math.atan2(c-n.b*this.r,Math.max(h,1.5)),at=(jt,te,Vt)=>Math.sin(Vt*Math.atan(te*jt)),Tt=Zt(b/(wt*Mt),-1,1),dt=Math.sqrt(Math.max(.1,1-Tt*Tt*.95));dt=Tn(Math.max(dt,.86),dt,this.loose)*(1-.45*this.kick*this.loose)*(1-.5*this.skid);let yt=-Nt*ht*at(st,11,1.35)*Math.sqrt(1-.5*e.brake**2)*Zt(h/3,0,1),Pt=-wt*Mt*dt*at(mt,9,1.42),lt=.27*l*l+26,Et=Math.cos(this.delta),Ct=Math.sin(this.delta);if(D=(b+E*Et-yt*Ct*.55)/n.mass,W=(Pt+yt*Et)/n.mass,U=(n.a*yt*Et-n.b*Pt)/n.inertia,U-=(this.r-a*Math.tan(this.delta)/n.wheelbase*Zt(60/Math.max(l*l,60),0,1))*1.5*(1-this.loose),this.kick>0&&l>5&&(U+=this.kickDir*this.kick*11),l>.3&&(D-=lt/n.mass*a/l,W-=lt/n.mass*c/l),this.slide>.05&&l>5){let jt=this.slide*this.throttle*(4.6+3.2*Math.abs(this.steer)*Zt((l-9)/7,0,1))/l;D+=a*jt,W+=c*jt}let Kt=Math.max(0,Math.abs(L)-1.2);if(l>4&&(U+=Math.sign(L)*Kt*42-this.r*(1.7+Kt*5)),this.slide>.02&&l>5){let jt=Math.sign(L),te=Zt(-this.steer*jt,-1,1),Vt=Zt(this.throttle*1.5,0,1)*this.loose,$=jt*Zt((te>0?.1+.96*te**.7:.1+.3*te)*Vt,0,1.06),pt=Zt((W*Math.cos(L)-D*Math.sin(L))/l,-1.6,1.6)-Zt(($-L)*5.2,-2.6,2.6);U+=(pt-this.r)*21*this.slide;let bt=-jt*this.slide*Zt(te+.35,0,1)*(5.8+3.2*x);D-=bt*Math.sin(L)*-1*.6,W+=bt*Math.cos(L);let kt=7.5*(1-.55*Zt((l-10)/6,0,1))*x*this.throttle*this.loose/l;D-=a*kt,W-=c*kt}if(this.skid>.02||this.sitT<1.5){let jt=Zt(1-Math.abs(this.steer)*2.2,0,1),te=Math.max(this.sitT<1.5?.45*jt:0,this.skid*(1-this.slide*this.throttle),this.skid*this.sit*(1-this.loose)),Vt=this.brkS*this.brk*(.72+.2*Math.sin(this.skidT*5.2-.8))*jt*Zt((l-2)/7,0,1),$=(W*Math.cos(L)-D*Math.sin(L))*(this.sitT<1.5||this.brk>.05?1:te)*Zt(1-Math.abs(this.steer)*2.2,0,1);W-=$*Math.cos(L),D+=$*Math.sin(L);let Rt=Zt(-this.steer*Tn(1.9,.55,this.sit)+this.sitS*.36*this.sit,-1.18,1.18)+Vt*(1-this.sit)-L*.9*jt*(1-this.sit)*(1-this.brk),pt=Zt((W*Math.cos(L)-D*Math.sin(L))/l,-1.4,1.4);U+=(pt-Zt((Rt-L)*7,-3.8,3.8)-this.r)*22*te}if(l>.5&&a>0){let jt=e.brake*(1-.6*P)*(1-this.donut)*(1-this.throttle)*4.4*Zt(l/3,0,1)*(1-.35*Zt(Math.abs(L)/.9,0,1))/l;D-=a*jt,W-=c*jt}let Bt=s.gradient(this.x,this.z,this.y);D-=9.81*(Bt[0]*r+Bt[1]*o),W-=9.81*(Bt[0]*o-Bt[1]*r),this.slopePitch=we(this.slopePitch,this.hop&&l>2?Zt(Math.atan(this.vy/l),-.5,.55):Math.atan(Bt[0]*r+Bt[1]*o),14,t)}else U=-this.r*1.2,this.slopePitch=we(this.slopePitch,Zt(this.vy*.02,-.35,.3),1.6,t);if(this.aLong=we(this.aLong,D,14,t),this.aLat=we(this.aLat,W,14,t),a+=D*t,c+=W*t,this.r+=U*t,this.donut>0&&this.grounded){let H=Math.sign(this.steer||1)*(1.9+1.7*this.throttle),C=9*this.donut;this.r=we(this.r,H,C,t),a=we(a,Math.abs(H)*.62,C*.6,t),c=we(c,-H*.7,C*.6,t),this.donut>.5&&(this.spun+=Math.abs(this.r)*t)}else this.spun=0;let R=this.grounded?Zt(1-(l-2)/4,0,1)*(1-this.donut):0;R>0&&(this.r=we(this.r,a*Math.tan(this.delta)/n.wheelbase,25*R,t),c=we(c,0,20*R,t)),this.rv<0&&e.brake>.5&&e.gas<.1&&!this.donut&&a<.6?(this.rv=a>this.rv*.35-.05?Math.min(a,-.4):this.rv,this.rv=Math.max(this.rv-2.6*t,-2.1),a=this.rv):(this.rv=0,e.brake>.3&&h<.6&&e.gas<.1&&!this.donut?(a=we(a,0,8,t),this.revT=(this.revT||0)+t,e.brake>.8&&this.revT>.25&&(this.rv=-.4)):this.revT=0),this.r=Zt(this.r,-4,4),this.yaw=Bs(this.yaw+this.r*t);let X=Math.sin(this.yaw),q=Math.cos(this.yaw),J=a*r+c*o,w=a*o-c*r;this.ax=(J-this.vx)/t,this.az=(w-this.vz)/t,this.vx=J,this.vz=w;let G=this.x+this.vx*t,S=this.z+this.vz*t,F=s.height(G,S,this.y),V=0;if(s.car&&(this.hop||this.up>.09||!this.grounded)){let H=s.car(G,S),C=Math.hypot(this.vx,this.vz);if(!this.hop&&H&&this.grounded&&C>4.2){let ft=s.car(G+this.vx/C*.95,S+this.vz/C*.95);ft&&ft.d<.12&&(this.hop=!0,this.thump=Math.max(this.thump,2+C*.1))}if(!this.grounded&&!this.hop&&this.y>1&&(this.hop=!0),this.hop){let ft=H?Zt((1.1-H.d)/1.9,0,1):0,ht=ft>0?1.42*(1-(1-ft)**1.55):0;ht>0&&!this.grounded&&ht>this.y+.75?this.hop=!1:(F=Math.max(F,ht),V=ht),!H&&this.grounded&&this.y<.35&&(this.hop=!1)}}if(F-this.y>.55&&!this.hop){let H=s.wallNormal(G,S,this.y,this.vx,this.vz);this.bounce(H[0],H[1]),G=this.x,S=this.z}else if(this.grounded){let H=(F-this.y)/t;if(F<this.y-.02&&H<this.vy-6*t-1.2||this.hop&&this.y>.9&&H<this.vy*.72&&this.vy>1.5)this.grounded=!1,this.air=0,this.jx=G,this.jz=S,this.hop&&this.vy>0&&(this.vy=Zt(1.6+l*.27+Math.max(0,y)*1,2.4,8.4));else{let C=F-this.y;C>.03&&C<.4&&(this.suspV-=Math.min(2,C*l*1.1)),this.vy=Zt(H,-9,9),this.y=we(this.y,F,60,t)}}this.grounded||(this.air+=t,this.vy-=9.81*1.25*t,this.y+=this.vy*t,this.y<=F&&(this.landed=Math.max(this.landed,-this.vy),this.air>.35&&V<.25?(this.sit=Zt(-this.vy/8,.45,1),this.sitT=0,this.sitS=Math.abs(this.steer)>.15?-Math.sign(this.steer):-this.sitS,this.suspV=-.9-.5*this.sit):this.suspV-=Zt(-this.vy*.8,0,5),this.y=F,this.grounded=!0,this.vy=0,this.air>.35&&(this.jumped=Math.hypot(G-this.jx,S-this.jz)))),this.x=G,this.z=S;for(let H=0;H<2;H++){let C=s.collide(this.x,this.z,.55,this.y,this.hop);if(!C)break;this.x+=C.nx*C.depth,this.z+=C.nz*C.depth,this.bounce(C.nx,C.nz,C.vx||0,C.vz||0)}this.speed=Math.hypot(this.vx,this.vz);let Y=Math.abs(this.beta),ot=this.grounded&&this.speed>5?Zt((Y-.14)/.2,0,1):0;this.slide=we(this.slide,Math.max(ot,this.donut),8,t);let nt=this.aLat*Math.cos(this.beta)-this.aLong*Math.sin(this.beta)*.4,it=Math.atan2(nt,9.81)*Tn(.94,.62,this.slide)+this.steer*.06;it=Zt(it,-.95,.95)*Zt(this.speed/5,0,1),it=Tn(it,this.steer*.46,this.donut),this.grounded||(it=this.steer*.35);let tt=this.grounded&&this.donut<.1&&this.slide<.3&&this.burn<.1&&(this.speed<1.2||this.speed<5&&e.gas<.15);tt&&this.foot<.05&&(this.footSide=this.steer<-.25||this.lean<-.12?-1:1),this.foot=we(this.foot,tt?1:0,tt?6:7,t),it+=this.footSide*.085*this.foot*Zt(1-this.speed/3.2,0,1),this.leanV+=((it-this.lean)*52-this.leanV*12.5)*t,this.lean+=this.leanV*t;let B=Zt(this.aLong*.006,-.05,.03)+Zt(this.aLong-4.8,0,3)*.05*(1-this.slide);this.pitchV+=((B-this.nose)*120-this.pitchV*14)*t,this.nose+=this.pitchV*t,this.pitch=this.nose+this.up,this.suspV+=((-.15*this.sit-this.susp)*Tn(260,110,this.sit)-this.suspV*17)*t,this.susp=Zt(this.susp+this.suspV*t,-.11-.06*this.sit,.06),this.wheelF+=this.speed*Math.sign(a||1)/.293*t,this.spinR=we(this.spinR,a*(1+this.slide*this.throttle*.7)+Math.max(this.donut,this.burn)*this.throttle*15,20,t)*(1-.35*this.skid),this.wheelR+=this.spinR/n.rWheel*t}bounce(t,e,n=0,s=0){let r=(this.vx-n)*t+(this.vz-s)*e;if(r>=0)return;let o=1.28;this.vx-=r*t*o,this.vz-=r*e*o;let a=Zt(1+r*.018,.55,1);this.vx*=a,this.vz*=a,this.impact=Math.max(this.impact,-r);let c=Math.atan2(this.vx,this.vz);this.yaw+=Zt(Bs(c-this.yaw),-.25,.25)*Zt(-r/8,0,1),this.r*=.6}},iv=.956,Ea=class{constructor(){this.aspect=.5,this.fovBase=62,this.snap=!0,this.shake=0,this.t=0}reset(){this.snap=!0}update(t,e,n){t=Math.min(t,.05),this.t+=t;let s=this.aspect>=.8,r=e.donut||0;this.snap&&(Object.assign(this,{yaw:e.yaw,yawV:0,ex:0,ez:0,vx:0,vz:0,roll:0,rollV:0,fov:this.fovBase,y:e.y,dist:s?2.6:3.3,driftK:0,back:1,swing:0,swingV:0,fax:0,faz:0,room:0,hv:0,hb:0,push:0,spin:0,gas0:0}),this.snap=!1),this.driftK=we(this.driftK,e.slide,e.slide>this.driftK?5:2.2,t),this.spin=we(this.spin,r,r>this.spin?3:1.6,t);let o=e.speed>2.5?Math.atan2(e.vx,e.vz):e.yaw,a=e.speed>2.5&&Math.cos(o-e.yaw)<0?e.yaw:o,c=a+Bs(e.yaw-a)*.22,l=Math.max(1,Math.ceil(t/(1/120))),h=t/l,p=Tn(4.2,2.6,this.driftK)*(1-.94*this.spin),u=Tn(3.3,2.5,this.driftK),d=Tn(.62,1.35,this.driftK)*(1-.75*this.spin),g=s?1.15:.8;this.fax=we(this.fax,Zt(e.ax,-16,16),12,t),this.faz=we(this.faz,Zt(e.az,-16,16),12,t);for(let ot=0;ot<l;ot++){this.yawV+=(Bs(c-this.yaw)*p*p-this.yawV*2*.8*Math.max(p,1.4))*h,this.yaw+=this.yawV*h,this.vx+=(-this.ex*u*u-this.vx*2*.6*u-this.fax*d*g)*h,this.vz+=(-this.ez*u*u-this.vz*2*.6*u-this.faz*d*g)*h,this.ex+=this.vx*h,this.ez+=this.vz*h,this.rollV+=((e.lean*Tn(.4,.46,this.driftK)*(1-.7*this.spin)-this.roll)*24-this.rollV*7)*h,this.roll+=this.rollV*h;let nt=this.fax*Math.cos(this.yaw)-this.faz*Math.sin(this.yaw),it=(e.steer||0)*3.2*Zt(e.speed/9,0,1)*(1-.6*this.spin);this.swingV+=((nt*d*1.1+it)*g-this.swing*u*u-this.swingV*2*.62*u)*h,this.swing+=this.swingV*h,this.hv+=(((e.aLong||0)*.016-Zt(e.vy||0,-6,6)*.05-this.hb)*46-this.hv*9)*h,this.hb+=this.hv*h}this.yaw=Bs(this.yaw),this.y=we(this.y,e.y,e.grounded?9:6,t),e.throttle>.5&&this.gas0<.5&&(this.push=1),this.gas0=e.throttle,this.push=Math.max(0,this.push-t*1.5);let M=Math.sin(this.yaw),x=Math.cos(this.yaw),f=this.swing,A=this.ex*M+this.ez*x,_=Zt(e.speed/46,0,1),v=Zt((e.up||0)/.5,0,1),L=e.grounded?0:Zt((e.air||0)*3,0,1);this.fov=we(this.fov,this.fovBase+17*_+4*this.driftK+5*this.push*this.push,4,t);let I=Zt((e.speed-9)/37,0,1)**.85*(1-.8*this.driftK)*(1-.7*v)*(1-L)*(1-.6*(e.skid||0));this.close=we(this.close||0,I,3,t),this.dist=we(this.dist,(s?2.6:3.3)-(s?1.05:1.2)*I+(s?.3:.9)*this.driftK+.55*this.spin+.75*v+1.1*L,4,t);let N=this.dist*iv,O=Math.tan(this.fov*Math.PI/360)*this.aspect*N,m=1.5*Math.max(0,Math.sin(e.lean-this.roll)*Math.sign(f||1)*-1);this.room=we(this.room,m,8,t);let y=Math.max(O*.2,Math.min(O*.86-.25-this.room,O*(s&&f>0?.4:.5))),T=(ot,nt)=>nt*Math.tanh(ot/nt);f=T(f,y),A=A<0?T(A,.55):Math.min(A,.55),this.latOut=f,this.halfW=O,this.shake=Math.max(0,this.shake-t*2.4);let z=this.shake*this.shake*.13+_*_*.006+this.driftK*.004+this.spin*.004,P=Math.sin(this.t*47)+Math.sin(this.t*31.3),D=Math.sin(this.t*53.1)+Math.sin(this.t*38.7);this.pin=we(this.pin??1,this.tight?0:1,this.tight?14:3,t),f*=this.pin,A*=this.pin;let W=e.x+f*x+A*M,U=e.z-f*M+A*x,Z=(s?1.5:1.62)+.12*this.driftK+.45*this.spin+Zt(this.hb,-.22,.2)+.06*this.close,R,X,q=1;this.tight=!0;for(let ot of[1,.8,.62,.46,.3,.14])if(q=ot,!n.solid(W-M*N*ot,U-x*N*ot,.45,this.y+Z)){this.tight=ot<.4;break}this.back=q<this.back?we(this.back,q,14,t):we(this.back,q,3,t),R=W-M*N*this.back,X=U-x*N*this.back;let J=Zt((.5-this.back)/.36,0,1)*1.7,w=n.height(R,X,this.y+1.5),G=ot=>{var nt;return n.car?((nt=n.car(R+M*ot,X+x*ot))==null?void 0:nt.d)??2:2},S=Math.min(G(0),G(.9));this.over=we(this.over||0,Math.max(e.hop?1:0,Zt((.9-S)/.9,0,1)),16,t);let F=Math.max(this.y+Z,w+.6,this.y+Z+(w+1.95-this.y-Z)*this.over)+J,V=this.y+(s?1.1+(.4-(this.air=we(this.air||0,L,6,t))*.62)*Zt(e.speed/26,0,1):1.4)-.16*Math.max(e.skid||0,this.driftK)-Zt(this.hb,-.22,.2)*.9+Zt(e.pitch-.02,0,.12)*1.3,Y=10/(N*this.back);return this.pos=[R+P*z*x,F+D*z,X-P*z*M],this.look=[R+M*10,F+(V-F)*Y+D*z,X+x*10],this}};var sv=`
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
`,rv={asphalt:{rep:2,rough:[.94,.62],nrm:.8,body:`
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
    A=mix(vec3(.7),vec3(1.12),s)*(.7+.4*g)*mix(.45,1.,smoothstep(.0,.14,f.y)*smoothstep(0.,.25,w));`}};function Bu(i,t){let e=new Oe(new bi(2,2));e.frustumCulled=!1;let n=new ki;n.add(e);let s=new zi,r="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",o=(h,p,u)=>{let d=new ln(h,h,{type:p,depthBuffer:!1,wrapS:ms,wrapT:ms,generateMipmaps:!0,minFilter:Jn,magFilter:cn});return d.texture.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),d},a={},c=1,l=8;for(let[h,p]of Object.entries(rv)){let u=o(t,wi),d=o(t,_i),g=new mn({glslVersion:Mi,vertexShader:r,uniforms:{uSeed:{value:c++*13.7}},fragmentShader:sv+`void main(){ vec2 uv=vUv; vec3 A=vec3(1.); float H=0.; ${p.body} o=vec4(A,clamp(H,0.,1.)); }`});e.material=g,i.setRenderTarget(u),i.render(n,s);let M=new mn({glslVersion:Mi,vertexShader:r,uniforms:{t:{value:u.texture},k:{value:p.nrm},r:{value:new Ft(...p.rough)}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; uniform float k; uniform vec2 r;
      float H(vec2 d){ return textureLod(t,vUv+d/float(textureSize(t,0).x),0.).a; }
      void main(){ float s=float(textureSize(t,0).x)/512.;
        float dx=(H(vec2(1,-1)*s)+2.*H(vec2(1,0)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(-1,0)*s)+H(vec2(-1,1)*s));
        float dy=(H(vec2(-1,1)*s)+2.*H(vec2(0,1)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(0,-1)*s)+H(vec2(1,-1)*s));
        vec3 n=normalize(vec3(-vec2(dx,dy)*k*.5,1.));
        float h=H(vec2(0)),oc=0.; for(int i=0;i<16;i++){ float a=float(i)*2.4,q=(1.5+float(i)*.85)*s; oc+=max(H(vec2(cos(a),sin(a))*q)-h,0.); }
        o=vec4(n.xy*.5+.5,mix(r.x,r.y,h),clamp(1.-oc/16.*2.6,.12,1.)); }`});e.material=M,i.setRenderTarget(d),i.render(n,s),a[h]={a:u.texture,b:d.texture,rep:p.rep},g.dispose(),M.dispose()}return i.setRenderTarget(null),a}function Hu(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<150;r++){let o=n()*6.28,a=Math.sqrt(n())*104,c=128+Math.cos(o)*a,l=128+Math.sin(o)*a,h=9+n()*9,p=130+n()*125|0;t.fillStyle=`rgb(${p},${p},${p})`,t.save(),t.translate(c,l),t.rotate(n()*6.28),t.beginPath(),t.moveTo(0,-h),t.quadraticCurveTo(h*.75,-h*.1,0,h),t.quadraticCurveTo(-h*.75,-h*.1,0,-h),t.fill(),t.restore()}let s=new Fs(i);return s.anisotropy=4,s}var jl=["KAFFEBAR","BAKERI","BOKHANDEL","APOTEK","SYKKEL","VINMONOPOL","KINO","FRIS\xD8R","PLATEBAR","FISK & SKALL","HOTELL","BLOMSTER","RAMEN","KL\xC6R","MATHALL","GALLERI","JAZZKJELLER","OPTIKER","BURGER","MUSEUM","BAR","ISKREM","VERKSTED","TEATER"];function Vu(){let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.textAlign="center",t.textBaseline="middle";let e=["#ffd9a0","#ff5a3c","#7fe0ff","#fff4e0","#ffcf3a","#ff7ab0","#9dffcf"];jl.forEach((s,r)=>{let o=r%2*512+256,a=(r>>1)*85.33+42.6,c=['800 52px "Familjen Grotesk",Arial,sans-serif',"italic 700 54px Georgia,serif",'700 50px "Trebuchet MS",Arial,sans-serif'][r%3];t.font=c,t.fillStyle=e[r%e.length];let l=t.measureText(s).width,h=Math.min(1,470/l);t.save(),t.translate(o,a),t.scale(h,1),t.fillText(s,0,2),t.restore()});let n=new Fs(i);return n.anisotropy=8,n.colorSpace=Vn,n}var ni=9,Le=6,nh=-1.1,ov=96,th=84,Gu=3.4,av=["Ullev\xE5lsveien","Pilestredet","Grensen","Karl Johans gate","R\xE5dhusgata","Dronning Eufemias gate","Operagata"],cv=["Bygd\xF8y all\xE9","Drammensveien","Universitetsgata","Akersgata","Kirkegata","Skippergata","Storgata","Torggata","Markveien","Trondheimsveien"],eh=(i,t,e)=>Math.min(e,Math.max(t,i)),ao=20230401,Nn=()=>{ao=ao+1831565813|0;let i=Math.imul(ao^ao>>>15,1|ao);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},Un=(i,t)=>i+(t-i)*Nn(),rs=i=>i[Nn()*i.length|0],Te=i=>{let t=new he(i);return[t.r,t.g,t.b]},Pe=(i,t)=>[i[0]-t[0],i[1]-t[1]],vt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e],Ee=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],Bi=i=>Math.hypot(i[0],i[1]),rn=i=>{let t=Bi(i)||1;return[i[0]/t,i[1]/t]},ii=(i,t)=>{let e=rn(Pe(t,i));return[e[1],-e[0]]},Ve=class{constructor(t){this.attrs=t,this.d={};for(let e in t)this.d[e]=[];this.idx=[],this.n=0}v(t){for(let e in this.attrs){let n=t[e];if(typeof n=="number")this.d[e].push(n);else for(let s=0;s<this.attrs[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.idx.push(t,e,n)}quad(t,e,n,s){this.idx.push(t,e,n,t,n,s)}geo(){let t=new pn;for(let e in this.attrs)t.setAttribute(e,new Se(this.d[e],this.attrs[e]));return t.setIndex(this.idx),t.computeBoundingSphere(),t}},lv={position:3,normal:3,uv:2,aCol:3,aPar:4,aSty:1},Wu={position:3,normal:3,aTyp:1,aCol:3},hv={position:3,normal:3,uv:2,aK:1},lo=()=>new Ve(lv),_e={plaster:0,brick:1,glass:2,barcode:3,funkis:4,palace:5,blind:8,blindBrick:9,tile:10,metal:11,gen:12,emi:13},Xe={asphalt:0,mark:1,rail:2,cobble:3,paving:4,kerb:5,grass:6,marble:7,seabed:8,quay:9};function An(i,t,e,n,s,r){let o=Bi(Pe(e,t));if(o<.05||s-n<.02)return;let a=ii(t,e),c=[a[0],0,a[1]],l=r.col,h=r.sty,p=Math.max(1,Math.round(o/(r.bay||2.7))),u=[o/p,r.fh||3.3,r.floors||5,r.seed||0],d=r.base??n,g=i.v({position:[e[0],n,e[1]],normal:c,uv:[0,n-d],aCol:l,aPar:u,aSty:h});i.v({position:[t[0],n,t[1]],normal:c,uv:[o,n-d],aCol:l,aPar:u,aSty:h}),i.v({position:[t[0],s,t[1]],normal:c,uv:[o,s-d],aCol:l,aPar:u,aSty:h}),i.v({position:[e[0],s,e[1]],normal:c,uv:[0,s-d],aCol:l,aPar:u,aSty:h}),i.quad(g,g+1,g+2,g+3)}function Be(i,t,e){let n=new Q(...t[0]),s=new Q(...t[1]),r=new Q(...t[2]),o=s.clone().sub(n).cross(r.clone().sub(n)).normalize(),a=t;e.up!==void 0&&o.y*e.up<0&&(o.negate(),a=[...t].reverse());let c=new Q(o.z,0,-o.x);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();let l=new Q().crossVectors(o,c),h=-1;for(let p of a){let u=new Q(...p),d=i.v({position:p,normal:[o.x,o.y,o.z],uv:[u.dot(c),u.dot(l)],aCol:e.col,aPar:e.par||[0,.8,0,0],aSty:e.sty??_e.gen});h<0&&(h=d)}for(let p=1;p<a.length-1;p++)i.tri(h,h+p,h+p+1)}function Rn(i,t,e,n,s){let[r,o,a]=t,[c,l,h]=n,p=[e[0],e[1]],u=[-e[1],e[0]],d=(M,x,f)=>[r+p[0]*M*c+u[0]*f*h,o+x*l,a+p[1]*M*c+u[1]*f*h];[[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],[[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,1]],[[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]]].forEach((M,x)=>{x===3&&s.nobot||Be(i,M.map(f=>d(...f)),s)})}function on(i,t,e,n,s,r,o,a,c,l){let h=i.n,p=(r-o)/Math.max(.01,s-n);for(let u=0;u<=a;u++){let d=u/a*Math.PI*2,g=Math.cos(d),M=Math.sin(d),x=(a-u)/a*Math.PI*2*Math.max(r,o),f=new Q(g,p,M).normalize();i.v({position:[t+g*r,n,e+M*r],normal:[f.x,f.y,f.z],uv:[x,c.v0||0],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??_e.gen}),i.v({position:[t+g*o,s,e+M*o],normal:[f.x,f.y,f.z],uv:[x,(c.v0||0)+s-n],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??_e.gen})}for(let u=0;u<a;u++){let d=h+u*2;i.quad(d,d+1,d+3,d+2)}l&&Be(i,Array.from({length:a},(u,d)=>{let g=d/a*Math.PI*2;return[t+Math.cos(g)*o,s,e+Math.sin(g)*o]}),{...c,up:1})}function Wn(i,t,e,n=[1,1,1]){let s=new Q(...t[0]),r=new Q(...t[1]),o=new Q(...t[2]),a=r.sub(s).cross(o.sub(s)).normalize(),c=t;a.y<-.01&&(a.negate(),c=[...t].reverse());let l=i.n;for(let h of c)i.v({position:h,normal:[a.x,a.y,a.z],aTyp:e,aCol:n});for(let h=1;h<c.length-1;h++)i.tri(l,l+h,l+h+1)}var Ht=(i,t)=>[i[0],t,i[1]];function co(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[(s+e-1)%e],o=i[s],a=i[(s+1)%e],c=ii(r,o),l=ii(o,a),h=t[(s+e-1)%e],p=t[s],u=vt(o,c,-h),d=vt(o,l,-p),g=rn(Pe(o,r)),M=rn(Pe(a,o)),x=g[0]*M[1]-g[1]*M[0];if(Math.abs(x)<.001){n.push(u);continue}let f=Pe(d,u),A=(f[0]*M[1]-f[1]*M[0])/x;n.push(vt(u,g,A))}return n}function Ql(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=t[r],a=i[r];if(!o){s.push(a);continue}let c=vt(a,rn(Pe(i[(r+n-1)%n],a)),o),l=vt(a,rn(Pe(i[(r+1)%n],a)),o);for(let h=0;h<=e;h++){let p=h/e;s.push(Ee(Ee(c,a,p),Ee(a,l,p),p))}}return s}var Ar=(i,t,e)=>{let n=-1e9,s=0,r=i.pts,o=i.nrm;for(let a=0;a<r.length;a++){let c=(t-r[a][0])*o[a][0]+(e-r[a][1])*o[a][1];c>n&&(n=c,s=a)}return i.k=s,n};function Cn(i,t){let e={pts:i,nrm:i.map((r,o)=>ii(r,i[(o+1)%i.length])),...t},n=i.map(r=>r[0]),s=i.map(r=>r[1]);return e.bb=[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)],e}var ho=class i{constructor(t){this.c=t,this.m=new Map}add(t,e,n){let s=this.c;for(let r=Math.floor((e[0]-n)/s);r<=Math.floor((e[2]+n)/s);r++)for(let o=Math.floor((e[1]-n)/s);o<=Math.floor((e[3]+n)/s);o++){let a=r*4096+o;this.m.has(a)||this.m.set(a,[]),this.m.get(a).push(t)}}at(t,e){return this.m.get(Math.floor(t/this.c)*4096+Math.floor(e/this.c))||i.E}};ho.E=[];var qu=["#c9a36a","#b0705a","#d8c39a","#8f9a86","#c98a63","#9a5a4a","#d9cdb8","#7d8d97","#c2a88c","#b8bfae","#d2a24f","#94625a"].map(Te),Ta=["#8c5140","#744435","#966350","#64483e"].map(Te),uv=[[_e.tile,Te("#7a3b2a")],[_e.tile,Te("#3b3a3e")],[_e.metal,Te("#3e4448")],[_e.metal,Te("#5f8f7c")],[_e.tile,Te("#5b2f26")]],fv=["#d9dbdd","#1c1f24","#5e646c","#7a1f1c","#274a6b","#c9c4b8","#2f4a3c"].map(Te);function Yu(){let i={polys:[],slabs:[],lamps:[],trees:[],parked:[],chunks:new Map,signs:new Ve(hv),surf:new Ve(Wu),marks:new Ve(Wu),glow:[],places:[],bulbs:[],posts:lo()},t=(m,y)=>[m*ov+13*Math.sin(y*.9+m*.45)+7*Math.sin(y*1.7),y*th+15*Math.sin(m*.72+.6)+8*Math.sin(m*1.5+y*.8)];i.node=t;let e=m=>[7,6.5,6,8.5,7,9.5,9][m],n=m=>[6.5,7.5,6,6.5,6,7.5,6,7.5,6,6.5][m],s=(m,y)=>m>=0&&m<=ni&&y>=0&&y<=Le,r=(m,y)=>s(m,y)&&s(m+1,y)&&!(y===3&&m===0)?e(y):0,o=(m,y)=>s(m,y)&&s(m,y+1)?n(m):0;Object.assign(i,{hE:r,vE:o});let a=(m,y)=>{let T=(m+2>>1)+","+(y+2>>1);return i.chunks.has(T)||i.chunks.set(T,lo()),i.chunks.get(T)},c=m=>m.detail||(m.detail=lo());function l(){let m=Nn();return m<.55?{sty:_e.plaster,col:rs(qu),bay:Un(2.3,3),fh:3.6,floors:4+(Nn()*2|0),gf:4.4}:m<.78?{sty:_e.brick,col:rs(Ta),bay:Un(2.4,3.1),fh:3.4,floors:4+(Nn()*3|0),gf:4.2}:m<.9?{sty:_e.funkis,col:rs([Te("#d8d6cf"),Te("#b9bdb9"),Te("#cbb892")]),bay:3.2,fh:3.2,floors:5+(Nn()*2|0),gf:4}:{sty:_e.glass,col:rs([Te("#33414a"),Te("#4a4038"),Te("#2c3338")]),bay:1.5,fh:3.5,floors:6+(Nn()*2|0),gf:4.4}}function h(m,y,T,z,P,D,W){let U=Math.floor(Nn()*900)+1,Z=D.gf+D.fh*D.floors,R=.1,X={...D,seed:U,base:R},q=ii(y,T),J=Bi(Pe(T,y)),w=D.sty===_e.glass||D.sty===_e.funkis;An(m,y,T,R,R+Z,X);let G={sty:D.sty===_e.brick?_e.blindBrick:_e.blind,col:D.col.map(H=>H*.8),seed:U};W?An(m,T,P,R,R+Z,G):An(m,T,z,R,R+Z,G),W||An(m,z,P,R,R+Z,{...X,seed:U+2e3}),An(m,P,y,R,R+Z,G);let S=R+Z,F=rn(Pe(T,y)),V=Ee(y,T,.5),Y=D.col.map(H=>Math.min(1,H*1.15+.04)),ot=(H,C,ft,ht)=>Rn(m,[V[0]+q[0]*ft*.5,H,V[1]+q[1]*ft*.5],F,[J/2+(w?0:.06),C/2,ft/2],{col:ht,par:[0,.8,0,0]});w?ot(S+.25,.5,.06,[.12,.12,.13]):(ot(S-.2,.55,.5,Y),ot(S-.65,.2,.28,Y),ot(R+D.gf-.02,.22,.2,Y));let nt=rs(uv),it=Un(3.2,5);if(W){let H=vt(V,q,-1.2),C=Math.min(2.6,J*.34),ft=Y;on(m,H[0],H[1],R+D.gf+D.fh,S+2.6,C,C,14,{sty:D.sty,col:ft,par:[C*2*Math.PI/8,D.fh,9,U],v0:D.gf+D.fh}),on(m,H[0],H[1],R+D.gf+D.fh-1.4,R+D.gf+D.fh,.4,C,14,{col:ft});let ht=Te("#4f8f7a"),Mt={sty:_e.metal,col:ht,par:[.6,.5,0,0]};on(m,H[0],H[1],S+2.6,S+3,C+.3,C+.3,14,{col:ft},!0),on(m,H[0],H[1],S+3,S+5,C+.15,C*.72,14,Mt),on(m,H[0],H[1],S+5,S+7.6,C*.72,.1,14,Mt),on(m,H[0],H[1],S+7.4,S+10,.06,.03,6,{col:[.4,.35,.2],par:[1,.4,0,0]});let St=Ht(Ee(V,P,.45),S+it),Nt={sty:nt[0],col:nt[1],up:1};Be(m,[Ht(y,S),Ht(T,S),St],Nt),Be(m,[Ht(T,S),Ht(P,S),St],Nt),Be(m,[Ht(P,S),Ht(y,S),St],Nt)}else if(w){Be(m,[Ht(y,S),Ht(T,S),Ht(z,S),Ht(P,S)],{col:[.16,.16,.17],up:1,par:[0,.9,0,0]});let H=Ee(V,Ee(P,z,.5),.5);Rn(m,[H[0],S+1.2,H[1]],F,[J*.22,1.2,2.4],{col:[.3,.31,.32],par:[.3,.6,0,0]})}else{let H=Ht(Ee(y,P,.5),S+it),C=Ht(Ee(T,z,.5),S+it),ft={sty:nt[0],col:nt[1],up:1},ht=vt(y,q,.35),Mt=vt(T,q,.35);Be(m,[Ht(ht,S+.02),Ht(Mt,S+.02),C,H],ft),Be(m,[Ht(P,S),Ht(z,S),C,H],ft),Be(m,[Ht(y,S),H,Ht(P,S)],{col:G.col,sty:G.sty}),Be(m,[Ht(z,S),C,Ht(T,S)],{col:G.col,sty:G.sty});let St=Math.floor(J/5);for(let E=0;E<St;E++)if(Nn()<.8){let b=vt(vt(y,F,(E+.5)*J/St),q,-1.5),et=vt(b,F,-.75),st=vt(b,F,.75),mt=vt(b,q,-2.2),at={sty:_e.funkis,col:Y,bay:1.5,fh:1.7,floors:1,seed:U+E+4e3},Tt=vt(et,q,.5),dt=vt(st,q,.5);An(m,Tt,dt,S+.5,S+2.2,at);let yt=vt(et,q,-2),Pt=vt(st,q,-2);An(m,dt,Pt,S+.5,S+2.2,G),An(m,yt,Tt,S+.5,S+2.2,G);let lt=Ht(vt(b,q,.65),S+2.95),Et=Ht(mt,S+2.95);Be(m,[Ht(vt(Tt,q,.1),S+2.2),lt,Et,Ht(yt,S+2.2)],ft),Be(m,[Ht(vt(dt,q,.1),S+2.2),lt,Et,Ht(Pt,S+2.2)],ft),Be(m,[Ht(Tt,S+2.2),Ht(dt,S+2.2),Ht(vt(b,q,.5),S+2.95)].reverse(),{col:Y})}let Nt=Ee(y,P,.5),wt=vt(Nt,F,J*Un(.2,.8));Rn(m,[wt[0],S+it+.5,wt[1]],F,[.6,1.2,.45],{sty:_e.blindBrick,col:Ta[1]})}let tt=c(m);if(!W&&(D.sty===_e.glass||p(U)<.62)){if(Nn()<.75)u(vt(V,q,.14),F,q,R+D.gf-.62,Math.min(J*.7,5.2),.62);else{let H=vt(vt(y,F,J*Un(.25,.75)),q,.75);u(H,q,[-F[0],-F[1]],4.3,1.3,.3,!0),u(H,[-q[0],-q[1]],F,4.3,1.3,.3,!0,i.signs.lastS)}if(i.glow.push([V[0]+q[0]*2.2,V[1]+q[1]*2.2,J*.42,[1,.62,.32],.42]),Nn()<.4){let H=vt(y,F,.6),C=vt(T,F,-.6),ft=rs([Te("#8c2f22"),Te("#24463d"),Te("#c8b590"),Te("#26364d")]);Be(tt,[Ht(vt(H,q,.1),3.6),Ht(vt(C,q,.1),3.6),Ht(vt(C,q,1.4),2.75),Ht(vt(H,q,1.4),2.75)],{col:ft,up:1,par:[0,.95,0,0]}),Be(tt,[Ht(vt(H,q,.1),3.58),Ht(vt(C,q,.1),3.58),Ht(vt(C,q,1.4),2.73),Ht(vt(H,q,1.4),2.73)],{col:ft.map(ht=>ht*.5),up:-1,par:[0,.95,0,0]})}}if(!W&&!w&&Nn()<.45){let H=Math.max(1,Math.round(J/D.bay)),C=J/H,ft=Nn()*H|0;for(let ht=1;ht<D.floors;ht++){let Mt=vt(vt(y,F,(ft+.5)*C),q,.5),St=R+D.gf+D.fh*ht+.2;Rn(tt,[Mt[0],St,Mt[1]],F,[1.1,.09,.5],{col:Y});for(let wt of[-1,1])Rn(tt,[Mt[0]+F[0]*wt*1.05,St+.55,Mt[1]+F[1]*wt*1.05],F,[.03,.5,.48],{col:[.02,.02,.022],par:[.5,.5,0,0]});let Nt=vt(Mt,q,.47);for(let wt=-4;wt<=4;wt++)Rn(tt,[Nt[0]+F[0]*wt*.26,St+.52,Nt[1]+F[1]*wt*.26],F,[.018,.5,.018],{col:[.02,.02,.022],par:[.5,.5,0,0],nobot:!0});Rn(tt,[Nt[0],St+1.03,Nt[1]],F,[1.1,.03,.03],{col:[.02,.02,.022],par:[.5,.5,0,0]})}}return Z}let p=m=>{let y=Math.sin(m*91.17)*43758.5;return y-Math.floor(y)};function u(m,y,T,z,P,D,W,U){let Z=i.signs,R=U??Nn()*jl.length|0;Z.lastS=R;let X=R%2*.5,q=1-(R>>1)/12,J=q-1/12,w=[T[0],0,T[1]],G=Un(.7,1.3),S=P/2,F=(Y,ot)=>W?[m[0]+y[0]*ot*D,z-Y*S,m[1]+y[1]*ot*D]:[m[0]+y[0]*Y*S,z+ot*D/2,m[1]+y[1]*Y*S],V=Z.v({position:F(1,-1),normal:w,uv:[X,J],aK:G});Z.v({position:F(-1,-1),normal:w,uv:[X+.5,J],aK:G}),Z.v({position:F(-1,1),normal:w,uv:[X+.5,q],aK:G}),Z.v({position:F(1,1),normal:w,uv:[X,q],aK:G}),Z.quad(V,V+1,V+2,V+3)}let d=(m,y)=>y===Le-1&&m>=4&&m<=6?"barcode":m===2&&y===Le-1?"radhus":m===0&&(y===2||y===3)?"palace":m===5&&y===1||m===7&&y===3||m===3&&y===3?"park":"block",g=[];for(let m=-1;m<Le;m++)for(let y=-1;y<=ni;y++){let T=[t(y,m),t(y+1,m),t(y+1,m+1),t(y,m+1)];y===-1&&(T[0]=[T[1][0]-62,T[1][1]],T[3]=[T[2][0]-62,T[2][1]]),y===ni&&(T[1]=[T[0][0]+62,T[0][1]],T[2]=[T[3][0]+62,T[3][1]]),m===-1&&(T[0]=[T[3][0],T[3][1]-62],T[1]=[T[2][0],T[2][1]-62]),m===-1&&y===-1&&(T[2]=vt(T[2],[-9,-9])),m===-1&&y===ni&&(T[3]=vt(T[3],[9,-9]));let z=[r(y,m),o(y+1,m),r(y,m+1),o(y,m)];g.push({i:y,j:m,q:T,w:z,k:s(y,m)&&s(y+1,m+1)?d(y,m):"block"})}for(let m of g){let{i:y,j:T,w:z}=m,P=a(y,T),D=co(m.q,z),W=J=>z[(J+3)%4]>0&&z[J]>0,U=Ql(D,[0,1,2,3].map(J=>W(J)?6.5:0),6);m.slab=D;let Z=m.k==="park"||m.k==="palace"?Xe.grass:Xe.paving,R=Ql(co(D,z.map(J=>J?.32:0)),[0,1,2,3].map(J=>W(J)?6.25:0),6),X=[0,1].map(J=>D.reduce((w,G)=>w+G[J],0)/4);if(Z===Xe.grass){let J=Ql(co(D,z.map(w=>w?3.6:0)),[0,1,2,3].map(w=>W(w)?6:0),6);for(let w=0;w<R.length;w++){let G=(w+1)%R.length;Wn(i.surf,[Ht(R[w],.13),Ht(R[G],.13),Ht(J[G],.13),Ht(J[w],.13)],Xe.paving)}Wn(i.surf,J.map(w=>Ht(w,.13)),Xe.grass)}else Wn(i.surf,R.map(J=>Ht(J,.13)),Z);for(let J=0;J<U.length;J++){let w=(J+1)%U.length,G=U[J],S=U[w];Wn(i.surf,[Ht(G,.13),Ht(S,.13),Ht(R[w],.13),Ht(R[J],.13)],Xe.kerb);let F=ii(G,S),V=i.surf.n;for(let[Y,ot]of[[S,0],[G,0],[G,.13],[S,.13]])i.surf.v({position:Ht(Y,ot),normal:[F[0],0,F[1]],aTyp:Xe.kerb,aCol:[1,1,1]});i.surf.quad(V,V+1,V+2,V+3)}i.slabs.push(Cn(U));let q=co(D,z.map(J=>J?Gu:0));if(m.inn=q,m.ctr=X,m.k==="block"){let J=[0,1,2,3].map(F=>W(F)?Un(9,11):0),w=12.5,G=co(q,z.map(F=>F?w:0)),S=[];for(let F=0;F<4;F++){let V=q[F],Y=q[(F+1)%4],ot=rn(Pe(Y,V)),nt=vt(V,ot,J[F]),it=vt(Y,ot,-J[(F+1)%4]);if(J[F]){let ht=rn(Pe(q[(F+3)%4],V)),Mt=vt(V,ht,J[F]),St=l();St.sty!==_e.brick&&(St={sty:_e.plaster,col:rs(qu),bay:2.5,fh:3.6,floors:5,gf:4.4}),h(P,Mt,nt,nt,G[F],St,!0),S.push(Mt)}if(S.push(nt),J[(F+1)%4]===0&&S.push(it),!z[F])continue;let tt=G[F],B=G[(F+1)%4],H=Bi(Pe(it,nt)),C=Math.max(1,Math.round(H/Un(14,19))),ft=[0];for(let ht=1;ht<C;ht++)ft.push((ht+Un(-.18,.18))/C);ft.push(1);for(let ht=0;ht<C;ht++)h(P,Ee(nt,it,ft[ht]),Ee(nt,it,ft[ht+1]),Ee(tt,B,ft[ht+1]),Ee(tt,B,ft[ht]),l())}i.polys.push(Cn(S.filter((F,V)=>Bi(Pe(F,S[(V+1)%S.length]))>.05),{top:26,solid:!0}))}if(m.k==="barcode"){let[J,w,G,S]=q,F=3;for(let V=0;V<F;V++){let Y=(V+.04)/F,ot=(V+.72+.1*p(y*3+V))/F,nt=[52,66,44,72,58,40,63,49,69][((y-4)*3+V)%9],it=[Ee(J,w,Y),Ee(J,w,ot),Ee(S,G,ot),Ee(S,G,Y)],tt=rs([Te("#e6e4df"),Te("#1d1e21"),Te("#6b4030"),Te("#d4d2cc"),Te("#3b4a55")]),B={sty:V%3===1?_e.glass:_e.barcode,col:tt,bay:1.35,fh:3.7,floors:nt/3.7|0,seed:5e3+y*10+V,base:.1};for(let ht=0;ht<4;ht++)An(P,it[ht],it[(ht+1)%4],.1,nt,B);Be(P,it.map(ht=>Ht(ht,nt)),{col:[.2,.2,.2],up:1,par:[0,.9,0,0]});let H=Ee(Ee(it[0],it[1],.5),Ee(it[2],it[3],.5),.5);Rn(P,[H[0],nt+1.6,H[1]],rn(Pe(it[1],it[0])),[5,1.6,9],{col:[.25,.26,.28],par:[.4,.5,0,0]}),i.polys.push(Cn(it,{top:nt,solid:!0}));let C=ii(it[2],it[3]),ft=Ee(it[2],it[3],.5);i.glow.push([ft[0]+C[0]*3,ft[1]+C[1]*3,9,[1,.75,.5],.5])}}if(m.k==="radhus"){let J=rn(Pe(q[1],q[0])),w=[-J[1],J[0]],G=vt(X,w,-8),S=(Y,ot,nt,it,tt,B,H)=>{let C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ft,ht])=>vt(vt(G,J,Y+ft*nt),w,ot+ht*it));for(let ft=0;ft<4;ft++)An(P,C[ft],C[(ft+1)%4],.1,tt,{sty:B,col:Ta[0],bay:H,fh:4,floors:tt/4|0,seed:7e3+Y,base:.1});return Be(P,C.map(ft=>Ht(ft,tt)),{col:[.18,.1,.08],up:1}),i.polys.push(Cn(C,{top:tt,solid:!0})),C};S(0,6,15,12,21,_e.brick,3),S(-22,-4,8.5,13,58,_e.brick,4.2),S(22,-4,8.5,13,62,_e.brick,4.2);let F=vt(vt(G,J,22),w,9.2);on(P,0,0,0,0,0,0,3,{col:[0,0,0]});let V=Array.from({length:28},(Y,ot)=>{let nt=ot/28*6.283;return[F[0]+J[0]*Math.cos(nt)*4.6,50+Math.sin(nt)*4.6,F[1]+J[1]*Math.cos(nt)*4.6]});Be(P,V,{col:Te("#ffd9a0"),sty:_e.emi,par:[.55,0,0,0]});for(let[Y,ot,nt]of[[1,3.8,.16],[2.5,2.6,.22]]){let it=[Math.cos(Y),Math.sin(Y)],tt=[-it[1],it[0]],B=vt(F,w,.06),H=(C,ft)=>[B[0]+J[0]*(it[0]*ft+tt[0]*C),50+it[1]*ft+tt[1]*C,B[1]+J[1]*(it[0]*ft+tt[0]*C)];Be(P,[H(-nt,-.5),H(nt,-.5),H(nt,ot),H(-nt,ot)],{col:[.01,.01,.01]})}i.places.push(["R\xE5dhuset",G[0],G[1],48]);for(let Y of[-1,1])for(let ot=0;ot<2;ot++)i.trees.push([...vt(vt(X,J,Y*(30-ot*12)),w,27),1])}if(m.k==="park"){let J=rn(Pe(q[1],q[0])),w=[-J[1],J[0]],G=y===5;for(let[S,F]of[[J,w],[w,J]]){let V=vt(X,S,-60),Y=vt(X,S,60);pv(i,q,V,Y,F,2.4)}for(let S=0;S<26;S++){let F=vt(vt(X,J,Un(-36,36)),w,Un(-29,29)),V=Pe(F,X),Y=Math.abs(V[0]*J[0]+V[1]*J[1]),ot=Math.abs(V[0]*w[0]+V[1]*w[1]);Y>5&&ot>5&&i.trees.every(nt=>Math.hypot(nt[0]-F[0],nt[1]-F[1])>6)&&i.trees.push([...F,Un(.85,1.35)])}if(on(P,X[0],X[1],.13,.9,3.4,3.2,24,{col:[.36,.35,.34]},!0),on(P,X[0],X[1],.9,1.7,2.1,1.9,24,{col:[.36,.35,.34]},!0),G)for(let S=0;S<9;S++)on(P,X[0],X[1],1.7+S*1.3,3+S*1.3,1.05-S*.05+S%2*.12,1.05-S*.05,10,{col:[.42,.41,.4]},S===8);else on(P,X[0],X[1],1.7,4.6,.7,.5,12,{col:[.3,.3,.3]},!0),on(P,X[0],X[1],4.6,6.6,.45,.25,10,{col:Te("#4f8f7a"),par:[.7,.5,0,0]},!0);i.polys.push(Cn(Array.from({length:10},(S,F)=>[X[0]+Math.cos(F*.6283)*3.4,X[1]+Math.sin(F*.6283)*3.4]),{top:14})),i.places.push([G?"Vigelandsparken":y===3?"Studenterlunden":"Sofienbergparken",X[0],X[1],34])}}{let m=t(0,3),y=t(1,3),T=rn(Pe(y,m)),z=[-T[1],T[0]],P=vt(m,T,41),D=a(0,3),W=Te("#e3c98d"),U=(R,X,q,J,w,G={})=>{let S=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([it,tt])=>vt(vt(P,T,R+it*q),z,X+tt*J));for(let it=0;it<4;it++)An(D,S[it],S[(it+1)%4],.1,w,{sty:_e.palace,col:W,bay:3,fh:4.6,floors:3,seed:8001,base:.1,...G});let F=2.4,V=S.map(it=>Ht(it,w)),Y=Ht(vt(vt(P,T,R),z,X-J+q),w+F),ot=Ht(vt(vt(P,T,R),z,X+J-q),w+F),nt={sty:_e.metal,col:Te("#50565a"),up:1};Be(D,[V[0],V[1],Y],nt),Be(D,[V[1],V[2],ot,Y],nt),Be(D,[V[2],V[3],ot],nt),Be(D,[V[3],V[0],Y,ot],nt);for(let it=0;it<4;it++){let tt=S[it],B=S[(it+1)%4],H=rn(Pe(B,tt)),C=Ee(tt,B,.5),ft=ii(tt,B);Rn(D,[C[0]+ft[0]*.3,w-.2,C[1]+ft[1]*.3],H,[Bi(Pe(B,tt))/2+.5,.4,.4],{col:[.75,.7,.6]})}i.polys.push(Cn(S,{top:w+2,solid:!0}))};U(-8,0,8,42,15),U(-16,-34,14,8,15),U(-16,34,14,8,15);for(let R=-3;R<=3;R++){let X=vt(vt(P,T,5),z,R*3);on(D,X[0],X[1],5,14,.55,.48,12,{col:[.78,.74,.66]})}{let R=vt(P,T,2.8);Rn(D,[R[0],2.6,R[1]],T,[3,2.5,11],{col:[.72,.68,.58]}),Rn(D,[R[0],14.6,R[1]],T,[3,.7,11],{col:[.78,.74,.66]});let X=vt(P,T,5.8),q=[vt(X,z,-11),vt(X,z,11)];Be(D,[Ht(q[0],15.3),Ht(q[1],15.3),Ht(X,18.6)].reverse(),{col:[.78,.74,.66]}),Be(D,[Ht(q[0],15.3),Ht(X,18.6),Ht(P,18.6),Ht(vt(P,z,-11),15.3)],{sty:_e.metal,col:Te("#50565a"),up:1}),Be(D,[Ht(q[1],15.3),Ht(X,18.6),Ht(P,18.6),Ht(vt(P,z,11),15.3)],{sty:_e.metal,col:Te("#50565a"),up:1}),i.polys.push(Cn([[-1,-1],[1,-1],[1,1],[-1,1]].map(([J,w])=>vt(vt(P,T,3+J*3),z,w*11)),{top:19,solid:!0}))}Wn(i.marks,[vt(vt(P,T,6),z,-24),vt(vt(P,T,46),z,-9),vt(vt(P,T,46),z,9),vt(vt(P,T,6),z,24)].map(R=>Ht(R,.16)),Xe.cobble,[1.25,1.1,.92]);let Z=vt(P,T,27);on(D,Z[0],Z[1],.13,3.6,1.8,1.4,4,{col:[.34,.33,.32]},!0),on(D,Z[0],Z[1],3.6,5.6,.55,.7,8,{col:Te("#4f8f7a"),par:[.7,.5,0,0]},!0),i.polys.push(Cn(Array.from({length:8},(R,X)=>[Z[0]+Math.cos(X*.785)*1.8,Z[1]+Math.sin(X*.785)*1.8]),{top:6}));for(let R=0;R<90;R++){let X=Un(-32,44),q=Un(-72,72);if(X>2&&Math.abs(q)<28||Math.abs(q)<48&&X<6)continue;let J=vt(vt(P,T,X),z,q);dv(g,J,5)&&i.trees.every(w=>Math.hypot(w[0]-J[0],w[1]-J[1])>6.5)&&i.trees.push([...J,Un(.9,1.5)])}for(let R of[-36,-24,-13,13,24,36]){let X=vt(vt(P,T,9),z,R);i.glow.push([X[0],X[1],13,[1,.78,.5],.85])}for(let R of[-1,1])for(let X of[16,34])Xu(i,vt(vt(P,T,X),z,R*15),[-z[0]*R,-z[1]*R]);i.places.push(["Slottet",vt(P,T,16)[0],vt(P,T,16)[1],46])}let M=[];for(let m=0;m<=ni;m++){let y=t(m,Le),T=t(Math.max(0,m-1),Le),z=t(Math.min(ni,m+1),Le),P=ii(z,T);M.push([vt(y,P,e(Le)),vt(y,P,e(Le)+27)])}{let m=M[0],y=M[ni];M.unshift([[m[0][0]-60,m[0][1]],[m[1][0]-60,m[1][1]]]),M.push([[y[0][0]+60,y[0][1]],[y[1][0]+60,y[1][1]]])}i.coast=M;for(let m=0;m<M.length-1;m++){let[y,T]=M[m],[z,P]=M[m+1],D=rn(Pe(T,y)),W=rn(Pe(P,z)),U=6;for(let X=0;X<U;X++){let q=X/U,J=(X+1)/U,w=Ee(y,T,q),G=Ee(z,P,q),S=Ee(z,P,J),F=Ee(y,T,J);Wn(i.surf,[Ht(w,.13),Ht(G,.13),Ht(S,.13),Ht(F,.13)],X===0||X===U-1?Xe.kerb:Xe.paving)}for(let[X,q,J,w,G]of[[y,z,0,.13,Xe.kerb],[P,T,-5,.13,Xe.quay]]){let S=ii(X,q),F=i.surf.n,V=G===Xe.kerb?[q,X]:[q,X],Y=(G===Xe.kerb,S);for(let[ot,nt]of[[V[0],J],[V[1],J],[V[1],w],[V[0],w]])i.surf.v({position:Ht(ot,nt),normal:[Y[0],0,Y[1]],aTyp:G,aCol:[1,1,1]});i.surf.quad(F,F+1,F+2,F+3)}Wn(i.surf,[Ht(T,-2.7),Ht(P,-2.7),Ht(vt(P,W,60),-9),Ht(vt(T,D,60),-9)],Xe.seabed),i.slabs.push(Cn([y,z,P,T]));let Z=Bi(Pe(P,T)),R=Math.floor(Z/9);for(let X=0;X<R;X++){let q=vt(Ee(T,P,(X+.5)/R),D,-.7);on(i.posts,q[0],q[1],.13,.62,.16,.2,8,{col:[.03,.03,.032],par:[.6,.5,0,0]},!0)}}i.land=(m,y)=>{for(let T=0;T<M.length-1;T++){let z=M[T][1],P=M[T+1][1];if(m>=z[0]&&m<=P[0])return y<z[1]+(P[1]-z[1])*(m-z[0])/(P[0]-z[0])}return y<M[0][1][1]},i.minX=t(0,3)[0]-60,i.maxX=t(ni,3)[0]+60;for(let m of[0,1]){let y=t(m?ni:0,Le),T=t(m?ni:0,Le-1),z=y[0]+(m?15:-60),P=a(m?ni:-1,Le),D=[[z,y[1]-12],[z+45,y[1]-12],[z+45,y[1]+33],[z,y[1]+33]];for(let W=0;W<4;W++)An(P,D[W],D[(W+1)%4],.1,16,{sty:_e.brick,col:Ta[2],bay:3.4,fh:4,floors:4,seed:9e3+m,base:.1});Be(P,D.map(W=>Ht(W,16)),{col:[.2,.18,.17],up:1}),i.polys.push(Cn(D,{top:16,solid:!0}))}i.patches=[];{let m=M[6][1],y=M[7][1],T=rn(Pe(y,m)),z=[-T[1],T[0]],P=vt(Ee(m,y,.5),z,-1.5),D=a(5,Le),W=(w,G)=>vt(vt(P,T,w),z,G),U=(w,G,S)=>Ht(W(w,G),S),Z=Te("#ece9e2");i.opera={o:P,u:T,v:z};let R=(w,G,S,F,V,Y,ot=6)=>{i.patches.push({x0:w,x1:G,z0:S,z1:F,h0:V,k:(Y-V)/(F-S)});let nt=Math.max(2,Math.round((G-w)/8));for(let it=0;it<ot;it++)for(let tt=0;tt<nt;tt++){let B=it/ot,H=(it+1)/ot,C=w+(G-w)*tt/nt,ft=w+(G-w)*(tt+1)/nt,ht=St=>V+(Y-V)*St,Mt=St=>S+(F-S)*St;Wn(i.surf,[U(C,Mt(B),ht(B)),U(ft,Mt(B),ht(B)),U(ft,Mt(H),ht(H)),U(C,Mt(H),ht(H))],Xe.marble)}},X=9.13;R(-20,20,0,20,.14,.14,3),R(-46,-20,0,46,.14,X),R(20,46,0,46,.14,X),R(-46,46,46,62,X,X,2),R(-20,20,20,46,X+.02,X+.02,3),R(-46,46,62,110,X,-4,8);let q=(w,G)=>{let S=[U(w,0,-5),U(w,110,-5),U(w,62,X),U(w,46,X),U(w,0,.14)],F=[T[0]*G,0,T[1]*G],V=i.surf.n;for(let Y of G<0?S:[...S].reverse())i.surf.v({position:Y,normal:F,aTyp:Xe.marble,aCol:[.9,.9,.9]});for(let Y=1;Y<4;Y++)i.surf.tri(V,V+Y,V+Y+1)};q(-46,-1),q(46,1);for(let w of[-1,1]){let G=W(20*w,20),S=W(20*w,46);w<0?An(D,G,S,.1,X,{sty:_e.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1}):An(D,S,G,.1,X,{sty:_e.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1})}An(D,W(-20,20),W(20,20),.1,X-.9,{sty:_e.glass,col:[.45,.46,.46],bay:1.7,fh:8.4,floors:1,seed:8600,base:.1});{let w=W(0,19.2);Rn(D,[w[0],X-.42,w[1]],T,[20,.45,1.4],{col:Z,par:[0,.35,0,0]})}let J=[[-15,30],[15,30],[15,58],[-15,58]].map(w=>W(...w));for(let w=0;w<4;w++)An(D,J[w],J[(w+1)%4],X,X+12,{sty:_e.metal,col:Te("#c9cbcc"),seed:1});Be(D,J.map(w=>Ht(w,X+12)),{col:Z,up:1}),i.polys.push(Cn(J,{top:X+12,bot:X-1,solid:!0}));{let w=W(0,12);i.glow.push([w[0],w[1],16,[1,.7,.4],.9]),i.places.push(["Operahuset",W(0,30)[0],W(0,30)[1],52])}{let w=M[8][1],G=M[9][1],S=rn(Pe(G,w)),F=[-S[1],S[0]],V=vt(Ee(w,G,.42),F,-13),Y=44,ot=a(8,Le),nt=[[-13,-8],[13,-8],[13,8],[-13,8]].map(([B,H])=>vt(vt(V,S,B),F,H));for(let B=0;B<4;B++)An(ot,nt[B],nt[(B+1)%4],.1,Y,{sty:_e.barcode,col:Te("#a9b3b5"),bay:2.2,fh:1.6,floors:27,seed:8700,base:.1});let it=nt.map(B=>vt(B,S,5)),tt={sty:_e.glass,col:Te("#8b989c"),par:[2.2,1.6,9,8701]};for(let B=0;B<4;B++){let H=(B+1)%4;Be(ot,[Ht(nt[H],Y),Ht(nt[B],Y),Ht(it[B],Y+16),Ht(it[H],Y+16)],tt)}Be(ot,it.map(B=>Ht(B,Y+16)),{col:[.3,.3,.3],up:1}),i.polys.push(Cn(nt,{top:Y,solid:!0})),i.places.push(["MUNCH",V[0],V[1],34])}i.places.push(["Barcode",t(5,Le-1)[0],t(5,Le-1)[1]+42,60])}let x=40;{let m=i.minX-x,y=i.maxX+x,T=t(4,0)[1]-110,z=24;for(let P=m;P<y;P+=z)for(let D=T;D<Le*th+60;D+=z){let W=[[P,D],[P+z,D],[P+z,D+z],[P,D+z]];if(W.every(Z=>!i.land(Z[0],Z[1]+14)))continue;let U=W.map(Z=>{let R=Z[1];for(let X=0;X<M.length-1;X++){let q=M[X][0],J=M[X+1][0];Z[0]>=q[0]&&Z[0]<=J[0]&&(R=Math.min(R,q[1]+(J[1]-q[1])*(Z[0]-q[0])/(J[0]-q[0])+4))}return[Z[0],R]});Wn(i.surf,[U[0],U[1],U[2],U[3]].map(Z=>Ht(Z,0)),Xe.asphalt)}}let f=(m,y,T,z,P,D)=>{let W=ii(m,y);Wn(i.marks,[vt(m,W,T),vt(y,W,T),vt(y,W,-T),vt(m,W,-T)].map(U=>Ht(U,z)),P,D)},A=new Set,_=(m,y)=>[m,y].sort().join("|"),v=[];for(let m=1;m<8;m++)v.push([m,1]);for(let m=1;m<4;m++)v.push([8,m]);for(let m=8;m>1;m--)v.push([m,4]);for(let m=4;m>1;m--)v.push([1,m]);v.forEach((m,y)=>A.add(_(m+"",v[(y+1)%v.length]+"")));let L=i.edges=[];for(let m=0;m<=Le;m++)for(let y=0;y<=ni;y++)y<ni&&r(y,m)&&L.push({a:[y,m],b:[y+1,m],w:r(y,m),row:m,name:av[m]}),m<Le&&L.push({a:[y,m],b:[y,m+1],w:o(y,m),col:y,name:cv[y]});for(let m of L){let y=t(...m.a),T=t(...m.b),z=Bi(Pe(T,y)),P=rn(Pe(T,y)),D=ii(y,T);m.A=y,m.B=T,m.t=P,m.L=z;let W=(m.row!==void 0?n(m.a[0]):e(m.a[1]))+7,U=(m.row!==void 0?n(m.b[0]):e(m.b[1]))+7;m.c0=W,m.c1=U;let Z=A.has(_(m.a+"",m.b+""));if(m.row===3){let q=W-4.5,J=U-4.5,w=6;for(let G=0;G<w;G++)f(vt(y,P,q+(z-q-J)*G/w),vt(y,P,q+(z-q-J)*(G+1)/w),m.w-.02,.012,Xe.cobble)}else{for(let q=W+2;q<z-U-2;q+=7.5)Z||f(vt(y,P,q),vt(y,P,Math.min(q+3.4,z-U)),.07,.014,Xe.mark);if(m.row===Le||m.row===Le-1)for(let q of[-1,1])f(vt(vt(y,P,W),D,q*(m.w-.45)),vt(vt(T,P,-U),D,q*(m.w-.45)),.06,.014,Xe.mark)}for(let[q,J,w]of[[y,1,W],[T,-1,U]]){let G=vt(q,P,J*(w-2.2)),S=Math.floor(m.w*2/1);if((m.a[0]*7+m.a[1]*3+(J>0?1:2))%3&&m.row!==3)for(let V=0;V<S;V++){let Y=vt(G,D,(V+.5)/S*2*m.w-m.w);f(vt(Y,P,-1.5),vt(Y,P,1.5),.25,.016,Xe.mark)}let F=vt(q,P,J*(w+.1));Wn(i.marks,[vt(vt(F,D,J*.1),P,-.2),vt(vt(F,D,J*(m.w-.3)),P,-.2),vt(vt(F,D,J*(m.w-.3)),P,.2),vt(vt(F,D,J*.1),P,.2)].map(V=>Ht(V,.015)),Xe.mark)}let R=Math.max(2,Math.round(z/27));for(let q=0;q<R;q++){let J=vt(y,P,(q+.5)*z/R);if(m.row===Le||m.row===Le-1||m.row===3)for(let G of[-1,1]){let S=vt(J,D,G*(m.w+.7));Xu(i,S,[-D[0]*G,-D[1]*G])}else i.lamps.push([J[0],7.4,J[1],1]),i.bulbs.push([J[0],7.35,J[1],1]),Rn(i.posts,[J[0],7.62,J[1]],D,[.34,.14,.34],{col:[.03,.03,.03]}),Rn(i.posts,[J[0],8,J[1]],D,[m.w+Gu,.014,.014],{col:[.02,.02,.02]})}if(!Z&&m.row!==3&&m.row!==Le){for(let q of[-1,1])for(let J=W+5;J<z-U-5;J+=5.7)if(Nn()<.42){let w=vt(vt(y,P,J),D,q*(m.w-1.15)),G=Math.atan2(P[0],P[1])+(q<0?0:Math.PI);i.parked.push([w[0],w[1],G,rs(fv),Nn()])}}if(m.row===3||m.row===Le||m.col===1||m.col===5)for(let q of[-1,1])for(let J=W+7;J<z-U-4;J+=13.5)m.row,i.trees.push([...vt(vt(y,P,J),D,q*(m.w+1.25)),Un(.7,.95)])}{let m=v.map(D=>t(...D)),y=m.length,T=[];for(let D=0;D<y;D++){let W=m[(D+y-1)%y],U=m[D],Z=m[(D+1)%y],R=rn(Pe(W,U)),X=rn(Pe(Z,U)),q=R[0]*X[0]+R[1]*X[1]<-.7,J=q?18:17,w=vt(U,R,J),G=vt(U,X,J);for(let S=0;S<=10;S++){let F=S/10;T.push(Ee(Ee(w,U,F),Ee(U,G,F),F))}}let z=[];for(let D=0;D<T.length;D++){let W=T[D],U=T[(D+1)%T.length],Z=Math.max(1,Math.round(Bi(Pe(U,W))/8));for(let R=0;R<Z;R++)z.push(Ee(W,U,R/Z))}i.tram=z;let P=z.map((D,W)=>{let U=z[(W+z.length-1)%z.length],Z=z[(W+1)%z.length];return ii(U,Z)});i.tramN=P;for(let D of[-1.75,1.75])for(let W of[-.72,.72])for(let U=0;U<z.length;U++){let Z=(U+1)%z.length,R=vt(z[U],P[U],D+W),X=vt(z[Z],P[Z],D+W),q=.045;Wn(i.marks,[vt(R,P[U],q),vt(X,P[Z],q),vt(X,P[Z],-q),vt(R,P[U],-q)].map(J=>Ht(J,.017)),Xe.rail),Wn(i.marks,[vt(R,P[U],.11),vt(X,P[Z],.11),vt(X,P[Z],q),vt(R,P[U],q)].map(J=>Ht(J,.013)),Xe.asphalt,[.35,.35,.35])}for(let D of[-1.75,1.75])for(let W=0;W<z.length;W++){let U=(W+1)%z.length,Z=vt(z[W],P[W],D),R=vt(z[U],P[U],D),X=Ee(Z,R,.5),q=rn(Pe(R,Z));Rn(i.posts,[X[0],5.9,X[1]],q,[Bi(Pe(R,Z))/2,.012,.012],{col:[.02,.02,.02]})}}i.lamps.push(...[-1,1].flatMap(m=>[8,30,52].map(y=>{let{o:T,u:z,v:P}=i.opera,D=vt(vt(T,z,m*45),P,y);return[D[0],.8+y*.17,D[1],.35]})));let I=new ho(16),N=new ho(16);for(let m of i.trees)i.polys.push(Cn(Array.from({length:6},(y,T)=>[m[0]+Math.cos(T*1.047)*.22,m[1]+Math.sin(T*1.047)*.22]),{top:6}));for(let m of i.parked){let y=[Math.sin(m[2]),Math.cos(m[2])],T=[y[1],-y[0]],z=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([D,W])=>vt(vt([m[0],m[1]],y,W*2.15),T,D*.88)),P=(z[1][0]-z[0][0])*(z[2][1]-z[0][1])-(z[1][1]-z[0][1])*(z[2][0]-z[0][0]);i.polys.push(Cn(P>0?z:z.reverse(),{top:1.4}))}for(let m of i.polys)I.add(m,m.bb,1.5);for(let m of i.slabs)N.add(m,m.bb,.5);let O=i.world={grip:1,dyn:[],patch(m,y,T){let{o:z,u:P,v:D}=i.opera,W=m-z[0],U=y-z[1],Z=W*P[0]+U*P[1],R=W*D[0]+U*D[1];if(Z<-46||Z>46||R<0||R>110)return null;let X=null,q=-99,J=null,w=99;for(let G of i.patches)if(Z>=G.x0&&Z<=G.x1&&R>=G.z0&&R<=G.z1){let S=G.h0+G.k*(R-G.z0);S<=T+.55?S>q&&(q=S,X=G):S<w&&(w=S,J=G)}return O.ph=X?q:w,X||J},height(m,y,T=0){if(O.patch(m,y,T))return O.ph;for(let z of N.at(m,y)){let P=Ar(z,m,y);if(P<0)return .13*eh(-P/.22,0,1)}return i.land(m,y)?0:-4},gradient(m,y,T){let z=O.patch(m,y,T);if(!z||!z.k)return[0,0];let P=i.opera.v;return[z.k*P[0],z.k*P[1]]},wallNormal(m,y,T,z,P){let D=0,W=0;for(let Z=0;Z<16;Z++){let R=Z*.3927,X=Math.cos(R),q=Math.sin(R);O.height(m+X*.9,y+q*.9,T)-T<.55&&(D+=X,W+=q)}let U=Math.hypot(D,W);if(U<.1){let Z=Math.hypot(z,P)||1;return[-z/Z,-P/Z]}return[D/U,W/U]},car(m,y){let T=null,z=P=>{if(P.top>1.5||P.solid)return;let D=Ar(P,m,y);D<1.15&&(!T||D<T.d)&&(T={d:D})};for(let P of I.at(m,y))z(P);for(let P of O.dyn)Math.abs(P.cx-m)<6&&Math.abs(P.cz-y)<6&&z(P);return T},collide(m,y,T,z,P){let D=null,W=(U,Z,R)=>{if(P&&!U.solid&&U.top<=1.5||z>U.top-.3||U.bot!==void 0&&z<U.bot)return;let X=Ar(U,m,y);X<T&&(!D||T-X>D.depth)&&(D={nx:U.nrm[U.k][0],nz:U.nrm[U.k][1],depth:T-X,vx:Z,vz:R,p:U})};for(let U of I.at(m,y))W(U,0,0);for(let U of O.dyn)Math.abs(U.cx-m)<20&&Math.abs(U.cz-y)<20&&W(U,U.vx,U.vz);return D},solid(m,y,T,z){for(let P of I.at(m,y))if(P.solid&&z<P.top&&!(P.bot!==void 0&&z<P.bot)&&Ar(P,m,y)<T)return!0;return!1}};return i.street=(m,y)=>{let T=null,z=14;for(let P of L){let D=m-P.A[0],W=y-P.A[1],U=D*P.t[0]+W*P.t[1];if(U<-4||U>P.L+4)continue;let Z=Math.abs(D*P.t[1]-W*P.t[0]);Z<z&&(z=Z,T=P)}return T&&T.name},i.cells=g,i.mkPoly=Cn,i.H=I,mv(i,g),i}function dv(i,t,e){return i.some(n=>n.k==="palace"&&Ar(Cn(n.inn),t[0],t[1])<-e*.3)}function pv(i,t,e,n,s,r){let o=Cn(t),a=0,c=1,l=Pe(n,e);for(let u=0;u<4;u++){let d=o.nrm[u],g=o.pts[u],M=l[0]*d[0]+l[1]*d[1],x=(g[0]-e[0])*d[0]+(g[1]-e[1])*d[1];if(Math.abs(M)<1e-6)continue;let f=x/M;M>0?c=Math.min(c,f):a=Math.max(a,f)}let h=vt(e,l,a),p=vt(e,l,c);Wn(i.marks,[vt(h,s,r),vt(p,s,r),vt(p,s,-r),vt(h,s,-r)].map(u=>Ht(u,.15)),Xe.paving)}function Xu(i,t,e){let n=i.posts,s={col:[.025,.027,.03],par:[.7,.45,0,0]};on(n,t[0],t[1],.1,.8,.11,.09,8,s),on(n,t[0],t[1],.8,7.2,.07,.05,8,s);let r=vt(t,e,1.7),o=vt(t,e,.85);Rn(n,[o[0],7.2,o[1]],e,[.9,.035,.035],s),Rn(n,[r[0],7.2,r[1]],e,[.36,.06,.15],s),i.lamps.push([r[0],7.1,r[1],.8]),i.bulbs.push([r[0],7.12,r[1],.8])}function mv(i,t){let e=i.minX-30,n=i.maxX+30,s=i.node(4,0)[1]-95,r=Le*th+175,o=1024,a=768,c=(n-e)/o,l=(r-s)/a,h=new Float32Array(o*a*3),p=(L,I,N,O)=>{let m=Math.max(0,(L-N-e)/c|0),y=Math.min(o-1,(L+N-e)/c|0),T=Math.max(0,(I-N-s)/l|0),z=Math.min(a-1,(I+N-s)/l|0);for(let P=T;P<=z;P++)for(let D=m;D<=y;D++){let W=Math.hypot(e+(D+.5)*c-L,s+(P+.5)*l-I);W<N&&O((P*o+D)*3,W)}},u=[1,.66,.34];for(let[L,I,N,O]of i.lamps)p(L,N,24,(m,y)=>{let T=Math.max(I,3),z=O*1.1*T*T*T/Math.pow(y*y+T*T,1.5)*(1-(y/24)**2);for(let P=0;P<3;P++)h[m+P]+=z*u[P]});for(let[L,I,N,O,m]of i.glow)p(L,I,N+3,(y,T)=>{let z=m*(1-T/(N+3))**1.6;for(let P=0;P<3;P++)h[y+P]+=z*O[P]});let d=4,g=o/d,M=a/d,x=new Float32Array(g*M),f=new Float32Array(g*M);for(let L of i.polys)if(L.top>8){let I=Math.max(0,(L.bb[0]-e)/c/d|0),N=Math.min(g-1,(L.bb[2]-e)/c/d|0),O=Math.max(0,(L.bb[1]-s)/l/d|0),m=Math.min(M-1,(L.bb[3]-s)/l/d|0);for(let y=O;y<=m;y++)for(let T=I;T<=N;T++)Ar(L,e+(T+.5)*c*d,s+(y+.5)*l*d)<0&&(x[y*g+T]=Math.max(x[y*g+T],L.top))}for(let L of i.trees){let I=(L[0]-e)/c/d|0,N=(L[1]-s)/l/d|0;I>=0&&N>=0&&I<g&&N<M&&(x[N*g+I]=Math.max(x[N*g+I],4.5))}for(let L=0;L<M;L++)for(let I=0;I<g;I++){if(x[L*g+I]>8){f[L*g+I]=-1;continue}let N=0;for(let O=0;O<12;O++){let m=Math.cos(O*.5236),y=Math.sin(O*.5236),T=0;for(let z=1;z<13;z++){let P=I+m*z|0,D=L+y*z|0;if(P<0||D<0||P>=g||D>=M)break;T=Math.max(T,x[D*g+P]/(z*c*d))}N+=1/(1+T*T)}f[L*g+I]=N/12}for(let L=0;L<5;L++){let I=f.slice();for(let N=1;N<M-1;N++)for(let O=1;O<g-1;O++)if(I[N*g+O]<0){let m=0,y=0;for(let T=-1;T<=1;T++)for(let z=-1;z<=1;z++){let P=I[(N+T)*g+O+z];P>=0&&(m+=P,y++)}y&&(f[N*g+O]=m/y)}}let A=new Uint16Array(o*a*4),_=Pu.toHalfFloat;for(let L=0;L<a;L++)for(let I=0;I<o;I++){let N=L*o+I,O=eh((I+.5)/d-.5,0,g-1.001),m=eh((L+.5)/d-.5,0,M-1.001),y=O|0,T=m|0,z=O-y,P=m-T,D=(W,U)=>Math.max(.3,f[Math.min(M-1,U)*g+Math.min(g-1,W)]);for(let W=0;W<3;W++)A[N*4+W]=_(Math.min(6,h[N*3+W]));A[N*4+3]=_((D(y,T)*(1-z)+D(y+1,T)*z)*(1-P)+(D(y,T+1)*(1-z)+D(y+1,T+1)*z)*P)}let v=new Ns(A,o,a,$n,wi);v.minFilter=v.magFilter=cn,v.needsUpdate=!0,i.map=v,i.mapRect=new Fe(e,s,1/(n-e),1/(r-s))}var uo=`
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec3 h23(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`,Ti=uo+`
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
`,vs=`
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
`;var Zu=new Uint8Array(65536);function gv(){let i=Zu,t=1234567;for(let n=0;n<i.length;n++)t=t*48271%2147483647,i[n]=t>>8&255;let e=new Ns(i,256,256,oo);return e.wrapS=e.wrapT=ms,e.minFilter=e.magFilter=cn,e.needsUpdate=!0,e}var Fn={};for(let[i,t]of Object.entries({uSunDir:new Q(0,1,0),uSunCol:new he,uZen:new he,uHor:new he,uGlow:new he,uGnd:new he,uRim:new he,uTime:0,uLamp:1,uWet:1,uCaus:1,uLit:.4,uShNear:null,uShFar:null,uShNearM:new ue,uShFarM:new ue,uCity:null,uCityR:new Fe,uHeadP:new Q,uHeadD:new Q(0,0,1),uHeadC:new he,uTailP:new Q,uTailC:new he,uRefl:null,uReflM:new ue,uOpera:new Fe,uBrake:0,uStars:0,uNoise:gv()}))Fn[i]={value:t};var Hs=[.6,.655],vv=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,c)=>Zu[(c&255)*256+(a&255)]/255;return(o(e,n)*(1-s)+o(e+1,n)*s)*(1-r)+(o(e,n+1)*(1-s)+o(e+1,n+1)*s)*r};function ih(i,t){let e=i*.16+7.3,n=t*.16+7.3,s=.5,r=0;for(let a=0;a<4;a++)r+=s*vv(e,n),[e,n]=[1.6*e-1.2*n,1.2*e+1.6*n],s*=.5;let o=Math.min(1,Math.max(0,(r-Hs[0])/(Hs[1]-Hs[0])));return o*o*(3-2*o)}var si=i=>new mn({glslVersion:Mi,...i,uniforms:{...Fn,...i.uniforms||{}}}),ri=`layout(location=0) out vec4 oCol;
`;function Ku(i){return si({uniforms:{pA:{value:i.plaster.a},pB:{value:i.plaster.b},bA:{value:i.brick.a},bB:{value:i.brick.b},tA:{value:i.tile.a},tB:{value:i.tile.b}},vertexShader:vs+`in vec3 aCol; in vec4 aPar; in float aSty; out vec3 vW,vN,vC; out vec2 vUv; flat out vec4 vP; flat out float vS;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vUv=uv; vC=aCol; vP=aPar; vS=aSty; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Ti+ri+`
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
      }`})}var Ju=`
uniform sampler2D uRefl; uniform mat4 uReflM;
vec3 planar(vec3 p,vec2 off,float r){ vec4 q=uReflM*vec4(p,1.); vec2 u=q.xy/q.w+off; float l=r*5.5; 
  vec3 c=textureLod(uRefl,u,l).rgb*.4; float st=.012+r*.11; c+=textureLod(uRefl,u+vec2(0.,st*.55),l+.4).rgb*.3+textureLod(uRefl,u-vec2(0.,st*.55),l+.4).rgb*.3; return c; }
`;function sh(i){let t={};for(let[e,n]of[["a","asphalt"],["p","paving"],["c","cobble"]])t[e+"A"]={value:i[n].a},t[e+"B"]={value:i[n].b};return si({uniforms:t,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:0,vertexShader:vs+`in float aTyp; in vec3 aCol; out vec3 vW,vN,vC; flat out float vT;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vT=aTyp; vC=aCol; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Ti+Ju+ri+`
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
        float pud=smoothstep(${Hs[0]},${Hs[1]},low+(.5-hgt)*.16)*pk; float damp_=max(wetK*smoothstep(.25,.6,low+.15),smoothstep(${(Hs[0]-.09).toFixed(3)},${Hs[0]},low)*pk*.9);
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
      }`})}function $u(){return si({transparent:!0,depthWrite:!0,vertexShader:"in float aD; out vec3 vW; out float vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vD=aD; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:Ti+Ju+ri+`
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
      }`,blending:Bl,blendSrc:Hl,blendDst:Jr})}function ju(i){return si({side:wn,uniforms:{tL:{value:i}},vertexShader:vs+`in float aR; uniform float uTime; out vec3 vW,vN; out vec2 vUv; out float vR,vI;
      void main(){ vec4 w=wpos(); 
        #ifdef USE_INSTANCING
          vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071);
        #else
          vI=0.;
        #endif
        w.xz+=sin(uTime*1.7+w.x*.7+w.y*2.+aR*6.)*.035*(w.y*.2); vW=w.xyz; vN=wnrm(normal); vUv=uv; vR=aR; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Ti+ri+`in vec3 vW,vN; in vec2 vUv; in float vR,vI; uniform sampler2D tL;
      void main(){ vec4 t=texture(tL,vUv); if(t.a<.42) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
        Surf s; vec3 au=mix(vec3(.55,.30,.045),vec3(.62,.42,.07),vR); vec3 gr=mix(vec3(.10,.16,.03),vec3(.2,.24,.05),vR); s.alb=mix(gr,au,smoothstep(.25,.75,vI+.25*(vR-.5)))*(.35+.75*t.r)*(.55+.45*smoothstep(-.9,.6,N.y)); s.n=N; s.rough=.75; s.metal=0.; s.ao=.55+.45*vR; s.spec=.6; s.emi=vec3(0.);
        vec3 c=shade(s,vW,vec3(0,1,0),V,vec3(0.),0.,.25); float bk=pow(max(dot(-V,uSunDir),0.),3.); c+=s.alb*uSunCol*(.10+bk*.5)*sunShadow(vW,vec3(0,1,0));
        oCol=vec4(c,1.); }`})}function Qu(i){return si({side:wn,uniforms:{tL:{value:i}},vertexShader:vs+"out vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:ri+"in vec2 vUv; uniform sampler2D tL; void main(){ if(texture(tL,vUv).a<.42) discard; oCol=vec4(1.); }"})}var Aa=(i={},t)=>si({defines:i,uniforms:t?{uB:t}:{},side:wn,vertexShader:vs+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:ri+"void main(){ oCol=vec4(1.); }"});function tf(){return si({side:Dn,depthWrite:!1,vertexShader:"out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:Ti+ri+`in vec3 vD; uniform float uStars; uniform vec4 uCloud;
      void main(){ vec3 d=normalize(vD); vec3 c=skyGrad(d); float s=max(dot(d,uSunDir),0.);
        if(d.y>.01){ vec2 p=d.xz/(d.y+.12)*1.15; float t=uTime*.006; float n=fbm(p*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float cl=smoothstep(uCloud.x,uCloud.x+.32,n)*smoothstep(.01,.16,d.y);
          float n2=fbm((p+normalize(uSunDir.xz)*.22)*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float lit=clamp(.5+(n-n2)*3.2,0.,1.);
          vec3 cc=mix(uZen*.55+uHor*.28,uGlow*1.05+uHor*.6,lit*(.35+.65*pow(s,1.5))); cc+=uGlow*pow(s,14.)*(1.-cl)*.9; c=mix(c,cc,cl*uCloud.y);
          vec2 g=floor(d.xz/(d.y+.3)*190.); float st=step(.9965,h21(g)); c+=st*uStars*(1.-cl)*h21(g+3.)*(.6+.4*sin(uTime*3.+h21(g)*40.)); }
        c+=uSunCol*smoothstep(.99955,.99985,dot(d,uSunDir))*uCloud.z*1.6;
        oCol=vec4(min(c,vec3(40.)),1.); }`,uniforms:{uCloud:Fn.uCloud||(Fn.uCloud={value:new Fe(.42,.8,1,0)})}})}function ef(){return si({vertexShader:"in vec3 aCol; out vec3 vW,vN,vC; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vC=aCol; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Ti+ri+`in vec3 vW,vN,vC; void main(){ vec3 N=normalize(vN+ (vec3(tnoise(vW.xz*.09),.5,tnoise(vW.zx*.11))-.5)*1.1); float n=fbm(vW.xz*.05); vec3 al=vC*(.5+n);
      vec3 c=al*(envDiff(N)+uSunCol/PI*max(dot(N,uSunDir),0.)); vec2 g=floor(vW.xz/14.); float li=step(.975,h21(g))*step(vW.y,120.)*step(length(fract(vW.xz/14.)-.5),.28); c+=li*vec3(1.,.6,.3)*uLamp*1.6*step(.12,vC.g+.1); oCol=vec4(c,1.); }`})}function nf(i){return si({uniforms:{tS:{value:i}},vertexShader:"in float aK; out vec2 vUv; out float vK; void main(){ vUv=uv; vK=aK; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:ri+"in vec2 vUv; in float vK; uniform sampler2D tS; uniform float uLamp; void main(){ vec3 t=texture(tS,vUv).rgb; vec3 g=textureLod(tS,vUv,4.).rgb; oCol=vec4(t*t*(1.6+4.2*uLamp)*vK+g*.25*uLamp+vec3(.012),1.); }"})}function sf(){return si({vertexShader:vs+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:ri+"uniform float uLamp; void main(){ oCol=vec4(vec3(1.,.72,.42)*(.4+uLamp*15.),1.); }"})}function xv(){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,512),t.strokeStyle=t.fillStyle="#fff",t.lineWidth=34,t.lineJoin="round",t.lineCap="butt";let e={D:[[[0,0],[70,0],[100,30],[100,130],[70,160],[0,160],[0,48]]],A:[[[0,160],[0,40],[32,0],[100,0],[100,160]],[[0,98],[100,98]]],I:[[[0,0],[0,160]]],N:[[[0,160],[0,0],[68,0],[100,34],[100,160]]],E:[[[104,0],[24,0],[0,24],[0,136],[24,160],[104,160]],[[0,80],[92,80]]],S:[[[104,0],[24,0],[0,22],[0,58],[22,80],[78,80],[100,102],[100,138],[76,160],[-4,160]]]},n=40;t.setTransform(1,0,-.1,1,24,48);for(let r of"DAINESE"){for(let o of e[r])t.beginPath(),o.forEach((a,c)=>t[c?"lineTo":"moveTo"](n+a[0],a[1])),t.stroke();n+=r==="I"?44:146}t.setTransform(1,0,0,1,0,256),t.beginPath(),t.moveTo(10,34),t.quadraticCurveTo(128,78,246,34),t.quadraticCurveTo(206,150,128,236),t.quadraticCurveTo(50,150,10,34),t.fill(),t.fillStyle="#000";for(let r of[-1,1])t.beginPath(),t.moveTo(128+r*74,74),t.quadraticCurveTo(128+r*40,92,128+r*12,92),t.lineTo(128+r*12,190),t.quadraticCurveTo(128+r*22,132,128+r*74,74),t.fill();let s=new Fs(i);return s.colorSpace=Di,s.anisotropy=8,s.wrapS=s.wrapT=ji,s.generateMipmaps=!0,s.minFilter=Jn,s}function fo(i={}){return si({defines:i,vertexShader:vs+`in vec3 aCol; in vec4 aMat; in float aAO; out vec3 vW,vN,vC,vL; out float vA; flat out vec4 vM; out vec2 vUv;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vC=aCol; vM=aMat; vA=aAO; vL=position; vUv=uv;
        #ifdef SKIN
          vL=aRest;
        #endif
        #ifdef USE_INSTANCING_COLOR
          if(int(aMat.w+.5)==4) vC=instanceColor;
        #endif
        gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Ti+ri+`in vec3 vW,vN,vC,vL; in float vA; flat in vec4 vM; in vec2 vUv; uniform float uBrake; uniform float uKick; uniform sampler2D tLogo;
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
        s.n=N; vec3 c=shade(s,vW,gn,V,vec3(0.),0.,kick); oCol=vec4(min(c,vec3(45.)),1.); }`,uniforms:{uKick:{value:1},tLogo:{value:i.RIDER?xv():null},...i.SKIN?{uB:{value:Array.from({length:10},()=>new ue)}}:{}}})}function rf(){return si({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"in float aA; in float aS; out float vA,vS; out vec2 vP; void main(){ vA=aA; vS=aS; vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:uo+ri+"in float vA,vS; in vec2 vP; void main(){ float t=.7+.5*vnoise(vP*22.); oCol=vec4(vec3(.004),clamp(vA*t*smoothstep(1.,.65,abs(vS)),0.,.82)); }"})}function of(){return si({transparent:!0,depthWrite:!1,vertexShader:"in vec4 iP; in vec4 iQ; out vec2 vU; out float vA,vK; out vec3 vW; void main(){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iQ.y),s=sin(iQ.y); vec2 p=mat2(c,s,-s,c)*position.xy; vW=iP.xyz+(R*p.x+U*p.y)*iP.w; vU=position.xy; vA=iQ.x; vK=iQ.z; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Ti+ri+`in vec2 vU; in float vA,vK; in vec3 vW; void main(){ float r=length(vU); float n=fbm(vU*1.9+vK*37.); float a=smoothstep(1.,.1,r+(n-.5)*.9)*vA; if(a<.004) discard; vec4 cm=cityMap(vW,vec3(0.)); vec3 V=normalize(cameraPosition-vW); float ph=.35+1.4*pow(max(dot(-V,uSunDir),0.),4.);
      vec3 L=vW-uHeadP; vec3 c=envDiff(vec3(0,1,0))*cm.a*.75+cm.rgb*uLamp*.4+uSunCol*.16*ph*sunShadow(vW,vec3(0,1,0))+uTailC*.3/(.4+dot(vW-uTailP,vW-uTailP)); oCol=vec4(c*(.75+.4*n),a); }`})}var Ca=Math.min,Pa=Math.max,Vs=Math.abs,cf=Math.hypot,Rr=(i,t=0,e=1)=>Ca(e,Pa(t,i)),Ra=(i,t,e)=>i+(t-i)*e,Ye=(i,t,e)=>{let n=Rr((e-i)/(t-i));return n*n*(3-2*n)},_v=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),os=i=>{let t=i-Math.floor(i),e=1-Vs(2*t-1);return e*Math.sqrt(e)},On=10,af=new Float64Array(5);function Cr(i,t){let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=Ye(0,1,(t-n[0])/(s[0]-n[0]))*.5+Rr((t-n[0])/(s[0]-n[0]))*.5;for(let o=0;o<5;o++)af[o]=Ra(n[o+1]||0,s[o+1]||0,r);return af}function Pr(i,t,e,n){let s=e[0],r=t-e[4],o=r>0?e[1]:e[2],a=Vs(i-e[3])/s,c=Vs(r)/o,l=(a**n+c**n)**(1/n);return l<.001?-Ca(s,o):(l-1)/cf((a/l)**(n-1)/s,(c/l)**(n-1)/o)}var Mv=[[-.06,.139,.102,.098],[.02,.14,.1,.096],[.09,.143,.104,.1],[.17,.163,.11,.112],[.25,.184,.114,.122],[.31,.192,.108,.122],[.36,.178,.092,.112],[.42,.13,.075,.09]],bv=[[-.11,.118,.085,.105],[-.05,.137,.098,.104],[.03,.14,.1,.116],[.09,.142,.1,.102],[.15,.134,.1,.097]],Sv=i=>.045*Math.sqrt(Rr((i-.165)/.16))+.006*Ye(.3,.44,i);function wv(i,t,e){let n=Pr(i,e,Cr(Mv,t),3.1);n=tn(n,t-(.405-.3*Pa(0,i-.05)),.035),n=tn(n,-(t+.07),.02),n=Ge(n,Mn(i-.15+(t-.23)*-.22,t-.215,e+.05,.036,.115,.052,.026),.035);{let a=i-.092,c=e+.103,l=.94*a-.34*c,h=.34*a+.94*c;n=Ge(n,Mn(l,t-.292,h,.062,.078,.018,.014),.034)}n=Ge(n,Mn(i-.078,t-.262,e-.094,.074,.052,.022,.016),.024),n=Ge(n,Ia(i,t,e,[.03,.44,-.016],[.178,.372,-.022],.05,.042),.04),n=Ge(n,Ia(i,t,e,[0,.36,-.012],[0,.474,.014],.072,.065),.035);let s=e<0?1:0;return n-=s*(.005*Ye(.007,-.003,i-Sv(t))*Ye(.15,.17,t)*Ye(.47,.44,t)),n+=s*.0065*_v(i,0,.02)*Ye(.16,.1,t)*Ye(0,.04,t),n-=.0048*os((t*1.25+e*.9)*21)*Ye(.075,.125,i)*Ye(.02,.06,t)*Ye(.2,.13,t),n-=(1-s)*.0042*os((t-i*.7)*20)*Ye(.03,.08,t)*Ye(.21,.15,t),n}function Ev(i,t,e){let n=Pr(i,e,Cr(bv,t),2.8);n=tn(n,t-.16,.02),n=tn(n,-(t+.092),.03);let s=Ye(0,-.05,e);return n=Ge(n,La(i-.056,t+.02,e+.04,.064,.092,.062),.07),n=Ge(n,Ia(i,t,e,[.05,.055,-.044],[.086,-.04,-.03],.04,.046),.06),n-=s*.0022*os((t-i*.9)*17)*Ye(-.03,-.07,t),n-=.0045*os((t+i*.8)*19)*(e>0?1:0)*Ye(-.09,-.04,t)*Ye(.09,.04,t),n}var Tv=[[-.06,.052,.054,.056],[0,.064,.06,.064],[.05,.066,.06,.066],[.11,.056,.055,.06],[.17,.05,.054,.056],[.23,.046,.048,.05],[.3,.044,.044,.046]];function Av(i,t,e){let n=Pr(i,e,Cr(Tv,t),2.7);return n=tn(n,-(t+.058),.035),n=tn(n,t-.312,.025),n=Ge(n,Mn(i-.026,t-.03,e+.002,.046,.06,.05,.024),.022),n=Ge(n,Mn(i,t-.15,e-.026,.03,.055,.026,.018),.02),n=Ge(n,Mn(i-.008,t-.14,e+.036,.03,.06,.022,.016),.02),n-.005*os((t+e*.5)*21)*Ye(.17,.21,t)*Ye(.3,.27,t)*(e>0?1:.35)}var Rv=[[-.04,.044,.044,.046],[.02,.048,.046,.05],[.07,.05,.047,.05],[.13,.043,.042,.044],[.2,.034,.035,.035],[.27,.03,.032,.031]];function Cv(i,t,e){let n=Pr(i,e,Cr(Rv,t),2.7);return n=tn(n,-(t+.044),.03),n=tn(n,t-.268,.01),n=Ge(n,Mn(i-.012,t-.07,e+.01,.038,.072,.034,.02),.02),n-.005*os((t-e*.6)*21)*Ye(0,.03,t)*Ye(.11,.07,t)*(e>0?1:0)}var Pv=[[-.08,.07,.078,.08],[0,.081,.086,.088],[.1,.089,.09,.09,0,.002],[.2,.08,.086,.078,0,.004],[.29,.067,.072,.066,0,.003],[.37,.058,.062,.058],[.47,.054,.058,.052]];function Iv(i,t,e){let n=Pr(i,e,Cr(Pv,t),2.7);return n=tn(n,-(t+.085),.04),n=tn(n,t-.47,.03),n=Ge(n,Mn(i-.034,t-.19,e-.03,.042,.13,.046,.026),.022),n=Ge(n,Mn(i+.028,t-.27,e-.04,.03,.065,.034,.02),.022),n=Ge(n,Mn(i,t-.428,e-.012,.052,.046,.05,.022),.018),n-.006*os((t-e*.9)*17)*Ye(-.03,.01,t)*Ye(.12,.06,t)*(e>0?1:.3)-.005*os((t+e*.5)*19)*(e<0?1:0)*Ye(.3,.34,t)*Ye(.45,.42,t)}var Lv=[[-.05,.05,.05,.046],[.02,.055,.052,.052],[.09,.056,.048,.066,0,-.004],[.15,.055,.046,.07,0,-.006],[.22,.049,.044,.058,0,-.004],[.3,.044,.044,.046],[.36,.044,.044,.046]];function Dv(i,t,e){let n=Pr(i,e,Cr(Lv,t),2.6);return n=tn(n,-(t+.052),.03),n=tn(n,t-.345,.01),n=Ge(n,tn(Mn(i,t-.115,e-.03,.036,.115,.026,.01),Vs(i)*.8+e-.074,.006),.014),n=Ge(n,Mn(i+.018,t-.125,e+.044,.026,.07,.026,.018),.02),n-.005*os((t-e*.7)*19)*Ye(.01,.04,t)*Ye(.1,.07,t)*(e<0?1:0)}function lf(i,t,e=.01){let n=[0,1,2,4,6,8].map(tt=>i[tt].clone().invert().elements),s=new Float64Array(6),r=[Ev,wv,Av,Cv,Iv,Dv],o=[[-.05,.1,.235],[.02,.44,.275],[0,.28,.115],[0,.25,.085],[0,.43,.145],[0,.34,.11]],a=new Float64Array(6),c=(tt,B,H)=>{let C=Vs(tt),ft=9;for(let wt=0;wt<6;wt++){let E=n[wt],b=o[wt],et=E[0]*C+E[4]*B+E[8]*H+E[12],st=E[1]*C+E[5]*B+E[9]*H+E[13],mt=E[2]*C+E[6]*B+E[10]*H+E[14],at=st-Rr(st,b[0],b[1]);a[wt]=Math.sqrt(et*et+at*at+mt*mt)-b[2],ft=Ca(ft,a[wt]+.16)}let ht=9;for(let wt=0;wt<6;wt++){if(a[wt]>ht+.07||a[wt]>ft+.07){s[wt]=a[wt];continue}let E=n[wt],b=E[0]*C+E[4]*B+E[8]*H+E[12],et=E[1]*C+E[5]*B+E[9]*H+E[13],st=E[2]*C+E[6]*B+E[10]*H+E[14];s[wt]=wt<2?r[wt](Vs(b),et,st):r[wt](-b,et,st),s[wt]<ht&&(ht=s[wt])}let Mt=Ge(s[0],s[1],.045),St=Ge(s[2],s[3],.026),Nt=Ge(s[4],s[5],.02);return Mt=Ge(Mt,Nt,.034),Ca(Ge(Mt,s[2],.04),St)},l=[-.46,.22,-.62],h=[.46,1.5,.42],p=[0,1,2].map(tt=>Math.ceil((h[tt]-l[tt])/e/4)*4+1),[u,d,g]=p,M=new Float32Array(u*d*g).fill(1),x=new Int32Array(u*d*g).fill(-1),f=(tt,B,H)=>(H*d+B)*u+tt,A=e*3.47*1.25+.012,_=new Uint8Array((u-1>>2)*(d-1>>2)*(g-1>>2)),v=u-1>>2,L=d-1>>2,I=new Uint8Array(M.length);for(let tt=0;tt<g-1;tt+=4)for(let B=0;B<d-1;B+=4)for(let H=u-5;H>=0;H-=4){if(H+4<=u>>1){let ht=_[((tt>>2)*L+(B>>2))*v+(u-5-H>>2)];_[((tt>>2)*L+(B>>2))*v+(H>>2)]=ht;for(let Mt=tt;Mt<=tt+4;Mt++)for(let St=B;St<=B+4;St++)for(let Nt=H;Nt<=H+4;Nt++){let wt=f(Nt,St,Mt);I[wt]||(M[wt]=M[f(u-1-Nt,St,Mt)],ht&&(I[wt]=1))}continue}let C=c(l[0]+(H+2)*e,l[1]+(B+2)*e,l[2]+(tt+2)*e),ft=Vs(C)<A;_[((tt>>2)*L+(B>>2))*v+(H>>2)]=ft?1:0;for(let ht=tt;ht<=tt+4;ht++)for(let Mt=B;Mt<=B+4;Mt++)for(let St=H;St<=H+4;St++){let Nt=f(St,Mt,ht);I[Nt]||(ft?(M[Nt]=c(l[0]+St*e,l[1]+Mt*e,l[2]+ht*e),I[Nt]=1):M[Nt]=C)}}let N=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],O=new Float32Array(8),m=[],y=[],T=[],z=[],P=e*.45,D=[],W=[0,1,3,2,5,4,7,6,9,8];for(let tt=0;tt<g-1;tt++)for(let B=0;B<d-1;B++)for(let H=u-2;H>=0;H--){if(H<u-1>>1){let lt=x[f(u-2-H,B,tt)];if(lt>=0){x[f(H,B,tt)]=m.length;let Et=m[lt],Ct=y[lt];m.push([-Et[0],Et[1],Et[2]]),y.push([-Ct[0],Ct[1],Ct[2]]),T.push(T[lt]),z.push(Float32Array.from(W,Kt=>z[lt][Kt]))}continue}if(!_[((tt>>2)*L+(B>>2))*v+(H>>2)])continue;let C=0;for(let lt=0;lt<8;lt++)O[lt]=M[f(H+(lt&1),B+(lt>>1&1),tt+(lt>>2))],O[lt]<0&&(C|=1<<lt);if(C===0||C===255)continue;let ft=0,ht=0,Mt=0,St=0;for(let[lt,Et]of N)if(O[lt]<0!=O[Et]<0){let Ct=O[lt]/(O[lt]-O[Et]);ft+=Ra(lt&1,Et&1,Ct),ht+=Ra(lt>>1&1,Et>>1&1,Ct),Mt+=Ra(lt>>2,Et>>2,Ct),St++}ft=l[0]+(H+ft/St)*e,ht=l[1]+(B+ht/St)*e,Mt=l[2]+(tt+Mt/St)*e;let Nt=0,wt=0,E=0,b=1;for(let lt=0;lt<2&&(Nt=c(ft+P,ht,Mt)-c(ft-P,ht,Mt),wt=c(ft,ht+P,Mt)-c(ft,ht-P,Mt),E=c(ft,ht,Mt+P)-c(ft,ht,Mt-P),b=cf(Nt,wt,E)||1,!lt);lt++){let Et=Rr(c(ft,ht,Mt)/(b/(2*P)),-e*.6,e*.6);ft-=Nt/b*Et,ht-=wt/b*Et,Mt-=E/b*Et}Nt/=b,wt/=b,E/=b;let et=0,st=1;for(let lt of[.014,.035,.07,.12])et+=Pa(0,lt-c(ft+Nt*lt,ht+wt*lt,Mt+E*lt))/lt*st,st*=.75;c(ft,ht,Mt);let mt=ft>=0?0:1,at=new Float32Array(On),Tt=[0,1,2+mt,4+mt,6+mt,8+mt],dt=0;for(let lt=1;lt<6;lt++)s[lt]<s[dt]&&(dt=lt);let yt=[[0,1,4],[1,0,2],[2,1,3],[3,2],[4,0,5],[5,4]][dt],Pt=0;for(let lt of yt){let Et=Math.exp(-(s[lt]-s[dt])/.012);at[Tt[lt]]=Et,Pt+=Et}for(let lt=0;lt<On;lt++)at[lt]/=Pt;x[f(H,B,tt)]=m.length,m.push([ft,ht,Mt]),y.push([Nt,wt,E]),T.push(Rr(1-et*.4,.12,1)),z.push(at)}let U=(tt,B,H,C)=>{tt<0||B<0||H<0||C<0||D.push([tt,B,H],[tt,H,C])},Z=(tt,B,H,C,ft)=>ft?U(tt,C,H,B):U(tt,B,H,C);for(let tt=1;tt<g-1;tt++)for(let B=1;B<d-1;B++)for(let H=1;H<u-1;H++){let C=x[f(H,B,tt)];if(C<0)continue;let ft=M[f(H,B,tt)]<0;ft!==M[f(H+1,B,tt)]<0&&Z(C,x[f(H,B-1,tt)],x[f(H,B-1,tt-1)],x[f(H,B,tt-1)],!ft),ft!==M[f(H,B+1,tt)]<0&&Z(C,x[f(H,B,tt-1)],x[f(H-1,B,tt-1)],x[f(H-1,B,tt)],!ft),ft!==M[f(H,B,tt+1)]<0&&Z(C,x[f(H-1,B,tt)],x[f(H-1,B-1,tt)],x[f(H,B-1,tt)],!ft)}let R=m.length,X=[];{let tt=new Set;for(let B of D)for(let H=0;H<3;H++){let C=B[H],ft=B[(H+1)%3],ht=C<ft?C*R+ft:ft*R+C;tt.has(ht)||(tt.add(ht),X.push(C,ft))}}let q=new Float32Array(R*On),J=new Float32Array(R*On);z.forEach((tt,B)=>q.set(tt,B*On));let w=new Float32Array(R).fill(1);for(let tt of X)w[tt]++;for(let tt=0;tt<14;tt++){J.set(q);for(let B=0;B<X.length;B+=2){let H=X[B]*On,C=X[B+1]*On;for(let ft=0;ft<On;ft++)J[H+ft]+=q[C+ft],J[C+ft]+=q[H+ft]}for(let B=0;B<R;B++){let H=1/w[B];for(let C=0;C<On;C++)J[B*On+C]*=H}[q,J]=[J,q]}let S=z.map((tt,B)=>q.subarray(B*On,(B+1)*On)).map(tt=>{let B=[...tt.keys()].sort((C,ft)=>tt[ft]-tt[C]).slice(0,4),H=B.reduce((C,ft)=>C+tt[ft],0);return[B,B.map(C=>tt[C]/H)]}),F=z.map(tt=>tt.indexOf(Pa(...tt))),V=new Ve({...Pn,aRest:3,aBi:4,aBw:4}),Y=new Map,ot=i.map(tt=>tt.clone().invert()),nt=new Q,it=(tt,B)=>{let H=tt*16+B,C=Y.get(H);if(C!==void 0)return C;nt.set(...m[tt]).applyMatrix4(ot[B]);let ft=t(B);return C=V.v({position:m[tt],normal:y[tt],uv:[0,0],aCol:ft[0],aMat:ft[1],aAO:T[tt],aRest:[nt.x,nt.y,nt.z],aBi:S[tt][0],aBw:S[tt][1]}),Y.set(H,C),C};for(let tt of D){let B=tt.map(C=>F[C]),H=B[0]===B[1]||B[0]===B[2]?B[0]:B[1];V.tri(...tt.map(C=>it(C,H)))}return{buf:V,field:c,inv:ot}}var Ai=Math.hypot,hf=Math.min,Ir=Math.max,Re=i=>(i-185)/430-.677,Ae=i=>(612-i)/430,Ua=i=>(i+.677)*430+185,uf=i=>612-i*430;function Lr(i,t=2,e=!0){let n=i.map(s=>[s[0],s[1],s[2]||0]);for(let s=0;s<t;s++){let r=[],o=n.length;for(let a=0;a<(e?o:o-1);a++){let c=n[a],l=n[(a+1)%o];c[2]||!e&&a===0?r.push(c):r.push([c[0]*.75+l[0]*.25,c[1]*.75+l[1]*.25,0]),!l[2]&&(e||a<o-2)?r.push([c[0]*.25+l[0]*.75,c[1]*.25+l[1]*.75,0]):!e&&a===o-2&&r.push(l)}n=r}return n}var ff=i=>i.filter((t,e)=>{let n=i[(e+1)%i.length];return Ai(t[0]-n[0],t[1]-n[1])>1e-5}),Uv=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},Nv=(i,t)=>{let e=Ai(t[0]-i[0],t[1]-i[1])||1;return[(t[1]-i[1])/e,-(t[0]-i[0])/e]},Da=(i,t,e,n)=>{let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=(o[t]-e)*n,l=(a[t]-e)*n;if(c>=0&&s.push(o),c>=0!=l>=0){let h=c/(c-l);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s};function xe(i,t,e){let n=e.it??2,s=ff(Lr(t,n).map(_=>[Re(_[0]),Ae(_[1])]));Uv(s)<0&&s.reverse();let r=s.length,o=typeof e.w=="function"?(_,v)=>e.w(Ua(v),uf(_)):()=>e.w,a=typeof e.m=="function"?(_,v)=>e.m(Ua(v),uf(_)):()=>e.m,[c,l]=e.bev||[.006,.006],h=e.steps||1,p=e.rim,u=e.side?[e.side]:[1,-1],d=s.map((_,v)=>Nv(_,s[(v+1)%r])),g=s.map((_,v)=>{let L=d[(v+r-1)%r],I=d[v],N=L[0]+I[0],O=L[1]+I[1],m=Ai(N,O)||1;N/=m,O/=m;let y=Ir(.5,N*I[0]+O*I[1]);return[N,O,1/y,L[0]*I[0]+L[1]*I[1]<.8]}),M=_=>s.map((v,L)=>[v[0]-g[L][0]*g[L][2]*_,v[1]-g[L][1]*g[L][2]*_]),x=(_,v)=>{let I=(o(_+.004,v)-o(_-.004,v))/.008,N=(o(_,v+.004)-o(_,v-.004))/(2*.004),O=Ai(1,I,N);return[1/O,-I/O,-N/O]},f=i.idx.length,A=(_,v,L,I,N,O)=>i.v({position:[_*v,L,I],normal:[_*N[0],N[1],N[2]],uv:[I,L],aCol:O[0],aMat:O[1],aAO:1});for(let _ of u){let v=M(c),L=e.h||.016,I=1e9,N=-1e9,O=1e9,m=-1e9;for(let S of v)I=hf(I,S[0]),N=Ir(N,S[0]),O=hf(O,S[1]),m=Ir(m,S[1]);let y=new Map,T=(S,F)=>{let V=Math.round(S*2e5)+"_"+Math.round(F*2e5),Y=y.get(V);return Y===void 0&&(Y=A(_,o(F,S),F,S,x(F,S),a(F,S)),y.set(V,Y)),Y},z=Math.ceil((N-I)/L),P=Math.ceil((m-O)/L);for(let S=0;S<z;S++){let F=Da(Da(v,0,I+S*L,1),0,I+(S+1)*L,-1);if(!(F.length<3))for(let V=0;V<P;V++){let Y=ff(Da(Da(F,1,O+V*L,1),1,O+(V+1)*L,-1));if(Y.length<3)continue;let ot=Y.map(nt=>new Ft(nt[0],nt[1]));for(let nt of yi.triangulateShape(ot,[]))i.idx.push(...nt.map(it=>T(Y[it][0],Y[it][1])))}}let D=S=>{let F=S/h*Math.PI/2;return h===1?{r:c*(1-S),d:l*S}:{r:c*(1-Math.sin(F)),d:l*(1-Math.cos(F)),th:F}},W=(S,F,V,Y,ot,nt,it)=>{for(let tt=0;tt<r;tt++){let B=(tt+1)%r,H=d[tt],C=g[tt][3]?H:g[tt],ft=g[B][3]?H:g[B];if(Ai(s[B][0]-s[tt][0],s[B][1]-s[tt][1])<1e-6)continue;let ht=[[S,F,tt,C,ot],[S,F,B,ft,ot],[V,Y,B,ft,nt],[V,Y,tt,C,nt]].map(([Mt,St,Nt,wt,E])=>A(_,St(Nt),Mt[Nt][1],Mt[Nt][0],E(wt,Nt),it(Nt)));i.idx.push(ht[0],ht[1],ht[2],ht[0],ht[2],ht[3])}},U=M(c*.5).map(S=>o(S[1],S[0])),Z=s.map(S=>p||a(S[1],S[0])),R=(S,F,V,Y)=>{let ot=x(v[F][1],v[F][0]),nt=[ot[0]*V,ot[1]*V+S[1]*Y,ot[2]*V+S[0]*Y],it=Ai(...nt);return[nt[0]/it,nt[1]/it,nt[2]/it]},X=v.map(S=>o(S[1],S[0]));for(let S=0;S<h;S++){let F=D(S),V=D(S+1),Y=h===1?.785:F.th,ot=h===1?.785:V.th;W(M(F.r),nt=>(S?U[nt]:X[nt])-F.d,M(V.r),nt=>U[nt]-V.d,(nt,it)=>R(nt,it,Math.cos(Y),Math.sin(Y)),(nt,it)=>R(nt,it,Math.cos(ot),Math.sin(ot)),nt=>Z[nt])}let q=U.map(S=>S-l),J=e.crown||0,w=e.inner!==void 0?1:J?4:1,G=S=>1-(1-S)**2;for(let S=0;S<w;S++){let F=S/w,V=(S+1)/w,Y=it=>e.inner??0,ot=it=>s.map((tt,B)=>[tt[0]+g[B][0]*J*G(it),tt[1]+g[B][1]*J*G(it)]),nt=it=>(tt,B)=>{let H=J?2*J*(1-it)/Ir(.03,q[B]):0,C=Ai(1,H);return[H/C,tt[1]/C,tt[0]/C]};W(ot(F),it=>q[it]+(Y(it)-q[it])*F,ot(V),it=>q[it]+(Y(it)-q[it])*V,nt(F),nt(V),it=>Z[it])}if(e.inner!==void 0){let S=s.map(V=>new Ft(V[0],V[1])),F=s.map(V=>A(_,e.inner,V[1],V[0],[-1,0,0],p||a(V[1],V[0])));for(let V of yi.triangulateShape(S,[]))i.idx.push(...V.map(Y=>F[Y]))}}xs(i,f)}function xs(i,t=0){let e=i.d.position,n=i.d.normal,s=i.idx;for(let r=t;r<s.length;r+=3){let[o,a,c]=[s[r]*3,s[r+1]*3,s[r+2]*3],l=e[a]-e[o],h=e[a+1]-e[o+1],p=e[a+2]-e[o+2],u=e[c]-e[o],d=e[c+1]-e[o+1],g=e[c+2]-e[o+2];if((h*g-p*d)*(n[o]+n[a]+n[c])+(p*u-l*g)*(n[o+1]+n[a+1]+n[c+1])+(l*d-h*u)*(n[o+2]+n[a+2]+n[c+2])<0){let x=s[r+1];s[r+1]=s[r+2],s[r+2]=x}}}var Fv={4:[[0,4,0,1.4,2,1.4],[1.6,2.4,1.6,0]],0:[[0,0,0,4,2.2,4,2.2,0,0,0]],1:[[.6,4,.6,0]],S:[[2,4,0,4,0,2,2,2,2,0,0,0]],V:[[0,4,1,0,2,4]],A:[[0,0,1,4,2,0],[.5,1.3,1.5,1.3]],R:[[0,0,0,4,2,4,2,2,0,2],[1,2,2,0]],T:[[0,4,2,4],[1,4,1,0]],P:[[0,0,0,4,2,4,2,2,0,2]],I:[[1,4,1,0]],L:[[0,4,0,0,2,0]],E:[[2,4,0,4,0,0,2,0],[0,2,1.6,2]],N:[[0,0,0,4,2,0,2,4]],H:[[0,0,0,4],[2,0,2,4],[0,2,2,2]],U:[[0,4,0,0,2,0,2,4]],Q:[[0,0,0,4,2,4,2,0,0,0],[1.3,1,2.4,-.6]],W:[[0,4,.5,0,1,3,1.5,0,2,4]]};function Dr(i,t,e,n,s,r,o,a,c,l=.55,h=3.1,p=1){let u=s/4,d=Math.cos(r),g=Math.sin(r),M=i.idx.length,x=a<0?1:-1,f=0;for(let A of t){for(let _ of Fv[A]||[])for(let v=0;v<_.length-2;v+=2){let[L,I,N,O]=[_[v],_[v+1],_[v+2],_[v+3]],m=Ai(N-L,O-I),y=(N-L)/m*l/2,T=(O-I)/m*l/2;L-=y,I-=T,N+=y,O+=T;let z=[[L-T,I+y],[L+T,I-y],[N+T,O-y],[N-T,O+y]].map(([P,D])=>{let W=(f+P)*u*p,U=(4-D)*u,Z=e+x*(W*d-U*g),R=n+W*g+U*d;return i.v({position:[a*o(Z,R),Ae(R),Re(Z)],normal:[a,0,0],uv:[0,0],aCol:c[0],aMat:c[1],aAO:1})});i.idx.push(z[0],z[1],z[2],z[0],z[2],z[3])}f+=(A==="1"||A==="I")&&p>1?1.9:h}xs(i,M)}function po(i,t,e=1.25,n=.0135,s=[-.45,0,-1.08],r=[68,104,152]){let o=new Uint8Array(r[0]*r[1]*r[2]),a=(l,h,p)=>{let u=(l-s[0])/n|0,d=(h-s[1])/n|0,g=(p-s[2])/n|0;return u<0||d<0||g<0||u>=r[0]||d>=r[1]||g>=r[2]?-1:(g*r[1]+d)*r[0]+u};for(let l of i){let h=l.d.position,p=l.idx;for(let u=0;u<p.length;u+=3){let d=p[u]*3,g=p[u+1]*3,M=p[u+2]*3,x=Ir(Ai(h[g]-h[d],h[g+1]-h[d+1],h[g+2]-h[d+2]),Ai(h[M]-h[d],h[M+1]-h[d+1],h[M+2]-h[d+2]),Ai(h[M]-h[g],h[M+1]-h[g+1],h[M+2]-h[g+2])),f=Math.ceil(x/n)||1;for(let A=0;A<=f;A++)for(let _=0;_<=f-A;_++){let v=A/f,L=_/f,I=1-v-L,N=a(h[d]*I+h[g]*v+h[M]*L,h[d+1]*I+h[g+1]*v+h[M+1]*L,h[d+2]*I+h[g+2]*v+h[M+2]*L);N>=0&&(o[N]=1)}}}let c=[];for(let l=0;l<30;l++){let h=1-(l+.5)/15,p=Math.sqrt(1-h*h),u=l*2.39996;c.push([Math.cos(u)*p,h,Math.sin(u)*p])}for(let l of t){let h=l.d.position,p=l.d.normal,u=l.d.aAO;for(let d=0;d<u.length;d++){let g=h[d*3],M=h[d*3+1],x=h[d*3+2],f=p[d*3],A=p[d*3+1],_=p[d*3+2],v=0,L=0;for(let I of c){let N=I[0]*f+I[1]*A+I[2]*_;if(!(N<.15)){L+=N;for(let O=1;O<8;O++){let m=n*(.7+O),y=a(g+f*n*1.3+I[0]*m,M+A*n*1.3+I[1]*m,x+_*n*1.3+I[2]*m);if(y>=0&&o[y]){v+=N*(1-O/10);break}}}}u[d]*=Ir(.1,1-v/L*e)}}}var ze=Q,xf=Math.hypot,_s=Math.min,en=Math.max,oi=Math.abs,ys=Math.PI,Je=(i,t=0,e=1)=>_s(e,en(t,i)),Ie=(i,t,e)=>i+(t-i)*e,un=(i,t,e)=>{let n=Je((e-i)/(t-i));return n*n*(3-2*n)},df=(i,t,e)=>Math.exp(-(((i-t)/e)**2));var zv=i=>612-i*430;function pf(i,t){let e=n=>{let s=0;for(;s<i.length-2&&n>i[s+1][0];)s++;let r=i[en(0,s-1)],o=i[s],a=i[s+1],c=i[_s(i.length-1,s+2)],l=Je((n-o[0])/(a[0]-o[0]));return o.map((h,p)=>{let u=(a[p]-r[p])/(a[0]-r[0]||1)*(a[0]-o[0]),d=(c[p]-o[p])/(c[0]-o[0]||1)*(a[0]-o[0]),g=l*l,M=g*l;return(2*M-3*g+1)*h+(M-2*g+l)*u+(3*g-2*M)*a[p]+(M-g)*d})};return(n,s,r=0)=>{let o=e(s),a=Math.cos(n),c=Math.sin(n),l=2/(o[6]||2.4),h=en(.002,o[1]),p=en(.002,c>0?o[2]:o[3]),u=h*Math.sign(a)*oi(a)**l,d=p*Math.sign(c)*oi(c)**l,g=u/(h*h),M=d/(p*p),x=xf(g,M)||1;g/=x,M/=x;let f=r+(t?t(n,s,u,d):0);return[u+(o[4]||0)+g*f,s,d+(o[5]||0)+M*f]}}function mf(i,t,e,n,s,r,o,a=3){let c=[];for(let d=0;d<=r;d++)for(let g=0;g<=s;g++)c.push(t(g/s*2*ys,Ie(e,n,d/r)));let l=i.n,h=i.idx.length,p=s+1,u=(d,g)=>[d[0]-g[0],d[1]-g[1],d[2]-g[2]];for(let d=0;d<=r;d++)for(let g=0;g<=s;g++){let M=c[d*p+g],x=u(c[d*p+(g+1>s?1:g+1)],c[d*p+(g?g-1:s-1)]),f=u(c[_s(r,d+1)*p+g],c[en(0,d-1)*p+g]),A=[f[1]*x[2]-f[2]*x[1],f[2]*x[0]-f[0]*x[2],f[0]*x[1]-f[1]*x[0]],_=xf(...A)||1;A=A.map(I=>I/_);let v=g/s*2*ys;A[0]*Math.cos(v)+A[2]*Math.sin(v)<0&&(A=A.map(I=>-I));let L=o(v,M[1],M[0],M[2]);i.v({position:M,normal:A,uv:[g/s,M[1]],aCol:L[0],aMat:L[1],aAO:1})}for(let d=0;d<r;d++)for(let g=0;g<s;g++){let M=l+d*p+g;i.quad(M,M+p,M+p+1,M+1)}for(let[d,g,M]of[[1,0,-1],[2,r,1]])if(a&d){let x=[0,0,0];for(let _=0;_<s;_++)for(let v=0;v<3;v++)x[v]+=c[g*p+_][v]/s;let f=o(0,x[1],x[0],x[2]),A=i.v({position:x,normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1});for(let _=0;_<s;_++){let v=l+g*p+_,L=i.v({position:c[g*p+_],normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1});_===s-1&&i.v({position:c[g*p],normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1}),i.tri(A,L,L+1)}}xs(i,h)}function Ur(i,t,e,n,s,r){let o=new br(new ss(t.map(a=>new Ft(a[0],a[1]))),{depth:e,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:1});fn(i,o,s,r,1)}var rh=(i,t=-.2)=>po([i],[i],1,.0125,[-.32,t,-.32],[52,80,52]),gf=(i,t=1)=>[[1,1,1],[i,.52,t,8]];function vf(i,t,e,n){let s=(r,o=20)=>Array.from({length:o},(a,c)=>[Math.cos(c/o*6.2832)*r,Math.sin(c/o*6.2832)*r]);Ur(i,s(t),.01,.006,K.armor,e),n&&Ur(i,s(t*.9),.015,.0025,K.sRed,e),Ur(i,s(t*.78),.0165,.003,K.armor,e),Ur(i,[[-t*.46,t*.34],[0,t*.16],[t*.46,t*.34],[t*.3,-t*.06],[0,-t*.48],[-t*.3,-t*.06]].map(r=>[-r[0],-r[1]]),.0205,.0012,K.sWhite,e)}function yf({mesh:i,flesh:t,body:e,steerIn:n,PIV:s}){let r=new sn,o=new sn,a=new sn;e.add(r),r.add(o),o.add(a),o.position.set(0,.115,-.008);{let E=new Ve(Pn);a.position.set(0,.434,.024),a.scale.setScalar(.93),mf(E,pf([[-.03,.052,.05,.055,0,0,2],[.03,.054,.052,.056,0,.004,2],[.08,.056,.054,.058,0,.008,2]]),-.03,.08,20,6,()=>K.pants2);let b=(st,mt,at)=>tn(tn(oi(mt-.15+(at-.1)*.1)-.043,-(at-.03-oi(st)*.1),.006),oi(st)-.2,.002),et=(st,mt,at)=>{let Tt=oi(st),dt=La(st,mt-.15,at+.004,.124,.134,.146);return dt=Ge(dt,Mn(st,mt-.16,at+.072,.078,.07,.078,.03),.05),dt=Ge(dt,tn(Mn(st,mt-.078,at-.07,.088,.04,.088,.03),Tt*.62+(at-.1)*.8-.062,.012),.022),dt=tn(dt,-(mt-.036-at*.1),.006),dt=Ge(dt,tn(Mn(st,mt-.236,at+.115,.052,.01,.05,.006),-(mt-.222),.004),.012),dt=Ge(dt,tn(Mn(Tt-.036,mt-.28,at-.012,.012,.012,.058,.005),mt-.292,.003),.006),tn(dt,-tn(b(st,mt,at),-(dt+.009),.002),.002)};_f(E,et,[-.15,.01,-.18],[.15,.312,.19],.0078,(st,mt,at)=>{let Tt=oi(st),dt=mt-.15+(at-.1)*.1;return oi(dt)<.0445&&at>.026?K.helmetB:mt<.05?K.helmetB:mt<.095-at*.12?K.helmetB:mt-.17>oi(at+.02)*-.2&&Tt<.018?K.helmetB:mt-.125+at*.32<0&&at<.04?K.helmetB:K.helmet});for(let st of[-1,1]){let mt=[];for(let at=0;at<=16;at++){let Tt=Ie(ys,1.22,at/16),dt=.05,yt=.22;for(let Pt=0;Pt<18;Pt++){let lt=(dt+yt)/2,Et=Math.cos(Tt)*lt;et(st*Math.sin(Tt)*lt,.125-Et*.32,Et)<0?dt=lt:yt=lt}mt.push([st*Math.sin(Tt)*(dt+6e-4),.125-Math.cos(Tt)*dt*.32,Math.cos(Tt)*(dt+6e-4)])}je(E,mt,.0052,K.sRed,40,6,1)}{let at=E.n,Tt=E.idx.length;for(let dt=0;dt<=8;dt++)for(let yt=0;yt<=36;yt++){let Pt=Ie(-1.38,1.38,yt/36),lt=Ie(-.31,.33,dt/8),Et=[Math.sin(Pt)*Math.cos(lt)*.1255,.15-(Math.cos(Pt)*.144-.1)*.1+Math.sin(lt)*.134,-.004+Math.cos(Pt)*Math.cos(lt)*.1475];E.v({position:Et,normal:[Math.sin(Pt)*Math.cos(lt),Math.sin(lt),Math.cos(Pt)*Math.cos(lt)],uv:[0,0],aCol:K.visor[0],aMat:K.visor[1],aAO:1})}for(let dt=0;dt<8;dt++)for(let yt=0;yt<36;yt++){let Pt=at+dt*37+yt;E.quad(Pt,Pt+1,Pt+36+2,Pt+36+1)}xs(E,Tt);for(let dt of[-.32,.34])je(E,Array.from({length:13},(yt,Pt)=>{let lt=Ie(-1.36,1.36,Pt/12);return[Math.sin(lt)*Math.cos(dt)*.1275,.15-(Math.cos(lt)*.144-.1)*.1+Math.sin(dt)*.134,-.004+Math.cos(lt)*Math.cos(dt)*.1495]}),.0032,K.helmetB,30,5,1)}for(let st of[-1,1]){ce(E,[st*.112,.15,.012],[st*.131,.15,.012],.024,.02,K.armor,8,1),ce(E,[st*.129,.15,.012],[st*.1325,.15,.012],.009,.008,K.steel,6,1);for(let mt=0;mt<3;mt++)De(E,st*(.03+mt*.013),.086-mt*.002,.1505-mt*.009,.0045,.01,.004,K.dark,0,st*.5);De(E,st*.036,.292,.045,.008,.003,.014,K.dark,.28)}for(let st=-1;st<=1;st++)De(E,st*.024,.168,-.152,.008,.013,.004,K.dark,-.1);rh(E,-.1),i(E.geo(),a)}let c=.285,l=.262,h=.425,p=.425,u=[],d=[.202,.352,-.014],g=[.096,-.032,.01];for(let E of[1,-1]){let b=new Ve(Pn),et=new sn,st=[.293,1.0512,.2795],mt=[.388,1.0512,.237],at=new ze(mt[0]-st[0],0,mt[2]-st[2]).normalize(),Tt=new ze(-at.z,0,at.x).normalize();Tt.z<0&&Tt.negate();let dt=(Vt,$,Rt)=>{let pt=new ze(Ie(st[0],mt[0],Vt),st[1],Ie(st[2],mt[2],Vt)).addScaledVector(Tt,Math.cos(Rt)*$);return[E*pt.x,pt.y+Math.sin(Rt)*$,pt.z]};for(let Vt=0;Vt<4;Vt++){let $=.16+Vt*.235,Rt=.0285;Vt===0?je(b,[dt($,.044,1.9),dt($,.05,1.1),dt($,.068,.55),dt($,.08,.12),dt($,.076,-.18)],.0098,K.glove,14,8,1):je(b,[dt($,.042,2),dt($,.041,1.25),dt($,.037,.45),dt($,Rt+.003,-.5),dt($,Rt,-1.4),dt($,Rt,-2.1)],.01-Vt*4e-4,K.glove,18,8,1);let bt=dt($,.049,1.55);ce(b,bt,dt($,.056,1.5),.0088,.006,K.sWhite,6,1)}je(b,[dt(.02,.046,2.6),dt(-.06,.04,3.3),dt(-.02,.032,4.1),dt(.12,.03,4.7)],.0108,K.glove,12,8,1);let yt=[E*.345,1.082,.178];{let Vt=dt(.08,.04,1.9),$=dt(.93,.038,1.9),Rt=dt(.93,.034,3.4),pt=dt(.08,.034,3.4),bt=(le,ie)=>[yt[0]+le,yt[1]+ie,yt[2]+.004],kt=[[Vt,bt(-E*.027,.017)],[$,bt(E*.025,.017)],[Rt,bt(E*.025,-.017)],[pt,bt(-E*.027,-.017)]],Wt=b.idx.length;for(let le=0;le<4;le++){let ie=kt[le],de=kt[(le+1)%4],We=[ie[0],de[0],de[1],ie[1]],xn=new ze(...We[1]).sub(new ze(...We[0])),Ri=new ze(...We[3]).sub(new ze(...We[0])),ci=xn.cross(Ri).normalize(),ke=new ze(...We[0]).add(new ze(...We[2])).multiplyScalar(.5),li=new ze(...Vt).add(new ze(...Rt)).add(new ze(...kt[0][1])).add(new ze(...kt[2][1])).multiplyScalar(.25);ci.dot(ke.sub(li))<0&&ci.negate();let Gi=We.map(Ci=>b.v({position:Ci,normal:[ci.x,ci.y,ci.z],uv:[0,0],aCol:K.leather[0],aMat:K.leather[1],aAO:1}));b.quad(...Gi)}for(let le of kt.flatMap((ie,de)=>[[ie[0],ie[1]],[ie[0],kt[(de+1)%4][0]]]))ce(b,le[0],le[1],.0085,.0085,K.leather,7,1);xs(b,Wt);let ne=[(Vt[0]+$[0]+yt[0]*2)/4,(Vt[1]+$[1])/4+yt[1]/2+.014,(Vt[2]+$[2])/4+yt[2]/2];De(b,ne[0],ne[1],ne[2]+.004,.027,.005,.021,K.sWhite,-.1,0,0,1),De(b,ne[0],ne[1]+.005,ne[2]+.004,.017,.003,.013,K.sRed,-.1,0,0,1)}ce(b,[yt[0],yt[1]-.002,yt[2]+.014],[yt[0]+E*.004,yt[1]+.01,yt[2]-.036],.034,.04,K.leather,14,1),ce(b,[yt[0]+E*.001,yt[1]+.003,yt[2]-.006],[yt[0]+E*.002,yt[1]+.006,yt[2]-.018],.0385,.0395,K.armor,14,1),po([b],[b],.9,.008,[E>0?.2:-.5,.95,.08],[40,34,40]),n.add(et),et.position.set(...yt);let Pt=new Ve(Pn),lt=pf([[.28,.05,.05,.052,0,0,2.4],[.34,.049,.049,.052,0,0,2.4],[.4,.045,.05,.048,0,.004,2.4],[.44,.04,.048,.044,0,.008,2.3]],(Vt,$)=>-.002*df($,.345,.004));mf(Pt,lt,.275,.44,26,18,(Vt,$,Rt,pt)=>$<.3?K.leather:pt>.012?K.sWhite:K.leather);for(let Vt of[.325,.372]){for(let pt=0;pt<22;pt++){let bt=pt/22*2*ys;ce(Pt,lt(bt,Vt,.001),lt(bt+2*ys/22,Vt,.001),.0065,.0065,K.leather,4,1)}let $=M(E),Rt=lt($>0?0:ys,Vt,.004);De(Pt,Rt[0],Vt,0,.005,.012,.014,K.redD,0,0,0,1)}rh(Pt,-.12);let Et=new Ve(Pn),Ct=(Vt,$,Rt)=>[Ua(Vt),zv($),Rt],Kt=Vt=>Re(Vt);xe(Et,[Ct(-.052,.075,1),Ct(.046,.078,1),Ct(.052,.045),Ct(.075,.008),Ct(.12,-.022),Ct(.168,-.036),Ct(.196,-.056),Ct(.197,-.074,1),Ct(-.07,-.074,1),Ct(-.077,-.045),Ct(-.066,0),Ct(-.058,.04)],{w:(Vt,$)=>{let Rt=Kt(Vt),pt=Ae($);return Ie(.036,.046,un(-.02,.11,Rt))-.02*un(.14,.2,Rt)-.012*un(-.045,.05,pt)*un(0,.08,Rt)-.014*un(-.05,0,pt)*un(.05,.15,Rt)+.004*un(-.05,-.075,pt)},bev:[.013,.014],steps:2,m:(Vt,$)=>{let Rt=Kt(Vt),pt=Ae($);return Rt>.135?K.leather:Rt<-.035?pt>.012&&pt<.04?K.redD:K.leather:pt<-.028+Rt*.12?K.sWhite:K.leather},crown:.004,h:.011}),xe(Et,[Ct(-.08,-.07,1),Ct(.2,-.07,1),Ct(.201,-.082,1),Ct(.18,-.089,1),Ct(.055,-.089,1),Ct(.04,-.083,1),Ct(.008,-.083,1),Ct(.002,-.1,1),Ct(-.074,-.1,1),Ct(-.081,-.092,1)],{w:Vt=>{let $=Kt(Vt);return Ie(.039,.05,un(-.02,.11,$))-.019*un(.14,.205,$)-.006*df($,.025,.03)},bev:[.003,.003],m:K.pants2,it:0,h:.012});for(let Vt=0;Vt<5;Vt++){let $=.056+Vt*.013,Rt=.026-Vt*.0125;ce(Et,[-.022,Rt,$],[.022,Rt,$],.0032,.0032,K.pants2,5,1)}De(Et,0,-.02,.128,.024,.004,.022,K.pants2,.32,0,0,1);for(let Vt of[-1,1])De(Et,Vt*.0415,.022,-.004,.004,.022,.022,K.armor,.1,0,0,1),ce(Et,[Vt*.042,.024,-.002],[Vt*.048,.024,-.002],.008,.007,K.steel,8,1);rh(Et,-.14);let Bt=()=>{let Vt=new sn;return e.add(Vt),Vt};i(b.geo(),et).position.set(-yt[0],-yt[1],-yt[2]);let te=[Bt(),i(Pt.geo(),e),i(Et.geo(),e)];u.push({s:E,arm:[Bt(),Bt()],hand:et,leg:te,wr:new ze(...yt),off:0})}function M(E){return-E}let x=new ze,f=new ze,A=new ze,_=new ze,v=new ze,L=new ue,I=new ue,N=new ze,O=new ze,m=new ze,y=new ze,T=(E,b,et,st)=>{_.subVectors(et,b).normalize(),A.crossVectors(_,st).normalize(),v.crossVectors(A,_),L.makeBasis(A,_,v),E.position.copy(b),E.quaternion.setFromRotationMatrix(L)},z=(E,b,et,st,mt,at)=>{let Tt=x.subVectors(b,E),dt=_s(Tt.length(),(et+st)*.999);Tt.normalize();let yt=(et*et-st*st+dt*dt)/(2*dt),Pt=Math.sqrt(en(0,et*et-yt*yt));return f.copy(mt).addScaledVector(Tt,-mt.dot(Tt)).normalize(),at.copy(E).addScaledVector(Tt,yt).addScaledVector(f,Pt)},P={},D=(E,b,et,st,mt)=>{let at=P[E]||(P[E]=[b,0]);for(let Tt=en(1,Math.ceil(mt*120)),dt=mt/Tt;Tt--;)at[1]+=((b-at[0])*et*et-at[1]*2*st*et)*dt,at[0]+=at[1]*dt;return at[0]},W=(E,b,et)=>Math.sin(E*b+et)*.5+Math.sin(E*b*1.73+et*2.1)*.3+Math.sin(E*b*2.91+et*.7)*.2,U=0,Z=null,R=0,X=0,q=0,J=0,w=0,G=0,S={t:2,y:0,p:0,hold:0},F=new ue,V=new _n,Y=new _n,ot=new ze,nt=new ze(0,0,1),it=new ue,tt=(E,b)=>.01*W(b,2.3,1)*Je(E.speed/6)*(1-E.slide)+.05*W(b,.5,4)*E.foot*Je(1-E.speed)*.4;function B(E,b,et,st,mt=!1){let at=E.slide,Tt=E.donut||0,dt=E.speed,yt=E.foot,Pt=E.footSide,lt=1-at,Et=E.grounded?0:1,Ct=mt?0:1,Kt=Ie(E.lean,E.steer*.95*Je(dt/6),.72),Bt=Je(oi(Kt)*1.75)*lt*(1-yt),jt=Je(E.beta,-1.1,1.1)*Je(dt/4),te=Je(E.aLong,-11,8),Vt=Je(te/5)*(1-.6*at),$=Je(-te/9),Rt=Je((te-G)/en(b,.001)*.02,-1,1);G=te,Z===null&&(Z=E.cue),E.cue!==Z&&(Z=E.cue,U=1),U=en(0,U-b*2.6),E.shiftT&&!X&&(q=1),X=E.shiftT,q=en(0,q-b*5),dt>.15&&(R=(R+dt*b/.8)%1),J=dt<.4&&E.throttle<.08?J+b:0;let pt=Je(dt/9)*Ct,bt=un(12,32,dt)*Ct,kt=Je(1-dt/1.5)*Ct,Wt=Math.sin(et*Ie(1.7,2.5,pt))*Ct,ne=Je(E.suspV,-2.5,2.5)*Ct;if(S.t-=b,S.t<0&&Ct)if(S.hold)S.hold=0,S.y=S.p=0,S.t=Ie(1.6,3.2,Math.random())*(kt>.5?1:1.7);else{let se=Math.random(),qe=Math.random()<.5?-1:1;S.hold=1,se<.28?(S.y=0,S.p=.3,S.t=.45):(S.y=qe*Ie(.35,.85,Math.random())*Ie(.55,1,kt),S.p=Ie(-.05,.1,Math.random()),S.t=Ie(.5,1.5,Math.random())*Ie(.6,1,kt))}let le=Ct*(1-Bt)*lt*(1-.5*bt),ie=D("gy",S.y*le,9,.85,b),de=D("gp",S.p*le,9,.85,b),We=Math.sin(et*90)*.0012*(E.rpm/9e3)*Ct,xn=D("hx",Kt*.118*lt*(1-yt)+Pt*.035*yt-E.lean*.15*at+E.steer*.1*Tt,11.5,.72,b)+.01*W(et,.43,2)*le*Ie(.6,1.5,kt),Ri=D("hz",-.335-.035*Vt-.09*Je(E.up||0)+.06*$-.03*un(20,38,dt)+.085*at+.05*Tt+.055*yt,9,.65,b)+.008*W(et,.31,5)*le,ci=D("hy",.9-E.susp*.55*(1-(E.sit||0))+.085*Et+.04*at+.02*U+.014*Je(-E.suspV,0,3)+.012*Bt,13,.42,b)+We;r.position.set(xn,ci,Ri),r.rotation.set(D("hp",.43+.07*Vt+.1*un(18,40,dt)-.05*$-.17*yt-.1*at,9,.7,b),D("hyw",Kt*.24*lt*(1-yt)+jt*.2,11,.75,b),D("hr",-Kt*.07*lt*(1-yt)+E.lean*.34*at,11,.7,b)+.014*W(et,.43,2)*le*(1+kt),"YXZ");let ke=D("cp",.3+.3*Vt+.3*un(14,38,dt)-.2*$-Rt*.1+.1*Bt-.12*at-.12*Et+.42*Je(E.up||0,-.2,.6)+.1*U-.15*yt,9,.55,b)+Wt*Ie(.007,.017,kt)+.01*W(et,6.1,1)*bt+D("sv",ne*.035,14,.4,b)+.035*q*(1-q)*4;o.rotation.set(ke,D("cy",Kt*.16*lt*(1-yt)+jt*.42+E.delta*.3,11,.6,b)+.02*W(et,.57,3)*le*(1+1.4*kt)+ie*.16,D("cr",-Kt*.12*lt*(1-yt)+E.lean*.5*at+E.steer*.1*Tt,11,.6,b)+.013*W(et,4.7,6)*bt+.014*W(et,.5,8)*le,"YXZ");let li=D("ly",Je(jt*.62+Kt*.75*lt*(1-yt)+E.steer*.55*Tt,-.95,.95),12,.8,b),Gi=D("lr",E.lean*.62+Kt*.1*lt,11,.75,b),Ci=r.rotation.x+ke;a.rotation.set(-Ci*.86+.04+.85*Je(E.up||0,-.2,.6)+de+D("np",$*.1-Vt*.05-ne*.05,13,.35,b)+.016*W(et,7.3,2)*bt-Wt*.01,li+ie,Gi+.022*W(et,.8,9)*le+.012*W(et,5.9,4)*bt,"YXZ"),r.updateMatrix(),o.updateMatrix(),I.makeRotationFromQuaternion(st),w=D("rest",J>2.6&&J%17<11.5?1:0,5.5,.95,b);let Xn=u.map(se=>se.wr.clone().sub(s).applyMatrix4(I).add(s)),Wi=se=>new ze(se.s*(d[0]-.012*Bt*(se.s===Math.sign(Kt)?1:0)),d[1]+Wt*Ie(.002,.006,kt)+.01*Vt+.008*$+.004*W(et,1.1,se.s*3)*le,d[2]+.016*$+.01*Vt).applyMatrix4(o.matrix).applyMatrix4(r.matrix);u.forEach((se,qe)=>{se.off=se.s>0?Je(w):0,se.off>.001&&(F.makeRotationFromQuaternion(se.leg[0].quaternion).setPosition(se.leg[0].position),ot.set(-se.s*.012,.215,.128).applyMatrix4(F),Xn[qe].lerp(ot,se.off),Xn[qe].y+=.07*Math.sin(ys*se.off))});for(let se=0;se<7;se++){let qe=0;if(u.forEach((Pi,pi)=>{Pi.off<.5&&(qe=en(qe,Wi(Pi).distanceTo(Xn[pi])-(c+l)*.985))}),qe<=0)break;let Ne=1-Je(qe*3.5,.08,.45);o.rotation.x+=_s(qe,.1)*1.1,o.rotation.y*=Ne,o.rotation.z*=Ne,r.rotation.y*=Ne,r.position.x*=Ne,r.position.z+=_s(qe,.1)*.5,r.updateMatrix(),o.updateMatrix()}u.forEach((se,qe)=>{let Ne=se.s,Pi=Wi(se),pi=Xn[qe],Ii=Math.sign(Kt||1)===Ne?1:0;N.set(Ne*(.8+.45*at+.3*Vt-.25*Bt*Ii+.1*W(et,2.7,Ne)*bt+.05*W(et,.7,Ne*2)*le),-.78+.7*at+.15*Vt-.25*Bt*Ii+.2*Bt*(1-Ii)-.25*yt+.1*W(et,3.3,Ne*4)*bt-.5*se.off,-.4-.5*se.off),z(Pi,pi,c,l,N,m),O.set(-Ne*.25,.35,1),T(se.arm[0],Pi,m,O),T(se.arm[1],m,pi,O.set(-Ne*.7,.25,.7)),se.off>.001?(it.copy(I).invert(),ot.copy(pi).sub(s).applyMatrix4(it).add(s),se.hand.position.copy(ot),_.set(0,1,0).applyQuaternion(se.leg[0].quaternion),V.setFromUnitVectors(nt,_),se.hand.quaternion.copy(Y).slerp(V,se.off*.9)):(se.hand.position.copy(se.wr),se.hand.quaternion.copy(Y));let k=Math.sign(E.lean||1)===Ne,ut=k?en(Je((at-.18)*1.6)*(dt>3||Tt>.2?1:0),Tt):0,xt=Ne===Pt?yt*(1-Tt)*(Et?0:1):0,gt=D("ft"+qe,en(ut,xt),9,.62,b),rt=D("kn"+qe,Ii?Bt*Je(dt/5)*(1-.45*un(.62,.95,oi(E.lean))):-.1*Bt,13,.58,b),Lt=xt>ut&&Ne===Pt,Xt=new ze(Ne*g[0],g[1],g[2]).applyMatrix4(r.matrix),Qt=E.lean,Jt=Lt?un(.15,.5,dt)*(1-un(1.7,2.6,dt)):0,re=R<.6,j=re?Ie(.27,-.21,R/.6):Ie(-.21,.27,un(0,1,(R-.6)/.4)),ct=re?0:.06*Math.sin((R-.6)/.4*ys),_t=Math.sin(et*23+qe)*.012*gt*Je(dt/6),At=Lt?.32:.5,Ot=Lt?Ie(Ie(-.05,.2,un(.8,3,dt)),j,Jt):Ie(.34,.2,Tt),qt=Lt?.1+ct*Jt+un(1.8,3.4,dt)*(.035+.02*Math.sin(et*17)):en(.1,.115+Math.tan(oi(Qt))*At*.95)+_t,zt=new ze(Ne*Ie(.19+.012*en(0,rt),At,gt),Ie(.412+.01*en(0,rt),qt,gt)+(Et?.02:0),Ie(-.272-.018*en(0,rt),Ot,gt)),It=Math.cos(E.lean),fe=Math.sin(E.lean),$t=e.position.y+_s((zt.z-.07)*E.pitch,(zt.z+.19)*E.pitch),ge=Ut=>(.106+(Lt?ct*Jt+un(1.8,3.4,dt)*(.03+.02*Math.sin(et*17)):0)*gt+.008+.045*(1-gt)*oi(fe)-$t+Ut*fe)/It;Et||(zt.y=en(zt.y,ge(zt.x)));let me=zt.distanceTo(Xt),ee=(h+p)*.985;me>ee&&zt.lerp(Xt,1-ee/me);let pe=Ie(.17+1.75*en(0,rt)+.8*_s(0,rt)+.05*W(et,.61,Ne*5)*le+.12*kt,1,gt),oe=ge(0)+.03;if(N.set(Ne*pe,.55,Ie(1,.85,gt)),z(Xt,zt,h,p,N,m),!Et)for(let Ut=0;Ut<6&&m.y<ge(m.x)-.035;Ut++)N.x*=.72,N.y+=.12,z(Xt,zt,h,p,N,m);T(se.leg[0],Xt,m,O.set(Ne*.1,1,.5)),T(se.leg[1],m,zt,O.set(Ne*Ie(.12+.55*en(0,rt),.5,gt),.25,1));let Dt=Ne*Ie(.12+.42*en(0,rt),.42,gt),Gt=Ie(.1+(Ne<0?.16*$:0)-(Ne>0?.5*q*(1-q)*2:0)+.02*W(et,.9,Ne*7)*le,.03,gt);y.set(-Math.sin(Qt)*gt,1,0).normalize(),v.set(Math.sin(Dt),-Math.sin(Gt),Math.cos(Dt)).normalize(),A.crossVectors(y,v).normalize(),_.crossVectors(v,A),L.makeBasis(A,_,v),se.leg[2].position.copy(zt),se.leg[2].quaternion.setFromRotationMatrix(L)}),ft&&ht((se,qe)=>C[qe].multiplyMatrices(se,ft.inv[qe]))}let H=Array.from({length:On},()=>new ue),C=t.uB?t.uB.value:Array.from({length:On},()=>new ue),ft=null;function ht(E){H[0].copy(r.matrix),H[1].multiplyMatrices(r.matrix,o.matrix),u.forEach((b,et)=>{[b.arm[0],b.arm[1],b.leg[0],b.leg[1]].forEach((st,mt)=>{st.updateMatrix(),H[2+mt*2+et].copy(st.matrix)})}),H.forEach(E)}B({slide:0,donut:0,speed:13,foot:0,footSide:1,lean:0,steer:0,beta:0,aLong:0,grounded:!0,cue:0,shiftT:0,throttle:.3,suspV:0,susp:0,rpm:3e3,delta:0,pitch:0},1/60,0,new _n,!0);let St=[];ht((E,b)=>{St[b]=E.clone()}),ft=lf(St,E=>E<2?gf(E===0?1:0):gf(1+(E>>1),M(E&1?-1:1)));let Nt=new Oe(ft.buf.geo(),t.mat);t.depth&&(Nt.userData.depthMat=t.depth),e.add(Nt);let wt=(E,b,et,st,mt)=>{let at=St[E],Tt=new ze(0,b,0).applyMatrix4(at),dt=new ze(et,0,st).normalize().transformDirection(at),yt=.01;for(let lt=0;lt<60;lt++){let Et=ft.field(Tt.x+dt.x*yt,Tt.y+dt.y*yt,Tt.z+dt.z*yt);if(Et>-4e-4)break;yt+=en(8e-4,-Et*.6)}let Pt=new ze(et,0,st).normalize();return zn(Pt.x*(yt-mt),b,Pt.z*(yt-mt),0,Math.atan2(Pt.x,Pt.z),0)};u.forEach((E,b)=>{let et=M(E.s),st=new Ve(Pn),mt=wt(2+b,.026,et,.1,.008);Ur(st,[[-.036,-.046],[-.046,-.008],[-.034,.044],[0,.058],[.034,.044],[.046,-.008],[.036,-.046],[0,-.056]],.006,.006,K.alu2,mt),Ur(st,[[-.018,-.024],[-.02,.008],[0,.03],[.02,.008],[.018,-.024]],.0115,.003,K.sRed,mt),i(st.geo(),E.arm[0]),st=new Ve(Pn),vf(st,.034,wt(4+b,.002,et*.45,-.9,.008),0),i(st.geo(),E.arm[1]),st=new Ve(Pn),vf(st,.054,wt(8+b,.02,et*.62,.78,.009),1);let at=new sn;i(st.geo(),at),E.leg[1].add(at)});for(let E in P)delete P[E];return Z=null,G=0,{update:B,micro:tt,parts:[r,...u.flatMap(E=>[...E.arm,E.hand,...E.leg]),Nt]}}var Pn={position:3,normal:3,uv:2,aCol:3,aMat:4,aAO:1},ai=Q,bs=Math.hypot,Na=Math.min,Ms=Math.max,Nr=Math.abs,oh=(i,t=0,e=1)=>Na(e,Ms(t,i)),kv=(i,t,e)=>{let n=oh((e-i)/(t-i));return n*n*(3-2*n)},qn=(i,t,e)=>i+(t-i)*e,Ge=(i,t,e)=>{let n=Ms(e-Nr(i-t),0)/e;return Na(i,t)-n*n*e*.25},tn=(i,t,e)=>-Ge(-i,-t,e),Mn=(i,t,e,n,s,r,o)=>{let a=Nr(i)-n+o,c=Nr(t)-s+o,l=Nr(e)-r+o;return bs(Ms(a,0),Ms(c,0),Ms(l,0))+Na(Ms(a,c,l),0)-o},La=(i,t,e,n,s,r)=>{let o=bs(i/n,t/s,e/r),a=bs(i/n/n,t/s/s,e/r/r);return a<1e-6?-Na(n,s,r):o*(o-1)/a},Ia=(i,t,e,n,s,r,o)=>{let a=s[0]-n[0],c=s[1]-n[1],l=s[2]-n[2],h=i-n[0],p=t-n[1],u=e-n[2],d=oh((h*a+p*c+u*l)/(a*a+c*c+l*l));return bs(h-a*d,p-c*d,u-l*d)-qn(r,o,d)};var K={black:[[.016,.016,.018],[0,.42,0,3]],gloss:[[.012,.012,.014],[0,.2,0,3]],bronze:[[.31,.225,.165],[.7,.36,0,0]],brown:[[.1,.062,.036],[.35,.4,0,3]],steel:[[.55,.54,.52],[1,.28,0,0]],chrome:[[.75,.75,.76],[1,.1,0,0]],alu:[[.38,.38,.39],[1,.42,0,0]],dark:[[.03,.03,.032],[.6,.5,0,0]],frame:[[.02,.02,.022],[.4,.4,0,0]],rubber:[[.016,.016,.017],[0,.85,0,0]],knob:[[.024,.024,.025],[0,.8,0,0]],tread:[[.02,.02,.021],[0,.85,0,1]],seat:[[.022,.021,.021],[0,.72,0,2]],yellow:[[.75,.85,.02],[0,.45,.25,0]],heat:[[.42,.3,.2],[1,.3,0,0]],led:[[1,.96,.9],[0,.2,14,0]],ring:[[1,.97,.92],[0,.2,9,0]],tail:[[1,.03,.015],[0,.3,11,5]],amber:[[.8,.3,.03],[0,.3,.5,0]],lcd:[[.35,.7,.9],[0,.2,1.1,0]],glass:[[.01,.012,.014],[0,.06,0,0]],plate:[[.34,.34,.33],[0,.6,0,0]],disc:[[.46,.46,.47],[.55,.38,0,0]],shell:[[.046,.047,.049],[.2,.34,0,3]],bronze2:[[.2,.16,.13],[.5,.36,0,3]],badge:[[.62,.62,.6],[.3,.35,0,0]],badge2:[[.42,.3,.21],[.8,.25,0,0]],alu2:[[.075,.075,.08],[.8,.42,0,0]],fork:[[.022,.022,.024],[.5,.24,0,3]],white:[[.72,.72,.7],[0,.35,0,3]],red:[[.55,.03,.025],[.3,.3,0,3]],amber2:[[.55,.2,.05],[.7,.3,0,0]],reflex:[[.85,.3,.02],[0,.15,.12,0]],jacket:[[.03,.033,.038],[0,.8,0,2]],jacket2:[[.085,.055,.03],[0,.75,0,2]],jeans:[[.022,.03,.052],[0,.85,0,2]],glove:[[.02,.018,.016],[0,.6,0,2]],boot:[[.035,.02,.012],[0,.5,0,2]],sole:[[.3,.27,.2],[0,.9,0,0]],pack:[[.055,.058,.05],[0,.85,0,2]],sRed:[[.5,.024,.008],[0,.38,0,3]],redD:[[.26,.012,.005],[0,.5,0,7]],sWhite:[[.4,.4,.395],[0,.4,0,3]],leather:[[.02,.02,.022],[0,.42,0,7]],leather2:[[.42,.41,.39],[0,.5,0,7]],leather3:[[.145,.07,.032],[0,.46,0,7]],tex:[[.055,.058,.066],[0,.78,0,7]],pants:[[.052,.076,.125],[0,.8,0,7]],pants2:[[.03,.031,.034],[0,.7,0,7]],armor:[[.028,.029,.031],[0,.32,0,3]],bootL:[[.05,.042,.036],[0,.42,0,7]],piping:[[.62,.7,.04],[0,.5,0,0]],helmet:[[.4,.4,.395],[0,.22,0,3]],helmetB:[[.015,.015,.017],[0,.25,0,3]],visor:[[.01,.012,.016],[.2,.05,0,0]],bone:[[.7,.68,.6],[0,.6,0,2]]};function fn(i,t,e,n,s=1){let r=t.attributes.position,o=t.attributes.normal,a=t.attributes.uv,c=i.n,l=new ai,h=new ai,p=new ve;n=n||new ue,p.getNormalMatrix(n);for(let u=0;u<r.count;u++)l.fromBufferAttribute(r,u).applyMatrix4(n),h.fromBufferAttribute(o,u).applyMatrix3(p).normalize(),i.v({position:[l.x,l.y,l.z],normal:[h.x,h.y,h.z],uv:a?[a.getX(u),a.getY(u)]:[0,0],aCol:e[0],aMat:e[1],aAO:typeof s=="function"?s(l):s});if(t.index)for(let u=0;u<t.index.count;u++)i.idx.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)i.idx.push(c+u)}var zn=(i,t,e,n=0,s=0,r=0,o=1)=>new ue().compose(new ai(i,t,e),new _n().setFromEuler(new Qn(n,s,r)),typeof o=="number"?new ai(o,o,o):new ai(...o));function je(i,t,e,n,s=24,r=8,o=.8){let a=new to(t.map(c=>new ai(...c)),!1,"centripetal");fn(i,new va(a,s,e,r),n,null,o)}function ce(i,t,e,n,s,r,o=10,a=.85){let c=new ai(...t),l=new ai(...e),h=l.clone().sub(c),p=h.length(),u=new _n().setFromUnitVectors(new ai(0,1,0),h.normalize());fn(i,new is(s,n,p,o,1),r,new ue().compose(c.add(l).multiplyScalar(.5),u,new ai(1,1,1)),a)}var De=(i,t,e,n,s,r,o,a,c=0,l=0,h=0,p=.85)=>fn(i,new ti(s*2,r*2,o*2),a,zn(t,e,n,c,l,h),p);function _f(i,t,e,n,s,r,o){let a=[0,1,2].map(A=>Math.ceil((n[A]-e[A])/s)+1),[c,l,h]=a,p=new Float32Array(c*l*h),u=new Int32Array(c*l*h).fill(-1),d=(A,_,v)=>(v*l+_)*c+A;for(let A=0;A<h;A++)for(let _=0;_<l;_++)for(let v=0;v<c;v++)p[d(v,_,A)]=t(e[0]+v*s,e[1]+_*s,e[2]+A*s);let g=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],M=new Float32Array(8),x=o||t,f=s*.5;for(let A=0;A<h-1;A++)for(let _=0;_<l-1;_++)for(let v=0;v<c-1;v++){let L=0;for(let R=0;R<8;R++)M[R]=p[d(v+(R&1),_+(R>>1&1),A+(R>>2))],M[R]<0&&(L|=1<<R);if(L===0||L===255)continue;let I=0,N=0,O=0,m=0;for(let[R,X]of g)if(M[R]<0!=M[X]<0){let q=M[R]/(M[R]-M[X]);I+=qn(R&1,X&1,q),N+=qn(R>>1&1,X>>1&1,q),O+=qn(R>>2,X>>2,q),m++}I=e[0]+(v+I/m)*s,N=e[1]+(_+N/m)*s,O=e[2]+(A+O/m)*s;let y=t(I+f,N,O)-t(I-f,N,O),T=t(I,N+f,O)-t(I,N-f,O),z=t(I,N,O+f)-t(I,N,O-f),P=bs(y,T,z)||1;y/=P,T/=P,z/=P;let D=t(I,N,O);I-=y*D*.8,N-=T*D*.8,O-=z*D*.8;let W=0,U=1;for(let R of[.012,.03,.06,.11])W+=Ms(0,R-x(I+y*R,N+T*R,O+z*R))/R*U,U*=.7;let Z=r(I,N,O,y,T,z);u[d(v,_,A)]=i.v({position:[I,N,O],normal:[y,T,z],uv:[I,N],aCol:Z[0],aMat:Z[1],aAO:oh(1-W*.42,.12,1)})}for(let A=0;A<h-1;A++)for(let _=0;_<l-1;_++)for(let v=0;v<c-1;v++){let L=p[d(v,_,A)]<0,I=(N,O,m,y,T)=>{N<0||O<0||m<0||y<0||(T?i.quad(N,y,m,O):i.quad(N,O,m,y))};_&&A&&L!==p[d(v+1,_,A)]<0&&I(u[d(v,_,A)],u[d(v,_-1,A)],u[d(v,_-1,A-1)],u[d(v,_,A-1)],!L),v&&A&&L!==p[d(v,_+1,A)]<0&&I(u[d(v,_,A)],u[d(v,_,A-1)],u[d(v-1,_,A-1)],u[d(v-1,_,A)],!L),v&&_&&L!==p[d(v,_,A+1)]<0&&I(u[d(v,_,A)],u[d(v-1,_,A)],u[d(v-1,_-1,A)],u[d(v,_-1,A)],!L)}}function Gs(i,t,e,n=.9){for(let s=0;s<t.length-1;s++){let[r,o,a,c]=t[s],[l,h,p]=t[s+1],u=bs(l-r,h-o)||1,d=(h-o)/u,g=-(l-r)/u,M=i.n,x=v=>{let L=t[v],I=t[v+1],N=bs(I[0]-L[0],I[1]-L[1])||1;return[(I[1]-L[1])/N,-(I[0]-L[0])/N]},f=(v,L)=>{if(!t[v]||!t[L+1]||v<0||t[v][3]!==t[L][3])return null;let I=x(v),N=x(L);return I[0]*N[0]+I[1]*N[1]>.6?[(I[0]+N[0])/2,(I[1]+N[1])/2]:null},A=f(s-1,s)||[d,g],_=f(s,s+1)||[d,g];for(let v=0;v<=e;v++){let L=v/e*6.283185,I=Math.cos(L),N=Math.sin(L);i.v({position:[o,I*r,N*r],normal:[A[1],I*A[0],N*A[0]],uv:[v/e,a],aCol:c[0],aMat:c[1],aAO:n}),i.v({position:[h,I*l,N*l],normal:[_[1],I*_[0],N*_[0]],uv:[v/e,p],aCol:c[0],aMat:c[1],aAO:n})}for(let v=0;v<e;v++){let L=M+v*2;i.quad(L,L+2,L+3,L+1)}}}function Mf(i,t,e,n,s){let r=new Ve(Pn),o=t/2,a=K.tread,c=K.rubber,l=[];for(let d=0;d<=10;d++){let g=d/5-1;l.push([i-.011-.034*g*g-.012*g**4,o*g*.985,g,c])}Gs(r,[...l,[i-.062,o*.98,0,c],[e+.012,o*.72,0,c],[e+.004,o*.66,0,c]],72,.95),Gs(r,[[e+.004,-o*.66,0,c],[e+.012,-o*.72,0,c],[i-.062,-o*.98,0,c],[i-.046,-o*.985,0,c]],72,.95);{let g=[[0,.3,1],[.62,.27,0],[-.62,.27,0]];for(let M=0;M<30;M++)for(let[x,f,A]of g){let _=(M+(A?.5:0))/30*6.2832,v=i-.034*x*x-.012*x**4-.008,L=-Math.atan(.068*x/o*1.25),I=new ue().makeRotationX(_).multiply(zn(x*o,v,0,0,0,L));fn(r,new ti(f*2*o,.017,6.2832*i/30*(A?.74:.7)),K.knob,I,1)}for(let M=0;M<30;M++)for(let x of[-1,1]){let f=(M+.5)/30*6.2832;fn(r,new ti(.01,.026,6.2832*i/30*.62),K.knob,new ue().makeRotationX(f).multiply(zn(x*(o*.975),i-.057,0,0,0,x*.16)),1)}}let h=K.gloss,p=o*.7;Gs(r,[[e-.006,-p,0,h],[e+.008,-p,0,h],[e+.008,-p+.012,0,h],[e-.012,-p*.5,0,h],[e-.012,p*.5,0,h],[e+.008,p-.012,0,h],[e+.008,p,0,h],[e-.006,p,0,h],[e-.026,p*.42,0,h],[e-.026,-p*.42,0,h],[e-.006,-p,0,h]].reverse(),56,.7),Gs(r,[[0,-o*.62,0,K.dark],[.034,-o*.62,0,K.dark],[.034,-o*.5,0,K.dark],[.05,-o*.46,0,K.dark],[.05,-o*.38,0,K.dark],[.028,-o*.3,0,K.dark],[.028,o*.3,0,K.dark],[.05,o*.38,0,K.dark],[.05,o*.46,0,K.dark],[.034,o*.5,0,K.dark],[.034,o*.62,0,K.dark],[0,o*.62,0,K.dark]],20,.7);for(let d=0;d<32;d++){let g=d/32*6.2832,M=d%2?1:-1,x=g+(d%4<2?.42:-.42);ce(r,[M*o*.42,Math.cos(x)*.046,Math.sin(x)*.046],[M*.012,Math.cos(g)*(e-.02),Math.sin(g)*(e-.02)],.0021,.0021,K.black,4,1)}let u=s?-o-.012:o+.02;Gs(r,[[n*.74,u-.0025,0,K.disc],[n,u-.0025,0,K.disc],[n,u+.0025,0,K.disc],[n*.74,u+.0025,0,K.disc],[n*.74,u-.0025,0,K.disc]].reverse(),40,.85),Gs(r,[[n*.74,u-.0025,0,K.disc],[n,u-.0025,0,K.disc],[n,u+.0025,0,K.disc],[n*.74,u+.0025,0,K.disc]].map(d=>[d[0],d[1],0,K.disc]),40,.85);for(let d=0;d<6;d++){let g=d/6*6.2832;ce(r,[u,Math.cos(g)*.04,Math.sin(g)*.04],[u,Math.cos(g+.3)*n*.78,Math.sin(g+.3)*n*.78],.007,.005,K.bronze,6,.8)}for(let d=0;d<30;d++){let g=d/30*6.2832,M=n*(.8+.13*(d%3)/2);ce(r,[u-.003,Math.cos(g)*M,Math.sin(g)*M],[u+.003,Math.cos(g)*M,Math.sin(g)*M],.0042,.0042,K.dark,6,.4)}if(s)for(let d of[0,1])Gs(r,[[.05,o*.66,0,K.dark],[.098,o*.66,0,K.dark],[.102,o*.66+.006,0,K.dark],[.05,o*.66+.006,0,K.dark],[.05,o*.66,0,K.dark]][d?"reverse":"slice"](),44,.7);return r.geo()}function bf(i,t=i,e=null){let n=new sn,s=new sn,r=new sn,o=new sn,a=new sn;n.add(s),s.add(r);let c=(w,G)=>{let S=new Oe(w,i);return G.add(S),S},l=25*Math.PI/180,h=new ai(0,Math.cos(l),-Math.sin(l)),p=new ai(0,.9,.347),u=.68,d=-.677,g=.293,M=.306,x=w=>u-(w-g)*Math.tan(l),f=new Ve(Pn),A=new Ve(Pn),_=(w,G,S)=>[S,Ae(G),Re(w)],v=(w,G,S)=>kv(G,S,w),L=(w,G)=>{let S=qn(.066,.104,v(w,150,390));S=qn(S,.137,v(w,400,500)),S-=.034*v(w,545,618),S-=.045*v(G,232,210)*v(w,430,470),S-=.022*v(G,285,372);let F=v(w+(G-250)*.9,452,466)*(1-v(w,592,604))*v(G,224,230)*(1-v(G,262,280));return S-.017*F};xe(f,[[455,213,1],[490,211],[540,210],[572,212],[590,222],[604,238],[613,256,1],[603,271],[590,285],[574,291],[535,296],[495,301],[462,305],[441,312],[424,324],[404,343],[393,356],[384,363],[373,366,1],[340,346],[302,320],[282,303],[277,294],[283,286],[298,284],[380,286],[394,281],[408,266],[436,236]],{w:L,bev:[.009,.008],steps:2,m:K.shell,crown:.012,h:.0125}),xe(f,[[146,270,1],[158,257,1],[200,259],[262,265],[330,272],[385,279],[402,276,1],[400,340],[374,368,1],[353,367],[334,363,1],[290,336],[250,311],[231,299],[208,289],[180,279]],{w:(w,G)=>L(w,G)-.0055,bev:[.007,.007],m:K.bronze2,h:.016});for(let w of[-1,1]){let G=(S,F)=>L(S,F)+8e-4;je(f,Lr([[392,291],[385,289],[300,288],[287,292],[287,300],[304,313]],2,!1).map(S=>_(S[0],S[1],w*G(...S))),.0011,K.badge,40,4,1),Dr(f,"SVARTPILEN",w<0?306:350,291.5,4.4,0,G,w,K.badge,.7,3.2),ce(f,_(379,351,w*.1),_(379,351,w*(L(379,351)+.003)),.0155,.0155,K.dark,6),ce(f,_(379,351,w*.1),_(379,351,w*(L(379,351)+.0045)),.007,.007,K.black,6)}xe(f,[[508,228],[574,230],[589,232],[589,249],[574,249],[508,246],[496,245],[496,228]],{w:(w,G)=>L(w,224)*.4+L(w,285)*.6+.0015,inner:.1,bev:[.0025,.002],m:K.black,h:.03});for(let w of[-1,1])Dr(f,"401",w<0?521:577,233,11.5,0,(G,S)=>L(G,224)*.4+L(G,285)*.6+.003,w,K.badge,.85,4,2.45);let O=[[155,256,1],[155,246],[160,237],[171,232],[215,231],[262,231,1],[273,231],[284,238],[299,248],[318,253],[345,255],[366,253],[383,245],[402,231],[422,220],[447,212,1],[436,235],[410,263],[397,275],[384,278],[330,271],[262,264],[200,258]],m=(w,G)=>qn(.07,.113,v(w,150,285))-.043*v(w,335,440)+.006*v(G,236,262);xe(f,O,{w:m,bev:[.0135,.02],steps:3,m:(w,G)=>Nr(w-264)<1.1?K.dark:K.seat,crown:.006,h:.014});for(let w of[-1,1])je(f,[[157,243],[205,243],[216,245],[226,252],[239,263]].map(G=>_(G[0],G[1],w*(m(...G)+6e-4))),.0013,K.yellow,24,4,1),xe(f,[[168,259,1],[173,249,1],[203,250,1],[209,260,1]],{w:(G,S)=>m(G,S)+.004,inner:.05,bev:[.004,.003],m:K.badge,it:0,h:.05,side:w});for(let w of[172,188,204,220,236,250])ce(f,_(w,230.4,-.055),_(w,230.4,.055),.0016,.0016,K.black,4,.8);xe(f,[[150,272,1],[160,262,1],[178,264,1],[205,284,1],[190,291,1],[165,284,1]],{w:.046,m:K.black,it:0,bev:[.006,.006],h:.05}),De(f,0,Ae(268),Re(151)-.003,.058,.0105,.007,K.black,.25),De(f,0,Ae(268),Re(151)-.008,.052,.0055,.005,K.tail,.25);{xe(f,[[441,206,1],[447,202,1],[578,203,1],[587,206,1],[585,212,1],[548,210,1],[470,209,1],[445,212,1]],{w:(G,S)=>.082-.012*v(G,545,590),inner:.05,m:K.black,it:0,bev:[.004,.003],h:.04});for(let G of[447,480,514,548,580])De(f,0,Ae(206.5),Re(G),.055,.0045,.01,K.black,.02);for(let[G,S]of[[470,215],[550,217]])for(let F of[-1,1])De(f,F*.055,Ae(S),Re(G),.012,.014,.02,K.dark,-.3)}xe(f,[[583,213,1],[603,211,1],[611,222],[618,240],[617,249,1],[612,255,1],[603,236],[594,224]],{w:(w,G)=>.098-.03*v(G,235,210),bev:[.006,.006],m:K.bronze2,it:1,crown:.008}),xe(f,[[580,302,1],[604,299,1],[617,312,1],[612,335,1],[585,347,1]],{w:.118,inner:.06,m:K.shell,it:0,bev:[.009,.008],h:.03}),xe(f,[[624,344,1],[643,349,1],[640,362,1],[617,421,1],[600,414,1],[600,400,1]],{w:.135,inner:.118,m:K.black,it:0,bev:[.006,.005],h:.03});{let w=[630,352],G=[610,412],S=26;for(let F=0;F<=S;F++){let V=F/S,Y=qn(w[0],G[0],V),ot=qn(w[1],G[1],V);De(f,0,Ae(ot),Re(Y)+.004,.118,.0012,.017,K.alu,-.32,0,0,.8)}De(f,0,Ae(382),Re(618),.117,.072,.009,K.dark,.32)}for(let w of[-1,1]){let G=[];for(let S=0;S<=28;S++){let F=S/28*6.2832,V=Math.cos(F)*5,Y=Math.sin(F)*5+(Math.sin(F)>=0?19:-19),ot=.37;G.push(_(616.5+V*Math.cos(ot)-Y*Math.sin(ot),386+V*Math.sin(ot)+Y*Math.cos(ot),w*.1362))}je(f,G,.0021,K.yellow,80,5,1)}for(let w of[-1,1]){let G=(F,V,Y=.0125,ot=K.frame)=>ce(f,_(F[0],F[1],w*F[2]),_(V[0],V[1],w*V[2]),Y,Y,ot,9,.9);G([640,248,.03],[606,282,.098],.0165),G([606,282,.098],[448,378,.118],.0165),G([448,378,.118],[418,336,.1],.0115),G([636,268,.03],[612,334,.1],.0125),G([612,334,.1],[570,366,.122]),G([570,366,.122],[508,405,.124]),G([508,405,.124],[450,418,.122]),G([427,334,.1],[562,299,.112],.0085),G([578,300,.105],[580,358,.118],.0105),G([487,360,.118],[572,362,.122],.0095),G([475,366,.12],[505,404,.124],.0095),G([448,378,.118],[450,418,.122],.013),G([418,336,.1],[370,366,.085],.011),G([448,378,.11],[350,340,.075],.0095),xe(f,[[432,372,1],[454,372,1],[456,395,1],[438,418,1],[432,446,1],[414,452,1],[410,432,1],[424,404,1]],{w:.128,inner:.112,m:K.frame,it:0,bev:[.004,.004],side:w,h:.05}),xe(f,[[552,390,1],[588,366,1],[591,384,1],[578,410,1],[574,446,1],[562,450,1],[562,410,1]],{w:.132,inner:.118,m:K.frame,it:0,bev:[.004,.004],side:w,h:.05});for(let[F,V]of[[559,391],[586,373],[569,443],[443,384],[444,410],[420,440]])ce(f,_(F,V,w*.12),_(F,V,w*.1365),.0065,.0055,K.steel,6,1);xe(f,[[300,437,1],[313,433,1],[331,444,1],[351,467,1],[420,463,1],[431,447,1],[439,456,1],[441,484,1],[431,495,1],[352,491,1],[341,480,1],[318,470,1]],{w:.134,inner:.118,m:K.black,it:0,bev:[.006,.005],side:w,h:.05});for(let[F,V,Y]of[[429,460,.0105],[420,494,.008],[434,490,.008],[413,505,.007],[350,485,.009]])ce(f,_(F,V,w*.13),_(F,V,w*.142),Y,Y*.85,K.steel,10,1);ce(f,_(374,478,w*.13),_(374,478,w*.225),.0095,.0105,K.steel,8,1),De(f,w*.19,Ae(475),Re(374),.036,.0055,.018,K.dark);for(let F=0;F<5;F++)De(f,w*(.162+F*.014),Ae(473),Re(374),.0025,.005,.017,K.steel);ce(f,_(430,497,w*.14),_(478,512,w*.15),.006,.005,K.dark,6),ce(f,_(478,512,w*.14),_(478,512,w*.2),.0065,.0065,K.steel,7);let S=(F,V)=>qn(.122,.098,v(F,210,400));xe(f,[[418,452,1],[424,478,1],[345,482,1],[262,492],[205,502],[175,500],[170,484],[182,474],[262,462],[330,450,1]],{w:S,inner:.084,m:K.black,it:1,bev:[.006,.005],side:w,h:.03}),xe(f,[[402,418,1],[412,432,1],[330,450,1],[240,470,1],[226,466,1],[320,430,1]],{w:F=>S(F)-.006,inner:.086,m:K.black,it:0,bev:[.005,.004],side:w,h:.05}),ce(f,_(184,487,w*.1),_(184,487,w*.137),.019,.017,K.steel,6,1),ce(f,_(184,487,w*.1),_(184,487,w*.142),.009,.009,K.dark,10,1)}ce(f,_(644,205,0),_(662,252,0),.031,.031,K.frame,14),xe(f,[[402,462,1],[440,432,1],[500,424,1],[566,430,1],[588,470,1],[592,505,1],[560,534,1],[440,534,1],[402,512,1]],{w:(w,G)=>.118-.02*v(w,545,590)-.02*v(w,440,405),m:K.dark,it:0,bev:[.012,.01],h:.02}),xe(f,[[507,408,1],[562,402,1],[570,436,1],[512,440,1]],{w:.086,m:K.dark,it:0,bev:[.004,.004],h:.05});for(let w=0;w<5;w++)xe(f,[[504+w,410+w*5.4,1],[565+w*1.2,403.5+w*5.4,1],[565.4+w*1.2,405.8+w*5.4,1],[504.4+w,412.3+w*5.4,1]],{w:.1,m:K.alu2,it:0,bev:[.001,.001],h:.1});xe(f,[[508,356,1],[520,348,1],[566,350,1],[578,366,1],[566,402,1],[506,408,1]],{w:.09,m:(w,G)=>G<370?K.bronze2:K.dark,it:0,bev:[.01,.008],h:.02}),xe(f,[[452,385,1],[500,372,1],[506,402,1],[462,418,1]],{w:.06,m:K.dark,it:1,bev:[.006,.006],h:.05});for(let w of[-1,1]){let G=w<0?485:500,S=479,F=w<0?.15:.14,V=w<0?.081:.071,Y=(nt,it,tt,B,H=36,C=nt)=>ce(f,_(G,S,w*it),_(G,S,w*tt),nt,C,B,H,1);if(xe(f,w<0?[[449,462,1],[455,444,1],[474,436,1],[522,439,1],[539,462,1],[540,480,1],[527,505,1],[511,531,1],[480,531,1],[450,521,1],[446,492,1]]:[[462,452,1],[490,440,1],[528,446,1],[540,474,1],[530,506,1],[500,524,1],[466,510,1]],{w:F-.013,inner:.1,m:K.bronze,it:0,bev:[.006,.006],side:w,h:.05}),Y(V,.1,F+.004,K.bronze),Y(V,F+.004,F+.013,K.bronze,36,V-.009),Y(V*.62,F+.012,F+.0145,K.bronze2),Y(V*.52,F+.0145,F+.0155,K.bronze),w<0){Dr(f,"H",G-5.5,S-10,20,0,()=>F+.0163,w,K.badge2,.62),je(f,Lr([[471,465],[499,465],[499,493],[471,493]],2).concat([[474.5,465]]).map(nt=>_(nt[0],nt[1],w*(F+.0157))),.0016,K.badge2,40,4,1);for(let nt of[-7,0,7])De(f,w*(F+.016),Ae(462.5-(nt?0:1.5)),Re(G+nt),.001,.0055,.004,K.badge2)}let ot=w<0?[[450,462],[457,443],[482,434],[524,438],[540,474],[529,502],[512,529],[486,533],[461,526],[447,494]]:[[462,452],[490,440],[528,446],[540,474],[530,506],[500,524],[466,510]];for(let[nt,it]of ot)ce(f,_(nt,it,w*.11),_(nt,it,w*(F-.008)),.0095,.0085,K.bronze,8,1),ce(f,_(nt,it,w*(F-.009)),_(nt,it,w*(F-.003)),.0052,.0045,K.steel,6,1);if(w<0){for(let[nt,it]of[[492,520],[504,517],[515,511]])ce(f,_(nt,it,w*(F-.01)),_(nt+5,it-14,w*(F-.01)),.003,.003,K.bronze2,5,1);ce(f,_(462,504,-.12),_(462,504,-.146),.013,.012,K.dark,14,1),ce(f,_(534,461,-.12),_(534,461,-.15),.015,.014,K.dark,8,1),ce(f,_(537,523,-.09),_(537,523,-.12),.024,.022,K.dark,20,1)}}xe(f,[[446,330,1],[500,312,1],[566,298,1],[574,352,1],[508,352,1],[470,372,1],[446,366,1]],{w:w=>.066-.012*v(w,520,570),m:K.black,it:0,bev:[.012,.01],h:.03});for(let w of[-1,1])je(f,[_(436,352,w*.06),_(480,330,w*.078),_(520,318,w*.075),_(566,306,w*.07),_(612,296,w*.05)],.0042,K.rubber,20,5),je(f,[_(470,410,w*.1),_(482,380,w*.09),_(500,344,w*.078),_(540,330,w*.07)],.0035,K.rubber,16,5),De(f,w*.07,Ae(330),Re(486),.006,.012,.02,K.dark,.3),ce(f,_(526,372,w*.088),_(526,372,w*.1),.022,.019,K.alu2,16);xe(f,[[405,462,1],[440,455,1],[452,480,1],[440,512,1],[408,506,1]],{w:.134,inner:.1,m:K.black,it:0,bev:[.007,.006],side:1,h:.05});for(let w of[1,-1]){let G=_(420,484-w*13,.108),S=_(184,481-w*41,.108);ce(f,G,S,.0078,.0078,K.dark,6,.8)}xe(f,[[205,444,1],[215,434,1],[400,463,1],[398,471,1]],{w:.118,inner:.1,m:K.black,it:0,bev:[.004,.003],side:1,h:.08}),xe(f,[[432,547,1],[452,524,1],[540,522,1],[596,499,1],[604,524,1],[579,546,1]],{w:w=>.112-.03*v(w,550,604),m:K.black,it:0,bev:[.008,.008],h:.03});for(let w of[-1,1])for(let[G,S]of[[448,541],[501,542],[544,539],[567,533],[584,520]])ce(f,_(G,S,w*.09),_(G,S,w*.115),.0055,.005,K.steel,6,1);je(f,[_(566,392,-.02),_(594,398,-.03),_(606,430,-.05),_(604,480,-.06),_(588,515,-.05),_(560,528,-.03)],.021,K.heat,34,12,1),xe(f,[[330,508],[342,497],[368,494,1],[402,505,1],[410,532,1],[388,541,1],[350,536,1]],{w:.118,m:K.dark,it:1,bev:[.014,.012],steps:2,h:.03}),je(f,[_(372,518,-.1),_(352,517,-.122),_(332,512,-.142),_(312,503,-.155)],.023,K.steel,20,14,1);for(let w of[349,356])ce(f,_(w,517,-.112),_(w+3,517.5,-.114),.0265,.0265,K.steel,18,1);{let w=[[168,393,1],[201,396,1],[213,409,1],[232,427,1],[287,457,1],[326,498,1],[312,523,1],[256,508,1],[232,486,1],[170,441,1],[159,434,1],[158,414,1]],G=(S,F)=>.213-.038*v(S,235,325)-.006*v(S,185,158)-.012*v(Nr(F-418-(S-180)*.52),14,40);xe(f,w,{w:G,inner:.128,m:(S,F)=>K.black,it:0,bev:[.018,.016],side:-1,h:.02}),je(f,[[199,397.5],[187,416],[172,440]].map(([S,F])=>_(S,F,-(G(S,F)-(F<400||F>435?.008:-8e-4)))),.0022,K.dark,10,5,.6),ce(f,_(172,404,-.17),_(164,398,-.17),.029,.029,K.dark,18,.5),ce(f,_(165,399,-.17),_(161.5,396.5,-.17),.031,.031,K.steel,18,1),ce(f,_(162.5,397.2,-.17),_(161,396,-.17),.026,.026,K.rubber,18,.15),Dr(f,"HUSQVARNA",226,452,7.5,.62,(S,F)=>G(S,F)+8e-4,-1,K.badge,.62,3),je(f,Lr([[232,485],[238,480],[262,493],[271,488],[268,477],[252,468]],2,!1).map(S=>_(S[0],S[1],-(G(...S)+6e-4))),.0011,K.badge2,30,4,1),De(f,-.128,Ae(424),Re(262),.012,.03,.012,K.dark,.5)}{let w=[366,356],G=[334,434],S=(Y,ot,nt)=>{let it=G[0]-w[0],tt=G[1]-w[1],B=bs(it,tt),H=-tt/B,C=it/B;return _(w[0]+it*Y+H*Math.cos(nt)*ot,w[1]+tt*Y+C*Math.cos(nt)*ot,-.045+Math.sin(nt)*ot/430)},F=[];for(let Y=0;Y<=90;Y++)F.push(S(.12+.66*Y/90,16,Y/90*6*6.2832));je(f,F,.0062,K.white,190,7,1);let V=(Y,ot,nt,it)=>ce(f,S(Y,0,0),S(ot,0,0),nt,nt,it,16,.9);V(0,1.08,.015,K.dark),V(.06,.12,.041,K.white),V(.78,.84,.041,K.white),V(.84,.92,.03,K.amber2),V(.92,.97,.034,K.dark)}xe(f,[[262,367,1],[274,374],[294,396],[308,420],[313,442,1],[301,446,1],[290,424],[276,397],[258,376,1]],{w:.062,m:K.black,it:1,bev:[.008,.008],crown:.006}),xe(f,[[116,357,1],[114,372],[96,392],[76,424],[62,452],[56,470],[38,481,1],[36,466],[44,434],[66,396],[92,368],[108,358]],{w:w=>.082-.018*v(w,60,34),m:K.black,it:2,bev:[.01,.012],crown:.004,h:.02}),xe(f,[[36,366,1],[92,367,1],[78,388,1],[57,428,1],[28,441,1],[33,419,1],[50,397,1],[51,374,1]],{w:.034,m:K.black,it:0,bev:[.004,.004],h:.05});for(let w of[-1,1])je(f,[_(184,474,w*.128),_(150,420,w*.13),_(112,384,w*.105),_(92,380,w*.06)],.0085,K.dark,18,7),ce(f,_(52,384,w*.03),_(50,384,w*.105),.0055,.0045,K.dark,6),De(f,w*.122,Ae(384),Re(49),.021,.01,.011,K.black),De(f,w*.123,Ae(384),Re(44),.018,.0075,.003,K.amber);De(f,0,Ae(406),Re(35),.078,.058,.0025,K.plate,.36),De(f,0,Ae(406),Re(35)+.003,.083,.063,.0015,K.dark,.36),De(f,0,Ae(368),Re(40),.03,.006,.012,K.dark);{let w=new Ve(Pn);Dr(w,"NA 401",0,0,20,0,()=>0,-1,K.dark,.75,3.6);let G=w.d.position,S=Re(0),F=Ae(10),V=0;for(let tt=2;tt<G.length;tt+=3)V=Ms(V,G[tt]-S);let Y=zn(0,Ae(406),Re(35),.36),ot=new ai,nt=f.n;for(let tt=0;tt<w.n;tt++)ot.set(-(G[tt*3+2]-S-V/2)*.6,(G[tt*3+1]-F)*.95,-.0036).applyMatrix4(Y),f.v({position:[ot.x,ot.y,ot.z],normal:[0,.35,-.94],uv:[0,0],aCol:K.dark[0],aMat:K.dark[1],aAO:1});let it=f.idx.length;f.idx.push(...w.idx.map(tt=>tt+nt)),xs(f,it)}o.position.copy(p),a.position.copy(p).negate(),o.add(a),r.add(o);for(let w of[-1,1]){let G=w*.099,S=(V,Y=0)=>{let ot=(V-205)/275;return _(641+ot*123+Y,V,G)},F=(V,Y,ot,nt,it=18,tt=ot)=>ce(A,S(V),S(Y),ot,tt,nt,it,1);F(200,372,.0275,K.fork),F(372,380,.0295,K.steel),F(380,392,.0265,K.steel),F(392,398,.0285,K.red),F(398,463,.0215,K.chrome),F(458,480,.0275,K.dark),F(480,500,.024,K.dark,18,.018),F(197,201,.0245,K.steel),De(A,G-w*.002,Ae(496),Re(769),.017,.022,.022,K.dark,.42),ce(A,_(770,497,w*.08),_(770,497,w*.124),.013,.012,K.steel,6,1),xe(A,[[702,384,1],[709,381,1],[742,466,1],[741,478,1],[735,474,1]],{w:.112,inner:.088,m:K.black,it:0,bev:[.003,.003],side:w,h:.05}),xe(A,[[738,376,1],[745,380,1],[782,463,1],[775,470,1],[764,452,1]],{w:.112,inner:.088,m:K.black,it:0,bev:[.003,.003],side:w,h:.05}),xe(A,[[694,334,1],[704,330,1],[719,364,1],[709,369,1]],{w:.1305,inner:.12,m:K.reflex,it:0,bev:[.002,.002],side:w,h:.05}),je(A,[_(626,186,w*.03),_(624,183,w*.1),_(612,164,w*.19),_(600,160,w*.27),_(578,160,w*.395)],.0112,K.dark,22,10,1),ce(A,_(598,160,w*.28),_(578,160,w*.395),.0172,.0165,K.rubber,14,1);for(let V=0;V<7;V++){let Y=V/6.5,ot=_(qn(596,580,Y),160,w*qn(.29,.385,Y)),nt=_(qn(596,580,Y)-.7,160,w*(qn(.29,.385,Y)+.005));ce(A,ot,nt,.0182,.0182,K.rubber,12,1)}ce(A,_(578,160,w*.395),_(575.5,160,w*.409),.0172,.015,K.steel,14,1),De(A,w*.262,Ae(163),Re(603),.019,.022,.024,K.black,0,w*.4),ce(A,_(601,160,w*.273),_(600,160,w*.281),.025,.025,K.dark,16),je(A,[_(613,163,w*.245),_(620,166,w*.29),_(612,167,w*.392)],.0055,K.dark,12,6,1),De(A,w*.225,Ae(155),Re(618),.022,.012,.017,K.black,0,w*.3),je(A,[_(606,150,w*.245),_(603,125,w*.262),_(598,92,w*.3)],.0052,K.dark,12,7,1);{let V=zn(w*.318,Ae(67),Re(596),-.1,w*-.1,w*-.1),Y=[[-.04,-.052],[.03,-.056],[.05,-.018],[.048,.04],[.026,.058],[-.03,.052],[-.05,.016]].map(B=>[B[0]*w,B[1]]),ot=Lr(Y,2),nt=ot.map(B=>new Ft(B[0],B[1])),it=new ga(new ss(nt));fn(A,it,K.visor,V.clone().multiply(zn(0,0,-.0035,0,Math.PI,0,[-1,1,1])),1);let tt=new br(new ss(nt),{depth:.006,bevelEnabled:!0,bevelThickness:.013,bevelSize:-.018,bevelOffset:.004,bevelSegments:3});fn(A,tt,K.black,V.clone().multiply(zn(0,0,.01)))}ce(A,_(626,200,w*.045),_(626,184,w*.045),.013,.012,K.dark,10),De(A,w*.045,Ae(184),Re(626),.014,.012,.016,K.dark),xe(A,[[664,214,1],[676,207,1],[692,212,1],[696,246,1],[690,288,1],[680,290,1],[676,250,1]],{w:.072,inner:.06,m:K.dark,it:0,bev:[.003,.003],side:w,h:.05}),ce(A,_(686,262,w*.06),_(686,262,w*.084),.009,.008,K.steel,8,1),je(A,[_(672,236,w*.08),_(690,246,w*.12),_(700,249,w*.145)],.0055,K.dark,8,6),De(A,w*.155,Ae(249),Re(702),.02,.01,.011,K.black),De(A,w*.156,Ae(249),Re(707),.017,.0075,.003,K.amber)}xe(A,[[622,208,1],[652,196,1],[662,208,1],[630,222,1]],{w:.124,m:K.dark,it:0,bev:[.006,.006],h:.06}),xe(A,[[672,300,1],[699,291,1],[707,304,1],[679,316,1]],{w:.126,m:K.dark,it:0,bev:[.006,.006],h:.06});{let w=zn(0,Ae(258),Re(704),-.05),G=(F,V,Y,ot,nt,it=44)=>{let tt=new is(V,F,ot-Y,it,1);fn(A,tt,nt,w.clone().multiply(zn(0,0,(Y+ot)/2,Math.PI/2)),1)},S=(F,V,Y=0)=>fn(A,F,V,w.clone().multiply(zn(0,0,Y)),1);G(.052,.082,-.058,-.02,K.black),G(.082,.0965,-.02,-.006,K.black),G(.0985,.0985,-.006,.02,K.black),G(.0985,.094,.02,.026,K.dark),S(new Mr(.092,44),K.glass,.0265),S(new so(.074,.084,48),K.ring,.0275),S(new Mr(.026,24),K.led,.0275),S(new so(.03,.034,32),K.steel,.0275);for(let F of[-1,1])S(new bi(.04,.005),K.steel,.0276)}{let w=zn(0,Ae(191),Re(683),-1.14),G=(S,F,V,Y,ot)=>fn(A,new is(F,S,Y-V,36),ot,w.clone().multiply(zn(0,0,-(V+Y)/2,Math.PI/2)),1);G(.05,.04,.004,.026,K.black),G(.056,.056,-.01,.004,K.black),fn(A,new Mr(.05,36),K.glass,w.clone().multiply(zn(0,0,.0105)),1),fn(A,new bi(.062,.04),K.lcd,w.clone().multiply(zn(0,.002,.0112)),1)}De(A,0,Ae(212),Re(668),.02,.02,.03,K.dark),xe(A,[[814,364,1],[790,357],[760,354],[733,357],[704,368],[674,392],[650,420],[637,442,1],[655,444,1],[672,420],[700,391],[735,374],[762,369],[790,370],[811,373,1]],{w:w=>.07-.022*v(w,760,814)-.012*v(w,690,640),m:K.black,it:2,bev:[.012,.009],crown:.006,h:.02});for(let w of[-1,1])xe(A,[[702,378,1],[742,366,1],[752,384,1],[716,396,1]],{w:.092,inner:.062,m:K.black,it:0,bev:[.004,.004],side:w,h:.05});xe(A,[[694,462,1],[704,452,1],[714,466,1],[712,484,1],[686,492,1],[684,474,1]],{w:.112,inner:.066,m:K.dark,it:0,bev:[.006,.006],side:1,h:.05}),je(A,[_(700,460,.1),_(676,400,.1),_(680,330,.07),_(660,270,.06),_(640,200,.1),_(618,160,.2)],.0035,K.rubber,30,6),je(A,[_(616,160,-.2),_(650,190,-.1),_(662,240,-.06),_(640,300,-.05)],.0035,K.rubber,20,6),po([f,A],[f,A]),c(f.geo(),r),c(A.geo(),a);let T=new sn;T.position.set(0,g,u),a.add(T);let z=c(Mf(g,.112,.222,.157,!1),T),P=new sn;P.position.set(0,M,d),s.add(P);let D=c(Mf(M,.15,.222,.113,!0),P),W=yf({mesh:(w,G)=>{let S=new Oe(w,t);return G.add(S),S},flesh:e||{mat:t},body:r,steerIn:a,PIV:p}),U=new _n;function Z(w,G,S){n.position.set(w.x,w.y,w.z),n.rotation.set(0,w.yaw,0),s.rotation.set(-w.slopePitch,0,-w.lean);let F=.045*Math.sin(w.lean);s.position.set(-F,0,0);let V=-w.pitch,Y=Math.sin(V),ot=Math.cos(V),nt=w.pitch>0?d:0,it=w.pitch>0?M:0;r.rotation.set(V,0,0),r.position.set(0,w.susp+it-(it*ot-nt*Y),nt-(it*Y+nt*ot));let tt=w.pitch>0?Math.min(.025,(u-d)*w.pitch):u*w.pitch;U.setFromAxisAngle(h,w.delta*1.05+W.micro(w,S)),o.quaternion.copy(U),T.position.y=g-w.susp*.9-tt,z.rotation.x=w.wheelF,D.rotation.x=w.wheelR,W.update(w,G,S,U)}n.traverse(w=>{w.isMesh&&(w.frustumCulled=!1)});let R=new hn;R.position.set(0,.823,.56),a.add(R);let X=new hn;X.position.set(0,.8,-.79),r.add(X);let q=new hn;q.position.set(0,.03,d),s.add(q);let J=W.parts;return{root:n,update:Z,headL:R,tailL:X,contact:q,steerIn:a,riderParts:J}}var Fr=(i,t,e,n=0,s=0,r=0)=>new ue().compose(new Q(i,t,e),new _n().setFromEuler(new Qn(n,s,r)),new Q(1,1,1)),Fa=[[1,1,1],[0,.24,0,4]],Ws=[[.012,.014,.017],[0,.06,0,0]],mo=[[.02,.02,.022],[0,.6,0,0]];function Ef(i,t,e,n){for(let s of[1,-1])for(let r=0;r<e;r++){let o=t.map(c=>[c.p[r],c.p[r+1],c.z]),a=[];for(let c=0;c<t.length-1;c++){let l=o[c],h=o[c+1],p=new Q(l[0][0],l[0][1],l[2]),u=new Q(l[1][0],l[1][1],l[2]),d=new Q(h[0][0],h[0][1],h[2]),g=new Q(h[1][0],h[1][1],h[2]),M=u.sub(d).cross(g.sub(p)).normalize();M.lengthSq()<.5&&M.set(0,1,0),a.push(M)}for(let c=0;c<t.length-1;c++){let l=n(r,c),h=g=>{let M=a[c].clone();return a[g]&&a[g].dot(a[c])>.55&&n(r,g)===l&&M.add(a[g]),M.normalize()},p=h(c-1),u=h(c+1),d=i.n;for(let[g,M,x]of[[o[c][0],o[c][2],p],[o[c][1],o[c][2],p],[o[c+1][1],o[c+1][2],u],[o[c+1][0],o[c+1][2],u]])i.v({position:[g[0]*s,g[1],M],normal:[x.x*s,x.y,x.z],uv:[0,0],aCol:l[0],aMat:l[1],aAO:.45+.55*Math.min(1,g[1]/.7)});s>0?i.quad(d,d+1,d+2,d+3):i.quad(d,d+3,d+2,d+1)}}}function Sf(i){let t=new Ve(Pn),e=i?[[-2.2,.9,1,1.02,.8,.5],[-2.16,.95,1.62,1.72,.86,.7],[-1.3,.97,1.78,1.86,.9,.74],[.6,.97,1.78,1.86,.9,.74],[1.25,1,1.25,1.3,.9,.74],[1.95,.85,.9,.95,.86,.7],[2.2,.55,.6,.62,.74,.6]]:[[-2.12,.82,.84,.86,.74,.5],[-2.02,.93,.97,1,.84,.62],[-1.5,.95,1.32,1.38,.88,.6],[-.8,.94,1.42,1.47,.9,.62],[.15,.92,1.4,1.45,.9,.62],[1,.9,.93,.95,.89,.72],[1.75,.78,.8,.83,.86,.66],[2.1,.56,.58,.6,.76,.56]],n=e.map(([l,h,p,u,d,g])=>({z:l,p:[[0,u],[g*.85,u-.01],[g,p],[d,h],[d+.02,h-.12],[d,.42],[d-.08,.24],[0,.22]]}));Ef(t,n,7,(l,h)=>{if(l===6||l===5)return mo;let p=i?h>=1&&h<=3:h>=1&&h<=4;return l===2&&p||l<=1&&!i&&(h===4||h===1)||l<=1&&i&&h===3?Ws:Fa});for(let[l,h]of[[e[0][0],-1],[e.at(-1)[0],1]]){let p=h<0?n[0].p:n.at(-1).p,u=t.n,d=[...p.map(g=>[g[0],g[1]]),...p.slice(1,-1).reverse().map(g=>[-g[0],g[1]])];for(let g of d)t.v({position:[g[0],g[1],l],normal:[0,0,h],uv:[0,0],aCol:Fa[0],aMat:Fa[1],aAO:.8});for(let g=1;g<d.length-1;g++)h>0?t.tri(u,u+g+1,u+g):t.tri(u,u+g,u+g+1)}let s=(l,h,p,u,d,g,M)=>fn(t,new ti(u,d,g),M,Fr(l,h,p)),r=[[1,.93,.8],[0,.2,7,6]],o=[[1,.03,.02],[0,.3,3.4,6]],a=i?2.16:2.02,c=i?-2.2:-2.08;for(let l of[-1,1])s(l*.56,.6,a+.02,.3,.07,.1,r),s(l*.56,.8,c-.01,.34,.06,.08,o),s(l*.97,.98,i?.95:.72,.16,.11,.08,Fa);s(0,.78,c-.03,1,.02,.04,o),s(0,.5,c-.06,.5,.11,.02,K.plate),s(0,.42,a+.11,.5,.11,.02,K.plate);for(let l of[-1,1])for(let h of[-1.32,1.32]){fn(t,new is(.32,.32,.2,16),K.rubber,Fr(l*.79,.32,h,0,0,Math.PI/2),.7),fn(t,new is(.2,.2,.012,10),K.alu,Fr(l*.895,.32,h,0,0,Math.PI/2));for(let p=0;p<5;p++)fn(t,new ti(.014,.05,.1),K.dark,Fr(l*.903,.32,h,p*1.2566).multiply(Fr(0,0,.13)))}return t.geo()}function wf(i){let t=new Ve(Pn),e=8.6,n=[[.62,.72,.8],[0,.25,0,3]],s=[[.02,.075,.22],[0,.25,0,3]],r=[[1,.84,.6],[0,.1,.85,6]],o=(l,h,p,u,d,g,M)=>fn(t,new ti(u,d,g),M,Fr(l,h,p)),a=i?1.3:0,c=[[-e/2,1],[e/2-a,1],...i?[[e/2-.5,.93],[e/2,.72]]:[]].map(([l,h])=>({z:l,p:[[0,3.42],[.95*h,3.38],[1.2*h,3.05],[1.24*h,1.05],[1.24*h,.55],[1.18*h,.28],[0,.28]]}));Ef(t,c,6,(l,h)=>l===2&&h>0?Ws:l>=3?l===3?s:mo:n);{let l=c.at(-1).p,h=t.n,p=[...l,...l.slice(1,-1).reverse().map(u=>[-u[0],u[1]])];for(let u of p)t.v({position:[u[0],u[1],e/2],normal:[0,0,1],uv:[0,0],aCol:i?Ws[0]:mo[0],aMat:i?Ws[1]:mo[1],aAO:1});for(let u=1;u<p.length-1;u++)t.tri(h,h+u+1,h+u)}for(let l of[-1,1]){for(let h=0;h<5;h++){let p=-e/2+1+h*(e-a-1.2)/5+.3;o(l*1.225,2.05,p,.03,1.25,h%2?1.25:1,r),h%2&&o(l*1.235,1.05,p,.02,.8,1.1,Ws)}i&&o(l*.62,.82,e/2+.02,.3,.12,.06,[[1,.95,.85],[0,.2,9,6]])}return i&&o(0,3,e/2+.02,.9,.22,.04,[[1,.55,.1],[0,.3,2.2,6]]),o(0,3.55,0,1.1,.22,3.2,K.alu),t.geo()}function Tf(i,t,e,n=16){let s=Sf(!1),r=Sf(!0),o=i.world,a=Math.random,c=new he,l=new hn,h=new Map;i.parked.forEach(U=>{let Z=(U[0]/150|0)+","+(U[1]/150|0)+(U[4]<.22?"v":"c");h.has(Z)||h.set(Z,[]),h.get(Z).push(U)});let p=[];for(let[U,Z]of h){let R=new ns(U.endsWith("v")?r:s,t,Z.length);Z.forEach((X,q)=>{l.position.set(X[0],0,X[1]),l.rotation.set(0,X[2],0),l.updateMatrix(),R.setMatrixAt(q,l.matrix),R.setColorAt(q,c.setRGB(...X[3]))}),R.computeBoundingSphere(),e.add(R),p.push(R)}let u=new Map,d=U=>U+"";for(let U of i.edges)for(let[Z,R]of[[U.a,U.b],[U.b,U.a]])u.has(d(Z))||u.set(d(Z),[]),u.get(d(Z)).push({to:R,e:U});let g=[new ns(s,t,n),new ns(r,t,n)];g.forEach(U=>{U.frustumCulled=!1,U.instanceMatrix.setUsage(Au),e.add(U)});let M=["#c9ccd0","#15181c","#6b1c1a","#2a4c70","#b7b2a6","#44505a"],x=[];for(let U=0;U<n;U++){let Z=i.edges[(U*7+3)%i.edges.length],R=U%2,X={a:R?Z.a:Z.b,b:R?Z.b:Z.a,e:Z,s:Z.L*.5,v:0,van:U%4===0,col:M[U%6],prev:null,x:0,z:0,yaw:0,top:9+a()*4};x.push(X),g[X.van?1:0].setColorAt(U,c.set(X.col)),g[X.van?0:1].setColorAt(U,c.set(X.col))}let f=(U,Z,R)=>{let X=i.node(...U.a),q=i.node(...U.b),J=Math.hypot(q[0]-X[0],q[1]-X[1]),w=(q[0]-X[0])/J,G=(q[1]-X[1])/J,S=Math.min(U.e.w*.42,2.9);return R.L=J,R.x=X[0]+w*Z-G*S,R.z=X[1]+G*Z+w*S,R.tx=w,R.tz=G,R},A={},_={},v=U=>{let Z=u.get(d(U.b)).filter(R=>d(R.to)!==d(U.a));return Z[a()*Z.length|0]||u.get(d(U.b))[0]},L=11,I=[0,.5].map((U,Z)=>({s:U,dir:Z?-1:1,v:7.5,stop:0})),N=[0];for(let U=0;U<i.tram.length;U++){let Z=i.tram[U],R=i.tram[(U+1)%i.tram.length];N.push(N[U]+Math.hypot(R[0]-Z[0],R[1]-Z[1]))}let O=N.at(-1),m=(U,Z)=>{U=(U%O+O)%O;let R=0,X=N.length-1;for(;X-R>1;){let F=R+X>>1;N[F]<=U?R=F:X=F}let q=i.tram[R],J=i.tram[(R+1)%i.tram.length],w=i.tramN[R],G=i.tramN[(R+1)%i.tram.length],S=(U-N[R])/(N[R+1]-N[R]);return[q[0]+(J[0]-q[0])*S+(w[0]+(G[0]-w[0])*S)*Z,q[1]+(J[1]-q[1])*S+(w[1]+(G[1]-w[1])*S)*Z]},y=wf(!0),T=wf(!1),z=I.map(()=>[y,T,T,y].map(U=>{let Z=new Oe(U,t);return e.add(Z),Z})),P=o.dyn,D=(U,Z,R,X,q,J,w,G,S)=>{let F=[Math.sin(X),Math.cos(X)],V=[F[1],-F[0]];U.cx=Z,U.cz=R,U.vx=w,U.vz=G,U.top=S,U.pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([nt,it])=>[Z+F[0]*it*q+V[0]*nt*J,R+F[1]*it*q+V[1]*nt*J]);let Y=U.pts;return(Y[1][0]-Y[0][0])*(Y[2][1]-Y[0][1])-(Y[1][1]-Y[0][1])*(Y[2][0]-Y[0][0])<0&&Y.reverse(),U.nrm=Y.map((nt,it)=>{let tt=Y[(it+1)%4],B=Math.hypot(tt[0]-nt[0],tt[1]-nt[1]);return[(tt[1]-nt[1])/B,-(tt[0]-nt[0])/B]}),U};function W(U,Z){P.length=0,x.forEach((R,X)=>{f(R,R.s,A);let q=R.top,J=A.L,w=J-R.s;w<26&&(q=Math.min(q,5.2));let G=[Math.sin(R.yaw),Math.cos(R.yaw)],S=(nt,it,tt)=>{let B=nt-R.x,H=it-R.z,C=B*G[0]+H*G[1],ft=Math.abs(B*G[1]-H*G[0]);C>0&&C<tt&&ft<2.1&&(q=Math.min(q,Math.max(0,(C-6.2)*.9)))};S(Z.x,Z.z,20);for(let nt of x)nt!==R&&(Math.sin(nt.yaw)*G[0]+Math.cos(nt.yaw)*G[1]>.3||X>x.indexOf(nt))&&S(nt.x,nt.z,15);for(let nt of z)for(let it of nt)S(it.position.x,it.position.z,16);R.wait=q<.4?(R.wait||0)+U:0,R.wait>6&&(q=3),R.v+=Math.max(-9*U,Math.min(2.6*U,q-R.v)),R.s+=R.v*U,R.next||(R.next=v(R));let F,V;if(w<L){let nt={a:R.b,b:R.next.to,e:R.next.e};f(R,J-L,A),f(nt,L,_);let it=Math.min(1,(R.s-(J-L))/(L*1.6)),tt=A.x+A.tx*L,B=A.z+A.tz*L,H=_.x-_.tx*L,C=_.z-_.tz*L,ft=(tt+H)/2,ht=(B+C)/2,Mt=1-it;F=Mt*Mt*A.x+2*Mt*it*ft+it*it*_.x,V=Mt*Mt*A.z+2*Mt*it*ht+it*it*_.z,it>=1&&(R.a=R.b,R.b=R.next.to,R.e=R.next.e,R.s=L,R.next=null)}else F=A.x,V=A.z;let Y=F-R.x,ot=V-R.z;if(Y*Y+ot*ot>1e-5&&Y*Y+ot*ot<25){let nt=Math.atan2(Y,ot);R.yaw+=Math.atan2(Math.sin(nt-R.yaw),Math.cos(nt-R.yaw))*Math.min(1,U*9)}else Y*Y+ot*ot>=25&&(R.yaw=Math.atan2(A.tx,A.tz));R.x=F,R.z=V,l.position.set(F,0,V),l.rotation.set(0,R.yaw,0),l.scale.setScalar(1),l.updateMatrix(),g[R.van?1:0].setMatrixAt(X,l.matrix),l.scale.setScalar(0),l.updateMatrix(),g[R.van?0:1].setMatrixAt(X,l.matrix),P.push(D(R.box||(R.box={}),F,V,R.yaw,2.15,.92,Math.sin(R.yaw)*R.v,Math.cos(R.yaw)*R.v,1.45))}),g.forEach(R=>R.instanceMatrix.needsUpdate=!0),I.forEach((R,X)=>{let q=1.75*R.dir,J=m(R.s*O+R.dir*7,q),w=Math.hypot(J[0]-Z.x,J[1]-Z.z),G=m(R.s*O,q),S=(Z.x-G[0])*(J[0]-G[0])+(Z.z-G[1])*(J[1]-G[1])>0,F=w<14&&S?0:8;R.v+=Math.max(-5*U,Math.min(1.2*U,F-R.v)),R.s=(R.s+R.dir*R.v*U/O+1)%1,z[X].forEach((V,Y)=>{let ot=R.s*O-R.dir*Y*8.95,nt=m(ot+4.3*R.dir,q),it=m(ot-4.3*R.dir,q),tt=Math.atan2(nt[0]-it[0],nt[1]-it[1]);V.position.set((nt[0]+it[0])/2,0,(nt[1]+it[1])/2),V.rotation.y=Y===3?tt+Math.PI:tt,P.push(D(V.box||(V.box={}),V.position.x,V.position.z,tt,4.5,1.27,Math.sin(tt)*R.v,Math.cos(tt)*R.v,3.4))})})}return{update:W,parked:p,live:g,cars:x,tm:z}}var ah=620,di=Math.random,za=class{constructor(){let t=new wr;t.setAttribute("position",new Se([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.P=new Oi(new Float32Array(ah*4),4),this.Q=new Oi(new Float32Array(ah*4),4),t.setAttribute("iP",this.P),t.setAttribute("iQ",this.Q),t.instanceCount=0,this.g=t,this.m=new mn({glslVersion:Mi,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAsp:{value:2}},vertexShader:"in vec4 iP,iQ; uniform float uAsp; out vec2 p; out vec2 k; void main(){ p=position.xy*1.15; k=iQ.zw; float c=cos(iQ.y),s=sin(iQ.y); vec2 q=mat2(c,s,-s,c)*(p*vec2(1.,iQ.x))*iP.z; gl_Position=vec4(iP.x*2.-1.+q.x*2./uAsp,iP.y*2.-1.+q.y*2.,0.,1.); }",fragmentShader:"in vec2 p; in vec2 k; layout(location=0) out vec4 o; void main(){ float a=atan(p.y,p.x); float r=length(p)*(1.+k.y*(.10*sin(a*2.+k.x*20.)+.06*sin(a*3.-k.x*37.))); if(r>1.) discard; float h=1.-r*r; vec2 n=p*(.35+.65*r*r); o=vec4(n*.43+.5,h,smoothstep(1.,.72,r)); }"}),this.scene=new ki;let e=new Oe(t,this.m);e.frustumCulled=!1,this.scene.add(e),this.cam=new zi,this.rt=new ln(2,2,{depthBuffer:!1}),this.d=[],this.mist=0,this.seed=0,this.c0=new he().setRGB(.5,.5,0,ei)}size(t,e){this.rt.setSize(Math.max(2,t),Math.max(2,e)),this.m.uniforms.uAsp.value=t/e}get on(){return this.d.length>0||this.mist>.01}splash(t,e=.5){this.mist<.04&&(this.seed=di()*90),this.mist=Math.min(1,this.mist+.08+t*.3);let n=16+Math.round(t*80*(.6+di()*.8)),s=this.m.uniforms.uAsp.value;for(let r=0;r<n&&this.d.length<ah;r++){let o=Math.PI*(.5+(di()+di()-1)*.62),a=.1+di()**.75*(.55+.55*t),c=Math.cos(o),l=Math.sin(o),h=di(),p=h<.07?.01+di()*.0055:.0036+h*h*.0098,u=.05+di()*.09,d=e+c*a*1.5/s*1.3,g=.04+l*a;this.d.push({x:d,y:g,r:p,vx:c*.5/s,vy:l*.5,an:Math.atan2(-c,l),hit:u,l:-di()*.08,L:.16+di()*.34+p*16,k:di(),st:1.6+di()*2.4})}}update(t,e){let n=Math.min(1,e/30);this.mist=Math.max(0,this.mist-t*(1.15+.6*n));let s=0;for(let r of this.d)r.l+=t,!(r.l>r.L||r.y<-.02||r.y>1.02)&&(r.l>=0&&(r.hit>0?(r.hit-=t,r.x+=r.vx*t,r.y+=r.vy*t):(r.st+=(1.05-r.st)*Math.min(1,t*11),r.x+=(r.x-.5)*n*.1*t,r.y+=((r.y-.45)*n*.08-r.r*1.5)*t)),this.d[s++]=r);this.d.length=s,this.d.forEach((r,o)=>{let a=Math.max(0,r.l)/r.L;this.P.setXYZW(o,r.x,r.y,r.l<0?0:r.r*Math.min(1,r.l*26+.4)*Math.sqrt(1-a*a),0),this.Q.setXYZW(o,r.st,r.an*Math.min(1,Math.max(0,r.st-1)),r.k,.7)}),this.g.instanceCount=s,this.P.needsUpdate=this.Q.needsUpdate=!0}render(t){t.setRenderTarget(this.rt),t.setClearColor(this.c0,0),t.clear(),t.render(this.scene,this.cam),t.setClearColor(0,0)}};var Ov=wi,Bv="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ka=[{name:"niska",px:55e4,msaa:0,steps:8,refl:.34,shadow:1024,bloom:4,ao:5,blur:0},{name:"\u015Brednia",px:95e4,msaa:2,steps:11,refl:.42,shadow:1536,bloom:5,ao:7,blur:0},{name:"wysoka",px:15e5,msaa:4,steps:15,refl:.5,shadow:2048,bloom:5,ao:9,blur:1},{name:"ultra",px:29e5,msaa:4,steps:20,refl:.6,shadow:2048,bloom:6,ao:11,blur:1}],ch=`
uniform vec4 uFog;            // g\u0119sto\u015B\u0107, wysoko\u015B\u0107, zamglenie sta\u0142e, si\u0142a \u015Bwiat\u0142a
uniform vec3 uCam; uniform mat4 uIP,uCW; uniform highp sampler2D tDepth; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 rayV(vec2 uv){ vec4 p=uIP*vec4(uv*2.-1.,1.,1.); return p.xyz/-p.z; }
float optD(float y0,float dy,float t){ float a=max(y0,0.)/uFog.y; float k=dy*t/uFog.y; float e=abs(k)<1e-3?1.:(1.-exp(-clamp(k,-20.,40.)))/k; return uFog.x*exp(-a)*e*t+uFog.z*t; }
`,Oa=class{constructor(t,e){this.r=t,this.scene=e,this.depthMat=Aa(),this.quad=new Oe(new bi(2,2)),this.quad.frustumCulled=!1,this.qs=new ki,this.qs.add(this.quad),this.qc=new zi,this.shCam=new jr(-1,1,1,-1,1,900),this.refCam=new Sn,this.bias=new ue().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.farRT=this.shadowRT(2048),this.dirtyFar=!0,this.u={uFog:{value:new Fe(.004,18,4e-4,1)},uCam:{value:new Q},uIP:{value:new ue},uCW:{value:new ue},tDepth:{value:null},uNF:{value:new Ft}};let n=(r,o,a)=>new mn({glslVersion:Mi,vertexShader:Bv,fragmentShader:`layout(location=0) out vec4 o; in vec2 vUv;
`+o,uniforms:r,depthTest:!1,depthWrite:!1,defines:a||{}});this.mAtmo=n({...Fn,...this.u,uRes:{value:new Ft}},Ti+ch+`uniform vec2 uRes;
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
        o=vec4(L,ao); }`),this.mBlur=n({t:{value:null},uPx:{value:new Ft},...this.u},ch+`uniform sampler2D t; uniform vec2 uPx;
      void main(){ float z=linZ(textureLod(tDepth,vUv,0.).r); vec4 s=vec4(0.); float w=0.; for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){ vec2 u=vUv+(vec2(x,y)+.5)*uPx; float q=linZ(textureLod(tDepth,u,0.).r); float k=1./(1.+abs(q-z)*22./z*2.); s+=textureLod(t,u,0.)*k; w+=k; } o=s/w; }`);let s=ch+`uniform sampler2D tS,tA; uniform vec2 uHalf; 
      vec4 atmo(vec2 uv,float z){ vec2 q=uv/uHalf-.5; vec2 i=floor(q),f=q-i; vec4 s=vec4(0.); float w=0.; for(int k=0;k<4;k++){ vec2 g=vec2(k&1,k>>1); vec2 u=(i+g+.5)*uHalf; float d=linZ(textureLod(tDepth,u,0.).r); float b=(k%2==1?f.x:1.-f.x)*(k>1?f.y:1.-f.y)+.02; b/=1.+abs(d-z)*30./z; s+=textureLod(tA,u,0.)*b; w+=b; } return s/w; }
      float trans(vec2 uv,float d){ float z=linZ(d); vec3 rv=rayV(uv); float l=length(rv); vec3 rd=mat3(uCW)*rv/l; return exp(-optD(uCam.y,rd.y,d>=1.?2600.:z*l)); }
      vec3 scene(vec2 uv){ float d=textureLod(tDepth,uv,0.).r; vec4 a=atmo(uv,linZ(d)); vec3 c=textureLod(tS,uv,0.).rgb; float lum=dot(c,vec3(.3,.6,.1)); float ao=mix(a.a,1.,smoothstep(1.2,3.5,lum)); return c*ao*trans(uv,d)+a.rgb; }`;this.mPre=n({...this.u,tS:{value:null},tA:{value:null},uHalf:{value:new Ft},uPx:{value:new Ft}},s+`uniform vec2 uPx;
      void main(){ vec3 s=vec3(0.); float w=0.; for(int i=0;i<5;i++){ vec2 q=i==0?vec2(0.):vec2(i==1||i==3?-1.:1.,i<3?-1.:1.); vec3 c=textureLod(tS,vUv+q*uPx,0.).rgb; float d=textureLod(tDepth,vUv+q*uPx,0.).r; c=min(c,vec3(24.))*trans(vUv,d); float k=1./(1.+max(c.r,max(c.g,c.b))); s+=c*k; w+=k; } vec3 c=s/w+textureLod(tA,vUv,0.).rgb*.6; float l=max(c.r,max(c.g,c.b)); float kn=clamp(l-.75,0.,.9); kn=kn*kn/3.6; o=vec4(c*max(kn,l-1.2)/max(l,1e-3),1.); }`),this.mDown=n({t:{value:null},uPx:{value:new Ft}},`uniform sampler2D t; uniform vec2 uPx; #define S(x,y) textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb
      void main(){ vec3 c=S(0.,0.)*.125+(S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))*.125+(S(-2.,0.)+S(2.,0.)+S(0.,-2.)+S(0.,2.))*.0625+(S(-2.,-2.)+S(2.,-2.)+S(-2.,2.)+S(2.,2.))*.03125; o=vec4(c,1.); }`.replace("#define",`
#define`).replace(`.rgb
`,`.rgb
`)),this.mUp=n({t:{value:null},uPx:{value:new Ft},k:{value:1}},`uniform sampler2D t; uniform vec2 uPx; uniform float k;
      vec3 S(float x,float y){ return textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb; }
      void main(){ o=vec4((S(0.,0.)*4.+(S(-1.,0.)+S(1.,0.)+S(0.,-1.)+S(0.,1.))*2.+S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))/16.*k,1.); }`),this.mUp.blending=Ko,this.mUp.transparent=!0,this.mFinal=n({...this.u,tS:{value:null},tA:{value:null},tB:{value:null},uHalf:{value:new Ft},uExp:{value:1},uSpd:{value:0},uRush:{value:0},uNear:{value:0},uTime:Fn.uTime,uFade:{value:0},tW:{value:null},uDrops:{value:0},uGr:{value:1},uMist:{value:new Q},uTint:{value:new he(1,1,1)},uC:{value:new Ft(.5,.45)}},uo+s+`uniform sampler2D tB,tW; uniform float uDrops,uGr; uniform vec3 uMist; uniform float uExp,uSpd,uRush,uNear,uTime,uFade; uniform vec3 uTint; uniform vec2 uC;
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
        c=aces(c); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.08); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); { float fr=floor(uTime*24.); vec2 gp=gl_FragCoord.xy*uGr; float g1=h21(floor(gp)+fr*17.3)-.5,g2=vnoise(gp*.45+fr*9.1)-.5,lm=dot(c,vec3(.3,.6,.1)); c+=(g1*.052+g2*.050)*(.32+.78*uRush)*(.35+.65*smoothstep(1.,.15,lm))*smoothstep(-.02,.10,lm); } c+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.008; o=vec4(c*(1.-uFade),1.); }`,{BN:8}),this.tier=-1,this.lens=new za}shadowRT(t){let e=new ln(t,t,{generateMipmaps:!1});return e.depthTexture=new Us(t,t,Fi),e.depthTexture.compareFunction=Ma,e.depthTexture.minFilter=e.depthTexture.magFilter=cn,e}setTier(t){this.tier=t,this.size(this.w,this.h,!0)}size(t,e,n){var u;if(!n&&t===this.w&&e===this.h)return;this.w=t,this.h=e;let s=ka[this.tier];if(!s||!t)return;let r=Math.min(window.devicePixelRatio||1,3),o=Math.min(r,Math.sqrt(s.px/(t*e))),a=Math.max(2,Math.round(t*o)),c=Math.max(2,Math.round(e*o));this.r.setPixelRatio(1),this.r.setSize(a,c,!1),this.W=a,this.H=c;for(let d of[this.main,this.refl,this.atA,this.atB,this.nearRT,...this.bl||[]])d&&((u=d.depthTexture)==null||u.dispose(),d.dispose());let l={type:Ov,depthBuffer:!1,minFilter:cn,magFilter:cn};this.main=new ln(a,c,{...l,depthBuffer:!0,samples:s.msaa}),this.main.depthTexture=new Us(a,c,Fi),this.refl=new ln(Math.round(a*s.refl),Math.round(c*s.refl),{...l,depthBuffer:!0,generateMipmaps:!0,minFilter:Jn}),this.lens.size(a,c);let h=a>>1,p=c>>1;this.atA=new ln(h,p,l),this.atB=new ln(h,p,l),this.hw=h,this.hh=p,this.bl=[];for(let d=0;d<s.bloom;d++)this.bl.push(new ln(Math.max(1,h>>d),Math.max(1,p>>d),l));this.nearRT=this.shadowRT(s.shadow),Fn.uShNear.value=this.nearRT.depthTexture,Fn.uShFar.value=this.farRT.depthTexture,Fn.uRefl.value=this.refl.texture,Object.assign(this.mAtmo.defines,{STEPS:s.steps,AOS:s.ao}),this.mAtmo.needsUpdate=!0,this.mFinal.defines.BN=s.blur?12:8,this.mFinal.needsUpdate=!0}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}shadow(t,e,n,s,r,o,a){let c=this.shCam,l=Fn.uSunDir.value,h=330;c.left=c.bottom=-r,c.right=c.top=r,c.near=1,c.far=760,c.up.set(0,1,0),c.position.set(0,0,0).add(l),c.lookAt(0,0,0),c.updateMatrixWorld();let p=new Q(e,n,s).applyQuaternion(c.quaternion.clone().invert()),u=2*r/t.width;p.x=Math.round(p.x/u)*u,p.y=Math.round(p.y/u)*u,p.applyQuaternion(c.quaternion),c.position.copy(p).addScaledVector(l,h),c.updateMatrixWorld(),c.updateProjectionMatrix(),o.multiplyMatrices(this.bias,c.projectionMatrix).multiply(c.matrixWorldInverse);let d=[],g=[];this.scene.traverse(M=>{!M.isMesh||!M.visible||(M.userData.noShadow||!a(M)?(M.visible=!1,d.push(M)):(g.push([M,M.material]),M.material=M.userData.depthMat||this.depthMat))}),this.r.setRenderTarget(t),this.r.clear(),this.r.render(this.scene,c);for(let M of d)M.visible=!0;for(let[M,x]of g)M.material=x}reflect(t){let e=this.refCam,n=0;t.updateMatrixWorld();let s=new Q().setFromMatrixPosition(t.matrixWorld),r=new Q(0,0,-1).transformDirection(t.matrixWorld),o=new Q(0,1,0).transformDirection(t.matrixWorld);s.y=2*n-s.y,r.y*=-1,o.y*=-1,e.position.copy(s),e.up.copy(o),e.lookAt(s.clone().add(r)),e.projectionMatrix.copy(t.projectionMatrix),e.updateMatrixWorld(),Fn.uReflM.value.multiplyMatrices(this.bias,e.projectionMatrix).multiply(e.matrixWorldInverse);let a=new xi(new Q(0,1,0),.02).applyMatrix4(e.matrixWorldInverse),c=new Fe(a.normal.x,a.normal.y,a.normal.z,a.constant),l=e.projectionMatrix.elements,h=new Fe((Math.sign(c.x)+l[8])/l[0],(Math.sign(c.y)+l[9])/l[5],-1,(1+l[10])/l[14]);c.multiplyScalar(2/c.dot(h)),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let p=[];this.scene.traverse(u=>{u.visible&&u.userData.noRefl&&(u.visible=!1,p.push(u))}),this.r.setRenderTarget(this.refl),this.r.clear(),this.r.render(this.scene,e);for(let u of p)u.visible=!0}render(t,e,n){let s=this.r,r=ka[this.tier];s.autoClear=!1,this.dirtyFar&&(this.shadow(this.farRT,432,10,250,610,Fn.uShFarM.value,l=>l.userData.static),this.dirtyFar=!1),this.shadow(this.nearRT,e.x,e.y,e.z,44,Fn.uShNearM.value,()=>!0),this.reflect(t),s.setRenderTarget(this.main),s.clear(),s.render(this.scene,t);let o=this.u;o.uCam.value.setFromMatrixPosition(t.matrixWorld),o.uIP.value.copy(t.projectionMatrixInverse),o.uCW.value.copy(t.matrixWorld),o.uNF.value.set(t.near,t.far),o.tDepth.value=this.main.depthTexture,this.mAtmo.uniforms.uRes.value.set(this.hw,this.hh),this.pass(this.mAtmo,this.atA),this.mBlur.uniforms.t.value=this.atA.texture,this.mBlur.uniforms.uPx.value.set(1/this.hw,1/this.hh),this.pass(this.mBlur,this.atB);let a=this.mPre.uniforms;a.tS.value=this.main.texture,a.tA.value=this.atB.texture,a.uHalf.value.set(1/this.hw,1/this.hh),a.uPx.value.set(1/this.W,1/this.H),this.pass(this.mPre,this.bl[0]);for(let l=1;l<r.bloom;l++)this.mDown.uniforms.t.value=this.bl[l-1].texture,this.mDown.uniforms.uPx.value.set(1/this.bl[l-1].width,1/this.bl[l-1].height),this.pass(this.mDown,this.bl[l]);for(let l=r.bloom-1;l>0;l--)this.mUp.uniforms.t.value=this.bl[l].texture,this.mUp.uniforms.k.value=.72,this.mUp.uniforms.uPx.value.set(1/this.bl[l].width,1/this.bl[l].height),this.pass(this.mUp,this.bl[l-1]);let c=this.mFinal.uniforms;c.tS.value=this.main.texture,c.tA.value=this.atB.texture,c.tB.value=this.bl[0].texture,c.uHalf.value.set(1/this.hw,1/this.hh),c.uSpd.value=n.speed,c.uRush.value=n.rush||0,c.uNear.value=n.near||0,c.uFade.value=n.fade,c.uGr.value=Math.min(1,720/this.H),c.uDrops.value=this.lens.d.length?1:0,c.uMist.value.set(this.lens.mist,this.lens.seed,this.lens.m.uniforms.uAsp.value),this.lens.d.length&&(this.lens.render(s),c.tW.value=this.lens.rt.texture),this.pass(this.mFinal,null)}};var Ba=class{constructor(){this.on=!0}start(){var f,A,_;if(this.c){(A=(f=this.c).resume)==null||A.call(f);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.sampleRate,s=this.out=e.createGain(),r=e.createDynamicsCompressor();s.gain.value=0,s.connect(r),r.connect(e.destination);let o=16,a=Math.round(n/50),c=e.createBuffer(1,a*o,n),l=c.getChannelData(0);for(let v=0;v<o;v++){let L=.85+Math.random()*.3;for(let I=0;I<a;I++){let N=I/n,O=Math.exp(-N*210)*Math.sin(2*Math.PI*118*N*(1+.5*Math.exp(-N*90)))*1.1+Math.exp(-N*420)*(Math.random()*2-1)*.55+Math.exp(-((N-.01)**2)*9e4)*-.35+.1*Math.sin(2*Math.PI*25*N);l[v*a+I]+=O*L*.8}}let h=this.eng=e.createBufferSource();h.buffer=c,h.loop=!0;let p=e.createWaveShaper(),u=new Float32Array(257);for(let v=0;v<257;v++)u[v]=Math.tanh((v/128-1)*2.6);p.curve=u,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.Q.value=1.2;let d=e.createBiquadFilter();d.type="peaking",d.frequency.value=240,d.gain.value=7,d.Q.value=1,this.eg=e.createGain(),h.connect(p),p.connect(d),d.connect(this.lp),this.lp.connect(this.eg),this.eg.connect(s),h.start();let g=e.createBuffer(1,n*2,n),M=g.getChannelData(0);for(let v=0;v<M.length;v++)M[v]=Math.random()*2-1;this.nb=g;let x=(v,L,I)=>{let N=e.createBufferSource();N.buffer=g,N.loop=!0;let O=e.createBiquadFilter();O.type=v,O.frequency.value=L,O.Q.value=I;let m=e.createGain();return m.gain.value=0,N.connect(O),O.connect(m),m.connect(s),N.start(),{fl:O,g:m}};this.sq=x("bandpass",1150,7),this.sq2=x("bandpass",760,2.2),this.wind=x("lowpass",500,.4),this.road=x("highpass",3200,.3),(_=e.resume)==null||_.call(e)}set(t,e){this.c&&t.setTargetAtTime(e,this.c.currentTime,.035)}update(t,e,n){if(!this.c)return;this.set(this.out.gain,this.on&&e?.85:0);let s=t.rpm;this.eng.playbackRate.setTargetAtTime(s/6e3*(t.shiftT?.93:1),this.c.currentTime,.02),this.set(this.lp.frequency,420+2600*t.throttle*(s/9e3)+s*.09),this.set(this.eg.gain,.2+.26*t.throttle+.05*s/9e3);let r=Math.max(t.slide,(t.skid||0)*.85)*Math.min(1,t.speed/14);this.set(this.sq.g.gain,r*.16*(1-n*.45)),this.set(this.sq.fl.frequency,900+420*Math.abs(t.beta)+t.speed*9),this.set(this.sq2.g.gain,r*.26);let o=Math.min(1,t.speed/45);this.set(this.wind.g.gain,o*o*.34),this.set(this.wind.fl.frequency,260+1100*o),this.set(this.road.g.gain,n*Math.min(1,t.speed/18)*.045*(t.grounded?1:.1))}hit(t,e=220){if(!this.c||!this.on)return;let n=this.c,s=n.createBufferSource(),r=n.createGain(),o=n.createBiquadFilter();s.buffer=this.nb,o.type="lowpass",o.frequency.value=e,r.gain.setValueAtTime(Math.min(1.4,t),n.currentTime),r.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),s.connect(o),o.connect(r),r.connect(this.out),s.start(0,Math.random()),s.stop(n.currentTime+.4)}chime(t=0){if(!this.c||!this.on)return;let e=this.c;[0,4,7].forEach((n,s)=>{let r=e.createOscillator(),o=e.createGain();r.type="triangle",r.frequency.value=440*2**((n+t)/12),o.gain.setValueAtTime(0,e.currentTime+s*.07),o.gain.linearRampToValueAtTime(.09,e.currentTime+s*.07+.01),o.gain.exponentialRampToValueAtTime(.001,e.currentTime+s*.07+.5),r.connect(o),o.connect(this.out),r.start(e.currentTime+s*.07),r.stop(e.currentTime+s*.07+.55)})}};var Ha=class{constructor(t,e){this.on=t;let n=window.OsloApp;if(this.app=n&&n.vibrate?n:null,this.vib="vibrate"in navigator,!this.app&&!this.vib&&e&&/iP(hone|od)|Mac/.test(navigator.platform||navigator.userAgent)){let s=this.lab=document.createElement("label"),r=document.createElement("input");r.type="checkbox",r.setAttribute("switch",""),r.tabIndex=-1,s.style.cssText="position:absolute;left:-99px;top:0;opacity:0;pointer-events:none",s.setAttribute("aria-hidden","true"),s.append(r),document.body.append(s)}this.ok=!!this.app||e&&this.vib||!!this.lab,this.busy=0,this.t=0,this.next=0,this.n=0}raw(t,e){if(!(!this.on||!this.ok)){this.n++;try{this.app?this.app.vibrate(Math.round(t),Math.max(1,Math.min(255,Math.round(e*255)))):this.lab?this.lab.click():navigator.vibrate(Math.max(5,Math.round(t*(.3+.7*e))))}catch{}}}hit(t,e){this.t<this.busy&&e<this.pow||(this.pow=e,this.busy=this.t+t/1e3+.03,this.raw(t,e))}update(t,e){this.t+=t,!(this.t<this.busy||this.t<this.next||e<.06)&&(this.next=this.t+(this.lab?.13:.075),this.raw(48,Math.min(1,e)))}};var Ue=i=>document.getElementById(i),nn=Fn,Ze=(i,t,e)=>Math.min(e,Math.max(t,i)),Hi={get(i,t){try{return JSON.parse(localStorage.getItem("oslodrift."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("oslodrift."+i,JSON.stringify(t))}catch{}}},Hv=()=>new Promise(i=>setTimeout(i,0)),qs=async(i,t)=>{Ue("bar").style.transform=`scaleX(${i})`,Ue("loadtxt").textContent=t,await Hv()},Va={dusk:{label:"Zmierzch",sun:[-.62,.235,.75],col:[12,6,2.5],zen:[.11,.24,.52],hor:[.52,.46,.53],glow:[1.9,.74,.22],gnd:[.05,.052,.064],rim:[2.3,1.3,.72],lamp:.8,lit:.42,fog:[.0048,15,32e-5,1],exp:1.08,cloud:[.4,.85,1,0],stars:0,wet:.32,head:11},night:{label:"Noc",sun:[-.5,.62,.6],col:[.34,.48,.8],zen:[.006,.012,.03],hor:[.045,.05,.075],glow:[.05,.06,.085],gnd:[.012,.012,.016],rim:[.55,.78,1.3],lamp:1.25,lit:.5,fog:[.0075,12,3e-4,1],exp:1.5,cloud:[.46,.7,2,0],stars:1.6,wet:.4,head:16},dawn:{label:"Mg\u0142a",sun:[.74,.2,.62],col:[9,6,3.9],zen:[.24,.33,.44],hor:[.62,.56,.53],glow:[1.5,.85,.42],gnd:[.08,.076,.072],rim:[1,.85,.7],lamp:.55,lit:.25,fog:[.0125,15,7e-4,1.25],exp:1.2,cloud:[.36,.7,.8,0],stars:0,wet:.3,head:8}},go=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,hh=Ue("stage"),Vi=0,lh=i=>{let t=i.clientX,e=i.clientY,n=innerWidth,s=innerHeight;return Vi===90?[e,n-t]:Vi===180?[n-t,s-e]:Vi===270?[s-e,t]:[t,e]},Af=90,Rf=!1,Vv=()=>{var i;return((typeof window.orientation=="number"?window.orientation:((i=screen.orientation)==null?void 0:i.angle)||0)+360)%360};function Cf(){let i=innerWidth,t=innerHeight;if(!i||!t)return null;let e=t>i,n=Vv();go&&!e&&n%180&&(!Rf||document.body.className!=="play")&&(Af=n,Rf=!0),Vi=go?n%180!==0==!e?(Af-n+360)%360:e?90:0:0;let s=Vi%180!==0,r=s?t:i,o=s?i:t,a=document.documentElement.classList;hh.style.cssText=Vi?`width:${r}px;height:${o}px;transform:translate(${Vi===270?0:i}px,${Vi===90?0:t}px) rotate(${Vi}deg)`:"";for(let c of[90,180,270])a.toggle("rot"+c,Vi===c);return a.toggle("port",r<o),a.toggle("low",o<440),a.toggle("touch",go),[r,o]}Cf();async function Gv(){var Lt,Xt,Qt,Jt,re;await qs(.05,"Uruchamiam silnik");try{await Promise.race([document.fonts.load('800 40px "Familjen Grotesk"'),new Promise(j=>setTimeout(j,1500))])}catch{}let i=Ue("gl"),t;try{t=new ca({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{return vo("Ta gra potrzebuje WebGL 2. Otw\xF3rz j\u0105 w aktualnej przegl\u0105darce Chrome, Safari lub Firefox.")}let e=t.getContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return vo("Ta karta graficzna nie obs\u0142uguje renderowania HDR, kt\xF3rego gra wymaga.");e.getExtension("OES_texture_float_linear"),t.outputColorSpace=ei,t.toneMapping=Ni,t.info.autoReset=!1,i.addEventListener("webglcontextlost",j=>{j.preventDefault(),vo("Przegl\u0105darka zwolni\u0142a pami\u0119\u0107 grafiki. Od\u015Bwie\u017C stron\u0119, \u017Ceby jecha\u0107 dalej.")});let n=matchMedia("(pointer:coarse)").matches,s=new ki,r=new Sn(60,1,.25,5200),o=new Oa(t,s);await qs(.15,"Licz\u0119 tekstury: asfalt, ceg\u0142a, bruk");let a=Bu(t,n?512:1024);await qs(.35,"Stawiam kwarta\u0142y i Operahuset");let c=Yu(),l=c.world;nn.uCity.value=c.map,nn.uCityR.value.copy(c.mapRect);{let{o:j,u:ct}=c.opera;nn.uOpera.value.set(j[0],j[1],ct[0],ct[1])}await qs(.55,"Gasz\u0119 i zapalam latarnie");let h=Ku(a),p=sh(a),u=(j,ct,_t={})=>{let At=new Oe(j,ct);return Object.assign(At.userData,_t),s.add(At),At.matrixAutoUpdate=!1,At},d=[];for(let j of c.chunks.values())u(j.geo(),h,{static:1}),j.detail&&d.push(u(j.detail.geo(),h,{noRefl:1}));u(c.posts.geo(),h,{}),u(c.surf.geo(),p,{noRefl:1,noShadow:1});{let j=sh(a);j.polygonOffsetFactor=-1,j.polygonOffsetUnits=-2,u(c.marks.geo(),j,{noRefl:1,noShadow:1}).renderOrder=1}u(c.signs.geo(),nf(Vu()),{noShadow:1});{let j=new ns(new ro(.26,10,6).scale(1,.32,1),sf(),c.bulbs.length),ct=new hn;c.bulbs.forEach((_t,At)=>{ct.position.set(_t[0],_t[1],_t[2]),ct.updateMatrix(),j.setMatrixAt(At,ct.matrix)}),j.computeBoundingSphere(),j.userData.noShadow=1,s.add(j)}O(),m(),y();{let j=u(new ro(1,32,20),tf(),{noShadow:1});j.frustumCulled=!1,j.renderOrder=-1}await qs(.72,"Skr\u0119cam Svartpilena 401");let g=fo(),M=fo();M.side=wn,M.uniforms.uKick.value=.35,g.uniforms.uKick.value=.18;let x=fo({RIDER:1});x.side=wn;let f=fo({RIDER:1,SKIN:1}),A=bf(M,x,{mat:f,uB:f.uniforms.uB,depth:Aa({SKIN:1},f.uniforms.uB)});s.add(A.root);let _=Tf(c,g,s,16),v=new wa(l),L=new Ea,I=new Ba,N=T();I.on=Hi.get("sound",!0);function O(){let j=new Ve({position:3,normal:3,uv:2,aR:1}),ct=5,_t=()=>(ct=ct*16807%2147483647)/2147483647;for(let ee=0;ee<74;ee++){let pe=_t()*6.283,oe=_t()*2-1,Dt=Math.cbrt(_t())*.95,Gt=Math.sqrt(1-oe*oe),Ut=new Q(Math.cos(pe)*Gt,oe,Math.sin(pe)*Gt),Me=new Q(Ut.x*Dt*1.75,4.7+Ut.y*Dt*2.15,Ut.z*Dt*1.75),ae=.75+_t()*.45,be=new Q(_t()-.5,_t()-.5,_t()-.5).normalize(),dn=new Q().crossVectors(be,new Q(_t()-.5,_t()+.2,_t()-.5)).normalize(),Yn=Ut.clone().multiplyScalar(.85).add(new Q(0,.3,0)).normalize(),Bn=(hi,Xs)=>{let zr=Me.clone().addScaledVector(be,hi*ae).addScaledVector(dn,Xs*ae);return{position:[zr.x,zr.y,zr.z],normal:[Yn.x,Yn.y,Yn.z],uv:[hi*.5+.5,Xs*.5+.5],aR:.35+.65*Dt}},Ke=j.v(Bn(-1,-1));j.v(Bn(1,-1)),j.v(Bn(1,1)),j.v(Bn(-1,1)),j.quad(Ke,Ke+1,Ke+2,Ke+3)}let At=lo(),Ot={col:[.1,.085,.07],par:[0,.95,0,0]};on(At,0,0,0,3.4,.17,.1,7,Ot);for(let ee=0;ee<5;ee++){let pe=ee*1.26,oe=At.n;on(At,0,0,0,2.2,.06,.03,5,Ot);for(let Dt=oe;Dt<At.n;Dt++){let Gt=At.d.position,Ut=Gt[Dt*3+1];Gt[Dt*3]+=Math.cos(pe)*Ut*.42,Gt[Dt*3+2]+=Math.sin(pe)*Ut*.42,Gt[Dt*3+1]=Ut*.9+2.9}}let qt=Hu(),zt=ju(qt),It=Qu(qt),fe=j.geo(),$t=At.geo(),ge=new Map,me=new hn;c.trees.forEach(ee=>{let pe=(ee[0]/170|0)+","+(ee[1]/170|0);ge.has(pe)||ge.set(pe,[]),ge.get(pe).push(ee)});for(let ee of ge.values())for(let[pe,oe]of[[$t,h],[fe,zt]]){let Dt=new ns(pe,oe,ee.length);ee.forEach((Gt,Ut)=>{me.position.set(Gt[0],.1,Gt[1]),me.rotation.y=Gt[0]*7,me.scale.set(Gt[2],Gt[2]*(1+.16*Math.sin(Gt[1])),Gt[2]),me.updateMatrix(),Dt.setMatrixAt(Ut,me.matrix)}),Dt.computeBoundingSphere(),oe===zt&&(Dt.userData.depthMat=It),s.add(Dt)}}function m(){let j=new Ve({position:3,aD:1}),ct=c.coast,_t=[-1,5,14,34,80,400,3800];for(let Ot=0;Ot<ct.length-1;Ot++)for(let qt=0;qt<_t.length-1;qt++){let zt=(fe,$t)=>{let[ge,me]=ct[fe],ee=[me[0]-ge[0],me[1]-ge[1]],pe=Math.hypot(...ee),oe=Ze(($t-80)/400,0,1),Dt=ee[0]/pe*(1-oe)+(fe/(ct.length-1)-.5)*1.8*oe,Gt=ee[1]/pe*(1-oe)+oe;return{position:[me[0]+Dt*$t,nh,me[1]+Gt*$t],aD:Math.max(0,$t)}},It=j.v(zt(Ot,_t[qt]));j.v(zt(Ot+1,_t[qt])),j.v(zt(Ot+1,_t[qt+1])),j.v(zt(Ot,_t[qt+1])),j.quad(It,It+3,It+2,It+1)}let At=u(j.geo(),$u(),{noRefl:1,noShadow:1});At.renderOrder=2}function y(){let j=new Ve({position:3,normal:3,aCol:3}),ct=432,_t=245,At=96,Ot=22,qt=(Dt,Gt)=>Math.sin(Dt*.0021+1.3)*Math.cos(Gt*.0017)+.5*Math.sin(Dt*.0052+Gt*.0041)+.25*Math.sin(Dt*.013-Gt*.011)+.1*Math.sin(Dt*.04+Gt*.037),zt=[],It=(Dt,Gt)=>{let Ut=Dt/At*Math.PI*2,Me=Gt/Ot,ae=1+6*Me**1.7,be=ct+Math.cos(Ut)*575*ae,dn=_t+Math.sin(Ut)*385*ae,Yn=Math.sin(Ut),Bn=Ze((Yn-.12)/.3,0,1),Ke=Ze((ae-1.05)/2.6,0,1),hi=(18+330*Ke**1.25)*(.62+.38*qt(be,dn))*Ze((ae-1)*9,0,1)-1.5*Ze(1.2-ae,0,1),Xs=-30+75*Ze(qt(be*1.7+300,dn*1.7)-.25,0,1)*Ze(ae-2.2,0,1)+120*Ze(ae-4.6,0,1);return[be,hi*(1-Bn)+Xs*Bn,dn]};for(let Dt=0;Dt<=Ot;Dt++)for(let Gt=0;Gt<=At;Gt++){let Ut=It(Gt,Dt),Me=It(Gt+.5,Dt),ae=It(Gt,Dt+.5),be=new Q(ae[0]-Ut[0],ae[1]-Ut[1],ae[2]-Ut[2]).cross(new Q(Me[0]-Ut[0],Me[1]-Ut[1],Me[2]-Ut[2])).normalize();be.y<0&&be.negate(),j.v({position:Ut,normal:[be.x,be.y,be.z],aCol:Ut[1]<60?[.07,.08,.045]:[.03,.052,.034]})}for(let Dt=0;Dt<Ot;Dt++)for(let Gt=0;Gt<At;Gt++){let Ut=Dt*(At+1)+Gt;j.quad(Ut,Ut+1,Ut+At+2,Ut+At+1)}let fe=-760,$t=-1e3,ge=215,me=[.55,.56,.57],ee=[];for(let Dt=0;Dt<=14;Dt++){let Gt=Dt/14;ee.push([fe+Gt*170,ge+118*(1-Gt)**1.9+12,$t+Gt*60])}let pe=(Dt,Gt,Ut)=>{let Me=new Q(Gt[0]-Dt[0],Gt[1]-Dt[1],Gt[2]-Dt[2]).cross(new Q(Ut[0]-Dt[0],Ut[1]-Dt[1],Ut[2]-Dt[2])).normalize(),ae=j.n;for(let be of[Dt,Gt,Ut])j.v({position:be,normal:[Me.x,Me.y,Me.z],aCol:me});j.tri(ae,ae+1,ae+2),j.tri(ae,ae+2,ae+1)};for(let Dt=0;Dt<14;Dt++)for(let[Gt,Ut,Me,ae]of[[0,0,-7,7],[0,-9-5*(1-Dt/14),7,7],[0,-9-5*(1-Dt/14),-7,-7]]){let be=ee[Dt],dn=ee[Dt+1],Yn=[be[0]-Me*.35,be[1]+Gt,be[2]+Me],Bn=[be[0]-ae*.35,be[1]+Ut,be[2]+ae],Ke=[dn[0]-ae*.35,dn[1]+Ut,dn[2]+ae],hi=[dn[0]-Me*.35,dn[1]+Gt,dn[2]+Me];pe(Yn,Bn,Ke),pe(Yn,Ke,hi)}for(let Dt of[-1,1])pe([fe+6,ge+118,$t-6*Dt],[fe+22,ge-40,$t-6*Dt],[fe+6,ge-40,$t-6*Dt]);let oe=u(j.geo(),ef(),{noShadow:1,noRefl:1});oe.material.side=wn,oe.frustumCulled=!1}function T(){let ct=new wr;ct.setAttribute("position",new Se([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),ct.setIndex([0,1,2,0,2,3]);let _t=new Oi(new Float32Array(380*4),4),At=new Oi(new Float32Array(380*4),4);ct.setAttribute("iP",_t),ct.setAttribute("iQ",At),ct.instanceCount=380;let Ot=new Oe(ct,of());Ot.frustumCulled=!1,Ot.renderOrder=5,Object.assign(Ot.userData,{noShadow:1,noRefl:1}),s.add(Ot);let qt=Array.from({length:380},()=>({l:0})),zt=0,It=520,fe=new pn,$t=new Float32Array(It*12),ge=new Float32Array(It*4),me=new Float32Array(It*4),ee=[];for(let Gt=0;Gt<It;Gt++)ee.push(Gt*4,Gt*4+1,Gt*4+2,Gt*4,Gt*4+2,Gt*4+3),me.set([-1,1,1,-1],Gt*4);fe.setIndex(ee),fe.setAttribute("position",new En($t,3)),fe.setAttribute("aA",new En(ge,1)),fe.setAttribute("aS",new En(me,1));let pe=new Oe(fe,rf());pe.frustumCulled=!1,pe.renderOrder=1.5,Object.assign(pe.userData,{noShadow:1,noRefl:1}),s.add(pe);let oe=0,Dt=null;return{puff(Gt,Ut,Me,ae,be,dn,Yn,Bn,Ke,hi,Xs=0){let zr=qt[zt++%380];Object.assign(zr,{x:Gt,y:Ut,z:Me,vx:ae,vy:be,vz:dn,s:Yn,gr:Bn,a:Ke,fall:Xs,l:hi,L:hi,rot:Math.random()*6,rv:Math.random()-.5,k:Math.random()})},skid(Gt,Ut,Me,ae,be){if(be<.04){Dt=null;return}let dn=.058,Yn=Math.cos(ae),Bn=-Math.sin(ae),Ke=[Gt-Yn*dn,Ut+.018,Me-Bn*dn,Gt+Yn*dn,Ut+.018,Me+Bn*dn,be];if(!Dt){Dt=Ke;return}if(Math.hypot(Ke[0]-Dt[0],Ke[2]-Dt[2])<.22)return;if(Math.hypot(Ke[0]-Dt[0],Ke[2]-Dt[2])>4){Dt=Ke;return}let hi=oe++%It;$t.set([Dt[0],Dt[1],Dt[2],Dt[3],Dt[4],Dt[5],Ke[3],Ke[4],Ke[5],Ke[0],Ke[1],Ke[2]],hi*12),ge.set([Dt[6],Dt[6],be,be],hi*4),Dt=Ke,fe.attributes.position.needsUpdate=fe.attributes.aA.needsUpdate=!0},update(Gt){qt.forEach((Ut,Me)=>{if(Ut.l>0){Ut.l-=Gt,Ut.vy-=Ut.fall*Gt,Ut.x+=Ut.vx*Gt,Ut.y+=Ut.vy*Gt,Ut.fall&&Ut.y<.02&&(Ut.l=Math.min(Ut.l,.04)),Ut.z+=Ut.vz*Gt;let ae=Math.exp((Ut.fall?-.5:-1.7)*Gt);Ut.vx*=ae,Ut.vy*=ae,Ut.vz*=ae,Ut.s+=Ut.gr*Gt,Ut.rot+=Ut.rv*Gt;let be=Math.max(0,Ut.l/Ut.L);_t.setXYZW(Me,Ut.x,Ut.y,Ut.z,Ut.s),At.setXYZW(Me,Ut.a*be*be*Math.min(1,(1-be)*9+.15),Ut.rot,Ut.k,0)}else _t.setXYZW(Me,0,-50,0,0),At.setXYZW(Me,0,0,0,0)}),_t.needsUpdate=At.needsUpdate=!0}}}let z=Hi.get("time","dusk");Va[z]||(z="dusk");function P(j){z=j;let ct=Va[j],_t=(At,Ot)=>nn[At].value.setRGB(...Ot,ei);nn.uSunDir.value.set(...ct.sun).normalize(),_t("uSunCol",ct.col),_t("uZen",ct.zen),_t("uHor",ct.hor),_t("uGlow",ct.glow),_t("uGnd",ct.gnd),_t("uRim",ct.rim),nn.uLamp.value=ct.lamp,nn.uLit.value=ct.lit,nn.uStars.value=ct.stars,nn.uWet.value=ct.wet,nn.uCloud.value.set(...ct.cloud),nn.uHeadC.value.setRGB(1,.93,.82,ei).multiplyScalar(ct.head),o.u.uFog.value.set(...ct.fog),o.mFinal.uniforms.uExp.value=ct.exp,o.dirtyFar=!0,Hi.set("time",j),document.querySelectorAll("#times button").forEach(At=>At.setAttribute("aria-pressed",At.dataset.t===j))}Ue("times").innerHTML=Object.entries(Va).map(([j,ct])=>`<button data-t="${j}">${ct.label}</button>`).join(""),Ue("times").onclick=j=>{let ct=j.target.dataset.t;ct&&P(ct)},P(z);let D=Hi.get("tier","auto"),W=D==="auto"?n?1:2:Ze(D|0,0,3),U=0,Z=0,R=0,X=Ue("quality"),q=["Auto",...ka.map(j=>j.name[0].toUpperCase()+j.name.slice(1))],J=()=>X.textContent="Jako\u015B\u0107: "+q[D==="auto"?0:D+1].toLowerCase();J(),X.onclick=()=>{D=D==="auto"?0:D>=3?"auto":D+1,D!=="auto"&&(W=D,o.setTier(W)),Hi.set("tier",D),J()};let w=()=>{let j=Cf();if(!j)return;let[ct,_t]=j;o.size(ct,_t),r.aspect=ct/_t,L.aspect=ct/_t,L.fovBase=ct>_t?50:64,r.updateProjectionMatrix()};o.tier=W,w(),addEventListener("resize",w);let G=()=>{w(),setTimeout(w,120),setTimeout(w,450)};addEventListener("orientationchange",G),(Xt=(Lt=screen.orientation)==null?void 0:Lt.addEventListener)==null||Xt.call(Lt,"change",G),document.addEventListener("fullscreenchange",()=>setTimeout(w,60));let S={steer:0,gas:0,brake:0,lift:0},F=new Set,V={steer:0,gas:0,brake:0,lift:0},Y=(j,ct)=>{let _t=Math.max(0,Math.abs(ct)-.34-.55*Math.abs(j))/.5;return Math.sign(ct)*Math.min(1,_t)},ot=new Map,nt=Ue("stick"),it=Ue("knob"),tt=Ue("pad"),B=44,H=null,C=0,ft=0,ht=j=>{let[ct,_t]=lh(j),At=nt.offsetWidth/2,Ot=nt.offsetLeft+At,qt=nt.offsetTop+At;H=j.pointerId,C=ct,ft=_t;let zt=Math.hypot(ct-Ot,_t-qt)>At*1.05,It=hh.offsetHeight,fe=zt?Math.max(At+6,ct)-Ot:0,$t=zt?Ze(_t,At+6,It-At-6)-qt:0;nt.style.transform=`translate(${fe}px,${$t}px)`,nt.classList.add("on"),V.steer=0},Mt=j=>{let[ct,_t]=lh(j),At=ct-C,Ot=_t-ft,qt=Math.hypot(At,Ot);qt>B&&(At*=B/qt,Ot*=B/qt),it.style.transform=`translate(${At}px,${Ot}px) rotateY(${At*.35}deg) rotateX(${-Ot*.35}deg)`;let zt=Ze(qt>B?(ct-C)/B:At/B,-1,1),It=Math.max(0,(Math.abs(zt)-.07)/.93);V.steer=Math.sign(zt)*It**1.5,V.lift=Y(At/B,Ot/B)},St=()=>{H=null,V.steer=V.lift=0,it.style.transform=nt.style.transform="",nt.classList.remove("on")},Nt=j=>{let ct=null,_t=1e9;for(let At of["gas","brake"]){let Ot=Ue("b-"+At).getBoundingClientRect(),qt=Math.hypot(j.clientX-Ot.left-Ot.width/2,j.clientY-Ot.top-Ot.height/2)-Ot.width/2;qt<_t&&(_t=qt,ct=At)}return _t<60?ct:null},wt=()=>{let j=new Set(ot.values());for(let ct of["gas","brake"])j.has(ct)&&!V[ct]&&pt.hit(10,.3),V[ct]=j.has(ct)?1:0,Ue("b-"+ct).classList.toggle("on",j.has(ct))};tt.addEventListener("pointerdown",j=>{if(Pt){j.preventDefault();try{tt.setPointerCapture(j.pointerId)}catch{}lh(j)[0]<hh.offsetWidth*.48?H===null&&ht(j):(ot.set(j.pointerId,Nt(j)),wt())}}),tt.addEventListener("pointermove",j=>{j.pointerId===H?Mt(j):ot.has(j.pointerId)&&(ot.set(j.pointerId,Nt(j)),wt())});let E=j=>{j.pointerId===H&&St(),ot.delete(j.pointerId)&&wt()};tt.addEventListener("pointerup",E),tt.addEventListener("pointercancel",E),addEventListener("contextmenu",j=>j.preventDefault());for(let j of["touchstart","touchmove"])tt.addEventListener(j,ct=>ct.preventDefault(),{passive:!1});addEventListener("gesturestart",j=>j.preventDefault());let b=()=>{F.clear(),ot.clear(),wt(),St()};addEventListener("keydown",j=>{let ct=j.key.toLowerCase();[" ","arrowup","arrowdown","arrowleft","arrowright"].includes(ct)&&Pt&&j.preventDefault(),j.repeat||((ct==="escape"||ct==="p")&&(Pt?ne():lt&&Wt()),ct==="r"&&Pt&&Rt()),F.add(ct)}),addEventListener("keyup",j=>F.delete(j.key.toLowerCase())),addEventListener("blur",b);let et=()=>{var zt,It,fe,$t;let j=(...ge)=>ge.some(me=>F.has(me))?1:0,ct=0,_t=j("arrowright","d")-j("arrowleft","a")+V.steer,At=Math.max(j("arrowup","w"),V.gas),Ot=Math.max(j("arrowdown","s"," "),V.brake),qt=navigator.getGamepads?[...navigator.getGamepads()].find(ge=>ge&&ge.connected):null;if(qt){let ge=qt.axes[0]||0;Math.abs(ge)>.12&&(_t+=ge),ct=Y(ge,qt.axes[1]||0),At=Math.max(At,((zt=qt.buttons[7])==null?void 0:zt.value)||0,((It=qt.buttons[0])==null?void 0:It.value)||0),Ot=Math.max(Ot,((fe=qt.buttons[6])==null?void 0:fe.value)||0,(($t=qt.buttons[1])==null?void 0:$t.value)||0)}S.steer=Ze(_t,-1,1),S.gas=At,S.brake=Ot,S.lift=Ze(j("shift","q")+V.lift+ct,-1,1)},st=document.documentElement,mt=!window.OsloApp&&!!(st.requestFullscreen||st.webkitRequestFullscreen)&&document.fullscreenEnabled!==!1,at=Hi.get("fs",go),Tt=()=>Ue("fs").textContent="Pe\u0142ny ekran: "+(at?"tak":"nie");Ue("fs").hidden=!mt,Tt();let dt=async()=>{var j,ct;if(!(!mt||!at)){try{document.fullscreenElement||document.webkitFullscreenElement||await(st.requestFullscreen?st.requestFullscreen({navigationUI:"hide"}):st.webkitRequestFullscreen()),await((ct=(j=screen.orientation)==null?void 0:j.lock)==null?void 0:ct.call(j,"landscape"))}catch{}setTimeout(w,80)}};Ue("fs").onclick=async()=>{if(at=!at,Hi.set("fs",at),Tt(),at)dt();else try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}};let yt=0,Pt=!1,lt=!1,Et=0,Ct=0,Kt=0,Bt=0,jt=null,te="",Vt=0,$=()=>{let j=c.node(4,Le),ct=c.node(5,Le),_t=Math.atan2(ct[0]-j[0],ct[1]-j[1]),At=Math.hypot(ct[0]-j[0],ct[1]-j[1]),Ot=-(ct[1]-j[1])/At,qt=(ct[0]-j[0])/At;v.reset(j[0]+(ct[0]-j[0])*.3+Ot*3.4,j[1]+(ct[1]-j[1])*.3+qt*3.4,_t),L.reset()};$();let Rt=()=>{if(!jt)return $();let j=1e9,ct=null;for(let _t of c.edges)for(let At=.25;At<.8;At+=.25){let Ot=_t.A[0]+(_t.B[0]-_t.A[0])*At,qt=_t.A[1]+(_t.B[1]-_t.A[1])*At,zt=Math.hypot(Ot-jt[0],qt-jt[1]);zt<j&&(j=zt,ct=[Ot,qt,Math.atan2(_t.t[0],_t.t[1])])}Math.cos(ct[2]-jt[2])<0&&(ct[2]+=Math.PI),v.reset(...ct),L.reset()};Ue("snd").textContent="D\u017Awi\u0119k: "+(I.on?"tak":"nie"),Ue("snd").onclick=()=>{I.on=!I.on,Hi.set("sound",I.on),Ue("snd").textContent="D\u017Awi\u0119k: "+(I.on?"tak":"nie")};let pt=new Ha(Hi.get("hap",!0),go),bt=Ue("hap");bt.hidden=!pt.ok;let kt=()=>bt.textContent="Wibracje: "+(pt.on?"tak":"nie");kt(),bt.onclick=()=>{pt.on=!pt.on,Hi.set("hap",pt.on),kt(),pt.hit(40,.7)};function Wt(){dt(),lt=Pt=!0,document.body.className="play",I.start(),Bt=0,Ue("go").textContent="Jed\u017A dalej"}function ne(){Pt=!1,document.body.className="menu started",b()}Ue("road").onclick=()=>{Rt(),Wt()},Ue("go").onclick=Wt,Ue("pause").onclick=ne,document.addEventListener("visibilitychange",()=>{document.hidden&&Pt&&ne()});let le=Ue("map"),ie=le.getContext("2d"),de=2,We=document.createElement("canvas"),xn=c.minX-20,Ri=-150;We.width=(c.maxX-xn+20)*de,We.height=860*de;{let j=We.getContext("2d");j.scale(de,de),j.translate(-xn,-Ri),j.fillStyle="#4b5661",j.fillRect(xn,Ri,2e3,1e3),j.fillStyle="#16384a",j.beginPath(),c.coast.forEach((zt,It)=>j[It?"lineTo":"moveTo"](zt[1][0],zt[1][1])),j.lineTo(3e3,2e3),j.lineTo(-1e3,2e3),j.fill();let ct=(zt,It)=>{j.fillStyle=It,j.beginPath(),zt.forEach((fe,$t)=>j[$t?"lineTo":"moveTo"](fe[0],fe[1])),j.closePath(),j.fill()};for(let zt of c.cells)ct(c.slabs[c.cells.indexOf(zt)].pts,zt.k==="park"||zt.k==="palace"?"#2f5a3b":"#1d242b");for(let zt of c.polys)zt.solid&&ct(zt.pts,"#2b343d");let{o:_t,u:At,v:Ot}=c.opera,qt=(zt,It)=>[_t[0]+At[0]*zt+Ot[0]*It,_t[1]+At[1]*zt+Ot[1]*It];ct([qt(-46,0),qt(46,0),qt(46,100),qt(-46,100)],"#e9e6df")}let ci=()=>{let j=le.width,ct=j/260;ie.setTransform(1,0,0,1,0,0),ie.fillStyle="#1d242b",ie.fillRect(0,0,j,j),ie.translate(j/2,j*.6),ie.rotate(L.yaw+Math.PI),ie.scale(ct/de,ct/de),ie.drawImage(We,-(v.x-xn)*de,-(v.z-Ri)*de),ie.setTransform(1,0,0,1,0,0),ie.fillStyle="#fff";for(let _t of _.cars){let At=_t.x-v.x,Ot=_t.z-v.z,qt=L.yaw+Math.PI,zt=j/2+(At*Math.cos(qt)-Ot*Math.sin(qt))*ct,It=j*.6+(At*Math.sin(qt)+Ot*Math.cos(qt))*ct;ie.globalAlpha=.7,ie.fillRect(zt-2,It-2,4,4)}ie.globalAlpha=1,ie.translate(j/2,j*.6),ie.rotate(-Bs(v.yaw-L.yaw)),ie.fillStyle="#e4ff1a",ie.beginPath(),ie.moveTo(0,-13),ie.lineTo(9,10),ie.lineTo(0,5),ie.lineTo(-9,10),ie.fill()},ke=new Q,li=new Q,Gi=new Q,Ci=0,Xn=0,Wi=0,se=0,qe=0,Ne=0,Pi=!0;function pi(j){if(Pt){if(et(),Ct>0&&(S.steer=S.gas=S.brake=S.lift=0),v.step(j,S),l.collide(v.x,v.z,.3,v.y)===null&&v.grounded&&!v.hop&&v.y>-.1&&(!jt||Math.hypot(jt[0]-v.x,jt[1]-v.z)>6)&&(jt=[v.x,v.z,v.yaw]),v.impact>2&&(L.shake=Math.min(1,v.impact/12),I.hit(v.impact/9,260+v.impact*40),pt.hit(Math.min(160,30+v.impact*9),Ze(v.impact/11,.3,1))),v.landed>2.5){let me=v.sit>.4?.5:1;if(L.shake=Math.min(.9,v.landed/12*me),I.hit(v.landed/12*(.4+.6*me),130),pt.hit(45,Ze(v.landed/9,.3,1)),me<1)for(let ee=0;ee<16;ee++){let pe=Math.random()*6.28,oe=.8+Math.random()*1.6;N.puff(v.x+Math.cos(pe)*.3,v.y+.1,v.z+Math.sin(pe)*.3,v.vx*.45+Math.cos(pe)*oe,.3+Math.random()*.7,v.vz*.45+Math.sin(pe)*oe,.2,1.3,.26,1.1)}}if(v.y<-.95&&Ct<=0&&!c.land(v.x,v.z)){Ct=1.25,I.hit(1.2,900),pt.hit(260,1),o.lens.splash(1),o.lens.splash(1);for(let me=0;me<46;me++){let ee=Math.random()*6.28,pe=1+Math.random()*4;N.puff(v.x,nh+.1,v.z,Math.cos(ee)*pe+v.vx*.2,3+Math.random()*6,Math.sin(ee)*pe+v.vz*.2,.3,1.3,.6,1.2)}}v.thump>1&&(pt.hit(28,Ze(v.thump/6,.3,.9)),I.hit(v.thump/10,220),L.shake=Math.max(L.shake,Ze(v.thump/10,0,.5))),yt=S.gas>.5&&v.speed<.7?yt+j:0,yt>2.2&&Ct<=0&&(yt=0,Et=1,Rt()),Ct>0?(Ct-=j,v.vx*=Math.exp(-3*j),v.vz*=Math.exp(-3*j),v.y=Math.max(-3.2,v.y),Et=Ze(1.4-Ct*1.6,0,1),Ct<=0&&Rt()):Et=Math.max(0,Et-j*2.2),v.cue!==Vt&&(Vt=v.cue,pt.hit(35,.8),L.shake=Math.max(L.shake,.28))}_.update(j,v),A.update(v,j,Kt),(Pt||!lt)&&L.update(j,v,l),A.root.updateMatrixWorld(!0),A.contact.getWorldPosition(ke);let ct=nn.uWet.value,_t=v.speed,At=v.grounded&&v.y<.08&&Pt,Ot=Math.sin(v.yaw),qt=Math.cos(v.yaw),zt=At?ih(ke.x,ke.z):0,It=At?ih(ke.x+Ot*1.36,ke.z+qt*1.36):0,fe=v.grounded?Math.max(v.slide,v.skid*Ze(_t/7,0,1)):0;for(N.skid(ke.x,l.height(ke.x,ke.z,v.y),ke.z,v.yaw,fe>.15?fe*.75:0),Xn+=j*(fe*(46+34*v.brk)+(ct*.25+zt)*Ze((v.speed-7)/20,0,1)*24)*(v.grounded&&Pt?1:0);Xn>1;){Xn--;let me=()=>Math.random()-.5,ee=fe>.15;N.puff(ke.x+me()*.2,ke.y+.08,ke.z+me()*.2,v.vx*(ee?.3:.5)+me()*1.4,.5+Math.random()*(ee?1.1:1.6),v.vz*(ee?.3:.5)+me()*1.4,ee?.16:.1,ee?1.15:.8,ee?.3*fe+.06:.1,ee?1.25:.6)}let $t=Ze((_t-2.5)/14,0,1),ge=(me,ee,pe,oe)=>{for(Wi+=j*pe*$t*190;Wi>1;){Wi--;let Dt=Math.random()<.5?-1:1,Gt=Math.random,Ut=(.6+Gt()*1.9)*(.5+$t),Me=oe*(1.2+Gt()*2.4)*$t,ae=Gt()<.3;N.puff(me+qt*Dt*.06,.05,ee-Ot*Dt*.06,v.vx*.35+qt*Dt*Ut-Ot*Me,(1+Gt()*2.6)*(.45+$t),v.vz*.35-Ot*Dt*Ut-qt*Me,ae?.13:.014+Gt()*.026,ae?1.5:.03,ae?.34:.8,ae?.5:.5+Gt()*.35,ae?4:9.8)}};if(It>.1&&ge(ke.x+Ot*1.36,ke.z+qt*1.36,It,0),zt>.1&&ge(ke.x,ke.z,zt,1),Pt){if(se=Math.max(0,se-j),zt>.25&&$t>.08&&se<=0){Gi.copy(ke).project(r);let pe=qe<.25;o.lens.splash(zt*$t*(pe?1:.55),Ze(Gi.x*.5+.5,.1,.9)),se=pe?.06:.1+.16*(1-$t),pe&&(I.hit(.25+.5*$t,1900),pt.hit(55,.45+.5*$t))}qe=zt,v.shiftT&&!Ne&&pt.hit(22,.42),Ne=v.shiftT;let me=v.foot>.8&&_t<2;me&&!Pi&&_t>.2&&pt.hit(16,.35),Pi=me;let ee=Math.abs(v.suspV);ee>.55&&v.grounded&&v.landed<1&&pt.hit(24,Ze(ee*.5,.25,.8)),pt.update(j,Math.max(fe>.12?.16+.42*fe*Ze(_t/12,.4,1):0,v.donut*.6,v.burn>.3?.5:0,zt*$t*.7))}o.lens.update(j,Pt?_t:0),N.update(j)}function Ii(j){if(nn.uTime.value=Kt,nn.uBrake.value+=((Pt&&S.brake?1:0)-nn.uBrake.value)*Math.min(1,j*18),lt)r.position.set(...L.pos),r.up.set(0,1,0),r.lookAt(...L.look),r.rotateZ(-L.roll*-1),r.fov=L.fov;else{let Ot=Kt*.16+2.2+v.yaw,qt=r.aspect<1,zt=qt?4.8:4.5;r.position.set(v.x+Math.sin(Ot)*zt,v.y+1+.25*Math.sin(Kt*.3),v.z+Math.cos(Ot)*zt);let It=qt?0:-1.02;r.up.set(0,1,0),r.lookAt(v.x-Math.cos(Ot)*It,v.y+(qt?.28:.82),v.z+Math.sin(Ot)*It),r.fov=qt?50:42}r.updateProjectionMatrix(),r.updateMatrixWorld(),A.headL.getWorldPosition(nn.uHeadP.value),nn.uHeadD.value.set(0,-.085,1).transformDirection(A.steerIn.matrixWorld),A.tailL.getWorldPosition(nn.uTailP.value),nn.uTailC.value.setRGB(1,.05,.03,ei).multiplyScalar(.25+nn.uBrake.value*.8);for(let Ot of d){let qt=Ot.geometry.boundingSphere;Ot.visible=qt.center.distanceTo(r.position)<qt.radius+75}let ct=lt?L.yaw:0,_t=lt?24:0;li.set(v.x+Math.sin(ct)*_t,v.y+2,v.z+Math.cos(ct)*_t),t.info.reset();let At=lt?Ze((v.speed-27.8)/22.2,0,1):0;o.render(r,li,{speed:At*(.55+.5*At)*(1-.5*v.slide),rush:At,near:L.dist*.956+.55,fade:Et})}function k(j){let ct=Ze(v.rpm/11e3,0,1);if(Ue("rpm").style.strokeDasharray=`${(ct*100).toFixed(1)} 1000`,Ue("dash").classList.toggle("lim",v.rpm>9300),Ci+=j,Ci<.06)return;Ci=0,Ue("kmh").textContent=Math.round(v.kmh),Ue("gear").textContent=v.speed<.5&&!S.gas?"N":v.gear+1,ci();let _t=c.street(v.x,v.z);_t&&_t!==te&&(te=_t,Ue("street").textContent=_t)}function ut(j){if(requestAnimationFrame(ut),window.__manual)return;let ct=Bt?(j-Bt)/1e3:1/60;Bt=j;let _t=Math.min(ct,.05);if(Kt+=_t,!(lt&&!Pt&&(I.update(v,!1,0),document.hidden))&&((Pt||!lt)&&pi(_t),I.update(v,Pt,Math.max(nn.uWet.value*.3,qe)),Ii(_t),Pt&&k(_t),D==="auto"&&ct<1&&(U+=ct,Z++,R-=ct,U>1.6))){let At=U/Z*1e3;U=Z=0,R<0&&(gt&&Math.abs(At-33.4)<1.6&&At>gt*.93?(xt=W+1,o.setTier(++W),R=1e9,gt=0):At>25&&W>0?(gt=At,o.setTier(--W),R=4,xt=W):At<17.6&&W<Math.min(3,xt)&&(o.setTier(++W),R=5))}}let xt=n?2:3,gt=0;R=3,await qs(.88,"Kompiluj\u0119 shadery"),pi(1/60),Ii(1/60),await qs(1,"Gotowe");let rt=(Qt=window.claude)==null?void 0:Qt.hot;(Jt=rt==null?void 0:rt.snapshot)==null||Jt.call(rt,()=>({x:v.x,z:v.z,yaw:v.yaw,started:lt})),(re=rt==null?void 0:rt.ready)==null||re.call(rt,j=>{j&&j.started&&(v.reset(j.x,j.z,j.yaw),L.reset(),lt=!0,ne(),Ue("go").textContent="Jed\u017A dalej")}),document.body.className="menu",requestAnimationFrame(ut),window.__back=()=>Pt?(ne(),!0):!1,window.__game={hap:pt,bike:A,phys:v,chase:L,inp:S,keys:F,C:c,G:nn,pipe:o,cam:r,traffic:_,renderer:t,TIMES:Va,setTime:P,play:Wt,step(j,ct=1/60){for(let _t=0;_t<j;_t++)Kt+=ct,pi(ct)},draw:()=>{Ii(1/60),k(1)},setTier:j=>{W=j,D=j,o.setTier(j)},get tier(){return W},setCam:(j,ct,_t=45)=>{r.position.set(...j),r.up.set(0,1,0),r.lookAt(...ct),r.fov=_t,r.updateProjectionMatrix(),r.updateMatrixWorld(),li.set(...ct),t.info.reset(),o.render(r,li,{speed:0,fade:0})},info:()=>({calls:t.info.render.calls,tris:t.info.render.triangles})}}function vo(i){document.body.className="load",Ue("loadtxt").textContent=i,Ue("bar").parentElement.style.display="none"}addEventListener("error",i=>{document.body.className==="load"&&vo("Gra nie wystartowa\u0142a: "+i.message)});Gv().catch(i=>{console.error(i),vo("Gra nie wystartowa\u0142a: "+i.message)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
