(()=>{var Of=0,yh=1,kf=2;var wu=1,Bf=2,ss=3,bs=0,Hn=1,Dn=2,Ms=0,yr=1,ia=2,_h=3,Mh=4,Zl=5,Os=100,Hf=101,Vf=102,Gf=103,Wf=104,qf=200,Kl=201,Xf=202,Yf=203,Pc=204,ro=205,Zf=206,Kf=207,$f=208,Jf=209,jf=210,Qf=211,td=212,ed=213,nd=214,Ic=0,Lc=1,Dc=2,wr=3,Uc=4,Nc=5,Fc=6,zc=7,Su=0,id=1,sd=2,qi=0,rd=1,od=2,ad=3,cd=4,ld=5,hd=6,ud=7;var Eu=300,Sr=301,Er=302,Oc=303,kc=304,Aa=306,ws=1e3,os=1001,Bc=1002,hi=1003,fd=1004;var To=1005;var mn=1006,Ja=1007;var ci=1008;var Pi=1009,Tu=1010,Au=1011,oo=1012,$l=1013,Xi=1014,Wi=1015,Ui=1016,Jl=1017,jl=1018,Tr=1020,Ru=35902,Cu=1021,Pu=1022,li=1023,Iu=1024,Lu=1025,_r=1026,Ar=1027,go=1028,Ql=1029,Du=1030,th=1031;var eh=1033,jo=33776,Qo=33777,ta=33778,ea=33779,Hc=35840,Vc=35841,Gc=35842,Wc=35843,qc=36196,Xc=37492,Yc=37496,Zc=37808,Kc=37809,$c=37810,Jc=37811,jc=37812,Qc=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,na=36492,cl=36494,ll=36495,Uu=36283,hl=36284,ul=36285,fl=36286;var sa=2300,dl=2301,ja=2302,bh=2400,wh=2401,Sh=2402;var dd=3200,pd=3201;var md=0,gd=1,Gi="",ei="srgb",di="srgb-linear",Ra="linear",Ze="srgb";var nr=7680;var Eh=519,vd=512,xd=513,yd=514,Ca=515,_d=516,Md=517,bd=518,wd=519,Th=35044,Nu=35048;var Ii="300 es",as=2e3,ra=2001,Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qa=Math.PI/180,pl=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function In(i,t,e){return Math.max(t,Math.min(e,i))}function Sd(i,t){return(i%t+t)%t}function tc(i,t,e){return(1-e)*i+e*t}function Yr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],d=n[5],g=n[8],M=s[0],x=s[3],f=s[6],A=s[1],_=s[4],v=s[7],F=s[2],P=s[5],U=s[8];return r[0]=o*M+a*A+c*F,r[3]=o*x+a*_+c*P,r[6]=o*f+a*v+c*U,r[1]=l*M+h*A+p*F,r[4]=l*x+h*_+p*P,r[7]=l*f+h*v+p*U,r[2]=u*M+d*A+g*F,r[5]=u*x+d*_+g*P,r[8]=u*f+d*v+g*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*p+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=p*M,t[1]=(s*l-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ec.makeScale(t,e)),this}rotate(t){return this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new ge;function Fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=oa("canvas");return i.style.display="block",i}var Ah={};function to(i){i in Ah||(Ah[i]=!0,console.warn(i))}function Td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ad(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var De={enabled:!0,workingColorSpace:di,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ze&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ze&&(i.r=Mr(i.r),i.g=Mr(i.g),i.b=Mr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rh=[.64,.33,.3,.6,.15,.06],Ch=[.2126,.7152,.0722],Ph=[.3127,.329],Ih=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);De.define({[di]:{primaries:Rh,whitePoint:Ph,transfer:Ra,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:Ch,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:Rh,whitePoint:Ph,transfer:Ze,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:Ch,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}});var ir,ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ir===void 0&&(ir=oa("canvas")),ir.width=t.width,ir.height=t.height;let n=ir.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ir}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cs(e[n]/255)*255):e[n]=cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nc(s[o].image)):r.push(nc(s[o]))}else r=nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pd=0,ni=class i extends Ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=os,s=os,r=mn,o=ci,a=li,c=Pi,l=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ur(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Eu;ni.DEFAULT_ANISOTROPY=1;var Be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],g=c[9],M=c[2],x=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-M)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+M)<.1&&Math.abs(g+x)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(d+1)/2,F=(f+1)/2,P=(h+u)/4,U=(p+M)/4,k=(g+x)/4;return _>v&&_>F?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=P/n,r=U/n):v>F?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=P/s,r=k/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=U/r,s=k/r),this.set(n,s,r,e),this}let A=Math.sqrt((x-g)*(x-g)+(p-M)*(p-M)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(x-g)/A,this.y=(p-M)/A,this.z=(u-h)/A,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ni(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],M=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=M;return}if(p!==M||c!==u||l!==d||h!==g){let x=1-a,f=c*u+l*d+h*g+p*M,A=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let F=Math.sqrt(_),P=Math.atan2(F,f*A);x=Math.sin(x*P)/F,a=Math.sin(a*P)/F}let v=a*A;if(c=c*x+u*v,l=l*x+d*v,h=h*x+g*v,p=p*x+M*v,x===1-a){let F=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=F,l*=F,h*=F,p*=F}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*p+c*d-l*u,t[e+1]=c*g+h*u+l*p-a*d,t[e+2]=l*g+h*d+a*u-c*p,t[e+3]=h*g-a*p-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*d*g,this._y=l*d*p-u*h*g,this._z=l*h*g+u*d*p,this._w=l*h*p-u*d*g;break;case"YXZ":this._x=u*h*p+l*d*g,this._y=l*d*p-u*h*g,this._z=l*h*g-u*d*p,this._w=l*h*p+u*d*g;break;case"ZXY":this._x=u*h*p-l*d*g,this._y=l*d*p+u*h*g,this._z=l*h*g+u*d*p,this._w=l*h*p-u*d*g;break;case"ZYX":this._x=u*h*p-l*d*g,this._y=l*d*p+u*h*g,this._z=l*h*g-u*d*p,this._w=l*h*p+u*d*g;break;case"YZX":this._x=u*h*p+l*d*g,this._y=l*d*p+u*h*g,this._z=l*h*g-u*d*p,this._w=l*h*p-u*d*g;break;case"XZY":this._x=u*h*p-l*d*g,this._y=l*d*p-u*h*g,this._z=l*h*g+u*d*p,this._w=l*h*p+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),p=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*p+this._w*u,this._x=n*p+this._x*u,this._y=s*p+this._y*u,this._z=r*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new Q,Dh=new Rn,ls=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),Ro.subVectors(this.max,Zr),sr.subVectors(t.a,Zr),rr.subVectors(t.b,Zr),or.subVectors(t.c,Zr),ms.subVectors(rr,sr),gs.subVectors(or,rr),Is.subVectors(sr,or);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Is.z,Is.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Is.z,0,-Is.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Is.y,Is.x,0];return!sc(e,sr,rr,or,Ro)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,sr,rr,or,Ro))?!1:(Co.crossVectors(ms,gs),e=[Co.x,Co.y,Co.z],sc(e,sr,rr,or,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ei=new Q,Ao=new ls,sr=new Q,rr=new Q,or=new Q,ms=new Q,gs=new Q,Is=new Q,Zr=new Q,Ro=new Q,Co=new Q,Ls=new Q;function sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),c=t.dot(Ls),l=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Id=new ls,Kr=new Q,rc=new Q,Hs=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(rc)),this.expandByPoint(Kr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ts=new Q,oc=new Q,Po=new Q,vs=new Q,ac=new Q,Io=new Q,cc=new Q,xl=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),vs.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Po),a=vs.dot(this.direction),c=-vs.dot(Po),l=vs.lengthSq(),h=Math.abs(1-o*o),p,u,d,g;if(h>0)if(p=o*c-a,u=o*a-c,g=r*h,p>=0)if(u>=-g)if(u<=g){let M=1/h;p*=M,u*=M,d=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u<=-g?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l):u<=g?(p=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(oc).addScaledVector(Po,u),d}intersectSphere(t,e){ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){ac.subVectors(e,t),Io.subVectors(n,t),cc.crossVectors(ac,Io);let o=this.direction.dot(cc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,t);let c=a*this.direction.dot(Io.crossVectors(vs,Io));if(c<0)return null;let l=a*this.direction.dot(ac.cross(vs));if(l<0||c+l>o)return null;let h=-a*vs.dot(cc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,o,a,c,l,h,p,u,d,g,M,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,d,g,M,x)}set(t,e,n,s,r,o,a,c,l,h,p,u,d,g,M,x){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=g,f[11]=M,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*p,g=a*h,M=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=d+g*l,e[5]=u-M*l,e[9]=-a*c,e[2]=M-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*p,g=l*h,M=l*p;e[0]=u+M*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=M+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*p,g=l*h,M=l*p;e[0]=u-M*a,e[4]=-o*p,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*p,g=a*h,M=a*p;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+M,e[1]=c*p,e[5]=M*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,M=a*l;e[0]=c*h,e[4]=M-u*p,e[8]=g*p+d,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*p+g,e[10]=u-M*p}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,M=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+M,e[5]=o*h,e[9]=d*p-g,e[2]=g*p-d,e[6]=a*h,e[10]=M*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),xs.crossVectors(n,oi),xs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),xs.crossVectors(n,oi)),xs.normalize(),Lo.crossVectors(oi,xs),s[0]=xs.x,s[4]=Lo.x,s[8]=oi.x,s[1]=xs.y,s[5]=Lo.y,s[9]=oi.y,s[2]=xs.z,s[6]=Lo.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],d=n[13],g=n[2],M=n[6],x=n[10],f=n[14],A=n[3],_=n[7],v=n[11],F=n[15],P=s[0],U=s[4],k=s[8],m=s[12],y=s[1],T=s[5],N=s[9],C=s[13],L=s[2],X=s[6],D=s[10],J=s[14],R=s[3],q=s[7],W=s[11],Z=s[15];return r[0]=o*P+a*y+c*L+l*R,r[4]=o*U+a*T+c*X+l*q,r[8]=o*k+a*N+c*D+l*W,r[12]=o*m+a*C+c*J+l*Z,r[1]=h*P+p*y+u*L+d*R,r[5]=h*U+p*T+u*X+d*q,r[9]=h*k+p*N+u*D+d*W,r[13]=h*m+p*C+u*J+d*Z,r[2]=g*P+M*y+x*L+f*R,r[6]=g*U+M*T+x*X+f*q,r[10]=g*k+M*N+x*D+f*W,r[14]=g*m+M*C+x*J+f*Z,r[3]=A*P+_*y+v*L+F*R,r[7]=A*U+_*T+v*X+F*q,r[11]=A*k+_*N+v*D+F*W,r[15]=A*m+_*C+v*J+F*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],d=t[14],g=t[3],M=t[7],x=t[11],f=t[15];return g*(+r*c*p-s*l*p-r*a*u+n*l*u+s*a*d-n*c*d)+M*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+x*(+e*l*p-e*a*d-r*o*p+n*o*d+r*a*h-n*l*h)+f*(-s*a*h-e*c*p+e*a*u+s*o*p-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],d=t[11],g=t[12],M=t[13],x=t[14],f=t[15],A=p*x*l-M*u*l+M*c*d-a*x*d-p*c*f+a*u*f,_=g*u*l-h*x*l-g*c*d+o*x*d+h*c*f-o*u*f,v=h*M*l-g*p*l+g*a*d-o*M*d-h*a*f+o*p*f,F=g*p*c-h*M*c-g*a*u+o*M*u+h*a*x-o*p*x,P=e*A+n*_+s*v+r*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=A*U,t[1]=(M*u*r-p*x*r-M*s*d+n*x*d+p*s*f-n*u*f)*U,t[2]=(a*x*r-M*c*r+M*s*l-n*x*l-a*s*f+n*c*f)*U,t[3]=(p*c*r-a*u*r-p*s*l+n*u*l+a*s*d-n*c*d)*U,t[4]=_*U,t[5]=(h*x*r-g*u*r+g*s*d-e*x*d-h*s*f+e*u*f)*U,t[6]=(g*c*r-o*x*r-g*s*l+e*x*l+o*s*f-e*c*f)*U,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*U,t[8]=v*U,t[9]=(g*p*r-h*M*r-g*n*d+e*M*d+h*n*f-e*p*f)*U,t[10]=(o*M*r-g*a*r+g*n*l-e*M*l-o*n*f+e*a*f)*U,t[11]=(h*a*r-o*p*r-h*n*l+e*p*l+o*n*d-e*a*d)*U,t[12]=F*U,t[13]=(h*M*s-g*p*s+g*n*u-e*M*u-h*n*x+e*p*x)*U,t[14]=(g*a*s-o*M*s-g*n*c+e*M*c+o*n*x-e*a*x)*U,t[15]=(o*p*s-h*a*s+h*n*c-e*p*c-o*n*u+e*a*u)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,d=r*h,g=r*p,M=o*h,x=o*p,f=a*p,A=c*l,_=c*h,v=c*p,F=n.x,P=n.y,U=n.z;return s[0]=(1-(M+f))*F,s[1]=(d+v)*F,s[2]=(g-_)*F,s[3]=0,s[4]=(d-v)*P,s[5]=(1-(u+f))*P,s[6]=(x+A)*P,s[7]=0,s[8]=(g+_)*U,s[9]=(x-A)*U,s[10]=(1-(u+M))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ti.copy(this);let l=1/r,h=1/o,p=1/a;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=p,Ti.elements[9]*=p,Ti.elements[10]*=p,e.setFromRotationMatrix(Ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=as){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(a===as)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ra)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=as){let c=this.elements,l=1/(e-t),h=1/(n-s),p=1/(o-r),u=(e+t)*l,d=(n+s)*h,g,M;if(a===as)g=(o+r)*p,M=-2*p;else if(a===ra)g=r*p,M=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=M,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ar=new Q,Ti=new he,Ld=new Q(0,0,0),Dd=new Q(1,1,1),xs=new Q,Lo=new Q,oi=new Q,Uh=new he,Nh=new Rn,ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-In(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(In(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-In(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(In(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,Fh=new Q,cr=new Rn,es=new he,Do=new Q,$r=new Q,Nd=new Q,Fd=new Rn,zh=new Q(1,0,0),Oh=new Q(0,1,0),kh=new Q(0,0,1),Bh={type:"added"},zd={type:"removed"},lr={type:"childadded",child:null},lc={type:"childremoved",child:null},vn=class i extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new ui,n=new Rn,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new ge}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(zh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt($r,Do,this.up):es.lookAt(Do,$r,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(es),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};vn.DEFAULT_UP=new Q(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new Q,ns=new Q,hc=new Q,is=new Q,hr=new Q,ur=new Q,Hh=new Q,uc=new Q,fc=new Q,dc=new Q,pc=new Be,mc=new Be,gc=new Be,ks=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),ns.subVectors(n,e),hc.subVectors(t,e);let o=Ai.dot(Ai),a=Ai.dot(ns),c=Ai.dot(hc),l=ns.dot(ns),h=ns.dot(hc),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,is.x),c.addScaledVector(o,is.y),c.addScaledVector(a,is.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pc,r.x),o.addScaledVector(mc,r.y),o.addScaledVector(gc,r.z),o}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),ns.subVectors(t,e),Ai.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ai.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),uc.subVectors(t,n);let c=hr.dot(uc),l=ur.dot(uc);if(c<=0&&l<=0)return e.copy(n);fc.subVectors(t,s);let h=hr.dot(fc),p=ur.dot(fc);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(hr,o);dc.subVectors(t,r);let d=hr.dot(dc),g=ur.dot(dc);if(g>=0&&d<=g)return e.copy(r);let M=d*l-c*g;if(M<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ur,a);let x=h*g-d*p;if(x<=0&&p-h>=0&&d-g>=0)return Hh.subVectors(r,s),a=(p-h)/(p-h+(d-g)),e.copy(s).addScaledVector(Hh,a);let f=1/(x+M+u);return o=M*f,a=u*f,e.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ei){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=Sd(t,1),e=In(e,0,1),n=In(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vc(o,r,t+1/3),this.g=vc(o,r,t),this.b=vc(o,r,t-1/3)}return De.toWorkingColorSpace(this,s),this}setStyle(t,e=ei){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ei){let n=zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ei){return De.fromWorkingColorSpace(Bn.copy(this),t),Math.round(In(Bn.r*255,0,255))*65536+Math.round(In(Bn.g*255,0,255))*256+Math.round(In(Bn.b*255,0,255))}getHexString(t=ei){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.fromWorkingColorSpace(Bn.copy(this),e);let n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.fromWorkingColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=ei){De.fromWorkingColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,s=Bn.b;return t!==ei?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(Uo);let n=tc(ys.h,Uo.h,e),s=tc(ys.s,Uo.s,e),r=tc(ys.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new ce;ce.NAMES=zu;var Od=0,Rr=class extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ur(),this.name="",this.blending=yr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=ro,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(n.blending=this.blending),this.side!==bs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==ro&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ha=class extends Rr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rs=kd();function kd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Bd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=In(i,-65504,65504),rs.floatView[0]=i;let t=rs.uint32View[0],e=t>>23&511;return rs.baseTable[e]+((t&8388607)>>rs.shiftTable[e])}function Hd(i){let t=i>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[t]+(i&1023)]+rs.exponentTable[t],rs.floatView[0]}var Ou={toHalfFloat:Bd,fromHalfFloat:Hd},pn=new Q,No=new Lt,Un=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ti(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=ti(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=ti(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ti(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=ti(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ti(e,this.array),n=ti(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ti(e,this.array),n=ti(n,this.array),s=ti(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ti(e,this.array),n=ti(n,this.array),s=ti(s,this.array),r=ti(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Th&&(t.usage=this.usage),t}};var ua=class extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fa=class extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vd=0,bi=new he,xc=new vn,fr=new Q,ai=new ls,Jr=new ls,An=new Q,bn=class i extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?fa:ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,n){return bi.makeTranslation(t,e,n),this.applyMatrix4(bi),this}scale(t,e,n){return bi.makeScale(t,e,n),this.applyMatrix4(bi),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(ai.min,Jr.min),ai.expandByPoint(An),An.addVectors(ai.max,Jr.max),ai.expandByPoint(An)):(ai.expandByPoint(Jr.min),ai.expandByPoint(Jr.max))}ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)An.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(An));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)An.fromBufferAttribute(a,l),c&&(fr.fromBufferAttribute(t,l),An.add(fr)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<n.count;k++)a[k]=new Q,c[k]=new Q;let l=new Q,h=new Q,p=new Q,u=new Lt,d=new Lt,g=new Lt,M=new Q,x=new Q;function f(k,m,y){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,m),p.fromBufferAttribute(n,y),u.fromBufferAttribute(r,k),d.fromBufferAttribute(r,m),g.fromBufferAttribute(r,y),h.sub(l),p.sub(l),d.sub(u),g.sub(u);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(p,-d.y).multiplyScalar(T),x.copy(p).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[k].add(M),a[m].add(M),a[y].add(M),c[k].add(x),c[m].add(x),c[y].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let k=0,m=A.length;k<m;++k){let y=A[k],T=y.start,N=y.count;for(let C=T,L=T+N;C<L;C+=3)f(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new Q,v=new Q,F=new Q,P=new Q;function U(k){F.fromBufferAttribute(s,k),P.copy(F);let m=a[k];_.copy(m),_.sub(F.multiplyScalar(F.dot(m))).normalize(),v.crossVectors(P,m);let T=v.dot(c[k])<0?-1:1;o.setXYZW(k,_.x,_.y,_.z,T)}for(let k=0,m=A.length;k<m;++k){let y=A[k],T=y.start,N=y.count;for(let C=T,L=T+N;C<L;C+=3)U(t.getX(C+0)),U(t.getX(C+1)),U(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,c=new Q,l=new Q,h=new Q,p=new Q;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),M=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*h;for(let f=0;f<h;f++)u[g++]=l[d++]}return new Un(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vh=new he,Ds=new xl,Fo=new Hs,Gh=new Q,zo=new Q,Oo=new Q,ko=new Q,yc=new Q,Bo=new Q,Wh=new Q,Ho=new Q,Ge=class extends vn{constructor(t=new bn,e=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(yc.fromBufferAttribute(p,t),o?Bo.addScaledVector(yc,h):Bo.addScaledVector(yc.sub(e),h))}e.add(Bo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(Fo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Fo,Gh)===null||Ds.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(Vh.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(Vh),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){let x=u[g],f=o[x.materialIndex],A=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let v=A,F=_;v<F;v+=3){let P=a.getX(v),U=a.getX(v+1),k=a.getX(v+2);s=Vo(this,f,t,n,l,h,p,P,U,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let x=g,f=M;x<f;x+=3){let A=a.getX(x),_=a.getX(x+1),v=a.getX(x+2);s=Vo(this,o,t,n,l,h,p,A,_,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){let x=u[g],f=o[x.materialIndex],A=Math.max(x.start,d.start),_=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let v=A,F=_;v<F;v+=3){let P=v,U=v+1,k=v+2;s=Vo(this,f,t,n,l,h,p,P,U,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let x=g,f=M;x<f;x+=3){let A=x,_=x+1,v=x+2;s=Vo(this,o,t,n,l,h,p,A,_,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Gd(i,t,e,n,s,r,o,a){let c;if(t.side===Hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bs,a),c===null)return null;Ho.copy(a),Ho.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ho);return l<e.near||l>e.far?null:{distance:l,point:Ho.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,zo),i.getVertexPosition(c,Oo),i.getVertexPosition(l,ko);let h=Gd(i,t,e,n,zo,Oo,ko,Wh);if(h){let p=new Q;ks.getBarycoord(Wh,zo,Oo,ko,p),s&&(h.uv=ks.getInterpolatedAttribute(s,a,c,l,p,new Lt)),r&&(h.uv1=ks.getInterpolatedAttribute(r,a,c,l,p,new Lt)),o&&(h.normal=ks.getInterpolatedAttribute(o,a,c,l,p,new Q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new Q,materialIndex:0};ks.getNormal(zo,Oo,ko,u.normal),h.face=u,h.barycoord=p}return h}var fi=class i extends bn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(p,2));function g(M,x,f,A,_,v,F,P,U,k,m){let y=v/U,T=F/k,N=v/2,C=F/2,L=P/2,X=U+1,D=k+1,J=0,R=0,q=new Q;for(let W=0;W<D;W++){let Z=W*T-C;for(let w=0;w<X;w++){let G=w*y-N;q[M]=G*A,q[x]=Z*_,q[f]=L,l.push(q.x,q.y,q.z),q[M]=0,q[x]=0,q[f]=P>0?1:-1,h.push(q.x,q.y,q.z),p.push(w/U),p.push(1-W/k),J+=1}}for(let W=0;W<k;W++)for(let Z=0;Z<U;Z++){let w=u+Z+X*W,G=u+Z+X*(W+1),S=u+(Z+1)+X*(W+1),z=u+(Z+1)+X*W;c.push(w,G,z),c.push(G,S,z),R+=6}a.addGroup(d,R,m),d+=R,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Kn(i){let t={};for(let e=0;e<i.length;e++){let n=Cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Wd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var qd={clone:Cr,merge:Kn},Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Rr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Yi=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=as}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new Q,qh=new Lt,Xh=new Lt,Ln=class extends Yi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,qh,Xh),e.subVectors(Xh,qh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},dr=-90,pr=1,yl=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(dr,pr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(dr,pr,t,e);r.layers=this.layers,this.add(r);let o=new Ln(dr,pr,t,e);o.layers=this.layers,this.add(o);let a=new Ln(dr,pr,t,e);a.layers=this.layers,this.add(a);let c=new Ln(dr,pr,t,e);c.layers=this.layers,this.add(c);let l=new Ln(dr,pr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===as)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},da=class extends ni{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Sr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_l=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Ms});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=mn),new yl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_c=new Q,Zd=new Q,Kd=new ge,Ri=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_c.subVectors(n,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_c),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(_c).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new Hs,Go=new Q,pa=class{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=as){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],p=s[6],u=s[7],d=s[8],g=s[9],M=s[10],x=s[11],f=s[12],A=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,x-d,v-f).normalize(),n[1].setComponents(c+r,u+l,x+d,v+f).normalize(),n[2].setComponents(c+o,u+h,x+g,v+A).normalize(),n[3].setComponents(c-o,u-h,x-g,v-A).normalize(),n[4].setComponents(c-a,u-p,x-M,v-_).normalize(),e===as)n[5].setComponents(c+a,u+p,x+M,v+_).normalize();else if(e===ra)n[5].setComponents(a,p,M,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $d(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<p.length;d++){let g=p[u],M=p[d];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,g=p.length;d<g;d++){let M=p[d];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Li=class i extends bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,d=[],g=[],M=[],x=[];for(let f=0;f<h;f++){let A=f*u-o;for(let _=0;_<l;_++){let v=_*p-r;g.push(v,-A,0),M.push(0,0,1),x.push(_/a),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<a;A++){let _=A+l*f,v=A+l*(f+1),F=A+1+l*(f+1),P=A+1+l*f;d.push(_,v,P),d.push(v,F,P)}this.setIndex(d),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(M,3)),this.setAttribute("uv",new Te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,Mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,Kp=`struct PhysicalMaterial {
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
}`,$p=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`#include <common>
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
}`,im=`#if DEPTH_PACKING == 3200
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
}`,sm=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,pm=`#define MATCAP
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
}`,mm=`#define MATCAP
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
}`,gm=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,wm=`#define TOON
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,Rm=`uniform float rotation;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Jd,alphahash_pars_fragment:jd,alphamap_fragment:Qd,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:op,begin_vertex:ap,beginnormal_vertex:cp,bsdfs:lp,iridescence_fragment:hp,bumpmap_pars_fragment:up,clipping_planes_fragment:fp,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:vp,color_pars_vertex:xp,color_vertex:yp,common:_p,cube_uv_reflection_fragment:Mp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Sp,emissivemap_fragment:Ep,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Gp,envmap_vertex:Dp,fog_vertex:Up,fog_pars_vertex:Np,fog_fragment:Fp,fog_pars_fragment:zp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:kp,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Vp,lights_toon_fragment:Wp,lights_toon_pars_fragment:qp,lights_phong_fragment:Xp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Zp,lights_physical_pars_fragment:Kp,lights_fragment_begin:$p,lights_fragment_maps:Jp,lights_fragment_end:jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:s0,map_particle_fragment:r0,map_particle_pars_fragment:o0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:c0,morphinstance_vertex:l0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:f0,morphtarget_vertex:d0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:v0,normal_vertex:x0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:w0,opaque_fragment:S0,packing:E0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:D0,shadowmap_vertex:U0,shadowmask_pars_fragment:N0,skinbase_vertex:F0,skinning_pars_vertex:z0,skinning_vertex:O0,skinnormal_vertex:k0,specularmap_fragment:B0,specularmap_pars_fragment:H0,tonemapping_fragment:V0,tonemapping_pars_fragment:G0,transmission_fragment:W0,transmission_pars_fragment:q0,uv_pars_fragment:X0,uv_pars_vertex:Y0,uv_vertex:Z0,worldpos_vertex:K0,background_vert:$0,background_frag:J0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:tm,cube_frag:em,depth_vert:nm,depth_frag:im,distanceRGBA_vert:sm,distanceRGBA_frag:rm,equirect_vert:om,equirect_frag:am,linedashed_vert:cm,linedashed_frag:lm,meshbasic_vert:hm,meshbasic_frag:um,meshlambert_vert:fm,meshlambert_frag:dm,meshmatcap_vert:pm,meshmatcap_frag:mm,meshnormal_vert:gm,meshnormal_frag:vm,meshphong_vert:xm,meshphong_frag:ym,meshphysical_vert:_m,meshphysical_frag:Mm,meshtoon_vert:bm,meshtoon_frag:wm,points_vert:Sm,points_frag:Em,shadow_vert:Tm,shadow_frag:Am,sprite_vert:Rm,sprite_frag:Cm},Xt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Vi={basic:{uniforms:Kn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Kn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ce(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Kn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Kn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Kn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new ce(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Kn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Kn([Xt.points,Xt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Kn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Kn([Xt.common,Xt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Kn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Kn([Xt.sprite,Xt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Kn([Xt.common,Xt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Kn([Xt.lights,Xt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Vi.physical={uniforms:Kn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Wo={r:0,b:0,g:0},Ns=new ui,Pm=new he;function Im(i,t,e,n,s,r,o){let a=new ce(0),c=r===!0?0:1,l,h,p=null,u=0,d=null;function g(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?e:t).get(_)),_}function M(A){let _=!1,v=g(A);v===null?f(a,c):v&&v.isColor&&(f(v,1),_=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Aa)?(h===void 0&&(h=new Ge(new fi(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Cr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ns.copy(_.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(Ns)),h.material.toneMapped=De.getTransfer(v.colorSpace)!==Ze,(p!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,p=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ge(new Li(2,2),new wn({name:"BackgroundMaterial",uniforms:Cr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=De.getTransfer(v.colorSpace)!==Ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(p!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function f(A,_){A.getRGB(Wo,ku(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(A,_=1){a.set(A),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,f(a,c)},render:M,addToRenderList:x}}function Lm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,T,N,C,L){let X=!1,D=p(C,N,T);r!==D&&(r=D,l(r.object)),X=d(y,C,N,L),X&&g(y,C,N,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(y,T,N,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function p(y,T,N){let C=N.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let X=L[T.id];X===void 0&&(X={},L[T.id]=X);let D=X[C];return D===void 0&&(D=u(c()),X[C]=D),D}function u(y){let T=[],N=[],C=[];for(let L=0;L<e;L++)T[L]=0,N[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:C,object:y,attributes:{},index:null}}function d(y,T,N,C){let L=r.attributes,X=T.attributes,D=0,J=N.getAttributes();for(let R in J)if(J[R].location>=0){let W=L[R],Z=X[R];if(Z===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),W===void 0||W.attribute!==Z||Z&&W.data!==Z.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function g(y,T,N,C){let L={},X=T.attributes,D=0,J=N.getAttributes();for(let R in J)if(J[R].location>=0){let W=X[R];W===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));let Z={};Z.attribute=W,W&&W.data&&(Z.data=W.data),L[R]=Z,D++}r.attributes=L,r.attributesNum=D,r.index=C}function M(){let y=r.newAttributes;for(let T=0,N=y.length;T<N;T++)y[T]=0}function x(y){f(y,0)}function f(y,T){let N=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;N[y]=1,C[y]===0&&(i.enableVertexAttribArray(y),C[y]=1),L[y]!==T&&(i.vertexAttribDivisor(y,T),L[y]=T)}function A(){let y=r.newAttributes,T=r.enabledAttributes;for(let N=0,C=T.length;N<C;N++)T[N]!==y[N]&&(i.disableVertexAttribArray(N),T[N]=0)}function _(y,T,N,C,L,X,D){D===!0?i.vertexAttribIPointer(y,T,N,L,X):i.vertexAttribPointer(y,T,N,C,L,X)}function v(y,T,N,C){M();let L=C.attributes,X=N.getAttributes(),D=T.defaultAttributeValues;for(let J in X){let R=X[J];if(R.location>=0){let q=L[J];if(q===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){let W=q.normalized,Z=q.itemSize,w=t.get(q);if(w===void 0)continue;let G=w.buffer,S=w.type,z=w.bytesPerElement,V=S===i.INT||S===i.UNSIGNED_INT||q.gpuType===$l;if(q.isInterleavedBufferAttribute){let H=q.data,ot=H.stride,it=q.offset;if(H.isInstancedInterleavedBuffer){for(let et=0;et<R.locationSize;et++)f(R.location+et,H.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let et=0;et<R.locationSize;et++)x(R.location+et);i.bindBuffer(i.ARRAY_BUFFER,G);for(let et=0;et<R.locationSize;et++)_(R.location+et,Z/R.locationSize,S,W,ot*z,(it+Z/R.locationSize*et)*z,V)}else{if(q.isInstancedBufferAttribute){for(let H=0;H<R.locationSize;H++)f(R.location+H,q.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let H=0;H<R.locationSize;H++)x(R.location+H);i.bindBuffer(i.ARRAY_BUFFER,G);for(let H=0;H<R.locationSize;H++)_(R.location+H,Z/R.locationSize,S,W,Z*z,Z/R.locationSize*H*z,V)}}else if(D!==void 0){let W=D[J];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(R.location,W);break;case 3:i.vertexAttrib3fv(R.location,W);break;case 4:i.vertexAttrib4fv(R.location,W);break;default:i.vertexAttrib1fv(R.location,W)}}}}A()}function F(){k();for(let y in n){let T=n[y];for(let N in T){let C=T[N];for(let L in C)h(C[L].object),delete C[L];delete T[N]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let N in T){let C=T[N];for(let L in C)h(C[L].object),delete C[L];delete T[N]}delete n[y.id]}function U(y){for(let T in n){let N=n[T];if(N[y.id]===void 0)continue;let C=N[y.id];for(let L in C)h(C[L].object),delete C[L];delete N[y.id]}}function k(){m(),o=!0,r!==s&&(r=s,l(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:m,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:x,disableUnusedAttributes:A}}function Dm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,p){p!==0&&(i.drawArraysInstanced(n,l,h,p),e.update(h,n,p))}function a(l,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let d=0;for(let g=0;g<p;g++)d+=h[g];e.update(d,n,1)}function c(l,h,p,u){if(p===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,p);let g=0;for(let M=0;M<p;M++)g+=h[M]*u[M];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Um(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==li&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let k=U===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Pi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Wi&&!k)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:A,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:F,maxSamples:P}}function Nm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ri,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){let g=p.clippingPlanes,M=p.clipIntersection,x=p.clipShadows,f=i.get(p);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{let A=r?0:n,_=A*4,v=f.clippingState||null;c.value=v,v=h(g,u,_,d);for(let F=0;F!==_;++F)v[F]=e[F];f.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,d,g){let M=p!==null?p.length:0,x=null;if(M!==0){if(x=c.value,g!==!0||x===null){let f=d+M*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(x===null||x.length<f)&&(x=new Float32Array(f));for(let _=0,v=d;_!==M;++_,v+=4)o.copy(p[_]).applyMatrix4(A,a),o.normal.toArray(x,v),x[v+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}function Fm(i){let t=new WeakMap;function e(o,a){return a===Oc?o.mapping=Sr:a===kc&&(o.mapping=Er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oc||a===kc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _l(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ao=class extends Yi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vr=4,Yh=[.125,.215,.35,.446,.526,.582],Bs=20,Mc=new ao,Zh=new ce,bc=null,wc=0,Sc=0,Ec=!1,zs=(1+Math.sqrt(5))/2,mr=1/zs,Kh=[new Q(-zs,mr,0),new Q(zs,mr,0),new Q(-mr,0,zs),new Q(mr,0,zs),new Q(0,zs,-mr),new Q(0,zs,mr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bc,wc,Sc),this._renderer.xr.enabled=Ec,t.scissorTest=!1,qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Ui,format:li,colorSpace:di,depthBuffer:!1},s=$h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(r)),this._blurMaterial=Om(r,t,e)}return s}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,Mc)}_sceneToCubeUV(t,e,n,s){let a=new Ln(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(Zh),h.toneMapping=qi,h.autoClear=!1;let d=new ha({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),g=new Ge(new fi,d),M=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,M=!0):(d.color.copy(Zh),M=!0);for(let f=0;f<6;f++){let A=f%3;A===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):A===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;qo(s,A*_,f>2?_:0,_,_),h.setRenderTarget(s),M&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=p,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Sr||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;qo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kh[(s-r-1)%Kh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new Ge(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bs-1),M=r/g,x=isFinite(r)?1+Math.floor(h*M):Bs;x>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Bs}`);let f=[],A=0;for(let U=0;U<Bs;++U){let k=U/M,m=Math.exp(-k*k/2);f.push(m),U===0?A+=m:U<x&&(A+=2*m)}for(let U=0;U<f.length;U++)f[U]=f[U]/A;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let v=this._sizeLods[s],F=3*v*(s>_-vr?s-_+vr:0),P=4*(this._cubeSize-v);qo(e,F,P,3*v,2*v),c.setRenderTarget(e),c.render(p,Mc)}};function zm(i){let t=[],e=[],n=[],s=i,r=i-vr+1+Yh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-vr?c=Yh[o-i+vr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,p=1+l,u=[h,h,p,h,p,p,h,h,p,p,h,p],d=6,g=6,M=3,x=2,f=1,A=new Float32Array(M*g*d),_=new Float32Array(x*g*d),v=new Float32Array(f*g*d);for(let P=0;P<d;P++){let U=P%3*2/3-1,k=P>2?0:-1,m=[U,k,0,U+2/3,k,0,U+2/3,k+1,0,U,k,0,U+2/3,k+1,0,U,k+1,0];A.set(m,M*g*P),_.set(u,x*g*P);let y=[P,P,P,P,P,P];v.set(y,f*g*P)}let F=new bn;F.setAttribute("position",new Un(A,M)),F.setAttribute("uv",new Un(_,x)),F.setAttribute("faceIndex",new Un(v,f)),t.push(F),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $h(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Om(i,t,e){let n=new Float32Array(Bs),s=new Q(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nh(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Jh(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function jh(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function nh(){return`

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
	`}function km(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oc||c===kc,h=c===Sr||c===Er;if(l||h){let p=t.get(a),u=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ma(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ma(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Bm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&to("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hm(i,t,e,n){let s={},r=new WeakMap;function o(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let M=u.morphAttributes[g];for(let x=0,f=M.length;x<f;x++)t.remove(M[x])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(p,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(p){let u=p.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=p.morphAttributes;for(let g in d){let M=d[g];for(let x=0,f=M.length;x<f;x++)t.update(M[x],i.ARRAY_BUFFER)}}function l(p){let u=[],d=p.index,g=p.attributes.position,M=0;if(d!==null){let A=d.array;M=d.version;for(let _=0,v=A.length;_<v;_+=3){let F=A[_+0],P=A[_+1],U=A[_+2];u.push(F,P,P,U,U,F)}}else if(g!==void 0){let A=g.array;M=g.version;for(let _=0,v=A.length/3-1;_<v;_+=3){let F=_+0,P=_+1,U=_+2;u.push(F,P,P,U,U,F)}}else return;let x=new(Fu(u)?fa:ua)(u,1);x.version=M;let f=r.get(p);f&&t.remove(f),r.set(p,x)}function h(p){let u=r.get(p);if(u){let d=p.index;d!==null&&u.version<d.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:h}}function Vm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let x=0;for(let f=0;f<g;f++)x+=d[f];e.update(x,n,1)}function p(u,d,g,M){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<u.length;f++)l(u[f]/o,d[f],M[f]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,M,0,g);let f=0;for(let A=0;A<g;A++)f+=d[A]*M[A];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Gm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wm(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let m=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",m)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),M===!0&&(_=3);let v=a.attributes.position.count*_,F=1;v>t.maxTextureSize&&(F=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let P=new Float32Array(v*F*4*p),U=new ca(P,v,F,p);U.type=Wi,U.needsUpdate=!0;let k=_*4;for(let y=0;y<p;y++){let T=x[y],N=f[y],C=A[y],L=v*F*4*y;for(let X=0;X<T.count;X++){let D=X*k;d===!0&&(s.fromBufferAttribute(T,X),P[L+D+0]=s.x,P[L+D+1]=s.y,P[L+D+2]=s.z,P[L+D+3]=0),g===!0&&(s.fromBufferAttribute(N,X),P[L+D+4]=s.x,P[L+D+5]=s.y,P[L+D+6]=s.z,P[L+D+7]=0),M===!0&&(s.fromBufferAttribute(C,X),P[L+D+8]=s.x,P[L+D+9]=s.y,P[L+D+10]=s.z,P[L+D+11]=C.itemSize===4?s.w:1)}}u={count:p,texture:U,size:new Lt(v,F)},n.set(a,u),a.addEventListener("dispose",m)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function qm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,p=t.get(c,h);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return p}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Vs=class extends ni{constructor(t,e,n,s,r,o,a,c,l,h=_r){if(h!==_r&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_r&&(n=Xi),n===void 0&&h===Ar&&(n=Tr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hi,this.minFilter=c!==void 0?c:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hu=new ni,Qh=new Vs(1,1),Vu=new ca,Gu=new vl,Wu=new da,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function En(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pa(i,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),En(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),En(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),En(e,t)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),En(e,n)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),En(e,n)}}function jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),En(e,n)}}function Qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),En(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),En(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),En(e,t)}}function i1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),En(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),En(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),En(e,t)}}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qh.compareFunction=Ca,r=Qh):r=Hu,e.setTexture2D(t||r,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gu,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wu,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vu,s)}function u1(i){switch(i){case 5126:return Xm;case 35664:return Ym;case 35665:return Zm;case 35666:return Km;case 35674:return $m;case 35675:return Jm;case 35676:return jm;case 5124:case 35670:return Qm;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return h1}}function f1(i,t){i.uniform1fv(this.addr,t)}function d1(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function p1(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function m1(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function g1(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v1(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x1(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y1(i,t){i.uniform1iv(this.addr,t)}function _1(i,t){i.uniform2iv(this.addr,t)}function M1(i,t){i.uniform3iv(this.addr,t)}function b1(i,t){i.uniform4iv(this.addr,t)}function w1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function E1(i,t){i.uniform3uiv(this.addr,t)}function T1(i,t){i.uniform4uiv(this.addr,t)}function A1(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hu,r[o])}function R1(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gu,r[o])}function C1(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wu,r[o])}function P1(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vu,r[o])}function I1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return v1;case 35676:return x1;case 5124:case 35670:return y1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return w1;case 36294:return S1;case 36295:return E1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}var Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u1(e.type)}},bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I1(e.type)}},wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function ru(i,t){i.seq.push(t),i.map[t.id]=t}function L1(i,t,e){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),o=Tc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ru(e,l===void 0?new Ml(a,i,t):new bl(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new wl(a),ru(e,p)),e=p}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);L1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ou(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var D1=37297,U1=0;function N1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var au=new ge;function F1(i){De._getMatrix(au,De.workingColorSpace,i);let t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+N1(i.getShaderSource(t),o)}else return s}function z1(i,t){let e=F1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function O1(i,t){let e;switch(t){case rd:e="Linear";break;case od:e="Reinhard";break;case ad:e="Cineon";break;case cd:e="ACESFilmic";break;case hd:e="AgX";break;case ud:e="Neutral";break;case ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xo=new Q;function k1(){De.getLuminanceCoefficients(Xo);let i=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function H1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function eo(i){return i!==""}function lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(i){return i.replace(G1,q1)}var W1=new Map;function q1(i,t){let e=be[t];if(e===void 0){let n=W1.get(t);if(n!==void 0)e=be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sl(e)}var X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(X1,Y1)}function Y1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Z1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ss&&(t="SHADOWMAP_TYPE_VSM"),t}function K1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case Er:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Er&&(t="ENVMAP_MODE_REFRACTION"),t}function J1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Su:t="ENVMAP_BLENDING_MULTIPLY";break;case id:t="ENVMAP_BLENDING_MIX";break;case sd:t="ENVMAP_BLENDING_ADD";break}return t}function j1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Q1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Z1(e),l=K1(e),h=$1(e),p=J1(e),u=j1(e),d=B1(e),g=H1(r),M=s.createProgram(),x,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(eo).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(eo).join(`
`),f.length>0&&(f+=`
`)):(x=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),f=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?be.tonemapping_pars_fragment:"",e.toneMapping!==qi?O1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,z1("linearToOutputTexel",e.outputColorSpace),k1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),o=Sl(o),o=lu(o,e),o=hu(o,e),a=Sl(a),a=lu(a,e),a=hu(a,e),o=uu(o),a=uu(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Ii?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ii?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=A+x+o,v=A+f+a,F=ou(s,s.VERTEX_SHADER,_),P=ou(s,s.FRAGMENT_SHADER,v);s.attachShader(M,F),s.attachShader(M,P),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function U(T){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(M).trim(),C=s.getShaderInfoLog(F).trim(),L=s.getShaderInfoLog(P).trim(),X=!0,D=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,F,P);else{let J=cu(s,F,"vertex"),R=cu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+J+`
`+R)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(C===""||L==="")&&(D=!1);D&&(T.diagnostics={runnable:X,programLog:N,vertexShader:{log:C,prefix:x},fragmentShader:{log:L,prefix:f}})}s.deleteShader(F),s.deleteShader(P),k=new br(s,M),m=V1(s,M)}let k;this.getUniforms=function(){return k===void 0&&U(this),k};let m;this.getAttributes=function(){return m===void 0&&U(this),m};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,D1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=F,this.fragmentShader=P,this}var tg=0,El=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tl(t),e.set(t,n)),n}},Tl=class{constructor(t){this.id=tg++,this.code=t,this.usedTimes=0}};function eg(i,t,e,n,s,r,o){let a=new la,c=new El,l=new Set,h=[],p=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,y,T,N,C){let L=N.fog,X=C.geometry,D=m.isMeshStandardMaterial?N.environment:null,J=(m.isMeshStandardMaterial?e:t).get(m.envMap||D),R=J&&J.mapping===Aa?J.image.height:null,q=g[m.type];m.precision!==null&&(d=s.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let W=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Z=W!==void 0?W.length:0,w=0;X.morphAttributes.position!==void 0&&(w=1),X.morphAttributes.normal!==void 0&&(w=2),X.morphAttributes.color!==void 0&&(w=3);let G,S,z,V;if(q){let xe=Vi[q];G=xe.vertexShader,S=xe.fragmentShader}else G=m.vertexShader,S=m.fragmentShader,c.update(m),z=c.getVertexShaderID(m),V=c.getFragmentShaderID(m);let H=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),it=C.isInstancedMesh===!0,et=C.isBatchedMesh===!0,K=!!m.map,B=!!m.matcap,Y=!!J,I=!!m.aoMap,ft=!!m.lightMap,ht=!!m.bumpMap,_t=!!m.normalMap,bt=!!m.displacementMap,Pt=!!m.emissiveMap,wt=!!m.metalnessMap,E=!!m.roughnessMap,b=m.anisotropy>0,tt=m.clearcoat>0,st=m.dispersion>0,dt=m.iridescence>0,rt=m.sheen>0,Tt=m.transmission>0,ut=b&&!!m.anisotropyMap,yt=tt&&!!m.clearcoatMap,Ct=tt&&!!m.clearcoatNormalMap,ct=tt&&!!m.clearcoatRoughnessMap,St=dt&&!!m.iridescenceMap,Rt=dt&&!!m.iridescenceThicknessMap,qt=rt&&!!m.sheenColorMap,zt=rt&&!!m.sheenRoughnessMap,ne=!!m.specularMap,Qt=!!m.specularColorMap,Ft=!!m.specularIntensityMap,j=Tt&&!!m.transmissionMap,At=Tt&&!!m.thicknessMap,vt=!!m.gradientMap,Mt=!!m.alphaMap,Dt=m.alphaTest>0,Vt=!!m.alphaHash,te=!!m.extensions,ae=qi;m.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Le={shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:S,defines:m.defines,customVertexShaderID:z,customFragmentShaderID:V,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:et,batchingColor:et&&C._colorsTexture!==null,instancing:it,instancingColor:it&&C.instanceColor!==null,instancingMorph:it&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:di,alphaToCoverage:!!m.alphaToCoverage,map:K,matcap:B,envMap:Y,envMapMode:Y&&J.mapping,envMapCubeUVHeight:R,aoMap:I,lightMap:ft,bumpMap:ht,normalMap:_t,displacementMap:u&&bt,emissiveMap:Pt,normalMapObjectSpace:_t&&m.normalMapType===gd,normalMapTangentSpace:_t&&m.normalMapType===md,metalnessMap:wt,roughnessMap:E,anisotropy:b,anisotropyMap:ut,clearcoat:tt,clearcoatMap:yt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:ct,dispersion:st,iridescence:dt,iridescenceMap:St,iridescenceThicknessMap:Rt,sheen:rt,sheenColorMap:qt,sheenRoughnessMap:zt,specularMap:ne,specularColorMap:Qt,specularIntensityMap:Ft,transmission:Tt,transmissionMap:j,thicknessMap:At,gradientMap:vt,opaque:m.transparent===!1&&m.blending===yr&&m.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Dt,alphaHash:Vt,combine:m.combine,mapUv:K&&M(m.map.channel),aoMapUv:I&&M(m.aoMap.channel),lightMapUv:ft&&M(m.lightMap.channel),bumpMapUv:ht&&M(m.bumpMap.channel),normalMapUv:_t&&M(m.normalMap.channel),displacementMapUv:bt&&M(m.displacementMap.channel),emissiveMapUv:Pt&&M(m.emissiveMap.channel),metalnessMapUv:wt&&M(m.metalnessMap.channel),roughnessMapUv:E&&M(m.roughnessMap.channel),anisotropyMapUv:ut&&M(m.anisotropyMap.channel),clearcoatMapUv:yt&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&M(m.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:zt&&M(m.sheenRoughnessMap.channel),specularMapUv:ne&&M(m.specularMap.channel),specularColorMapUv:Qt&&M(m.specularColorMap.channel),specularIntensityMapUv:Ft&&M(m.specularIntensityMap.channel),transmissionMapUv:j&&M(m.transmissionMap.channel),thicknessMapUv:At&&M(m.thicknessMap.channel),alphaMapUv:Mt&&M(m.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(_t||b),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!X.attributes.uv&&(K||Mt),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:ot,skinning:C.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:w,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:K&&m.map.isVideoTexture===!0&&De.getTransfer(m.map.colorSpace)===Ze,decodeVideoTextureEmissive:Pt&&m.emissiveMap.isVideoTexture===!0&&De.getTransfer(m.emissiveMap.colorSpace)===Ze,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Dn,flipSided:m.side===Hn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:te&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&m.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function f(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)y.push(T),y.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(A(y,m),_(y,m),y.push(i.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function A(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapCubeUVHeight),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.morphAttributeCount),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function _(m,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),m.push(a.mask)}function v(m){let y=g[m.type],T;if(y){let N=Vi[y];T=qd.clone(N.uniforms)}else T=m.uniforms;return T}function F(m,y){let T;for(let N=0,C=h.length;N<C;N++){let L=h[N];if(L.cacheKey===y){T=L,++T.usedTimes;break}}return T===void 0&&(T=new Q1(i,y,m,r),h.push(T)),T}function P(m){if(--m.usedTimes===0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),m.destroy()}}function U(m){c.remove(m)}function k(){c.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:v,acquireProgram:F,releaseProgram:P,releaseShaderCache:U,programs:h,dispose:k}}function ng(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ig(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,u,d,g,M,x){let f=i[t];return f===void 0?(f={id:p.id,object:p,geometry:u,material:d,groupOrder:g,renderOrder:p.renderOrder,z:M,group:x},i[t]=f):(f.id=p.id,f.object=p,f.geometry=u,f.material=d,f.groupOrder=g,f.renderOrder=p.renderOrder,f.z=M,f.group=x),t++,f}function a(p,u,d,g,M,x){let f=o(p,u,d,g,M,x);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(p,u,d,g,M,x){let f=o(p,u,d,g,M,x);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(p,u){e.length>1&&e.sort(p||ig),n.length>1&&n.sort(u||du),s.length>1&&s.sort(u||du)}function h(){for(let p=t,u=i.length;p<u;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function sg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new pu,i.set(n,[o])):s>=r.length?(o=new pu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new ce};break;case"SpotLight":e={position:new Q,direction:new Q,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ag=0;function cg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lg(i){let t=new rg,e=og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Q);let s=new Q,r=new he,o=new he;function a(l){let h=0,p=0,u=0;for(let m=0;m<9;m++)n.probe[m].set(0,0,0);let d=0,g=0,M=0,x=0,f=0,A=0,_=0,v=0,F=0,P=0,U=0;l.sort(cg);for(let m=0,y=l.length;m<y;m++){let T=l[m],N=T.color,C=T.intensity,L=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=N.r*C,p+=N.g*C,u+=N.b*C;else if(T.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(T.sh.coefficients[D],C);U++}else if(T.isDirectionalLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let J=T.shadow,R=e.get(T);R.shadowIntensity=J.intensity,R.shadowBias=J.bias,R.shadowNormalBias=J.normalBias,R.shadowRadius=J.radius,R.shadowMapSize=J.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=T.shadow.matrix,A++}n.directional[d]=D,d++}else if(T.isSpotLight){let D=t.get(T);D.position.setFromMatrixPosition(T.matrixWorld),D.color.copy(N).multiplyScalar(C),D.distance=L,D.coneCos=Math.cos(T.angle),D.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),D.decay=T.decay,n.spot[M]=D;let J=T.shadow;if(T.map&&(n.spotLightMap[F]=T.map,F++,J.updateMatrices(T),T.castShadow&&P++),n.spotLightMatrix[M]=J.matrix,T.castShadow){let R=e.get(T);R.shadowIntensity=J.intensity,R.shadowBias=J.bias,R.shadowNormalBias=J.normalBias,R.shadowRadius=J.radius,R.shadowMapSize=J.mapSize,n.spotShadow[M]=R,n.spotShadowMap[M]=X,v++}M++}else if(T.isRectAreaLight){let D=t.get(T);D.color.copy(N).multiplyScalar(C),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=D,x++}else if(T.isPointLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),D.distance=T.distance,D.decay=T.decay,T.castShadow){let J=T.shadow,R=e.get(T);R.shadowIntensity=J.intensity,R.shadowBias=J.bias,R.shadowNormalBias=J.normalBias,R.shadowRadius=J.radius,R.shadowMapSize=J.mapSize,R.shadowCameraNear=J.camera.near,R.shadowCameraFar=J.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=D,g++}else if(T.isHemisphereLight){let D=t.get(T);D.skyColor.copy(T.color).multiplyScalar(C),D.groundColor.copy(T.groundColor).multiplyScalar(C),n.hemi[f]=D,f++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let k=n.hash;(k.directionalLength!==d||k.pointLength!==g||k.spotLength!==M||k.rectAreaLength!==x||k.hemiLength!==f||k.numDirectionalShadows!==A||k.numPointShadows!==_||k.numSpotShadows!==v||k.numSpotMaps!==F||k.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=x,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+F-P,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=U,k.directionalLength=d,k.pointLength=g,k.spotLength=M,k.rectAreaLength=x,k.hemiLength=f,k.numDirectionalShadows=A,k.numPointShadows=_,k.numSpotShadows=v,k.numSpotMaps=F,k.numLightProbes=U,n.version=ag++)}function c(l,h){let p=0,u=0,d=0,g=0,M=0,x=h.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){let _=l[f];if(_.isDirectionalLight){let v=n.directional[p];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),p++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let v=n.hemi[M];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(x),M++}}}return{setup:a,setupView:c,state:n}}function mu(i){let t=new lg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new mu(i),t.set(s,[a])):r>=o.length?(a=new mu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Al=class extends Rr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends Rr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;function dg(i,t,e){let n=new pa,s=new Lt,r=new Lt,o=new Be,a=new Al({depthPacking:pd}),c=new Rl,l={},h=e.maxTextureSize,p={[bs]:Hn,[Hn]:bs,[Dn]:Dn},u=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:ug,fragmentShader:fg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new bn;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ge(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let f=this.type;this.render=function(P,U,k){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;let m=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ms),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let C=f!==ss&&this.type===ss,L=f===ss&&this.type!==ss;for(let X=0,D=P.length;X<D;X++){let J=P[X],R=J.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let q=R.getFrameExtents();if(s.multiply(q),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,R.mapSize.y=r.y)),R.map===null||C===!0||L===!0){let Z=this.type!==ss?{minFilter:hi,magFilter:hi}:{};R.map!==null&&R.map.dispose(),R.map=new gn(s.x,s.y,Z),R.map.texture.name=J.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let W=R.getViewportCount();for(let Z=0;Z<W;Z++){let w=R.getViewport(Z);o.set(r.x*w.x,r.y*w.y,r.x*w.z,r.y*w.w),N.viewport(o),R.updateMatrices(J,Z),n=R.getFrustum(),v(U,k,R.camera,J,this.type)}R.isPointLightShadow!==!0&&this.type===ss&&A(R,k),R.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(m,y,T)};function A(P,U){let k=t.update(M);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new gn(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(U,null,k,u,M,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(U,null,k,d,M,null)}function _(P,U,k,m){let y=null,T=k.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)y=T;else if(y=k.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let N=y.uuid,C=U.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let X=L[C];X===void 0&&(X=y.clone(),L[C]=X,U.addEventListener("dispose",F)),y=X}if(y.visible=U.visible,y.wireframe=U.wireframe,m===ss?y.side=U.shadowSide!==null?U.shadowSide:U.side:y.side=U.shadowSide!==null?U.shadowSide:p[U.side],y.alphaMap=U.alphaMap,y.alphaTest=U.alphaTest,y.map=U.map,y.clipShadows=U.clipShadows,y.clippingPlanes=U.clippingPlanes,y.clipIntersection=U.clipIntersection,y.displacementMap=U.displacementMap,y.displacementScale=U.displacementScale,y.displacementBias=U.displacementBias,y.wireframeLinewidth=U.wireframeLinewidth,y.linewidth=U.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=k}return y}function v(P,U,k,m,y){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===ss)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,P.matrixWorld);let C=t.update(P),L=P.material;if(Array.isArray(L)){let X=C.groups;for(let D=0,J=X.length;D<J;D++){let R=X[D],q=L[R.materialIndex];if(q&&q.visible){let W=_(P,q,m,y);P.onBeforeShadow(i,P,U,k,C,W,R),i.renderBufferDirect(k,null,C,W,P,R),P.onAfterShadow(i,P,U,k,C,W,R)}}}else if(L.visible){let X=_(P,L,m,y);P.onBeforeShadow(i,P,U,k,C,X,null),i.renderBufferDirect(k,null,C,X,P,null),P.onAfterShadow(i,P,U,k,C,X,null)}}let N=P.children;for(let C=0,L=N.length;C<L;C++)v(N[C],U,k,m,y)}function F(P){P.target.removeEventListener("dispose",F);for(let k in l){let m=l[k],y=P.target.uuid;y in m&&(m[y].dispose(),delete m[y])}}}var pg={[Ic]:Lc,[Dc]:Fc,[Uc]:zc,[wr]:Nc,[Lc]:Ic,[Fc]:Dc,[zc]:Uc,[Nc]:wr};function mg(i,t){function e(){let j=!1,At=new Be,vt=null,Mt=new Be(0,0,0,0);return{setMask:function(Dt){vt!==Dt&&!j&&(i.colorMask(Dt,Dt,Dt,Dt),vt=Dt)},setLocked:function(Dt){j=Dt},setClear:function(Dt,Vt,te,ae,Le){Le===!0&&(Dt*=ae,Vt*=ae,te*=ae),At.set(Dt,Vt,te,ae),Mt.equals(At)===!1&&(i.clearColor(Dt,Vt,te,ae),Mt.copy(At))},reset:function(){j=!1,vt=null,Mt.set(-1,0,0,0)}}}function n(){let j=!1,At=!1,vt=null,Mt=null,Dt=null;return{setReversed:function(Vt){if(At!==Vt){let te=t.get("EXT_clip_control");At?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let ae=Dt;Dt=null,this.setClear(ae)}At=Vt},getReversed:function(){return At},setTest:function(Vt){Vt?H(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Vt){vt!==Vt&&!j&&(i.depthMask(Vt),vt=Vt)},setFunc:function(Vt){if(At&&(Vt=pg[Vt]),Mt!==Vt){switch(Vt){case Ic:i.depthFunc(i.NEVER);break;case Lc:i.depthFunc(i.ALWAYS);break;case Dc:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Uc:i.depthFunc(i.EQUAL);break;case Nc:i.depthFunc(i.GEQUAL);break;case Fc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Vt}},setLocked:function(Vt){j=Vt},setClear:function(Vt){Dt!==Vt&&(At&&(Vt=1-Vt),i.clearDepth(Vt),Dt=Vt)},reset:function(){j=!1,vt=null,Mt=null,Dt=null,At=!1}}}function s(){let j=!1,At=null,vt=null,Mt=null,Dt=null,Vt=null,te=null,ae=null,Le=null;return{setTest:function(xe){j||(xe?H(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(xe){At!==xe&&!j&&(i.stencilMask(xe),At=xe)},setFunc:function(xe,Me,Pn){(vt!==xe||Mt!==Me||Dt!==Pn)&&(i.stencilFunc(xe,Me,Pn),vt=xe,Mt=Me,Dt=Pn)},setOp:function(xe,Me,Pn){(Vt!==xe||te!==Me||ae!==Pn)&&(i.stencilOp(xe,Me,Pn),Vt=xe,te=Me,ae=Pn)},setLocked:function(xe){j=xe},setClear:function(xe){Le!==xe&&(i.clearStencil(xe),Le=xe)},reset:function(){j=!1,At=null,vt=null,Mt=null,Dt=null,Vt=null,te=null,ae=null,Le=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},p={},u=new WeakMap,d=[],g=null,M=!1,x=null,f=null,A=null,_=null,v=null,F=null,P=null,U=new ce(0,0,0),k=0,m=!1,y=null,T=null,N=null,C=null,L=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,J=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(R)[1]),D=J>=1):R.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),D=J>=2);let q=null,W={},Z=i.getParameter(i.SCISSOR_BOX),w=i.getParameter(i.VIEWPORT),G=new Be().fromArray(Z),S=new Be().fromArray(w);function z(j,At,vt,Mt){let Dt=new Uint8Array(4),Vt=i.createTexture();i.bindTexture(j,Vt),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<vt;te++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(At+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Vt}let V={};V[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(wr),ht(!1),_t(yh),H(i.CULL_FACE),I(Ms);function H(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function ot(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function it(j,At){return p[j]!==At?(i.bindFramebuffer(j,At),p[j]=At,j===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=At),j===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=At),!0):!1}function et(j,At){let vt=d,Mt=!1;if(j){vt=u.get(At),vt===void 0&&(vt=[],u.set(At,vt));let Dt=j.textures;if(vt.length!==Dt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Vt=0,te=Dt.length;Vt<te;Vt++)vt[Vt]=i.COLOR_ATTACHMENT0+Vt;vt.length=Dt.length,Mt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(vt)}function K(j){return g!==j?(i.useProgram(j),g=j,!0):!1}let B={[Os]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};B[Gf]=i.MIN,B[Wf]=i.MAX;let Y={[qf]:i.ZERO,[Kl]:i.ONE,[Xf]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[jf]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[ro]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function I(j,At,vt,Mt,Dt,Vt,te,ae,Le,xe){if(j===Ms){M===!0&&(ot(i.BLEND),M=!1);return}if(M===!1&&(H(i.BLEND),M=!0),j!==Zl){if(j!==x||xe!==m){if((f!==Os||v!==Os)&&(i.blendEquation(i.FUNC_ADD),f=Os,v=Os),xe)switch(j){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}A=null,_=null,F=null,P=null,U.set(0,0,0),k=0,x=j,m=xe}return}Dt=Dt||At,Vt=Vt||vt,te=te||Mt,(At!==f||Dt!==v)&&(i.blendEquationSeparate(B[At],B[Dt]),f=At,v=Dt),(vt!==A||Mt!==_||Vt!==F||te!==P)&&(i.blendFuncSeparate(Y[vt],Y[Mt],Y[Vt],Y[te]),A=vt,_=Mt,F=Vt,P=te),(ae.equals(U)===!1||Le!==k)&&(i.blendColor(ae.r,ae.g,ae.b,Le),U.copy(ae),k=Le),x=j,m=!1}function ft(j,At){j.side===Dn?ot(i.CULL_FACE):H(i.CULL_FACE);let vt=j.side===Hn;At&&(vt=!vt),ht(vt),j.blending===yr&&j.transparent===!1?I(Ms):I(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Mt=j.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Pt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(j){y!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),y=j)}function _t(j){j!==Of?(H(i.CULL_FACE),j!==T&&(j===yh?i.cullFace(i.BACK):j===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),T=j}function bt(j){j!==N&&(D&&i.lineWidth(j),N=j)}function Pt(j,At,vt){j?(H(i.POLYGON_OFFSET_FILL),(C!==At||L!==vt)&&(i.polygonOffset(At,vt),C=At,L=vt)):ot(i.POLYGON_OFFSET_FILL)}function wt(j){j?H(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function E(j){j===void 0&&(j=i.TEXTURE0+X-1),q!==j&&(i.activeTexture(j),q=j)}function b(j,At,vt){vt===void 0&&(q===null?vt=i.TEXTURE0+X-1:vt=q);let Mt=W[vt];Mt===void 0&&(Mt={type:void 0,texture:void 0},W[vt]=Mt),(Mt.type!==j||Mt.texture!==At)&&(q!==vt&&(i.activeTexture(vt),q=vt),i.bindTexture(j,At||V[j]),Mt.type=j,Mt.texture=At)}function tt(){let j=W[q];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ct(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function qt(j){G.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),G.copy(j))}function zt(j){S.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),S.copy(j))}function ne(j,At){let vt=l.get(At);vt===void 0&&(vt=new WeakMap,l.set(At,vt));let Mt=vt.get(j);Mt===void 0&&(Mt=i.getUniformBlockIndex(At,j.name),vt.set(j,Mt))}function Qt(j,At){let Mt=l.get(At).get(j);c.get(At)!==Mt&&(i.uniformBlockBinding(At,Mt,j.__bindingPointIndex),c.set(At,Mt))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,W={},p={},u=new WeakMap,d=[],g=null,M=!1,x=null,f=null,A=null,_=null,v=null,F=null,P=null,U=new ce(0,0,0),k=0,m=!1,y=null,T=null,N=null,C=null,L=null,G.set(0,0,i.canvas.width,i.canvas.height),S.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:ot,bindFramebuffer:it,drawBuffers:et,useProgram:K,setBlending:I,setMaterial:ft,setFlipSided:ht,setCullFace:_t,setLineWidth:bt,setPolygonOffset:Pt,setScissorTest:wt,activeTexture:E,bindTexture:b,unbindTexture:tt,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:St,texImage3D:Rt,updateUBOMapping:ne,uniformBlockBinding:Qt,texStorage2D:Ct,texStorage3D:ct,texSubImage2D:rt,texSubImage3D:Tt,compressedTexSubImage2D:ut,compressedTexSubImage3D:yt,scissor:qt,viewport:zt,reset:Ft}}function gu(i,t,e,n){let s=gg(n);switch(e){case Cu:return i*t;case Iu:return i*t;case Lu:return i*t*2;case go:return i*t/s.components*s.byteLength;case Ql:return i*t/s.components*s.byteLength;case Du:return i*t*2/s.components*s.byteLength;case th:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case eh:return i*t*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Hc:case Gc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case na:case cl:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uu:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gg(i){switch(i){case Pi:case Tu:return{byteLength:1,components:1};case oo:case Au:case Ui:return{byteLength:2,components:1};case Jl:case jl:return{byteLength:2,components:4};case Xi:case $l:case Wi:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function vg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,h=new WeakMap,p,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return d?new OffscreenCanvas(E,b):oa("canvas")}function M(E,b,tt){let st=1,dt=wt(E);if((dt.width>tt||dt.height>tt)&&(st=tt/Math.max(dt.width,dt.height)),st<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(st*dt.width),Tt=Math.floor(st*dt.height);p===void 0&&(p=g(rt,Tt));let ut=b?g(rt,Tt):p;return ut.width=rt,ut.height=Tt,ut.getContext("2d").drawImage(E,0,0,rt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+rt+"x"+Tt+")."),ut}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),E;return E}function x(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(E,b,tt,st,dt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let rt=b;if(b===i.RED&&(tt===i.FLOAT&&(rt=i.R32F),tt===i.HALF_FLOAT&&(rt=i.R16F),tt===i.UNSIGNED_BYTE&&(rt=i.R8)),b===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(rt=i.R8UI),tt===i.UNSIGNED_SHORT&&(rt=i.R16UI),tt===i.UNSIGNED_INT&&(rt=i.R32UI),tt===i.BYTE&&(rt=i.R8I),tt===i.SHORT&&(rt=i.R16I),tt===i.INT&&(rt=i.R32I)),b===i.RG&&(tt===i.FLOAT&&(rt=i.RG32F),tt===i.HALF_FLOAT&&(rt=i.RG16F),tt===i.UNSIGNED_BYTE&&(rt=i.RG8)),b===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(rt=i.RG8UI),tt===i.UNSIGNED_SHORT&&(rt=i.RG16UI),tt===i.UNSIGNED_INT&&(rt=i.RG32UI),tt===i.BYTE&&(rt=i.RG8I),tt===i.SHORT&&(rt=i.RG16I),tt===i.INT&&(rt=i.RG32I)),b===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),tt===i.UNSIGNED_INT&&(rt=i.RGB32UI),tt===i.BYTE&&(rt=i.RGB8I),tt===i.SHORT&&(rt=i.RGB16I),tt===i.INT&&(rt=i.RGB32I)),b===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),tt===i.UNSIGNED_INT&&(rt=i.RGBA32UI),tt===i.BYTE&&(rt=i.RGBA8I),tt===i.SHORT&&(rt=i.RGBA16I),tt===i.INT&&(rt=i.RGBA32I)),b===i.RGB&&tt===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),b===i.RGBA){let Tt=dt?Ra:De.getTransfer(st);tt===i.FLOAT&&(rt=i.RGBA32F),tt===i.HALF_FLOAT&&(rt=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(rt=Tt===Ze?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(E,b){let tt;return E?b===null||b===Xi||b===Tr?tt=i.DEPTH24_STENCIL8:b===Wi?tt=i.DEPTH32F_STENCIL8:b===oo&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xi||b===Tr?tt=i.DEPTH_COMPONENT24:b===Wi?tt=i.DEPTH_COMPONENT32F:b===oo&&(tt=i.DEPTH_COMPONENT16),tt}function F(E,b){return x(E)===!0||E.isFramebufferTexture&&E.minFilter!==hi&&E.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function P(E){let b=E.target;b.removeEventListener("dispose",P),k(b),b.isVideoTexture&&h.delete(b)}function U(E){let b=E.target;b.removeEventListener("dispose",U),y(b)}function k(E){let b=n.get(E);if(b.__webglInit===void 0)return;let tt=E.source,st=u.get(tt);if(st){let dt=st[b.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&m(E),Object.keys(st).length===0&&u.delete(tt)}n.remove(E)}function m(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let tt=E.source,st=u.get(tt);delete st[b.__cacheKey],o.memory.textures--}function y(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let dt=0;dt<b.__webglFramebuffer[st].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[st][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)i.deleteFramebuffer(b.__webglFramebuffer[st]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let tt=E.textures;for(let st=0,dt=tt.length;st<dt;st++){let rt=n.get(tt[st]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(tt[st])}n.remove(E)}let T=0;function N(){T=0}function C(){let E=T;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),T+=1,E}function L(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function X(E,b){let tt=n.get(E);if(E.isVideoTexture&&bt(E),E.isRenderTargetTexture===!1&&E.version>0&&tt.__version!==E.version){let st=E.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{S(tt,E,b);return}}e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+b)}function D(E,b){let tt=n.get(E);if(E.version>0&&tt.__version!==E.version){S(tt,E,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+b)}function J(E,b){let tt=n.get(E);if(E.version>0&&tt.__version!==E.version){S(tt,E,b);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+b)}function R(E,b){let tt=n.get(E);if(E.version>0&&tt.__version!==E.version){z(tt,E,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+b)}let q={[ws]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[Bc]:i.MIRRORED_REPEAT},W={[hi]:i.NEAREST,[fd]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},Z={[vd]:i.NEVER,[wd]:i.ALWAYS,[xd]:i.LESS,[Ca]:i.LEQUAL,[yd]:i.EQUAL,[bd]:i.GEQUAL,[_d]:i.GREATER,[Md]:i.NOTEQUAL};function w(E,b){if(b.type===Wi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===Ja||b.magFilter===To||b.magFilter===ci||b.minFilter===mn||b.minFilter===Ja||b.minFilter===To||b.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,q[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,q[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,q[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,W[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,W[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Z[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hi||b.minFilter!==To&&b.minFilter!==ci||b.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function G(E,b){let tt=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",P));let st=b.source,dt=u.get(st);dt===void 0&&(dt={},u.set(st,dt));let rt=L(b);if(rt!==E.__cacheKey){dt[rt]===void 0&&(dt[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),dt[rt].usedTimes++;let Tt=dt[E.__cacheKey];Tt!==void 0&&(dt[E.__cacheKey].usedTimes--,Tt.usedTimes===0&&m(b)),E.__cacheKey=rt,E.__webglTexture=dt[rt].texture}return tt}function S(E,b,tt){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let dt=G(E,b),rt=b.source;e.bindTexture(st,E.__webglTexture,i.TEXTURE0+tt);let Tt=n.get(rt);if(rt.version!==Tt.__version||dt===!0){e.activeTexture(i.TEXTURE0+tt);let ut=De.getPrimaries(De.workingColorSpace),yt=b.colorSpace===Gi?null:De.getPrimaries(b.colorSpace),Ct=b.colorSpace===Gi||ut===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ct=M(b.image,!1,s.maxTextureSize);ct=Pt(b,ct);let St=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),qt=_(b.internalFormat,St,Rt,b.colorSpace,b.isVideoTexture);w(st,b);let zt,ne=b.mipmaps,Qt=b.isVideoTexture!==!0,Ft=Tt.__version===void 0||dt===!0,j=rt.dataReady,At=F(b,ct);if(b.isDepthTexture)qt=v(b.format===Ar,b.type),Ft&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,qt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,qt,ct.width,ct.height,0,St,Rt,null));else if(b.isDataTexture)if(ne.length>0){Qt&&Ft&&e.texStorage2D(i.TEXTURE_2D,At,qt,ne[0].width,ne[0].height);for(let vt=0,Mt=ne.length;vt<Mt;vt++)zt=ne[vt],Qt?j&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,zt.width,zt.height,St,Rt,zt.data):e.texImage2D(i.TEXTURE_2D,vt,qt,zt.width,zt.height,0,St,Rt,zt.data);b.generateMipmaps=!1}else Qt?(Ft&&e.texStorage2D(i.TEXTURE_2D,At,qt,ct.width,ct.height),j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,St,Rt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,qt,ct.width,ct.height,0,St,Rt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Qt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,qt,ne[0].width,ne[0].height,ct.depth);for(let vt=0,Mt=ne.length;vt<Mt;vt++)if(zt=ne[vt],b.format!==li)if(St!==null)if(Qt){if(j)if(b.layerUpdates.size>0){let Dt=gu(zt.width,zt.height,b.format,b.type);for(let Vt of b.layerUpdates){let te=zt.data.subarray(Vt*Dt/zt.data.BYTES_PER_ELEMENT,(Vt+1)*Dt/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Vt,zt.width,zt.height,1,St,te)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,zt.width,zt.height,ct.depth,St,zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,qt,zt.width,zt.height,ct.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?j&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,zt.width,zt.height,ct.depth,St,Rt,zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,qt,zt.width,zt.height,ct.depth,0,St,Rt,zt.data)}else{Qt&&Ft&&e.texStorage2D(i.TEXTURE_2D,At,qt,ne[0].width,ne[0].height);for(let vt=0,Mt=ne.length;vt<Mt;vt++)zt=ne[vt],b.format!==li?St!==null?Qt?j&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,zt.width,zt.height,St,zt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,qt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?j&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,zt.width,zt.height,St,Rt,zt.data):e.texImage2D(i.TEXTURE_2D,vt,qt,zt.width,zt.height,0,St,Rt,zt.data)}else if(b.isDataArrayTexture)if(Qt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,qt,ct.width,ct.height,ct.depth),j)if(b.layerUpdates.size>0){let vt=gu(ct.width,ct.height,b.format,b.type);for(let Mt of b.layerUpdates){let Dt=ct.data.subarray(Mt*vt/ct.data.BYTES_PER_ELEMENT,(Mt+1)*vt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,ct.width,ct.height,1,St,Rt,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,St,Rt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,ct.width,ct.height,ct.depth,0,St,Rt,ct.data);else if(b.isData3DTexture)Qt?(Ft&&e.texStorage3D(i.TEXTURE_3D,At,qt,ct.width,ct.height,ct.depth),j&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,St,Rt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,qt,ct.width,ct.height,ct.depth,0,St,Rt,ct.data);else if(b.isFramebufferTexture){if(Ft)if(Qt)e.texStorage2D(i.TEXTURE_2D,At,qt,ct.width,ct.height);else{let vt=ct.width,Mt=ct.height;for(let Dt=0;Dt<At;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,qt,vt,Mt,0,St,Rt,null),vt>>=1,Mt>>=1}}else if(ne.length>0){if(Qt&&Ft){let vt=wt(ne[0]);e.texStorage2D(i.TEXTURE_2D,At,qt,vt.width,vt.height)}for(let vt=0,Mt=ne.length;vt<Mt;vt++)zt=ne[vt],Qt?j&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,St,Rt,zt):e.texImage2D(i.TEXTURE_2D,vt,qt,St,Rt,zt);b.generateMipmaps=!1}else if(Qt){if(Ft){let vt=wt(ct);e.texStorage2D(i.TEXTURE_2D,At,qt,vt.width,vt.height)}j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Rt,ct)}else e.texImage2D(i.TEXTURE_2D,0,qt,St,Rt,ct);x(b)&&f(st),Tt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function z(E,b,tt){if(b.image.length!==6)return;let st=G(E,b),dt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+tt);let rt=n.get(dt);if(dt.version!==rt.__version||st===!0){e.activeTexture(i.TEXTURE0+tt);let Tt=De.getPrimaries(De.workingColorSpace),ut=b.colorSpace===Gi?null:De.getPrimaries(b.colorSpace),yt=b.colorSpace===Gi||Tt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Ct=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,St=[];for(let Mt=0;Mt<6;Mt++)!Ct&&!ct?St[Mt]=M(b.image[Mt],!0,s.maxCubemapSize):St[Mt]=ct?b.image[Mt].image:b.image[Mt],St[Mt]=Pt(b,St[Mt]);let Rt=St[0],qt=r.convert(b.format,b.colorSpace),zt=r.convert(b.type),ne=_(b.internalFormat,qt,zt,b.colorSpace),Qt=b.isVideoTexture!==!0,Ft=rt.__version===void 0||st===!0,j=dt.dataReady,At=F(b,Rt);w(i.TEXTURE_CUBE_MAP,b);let vt;if(Ct){Qt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ne,Rt.width,Rt.height);for(let Mt=0;Mt<6;Mt++){vt=St[Mt].mipmaps;for(let Dt=0;Dt<vt.length;Dt++){let Vt=vt[Dt];b.format!==li?qt!==null?Qt?j&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,0,0,Vt.width,Vt.height,qt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,ne,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,0,0,Vt.width,Vt.height,qt,zt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,ne,Vt.width,Vt.height,0,qt,zt,Vt.data)}}}else{if(vt=b.mipmaps,Qt&&Ft){vt.length>0&&At++;let Mt=wt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ne,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(ct){Qt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,St[Mt].width,St[Mt].height,qt,zt,St[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ne,St[Mt].width,St[Mt].height,0,qt,zt,St[Mt].data);for(let Dt=0;Dt<vt.length;Dt++){let te=vt[Dt].image[Mt].image;Qt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,0,0,te.width,te.height,qt,zt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,ne,te.width,te.height,0,qt,zt,te.data)}}else{Qt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,qt,zt,St[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ne,qt,zt,St[Mt]);for(let Dt=0;Dt<vt.length;Dt++){let Vt=vt[Dt];Qt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,0,0,qt,zt,Vt.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,ne,qt,zt,Vt.image[Mt])}}}x(b)&&f(i.TEXTURE_CUBE_MAP),rt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function V(E,b,tt,st,dt,rt){let Tt=r.convert(tt.format,tt.colorSpace),ut=r.convert(tt.type),yt=_(tt.internalFormat,Tt,ut,tt.colorSpace),Ct=n.get(b),ct=n.get(tt);if(ct.__renderTarget=b,!Ct.__hasExternalTextures){let St=Math.max(1,b.width>>rt),Rt=Math.max(1,b.height>>rt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,rt,yt,St,Rt,b.depth,0,Tt,ut,null):e.texImage2D(dt,rt,yt,St,Rt,0,Tt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),_t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,dt,ct.__webglTexture,0,ht(b)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,dt,ct.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(E,b,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let st=b.depthTexture,dt=st&&st.isDepthTexture?st.type:null,rt=v(b.stencilBuffer,dt),Tt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=ht(b);_t(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,rt,b.width,b.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,E)}else{let st=b.textures;for(let dt=0;dt<st.length;dt++){let rt=st[dt],Tt=r.convert(rt.format,rt.colorSpace),ut=r.convert(rt.type),yt=_(rt.internalFormat,Tt,ut,rt.colorSpace),Ct=ht(b);tt&&_t(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,yt,b.width,b.height):_t(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,yt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(b.depthTexture);st.__renderTarget=b,(!st.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let dt=st.__webglTexture,rt=ht(b);if(b.depthTexture.format===_r)_t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(b.depthTexture.format===Ar)_t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function it(E){let b=n.get(E),tt=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let st=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",dt)};st.addEventListener("dispose",dt),b.__depthDisposeCallback=dt}b.__boundDepthTexture=st}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");ot(b.__webglFramebuffer,E)}else if(tt){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),H(b.__webglDepthbuffer[st],E,!1);else{let dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),H(b.__webglDepthbuffer,E,!1);else{let st=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(E,b,tt){let st=n.get(E);b!==void 0&&V(st.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&it(E)}function K(E){let b=E.texture,tt=n.get(E),st=n.get(b);E.addEventListener("dispose",U);let dt=E.textures,rt=E.isWebGLCubeRenderTarget===!0,Tt=dt.length>1;if(Tt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,o.memory.textures++),rt){tt.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer[ut]=[];for(let yt=0;yt<b.mipmaps.length;yt++)tt.__webglFramebuffer[ut][yt]=i.createFramebuffer()}else tt.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)tt.__webglFramebuffer[ut]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ut=0,yt=dt.length;ut<yt;ut++){let Ct=n.get(dt[ut]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&_t(E)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ut=0;ut<dt.length;ut++){let yt=dt[ut];tt.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[ut]);let Ct=r.convert(yt.format,yt.colorSpace),ct=r.convert(yt.type),St=_(yt.internalFormat,Ct,ct,yt.colorSpace,E.isXRRenderTarget===!0),Rt=ht(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,St,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,tt.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),H(tt.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),w(i.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)V(tt.__webglFramebuffer[ut][yt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,yt);else V(tt.__webglFramebuffer[ut],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);x(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ut=0,yt=dt.length;ut<yt;ut++){let Ct=dt[ut],ct=n.get(Ct);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),w(i.TEXTURE_2D,Ct),V(tt.__webglFramebuffer,E,Ct,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),x(Ct)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ut=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,st.__webglTexture),w(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)V(tt.__webglFramebuffer[yt],E,b,i.COLOR_ATTACHMENT0,ut,yt);else V(tt.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,ut,0);x(b)&&f(ut),e.unbindTexture()}E.depthBuffer&&it(E)}function B(E){let b=E.textures;for(let tt=0,st=b.length;tt<st;tt++){let dt=b[tt];if(x(dt)){let rt=A(E),Tt=n.get(dt).__webglTexture;e.bindTexture(rt,Tt),f(rt),e.unbindTexture()}}}let Y=[],I=[];function ft(E){if(E.samples>0){if(_t(E)===!1){let b=E.textures,tt=E.width,st=E.height,dt=i.COLOR_BUFFER_BIT,rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(E),ut=b.length>1;if(ut)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let Ct=n.get(b[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,tt,st,0,0,tt,st,dt,i.NEAREST),c===!0&&(Y.length=0,I.length=0,Y.push(i.COLOR_ATTACHMENT0+yt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Y.push(rt),I.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let Ct=n.get(b[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ht(E){return Math.min(s.maxSamples,E.samples)}function _t(E){let b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function bt(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Pt(E,b){let tt=E.colorSpace,st=E.format,dt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||tt!==di&&tt!==Gi&&(De.getTransfer(tt)===Ze?(st!==li||dt!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),b}function wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=D,this.setTexture3D=J,this.setTextureCube=R,this.rebindTextures=et,this.setupRenderTarget=K,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=V,this.useMultisampledRTT=_t}function xg(i,t){function e(n,s=Gi){let r,o=De.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.BYTE;if(n===Au)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===$l)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Wi)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===li)return i.RGBA;if(n===Iu)return i.LUMINANCE;if(n===Lu)return i.LUMINANCE_ALPHA;if(n===_r)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===go)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===Du)return i.RG;if(n===th)return i.RG_INTEGER;if(n===eh)return i.RGBA_INTEGER;if(n===jo||n===Qo||n===ta||n===ea)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Xc||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Xc)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===Kc||n===$c||n===Jc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===cl||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===na)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uu||n===hl||n===ul||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cl=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},hn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),f=this._getHandJoint(l,M);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mg=`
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

}`,Pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ni,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:_g,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Il=class extends Ss{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,g=null,M=new Pl,x=e.getContextAttributes(),f=null,A=null,_=[],v=[],F=new Lt,P=null,U=new Ln;U.viewport=new Be;let k=new Ln;k.viewport=new Be;let m=[U,k],y=new Cl,T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(S){let z=_[S];return z===void 0&&(z=new no,_[S]=z),z.getTargetRaySpace()},this.getControllerGrip=function(S){let z=_[S];return z===void 0&&(z=new no,_[S]=z),z.getGripSpace()},this.getHand=function(S){let z=_[S];return z===void 0&&(z=new no,_[S]=z),z.getHandSpace()};function C(S){let z=v.indexOf(S.inputSource);if(z===-1)return;let V=_[z];V!==void 0&&(V.update(S.inputSource,S.frame,l||o),V.dispatchEvent({type:S.type,data:S.inputSource}))}function L(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",X);for(let S=0;S<_.length;S++){let z=v[S];z!==null&&(v[S]=null,_[S].disconnect(z))}T=null,N=null,M.reset(),t.setRenderTarget(f),d=null,u=null,p=null,s=null,A=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(S){r=S,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(S){a=S,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(S){l=S},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(S){if(s=S,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",L),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new gn(d.framebufferWidth,d.framebufferHeight,{format:li,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let z=null,V=null,H=null;x.depth&&(H=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=x.stencil?Ar:_r,V=x.stencil?Tr:Xi);let ot={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};p=new XRWebGLBinding(s,e),u=p.createProjectionLayer(ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new gn(u.textureWidth,u.textureHeight,{format:li,type:Pi,depthTexture:new Vs(u.textureWidth,u.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function X(S){for(let z=0;z<S.removed.length;z++){let V=S.removed[z],H=v.indexOf(V);H>=0&&(v[H]=null,_[H].disconnect(V))}for(let z=0;z<S.added.length;z++){let V=S.added[z],H=v.indexOf(V);if(H===-1){for(let it=0;it<_.length;it++)if(it>=v.length){v.push(V),H=it;break}else if(v[it]===null){v[it]=V,H=it;break}if(H===-1)break}let ot=_[H];ot&&ot.connect(V)}}let D=new Q,J=new Q;function R(S,z,V){D.setFromMatrixPosition(z.matrixWorld),J.setFromMatrixPosition(V.matrixWorld);let H=D.distanceTo(J),ot=z.projectionMatrix.elements,it=V.projectionMatrix.elements,et=ot[14]/(ot[10]-1),K=ot[14]/(ot[10]+1),B=(ot[9]+1)/ot[5],Y=(ot[9]-1)/ot[5],I=(ot[8]-1)/ot[0],ft=(it[8]+1)/it[0],ht=et*I,_t=et*ft,bt=H/(-I+ft),Pt=bt*-I;if(z.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(Pt),S.translateZ(bt),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),ot[10]===-1)S.projectionMatrix.copy(z.projectionMatrix),S.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let wt=et+bt,E=K+bt,b=ht-Pt,tt=_t+(H-Pt),st=B*K/E*wt,dt=Y*K/E*wt;S.projectionMatrix.makePerspective(b,tt,st,dt,wt,E),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}}function q(S,z){z===null?S.matrixWorld.copy(S.matrix):S.matrixWorld.multiplyMatrices(z.matrixWorld,S.matrix),S.matrixWorldInverse.copy(S.matrixWorld).invert()}this.updateCamera=function(S){if(s===null)return;let z=S.near,V=S.far;M.texture!==null&&(M.depthNear>0&&(z=M.depthNear),M.depthFar>0&&(V=M.depthFar)),y.near=k.near=U.near=z,y.far=k.far=U.far=V,(T!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,N=y.far),U.layers.mask=S.layers.mask|2,k.layers.mask=S.layers.mask|4,y.layers.mask=U.layers.mask|k.layers.mask;let H=S.parent,ot=y.cameras;q(y,H);for(let it=0;it<ot.length;it++)q(ot[it],H);ot.length===2?R(y,U,k):y.projectionMatrix.copy(U.projectionMatrix),W(S,y,H)};function W(S,z,V){V===null?S.matrix.copy(z.matrixWorld):(S.matrix.copy(V.matrixWorld),S.matrix.invert(),S.matrix.multiply(z.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(z.projectionMatrix),S.projectionMatrixInverse.copy(z.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=pl*2*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(S){c=S,u!==null&&(u.fixedFoveation=S),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=S)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let Z=null;function w(S,z){if(h=z.getViewerPose(l||o),g=z,h!==null){let V=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let H=!1;V.length!==y.cameras.length&&(y.cameras.length=0,H=!0);for(let it=0;it<V.length;it++){let et=V[it],K=null;if(d!==null)K=d.getViewport(et);else{let Y=p.getViewSubImage(u,et);K=Y.viewport,it===0&&(t.setRenderTargetTextures(A,Y.colorTexture,u.ignoreDepthValues?void 0:Y.depthStencilTexture),t.setRenderTarget(A))}let B=m[it];B===void 0&&(B=new Ln,B.layers.enable(it),B.viewport=new Be,m[it]=B),B.matrix.fromArray(et.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(et.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(K.x,K.y,K.width,K.height),it===0&&(y.matrix.copy(B.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),H===!0&&y.cameras.push(B)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){let it=p.getDepthInformation(V[0]);it&&it.isValid&&it.texture&&M.init(t,it,s.renderState)}}for(let V=0;V<_.length;V++){let H=v[V],ot=_[V];H!==null&&ot!==void 0&&ot.update(H,z,l||o)}Z&&Z(S,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let G=new Bu;G.setAnimationLoop(w),this.setAnimationLoop=function(S){Z=S},this.dispose=function(){}}},Fs=new ui,bg=new he;function wg(i,t){function e(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,ku(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,A,_,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(x,f):f.isMeshToonMaterial?(r(x,f),p(x,f)):f.isMeshPhongMaterial?(r(x,f),h(x,f)):f.isMeshStandardMaterial?(r(x,f),u(x,f),f.isMeshPhysicalMaterial&&d(x,f,v)):f.isMeshMatcapMaterial?(r(x,f),g(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),M(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?c(x,f,A,_):f.isSpriteMaterial?l(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,e(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Hn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,e(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Hn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,e(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,e(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let A=t.get(f),_=A.envMap,v=A.envMapRotation;_&&(x.envMap.value=_,Fs.copy(v),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),x.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(Fs)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,A,_){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*A,x.scale.value=_*.5,f.map&&(x.map.value=f.map,e(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function l(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function p(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function u(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function d(x,f,A){x.ior.value=f.ior,f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Hn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,f){f.matcap&&(x.matcap.value=f.matcap)}function M(x,f){let A=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,_){let v=_.program;n.uniformBlockBinding(A,v)}function l(A,_){let v=s[A.id];v===void 0&&(g(A),v=h(A),s[A.id]=v,A.addEventListener("dispose",x));let F=_.program;n.updateUBOMapping(A,F);let P=t.render.frame;r[A.id]!==P&&(u(A),r[A.id]=P)}function h(A){let _=p();A.__bindingPointIndex=_;let v=i.createBuffer(),F=A.__size,P=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,F,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function p(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let _=s[A.id],v=A.uniforms,F=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let P=0,U=v.length;P<U;P++){let k=Array.isArray(v[P])?v[P]:[v[P]];for(let m=0,y=k.length;m<y;m++){let T=k[m];if(d(T,P,m,F)===!0){let N=T.__offset,C=Array.isArray(T.value)?T.value:[T.value],L=0;for(let X=0;X<C.length;X++){let D=C[X],J=M(D);typeof D=="number"||typeof D=="boolean"?(T.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,N+L,T.__data)):D.isMatrix3?(T.__data[0]=D.elements[0],T.__data[1]=D.elements[1],T.__data[2]=D.elements[2],T.__data[3]=0,T.__data[4]=D.elements[3],T.__data[5]=D.elements[4],T.__data[6]=D.elements[5],T.__data[7]=0,T.__data[8]=D.elements[6],T.__data[9]=D.elements[7],T.__data[10]=D.elements[8],T.__data[11]=0):(D.toArray(T.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,_,v,F){let P=A.value,U=_+"_"+v;if(F[U]===void 0)return typeof P=="number"||typeof P=="boolean"?F[U]=P:F[U]=P.clone(),!0;{let k=F[U];if(typeof P=="number"||typeof P=="boolean"){if(k!==P)return F[U]=P,!0}else if(k.equals(P)===!1)return k.copy(P),!0}return!1}function g(A){let _=A.uniforms,v=0,F=16;for(let U=0,k=_.length;U<k;U++){let m=Array.isArray(_[U])?_[U]:[_[U]];for(let y=0,T=m.length;y<T;y++){let N=m[y],C=Array.isArray(N.value)?N.value:[N.value];for(let L=0,X=C.length;L<X;L++){let D=C[L],J=M(D),R=v%F,q=R%J.boundary,W=R+q;v+=q,W!==0&&F-W<J.storage&&(v+=F-W),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=J.storage}}}let P=v%F;return P>0&&(v+=F-P),A.__size=v,A.__cache={},this}function M(A){let _={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(_.boundary=4,_.storage=4):A.isVector2?(_.boundary=8,_.storage=8):A.isVector3||A.isColor?(_.boundary=16,_.storage=12):A.isVector4?(_.boundary=16,_.storage=16):A.isMatrix3?(_.boundary=48,_.storage=48):A.isMatrix4?(_.boundary=64,_.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),_}function x(A){let _=A.target;_.removeEventListener("dispose",x);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ga=class{constructor(t={}){let{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),M=new Int32Array(4),x=null,f=null,A=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=qi,this.toneMappingExposure=1;let v=this,F=!1,P=0,U=0,k=null,m=-1,y=null,T=new Be,N=new Be,C=null,L=new ce(0),X=0,D=e.width,J=e.height,R=1,q=null,W=null,Z=new Be(0,0,D,J),w=new Be(0,0,D,J),G=!1,S=new pa,z=!1,V=!1,H=new he,ot=new he,it=new Q,et=new Be,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function Y(){return k===null?R:1}let I=n;function ft(O,lt){return e.getContext(O,lt)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),I===null){let lt="webgl2";if(I=ft(lt,O),I===null)throw ft(lt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let ht,_t,bt,Pt,wt,E,b,tt,st,dt,rt,Tt,ut,yt,Ct,ct,St,Rt,qt,zt,ne,Qt,Ft,j;function At(){ht=new Bm(I),ht.init(),Qt=new xg(I,ht),_t=new Um(I,ht,t,Qt),bt=new mg(I,ht),_t.reverseDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),Pt=new Gm(I),wt=new ng,E=new vg(I,ht,bt,wt,_t,Qt,Pt),b=new Fm(v),tt=new km(v),st=new $d(I),Ft=new Lm(I,st),dt=new Hm(I,st,Pt,Ft),rt=new qm(I,dt,st,Pt),qt=new Wm(I,_t,E),ct=new Nm(wt),Tt=new eg(v,b,tt,ht,_t,Ft,ct),ut=new wg(v,wt),yt=new sg,Ct=new hg(ht),Rt=new Im(v,b,tt,bt,rt,d,c),St=new dg(v,rt,_t),j=new Sg(I,Pt,_t,bt),zt=new Dm(I,ht,Pt),ne=new Vm(I,ht,Pt),Pt.programs=Tt.programs,v.capabilities=_t,v.extensions=ht,v.properties=wt,v.renderLists=yt,v.shadowMap=St,v.state=bt,v.info=Pt}At();let vt=new Il(v,I);this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let O=ht.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=ht.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(O){O!==void 0&&(R=O,this.setSize(D,J,!1))},this.getSize=function(O){return O.set(D,J)},this.setSize=function(O,lt,xt=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=O,J=lt,e.width=Math.floor(O*R),e.height=Math.floor(lt*R),xt===!0&&(e.style.width=O+"px",e.style.height=lt+"px"),this.setViewport(0,0,O,lt)},this.getDrawingBufferSize=function(O){return O.set(D*R,J*R).floor()},this.setDrawingBufferSize=function(O,lt,xt){D=O,J=lt,R=xt,e.width=Math.floor(O*xt),e.height=Math.floor(lt*xt),this.setViewport(0,0,O,lt)},this.getCurrentViewport=function(O){return O.copy(T)},this.getViewport=function(O){return O.copy(Z)},this.setViewport=function(O,lt,xt,mt){O.isVector4?Z.set(O.x,O.y,O.z,O.w):Z.set(O,lt,xt,mt),bt.viewport(T.copy(Z).multiplyScalar(R).round())},this.getScissor=function(O){return O.copy(w)},this.setScissor=function(O,lt,xt,mt){O.isVector4?w.set(O.x,O.y,O.z,O.w):w.set(O,lt,xt,mt),bt.scissor(N.copy(w).multiplyScalar(R).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(O){bt.setScissorTest(G=O)},this.setOpaqueSort=function(O){q=O},this.setTransparentSort=function(O){W=O},this.getClearColor=function(O){return O.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(O=!0,lt=!0,xt=!0){let mt=0;if(O){let at=!1;if(k!==null){let It=k.texture.format;at=It===eh||It===th||It===Ql}if(at){let It=k.texture.type,Bt=It===Pi||It===Xi||It===oo||It===Tr||It===Jl||It===jl,Kt=Rt.getClearColor(),$t=Rt.getClearAlpha(),ie=Kt.r,le=Kt.g,Zt=Kt.b;Bt?(g[0]=ie,g[1]=le,g[2]=Zt,g[3]=$t,I.clearBufferuiv(I.COLOR,0,g)):(M[0]=ie,M[1]=le,M[2]=Zt,M[3]=$t,I.clearBufferiv(I.COLOR,0,M))}else mt|=I.COLOR_BUFFER_BIT}lt&&(mt|=I.DEPTH_BUFFER_BIT),xt&&(mt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),yt.dispose(),Ct.dispose(),wt.dispose(),b.dispose(),tt.dispose(),rt.dispose(),Ft.dispose(),j.dispose(),Tt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",ji),vt.removeEventListener("sessionend",Yn),Tn.stop()};function Mt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let O=Pt.autoReset,lt=St.enabled,xt=St.autoUpdate,mt=St.needsUpdate,at=St.type;At(),Pt.autoReset=O,St.enabled=lt,St.autoUpdate=xt,St.needsUpdate=mt,St.type=at}function Vt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function te(O){let lt=O.target;lt.removeEventListener("dispose",te),ae(lt)}function ae(O){Le(O),wt.remove(O)}function Le(O){let lt=wt.get(O).programs;lt!==void 0&&(lt.forEach(function(xt){Tt.releaseProgram(xt)}),O.isShaderMaterial&&Tt.releaseShaderCache(O))}this.renderBufferDirect=function(O,lt,xt,mt,at,It){lt===null&&(lt=K);let Bt=at.isMesh&&at.matrixWorld.determinant()<0,Kt=_i(O,lt,xt,mt,at);bt.setMaterial(mt,Bt);let $t=xt.index,ie=1;if(mt.wireframe===!0){if($t=dt.getWireframeAttribute(xt),$t===void 0)return;ie=2}let le=xt.drawRange,Zt=xt.attributes.position,de=le.start*ie,Pe=(le.start+le.count)*ie;It!==null&&(de=Math.max(de,It.start*ie),Pe=Math.min(Pe,(It.start+It.count)*ie)),$t!==null?(de=Math.max(de,0),Pe=Math.min(Pe,$t.count)):Zt!=null&&(de=Math.max(de,0),Pe=Math.min(Pe,Zt.count));let Ve=Pe-de;if(Ve<0||Ve===1/0)return;Ft.setup(at,mt,Kt,xt,$t);let _n,pe=zt;if($t!==null&&(_n=st.get($t),pe=ne,pe.setIndex(_n)),at.isMesh)mt.wireframe===!0?(bt.setLineWidth(mt.wireframeLinewidth*Y()),pe.setMode(I.LINES)):pe.setMode(I.TRIANGLES);else if(at.isLine){let Jt=mt.linewidth;Jt===void 0&&(Jt=1),bt.setLineWidth(Jt*Y()),at.isLineSegments?pe.setMode(I.LINES):at.isLineLoop?pe.setMode(I.LINE_LOOP):pe.setMode(I.LINE_STRIP)}else at.isPoints?pe.setMode(I.POINTS):at.isSprite&&pe.setMode(I.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)pe.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))pe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Jt=at._multiDrawStarts,nt=at._multiDrawCounts,pt=at._multiDrawCount,Et=$t?st.get($t).bytesPerElement:1,Ut=wt.get(mt).currentProgram.getUniforms();for(let Ot=0;Ot<pt;Ot++)Ut.setValue(I,"_gl_DrawID",Ot),pe.render(Jt[Ot]/Et,nt[Ot])}else if(at.isInstancedMesh)pe.renderInstances(de,Ve,at.count);else if(xt.isInstancedBufferGeometry){let Jt=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,nt=Math.min(xt.instanceCount,Jt);pe.renderInstances(de,Ve,nt)}else pe.render(de,Ve)};function xe(O,lt,xt){O.transparent===!0&&O.side===Dn&&O.forceSinglePass===!1?(O.side=Hn,O.needsUpdate=!0,re(O,lt,xt),O.side=bs,O.needsUpdate=!0,re(O,lt,xt),O.side=Dn):re(O,lt,xt)}this.compile=function(O,lt,xt=null){xt===null&&(xt=O),f=Ct.get(xt),f.init(lt),_.push(f),xt.traverseVisible(function(at){at.isLight&&at.layers.test(lt.layers)&&(f.pushLight(at),at.castShadow&&f.pushShadow(at))}),O!==xt&&O.traverseVisible(function(at){at.isLight&&at.layers.test(lt.layers)&&(f.pushLight(at),at.castShadow&&f.pushShadow(at))}),f.setupLights();let mt=new Set;return O.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let It=at.material;if(It)if(Array.isArray(It))for(let Bt=0;Bt<It.length;Bt++){let Kt=It[Bt];xe(Kt,xt,at),mt.add(Kt)}else xe(It,xt,at),mt.add(It)}),_.pop(),f=null,mt},this.compileAsync=function(O,lt,xt=null){let mt=this.compile(O,lt,xt);return new Promise(at=>{function It(){if(mt.forEach(function(Bt){wt.get(Bt).currentProgram.isReady()&&mt.delete(Bt)}),mt.size===0){at(O);return}setTimeout(It,10)}ht.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Me=null;function Pn(O){Me&&Me(O)}function ji(){Tn.stop()}function Yn(){Tn.start()}let Tn=new Bu;Tn.setAnimationLoop(Pn),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(O){Me=O,vt.setAnimationLoop(O),O===null?Tn.stop():Tn.start()},vt.addEventListener("sessionstart",ji),vt.addEventListener("sessionend",Yn),this.render=function(O,lt){if(lt!==void 0&&lt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),lt.parent===null&&lt.matrixWorldAutoUpdate===!0&&lt.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(lt),lt=vt.getCamera()),O.isScene===!0&&O.onBeforeRender(v,O,lt,k),f=Ct.get(O,_.length),f.init(lt),_.push(f),ot.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),S.setFromProjectionMatrix(ot),V=this.localClippingEnabled,z=ct.init(this.clippingPlanes,V),x=yt.get(O,A.length),x.init(),A.push(x),vt.enabled===!0&&vt.isPresenting===!0){let It=v.xr.getDepthSensingMesh();It!==null&&Oi(It,lt,-1/0,v.sortObjects)}Oi(O,lt,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(q,W),B=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,B&&Rt.addToRenderList(x,O),this.info.render.frame++,z===!0&&ct.beginShadows();let xt=f.state.shadowsArray;St.render(xt,O,lt),z===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let mt=x.opaque,at=x.transmissive;if(f.setupLights(),lt.isArrayCamera){let It=lt.cameras;if(at.length>0)for(let Bt=0,Kt=It.length;Bt<Kt;Bt++){let $t=It[Bt];Zn(mt,at,O,$t)}B&&Rt.render(O);for(let Bt=0,Kt=It.length;Bt<Kt;Bt++){let $t=It[Bt];Ye(x,O,$t,$t.viewport)}}else at.length>0&&Zn(mt,at,O,lt),B&&Rt.render(O),Ye(x,O,lt);k!==null&&(E.updateMultisampleRenderTarget(k),E.updateRenderTargetMipmap(k)),O.isScene===!0&&O.onAfterRender(v,O,lt),Ft.resetDefaultState(),m=-1,y=null,_.pop(),_.length>0?(f=_[_.length-1],z===!0&&ct.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?x=A[A.length-1]:x=null};function Oi(O,lt,xt,mt){if(O.visible===!1)return;if(O.layers.test(lt.layers)){if(O.isGroup)xt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(lt);else if(O.isLight)f.pushLight(O),O.castShadow&&f.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||S.intersectsSprite(O)){mt&&et.setFromMatrixPosition(O.matrixWorld).applyMatrix4(ot);let Bt=rt.update(O),Kt=O.material;Kt.visible&&x.push(O,Bt,Kt,xt,et.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||S.intersectsObject(O))){let Bt=rt.update(O),Kt=O.material;if(mt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),et.copy(O.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),et.copy(Bt.boundingSphere.center)),et.applyMatrix4(O.matrixWorld).applyMatrix4(ot)),Array.isArray(Kt)){let $t=Bt.groups;for(let ie=0,le=$t.length;ie<le;ie++){let Zt=$t[ie],de=Kt[Zt.materialIndex];de&&de.visible&&x.push(O,Bt,de,xt,et.z,Zt)}}else Kt.visible&&x.push(O,Bt,Kt,xt,et.z,null)}}let It=O.children;for(let Bt=0,Kt=It.length;Bt<Kt;Bt++)Oi(It[Bt],lt,xt,mt)}function Ye(O,lt,xt,mt){let at=O.opaque,It=O.transmissive,Bt=O.transparent;f.setupLightsView(xt),z===!0&&ct.setGlobalState(v.clippingPlanes,xt),mt&&bt.viewport(T.copy(mt)),at.length>0&&jn(at,lt,xt),It.length>0&&jn(It,lt,xt),Bt.length>0&&jn(Bt,lt,xt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Zn(O,lt,xt,mt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[mt.id]===void 0&&(f.state.transmissionRenderTarget[mt.id]=new gn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Ui:Pi,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));let It=f.state.transmissionRenderTarget[mt.id],Bt=mt.viewport||T;It.setSize(Bt.z,Bt.w);let Kt=v.getRenderTarget();v.setRenderTarget(It),v.getClearColor(L),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),B&&Rt.render(xt);let $t=v.toneMapping;v.toneMapping=qi;let ie=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),f.setupLightsView(mt),z===!0&&ct.setGlobalState(v.clippingPlanes,mt),jn(O,xt,mt),E.updateMultisampleRenderTarget(It),E.updateRenderTargetMipmap(It),ht.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Zt=0,de=lt.length;Zt<de;Zt++){let Pe=lt[Zt],Ve=Pe.object,_n=Pe.geometry,pe=Pe.material,Jt=Pe.group;if(pe.side===Dn&&Ve.layers.test(mt.layers)){let nt=pe.side;pe.side=Hn,pe.needsUpdate=!0,ki(Ve,xt,mt,_n,pe,Jt),pe.side=nt,pe.needsUpdate=!0,le=!0}}le===!0&&(E.updateMultisampleRenderTarget(It),E.updateRenderTargetMipmap(It))}v.setRenderTarget(Kt),v.setClearColor(L,X),ie!==void 0&&(mt.viewport=ie),v.toneMapping=$t}function jn(O,lt,xt){let mt=lt.isScene===!0?lt.overrideMaterial:null;for(let at=0,It=O.length;at<It;at++){let Bt=O[at],Kt=Bt.object,$t=Bt.geometry,ie=mt===null?Bt.material:mt,le=Bt.group;Kt.layers.test(xt.layers)&&ki(Kt,lt,xt,$t,ie,le)}}function ki(O,lt,xt,mt,at,It){O.onBeforeRender(v,lt,xt,mt,at,It),O.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),at.onBeforeRender(v,lt,xt,mt,O,It),at.transparent===!0&&at.side===Dn&&at.forceSinglePass===!1?(at.side=Hn,at.needsUpdate=!0,v.renderBufferDirect(xt,lt,mt,at,O,It),at.side=bs,at.needsUpdate=!0,v.renderBufferDirect(xt,lt,mt,at,O,It),at.side=Dn):v.renderBufferDirect(xt,lt,mt,at,O,It),O.onAfterRender(v,lt,xt,mt,at,It)}function re(O,lt,xt){lt.isScene!==!0&&(lt=K);let mt=wt.get(O),at=f.state.lights,It=f.state.shadowsArray,Bt=at.state.version,Kt=Tt.getParameters(O,at.state,It,lt,xt),$t=Tt.getProgramCacheKey(Kt),ie=mt.programs;mt.environment=O.isMeshStandardMaterial?lt.environment:null,mt.fog=lt.fog,mt.envMap=(O.isMeshStandardMaterial?tt:b).get(O.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&O.envMap===null?lt.environmentRotation:O.envMapRotation,ie===void 0&&(O.addEventListener("dispose",te),ie=new Map,mt.programs=ie);let le=ie.get($t);if(le!==void 0){if(mt.currentProgram===le&&mt.lightsStateVersion===Bt)return ue(O,Kt),le}else Kt.uniforms=Tt.getUniforms(O),O.onBeforeCompile(Kt,v),le=Tt.acquireProgram(Kt,$t),ie.set($t,le),mt.uniforms=Kt.uniforms;let Zt=mt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Zt.clippingPlanes=ct.uniform),ue(O,Kt),mt.needsLights=Hi(O),mt.lightsStateVersion=Bt,mt.needsLights&&(Zt.ambientLightColor.value=at.state.ambient,Zt.lightProbe.value=at.state.probe,Zt.directionalLights.value=at.state.directional,Zt.directionalLightShadows.value=at.state.directionalShadow,Zt.spotLights.value=at.state.spot,Zt.spotLightShadows.value=at.state.spotShadow,Zt.rectAreaLights.value=at.state.rectArea,Zt.ltc_1.value=at.state.rectAreaLTC1,Zt.ltc_2.value=at.state.rectAreaLTC2,Zt.pointLights.value=at.state.point,Zt.pointLightShadows.value=at.state.pointShadow,Zt.hemisphereLights.value=at.state.hemi,Zt.directionalShadowMap.value=at.state.directionalShadowMap,Zt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Zt.spotShadowMap.value=at.state.spotShadowMap,Zt.spotLightMatrix.value=at.state.spotLightMatrix,Zt.spotLightMap.value=at.state.spotLightMap,Zt.pointShadowMap.value=at.state.pointShadowMap,Zt.pointShadowMatrix.value=at.state.pointShadowMatrix),mt.currentProgram=le,mt.uniformsList=null,le}function nn(O){if(O.uniformsList===null){let lt=O.currentProgram.getUniforms();O.uniformsList=br.seqWithValue(lt.seq,O.uniforms)}return O.uniformsList}function ue(O,lt){let xt=wt.get(O);xt.outputColorSpace=lt.outputColorSpace,xt.batching=lt.batching,xt.batchingColor=lt.batchingColor,xt.instancing=lt.instancing,xt.instancingColor=lt.instancingColor,xt.instancingMorph=lt.instancingMorph,xt.skinning=lt.skinning,xt.morphTargets=lt.morphTargets,xt.morphNormals=lt.morphNormals,xt.morphColors=lt.morphColors,xt.morphTargetsCount=lt.morphTargetsCount,xt.numClippingPlanes=lt.numClippingPlanes,xt.numIntersection=lt.numClipIntersection,xt.vertexAlphas=lt.vertexAlphas,xt.vertexTangents=lt.vertexTangents,xt.toneMapping=lt.toneMapping}function _i(O,lt,xt,mt,at){lt.isScene!==!0&&(lt=K),E.resetTextureUnits();let It=lt.fog,Bt=mt.isMeshStandardMaterial?lt.environment:null,Kt=k===null?v.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:di,$t=(mt.isMeshStandardMaterial?tt:b).get(mt.envMap||Bt),ie=mt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,le=!!xt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),Zt=!!xt.morphAttributes.position,de=!!xt.morphAttributes.normal,Pe=!!xt.morphAttributes.color,Ve=qi;mt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ve=v.toneMapping);let _n=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,pe=_n!==void 0?_n.length:0,Jt=wt.get(mt),nt=f.state.lights;if(z===!0&&(V===!0||O!==y)){let se=O===y&&mt.id===m;ct.setState(mt,O,se)}let pt=!1;mt.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==nt.state.version||Jt.outputColorSpace!==Kt||at.isBatchedMesh&&Jt.batching===!1||!at.isBatchedMesh&&Jt.batching===!0||at.isBatchedMesh&&Jt.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&Jt.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&Jt.instancing===!1||!at.isInstancedMesh&&Jt.instancing===!0||at.isSkinnedMesh&&Jt.skinning===!1||!at.isSkinnedMesh&&Jt.skinning===!0||at.isInstancedMesh&&Jt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Jt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Jt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Jt.instancingMorph===!1&&at.morphTexture!==null||Jt.envMap!==$t||mt.fog===!0&&Jt.fog!==It||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==ct.numPlanes||Jt.numIntersection!==ct.numIntersection)||Jt.vertexAlphas!==ie||Jt.vertexTangents!==le||Jt.morphTargets!==Zt||Jt.morphNormals!==de||Jt.morphColors!==Pe||Jt.toneMapping!==Ve||Jt.morphTargetsCount!==pe)&&(pt=!0):(pt=!0,Jt.__version=mt.version);let Et=Jt.currentProgram;pt===!0&&(Et=re(mt,lt,at));let Ut=!1,Ot=!1,Yt=!1,Ht=Et.getUniforms(),ee=Jt.uniforms;if(bt.useProgram(Et.program)&&(Ut=!0,Ot=!0,Yt=!0),mt.id!==m&&(m=mt.id,Ot=!0),Ut||y!==O){bt.buffers.depth.getReversed()?(H.copy(O.projectionMatrix),Ad(H),Rd(H),Ht.setValue(I,"projectionMatrix",H)):Ht.setValue(I,"projectionMatrix",O.projectionMatrix),Ht.setValue(I,"viewMatrix",O.matrixWorldInverse);let Ee=Ht.map.cameraPosition;Ee!==void 0&&Ee.setValue(I,it.setFromMatrixPosition(O.matrixWorld)),_t.logarithmicDepthBuffer&&Ht.setValue(I,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&Ht.setValue(I,"isOrthographic",O.isOrthographicCamera===!0),y!==O&&(y=O,Ot=!0,Yt=!0)}if(at.isSkinnedMesh){Ht.setOptional(I,at,"bindMatrix"),Ht.setOptional(I,at,"bindMatrixInverse");let se=at.skeleton;se&&(se.boneTexture===null&&se.computeBoneTexture(),Ht.setValue(I,"boneTexture",se.boneTexture,E))}at.isBatchedMesh&&(Ht.setOptional(I,at,"batchingTexture"),Ht.setValue(I,"batchingTexture",at._matricesTexture,E),Ht.setOptional(I,at,"batchingIdTexture"),Ht.setValue(I,"batchingIdTexture",at._indirectTexture,E),Ht.setOptional(I,at,"batchingColorTexture"),at._colorsTexture!==null&&Ht.setValue(I,"batchingColorTexture",at._colorsTexture,E));let ye=xt.morphAttributes;if((ye.position!==void 0||ye.normal!==void 0||ye.color!==void 0)&&qt.update(at,xt,Et),(Ot||Jt.receiveShadow!==at.receiveShadow)&&(Jt.receiveShadow=at.receiveShadow,Ht.setValue(I,"receiveShadow",at.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(ee.envMap.value=$t,ee.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&lt.environment!==null&&(ee.envMapIntensity.value=lt.environmentIntensity),Ot&&(Ht.setValue(I,"toneMappingExposure",v.toneMappingExposure),Jt.needsLights&&Bi(ee,Yt),It&&mt.fog===!0&&ut.refreshFogUniforms(ee,It),ut.refreshMaterialUniforms(ee,mt,R,J,f.state.transmissionRenderTarget[O.id]),br.upload(I,nn(Jt),ee,E)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(br.upload(I,nn(Jt),ee,E),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&Ht.setValue(I,"center",at.center),Ht.setValue(I,"modelViewMatrix",at.modelViewMatrix),Ht.setValue(I,"normalMatrix",at.normalMatrix),Ht.setValue(I,"modelMatrix",at.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){let se=mt.uniformsGroups;for(let Ee=0,fe=se.length;Ee<fe;Ee++){let me=se[Ee];j.update(me,Et),j.bind(me,Et)}}return Et}function Bi(O,lt){O.ambientLightColor.needsUpdate=lt,O.lightProbe.needsUpdate=lt,O.directionalLights.needsUpdate=lt,O.directionalLightShadows.needsUpdate=lt,O.pointLights.needsUpdate=lt,O.pointLightShadows.needsUpdate=lt,O.spotLights.needsUpdate=lt,O.spotLightShadows.needsUpdate=lt,O.rectAreaLights.needsUpdate=lt,O.hemisphereLights.needsUpdate=lt}function Hi(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(O,lt,xt){wt.get(O.texture).__webglTexture=lt,wt.get(O.depthTexture).__webglTexture=xt;let mt=wt.get(O);mt.__hasExternalTextures=!0,mt.__autoAllocateDepthBuffer=xt===void 0,mt.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),mt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,lt){let xt=wt.get(O);xt.__webglFramebuffer=lt,xt.__useDefaultFramebuffer=lt===void 0},this.setRenderTarget=function(O,lt=0,xt=0){k=O,P=lt,U=xt;let mt=!0,at=null,It=!1,Bt=!1;if(O){let $t=wt.get(O);if($t.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),mt=!1;else if($t.__webglFramebuffer===void 0)E.setupRenderTarget(O);else if($t.__hasExternalTextures)E.rebindTextures(O,wt.get(O.texture).__webglTexture,wt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Zt=O.depthTexture;if($t.__boundDepthTexture!==Zt){if(Zt!==null&&wt.has(Zt)&&(O.width!==Zt.image.width||O.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(O)}}let ie=O.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Bt=!0);let le=wt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(le[lt])?at=le[lt][xt]:at=le[lt],It=!0):O.samples>0&&E.useMultisampledRTT(O)===!1?at=wt.get(O).__webglMultisampledFramebuffer:Array.isArray(le)?at=le[xt]:at=le,T.copy(O.viewport),N.copy(O.scissor),C=O.scissorTest}else T.copy(Z).multiplyScalar(R).floor(),N.copy(w).multiplyScalar(R).floor(),C=G;if(bt.bindFramebuffer(I.FRAMEBUFFER,at)&&mt&&bt.drawBuffers(O,at),bt.viewport(T),bt.scissor(N),bt.setScissorTest(C),It){let $t=wt.get(O.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+lt,$t.__webglTexture,xt)}else if(Bt){let $t=wt.get(O.texture),ie=lt||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,$t.__webglTexture,xt||0,ie)}m=-1},this.readRenderTargetPixels=function(O,lt,xt,mt,at,It,Bt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=wt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Bt!==void 0&&(Kt=Kt[Bt]),Kt){bt.bindFramebuffer(I.FRAMEBUFFER,Kt);try{let $t=O.texture,ie=$t.format,le=$t.type;if(!_t.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}lt>=0&&lt<=O.width-mt&&xt>=0&&xt<=O.height-at&&I.readPixels(lt,xt,mt,at,Qt.convert(ie),Qt.convert(le),It)}finally{let $t=k!==null?wt.get(k).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(O,lt,xt,mt,at,It,Bt){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=wt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Bt!==void 0&&(Kt=Kt[Bt]),Kt){let $t=O.texture,ie=$t.format,le=$t.type;if(!_t.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(lt>=0&&lt<=O.width-mt&&xt>=0&&xt<=O.height-at){bt.bindFramebuffer(I.FRAMEBUFFER,Kt);let Zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.bufferData(I.PIXEL_PACK_BUFFER,It.byteLength,I.STREAM_READ),I.readPixels(lt,xt,mt,at,Qt.convert(ie),Qt.convert(le),0);let de=k!==null?wt.get(k).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,de);let Pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Td(I,Pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,It),I.deleteBuffer(Zt),I.deleteSync(Pe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,lt=null,xt=0){O.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),lt=arguments[0]||null,O=arguments[1]);let mt=Math.pow(2,-xt),at=Math.floor(O.image.width*mt),It=Math.floor(O.image.height*mt),Bt=lt!==null?lt.x:0,Kt=lt!==null?lt.y:0;E.setTexture2D(O,0),I.copyTexSubImage2D(I.TEXTURE_2D,xt,0,0,Bt,Kt,at,It),bt.unbindTexture()},this.copyTextureToTexture=function(O,lt,xt=null,mt=null,at=0){O.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),mt=arguments[0]||null,O=arguments[1],lt=arguments[2],at=arguments[3]||0,xt=null);let It,Bt,Kt,$t,ie,le,Zt,de,Pe,Ve=O.isCompressedTexture?O.mipmaps[at]:O.image;xt!==null?(It=xt.max.x-xt.min.x,Bt=xt.max.y-xt.min.y,Kt=xt.isBox3?xt.max.z-xt.min.z:1,$t=xt.min.x,ie=xt.min.y,le=xt.isBox3?xt.min.z:0):(It=Ve.width,Bt=Ve.height,Kt=Ve.depth||1,$t=0,ie=0,le=0),mt!==null?(Zt=mt.x,de=mt.y,Pe=mt.z):(Zt=0,de=0,Pe=0);let _n=Qt.convert(lt.format),pe=Qt.convert(lt.type),Jt;lt.isData3DTexture?(E.setTexture3D(lt,0),Jt=I.TEXTURE_3D):lt.isDataArrayTexture||lt.isCompressedArrayTexture?(E.setTexture2DArray(lt,0),Jt=I.TEXTURE_2D_ARRAY):(E.setTexture2D(lt,0),Jt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,lt.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,lt.unpackAlignment);let nt=I.getParameter(I.UNPACK_ROW_LENGTH),pt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Et=I.getParameter(I.UNPACK_SKIP_PIXELS),Ut=I.getParameter(I.UNPACK_SKIP_ROWS),Ot=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$t),I.pixelStorei(I.UNPACK_SKIP_ROWS,ie),I.pixelStorei(I.UNPACK_SKIP_IMAGES,le);let Yt=O.isDataArrayTexture||O.isData3DTexture,Ht=lt.isDataArrayTexture||lt.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){let ee=wt.get(O),ye=wt.get(lt),se=wt.get(ee.__renderTarget),Ee=wt.get(ye.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,se.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let fe=0;fe<Kt;fe++)Yt&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(O).__webglTexture,at,le+fe),O.isDepthTexture?(Ht&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(lt).__webglTexture,at,Pe+fe),I.blitFramebuffer($t,ie,It,Bt,Zt,de,It,Bt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Ht?I.copyTexSubImage3D(Jt,at,Zt,de,Pe+fe,$t,ie,It,Bt):I.copyTexSubImage2D(Jt,at,Zt,de,Pe+fe,$t,ie,It,Bt);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ht?O.isDataTexture||O.isData3DTexture?I.texSubImage3D(Jt,at,Zt,de,Pe,It,Bt,Kt,_n,pe,Ve.data):lt.isCompressedArrayTexture?I.compressedTexSubImage3D(Jt,at,Zt,de,Pe,It,Bt,Kt,_n,Ve.data):I.texSubImage3D(Jt,at,Zt,de,Pe,It,Bt,Kt,_n,pe,Ve):O.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,at,Zt,de,It,Bt,_n,pe,Ve.data):O.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,at,Zt,de,Ve.width,Ve.height,_n,Ve.data):I.texSubImage2D(I.TEXTURE_2D,at,Zt,de,It,Bt,_n,pe,Ve);I.pixelStorei(I.UNPACK_ROW_LENGTH,nt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Et),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ot),at===0&&lt.generateMipmaps&&I.generateMipmap(Jt),bt.unbindTexture()},this.copyTextureToTexture3D=function(O,lt,xt=null,mt=null,at=0){return O.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),xt=arguments[0]||null,mt=arguments[1]||null,O=arguments[2],lt=arguments[3],at=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,lt,xt,mt,at)},this.initRenderTarget=function(O){wt.get(O).__webglFramebuffer===void 0&&E.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?E.setTextureCube(O,0):O.isData3DTexture?E.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?E.setTexture2DArray(O,0):E.setTexture2D(O,0),bt.unbindTexture()},this.resetState=function(){P=0,U=0,k=null,bt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Zi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gs=class extends ni{constructor(t=null,e=1,n=1,s,r,o,a,c,l=hi,h=hi,p,u){super(null,o,a,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class extends Un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new he,vu=new he,Yo=[],xu=new ls,Eg=new he,jr=new Ge,Qr=new Hs,hs=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),xu.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Qr.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),vu.multiplyMatrices(n,gr),jr.matrixWorld=vu,jr.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){let c=Yo[o];c.instanceId=r,c.object=this,e.push(c)}Yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,go,Wi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ws=class extends ni{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Lt:new Q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new Q,s=[],r=[],o=[],a=new Q,c=new he;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new Q)}r[0]=new Q,o[0]=new Q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(In(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(In(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},co=class extends wi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*p+this.aX,l=u*p+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends co{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+p)+(c-a)/p;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Zo=new Q,Ac=new ih,Rc=new ih,Cc=new ih,lo=class extends wi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),l=Zo);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(p),d),M=Math.pow(p.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);M<1e-4&&(M=1),g<1e-4&&(g=M),x<1e-4&&(x=M),Ac.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,g,M,x),Rc.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,g,M,x),Cc.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,g,M,x)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),Rc.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),Cc.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(Ac.calc(c),Rc.calc(c),Cc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Tg(i,t){let e=1-i;return e*e*t}function Ag(i,t){return 2*(1-i)*i*t}function Rg(i,t){return i*i*t}function io(i,t,e,n){return Tg(i,t)+Ag(i,e)+Rg(i,n)}function Cg(i,t){let e=1-i;return e*e*e*t}function Pg(i,t){let e=1-i;return 3*e*e*i*t}function Ig(i,t){return 3*(1-i)*i*i*t}function Lg(i,t){return i*i*i*t}function so(i,t,e,n,s){return Cg(i,t)+Pg(i,e)+Ig(i,n)+Lg(i,s)}var va=class extends wi{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends wi{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y),so(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends wi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends wi{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends wi{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends wi{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y),io(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(yu(a,c.x,l.x,h.x,p.x),yu(a,c.y,l.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:lo,CubicBezierCurve:va,CubicBezierCurve3:Dl,EllipseCurve:co,LineCurve:xa,LineCurve3:Ul,QuadraticBezierCurve:ya,QuadraticBezierCurve3:_a,SplineCurve:Ma}),Nl=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ba[s.type]().fromJSON(s))}return this}},wa=class extends Nl{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xa(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ya(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new va(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new co(t,e,n,s,r,o,a,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Pr=class i extends bn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Q,h=new Lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let d=n+p/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},us=class i extends bn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],g=0,M=[],x=n/2,f=0;A(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(d,2));function A(){let v=new Q,F=new Q,P=0,U=(e-t)/n;for(let k=0;k<=r;k++){let m=[],y=k/r,T=y*(e-t)+t;for(let N=0;N<=s;N++){let C=N/s,L=C*c+a,X=Math.sin(L),D=Math.cos(L);F.x=T*X,F.y=-y*n+x,F.z=T*D,p.push(F.x,F.y,F.z),v.set(X,U,D).normalize(),u.push(v.x,v.y,v.z),d.push(C,1-y),m.push(g++)}M.push(m)}for(let k=0;k<s;k++)for(let m=0;m<r;m++){let y=M[m][k],T=M[m+1][k],N=M[m+1][k+1],C=M[m][k+1];(t>0||m!==0)&&(h.push(y,T,C),P+=3),(e>0||m!==r-1)&&(h.push(T,N,C),P+=3)}l.addGroup(f,P,0),f+=P}function _(v){let F=g,P=new Lt,U=new Q,k=0,m=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=s;N++)p.push(0,x*y,0),u.push(0,y,0),d.push(.5,.5),g++;let T=g;for(let N=0;N<=s;N++){let L=N/s*c+a,X=Math.cos(L),D=Math.sin(L);U.x=m*D,U.y=x*y,U.z=m*X,p.push(U.x,U.y,U.z),u.push(0,y,0),P.x=X*.5+.5,P.y=D*.5*y+.5,d.push(P.x,P.y),g++}for(let N=0;N<s;N++){let C=F+N,L=T+N;v===!0?h.push(L,L+1,C):h.push(L+1,L,C),k+=3}l.addGroup(f,k,v===!0?1:2),f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fs=class extends wa{constructor(t){super(t),this.uuid=Ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}},Dg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,p,u,d;if(n&&(r=Og(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)p=i[g],u=i[g+1],p<a&&(a=p),u<c&&(c=u),p>l&&(l=p),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return ho(r,o,e,a,c,d,0),o}};function qu(i,t,e,n,s){let r,o;if(s===Kg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=_u(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=_u(r,i[r],i[r+1],o);return o&&Ia(o,o.next)&&(fo(o),o=o.next),o}function qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ia(e,e.next)||on(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ho(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Gg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Ng(i,n,s,r):Ug(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),fo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Fg(qs(i),t,e),ho(i,t,e,n,s,r,2)):o===2&&zg(i,t,e,n,s,r):ho(qs(i),t,e,n,s,r,1);break}}}function Ug(i){let t=i.prev,e=i,n=i.next;if(on(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,p=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=p&&g.y<=d&&xr(s,a,r,c,o,l,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ng(i,t,e,n){let s=i.prev,r=i,o=i.next;if(on(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,p=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<p?h<u?h:u:p<u?p:u,M=a>c?a>l?a:l:c>l?c:l,x=h>p?h>u?h:u:p>u?p:u,f=Fl(d,g,t,e,n),A=Fl(M,x,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=f&&v&&v.z<=A;){if(_.x>=d&&_.x<=M&&_.y>=g&&_.y<=x&&_!==s&&_!==o&&xr(a,h,c,p,l,u,_.x,_.y)&&on(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=M&&v.y>=g&&v.y<=x&&v!==s&&v!==o&&xr(a,h,c,p,l,u,v.x,v.y)&&on(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=f;){if(_.x>=d&&_.x<=M&&_.y>=g&&_.y<=x&&_!==s&&_!==o&&xr(a,h,c,p,l,u,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=A;){if(v.x>=d&&v.x<=M&&v.y>=g&&v.y<=x&&v!==s&&v!==o&&xr(a,h,c,p,l,u,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Fg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ia(s,r)&&Xu(s,n,n.next,r)&&uo(s,r)&&uo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),fo(n),fo(n.next),n=i=r),n=n.next}while(n!==i);return qs(n)}function zg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xg(o,a)){let c=Yu(o,a);o=qs(o,o.next),c=qs(c,c.next),ho(o,t,e,n,s,r,0),ho(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Og(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=qu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(qg(l));for(s.sort(kg),r=0;r<s.length;r++)e=Bg(s[r],e);return e}function kg(i,t){return i.x-t.x}function Bg(i,t){let e=Hg(i,t);if(!e)return t;let n=Yu(e,i);return qs(n,n.next),qs(e,e.next)}function Hg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,p;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&xr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(p=Math.abs(o-e.y)/(r-e.x),uo(e,i)&&(p<h||p===h&&(e.x>s.x||e.x===s.x&&Vg(s,e)))&&(s=e,h=p)),e=e.next;while(e!==a);return s}function Vg(i,t){return on(i.prev,i,t.prev)<0&&on(t.next,i,i.next)<0}function Gg(i,t,e,n){let s=i;do s.z===0&&(s.z=Fl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wg(s)}function Wg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Fl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Xg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yg(i,t)&&(uo(i,t)&&uo(t,i)&&Zg(i,t)&&(on(i.prev,i,t.prev)||on(i,t.prev,t))||Ia(i,t)&&on(i.prev,i,i.next)>0&&on(t.prev,t,t.next)>0)}function on(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ia(i,t){return i.x===t.x&&i.y===t.y}function Xu(i,t,e,n){let s=$o(on(i,t,e)),r=$o(on(i,t,n)),o=$o(on(e,n,i)),a=$o(on(e,n,t));return!!(s!==r&&o!==a||s===0&&Ko(i,e,t)||r===0&&Ko(i,n,t)||o===0&&Ko(e,i,n)||a===0&&Ko(e,t,n))}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $o(i){return i>0?1:i<0?-1:0}function Yg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function uo(i,t){return on(i.prev,i,i.next)<0?on(i,t,i.next)>=0&&on(i,i.prev,t)>=0:on(i,t,i.prev)<0||on(i,i.next,t)<0}function Zg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yu(i,t){let e=new zl(i.i,i.x,i.y),n=new zl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _u(i,t,e,n){let s=new zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Kg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ci=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mu(t),bu(n,t);let o=t.length;e.forEach(Mu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,bu(n,e[c]);let a=Dg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Mu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ir=class i extends bn{constructor(t=new fs([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:$g,_,v=!1,F,P,U,k;f&&(_=f.getSpacedPoints(h),v=!0,u=!1,F=f.computeFrenetFrames(h,!1),P=new Q,U=new Q,k=new Q),u||(x=0,d=0,g=0,M=0);let m=a.extractPoints(l),y=m.shape,T=m.holes;if(!Ci.isClockWise(y)){y=y.reverse();for(let B=0,Y=T.length;B<Y;B++){let I=T[B];Ci.isClockWise(I)&&(T[B]=I.reverse())}}let C=Ci.triangulateShape(y,T),L=y;for(let B=0,Y=T.length;B<Y;B++){let I=T[B];y=y.concat(I)}function X(B,Y,I){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(Y,I)}let D=y.length,J=C.length;function R(B,Y,I){let ft,ht,_t,bt=B.x-Y.x,Pt=B.y-Y.y,wt=I.x-B.x,E=I.y-B.y,b=bt*bt+Pt*Pt,tt=bt*E-Pt*wt;if(Math.abs(tt)>Number.EPSILON){let st=Math.sqrt(b),dt=Math.sqrt(wt*wt+E*E),rt=Y.x-Pt/st,Tt=Y.y+bt/st,ut=I.x-E/dt,yt=I.y+wt/dt,Ct=((ut-rt)*E-(yt-Tt)*wt)/(bt*E-Pt*wt);ft=rt+bt*Ct-B.x,ht=Tt+Pt*Ct-B.y;let ct=ft*ft+ht*ht;if(ct<=2)return new Lt(ft,ht);_t=Math.sqrt(ct/2)}else{let st=!1;bt>Number.EPSILON?wt>Number.EPSILON&&(st=!0):bt<-Number.EPSILON?wt<-Number.EPSILON&&(st=!0):Math.sign(Pt)===Math.sign(E)&&(st=!0),st?(ft=-Pt,ht=bt,_t=Math.sqrt(b)):(ft=bt,ht=Pt,_t=Math.sqrt(b/2))}return new Lt(ft/_t,ht/_t)}let q=[];for(let B=0,Y=L.length,I=Y-1,ft=B+1;B<Y;B++,I++,ft++)I===Y&&(I=0),ft===Y&&(ft=0),q[B]=R(L[B],L[I],L[ft]);let W=[],Z,w=q.concat();for(let B=0,Y=T.length;B<Y;B++){let I=T[B];Z=[];for(let ft=0,ht=I.length,_t=ht-1,bt=ft+1;ft<ht;ft++,_t++,bt++)_t===ht&&(_t=0),bt===ht&&(bt=0),Z[ft]=R(I[ft],I[_t],I[bt]);W.push(Z),w=w.concat(Z)}for(let B=0;B<x;B++){let Y=B/x,I=d*Math.cos(Y*Math.PI/2),ft=g*Math.sin(Y*Math.PI/2)+M;for(let ht=0,_t=L.length;ht<_t;ht++){let bt=X(L[ht],q[ht],ft);H(bt.x,bt.y,-I)}for(let ht=0,_t=T.length;ht<_t;ht++){let bt=T[ht];Z=W[ht];for(let Pt=0,wt=bt.length;Pt<wt;Pt++){let E=X(bt[Pt],Z[Pt],ft);H(E.x,E.y,-I)}}}let G=g+M;for(let B=0;B<D;B++){let Y=u?X(y[B],w[B],G):y[B];v?(U.copy(F.normals[0]).multiplyScalar(Y.x),P.copy(F.binormals[0]).multiplyScalar(Y.y),k.copy(_[0]).add(U).add(P),H(k.x,k.y,k.z)):H(Y.x,Y.y,0)}for(let B=1;B<=h;B++)for(let Y=0;Y<D;Y++){let I=u?X(y[Y],w[Y],G):y[Y];v?(U.copy(F.normals[B]).multiplyScalar(I.x),P.copy(F.binormals[B]).multiplyScalar(I.y),k.copy(_[B]).add(U).add(P),H(k.x,k.y,k.z)):H(I.x,I.y,p/h*B)}for(let B=x-1;B>=0;B--){let Y=B/x,I=d*Math.cos(Y*Math.PI/2),ft=g*Math.sin(Y*Math.PI/2)+M;for(let ht=0,_t=L.length;ht<_t;ht++){let bt=X(L[ht],q[ht],ft);H(bt.x,bt.y,p+I)}for(let ht=0,_t=T.length;ht<_t;ht++){let bt=T[ht];Z=W[ht];for(let Pt=0,wt=bt.length;Pt<wt;Pt++){let E=X(bt[Pt],Z[Pt],ft);v?H(E.x,E.y+_[h-1].y,_[h-1].x+I):H(E.x,E.y,p+I)}}}S(),z();function S(){let B=s.length/3;if(u){let Y=0,I=D*Y;for(let ft=0;ft<J;ft++){let ht=C[ft];ot(ht[2]+I,ht[1]+I,ht[0]+I)}Y=h+x*2,I=D*Y;for(let ft=0;ft<J;ft++){let ht=C[ft];ot(ht[0]+I,ht[1]+I,ht[2]+I)}}else{for(let Y=0;Y<J;Y++){let I=C[Y];ot(I[2],I[1],I[0])}for(let Y=0;Y<J;Y++){let I=C[Y];ot(I[0]+D*h,I[1]+D*h,I[2]+D*h)}}n.addGroup(B,s.length/3-B,0)}function z(){let B=s.length/3,Y=0;V(L,Y),Y+=L.length;for(let I=0,ft=T.length;I<ft;I++){let ht=T[I];V(ht,Y),Y+=ht.length}n.addGroup(B,s.length/3-B,1)}function V(B,Y){let I=B.length;for(;--I>=0;){let ft=I,ht=I-1;ht<0&&(ht=B.length-1);for(let _t=0,bt=h+x*2;_t<bt;_t++){let Pt=D*_t,wt=D*(_t+1),E=Y+ft+Pt,b=Y+ht+Pt,tt=Y+ht+wt,st=Y+ft+wt;it(E,b,tt,st)}}}function H(B,Y,I){c.push(B),c.push(Y),c.push(I)}function ot(B,Y,I){et(B),et(Y),et(I);let ft=s.length/3,ht=A.generateTopUV(n,s,ft-3,ft-2,ft-1);K(ht[0]),K(ht[1]),K(ht[2])}function it(B,Y,I,ft){et(B),et(Y),et(ft),et(Y),et(I),et(ft);let ht=s.length/3,_t=A.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);K(_t[0]),K(_t[1]),K(_t[3]),K(_t[1]),K(_t[2]),K(_t[3])}function et(B){s.push(c[B*3+0]),s.push(c[B*3+1]),s.push(c[B*3+2])}function K(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ba[s.type]().fromJSON(s)),new i(n,t.options)}},$g={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Lt(r,o),new Lt(a,c),new Lt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],p=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],M=t[r*3],x=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Lt(o,1-c),new Lt(l,1-p),new Lt(u,1-g),new Lt(M,1-f)]:[new Lt(a,1-c),new Lt(h,1-p),new Lt(d,1-g),new Lt(x,1-f)]}};function Jg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var po=class i extends bn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],p=t,u=(e-t)/s,d=new Q,g=new Lt;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let f=r+x/n*o;d.x=p*Math.cos(f),d.y=p*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}p+=u}for(let M=0;M<s;M++){let x=M*(n+1);for(let f=0;f<n;f++){let A=f+x,_=A,v=A+n+1,F=A+n+2,P=A+1;a.push(_,v,P),a.push(v,F,P)}}this.setIndex(a),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sa=class i extends bn{constructor(t=new fs([new Lt(0,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(o,2));function l(h){let p=s.length/3,u=h.extractPoints(e),d=u.shape,g=u.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,f=g.length;x<f;x++){let A=g[x];Ci.isClockWise(A)===!0&&(g[x]=A.reverse())}let M=Ci.triangulateShape(d,g);for(let x=0,f=g.length;x<f;x++){let A=g[x];d=d.concat(A)}for(let x=0,f=d.length;x<f;x++){let A=d[x];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let x=0,f=M.length;x<f;x++){let A=M[x],_=A[0]+p,v=A[1]+p,F=A[2]+p;n.push(_,v,F),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return jg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function jg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var mo=class i extends bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new Q,u=new Q,d=[],g=[],M=[],x=[];for(let f=0;f<=n;f++){let A=[],_=f/n,v=0;f===0&&o===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let F=0;F<=e;F++){let P=F/e;p.x=-t*Math.cos(s+P*r)*Math.sin(o+_*a),p.y=t*Math.cos(o+_*a),p.z=t*Math.sin(s+P*r)*Math.sin(o+_*a),g.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),x.push(P+v,1-_),A.push(l++)}h.push(A)}for(let f=0;f<n;f++)for(let A=0;A<e;A++){let _=h[f][A+1],v=h[f][A],F=h[f+1][A],P=h[f+1][A+1];(f!==0||o>0)&&d.push(_,v,P),(f!==n-1||c<Math.PI)&&d.push(v,F,P)}this.setIndex(d),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(M,3)),this.setAttribute("uv",new Te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ea=class i extends bn{constructor(t=new _a(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Q,c=new Q,l=new Lt,h=new Q,p=[],u=[],d=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(d,2));function M(){for(let _=0;_<e;_++)x(_);x(r===!1?e:0),A(),f()}function x(_){h=t.getPointAt(_/e,h);let v=o.normals[_],F=o.binormals[_];for(let P=0;P<=s;P++){let U=P/s*Math.PI*2,k=Math.sin(U),m=-Math.cos(U);c.x=m*v.x+k*F.x,c.y=m*v.y+k*F.y,c.z=m*v.z+k*F.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,p.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let F=(s+1)*(_-1)+(v-1),P=(s+1)*_+(v-1),U=(s+1)*_+v,k=(s+1)*(_-1)+v;g.push(F,P,k),g.push(P,U,k)}}function A(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)l.x=_/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Jo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Lr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends Lr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wh:r=t,a=2*e-n;break;case Sh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wh:o=t,c=2*n-e;break;case Sh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),M=g*g,x=M*g,f=-u*x+2*u*M-u*g,A=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*g+1,_=(-1-d)*x+(1.5+d)*M+.5*g,v=d*x-d*M;for(let F=0;F!==a;++F)r[F]=f*o[h+F]+A*o[l+F]+_*o[c+F]+v*o[p+F];return r}},kl=class extends Lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},Bl=class extends Lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jo(e,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jo(t.times,Array),values:Jo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case dl:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Qg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,d=p+n;for(let g=0;g!==n;++g){let M=e[p+g];if(M!==e[u+g]||M!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=dl;var Xs=class extends Di{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=sa;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Di{};Hl.prototype.ValueTypeName="color";var Vl=class extends Di{};Vl.prototype.ValueTypeName="number";var Gl=class extends Lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ta=class extends Di{InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends Di{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=sa;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Di{};Wl.prototype.ValueTypeName="vector";var ql=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],g=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},tv=new ql,Xl=class{constructor(t){this.manager=t!==void 0?t:tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends bn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var sh="\\[\\]\\.:\\/",ev=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",nv="[^"+sh.replace("\\.","")+"]",iv=/((?:WC+[\/:])*)/.source.replace("WC",rh),sv=/(WCOD+)?/.source.replace("WCOD",nv),rv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),av=new RegExp("^"+iv+sv+rv+ov+"$"),cv=["material","materials","bones","map"],Yl=class{constructor(t,e,n){let s=n||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},sn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ev,"")}static parseTrackName(t){let e=av.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Yl;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var jt=(i,t,e)=>Math.min(e,Math.max(t,i)),$n=(i,t,e)=>i+(t-i)*e,We=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Zs=i=>Math.atan2(Math.sin(i),Math.cos(i)),lv={mass:242,wheelbase:1.357,a:.72,b:.637,inertia:62,rWheel:.306,gears:[2.667,1.857,1.421,1.143,.93,.76],vmax:50.55555555555556,primary:2.667,final:3,muF:1.62,muFGrip:1.86,muGrip:2.1,muSlide:1.14};function hv(i){if(i>10200)return 0;let t=i/1e3,e=22+15*Math.sin(jt((t-1.5)/5.5,0,1)*Math.PI/2);return t<7?e:37-.75*(t-7)**2}var La=class{constructor(t){this.world=t,this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,y:this.world.height(t,e,99),yaw:n,vx:0,vz:0,vy:0,r:0,steer:0,delta:0,lean:0,leanV:0,pitch:0,pitchV:0,susp:0,suspV:0,foot:1,footSide:1,beta:0,gear:0,rpm:1600,throttle:0,shiftT:0,drift:0,slide:0,air:0,wheelF:0,wheelR:0,spinR:0,ax:0,az:0,aLong:0,aLat:0,slopePitch:0,impact:0,landed:0,grounded:!0,speed:0,up:0,upV:0,nose:0,hop:!1,wasUp:0,jumped:0,jx:t,jz:e,thump:0,loose:0,sliding:!1,kick:0,offT:9,onT:0,calmT:0,kickDir:0,cue:this.cue||0,donut:0,spun:0,burn:0})}get kmh(){return this.speed*3.6}step(t,e){let n=lv,s=Math.max(1,Math.ceil(t/(1/120)));this.impact=0,this.landed=0,this.jumped=0,this.thump=0;for(let r=0;r<s;r++)this.sub(t/s,e,n)}sub(t,e,n){let s=this.world,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.vx*r+this.vz*o,c=this.vx*o-this.vz*r,l=Math.hypot(a,c),h=Math.abs(a);this.throttle=We(this.throttle,e.gas,e.gas>this.throttle?5:10,t);let p=$n($n(3.1,1.9,jt(l/32,0,1)),3.8,this.loose),u=-e.steer-this.steer;this.steer+=jt(u*(1-Math.exp(-6*t)),-p*t,p*t);let d=Math.abs(this.steer)>.22&&Math.abs(e.steer)>.25;if(e.gas<.15?(this.offT=this.onT>.25||this.offT>0?this.offT+t:9,this.onT>.25&&(this.offT=t),this.onT=0):(!this.sliding&&this.onT===0&&this.offT>.05&&this.offT<1.3&&d&&this.grounded&&e.brake<.3&&(this.sliding=!0,this.kick=jt(l/7,0,1),this.calmT=0,this.kickDir=Math.sign(this.steer),this.cue++),this.offT=0,this.onT+=t),this.burn=e.gas>.5&&e.brake>.5&&l<8&&this.grounded?1:0,this.burn&&d&&!this.sliding&&(this.sliding=!0,this.kick=0,this.calmT=0,this.cue++),this.sliding){let et=Math.abs(this.beta);this.calmT=this.kick<.05&&et<.12&&this.donut<.2?this.calmT+t:0,(this.offT>.55||this.calmT>.35||l<4.5&&!d||!this.grounded&&this.air>.4)&&(this.sliding=!1)}let g=jt((Math.abs(this.steer)-.74)/.18,0,1),M=this.sliding&&this.throttle>.3&&g>.3&&l<9.5&&this.grounded;this.donut=M?Math.min(1,this.donut+t*1.7):Math.max(0,this.donut-t*3.2),this.kick=Math.max(0,this.kick-t/.55),this.loose=We(this.loose,this.sliding?1:0,this.sliding?14:3.2,t);let x=n.gears[this.gear]*n.primary*n.final,f=Math.max(a,0)/n.rWheel*x*9.549,A=this.slide*this.throttle*1800+(this.donut+this.burn)*this.throttle*4200+(this.gear===0?this.throttle*2600*jt(1-h/6,0,1):0);this.rpm=We(this.rpm,jt(f+A,1600,10300),22,t),this.shiftT=Math.max(0,this.shiftT-t),this.shiftT||(f>9300&&this.gear<5?(this.gear++,this.shiftT=.16):this.gear>0&&f<5200-(1-this.throttle)*1200&&(this.gear--,this.shiftT=.1));let _=l>2?Math.atan2(c,Math.max(h,.5))*Math.sign(a||1):0;this.beta=_;let v=14.8+2.4*this.slide,F=Math.min(.62,Math.atan(n.wheelbase*v/Math.max(l*l,4))+$n(.05,.1,this.loose)),P=jt(_*$n(.35,.95,this.loose),-.85,.85),U=jt(this.steer*F*(1-.5*jt(this.up/.12,0,1))+(l>3?P:0),-.95,.95);this.delta=We(this.delta,$n(U,this.steer*.62,this.donut),14,t);let k=jt(e.lift||0,-1,1),m=Math.max(0,k)*$n(.2,.58,this.throttle)*jt((l-1.5)/4,0,1)*(1-e.brake)*(1-this.slide)*(1-this.donut);this.hop&&this.grounded&&(m*=.35),this.grounded||(m=jt(.1+k*.42+this.vy*.012,-.3,.55));let y=this.grounded?6.2:4.6;this.upV+=((m-this.up)*y*y-this.upV*2*.72*y)*t,this.up+=this.upV*t,this.grounded&&this.up<0&&(this.upV<-.5&&(this.thump=Math.max(this.thump,-this.upV),this.suspV+=jt(this.upV*.5,-1.2,0)),this.up=0,this.upV=Math.max(0,this.upV));let T=jt(this.up/.12,0,1),N=0,C=0,L=0,X=0;if(this.grounded){let et=n.mass*9.81*n.b/n.wheelbase,K=n.mass*9.81*n.a/n.wheelbase,B=jt(this.aLong*n.mass*.33,-K*.8,et*.75),Y=et-B,I=K+B;X=this.shiftT?0:hv(this.rpm)*x/n.rWheel*this.throttle*.94*(1+.55*jt((a-22)/18,0,1)),a>n.vmax&&(X=0);let ft=e.brake*.35*(1-this.donut),ht=$n(n.muFGrip,n.muF,this.loose)*s.grip,_t=$n(n.muGrip,n.muSlide,this.loose)*s.grip,bt=-e.brake*(1-T)*(1-this.donut)*ht*Y*.8*Math.sign(a),Pt=Math.min(X,_t*I*.93)-ft*_t*I*.55*Math.sign(a),wt=(1-this.throttle)*130*jt((h-2)/6,0,1)*Math.sign(a);Pt-=wt;let E=Math.atan2(c+n.a*this.r,Math.max(h,1.5))-this.delta*Math.sign(a||1),b=Math.atan2(c-n.b*this.r,Math.max(h,1.5)),tt=(Rt,qt,zt)=>Math.sin(zt*Math.atan(qt*Rt)),st=jt(Pt/(_t*I),-1,1),dt=Math.sqrt(Math.max(.1,1-st*st*.95));dt=$n(Math.max(dt,.86),dt,this.loose)*(1-.45*this.kick*this.loose);let rt=-ht*Y*tt(E,11,1.35)*Math.sqrt(1-.5*e.brake**2)*jt(h/3,0,1),Tt=-_t*I*dt*tt(b,9,1.42),ut=.27*l*l+26,yt=Math.cos(this.delta),Ct=Math.sin(this.delta);if(N=(Pt+bt*yt-rt*Ct*.55)/n.mass,C=(Tt+rt*yt)/n.mass,L=(n.a*rt*yt-n.b*Tt)/n.inertia,L-=(this.r-a*Math.tan(this.delta)/n.wheelbase*jt(60/Math.max(l*l,60),0,1))*1.5*(1-this.loose),this.kick>0&&l>5&&(L+=this.kickDir*this.kick*11),l>.3&&(N-=ut/n.mass*a/l,C-=ut/n.mass*c/l),this.slide>.05&&l>5){let Rt=this.slide*this.throttle*(4.6+3.2*Math.abs(this.steer)*jt((l-9)/7,0,1))/l;N+=a*Rt,C+=c*Rt}let ct=Math.max(0,Math.abs(_)-1.2);if(l>4&&(L+=Math.sign(_)*ct*42-this.r*(1.7+ct*5)),this.slide>.02&&l>5){let Rt=Math.sign(_),qt=jt(-this.steer*Rt,-1,1),zt=jt(this.throttle*1.5,0,1)*this.loose,ne=Rt*jt((qt>0?.1+.96*qt**.7:.1+.3*qt)*zt,0,1.06),Ft=jt((C*Math.cos(_)-N*Math.sin(_))/l,-1.6,1.6)-jt((ne-_)*5.2,-2.6,2.6);L+=(Ft-this.r)*21*this.slide;let j=-Rt*this.slide*jt(qt+.35,0,1)*(5.8+3.2*g);N-=j*Math.sin(_)*-1*.6,C+=j*Math.cos(_);let At=7.5*(1-.55*jt((l-10)/6,0,1))*g*this.throttle*this.loose/l;N-=a*At,C-=c*At}let St=s.gradient(this.x,this.z,this.y);N-=9.81*(St[0]*r+St[1]*o),C-=9.81*(St[0]*o-St[1]*r),this.slopePitch=We(this.slopePitch,this.hop&&l>2?jt(Math.atan(this.vy/l),-.5,.55):Math.atan(St[0]*r+St[1]*o),14,t)}else L=-this.r*1.2,this.slopePitch=We(this.slopePitch,jt(this.vy*.02,-.35,.3),1.6,t);if(this.aLong=We(this.aLong,N,14,t),this.aLat=We(this.aLat,C,14,t),a+=N*t,c+=C*t,this.r+=L*t,this.donut>0&&this.grounded){let et=Math.sign(this.steer||1)*(1.9+1.7*this.throttle),K=9*this.donut;this.r=We(this.r,et,K,t),a=We(a,Math.abs(et)*.62,K*.6,t),c=We(c,-et*.7,K*.6,t),this.donut>.5&&(this.spun+=Math.abs(this.r)*t)}else this.spun=0;let D=this.grounded?jt(1-(l-2)/4,0,1)*(1-this.donut):0;D>0&&(this.r=We(this.r,a*Math.tan(this.delta)/n.wheelbase,25*D,t),c=We(c,0,20*D,t)),this.rv<0&&e.brake>.5&&e.gas<.1&&!this.donut&&a<.6?(this.rv=a>this.rv*.35-.05?Math.min(a,-.4):this.rv,this.rv=Math.max(this.rv-2.6*t,-2.1),a=this.rv):(this.rv=0,e.brake>.3&&h<.6&&e.gas<.1&&!this.donut?(a=We(a,0,8,t),this.revT=(this.revT||0)+t,e.brake>.8&&this.revT>.25&&(this.rv=-.4)):this.revT=0),this.r=jt(this.r,-4,4),this.yaw=Zs(this.yaw+this.r*t);let J=Math.sin(this.yaw),R=Math.cos(this.yaw),q=a*r+c*o,W=a*o-c*r;this.ax=(q-this.vx)/t,this.az=(W-this.vz)/t,this.vx=q,this.vz=W;let Z=this.x+this.vx*t,w=this.z+this.vz*t,G=s.height(Z,w,this.y);if(s.car&&(this.hop||this.up>.09||!this.grounded)){let et=s.car(Z,w),K=Math.hypot(this.vx,this.vz);if(!this.hop&&et&&this.grounded&&K>4.2){let B=s.car(Z+this.vx/K*.95,w+this.vz/K*.95);B&&B.d<.12&&(this.hop=!0,this.thump=Math.max(this.thump,2+K*.1))}if(!this.grounded&&!this.hop&&this.y>1&&(this.hop=!0),this.hop){let B=et?jt((1.1-et.d)/1.9,0,1):0,Y=B>0?1.42*(1-(1-B)**1.55):0;Y>0&&!this.grounded&&Y>this.y+.75?this.hop=!1:G=Math.max(G,Y),!et&&this.grounded&&this.y<.35&&(this.hop=!1)}}if(G-this.y>.55&&!this.hop){let et=s.wallNormal(Z,w,this.y,this.vx,this.vz);this.bounce(et[0],et[1]),Z=this.x,w=this.z}else if(this.grounded){let et=(G-this.y)/t;if(G<this.y-.02&&et<this.vy-6*t-1.2||this.hop&&this.y>.9&&et<this.vy*.72&&this.vy>1.5)this.grounded=!1,this.air=0,this.jx=Z,this.jz=w,this.hop&&this.vy>0&&(this.vy=jt(1.6+l*.27+Math.max(0,k)*1,2.4,8.4));else{let K=G-this.y;K>.03&&K<.4&&(this.suspV-=Math.min(2,K*l*1.1)),this.vy=jt(et,-9,9),this.y=We(this.y,G,60,t)}}this.grounded||(this.air+=t,this.vy-=9.81*1.25*t,this.y+=this.vy*t,this.y<=G&&(this.landed=Math.max(this.landed,-this.vy),this.suspV-=jt(-this.vy*.8,0,5),this.y=G,this.grounded=!0,this.vy=0,this.air>.35&&(this.jumped=Math.hypot(Z-this.jx,w-this.jz)))),this.x=Z,this.z=w;for(let et=0;et<2;et++){let K=s.collide(this.x,this.z,.55,this.y,this.hop);if(!K)break;this.x+=K.nx*K.depth,this.z+=K.nz*K.depth,this.bounce(K.nx,K.nz,K.vx||0,K.vz||0)}this.speed=Math.hypot(this.vx,this.vz);let S=Math.abs(this.beta),z=this.grounded&&this.speed>5?jt((S-.14)/.2,0,1):0;this.slide=We(this.slide,Math.max(z,this.donut),8,t);let V=this.aLat*Math.cos(this.beta)-this.aLong*Math.sin(this.beta)*.4,H=Math.atan2(V,9.81)*$n(.94,.62,this.slide)+this.steer*.06;H=jt(H,-.95,.95)*jt(this.speed/5,0,1),H=$n(H,this.steer*.46,this.donut),this.grounded||(H=this.steer*.35);let ot=this.grounded&&this.donut<.1&&this.slide<.3&&this.burn<.1&&(this.speed<1.2||this.speed<5&&e.gas<.15);ot&&this.foot<.05&&(this.footSide=this.steer<-.25||this.lean<-.12?-1:1),this.foot=We(this.foot,ot?1:0,ot?6:7,t),H+=this.footSide*.085*this.foot*jt(1-this.speed/3.2,0,1),this.leanV+=((H-this.lean)*52-this.leanV*12.5)*t,this.lean+=this.leanV*t;let it=jt(this.aLong*.006,-.05,.03)+jt(this.aLong-4.8,0,3)*.05*(1-this.slide);this.pitchV+=((it-this.nose)*120-this.pitchV*14)*t,this.nose+=this.pitchV*t,this.pitch=this.nose+this.up,this.suspV+=(-this.susp*260-this.suspV*17)*t,this.susp=jt(this.susp+this.suspV*t,-.11,.06),this.wheelF+=this.speed*Math.sign(a||1)/.293*t,this.spinR=We(this.spinR,a*(1+this.slide*this.throttle*.7)+Math.max(this.donut,this.burn)*this.throttle*15,20,t),this.wheelR+=this.spinR/n.rWheel*t}bounce(t,e,n=0,s=0){let r=(this.vx-n)*t+(this.vz-s)*e;if(r>=0)return;let o=1.28;this.vx-=r*t*o,this.vz-=r*e*o;let a=jt(1+r*.018,.55,1);this.vx*=a,this.vz*=a,this.impact=Math.max(this.impact,-r);let c=Math.atan2(this.vx,this.vz);this.yaw+=jt(Zs(c-this.yaw),-.25,.25)*jt(-r/8,0,1),this.r*=.6}},uv=.956,Da=class{constructor(){this.aspect=.5,this.fovBase=62,this.snap=!0,this.shake=0,this.t=0}reset(){this.snap=!0}update(t,e,n){t=Math.min(t,.05),this.t+=t;let s=this.aspect>=.8,r=e.donut||0;this.snap&&(Object.assign(this,{yaw:e.yaw,yawV:0,ex:0,ez:0,vx:0,vz:0,roll:0,rollV:0,fov:this.fovBase,y:e.y,dist:s?2.6:3.3,driftK:0,back:1,swing:0,swingV:0,fax:0,faz:0,room:0,hv:0,hb:0,push:0,spin:0,gas0:0}),this.snap=!1),this.driftK=We(this.driftK,e.slide,e.slide>this.driftK?5:2.2,t),this.spin=We(this.spin,r,r>this.spin?3:1.6,t);let o=e.speed>2.5?Math.atan2(e.vx,e.vz):e.yaw,a=e.speed>2.5&&Math.cos(o-e.yaw)<0?e.yaw:o,c=a+Zs(e.yaw-a)*.22,l=Math.max(1,Math.ceil(t/(1/120))),h=t/l,p=$n(4.2,2.6,this.driftK)*(1-.94*this.spin),u=$n(3.3,2.5,this.driftK),d=$n(.62,1.35,this.driftK)*(1-.75*this.spin),g=s?1.15:.8;this.fax=We(this.fax,jt(e.ax,-16,16),12,t),this.faz=We(this.faz,jt(e.az,-16,16),12,t);for(let H=0;H<l;H++){this.yawV+=(Zs(c-this.yaw)*p*p-this.yawV*2*.8*Math.max(p,1.4))*h,this.yaw+=this.yawV*h,this.vx+=(-this.ex*u*u-this.vx*2*.6*u-this.fax*d*g)*h,this.vz+=(-this.ez*u*u-this.vz*2*.6*u-this.faz*d*g)*h,this.ex+=this.vx*h,this.ez+=this.vz*h,this.rollV+=((e.lean*$n(.26,.36,this.driftK)*(1-.7*this.spin)-this.roll)*24-this.rollV*7)*h,this.roll+=this.rollV*h;let ot=this.fax*Math.cos(this.yaw)-this.faz*Math.sin(this.yaw),it=(e.steer||0)*3.2*jt(e.speed/9,0,1)*(1-.6*this.spin);this.swingV+=((ot*d*1.1+it)*g-this.swing*u*u-this.swingV*2*.62*u)*h,this.swing+=this.swingV*h,this.hv+=(((e.aLong||0)*.016-jt(e.vy||0,-6,6)*.05-this.hb)*46-this.hv*9)*h,this.hb+=this.hv*h}this.yaw=Zs(this.yaw),this.y=We(this.y,e.y,e.grounded?9:6,t),e.throttle>.5&&this.gas0<.5&&(this.push=1),this.gas0=e.throttle,this.push=Math.max(0,this.push-t*1.5);let M=Math.sin(this.yaw),x=Math.cos(this.yaw),f=this.swing,A=this.ex*M+this.ez*x,_=jt(e.speed/46,0,1),v=jt((e.up||0)/.5,0,1),F=e.grounded?0:jt((e.air||0)*3,0,1);this.fov=We(this.fov,this.fovBase+17*_+4*this.driftK+5*this.push*this.push,4,t),this.dist=We(this.dist,(s?2.6:3.3)+.45*_+(s?.3:.9)*this.driftK+.55*this.spin+.75*v+1.1*F,4,t);let P=this.dist*uv,U=Math.tan(this.fov*Math.PI/360)*this.aspect*P,k=1.5*Math.max(0,Math.sin(e.lean-this.roll)*Math.sign(f||1)*-1);this.room=We(this.room,k,8,t);let m=Math.max(U*.2,Math.min(U*.86-.25-this.room,U*(s&&f>0?.4:.5)));f=((H,ot)=>ot*Math.tanh(H/ot))(f,m),A=jt(A,-1.3,.55),this.latOut=f,this.halfW=U,this.shake=Math.max(0,this.shake-t*2.4);let T=this.shake*this.shake*.13+_*_*.006+this.driftK*.004+this.spin*.004,N=Math.sin(this.t*47)+Math.sin(this.t*31.3),C=Math.sin(this.t*53.1)+Math.sin(this.t*38.7);this.pin=We(this.pin??1,this.tight?0:1,this.tight?14:3,t),f*=this.pin,A*=this.pin;let L=e.x+f*x+A*M,X=e.z-f*M+A*x,D=(s?1.26:1.46)+.12*this.driftK+.45*this.spin+jt(this.hb,-.22,.2),J,R,q=1;this.tight=!0;for(let H of[1,.8,.62,.46,.3,.14])if(q=H,!n.solid(L-M*P*H,X-x*P*H,.45,this.y+D)){this.tight=H<.4;break}this.back=q<this.back?We(this.back,q,14,t):We(this.back,q,3,t),J=L-M*P*this.back,R=X-x*P*this.back;let W=jt((.5-this.back)/.36,0,1)*1.7,Z=n.height(J,R,this.y+1.5),w=H=>{var ot;return n.car?((ot=n.car(J+M*H,R+x*H))==null?void 0:ot.d)??2:2},G=Math.min(w(0),w(.9));this.over=We(this.over||0,Math.max(e.hop?1:0,jt((.9-G)/.9,0,1)),16,t);let S=Math.max(this.y+D,Z+.6,this.y+D+(Z+1.95-this.y-D)*this.over)+W,z=this.y+(s?.82+.17*jt(e.speed/26,0,1):1.04)-jt(this.hb,-.22,.2)*.9+jt(e.pitch-.02,0,.12)*1.3,V=10/(P*this.back);return this.pos=[J+N*T*x,S+C*T,R-N*T*M],this.look=[J+M*10,S+(z-S)*V+C*T,R+x*10],this}};var fv=`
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
`,dv={asphalt:{rep:2,rough:[.94,.62],nrm:.8,body:`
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
    A=mix(vec3(.7),vec3(1.12),s)*(.7+.4*g)*mix(.45,1.,smoothstep(.0,.14,f.y)*smoothstep(0.,.25,w));`}};function Zu(i,t){let e=new Ge(new Li(2,2));e.frustumCulled=!1;let n=new Zi;n.add(e);let s=new Yi,r="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",o=(h,p,u)=>{let d=new gn(h,h,{type:p,depthBuffer:!1,wrapS:ws,wrapT:ws,generateMipmaps:!0,minFilter:ci,magFilter:mn});return d.texture.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),d},a={},c=1,l=8;for(let[h,p]of Object.entries(dv)){let u=o(t,Ui),d=o(t,Pi),g=new wn({glslVersion:Ii,vertexShader:r,uniforms:{uSeed:{value:c++*13.7}},fragmentShader:fv+`void main(){ vec2 uv=vUv; vec3 A=vec3(1.); float H=0.; ${p.body} o=vec4(A,clamp(H,0.,1.)); }`});e.material=g,i.setRenderTarget(u),i.render(n,s);let M=new wn({glslVersion:Ii,vertexShader:r,uniforms:{t:{value:u.texture},k:{value:p.nrm},r:{value:new Lt(...p.rough)}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; uniform float k; uniform vec2 r;
      float H(vec2 d){ return textureLod(t,vUv+d/float(textureSize(t,0).x),0.).a; }
      void main(){ float s=float(textureSize(t,0).x)/512.;
        float dx=(H(vec2(1,-1)*s)+2.*H(vec2(1,0)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(-1,0)*s)+H(vec2(-1,1)*s));
        float dy=(H(vec2(-1,1)*s)+2.*H(vec2(0,1)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(0,-1)*s)+H(vec2(1,-1)*s));
        vec3 n=normalize(vec3(-vec2(dx,dy)*k*.5,1.));
        float h=H(vec2(0)),oc=0.; for(int i=0;i<16;i++){ float a=float(i)*2.4,q=(1.5+float(i)*.85)*s; oc+=max(H(vec2(cos(a),sin(a))*q)-h,0.); }
        o=vec4(n.xy*.5+.5,mix(r.x,r.y,h),clamp(1.-oc/16.*2.6,.12,1.)); }`});e.material=M,i.setRenderTarget(d),i.render(n,s),a[h]={a:u.texture,b:d.texture,rep:p.rep},g.dispose(),M.dispose()}return i.setRenderTarget(null),a}function Ku(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<150;r++){let o=n()*6.28,a=Math.sqrt(n())*104,c=128+Math.cos(o)*a,l=128+Math.sin(o)*a,h=9+n()*9,p=130+n()*125|0;t.fillStyle=`rgb(${p},${p},${p})`,t.save(),t.translate(c,l),t.rotate(n()*6.28),t.beginPath(),t.moveTo(0,-h),t.quadraticCurveTo(h*.75,-h*.1,0,h),t.quadraticCurveTo(-h*.75,-h*.1,0,-h),t.fill(),t.restore()}let s=new Ws(i);return s.anisotropy=4,s}var oh=["KAFFEBAR","BAKERI","BOKHANDEL","APOTEK","SYKKEL","VINMONOPOL","KINO","FRIS\xD8R","PLATEBAR","FISK & SKALL","HOTELL","BLOMSTER","RAMEN","KL\xC6R","MATHALL","GALLERI","JAZZKJELLER","OPTIKER","BURGER","MUSEUM","BAR","ISKREM","VERKSTED","TEATER"];function $u(){let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.textAlign="center",t.textBaseline="middle";let e=["#ffd9a0","#ff5a3c","#7fe0ff","#fff4e0","#ffcf3a","#ff7ab0","#9dffcf"];oh.forEach((s,r)=>{let o=r%2*512+256,a=(r>>1)*85.33+42.6,c=['800 52px "Familjen Grotesk",Arial,sans-serif',"italic 700 54px Georgia,serif",'700 50px "Trebuchet MS",Arial,sans-serif'][r%3];t.font=c,t.fillStyle=e[r%e.length];let l=t.measureText(s).width,h=Math.min(1,470/l);t.save(),t.translate(o,a),t.scale(h,1),t.fillText(s,0,2),t.restore()});let n=new Ws(i);return n.anisotropy=8,n.colorSpace=ei,n}var pi=9,Oe=6,hh=-1.1,pv=96,ch=84,Ju=3.4,mv=["Ullev\xE5lsveien","Pilestredet","Grensen","Karl Johans gate","R\xE5dhusgata","Dronning Eufemias gate","Operagata"],gv=["Bygd\xF8y all\xE9","Drammensveien","Universitetsgata","Akersgata","Kirkegata","Skippergata","Storgata","Torggata","Markveien","Trondheimsveien"],lh=(i,t,e)=>Math.min(e,Math.max(t,i)),vo=20230401,Gn=()=>{vo=vo+1831565813|0;let i=Math.imul(vo^vo>>>15,1|vo);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},Vn=(i,t)=>i+(t-i)*Gn(),ds=i=>i[Gn()*i.length|0],Re=i=>{let t=new ce(i);return[t.r,t.g,t.b]},Ue=(i,t)=>[i[0]-t[0],i[1]-t[1]],gt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e],Ae=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],$i=i=>Math.hypot(i[0],i[1]),un=i=>{let t=$i(i)||1;return[i[0]/t,i[1]/t]},mi=(i,t)=>{let e=un(Ue(t,i));return[e[1],-e[0]]},Ke=class{constructor(t){this.attrs=t,this.d={};for(let e in t)this.d[e]=[];this.idx=[],this.n=0}v(t){for(let e in this.attrs){let n=t[e];if(typeof n=="number")this.d[e].push(n);else for(let s=0;s<this.attrs[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.idx.push(t,e,n)}quad(t,e,n,s){this.idx.push(t,e,n,t,n,s)}geo(){let t=new bn;for(let e in this.attrs)t.setAttribute(e,new Te(this.d[e],this.attrs[e]));return t.setIndex(this.idx),t.computeBoundingSphere(),t}},vv={position:3,normal:3,uv:2,aCol:3,aPar:4,aSty:1},ju={position:3,normal:3,aTyp:1,aCol:3},xv={position:3,normal:3,uv:2,aK:1},yo=()=>new Ke(vv),we={plaster:0,brick:1,glass:2,barcode:3,funkis:4,palace:5,blind:8,blindBrick:9,tile:10,metal:11,gen:12,emi:13},Je={asphalt:0,mark:1,rail:2,cobble:3,paving:4,kerb:5,grass:6,marble:7,seabed:8,quay:9};function Nn(i,t,e,n,s,r){let o=$i(Ue(e,t));if(o<.05||s-n<.02)return;let a=mi(t,e),c=[a[0],0,a[1]],l=r.col,h=r.sty,p=Math.max(1,Math.round(o/(r.bay||2.7))),u=[o/p,r.fh||3.3,r.floors||5,r.seed||0],d=r.base??n,g=i.v({position:[e[0],n,e[1]],normal:c,uv:[0,n-d],aCol:l,aPar:u,aSty:h});i.v({position:[t[0],n,t[1]],normal:c,uv:[o,n-d],aCol:l,aPar:u,aSty:h}),i.v({position:[t[0],s,t[1]],normal:c,uv:[o,s-d],aCol:l,aPar:u,aSty:h}),i.v({position:[e[0],s,e[1]],normal:c,uv:[0,s-d],aCol:l,aPar:u,aSty:h}),i.quad(g,g+1,g+2,g+3)}function qe(i,t,e){let n=new Q(...t[0]),s=new Q(...t[1]),r=new Q(...t[2]),o=s.clone().sub(n).cross(r.clone().sub(n)).normalize(),a=t;e.up!==void 0&&o.y*e.up<0&&(o.negate(),a=[...t].reverse());let c=new Q(o.z,0,-o.x);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();let l=new Q().crossVectors(o,c),h=-1;for(let p of a){let u=new Q(...p),d=i.v({position:p,normal:[o.x,o.y,o.z],uv:[u.dot(c),u.dot(l)],aCol:e.col,aPar:e.par||[0,.8,0,0],aSty:e.sty??we.gen});h<0&&(h=d)}for(let p=1;p<a.length-1;p++)i.tri(h,h+p,h+p+1)}function Fn(i,t,e,n,s){let[r,o,a]=t,[c,l,h]=n,p=[e[0],e[1]],u=[-e[1],e[0]],d=(M,x,f)=>[r+p[0]*M*c+u[0]*f*h,o+x*l,a+p[1]*M*c+u[1]*f*h];[[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],[[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,1]],[[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]]].forEach((M,x)=>{x===3&&s.nobot||qe(i,M.map(f=>d(...f)),s)})}function fn(i,t,e,n,s,r,o,a,c,l){let h=i.n,p=(r-o)/Math.max(.01,s-n);for(let u=0;u<=a;u++){let d=u/a*Math.PI*2,g=Math.cos(d),M=Math.sin(d),x=(a-u)/a*Math.PI*2*Math.max(r,o),f=new Q(g,p,M).normalize();i.v({position:[t+g*r,n,e+M*r],normal:[f.x,f.y,f.z],uv:[x,c.v0||0],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??we.gen}),i.v({position:[t+g*o,s,e+M*o],normal:[f.x,f.y,f.z],uv:[x,(c.v0||0)+s-n],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??we.gen})}for(let u=0;u<a;u++){let d=h+u*2;i.quad(d,d+1,d+3,d+2)}l&&qe(i,Array.from({length:a},(u,d)=>{let g=d/a*Math.PI*2;return[t+Math.cos(g)*o,s,e+Math.sin(g)*o]}),{...c,up:1})}function ii(i,t,e,n=[1,1,1]){let s=new Q(...t[0]),r=new Q(...t[1]),o=new Q(...t[2]),a=r.sub(s).cross(o.sub(s)).normalize(),c=t;a.y<-.01&&(a.negate(),c=[...t].reverse());let l=i.n;for(let h of c)i.v({position:h,normal:[a.x,a.y,a.z],aTyp:e,aCol:n});for(let h=1;h<c.length-1;h++)i.tri(l,l+h,l+h+1)}var Nt=(i,t)=>[i[0],t,i[1]];function xo(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[(s+e-1)%e],o=i[s],a=i[(s+1)%e],c=mi(r,o),l=mi(o,a),h=t[(s+e-1)%e],p=t[s],u=gt(o,c,-h),d=gt(o,l,-p),g=un(Ue(o,r)),M=un(Ue(a,o)),x=g[0]*M[1]-g[1]*M[0];if(Math.abs(x)<.001){n.push(u);continue}let f=Ue(d,u),A=(f[0]*M[1]-f[1]*M[0])/x;n.push(gt(u,g,A))}return n}function ah(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=t[r],a=i[r];if(!o){s.push(a);continue}let c=gt(a,un(Ue(i[(r+n-1)%n],a)),o),l=gt(a,un(Ue(i[(r+1)%n],a)),o);for(let h=0;h<=e;h++){let p=h/e;s.push(Ae(Ae(c,a,p),Ae(a,l,p),p))}}return s}var Fr=(i,t,e)=>{let n=-1e9,s=0,r=i.pts,o=i.nrm;for(let a=0;a<r.length;a++){let c=(t-r[a][0])*o[a][0]+(e-r[a][1])*o[a][1];c>n&&(n=c,s=a)}return i.k=s,n};function zn(i,t){let e={pts:i,nrm:i.map((r,o)=>mi(r,i[(o+1)%i.length])),...t},n=i.map(r=>r[0]),s=i.map(r=>r[1]);return e.bb=[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)],e}var _o=class i{constructor(t){this.c=t,this.m=new Map}add(t,e,n){let s=this.c;for(let r=Math.floor((e[0]-n)/s);r<=Math.floor((e[2]+n)/s);r++)for(let o=Math.floor((e[1]-n)/s);o<=Math.floor((e[3]+n)/s);o++){let a=r*4096+o;this.m.has(a)||this.m.set(a,[]),this.m.get(a).push(t)}}at(t,e){return this.m.get(Math.floor(t/this.c)*4096+Math.floor(e/this.c))||i.E}};_o.E=[];var Qu=["#c9a36a","#b0705a","#d8c39a","#8f9a86","#c98a63","#9a5a4a","#d9cdb8","#7d8d97","#c2a88c","#b8bfae","#d2a24f","#94625a"].map(Re),Ua=["#8c5140","#744435","#966350","#64483e"].map(Re),yv=[[we.tile,Re("#7a3b2a")],[we.tile,Re("#3b3a3e")],[we.metal,Re("#3e4448")],[we.metal,Re("#5f8f7c")],[we.tile,Re("#5b2f26")]],_v=["#d9dbdd","#1c1f24","#5e646c","#7a1f1c","#274a6b","#c9c4b8","#2f4a3c"].map(Re);function ef(){let i={polys:[],slabs:[],lamps:[],trees:[],parked:[],chunks:new Map,signs:new Ke(xv),surf:new Ke(ju),marks:new Ke(ju),glow:[],places:[],bulbs:[],posts:yo()},t=(m,y)=>[m*pv+13*Math.sin(y*.9+m*.45)+7*Math.sin(y*1.7),y*ch+15*Math.sin(m*.72+.6)+8*Math.sin(m*1.5+y*.8)];i.node=t;let e=m=>[7,6.5,6,8.5,7,9.5,9][m],n=m=>[6.5,7.5,6,6.5,6,7.5,6,7.5,6,6.5][m],s=(m,y)=>m>=0&&m<=pi&&y>=0&&y<=Oe,r=(m,y)=>s(m,y)&&s(m+1,y)&&!(y===3&&m===0)?e(y):0,o=(m,y)=>s(m,y)&&s(m,y+1)?n(m):0;Object.assign(i,{hE:r,vE:o});let a=(m,y)=>{let T=(m+2>>1)+","+(y+2>>1);return i.chunks.has(T)||i.chunks.set(T,yo()),i.chunks.get(T)},c=m=>m.detail||(m.detail=yo());function l(){let m=Gn();return m<.55?{sty:we.plaster,col:ds(Qu),bay:Vn(2.3,3),fh:3.6,floors:4+(Gn()*2|0),gf:4.4}:m<.78?{sty:we.brick,col:ds(Ua),bay:Vn(2.4,3.1),fh:3.4,floors:4+(Gn()*3|0),gf:4.2}:m<.9?{sty:we.funkis,col:ds([Re("#d8d6cf"),Re("#b9bdb9"),Re("#cbb892")]),bay:3.2,fh:3.2,floors:5+(Gn()*2|0),gf:4}:{sty:we.glass,col:ds([Re("#33414a"),Re("#4a4038"),Re("#2c3338")]),bay:1.5,fh:3.5,floors:6+(Gn()*2|0),gf:4.4}}function h(m,y,T,N,C,L,X){let D=Math.floor(Gn()*900)+1,J=L.gf+L.fh*L.floors,R=.1,q={...L,seed:D,base:R},W=mi(y,T),Z=$i(Ue(T,y)),w=L.sty===we.glass||L.sty===we.funkis;Nn(m,y,T,R,R+J,q);let G={sty:L.sty===we.brick?we.blindBrick:we.blind,col:L.col.map(Y=>Y*.8),seed:D};X?Nn(m,T,C,R,R+J,G):Nn(m,T,N,R,R+J,G),X||Nn(m,N,C,R,R+J,{...q,seed:D+2e3}),Nn(m,C,y,R,R+J,G);let S=R+J,z=un(Ue(T,y)),V=Ae(y,T,.5),H=L.col.map(Y=>Math.min(1,Y*1.15+.04)),ot=(Y,I,ft,ht)=>Fn(m,[V[0]+W[0]*ft*.5,Y,V[1]+W[1]*ft*.5],z,[Z/2+(w?0:.06),I/2,ft/2],{col:ht,par:[0,.8,0,0]});w?ot(S+.25,.5,.06,[.12,.12,.13]):(ot(S-.2,.55,.5,H),ot(S-.65,.2,.28,H),ot(R+L.gf-.02,.22,.2,H));let it=ds(yv),et=Vn(3.2,5);if(X){let Y=gt(V,W,-1.2),I=Math.min(2.6,Z*.34),ft=H;fn(m,Y[0],Y[1],R+L.gf+L.fh,S+2.6,I,I,14,{sty:L.sty,col:ft,par:[I*2*Math.PI/8,L.fh,9,D],v0:L.gf+L.fh}),fn(m,Y[0],Y[1],R+L.gf+L.fh-1.4,R+L.gf+L.fh,.4,I,14,{col:ft});let ht=Re("#4f8f7a"),_t={sty:we.metal,col:ht,par:[.6,.5,0,0]};fn(m,Y[0],Y[1],S+2.6,S+3,I+.3,I+.3,14,{col:ft},!0),fn(m,Y[0],Y[1],S+3,S+5,I+.15,I*.72,14,_t),fn(m,Y[0],Y[1],S+5,S+7.6,I*.72,.1,14,_t),fn(m,Y[0],Y[1],S+7.4,S+10,.06,.03,6,{col:[.4,.35,.2],par:[1,.4,0,0]});let bt=Nt(Ae(V,C,.45),S+et),Pt={sty:it[0],col:it[1],up:1};qe(m,[Nt(y,S),Nt(T,S),bt],Pt),qe(m,[Nt(T,S),Nt(C,S),bt],Pt),qe(m,[Nt(C,S),Nt(y,S),bt],Pt)}else if(w){qe(m,[Nt(y,S),Nt(T,S),Nt(N,S),Nt(C,S)],{col:[.16,.16,.17],up:1,par:[0,.9,0,0]});let Y=Ae(V,Ae(C,N,.5),.5);Fn(m,[Y[0],S+1.2,Y[1]],z,[Z*.22,1.2,2.4],{col:[.3,.31,.32],par:[.3,.6,0,0]})}else{let Y=Nt(Ae(y,C,.5),S+et),I=Nt(Ae(T,N,.5),S+et),ft={sty:it[0],col:it[1],up:1},ht=gt(y,W,.35),_t=gt(T,W,.35);qe(m,[Nt(ht,S+.02),Nt(_t,S+.02),I,Y],ft),qe(m,[Nt(C,S),Nt(N,S),I,Y],ft),qe(m,[Nt(y,S),Y,Nt(C,S)],{col:G.col,sty:G.sty}),qe(m,[Nt(N,S),I,Nt(T,S)],{col:G.col,sty:G.sty});let bt=Math.floor(Z/5);for(let E=0;E<bt;E++)if(Gn()<.8){let b=gt(gt(y,z,(E+.5)*Z/bt),W,-1.5),tt=gt(b,z,-.75),st=gt(b,z,.75),dt=gt(b,W,-2.2),rt={sty:we.funkis,col:H,bay:1.5,fh:1.7,floors:1,seed:D+E+4e3},Tt=gt(tt,W,.5),ut=gt(st,W,.5);Nn(m,Tt,ut,S+.5,S+2.2,rt);let yt=gt(tt,W,-2),Ct=gt(st,W,-2);Nn(m,ut,Ct,S+.5,S+2.2,G),Nn(m,yt,Tt,S+.5,S+2.2,G);let ct=Nt(gt(b,W,.65),S+2.95),St=Nt(dt,S+2.95);qe(m,[Nt(gt(Tt,W,.1),S+2.2),ct,St,Nt(yt,S+2.2)],ft),qe(m,[Nt(gt(ut,W,.1),S+2.2),ct,St,Nt(Ct,S+2.2)],ft),qe(m,[Nt(Tt,S+2.2),Nt(ut,S+2.2),Nt(gt(b,W,.5),S+2.95)].reverse(),{col:H})}let Pt=Ae(y,C,.5),wt=gt(Pt,z,Z*Vn(.2,.8));Fn(m,[wt[0],S+et+.5,wt[1]],z,[.6,1.2,.45],{sty:we.blindBrick,col:Ua[1]})}let K=c(m);if(!X&&(L.sty===we.glass||p(D)<.62)){if(Gn()<.75)u(gt(V,W,.14),z,W,R+L.gf-.62,Math.min(Z*.7,5.2),.62);else{let Y=gt(gt(y,z,Z*Vn(.25,.75)),W,.75);u(Y,W,[-z[0],-z[1]],4.3,1.3,.3,!0),u(Y,[-W[0],-W[1]],z,4.3,1.3,.3,!0,i.signs.lastS)}if(i.glow.push([V[0]+W[0]*2.2,V[1]+W[1]*2.2,Z*.42,[1,.62,.32],.42]),Gn()<.4){let Y=gt(y,z,.6),I=gt(T,z,-.6),ft=ds([Re("#8c2f22"),Re("#24463d"),Re("#c8b590"),Re("#26364d")]);qe(K,[Nt(gt(Y,W,.1),3.6),Nt(gt(I,W,.1),3.6),Nt(gt(I,W,1.4),2.75),Nt(gt(Y,W,1.4),2.75)],{col:ft,up:1,par:[0,.95,0,0]}),qe(K,[Nt(gt(Y,W,.1),3.58),Nt(gt(I,W,.1),3.58),Nt(gt(I,W,1.4),2.73),Nt(gt(Y,W,1.4),2.73)],{col:ft.map(ht=>ht*.5),up:-1,par:[0,.95,0,0]})}}if(!X&&!w&&Gn()<.45){let Y=Math.max(1,Math.round(Z/L.bay)),I=Z/Y,ft=Gn()*Y|0;for(let ht=1;ht<L.floors;ht++){let _t=gt(gt(y,z,(ft+.5)*I),W,.5),bt=R+L.gf+L.fh*ht+.2;Fn(K,[_t[0],bt,_t[1]],z,[1.1,.09,.5],{col:H});for(let wt of[-1,1])Fn(K,[_t[0]+z[0]*wt*1.05,bt+.55,_t[1]+z[1]*wt*1.05],z,[.03,.5,.48],{col:[.02,.02,.022],par:[.5,.5,0,0]});let Pt=gt(_t,W,.47);for(let wt=-4;wt<=4;wt++)Fn(K,[Pt[0]+z[0]*wt*.26,bt+.52,Pt[1]+z[1]*wt*.26],z,[.018,.5,.018],{col:[.02,.02,.022],par:[.5,.5,0,0],nobot:!0});Fn(K,[Pt[0],bt+1.03,Pt[1]],z,[1.1,.03,.03],{col:[.02,.02,.022],par:[.5,.5,0,0]})}}return J}let p=m=>{let y=Math.sin(m*91.17)*43758.5;return y-Math.floor(y)};function u(m,y,T,N,C,L,X,D){let J=i.signs,R=D??Gn()*oh.length|0;J.lastS=R;let q=R%2*.5,W=1-(R>>1)/12,Z=W-1/12,w=[T[0],0,T[1]],G=Vn(.7,1.3),S=C/2,z=(H,ot)=>X?[m[0]+y[0]*ot*L,N-H*S,m[1]+y[1]*ot*L]:[m[0]+y[0]*H*S,N+ot*L/2,m[1]+y[1]*H*S],V=J.v({position:z(1,-1),normal:w,uv:[q,Z],aK:G});J.v({position:z(-1,-1),normal:w,uv:[q+.5,Z],aK:G}),J.v({position:z(-1,1),normal:w,uv:[q+.5,W],aK:G}),J.v({position:z(1,1),normal:w,uv:[q,W],aK:G}),J.quad(V,V+1,V+2,V+3)}let d=(m,y)=>y===Oe-1&&m>=4&&m<=6?"barcode":m===2&&y===Oe-1?"radhus":m===0&&(y===2||y===3)?"palace":m===5&&y===1||m===7&&y===3||m===3&&y===3?"park":"block",g=[];for(let m=-1;m<Oe;m++)for(let y=-1;y<=pi;y++){let T=[t(y,m),t(y+1,m),t(y+1,m+1),t(y,m+1)];y===-1&&(T[0]=[T[1][0]-62,T[1][1]],T[3]=[T[2][0]-62,T[2][1]]),y===pi&&(T[1]=[T[0][0]+62,T[0][1]],T[2]=[T[3][0]+62,T[3][1]]),m===-1&&(T[0]=[T[3][0],T[3][1]-62],T[1]=[T[2][0],T[2][1]-62]),m===-1&&y===-1&&(T[2]=gt(T[2],[-9,-9])),m===-1&&y===pi&&(T[3]=gt(T[3],[9,-9]));let N=[r(y,m),o(y+1,m),r(y,m+1),o(y,m)];g.push({i:y,j:m,q:T,w:N,k:s(y,m)&&s(y+1,m+1)?d(y,m):"block"})}for(let m of g){let{i:y,j:T,w:N}=m,C=a(y,T),L=xo(m.q,N),X=Z=>N[(Z+3)%4]>0&&N[Z]>0,D=ah(L,[0,1,2,3].map(Z=>X(Z)?6.5:0),6);m.slab=L;let J=m.k==="park"||m.k==="palace"?Je.grass:Je.paving,R=ah(xo(L,N.map(Z=>Z?.32:0)),[0,1,2,3].map(Z=>X(Z)?6.25:0),6),q=[0,1].map(Z=>L.reduce((w,G)=>w+G[Z],0)/4);if(J===Je.grass){let Z=ah(xo(L,N.map(w=>w?3.6:0)),[0,1,2,3].map(w=>X(w)?6:0),6);for(let w=0;w<R.length;w++){let G=(w+1)%R.length;ii(i.surf,[Nt(R[w],.13),Nt(R[G],.13),Nt(Z[G],.13),Nt(Z[w],.13)],Je.paving)}ii(i.surf,Z.map(w=>Nt(w,.13)),Je.grass)}else ii(i.surf,R.map(Z=>Nt(Z,.13)),J);for(let Z=0;Z<D.length;Z++){let w=(Z+1)%D.length,G=D[Z],S=D[w];ii(i.surf,[Nt(G,.13),Nt(S,.13),Nt(R[w],.13),Nt(R[Z],.13)],Je.kerb);let z=mi(G,S),V=i.surf.n;for(let[H,ot]of[[S,0],[G,0],[G,.13],[S,.13]])i.surf.v({position:Nt(H,ot),normal:[z[0],0,z[1]],aTyp:Je.kerb,aCol:[1,1,1]});i.surf.quad(V,V+1,V+2,V+3)}i.slabs.push(zn(D));let W=xo(L,N.map(Z=>Z?Ju:0));if(m.inn=W,m.ctr=q,m.k==="block"){let Z=[0,1,2,3].map(z=>X(z)?Vn(9,11):0),w=12.5,G=xo(W,N.map(z=>z?w:0)),S=[];for(let z=0;z<4;z++){let V=W[z],H=W[(z+1)%4],ot=un(Ue(H,V)),it=gt(V,ot,Z[z]),et=gt(H,ot,-Z[(z+1)%4]);if(Z[z]){let ht=un(Ue(W[(z+3)%4],V)),_t=gt(V,ht,Z[z]),bt=l();bt.sty!==we.brick&&(bt={sty:we.plaster,col:ds(Qu),bay:2.5,fh:3.6,floors:5,gf:4.4}),h(C,_t,it,it,G[z],bt,!0),S.push(_t)}if(S.push(it),Z[(z+1)%4]===0&&S.push(et),!N[z])continue;let K=G[z],B=G[(z+1)%4],Y=$i(Ue(et,it)),I=Math.max(1,Math.round(Y/Vn(14,19))),ft=[0];for(let ht=1;ht<I;ht++)ft.push((ht+Vn(-.18,.18))/I);ft.push(1);for(let ht=0;ht<I;ht++)h(C,Ae(it,et,ft[ht]),Ae(it,et,ft[ht+1]),Ae(K,B,ft[ht+1]),Ae(K,B,ft[ht]),l())}i.polys.push(zn(S.filter((z,V)=>$i(Ue(z,S[(V+1)%S.length]))>.05),{top:26,solid:!0}))}if(m.k==="barcode"){let[Z,w,G,S]=W,z=3;for(let V=0;V<z;V++){let H=(V+.04)/z,ot=(V+.72+.1*p(y*3+V))/z,it=[52,66,44,72,58,40,63,49,69][((y-4)*3+V)%9],et=[Ae(Z,w,H),Ae(Z,w,ot),Ae(S,G,ot),Ae(S,G,H)],K=ds([Re("#e6e4df"),Re("#1d1e21"),Re("#6b4030"),Re("#d4d2cc"),Re("#3b4a55")]),B={sty:V%3===1?we.glass:we.barcode,col:K,bay:1.35,fh:3.7,floors:it/3.7|0,seed:5e3+y*10+V,base:.1};for(let ht=0;ht<4;ht++)Nn(C,et[ht],et[(ht+1)%4],.1,it,B);qe(C,et.map(ht=>Nt(ht,it)),{col:[.2,.2,.2],up:1,par:[0,.9,0,0]});let Y=Ae(Ae(et[0],et[1],.5),Ae(et[2],et[3],.5),.5);Fn(C,[Y[0],it+1.6,Y[1]],un(Ue(et[1],et[0])),[5,1.6,9],{col:[.25,.26,.28],par:[.4,.5,0,0]}),i.polys.push(zn(et,{top:it,solid:!0}));let I=mi(et[2],et[3]),ft=Ae(et[2],et[3],.5);i.glow.push([ft[0]+I[0]*3,ft[1]+I[1]*3,9,[1,.75,.5],.5])}}if(m.k==="radhus"){let Z=un(Ue(W[1],W[0])),w=[-Z[1],Z[0]],G=gt(q,w,-8),S=(H,ot,it,et,K,B,Y)=>{let I=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ft,ht])=>gt(gt(G,Z,H+ft*it),w,ot+ht*et));for(let ft=0;ft<4;ft++)Nn(C,I[ft],I[(ft+1)%4],.1,K,{sty:B,col:Ua[0],bay:Y,fh:4,floors:K/4|0,seed:7e3+H,base:.1});return qe(C,I.map(ft=>Nt(ft,K)),{col:[.18,.1,.08],up:1}),i.polys.push(zn(I,{top:K,solid:!0})),I};S(0,6,15,12,21,we.brick,3),S(-22,-4,8.5,13,58,we.brick,4.2),S(22,-4,8.5,13,62,we.brick,4.2);let z=gt(gt(G,Z,22),w,9.2);fn(C,0,0,0,0,0,0,3,{col:[0,0,0]});let V=Array.from({length:28},(H,ot)=>{let it=ot/28*6.283;return[z[0]+Z[0]*Math.cos(it)*4.6,50+Math.sin(it)*4.6,z[1]+Z[1]*Math.cos(it)*4.6]});qe(C,V,{col:Re("#ffd9a0"),sty:we.emi,par:[.55,0,0,0]});for(let[H,ot,it]of[[1,3.8,.16],[2.5,2.6,.22]]){let et=[Math.cos(H),Math.sin(H)],K=[-et[1],et[0]],B=gt(z,w,.06),Y=(I,ft)=>[B[0]+Z[0]*(et[0]*ft+K[0]*I),50+et[1]*ft+K[1]*I,B[1]+Z[1]*(et[0]*ft+K[0]*I)];qe(C,[Y(-it,-.5),Y(it,-.5),Y(it,ot),Y(-it,ot)],{col:[.01,.01,.01]})}i.places.push(["R\xE5dhuset",G[0],G[1],48]);for(let H of[-1,1])for(let ot=0;ot<2;ot++)i.trees.push([...gt(gt(q,Z,H*(30-ot*12)),w,27),1])}if(m.k==="park"){let Z=un(Ue(W[1],W[0])),w=[-Z[1],Z[0]],G=y===5;for(let[S,z]of[[Z,w],[w,Z]]){let V=gt(q,S,-60),H=gt(q,S,60);bv(i,W,V,H,z,2.4)}for(let S=0;S<26;S++){let z=gt(gt(q,Z,Vn(-36,36)),w,Vn(-29,29)),V=Ue(z,q),H=Math.abs(V[0]*Z[0]+V[1]*Z[1]),ot=Math.abs(V[0]*w[0]+V[1]*w[1]);H>5&&ot>5&&i.trees.every(it=>Math.hypot(it[0]-z[0],it[1]-z[1])>6)&&i.trees.push([...z,Vn(.85,1.35)])}if(fn(C,q[0],q[1],.13,.9,3.4,3.2,24,{col:[.36,.35,.34]},!0),fn(C,q[0],q[1],.9,1.7,2.1,1.9,24,{col:[.36,.35,.34]},!0),G)for(let S=0;S<9;S++)fn(C,q[0],q[1],1.7+S*1.3,3+S*1.3,1.05-S*.05+S%2*.12,1.05-S*.05,10,{col:[.42,.41,.4]},S===8);else fn(C,q[0],q[1],1.7,4.6,.7,.5,12,{col:[.3,.3,.3]},!0),fn(C,q[0],q[1],4.6,6.6,.45,.25,10,{col:Re("#4f8f7a"),par:[.7,.5,0,0]},!0);i.polys.push(zn(Array.from({length:10},(S,z)=>[q[0]+Math.cos(z*.6283)*3.4,q[1]+Math.sin(z*.6283)*3.4]),{top:14})),i.places.push([G?"Vigelandsparken":y===3?"Studenterlunden":"Sofienbergparken",q[0],q[1],34])}}{let m=t(0,3),y=t(1,3),T=un(Ue(y,m)),N=[-T[1],T[0]],C=gt(m,T,41),L=a(0,3),X=Re("#e3c98d"),D=(R,q,W,Z,w,G={})=>{let S=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([et,K])=>gt(gt(C,T,R+et*W),N,q+K*Z));for(let et=0;et<4;et++)Nn(L,S[et],S[(et+1)%4],.1,w,{sty:we.palace,col:X,bay:3,fh:4.6,floors:3,seed:8001,base:.1,...G});let z=2.4,V=S.map(et=>Nt(et,w)),H=Nt(gt(gt(C,T,R),N,q-Z+W),w+z),ot=Nt(gt(gt(C,T,R),N,q+Z-W),w+z),it={sty:we.metal,col:Re("#50565a"),up:1};qe(L,[V[0],V[1],H],it),qe(L,[V[1],V[2],ot,H],it),qe(L,[V[2],V[3],ot],it),qe(L,[V[3],V[0],H,ot],it);for(let et=0;et<4;et++){let K=S[et],B=S[(et+1)%4],Y=un(Ue(B,K)),I=Ae(K,B,.5),ft=mi(K,B);Fn(L,[I[0]+ft[0]*.3,w-.2,I[1]+ft[1]*.3],Y,[$i(Ue(B,K))/2+.5,.4,.4],{col:[.75,.7,.6]})}i.polys.push(zn(S,{top:w+2,solid:!0}))};D(-8,0,8,42,15),D(-16,-34,14,8,15),D(-16,34,14,8,15);for(let R=-3;R<=3;R++){let q=gt(gt(C,T,5),N,R*3);fn(L,q[0],q[1],5,14,.55,.48,12,{col:[.78,.74,.66]})}{let R=gt(C,T,2.8);Fn(L,[R[0],2.6,R[1]],T,[3,2.5,11],{col:[.72,.68,.58]}),Fn(L,[R[0],14.6,R[1]],T,[3,.7,11],{col:[.78,.74,.66]});let q=gt(C,T,5.8),W=[gt(q,N,-11),gt(q,N,11)];qe(L,[Nt(W[0],15.3),Nt(W[1],15.3),Nt(q,18.6)].reverse(),{col:[.78,.74,.66]}),qe(L,[Nt(W[0],15.3),Nt(q,18.6),Nt(C,18.6),Nt(gt(C,N,-11),15.3)],{sty:we.metal,col:Re("#50565a"),up:1}),qe(L,[Nt(W[1],15.3),Nt(q,18.6),Nt(C,18.6),Nt(gt(C,N,11),15.3)],{sty:we.metal,col:Re("#50565a"),up:1}),i.polys.push(zn([[-1,-1],[1,-1],[1,1],[-1,1]].map(([Z,w])=>gt(gt(C,T,3+Z*3),N,w*11)),{top:19,solid:!0}))}ii(i.marks,[gt(gt(C,T,6),N,-24),gt(gt(C,T,46),N,-9),gt(gt(C,T,46),N,9),gt(gt(C,T,6),N,24)].map(R=>Nt(R,.16)),Je.cobble,[1.25,1.1,.92]);let J=gt(C,T,27);fn(L,J[0],J[1],.13,3.6,1.8,1.4,4,{col:[.34,.33,.32]},!0),fn(L,J[0],J[1],3.6,5.6,.55,.7,8,{col:Re("#4f8f7a"),par:[.7,.5,0,0]},!0),i.polys.push(zn(Array.from({length:8},(R,q)=>[J[0]+Math.cos(q*.785)*1.8,J[1]+Math.sin(q*.785)*1.8]),{top:6}));for(let R=0;R<90;R++){let q=Vn(-32,44),W=Vn(-72,72);if(q>2&&Math.abs(W)<28||Math.abs(W)<48&&q<6)continue;let Z=gt(gt(C,T,q),N,W);Mv(g,Z,5)&&i.trees.every(w=>Math.hypot(w[0]-Z[0],w[1]-Z[1])>6.5)&&i.trees.push([...Z,Vn(.9,1.5)])}for(let R of[-36,-24,-13,13,24,36]){let q=gt(gt(C,T,9),N,R);i.glow.push([q[0],q[1],13,[1,.78,.5],.85])}for(let R of[-1,1])for(let q of[16,34])tf(i,gt(gt(C,T,q),N,R*15),[-N[0]*R,-N[1]*R]);i.places.push(["Slottet",gt(C,T,16)[0],gt(C,T,16)[1],46])}let M=[];for(let m=0;m<=pi;m++){let y=t(m,Oe),T=t(Math.max(0,m-1),Oe),N=t(Math.min(pi,m+1),Oe),C=mi(N,T);M.push([gt(y,C,e(Oe)),gt(y,C,e(Oe)+27)])}{let m=M[0],y=M[pi];M.unshift([[m[0][0]-60,m[0][1]],[m[1][0]-60,m[1][1]]]),M.push([[y[0][0]+60,y[0][1]],[y[1][0]+60,y[1][1]]])}i.coast=M;for(let m=0;m<M.length-1;m++){let[y,T]=M[m],[N,C]=M[m+1],L=un(Ue(T,y)),X=un(Ue(C,N)),D=6;for(let q=0;q<D;q++){let W=q/D,Z=(q+1)/D,w=Ae(y,T,W),G=Ae(N,C,W),S=Ae(N,C,Z),z=Ae(y,T,Z);ii(i.surf,[Nt(w,.13),Nt(G,.13),Nt(S,.13),Nt(z,.13)],q===0||q===D-1?Je.kerb:Je.paving)}for(let[q,W,Z,w,G]of[[y,N,0,.13,Je.kerb],[C,T,-5,.13,Je.quay]]){let S=mi(q,W),z=i.surf.n,V=G===Je.kerb?[W,q]:[W,q],H=(G===Je.kerb,S);for(let[ot,it]of[[V[0],Z],[V[1],Z],[V[1],w],[V[0],w]])i.surf.v({position:Nt(ot,it),normal:[H[0],0,H[1]],aTyp:G,aCol:[1,1,1]});i.surf.quad(z,z+1,z+2,z+3)}ii(i.surf,[Nt(T,-2.7),Nt(C,-2.7),Nt(gt(C,X,60),-9),Nt(gt(T,L,60),-9)],Je.seabed),i.slabs.push(zn([y,N,C,T]));let J=$i(Ue(C,T)),R=Math.floor(J/9);for(let q=0;q<R;q++){let W=gt(Ae(T,C,(q+.5)/R),L,-.7);fn(i.posts,W[0],W[1],.13,.62,.16,.2,8,{col:[.03,.03,.032],par:[.6,.5,0,0]},!0)}}i.land=(m,y)=>{for(let T=0;T<M.length-1;T++){let N=M[T][1],C=M[T+1][1];if(m>=N[0]&&m<=C[0])return y<N[1]+(C[1]-N[1])*(m-N[0])/(C[0]-N[0])}return y<M[0][1][1]},i.minX=t(0,3)[0]-60,i.maxX=t(pi,3)[0]+60;for(let m of[0,1]){let y=t(m?pi:0,Oe),T=t(m?pi:0,Oe-1),N=y[0]+(m?15:-60),C=a(m?pi:-1,Oe),L=[[N,y[1]-12],[N+45,y[1]-12],[N+45,y[1]+33],[N,y[1]+33]];for(let X=0;X<4;X++)Nn(C,L[X],L[(X+1)%4],.1,16,{sty:we.brick,col:Ua[2],bay:3.4,fh:4,floors:4,seed:9e3+m,base:.1});qe(C,L.map(X=>Nt(X,16)),{col:[.2,.18,.17],up:1}),i.polys.push(zn(L,{top:16,solid:!0}))}i.patches=[];{let m=M[6][1],y=M[7][1],T=un(Ue(y,m)),N=[-T[1],T[0]],C=gt(Ae(m,y,.5),N,-1.5),L=a(5,Oe),X=(w,G)=>gt(gt(C,T,w),N,G),D=(w,G,S)=>Nt(X(w,G),S),J=Re("#ece9e2");i.opera={o:C,u:T,v:N};let R=(w,G,S,z,V,H,ot=6)=>{i.patches.push({x0:w,x1:G,z0:S,z1:z,h0:V,k:(H-V)/(z-S)});let it=Math.max(2,Math.round((G-w)/8));for(let et=0;et<ot;et++)for(let K=0;K<it;K++){let B=et/ot,Y=(et+1)/ot,I=w+(G-w)*K/it,ft=w+(G-w)*(K+1)/it,ht=bt=>V+(H-V)*bt,_t=bt=>S+(z-S)*bt;ii(i.surf,[D(I,_t(B),ht(B)),D(ft,_t(B),ht(B)),D(ft,_t(Y),ht(Y)),D(I,_t(Y),ht(Y))],Je.marble)}},q=9.13;R(-20,20,0,20,.14,.14,3),R(-46,-20,0,46,.14,q),R(20,46,0,46,.14,q),R(-46,46,46,62,q,q,2),R(-20,20,20,46,q+.02,q+.02,3),R(-46,46,62,110,q,-4,8);let W=(w,G)=>{let S=[D(w,0,-5),D(w,110,-5),D(w,62,q),D(w,46,q),D(w,0,.14)],z=[T[0]*G,0,T[1]*G],V=i.surf.n;for(let H of G<0?S:[...S].reverse())i.surf.v({position:H,normal:z,aTyp:Je.marble,aCol:[.9,.9,.9]});for(let H=1;H<4;H++)i.surf.tri(V,V+H,V+H+1)};W(-46,-1),W(46,1);for(let w of[-1,1]){let G=X(20*w,20),S=X(20*w,46);w<0?Nn(L,G,S,.1,q,{sty:we.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1}):Nn(L,S,G,.1,q,{sty:we.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1})}Nn(L,X(-20,20),X(20,20),.1,q-.9,{sty:we.glass,col:[.45,.46,.46],bay:1.7,fh:8.4,floors:1,seed:8600,base:.1});{let w=X(0,19.2);Fn(L,[w[0],q-.42,w[1]],T,[20,.45,1.4],{col:J,par:[0,.35,0,0]})}let Z=[[-15,30],[15,30],[15,58],[-15,58]].map(w=>X(...w));for(let w=0;w<4;w++)Nn(L,Z[w],Z[(w+1)%4],q,q+12,{sty:we.metal,col:Re("#c9cbcc"),seed:1});qe(L,Z.map(w=>Nt(w,q+12)),{col:J,up:1}),i.polys.push(zn(Z,{top:q+12,bot:q-1,solid:!0}));{let w=X(0,12);i.glow.push([w[0],w[1],16,[1,.7,.4],.9]),i.places.push(["Operahuset",X(0,30)[0],X(0,30)[1],52])}{let w=M[8][1],G=M[9][1],S=un(Ue(G,w)),z=[-S[1],S[0]],V=gt(Ae(w,G,.42),z,-13),H=44,ot=a(8,Oe),it=[[-13,-8],[13,-8],[13,8],[-13,8]].map(([B,Y])=>gt(gt(V,S,B),z,Y));for(let B=0;B<4;B++)Nn(ot,it[B],it[(B+1)%4],.1,H,{sty:we.barcode,col:Re("#a9b3b5"),bay:2.2,fh:1.6,floors:27,seed:8700,base:.1});let et=it.map(B=>gt(B,S,5)),K={sty:we.glass,col:Re("#8b989c"),par:[2.2,1.6,9,8701]};for(let B=0;B<4;B++){let Y=(B+1)%4;qe(ot,[Nt(it[Y],H),Nt(it[B],H),Nt(et[B],H+16),Nt(et[Y],H+16)],K)}qe(ot,et.map(B=>Nt(B,H+16)),{col:[.3,.3,.3],up:1}),i.polys.push(zn(it,{top:H,solid:!0})),i.places.push(["MUNCH",V[0],V[1],34])}i.places.push(["Barcode",t(5,Oe-1)[0],t(5,Oe-1)[1]+42,60])}let x=40;{let m=i.minX-x,y=i.maxX+x,T=t(4,0)[1]-110,N=24;for(let C=m;C<y;C+=N)for(let L=T;L<Oe*ch+60;L+=N){let X=[[C,L],[C+N,L],[C+N,L+N],[C,L+N]];if(X.every(J=>!i.land(J[0],J[1]+14)))continue;let D=X.map(J=>{let R=J[1];for(let q=0;q<M.length-1;q++){let W=M[q][0],Z=M[q+1][0];J[0]>=W[0]&&J[0]<=Z[0]&&(R=Math.min(R,W[1]+(Z[1]-W[1])*(J[0]-W[0])/(Z[0]-W[0])+4))}return[J[0],R]});ii(i.surf,[D[0],D[1],D[2],D[3]].map(J=>Nt(J,0)),Je.asphalt)}}let f=(m,y,T,N,C,L)=>{let X=mi(m,y);ii(i.marks,[gt(m,X,T),gt(y,X,T),gt(y,X,-T),gt(m,X,-T)].map(D=>Nt(D,N)),C,L)},A=new Set,_=(m,y)=>[m,y].sort().join("|"),v=[];for(let m=1;m<8;m++)v.push([m,1]);for(let m=1;m<4;m++)v.push([8,m]);for(let m=8;m>1;m--)v.push([m,4]);for(let m=4;m>1;m--)v.push([1,m]);v.forEach((m,y)=>A.add(_(m+"",v[(y+1)%v.length]+"")));let F=i.edges=[];for(let m=0;m<=Oe;m++)for(let y=0;y<=pi;y++)y<pi&&r(y,m)&&F.push({a:[y,m],b:[y+1,m],w:r(y,m),row:m,name:mv[m]}),m<Oe&&F.push({a:[y,m],b:[y,m+1],w:o(y,m),col:y,name:gv[y]});for(let m of F){let y=t(...m.a),T=t(...m.b),N=$i(Ue(T,y)),C=un(Ue(T,y)),L=mi(y,T);m.A=y,m.B=T,m.t=C,m.L=N;let X=(m.row!==void 0?n(m.a[0]):e(m.a[1]))+7,D=(m.row!==void 0?n(m.b[0]):e(m.b[1]))+7;m.c0=X,m.c1=D;let J=A.has(_(m.a+"",m.b+""));if(m.row===3){let W=X-4.5,Z=D-4.5,w=6;for(let G=0;G<w;G++)f(gt(y,C,W+(N-W-Z)*G/w),gt(y,C,W+(N-W-Z)*(G+1)/w),m.w-.02,.012,Je.cobble)}else{for(let W=X+2;W<N-D-2;W+=7.5)J||f(gt(y,C,W),gt(y,C,Math.min(W+3.4,N-D)),.07,.014,Je.mark);if(m.row===Oe||m.row===Oe-1)for(let W of[-1,1])f(gt(gt(y,C,X),L,W*(m.w-.45)),gt(gt(T,C,-D),L,W*(m.w-.45)),.06,.014,Je.mark)}for(let[W,Z,w]of[[y,1,X],[T,-1,D]]){let G=gt(W,C,Z*(w-2.2)),S=Math.floor(m.w*2/1);if((m.a[0]*7+m.a[1]*3+(Z>0?1:2))%3&&m.row!==3)for(let V=0;V<S;V++){let H=gt(G,L,(V+.5)/S*2*m.w-m.w);f(gt(H,C,-1.5),gt(H,C,1.5),.25,.016,Je.mark)}let z=gt(W,C,Z*(w+.1));ii(i.marks,[gt(gt(z,L,Z*.1),C,-.2),gt(gt(z,L,Z*(m.w-.3)),C,-.2),gt(gt(z,L,Z*(m.w-.3)),C,.2),gt(gt(z,L,Z*.1),C,.2)].map(V=>Nt(V,.015)),Je.mark)}let R=Math.max(2,Math.round(N/27));for(let W=0;W<R;W++){let Z=gt(y,C,(W+.5)*N/R);if(m.row===Oe||m.row===Oe-1||m.row===3)for(let G of[-1,1]){let S=gt(Z,L,G*(m.w+.7));tf(i,S,[-L[0]*G,-L[1]*G])}else i.lamps.push([Z[0],7.4,Z[1],1]),i.bulbs.push([Z[0],7.35,Z[1],1]),Fn(i.posts,[Z[0],7.62,Z[1]],L,[.34,.14,.34],{col:[.03,.03,.03]}),Fn(i.posts,[Z[0],8,Z[1]],L,[m.w+Ju,.014,.014],{col:[.02,.02,.02]})}if(!J&&m.row!==3&&m.row!==Oe){for(let W of[-1,1])for(let Z=X+5;Z<N-D-5;Z+=5.7)if(Gn()<.42){let w=gt(gt(y,C,Z),L,W*(m.w-1.15)),G=Math.atan2(C[0],C[1])+(W<0?0:Math.PI);i.parked.push([w[0],w[1],G,ds(_v),Gn()])}}if(m.row===3||m.row===Oe||m.col===1||m.col===5)for(let W of[-1,1])for(let Z=X+7;Z<N-D-4;Z+=13.5)m.row,i.trees.push([...gt(gt(y,C,Z),L,W*(m.w+1.25)),Vn(.7,.95)])}{let m=v.map(L=>t(...L)),y=m.length,T=[];for(let L=0;L<y;L++){let X=m[(L+y-1)%y],D=m[L],J=m[(L+1)%y],R=un(Ue(X,D)),q=un(Ue(J,D)),W=R[0]*q[0]+R[1]*q[1]<-.7,Z=W?18:17,w=gt(D,R,Z),G=gt(D,q,Z);for(let S=0;S<=10;S++){let z=S/10;T.push(Ae(Ae(w,D,z),Ae(D,G,z),z))}}let N=[];for(let L=0;L<T.length;L++){let X=T[L],D=T[(L+1)%T.length],J=Math.max(1,Math.round($i(Ue(D,X))/8));for(let R=0;R<J;R++)N.push(Ae(X,D,R/J))}i.tram=N;let C=N.map((L,X)=>{let D=N[(X+N.length-1)%N.length],J=N[(X+1)%N.length];return mi(D,J)});i.tramN=C;for(let L of[-1.75,1.75])for(let X of[-.72,.72])for(let D=0;D<N.length;D++){let J=(D+1)%N.length,R=gt(N[D],C[D],L+X),q=gt(N[J],C[J],L+X),W=.045;ii(i.marks,[gt(R,C[D],W),gt(q,C[J],W),gt(q,C[J],-W),gt(R,C[D],-W)].map(Z=>Nt(Z,.017)),Je.rail),ii(i.marks,[gt(R,C[D],.11),gt(q,C[J],.11),gt(q,C[J],W),gt(R,C[D],W)].map(Z=>Nt(Z,.013)),Je.asphalt,[.35,.35,.35])}for(let L of[-1.75,1.75])for(let X=0;X<N.length;X++){let D=(X+1)%N.length,J=gt(N[X],C[X],L),R=gt(N[D],C[D],L),q=Ae(J,R,.5),W=un(Ue(R,J));Fn(i.posts,[q[0],5.9,q[1]],W,[$i(Ue(R,J))/2,.012,.012],{col:[.02,.02,.02]})}}i.lamps.push(...[-1,1].flatMap(m=>[8,30,52].map(y=>{let{o:T,u:N,v:C}=i.opera,L=gt(gt(T,N,m*45),C,y);return[L[0],.8+y*.17,L[1],.35]})));let P=new _o(16),U=new _o(16);for(let m of i.trees)i.polys.push(zn(Array.from({length:6},(y,T)=>[m[0]+Math.cos(T*1.047)*.22,m[1]+Math.sin(T*1.047)*.22]),{top:6}));for(let m of i.parked){let y=[Math.sin(m[2]),Math.cos(m[2])],T=[y[1],-y[0]],N=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([L,X])=>gt(gt([m[0],m[1]],y,X*2.15),T,L*.88)),C=(N[1][0]-N[0][0])*(N[2][1]-N[0][1])-(N[1][1]-N[0][1])*(N[2][0]-N[0][0]);i.polys.push(zn(C>0?N:N.reverse(),{top:1.4}))}for(let m of i.polys)P.add(m,m.bb,1.5);for(let m of i.slabs)U.add(m,m.bb,.5);let k=i.world={grip:1,dyn:[],patch(m,y,T){let{o:N,u:C,v:L}=i.opera,X=m-N[0],D=y-N[1],J=X*C[0]+D*C[1],R=X*L[0]+D*L[1];if(J<-46||J>46||R<0||R>110)return null;let q=null,W=-99,Z=null,w=99;for(let G of i.patches)if(J>=G.x0&&J<=G.x1&&R>=G.z0&&R<=G.z1){let S=G.h0+G.k*(R-G.z0);S<=T+.55?S>W&&(W=S,q=G):S<w&&(w=S,Z=G)}return k.ph=q?W:w,q||Z},height(m,y,T=0){if(k.patch(m,y,T))return k.ph;for(let N of U.at(m,y)){let C=Fr(N,m,y);if(C<0)return .13*lh(-C/.22,0,1)}return i.land(m,y)?0:-4},gradient(m,y,T){let N=k.patch(m,y,T);if(!N||!N.k)return[0,0];let C=i.opera.v;return[N.k*C[0],N.k*C[1]]},wallNormal(m,y,T,N,C){let L=0,X=0;for(let J=0;J<16;J++){let R=J*.3927,q=Math.cos(R),W=Math.sin(R);k.height(m+q*.9,y+W*.9,T)-T<.55&&(L+=q,X+=W)}let D=Math.hypot(L,X);if(D<.1){let J=Math.hypot(N,C)||1;return[-N/J,-C/J]}return[L/D,X/D]},car(m,y){let T=null,N=C=>{if(C.top>1.5||C.solid)return;let L=Fr(C,m,y);L<1.15&&(!T||L<T.d)&&(T={d:L})};for(let C of P.at(m,y))N(C);for(let C of k.dyn)Math.abs(C.cx-m)<6&&Math.abs(C.cz-y)<6&&N(C);return T},collide(m,y,T,N,C){let L=null,X=(D,J,R)=>{if(C&&!D.solid&&D.top<=1.5||N>D.top-.3||D.bot!==void 0&&N<D.bot)return;let q=Fr(D,m,y);q<T&&(!L||T-q>L.depth)&&(L={nx:D.nrm[D.k][0],nz:D.nrm[D.k][1],depth:T-q,vx:J,vz:R,p:D})};for(let D of P.at(m,y))X(D,0,0);for(let D of k.dyn)Math.abs(D.cx-m)<20&&Math.abs(D.cz-y)<20&&X(D,D.vx,D.vz);return L},solid(m,y,T,N){for(let C of P.at(m,y))if(C.solid&&N<C.top&&!(C.bot!==void 0&&N<C.bot)&&Fr(C,m,y)<T)return!0;return!1}};return i.street=(m,y)=>{let T=null,N=14;for(let C of F){let L=m-C.A[0],X=y-C.A[1],D=L*C.t[0]+X*C.t[1];if(D<-4||D>C.L+4)continue;let J=Math.abs(L*C.t[1]-X*C.t[0]);J<N&&(N=J,T=C)}return T&&T.name},i.cells=g,i.mkPoly=zn,i.H=P,wv(i,g),i}function Mv(i,t,e){return i.some(n=>n.k==="palace"&&Fr(zn(n.inn),t[0],t[1])<-e*.3)}function bv(i,t,e,n,s,r){let o=zn(t),a=0,c=1,l=Ue(n,e);for(let u=0;u<4;u++){let d=o.nrm[u],g=o.pts[u],M=l[0]*d[0]+l[1]*d[1],x=(g[0]-e[0])*d[0]+(g[1]-e[1])*d[1];if(Math.abs(M)<1e-6)continue;let f=x/M;M>0?c=Math.min(c,f):a=Math.max(a,f)}let h=gt(e,l,a),p=gt(e,l,c);ii(i.marks,[gt(h,s,r),gt(p,s,r),gt(p,s,-r),gt(h,s,-r)].map(u=>Nt(u,.15)),Je.paving)}function tf(i,t,e){let n=i.posts,s={col:[.025,.027,.03],par:[.7,.45,0,0]};fn(n,t[0],t[1],.1,.8,.11,.09,8,s),fn(n,t[0],t[1],.8,7.2,.07,.05,8,s);let r=gt(t,e,1.7),o=gt(t,e,.85);Fn(n,[o[0],7.2,o[1]],e,[.9,.035,.035],s),Fn(n,[r[0],7.2,r[1]],e,[.36,.06,.15],s),i.lamps.push([r[0],7.1,r[1],.8]),i.bulbs.push([r[0],7.12,r[1],.8])}function wv(i,t){let e=i.minX-30,n=i.maxX+30,s=i.node(4,0)[1]-95,r=Oe*ch+175,o=1024,a=768,c=(n-e)/o,l=(r-s)/a,h=new Float32Array(o*a*3),p=(F,P,U,k)=>{let m=Math.max(0,(F-U-e)/c|0),y=Math.min(o-1,(F+U-e)/c|0),T=Math.max(0,(P-U-s)/l|0),N=Math.min(a-1,(P+U-s)/l|0);for(let C=T;C<=N;C++)for(let L=m;L<=y;L++){let X=Math.hypot(e+(L+.5)*c-F,s+(C+.5)*l-P);X<U&&k((C*o+L)*3,X)}},u=[1,.66,.34];for(let[F,P,U,k]of i.lamps)p(F,U,24,(m,y)=>{let T=Math.max(P,3),N=k*1.1*T*T*T/Math.pow(y*y+T*T,1.5)*(1-(y/24)**2);for(let C=0;C<3;C++)h[m+C]+=N*u[C]});for(let[F,P,U,k,m]of i.glow)p(F,P,U+3,(y,T)=>{let N=m*(1-T/(U+3))**1.6;for(let C=0;C<3;C++)h[y+C]+=N*k[C]});let d=4,g=o/d,M=a/d,x=new Float32Array(g*M),f=new Float32Array(g*M);for(let F of i.polys)if(F.top>8){let P=Math.max(0,(F.bb[0]-e)/c/d|0),U=Math.min(g-1,(F.bb[2]-e)/c/d|0),k=Math.max(0,(F.bb[1]-s)/l/d|0),m=Math.min(M-1,(F.bb[3]-s)/l/d|0);for(let y=k;y<=m;y++)for(let T=P;T<=U;T++)Fr(F,e+(T+.5)*c*d,s+(y+.5)*l*d)<0&&(x[y*g+T]=Math.max(x[y*g+T],F.top))}for(let F of i.trees){let P=(F[0]-e)/c/d|0,U=(F[1]-s)/l/d|0;P>=0&&U>=0&&P<g&&U<M&&(x[U*g+P]=Math.max(x[U*g+P],4.5))}for(let F=0;F<M;F++)for(let P=0;P<g;P++){if(x[F*g+P]>8){f[F*g+P]=-1;continue}let U=0;for(let k=0;k<12;k++){let m=Math.cos(k*.5236),y=Math.sin(k*.5236),T=0;for(let N=1;N<13;N++){let C=P+m*N|0,L=F+y*N|0;if(C<0||L<0||C>=g||L>=M)break;T=Math.max(T,x[L*g+C]/(N*c*d))}U+=1/(1+T*T)}f[F*g+P]=U/12}for(let F=0;F<5;F++){let P=f.slice();for(let U=1;U<M-1;U++)for(let k=1;k<g-1;k++)if(P[U*g+k]<0){let m=0,y=0;for(let T=-1;T<=1;T++)for(let N=-1;N<=1;N++){let C=P[(U+T)*g+k+N];C>=0&&(m+=C,y++)}y&&(f[U*g+k]=m/y)}}let A=new Uint16Array(o*a*4),_=Ou.toHalfFloat;for(let F=0;F<a;F++)for(let P=0;P<o;P++){let U=F*o+P,k=lh((P+.5)/d-.5,0,g-1.001),m=lh((F+.5)/d-.5,0,M-1.001),y=k|0,T=m|0,N=k-y,C=m-T,L=(X,D)=>Math.max(.3,f[Math.min(M-1,D)*g+Math.min(g-1,X)]);for(let X=0;X<3;X++)A[U*4+X]=_(Math.min(6,h[U*3+X]));A[U*4+3]=_((L(y,T)*(1-N)+L(y+1,T)*N)*(1-C)+(L(y,T+1)*(1-N)+L(y+1,T+1)*N)*C)}let v=new Gs(A,o,a,li,Ui);v.minFilter=v.magFilter=mn,v.needsUpdate=!0,i.map=v,i.mapRect=new Be(e,s,1/(n-e),1/(r-s))}var Mo=`
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec3 h23(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`,Fi=Mo+`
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
`,Es=`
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
`;var nf=new Uint8Array(65536);function Sv(){let i=nf,t=1234567;for(let n=0;n<i.length;n++)t=t*48271%2147483647,i[n]=t>>8&255;let e=new Gs(i,256,256,go);return e.wrapS=e.wrapT=ws,e.minFilter=e.magFilter=mn,e.needsUpdate=!0,e}var Wn={};for(let[i,t]of Object.entries({uSunDir:new Q(0,1,0),uSunCol:new ce,uZen:new ce,uHor:new ce,uGlow:new ce,uGnd:new ce,uRim:new ce,uTime:0,uLamp:1,uWet:1,uCaus:1,uLit:.4,uShNear:null,uShFar:null,uShNearM:new he,uShFarM:new he,uCity:null,uCityR:new Be,uHeadP:new Q,uHeadD:new Q(0,0,1),uHeadC:new ce,uTailP:new Q,uTailC:new ce,uRefl:null,uReflM:new he,uOpera:new Be,uBrake:0,uStars:0,uNoise:Sv()}))Wn[i]={value:t};var Ks=[.6,.655],Ev=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,c)=>nf[(c&255)*256+(a&255)]/255;return(o(e,n)*(1-s)+o(e+1,n)*s)*(1-r)+(o(e,n+1)*(1-s)+o(e+1,n+1)*s)*r};function uh(i,t){let e=i*.16+7.3,n=t*.16+7.3,s=.5,r=0;for(let a=0;a<4;a++)r+=s*Ev(e,n),[e,n]=[1.6*e-1.2*n,1.2*e+1.6*n],s*=.5;let o=Math.min(1,Math.max(0,(r-Ks[0])/(Ks[1]-Ks[0])));return o*o*(3-2*o)}var gi=i=>new wn({glslVersion:Ii,...i,uniforms:{...Wn,...i.uniforms||{}}}),vi=`layout(location=0) out vec4 oCol;
`;function sf(i){return gi({uniforms:{pA:{value:i.plaster.a},pB:{value:i.plaster.b},bA:{value:i.brick.a},bB:{value:i.brick.b},tA:{value:i.tile.a},tB:{value:i.tile.b}},vertexShader:Es+`in vec3 aCol; in vec4 aPar; in float aSty; out vec3 vW,vN,vC; out vec2 vUv; flat out vec4 vP; flat out float vS;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vUv=uv; vC=aCol; vP=aPar; vS=aSty; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Fi+vi+`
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
`;function fh(i){let t={};for(let[e,n]of[["a","asphalt"],["p","paving"],["c","cobble"]])t[e+"A"]={value:i[n].a},t[e+"B"]={value:i[n].b};return gi({uniforms:t,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:0,vertexShader:Es+`in float aTyp; in vec3 aCol; out vec3 vW,vN,vC; flat out float vT;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vT=aTyp; vC=aCol; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Fi+rf+vi+`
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
        float pud=smoothstep(${Ks[0]},${Ks[1]},low+(.5-hgt)*.16)*pk; float damp_=max(wetK*smoothstep(.25,.6,low+.15),smoothstep(${(Ks[0]-.09).toFixed(3)},${Ks[0]},low)*pk*.9);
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
      }`})}function of(){return gi({transparent:!0,depthWrite:!0,vertexShader:"in float aD; out vec3 vW; out float vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vD=aD; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:Fi+rf+vi+`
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
      }`,blending:Zl,blendSrc:Kl,blendDst:ro})}function af(i){return gi({side:Dn,uniforms:{tL:{value:i}},vertexShader:Es+`in float aR; uniform float uTime; out vec3 vW,vN; out vec2 vUv; out float vR,vI;
      void main(){ vec4 w=wpos(); 
        #ifdef USE_INSTANCING
          vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071);
        #else
          vI=0.;
        #endif
        w.xz+=sin(uTime*1.7+w.x*.7+w.y*2.+aR*6.)*.035*(w.y*.2); vW=w.xyz; vN=wnrm(normal); vUv=uv; vR=aR; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Fi+vi+`in vec3 vW,vN; in vec2 vUv; in float vR,vI; uniform sampler2D tL;
      void main(){ vec4 t=texture(tL,vUv); if(t.a<.42) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
        Surf s; vec3 au=mix(vec3(.55,.30,.045),vec3(.62,.42,.07),vR); vec3 gr=mix(vec3(.10,.16,.03),vec3(.2,.24,.05),vR); s.alb=mix(gr,au,smoothstep(.25,.75,vI+.25*(vR-.5)))*(.35+.75*t.r)*(.55+.45*smoothstep(-.9,.6,N.y)); s.n=N; s.rough=.75; s.metal=0.; s.ao=.55+.45*vR; s.spec=.6; s.emi=vec3(0.);
        vec3 c=shade(s,vW,vec3(0,1,0),V,vec3(0.),0.,.25); float bk=pow(max(dot(-V,uSunDir),0.),3.); c+=s.alb*uSunCol*(.10+bk*.5)*sunShadow(vW,vec3(0,1,0));
        oCol=vec4(c,1.); }`})}function cf(i){return gi({side:Dn,uniforms:{tL:{value:i}},vertexShader:Es+"out vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:vi+"in vec2 vUv; uniform sampler2D tL; void main(){ if(texture(tL,vUv).a<.42) discard; oCol=vec4(1.); }"})}var Na=(i={},t)=>gi({defines:i,uniforms:t?{uB:t}:{},side:Dn,vertexShader:Es+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:vi+"void main(){ oCol=vec4(1.); }"});function lf(){return gi({side:Hn,depthWrite:!1,vertexShader:"out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:Fi+vi+`in vec3 vD; uniform float uStars; uniform vec4 uCloud;
      void main(){ vec3 d=normalize(vD); vec3 c=skyGrad(d); float s=max(dot(d,uSunDir),0.);
        if(d.y>.01){ vec2 p=d.xz/(d.y+.12)*1.15; float t=uTime*.006; float n=fbm(p*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float cl=smoothstep(uCloud.x,uCloud.x+.32,n)*smoothstep(.01,.16,d.y);
          float n2=fbm((p+normalize(uSunDir.xz)*.22)*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float lit=clamp(.5+(n-n2)*3.2,0.,1.);
          vec3 cc=mix(uZen*.55+uHor*.28,uGlow*1.05+uHor*.6,lit*(.35+.65*pow(s,1.5))); cc+=uGlow*pow(s,14.)*(1.-cl)*.9; c=mix(c,cc,cl*uCloud.y);
          vec2 g=floor(d.xz/(d.y+.3)*190.); float st=step(.9965,h21(g)); c+=st*uStars*(1.-cl)*h21(g+3.)*(.6+.4*sin(uTime*3.+h21(g)*40.)); }
        c+=uSunCol*smoothstep(.99955,.99985,dot(d,uSunDir))*uCloud.z*1.6;
        oCol=vec4(min(c,vec3(40.)),1.); }`,uniforms:{uCloud:Wn.uCloud||(Wn.uCloud={value:new Be(.42,.8,1,0)})}})}function hf(){return gi({vertexShader:"in vec3 aCol; out vec3 vW,vN,vC; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vC=aCol; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Fi+vi+`in vec3 vW,vN,vC; void main(){ vec3 N=normalize(vN+ (vec3(tnoise(vW.xz*.09),.5,tnoise(vW.zx*.11))-.5)*1.1); float n=fbm(vW.xz*.05); vec3 al=vC*(.5+n);
      vec3 c=al*(envDiff(N)+uSunCol/PI*max(dot(N,uSunDir),0.)); vec2 g=floor(vW.xz/14.); float li=step(.975,h21(g))*step(vW.y,120.)*step(length(fract(vW.xz/14.)-.5),.28); c+=li*vec3(1.,.6,.3)*uLamp*1.6*step(.12,vC.g+.1); oCol=vec4(c,1.); }`})}function uf(i){return gi({uniforms:{tS:{value:i}},vertexShader:"in float aK; out vec2 vUv; out float vK; void main(){ vUv=uv; vK=aK; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:vi+"in vec2 vUv; in float vK; uniform sampler2D tS; uniform float uLamp; void main(){ vec3 t=texture(tS,vUv).rgb; vec3 g=textureLod(tS,vUv,4.).rgb; oCol=vec4(t*t*(1.6+4.2*uLamp)*vK+g*.25*uLamp+vec3(.012),1.); }"})}function ff(){return gi({vertexShader:Es+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:vi+"uniform float uLamp; void main(){ oCol=vec4(vec3(1.,.72,.42)*(.4+uLamp*15.),1.); }"})}function Tv(){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,512),t.strokeStyle=t.fillStyle="#fff",t.lineWidth=34,t.lineJoin="round",t.lineCap="butt";let e={D:[[[0,0],[70,0],[100,30],[100,130],[70,160],[0,160],[0,48]]],A:[[[0,160],[0,40],[32,0],[100,0],[100,160]],[[0,98],[100,98]]],I:[[[0,0],[0,160]]],N:[[[0,160],[0,0],[68,0],[100,34],[100,160]]],E:[[[104,0],[24,0],[0,24],[0,136],[24,160],[104,160]],[[0,80],[92,80]]],S:[[[104,0],[24,0],[0,22],[0,58],[22,80],[78,80],[100,102],[100,138],[76,160],[-4,160]]]},n=40;t.setTransform(1,0,-.1,1,24,48);for(let r of"DAINESE"){for(let o of e[r])t.beginPath(),o.forEach((a,c)=>t[c?"lineTo":"moveTo"](n+a[0],a[1])),t.stroke();n+=r==="I"?44:146}t.setTransform(1,0,0,1,0,256),t.beginPath(),t.moveTo(10,34),t.quadraticCurveTo(128,78,246,34),t.quadraticCurveTo(206,150,128,236),t.quadraticCurveTo(50,150,10,34),t.fill(),t.fillStyle="#000";for(let r of[-1,1])t.beginPath(),t.moveTo(128+r*74,74),t.quadraticCurveTo(128+r*40,92,128+r*12,92),t.lineTo(128+r*12,190),t.quadraticCurveTo(128+r*22,132,128+r*74,74),t.fill();let s=new Ws(i);return s.colorSpace=Gi,s.anisotropy=8,s.wrapS=s.wrapT=os,s.generateMipmaps=!0,s.minFilter=ci,s}function bo(i={}){return gi({defines:i,vertexShader:Es+`in vec3 aCol; in vec4 aMat; in float aAO; out vec3 vW,vN,vC,vL; out float vA; flat out vec4 vM; out vec2 vUv;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vC=aCol; vM=aMat; vA=aAO; vL=position; vUv=uv;
        #ifdef SKIN
          vL=aRest;
        #endif
        #ifdef USE_INSTANCING_COLOR
          if(int(aMat.w+.5)==4) vC=instanceColor;
        #endif
        gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Fi+vi+`in vec3 vW,vN,vC,vL; in float vA; flat in vec4 vM; in vec2 vUv; uniform float uBrake; uniform float uKick; uniform sampler2D tLogo;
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
        s.n=N; vec3 c=shade(s,vW,gn,V,vec3(0.),0.,kick); oCol=vec4(min(c,vec3(45.)),1.); }`,uniforms:{uKick:{value:1},tLogo:{value:i.RIDER?Tv():null},...i.SKIN?{uB:{value:Array.from({length:10},()=>new he)}}:{}}})}function df(){return gi({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"in float aA; in float aS; out float vA,vS; out vec2 vP; void main(){ vA=aA; vS=aS; vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Mo+vi+"in float vA,vS; in vec2 vP; void main(){ float t=.7+.5*vnoise(vP*22.); oCol=vec4(vec3(.004),clamp(vA*t*smoothstep(1.,.65,abs(vS)),0.,.82)); }"})}function pf(){return gi({transparent:!0,depthWrite:!1,vertexShader:"in vec4 iP; in vec4 iQ; out vec2 vU; out float vA,vK; out vec3 vW; void main(){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iQ.y),s=sin(iQ.y); vec2 p=mat2(c,s,-s,c)*position.xy; vW=iP.xyz+(R*p.x+U*p.y)*iP.w; vU=position.xy; vA=iQ.x; vK=iQ.z; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Fi+vi+`in vec2 vU; in float vA,vK; in vec3 vW; void main(){ float r=length(vU); float n=fbm(vU*1.9+vK*37.); float a=smoothstep(1.,.1,r+(n-.5)*.9)*vA; if(a<.004) discard; vec4 cm=cityMap(vW,vec3(0.)); vec3 V=normalize(cameraPosition-vW); float ph=.35+1.4*pow(max(dot(-V,uSunDir),0.),4.);
      vec3 L=vW-uHeadP; vec3 c=envDiff(vec3(0,1,0))*cm.a*.75+cm.rgb*uLamp*.4+uSunCol*.16*ph*sunShadow(vW,vec3(0,1,0))+uTailC*.3/(.4+dot(vW-uTailP,vW-uTailP)); oCol=vec4(c*(.75+.4*n),a); }`})}var za=Math.min,Oa=Math.max,$s=Math.abs,gf=Math.hypot,zr=(i,t=0,e=1)=>za(e,Oa(t,i)),Fa=(i,t,e)=>i+(t-i)*e,je=(i,t,e)=>{let n=zr((e-i)/(t-i));return n*n*(3-2*n)},Rv=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),ps=i=>{let t=i-Math.floor(i),e=1-$s(2*t-1);return e*Math.sqrt(e)},Jn=10,mf=new Float64Array(5);function Or(i,t){let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=je(0,1,(t-n[0])/(s[0]-n[0]))*.5+zr((t-n[0])/(s[0]-n[0]))*.5;for(let o=0;o<5;o++)mf[o]=Fa(n[o+1]||0,s[o+1]||0,r);return mf}function kr(i,t,e,n){let s=e[0],r=t-e[4],o=r>0?e[1]:e[2],a=$s(i-e[3])/s,c=$s(r)/o,l=(a**n+c**n)**(1/n);return l<.001?-za(s,o):(l-1)/gf((a/l)**(n-1)/s,(c/l)**(n-1)/o)}var Cv=[[-.06,.139,.102,.098],[.02,.14,.1,.096],[.09,.143,.104,.1],[.17,.163,.11,.112],[.25,.184,.114,.122],[.31,.192,.108,.122],[.36,.178,.092,.112],[.42,.13,.075,.09]],Pv=[[-.11,.118,.085,.105],[-.05,.137,.098,.104],[.03,.14,.1,.116],[.09,.142,.1,.102],[.15,.134,.1,.097]],Iv=i=>.045*Math.sqrt(zr((i-.165)/.16))+.006*je(.3,.44,i);function Lv(i,t,e){let n=kr(i,e,Or(Cv,t),3.1);n=an(n,t-(.405-.3*Oa(0,i-.05)),.035),n=an(n,-(t+.07),.02),n=$e(n,Cn(i-.15+(t-.23)*-.22,t-.215,e+.05,.036,.115,.052,.026),.035);{let a=i-.092,c=e+.103,l=.94*a-.34*c,h=.34*a+.94*c;n=$e(n,Cn(l,t-.292,h,.062,.078,.018,.014),.034)}n=$e(n,Cn(i-.078,t-.262,e-.094,.074,.052,.022,.016),.024),n=$e(n,ka(i,t,e,[.03,.44,-.016],[.178,.372,-.022],.05,.042),.04),n=$e(n,ka(i,t,e,[0,.36,-.012],[0,.474,.014],.072,.065),.035);let s=e<0?1:0;return n-=s*(.005*je(.007,-.003,i-Iv(t))*je(.15,.17,t)*je(.47,.44,t)),n+=s*.0065*Rv(i,0,.02)*je(.16,.1,t)*je(0,.04,t),n-=.0048*ps((t*1.25+e*.9)*21)*je(.075,.125,i)*je(.02,.06,t)*je(.2,.13,t),n-=(1-s)*.0042*ps((t-i*.7)*20)*je(.03,.08,t)*je(.21,.15,t),n}function Dv(i,t,e){let n=kr(i,e,Or(Pv,t),2.8);n=an(n,t-.16,.02),n=an(n,-(t+.092),.03);let s=je(0,-.05,e);return n=$e(n,Ba(i-.056,t+.02,e+.04,.064,.092,.062),.07),n=$e(n,ka(i,t,e,[.05,.055,-.044],[.086,-.04,-.03],.04,.046),.06),n-=s*.0022*ps((t-i*.9)*17)*je(-.03,-.07,t),n-=.0045*ps((t+i*.8)*19)*(e>0?1:0)*je(-.09,-.04,t)*je(.09,.04,t),n}var Uv=[[-.06,.052,.054,.056],[0,.064,.06,.064],[.05,.066,.06,.066],[.11,.056,.055,.06],[.17,.05,.054,.056],[.23,.046,.048,.05],[.3,.044,.044,.046]];function Nv(i,t,e){let n=kr(i,e,Or(Uv,t),2.7);return n=an(n,-(t+.058),.035),n=an(n,t-.312,.025),n=$e(n,Cn(i-.026,t-.03,e+.002,.046,.06,.05,.024),.022),n=$e(n,Cn(i,t-.15,e-.026,.03,.055,.026,.018),.02),n=$e(n,Cn(i-.008,t-.14,e+.036,.03,.06,.022,.016),.02),n-.005*ps((t+e*.5)*21)*je(.17,.21,t)*je(.3,.27,t)*(e>0?1:.35)}var Fv=[[-.04,.044,.044,.046],[.02,.048,.046,.05],[.07,.05,.047,.05],[.13,.043,.042,.044],[.2,.034,.035,.035],[.27,.03,.032,.031]];function zv(i,t,e){let n=kr(i,e,Or(Fv,t),2.7);return n=an(n,-(t+.044),.03),n=an(n,t-.268,.01),n=$e(n,Cn(i-.012,t-.07,e+.01,.038,.072,.034,.02),.02),n-.005*ps((t-e*.6)*21)*je(0,.03,t)*je(.11,.07,t)*(e>0?1:0)}var Ov=[[-.08,.07,.078,.08],[0,.081,.086,.088],[.1,.089,.09,.09,0,.002],[.2,.08,.086,.078,0,.004],[.29,.067,.072,.066,0,.003],[.37,.058,.062,.058],[.47,.054,.058,.052]];function kv(i,t,e){let n=kr(i,e,Or(Ov,t),2.7);return n=an(n,-(t+.085),.04),n=an(n,t-.47,.03),n=$e(n,Cn(i-.034,t-.19,e-.03,.042,.13,.046,.026),.022),n=$e(n,Cn(i+.028,t-.27,e-.04,.03,.065,.034,.02),.022),n=$e(n,Cn(i,t-.428,e-.012,.052,.046,.05,.022),.018),n-.006*ps((t-e*.9)*17)*je(-.03,.01,t)*je(.12,.06,t)*(e>0?1:.3)-.005*ps((t+e*.5)*19)*(e<0?1:0)*je(.3,.34,t)*je(.45,.42,t)}var Bv=[[-.05,.05,.05,.046],[.02,.055,.052,.052],[.09,.056,.048,.066,0,-.004],[.15,.055,.046,.07,0,-.006],[.22,.049,.044,.058,0,-.004],[.3,.044,.044,.046],[.36,.044,.044,.046]];function Hv(i,t,e){let n=kr(i,e,Or(Bv,t),2.6);return n=an(n,-(t+.052),.03),n=an(n,t-.345,.01),n=$e(n,an(Cn(i,t-.115,e-.03,.036,.115,.026,.01),$s(i)*.8+e-.074,.006),.014),n=$e(n,Cn(i+.018,t-.125,e+.044,.026,.07,.026,.018),.02),n-.005*ps((t-e*.7)*19)*je(.01,.04,t)*je(.1,.07,t)*(e<0?1:0)}function vf(i,t,e=.01){let n=[0,1,2,4,6,8].map(K=>i[K].clone().invert().elements),s=new Float64Array(6),r=[Dv,Lv,Nv,zv,kv,Hv],o=[[-.05,.1,.235],[.02,.44,.275],[0,.28,.115],[0,.25,.085],[0,.43,.145],[0,.34,.11]],a=new Float64Array(6),c=(K,B,Y)=>{let I=$s(K),ft=9;for(let wt=0;wt<6;wt++){let E=n[wt],b=o[wt],tt=E[0]*I+E[4]*B+E[8]*Y+E[12],st=E[1]*I+E[5]*B+E[9]*Y+E[13],dt=E[2]*I+E[6]*B+E[10]*Y+E[14],rt=st-zr(st,b[0],b[1]);a[wt]=Math.sqrt(tt*tt+rt*rt+dt*dt)-b[2],ft=za(ft,a[wt]+.16)}let ht=9;for(let wt=0;wt<6;wt++){if(a[wt]>ht+.07||a[wt]>ft+.07){s[wt]=a[wt];continue}let E=n[wt],b=E[0]*I+E[4]*B+E[8]*Y+E[12],tt=E[1]*I+E[5]*B+E[9]*Y+E[13],st=E[2]*I+E[6]*B+E[10]*Y+E[14];s[wt]=wt<2?r[wt]($s(b),tt,st):r[wt](-b,tt,st),s[wt]<ht&&(ht=s[wt])}let _t=$e(s[0],s[1],.045),bt=$e(s[2],s[3],.026),Pt=$e(s[4],s[5],.02);return _t=$e(_t,Pt,.034),za($e(_t,s[2],.04),bt)},l=[-.46,.22,-.62],h=[.46,1.5,.42],p=[0,1,2].map(K=>Math.ceil((h[K]-l[K])/e/4)*4+1),[u,d,g]=p,M=new Float32Array(u*d*g).fill(1),x=new Int32Array(u*d*g).fill(-1),f=(K,B,Y)=>(Y*d+B)*u+K,A=e*3.47*1.25+.012,_=new Uint8Array((u-1>>2)*(d-1>>2)*(g-1>>2)),v=u-1>>2,F=d-1>>2,P=new Uint8Array(M.length);for(let K=0;K<g-1;K+=4)for(let B=0;B<d-1;B+=4)for(let Y=u-5;Y>=0;Y-=4){if(Y+4<=u>>1){let ht=_[((K>>2)*F+(B>>2))*v+(u-5-Y>>2)];_[((K>>2)*F+(B>>2))*v+(Y>>2)]=ht;for(let _t=K;_t<=K+4;_t++)for(let bt=B;bt<=B+4;bt++)for(let Pt=Y;Pt<=Y+4;Pt++){let wt=f(Pt,bt,_t);P[wt]||(M[wt]=M[f(u-1-Pt,bt,_t)],ht&&(P[wt]=1))}continue}let I=c(l[0]+(Y+2)*e,l[1]+(B+2)*e,l[2]+(K+2)*e),ft=$s(I)<A;_[((K>>2)*F+(B>>2))*v+(Y>>2)]=ft?1:0;for(let ht=K;ht<=K+4;ht++)for(let _t=B;_t<=B+4;_t++)for(let bt=Y;bt<=Y+4;bt++){let Pt=f(bt,_t,ht);P[Pt]||(ft?(M[Pt]=c(l[0]+bt*e,l[1]+_t*e,l[2]+ht*e),P[Pt]=1):M[Pt]=I)}}let U=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],k=new Float32Array(8),m=[],y=[],T=[],N=[],C=e*.45,L=[],X=[0,1,3,2,5,4,7,6,9,8];for(let K=0;K<g-1;K++)for(let B=0;B<d-1;B++)for(let Y=u-2;Y>=0;Y--){if(Y<u-1>>1){let ct=x[f(u-2-Y,B,K)];if(ct>=0){x[f(Y,B,K)]=m.length;let St=m[ct],Rt=y[ct];m.push([-St[0],St[1],St[2]]),y.push([-Rt[0],Rt[1],Rt[2]]),T.push(T[ct]),N.push(Float32Array.from(X,qt=>N[ct][qt]))}continue}if(!_[((K>>2)*F+(B>>2))*v+(Y>>2)])continue;let I=0;for(let ct=0;ct<8;ct++)k[ct]=M[f(Y+(ct&1),B+(ct>>1&1),K+(ct>>2))],k[ct]<0&&(I|=1<<ct);if(I===0||I===255)continue;let ft=0,ht=0,_t=0,bt=0;for(let[ct,St]of U)if(k[ct]<0!=k[St]<0){let Rt=k[ct]/(k[ct]-k[St]);ft+=Fa(ct&1,St&1,Rt),ht+=Fa(ct>>1&1,St>>1&1,Rt),_t+=Fa(ct>>2,St>>2,Rt),bt++}ft=l[0]+(Y+ft/bt)*e,ht=l[1]+(B+ht/bt)*e,_t=l[2]+(K+_t/bt)*e;let Pt=0,wt=0,E=0,b=1;for(let ct=0;ct<2&&(Pt=c(ft+C,ht,_t)-c(ft-C,ht,_t),wt=c(ft,ht+C,_t)-c(ft,ht-C,_t),E=c(ft,ht,_t+C)-c(ft,ht,_t-C),b=gf(Pt,wt,E)||1,!ct);ct++){let St=zr(c(ft,ht,_t)/(b/(2*C)),-e*.6,e*.6);ft-=Pt/b*St,ht-=wt/b*St,_t-=E/b*St}Pt/=b,wt/=b,E/=b;let tt=0,st=1;for(let ct of[.014,.035,.07,.12])tt+=Oa(0,ct-c(ft+Pt*ct,ht+wt*ct,_t+E*ct))/ct*st,st*=.75;c(ft,ht,_t);let dt=ft>=0?0:1,rt=new Float32Array(Jn),Tt=[0,1,2+dt,4+dt,6+dt,8+dt],ut=0;for(let ct=1;ct<6;ct++)s[ct]<s[ut]&&(ut=ct);let yt=[[0,1,4],[1,0,2],[2,1,3],[3,2],[4,0,5],[5,4]][ut],Ct=0;for(let ct of yt){let St=Math.exp(-(s[ct]-s[ut])/.012);rt[Tt[ct]]=St,Ct+=St}for(let ct=0;ct<Jn;ct++)rt[ct]/=Ct;x[f(Y,B,K)]=m.length,m.push([ft,ht,_t]),y.push([Pt,wt,E]),T.push(zr(1-tt*.4,.12,1)),N.push(rt)}let D=(K,B,Y,I)=>{K<0||B<0||Y<0||I<0||L.push([K,B,Y],[K,Y,I])},J=(K,B,Y,I,ft)=>ft?D(K,I,Y,B):D(K,B,Y,I);for(let K=1;K<g-1;K++)for(let B=1;B<d-1;B++)for(let Y=1;Y<u-1;Y++){let I=x[f(Y,B,K)];if(I<0)continue;let ft=M[f(Y,B,K)]<0;ft!==M[f(Y+1,B,K)]<0&&J(I,x[f(Y,B-1,K)],x[f(Y,B-1,K-1)],x[f(Y,B,K-1)],!ft),ft!==M[f(Y,B+1,K)]<0&&J(I,x[f(Y,B,K-1)],x[f(Y-1,B,K-1)],x[f(Y-1,B,K)],!ft),ft!==M[f(Y,B,K+1)]<0&&J(I,x[f(Y-1,B,K)],x[f(Y-1,B-1,K)],x[f(Y,B-1,K)],!ft)}let R=m.length,q=[];{let K=new Set;for(let B of L)for(let Y=0;Y<3;Y++){let I=B[Y],ft=B[(Y+1)%3],ht=I<ft?I*R+ft:ft*R+I;K.has(ht)||(K.add(ht),q.push(I,ft))}}let W=new Float32Array(R*Jn),Z=new Float32Array(R*Jn);N.forEach((K,B)=>W.set(K,B*Jn));let w=new Float32Array(R).fill(1);for(let K of q)w[K]++;for(let K=0;K<14;K++){Z.set(W);for(let B=0;B<q.length;B+=2){let Y=q[B]*Jn,I=q[B+1]*Jn;for(let ft=0;ft<Jn;ft++)Z[Y+ft]+=W[I+ft],Z[I+ft]+=W[Y+ft]}for(let B=0;B<R;B++){let Y=1/w[B];for(let I=0;I<Jn;I++)Z[B*Jn+I]*=Y}[W,Z]=[Z,W]}let S=N.map((K,B)=>W.subarray(B*Jn,(B+1)*Jn)).map(K=>{let B=[...K.keys()].sort((I,ft)=>K[ft]-K[I]).slice(0,4),Y=B.reduce((I,ft)=>I+K[ft],0);return[B,B.map(I=>K[I]/Y)]}),z=N.map(K=>K.indexOf(Oa(...K))),V=new Ke({...On,aRest:3,aBi:4,aBw:4}),H=new Map,ot=i.map(K=>K.clone().invert()),it=new Q,et=(K,B)=>{let Y=K*16+B,I=H.get(Y);if(I!==void 0)return I;it.set(...m[K]).applyMatrix4(ot[B]);let ft=t(B);return I=V.v({position:m[K],normal:y[K],uv:[0,0],aCol:ft[0],aMat:ft[1],aAO:T[K],aRest:[it.x,it.y,it.z],aBi:S[K][0],aBw:S[K][1]}),H.set(Y,I),I};for(let K of L){let B=K.map(I=>z[I]),Y=B[0]===B[1]||B[0]===B[2]?B[0]:B[1];V.tri(...K.map(I=>et(I,Y)))}return{buf:V,field:c,inv:ot}}var zi=Math.hypot,xf=Math.min,Br=Math.max,Ie=i=>(i-185)/430-.677,Ce=i=>(612-i)/430,Va=i=>(i+.677)*430+185,yf=i=>612-i*430;function Hr(i,t=2,e=!0){let n=i.map(s=>[s[0],s[1],s[2]||0]);for(let s=0;s<t;s++){let r=[],o=n.length;for(let a=0;a<(e?o:o-1);a++){let c=n[a],l=n[(a+1)%o];c[2]||!e&&a===0?r.push(c):r.push([c[0]*.75+l[0]*.25,c[1]*.75+l[1]*.25,0]),!l[2]&&(e||a<o-2)?r.push([c[0]*.25+l[0]*.75,c[1]*.25+l[1]*.75,0]):!e&&a===o-2&&r.push(l)}n=r}return n}var _f=i=>i.filter((t,e)=>{let n=i[(e+1)%i.length];return zi(t[0]-n[0],t[1]-n[1])>1e-5}),Vv=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},Gv=(i,t)=>{let e=zi(t[0]-i[0],t[1]-i[1])||1;return[(t[1]-i[1])/e,-(t[0]-i[0])/e]},Ha=(i,t,e,n)=>{let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=(o[t]-e)*n,l=(a[t]-e)*n;if(c>=0&&s.push(o),c>=0!=l>=0){let h=c/(c-l);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s};function ve(i,t,e){let n=e.it??2,s=_f(Hr(t,n).map(_=>[Ie(_[0]),Ce(_[1])]));Vv(s)<0&&s.reverse();let r=s.length,o=typeof e.w=="function"?(_,v)=>e.w(Va(v),yf(_)):()=>e.w,a=typeof e.m=="function"?(_,v)=>e.m(Va(v),yf(_)):()=>e.m,[c,l]=e.bev||[.006,.006],h=e.steps||1,p=e.rim,u=e.side?[e.side]:[1,-1],d=s.map((_,v)=>Gv(_,s[(v+1)%r])),g=s.map((_,v)=>{let F=d[(v+r-1)%r],P=d[v],U=F[0]+P[0],k=F[1]+P[1],m=zi(U,k)||1;U/=m,k/=m;let y=Br(.5,U*P[0]+k*P[1]);return[U,k,1/y,F[0]*P[0]+F[1]*P[1]<.8]}),M=_=>s.map((v,F)=>[v[0]-g[F][0]*g[F][2]*_,v[1]-g[F][1]*g[F][2]*_]),x=(_,v)=>{let P=(o(_+.004,v)-o(_-.004,v))/.008,U=(o(_,v+.004)-o(_,v-.004))/(2*.004),k=zi(1,P,U);return[1/k,-P/k,-U/k]},f=i.idx.length,A=(_,v,F,P,U,k)=>i.v({position:[_*v,F,P],normal:[_*U[0],U[1],U[2]],uv:[P,F],aCol:k[0],aMat:k[1],aAO:1});for(let _ of u){let v=M(c),F=e.h||.016,P=1e9,U=-1e9,k=1e9,m=-1e9;for(let S of v)P=xf(P,S[0]),U=Br(U,S[0]),k=xf(k,S[1]),m=Br(m,S[1]);let y=new Map,T=(S,z)=>{let V=Math.round(S*2e5)+"_"+Math.round(z*2e5),H=y.get(V);return H===void 0&&(H=A(_,o(z,S),z,S,x(z,S),a(z,S)),y.set(V,H)),H},N=Math.ceil((U-P)/F),C=Math.ceil((m-k)/F);for(let S=0;S<N;S++){let z=Ha(Ha(v,0,P+S*F,1),0,P+(S+1)*F,-1);if(!(z.length<3))for(let V=0;V<C;V++){let H=_f(Ha(Ha(z,1,k+V*F,1),1,k+(V+1)*F,-1));if(H.length<3)continue;let ot=H.map(it=>new Lt(it[0],it[1]));for(let it of Ci.triangulateShape(ot,[]))i.idx.push(...it.map(et=>T(H[et][0],H[et][1])))}}let L=S=>{let z=S/h*Math.PI/2;return h===1?{r:c*(1-S),d:l*S}:{r:c*(1-Math.sin(z)),d:l*(1-Math.cos(z)),th:z}},X=(S,z,V,H,ot,it,et)=>{for(let K=0;K<r;K++){let B=(K+1)%r,Y=d[K],I=g[K][3]?Y:g[K],ft=g[B][3]?Y:g[B];if(zi(s[B][0]-s[K][0],s[B][1]-s[K][1])<1e-6)continue;let ht=[[S,z,K,I,ot],[S,z,B,ft,ot],[V,H,B,ft,it],[V,H,K,I,it]].map(([_t,bt,Pt,wt,E])=>A(_,bt(Pt),_t[Pt][1],_t[Pt][0],E(wt,Pt),et(Pt)));i.idx.push(ht[0],ht[1],ht[2],ht[0],ht[2],ht[3])}},D=M(c*.5).map(S=>o(S[1],S[0])),J=s.map(S=>p||a(S[1],S[0])),R=(S,z,V,H)=>{let ot=x(v[z][1],v[z][0]),it=[ot[0]*V,ot[1]*V+S[1]*H,ot[2]*V+S[0]*H],et=zi(...it);return[it[0]/et,it[1]/et,it[2]/et]},q=v.map(S=>o(S[1],S[0]));for(let S=0;S<h;S++){let z=L(S),V=L(S+1),H=h===1?.785:z.th,ot=h===1?.785:V.th;X(M(z.r),it=>(S?D[it]:q[it])-z.d,M(V.r),it=>D[it]-V.d,(it,et)=>R(it,et,Math.cos(H),Math.sin(H)),(it,et)=>R(it,et,Math.cos(ot),Math.sin(ot)),it=>J[it])}let W=D.map(S=>S-l),Z=e.crown||0,w=e.inner!==void 0?1:Z?4:1,G=S=>1-(1-S)**2;for(let S=0;S<w;S++){let z=S/w,V=(S+1)/w,H=et=>e.inner??0,ot=et=>s.map((K,B)=>[K[0]+g[B][0]*Z*G(et),K[1]+g[B][1]*Z*G(et)]),it=et=>(K,B)=>{let Y=Z?2*Z*(1-et)/Br(.03,W[B]):0,I=zi(1,Y);return[Y/I,K[1]/I,K[0]/I]};X(ot(z),et=>W[et]+(H(et)-W[et])*z,ot(V),et=>W[et]+(H(et)-W[et])*V,it(z),it(V),et=>J[et])}if(e.inner!==void 0){let S=s.map(V=>new Lt(V[0],V[1])),z=s.map(V=>A(_,e.inner,V[1],V[0],[-1,0,0],p||a(V[1],V[0])));for(let V of Ci.triangulateShape(S,[]))i.idx.push(...V.map(H=>z[H]))}}Ts(i,f)}function Ts(i,t=0){let e=i.d.position,n=i.d.normal,s=i.idx;for(let r=t;r<s.length;r+=3){let[o,a,c]=[s[r]*3,s[r+1]*3,s[r+2]*3],l=e[a]-e[o],h=e[a+1]-e[o+1],p=e[a+2]-e[o+2],u=e[c]-e[o],d=e[c+1]-e[o+1],g=e[c+2]-e[o+2];if((h*g-p*d)*(n[o]+n[a]+n[c])+(p*u-l*g)*(n[o+1]+n[a+1]+n[c+1])+(l*d-h*u)*(n[o+2]+n[a+2]+n[c+2])<0){let x=s[r+1];s[r+1]=s[r+2],s[r+2]=x}}}var Wv={4:[[0,4,0,1.4,2,1.4],[1.6,2.4,1.6,0]],0:[[0,0,0,4,2.2,4,2.2,0,0,0]],1:[[.6,4,.6,0]],S:[[2,4,0,4,0,2,2,2,2,0,0,0]],V:[[0,4,1,0,2,4]],A:[[0,0,1,4,2,0],[.5,1.3,1.5,1.3]],R:[[0,0,0,4,2,4,2,2,0,2],[1,2,2,0]],T:[[0,4,2,4],[1,4,1,0]],P:[[0,0,0,4,2,4,2,2,0,2]],I:[[1,4,1,0]],L:[[0,4,0,0,2,0]],E:[[2,4,0,4,0,0,2,0],[0,2,1.6,2]],N:[[0,0,0,4,2,0,2,4]],H:[[0,0,0,4],[2,0,2,4],[0,2,2,2]],U:[[0,4,0,0,2,0,2,4]],Q:[[0,0,0,4,2,4,2,0,0,0],[1.3,1,2.4,-.6]],W:[[0,4,.5,0,1,3,1.5,0,2,4]]};function Vr(i,t,e,n,s,r,o,a,c,l=.55,h=3.1,p=1){let u=s/4,d=Math.cos(r),g=Math.sin(r),M=i.idx.length,x=a<0?1:-1,f=0;for(let A of t){for(let _ of Wv[A]||[])for(let v=0;v<_.length-2;v+=2){let[F,P,U,k]=[_[v],_[v+1],_[v+2],_[v+3]],m=zi(U-F,k-P),y=(U-F)/m*l/2,T=(k-P)/m*l/2;F-=y,P-=T,U+=y,k+=T;let N=[[F-T,P+y],[F+T,P-y],[U+T,k-y],[U-T,k+y]].map(([C,L])=>{let X=(f+C)*u*p,D=(4-L)*u,J=e+x*(X*d-D*g),R=n+X*g+D*d;return i.v({position:[a*o(J,R),Ce(R),Ie(J)],normal:[a,0,0],uv:[0,0],aCol:c[0],aMat:c[1],aAO:1})});i.idx.push(N[0],N[1],N[2],N[0],N[2],N[3])}f+=(A==="1"||A==="I")&&p>1?1.9:h}Ts(i,M)}function wo(i,t,e=1.25,n=.0135,s=[-.45,0,-1.08],r=[68,104,152]){let o=new Uint8Array(r[0]*r[1]*r[2]),a=(l,h,p)=>{let u=(l-s[0])/n|0,d=(h-s[1])/n|0,g=(p-s[2])/n|0;return u<0||d<0||g<0||u>=r[0]||d>=r[1]||g>=r[2]?-1:(g*r[1]+d)*r[0]+u};for(let l of i){let h=l.d.position,p=l.idx;for(let u=0;u<p.length;u+=3){let d=p[u]*3,g=p[u+1]*3,M=p[u+2]*3,x=Br(zi(h[g]-h[d],h[g+1]-h[d+1],h[g+2]-h[d+2]),zi(h[M]-h[d],h[M+1]-h[d+1],h[M+2]-h[d+2]),zi(h[M]-h[g],h[M+1]-h[g+1],h[M+2]-h[g+2])),f=Math.ceil(x/n)||1;for(let A=0;A<=f;A++)for(let _=0;_<=f-A;_++){let v=A/f,F=_/f,P=1-v-F,U=a(h[d]*P+h[g]*v+h[M]*F,h[d+1]*P+h[g+1]*v+h[M+1]*F,h[d+2]*P+h[g+2]*v+h[M+2]*F);U>=0&&(o[U]=1)}}}let c=[];for(let l=0;l<30;l++){let h=1-(l+.5)/15,p=Math.sqrt(1-h*h),u=l*2.39996;c.push([Math.cos(u)*p,h,Math.sin(u)*p])}for(let l of t){let h=l.d.position,p=l.d.normal,u=l.d.aAO;for(let d=0;d<u.length;d++){let g=h[d*3],M=h[d*3+1],x=h[d*3+2],f=p[d*3],A=p[d*3+1],_=p[d*3+2],v=0,F=0;for(let P of c){let U=P[0]*f+P[1]*A+P[2]*_;if(!(U<.15)){F+=U;for(let k=1;k<8;k++){let m=n*(.7+k),y=a(g+f*n*1.3+P[0]*m,M+A*n*1.3+P[1]*m,x+_*n*1.3+P[2]*m);if(y>=0&&o[y]){v+=U*(1-k/10);break}}}}u[d]*=Br(.1,1-v/F*e)}}}var He=Q,Tf=Math.hypot,Rs=Math.min,cn=Math.max,xi=Math.abs,As=Math.PI,tn=(i,t=0,e=1)=>Rs(e,cn(t,i)),Ne=(i,t,e)=>i+(t-i)*e,xn=(i,t,e)=>{let n=tn((e-i)/(t-i));return n*n*(3-2*n)},Mf=(i,t,e)=>Math.exp(-(((i-t)/e)**2));var qv=i=>612-i*430;function bf(i,t){let e=n=>{let s=0;for(;s<i.length-2&&n>i[s+1][0];)s++;let r=i[cn(0,s-1)],o=i[s],a=i[s+1],c=i[Rs(i.length-1,s+2)],l=tn((n-o[0])/(a[0]-o[0]));return o.map((h,p)=>{let u=(a[p]-r[p])/(a[0]-r[0]||1)*(a[0]-o[0]),d=(c[p]-o[p])/(c[0]-o[0]||1)*(a[0]-o[0]),g=l*l,M=g*l;return(2*M-3*g+1)*h+(M-2*g+l)*u+(3*g-2*M)*a[p]+(M-g)*d})};return(n,s,r=0)=>{let o=e(s),a=Math.cos(n),c=Math.sin(n),l=2/(o[6]||2.4),h=cn(.002,o[1]),p=cn(.002,c>0?o[2]:o[3]),u=h*Math.sign(a)*xi(a)**l,d=p*Math.sign(c)*xi(c)**l,g=u/(h*h),M=d/(p*p),x=Tf(g,M)||1;g/=x,M/=x;let f=r+(t?t(n,s,u,d):0);return[u+(o[4]||0)+g*f,s,d+(o[5]||0)+M*f]}}function wf(i,t,e,n,s,r,o,a=3){let c=[];for(let d=0;d<=r;d++)for(let g=0;g<=s;g++)c.push(t(g/s*2*As,Ne(e,n,d/r)));let l=i.n,h=i.idx.length,p=s+1,u=(d,g)=>[d[0]-g[0],d[1]-g[1],d[2]-g[2]];for(let d=0;d<=r;d++)for(let g=0;g<=s;g++){let M=c[d*p+g],x=u(c[d*p+(g+1>s?1:g+1)],c[d*p+(g?g-1:s-1)]),f=u(c[Rs(r,d+1)*p+g],c[cn(0,d-1)*p+g]),A=[f[1]*x[2]-f[2]*x[1],f[2]*x[0]-f[0]*x[2],f[0]*x[1]-f[1]*x[0]],_=Tf(...A)||1;A=A.map(P=>P/_);let v=g/s*2*As;A[0]*Math.cos(v)+A[2]*Math.sin(v)<0&&(A=A.map(P=>-P));let F=o(v,M[1],M[0],M[2]);i.v({position:M,normal:A,uv:[g/s,M[1]],aCol:F[0],aMat:F[1],aAO:1})}for(let d=0;d<r;d++)for(let g=0;g<s;g++){let M=l+d*p+g;i.quad(M,M+p,M+p+1,M+1)}for(let[d,g,M]of[[1,0,-1],[2,r,1]])if(a&d){let x=[0,0,0];for(let _=0;_<s;_++)for(let v=0;v<3;v++)x[v]+=c[g*p+_][v]/s;let f=o(0,x[1],x[0],x[2]),A=i.v({position:x,normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1});for(let _=0;_<s;_++){let v=l+g*p+_,F=i.v({position:c[g*p+_],normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1});_===s-1&&i.v({position:c[g*p],normal:[0,M,0],uv:[0,0],aCol:f[0],aMat:f[1],aAO:1}),i.tri(A,F,F+1)}}Ts(i,h)}function Gr(i,t,e,n,s,r){let o=new Ir(new fs(t.map(a=>new Lt(a[0],a[1]))),{depth:e,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:1});yn(i,o,s,r,1)}var dh=(i,t=-.2)=>wo([i],[i],1,.0125,[-.32,t,-.32],[52,80,52]),Sf=(i,t=1)=>[[1,1,1],[i,.52,t,8]];function Ef(i,t,e,n){let s=(r,o=20)=>Array.from({length:o},(a,c)=>[Math.cos(c/o*6.2832)*r,Math.sin(c/o*6.2832)*r]);Gr(i,s(t),.01,.006,$.armor,e),n&&Gr(i,s(t*.9),.015,.0025,$.sRed,e),Gr(i,s(t*.78),.0165,.003,$.armor,e),Gr(i,[[-t*.46,t*.34],[0,t*.16],[t*.46,t*.34],[t*.3,-t*.06],[0,-t*.48],[-t*.3,-t*.06]].map(r=>[-r[0],-r[1]]),.0205,.0012,$.sWhite,e)}function Af({mesh:i,flesh:t,body:e,steerIn:n,PIV:s}){let r=new hn,o=new hn,a=new hn;e.add(r),r.add(o),o.add(a),o.position.set(0,.115,-.008);{let E=new Ke(On);a.position.set(0,.434,.024),a.scale.setScalar(.93),wf(E,bf([[-.03,.052,.05,.055,0,0,2],[.03,.054,.052,.056,0,.004,2],[.08,.056,.054,.058,0,.008,2]]),-.03,.08,20,6,()=>$.pants2);let b=(st,dt,rt)=>an(an(xi(dt-.15+(rt-.1)*.1)-.043,-(rt-.03-xi(st)*.1),.006),xi(st)-.2,.002),tt=(st,dt,rt)=>{let Tt=xi(st),ut=Ba(st,dt-.15,rt+.004,.124,.134,.146);return ut=$e(ut,Cn(st,dt-.16,rt+.072,.078,.07,.078,.03),.05),ut=$e(ut,an(Cn(st,dt-.078,rt-.07,.088,.04,.088,.03),Tt*.62+(rt-.1)*.8-.062,.012),.022),ut=an(ut,-(dt-.036-rt*.1),.006),ut=$e(ut,an(Cn(st,dt-.236,rt+.115,.052,.01,.05,.006),-(dt-.222),.004),.012),ut=$e(ut,an(Cn(Tt-.036,dt-.28,rt-.012,.012,.012,.058,.005),dt-.292,.003),.006),an(ut,-an(b(st,dt,rt),-(ut+.009),.002),.002)};Rf(E,tt,[-.15,.01,-.18],[.15,.312,.19],.0078,(st,dt,rt)=>{let Tt=xi(st),ut=dt-.15+(rt-.1)*.1;return xi(ut)<.0445&&rt>.026?$.helmetB:dt<.05?$.helmetB:dt<.095-rt*.12?$.helmetB:dt-.17>xi(rt+.02)*-.2&&Tt<.018?$.helmetB:dt-.125+rt*.32<0&&rt<.04?$.helmetB:$.helmet});for(let st of[-1,1]){let dt=[];for(let rt=0;rt<=16;rt++){let Tt=Ne(As,1.22,rt/16),ut=.05,yt=.22;for(let Ct=0;Ct<18;Ct++){let ct=(ut+yt)/2,St=Math.cos(Tt)*ct;tt(st*Math.sin(Tt)*ct,.125-St*.32,St)<0?ut=ct:yt=ct}dt.push([st*Math.sin(Tt)*(ut+6e-4),.125-Math.cos(Tt)*ut*.32,Math.cos(Tt)*(ut+6e-4)])}rn(E,dt,.0052,$.sRed,40,6,1)}{let rt=E.n,Tt=E.idx.length;for(let ut=0;ut<=8;ut++)for(let yt=0;yt<=36;yt++){let Ct=Ne(-1.38,1.38,yt/36),ct=Ne(-.31,.33,ut/8),St=[Math.sin(Ct)*Math.cos(ct)*.1255,.15-(Math.cos(Ct)*.144-.1)*.1+Math.sin(ct)*.134,-.004+Math.cos(Ct)*Math.cos(ct)*.1475];E.v({position:St,normal:[Math.sin(Ct)*Math.cos(ct),Math.sin(ct),Math.cos(Ct)*Math.cos(ct)],uv:[0,0],aCol:$.visor[0],aMat:$.visor[1],aAO:1})}for(let ut=0;ut<8;ut++)for(let yt=0;yt<36;yt++){let Ct=rt+ut*37+yt;E.quad(Ct,Ct+1,Ct+36+2,Ct+36+1)}Ts(E,Tt);for(let ut of[-.32,.34])rn(E,Array.from({length:13},(yt,Ct)=>{let ct=Ne(-1.36,1.36,Ct/12);return[Math.sin(ct)*Math.cos(ut)*.1275,.15-(Math.cos(ct)*.144-.1)*.1+Math.sin(ut)*.134,-.004+Math.cos(ct)*Math.cos(ut)*.1495]}),.0032,$.helmetB,30,5,1)}for(let st of[-1,1]){oe(E,[st*.112,.15,.012],[st*.131,.15,.012],.024,.02,$.armor,8,1),oe(E,[st*.129,.15,.012],[st*.1325,.15,.012],.009,.008,$.steel,6,1);for(let dt=0;dt<3;dt++)ke(E,st*(.03+dt*.013),.086-dt*.002,.1505-dt*.009,.0045,.01,.004,$.dark,0,st*.5);ke(E,st*.036,.292,.045,.008,.003,.014,$.dark,.28)}for(let st=-1;st<=1;st++)ke(E,st*.024,.168,-.152,.008,.013,.004,$.dark,-.1);dh(E,-.1),i(E.geo(),a)}let c=.285,l=.262,h=.425,p=.425,u=[],d=[.202,.352,-.014],g=[.096,-.032,.01];for(let E of[1,-1]){let b=new Ke(On),tt=new hn,st=[.293,1.0512,.2795],dt=[.388,1.0512,.237],rt=new He(dt[0]-st[0],0,dt[2]-st[2]).normalize(),Tt=new He(-rt.z,0,rt.x).normalize();Tt.z<0&&Tt.negate();let ut=(Ft,j,At)=>{let vt=new He(Ne(st[0],dt[0],Ft),st[1],Ne(st[2],dt[2],Ft)).addScaledVector(Tt,Math.cos(At)*j);return[E*vt.x,vt.y+Math.sin(At)*j,vt.z]};for(let Ft=0;Ft<4;Ft++){let j=.16+Ft*.235,At=.0285;Ft===0?rn(b,[ut(j,.044,1.9),ut(j,.05,1.1),ut(j,.068,.55),ut(j,.08,.12),ut(j,.076,-.18)],.0098,$.glove,14,8,1):rn(b,[ut(j,.042,2),ut(j,.041,1.25),ut(j,.037,.45),ut(j,At+.003,-.5),ut(j,At,-1.4),ut(j,At,-2.1)],.01-Ft*4e-4,$.glove,18,8,1);let Mt=ut(j,.049,1.55);oe(b,Mt,ut(j,.056,1.5),.0088,.006,$.sWhite,6,1)}rn(b,[ut(.02,.046,2.6),ut(-.06,.04,3.3),ut(-.02,.032,4.1),ut(.12,.03,4.7)],.0108,$.glove,12,8,1);let yt=[E*.345,1.082,.178];{let Ft=ut(.08,.04,1.9),j=ut(.93,.038,1.9),At=ut(.93,.034,3.4),vt=ut(.08,.034,3.4),Mt=(ae,Le)=>[yt[0]+ae,yt[1]+Le,yt[2]+.004],Dt=[[Ft,Mt(-E*.027,.017)],[j,Mt(E*.025,.017)],[At,Mt(E*.025,-.017)],[vt,Mt(-E*.027,-.017)]],Vt=b.idx.length;for(let ae=0;ae<4;ae++){let Le=Dt[ae],xe=Dt[(ae+1)%4],Me=[Le[0],xe[0],xe[1],Le[1]],Pn=new He(...Me[1]).sub(new He(...Me[0])),ji=new He(...Me[3]).sub(new He(...Me[0])),Yn=Pn.cross(ji).normalize(),Tn=new He(...Me[0]).add(new He(...Me[2])).multiplyScalar(.5),Oi=new He(...Ft).add(new He(...At)).add(new He(...Dt[0][1])).add(new He(...Dt[2][1])).multiplyScalar(.25);Yn.dot(Tn.sub(Oi))<0&&Yn.negate();let Ye=Me.map(Zn=>b.v({position:Zn,normal:[Yn.x,Yn.y,Yn.z],uv:[0,0],aCol:$.leather[0],aMat:$.leather[1],aAO:1}));b.quad(...Ye)}for(let ae of Dt.flatMap((Le,xe)=>[[Le[0],Le[1]],[Le[0],Dt[(xe+1)%4][0]]]))oe(b,ae[0],ae[1],.0085,.0085,$.leather,7,1);Ts(b,Vt);let te=[(Ft[0]+j[0]+yt[0]*2)/4,(Ft[1]+j[1])/4+yt[1]/2+.014,(Ft[2]+j[2])/4+yt[2]/2];ke(b,te[0],te[1],te[2]+.004,.027,.005,.021,$.sWhite,-.1,0,0,1),ke(b,te[0],te[1]+.005,te[2]+.004,.017,.003,.013,$.sRed,-.1,0,0,1)}oe(b,[yt[0],yt[1]-.002,yt[2]+.014],[yt[0]+E*.004,yt[1]+.01,yt[2]-.036],.034,.04,$.leather,14,1),oe(b,[yt[0]+E*.001,yt[1]+.003,yt[2]-.006],[yt[0]+E*.002,yt[1]+.006,yt[2]-.018],.0385,.0395,$.armor,14,1),wo([b],[b],.9,.008,[E>0?.2:-.5,.95,.08],[40,34,40]),n.add(tt),tt.position.set(...yt);let Ct=new Ke(On),ct=bf([[.28,.05,.05,.052,0,0,2.4],[.34,.049,.049,.052,0,0,2.4],[.4,.045,.05,.048,0,.004,2.4],[.44,.04,.048,.044,0,.008,2.3]],(Ft,j)=>-.002*Mf(j,.345,.004));wf(Ct,ct,.275,.44,26,18,(Ft,j,At,vt)=>j<.3?$.leather:vt>.012?$.sWhite:$.leather);for(let Ft of[.325,.372]){for(let vt=0;vt<22;vt++){let Mt=vt/22*2*As;oe(Ct,ct(Mt,Ft,.001),ct(Mt+2*As/22,Ft,.001),.0065,.0065,$.leather,4,1)}let j=M(E),At=ct(j>0?0:As,Ft,.004);ke(Ct,At[0],Ft,0,.005,.012,.014,$.redD,0,0,0,1)}dh(Ct,-.12);let St=new Ke(On),Rt=(Ft,j,At)=>[Va(Ft),qv(j),At],qt=Ft=>Ie(Ft);ve(St,[Rt(-.052,.075,1),Rt(.046,.078,1),Rt(.052,.045),Rt(.075,.008),Rt(.12,-.022),Rt(.168,-.036),Rt(.196,-.056),Rt(.197,-.074,1),Rt(-.07,-.074,1),Rt(-.077,-.045),Rt(-.066,0),Rt(-.058,.04)],{w:(Ft,j)=>{let At=qt(Ft),vt=Ce(j);return Ne(.036,.046,xn(-.02,.11,At))-.02*xn(.14,.2,At)-.012*xn(-.045,.05,vt)*xn(0,.08,At)-.014*xn(-.05,0,vt)*xn(.05,.15,At)+.004*xn(-.05,-.075,vt)},bev:[.013,.014],steps:2,m:(Ft,j)=>{let At=qt(Ft),vt=Ce(j);return At>.135?$.leather:At<-.035?vt>.012&&vt<.04?$.redD:$.leather:vt<-.028+At*.12?$.sWhite:$.leather},crown:.004,h:.011}),ve(St,[Rt(-.08,-.07,1),Rt(.2,-.07,1),Rt(.201,-.082,1),Rt(.18,-.089,1),Rt(.055,-.089,1),Rt(.04,-.083,1),Rt(.008,-.083,1),Rt(.002,-.1,1),Rt(-.074,-.1,1),Rt(-.081,-.092,1)],{w:Ft=>{let j=qt(Ft);return Ne(.039,.05,xn(-.02,.11,j))-.019*xn(.14,.205,j)-.006*Mf(j,.025,.03)},bev:[.003,.003],m:$.pants2,it:0,h:.012});for(let Ft=0;Ft<5;Ft++){let j=.056+Ft*.013,At=.026-Ft*.0125;oe(St,[-.022,At,j],[.022,At,j],.0032,.0032,$.pants2,5,1)}ke(St,0,-.02,.128,.024,.004,.022,$.pants2,.32,0,0,1);for(let Ft of[-1,1])ke(St,Ft*.0415,.022,-.004,.004,.022,.022,$.armor,.1,0,0,1),oe(St,[Ft*.042,.024,-.002],[Ft*.048,.024,-.002],.008,.007,$.steel,8,1);dh(St,-.14);let zt=()=>{let Ft=new hn;return e.add(Ft),Ft};i(b.geo(),tt).position.set(-yt[0],-yt[1],-yt[2]);let Qt=[zt(),i(Ct.geo(),e),i(St.geo(),e)];u.push({s:E,arm:[zt(),zt()],hand:tt,leg:Qt,wr:new He(...yt),off:0})}function M(E){return-E}let x=new He,f=new He,A=new He,_=new He,v=new He,F=new he,P=new he,U=new He,k=new He,m=new He,y=new He,T=(E,b,tt,st)=>{_.subVectors(tt,b).normalize(),A.crossVectors(_,st).normalize(),v.crossVectors(A,_),F.makeBasis(A,_,v),E.position.copy(b),E.quaternion.setFromRotationMatrix(F)},N=(E,b,tt,st,dt,rt)=>{let Tt=x.subVectors(b,E),ut=Rs(Tt.length(),(tt+st)*.999);Tt.normalize();let yt=(tt*tt-st*st+ut*ut)/(2*ut),Ct=Math.sqrt(cn(0,tt*tt-yt*yt));return f.copy(dt).addScaledVector(Tt,-dt.dot(Tt)).normalize(),rt.copy(E).addScaledVector(Tt,yt).addScaledVector(f,Ct)},C={},L=(E,b,tt,st,dt)=>{let rt=C[E]||(C[E]=[b,0]);for(let Tt=cn(1,Math.ceil(dt*120)),ut=dt/Tt;Tt--;)rt[1]+=((b-rt[0])*tt*tt-rt[1]*2*st*tt)*ut,rt[0]+=rt[1]*ut;return rt[0]},X=(E,b,tt)=>Math.sin(E*b+tt)*.5+Math.sin(E*b*1.73+tt*2.1)*.3+Math.sin(E*b*2.91+tt*.7)*.2,D=0,J=null,R=0,q=0,W=0,Z=0,w=0,G=0,S={t:2,y:0,p:0,hold:0},z=new he,V=new Rn,H=new Rn,ot=new He,it=new He(0,0,1),et=new he,K=(E,b)=>.01*X(b,2.3,1)*tn(E.speed/6)*(1-E.slide)+.05*X(b,.5,4)*E.foot*tn(1-E.speed)*.4;function B(E,b,tt,st,dt=!1){let rt=E.slide,Tt=E.donut||0,ut=E.speed,yt=E.foot,Ct=E.footSide,ct=1-rt,St=E.grounded?0:1,Rt=dt?0:1,qt=Ne(E.lean,E.steer*.95*tn(ut/6),.72),zt=tn(xi(qt)*1.75)*ct*(1-yt),ne=tn(E.beta,-1.1,1.1)*tn(ut/4),Qt=tn(E.aLong,-11,8),Ft=tn(Qt/5)*(1-.6*rt),j=tn(-Qt/9),At=tn((Qt-G)/cn(b,.001)*.02,-1,1);G=Qt,J===null&&(J=E.cue),E.cue!==J&&(J=E.cue,D=1),D=cn(0,D-b*2.6),E.shiftT&&!q&&(W=1),q=E.shiftT,W=cn(0,W-b*5),ut>.15&&(R=(R+ut*b/.8)%1),Z=ut<.4&&E.throttle<.08?Z+b:0;let vt=tn(ut/9)*Rt,Mt=xn(12,32,ut)*Rt,Dt=tn(1-ut/1.5)*Rt,Vt=Math.sin(tt*Ne(1.7,2.5,vt))*Rt,te=tn(E.suspV,-2.5,2.5)*Rt;if(S.t-=b,S.t<0&&Rt)if(S.hold)S.hold=0,S.y=S.p=0,S.t=Ne(1.6,3.2,Math.random())*(Dt>.5?1:1.7);else{let re=Math.random(),nn=Math.random()<.5?-1:1;S.hold=1,re<.28?(S.y=0,S.p=.3,S.t=.45):(S.y=nn*Ne(.35,.85,Math.random())*Ne(.55,1,Dt),S.p=Ne(-.05,.1,Math.random()),S.t=Ne(.5,1.5,Math.random())*Ne(.6,1,Dt))}let ae=Rt*(1-zt)*ct*(1-.5*Mt),Le=L("gy",S.y*ae,9,.85,b),xe=L("gp",S.p*ae,9,.85,b),Me=Math.sin(tt*90)*.0012*(E.rpm/9e3)*Rt,Pn=L("hx",qt*.118*ct*(1-yt)+Ct*.035*yt-E.lean*.15*rt+E.steer*.1*Tt,11.5,.72,b)+.01*X(tt,.43,2)*ae*Ne(.6,1.5,Dt),ji=L("hz",-.335-.035*Ft-.09*tn(E.up||0)+.06*j-.03*xn(20,38,ut)+.085*rt+.05*Tt+.055*yt,9,.65,b)+.008*X(tt,.31,5)*ae,Yn=L("hy",.9-E.susp*.55+.085*St+.04*rt+.02*D+.014*tn(-E.suspV,0,3)+.012*zt,13,.42,b)+Me;r.position.set(Pn,Yn,ji),r.rotation.set(L("hp",.43+.07*Ft+.1*xn(18,40,ut)-.05*j-.17*yt-.1*rt,9,.7,b),L("hyw",qt*.24*ct*(1-yt)+ne*.2,11,.75,b),L("hr",-qt*.07*ct*(1-yt)+E.lean*.34*rt,11,.7,b)+.014*X(tt,.43,2)*ae*(1+Dt),"YXZ");let Tn=L("cp",.3+.3*Ft+.3*xn(14,38,ut)-.2*j-At*.1+.1*zt-.12*rt-.12*St+.42*tn(E.up||0,-.2,.6)+.1*D-.15*yt,9,.55,b)+Vt*Ne(.007,.017,Dt)+.01*X(tt,6.1,1)*Mt+L("sv",te*.035,14,.4,b)+.035*W*(1-W)*4;o.rotation.set(Tn,L("cy",qt*.16*ct*(1-yt)+ne*.42+E.delta*.3,11,.6,b)+.02*X(tt,.57,3)*ae*(1+1.4*Dt)+Le*.16,L("cr",-qt*.12*ct*(1-yt)+E.lean*.5*rt+E.steer*.1*Tt,11,.6,b)+.013*X(tt,4.7,6)*Mt+.014*X(tt,.5,8)*ae,"YXZ");let Oi=L("ly",tn(ne*.62+qt*.75*ct*(1-yt)+E.steer*.55*Tt,-.95,.95),12,.8,b),Ye=L("lr",E.lean*.62+qt*.1*ct,11,.75,b),Zn=r.rotation.x+Tn;a.rotation.set(-Zn*.86+.04+.85*tn(E.up||0,-.2,.6)+xe+L("np",j*.1-Ft*.05-te*.05,13,.35,b)+.016*X(tt,7.3,2)*Mt-Vt*.01,Oi+Le,Ye+.022*X(tt,.8,9)*ae+.012*X(tt,5.9,4)*Mt,"YXZ"),r.updateMatrix(),o.updateMatrix(),P.makeRotationFromQuaternion(st),w=L("rest",Z>2.6&&Z%17<11.5?1:0,5.5,.95,b);let jn=u.map(re=>re.wr.clone().sub(s).applyMatrix4(P).add(s)),ki=re=>new He(re.s*(d[0]-.012*zt*(re.s===Math.sign(qt)?1:0)),d[1]+Vt*Ne(.002,.006,Dt)+.01*Ft+.008*j+.004*X(tt,1.1,re.s*3)*ae,d[2]+.016*j+.01*Ft).applyMatrix4(o.matrix).applyMatrix4(r.matrix);u.forEach((re,nn)=>{re.off=re.s>0?tn(w):0,re.off>.001&&(z.makeRotationFromQuaternion(re.leg[0].quaternion).setPosition(re.leg[0].position),ot.set(-re.s*.012,.215,.128).applyMatrix4(z),jn[nn].lerp(ot,re.off),jn[nn].y+=.07*Math.sin(As*re.off))});for(let re=0;re<7;re++){let nn=0;if(u.forEach((_i,Bi)=>{_i.off<.5&&(nn=cn(nn,ki(_i).distanceTo(jn[Bi])-(c+l)*.985))}),nn<=0)break;let ue=1-tn(nn*3.5,.08,.45);o.rotation.x+=Rs(nn,.1)*1.1,o.rotation.y*=ue,o.rotation.z*=ue,r.rotation.y*=ue,r.position.x*=ue,r.position.z+=Rs(nn,.1)*.5,r.updateMatrix(),o.updateMatrix()}u.forEach((re,nn)=>{let ue=re.s,_i=ki(re),Bi=jn[nn],Hi=Math.sign(qt||1)===ue?1:0;U.set(ue*(.8+.45*rt+.3*Ft-.25*zt*Hi+.1*X(tt,2.7,ue)*Mt+.05*X(tt,.7,ue*2)*ae),-.78+.7*rt+.15*Ft-.25*zt*Hi+.2*zt*(1-Hi)-.25*yt+.1*X(tt,3.3,ue*4)*Mt-.5*re.off,-.4-.5*re.off),N(_i,Bi,c,l,U,m),k.set(-ue*.25,.35,1),T(re.arm[0],_i,m,k),T(re.arm[1],m,Bi,k.set(-ue*.7,.25,.7)),re.off>.001?(et.copy(P).invert(),ot.copy(Bi).sub(s).applyMatrix4(et).add(s),re.hand.position.copy(ot),_.set(0,1,0).applyQuaternion(re.leg[0].quaternion),V.setFromUnitVectors(it,_),re.hand.quaternion.copy(H).slerp(V,re.off*.9)):(re.hand.position.copy(re.wr),re.hand.quaternion.copy(H));let O=Math.sign(E.lean||1)===ue,lt=O?cn(tn((rt-.18)*1.6)*(ut>3||Tt>.2?1:0),Tt):0,xt=ue===Ct?yt*(1-Tt)*(St?0:1):0,mt=L("ft"+nn,cn(lt,xt),9,.62,b),at=L("kn"+nn,Hi?zt*tn(ut/5)*(1-.45*xn(.62,.95,xi(E.lean))):-.1*zt,13,.58,b),It=xt>lt&&ue===Ct,Bt=new He(ue*g[0],g[1],g[2]).applyMatrix4(r.matrix),Kt=E.lean,$t=It?xn(.15,.5,ut)*(1-xn(1.7,2.6,ut)):0,ie=R<.6,le=ie?Ne(.27,-.21,R/.6):Ne(-.21,.27,xn(0,1,(R-.6)/.4)),Zt=ie?0:.06*Math.sin((R-.6)/.4*As),de=Math.sin(tt*23+nn)*.012*mt*tn(ut/6),Pe=It?.32:.5,Ve=It?Ne(Ne(-.05,.2,xn(.8,3,ut)),le,$t):Ne(.34,.2,Tt),_n=It?.1+Zt*$t+xn(1.8,3.4,ut)*(.035+.02*Math.sin(tt*17)):cn(.1,.115+Math.tan(xi(Kt))*Pe*.95)+de,pe=new He(ue*Ne(.19+.012*cn(0,at),Pe,mt),Ne(.412+.01*cn(0,at),_n,mt)+(St?.02:0),Ne(-.272-.018*cn(0,at),Ve,mt)),Jt=Math.cos(E.lean),nt=Math.sin(E.lean),pt=e.position.y+Rs((pe.z-.07)*E.pitch,(pe.z+.19)*E.pitch),Et=se=>(.106+(It?Zt*$t+xn(1.8,3.4,ut)*(.03+.02*Math.sin(tt*17)):0)*mt+.008+.045*(1-mt)*xi(nt)-pt+se*nt)/Jt;St||(pe.y=cn(pe.y,Et(pe.x)));let Ut=pe.distanceTo(Bt),Ot=(h+p)*.985;Ut>Ot&&pe.lerp(Bt,1-Ot/Ut);let Yt=Ne(.17+1.75*cn(0,at)+.8*Rs(0,at)+.05*X(tt,.61,ue*5)*ae+.12*Dt,1,mt),Ht=Et(0)+.03;if(U.set(ue*Yt,.55,Ne(1,.85,mt)),N(Bt,pe,h,p,U,m),!St)for(let se=0;se<6&&m.y<Et(m.x)-.035;se++)U.x*=.72,U.y+=.12,N(Bt,pe,h,p,U,m);T(re.leg[0],Bt,m,k.set(ue*.1,1,.5)),T(re.leg[1],m,pe,k.set(ue*Ne(.12+.55*cn(0,at),.5,mt),.25,1));let ee=ue*Ne(.12+.42*cn(0,at),.42,mt),ye=Ne(.1+(ue<0?.16*j:0)-(ue>0?.5*W*(1-W)*2:0)+.02*X(tt,.9,ue*7)*ae,.03,mt);y.set(-Math.sin(Kt)*mt,1,0).normalize(),v.set(Math.sin(ee),-Math.sin(ye),Math.cos(ee)).normalize(),A.crossVectors(y,v).normalize(),_.crossVectors(v,A),F.makeBasis(A,_,v),re.leg[2].position.copy(pe),re.leg[2].quaternion.setFromRotationMatrix(F)}),ft&&ht((re,nn)=>I[nn].multiplyMatrices(re,ft.inv[nn]))}let Y=Array.from({length:Jn},()=>new he),I=t.uB?t.uB.value:Array.from({length:Jn},()=>new he),ft=null;function ht(E){Y[0].copy(r.matrix),Y[1].multiplyMatrices(r.matrix,o.matrix),u.forEach((b,tt)=>{[b.arm[0],b.arm[1],b.leg[0],b.leg[1]].forEach((st,dt)=>{st.updateMatrix(),Y[2+dt*2+tt].copy(st.matrix)})}),Y.forEach(E)}B({slide:0,donut:0,speed:13,foot:0,footSide:1,lean:0,steer:0,beta:0,aLong:0,grounded:!0,cue:0,shiftT:0,throttle:.3,suspV:0,susp:0,rpm:3e3,delta:0,pitch:0},1/60,0,new Rn,!0);let bt=[];ht((E,b)=>{bt[b]=E.clone()}),ft=vf(bt,E=>E<2?Sf(E===0?1:0):Sf(1+(E>>1),M(E&1?-1:1)));let Pt=new Ge(ft.buf.geo(),t.mat);t.depth&&(Pt.userData.depthMat=t.depth),e.add(Pt);let wt=(E,b,tt,st,dt)=>{let rt=bt[E],Tt=new He(0,b,0).applyMatrix4(rt),ut=new He(tt,0,st).normalize().transformDirection(rt),yt=.01;for(let ct=0;ct<60;ct++){let St=ft.field(Tt.x+ut.x*yt,Tt.y+ut.y*yt,Tt.z+ut.z*yt);if(St>-4e-4)break;yt+=cn(8e-4,-St*.6)}let Ct=new He(tt,0,st).normalize();return qn(Ct.x*(yt-dt),b,Ct.z*(yt-dt),0,Math.atan2(Ct.x,Ct.z),0)};u.forEach((E,b)=>{let tt=M(E.s),st=new Ke(On),dt=wt(2+b,.026,tt,.1,.008);Gr(st,[[-.036,-.046],[-.046,-.008],[-.034,.044],[0,.058],[.034,.044],[.046,-.008],[.036,-.046],[0,-.056]],.006,.006,$.alu2,dt),Gr(st,[[-.018,-.024],[-.02,.008],[0,.03],[.02,.008],[.018,-.024]],.0115,.003,$.sRed,dt),i(st.geo(),E.arm[0]),st=new Ke(On),Ef(st,.034,wt(4+b,.002,tt*.45,-.9,.008),0),i(st.geo(),E.arm[1]),st=new Ke(On),Ef(st,.054,wt(8+b,.02,tt*.62,.78,.009),1);let rt=new hn;i(st.geo(),rt),E.leg[1].add(rt)});for(let E in C)delete C[E];return J=null,G=0,{update:B,micro:K,parts:[r,...u.flatMap(E=>[...E.arm,E.hand,...E.leg]),Pt]}}var On={position:3,normal:3,uv:2,aCol:3,aMat:4,aAO:1},yi=Q,Ps=Math.hypot,Ga=Math.min,Cs=Math.max,Wr=Math.abs,ph=(i,t=0,e=1)=>Ga(e,Cs(t,i)),Xv=(i,t,e)=>{let n=ph((e-i)/(t-i));return n*n*(3-2*n)},si=(i,t,e)=>i+(t-i)*e,$e=(i,t,e)=>{let n=Cs(e-Wr(i-t),0)/e;return Ga(i,t)-n*n*e*.25},an=(i,t,e)=>-$e(-i,-t,e),Cn=(i,t,e,n,s,r,o)=>{let a=Wr(i)-n+o,c=Wr(t)-s+o,l=Wr(e)-r+o;return Ps(Cs(a,0),Cs(c,0),Cs(l,0))+Ga(Cs(a,c,l),0)-o},Ba=(i,t,e,n,s,r)=>{let o=Ps(i/n,t/s,e/r),a=Ps(i/n/n,t/s/s,e/r/r);return a<1e-6?-Ga(n,s,r):o*(o-1)/a},ka=(i,t,e,n,s,r,o)=>{let a=s[0]-n[0],c=s[1]-n[1],l=s[2]-n[2],h=i-n[0],p=t-n[1],u=e-n[2],d=ph((h*a+p*c+u*l)/(a*a+c*c+l*l));return Ps(h-a*d,p-c*d,u-l*d)-si(r,o,d)};var $={black:[[.016,.016,.018],[0,.42,0,3]],gloss:[[.012,.012,.014],[0,.2,0,3]],bronze:[[.31,.225,.165],[.7,.36,0,0]],brown:[[.1,.062,.036],[.35,.4,0,3]],steel:[[.55,.54,.52],[1,.28,0,0]],chrome:[[.75,.75,.76],[1,.1,0,0]],alu:[[.38,.38,.39],[1,.42,0,0]],dark:[[.03,.03,.032],[.6,.5,0,0]],frame:[[.02,.02,.022],[.4,.4,0,0]],rubber:[[.016,.016,.017],[0,.85,0,0]],knob:[[.024,.024,.025],[0,.8,0,0]],tread:[[.02,.02,.021],[0,.85,0,1]],seat:[[.022,.021,.021],[0,.72,0,2]],yellow:[[.75,.85,.02],[0,.45,.25,0]],heat:[[.42,.3,.2],[1,.3,0,0]],led:[[1,.96,.9],[0,.2,14,0]],ring:[[1,.97,.92],[0,.2,9,0]],tail:[[1,.03,.015],[0,.3,11,5]],amber:[[.8,.3,.03],[0,.3,.5,0]],lcd:[[.35,.7,.9],[0,.2,1.1,0]],glass:[[.01,.012,.014],[0,.06,0,0]],plate:[[.34,.34,.33],[0,.6,0,0]],disc:[[.46,.46,.47],[.55,.38,0,0]],shell:[[.046,.047,.049],[.2,.34,0,3]],bronze2:[[.2,.16,.13],[.5,.36,0,3]],badge:[[.62,.62,.6],[.3,.35,0,0]],badge2:[[.42,.3,.21],[.8,.25,0,0]],alu2:[[.075,.075,.08],[.8,.42,0,0]],fork:[[.022,.022,.024],[.5,.24,0,3]],white:[[.72,.72,.7],[0,.35,0,3]],red:[[.55,.03,.025],[.3,.3,0,3]],amber2:[[.55,.2,.05],[.7,.3,0,0]],reflex:[[.85,.3,.02],[0,.15,.12,0]],jacket:[[.03,.033,.038],[0,.8,0,2]],jacket2:[[.085,.055,.03],[0,.75,0,2]],jeans:[[.022,.03,.052],[0,.85,0,2]],glove:[[.02,.018,.016],[0,.6,0,2]],boot:[[.035,.02,.012],[0,.5,0,2]],sole:[[.3,.27,.2],[0,.9,0,0]],pack:[[.055,.058,.05],[0,.85,0,2]],sRed:[[.5,.024,.008],[0,.38,0,3]],redD:[[.26,.012,.005],[0,.5,0,7]],sWhite:[[.4,.4,.395],[0,.4,0,3]],leather:[[.02,.02,.022],[0,.42,0,7]],leather2:[[.42,.41,.39],[0,.5,0,7]],leather3:[[.145,.07,.032],[0,.46,0,7]],tex:[[.055,.058,.066],[0,.78,0,7]],pants:[[.052,.076,.125],[0,.8,0,7]],pants2:[[.03,.031,.034],[0,.7,0,7]],armor:[[.028,.029,.031],[0,.32,0,3]],bootL:[[.05,.042,.036],[0,.42,0,7]],piping:[[.62,.7,.04],[0,.5,0,0]],helmet:[[.4,.4,.395],[0,.22,0,3]],helmetB:[[.015,.015,.017],[0,.25,0,3]],visor:[[.01,.012,.016],[.2,.05,0,0]],bone:[[.7,.68,.6],[0,.6,0,2]]};function yn(i,t,e,n,s=1){let r=t.attributes.position,o=t.attributes.normal,a=t.attributes.uv,c=i.n,l=new yi,h=new yi,p=new ge;n=n||new he,p.getNormalMatrix(n);for(let u=0;u<r.count;u++)l.fromBufferAttribute(r,u).applyMatrix4(n),h.fromBufferAttribute(o,u).applyMatrix3(p).normalize(),i.v({position:[l.x,l.y,l.z],normal:[h.x,h.y,h.z],uv:a?[a.getX(u),a.getY(u)]:[0,0],aCol:e[0],aMat:e[1],aAO:typeof s=="function"?s(l):s});if(t.index)for(let u=0;u<t.index.count;u++)i.idx.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)i.idx.push(c+u)}var qn=(i,t,e,n=0,s=0,r=0,o=1)=>new he().compose(new yi(i,t,e),new Rn().setFromEuler(new ui(n,s,r)),typeof o=="number"?new yi(o,o,o):new yi(...o));function rn(i,t,e,n,s=24,r=8,o=.8){let a=new lo(t.map(c=>new yi(...c)),!1,"centripetal");yn(i,new Ea(a,s,e,r),n,null,o)}function oe(i,t,e,n,s,r,o=10,a=.85){let c=new yi(...t),l=new yi(...e),h=l.clone().sub(c),p=h.length(),u=new Rn().setFromUnitVectors(new yi(0,1,0),h.normalize());yn(i,new us(s,n,p,o,1),r,new he().compose(c.add(l).multiplyScalar(.5),u,new yi(1,1,1)),a)}var ke=(i,t,e,n,s,r,o,a,c=0,l=0,h=0,p=.85)=>yn(i,new fi(s*2,r*2,o*2),a,qn(t,e,n,c,l,h),p);function Rf(i,t,e,n,s,r,o){let a=[0,1,2].map(A=>Math.ceil((n[A]-e[A])/s)+1),[c,l,h]=a,p=new Float32Array(c*l*h),u=new Int32Array(c*l*h).fill(-1),d=(A,_,v)=>(v*l+_)*c+A;for(let A=0;A<h;A++)for(let _=0;_<l;_++)for(let v=0;v<c;v++)p[d(v,_,A)]=t(e[0]+v*s,e[1]+_*s,e[2]+A*s);let g=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],M=new Float32Array(8),x=o||t,f=s*.5;for(let A=0;A<h-1;A++)for(let _=0;_<l-1;_++)for(let v=0;v<c-1;v++){let F=0;for(let R=0;R<8;R++)M[R]=p[d(v+(R&1),_+(R>>1&1),A+(R>>2))],M[R]<0&&(F|=1<<R);if(F===0||F===255)continue;let P=0,U=0,k=0,m=0;for(let[R,q]of g)if(M[R]<0!=M[q]<0){let W=M[R]/(M[R]-M[q]);P+=si(R&1,q&1,W),U+=si(R>>1&1,q>>1&1,W),k+=si(R>>2,q>>2,W),m++}P=e[0]+(v+P/m)*s,U=e[1]+(_+U/m)*s,k=e[2]+(A+k/m)*s;let y=t(P+f,U,k)-t(P-f,U,k),T=t(P,U+f,k)-t(P,U-f,k),N=t(P,U,k+f)-t(P,U,k-f),C=Ps(y,T,N)||1;y/=C,T/=C,N/=C;let L=t(P,U,k);P-=y*L*.8,U-=T*L*.8,k-=N*L*.8;let X=0,D=1;for(let R of[.012,.03,.06,.11])X+=Cs(0,R-x(P+y*R,U+T*R,k+N*R))/R*D,D*=.7;let J=r(P,U,k,y,T,N);u[d(v,_,A)]=i.v({position:[P,U,k],normal:[y,T,N],uv:[P,U],aCol:J[0],aMat:J[1],aAO:ph(1-X*.42,.12,1)})}for(let A=0;A<h-1;A++)for(let _=0;_<l-1;_++)for(let v=0;v<c-1;v++){let F=p[d(v,_,A)]<0,P=(U,k,m,y,T)=>{U<0||k<0||m<0||y<0||(T?i.quad(U,y,m,k):i.quad(U,k,m,y))};_&&A&&F!==p[d(v+1,_,A)]<0&&P(u[d(v,_,A)],u[d(v,_-1,A)],u[d(v,_-1,A-1)],u[d(v,_,A-1)],!F),v&&A&&F!==p[d(v,_+1,A)]<0&&P(u[d(v,_,A)],u[d(v,_,A-1)],u[d(v-1,_,A-1)],u[d(v-1,_,A)],!F),v&&_&&F!==p[d(v,_,A+1)]<0&&P(u[d(v,_,A)],u[d(v-1,_,A)],u[d(v-1,_-1,A)],u[d(v,_-1,A)],!F)}}function Js(i,t,e,n=.9){for(let s=0;s<t.length-1;s++){let[r,o,a,c]=t[s],[l,h,p]=t[s+1],u=Ps(l-r,h-o)||1,d=(h-o)/u,g=-(l-r)/u,M=i.n,x=v=>{let F=t[v],P=t[v+1],U=Ps(P[0]-F[0],P[1]-F[1])||1;return[(P[1]-F[1])/U,-(P[0]-F[0])/U]},f=(v,F)=>{if(!t[v]||!t[F+1]||v<0||t[v][3]!==t[F][3])return null;let P=x(v),U=x(F);return P[0]*U[0]+P[1]*U[1]>.6?[(P[0]+U[0])/2,(P[1]+U[1])/2]:null},A=f(s-1,s)||[d,g],_=f(s,s+1)||[d,g];for(let v=0;v<=e;v++){let F=v/e*6.283185,P=Math.cos(F),U=Math.sin(F);i.v({position:[o,P*r,U*r],normal:[A[1],P*A[0],U*A[0]],uv:[v/e,a],aCol:c[0],aMat:c[1],aAO:n}),i.v({position:[h,P*l,U*l],normal:[_[1],P*_[0],U*_[0]],uv:[v/e,p],aCol:c[0],aMat:c[1],aAO:n})}for(let v=0;v<e;v++){let F=M+v*2;i.quad(F,F+2,F+3,F+1)}}}function Cf(i,t,e,n,s){let r=new Ke(On),o=t/2,a=$.tread,c=$.rubber,l=[];for(let d=0;d<=10;d++){let g=d/5-1;l.push([i-.011-.034*g*g-.012*g**4,o*g*.985,g,c])}Js(r,[...l,[i-.062,o*.98,0,c],[e+.012,o*.72,0,c],[e+.004,o*.66,0,c]],72,.95),Js(r,[[e+.004,-o*.66,0,c],[e+.012,-o*.72,0,c],[i-.062,-o*.98,0,c],[i-.046,-o*.985,0,c]],72,.95);{let g=[[0,.3,1],[.62,.27,0],[-.62,.27,0]];for(let M=0;M<30;M++)for(let[x,f,A]of g){let _=(M+(A?.5:0))/30*6.2832,v=i-.034*x*x-.012*x**4-.008,F=-Math.atan(.068*x/o*1.25),P=new he().makeRotationX(_).multiply(qn(x*o,v,0,0,0,F));yn(r,new fi(f*2*o,.017,6.2832*i/30*(A?.74:.7)),$.knob,P,1)}for(let M=0;M<30;M++)for(let x of[-1,1]){let f=(M+.5)/30*6.2832;yn(r,new fi(.01,.026,6.2832*i/30*.62),$.knob,new he().makeRotationX(f).multiply(qn(x*(o*.975),i-.057,0,0,0,x*.16)),1)}}let h=$.gloss,p=o*.7;Js(r,[[e-.006,-p,0,h],[e+.008,-p,0,h],[e+.008,-p+.012,0,h],[e-.012,-p*.5,0,h],[e-.012,p*.5,0,h],[e+.008,p-.012,0,h],[e+.008,p,0,h],[e-.006,p,0,h],[e-.026,p*.42,0,h],[e-.026,-p*.42,0,h],[e-.006,-p,0,h]].reverse(),56,.7),Js(r,[[0,-o*.62,0,$.dark],[.034,-o*.62,0,$.dark],[.034,-o*.5,0,$.dark],[.05,-o*.46,0,$.dark],[.05,-o*.38,0,$.dark],[.028,-o*.3,0,$.dark],[.028,o*.3,0,$.dark],[.05,o*.38,0,$.dark],[.05,o*.46,0,$.dark],[.034,o*.5,0,$.dark],[.034,o*.62,0,$.dark],[0,o*.62,0,$.dark]],20,.7);for(let d=0;d<32;d++){let g=d/32*6.2832,M=d%2?1:-1,x=g+(d%4<2?.42:-.42);oe(r,[M*o*.42,Math.cos(x)*.046,Math.sin(x)*.046],[M*.012,Math.cos(g)*(e-.02),Math.sin(g)*(e-.02)],.0021,.0021,$.black,4,1)}let u=s?-o-.012:o+.02;Js(r,[[n*.74,u-.0025,0,$.disc],[n,u-.0025,0,$.disc],[n,u+.0025,0,$.disc],[n*.74,u+.0025,0,$.disc],[n*.74,u-.0025,0,$.disc]].reverse(),40,.85),Js(r,[[n*.74,u-.0025,0,$.disc],[n,u-.0025,0,$.disc],[n,u+.0025,0,$.disc],[n*.74,u+.0025,0,$.disc]].map(d=>[d[0],d[1],0,$.disc]),40,.85);for(let d=0;d<6;d++){let g=d/6*6.2832;oe(r,[u,Math.cos(g)*.04,Math.sin(g)*.04],[u,Math.cos(g+.3)*n*.78,Math.sin(g+.3)*n*.78],.007,.005,$.bronze,6,.8)}for(let d=0;d<30;d++){let g=d/30*6.2832,M=n*(.8+.13*(d%3)/2);oe(r,[u-.003,Math.cos(g)*M,Math.sin(g)*M],[u+.003,Math.cos(g)*M,Math.sin(g)*M],.0042,.0042,$.dark,6,.4)}if(s)for(let d of[0,1])Js(r,[[.05,o*.66,0,$.dark],[.098,o*.66,0,$.dark],[.102,o*.66+.006,0,$.dark],[.05,o*.66+.006,0,$.dark],[.05,o*.66,0,$.dark]][d?"reverse":"slice"](),44,.7);return r.geo()}function Pf(i,t=i,e=null){let n=new hn,s=new hn,r=new hn,o=new hn,a=new hn;n.add(s),s.add(r);let c=(w,G)=>{let S=new Ge(w,i);return G.add(S),S},l=25*Math.PI/180,h=new yi(0,Math.cos(l),-Math.sin(l)),p=new yi(0,.9,.347),u=.68,d=-.677,g=.293,M=.306,x=w=>u-(w-g)*Math.tan(l),f=new Ke(On),A=new Ke(On),_=(w,G,S)=>[S,Ce(G),Ie(w)],v=(w,G,S)=>Xv(G,S,w),F=(w,G)=>{let S=si(.066,.104,v(w,150,390));S=si(S,.137,v(w,400,500)),S-=.034*v(w,545,618),S-=.045*v(G,232,210)*v(w,430,470),S-=.022*v(G,285,372);let z=v(w+(G-250)*.9,452,466)*(1-v(w,592,604))*v(G,224,230)*(1-v(G,262,280));return S-.017*z};ve(f,[[455,213,1],[490,211],[540,210],[572,212],[590,222],[604,238],[613,256,1],[603,271],[590,285],[574,291],[535,296],[495,301],[462,305],[441,312],[424,324],[404,343],[393,356],[384,363],[373,366,1],[340,346],[302,320],[282,303],[277,294],[283,286],[298,284],[380,286],[394,281],[408,266],[436,236]],{w:F,bev:[.009,.008],steps:2,m:$.shell,crown:.012,h:.0125}),ve(f,[[146,270,1],[158,257,1],[200,259],[262,265],[330,272],[385,279],[402,276,1],[400,340],[374,368,1],[353,367],[334,363,1],[290,336],[250,311],[231,299],[208,289],[180,279]],{w:(w,G)=>F(w,G)-.0055,bev:[.007,.007],m:$.bronze2,h:.016});for(let w of[-1,1]){let G=(S,z)=>F(S,z)+8e-4;rn(f,Hr([[392,291],[385,289],[300,288],[287,292],[287,300],[304,313]],2,!1).map(S=>_(S[0],S[1],w*G(...S))),.0011,$.badge,40,4,1),Vr(f,"SVARTPILEN",w<0?306:350,291.5,4.4,0,G,w,$.badge,.7,3.2),oe(f,_(379,351,w*.1),_(379,351,w*(F(379,351)+.003)),.0155,.0155,$.dark,6),oe(f,_(379,351,w*.1),_(379,351,w*(F(379,351)+.0045)),.007,.007,$.black,6)}ve(f,[[508,228],[574,230],[589,232],[589,249],[574,249],[508,246],[496,245],[496,228]],{w:(w,G)=>F(w,224)*.4+F(w,285)*.6+.0015,inner:.1,bev:[.0025,.002],m:$.black,h:.03});for(let w of[-1,1])Vr(f,"401",w<0?521:577,233,11.5,0,(G,S)=>F(G,224)*.4+F(G,285)*.6+.003,w,$.badge,.85,4,2.45);let k=[[155,256,1],[155,246],[160,237],[171,232],[215,231],[262,231,1],[273,231],[284,238],[299,248],[318,253],[345,255],[366,253],[383,245],[402,231],[422,220],[447,212,1],[436,235],[410,263],[397,275],[384,278],[330,271],[262,264],[200,258]],m=(w,G)=>si(.07,.113,v(w,150,285))-.043*v(w,335,440)+.006*v(G,236,262);ve(f,k,{w:m,bev:[.0135,.02],steps:3,m:(w,G)=>Wr(w-264)<1.1?$.dark:$.seat,crown:.006,h:.014});for(let w of[-1,1])rn(f,[[157,243],[205,243],[216,245],[226,252],[239,263]].map(G=>_(G[0],G[1],w*(m(...G)+6e-4))),.0013,$.yellow,24,4,1),ve(f,[[168,259,1],[173,249,1],[203,250,1],[209,260,1]],{w:(G,S)=>m(G,S)+.004,inner:.05,bev:[.004,.003],m:$.badge,it:0,h:.05,side:w});for(let w of[172,188,204,220,236,250])oe(f,_(w,230.4,-.055),_(w,230.4,.055),.0016,.0016,$.black,4,.8);ve(f,[[150,272,1],[160,262,1],[178,264,1],[205,284,1],[190,291,1],[165,284,1]],{w:.046,m:$.black,it:0,bev:[.006,.006],h:.05}),ke(f,0,Ce(268),Ie(151)-.003,.058,.0105,.007,$.black,.25),ke(f,0,Ce(268),Ie(151)-.008,.052,.0055,.005,$.tail,.25);{ve(f,[[441,206,1],[447,202,1],[578,203,1],[587,206,1],[585,212,1],[548,210,1],[470,209,1],[445,212,1]],{w:(G,S)=>.082-.012*v(G,545,590),inner:.05,m:$.black,it:0,bev:[.004,.003],h:.04});for(let G of[447,480,514,548,580])ke(f,0,Ce(206.5),Ie(G),.055,.0045,.01,$.black,.02);for(let[G,S]of[[470,215],[550,217]])for(let z of[-1,1])ke(f,z*.055,Ce(S),Ie(G),.012,.014,.02,$.dark,-.3)}ve(f,[[583,213,1],[603,211,1],[611,222],[618,240],[617,249,1],[612,255,1],[603,236],[594,224]],{w:(w,G)=>.098-.03*v(G,235,210),bev:[.006,.006],m:$.bronze2,it:1,crown:.008}),ve(f,[[580,302,1],[604,299,1],[617,312,1],[612,335,1],[585,347,1]],{w:.118,inner:.06,m:$.shell,it:0,bev:[.009,.008],h:.03}),ve(f,[[624,344,1],[643,349,1],[640,362,1],[617,421,1],[600,414,1],[600,400,1]],{w:.135,inner:.118,m:$.black,it:0,bev:[.006,.005],h:.03});{let w=[630,352],G=[610,412],S=26;for(let z=0;z<=S;z++){let V=z/S,H=si(w[0],G[0],V),ot=si(w[1],G[1],V);ke(f,0,Ce(ot),Ie(H)+.004,.118,.0012,.017,$.alu,-.32,0,0,.8)}ke(f,0,Ce(382),Ie(618),.117,.072,.009,$.dark,.32)}for(let w of[-1,1]){let G=[];for(let S=0;S<=28;S++){let z=S/28*6.2832,V=Math.cos(z)*5,H=Math.sin(z)*5+(Math.sin(z)>=0?19:-19),ot=.37;G.push(_(616.5+V*Math.cos(ot)-H*Math.sin(ot),386+V*Math.sin(ot)+H*Math.cos(ot),w*.1362))}rn(f,G,.0021,$.yellow,80,5,1)}for(let w of[-1,1]){let G=(z,V,H=.0125,ot=$.frame)=>oe(f,_(z[0],z[1],w*z[2]),_(V[0],V[1],w*V[2]),H,H,ot,9,.9);G([640,248,.03],[606,282,.098],.0165),G([606,282,.098],[448,378,.118],.0165),G([448,378,.118],[418,336,.1],.0115),G([636,268,.03],[612,334,.1],.0125),G([612,334,.1],[570,366,.122]),G([570,366,.122],[508,405,.124]),G([508,405,.124],[450,418,.122]),G([427,334,.1],[562,299,.112],.0085),G([578,300,.105],[580,358,.118],.0105),G([487,360,.118],[572,362,.122],.0095),G([475,366,.12],[505,404,.124],.0095),G([448,378,.118],[450,418,.122],.013),G([418,336,.1],[370,366,.085],.011),G([448,378,.11],[350,340,.075],.0095),ve(f,[[432,372,1],[454,372,1],[456,395,1],[438,418,1],[432,446,1],[414,452,1],[410,432,1],[424,404,1]],{w:.128,inner:.112,m:$.frame,it:0,bev:[.004,.004],side:w,h:.05}),ve(f,[[552,390,1],[588,366,1],[591,384,1],[578,410,1],[574,446,1],[562,450,1],[562,410,1]],{w:.132,inner:.118,m:$.frame,it:0,bev:[.004,.004],side:w,h:.05});for(let[z,V]of[[559,391],[586,373],[569,443],[443,384],[444,410],[420,440]])oe(f,_(z,V,w*.12),_(z,V,w*.1365),.0065,.0055,$.steel,6,1);ve(f,[[300,437,1],[313,433,1],[331,444,1],[351,467,1],[420,463,1],[431,447,1],[439,456,1],[441,484,1],[431,495,1],[352,491,1],[341,480,1],[318,470,1]],{w:.134,inner:.118,m:$.black,it:0,bev:[.006,.005],side:w,h:.05});for(let[z,V,H]of[[429,460,.0105],[420,494,.008],[434,490,.008],[413,505,.007],[350,485,.009]])oe(f,_(z,V,w*.13),_(z,V,w*.142),H,H*.85,$.steel,10,1);oe(f,_(374,478,w*.13),_(374,478,w*.225),.0095,.0105,$.steel,8,1),ke(f,w*.19,Ce(475),Ie(374),.036,.0055,.018,$.dark);for(let z=0;z<5;z++)ke(f,w*(.162+z*.014),Ce(473),Ie(374),.0025,.005,.017,$.steel);oe(f,_(430,497,w*.14),_(478,512,w*.15),.006,.005,$.dark,6),oe(f,_(478,512,w*.14),_(478,512,w*.2),.0065,.0065,$.steel,7);let S=(z,V)=>si(.122,.098,v(z,210,400));ve(f,[[418,452,1],[424,478,1],[345,482,1],[262,492],[205,502],[175,500],[170,484],[182,474],[262,462],[330,450,1]],{w:S,inner:.084,m:$.black,it:1,bev:[.006,.005],side:w,h:.03}),ve(f,[[402,418,1],[412,432,1],[330,450,1],[240,470,1],[226,466,1],[320,430,1]],{w:z=>S(z)-.006,inner:.086,m:$.black,it:0,bev:[.005,.004],side:w,h:.05}),oe(f,_(184,487,w*.1),_(184,487,w*.137),.019,.017,$.steel,6,1),oe(f,_(184,487,w*.1),_(184,487,w*.142),.009,.009,$.dark,10,1)}oe(f,_(644,205,0),_(662,252,0),.031,.031,$.frame,14),ve(f,[[402,462,1],[440,432,1],[500,424,1],[566,430,1],[588,470,1],[592,505,1],[560,534,1],[440,534,1],[402,512,1]],{w:(w,G)=>.118-.02*v(w,545,590)-.02*v(w,440,405),m:$.dark,it:0,bev:[.012,.01],h:.02}),ve(f,[[507,408,1],[562,402,1],[570,436,1],[512,440,1]],{w:.086,m:$.dark,it:0,bev:[.004,.004],h:.05});for(let w=0;w<5;w++)ve(f,[[504+w,410+w*5.4,1],[565+w*1.2,403.5+w*5.4,1],[565.4+w*1.2,405.8+w*5.4,1],[504.4+w,412.3+w*5.4,1]],{w:.1,m:$.alu2,it:0,bev:[.001,.001],h:.1});ve(f,[[508,356,1],[520,348,1],[566,350,1],[578,366,1],[566,402,1],[506,408,1]],{w:.09,m:(w,G)=>G<370?$.bronze2:$.dark,it:0,bev:[.01,.008],h:.02}),ve(f,[[452,385,1],[500,372,1],[506,402,1],[462,418,1]],{w:.06,m:$.dark,it:1,bev:[.006,.006],h:.05});for(let w of[-1,1]){let G=w<0?485:500,S=479,z=w<0?.15:.14,V=w<0?.081:.071,H=(it,et,K,B,Y=36,I=it)=>oe(f,_(G,S,w*et),_(G,S,w*K),it,I,B,Y,1);if(ve(f,w<0?[[449,462,1],[455,444,1],[474,436,1],[522,439,1],[539,462,1],[540,480,1],[527,505,1],[511,531,1],[480,531,1],[450,521,1],[446,492,1]]:[[462,452,1],[490,440,1],[528,446,1],[540,474,1],[530,506,1],[500,524,1],[466,510,1]],{w:z-.013,inner:.1,m:$.bronze,it:0,bev:[.006,.006],side:w,h:.05}),H(V,.1,z+.004,$.bronze),H(V,z+.004,z+.013,$.bronze,36,V-.009),H(V*.62,z+.012,z+.0145,$.bronze2),H(V*.52,z+.0145,z+.0155,$.bronze),w<0){Vr(f,"H",G-5.5,S-10,20,0,()=>z+.0163,w,$.badge2,.62),rn(f,Hr([[471,465],[499,465],[499,493],[471,493]],2).concat([[474.5,465]]).map(it=>_(it[0],it[1],w*(z+.0157))),.0016,$.badge2,40,4,1);for(let it of[-7,0,7])ke(f,w*(z+.016),Ce(462.5-(it?0:1.5)),Ie(G+it),.001,.0055,.004,$.badge2)}let ot=w<0?[[450,462],[457,443],[482,434],[524,438],[540,474],[529,502],[512,529],[486,533],[461,526],[447,494]]:[[462,452],[490,440],[528,446],[540,474],[530,506],[500,524],[466,510]];for(let[it,et]of ot)oe(f,_(it,et,w*.11),_(it,et,w*(z-.008)),.0095,.0085,$.bronze,8,1),oe(f,_(it,et,w*(z-.009)),_(it,et,w*(z-.003)),.0052,.0045,$.steel,6,1);if(w<0){for(let[it,et]of[[492,520],[504,517],[515,511]])oe(f,_(it,et,w*(z-.01)),_(it+5,et-14,w*(z-.01)),.003,.003,$.bronze2,5,1);oe(f,_(462,504,-.12),_(462,504,-.146),.013,.012,$.dark,14,1),oe(f,_(534,461,-.12),_(534,461,-.15),.015,.014,$.dark,8,1),oe(f,_(537,523,-.09),_(537,523,-.12),.024,.022,$.dark,20,1)}}ve(f,[[446,330,1],[500,312,1],[566,298,1],[574,352,1],[508,352,1],[470,372,1],[446,366,1]],{w:w=>.066-.012*v(w,520,570),m:$.black,it:0,bev:[.012,.01],h:.03});for(let w of[-1,1])rn(f,[_(436,352,w*.06),_(480,330,w*.078),_(520,318,w*.075),_(566,306,w*.07),_(612,296,w*.05)],.0042,$.rubber,20,5),rn(f,[_(470,410,w*.1),_(482,380,w*.09),_(500,344,w*.078),_(540,330,w*.07)],.0035,$.rubber,16,5),ke(f,w*.07,Ce(330),Ie(486),.006,.012,.02,$.dark,.3),oe(f,_(526,372,w*.088),_(526,372,w*.1),.022,.019,$.alu2,16);ve(f,[[405,462,1],[440,455,1],[452,480,1],[440,512,1],[408,506,1]],{w:.134,inner:.1,m:$.black,it:0,bev:[.007,.006],side:1,h:.05});for(let w of[1,-1]){let G=_(420,484-w*13,.108),S=_(184,481-w*41,.108);oe(f,G,S,.0078,.0078,$.dark,6,.8)}ve(f,[[205,444,1],[215,434,1],[400,463,1],[398,471,1]],{w:.118,inner:.1,m:$.black,it:0,bev:[.004,.003],side:1,h:.08}),ve(f,[[432,547,1],[452,524,1],[540,522,1],[596,499,1],[604,524,1],[579,546,1]],{w:w=>.112-.03*v(w,550,604),m:$.black,it:0,bev:[.008,.008],h:.03});for(let w of[-1,1])for(let[G,S]of[[448,541],[501,542],[544,539],[567,533],[584,520]])oe(f,_(G,S,w*.09),_(G,S,w*.115),.0055,.005,$.steel,6,1);rn(f,[_(566,392,-.02),_(594,398,-.03),_(606,430,-.05),_(604,480,-.06),_(588,515,-.05),_(560,528,-.03)],.021,$.heat,34,12,1),ve(f,[[330,508],[342,497],[368,494,1],[402,505,1],[410,532,1],[388,541,1],[350,536,1]],{w:.118,m:$.dark,it:1,bev:[.014,.012],steps:2,h:.03}),rn(f,[_(372,518,-.1),_(352,517,-.122),_(332,512,-.142),_(312,503,-.155)],.023,$.steel,20,14,1);for(let w of[349,356])oe(f,_(w,517,-.112),_(w+3,517.5,-.114),.0265,.0265,$.steel,18,1);{let w=[[168,393,1],[201,396,1],[213,409,1],[232,427,1],[287,457,1],[326,498,1],[312,523,1],[256,508,1],[232,486,1],[170,441,1],[159,434,1],[158,414,1]],G=(S,z)=>.213-.038*v(S,235,325)-.006*v(S,185,158)-.012*v(Wr(z-418-(S-180)*.52),14,40);ve(f,w,{w:G,inner:.128,m:(S,z)=>$.black,it:0,bev:[.018,.016],side:-1,h:.02}),rn(f,[[199,397.5],[187,416],[172,440]].map(([S,z])=>_(S,z,-(G(S,z)-(z<400||z>435?.008:-8e-4)))),.0022,$.dark,10,5,.6),oe(f,_(172,404,-.17),_(164,398,-.17),.029,.029,$.dark,18,.5),oe(f,_(165,399,-.17),_(161.5,396.5,-.17),.031,.031,$.steel,18,1),oe(f,_(162.5,397.2,-.17),_(161,396,-.17),.026,.026,$.rubber,18,.15),Vr(f,"HUSQVARNA",226,452,7.5,.62,(S,z)=>G(S,z)+8e-4,-1,$.badge,.62,3),rn(f,Hr([[232,485],[238,480],[262,493],[271,488],[268,477],[252,468]],2,!1).map(S=>_(S[0],S[1],-(G(...S)+6e-4))),.0011,$.badge2,30,4,1),ke(f,-.128,Ce(424),Ie(262),.012,.03,.012,$.dark,.5)}{let w=[366,356],G=[334,434],S=(H,ot,it)=>{let et=G[0]-w[0],K=G[1]-w[1],B=Ps(et,K),Y=-K/B,I=et/B;return _(w[0]+et*H+Y*Math.cos(it)*ot,w[1]+K*H+I*Math.cos(it)*ot,-.045+Math.sin(it)*ot/430)},z=[];for(let H=0;H<=90;H++)z.push(S(.12+.66*H/90,16,H/90*6*6.2832));rn(f,z,.0062,$.white,190,7,1);let V=(H,ot,it,et)=>oe(f,S(H,0,0),S(ot,0,0),it,it,et,16,.9);V(0,1.08,.015,$.dark),V(.06,.12,.041,$.white),V(.78,.84,.041,$.white),V(.84,.92,.03,$.amber2),V(.92,.97,.034,$.dark)}ve(f,[[262,367,1],[274,374],[294,396],[308,420],[313,442,1],[301,446,1],[290,424],[276,397],[258,376,1]],{w:.062,m:$.black,it:1,bev:[.008,.008],crown:.006}),ve(f,[[116,357,1],[114,372],[96,392],[76,424],[62,452],[56,470],[38,481,1],[36,466],[44,434],[66,396],[92,368],[108,358]],{w:w=>.082-.018*v(w,60,34),m:$.black,it:2,bev:[.01,.012],crown:.004,h:.02}),ve(f,[[36,366,1],[92,367,1],[78,388,1],[57,428,1],[28,441,1],[33,419,1],[50,397,1],[51,374,1]],{w:.034,m:$.black,it:0,bev:[.004,.004],h:.05});for(let w of[-1,1])rn(f,[_(184,474,w*.128),_(150,420,w*.13),_(112,384,w*.105),_(92,380,w*.06)],.0085,$.dark,18,7),oe(f,_(52,384,w*.03),_(50,384,w*.105),.0055,.0045,$.dark,6),ke(f,w*.122,Ce(384),Ie(49),.021,.01,.011,$.black),ke(f,w*.123,Ce(384),Ie(44),.018,.0075,.003,$.amber);ke(f,0,Ce(406),Ie(35),.078,.058,.0025,$.plate,.36),ke(f,0,Ce(406),Ie(35)+.003,.083,.063,.0015,$.dark,.36),ke(f,0,Ce(368),Ie(40),.03,.006,.012,$.dark);{let w=new Ke(On);Vr(w,"NA 401",0,0,20,0,()=>0,-1,$.dark,.75,3.6);let G=w.d.position,S=Ie(0),z=Ce(10),V=0;for(let K=2;K<G.length;K+=3)V=Cs(V,G[K]-S);let H=qn(0,Ce(406),Ie(35),.36),ot=new yi,it=f.n;for(let K=0;K<w.n;K++)ot.set(-(G[K*3+2]-S-V/2)*.6,(G[K*3+1]-z)*.95,-.0036).applyMatrix4(H),f.v({position:[ot.x,ot.y,ot.z],normal:[0,.35,-.94],uv:[0,0],aCol:$.dark[0],aMat:$.dark[1],aAO:1});let et=f.idx.length;f.idx.push(...w.idx.map(K=>K+it)),Ts(f,et)}o.position.copy(p),a.position.copy(p).negate(),o.add(a),r.add(o);for(let w of[-1,1]){let G=w*.099,S=(V,H=0)=>{let ot=(V-205)/275;return _(641+ot*123+H,V,G)},z=(V,H,ot,it,et=18,K=ot)=>oe(A,S(V),S(H),ot,K,it,et,1);z(200,372,.0275,$.fork),z(372,380,.0295,$.steel),z(380,392,.0265,$.steel),z(392,398,.0285,$.red),z(398,463,.0215,$.chrome),z(458,480,.0275,$.dark),z(480,500,.024,$.dark,18,.018),z(197,201,.0245,$.steel),ke(A,G-w*.002,Ce(496),Ie(769),.017,.022,.022,$.dark,.42),oe(A,_(770,497,w*.08),_(770,497,w*.124),.013,.012,$.steel,6,1),ve(A,[[702,384,1],[709,381,1],[742,466,1],[741,478,1],[735,474,1]],{w:.112,inner:.088,m:$.black,it:0,bev:[.003,.003],side:w,h:.05}),ve(A,[[738,376,1],[745,380,1],[782,463,1],[775,470,1],[764,452,1]],{w:.112,inner:.088,m:$.black,it:0,bev:[.003,.003],side:w,h:.05}),ve(A,[[694,334,1],[704,330,1],[719,364,1],[709,369,1]],{w:.1305,inner:.12,m:$.reflex,it:0,bev:[.002,.002],side:w,h:.05}),rn(A,[_(626,186,w*.03),_(624,183,w*.1),_(612,164,w*.19),_(600,160,w*.27),_(578,160,w*.395)],.0112,$.dark,22,10,1),oe(A,_(598,160,w*.28),_(578,160,w*.395),.0172,.0165,$.rubber,14,1);for(let V=0;V<7;V++){let H=V/6.5,ot=_(si(596,580,H),160,w*si(.29,.385,H)),it=_(si(596,580,H)-.7,160,w*(si(.29,.385,H)+.005));oe(A,ot,it,.0182,.0182,$.rubber,12,1)}oe(A,_(578,160,w*.395),_(575.5,160,w*.409),.0172,.015,$.steel,14,1),ke(A,w*.262,Ce(163),Ie(603),.019,.022,.024,$.black,0,w*.4),oe(A,_(601,160,w*.273),_(600,160,w*.281),.025,.025,$.dark,16),rn(A,[_(613,163,w*.245),_(620,166,w*.29),_(612,167,w*.392)],.0055,$.dark,12,6,1),ke(A,w*.225,Ce(155),Ie(618),.022,.012,.017,$.black,0,w*.3),rn(A,[_(606,150,w*.245),_(603,125,w*.262),_(598,92,w*.3)],.0052,$.dark,12,7,1);{let V=qn(w*.318,Ce(67),Ie(596),-.1,w*-.1,w*-.1),H=[[-.04,-.052],[.03,-.056],[.05,-.018],[.048,.04],[.026,.058],[-.03,.052],[-.05,.016]].map(B=>[B[0]*w,B[1]]),ot=Hr(H,2),it=ot.map(B=>new Lt(B[0],B[1])),et=new Sa(new fs(it));yn(A,et,$.visor,V.clone().multiply(qn(0,0,-.0035,0,Math.PI,0,[-1,1,1])),1);let K=new Ir(new fs(it),{depth:.006,bevelEnabled:!0,bevelThickness:.013,bevelSize:-.018,bevelOffset:.004,bevelSegments:3});yn(A,K,$.black,V.clone().multiply(qn(0,0,.01)))}oe(A,_(626,200,w*.045),_(626,184,w*.045),.013,.012,$.dark,10),ke(A,w*.045,Ce(184),Ie(626),.014,.012,.016,$.dark),ve(A,[[664,214,1],[676,207,1],[692,212,1],[696,246,1],[690,288,1],[680,290,1],[676,250,1]],{w:.072,inner:.06,m:$.dark,it:0,bev:[.003,.003],side:w,h:.05}),oe(A,_(686,262,w*.06),_(686,262,w*.084),.009,.008,$.steel,8,1),rn(A,[_(672,236,w*.08),_(690,246,w*.12),_(700,249,w*.145)],.0055,$.dark,8,6),ke(A,w*.155,Ce(249),Ie(702),.02,.01,.011,$.black),ke(A,w*.156,Ce(249),Ie(707),.017,.0075,.003,$.amber)}ve(A,[[622,208,1],[652,196,1],[662,208,1],[630,222,1]],{w:.124,m:$.dark,it:0,bev:[.006,.006],h:.06}),ve(A,[[672,300,1],[699,291,1],[707,304,1],[679,316,1]],{w:.126,m:$.dark,it:0,bev:[.006,.006],h:.06});{let w=qn(0,Ce(258),Ie(704),-.05),G=(z,V,H,ot,it,et=44)=>{let K=new us(V,z,ot-H,et,1);yn(A,K,it,w.clone().multiply(qn(0,0,(H+ot)/2,Math.PI/2)),1)},S=(z,V,H=0)=>yn(A,z,V,w.clone().multiply(qn(0,0,H)),1);G(.052,.082,-.058,-.02,$.black),G(.082,.0965,-.02,-.006,$.black),G(.0985,.0985,-.006,.02,$.black),G(.0985,.094,.02,.026,$.dark),S(new Pr(.092,44),$.glass,.0265),S(new po(.074,.084,48),$.ring,.0275),S(new Pr(.026,24),$.led,.0275),S(new po(.03,.034,32),$.steel,.0275);for(let z of[-1,1])S(new Li(.04,.005),$.steel,.0276)}{let w=qn(0,Ce(191),Ie(683),-1.14),G=(S,z,V,H,ot)=>yn(A,new us(z,S,H-V,36),ot,w.clone().multiply(qn(0,0,-(V+H)/2,Math.PI/2)),1);G(.05,.04,.004,.026,$.black),G(.056,.056,-.01,.004,$.black),yn(A,new Pr(.05,36),$.glass,w.clone().multiply(qn(0,0,.0105)),1),yn(A,new Li(.062,.04),$.lcd,w.clone().multiply(qn(0,.002,.0112)),1)}ke(A,0,Ce(212),Ie(668),.02,.02,.03,$.dark),ve(A,[[814,364,1],[790,357],[760,354],[733,357],[704,368],[674,392],[650,420],[637,442,1],[655,444,1],[672,420],[700,391],[735,374],[762,369],[790,370],[811,373,1]],{w:w=>.07-.022*v(w,760,814)-.012*v(w,690,640),m:$.black,it:2,bev:[.012,.009],crown:.006,h:.02});for(let w of[-1,1])ve(A,[[702,378,1],[742,366,1],[752,384,1],[716,396,1]],{w:.092,inner:.062,m:$.black,it:0,bev:[.004,.004],side:w,h:.05});ve(A,[[694,462,1],[704,452,1],[714,466,1],[712,484,1],[686,492,1],[684,474,1]],{w:.112,inner:.066,m:$.dark,it:0,bev:[.006,.006],side:1,h:.05}),rn(A,[_(700,460,.1),_(676,400,.1),_(680,330,.07),_(660,270,.06),_(640,200,.1),_(618,160,.2)],.0035,$.rubber,30,6),rn(A,[_(616,160,-.2),_(650,190,-.1),_(662,240,-.06),_(640,300,-.05)],.0035,$.rubber,20,6),wo([f,A],[f,A]),c(f.geo(),r),c(A.geo(),a);let T=new hn;T.position.set(0,g,u),a.add(T);let N=c(Cf(g,.112,.222,.157,!1),T),C=new hn;C.position.set(0,M,d),s.add(C);let L=c(Cf(M,.15,.222,.113,!0),C),X=Af({mesh:(w,G)=>{let S=new Ge(w,t);return G.add(S),S},flesh:e||{mat:t},body:r,steerIn:a,PIV:p}),D=new Rn;function J(w,G,S){n.position.set(w.x,w.y,w.z),n.rotation.set(0,w.yaw,0),s.rotation.set(-w.slopePitch,0,-w.lean);let z=.045*Math.sin(w.lean);s.position.set(-z,0,0);let V=-w.pitch,H=Math.sin(V),ot=Math.cos(V),it=w.pitch>0?d:0,et=w.pitch>0?M:0;r.rotation.set(V,0,0),r.position.set(0,w.susp+et-(et*ot-it*H),it-(et*H+it*ot));let K=w.pitch>0?Math.min(.025,(u-d)*w.pitch):u*w.pitch;D.setFromAxisAngle(h,w.delta*1.05+X.micro(w,S)),o.quaternion.copy(D),T.position.y=g-w.susp*.9-K,N.rotation.x=w.wheelF,L.rotation.x=w.wheelR,X.update(w,G,S,D)}n.traverse(w=>{w.isMesh&&(w.frustumCulled=!1)});let R=new vn;R.position.set(0,.823,.56),a.add(R);let q=new vn;q.position.set(0,.8,-.79),r.add(q);let W=new vn;W.position.set(0,.03,d),s.add(W);let Z=X.parts;return{root:n,update:J,headL:R,tailL:q,contact:W,steerIn:a,riderParts:Z}}var qr=(i,t,e,n=0,s=0,r=0)=>new he().compose(new Q(i,t,e),new Rn().setFromEuler(new ui(n,s,r)),new Q(1,1,1)),Wa=[[1,1,1],[0,.24,0,4]],js=[[.012,.014,.017],[0,.06,0,0]],So=[[.02,.02,.022],[0,.6,0,0]];function Df(i,t,e,n){for(let s of[1,-1])for(let r=0;r<e;r++){let o=t.map(c=>[c.p[r],c.p[r+1],c.z]),a=[];for(let c=0;c<t.length-1;c++){let l=o[c],h=o[c+1],p=new Q(l[0][0],l[0][1],l[2]),u=new Q(l[1][0],l[1][1],l[2]),d=new Q(h[0][0],h[0][1],h[2]),g=new Q(h[1][0],h[1][1],h[2]),M=u.sub(d).cross(g.sub(p)).normalize();M.lengthSq()<.5&&M.set(0,1,0),a.push(M)}for(let c=0;c<t.length-1;c++){let l=n(r,c),h=g=>{let M=a[c].clone();return a[g]&&a[g].dot(a[c])>.55&&n(r,g)===l&&M.add(a[g]),M.normalize()},p=h(c-1),u=h(c+1),d=i.n;for(let[g,M,x]of[[o[c][0],o[c][2],p],[o[c][1],o[c][2],p],[o[c+1][1],o[c+1][2],u],[o[c+1][0],o[c+1][2],u]])i.v({position:[g[0]*s,g[1],M],normal:[x.x*s,x.y,x.z],uv:[0,0],aCol:l[0],aMat:l[1],aAO:.45+.55*Math.min(1,g[1]/.7)});s>0?i.quad(d,d+1,d+2,d+3):i.quad(d,d+3,d+2,d+1)}}}function If(i){let t=new Ke(On),e=i?[[-2.2,.9,1,1.02,.8,.5],[-2.16,.95,1.62,1.72,.86,.7],[-1.3,.97,1.78,1.86,.9,.74],[.6,.97,1.78,1.86,.9,.74],[1.25,1,1.25,1.3,.9,.74],[1.95,.85,.9,.95,.86,.7],[2.2,.55,.6,.62,.74,.6]]:[[-2.12,.82,.84,.86,.74,.5],[-2.02,.93,.97,1,.84,.62],[-1.5,.95,1.32,1.38,.88,.6],[-.8,.94,1.42,1.47,.9,.62],[.15,.92,1.4,1.45,.9,.62],[1,.9,.93,.95,.89,.72],[1.75,.78,.8,.83,.86,.66],[2.1,.56,.58,.6,.76,.56]],n=e.map(([l,h,p,u,d,g])=>({z:l,p:[[0,u],[g*.85,u-.01],[g,p],[d,h],[d+.02,h-.12],[d,.42],[d-.08,.24],[0,.22]]}));Df(t,n,7,(l,h)=>{if(l===6||l===5)return So;let p=i?h>=1&&h<=3:h>=1&&h<=4;return l===2&&p||l<=1&&!i&&(h===4||h===1)||l<=1&&i&&h===3?js:Wa});for(let[l,h]of[[e[0][0],-1],[e.at(-1)[0],1]]){let p=h<0?n[0].p:n.at(-1).p,u=t.n,d=[...p.map(g=>[g[0],g[1]]),...p.slice(1,-1).reverse().map(g=>[-g[0],g[1]])];for(let g of d)t.v({position:[g[0],g[1],l],normal:[0,0,h],uv:[0,0],aCol:Wa[0],aMat:Wa[1],aAO:.8});for(let g=1;g<d.length-1;g++)h>0?t.tri(u,u+g+1,u+g):t.tri(u,u+g,u+g+1)}let s=(l,h,p,u,d,g,M)=>yn(t,new fi(u,d,g),M,qr(l,h,p)),r=[[1,.93,.8],[0,.2,7,6]],o=[[1,.03,.02],[0,.3,3.4,6]],a=i?2.16:2.02,c=i?-2.2:-2.08;for(let l of[-1,1])s(l*.56,.6,a+.02,.3,.07,.1,r),s(l*.56,.8,c-.01,.34,.06,.08,o),s(l*.97,.98,i?.95:.72,.16,.11,.08,Wa);s(0,.78,c-.03,1,.02,.04,o),s(0,.5,c-.06,.5,.11,.02,$.plate),s(0,.42,a+.11,.5,.11,.02,$.plate);for(let l of[-1,1])for(let h of[-1.32,1.32]){yn(t,new us(.32,.32,.2,16),$.rubber,qr(l*.79,.32,h,0,0,Math.PI/2),.7),yn(t,new us(.2,.2,.012,10),$.alu,qr(l*.895,.32,h,0,0,Math.PI/2));for(let p=0;p<5;p++)yn(t,new fi(.014,.05,.1),$.dark,qr(l*.903,.32,h,p*1.2566).multiply(qr(0,0,.13)))}return t.geo()}function Lf(i){let t=new Ke(On),e=8.6,n=[[.62,.72,.8],[0,.25,0,3]],s=[[.02,.075,.22],[0,.25,0,3]],r=[[1,.84,.6],[0,.1,.85,6]],o=(l,h,p,u,d,g,M)=>yn(t,new fi(u,d,g),M,qr(l,h,p)),a=i?1.3:0,c=[[-e/2,1],[e/2-a,1],...i?[[e/2-.5,.93],[e/2,.72]]:[]].map(([l,h])=>({z:l,p:[[0,3.42],[.95*h,3.38],[1.2*h,3.05],[1.24*h,1.05],[1.24*h,.55],[1.18*h,.28],[0,.28]]}));Df(t,c,6,(l,h)=>l===2&&h>0?js:l>=3?l===3?s:So:n);{let l=c.at(-1).p,h=t.n,p=[...l,...l.slice(1,-1).reverse().map(u=>[-u[0],u[1]])];for(let u of p)t.v({position:[u[0],u[1],e/2],normal:[0,0,1],uv:[0,0],aCol:i?js[0]:So[0],aMat:i?js[1]:So[1],aAO:1});for(let u=1;u<p.length-1;u++)t.tri(h,h+u+1,h+u)}for(let l of[-1,1]){for(let h=0;h<5;h++){let p=-e/2+1+h*(e-a-1.2)/5+.3;o(l*1.225,2.05,p,.03,1.25,h%2?1.25:1,r),h%2&&o(l*1.235,1.05,p,.02,.8,1.1,js)}i&&o(l*.62,.82,e/2+.02,.3,.12,.06,[[1,.95,.85],[0,.2,9,6]])}return i&&o(0,3,e/2+.02,.9,.22,.04,[[1,.55,.1],[0,.3,2.2,6]]),o(0,3.55,0,1.1,.22,3.2,$.alu),t.geo()}function Uf(i,t,e,n=16){let s=If(!1),r=If(!0),o=i.world,a=Math.random,c=new ce,l=new vn,h=new Map;i.parked.forEach(D=>{let J=(D[0]/150|0)+","+(D[1]/150|0)+(D[4]<.22?"v":"c");h.has(J)||h.set(J,[]),h.get(J).push(D)});let p=[];for(let[D,J]of h){let R=new hs(D.endsWith("v")?r:s,t,J.length);J.forEach((q,W)=>{l.position.set(q[0],0,q[1]),l.rotation.set(0,q[2],0),l.updateMatrix(),R.setMatrixAt(W,l.matrix),R.setColorAt(W,c.setRGB(...q[3]))}),R.computeBoundingSphere(),e.add(R),p.push(R)}let u=new Map,d=D=>D+"";for(let D of i.edges)for(let[J,R]of[[D.a,D.b],[D.b,D.a]])u.has(d(J))||u.set(d(J),[]),u.get(d(J)).push({to:R,e:D});let g=[new hs(s,t,n),new hs(r,t,n)];g.forEach(D=>{D.frustumCulled=!1,D.instanceMatrix.setUsage(Nu),e.add(D)});let M=["#c9ccd0","#15181c","#6b1c1a","#2a4c70","#b7b2a6","#44505a"],x=[];for(let D=0;D<n;D++){let J=i.edges[(D*7+3)%i.edges.length],R=D%2,q={a:R?J.a:J.b,b:R?J.b:J.a,e:J,s:J.L*.5,v:0,van:D%4===0,col:M[D%6],prev:null,x:0,z:0,yaw:0,top:9+a()*4};x.push(q),g[q.van?1:0].setColorAt(D,c.set(q.col)),g[q.van?0:1].setColorAt(D,c.set(q.col))}let f=(D,J,R)=>{let q=i.node(...D.a),W=i.node(...D.b),Z=Math.hypot(W[0]-q[0],W[1]-q[1]),w=(W[0]-q[0])/Z,G=(W[1]-q[1])/Z,S=Math.min(D.e.w*.42,2.9);return R.L=Z,R.x=q[0]+w*J-G*S,R.z=q[1]+G*J+w*S,R.tx=w,R.tz=G,R},A={},_={},v=D=>{let J=u.get(d(D.b)).filter(R=>d(R.to)!==d(D.a));return J[a()*J.length|0]||u.get(d(D.b))[0]},F=11,P=[0,.5].map((D,J)=>({s:D,dir:J?-1:1,v:7.5,stop:0})),U=[0];for(let D=0;D<i.tram.length;D++){let J=i.tram[D],R=i.tram[(D+1)%i.tram.length];U.push(U[D]+Math.hypot(R[0]-J[0],R[1]-J[1]))}let k=U.at(-1),m=(D,J)=>{D=(D%k+k)%k;let R=0,q=U.length-1;for(;q-R>1;){let z=R+q>>1;U[z]<=D?R=z:q=z}let W=i.tram[R],Z=i.tram[(R+1)%i.tram.length],w=i.tramN[R],G=i.tramN[(R+1)%i.tram.length],S=(D-U[R])/(U[R+1]-U[R]);return[W[0]+(Z[0]-W[0])*S+(w[0]+(G[0]-w[0])*S)*J,W[1]+(Z[1]-W[1])*S+(w[1]+(G[1]-w[1])*S)*J]},y=Lf(!0),T=Lf(!1),N=P.map(()=>[y,T,T,y].map(D=>{let J=new Ge(D,t);return e.add(J),J})),C=o.dyn,L=(D,J,R,q,W,Z,w,G,S)=>{let z=[Math.sin(q),Math.cos(q)],V=[z[1],-z[0]];D.cx=J,D.cz=R,D.vx=w,D.vz=G,D.top=S,D.pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([it,et])=>[J+z[0]*et*W+V[0]*it*Z,R+z[1]*et*W+V[1]*it*Z]);let H=D.pts;return(H[1][0]-H[0][0])*(H[2][1]-H[0][1])-(H[1][1]-H[0][1])*(H[2][0]-H[0][0])<0&&H.reverse(),D.nrm=H.map((it,et)=>{let K=H[(et+1)%4],B=Math.hypot(K[0]-it[0],K[1]-it[1]);return[(K[1]-it[1])/B,-(K[0]-it[0])/B]}),D};function X(D,J){C.length=0,x.forEach((R,q)=>{f(R,R.s,A);let W=R.top,Z=A.L,w=Z-R.s;w<26&&(W=Math.min(W,5.2));let G=[Math.sin(R.yaw),Math.cos(R.yaw)],S=(it,et,K)=>{let B=it-R.x,Y=et-R.z,I=B*G[0]+Y*G[1],ft=Math.abs(B*G[1]-Y*G[0]);I>0&&I<K&&ft<2.1&&(W=Math.min(W,Math.max(0,(I-6.2)*.9)))};S(J.x,J.z,20);for(let it of x)it!==R&&(Math.sin(it.yaw)*G[0]+Math.cos(it.yaw)*G[1]>.3||q>x.indexOf(it))&&S(it.x,it.z,15);for(let it of N)for(let et of it)S(et.position.x,et.position.z,16);R.wait=W<.4?(R.wait||0)+D:0,R.wait>6&&(W=3),R.v+=Math.max(-9*D,Math.min(2.6*D,W-R.v)),R.s+=R.v*D,R.next||(R.next=v(R));let z,V;if(w<F){let it={a:R.b,b:R.next.to,e:R.next.e};f(R,Z-F,A),f(it,F,_);let et=Math.min(1,(R.s-(Z-F))/(F*1.6)),K=A.x+A.tx*F,B=A.z+A.tz*F,Y=_.x-_.tx*F,I=_.z-_.tz*F,ft=(K+Y)/2,ht=(B+I)/2,_t=1-et;z=_t*_t*A.x+2*_t*et*ft+et*et*_.x,V=_t*_t*A.z+2*_t*et*ht+et*et*_.z,et>=1&&(R.a=R.b,R.b=R.next.to,R.e=R.next.e,R.s=F,R.next=null)}else z=A.x,V=A.z;let H=z-R.x,ot=V-R.z;if(H*H+ot*ot>1e-5&&H*H+ot*ot<25){let it=Math.atan2(H,ot);R.yaw+=Math.atan2(Math.sin(it-R.yaw),Math.cos(it-R.yaw))*Math.min(1,D*9)}else H*H+ot*ot>=25&&(R.yaw=Math.atan2(A.tx,A.tz));R.x=z,R.z=V,l.position.set(z,0,V),l.rotation.set(0,R.yaw,0),l.scale.setScalar(1),l.updateMatrix(),g[R.van?1:0].setMatrixAt(q,l.matrix),l.scale.setScalar(0),l.updateMatrix(),g[R.van?0:1].setMatrixAt(q,l.matrix),C.push(L(R.box||(R.box={}),z,V,R.yaw,2.15,.92,Math.sin(R.yaw)*R.v,Math.cos(R.yaw)*R.v,1.45))}),g.forEach(R=>R.instanceMatrix.needsUpdate=!0),P.forEach((R,q)=>{let W=1.75*R.dir,Z=m(R.s*k+R.dir*7,W),w=Math.hypot(Z[0]-J.x,Z[1]-J.z),G=m(R.s*k,W),S=(J.x-G[0])*(Z[0]-G[0])+(J.z-G[1])*(Z[1]-G[1])>0,z=w<14&&S?0:8;R.v+=Math.max(-5*D,Math.min(1.2*D,z-R.v)),R.s=(R.s+R.dir*R.v*D/k+1)%1,N[q].forEach((V,H)=>{let ot=R.s*k-R.dir*H*8.95,it=m(ot+4.3*R.dir,W),et=m(ot-4.3*R.dir,W),K=Math.atan2(it[0]-et[0],it[1]-et[1]);V.position.set((it[0]+et[0])/2,0,(it[1]+et[1])/2),V.rotation.y=H===3?K+Math.PI:K,C.push(L(V.box||(V.box={}),V.position.x,V.position.z,K,4.5,1.27,Math.sin(K)*R.v,Math.cos(K)*R.v,3.4))})})}return{update:X,parked:p,live:g,cars:x,tm:N}}var mh=620,Si=Math.random,qa=class{constructor(){let t=new Dr;t.setAttribute("position",new Te([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.P=new Ki(new Float32Array(mh*4),4),this.Q=new Ki(new Float32Array(mh*4),4),t.setAttribute("iP",this.P),t.setAttribute("iQ",this.Q),t.instanceCount=0,this.g=t,this.m=new wn({glslVersion:Ii,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAsp:{value:2}},vertexShader:"in vec4 iP,iQ; uniform float uAsp; out vec2 p; out vec2 k; void main(){ p=position.xy*1.15; k=iQ.zw; float c=cos(iQ.y),s=sin(iQ.y); vec2 q=mat2(c,s,-s,c)*(p*vec2(1.,iQ.x))*iP.z; gl_Position=vec4(iP.x*2.-1.+q.x*2./uAsp,iP.y*2.-1.+q.y*2.,0.,1.); }",fragmentShader:"in vec2 p; in vec2 k; layout(location=0) out vec4 o; void main(){ float a=atan(p.y,p.x); float r=length(p)*(1.+k.y*(.10*sin(a*2.+k.x*20.)+.06*sin(a*3.-k.x*37.))); if(r>1.) discard; float h=1.-r*r; vec2 n=p*(.35+.65*r*r); o=vec4(n*.43+.5,h,smoothstep(1.,.72,r)); }"}),this.scene=new Zi;let e=new Ge(t,this.m);e.frustumCulled=!1,this.scene.add(e),this.cam=new Yi,this.rt=new gn(2,2,{depthBuffer:!1}),this.d=[],this.mist=0,this.seed=0,this.c0=new ce().setRGB(.5,.5,0,di)}size(t,e){this.rt.setSize(Math.max(2,t),Math.max(2,e)),this.m.uniforms.uAsp.value=t/e}get on(){return this.d.length>0||this.mist>.01}splash(t,e=.5){this.mist<.04&&(this.seed=Si()*90),this.mist=Math.min(1,this.mist+.08+t*.3);let n=16+Math.round(t*80*(.6+Si()*.8)),s=this.m.uniforms.uAsp.value;for(let r=0;r<n&&this.d.length<mh;r++){let o=Math.PI*(.5+(Si()+Si()-1)*.62),a=.1+Si()**.75*(.55+.55*t),c=Math.cos(o),l=Math.sin(o),h=Si(),p=h<.07?.01+Si()*.0055:.0036+h*h*.0098,u=.05+Si()*.09,d=e+c*a*1.5/s*1.3,g=.04+l*a;this.d.push({x:d,y:g,r:p,vx:c*.5/s,vy:l*.5,an:Math.atan2(-c,l),hit:u,l:-Si()*.08,L:.16+Si()*.34+p*16,k:Si(),st:1.6+Si()*2.4})}}update(t,e){let n=Math.min(1,e/30);this.mist=Math.max(0,this.mist-t*(1.15+.6*n));let s=0;for(let r of this.d)r.l+=t,!(r.l>r.L||r.y<-.02||r.y>1.02)&&(r.l>=0&&(r.hit>0?(r.hit-=t,r.x+=r.vx*t,r.y+=r.vy*t):(r.st+=(1.05-r.st)*Math.min(1,t*11),r.x+=(r.x-.5)*n*.1*t,r.y+=((r.y-.45)*n*.08-r.r*1.5)*t)),this.d[s++]=r);this.d.length=s,this.d.forEach((r,o)=>{let a=Math.max(0,r.l)/r.L;this.P.setXYZW(o,r.x,r.y,r.l<0?0:r.r*Math.min(1,r.l*26+.4)*Math.sqrt(1-a*a),0),this.Q.setXYZW(o,r.st,r.an*Math.min(1,Math.max(0,r.st-1)),r.k,.7)}),this.g.instanceCount=s,this.P.needsUpdate=this.Q.needsUpdate=!0}render(t){t.setRenderTarget(this.rt),t.setClearColor(this.c0,0),t.clear(),t.render(this.scene,this.cam),t.setClearColor(0,0)}};var Yv=Ui,Zv="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Xa=[{name:"niska",px:55e4,msaa:0,steps:8,refl:.34,shadow:1024,bloom:4,ao:5,blur:0},{name:"\u015Brednia",px:95e4,msaa:2,steps:11,refl:.42,shadow:1536,bloom:5,ao:7,blur:0},{name:"wysoka",px:15e5,msaa:4,steps:15,refl:.5,shadow:2048,bloom:5,ao:9,blur:1},{name:"ultra",px:29e5,msaa:4,steps:20,refl:.6,shadow:2048,bloom:6,ao:11,blur:1}],gh=`
uniform vec4 uFog;            // g\u0119sto\u015B\u0107, wysoko\u015B\u0107, zamglenie sta\u0142e, si\u0142a \u015Bwiat\u0142a
uniform vec3 uCam; uniform mat4 uIP,uCW; uniform highp sampler2D tDepth; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 rayV(vec2 uv){ vec4 p=uIP*vec4(uv*2.-1.,1.,1.); return p.xyz/-p.z; }
float optD(float y0,float dy,float t){ float a=max(y0,0.)/uFog.y; float k=dy*t/uFog.y; float e=abs(k)<1e-3?1.:(1.-exp(-clamp(k,-20.,40.)))/k; return uFog.x*exp(-a)*e*t+uFog.z*t; }
`,Ya=class{constructor(t,e){this.r=t,this.scene=e,this.depthMat=Na(),this.quad=new Ge(new Li(2,2)),this.quad.frustumCulled=!1,this.qs=new Zi,this.qs.add(this.quad),this.qc=new Yi,this.shCam=new ao(-1,1,1,-1,1,900),this.refCam=new Ln,this.bias=new he().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.farRT=this.shadowRT(2048),this.dirtyFar=!0,this.u={uFog:{value:new Be(.004,18,4e-4,1)},uCam:{value:new Q},uIP:{value:new he},uCW:{value:new he},tDepth:{value:null},uNF:{value:new Lt}};let n=(r,o,a)=>new wn({glslVersion:Ii,vertexShader:Zv,fragmentShader:`layout(location=0) out vec4 o; in vec2 vUv;
`+o,uniforms:r,depthTest:!1,depthWrite:!1,defines:a||{}});this.mAtmo=n({...Wn,...this.u,uRes:{value:new Lt}},Fi+gh+`uniform vec2 uRes;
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
        o=vec4(L,ao); }`),this.mBlur=n({t:{value:null},uPx:{value:new Lt},...this.u},gh+`uniform sampler2D t; uniform vec2 uPx;
      void main(){ float z=linZ(textureLod(tDepth,vUv,0.).r); vec4 s=vec4(0.); float w=0.; for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){ vec2 u=vUv+(vec2(x,y)+.5)*uPx; float q=linZ(textureLod(tDepth,u,0.).r); float k=1./(1.+abs(q-z)*22./z*2.); s+=textureLod(t,u,0.)*k; w+=k; } o=s/w; }`);let s=gh+`uniform sampler2D tS,tA; uniform vec2 uHalf; 
      vec4 atmo(vec2 uv,float z){ vec2 q=uv/uHalf-.5; vec2 i=floor(q),f=q-i; vec4 s=vec4(0.); float w=0.; for(int k=0;k<4;k++){ vec2 g=vec2(k&1,k>>1); vec2 u=(i+g+.5)*uHalf; float d=linZ(textureLod(tDepth,u,0.).r); float b=(k%2==1?f.x:1.-f.x)*(k>1?f.y:1.-f.y)+.02; b/=1.+abs(d-z)*30./z; s+=textureLod(tA,u,0.)*b; w+=b; } return s/w; }
      float trans(vec2 uv,float d){ float z=linZ(d); vec3 rv=rayV(uv); float l=length(rv); vec3 rd=mat3(uCW)*rv/l; return exp(-optD(uCam.y,rd.y,d>=1.?2600.:z*l)); }
      vec3 scene(vec2 uv){ float d=textureLod(tDepth,uv,0.).r; vec4 a=atmo(uv,linZ(d)); vec3 c=textureLod(tS,uv,0.).rgb; float lum=dot(c,vec3(.3,.6,.1)); float ao=mix(a.a,1.,smoothstep(1.2,3.5,lum)); return c*ao*trans(uv,d)+a.rgb; }`;this.mPre=n({...this.u,tS:{value:null},tA:{value:null},uHalf:{value:new Lt},uPx:{value:new Lt}},s+`uniform vec2 uPx;
      void main(){ vec3 s=vec3(0.); float w=0.; for(int i=0;i<5;i++){ vec2 q=i==0?vec2(0.):vec2(i==1||i==3?-1.:1.,i<3?-1.:1.); vec3 c=textureLod(tS,vUv+q*uPx,0.).rgb; float d=textureLod(tDepth,vUv+q*uPx,0.).r; c=min(c,vec3(24.))*trans(vUv,d); float k=1./(1.+max(c.r,max(c.g,c.b))); s+=c*k; w+=k; } vec3 c=s/w+textureLod(tA,vUv,0.).rgb*.6; float l=max(c.r,max(c.g,c.b)); float kn=clamp(l-.75,0.,.9); kn=kn*kn/3.6; o=vec4(c*max(kn,l-1.2)/max(l,1e-3),1.); }`),this.mDown=n({t:{value:null},uPx:{value:new Lt}},`uniform sampler2D t; uniform vec2 uPx; #define S(x,y) textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb
      void main(){ vec3 c=S(0.,0.)*.125+(S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))*.125+(S(-2.,0.)+S(2.,0.)+S(0.,-2.)+S(0.,2.))*.0625+(S(-2.,-2.)+S(2.,-2.)+S(-2.,2.)+S(2.,2.))*.03125; o=vec4(c,1.); }`.replace("#define",`
#define`).replace(`.rgb
`,`.rgb
`)),this.mUp=n({t:{value:null},uPx:{value:new Lt},k:{value:1}},`uniform sampler2D t; uniform vec2 uPx; uniform float k;
      vec3 S(float x,float y){ return textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb; }
      void main(){ o=vec4((S(0.,0.)*4.+(S(-1.,0.)+S(1.,0.)+S(0.,-1.)+S(0.,1.))*2.+S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))/16.*k,1.); }`),this.mUp.blending=ia,this.mUp.transparent=!0,this.mFinal=n({...this.u,tS:{value:null},tA:{value:null},tB:{value:null},uHalf:{value:new Lt},uExp:{value:1},uSpd:{value:0},uRush:{value:0},uTime:Wn.uTime,uFade:{value:0},tW:{value:null},uDrops:{value:0},uGr:{value:1},uMist:{value:new Q},uTint:{value:new ce(1,1,1)},uC:{value:new Lt(.5,.45)}},Mo+s+`uniform sampler2D tB,tW; uniform float uDrops,uGr; uniform vec3 uMist; uniform float uExp,uSpd,uRush,uTime,uFade; uniform vec3 uTint; uniform vec2 uC;
      vec3 aces(vec3 c){ // ACES RRT+ODT, dopasowanie Stephena Hilla
        c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c; vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.432951)+.238081; c=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      // mikrokrople: siatka kom\xF3rek, w ka\u017Cdej najwy\u017Cej jedna kropelka; znikaj\u0105 po kolei, gdy mgie\u0142ka schnie
      vec3 mist(vec2 u,float n){ vec2 q=u*n,c=floor(q); vec2 h=h22(c+uMist.y),f=fract(q)-.5-(h-.5)*.55; float s=h21(c*1.7+uMist.y+7.),lim=uMist.x*(.35+.65*smoothstep(1.15,.1,vUv.y+.25*abs(vUv.x-.5))); float r=mix(.13,.37,s*s)*smoothstep(lim,lim-.12,h21(c+uMist.y+31.)); float d=length(f); return r<.02?vec3(0.):vec3(f/r,1.)*smoothstep(r,r*.72,d); }
      void main(){ vec2 uv=vUv; vec4 dw=vec4(0.); float dm=0.; vec3 mi=vec3(0.); if(uMist.x>.01){ vec2 u=vUv*vec2(uMist.z,1.); mi=mist(u,28.); vec3 m2=mist(u+.37,54.); mi=mi.z>.0?mi:m2; } if(uDrops>.5){ dw=texture(tW,vUv); dm=smoothstep(.02,.30,dw.b); if(dm>0.) uv=clamp(vUv-(dw.rg-.5)*.16*dm,.003,.997); } if(dm<=0.) uv=clamp(uv-mi.xy*.062*mi.z,.003,.997); vec3 c=scene(uv); vec2 r=vUv-uC; float e=dot(r,r);
        // rozmycie p\u0119du: przy dodaniu gazu i du\u017Cej pr\u0119dko\u015Bci obraz rozci\u0105ga si\u0119 od punktu, w kt\xF3ry jedziesz
        float k=uSpd*smoothstep(.035,.40,e); if(k>.015&&dm<.01){ vec3 s=vec3(0.); float j=ign(gl_FragCoord.xy+fract(uTime)*50.),wt=0.; for(int i=0;i<BN;i++){ float g=(float(i)+j)/float(BN),w=1.-.45*g; vec2 q=vUv-r*k*.30*g; s+=min(textureLod(tS,q,0.).rgb*trans(q,textureLod(tDepth,q,0.).r)+textureLod(tA,q,0.).rgb,vec3(12.))*w; wt+=w; } c=mix(c,s/wt,smoothstep(.015,.10,k)); }
        // smugi \u015Bwiat\u0142a: jasne punkty ci\u0105gn\u0105 si\u0119 promieni\u015Bcie, a szum po k\u0105cie dzieli je na w\u0142\xF3kna
        if(uRush>.01&&dm<.01){ float asp=float(textureSize(tS,0).x)/float(textureSize(tS,0).y); vec2 ra=r*vec2(asp,1.); float an=atan(ra.y,ra.x),lr=log(length(ra)+.02),m=uRush*smoothstep(.02,.22,e); vec3 st=vec3(0.); float j=ign(gl_FragCoord.yx+fract(uTime)*70.); for(int i=0;i<8;i++){ float g=(float(i)+j)/8.; vec3 b=texture(tB,vUv-r*(.05+.62*g)).rgb; st+=max(min(b,vec3(4.))-.16,vec3(0.))*(1.-g*.8); }
          float fi=vnoise(vec2(an*46.+80.,lr*1.6-uTime*5.)),fj=vnoise(vec2(an*118.+300.,lr*1.1-uTime*8.)); vec3 loc=texture(tB,vUv-r*.35).rgb; c+=st/8.*m*(.65+8.*fi*fi*fi); c+=m*smoothstep(.70,.98,fj)*(loc*1.2+vec3(.034,.032,.030)); }
        c+=texture(tB,uv).rgb*.85; if(dm>0.){ vec2 dn=dw.rg-.5; c*=mix(1.,.78+.40*dw.b,dm); c+=dm*(smoothstep(.09,.0,length(dn-vec2(-.13,.15)))*(.12+c*1.6)+smoothstep(.12,.36,-dn.y)*(.03+.35*c)); } else if(mi.z>0.){ c*=mix(1.,.84,mi.z); c+=mi.z*(smoothstep(.55,.0,length(mi.xy-vec2(-.35,.42)))*(.12+c*1.45)+smoothstep(.2,.9,-mi.y)*(.05+.40*c)); } if(uMist.x>.01){ float ve=uMist.x*(.35+.65*smoothstep(1.,.0,vUv.y+abs(vUv.x-.5)*.5))*(.75+.5*vnoise(vUv*vec2(uMist.z,1.)*5.+uMist.y)); c=c*(1.-.10*ve)+ve*(texture(tB,vUv).rgb*.32+vec3(.009,.010,.012)); } c*=uExp*uTint*(1.-e*.55);
        c=aces(c); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.08); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); { float fr=floor(uTime*24.); vec2 gp=gl_FragCoord.xy*uGr; float g1=h21(floor(gp)+fr*17.3)-.5,g2=vnoise(gp*.45+fr*9.1)-.5,lm=dot(c,vec3(.3,.6,.1)); c+=(g1*.052+g2*.050)*(.32+.78*uRush)*(.35+.65*smoothstep(1.,.15,lm))*smoothstep(-.02,.10,lm); } c+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.008; o=vec4(c*(1.-uFade),1.); }`,{BN:8}),this.tier=-1,this.lens=new qa}shadowRT(t){let e=new gn(t,t,{generateMipmaps:!1});return e.depthTexture=new Vs(t,t,Xi),e.depthTexture.compareFunction=Ca,e.depthTexture.minFilter=e.depthTexture.magFilter=mn,e}setTier(t){this.tier=t,this.size(this.w,this.h,!0)}size(t,e,n){var u;if(!n&&t===this.w&&e===this.h)return;this.w=t,this.h=e;let s=Xa[this.tier];if(!s||!t)return;let r=Math.min(window.devicePixelRatio||1,3),o=Math.min(r,Math.sqrt(s.px/(t*e))),a=Math.max(2,Math.round(t*o)),c=Math.max(2,Math.round(e*o));this.r.setPixelRatio(1),this.r.setSize(a,c,!1),this.W=a,this.H=c;for(let d of[this.main,this.refl,this.atA,this.atB,this.nearRT,...this.bl||[]])d&&((u=d.depthTexture)==null||u.dispose(),d.dispose());let l={type:Yv,depthBuffer:!1,minFilter:mn,magFilter:mn};this.main=new gn(a,c,{...l,depthBuffer:!0,samples:s.msaa}),this.main.depthTexture=new Vs(a,c,Xi),this.refl=new gn(Math.round(a*s.refl),Math.round(c*s.refl),{...l,depthBuffer:!0,generateMipmaps:!0,minFilter:ci}),this.lens.size(a,c);let h=a>>1,p=c>>1;this.atA=new gn(h,p,l),this.atB=new gn(h,p,l),this.hw=h,this.hh=p,this.bl=[];for(let d=0;d<s.bloom;d++)this.bl.push(new gn(Math.max(1,h>>d),Math.max(1,p>>d),l));this.nearRT=this.shadowRT(s.shadow),Wn.uShNear.value=this.nearRT.depthTexture,Wn.uShFar.value=this.farRT.depthTexture,Wn.uRefl.value=this.refl.texture,Object.assign(this.mAtmo.defines,{STEPS:s.steps,AOS:s.ao}),this.mAtmo.needsUpdate=!0,this.mFinal.defines.BN=s.blur?12:8,this.mFinal.needsUpdate=!0}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}shadow(t,e,n,s,r,o,a){let c=this.shCam,l=Wn.uSunDir.value,h=330;c.left=c.bottom=-r,c.right=c.top=r,c.near=1,c.far=760,c.up.set(0,1,0),c.position.set(0,0,0).add(l),c.lookAt(0,0,0),c.updateMatrixWorld();let p=new Q(e,n,s).applyQuaternion(c.quaternion.clone().invert()),u=2*r/t.width;p.x=Math.round(p.x/u)*u,p.y=Math.round(p.y/u)*u,p.applyQuaternion(c.quaternion),c.position.copy(p).addScaledVector(l,h),c.updateMatrixWorld(),c.updateProjectionMatrix(),o.multiplyMatrices(this.bias,c.projectionMatrix).multiply(c.matrixWorldInverse);let d=[],g=[];this.scene.traverse(M=>{!M.isMesh||!M.visible||(M.userData.noShadow||!a(M)?(M.visible=!1,d.push(M)):(g.push([M,M.material]),M.material=M.userData.depthMat||this.depthMat))}),this.r.setRenderTarget(t),this.r.clear(),this.r.render(this.scene,c);for(let M of d)M.visible=!0;for(let[M,x]of g)M.material=x}reflect(t){let e=this.refCam,n=0;t.updateMatrixWorld();let s=new Q().setFromMatrixPosition(t.matrixWorld),r=new Q(0,0,-1).transformDirection(t.matrixWorld),o=new Q(0,1,0).transformDirection(t.matrixWorld);s.y=2*n-s.y,r.y*=-1,o.y*=-1,e.position.copy(s),e.up.copy(o),e.lookAt(s.clone().add(r)),e.projectionMatrix.copy(t.projectionMatrix),e.updateMatrixWorld(),Wn.uReflM.value.multiplyMatrices(this.bias,e.projectionMatrix).multiply(e.matrixWorldInverse);let a=new Ri(new Q(0,1,0),.02).applyMatrix4(e.matrixWorldInverse),c=new Be(a.normal.x,a.normal.y,a.normal.z,a.constant),l=e.projectionMatrix.elements,h=new Be((Math.sign(c.x)+l[8])/l[0],(Math.sign(c.y)+l[9])/l[5],-1,(1+l[10])/l[14]);c.multiplyScalar(2/c.dot(h)),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let p=[];this.scene.traverse(u=>{u.visible&&u.userData.noRefl&&(u.visible=!1,p.push(u))}),this.r.setRenderTarget(this.refl),this.r.clear(),this.r.render(this.scene,e);for(let u of p)u.visible=!0}render(t,e,n){let s=this.r,r=Xa[this.tier];s.autoClear=!1,this.dirtyFar&&(this.shadow(this.farRT,432,10,250,610,Wn.uShFarM.value,l=>l.userData.static),this.dirtyFar=!1),this.shadow(this.nearRT,e.x,e.y,e.z,44,Wn.uShNearM.value,()=>!0),this.reflect(t),s.setRenderTarget(this.main),s.clear(),s.render(this.scene,t);let o=this.u;o.uCam.value.setFromMatrixPosition(t.matrixWorld),o.uIP.value.copy(t.projectionMatrixInverse),o.uCW.value.copy(t.matrixWorld),o.uNF.value.set(t.near,t.far),o.tDepth.value=this.main.depthTexture,this.mAtmo.uniforms.uRes.value.set(this.hw,this.hh),this.pass(this.mAtmo,this.atA),this.mBlur.uniforms.t.value=this.atA.texture,this.mBlur.uniforms.uPx.value.set(1/this.hw,1/this.hh),this.pass(this.mBlur,this.atB);let a=this.mPre.uniforms;a.tS.value=this.main.texture,a.tA.value=this.atB.texture,a.uHalf.value.set(1/this.hw,1/this.hh),a.uPx.value.set(1/this.W,1/this.H),this.pass(this.mPre,this.bl[0]);for(let l=1;l<r.bloom;l++)this.mDown.uniforms.t.value=this.bl[l-1].texture,this.mDown.uniforms.uPx.value.set(1/this.bl[l-1].width,1/this.bl[l-1].height),this.pass(this.mDown,this.bl[l]);for(let l=r.bloom-1;l>0;l--)this.mUp.uniforms.t.value=this.bl[l].texture,this.mUp.uniforms.k.value=.72,this.mUp.uniforms.uPx.value.set(1/this.bl[l].width,1/this.bl[l].height),this.pass(this.mUp,this.bl[l-1]);let c=this.mFinal.uniforms;c.tS.value=this.main.texture,c.tA.value=this.atB.texture,c.tB.value=this.bl[0].texture,c.uHalf.value.set(1/this.hw,1/this.hh),c.uSpd.value=n.speed,c.uRush.value=n.rush||0,c.uFade.value=n.fade,c.uGr.value=Math.min(1,720/this.H),c.uDrops.value=this.lens.d.length?1:0,c.uMist.value.set(this.lens.mist,this.lens.seed,this.lens.m.uniforms.uAsp.value),this.lens.d.length&&(this.lens.render(s),c.tW.value=this.lens.rt.texture),this.pass(this.mFinal,null)}};var Za=class{constructor(){this.on=!0}start(){var f,A,_;if(this.c){(A=(f=this.c).resume)==null||A.call(f);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.sampleRate,s=this.out=e.createGain(),r=e.createDynamicsCompressor();s.gain.value=0,s.connect(r),r.connect(e.destination);let o=16,a=Math.round(n/50),c=e.createBuffer(1,a*o,n),l=c.getChannelData(0);for(let v=0;v<o;v++){let F=.85+Math.random()*.3;for(let P=0;P<a;P++){let U=P/n,k=Math.exp(-U*210)*Math.sin(2*Math.PI*118*U*(1+.5*Math.exp(-U*90)))*1.1+Math.exp(-U*420)*(Math.random()*2-1)*.55+Math.exp(-((U-.01)**2)*9e4)*-.35+.1*Math.sin(2*Math.PI*25*U);l[v*a+P]+=k*F*.8}}let h=this.eng=e.createBufferSource();h.buffer=c,h.loop=!0;let p=e.createWaveShaper(),u=new Float32Array(257);for(let v=0;v<257;v++)u[v]=Math.tanh((v/128-1)*2.6);p.curve=u,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.Q.value=1.2;let d=e.createBiquadFilter();d.type="peaking",d.frequency.value=240,d.gain.value=7,d.Q.value=1,this.eg=e.createGain(),h.connect(p),p.connect(d),d.connect(this.lp),this.lp.connect(this.eg),this.eg.connect(s),h.start();let g=e.createBuffer(1,n*2,n),M=g.getChannelData(0);for(let v=0;v<M.length;v++)M[v]=Math.random()*2-1;this.nb=g;let x=(v,F,P)=>{let U=e.createBufferSource();U.buffer=g,U.loop=!0;let k=e.createBiquadFilter();k.type=v,k.frequency.value=F,k.Q.value=P;let m=e.createGain();return m.gain.value=0,U.connect(k),k.connect(m),m.connect(s),U.start(),{fl:k,g:m}};this.sq=x("bandpass",1150,7),this.sq2=x("bandpass",760,2.2),this.wind=x("lowpass",500,.4),this.road=x("highpass",3200,.3),(_=e.resume)==null||_.call(e)}set(t,e){this.c&&t.setTargetAtTime(e,this.c.currentTime,.035)}update(t,e,n){if(!this.c)return;this.set(this.out.gain,this.on&&e?.85:0);let s=t.rpm;this.eng.playbackRate.setTargetAtTime(s/6e3*(t.shiftT?.93:1),this.c.currentTime,.02),this.set(this.lp.frequency,420+2600*t.throttle*(s/9e3)+s*.09),this.set(this.eg.gain,.2+.26*t.throttle+.05*s/9e3);let r=t.slide*Math.min(1,t.speed/14);this.set(this.sq.g.gain,r*.16*(1-n*.45)),this.set(this.sq.fl.frequency,900+420*Math.abs(t.beta)+t.speed*9),this.set(this.sq2.g.gain,r*.26);let o=Math.min(1,t.speed/45);this.set(this.wind.g.gain,o*o*.34),this.set(this.wind.fl.frequency,260+1100*o),this.set(this.road.g.gain,n*Math.min(1,t.speed/18)*.045*(t.grounded?1:.1))}hit(t,e=220){if(!this.c||!this.on)return;let n=this.c,s=n.createBufferSource(),r=n.createGain(),o=n.createBiquadFilter();s.buffer=this.nb,o.type="lowpass",o.frequency.value=e,r.gain.setValueAtTime(Math.min(1.4,t),n.currentTime),r.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),s.connect(o),o.connect(r),r.connect(this.out),s.start(0,Math.random()),s.stop(n.currentTime+.4)}chime(t=0){if(!this.c||!this.on)return;let e=this.c;[0,4,7].forEach((n,s)=>{let r=e.createOscillator(),o=e.createGain();r.type="triangle",r.frequency.value=440*2**((n+t)/12),o.gain.setValueAtTime(0,e.currentTime+s*.07),o.gain.linearRampToValueAtTime(.09,e.currentTime+s*.07+.01),o.gain.exponentialRampToValueAtTime(.001,e.currentTime+s*.07+.5),r.connect(o),o.connect(this.out),r.start(e.currentTime+s*.07),r.stop(e.currentTime+s*.07+.55)})}};var Ka=class{constructor(t,e){this.on=t;let n=window.OsloApp;if(this.app=n&&n.vibrate?n:null,this.vib="vibrate"in navigator,!this.app&&!this.vib&&e&&/iP(hone|od)|Mac/.test(navigator.platform||navigator.userAgent)){let s=this.lab=document.createElement("label"),r=document.createElement("input");r.type="checkbox",r.setAttribute("switch",""),r.tabIndex=-1,s.style.cssText="position:absolute;left:-99px;top:0;opacity:0;pointer-events:none",s.setAttribute("aria-hidden","true"),s.append(r),document.body.append(s)}this.ok=!!this.app||e&&this.vib||!!this.lab,this.busy=0,this.t=0,this.next=0,this.n=0}raw(t,e){if(!(!this.on||!this.ok)){this.n++;try{this.app?this.app.vibrate(Math.round(t),Math.max(1,Math.min(255,Math.round(e*255)))):this.lab?this.lab.click():navigator.vibrate(Math.max(5,Math.round(t*(.3+.7*e))))}catch{}}}hit(t,e){this.t<this.busy&&e<this.pow||(this.pow=e,this.busy=this.t+t/1e3+.03,this.raw(t,e))}update(t,e){this.t+=t,!(this.t<this.busy||this.t<this.next||e<.06)&&(this.next=this.t+(this.lab?.13:.075),this.raw(48,Math.min(1,e)))}};var Se=i=>document.getElementById(i),ln=Wn,en=(i,t,e)=>Math.min(e,Math.max(t,i)),Xn={get(i,t){try{return JSON.parse(localStorage.getItem("oslodrift."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("oslodrift."+i,JSON.stringify(t))}catch{}}},Kv=()=>new Promise(i=>setTimeout(i,0)),Qs=async(i,t)=>{Se("bar").style.transform=`scaleX(${i})`,Se("loadtxt").textContent=t,await Kv()},$a={dusk:{label:"Zmierzch",sun:[-.62,.235,.75],col:[12,6,2.5],zen:[.11,.24,.52],hor:[.52,.46,.53],glow:[1.9,.74,.22],gnd:[.05,.052,.064],rim:[2.3,1.3,.72],lamp:.8,lit:.42,fog:[.0048,15,32e-5,1],exp:1.08,cloud:[.4,.85,1,0],stars:0,wet:.32,head:11},night:{label:"Noc",sun:[-.5,.62,.6],col:[.34,.48,.8],zen:[.006,.012,.03],hor:[.045,.05,.075],glow:[.05,.06,.085],gnd:[.012,.012,.016],rim:[.55,.78,1.3],lamp:1.25,lit:.5,fog:[.0075,12,3e-4,1],exp:1.5,cloud:[.46,.7,2,0],stars:1.6,wet:.4,head:16},dawn:{label:"Mg\u0142a",sun:[.74,.2,.62],col:[9,6,3.9],zen:[.24,.33,.44],hor:[.62,.56,.53],glow:[1.5,.85,.42],gnd:[.08,.076,.072],rim:[1,.85,.7],lamp:.55,lit:.25,fog:[.0125,15,7e-4,1.25],exp:1.2,cloud:[.36,.7,.8,0],stars:0,wet:.3,head:8}},tr=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,xh=Se("stage"),Ji=0,vh=i=>{let t=i.clientX,e=i.clientY,n=innerWidth,s=innerHeight;return Ji===90?[e,n-t]:Ji===180?[n-t,s-e]:Ji===270?[s-e,t]:[t,e]},Nf=90,Ff=!1,$v=()=>{var i;return((typeof window.orientation=="number"?window.orientation:((i=screen.orientation)==null?void 0:i.angle)||0)+360)%360};function zf(){let i=innerWidth,t=innerHeight;if(!i||!t)return null;let e=t>i,n=$v();tr&&!e&&n%180&&(!Ff||document.body.className!=="play")&&(Nf=n,Ff=!0),Ji=tr?n%180!==0==!e?(Nf-n+360)%360:e?90:0:0;let s=Ji%180!==0,r=s?t:i,o=s?i:t,a=document.documentElement.classList;xh.style.cssText=Ji?`width:${r}px;height:${o}px;transform:translate(${Ji===270?0:i}px,${Ji===90?0:t}px) rotate(${Ji}deg)`:"";for(let c of[90,180,270])a.toggle("rot"+c,Ji===c);return a.toggle("port",r<o),a.toggle("low",o<440),a.toggle("touch",tr),[r,o]}zf();async function Jv(){var Pe,Ve,_n,pe,Jt;await Qs(.05,"Uruchamiam silnik");try{await Promise.race([document.fonts.load('800 40px "Familjen Grotesk"'),new Promise(nt=>setTimeout(nt,1500))])}catch{}let i=Se("gl"),t;try{t=new ga({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{return Eo("Ta gra potrzebuje WebGL 2. Otw\xF3rz j\u0105 w aktualnej przegl\u0105darce Chrome, Safari lub Firefox.")}let e=t.getContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return Eo("Ta karta graficzna nie obs\u0142uguje renderowania HDR, kt\xF3rego gra wymaga.");e.getExtension("OES_texture_float_linear"),t.outputColorSpace=di,t.toneMapping=qi,t.info.autoReset=!1,i.addEventListener("webglcontextlost",nt=>{nt.preventDefault(),Eo("Przegl\u0105darka zwolni\u0142a pami\u0119\u0107 grafiki. Od\u015Bwie\u017C stron\u0119, \u017Ceby jecha\u0107 dalej.")});let n=matchMedia("(pointer:coarse)").matches,s=new Zi,r=new Ln(60,1,.25,5200),o=new Ya(t,s);await Qs(.15,"Licz\u0119 tekstury: asfalt, ceg\u0142a, bruk");let a=Zu(t,n?512:1024);await Qs(.35,"Stawiam kwarta\u0142y i Operahuset");let c=ef(),l=c.world;ln.uCity.value=c.map,ln.uCityR.value.copy(c.mapRect);{let{o:nt,u:pt}=c.opera;ln.uOpera.value.set(nt[0],nt[1],pt[0],pt[1])}await Qs(.55,"Gasz\u0119 i zapalam latarnie");let h=sf(a),p=fh(a),u=(nt,pt,Et={})=>{let Ut=new Ge(nt,pt);return Object.assign(Ut.userData,Et),s.add(Ut),Ut.matrixAutoUpdate=!1,Ut},d=[];for(let nt of c.chunks.values())u(nt.geo(),h,{static:1}),nt.detail&&d.push(u(nt.detail.geo(),h,{noRefl:1}));u(c.posts.geo(),h,{}),u(c.surf.geo(),p,{noRefl:1,noShadow:1});{let nt=fh(a);nt.polygonOffsetFactor=-1,nt.polygonOffsetUnits=-2,u(c.marks.geo(),nt,{noRefl:1,noShadow:1}).renderOrder=1}u(c.signs.geo(),uf($u()),{noShadow:1});{let nt=new hs(new mo(.26,10,6).scale(1,.32,1),ff(),c.bulbs.length),pt=new vn;c.bulbs.forEach((Et,Ut)=>{pt.position.set(Et[0],Et[1],Et[2]),pt.updateMatrix(),nt.setMatrixAt(Ut,pt.matrix)}),nt.computeBoundingSphere(),nt.userData.noShadow=1,s.add(nt)}k(),m(),y();{let nt=u(new mo(1,32,20),lf(),{noShadow:1});nt.frustumCulled=!1,nt.renderOrder=-1}await Qs(.72,"Skr\u0119cam Svartpilena 401");let g=bo(),M=bo();M.side=Dn,M.uniforms.uKick.value=.35,g.uniforms.uKick.value=.18;let x=bo({RIDER:1});x.side=Dn;let f=bo({RIDER:1,SKIN:1}),A=Pf(M,x,{mat:f,uB:f.uniforms.uB,depth:Na({SKIN:1},f.uniforms.uB)});s.add(A.root);let _=Uf(c,g,s,16),v=new La(l),F=new Da,P=new Za,U=T();P.on=Xn.get("sound",!0);function k(){let nt=new Ke({position:3,normal:3,uv:2,aR:1}),pt=5,Et=()=>(pt=pt*16807%2147483647)/2147483647;for(let me=0;me<74;me++){let Fe=Et()*6.283,dn=Et()*2-1,kt=Math.cbrt(Et())*.95,Gt=Math.sqrt(1-dn*dn),Wt=new Q(Math.cos(Fe)*Gt,dn,Math.sin(Fe)*Gt),Xe=new Q(Wt.x*kt*1.75,4.7+Wt.y*kt*2.15,Wt.z*kt*1.75),_e=.75+Et()*.45,ze=new Q(Et()-.5,Et()-.5,Et()-.5).normalize(),Mn=new Q().crossVectors(ze,new Q(Et()-.5,Et()+.2,Et()-.5)).normalize(),ri=Wt.clone().multiplyScalar(.85).add(new Q(0,.3,0)).normalize(),Qn=(Mi,er)=>{let Xr=Xe.clone().addScaledVector(ze,Mi*_e).addScaledVector(Mn,er*_e);return{position:[Xr.x,Xr.y,Xr.z],normal:[ri.x,ri.y,ri.z],uv:[Mi*.5+.5,er*.5+.5],aR:.35+.65*kt}},Qe=nt.v(Qn(-1,-1));nt.v(Qn(1,-1)),nt.v(Qn(1,1)),nt.v(Qn(-1,1)),nt.quad(Qe,Qe+1,Qe+2,Qe+3)}let Ut=yo(),Ot={col:[.1,.085,.07],par:[0,.95,0,0]};fn(Ut,0,0,0,3.4,.17,.1,7,Ot);for(let me=0;me<5;me++){let Fe=me*1.26,dn=Ut.n;fn(Ut,0,0,0,2.2,.06,.03,5,Ot);for(let kt=dn;kt<Ut.n;kt++){let Gt=Ut.d.position,Wt=Gt[kt*3+1];Gt[kt*3]+=Math.cos(Fe)*Wt*.42,Gt[kt*3+2]+=Math.sin(Fe)*Wt*.42,Gt[kt*3+1]=Wt*.9+2.9}}let Yt=Ku(),Ht=af(Yt),ee=cf(Yt),ye=nt.geo(),se=Ut.geo(),Ee=new Map,fe=new vn;c.trees.forEach(me=>{let Fe=(me[0]/170|0)+","+(me[1]/170|0);Ee.has(Fe)||Ee.set(Fe,[]),Ee.get(Fe).push(me)});for(let me of Ee.values())for(let[Fe,dn]of[[se,h],[ye,Ht]]){let kt=new hs(Fe,dn,me.length);me.forEach((Gt,Wt)=>{fe.position.set(Gt[0],.1,Gt[1]),fe.rotation.y=Gt[0]*7,fe.scale.set(Gt[2],Gt[2]*(1+.16*Math.sin(Gt[1])),Gt[2]),fe.updateMatrix(),kt.setMatrixAt(Wt,fe.matrix)}),kt.computeBoundingSphere(),dn===Ht&&(kt.userData.depthMat=ee),s.add(kt)}}function m(){let nt=new Ke({position:3,aD:1}),pt=c.coast,Et=[-1,5,14,34,80,400,3800];for(let Ot=0;Ot<pt.length-1;Ot++)for(let Yt=0;Yt<Et.length-1;Yt++){let Ht=(ye,se)=>{let[Ee,fe]=pt[ye],me=[fe[0]-Ee[0],fe[1]-Ee[1]],Fe=Math.hypot(...me),dn=en((se-80)/400,0,1),kt=me[0]/Fe*(1-dn)+(ye/(pt.length-1)-.5)*1.8*dn,Gt=me[1]/Fe*(1-dn)+dn;return{position:[fe[0]+kt*se,hh,fe[1]+Gt*se],aD:Math.max(0,se)}},ee=nt.v(Ht(Ot,Et[Yt]));nt.v(Ht(Ot+1,Et[Yt])),nt.v(Ht(Ot+1,Et[Yt+1])),nt.v(Ht(Ot,Et[Yt+1])),nt.quad(ee,ee+3,ee+2,ee+1)}let Ut=u(nt.geo(),of(),{noRefl:1,noShadow:1});Ut.renderOrder=2}function y(){let nt=new Ke({position:3,normal:3,aCol:3}),pt=432,Et=245,Ut=96,Ot=22,Yt=(kt,Gt)=>Math.sin(kt*.0021+1.3)*Math.cos(Gt*.0017)+.5*Math.sin(kt*.0052+Gt*.0041)+.25*Math.sin(kt*.013-Gt*.011)+.1*Math.sin(kt*.04+Gt*.037),Ht=[],ee=(kt,Gt)=>{let Wt=kt/Ut*Math.PI*2,Xe=Gt/Ot,_e=1+6*Xe**1.7,ze=pt+Math.cos(Wt)*575*_e,Mn=Et+Math.sin(Wt)*385*_e,ri=Math.sin(Wt),Qn=en((ri-.12)/.3,0,1),Qe=en((_e-1.05)/2.6,0,1),Mi=(18+330*Qe**1.25)*(.62+.38*Yt(ze,Mn))*en((_e-1)*9,0,1)-1.5*en(1.2-_e,0,1),er=-30+75*en(Yt(ze*1.7+300,Mn*1.7)-.25,0,1)*en(_e-2.2,0,1)+120*en(_e-4.6,0,1);return[ze,Mi*(1-Qn)+er*Qn,Mn]};for(let kt=0;kt<=Ot;kt++)for(let Gt=0;Gt<=Ut;Gt++){let Wt=ee(Gt,kt),Xe=ee(Gt+.5,kt),_e=ee(Gt,kt+.5),ze=new Q(_e[0]-Wt[0],_e[1]-Wt[1],_e[2]-Wt[2]).cross(new Q(Xe[0]-Wt[0],Xe[1]-Wt[1],Xe[2]-Wt[2])).normalize();ze.y<0&&ze.negate(),nt.v({position:Wt,normal:[ze.x,ze.y,ze.z],aCol:Wt[1]<60?[.07,.08,.045]:[.03,.052,.034]})}for(let kt=0;kt<Ot;kt++)for(let Gt=0;Gt<Ut;Gt++){let Wt=kt*(Ut+1)+Gt;nt.quad(Wt,Wt+1,Wt+Ut+2,Wt+Ut+1)}let ye=-760,se=-1e3,Ee=215,fe=[.55,.56,.57],me=[];for(let kt=0;kt<=14;kt++){let Gt=kt/14;me.push([ye+Gt*170,Ee+118*(1-Gt)**1.9+12,se+Gt*60])}let Fe=(kt,Gt,Wt)=>{let Xe=new Q(Gt[0]-kt[0],Gt[1]-kt[1],Gt[2]-kt[2]).cross(new Q(Wt[0]-kt[0],Wt[1]-kt[1],Wt[2]-kt[2])).normalize(),_e=nt.n;for(let ze of[kt,Gt,Wt])nt.v({position:ze,normal:[Xe.x,Xe.y,Xe.z],aCol:fe});nt.tri(_e,_e+1,_e+2),nt.tri(_e,_e+2,_e+1)};for(let kt=0;kt<14;kt++)for(let[Gt,Wt,Xe,_e]of[[0,0,-7,7],[0,-9-5*(1-kt/14),7,7],[0,-9-5*(1-kt/14),-7,-7]]){let ze=me[kt],Mn=me[kt+1],ri=[ze[0]-Xe*.35,ze[1]+Gt,ze[2]+Xe],Qn=[ze[0]-_e*.35,ze[1]+Wt,ze[2]+_e],Qe=[Mn[0]-_e*.35,Mn[1]+Wt,Mn[2]+_e],Mi=[Mn[0]-Xe*.35,Mn[1]+Gt,Mn[2]+Xe];Fe(ri,Qn,Qe),Fe(ri,Qe,Mi)}for(let kt of[-1,1])Fe([ye+6,Ee+118,se-6*kt],[ye+22,Ee-40,se-6*kt],[ye+6,Ee-40,se-6*kt]);let dn=u(nt.geo(),hf(),{noShadow:1,noRefl:1});dn.material.side=Dn,dn.frustumCulled=!1}function T(){let pt=new Dr;pt.setAttribute("position",new Te([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),pt.setIndex([0,1,2,0,2,3]);let Et=new Ki(new Float32Array(380*4),4),Ut=new Ki(new Float32Array(380*4),4);pt.setAttribute("iP",Et),pt.setAttribute("iQ",Ut),pt.instanceCount=380;let Ot=new Ge(pt,pf());Ot.frustumCulled=!1,Ot.renderOrder=5,Object.assign(Ot.userData,{noShadow:1,noRefl:1}),s.add(Ot);let Yt=Array.from({length:380},()=>({l:0})),Ht=0,ee=520,ye=new bn,se=new Float32Array(ee*12),Ee=new Float32Array(ee*4),fe=new Float32Array(ee*4),me=[];for(let Gt=0;Gt<ee;Gt++)me.push(Gt*4,Gt*4+1,Gt*4+2,Gt*4,Gt*4+2,Gt*4+3),fe.set([-1,1,1,-1],Gt*4);ye.setIndex(me),ye.setAttribute("position",new Un(se,3)),ye.setAttribute("aA",new Un(Ee,1)),ye.setAttribute("aS",new Un(fe,1));let Fe=new Ge(ye,df());Fe.frustumCulled=!1,Fe.renderOrder=1.5,Object.assign(Fe.userData,{noShadow:1,noRefl:1}),s.add(Fe);let dn=0,kt=null;return{puff(Gt,Wt,Xe,_e,ze,Mn,ri,Qn,Qe,Mi,er=0){let Xr=Yt[Ht++%380];Object.assign(Xr,{x:Gt,y:Wt,z:Xe,vx:_e,vy:ze,vz:Mn,s:ri,gr:Qn,a:Qe,fall:er,l:Mi,L:Mi,rot:Math.random()*6,rv:Math.random()-.5,k:Math.random()})},skid(Gt,Wt,Xe,_e,ze){if(ze<.04){kt=null;return}let Mn=.058,ri=Math.cos(_e),Qn=-Math.sin(_e),Qe=[Gt-ri*Mn,Wt+.018,Xe-Qn*Mn,Gt+ri*Mn,Wt+.018,Xe+Qn*Mn,ze];if(!kt){kt=Qe;return}if(Math.hypot(Qe[0]-kt[0],Qe[2]-kt[2])<.22)return;if(Math.hypot(Qe[0]-kt[0],Qe[2]-kt[2])>4){kt=Qe;return}let Mi=dn++%ee;se.set([kt[0],kt[1],kt[2],kt[3],kt[4],kt[5],Qe[3],Qe[4],Qe[5],Qe[0],Qe[1],Qe[2]],Mi*12),Ee.set([kt[6],kt[6],ze,ze],Mi*4),kt=Qe,ye.attributes.position.needsUpdate=ye.attributes.aA.needsUpdate=!0},update(Gt){Yt.forEach((Wt,Xe)=>{if(Wt.l>0){Wt.l-=Gt,Wt.vy-=Wt.fall*Gt,Wt.x+=Wt.vx*Gt,Wt.y+=Wt.vy*Gt,Wt.fall&&Wt.y<.02&&(Wt.l=Math.min(Wt.l,.04)),Wt.z+=Wt.vz*Gt;let _e=Math.exp((Wt.fall?-.5:-1.7)*Gt);Wt.vx*=_e,Wt.vy*=_e,Wt.vz*=_e,Wt.s+=Wt.gr*Gt,Wt.rot+=Wt.rv*Gt;let ze=Math.max(0,Wt.l/Wt.L);Et.setXYZW(Xe,Wt.x,Wt.y,Wt.z,Wt.s),Ut.setXYZW(Xe,Wt.a*ze*ze*Math.min(1,(1-ze)*9+.15),Wt.rot,Wt.k,0)}else Et.setXYZW(Xe,0,-50,0,0),Ut.setXYZW(Xe,0,0,0,0)}),Et.needsUpdate=Ut.needsUpdate=!0}}}let N=Xn.get("time","dusk");$a[N]||(N="dusk");function C(nt){N=nt;let pt=$a[nt],Et=(Ut,Ot)=>ln[Ut].value.setRGB(...Ot,di);ln.uSunDir.value.set(...pt.sun).normalize(),Et("uSunCol",pt.col),Et("uZen",pt.zen),Et("uHor",pt.hor),Et("uGlow",pt.glow),Et("uGnd",pt.gnd),Et("uRim",pt.rim),ln.uLamp.value=pt.lamp,ln.uLit.value=pt.lit,ln.uStars.value=pt.stars,ln.uWet.value=pt.wet,ln.uCloud.value.set(...pt.cloud),ln.uHeadC.value.setRGB(1,.93,.82,di).multiplyScalar(pt.head),o.u.uFog.value.set(...pt.fog),o.mFinal.uniforms.uExp.value=pt.exp,o.dirtyFar=!0,Xn.set("time",nt),document.querySelectorAll("#times button").forEach(Ut=>Ut.setAttribute("aria-pressed",Ut.dataset.t===nt))}Se("times").innerHTML=Object.entries($a).map(([nt,pt])=>`<button data-t="${nt}">${pt.label}</button>`).join(""),Se("times").onclick=nt=>{let pt=nt.target.dataset.t;pt&&C(pt)},C(N);let L=Xn.get("tier","auto"),X=L==="auto"?n?1:2:en(L|0,0,3),D=0,J=0,R=0,q=Se("quality"),W=["Auto",...Xa.map(nt=>nt.name[0].toUpperCase()+nt.name.slice(1))],Z=()=>q.textContent="Jako\u015B\u0107: "+W[L==="auto"?0:L+1].toLowerCase();Z(),q.onclick=()=>{L=L==="auto"?0:L>=3?"auto":L+1,L!=="auto"&&(X=L,o.setTier(X)),Xn.set("tier",L),Z()};let w=()=>{let nt=zf();if(!nt)return;let[pt,Et]=nt;o.size(pt,Et),r.aspect=pt/Et,F.aspect=pt/Et,F.fovBase=pt>Et?50:64,r.updateProjectionMatrix()};o.tier=X,w(),addEventListener("resize",w);let G=()=>{w(),setTimeout(w,120),setTimeout(w,450)};addEventListener("orientationchange",G),(Ve=(Pe=screen.orientation)==null?void 0:Pe.addEventListener)==null||Ve.call(Pe,"change",G),document.addEventListener("fullscreenchange",()=>setTimeout(w,60));let S={steer:0,gas:0,brake:0,lift:0},z=new Set,V={steer:0,gas:0,brake:0,lift:0},H=(nt,pt)=>{let Et=Math.max(0,Math.abs(pt)-.34-.55*Math.abs(nt))/.5;return Math.sign(pt)*Math.min(1,Et)},ot=new Map,it=Se("stick"),et=Se("knob"),K=Se("pad"),B=44,Y=null,I=0,ft=0,ht=nt=>{let[pt,Et]=vh(nt),Ut=it.offsetWidth/2,Ot=it.offsetLeft+Ut,Yt=it.offsetTop+Ut;Y=nt.pointerId,I=pt,ft=Et;let Ht=Math.hypot(pt-Ot,Et-Yt)>Ut*1.05,ee=xh.offsetHeight,ye=Ht?Math.max(Ut+6,pt)-Ot:0,se=Ht?en(Et,Ut+6,ee-Ut-6)-Yt:0;it.style.transform=`translate(${ye}px,${se}px)`,it.classList.add("on"),V.steer=0},_t=nt=>{let[pt,Et]=vh(nt),Ut=pt-I,Ot=Et-ft,Yt=Math.hypot(Ut,Ot);Yt>B&&(Ut*=B/Yt,Ot*=B/Yt),et.style.transform=`translate(${Ut}px,${Ot}px) rotateY(${Ut*.35}deg) rotateX(${-Ot*.35}deg)`;let Ht=en(Yt>B?(pt-I)/B:Ut/B,-1,1),ee=Math.max(0,(Math.abs(Ht)-.07)/.93);V.steer=Math.sign(Ht)*ee**1.5,V.lift=H(Ut/B,Ot/B)},bt=()=>{Y=null,V.steer=V.lift=0,et.style.transform=it.style.transform="",it.classList.remove("on")},Pt=nt=>{let pt=null,Et=1e9;for(let Ut of["gas","brake"]){let Ot=Se("b-"+Ut).getBoundingClientRect(),Yt=Math.hypot(nt.clientX-Ot.left-Ot.width/2,nt.clientY-Ot.top-Ot.height/2)-Ot.width/2;Yt<Et&&(Et=Yt,pt=Ut)}return Et<60?pt:null},wt=()=>{let nt=new Set(ot.values());for(let pt of["gas","brake"])nt.has(pt)&&!V[pt]&&Me.hit(10,.3),V[pt]=nt.has(pt)?1:0,Se("b-"+pt).classList.toggle("on",nt.has(pt))};K.addEventListener("pointerdown",nt=>{if(Ct){nt.preventDefault();try{K.setPointerCapture(nt.pointerId)}catch{}vh(nt)[0]<xh.offsetWidth*.48?Y===null&&ht(nt):(ot.set(nt.pointerId,Pt(nt)),wt())}}),K.addEventListener("pointermove",nt=>{nt.pointerId===Y?_t(nt):ot.has(nt.pointerId)&&(ot.set(nt.pointerId,Pt(nt)),wt())});let E=nt=>{nt.pointerId===Y&&bt(),ot.delete(nt.pointerId)&&wt()};K.addEventListener("pointerup",E),K.addEventListener("pointercancel",E),addEventListener("contextmenu",nt=>nt.preventDefault());for(let nt of["touchstart","touchmove"])K.addEventListener(nt,pt=>pt.preventDefault(),{passive:!1});addEventListener("gesturestart",nt=>nt.preventDefault());let b=()=>{z.clear(),ot.clear(),wt(),bt()};addEventListener("keydown",nt=>{let pt=nt.key.toLowerCase();[" ","arrowup","arrowdown","arrowleft","arrowright"].includes(pt)&&Ct&&nt.preventDefault(),nt.repeat||((pt==="escape"||pt==="p")&&(Ct?Tn():ct&&Yn()),pt==="r"&&Ct&&Le()),z.add(pt)}),addEventListener("keyup",nt=>z.delete(nt.key.toLowerCase())),addEventListener("blur",b);let tt=()=>{var Ht,ee,ye,se;let nt=(...Ee)=>Ee.some(fe=>z.has(fe))?1:0,pt=0,Et=nt("arrowright","d")-nt("arrowleft","a")+V.steer,Ut=Math.max(nt("arrowup","w"),V.gas),Ot=Math.max(nt("arrowdown","s"," "),V.brake),Yt=navigator.getGamepads?[...navigator.getGamepads()].find(Ee=>Ee&&Ee.connected):null;if(Yt){let Ee=Yt.axes[0]||0;Math.abs(Ee)>.12&&(Et+=Ee),pt=H(Ee,Yt.axes[1]||0),Ut=Math.max(Ut,((Ht=Yt.buttons[7])==null?void 0:Ht.value)||0,((ee=Yt.buttons[0])==null?void 0:ee.value)||0),Ot=Math.max(Ot,((ye=Yt.buttons[6])==null?void 0:ye.value)||0,((se=Yt.buttons[1])==null?void 0:se.value)||0)}S.steer=en(Et,-1,1),S.gas=Ut,S.brake=Ot,S.lift=en(nt("shift","q")+V.lift+pt,-1,1)},st=document.documentElement,dt=!window.OsloApp&&!!(st.requestFullscreen||st.webkitRequestFullscreen)&&document.fullscreenEnabled!==!1,rt=Xn.get("fs",tr),Tt=()=>Se("fs").textContent="Pe\u0142ny ekran: "+(rt?"tak":"nie");Se("fs").hidden=!dt,Tt();let ut=async()=>{var nt,pt;if(!(!dt||!rt)){try{document.fullscreenElement||document.webkitFullscreenElement||await(st.requestFullscreen?st.requestFullscreen({navigationUI:"hide"}):st.webkitRequestFullscreen()),await((pt=(nt=screen.orientation)==null?void 0:nt.lock)==null?void 0:pt.call(nt,"landscape"))}catch{}setTimeout(w,80)}};Se("fs").onclick=async()=>{if(rt=!rt,Xn.set("fs",rt),Tt(),rt)ut();else try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}};let yt=0,Ct=!1,ct=!1,St=0,Rt=0,qt=0,zt=0,ne=null,Qt=new Set(Xn.get("seen",[])),Ft=0,j="",At=0,vt=0,Mt=Xn.get("drifted",!1),Dt=Xn.get("flown",!1),Vt=!1,te=0,ae=()=>{let nt=c.node(4,Oe),pt=c.node(5,Oe),Et=Math.atan2(pt[0]-nt[0],pt[1]-nt[1]),Ut=Math.hypot(pt[0]-nt[0],pt[1]-nt[1]),Ot=-(pt[1]-nt[1])/Ut,Yt=(pt[0]-nt[0])/Ut;v.reset(nt[0]+(pt[0]-nt[0])*.3+Ot*3.4,nt[1]+(pt[1]-nt[1])*.3+Yt*3.4,Et),F.reset()};ae();let Le=()=>{if(!ne)return ae();let nt=1e9,pt=null;for(let Et of c.edges)for(let Ut=.25;Ut<.8;Ut+=.25){let Ot=Et.A[0]+(Et.B[0]-Et.A[0])*Ut,Yt=Et.A[1]+(Et.B[1]-Et.A[1])*Ut,Ht=Math.hypot(Ot-ne[0],Yt-ne[1]);Ht<nt&&(nt=Ht,pt=[Ot,Yt,Math.atan2(Et.t[0],Et.t[1])])}Math.cos(pt[2]-ne[2])<0&&(pt[2]+=Math.PI),v.reset(...pt),F.reset()},xe=(nt,pt)=>{Se("t1").textContent=nt,Se("t2").textContent=pt||"",Se("toast").classList.add("on"),Ft=2.6};Se("snd").textContent="D\u017Awi\u0119k: "+(P.on?"tak":"nie"),Se("snd").onclick=()=>{P.on=!P.on,Xn.set("sound",P.on),Se("snd").textContent="D\u017Awi\u0119k: "+(P.on?"tak":"nie")};let Me=new Ka(Xn.get("hap",!0),tr),Pn=Se("hap");Pn.hidden=!Me.ok;let ji=()=>Pn.textContent="Wibracje: "+(Me.on?"tak":"nie");ji(),Pn.onclick=()=>{Me.on=!Me.on,Xn.set("hap",Me.on),ji(),Me.hit(40,.7)};function Yn(){ut(),ct=Ct=!0,document.body.className="play",P.start(),zt=0,Se("go").textContent="Jed\u017A dalej",Se("best").textContent=""}function Tn(){Ct=!1,document.body.className="menu started",b(),Se("best").textContent=`Odkryte miejsca: ${Qt.size} z ${c.places.length}.`}Se("road").onclick=()=>{Le(),Yn()},Se("go").onclick=Yn,Se("pause").onclick=Tn,document.addEventListener("visibilitychange",()=>{document.hidden&&Ct&&Tn()});let Oi=Se("map"),Ye=Oi.getContext("2d"),Zn=2,jn=document.createElement("canvas"),ki=c.minX-20,re=-150;jn.width=(c.maxX-ki+20)*Zn,jn.height=860*Zn;{let nt=jn.getContext("2d");nt.scale(Zn,Zn),nt.translate(-ki,-re),nt.fillStyle="#4b5661",nt.fillRect(ki,re,2e3,1e3),nt.fillStyle="#16384a",nt.beginPath(),c.coast.forEach((Ht,ee)=>nt[ee?"lineTo":"moveTo"](Ht[1][0],Ht[1][1])),nt.lineTo(3e3,2e3),nt.lineTo(-1e3,2e3),nt.fill();let pt=(Ht,ee)=>{nt.fillStyle=ee,nt.beginPath(),Ht.forEach((ye,se)=>nt[se?"lineTo":"moveTo"](ye[0],ye[1])),nt.closePath(),nt.fill()};for(let Ht of c.cells)pt(c.slabs[c.cells.indexOf(Ht)].pts,Ht.k==="park"||Ht.k==="palace"?"#2f5a3b":"#1d242b");for(let Ht of c.polys)Ht.solid&&pt(Ht.pts,"#2b343d");let{o:Et,u:Ut,v:Ot}=c.opera,Yt=(Ht,ee)=>[Et[0]+Ut[0]*Ht+Ot[0]*ee,Et[1]+Ut[1]*Ht+Ot[1]*ee];pt([Yt(-46,0),Yt(46,0),Yt(46,100),Yt(-46,100)],"#e9e6df"),nt.fillStyle="#ffd23c";for(let Ht of c.places)nt.beginPath(),nt.arc(Ht[1],Ht[2],6,0,7),nt.fill()}let nn=()=>{let nt=Oi.width,pt=nt/260;Ye.setTransform(1,0,0,1,0,0),Ye.fillStyle="#1d242b",Ye.fillRect(0,0,nt,nt),Ye.translate(nt/2,nt*.6),Ye.rotate(F.yaw+Math.PI),Ye.scale(pt/Zn,pt/Zn),Ye.drawImage(jn,-(v.x-ki)*Zn,-(v.z-re)*Zn),Ye.setTransform(1,0,0,1,0,0),Ye.fillStyle="#fff";for(let Et of _.cars){let Ut=Et.x-v.x,Ot=Et.z-v.z,Yt=F.yaw+Math.PI,Ht=nt/2+(Ut*Math.cos(Yt)-Ot*Math.sin(Yt))*pt,ee=nt*.6+(Ut*Math.sin(Yt)+Ot*Math.cos(Yt))*pt;Ye.globalAlpha=.7,Ye.fillRect(Ht-2,ee-2,4,4)}Ye.globalAlpha=1,Ye.translate(nt/2,nt*.6),Ye.rotate(-Zs(v.yaw-F.yaw)),Ye.fillStyle="#e4ff1a",Ye.beginPath(),Ye.moveTo(0,-13),Ye.lineTo(9,10),Ye.lineTo(0,5),Ye.lineTo(-9,10),Ye.fill()},ue=new Q,_i=new Q,Bi=new Q,Hi=0,O=0,lt=0,xt=0,mt=0,at=0,It=!0;function Bt(nt){if(Ct){if(tt(),Rt>0&&(S.steer=S.gas=S.brake=S.lift=0),v.step(nt,S),l.collide(v.x,v.z,.3,v.y)===null&&v.grounded&&!v.hop&&v.y>-.1&&(!ne||Math.hypot(ne[0]-v.x,ne[1]-v.z)>6)&&(ne=[v.x,v.z,v.yaw]),v.impact>2&&(F.shake=Math.min(1,v.impact/12),P.hit(v.impact/9,260+v.impact*40),Me.hit(Math.min(160,30+v.impact*9),en(v.impact/11,.3,1))),v.landed>2.5&&(F.shake=Math.min(.9,v.landed/12),P.hit(v.landed/12,160),Me.hit(45,en(v.landed/9,.3,1))),v.y<-.95&&Rt<=0&&!c.land(v.x,v.z)){Rt=1.25,P.hit(1.2,900),Me.hit(260,1),o.lens.splash(1),o.lens.splash(1),xe("Plusk!","Oslofjord ma dzi\u015B 9 stopni");for(let fe=0;fe<46;fe++){let me=Math.random()*6.28,Fe=1+Math.random()*4;U.puff(v.x,hh+.1,v.z,Math.cos(me)*Fe+v.vx*.2,3+Math.random()*6,Math.sin(me)*Fe+v.vz*.2,.3,1.3,.6,1.2)}}v.thump>1&&(Me.hit(28,en(v.thump/6,.3,.9)),P.hit(v.thump/10,220),F.shake=Math.max(F.shake,en(v.thump/10,0,.5))),v.jumped>5&&v.up>-.25&&!Dt&&(Dt=!0,Xn.set("flown",!0)),!Dt&&Mt&&!Vt&&S.gas>.5&&v.speed>12&&v.slide<.1&&Ft<=0&&(te+=nt,te>7&&(Vt=!0,xe("Skok",tr?"Poci\u0105gnij ga\u0142k\u0119 do siebie i wjed\u017A w auto z ko\u0142em w g\xF3rze":"Trzymaj Shift i wjed\u017A w auto z ko\u0142em w g\xF3rze"))),yt=S.gas>.5&&v.speed<.7?yt+nt:0,yt>2.2&&Rt<=0&&(yt=0,St=1,Le()),Rt>0?(Rt-=nt,v.vx*=Math.exp(-3*nt),v.vz*=Math.exp(-3*nt),v.y=Math.max(-3.2,v.y),St=en(1.4-Rt*1.6,0,1),Rt<=0&&Le()):St=Math.max(0,St-nt*2.2),v.cue!==At&&(At=v.cue,Me.hit(35,.8),F.shake=Math.max(F.shake,.28)),Mt||(v.slide>.5&&v.sliding&&(Mt=!0,Xn.set("drifted",!0)),vt=Math.abs(S.steer)>.45&&S.gas>.5&&v.speed>9&&!v.sliding?vt+nt:Math.min(vt,0),vt>.7&&(vt=-9,xe("Drift",tr?"Nadal skr\u0119caj, pu\u015B\u0107 A i od razu wci\u015Bnij znowu":"Nadal skr\u0119caj, pu\u015B\u0107 gaz i od razu dodaj")));for(let fe of c.places)Math.hypot(fe[1]-v.x,fe[2]-v.z)<fe[3]&&(Qt.has(fe[0])||(Qt.add(fe[0]),Xn.set("seen",[...Qt]),xe(fe[0],`Odkryte miejsca: ${Qt.size} z ${c.places.length}`),P.chime(3)))}Ft>0&&(Ft-=nt,Ft<=0&&Se("toast").classList.remove("on")),_.update(nt,v),A.update(v,nt,qt),(Ct||!ct)&&F.update(nt,v,l),A.root.updateMatrixWorld(!0),A.contact.getWorldPosition(ue);let pt=ln.uWet.value,Et=v.speed,Ut=v.grounded&&v.y<.08&&Ct,Ot=Math.sin(v.yaw),Yt=Math.cos(v.yaw),Ht=Ut?uh(ue.x,ue.z):0,ee=Ut?uh(ue.x+Ot*1.36,ue.z+Yt*1.36):0,ye=v.grounded?v.slide:0;for(U.skid(ue.x,l.height(ue.x,ue.z,v.y),ue.z,v.yaw,ye>.15?ye*.75:0),O+=nt*(ye*46+(pt*.25+Ht)*en((v.speed-7)/20,0,1)*24)*(v.grounded&&Ct?1:0);O>1;){O--;let fe=()=>Math.random()-.5,me=ye>.15;U.puff(ue.x+fe()*.2,ue.y+.08,ue.z+fe()*.2,v.vx*(me?.3:.5)+fe()*1.4,.5+Math.random()*(me?1.1:1.6),v.vz*(me?.3:.5)+fe()*1.4,me?.16:.1,me?1.15:.8,me?.3*ye+.06:.1,me?1.25:.6)}let se=en((Et-2.5)/14,0,1),Ee=(fe,me,Fe,dn)=>{for(lt+=nt*Fe*se*190;lt>1;){lt--;let kt=Math.random()<.5?-1:1,Gt=Math.random,Wt=(.6+Gt()*1.9)*(.5+se),Xe=dn*(1.2+Gt()*2.4)*se,_e=Gt()<.3;U.puff(fe+Yt*kt*.06,.05,me-Ot*kt*.06,v.vx*.35+Yt*kt*Wt-Ot*Xe,(1+Gt()*2.6)*(.45+se),v.vz*.35-Ot*kt*Wt-Yt*Xe,_e?.13:.014+Gt()*.026,_e?1.5:.03,_e?.34:.8,_e?.5:.5+Gt()*.35,_e?4:9.8)}};if(ee>.1&&Ee(ue.x+Ot*1.36,ue.z+Yt*1.36,ee,0),Ht>.1&&Ee(ue.x,ue.z,Ht,1),Ct){if(xt=Math.max(0,xt-nt),Ht>.25&&se>.08&&xt<=0){Bi.copy(ue).project(r);let Fe=mt<.25;o.lens.splash(Ht*se*(Fe?1:.55),en(Bi.x*.5+.5,.1,.9)),xt=Fe?.06:.1+.16*(1-se),Fe&&(P.hit(.25+.5*se,1900),Me.hit(55,.45+.5*se))}mt=Ht,v.shiftT&&!at&&Me.hit(22,.42),at=v.shiftT;let fe=v.foot>.8&&Et<2;fe&&!It&&Et>.2&&Me.hit(16,.35),It=fe;let me=Math.abs(v.suspV);me>.55&&v.grounded&&v.landed<1&&Me.hit(24,en(me*.5,.25,.8)),Me.update(nt,Math.max(ye>.12?.16+.42*ye*en(Et/12,.4,1):0,v.donut*.6,v.burn>.3?.5:0,Ht*se*.7))}o.lens.update(nt,Ct?Et:0),U.update(nt)}function Kt(nt){if(ln.uTime.value=qt,ln.uBrake.value+=((Ct&&S.brake?1:0)-ln.uBrake.value)*Math.min(1,nt*18),ct)r.position.set(...F.pos),r.up.set(0,1,0),r.lookAt(...F.look),r.rotateZ(-F.roll*-1),r.fov=F.fov;else{let Ot=qt*.16+2.2+v.yaw,Yt=r.aspect<1,Ht=Yt?4.8:4.5;r.position.set(v.x+Math.sin(Ot)*Ht,v.y+1+.25*Math.sin(qt*.3),v.z+Math.cos(Ot)*Ht);let ee=Yt?0:-1.02;r.up.set(0,1,0),r.lookAt(v.x-Math.cos(Ot)*ee,v.y+(Yt?.28:.82),v.z+Math.sin(Ot)*ee),r.fov=Yt?50:42}r.updateProjectionMatrix(),r.updateMatrixWorld(),A.headL.getWorldPosition(ln.uHeadP.value),ln.uHeadD.value.set(0,-.085,1).transformDirection(A.steerIn.matrixWorld),A.tailL.getWorldPosition(ln.uTailP.value),ln.uTailC.value.setRGB(1,.05,.03,di).multiplyScalar(.25+ln.uBrake.value*.8);for(let Ot of d){let Yt=Ot.geometry.boundingSphere;Ot.visible=Yt.center.distanceTo(r.position)<Yt.radius+75}let pt=ct?F.yaw:0,Et=ct?24:0;_i.set(v.x+Math.sin(pt)*Et,v.y+2,v.z+Math.cos(pt)*Et),t.info.reset();let Ut=ct?en((v.speed-27.8)/22.2,0,1):0;o.render(r,_i,{speed:Ut*(.55+.5*Ut)*(1-.5*v.slide),rush:Ut,fade:St})}function $t(nt){let pt=en(v.rpm/11e3,0,1);if(Se("rpm").style.strokeDasharray=`${(pt*100).toFixed(1)} 1000`,Se("dash").classList.toggle("lim",v.rpm>9300),Hi+=nt,Hi<.06)return;Hi=0,Se("kmh").textContent=Math.round(v.kmh),Se("gear").textContent=v.speed<.5&&!S.gas?"N":v.gear+1,nn();let Et=c.street(v.x,v.z);Et&&Et!==j&&(j=Et,Se("street").textContent=Et)}function ie(nt){if(requestAnimationFrame(ie),window.__manual)return;let pt=zt?(nt-zt)/1e3:1/60;zt=nt;let Et=Math.min(pt,.05);if(qt+=Et,!(ct&&!Ct&&(P.update(v,!1,0),document.hidden))&&((Ct||!ct)&&Bt(Et),P.update(v,Ct,Math.max(ln.uWet.value*.3,mt)),Kt(Et),Ct&&$t(Et),L==="auto"&&pt<1&&(D+=pt,J++,R-=pt,D>1.6))){let Ut=D/J*1e3;D=J=0,R<0&&(Zt&&Math.abs(Ut-33.4)<1.6&&Ut>Zt*.93?(le=X+1,o.setTier(++X),R=1e9,Zt=0):Ut>25&&X>0?(Zt=Ut,o.setTier(--X),R=4,le=X):Ut<17.6&&X<Math.min(3,le)&&(o.setTier(++X),R=5))}}let le=n?2:3,Zt=0;R=3,await Qs(.88,"Kompiluj\u0119 shadery"),Bt(1/60),Kt(1/60),await Qs(1,"Gotowe");let de=(_n=window.claude)==null?void 0:_n.hot;(pe=de==null?void 0:de.snapshot)==null||pe.call(de,()=>({x:v.x,z:v.z,yaw:v.yaw,started:ct})),(Jt=de==null?void 0:de.ready)==null||Jt.call(de,nt=>{nt&&nt.started&&(v.reset(nt.x,nt.z,nt.yaw),F.reset(),ct=!0,Tn(),Se("go").textContent="Jed\u017A dalej")}),document.body.className="menu",requestAnimationFrame(ie),window.__back=()=>Ct?(Tn(),!0):!1,window.__game={hap:Me,bike:A,phys:v,chase:F,inp:S,keys:z,C:c,G:ln,pipe:o,cam:r,traffic:_,renderer:t,TIMES:$a,setTime:C,play:Yn,step(nt,pt=1/60){for(let Et=0;Et<nt;Et++)qt+=pt,Bt(pt)},draw:()=>{Kt(1/60),$t(1)},setTier:nt=>{X=nt,L=nt,o.setTier(nt)},get tier(){return X},setCam:(nt,pt,Et=45)=>{r.position.set(...nt),r.up.set(0,1,0),r.lookAt(...pt),r.fov=Et,r.updateProjectionMatrix(),r.updateMatrixWorld(),_i.set(...pt),t.info.reset(),o.render(r,_i,{speed:0,fade:0})},info:()=>({calls:t.info.render.calls,tris:t.info.render.triangles})}}function Eo(i){document.body.className="load",Se("loadtxt").textContent=i,Se("bar").parentElement.style.display="none"}addEventListener("error",i=>{document.body.className==="load"&&Eo("Gra nie wystartowa\u0142a: "+i.message)});Jv().catch(i=>{console.error(i),Eo("Gra nie wystartowa\u0142a: "+i.message)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
