(()=>{var td=0,Ih=1,ed=2;var Nu=1,nd=2,cs=3,Ps=0,$n=1,Gn=2,Cs=0,Tr=1,ha=2,Lh=3,Dh=4,eh=5,Ys=100,id=101,sd=102,rd=103,od=104,ad=200,nh=201,cd=202,ld=203,kc=204,lo=205,hd=206,ud=207,fd=208,dd=209,pd=210,md=211,gd=212,vd=213,xd=214,zc=0,Oc=1,Bc=2,Pr=3,Hc=4,Vc=5,Gc=6,Wc=7,Fu=0,yd=1,_d=2,Ki=0,Md=1,bd=2,wd=3,Sd=4,Ed=5,Td=6,Ad=7;var ku=300,Ir=301,Lr=302,qc=303,Xc=304,Ua=306,Is=1e3,hs=1001,Yc=1002,gi=1003,Rd=1004;var Do=1005;var An=1006,sc=1007;var pi=1008;var Oi=1009,zu=1010,Ou=1011,ho=1012,ih=1013,Ji=1014,Zi=1015,Gi=1016,sh=1017,rh=1018,Dr=1020,Bu=35902,Hu=1021,Vu=1022,mi=1023,Gu=1024,Wu=1025,Ar=1026,Ur=1027,yo=1028,oh=1029,qu=1030,ah=1031;var ch=1033,ra=33776,oa=33777,aa=33778,ca=33779,Zc=35840,Kc=35841,Jc=35842,$c=35843,jc=36196,Qc=37492,tl=37496,el=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,cl=37815,ll=37816,hl=37817,ul=37818,fl=37819,dl=37820,pl=37821,la=36492,ml=36494,gl=36495,Xu=36283,vl=36284,xl=36285,yl=36286;var ua=2300,_l=2301,rc=2302,Uh=2400,Nh=2401,Fh=2402;var Cd=3200,Pd=3201;var Id=0,Ld=1,Yi="",oi="srgb",xi="srgb-linear",Na="linear",en="srgb";var lr=7680;var kh=519,Dd=512,Ud=513,Nd=514,Fa=515,Fd=516,kd=517,zd=518,Od=519,zh=35044,Yu=35048;var Bi="300 es",us=2e3,fa=2001,Ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,Ml=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function Hn(i,t,e){return Math.max(t,Math.min(e,i))}function Bd(i,t){return(i%t+t)%t}function ac(i,t,e){return(1-e)*i+e*t}function $r(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],y=s[0],v=s[3],m=s[6],A=s[1],M=s[4],_=s[7],S=s[2],b=s[5],I=s[8];return r[0]=o*y+a*A+c*S,r[3]=o*v+a*M+c*b,r[6]=o*m+a*_+c*I,r[1]=l*y+u*A+d*S,r[4]=l*v+u*M+d*b,r[7]=l*m+u*_+d*I,r[2]=f*y+h*A+p*S,r[5]=f*v+h*M+p*b,r[8]=f*m+h*_+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,f=a*c-u*r,h=l*r-o*c,p=e*d+n*f+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*l-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=h*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cc.makeScale(t,e)),this}rotate(t){return this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Me;function Zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=da("canvas");return i.style.display="block",i}var Oh={};function so(i){i in Oh||(Oh[i]=!0,console.warn(i))}function Vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ge={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===en&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===en&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?Na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bh=[.64,.33,.3,.6,.15,.06],Hh=[.2126,.7152,.0722],Vh=[.3127,.329],Gh=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ge.define({[xi]:{primaries:Bh,whitePoint:Vh,transfer:Na,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:Hh,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:Bh,whitePoint:Vh,transfer:en,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:Hh,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}});var hr,bl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hr===void 0&&(hr=da("canvas")),hr.width=t.width,hr.height=t.height;let n=hr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lc(s[o].image)):r.push(lc(s[o]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xd=0,ai=class i extends Ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hs,s=hs,r=An,o=pi,a=mi,c=Oi,l=i.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Hr(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=ku;ai.DEFAULT_ANISOTROPY=1;var Je=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],p=c[9],y=c[2],v=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+v)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(h+1)/2,S=(m+1)/2,b=(u+f)/4,I=(d+y)/4,O=(p+v)/4;return M>_&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=I/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=O/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=I/r,s=O/r),this.set(n,s,r,e),this}let A=Math.sqrt((v-p)*(v-p)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(v-p)/A,this.y=(d-y)/A,this.z=(f-u)/A,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ai(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],h=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=h,t[e+2]=p,t[e+3]=y;return}if(d!==y||c!==f||l!==h||u!==p){let v=1-a,m=c*f+l*h+u*p+d*y,A=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let S=Math.sqrt(M),b=Math.atan2(S,m*A);v=Math.sin(v*b)/S,a=Math.sin(a*b)/S}let _=a*A;if(c=c*v+f*_,l=l*v+h*_,u=u*v+p*_,d=d*v+y*_,v===1-a){let S=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=S,l*=S,u*=S,d*=S}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],f=r[o+1],h=r[o+2],p=r[o+3];return t[e]=a*p+u*d+c*h-l*f,t[e+1]=c*p+u*f+l*d-a*h,t[e+2]=l*p+u*h+a*f-c*d,t[e+3]=u*p-a*d-c*f-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),h=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"YZX":this._x=f*u*d+l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d-f*h*p;break;case"XZY":this._x=f*u*d-l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d+f*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new j,qh=new zn,ds=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(t.matrixWorld),this.union(Uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jr),No.subVectors(this.max,jr),ur.subVectors(t.a,jr),fr.subVectors(t.b,jr),dr.subVectors(t.c,jr),ws.subVectors(fr,ur),Ss.subVectors(dr,fr),Bs.subVectors(ur,dr);let e=[0,-ws.z,ws.y,0,-Ss.z,Ss.y,0,-Bs.z,Bs.y,ws.z,0,-ws.x,Ss.z,0,-Ss.x,Bs.z,0,-Bs.x,-ws.y,ws.x,0,-Ss.y,Ss.x,0,-Bs.y,Bs.x,0];return!uc(e,ur,fr,dr,No)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,ur,fr,dr,No))?!1:(Fo.crossVectors(ws,Ss),e=[Fo.x,Fo.y,Fo.z],uc(e,ur,fr,dr,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},is=[new j,new j,new j,new j,new j,new j,new j,new j],Ui=new j,Uo=new ds,ur=new j,fr=new j,dr=new j,ws=new j,Ss=new j,Bs=new j,jr=new j,No=new j,Fo=new j,Hs=new j;function uc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hs.fromArray(i,r);let a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=t.dot(Hs),l=e.dot(Hs),u=n.dot(Hs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Yd=new ds,Qr=new j,fc=new j,Js=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(fc)),this.expandByPoint(Qr.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ss=new j,dc=new j,ko=new j,Es=new j,pc=new j,zo=new j,mc=new j,El=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dc.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Es.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Es.dot(this.direction),c=-Es.dot(ko),l=Es.lengthSq(),u=Math.abs(1-o*o),d,f,h,p;if(u>0)if(d=o*c-a,f=o*a-c,p=r*u,d>=0)if(f>=-p)if(f<=p){let y=1/u;d*=y,f*=y,h=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dc).addScaledVector(ko,f),h}intersectSphere(t,e){ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){pc.subVectors(e,t),zo.subVectors(n,t),mc.crossVectors(pc,zo);let o=this.direction.dot(mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Es.subVectors(this.origin,t);let c=a*this.direction.dot(zo.crossVectors(Es,zo));if(c<0)return null;let l=a*this.direction.dot(pc.cross(Es));if(l<0||c+l>o)return null;let u=-a*Es.dot(mc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,f,h,p,y,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,f,h,p,y,v)}set(t,e,n,s,r,o,a,c,l,u,d,f,h,p,y,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=p,m[11]=y,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*u,h=o*d,p=a*u,y=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=h+p*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=p+h*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,h=c*d,p=l*u,y=l*d;e[0]=f+y*a,e[4]=p*a-h,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=h*a-p,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,h=c*d,p=l*u,y=l*d;e[0]=f-y*a,e[4]=-o*d,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*u,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,h=o*d,p=a*u,y=a*d;e[0]=c*u,e[4]=p*l-h,e[8]=f*l+y,e[1]=c*d,e[5]=y*l+f,e[9]=h*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,h=o*l,p=a*c,y=a*l;e[0]=c*u,e[4]=y-f*d,e[8]=p*d+h,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*c,h=o*l,p=a*c,y=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+y,e[5]=o*u,e[9]=h*d-p,e[2]=p*d-h,e[6]=a*u,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Kd)}lookAt(t,e,n){let s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Ts.crossVectors(n,fi),Ts.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Ts.crossVectors(n,fi)),Ts.normalize(),Oo.crossVectors(fi,Ts),s[0]=Ts.x,s[4]=Oo.x,s[8]=fi.x,s[1]=Ts.y,s[5]=Oo.y,s[9]=fi.y,s[2]=Ts.z,s[6]=Oo.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],y=n[6],v=n[10],m=n[14],A=n[3],M=n[7],_=n[11],S=n[15],b=s[0],I=s[4],O=s[8],g=s[12],x=s[1],E=s[5],N=s[9],P=s[13],k=s[2],Y=s[6],L=s[10],G=s[14],R=s[3],B=s[7],q=s[11],X=s[15];return r[0]=o*b+a*x+c*k+l*R,r[4]=o*I+a*E+c*Y+l*B,r[8]=o*O+a*N+c*L+l*q,r[12]=o*g+a*P+c*G+l*X,r[1]=u*b+d*x+f*k+h*R,r[5]=u*I+d*E+f*Y+h*B,r[9]=u*O+d*N+f*L+h*q,r[13]=u*g+d*P+f*G+h*X,r[2]=p*b+y*x+v*k+m*R,r[6]=p*I+y*E+v*Y+m*B,r[10]=p*O+y*N+v*L+m*q,r[14]=p*g+y*P+v*G+m*X,r[3]=A*b+M*x+_*k+S*R,r[7]=A*I+M*E+_*Y+S*B,r[11]=A*O+M*N+_*L+S*q,r[15]=A*g+M*P+_*G+S*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],h=t[14],p=t[3],y=t[7],v=t[11],m=t[15];return p*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*h-n*c*h)+y*(+e*c*h-e*l*f+r*o*f-s*o*h+s*l*u-r*c*u)+v*(+e*l*d-e*a*h-r*o*d+n*o*h+r*a*u-n*l*u)+m*(-s*a*u-e*c*d+e*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],h=t[11],p=t[12],y=t[13],v=t[14],m=t[15],A=d*v*l-y*f*l+y*c*h-a*v*h-d*c*m+a*f*m,M=p*f*l-u*v*l-p*c*h+o*v*h+u*c*m-o*f*m,_=u*y*l-p*d*l+p*a*h-o*y*h-u*a*m+o*d*m,S=p*d*c-u*y*c-p*a*f+o*y*f+u*a*v-o*d*v,b=e*A+n*M+s*_+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/b;return t[0]=A*I,t[1]=(y*f*r-d*v*r-y*s*h+n*v*h+d*s*m-n*f*m)*I,t[2]=(a*v*r-y*c*r+y*s*l-n*v*l-a*s*m+n*c*m)*I,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*h-n*c*h)*I,t[4]=M*I,t[5]=(u*v*r-p*f*r+p*s*h-e*v*h-u*s*m+e*f*m)*I,t[6]=(p*c*r-o*v*r-p*s*l+e*v*l+o*s*m-e*c*m)*I,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*h+e*c*h)*I,t[8]=_*I,t[9]=(p*d*r-u*y*r-p*n*h+e*y*h+u*n*m-e*d*m)*I,t[10]=(o*y*r-p*a*r+p*n*l-e*y*l-o*n*m+e*a*m)*I,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*h-e*a*h)*I,t[12]=S*I,t[13]=(u*y*s-p*d*s+p*n*f-e*y*f-u*n*v+e*d*v)*I,t[14]=(p*a*s-o*y*s-p*n*c+e*y*c+o*n*v-e*a*v)*I,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*f+e*a*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,f=r*l,h=r*u,p=r*d,y=o*u,v=o*d,m=a*d,A=c*l,M=c*u,_=c*d,S=n.x,b=n.y,I=n.z;return s[0]=(1-(y+m))*S,s[1]=(h+_)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(h-_)*b,s[5]=(1-(f+m))*b,s[6]=(v+A)*b,s[7]=0,s[8]=(p+M)*I,s[9]=(v-A)*I,s[10]=(1-(f+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ni.copy(this);let l=1/r,u=1/o,d=1/a;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,e.setFromRotationMatrix(Ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=us){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),h,p;if(a===us)h=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===fa)h=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=us){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),f=(e+t)*l,h=(n+s)*u,p,y;if(a===us)p=(o+r)*d,y=-2*d;else if(a===fa)p=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=y,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new j,Ni=new de,Zd=new j(0,0,0),Kd=new j(1,1,1),Ts=new j,Oo=new j,fi=new j,Xh=new de,Yh=new zn,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,Zh=new j,mr=new zn,rs=new de,Bo=new j,to=new j,$d=new j,jd=new zn,Kh=new j(1,0,0),Jh=new j(0,1,0),$h=new j(0,0,1),jh={type:"added"},Qd={type:"removed"},gr={type:"childadded",child:null},gc={type:"childremoved",child:null},Cn=class i extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new vi,n=new zn,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Me}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bo.copy(t):Bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(to,Bo,this.up):rs.lookAt(Bo,to,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(rs),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Cn.DEFAULT_UP=new j(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new j,os=new j,vc=new j,as=new j,vr=new j,xr=new j,Qh=new j,xc=new j,yc=new j,_c=new j,Mc=new Je,bc=new Je,wc=new Je,Zs=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fi.subVectors(s,e),os.subVectors(n,e),vc.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(os),c=Fi.dot(vc),l=os.dot(os),u=os.dot(vc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-h-p,p,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,as.x),c.addScaledVector(o,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Mc.setScalar(0),bc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(t,e,n,s){return Fi.subVectors(n,e),os.subVectors(t,e),Fi.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Fi.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),xr.subVectors(r,n),xc.subVectors(t,n);let c=vr.dot(xc),l=xr.dot(xc);if(c<=0&&l<=0)return e.copy(n);yc.subVectors(t,s);let u=vr.dot(yc),d=xr.dot(yc);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(vr,o);_c.subVectors(t,r);let h=vr.dot(_c),p=xr.dot(_c);if(p>=0&&h<=p)return e.copy(r);let y=h*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(xr,a);let v=u*p-h*d;if(v<=0&&d-u>=0&&h-p>=0)return Qh.subVectors(r,s),a=(d-u)/(d-u+(h-p)),e.copy(s).addScaledVector(Qh,a);let m=1/(v+y+f);return o=y*m,a=f*m,e.copy(n).addScaledVector(vr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=Bd(t,1),e=Hn(e,0,1),n=Hn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sc(o,r,t+1/3),this.g=Sc(o,r,t),this.b=Sc(o,r,t-1/3)}return Ge.toWorkingColorSpace(this,s),this}setStyle(t,e=oi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let n=Ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return Ge.fromWorkingColorSpace(Jn.copy(this),t),Math.round(Hn(Jn.r*255,0,255))*65536+Math.round(Hn(Jn.g*255,0,255))*256+Math.round(Hn(Jn.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.fromWorkingColorSpace(Jn.copy(this),e);let n=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=oi){Ge.fromWorkingColorSpace(Jn.copy(this),t);let e=Jn.r,n=Jn.g,s=Jn.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(Ho);let n=ac(As.h,Ho.h,e),s=ac(As.s,Ho.s,e),r=ac(As.l,Ho.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ge;ge.NAMES=Ku;var t0=0,Nr=class extends Ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Hr(),this.name="",this.blending=Tr,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=lo,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==Ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kc&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==Ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},va=class extends Nr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ls=e0();function e0(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function n0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Hn(i,-65504,65504),ls.floatView[0]=i;let t=ls.uint32View[0],e=t>>23&511;return ls.baseTable[e]+((t&8388607)>>ls.shiftTable[e])}function i0(i){let t=i>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[t]+(i&1023)]+ls.exponentTable[t],ls.floatView[0]}var Ju={toHalfFloat:n0,fromHalfFloat:i0},Tn=new j,Vo=new zt,Wn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zh,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix3(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$r(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ri(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$r(e,this.array)),e}setX(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$r(e,this.array)),e}setY(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$r(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$r(e,this.array)),e}setW(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),n=ri(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),n=ri(n,this.array),s=ri(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),n=ri(n,this.array),s=ri(s,this.array),r=ri(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zh&&(t.usage=this.usage),t}};var xa=class extends Wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ya=class extends Wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends Wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},s0=0,Ri=new de,Ec=new Cn,yr=new j,di=new ds,eo=new ds,kn=new j,Ln=class i extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?ya:xa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,n){return Ri.makeTranslation(t,e,n),this.applyMatrix4(Ri),this}scale(t,e,n){return Ri.makeScale(t,e,n),this.applyMatrix4(Ri),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(kn.addVectors(di.min,eo.min),di.expandByPoint(kn),kn.addVectors(di.max,eo.max),di.expandByPoint(kn)):(di.expandByPoint(eo.min),di.expandByPoint(eo.max))}di.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(kn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)kn.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(t,l),kn.add(yr)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let O=0;O<n.count;O++)a[O]=new j,c[O]=new j;let l=new j,u=new j,d=new j,f=new zt,h=new zt,p=new zt,y=new j,v=new j;function m(O,g,x){l.fromBufferAttribute(n,O),u.fromBufferAttribute(n,g),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,O),h.fromBufferAttribute(r,g),p.fromBufferAttribute(r,x),u.sub(l),d.sub(l),h.sub(f),p.sub(f);let E=1/(h.x*p.y-p.x*h.y);isFinite(E)&&(y.copy(u).multiplyScalar(p.y).addScaledVector(d,-h.y).multiplyScalar(E),v.copy(d).multiplyScalar(h.x).addScaledVector(u,-p.x).multiplyScalar(E),a[O].add(y),a[g].add(y),a[x].add(y),c[O].add(v),c[g].add(v),c[x].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,g=A.length;O<g;++O){let x=A[O],E=x.start,N=x.count;for(let P=E,k=E+N;P<k;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new j,_=new j,S=new j,b=new j;function I(O){S.fromBufferAttribute(s,O),b.copy(S);let g=a[O];M.copy(g),M.sub(S.multiplyScalar(S.dot(g))).normalize(),_.crossVectors(b,g);let E=_.dot(c[O])<0?-1:1;o.setXYZW(O,M.x,M.y,M.z,E)}for(let O=0,g=A.length;O<g;++O){let x=A[O],E=x.start,N=x.count;for(let P=E,k=E+N;P<k;P+=3)I(t.getX(P+0)),I(t.getX(P+1)),I(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,l=new j,u=new j,d=new j;if(t)for(let f=0,h=t.count;f<h;f+=3){let p=t.getX(f+0),y=t.getX(f+1),v=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,v),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,v),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),h=0,p=0;for(let y=0,v=c.length;y<v;y++){a.isInterleavedBufferAttribute?h=c[y]*a.data.stride+a.offset:h=c[y]*u;for(let m=0;m<u;m++)f[p++]=l[h++]}return new Wn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=t(f,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new de,Vs=new El,Go=new Js,eu=new j,Wo=new j,qo=new j,Xo=new j,Tc=new j,Yo=new j,nu=new j,Zo=new j,$e=class extends Cn{constructor(t=new Ln,e=new va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Tc.fromBufferAttribute(d,t),o?Yo.addScaledVector(Tc,u):Yo.addScaledVector(Tc.sub(e),u))}e.add(Yo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(Go.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Go,eu)===null||Vs.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let v=f[p],m=o[v.materialIndex],A=Math.max(v.start,h.start),M=Math.min(a.count,Math.min(v.start+v.count,h.start+h.count));for(let _=A,S=M;_<S;_+=3){let b=a.getX(_),I=a.getX(_+1),O=a.getX(_+2);s=Ko(this,m,t,n,l,u,d,b,I,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let v=p,m=y;v<m;v+=3){let A=a.getX(v),M=a.getX(v+1),_=a.getX(v+2);s=Ko(this,o,t,n,l,u,d,A,M,_),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let v=f[p],m=o[v.materialIndex],A=Math.max(v.start,h.start),M=Math.min(c.count,Math.min(v.start+v.count,h.start+h.count));for(let _=A,S=M;_<S;_+=3){let b=_,I=_+1,O=_+2;s=Ko(this,m,t,n,l,u,d,b,I,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),y=Math.min(c.count,h.start+h.count);for(let v=p,m=y;v<m;v+=3){let A=v,M=v+1,_=v+2;s=Ko(this,o,t,n,l,u,d,A,M,_),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function r0(i,t,e,n,s,r,o,a){let c;if(t.side===$n?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ps,a),c===null)return null;Zo.copy(a),Zo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zo);return l<e.near||l>e.far?null:{distance:l,point:Zo.clone(),object:i}}function Ko(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Wo),i.getVertexPosition(c,qo),i.getVertexPosition(l,Xo);let u=r0(i,t,e,n,Wo,qo,Xo,nu);if(u){let d=new j;Zs.getBarycoord(nu,Wo,qo,Xo,d),s&&(u.uv=Zs.getInterpolatedAttribute(s,a,c,l,d,new zt)),r&&(u.uv1=Zs.getInterpolatedAttribute(r,a,c,l,d,new zt)),o&&(u.normal=Zs.getInterpolatedAttribute(o,a,c,l,d,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new j,materialIndex:0};Zs.getNormal(Wo,qo,Xo,f.normal),u.face=f,u.barycoord=d}return u}var ni=class i extends Ln{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2));function p(y,v,m,A,M,_,S,b,I,O,g){let x=_/I,E=S/O,N=_/2,P=S/2,k=b/2,Y=I+1,L=O+1,G=0,R=0,B=new j;for(let q=0;q<L;q++){let X=q*E-P;for(let st=0;st<Y;st++){let ht=st*x-N;B[y]=ht*A,B[v]=X*M,B[m]=k,l.push(B.x,B.y,B.z),B[y]=0,B[v]=0,B[m]=b>0?1:-1,u.push(B.x,B.y,B.z),d.push(st/I),d.push(1-q/O),G+=1}}for(let q=0;q<O;q++)for(let X=0;X<I;X++){let st=f+X+Y*q,ht=f+X+Y*(q+1),U=f+(X+1)+Y*(q+1),w=f+(X+1)+Y*q;c.push(st,ht,w),c.push(ht,U,w),R+=6}a.addGroup(h,R,g),h+=R,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ei(i){let t={};for(let e=0;e<i.length;e++){let n=Fr(i[e]);for(let s in n)t[s]=n[s]}return t}function o0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var a0={clone:Fr,merge:ei},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Nr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$i=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=us}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new j,iu=new zt,su=new zt,Vn=class extends $i{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=-90,Mr=1,Tl=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(_r,Mr,t,e);s.layers=this.layers,this.add(s);let r=new Vn(_r,Mr,t,e);r.layers=this.layers,this.add(r);let o=new Vn(_r,Mr,t,e);o.layers=this.layers,this.add(o);let a=new Vn(_r,Mr,t,e);a.layers=this.layers,this.add(a);let c=new Vn(_r,Mr,t,e);c.layers=this.layers,this.add(c);let l=new Vn(_r,Mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===us)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_a=class extends ai{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Ir,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Al=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:Cs});r.uniforms.tEquirect.value=e;let o=new $e(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=An),new Tl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ac=new j,h0=new j,u0=new Me,ki=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ac.subVectors(n,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||u0.getNormalMatrix(t),s=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new Js,Jo=new j,Ma=class{constructor(t=new ki,e=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=us){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],h=s[8],p=s[9],y=s[10],v=s[11],m=s[12],A=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,v-h,_-m).normalize(),n[1].setComponents(c+r,f+l,v+h,_+m).normalize(),n[2].setComponents(c+o,f+u,v+p,_+A).normalize(),n[3].setComponents(c-o,f-u,v-p,_-A).normalize(),n[4].setComponents(c-a,f-d,v-y,_-M).normalize(),e===us)n[5].setComponents(c+a,f+d,v+y,_+M).normalize();else if(e===fa)n[5].setComponents(a,d,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jo.x=s.normal.x>0?t.max.x:t.min.x,Jo.y=s.normal.y>0?t.max.y:t.min.y,Jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function f0(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],y=d[h];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let y=d[h];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Hi=class i extends Ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,f=e/c,h=[],p=[],y=[],v=[];for(let m=0;m<u;m++){let A=m*f-o;for(let M=0;M<l;M++){let _=M*d-r;p.push(_,-A,0),y.push(0,0,1),v.push(M/a),v.push(1-m/c)}}for(let m=0;m<c;m++)for(let A=0;A<a;A++){let M=A+l*m,_=A+l*(m+1),S=A+1+l*(m+1),b=A+1+l*m;h.push(M,_,b),h.push(_,S,b)}this.setIndex(h),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},d0=`#ifdef USE_ALPHAHASH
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
}`,Se={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:v0,alphatest_pars_fragment:x0,aomap_fragment:y0,aomap_pars_fragment:_0,batching_pars_vertex:M0,batching_vertex:b0,begin_vertex:w0,beginnormal_vertex:S0,bsdfs:E0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:N0,common:F0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:z0,displacementmap_pars_vertex:O0,displacementmap_vertex:B0,emissivemap_fragment:H0,emissivemap_pars_fragment:V0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:q0,envmap_common_pars_fragment:X0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rp,envmap_vertex:K0,fog_vertex:J0,fog_pars_vertex:$0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:op,lights_toon_pars_fragment:ap,lights_phong_fragment:cp,lights_phong_pars_fragment:lp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:dp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:xp,map_fragment:yp,map_pars_fragment:_p,map_particle_fragment:Mp,map_particle_pars_fragment:bp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:Ep,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Op,opaque_fragment:Bp,packing:Hp,premultiplied_alpha_fragment:Vp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:qp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Jp,shadowmask_pars_fragment:$p,skinbase_vertex:jp,skinning_pars_vertex:Qp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:cm,uv_pars_vertex:lm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:vm,depth_vert:xm,depth_frag:ym,distanceRGBA_vert:_m,distanceRGBA_frag:Mm,equirect_vert:bm,equirect_frag:wm,linedashed_vert:Sm,linedashed_frag:Em,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:km,meshtoon_vert:zm,meshtoon_frag:Om,points_vert:Bm,points_frag:Hm,shadow_vert:Vm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:qm},ee={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Xi={basic:{uniforms:ei([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:ei([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new ge(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:ei([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:ei([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:ei([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new ge(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:ei([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:ei([ee.points,ee.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:ei([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:ei([ee.common,ee.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:ei([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:ei([ee.sprite,ee.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:ei([ee.common,ee.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:ei([ee.lights,ee.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Xi.physical={uniforms:ei([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var $o={r:0,b:0,g:0},Ws=new vi,Xm=new de;function Ym(i,t,e,n,s,r,o){let a=new ge(0),c=r===!0?0:1,l,u,d=null,f=0,h=null;function p(A){let M=A.isScene===!0?A.background:null;return M&&M.isTexture&&(M=(A.backgroundBlurriness>0?e:t).get(M)),M}function y(A){let M=!1,_=p(A);_===null?m(a,c):_&&_.isColor&&(m(_,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,M){let _=p(M);_&&(_.isCubeTexture||_.mapping===Ua)?(u===void 0&&(u=new $e(new ni(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Fr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,b,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ws.copy(M.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(Ws)),u.material.toneMapped=Ge.getTransfer(_.colorSpace)!==en,(d!==_||f!==_.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,h=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $e(new Hi(2,2),new Dn({name:"BackgroundMaterial",uniforms:Fr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(_.colorSpace)!==en,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,M){A.getRGB($o,$u(i)),n.buffers.color.setClear($o.r,$o.g,$o.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,m(a,c)},render:y,addToRenderList:v}}function Zm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,E,N,P,k){let Y=!1,L=d(P,N,E);r!==L&&(r=L,l(r.object)),Y=h(x,P,N,k),Y&&p(x,P,N,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(x,E,N,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function d(x,E,N){let P=N.wireframe===!0,k=n[x.id];k===void 0&&(k={},n[x.id]=k);let Y=k[E.id];Y===void 0&&(Y={},k[E.id]=Y);let L=Y[P];return L===void 0&&(L=f(c()),Y[P]=L),L}function f(x){let E=[],N=[],P=[];for(let k=0;k<e;k++)E[k]=0,N[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:P,object:x,attributes:{},index:null}}function h(x,E,N,P){let k=r.attributes,Y=E.attributes,L=0,G=N.getAttributes();for(let R in G)if(G[R].location>=0){let q=k[R],X=Y[R];if(X===void 0&&(R==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),R==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),q===void 0||q.attribute!==X||X&&q.data!==X.data)return!0;L++}return r.attributesNum!==L||r.index!==P}function p(x,E,N,P){let k={},Y=E.attributes,L=0,G=N.getAttributes();for(let R in G)if(G[R].location>=0){let q=Y[R];q===void 0&&(R==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),R==="instanceColor"&&x.instanceColor&&(q=x.instanceColor));let X={};X.attribute=q,q&&q.data&&(X.data=q.data),k[R]=X,L++}r.attributes=k,r.attributesNum=L,r.index=P}function y(){let x=r.newAttributes;for(let E=0,N=x.length;E<N;E++)x[E]=0}function v(x){m(x,0)}function m(x,E){let N=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;N[x]=1,P[x]===0&&(i.enableVertexAttribArray(x),P[x]=1),k[x]!==E&&(i.vertexAttribDivisor(x,E),k[x]=E)}function A(){let x=r.newAttributes,E=r.enabledAttributes;for(let N=0,P=E.length;N<P;N++)E[N]!==x[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function M(x,E,N,P,k,Y,L){L===!0?i.vertexAttribIPointer(x,E,N,k,Y):i.vertexAttribPointer(x,E,N,P,k,Y)}function _(x,E,N,P){y();let k=P.attributes,Y=N.getAttributes(),L=E.defaultAttributeValues;for(let G in Y){let R=Y[G];if(R.location>=0){let B=k[G];if(B===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(B=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(B=x.instanceColor)),B!==void 0){let q=B.normalized,X=B.itemSize,st=t.get(B);if(st===void 0)continue;let ht=st.buffer,U=st.type,w=st.bytesPerElement,z=U===i.INT||U===i.UNSIGNED_INT||B.gpuType===ih;if(B.isInterleavedBufferAttribute){let V=B.data,Z=V.stride,$=B.offset;if(V.isInstancedInterleavedBuffer){for(let Q=0;Q<R.locationSize;Q++)m(R.location+Q,V.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Q=0;Q<R.locationSize;Q++)v(R.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Q=0;Q<R.locationSize;Q++)M(R.location+Q,X/R.locationSize,U,q,Z*w,($+X/R.locationSize*Q)*w,z)}else{if(B.isInstancedBufferAttribute){for(let V=0;V<R.locationSize;V++)m(R.location+V,B.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let V=0;V<R.locationSize;V++)v(R.location+V);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let V=0;V<R.locationSize;V++)M(R.location+V,X/R.locationSize,U,q,X*w,X/R.locationSize*V*w,z)}}else if(L!==void 0){let q=L[G];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(R.location,q);break;case 3:i.vertexAttrib3fv(R.location,q);break;case 4:i.vertexAttrib4fv(R.location,q);break;default:i.vertexAttrib1fv(R.location,q)}}}}A()}function S(){O();for(let x in n){let E=n[x];for(let N in E){let P=E[N];for(let k in P)u(P[k].object),delete P[k];delete E[N]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;let E=n[x.id];for(let N in E){let P=E[N];for(let k in P)u(P[k].object),delete P[k];delete E[N]}delete n[x.id]}function I(x){for(let E in n){let N=n[E];if(N[x.id]===void 0)continue;let P=N[x.id];for(let k in P)u(P[k].object),delete P[k];delete N[x.id]}}function O(){g(),o=!0,r!==s&&(r=s,l(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:g,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:v,disableUnusedAttributes:A}}function Km(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let h=0;for(let p=0;p<d;p++)h+=u[p];e.update(h,n,1)}function c(l,u,d,f){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let p=0;for(let y=0;y<d;y++)p+=u[y]*f[y];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==mi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let O=I===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Oi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Zi&&!O)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:S,maxSamples:b}}function $m(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ki,a=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,y=d.clipIntersection,v=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!v)r?u(null):l();else{let A=r?0:n,M=A*4,_=m.clippingState||null;c.value=_,_=u(p,f,M,h);for(let S=0;S!==M;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,h,p){let y=d!==null?d.length:0,v=null;if(y!==0){if(v=c.value,p!==!0||v===null){let m=h+y*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(v===null||v.length<m)&&(v=new Float32Array(m));for(let M=0,_=h;M!==y;++M,_+=4)o.copy(d[M]).applyMatrix4(A,a),o.normal.toArray(v,_),v[_+3]=o.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,v}}function jm(i){let t=new WeakMap;function e(o,a){return a===qc?o.mapping=Ir:a===Xc&&(o.mapping=Lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qc||a===Xc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Al(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var uo=class extends $i{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sr=4,ru=[.125,.215,.35,.446,.526,.582],Ks=20,Rc=new uo,ou=new ge,Cc=null,Pc=0,Ic=0,Lc=!1,Xs=(1+Math.sqrt(5))/2,br=1/Xs,au=[new j(-Xs,br,0),new j(Xs,br,0),new j(-br,0,Xs),new j(br,0,Xs),new j(0,Xs,-br),new j(0,Xs,br),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],ba=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Cc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cc,Pc,Ic),this._renderer.xr.enabled=Lc,t.scissorTest=!1,jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Gi,format:mi,colorSpace:xi,depthBuffer:!1},s=cu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=t1(r,t,e)}return s}_compileMaterial(t){let e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,Rc)}_sceneToCubeUV(t,e,n,s){let a=new Vn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ou),u.toneMapping=Ki,u.autoClear=!1;let h=new va({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),p=new $e(new ni,h),y=!1,v=t.background;v?v.isColor&&(h.color.copy(v),t.background=null,y=!0):(h.color.copy(ou),y=!0);for(let m=0;m<6;m++){let A=m%3;A===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):A===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let M=this._cubeSize;jo(s,A*M,m>2?M:0,M,M),u.setRenderTarget(s),y&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ir||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;jo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Rc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=au[(s-r-1)%au.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new $e(this._lodPlanes[s],l),f=l.uniforms,h=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Ks-1),y=r/p,v=isFinite(r)?1+Math.floor(u*y):Ks;v>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ks}`);let m=[],A=0;for(let I=0;I<Ks;++I){let O=I/y,g=Math.exp(-O*O/2);m.push(g),I===0?A+=g:I<v&&(A+=2*g)}for(let I=0;I<m.length;I++)m[I]=m[I]/A;f.envMap.value=t.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;let _=this._sizeLods[s],S=3*_*(s>M-Sr?s-M+Sr:0),b=4*(this._cubeSize-_);jo(e,S,b,3*_,2*_),c.setRenderTarget(e),c.render(d,Rc)}};function Qm(i){let t=[],e=[],n=[],s=i,r=i-Sr+1+ru.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Sr?c=ru[o-i+Sr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,p=6,y=3,v=2,m=1,A=new Float32Array(y*p*h),M=new Float32Array(v*p*h),_=new Float32Array(m*p*h);for(let b=0;b<h;b++){let I=b%3*2/3-1,O=b>2?0:-1,g=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];A.set(g,y*p*b),M.set(f,v*p*b);let x=[b,b,b,b,b,b];_.set(x,m*p*b)}let S=new Ln;S.setAttribute("position",new Wn(A,y)),S.setAttribute("uv",new Wn(M,v)),S.setAttribute("faceIndex",new Wn(_,m)),t.push(S),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cu(i,t,e){let n=new Rn(i,t,e);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t1(i,t,e){let n=new Float32Array(Ks),s=new j(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function lu(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function hu(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function lh(){return`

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
	`}function e1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===qc||c===Xc,u=c===Ir||c===Lr;if(l||u){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ba(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new ba(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function n1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i1(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let y=f.morphAttributes[p];for(let v=0,m=y.length;v<m;v++)t.remove(y[v])}f.removeEventListener("dispose",o),delete s[f.id];let h=r.get(f);h&&(t.remove(h),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let h=d.morphAttributes;for(let p in h){let y=h[p];for(let v=0,m=y.length;v<m;v++)t.update(y[v],i.ARRAY_BUFFER)}}function l(d){let f=[],h=d.index,p=d.attributes.position,y=0;if(h!==null){let A=h.array;y=h.version;for(let M=0,_=A.length;M<_;M+=3){let S=A[M+0],b=A[M+1],I=A[M+2];f.push(S,b,b,I,I,S)}}else if(p!==void 0){let A=p.array;y=p.version;for(let M=0,_=A.length/3-1;M<_;M+=3){let S=M+0,b=M+1,I=M+2;f.push(S,b,b,I,I,S)}}else return;let v=new(Zu(f)?ya:xa)(f,1);v.version=y;let m=r.get(d);m&&t.remove(m),r.set(d,v)}function u(d){let f=r.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function s1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*o,p),e.update(h,n,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=h[m];e.update(v,n,1)}function d(f,h,p,y){if(p===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)l(f[m]/o,h[m],y[m]);else{v.multiDrawElementsInstancedWEBGL(n,h,0,r,f,0,y,0,p);let m=0;for(let A=0;A<p;A++)m+=h[A]*y[A];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function r1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,t,e){let n=new WeakMap,s=new Je;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let g=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",g)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],M=0;h===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*d),I=new ma(b,_,S,d);I.type=Zi,I.needsUpdate=!0;let O=M*4;for(let x=0;x<d;x++){let E=v[x],N=m[x],P=A[x],k=_*S*4*x;for(let Y=0;Y<E.count;Y++){let L=Y*O;h===!0&&(s.fromBufferAttribute(E,Y),b[k+L+0]=s.x,b[k+L+1]=s.y,b[k+L+2]=s.z,b[k+L+3]=0),p===!0&&(s.fromBufferAttribute(N,Y),b[k+L+4]=s.x,b[k+L+5]=s.y,b[k+L+6]=s.z,b[k+L+7]=0),y===!0&&(s.fromBufferAttribute(P,Y),b[k+L+8]=s.x,b[k+L+9]=s.y,b[k+L+10]=s.z,b[k+L+11]=P.itemSize===4?s.w:1)}}f={count:d,texture:I,size:new zt(_,S)},n.set(a,f),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let y=0;y<l.length;y++)h+=l[y];let p=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function a1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var $s=class extends ai{constructor(t,e,n,s,r,o,a,c,l,u=Ar){if(u!==Ar&&u!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ar&&(n=Ji),n===void 0&&u===Ur&&(n=Dr),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gi,this.minFilter=c!==void 0?c:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qu=new ai,uu=new $s(1,1),tf=new ma,ef=new Sl,nf=new _a,fu=[],du=[],pu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ka(i,t){let e=du[t];e===void 0&&(e=new Int32Array(t),du[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2fv(this.addr,t),Nn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Un(e,t))return;i.uniform3fv(this.addr,t),Nn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4fv(this.addr,t),Nn(e,t)}}function f1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Nn(e,t)}else{if(Un(e,n))return;gu.set(n),i.uniformMatrix2fv(this.addr,!1,gu),Nn(e,n)}}function d1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Nn(e,t)}else{if(Un(e,n))return;mu.set(n),i.uniformMatrix3fv(this.addr,!1,mu),Nn(e,n)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Nn(e,t)}else{if(Un(e,n))return;pu.set(n),i.uniformMatrix4fv(this.addr,!1,pu),Nn(e,n)}}function m1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2iv(this.addr,t),Nn(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;i.uniform3iv(this.addr,t),Nn(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4iv(this.addr,t),Nn(e,t)}}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2uiv(this.addr,t),Nn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;i.uniform3uiv(this.addr,t),Nn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4uiv(this.addr,t),Nn(e,t)}}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uu.compareFunction=Fa,r=uu):r=Qu,e.setTexture2D(t||r,s)}function S1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nf,s)}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function A1(i){switch(i){case 5126:return c1;case 35664:return l1;case 35665:return h1;case 35666:return u1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return x1;case 5125:return y1;case 36294:return _1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return T1}}function R1(i,t){i.uniform1fv(this.addr,t)}function C1(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function P1(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function I1(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function L1(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D1(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U1(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N1(i,t){i.uniform1iv(this.addr,t)}function F1(i,t){i.uniform2iv(this.addr,t)}function k1(i,t){i.uniform3iv(this.addr,t)}function z1(i,t){i.uniform4iv(this.addr,t)}function O1(i,t){i.uniform1uiv(this.addr,t)}function B1(i,t){i.uniform2uiv(this.addr,t)}function H1(i,t){i.uniform3uiv(this.addr,t)}function V1(i,t){i.uniform4uiv(this.addr,t)}function G1(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qu,r[o])}function W1(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ef,r[o])}function q1(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nf,r[o])}function X1(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tf,r[o])}function Y1(i){switch(i){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return D1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return F1;case 35668:case 35672:return k1;case 35669:case 35673:return z1;case 5125:return O1;case 36294:return B1;case 36295:return H1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return X1}}var Rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A1(e.type)}},Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y1(e.type)}},Pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function vu(i,t){i.seq.push(t),i.map[t.id]=t}function Z1(i,t,e){let n=i.name,s=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),o=Dc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){vu(e,l===void 0?new Rl(a,i,t):new Cl(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Pl(a),vu(e,d)),e=d}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Z1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function xu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K1=37297,J1=0;function $1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var yu=new Me;function j1(i){Ge._getMatrix(yu,Ge.workingColorSpace,i);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Na:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _u(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$1(i.getShaderSource(t),o)}else return s}function Q1(i,t){let e=j1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,t){let e;switch(t){case Md:e="Linear";break;case bd:e="Reinhard";break;case wd:e="Cineon";break;case Sd:e="ACESFilmic";break;case Td:e="AgX";break;case Ad:e="Neutral";break;case Ed:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new j;function eg(){Ge.getLuminanceCoefficients(Qo);let i=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ro(i){return i!==""}function Mu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(rg,ag)}var og=new Map;function ag(i,t){let e=Se[t];if(e===void 0){let n=og.get(t);if(n!==void 0)e=Se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(cg,lg)}function lg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Su(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cs&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ir:case Lr:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Lr&&(t="ENVMAP_MODE_REFRACTION"),t}function dg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fu:t="ENVMAP_BLENDING_MULTIPLY";break;case yd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function pg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=hg(e),l=ug(e),u=fg(e),d=dg(e),f=pg(e),h=ng(e),p=ig(r),y=s.createProgram(),v,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ro).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(v=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Se.tonemapping_pars_fragment:"",e.toneMapping!==Ki?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,Q1("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),o=Il(o),o=Mu(o,e),o=bu(o,e),a=Il(a),a=Mu(a,e),a=bu(a,e),o=wu(o),a=wu(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Bi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=A+v+o,_=A+m+a,S=xu(s,s.VERTEX_SHADER,M),b=xu(s,s.FRAGMENT_SHADER,_);s.attachShader(y,S),s.attachShader(y,b),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(y).trim(),P=s.getShaderInfoLog(S).trim(),k=s.getShaderInfoLog(b).trim(),Y=!0,L=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,b);else{let G=_u(s,S,"vertex"),R=_u(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+G+`
`+R)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(P===""||k==="")&&(L=!1);L&&(E.diagnostics={runnable:Y,programLog:N,vertexShader:{log:P,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(S),s.deleteShader(b),O=new Cr(s,y),g=sg(s,y)}let O;this.getUniforms=function(){return O===void 0&&I(this),O};let g;this.getAttributes=function(){return g===void 0&&I(this),g};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,K1)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=b,this}var gg=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dl(t),e.set(t,n)),n}},Dl=class{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}};function vg(i,t,e,n,s,r,o){let a=new ga,c=new Ll,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,h=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,x,E,N,P){let k=N.fog,Y=P.geometry,L=g.isMeshStandardMaterial?N.environment:null,G=(g.isMeshStandardMaterial?e:t).get(g.envMap||L),R=G&&G.mapping===Ua?G.image.height:null,B=p[g.type];g.precision!==null&&(h=s.getMaxPrecision(g.precision),h!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",h,"instead."));let q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,X=q!==void 0?q.length:0,st=0;Y.morphAttributes.position!==void 0&&(st=1),Y.morphAttributes.normal!==void 0&&(st=2),Y.morphAttributes.color!==void 0&&(st=3);let ht,U,w,z;if(B){let ae=Xi[B];ht=ae.vertexShader,U=ae.fragmentShader}else ht=g.vertexShader,U=g.fragmentShader,c.update(g),w=c.getVertexShaderID(g),z=c.getFragmentShaderID(g);let V=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),$=P.isInstancedMesh===!0,Q=P.isBatchedMesh===!0,mt=!!g.map,H=!!g.matcap,W=!!G,T=!!g.aoMap,et=!!g.lightMap,nt=!!g.bumpMap,yt=!!g.normalMap,bt=!!g.displacementMap,Bt=!!g.emissiveMap,Ut=!!g.metalnessMap,F=!!g.roughnessMap,C=g.anisotropy>0,ct=g.clearcoat>0,wt=g.dispersion>0,J=g.iridescence>0,rt=g.sheen>0,St=g.transmission>0,xt=C&&!!g.anisotropyMap,Et=ct&&!!g.clearcoatMap,Rt=ct&&!!g.clearcoatNormalMap,_t=ct&&!!g.clearcoatRoughnessMap,it=J&&!!g.iridescenceMap,pt=J&&!!g.iridescenceThicknessMap,Nt=rt&&!!g.sheenColorMap,It=rt&&!!g.sheenRoughnessMap,$t=!!g.specularMap,Dt=!!g.specularColorMap,Qt=!!g.specularIntensityMap,tt=St&&!!g.transmissionMap,Ot=St&&!!g.thicknessMap,Mt=!!g.gradientMap,ut=!!g.alphaMap,Tt=g.alphaTest>0,Ct=!!g.alphaHash,Wt=!!g.extensions,he=Ki;g.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(he=i.toneMapping);let _e={shaderID:B,shaderType:g.type,shaderName:g.name,vertexShader:ht,fragmentShader:U,defines:g.defines,customVertexShaderID:w,customFragmentShaderID:z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:h,batching:Q,batchingColor:Q&&P._colorsTexture!==null,instancing:$,instancingColor:$&&P.instanceColor!==null,instancingMorph:$&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xi,alphaToCoverage:!!g.alphaToCoverage,map:mt,matcap:H,envMap:W,envMapMode:W&&G.mapping,envMapCubeUVHeight:R,aoMap:T,lightMap:et,bumpMap:nt,normalMap:yt,displacementMap:f&&bt,emissiveMap:Bt,normalMapObjectSpace:yt&&g.normalMapType===Ld,normalMapTangentSpace:yt&&g.normalMapType===Id,metalnessMap:Ut,roughnessMap:F,anisotropy:C,anisotropyMap:xt,clearcoat:ct,clearcoatMap:Et,clearcoatNormalMap:Rt,clearcoatRoughnessMap:_t,dispersion:wt,iridescence:J,iridescenceMap:it,iridescenceThicknessMap:pt,sheen:rt,sheenColorMap:Nt,sheenRoughnessMap:It,specularMap:$t,specularColorMap:Dt,specularIntensityMap:Qt,transmission:St,transmissionMap:tt,thicknessMap:Ot,gradientMap:Mt,opaque:g.transparent===!1&&g.blending===Tr&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:Tt,alphaHash:Ct,combine:g.combine,mapUv:mt&&y(g.map.channel),aoMapUv:T&&y(g.aoMap.channel),lightMapUv:et&&y(g.lightMap.channel),bumpMapUv:nt&&y(g.bumpMap.channel),normalMapUv:yt&&y(g.normalMap.channel),displacementMapUv:bt&&y(g.displacementMap.channel),emissiveMapUv:Bt&&y(g.emissiveMap.channel),metalnessMapUv:Ut&&y(g.metalnessMap.channel),roughnessMapUv:F&&y(g.roughnessMap.channel),anisotropyMapUv:xt&&y(g.anisotropyMap.channel),clearcoatMapUv:Et&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:It&&y(g.sheenRoughnessMap.channel),specularMapUv:$t&&y(g.specularMap.channel),specularColorMapUv:Dt&&y(g.specularColorMap.channel),specularIntensityMapUv:Qt&&y(g.specularIntensityMap.channel),transmissionMapUv:tt&&y(g.transmissionMap.channel),thicknessMapUv:Ot&&y(g.thicknessMap.channel),alphaMapUv:ut&&y(g.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(yt||C),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!Y.attributes.uv&&(mt||ut),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Z,skinning:P.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:st,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:mt&&g.map.isVideoTexture===!0&&Ge.getTransfer(g.map.colorSpace)===en,decodeVideoTextureEmissive:Bt&&g.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(g.emissiveMap.colorSpace)===en,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Gn,flipSided:g.side===$n,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Wt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&g.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function m(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)x.push(E),x.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(A(x,g),M(x,g),x.push(i.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function A(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function M(g,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),g.push(a.mask)}function _(g){let x=p[g.type],E;if(x){let N=Xi[x];E=a0.clone(N.uniforms)}else E=g.uniforms;return E}function S(g,x){let E;for(let N=0,P=u.length;N<P;N++){let k=u[N];if(k.cacheKey===x){E=k,++E.usedTimes;break}}return E===void 0&&(E=new mg(i,x,g,r),u.push(E)),E}function b(g){if(--g.usedTimes===0){let x=u.indexOf(g);u[x]=u[u.length-1],u.pop(),g.destroy()}}function I(g){c.remove(g)}function O(){c.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:I,programs:u,dispose:O}}function xg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Eu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,h,p,y,v){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:h,groupOrder:p,renderOrder:d.renderOrder,z:y,group:v},i[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=h,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=y,m.group=v),t++,m}function a(d,f,h,p,y,v){let m=o(d,f,h,p,y,v);h.transmission>0?n.push(m):h.transparent===!0?s.push(m):e.push(m)}function c(d,f,h,p,y,v){let m=o(d,f,h,p,y,v);h.transmission>0?n.unshift(m):h.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,f){e.length>1&&e.sort(d||yg),n.length>1&&n.sort(f||Eu),s.length>1&&s.sort(f||Eu)}function u(){for(let d=t,f=i.length;d<f;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function _g(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Tu,i.set(n,[o])):s>=r.length?(o=new Tu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new ge};break;case"SpotLight":e={position:new j,direction:new j,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wg=0;function Sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Eg(i){let t=new Mg,e=bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new de,o=new de;function a(l){let u=0,d=0,f=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let h=0,p=0,y=0,v=0,m=0,A=0,M=0,_=0,S=0,b=0,I=0;l.sort(Sg);for(let g=0,x=l.length;g<x;g++){let E=l[g],N=E.color,P=E.intensity,k=E.distance,Y=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=N.r*P,d+=N.g*P,f+=N.b*P;else if(E.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(E.sh.coefficients[L],P);I++}else if(E.isDirectionalLight){let L=t.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,R=e.get(E);R.shadowIntensity=G.intensity,R.shadowBias=G.bias,R.shadowNormalBias=G.normalBias,R.shadowRadius=G.radius,R.shadowMapSize=G.mapSize,n.directionalShadow[h]=R,n.directionalShadowMap[h]=Y,n.directionalShadowMatrix[h]=E.shadow.matrix,A++}n.directional[h]=L,h++}else if(E.isSpotLight){let L=t.get(E);L.position.setFromMatrixPosition(E.matrixWorld),L.color.copy(N).multiplyScalar(P),L.distance=k,L.coneCos=Math.cos(E.angle),L.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),L.decay=E.decay,n.spot[y]=L;let G=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,G.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[y]=G.matrix,E.castShadow){let R=e.get(E);R.shadowIntensity=G.intensity,R.shadowBias=G.bias,R.shadowNormalBias=G.normalBias,R.shadowRadius=G.radius,R.shadowMapSize=G.mapSize,n.spotShadow[y]=R,n.spotShadowMap[y]=Y,_++}y++}else if(E.isRectAreaLight){let L=t.get(E);L.color.copy(N).multiplyScalar(P),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),n.rectArea[v]=L,v++}else if(E.isPointLight){let L=t.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),L.distance=E.distance,L.decay=E.decay,E.castShadow){let G=E.shadow,R=e.get(E);R.shadowIntensity=G.intensity,R.shadowBias=G.bias,R.shadowNormalBias=G.normalBias,R.shadowRadius=G.radius,R.shadowMapSize=G.mapSize,R.shadowCameraNear=G.camera.near,R.shadowCameraFar=G.camera.far,n.pointShadow[p]=R,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=E.shadow.matrix,M++}n.point[p]=L,p++}else if(E.isHemisphereLight){let L=t.get(E);L.skyColor.copy(E.color).multiplyScalar(P),L.groundColor.copy(E.groundColor).multiplyScalar(P),n.hemi[m]=L,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ee.LTC_FLOAT_1,n.rectAreaLTC2=ee.LTC_FLOAT_2):(n.rectAreaLTC1=ee.LTC_HALF_1,n.rectAreaLTC2=ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let O=n.hash;(O.directionalLength!==h||O.pointLength!==p||O.spotLength!==y||O.rectAreaLength!==v||O.hemiLength!==m||O.numDirectionalShadows!==A||O.numPointShadows!==M||O.numSpotShadows!==_||O.numSpotMaps!==S||O.numLightProbes!==I)&&(n.directional.length=h,n.spot.length=y,n.rectArea.length=v,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=I,O.directionalLength=h,O.pointLength=p,O.spotLength=y,O.rectAreaLength=v,O.hemiLength=m,O.numDirectionalShadows=A,O.numPointShadows=M,O.numSpotShadows=_,O.numSpotMaps=S,O.numLightProbes=I,n.version=wg++)}function c(l,u){let d=0,f=0,h=0,p=0,y=0,v=u.matrixWorldInverse;for(let m=0,A=l.length;m<A;m++){let M=l[m];if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),d++}else if(M.isSpotLight){let _=n.spot[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),h++}else if(M.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),o.identity(),r.copy(M.matrixWorld),r.premultiply(v),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),f++}else if(M.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(v),y++}}}return{setup:a,setupView:c,state:n}}function Au(i){let t=new Eg(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Tg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Au(i),t.set(s,[a])):r>=o.length?(a=new Au(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ul=class extends Nr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nl=class extends Nr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ag=`void main() {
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
}`;function Cg(i,t,e){let n=new Ma,s=new zt,r=new zt,o=new Je,a=new Ul({depthPacking:Pd}),c=new Nl,l={},u=e.maxTextureSize,d={[Ps]:$n,[$n]:Ps,[Gn]:Gn},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new Ln;p.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(p,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let m=this.type;this.render=function(b,I,O){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;let g=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Cs),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==cs&&this.type===cs,k=m===cs&&this.type!==cs;for(let Y=0,L=b.length;Y<L;Y++){let G=b[Y],R=G.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let B=R.getFrameExtents();if(s.multiply(B),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,R.mapSize.y=r.y)),R.map===null||P===!0||k===!0){let X=this.type!==cs?{minFilter:gi,magFilter:gi}:{};R.map!==null&&R.map.dispose(),R.map=new Rn(s.x,s.y,X),R.map.texture.name=G.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let q=R.getViewportCount();for(let X=0;X<q;X++){let st=R.getViewport(X);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),N.viewport(o),R.updateMatrices(G,X),n=R.getFrustum(),_(I,O,R.camera,G,this.type)}R.isPointLightShadow!==!0&&this.type===cs&&A(R,O),R.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(g,x,E)};function A(b,I){let O=t.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(I,null,O,f,y,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(I,null,O,h,y,null)}function M(b,I,O,g){let x=null,E=O.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)x=E;else if(x=O.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let N=x.uuid,P=I.uuid,k=l[N];k===void 0&&(k={},l[N]=k);let Y=k[P];Y===void 0&&(Y=x.clone(),k[P]=Y,I.addEventListener("dispose",S)),x=Y}if(x.visible=I.visible,x.wireframe=I.wireframe,g===cs?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:d[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,O.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=i.properties.get(x);N.light=O}return x}function _(b,I,O,g,x){if(b.visible===!1)return;if(b.layers.test(I.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===cs)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld);let P=t.update(b),k=b.material;if(Array.isArray(k)){let Y=P.groups;for(let L=0,G=Y.length;L<G;L++){let R=Y[L],B=k[R.materialIndex];if(B&&B.visible){let q=M(b,B,g,x);b.onBeforeShadow(i,b,I,O,P,q,R),i.renderBufferDirect(O,null,P,q,b,R),b.onAfterShadow(i,b,I,O,P,q,R)}}}else if(k.visible){let Y=M(b,k,g,x);b.onBeforeShadow(i,b,I,O,P,Y,null),i.renderBufferDirect(O,null,P,Y,b,null),b.onAfterShadow(i,b,I,O,P,Y,null)}}let N=b.children;for(let P=0,k=N.length;P<k;P++)_(N[P],I,O,g,x)}function S(b){b.target.removeEventListener("dispose",S);for(let O in l){let g=l[O],x=b.target.uuid;x in g&&(g[x].dispose(),delete g[x])}}}var Pg={[zc]:Oc,[Bc]:Gc,[Hc]:Wc,[Pr]:Vc,[Oc]:zc,[Gc]:Bc,[Wc]:Hc,[Vc]:Pr};function Ig(i,t){function e(){let tt=!1,Ot=new Je,Mt=null,ut=new Je(0,0,0,0);return{setMask:function(Tt){Mt!==Tt&&!tt&&(i.colorMask(Tt,Tt,Tt,Tt),Mt=Tt)},setLocked:function(Tt){tt=Tt},setClear:function(Tt,Ct,Wt,he,_e){_e===!0&&(Tt*=he,Ct*=he,Wt*=he),Ot.set(Tt,Ct,Wt,he),ut.equals(Ot)===!1&&(i.clearColor(Tt,Ct,Wt,he),ut.copy(Ot))},reset:function(){tt=!1,Mt=null,ut.set(-1,0,0,0)}}}function n(){let tt=!1,Ot=!1,Mt=null,ut=null,Tt=null;return{setReversed:function(Ct){if(Ot!==Ct){let Wt=t.get("EXT_clip_control");Ot?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let he=Tt;Tt=null,this.setClear(he)}Ot=Ct},getReversed:function(){return Ot},setTest:function(Ct){Ct?V(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Ct){Mt!==Ct&&!tt&&(i.depthMask(Ct),Mt=Ct)},setFunc:function(Ct){if(Ot&&(Ct=Pg[Ct]),ut!==Ct){switch(Ct){case zc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Bc:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case Vc:i.depthFunc(i.GEQUAL);break;case Gc:i.depthFunc(i.GREATER);break;case Wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Ct}},setLocked:function(Ct){tt=Ct},setClear:function(Ct){Tt!==Ct&&(Ot&&(Ct=1-Ct),i.clearDepth(Ct),Tt=Ct)},reset:function(){tt=!1,Mt=null,ut=null,Tt=null,Ot=!1}}}function s(){let tt=!1,Ot=null,Mt=null,ut=null,Tt=null,Ct=null,Wt=null,he=null,_e=null;return{setTest:function(ae){tt||(ae?V(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(ae){Ot!==ae&&!tt&&(i.stencilMask(ae),Ot=ae)},setFunc:function(ae,De,ie){(Mt!==ae||ut!==De||Tt!==ie)&&(i.stencilFunc(ae,De,ie),Mt=ae,ut=De,Tt=ie)},setOp:function(ae,De,ie){(Ct!==ae||Wt!==De||he!==ie)&&(i.stencilOp(ae,De,ie),Ct=ae,Wt=De,he=ie)},setLocked:function(ae){tt=ae},setClear:function(ae){_e!==ae&&(i.clearStencil(ae),_e=ae)},reset:function(){tt=!1,Ot=null,Mt=null,ut=null,Tt=null,Ct=null,Wt=null,he=null,_e=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,h=[],p=null,y=!1,v=null,m=null,A=null,M=null,_=null,S=null,b=null,I=new ge(0,0,0),O=0,g=!1,x=null,E=null,N=null,P=null,k=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,G=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(R)[1]),L=G>=1):R.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),L=G>=2);let B=null,q={},X=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),ht=new Je().fromArray(X),U=new Je().fromArray(st);function w(tt,Ot,Mt,ut){let Tt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(tt,Ct),i.texParameteri(tt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(tt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Mt;Wt++)tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(Ot+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Ct}let z={};z[i.TEXTURE_2D]=w(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=w(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=w(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=w(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Pr),nt(!1),yt(Ih),V(i.CULL_FACE),T(Cs);function V(tt){u[tt]!==!0&&(i.enable(tt),u[tt]=!0)}function Z(tt){u[tt]!==!1&&(i.disable(tt),u[tt]=!1)}function $(tt,Ot){return d[tt]!==Ot?(i.bindFramebuffer(tt,Ot),d[tt]=Ot,tt===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ot),tt===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Q(tt,Ot){let Mt=h,ut=!1;if(tt){Mt=f.get(Ot),Mt===void 0&&(Mt=[],f.set(Ot,Mt));let Tt=tt.textures;if(Mt.length!==Tt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Wt=Tt.length;Ct<Wt;Ct++)Mt[Ct]=i.COLOR_ATTACHMENT0+Ct;Mt.length=Tt.length,ut=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(Mt)}function mt(tt){return p!==tt?(i.useProgram(tt),p=tt,!0):!1}let H={[Ys]:i.FUNC_ADD,[id]:i.FUNC_SUBTRACT,[sd]:i.FUNC_REVERSE_SUBTRACT};H[rd]=i.MIN,H[od]=i.MAX;let W={[ad]:i.ZERO,[nh]:i.ONE,[cd]:i.SRC_COLOR,[kc]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[fd]:i.DST_COLOR,[hd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function T(tt,Ot,Mt,ut,Tt,Ct,Wt,he,_e,ae){if(tt===Cs){y===!0&&(Z(i.BLEND),y=!1);return}if(y===!1&&(V(i.BLEND),y=!0),tt!==eh){if(tt!==v||ae!==g){if((m!==Ys||_!==Ys)&&(i.blendEquation(i.FUNC_ADD),m=Ys,_=Ys),ae)switch(tt){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}else switch(tt){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}A=null,M=null,S=null,b=null,I.set(0,0,0),O=0,v=tt,g=ae}return}Tt=Tt||Ot,Ct=Ct||Mt,Wt=Wt||ut,(Ot!==m||Tt!==_)&&(i.blendEquationSeparate(H[Ot],H[Tt]),m=Ot,_=Tt),(Mt!==A||ut!==M||Ct!==S||Wt!==b)&&(i.blendFuncSeparate(W[Mt],W[ut],W[Ct],W[Wt]),A=Mt,M=ut,S=Ct,b=Wt),(he.equals(I)===!1||_e!==O)&&(i.blendColor(he.r,he.g,he.b,_e),I.copy(he),O=_e),v=tt,g=!1}function et(tt,Ot){tt.side===Gn?Z(i.CULL_FACE):V(i.CULL_FACE);let Mt=tt.side===$n;Ot&&(Mt=!Mt),nt(Mt),tt.blending===Tr&&tt.transparent===!1?T(Cs):T(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),r.setMask(tt.colorWrite);let ut=tt.stencilWrite;a.setTest(ut),ut&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),Bt(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(tt){x!==tt&&(tt?i.frontFace(i.CW):i.frontFace(i.CCW),x=tt)}function yt(tt){tt!==td?(V(i.CULL_FACE),tt!==E&&(tt===Ih?i.cullFace(i.BACK):tt===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),E=tt}function bt(tt){tt!==N&&(L&&i.lineWidth(tt),N=tt)}function Bt(tt,Ot,Mt){tt?(V(i.POLYGON_OFFSET_FILL),(P!==Ot||k!==Mt)&&(i.polygonOffset(Ot,Mt),P=Ot,k=Mt)):Z(i.POLYGON_OFFSET_FILL)}function Ut(tt){tt?V(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function F(tt){tt===void 0&&(tt=i.TEXTURE0+Y-1),B!==tt&&(i.activeTexture(tt),B=tt)}function C(tt,Ot,Mt){Mt===void 0&&(B===null?Mt=i.TEXTURE0+Y-1:Mt=B);let ut=q[Mt];ut===void 0&&(ut={type:void 0,texture:void 0},q[Mt]=ut),(ut.type!==tt||ut.texture!==Ot)&&(B!==Mt&&(i.activeTexture(Mt),B=Mt),i.bindTexture(tt,Ot||z[tt]),ut.type=tt,ut.texture=Ot)}function ct(){let tt=q[B];tt!==void 0&&tt.type!==void 0&&(i.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function wt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Rt(){try{i.texStorage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function it(){try{i.texImage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function pt(){try{i.texImage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Nt(tt){ht.equals(tt)===!1&&(i.scissor(tt.x,tt.y,tt.z,tt.w),ht.copy(tt))}function It(tt){U.equals(tt)===!1&&(i.viewport(tt.x,tt.y,tt.z,tt.w),U.copy(tt))}function $t(tt,Ot){let Mt=l.get(Ot);Mt===void 0&&(Mt=new WeakMap,l.set(Ot,Mt));let ut=Mt.get(tt);ut===void 0&&(ut=i.getUniformBlockIndex(Ot,tt.name),Mt.set(tt,ut))}function Dt(tt,Ot){let ut=l.get(Ot).get(tt);c.get(Ot)!==ut&&(i.uniformBlockBinding(Ot,ut,tt.__bindingPointIndex),c.set(Ot,ut))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,q={},d={},f=new WeakMap,h=[],p=null,y=!1,v=null,m=null,A=null,M=null,_=null,S=null,b=null,I=new ge(0,0,0),O=0,g=!1,x=null,E=null,N=null,P=null,k=null,ht.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:Z,bindFramebuffer:$,drawBuffers:Q,useProgram:mt,setBlending:T,setMaterial:et,setFlipSided:nt,setCullFace:yt,setLineWidth:bt,setPolygonOffset:Bt,setScissorTest:Ut,activeTexture:F,bindTexture:C,unbindTexture:ct,compressedTexImage2D:wt,compressedTexImage3D:J,texImage2D:it,texImage3D:pt,updateUBOMapping:$t,uniformBlockBinding:Dt,texStorage2D:Rt,texStorage3D:_t,texSubImage2D:rt,texSubImage3D:St,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Nt,viewport:It,reset:Qt}}function Ru(i,t,e,n){let s=Lg(n);switch(e){case Hu:return i*t;case Gu:return i*t;case Wu:return i*t*2;case yo:return i*t/s.components*s.byteLength;case oh:return i*t/s.components*s.byteLength;case qu:return i*t*2/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case Vu:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case ch:return i*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:case $c:return Math.max(i,16)*Math.max(t,8)/4;case Zc:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case jc:case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case la:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xu:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(i){switch(i){case Oi:case zu:return{byteLength:1,components:1};case ho:case Ou:case Gi:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case Ji:case ih:case Zi:return{byteLength:4,components:1};case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Dg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new zt,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,C){return h?new OffscreenCanvas(F,C):da("canvas")}function y(F,C,ct){let wt=1,J=Ut(F);if((J.width>ct||J.height>ct)&&(wt=ct/Math.max(J.width,J.height)),wt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let rt=Math.floor(wt*J.width),St=Math.floor(wt*J.height);d===void 0&&(d=p(rt,St));let xt=C?p(rt,St):d;return xt.width=rt,xt.height=St,xt.getContext("2d").drawImage(F,0,0,rt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+rt+"x"+St+")."),xt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),F;return F}function v(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,C,ct,wt,J=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let rt=C;if(C===i.RED&&(ct===i.FLOAT&&(rt=i.R32F),ct===i.HALF_FLOAT&&(rt=i.R16F),ct===i.UNSIGNED_BYTE&&(rt=i.R8)),C===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(rt=i.R8UI),ct===i.UNSIGNED_SHORT&&(rt=i.R16UI),ct===i.UNSIGNED_INT&&(rt=i.R32UI),ct===i.BYTE&&(rt=i.R8I),ct===i.SHORT&&(rt=i.R16I),ct===i.INT&&(rt=i.R32I)),C===i.RG&&(ct===i.FLOAT&&(rt=i.RG32F),ct===i.HALF_FLOAT&&(rt=i.RG16F),ct===i.UNSIGNED_BYTE&&(rt=i.RG8)),C===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(rt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(rt=i.RG16UI),ct===i.UNSIGNED_INT&&(rt=i.RG32UI),ct===i.BYTE&&(rt=i.RG8I),ct===i.SHORT&&(rt=i.RG16I),ct===i.INT&&(rt=i.RG32I)),C===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),ct===i.UNSIGNED_INT&&(rt=i.RGB32UI),ct===i.BYTE&&(rt=i.RGB8I),ct===i.SHORT&&(rt=i.RGB16I),ct===i.INT&&(rt=i.RGB32I)),C===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(rt=i.RGBA32UI),ct===i.BYTE&&(rt=i.RGBA8I),ct===i.SHORT&&(rt=i.RGBA16I),ct===i.INT&&(rt=i.RGBA32I)),C===i.RGB&&ct===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),C===i.RGBA){let St=J?Na:Ge.getTransfer(wt);ct===i.FLOAT&&(rt=i.RGBA32F),ct===i.HALF_FLOAT&&(rt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(rt=St===en?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(F,C){let ct;return F?C===null||C===Ji||C===Dr?ct=i.DEPTH24_STENCIL8:C===Zi?ct=i.DEPTH32F_STENCIL8:C===ho&&(ct=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ji||C===Dr?ct=i.DEPTH_COMPONENT24:C===Zi?ct=i.DEPTH_COMPONENT32F:C===ho&&(ct=i.DEPTH_COMPONENT16),ct}function S(F,C){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==gi&&F.minFilter!==An?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function b(F){let C=F.target;C.removeEventListener("dispose",b),O(C),C.isVideoTexture&&u.delete(C)}function I(F){let C=F.target;C.removeEventListener("dispose",I),x(C)}function O(F){let C=n.get(F);if(C.__webglInit===void 0)return;let ct=F.source,wt=f.get(ct);if(wt){let J=wt[C.__cacheKey];J.usedTimes--,J.usedTimes===0&&g(F),Object.keys(wt).length===0&&f.delete(ct)}n.remove(F)}function g(F){let C=n.get(F);i.deleteTexture(C.__webglTexture);let ct=F.source,wt=f.get(ct);delete wt[C.__cacheKey],o.memory.textures--}function x(F){let C=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(C.__webglFramebuffer[wt]))for(let J=0;J<C.__webglFramebuffer[wt].length;J++)i.deleteFramebuffer(C.__webglFramebuffer[wt][J]);else i.deleteFramebuffer(C.__webglFramebuffer[wt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[wt])}else{if(Array.isArray(C.__webglFramebuffer))for(let wt=0;wt<C.__webglFramebuffer.length;wt++)i.deleteFramebuffer(C.__webglFramebuffer[wt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let wt=0;wt<C.__webglColorRenderbuffer.length;wt++)C.__webglColorRenderbuffer[wt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[wt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ct=F.textures;for(let wt=0,J=ct.length;wt<J;wt++){let rt=n.get(ct[wt]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(ct[wt])}n.remove(F)}let E=0;function N(){E=0}function P(){let F=E;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),E+=1,F}function k(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function Y(F,C){let ct=n.get(F);if(F.isVideoTexture&&bt(F),F.isRenderTargetTexture===!1&&F.version>0&&ct.__version!==F.version){let wt=F.image;if(wt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(ct,F,C);return}}e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+C)}function L(F,C){let ct=n.get(F);if(F.version>0&&ct.__version!==F.version){U(ct,F,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+C)}function G(F,C){let ct=n.get(F);if(F.version>0&&ct.__version!==F.version){U(ct,F,C);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+C)}function R(F,C){let ct=n.get(F);if(F.version>0&&ct.__version!==F.version){w(ct,F,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+C)}let B={[Is]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[Yc]:i.MIRRORED_REPEAT},q={[gi]:i.NEAREST,[Rd]:i.NEAREST_MIPMAP_NEAREST,[Do]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},X={[Dd]:i.NEVER,[Od]:i.ALWAYS,[Ud]:i.LESS,[Fa]:i.LEQUAL,[Nd]:i.EQUAL,[zd]:i.GEQUAL,[Fd]:i.GREATER,[kd]:i.NOTEQUAL};function st(F,C){if(C.type===Zi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===An||C.magFilter===sc||C.magFilter===Do||C.magFilter===pi||C.minFilter===An||C.minFilter===sc||C.minFilter===Do||C.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,B[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,B[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,B[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,q[C.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,q[C.minFilter]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,X[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gi||C.minFilter!==Do&&C.minFilter!==pi||C.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ht(F,C){let ct=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",b));let wt=C.source,J=f.get(wt);J===void 0&&(J={},f.set(wt,J));let rt=k(C);if(rt!==F.__cacheKey){J[rt]===void 0&&(J[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),J[rt].usedTimes++;let St=J[F.__cacheKey];St!==void 0&&(J[F.__cacheKey].usedTimes--,St.usedTimes===0&&g(C)),F.__cacheKey=rt,F.__webglTexture=J[rt].texture}return ct}function U(F,C,ct){let wt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(wt=i.TEXTURE_3D);let J=ht(F,C),rt=C.source;e.bindTexture(wt,F.__webglTexture,i.TEXTURE0+ct);let St=n.get(rt);if(rt.version!==St.__version||J===!0){e.activeTexture(i.TEXTURE0+ct);let xt=Ge.getPrimaries(Ge.workingColorSpace),Et=C.colorSpace===Yi?null:Ge.getPrimaries(C.colorSpace),Rt=C.colorSpace===Yi||xt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let _t=y(C.image,!1,s.maxTextureSize);_t=Bt(C,_t);let it=r.convert(C.format,C.colorSpace),pt=r.convert(C.type),Nt=M(C.internalFormat,it,pt,C.colorSpace,C.isVideoTexture);st(wt,C);let It,$t=C.mipmaps,Dt=C.isVideoTexture!==!0,Qt=St.__version===void 0||J===!0,tt=rt.dataReady,Ot=S(C,_t);if(C.isDepthTexture)Nt=_(C.format===Ur,C.type),Qt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,Nt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Nt,_t.width,_t.height,0,it,pt,null));else if(C.isDataTexture)if($t.length>0){Dt&&Qt&&e.texStorage2D(i.TEXTURE_2D,Ot,Nt,$t[0].width,$t[0].height);for(let Mt=0,ut=$t.length;Mt<ut;Mt++)It=$t[Mt],Dt?tt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,It.width,It.height,it,pt,It.data):e.texImage2D(i.TEXTURE_2D,Mt,Nt,It.width,It.height,0,it,pt,It.data);C.generateMipmaps=!1}else Dt?(Qt&&e.texStorage2D(i.TEXTURE_2D,Ot,Nt,_t.width,_t.height),tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,it,pt,_t.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,_t.width,_t.height,0,it,pt,_t.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Dt&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Nt,$t[0].width,$t[0].height,_t.depth);for(let Mt=0,ut=$t.length;Mt<ut;Mt++)if(It=$t[Mt],C.format!==mi)if(it!==null)if(Dt){if(tt)if(C.layerUpdates.size>0){let Tt=Ru(It.width,It.height,C.format,C.type);for(let Ct of C.layerUpdates){let Wt=It.data.subarray(Ct*Tt/It.data.BYTES_PER_ELEMENT,(Ct+1)*Tt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Ct,It.width,It.height,1,it,Wt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,It.width,It.height,_t.depth,it,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,Nt,It.width,It.height,_t.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,It.width,It.height,_t.depth,it,pt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,Nt,It.width,It.height,_t.depth,0,it,pt,It.data)}else{Dt&&Qt&&e.texStorage2D(i.TEXTURE_2D,Ot,Nt,$t[0].width,$t[0].height);for(let Mt=0,ut=$t.length;Mt<ut;Mt++)It=$t[Mt],C.format!==mi?it!==null?Dt?tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,It.width,It.height,it,It.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,Nt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?tt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,It.width,It.height,it,pt,It.data):e.texImage2D(i.TEXTURE_2D,Mt,Nt,It.width,It.height,0,it,pt,It.data)}else if(C.isDataArrayTexture)if(Dt){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Nt,_t.width,_t.height,_t.depth),tt)if(C.layerUpdates.size>0){let Mt=Ru(_t.width,_t.height,C.format,C.type);for(let ut of C.layerUpdates){let Tt=_t.data.subarray(ut*Mt/_t.data.BYTES_PER_ELEMENT,(ut+1)*Mt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,_t.width,_t.height,1,it,pt,Tt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,it,pt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,_t.width,_t.height,_t.depth,0,it,pt,_t.data);else if(C.isData3DTexture)Dt?(Qt&&e.texStorage3D(i.TEXTURE_3D,Ot,Nt,_t.width,_t.height,_t.depth),tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,it,pt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,_t.width,_t.height,_t.depth,0,it,pt,_t.data);else if(C.isFramebufferTexture){if(Qt)if(Dt)e.texStorage2D(i.TEXTURE_2D,Ot,Nt,_t.width,_t.height);else{let Mt=_t.width,ut=_t.height;for(let Tt=0;Tt<Ot;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Nt,Mt,ut,0,it,pt,null),Mt>>=1,ut>>=1}}else if($t.length>0){if(Dt&&Qt){let Mt=Ut($t[0]);e.texStorage2D(i.TEXTURE_2D,Ot,Nt,Mt.width,Mt.height)}for(let Mt=0,ut=$t.length;Mt<ut;Mt++)It=$t[Mt],Dt?tt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,it,pt,It):e.texImage2D(i.TEXTURE_2D,Mt,Nt,it,pt,It);C.generateMipmaps=!1}else if(Dt){if(Qt){let Mt=Ut(_t);e.texStorage2D(i.TEXTURE_2D,Ot,Nt,Mt.width,Mt.height)}tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it,pt,_t)}else e.texImage2D(i.TEXTURE_2D,0,Nt,it,pt,_t);v(C)&&m(wt),St.__version=rt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function w(F,C,ct){if(C.image.length!==6)return;let wt=ht(F,C),J=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ct);let rt=n.get(J);if(J.version!==rt.__version||wt===!0){e.activeTexture(i.TEXTURE0+ct);let St=Ge.getPrimaries(Ge.workingColorSpace),xt=C.colorSpace===Yi?null:Ge.getPrimaries(C.colorSpace),Et=C.colorSpace===Yi||St===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Rt=C.isCompressedTexture||C.image[0].isCompressedTexture,_t=C.image[0]&&C.image[0].isDataTexture,it=[];for(let ut=0;ut<6;ut++)!Rt&&!_t?it[ut]=y(C.image[ut],!0,s.maxCubemapSize):it[ut]=_t?C.image[ut].image:C.image[ut],it[ut]=Bt(C,it[ut]);let pt=it[0],Nt=r.convert(C.format,C.colorSpace),It=r.convert(C.type),$t=M(C.internalFormat,Nt,It,C.colorSpace),Dt=C.isVideoTexture!==!0,Qt=rt.__version===void 0||wt===!0,tt=J.dataReady,Ot=S(C,pt);st(i.TEXTURE_CUBE_MAP,C);let Mt;if(Rt){Dt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,$t,pt.width,pt.height);for(let ut=0;ut<6;ut++){Mt=it[ut].mipmaps;for(let Tt=0;Tt<Mt.length;Tt++){let Ct=Mt[Tt];C.format!==mi?Nt!==null?Dt?tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,Ct.width,Ct.height,Nt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,$t,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,Ct.width,Ct.height,Nt,It,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,$t,Ct.width,Ct.height,0,Nt,It,Ct.data)}}}else{if(Mt=C.mipmaps,Dt&&Qt){Mt.length>0&&Ot++;let ut=Ut(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,$t,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(_t){Dt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,it[ut].width,it[ut].height,Nt,It,it[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,$t,it[ut].width,it[ut].height,0,Nt,It,it[ut].data);for(let Tt=0;Tt<Mt.length;Tt++){let Wt=Mt[Tt].image[ut].image;Dt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,Wt.width,Wt.height,Nt,It,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,$t,Wt.width,Wt.height,0,Nt,It,Wt.data)}}else{Dt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Nt,It,it[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,$t,Nt,It,it[ut]);for(let Tt=0;Tt<Mt.length;Tt++){let Ct=Mt[Tt];Dt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,Nt,It,Ct.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,$t,Nt,It,Ct.image[ut])}}}v(C)&&m(i.TEXTURE_CUBE_MAP),rt.__version=J.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function z(F,C,ct,wt,J,rt){let St=r.convert(ct.format,ct.colorSpace),xt=r.convert(ct.type),Et=M(ct.internalFormat,St,xt,ct.colorSpace),Rt=n.get(C),_t=n.get(ct);if(_t.__renderTarget=C,!Rt.__hasExternalTextures){let it=Math.max(1,C.width>>rt),pt=Math.max(1,C.height>>rt);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,rt,Et,it,pt,C.depth,0,St,xt,null):e.texImage2D(J,rt,Et,it,pt,0,St,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),yt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,J,_t.__webglTexture,0,nt(C)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,J,_t.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(F,C,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){let wt=C.depthTexture,J=wt&&wt.isDepthTexture?wt.type:null,rt=_(C.stencilBuffer,J),St=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=nt(C);yt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,rt,C.width,C.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,rt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,rt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,F)}else{let wt=C.textures;for(let J=0;J<wt.length;J++){let rt=wt[J],St=r.convert(rt.format,rt.colorSpace),xt=r.convert(rt.type),Et=M(rt.internalFormat,St,xt,rt.colorSpace),Rt=nt(C);ct&&yt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Et,C.width,C.height):yt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,Et,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Et,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let wt=n.get(C.depthTexture);wt.__renderTarget=C,(!wt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),Y(C.depthTexture,0);let J=wt.__webglTexture,rt=nt(C);if(C.depthTexture.format===Ar)yt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(C.depthTexture.format===Ur)yt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function $(F){let C=n.get(F),ct=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let wt=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),wt){let J=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,wt.removeEventListener("dispose",J)};wt.addEventListener("dispose",J),C.__depthDisposeCallback=J}C.__boundDepthTexture=wt}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(ct)throw new Error("target.depthTexture not supported in Cube render targets");Z(C.__webglFramebuffer,F)}else if(ct){C.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[wt]),C.__webglDepthbuffer[wt]===void 0)C.__webglDepthbuffer[wt]=i.createRenderbuffer(),V(C.__webglDepthbuffer[wt],F,!1);else{let J=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=C.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),V(C.__webglDepthbuffer,F,!1);else{let wt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(F,C,ct){let wt=n.get(F);C!==void 0&&z(wt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&$(F)}function mt(F){let C=F.texture,ct=n.get(F),wt=n.get(C);F.addEventListener("dispose",I);let J=F.textures,rt=F.isWebGLCubeRenderTarget===!0,St=J.length>1;if(St||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=C.version,o.memory.textures++),rt){ct.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0){ct.__webglFramebuffer[xt]=[];for(let Et=0;Et<C.mipmaps.length;Et++)ct.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else ct.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ct.__webglFramebuffer=[];for(let xt=0;xt<C.mipmaps.length;xt++)ct.__webglFramebuffer[xt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(St)for(let xt=0,Et=J.length;xt<Et;xt++){let Rt=n.get(J[xt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&yt(F)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let xt=0;xt<J.length;xt++){let Et=J[xt];ct.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[xt]);let Rt=r.convert(Et.format,Et.colorSpace),_t=r.convert(Et.type),it=M(Et.internalFormat,Rt,_t,Et.colorSpace,F.isXRRenderTarget===!0),pt=nt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,it,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),V(ct.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),st(i.TEXTURE_CUBE_MAP,C);for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)z(ct.__webglFramebuffer[xt][Et],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else z(ct.__webglFramebuffer[xt],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);v(C)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let xt=0,Et=J.length;xt<Et;xt++){let Rt=J[xt],_t=n.get(Rt);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),st(i.TEXTURE_2D,Rt),z(ct.__webglFramebuffer,F,Rt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),v(Rt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(xt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,wt.__webglTexture),st(xt,C),C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)z(ct.__webglFramebuffer[Et],F,C,i.COLOR_ATTACHMENT0,xt,Et);else z(ct.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,xt,0);v(C)&&m(xt),e.unbindTexture()}F.depthBuffer&&$(F)}function H(F){let C=F.textures;for(let ct=0,wt=C.length;ct<wt;ct++){let J=C[ct];if(v(J)){let rt=A(F),St=n.get(J).__webglTexture;e.bindTexture(rt,St),m(rt),e.unbindTexture()}}}let W=[],T=[];function et(F){if(F.samples>0){if(yt(F)===!1){let C=F.textures,ct=F.width,wt=F.height,J=i.COLOR_BUFFER_BIT,rt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(F),xt=C.length>1;if(xt)for(let Et=0;Et<C.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Et=0;Et<C.length;Et++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Rt=n.get(C[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,ct,wt,0,0,ct,wt,J,i.NEAREST),c===!0&&(W.length=0,T.length=0,W.push(i.COLOR_ATTACHMENT0+Et),F.depthBuffer&&F.resolveDepthBuffer===!1&&(W.push(rt),T.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<C.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Rt=n.get(C[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function nt(F){return Math.min(s.maxSamples,F.samples)}function yt(F){let C=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function bt(F){let C=o.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function Bt(F,C){let ct=F.colorSpace,wt=F.format,J=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ct!==xi&&ct!==Yi&&(Ge.getTransfer(ct)===en?(wt!==mi||J!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ct)),C}function Ut(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=L,this.setTexture3D=G,this.setTextureCube=R,this.rebindTextures=Q,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=z,this.useMultisampledRTT=yt}function Ug(i,t){function e(n,s=Yi){let r,o=Ge.getTransfer(s);if(n===Oi)return i.UNSIGNED_BYTE;if(n===sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return i.BYTE;if(n===Ou)return i.SHORT;if(n===ho)return i.UNSIGNED_SHORT;if(n===ih)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Zi)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===mi)return i.RGBA;if(n===Gu)return i.LUMINANCE;if(n===Wu)return i.LUMINANCE_ALPHA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===yo)return i.RED;if(n===oh)return i.RED_INTEGER;if(n===qu)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===ch)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===ca)if(o===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Kc||n===Jc||n===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Qc||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Qc)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xu||n===vl||n===xl||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===la)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fl=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Mn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let v=e.getJointPose(y,n),m=this._getHandJoint(l,y);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;l.inputState.pinching&&f>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fg=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ai,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:Fg,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends Ls{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,p=null,y=new kl,v=e.getContextAttributes(),m=null,A=null,M=[],_=[],S=new zt,b=null,I=new Vn;I.viewport=new Je;let O=new Vn;O.viewport=new Je;let g=[I,O],x=new Fl,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let w=M[U];return w===void 0&&(w=new oo,M[U]=w),w.getTargetRaySpace()},this.getControllerGrip=function(U){let w=M[U];return w===void 0&&(w=new oo,M[U]=w),w.getGripSpace()},this.getHand=function(U){let w=M[U];return w===void 0&&(w=new oo,M[U]=w),w.getHandSpace()};function P(U){let w=_.indexOf(U.inputSource);if(w===-1)return;let z=M[w];z!==void 0&&(z.update(U.inputSource,U.frame,l||o),z.dispatchEvent({type:U.type,data:U.inputSource}))}function k(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let U=0;U<M.length;U++){let w=_[U];w!==null&&(_[U]=null,M[U].disconnect(w))}E=null,N=null,y.reset(),t.setRenderTarget(m),h=null,f=null,d=null,s=null,A=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let w={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,w),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),A=new Rn(h.framebufferWidth,h.framebufferHeight,{format:mi,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let w=null,z=null,V=null;v.depth&&(V=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,w=v.stencil?Ur:Ar,z=v.stencil?Dr:Ji);let Z={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Z),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new Rn(f.textureWidth,f.textureHeight,{format:mi,type:Oi,depthTexture:new $s(f.textureWidth,f.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,w),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(U){for(let w=0;w<U.removed.length;w++){let z=U.removed[w],V=_.indexOf(z);V>=0&&(_[V]=null,M[V].disconnect(z))}for(let w=0;w<U.added.length;w++){let z=U.added[w],V=_.indexOf(z);if(V===-1){for(let $=0;$<M.length;$++)if($>=_.length){_.push(z),V=$;break}else if(_[$]===null){_[$]=z,V=$;break}if(V===-1)break}let Z=M[V];Z&&Z.connect(z)}}let L=new j,G=new j;function R(U,w,z){L.setFromMatrixPosition(w.matrixWorld),G.setFromMatrixPosition(z.matrixWorld);let V=L.distanceTo(G),Z=w.projectionMatrix.elements,$=z.projectionMatrix.elements,Q=Z[14]/(Z[10]-1),mt=Z[14]/(Z[10]+1),H=(Z[9]+1)/Z[5],W=(Z[9]-1)/Z[5],T=(Z[8]-1)/Z[0],et=($[8]+1)/$[0],nt=Q*T,yt=Q*et,bt=V/(-T+et),Bt=bt*-T;if(w.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Bt),U.translateZ(bt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),Z[10]===-1)U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Ut=Q+bt,F=mt+bt,C=nt-Bt,ct=yt+(V-Bt),wt=H*mt/F*Ut,J=W*mt/F*Ut;U.projectionMatrix.makePerspective(C,ct,wt,J,Ut,F),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function B(U,w){w===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(w.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let w=U.near,z=U.far;y.texture!==null&&(y.depthNear>0&&(w=y.depthNear),y.depthFar>0&&(z=y.depthFar)),x.near=O.near=I.near=w,x.far=O.far=I.far=z,(E!==x.near||N!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,N=x.far),I.layers.mask=U.layers.mask|2,O.layers.mask=U.layers.mask|4,x.layers.mask=I.layers.mask|O.layers.mask;let V=U.parent,Z=x.cameras;B(x,V);for(let $=0;$<Z.length;$++)B(Z[$],V);Z.length===2?R(x,I,O):x.projectionMatrix.copy(I.projectionMatrix),q(U,x,V)};function q(U,w,z){z===null?U.matrix.copy(w.matrixWorld):(U.matrix.copy(z.matrixWorld),U.matrix.invert(),U.matrix.multiply(w.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ml*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(U){c=U,f!==null&&(f.fixedFoveation=U),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=U)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let X=null;function st(U,w){if(u=w.getViewerPose(l||o),p=w,u!==null){let z=u.views;h!==null&&(t.setRenderTargetFramebuffer(A,h.framebuffer),t.setRenderTarget(A));let V=!1;z.length!==x.cameras.length&&(x.cameras.length=0,V=!0);for(let $=0;$<z.length;$++){let Q=z[$],mt=null;if(h!==null)mt=h.getViewport(Q);else{let W=d.getViewSubImage(f,Q);mt=W.viewport,$===0&&(t.setRenderTargetTextures(A,W.colorTexture,f.ignoreDepthValues?void 0:W.depthStencilTexture),t.setRenderTarget(A))}let H=g[$];H===void 0&&(H=new Vn,H.layers.enable($),H.viewport=new Je,g[$]=H),H.matrix.fromArray(Q.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(Q.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(mt.x,mt.y,mt.width,mt.height),$===0&&(x.matrix.copy(H.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),V===!0&&x.cameras.push(H)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")){let $=d.getDepthInformation(z[0]);$&&$.isValid&&$.texture&&y.init(t,$,s.renderState)}}for(let z=0;z<M.length;z++){let V=_[z],Z=M[z];V!==null&&Z!==void 0&&Z.update(V,w,l||o)}X&&X(U,w),w.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:w}),p=null}let ht=new ju;ht.setAnimationLoop(st),this.setAnimationLoop=function(U){X=U},this.dispose=function(){}}},qs=new vi,zg=new de;function Og(i,t){function e(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,$u(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,A,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),d(v,m)):m.isMeshPhongMaterial?(r(v,m),u(v,m)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&h(v,m,_)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),y(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?c(v,m,A,M):m.isSpriteMaterial?l(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,e(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===$n&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,e(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===$n&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,e(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,e(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let A=t.get(m),M=A.envMap,_=A.envMapRotation;M&&(v.envMap.value=M,qs.copy(_),qs.x*=-1,qs.y*=-1,qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),v.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(qs)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,A,M){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*A,v.scale.value=M*.5,m.map&&(v.map.value=m.map,e(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function l(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function d(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function h(v,m,A){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=A.texture,v.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function y(v,m){let A=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(A.matrixWorld),v.nearDistance.value=A.shadow.camera.near,v.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,M){let _=M.program;n.uniformBlockBinding(A,_)}function l(A,M){let _=s[A.id];_===void 0&&(p(A),_=u(A),s[A.id]=_,A.addEventListener("dispose",v));let S=M.program;n.updateUBOMapping(A,S);let b=t.render.frame;r[A.id]!==b&&(f(A),r[A.id]=b)}function u(A){let M=d();A.__bindingPointIndex=M;let _=i.createBuffer(),S=A.__size,b=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let M=s[A.id],_=A.uniforms,S=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,I=_.length;b<I;b++){let O=Array.isArray(_[b])?_[b]:[_[b]];for(let g=0,x=O.length;g<x;g++){let E=O[g];if(h(E,b,g,S)===!0){let N=E.__offset,P=Array.isArray(E.value)?E.value:[E.value],k=0;for(let Y=0;Y<P.length;Y++){let L=P[Y],G=y(L);typeof L=="number"||typeof L=="boolean"?(E.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,N+k,E.__data)):L.isMatrix3?(E.__data[0]=L.elements[0],E.__data[1]=L.elements[1],E.__data[2]=L.elements[2],E.__data[3]=0,E.__data[4]=L.elements[3],E.__data[5]=L.elements[4],E.__data[6]=L.elements[5],E.__data[7]=0,E.__data[8]=L.elements[6],E.__data[9]=L.elements[7],E.__data[10]=L.elements[8],E.__data[11]=0):(L.toArray(E.__data,k),k+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,M,_,S){let b=A.value,I=M+"_"+_;if(S[I]===void 0)return typeof b=="number"||typeof b=="boolean"?S[I]=b:S[I]=b.clone(),!0;{let O=S[I];if(typeof b=="number"||typeof b=="boolean"){if(O!==b)return S[I]=b,!0}else if(O.equals(b)===!1)return O.copy(b),!0}return!1}function p(A){let M=A.uniforms,_=0,S=16;for(let I=0,O=M.length;I<O;I++){let g=Array.isArray(M[I])?M[I]:[M[I]];for(let x=0,E=g.length;x<E;x++){let N=g[x],P=Array.isArray(N.value)?N.value:[N.value];for(let k=0,Y=P.length;k<Y;k++){let L=P[k],G=y(L),R=_%S,B=R%G.boundary,q=R+B;_+=B,q!==0&&S-q<G.storage&&(_+=S-q),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=G.storage}}}let b=_%S;return b>0&&(_+=S-b),A.__size=_,A.__cache={},this}function y(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function v(A){let M=A.target;M.removeEventListener("dispose",v);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var wa=class{constructor(t={}){let{canvas:e=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let p=new Uint32Array(4),y=new Int32Array(4),v=null,m=null,A=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Ki,this.toneMappingExposure=1;let _=this,S=!1,b=0,I=0,O=null,g=-1,x=null,E=new Je,N=new Je,P=null,k=new ge(0),Y=0,L=e.width,G=e.height,R=1,B=null,q=null,X=new Je(0,0,L,G),st=new Je(0,0,L,G),ht=!1,U=new Ma,w=!1,z=!1,V=new de,Z=new de,$=new j,Q=new Je,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function W(){return O===null?R:1}let T=n;function et(D,at){return e.getContext(D,at)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),T===null){let at="webgl2";if(T=et(at,D),T===null)throw et(at)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let nt,yt,bt,Bt,Ut,F,C,ct,wt,J,rt,St,xt,Et,Rt,_t,it,pt,Nt,It,$t,Dt,Qt,tt;function Ot(){nt=new n1(T),nt.init(),Dt=new Ug(T,nt),yt=new Jm(T,nt,t,Dt),bt=new Ig(T,nt),yt.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),Bt=new r1(T),Ut=new xg,F=new Dg(T,nt,bt,Ut,yt,Dt,Bt),C=new jm(_),ct=new e1(_),wt=new f0(T),Qt=new Zm(T,wt),J=new i1(T,wt,Bt,Qt),rt=new a1(T,J,wt,Bt),Nt=new o1(T,yt,F),_t=new $m(Ut),St=new vg(_,C,ct,nt,yt,Qt,_t),xt=new Og(_,Ut),Et=new _g,Rt=new Tg(nt),pt=new Ym(_,C,ct,bt,rt,h,c),it=new Cg(_,rt,yt),tt=new Bg(T,Bt,yt,bt),It=new Km(T,nt,Bt),$t=new s1(T,nt,Bt),Bt.programs=St.programs,_.capabilities=yt,_.extensions=nt,_.properties=Ut,_.renderLists=Et,_.shadowMap=it,_.state=bt,_.info=Bt}Ot();let Mt=new zl(_,T);this.xr=Mt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let D=nt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=nt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(D){D!==void 0&&(R=D,this.setSize(L,G,!1))},this.getSize=function(D){return D.set(L,G)},this.setSize=function(D,at,gt=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,G=at,e.width=Math.floor(D*R),e.height=Math.floor(at*R),gt===!0&&(e.style.width=D+"px",e.style.height=at+"px"),this.setViewport(0,0,D,at)},this.getDrawingBufferSize=function(D){return D.set(L*R,G*R).floor()},this.setDrawingBufferSize=function(D,at,gt){L=D,G=at,R=gt,e.width=Math.floor(D*gt),e.height=Math.floor(at*gt),this.setViewport(0,0,D,at)},this.getCurrentViewport=function(D){return D.copy(E)},this.getViewport=function(D){return D.copy(X)},this.setViewport=function(D,at,gt,vt){D.isVector4?X.set(D.x,D.y,D.z,D.w):X.set(D,at,gt,vt),bt.viewport(E.copy(X).multiplyScalar(R).round())},this.getScissor=function(D){return D.copy(st)},this.setScissor=function(D,at,gt,vt){D.isVector4?st.set(D.x,D.y,D.z,D.w):st.set(D,at,gt,vt),bt.scissor(N.copy(st).multiplyScalar(R).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(D){bt.setScissorTest(ht=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){q=D},this.getClearColor=function(D){return D.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(D=!0,at=!0,gt=!0){let vt=0;if(D){let lt=!1;if(O!==null){let kt=O.texture.format;lt=kt===ch||kt===ah||kt===oh}if(lt){let kt=O.texture.type,jt=kt===Oi||kt===Ji||kt===ho||kt===Dr||kt===sh||kt===rh,Xt=pt.getClearColor(),ne=pt.getClearAlpha(),le=Xt.r,fe=Xt.g,se=Xt.b;jt?(p[0]=le,p[1]=fe,p[2]=se,p[3]=ne,T.clearBufferuiv(T.COLOR,0,p)):(y[0]=le,y[1]=fe,y[2]=se,y[3]=ne,T.clearBufferiv(T.COLOR,0,y))}else vt|=T.COLOR_BUFFER_BIT}at&&(vt|=T.DEPTH_BUFFER_BIT),gt&&(vt|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Et.dispose(),Rt.dispose(),Ut.dispose(),C.dispose(),ct.dispose(),rt.dispose(),Qt.dispose(),tt.dispose(),St.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Xe),Mt.removeEventListener("sessionend",Zn),on.stop()};function ut(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let D=Bt.autoReset,at=it.enabled,gt=it.autoUpdate,vt=it.needsUpdate,lt=it.type;Ot(),Bt.autoReset=D,it.enabled=at,it.autoUpdate=gt,it.needsUpdate=vt,it.type=lt}function Ct(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Wt(D){let at=D.target;at.removeEventListener("dispose",Wt),he(at)}function he(D){_e(D),Ut.remove(D)}function _e(D){let at=Ut.get(D).programs;at!==void 0&&(at.forEach(function(gt){St.releaseProgram(gt)}),D.isShaderMaterial&&St.releaseShaderCache(D))}this.renderBufferDirect=function(D,at,gt,vt,lt,kt){at===null&&(at=mt);let jt=lt.isMesh&&lt.matrixWorld.determinant()<0,Xt=Bn(D,at,gt,vt,lt);bt.setMaterial(vt,jt);let ne=gt.index,le=1;if(vt.wireframe===!0){if(ne=J.getWireframeAttribute(gt),ne===void 0)return;le=2}let fe=gt.drawRange,se=gt.attributes.position,Te=fe.start*le,K=(fe.start+fe.count)*le;kt!==null&&(Te=Math.max(Te,kt.start*le),K=Math.min(K,(kt.start+kt.count)*le)),ne!==null?(Te=Math.max(Te,0),K=Math.min(K,ne.count)):se!=null&&(Te=Math.max(Te,0),K=Math.min(K,se.count));let ft=K-Te;if(ft<0||ft===1/0)return;Qt.setup(lt,vt,Xt,gt,ne);let At,Pt=It;if(ne!==null&&(At=wt.get(ne),Pt=$t,Pt.setIndex(At)),lt.isMesh)vt.wireframe===!0?(bt.setLineWidth(vt.wireframeLinewidth*W()),Pt.setMode(T.LINES)):Pt.setMode(T.TRIANGLES);else if(lt.isLine){let Lt=vt.linewidth;Lt===void 0&&(Lt=1),bt.setLineWidth(Lt*W()),lt.isLineSegments?Pt.setMode(T.LINES):lt.isLineLoop?Pt.setMode(T.LINE_LOOP):Pt.setMode(T.LINE_STRIP)}else lt.isPoints?Pt.setMode(T.POINTS):lt.isSprite&&Pt.setMode(T.TRIANGLES);if(lt.isBatchedMesh)if(lt._multiDrawInstances!==null)Pt.renderMultiDrawInstances(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount,lt._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Lt=lt._multiDrawStarts,te=lt._multiDrawCounts,qt=lt._multiDrawCount,oe=ne?wt.get(ne).bytesPerElement:1,xe=Ut.get(vt).currentProgram.getUniforms();for(let me=0;me<qt;me++)xe.setValue(T,"_gl_DrawID",me),Pt.render(Lt[me]/oe,te[me])}else if(lt.isInstancedMesh)Pt.renderInstances(Te,ft,lt.count);else if(gt.isInstancedBufferGeometry){let Lt=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,te=Math.min(gt.instanceCount,Lt);Pt.renderInstances(Te,ft,te)}else Pt.render(Te,ft)};function ae(D,at,gt){D.transparent===!0&&D.side===Gn&&D.forceSinglePass===!1?(D.side=$n,D.needsUpdate=!0,Ve(D,at,gt),D.side=Ps,D.needsUpdate=!0,Ve(D,at,gt),D.side=Gn):Ve(D,at,gt)}this.compile=function(D,at,gt=null){gt===null&&(gt=D),m=Rt.get(gt),m.init(at),M.push(m),gt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(at.layers)&&(m.pushLight(lt),lt.castShadow&&m.pushShadow(lt))}),D!==gt&&D.traverseVisible(function(lt){lt.isLight&&lt.layers.test(at.layers)&&(m.pushLight(lt),lt.castShadow&&m.pushShadow(lt))}),m.setupLights();let vt=new Set;return D.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let kt=lt.material;if(kt)if(Array.isArray(kt))for(let jt=0;jt<kt.length;jt++){let Xt=kt[jt];ae(Xt,gt,lt),vt.add(Xt)}else ae(kt,gt,lt),vt.add(kt)}),M.pop(),m=null,vt},this.compileAsync=function(D,at,gt=null){let vt=this.compile(D,at,gt);return new Promise(lt=>{function kt(){if(vt.forEach(function(jt){Ut.get(jt).currentProgram.isReady()&&vt.delete(jt)}),vt.size===0){lt(D);return}setTimeout(kt,10)}nt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let De=null;function ie(D){De&&De(D)}function Xe(){on.stop()}function Zn(){on.start()}let on=new ju;on.setAnimationLoop(ie),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(D){De=D,Mt.setAnimationLoop(D),D===null?on.stop():on.start()},Mt.addEventListener("sessionstart",Xe),Mt.addEventListener("sessionend",Zn),this.render=function(D,at){if(at!==void 0&&at.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(at),at=Mt.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,at,O),m=Rt.get(D,M.length),m.init(at),M.push(m),Z.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),U.setFromProjectionMatrix(Z),z=this.localClippingEnabled,w=_t.init(this.clippingPlanes,z),v=Et.get(D,A.length),v.init(),A.push(v),Mt.enabled===!0&&Mt.isPresenting===!0){let kt=_.xr.getDepthSensingMesh();kt!==null&&ln(kt,at,-1/0,_.sortObjects)}ln(D,at,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(B,q),H=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,H&&pt.addToRenderList(v,D),this.info.render.frame++,w===!0&&_t.beginShadows();let gt=m.state.shadowsArray;it.render(gt,D,at),w===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let vt=v.opaque,lt=v.transmissive;if(m.setupLights(),at.isArrayCamera){let kt=at.cameras;if(lt.length>0)for(let jt=0,Xt=kt.length;jt<Xt;jt++){let ne=kt[jt];Oe(vt,lt,D,ne)}H&&pt.render(D);for(let jt=0,Xt=kt.length;jt<Xt;jt++){let ne=kt[jt];gn(v,D,ne,ne.viewport)}}else lt.length>0&&Oe(vt,lt,D,at),H&&pt.render(D),gn(v,D,at);O!==null&&(F.updateMultisampleRenderTarget(O),F.updateRenderTargetMipmap(O)),D.isScene===!0&&D.onAfterRender(_,D,at),Qt.resetDefaultState(),g=-1,x=null,M.pop(),M.length>0?(m=M[M.length-1],w===!0&&_t.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?v=A[A.length-1]:v=null};function ln(D,at,gt,vt){if(D.visible===!1)return;if(D.layers.test(at.layers)){if(D.isGroup)gt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(at);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||U.intersectsSprite(D)){vt&&Q.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Z);let jt=rt.update(D),Xt=D.material;Xt.visible&&v.push(D,jt,Xt,gt,Q.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||U.intersectsObject(D))){let jt=rt.update(D),Xt=D.material;if(vt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Q.copy(D.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),Q.copy(jt.boundingSphere.center)),Q.applyMatrix4(D.matrixWorld).applyMatrix4(Z)),Array.isArray(Xt)){let ne=jt.groups;for(let le=0,fe=ne.length;le<fe;le++){let se=ne[le],Te=Xt[se.materialIndex];Te&&Te.visible&&v.push(D,jt,Te,gt,Q.z,se)}}else Xt.visible&&v.push(D,jt,Xt,gt,Q.z,null)}}let kt=D.children;for(let jt=0,Xt=kt.length;jt<Xt;jt++)ln(kt[jt],at,gt,vt)}function gn(D,at,gt,vt){let lt=D.opaque,kt=D.transmissive,jt=D.transparent;m.setupLightsView(gt),w===!0&&_t.setGlobalState(_.clippingPlanes,gt),vt&&bt.viewport(E.copy(vt)),lt.length>0&&sn(lt,at,gt),kt.length>0&&sn(kt,at,gt),jt.length>0&&sn(jt,at,gt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Oe(D,at,gt,vt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[vt.id]===void 0&&(m.state.transmissionRenderTarget[vt.id]=new Rn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Gi:Oi,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let kt=m.state.transmissionRenderTarget[vt.id],jt=vt.viewport||E;kt.setSize(jt.z,jt.w);let Xt=_.getRenderTarget();_.setRenderTarget(kt),_.getClearColor(k),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),H&&pt.render(gt);let ne=_.toneMapping;_.toneMapping=Ki;let le=vt.viewport;if(vt.viewport!==void 0&&(vt.viewport=void 0),m.setupLightsView(vt),w===!0&&_t.setGlobalState(_.clippingPlanes,vt),sn(D,gt,vt),F.updateMultisampleRenderTarget(kt),F.updateRenderTargetMipmap(kt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let se=0,Te=at.length;se<Te;se++){let K=at[se],ft=K.object,At=K.geometry,Pt=K.material,Lt=K.group;if(Pt.side===Gn&&ft.layers.test(vt.layers)){let te=Pt.side;Pt.side=$n,Pt.needsUpdate=!0,hn(ft,gt,vt,At,Pt,Lt),Pt.side=te,Pt.needsUpdate=!0,fe=!0}}fe===!0&&(F.updateMultisampleRenderTarget(kt),F.updateRenderTargetMipmap(kt))}_.setRenderTarget(Xt),_.setClearColor(k,Y),le!==void 0&&(vt.viewport=le),_.toneMapping=ne}function sn(D,at,gt){let vt=at.isScene===!0?at.overrideMaterial:null;for(let lt=0,kt=D.length;lt<kt;lt++){let jt=D[lt],Xt=jt.object,ne=jt.geometry,le=vt===null?jt.material:vt,fe=jt.group;Xt.layers.test(gt.layers)&&hn(Xt,at,gt,ne,le,fe)}}function hn(D,at,gt,vt,lt,kt){D.onBeforeRender(_,at,gt,vt,lt,kt),D.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),lt.onBeforeRender(_,at,gt,vt,D,kt),lt.transparent===!0&&lt.side===Gn&&lt.forceSinglePass===!1?(lt.side=$n,lt.needsUpdate=!0,_.renderBufferDirect(gt,at,vt,lt,D,kt),lt.side=Ps,lt.needsUpdate=!0,_.renderBufferDirect(gt,at,vt,lt,D,kt),lt.side=Gn):_.renderBufferDirect(gt,at,vt,lt,D,kt),D.onAfterRender(_,at,gt,vt,lt,kt)}function Ve(D,at,gt){at.isScene!==!0&&(at=mt);let vt=Ut.get(D),lt=m.state.lights,kt=m.state.shadowsArray,jt=lt.state.version,Xt=St.getParameters(D,lt.state,kt,at,gt),ne=St.getProgramCacheKey(Xt),le=vt.programs;vt.environment=D.isMeshStandardMaterial?at.environment:null,vt.fog=at.fog,vt.envMap=(D.isMeshStandardMaterial?ct:C).get(D.envMap||vt.environment),vt.envMapRotation=vt.environment!==null&&D.envMap===null?at.environmentRotation:D.envMapRotation,le===void 0&&(D.addEventListener("dispose",Wt),le=new Map,vt.programs=le);let fe=le.get(ne);if(fe!==void 0){if(vt.currentProgram===fe&&vt.lightsStateVersion===jt)return _n(D,Xt),fe}else Xt.uniforms=St.getUniforms(D),D.onBeforeCompile(Xt,_),fe=St.acquireProgram(Xt,ne),le.set(ne,fe),vt.uniforms=Xt.uniforms;let se=vt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(se.clippingPlanes=_t.uniform),_n(D,Xt),vt.needsLights=tn(D),vt.lightsStateVersion=jt,vt.needsLights&&(se.ambientLightColor.value=lt.state.ambient,se.lightProbe.value=lt.state.probe,se.directionalLights.value=lt.state.directional,se.directionalLightShadows.value=lt.state.directionalShadow,se.spotLights.value=lt.state.spot,se.spotLightShadows.value=lt.state.spotShadow,se.rectAreaLights.value=lt.state.rectArea,se.ltc_1.value=lt.state.rectAreaLTC1,se.ltc_2.value=lt.state.rectAreaLTC2,se.pointLights.value=lt.state.point,se.pointLightShadows.value=lt.state.pointShadow,se.hemisphereLights.value=lt.state.hemi,se.directionalShadowMap.value=lt.state.directionalShadowMap,se.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,se.spotShadowMap.value=lt.state.spotShadowMap,se.spotLightMatrix.value=lt.state.spotLightMatrix,se.spotLightMap.value=lt.state.spotLightMap,se.pointShadowMap.value=lt.state.pointShadowMap,se.pointShadowMatrix.value=lt.state.pointShadowMatrix),vt.currentProgram=fe,vt.uniformsList=null,fe}function xn(D){if(D.uniformsList===null){let at=D.currentProgram.getUniforms();D.uniformsList=Cr.seqWithValue(at.seq,D.uniforms)}return D.uniformsList}function _n(D,at){let gt=Ut.get(D);gt.outputColorSpace=at.outputColorSpace,gt.batching=at.batching,gt.batchingColor=at.batchingColor,gt.instancing=at.instancing,gt.instancingColor=at.instancingColor,gt.instancingMorph=at.instancingMorph,gt.skinning=at.skinning,gt.morphTargets=at.morphTargets,gt.morphNormals=at.morphNormals,gt.morphColors=at.morphColors,gt.morphTargetsCount=at.morphTargetsCount,gt.numClippingPlanes=at.numClippingPlanes,gt.numIntersection=at.numClipIntersection,gt.vertexAlphas=at.vertexAlphas,gt.vertexTangents=at.vertexTangents,gt.toneMapping=at.toneMapping}function Bn(D,at,gt,vt,lt){at.isScene!==!0&&(at=mt),F.resetTextureUnits();let kt=at.fog,jt=vt.isMeshStandardMaterial?at.environment:null,Xt=O===null?_.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xi,ne=(vt.isMeshStandardMaterial?ct:C).get(vt.envMap||jt),le=vt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,fe=!!gt.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),se=!!gt.morphAttributes.position,Te=!!gt.morphAttributes.normal,K=!!gt.morphAttributes.color,ft=Ki;vt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ft=_.toneMapping);let At=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Pt=At!==void 0?At.length:0,Lt=Ut.get(vt),te=m.state.lights;if(w===!0&&(z===!0||D!==x)){let Ce=D===x&&vt.id===g;_t.setState(vt,D,Ce)}let qt=!1;vt.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==te.state.version||Lt.outputColorSpace!==Xt||lt.isBatchedMesh&&Lt.batching===!1||!lt.isBatchedMesh&&Lt.batching===!0||lt.isBatchedMesh&&Lt.batchingColor===!0&&lt.colorTexture===null||lt.isBatchedMesh&&Lt.batchingColor===!1&&lt.colorTexture!==null||lt.isInstancedMesh&&Lt.instancing===!1||!lt.isInstancedMesh&&Lt.instancing===!0||lt.isSkinnedMesh&&Lt.skinning===!1||!lt.isSkinnedMesh&&Lt.skinning===!0||lt.isInstancedMesh&&Lt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Lt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Lt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Lt.instancingMorph===!1&&lt.morphTexture!==null||Lt.envMap!==ne||vt.fog===!0&&Lt.fog!==kt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==_t.numPlanes||Lt.numIntersection!==_t.numIntersection)||Lt.vertexAlphas!==le||Lt.vertexTangents!==fe||Lt.morphTargets!==se||Lt.morphNormals!==Te||Lt.morphColors!==K||Lt.toneMapping!==ft||Lt.morphTargetsCount!==Pt)&&(qt=!0):(qt=!0,Lt.__version=vt.version);let oe=Lt.currentProgram;qt===!0&&(oe=Ve(vt,at,lt));let xe=!1,me=!1,Ue=!1,re=oe.getUniforms(),ce=Lt.uniforms;if(bt.useProgram(oe.program)&&(xe=!0,me=!0,Ue=!0),vt.id!==g&&(g=vt.id,me=!0),xe||x!==D){bt.buffers.depth.getReversed()?(V.copy(D.projectionMatrix),Gd(V),Wd(V),re.setValue(T,"projectionMatrix",V)):re.setValue(T,"projectionMatrix",D.projectionMatrix),re.setValue(T,"viewMatrix",D.matrixWorldInverse);let Ht=re.map.cameraPosition;Ht!==void 0&&Ht.setValue(T,$.setFromMatrixPosition(D.matrixWorld)),yt.logarithmicDepthBuffer&&re.setValue(T,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&re.setValue(T,"isOrthographic",D.isOrthographicCamera===!0),x!==D&&(x=D,me=!0,Ue=!0)}if(lt.isSkinnedMesh){re.setOptional(T,lt,"bindMatrix"),re.setOptional(T,lt,"bindMatrixInverse");let Ce=lt.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),re.setValue(T,"boneTexture",Ce.boneTexture,F))}lt.isBatchedMesh&&(re.setOptional(T,lt,"batchingTexture"),re.setValue(T,"batchingTexture",lt._matricesTexture,F),re.setOptional(T,lt,"batchingIdTexture"),re.setValue(T,"batchingIdTexture",lt._indirectTexture,F),re.setOptional(T,lt,"batchingColorTexture"),lt._colorsTexture!==null&&re.setValue(T,"batchingColorTexture",lt._colorsTexture,F));let ve=gt.morphAttributes;if((ve.position!==void 0||ve.normal!==void 0||ve.color!==void 0)&&Nt.update(lt,gt,oe),(me||Lt.receiveShadow!==lt.receiveShadow)&&(Lt.receiveShadow=lt.receiveShadow,re.setValue(T,"receiveShadow",lt.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(ce.envMap.value=ne,ce.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&at.environment!==null&&(ce.envMapIntensity.value=at.environmentIntensity),me&&(re.setValue(T,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&ue(ce,Ue),kt&&vt.fog===!0&&xt.refreshFogUniforms(ce,kt),xt.refreshMaterialUniforms(ce,vt,R,G,m.state.transmissionRenderTarget[D.id]),Cr.upload(T,xn(Lt),ce,F)),vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(Cr.upload(T,xn(Lt),ce,F),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&re.setValue(T,"center",lt.center),re.setValue(T,"modelViewMatrix",lt.modelViewMatrix),re.setValue(T,"normalMatrix",lt.normalMatrix),re.setValue(T,"modelMatrix",lt.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){let Ce=vt.uniformsGroups;for(let Ht=0,Vt=Ce.length;Ht<Vt;Ht++){let Yt=Ce[Ht];tt.update(Yt,oe),tt.bind(Yt,oe)}}return oe}function ue(D,at){D.ambientLightColor.needsUpdate=at,D.lightProbe.needsUpdate=at,D.directionalLights.needsUpdate=at,D.directionalLightShadows.needsUpdate=at,D.pointLights.needsUpdate=at,D.pointLightShadows.needsUpdate=at,D.spotLights.needsUpdate=at,D.spotLightShadows.needsUpdate=at,D.rectAreaLights.needsUpdate=at,D.hemisphereLights.needsUpdate=at}function tn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(D,at,gt){Ut.get(D.texture).__webglTexture=at,Ut.get(D.depthTexture).__webglTexture=gt;let vt=Ut.get(D);vt.__hasExternalTextures=!0,vt.__autoAllocateDepthBuffer=gt===void 0,vt.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),vt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,at){let gt=Ut.get(D);gt.__webglFramebuffer=at,gt.__useDefaultFramebuffer=at===void 0},this.setRenderTarget=function(D,at=0,gt=0){O=D,b=at,I=gt;let vt=!0,lt=null,kt=!1,jt=!1;if(D){let ne=Ut.get(D);if(ne.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(T.FRAMEBUFFER,null),vt=!1;else if(ne.__webglFramebuffer===void 0)F.setupRenderTarget(D);else if(ne.__hasExternalTextures)F.rebindTextures(D,Ut.get(D.texture).__webglTexture,Ut.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let se=D.depthTexture;if(ne.__boundDepthTexture!==se){if(se!==null&&Ut.has(se)&&(D.width!==se.image.width||D.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(D)}}let le=D.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(jt=!0);let fe=Ut.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(fe[at])?lt=fe[at][gt]:lt=fe[at],kt=!0):D.samples>0&&F.useMultisampledRTT(D)===!1?lt=Ut.get(D).__webglMultisampledFramebuffer:Array.isArray(fe)?lt=fe[gt]:lt=fe,E.copy(D.viewport),N.copy(D.scissor),P=D.scissorTest}else E.copy(X).multiplyScalar(R).floor(),N.copy(st).multiplyScalar(R).floor(),P=ht;if(bt.bindFramebuffer(T.FRAMEBUFFER,lt)&&vt&&bt.drawBuffers(D,lt),bt.viewport(E),bt.scissor(N),bt.setScissorTest(P),kt){let ne=Ut.get(D.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+at,ne.__webglTexture,gt)}else if(jt){let ne=Ut.get(D.texture),le=at||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,ne.__webglTexture,gt||0,le)}g=-1},this.readRenderTargetPixels=function(D,at,gt,vt,lt,kt,jt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Ut.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Xt){bt.bindFramebuffer(T.FRAMEBUFFER,Xt);try{let ne=D.texture,le=ne.format,fe=ne.type;if(!yt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=D.width-vt&&gt>=0&&gt<=D.height-lt&&T.readPixels(at,gt,vt,lt,Dt.convert(le),Dt.convert(fe),kt)}finally{let ne=O!==null?Ut.get(O).__webglFramebuffer:null;bt.bindFramebuffer(T.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(D,at,gt,vt,lt,kt,jt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Ut.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Xt){let ne=D.texture,le=ne.format,fe=ne.type;if(!yt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(at>=0&&at<=D.width-vt&&gt>=0&&gt<=D.height-lt){bt.bindFramebuffer(T.FRAMEBUFFER,Xt);let se=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,se),T.bufferData(T.PIXEL_PACK_BUFFER,kt.byteLength,T.STREAM_READ),T.readPixels(at,gt,vt,lt,Dt.convert(le),Dt.convert(fe),0);let Te=O!==null?Ut.get(O).__webglFramebuffer:null;bt.bindFramebuffer(T.FRAMEBUFFER,Te);let K=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Vd(T,K,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,se),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,kt),T.deleteBuffer(se),T.deleteSync(K),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,at=null,gt=0){D.isTexture!==!0&&(so("WebGLRenderer: copyFramebufferToTexture function signature has changed."),at=arguments[0]||null,D=arguments[1]);let vt=Math.pow(2,-gt),lt=Math.floor(D.image.width*vt),kt=Math.floor(D.image.height*vt),jt=at!==null?at.x:0,Xt=at!==null?at.y:0;F.setTexture2D(D,0),T.copyTexSubImage2D(T.TEXTURE_2D,gt,0,0,jt,Xt,lt,kt),bt.unbindTexture()},this.copyTextureToTexture=function(D,at,gt=null,vt=null,lt=0){D.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture function signature has changed."),vt=arguments[0]||null,D=arguments[1],at=arguments[2],lt=arguments[3]||0,gt=null);let kt,jt,Xt,ne,le,fe,se,Te,K,ft=D.isCompressedTexture?D.mipmaps[lt]:D.image;gt!==null?(kt=gt.max.x-gt.min.x,jt=gt.max.y-gt.min.y,Xt=gt.isBox3?gt.max.z-gt.min.z:1,ne=gt.min.x,le=gt.min.y,fe=gt.isBox3?gt.min.z:0):(kt=ft.width,jt=ft.height,Xt=ft.depth||1,ne=0,le=0,fe=0),vt!==null?(se=vt.x,Te=vt.y,K=vt.z):(se=0,Te=0,K=0);let At=Dt.convert(at.format),Pt=Dt.convert(at.type),Lt;at.isData3DTexture?(F.setTexture3D(at,0),Lt=T.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(F.setTexture2DArray(at,0),Lt=T.TEXTURE_2D_ARRAY):(F.setTexture2D(at,0),Lt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,at.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,at.unpackAlignment);let te=T.getParameter(T.UNPACK_ROW_LENGTH),qt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),oe=T.getParameter(T.UNPACK_SKIP_PIXELS),xe=T.getParameter(T.UNPACK_SKIP_ROWS),me=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ft.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ft.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ne),T.pixelStorei(T.UNPACK_SKIP_ROWS,le),T.pixelStorei(T.UNPACK_SKIP_IMAGES,fe);let Ue=D.isDataArrayTexture||D.isData3DTexture,re=at.isDataArrayTexture||at.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let ce=Ut.get(D),ve=Ut.get(at),Ce=Ut.get(ce.__renderTarget),Ht=Ut.get(ve.__renderTarget);bt.bindFramebuffer(T.READ_FRAMEBUFFER,Ce.__webglFramebuffer),bt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Vt=0;Vt<Xt;Vt++)Ue&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ut.get(D).__webglTexture,lt,fe+Vt),D.isDepthTexture?(re&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ut.get(at).__webglTexture,lt,K+Vt),T.blitFramebuffer(ne,le,kt,jt,se,Te,kt,jt,T.DEPTH_BUFFER_BIT,T.NEAREST)):re?T.copyTexSubImage3D(Lt,lt,se,Te,K+Vt,ne,le,kt,jt):T.copyTexSubImage2D(Lt,lt,se,Te,K+Vt,ne,le,kt,jt);bt.bindFramebuffer(T.READ_FRAMEBUFFER,null),bt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else re?D.isDataTexture||D.isData3DTexture?T.texSubImage3D(Lt,lt,se,Te,K,kt,jt,Xt,At,Pt,ft.data):at.isCompressedArrayTexture?T.compressedTexSubImage3D(Lt,lt,se,Te,K,kt,jt,Xt,At,ft.data):T.texSubImage3D(Lt,lt,se,Te,K,kt,jt,Xt,At,Pt,ft):D.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,lt,se,Te,kt,jt,At,Pt,ft.data):D.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,lt,se,Te,ft.width,ft.height,At,ft.data):T.texSubImage2D(T.TEXTURE_2D,lt,se,Te,kt,jt,At,Pt,ft);T.pixelStorei(T.UNPACK_ROW_LENGTH,te),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,qt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,oe),T.pixelStorei(T.UNPACK_SKIP_ROWS,xe),T.pixelStorei(T.UNPACK_SKIP_IMAGES,me),lt===0&&at.generateMipmaps&&T.generateMipmap(Lt),bt.unbindTexture()},this.copyTextureToTexture3D=function(D,at,gt=null,vt=null,lt=0){return D.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture3D function signature has changed."),gt=arguments[0]||null,vt=arguments[1]||null,D=arguments[2],at=arguments[3],lt=arguments[4]||0),so('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,at,gt,vt,lt)},this.initRenderTarget=function(D){Ut.get(D).__webglFramebuffer===void 0&&F.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?F.setTextureCube(D,0):D.isData3DTexture?F.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?F.setTexture2DArray(D,0):F.setTexture2D(D,0),bt.unbindTexture()},this.resetState=function(){b=0,I=0,O=null,bt.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var ji=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var js=class extends ai{constructor(t=null,e=1,n=1,s,r,o,a,c,l=gi,u=gi,d,f){super(null,o,a,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class extends Wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new de,Cu=new de,ta=[],Pu=new ds,Hg=new de,no=new $e,io=new Js,ps=class extends $e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),Pu.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Js),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),io.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),Cu.multiplyMatrices(n,wr),no.matrixWorld=Cu,no.raycast(t,ta);for(let o=0,a=ta.length;o<a;o++){let c=ta[o];c.instanceId=r,c.object=this,e.push(c)}ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,yo,Zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qs=class extends ai{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,h=(o-u)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new zt:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new j,s=[],r=[],o=[],a=new j,c=new de;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new j)}r[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Hn(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Hn(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fo=class extends Ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends fo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,h*=u,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ea=new j,Uc=new hh,Nc=new hh,Fc=new hh,po=class extends Ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new j){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),l=ea);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),p<1e-4&&(p=y),v<1e-4&&(v=y),Uc.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,p,y,v),Nc.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,p,y,v),Fc.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,p,y,v)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Nc.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Fc.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Uc.calc(c),Nc.calc(c),Fc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Iu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Vg(i,t){let e=1-i;return e*e*t}function Gg(i,t){return 2*(1-i)*i*t}function Wg(i,t){return i*i*t}function ao(i,t,e,n){return Vg(i,t)+Gg(i,e)+Wg(i,n)}function qg(i,t){let e=1-i;return e*e*e*t}function Xg(i,t){let e=1-i;return 3*e*e*i*t}function Yg(i,t){return 3*(1-i)*i*i*t}function Zg(i,t){return i*i*i*t}function co(i,t,e,n,s){return qg(i,t)+Xg(i,e)+Yg(i,n)+Zg(i,s)}var Sa=class extends Ci{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(t,s.x,r.x,o.x,a.x),co(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends Ci{constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(t,s.x,r.x,o.x,a.x),co(t,s.y,r.y,o.y,a.y),co(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends Ci{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends Ci{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Ci{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Ci{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y),ao(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Iu(a,c.x,l.x,u.x,d.x),Iu(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:po,CubicBezierCurve:Sa,CubicBezierCurve3:Bl,EllipseCurve:fo,LineCurve:Ea,LineCurve3:Hl,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Aa,SplineCurve:Ra}),Vl=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ca[s.type]().fromJSON(s))}return this}},Pa=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ea(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ta(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Sa(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ra(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new fo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var kr=class i extends Ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new j,u=new zt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let h=n+d/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ms=class i extends Ln{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],h=[],p=0,y=[],v=n/2,m=0;A(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(h,2));function A(){let _=new j,S=new j,b=0,I=(e-t)/n;for(let O=0;O<=r;O++){let g=[],x=O/r,E=x*(e-t)+t;for(let N=0;N<=s;N++){let P=N/s,k=P*c+a,Y=Math.sin(k),L=Math.cos(k);S.x=E*Y,S.y=-x*n+v,S.z=E*L,d.push(S.x,S.y,S.z),_.set(Y,I,L).normalize(),f.push(_.x,_.y,_.z),h.push(P,1-x),g.push(p++)}y.push(g)}for(let O=0;O<s;O++)for(let g=0;g<r;g++){let x=y[g][O],E=y[g+1][O],N=y[g+1][O+1],P=y[g][O+1];(t>0||g!==0)&&(u.push(x,E,P),b+=3),(e>0||g!==r-1)&&(u.push(E,N,P),b+=3)}l.addGroup(m,b,0),m+=b}function M(_){let S=p,b=new zt,I=new j,O=0,g=_===!0?t:e,x=_===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,v*x,0),f.push(0,x,0),h.push(.5,.5),p++;let E=p;for(let N=0;N<=s;N++){let k=N/s*c+a,Y=Math.cos(k),L=Math.sin(k);I.x=g*L,I.y=v*x,I.z=g*Y,d.push(I.x,I.y,I.z),f.push(0,x,0),b.x=Y*.5+.5,b.y=L*.5*x+.5,h.push(b.x,b.y),p++}for(let N=0;N<s;N++){let P=S+N,k=E+N;_===!0?u.push(k,k+1,P):u.push(k+1,k,P),O+=3}l.addGroup(m,O,_===!0?1:2),m+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gs=class extends Pa{constructor(t){super(t),this.uuid=Hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pa().fromJSON(s))}return this}},Kg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,d,f,h;if(n&&(r=tv(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let p=e;p<s;p+=e)d=i[p],f=i[p+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);h=Math.max(l-a,u-c),h=h!==0?32767/h:0}return mo(r,o,e,a,c,h,0),o}};function sf(i,t,e,n,s){let r,o;if(s===uv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Lu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Lu(r,i[r],i[r+1],o);return o&&za(o,o.next)&&(vo(o),o=o.next),o}function tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(za(e,e.next)||vn(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?$g(i,n,s,r):Jg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),vo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jg(tr(i),t,e),mo(i,t,e,n,s,r,2)):o===2&&Qg(i,t,e,n,s,r):mo(tr(i),t,e,n,s,r,1);break}}}function Jg(i){let t=i.prev,e=i,n=i.next;if(vn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&Er(s,a,r,c,o,l,p.x,p.y)&&vn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $g(i,t,e,n){let s=i.prev,r=i,o=i.next;if(vn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,f=o.y,h=a<c?a<l?a:l:c<l?c:l,p=u<d?u<f?u:f:d<f?d:f,y=a>c?a>l?a:l:c>l?c:l,v=u>d?u>f?u:f:d>f?d:f,m=Gl(h,p,t,e,n),A=Gl(y,v,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=A;){if(M.x>=h&&M.x<=y&&M.y>=p&&M.y<=v&&M!==s&&M!==o&&Er(a,u,c,d,l,f,M.x,M.y)&&vn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=h&&_.x<=y&&_.y>=p&&_.y<=v&&_!==s&&_!==o&&Er(a,u,c,d,l,f,_.x,_.y)&&vn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=h&&M.x<=y&&M.y>=p&&M.y<=v&&M!==s&&M!==o&&Er(a,u,c,d,l,f,M.x,M.y)&&vn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=A;){if(_.x>=h&&_.x<=y&&_.y>=p&&_.y<=v&&_!==s&&_!==o&&Er(a,u,c,d,l,f,_.x,_.y)&&vn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!za(s,r)&&rf(s,n,n.next,r)&&go(s,r)&&go(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),vo(n),vo(n.next),n=i=r),n=n.next}while(n!==i);return tr(n)}function Qg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cv(o,a)){let c=of(o,a);o=tr(o,o.next),c=tr(c,c.next),mo(o,t,e,n,s,r,0),mo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tv(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=sf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(av(l));for(s.sort(ev),r=0;r<s.length;r++)e=nv(s[r],e);return e}function ev(i,t){return i.x-t.x}function nv(i,t){let e=iv(i,t);if(!e)return t;let n=of(e,i);return tr(n,n.next),tr(e,e.next)}function iv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Er(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),go(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&sv(s,e)))&&(s=e,u=d)),e=e.next;while(e!==a);return s}function sv(i,t){return vn(i.prev,i,t.prev)<0&&vn(t.next,i,i.next)<0}function rv(i,t,e,n){let s=i;do s.z===0&&(s.z=Gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ov(s)}function ov(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function av(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Er(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function cv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lv(i,t)&&(go(i,t)&&go(t,i)&&hv(i,t)&&(vn(i.prev,i,t.prev)||vn(i,t.prev,t))||za(i,t)&&vn(i.prev,i,i.next)>0&&vn(t.prev,t,t.next)>0)}function vn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function za(i,t){return i.x===t.x&&i.y===t.y}function rf(i,t,e,n){let s=ia(vn(i,t,e)),r=ia(vn(i,t,n)),o=ia(vn(e,n,i)),a=ia(vn(e,n,t));return!!(s!==r&&o!==a||s===0&&na(i,e,t)||r===0&&na(i,n,t)||o===0&&na(e,i,n)||a===0&&na(e,t,n))}function na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ia(i){return i>0?1:i<0?-1:0}function lv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function go(i,t){return vn(i.prev,i,i.next)<0?vn(i,t,i.next)>=0&&vn(i,i.prev,t)>=0:vn(i,t,i.prev)<0||vn(i,i.next,t)<0}function hv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function of(i,t){let e=new Wl(i.i,i.x,i.y),n=new Wl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lu(i,t,e,n){let s=new Wl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function uv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Du(t),Uu(n,t);let o=t.length;e.forEach(Du);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Uu(n,e[c]);let a=Kg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Du(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var zr=class i extends Ln{constructor(t=new gs([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:fv,M,_=!1,S,b,I,O;m&&(M=m.getSpacedPoints(u),_=!0,f=!1,S=m.computeFrenetFrames(u,!1),b=new j,I=new j,O=new j),f||(v=0,h=0,p=0,y=0);let g=a.extractPoints(l),x=g.shape,E=g.holes;if(!zi.isClockWise(x)){x=x.reverse();for(let H=0,W=E.length;H<W;H++){let T=E[H];zi.isClockWise(T)&&(E[H]=T.reverse())}}let P=zi.triangulateShape(x,E),k=x;for(let H=0,W=E.length;H<W;H++){let T=E[H];x=x.concat(T)}function Y(H,W,T){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(W,T)}let L=x.length,G=P.length;function R(H,W,T){let et,nt,yt,bt=H.x-W.x,Bt=H.y-W.y,Ut=T.x-H.x,F=T.y-H.y,C=bt*bt+Bt*Bt,ct=bt*F-Bt*Ut;if(Math.abs(ct)>Number.EPSILON){let wt=Math.sqrt(C),J=Math.sqrt(Ut*Ut+F*F),rt=W.x-Bt/wt,St=W.y+bt/wt,xt=T.x-F/J,Et=T.y+Ut/J,Rt=((xt-rt)*F-(Et-St)*Ut)/(bt*F-Bt*Ut);et=rt+bt*Rt-H.x,nt=St+Bt*Rt-H.y;let _t=et*et+nt*nt;if(_t<=2)return new zt(et,nt);yt=Math.sqrt(_t/2)}else{let wt=!1;bt>Number.EPSILON?Ut>Number.EPSILON&&(wt=!0):bt<-Number.EPSILON?Ut<-Number.EPSILON&&(wt=!0):Math.sign(Bt)===Math.sign(F)&&(wt=!0),wt?(et=-Bt,nt=bt,yt=Math.sqrt(C)):(et=bt,nt=Bt,yt=Math.sqrt(C/2))}return new zt(et/yt,nt/yt)}let B=[];for(let H=0,W=k.length,T=W-1,et=H+1;H<W;H++,T++,et++)T===W&&(T=0),et===W&&(et=0),B[H]=R(k[H],k[T],k[et]);let q=[],X,st=B.concat();for(let H=0,W=E.length;H<W;H++){let T=E[H];X=[];for(let et=0,nt=T.length,yt=nt-1,bt=et+1;et<nt;et++,yt++,bt++)yt===nt&&(yt=0),bt===nt&&(bt=0),X[et]=R(T[et],T[yt],T[bt]);q.push(X),st=st.concat(X)}for(let H=0;H<v;H++){let W=H/v,T=h*Math.cos(W*Math.PI/2),et=p*Math.sin(W*Math.PI/2)+y;for(let nt=0,yt=k.length;nt<yt;nt++){let bt=Y(k[nt],B[nt],et);V(bt.x,bt.y,-T)}for(let nt=0,yt=E.length;nt<yt;nt++){let bt=E[nt];X=q[nt];for(let Bt=0,Ut=bt.length;Bt<Ut;Bt++){let F=Y(bt[Bt],X[Bt],et);V(F.x,F.y,-T)}}}let ht=p+y;for(let H=0;H<L;H++){let W=f?Y(x[H],st[H],ht):x[H];_?(I.copy(S.normals[0]).multiplyScalar(W.x),b.copy(S.binormals[0]).multiplyScalar(W.y),O.copy(M[0]).add(I).add(b),V(O.x,O.y,O.z)):V(W.x,W.y,0)}for(let H=1;H<=u;H++)for(let W=0;W<L;W++){let T=f?Y(x[W],st[W],ht):x[W];_?(I.copy(S.normals[H]).multiplyScalar(T.x),b.copy(S.binormals[H]).multiplyScalar(T.y),O.copy(M[H]).add(I).add(b),V(O.x,O.y,O.z)):V(T.x,T.y,d/u*H)}for(let H=v-1;H>=0;H--){let W=H/v,T=h*Math.cos(W*Math.PI/2),et=p*Math.sin(W*Math.PI/2)+y;for(let nt=0,yt=k.length;nt<yt;nt++){let bt=Y(k[nt],B[nt],et);V(bt.x,bt.y,d+T)}for(let nt=0,yt=E.length;nt<yt;nt++){let bt=E[nt];X=q[nt];for(let Bt=0,Ut=bt.length;Bt<Ut;Bt++){let F=Y(bt[Bt],X[Bt],et);_?V(F.x,F.y+M[u-1].y,M[u-1].x+T):V(F.x,F.y,d+T)}}}U(),w();function U(){let H=s.length/3;if(f){let W=0,T=L*W;for(let et=0;et<G;et++){let nt=P[et];Z(nt[2]+T,nt[1]+T,nt[0]+T)}W=u+v*2,T=L*W;for(let et=0;et<G;et++){let nt=P[et];Z(nt[0]+T,nt[1]+T,nt[2]+T)}}else{for(let W=0;W<G;W++){let T=P[W];Z(T[2],T[1],T[0])}for(let W=0;W<G;W++){let T=P[W];Z(T[0]+L*u,T[1]+L*u,T[2]+L*u)}}n.addGroup(H,s.length/3-H,0)}function w(){let H=s.length/3,W=0;z(k,W),W+=k.length;for(let T=0,et=E.length;T<et;T++){let nt=E[T];z(nt,W),W+=nt.length}n.addGroup(H,s.length/3-H,1)}function z(H,W){let T=H.length;for(;--T>=0;){let et=T,nt=T-1;nt<0&&(nt=H.length-1);for(let yt=0,bt=u+v*2;yt<bt;yt++){let Bt=L*yt,Ut=L*(yt+1),F=W+et+Bt,C=W+nt+Bt,ct=W+nt+Ut,wt=W+et+Ut;$(F,C,ct,wt)}}}function V(H,W,T){c.push(H),c.push(W),c.push(T)}function Z(H,W,T){Q(H),Q(W),Q(T);let et=s.length/3,nt=A.generateTopUV(n,s,et-3,et-2,et-1);mt(nt[0]),mt(nt[1]),mt(nt[2])}function $(H,W,T,et){Q(H),Q(W),Q(et),Q(W),Q(T),Q(et);let nt=s.length/3,yt=A.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);mt(yt[0]),mt(yt[1]),mt(yt[3]),mt(yt[1]),mt(yt[2]),mt(yt[3])}function Q(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function mt(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ca[s.type]().fromJSON(s)),new i(n,t.options)}},fv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new zt(r,o),new zt(a,c),new zt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[s*3],h=t[s*3+1],p=t[s*3+2],y=t[r*3],v=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new zt(o,1-c),new zt(l,1-d),new zt(f,1-p),new zt(y,1-m)]:[new zt(a,1-c),new zt(u,1-d),new zt(h,1-p),new zt(v,1-m)]}};function dv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xo=class i extends Ln{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,f=(e-t)/s,h=new j,p=new zt;for(let y=0;y<=s;y++){for(let v=0;v<=n;v++){let m=r+v/n*o;h.x=d*Math.cos(m),h.y=d*Math.sin(m),c.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}d+=f}for(let y=0;y<s;y++){let v=y*(n+1);for(let m=0;m<n;m++){let A=m+v,M=A,_=A+n+1,S=A+n+2,b=A+1;a.push(M,_,b),a.push(_,S,b)}}this.setIndex(a),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ia=class i extends Ln{constructor(t=new gs([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(o,2));function l(u){let d=s.length/3,f=u.extractPoints(e),h=f.shape,p=f.holes;zi.isClockWise(h)===!1&&(h=h.reverse());for(let v=0,m=p.length;v<m;v++){let A=p[v];zi.isClockWise(A)===!0&&(p[v]=A.reverse())}let y=zi.triangulateShape(h,p);for(let v=0,m=p.length;v<m;v++){let A=p[v];h=h.concat(A)}for(let v=0,m=h.length;v<m;v++){let A=h[v];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let v=0,m=y.length;v<m;v++){let A=y[v],M=A[0]+d,_=A[1]+d,S=A[2]+d;n.push(M,_,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function pv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ds=class i extends Ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new j,f=new j,h=[],p=[],y=[],v=[];for(let m=0;m<=n;m++){let A=[],M=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let b=S/e;d.x=-t*Math.cos(s+b*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+b*r)*Math.sin(o+M*a),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),v.push(b+_,1-M),A.push(l++)}u.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){let M=u[m][A+1],_=u[m][A],S=u[m+1][A],b=u[m+1][A+1];(m!==0||o>0)&&h.push(M,_,b),(m!==n-1||c<Math.PI)&&h.push(_,S,b)}this.setIndex(h),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var La=class i extends Ln{constructor(t=new Aa(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new j,c=new j,l=new zt,u=new j,d=[],f=[],h=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(h,2));function y(){for(let M=0;M<e;M++)v(M);v(r===!1?e:0),A(),m()}function v(M){u=t.getPointAt(M/e,u);let _=o.normals[M],S=o.binormals[M];for(let b=0;b<=s;b++){let I=b/s*Math.PI*2,O=Math.sin(I),g=-Math.cos(I);c.x=g*_.x+O*S.x,c.y=g*_.y+O*S.y,c.z=g*_.z+O*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let S=(s+1)*(M-1)+(_-1),b=(s+1)*M+(_-1),I=(s+1)*M+_,O=(s+1)*(M-1)+_;p.push(S,b,O),p.push(b,I,O)}}function A(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)l.x=M/e,l.y=_/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function sa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Or=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ql=class extends Or{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,a=2*e-n;break;case Fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nh:o=t,c=2*n-e;break;case Fh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-e)/(s-e),y=p*p,v=y*p,m=-f*v+2*f*y-f*p,A=(1+f)*v+(-1.5-2*f)*y+(-.5+f)*p+1,M=(-1-h)*v+(1.5+h)*y+.5*p,_=h*v-h*y;for(let S=0;S!==a;++S)r[S]=m*o[u+S]+A*o[l+S]+M*o[c+S]+_*o[d+S];return r}},Xl=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},Yl=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&mv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[h+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[d+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=_l;var er=class extends Vi{constructor(t,e,n){super(t,e,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=ua;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Vi{};Zl.prototype.ValueTypeName="color";var Kl=class extends Vi{};Kl.prototype.ValueTypeName="number";var Jl=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)zn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Da=class extends Vi{InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Vi{constructor(t,e,n){super(t,e,n)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=ua;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Vi{};$l.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],p=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null}}},gv=new jl,Ql=class{constructor(t){this.manager=t!==void 0?t:gv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var uh="\\[\\]\\.:\\/",vv=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",xv="[^"+uh.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",fh),_v=/(WCOD+)?/.source.replace("WCOD",xv),Mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),wv=new RegExp("^"+yv+_v+Mv+bv+"$"),Sv=["material","materials","bones","map"],th=class{constructor(t,e,n){let s=n||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},dn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(t){let e=wv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=th;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ax=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Jt=(i,t,e)=>Math.min(e,Math.max(t,i)),Fn=(i,t,e)=>i+(t-i)*e,Fe=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),ir=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ha={mass:242,wheelbase:1.357,a:.72,b:.637,inertia:62,rWheel:.306,gears:[2.667,1.857,1.421,1.143,.93,.76],vmax:50.55555555555556,primary:2.667,final:3,muF:1.62,muFGrip:1.86,muGrip:2.1,torque:Ev,top:10300,up:9300,dn:5200,idle:1600,quick:1,lat:14.8,boost:.55,tc:1,sh:.33,muSlide:1.14},af={...Ha,mass:262,wheelbase:1.44,a:.735,b:.705,inertia:66,rWheel:.312,gears:[2.714,2.118,1.789,1.524,1.364,1.25],primary:1.8,final:2.5625,vmax:280/3.6,torque:i=>i>14600?0:62+59*Math.sin(Jt((i/1e3-1.5)/9.5,0,1)*Math.PI/2)-2.2*Math.max(0,i/1e3-12)**2,top:14700,up:13600,dn:8200,idle:1800,quick:1.45,lat:16.2,boost:.35,tc:.2,sh:.1};function Ev(i){if(i>10200)return 0;let t=i/1e3,e=22+15*Math.sin(Jt((t-1.5)/5.5,0,1)*Math.PI/2);return t<7?e:37-.75*(t-7)**2}var Oa=class{constructor(t,e=Ha){this.world=t,this.S=e,this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,y:this.world.height(t,e,99),yaw:n,vx:0,vz:0,vy:0,r:0,steer:0,delta:0,lean:0,leanV:0,pitch:0,pitchV:0,susp:0,suspV:0,foot:1,footSide:1,beta:0,gear:0,rpm:1600,throttle:0,shiftT:0,drift:0,slide:0,air:0,wheelF:0,wheelR:0,spinR:0,ax:0,az:0,aLong:0,aLat:0,slopePitch:0,impact:0,landed:0,grounded:!0,speed:0,up:0,upV:0,nose:0,hop:!1,wasUp:0,jumped:0,jx:t,jz:e,thump:0,loose:0,sliding:!1,kick:0,offT:9,onT:0,calmT:0,kickDir:0,cue:this.cue||0,donut:0,spun:0,burn:0,skid:0,skidT:0,ctrT:0,sit:0,sitT:9,sitS:this.sitS||1,brk:0,brkS:this.brkS||1})}get kmh(){return this.speed*3.6}step(t,e){let n=this.S,s=Math.max(1,Math.ceil(t/(1/120)));this.impact=0,this.landed=0,this.jumped=0,this.thump=0;for(let r=0;r<s;r++)this.sub(t/s,e,n)}sub(t,e,n){let s=this.world,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.vx*r+this.vz*o,c=this.vx*o-this.vz*r,l=Math.hypot(a,c),u=Math.abs(a);this.throttle=Fe(this.throttle,e.gas,e.gas>this.throttle?5:10,t);let d=Math.max(this.loose,this.skid),f=Fn(Fn(3.1,1.9,Jt(l/32,0,1))*Fn(1,n.quick,Jt(l/40,0,1)),8,d),h=-e.steer-this.steer;this.steer+=Jt(h*(1-Math.exp(-(6+(8-3.8)*2*d)*t)),-f*t,f*t);let p=Math.abs(this.steer)>.22&&Math.abs(e.steer)>.25;e.gas<.15?(this.offT=this.onT>.25||this.offT>0?this.offT+t:9,this.onT>.25&&(this.offT=t),this.onT=0):(!this.sliding&&this.onT===0&&this.offT>.05&&this.offT<1.3&&p&&this.grounded&&e.brake<.3&&(this.sliding=!0,this.kick=Jt(l/7,0,1),this.calmT=0,this.kickDir=Math.sign(this.steer),this.cue++),this.offT=0,this.onT+=t);let y=this.grounded&&this.up<.1&&!this.donut&&e.gas<.3?Jt((e.brake-.45)/.35,0,1)*Jt((l-3.5)/4,0,1)*(a>0?1:0):0;!this.sliding&&this.skid>.25&&Math.abs(this.beta)>.2&&e.gas>.4&&e.brake<.3&&l>6&&p&&(this.sliding=!0,this.kick=.15,this.calmT=0,this.kickDir=Math.sign(this.steer),this.cue++),this.sitT+=t,(this.sitT>.38||!this.grounded)&&(this.sit=Fe(this.sit,0,this.grounded?3.4:12,t)),this.sit>.3&&Math.abs(this.steer)>.2&&(this.sitS=-Math.sign(this.steer)),this.brk<.03&&y>.1?this.brkS=Math.abs(this.steer)>.08?-Math.sign(this.steer):-this.brkS:Math.abs(this.steer)>(-this.steer*this.brkS<0?.58:.2)&&(this.brkS=-Math.sign(this.steer)),this.brk=Fe(this.brk,y,y>this.brk?7:6,t);let v=Math.max(y,this.grounded?this.sit*.95*Jt((l-3)/4,0,1):0);if(this.skid=Fe(this.skid,v,v>this.skid?9:5,t),this.skidT=this.skid>.05?this.skidT+t:0,this.burn=e.gas>.5&&e.brake>.5&&l<8&&this.grounded?1:0,this.burn&&p&&!this.sliding&&(this.sliding=!0,this.kick=0,this.calmT=0,this.cue++),this.sliding){let T=Math.abs(this.beta),et=this.steer*this.beta>0&&Math.abs(this.steer)>.15;this.ctrT=et&&!this.donut?this.ctrT+t:this.ctrT>.12&&T<.14?this.ctrT:0,this.ctrT>.12&&T<.12&&!this.donut&&(this.sliding=!1,this.ctrT=0),this.calmT=this.kick<.05&&T<.12&&this.donut<.2?this.calmT+t:0,(this.offT>.55||this.calmT>.35||l<4.5&&!p||!this.grounded&&this.air>.4)&&(this.sliding=!1)}let m=Jt((Math.abs(this.steer)-.74)/.18,0,1),A=this.sliding&&this.throttle>.3&&m>.3&&l<9.5&&this.grounded;this.donut=A?Math.min(1,this.donut+t*1.7):Math.max(0,this.donut-t*3.2),this.kick=Math.max(0,this.kick-t/.55),this.loose=Fe(this.loose,this.sliding?1:0,this.sliding?14:3.2,t);let M=n.gears[this.gear]*n.primary*n.final,_=Math.max(a,0)/n.rWheel*M*9.549,S=this.slide*this.throttle*1800+(this.donut+this.burn)*this.throttle*4200+(this.gear===0?this.throttle*2600*Jt(1-u/6,0,1):0);this.rpm=Fe(this.rpm,Jt(_+S*n.top/10300,n.idle,n.top),22,t),this.shiftT=Math.max(0,this.shiftT-t),this.shiftT||(_>n.up&&this.gear<5?(this.gear++,this.shiftT=.16):this.gear>0&&_<n.dn-(1-this.throttle)*1200&&(this.gear--,this.shiftT=.1));let b=l>2?Math.atan2(c,Math.max(u,.5))*Math.sign(a||1):0;this.beta=b;let I=n.lat+2.4*this.slide,O=Math.min(.62,Math.atan(n.wheelbase*I/Math.max(l*l,4))+Fn(.05,.1,this.loose)),g=Jt(b*Fn(.35,.95,d),-.85,.85),x=Jt(this.steer*O*(1-.5*Jt(this.up/.12,0,1))+(l>3?g:0),-.95,.95);this.delta=Fe(this.delta,Fn(x,this.steer*.62,this.donut),14,t);let E=Jt(e.lift||0,-1,1),N=Math.max(0,E)*Fn(.2,.58,this.throttle)*Jt((l-1.5)/4,0,1)*(1-e.brake)*(1-this.slide)*(1-this.donut)*(1-.8*this.sit);this.hop&&this.grounded&&(N*=.35),this.grounded||(N=Jt(.1+E*.42+this.vy*.012,-.3,.55));let P=this.grounded?6.2:4.6;this.upV+=((N-this.up)*P*P-this.upV*2*.72*P)*t,this.up+=this.upV*t,this.grounded&&this.up<0&&(this.upV<-.5&&(this.thump=Math.max(this.thump,-this.upV),this.suspV+=Jt(this.upV*.5,-1.2,0)),this.up=0,this.upV=Math.max(0,this.upV));let k=Jt(this.up/.12,0,1),Y=0,L=0,G=0,R=0;if(this.grounded){let T=n.mass*9.81*n.b/n.wheelbase,et=n.mass*9.81*n.a/n.wheelbase,nt=Jt(this.aLong*n.mass*(this.aLong>0?n.sh:.33),-et*.8,T*.75),yt=T-nt,bt=et+nt;R=this.shiftT?0:n.torque(this.rpm)*M/n.rWheel*this.throttle*.94*(1+n.boost*Jt((a-22)/18,0,1)),R*=Fn(1,n.tc,Math.max(this.slide,this.loose*.8)*Jt((l-9)/5,0,1)),a>n.vmax&&(R=0);let Bt=e.brake*.35*(1-this.donut),Ut=Fn(n.muFGrip,n.muF,this.loose)*s.grip,F=Fn(n.muGrip,n.muSlide,this.loose)*s.grip,C=-e.brake*(1-k)*(1-this.donut)*Ut*yt*.8*Math.sign(a),ct=Math.min(R,F*bt*.93)-Bt*F*bt*.55*Math.sign(a),wt=(1-this.throttle)*130*Jt((u-2)/6,0,1)*Math.sign(a);ct-=wt;let J=Math.atan2(c+n.a*this.r,Math.max(u,1.5))-this.delta*Math.sign(a||1),rt=Math.atan2(c-n.b*this.r,Math.max(u,1.5)),St=(Dt,Qt,tt)=>Math.sin(tt*Math.atan(Qt*Dt)),xt=Jt(ct/(F*bt),-1,1),Et=Math.sqrt(Math.max(.1,1-xt*xt*.95));Et=Fn(Math.max(Et,.86),Et,this.loose)*(1-.45*this.kick*this.loose)*(1-.5*this.skid);let Rt=-Ut*yt*St(J,11,1.35)*Math.sqrt(1-.5*e.brake**2)*Jt(u/3,0,1),_t=-F*bt*Et*St(rt,9,1.42),it=.27*l*l+26,pt=Math.cos(this.delta),Nt=Math.sin(this.delta);if(Y=(ct+C*pt-Rt*Nt*.55)/n.mass,L=(_t+Rt*pt)/n.mass,G=(n.a*Rt*pt-n.b*_t)/n.inertia,G-=(this.r-a*Math.tan(this.delta)/n.wheelbase*Jt(60/Math.max(l*l,60),0,1))*1.5*(1-this.loose),this.kick>0&&l>5&&(G+=this.kickDir*this.kick*11),l>.3&&(Y-=it/n.mass*a/l,L-=it/n.mass*c/l),this.slide>.05&&l>5){let Dt=this.slide*this.throttle*(4.6+3.2*Math.abs(this.steer)*Jt((l-9)/7,0,1))/l;Y+=a*Dt,L+=c*Dt}let It=Math.max(0,Math.abs(b)-1.2);if(l>4&&(G+=Math.sign(b)*It*42-this.r*(1.7+It*5)),this.slide>.02&&l>5){let Dt=Math.sign(b),Qt=Jt(-this.steer*Dt,-1,1),tt=Jt(this.throttle*1.5,0,1)*this.loose,Ot=Jt(-Qt*2,0,1)*this.slide*this.loose;if(Ot>0){let he=(L*Math.cos(b)-Y*Math.sin(b)-this.steer*17)*Ot;L-=he*Math.cos(b),Y+=he*Math.sin(b)}let Mt=Dt*Jt((Qt>0?.1+.96*Qt**.7:.1+.36*Jt(-Qt*4,0,1)-.95*Jt((-Qt-.55)/.3,0,1))*tt,-.5,1.06),Tt=Jt((L*Math.cos(b)-Y*Math.sin(b))/l,-1.6,1.6)-Jt((Mt-b)*5.2,-2.6,2.6);G+=(Tt-this.r)*(21*this.slide+30*Ot);let Ct=-Dt*this.slide*Jt(Qt+.35,0,1)*(5.8+3.2*m)*(1-Ot);Y-=Ct*Math.sin(b)*-1*.6,L+=Ct*Math.cos(b);let Wt=7.5*(1-.55*Jt((l-10)/6,0,1))*m*Jt(Qt*3,0,1)*this.throttle*this.loose/l;Y-=a*Wt,L-=c*Wt}if(this.skid>.02||this.sitT<1.5){let Dt=Jt(1-Math.abs(this.steer)*2.2,0,1),Qt=Math.max(this.sitT<1.5?.45*Dt:0,this.skid*(1-this.slide*this.throttle),this.skid*this.sit*(1-this.loose)),tt=this.brkS*this.brk*(.72+.2*Math.sin(this.skidT*5.2-.8))*Dt*Jt((l-2)/7,0,1),Ot=(L*Math.cos(b)-Y*Math.sin(b)-this.steer*17*Jt(l/7,0,1))*Math.max((this.sitT<1.5||this.brk>.05?1:Qt)*Dt,this.skid*(1-this.loose));L-=Ot*Math.cos(b),Y+=Ot*Math.sin(b);let Mt=-this.steer*this.brkS<0&&this.brk>.3?this.brkS*.45*(1-Dt):-this.steer*Fn(1.9,.55,this.sit),ut=Jt(Mt+this.sitS*.36*this.sit,-1.18,1.18)+tt*(1-this.sit)-b*.9*Dt*(1-this.sit)*(1-this.brk),Tt=Jt((L*Math.cos(b)-Y*Math.sin(b))/l,-1.4,1.4);G+=(Tt-Jt((ut-b)*7,-3.8,3.8)-this.r)*22*Qt}if(l>.5&&a>0){let Dt=e.brake*(1-.6*k)*(1-this.donut)*(1-this.throttle)*4.4*Jt(l/3,0,1)*(1-.35*Jt(Math.abs(b)/.9,0,1))/l;Y-=a*Dt,L-=c*Dt}let $t=s.gradient(this.x,this.z,this.y);Y-=9.81*($t[0]*r+$t[1]*o),L-=9.81*($t[0]*o-$t[1]*r),this.slopePitch=Fe(this.slopePitch,this.hop&&l>2?Jt(Math.atan(this.vy/l),-.5,.55):Math.atan($t[0]*r+$t[1]*o),14,t)}else G=-this.r*1.2,this.slopePitch=Fe(this.slopePitch,Jt(this.vy*.02,-.35,.3),1.6,t);if(this.aLong=Fe(this.aLong,Y,14,t),this.aLat=Fe(this.aLat,L,14,t),a+=Y*t,c+=L*t,this.r+=G*t,this.donut>0&&this.grounded){let T=Math.sign(this.steer||1)*(1.9+1.7*this.throttle),et=9*this.donut;this.r=Fe(this.r,T,et,t),a=Fe(a,Math.abs(T)*.62,et*.6,t),c=Fe(c,-T*.7,et*.6,t),this.donut>.5&&(this.spun+=Math.abs(this.r)*t)}else this.spun=0;let B=this.grounded?Jt(1-(l-2)/4,0,1)*(1-this.donut):0;B>0&&(this.r=Fe(this.r,a*Math.tan(this.delta)/n.wheelbase,25*B,t),c=Fe(c,0,20*B,t)),this.rv<0&&e.brake>.5&&e.gas<.1&&!this.donut&&a<.6?(this.rv=a>this.rv*.35-.05?Math.min(a,-.4):this.rv,this.rv=Math.max(this.rv-2.6*t,-2.1),a=this.rv):(this.rv=0,e.brake>.3&&u<.6&&e.gas<.1&&!this.donut?(a=Fe(a,0,8,t),this.revT=(this.revT||0)+t,e.brake>.8&&this.revT>.25&&(this.rv=-.4)):this.revT=0),this.r=Jt(this.r,-4,4),this.yaw=ir(this.yaw+this.r*t);let q=Math.sin(this.yaw),X=Math.cos(this.yaw),st=a*r+c*o,ht=a*o-c*r;this.ax=(st-this.vx)/t,this.az=(ht-this.vz)/t,this.vx=st,this.vz=ht;let U=this.x+this.vx*t,w=this.z+this.vz*t,z=s.height(U,w,this.y),V=0;if(s.car&&(this.hop||this.up>.09||!this.grounded)){let T=s.car(U,w),et=Math.hypot(this.vx,this.vz);if(!this.hop&&T&&this.grounded&&et>4.2){let nt=s.car(U+this.vx/et*.95,w+this.vz/et*.95);nt&&nt.d<.12&&(this.hop=!0,this.thump=Math.max(this.thump,2+et*.1))}if(!this.grounded&&!this.hop&&this.y>1&&(this.hop=!0),this.hop){let nt=T?Jt((1.1-T.d)/1.9,0,1):0,yt=nt>0?1.42*(1-(1-nt)**1.55):0;yt>0&&!this.grounded&&yt>this.y+.75?this.hop=!1:(z=Math.max(z,yt),V=yt),!T&&this.grounded&&this.y<.35&&(this.hop=!1)}}if(z-this.y>.55&&!this.hop){let T=s.wallNormal(U,w,this.y,this.vx,this.vz);this.bounce(T[0],T[1]),U=this.x,w=this.z}else if(this.grounded){let T=(z-this.y)/t;if(z<this.y-.02&&T<this.vy-6*t-1.2||this.hop&&this.y>.9&&T<this.vy*.72&&this.vy>1.5)this.grounded=!1,this.air=0,this.jx=U,this.jz=w,this.hop&&this.vy>0&&(this.vy=Jt(1.6+l*.27+Math.max(0,E)*1,2.4,8.4));else{let et=z-this.y;et>.03&&et<.4&&(this.suspV-=Math.min(2,et*l*1.1)),this.vy=Jt(T,-9,9),this.y=Fe(this.y,z,60,t)}}this.grounded||(this.air+=t,this.vy-=9.81*1.25*t,this.y+=this.vy*t,this.y<=z&&(this.landed=Math.max(this.landed,-this.vy),this.air>.35&&V<.25?(this.sit=Jt(-this.vy/8,.45,1),this.sitT=0,this.sitS=Math.abs(this.steer)>.15?-Math.sign(this.steer):-this.sitS,this.suspV=-.9-.5*this.sit):this.suspV-=Jt(-this.vy*.8,0,5),this.y=z,this.grounded=!0,this.vy=0,this.air>.35&&(this.jumped=Math.hypot(U-this.jx,w-this.jz)))),this.x=U,this.z=w;for(let T=0;T<2;T++){let et=s.collide(this.x,this.z,.55,this.y,this.hop);if(!et)break;this.x+=et.nx*et.depth,this.z+=et.nz*et.depth,this.bounce(et.nx,et.nz,et.vx||0,et.vz||0)}this.speed=Math.hypot(this.vx,this.vz);let Z=Math.abs(this.beta),$=this.grounded&&this.speed>5?Jt((Z-.14)/.2,0,1):0;this.slide=Fe(this.slide,Math.max($,this.donut),8,t);let Q=this.aLat*Math.cos(this.beta)-this.aLong*Math.sin(this.beta)*.4,mt=Math.atan2(Q,9.81)*Fn(.94,.62,this.slide)+this.steer*.06;mt=Jt(mt,-.95,.95)*Jt(this.speed/5,0,1),mt=Fn(mt,this.steer*.46,this.donut),this.grounded||(mt=this.steer*.35);let H=this.grounded&&this.donut<.1&&this.slide<.3&&this.burn<.1&&(this.speed<1.2||this.speed<5&&e.gas<.15);H&&this.foot<.05&&(this.footSide=this.steer<-.25||this.lean<-.12?-1:1),this.foot=Fe(this.foot,H?1:0,H?6:7,t),mt+=this.footSide*.085*this.foot*Jt(1-this.speed/3.2,0,1),this.leanV+=((mt-this.lean)*52-this.leanV*12.5)*t,this.lean+=this.leanV*t;let W=Jt(this.aLong*.006,-.05,.03)+Jt(this.aLong-4.8,0,3)*.05*(1-this.slide);this.pitchV+=((W-this.nose)*120-this.pitchV*14)*t,this.nose+=this.pitchV*t,this.pitch=this.nose+this.up,this.suspV+=((-.15*this.sit-this.susp)*Fn(260,110,this.sit)-this.suspV*17)*t,this.susp=Jt(this.susp+this.suspV*t,-.11-.06*this.sit,.06),this.wheelF+=this.speed*Math.sign(a||1)/.293*t,this.spinR=Fe(this.spinR,a*(1+this.slide*this.throttle*.7)+Math.max(this.donut,this.burn)*this.throttle*15,20,t)*(1-.35*this.skid),this.wheelR+=this.spinR/n.rWheel*t}bounce(t,e,n=0,s=0){let r=(this.vx-n)*t+(this.vz-s)*e;if(r>=0)return;let o=1.28;this.vx-=r*t*o,this.vz-=r*e*o;let a=Jt(1+r*.018,.55,1);this.vx*=a,this.vz*=a,this.impact=Math.max(this.impact,-r);let c=Math.atan2(this.vx,this.vz);this.yaw+=Jt(ir(c-this.yaw),-.25,.25)*Jt(-r/8,0,1),this.r*=.6}},Tv=.956,Ba=class{constructor(){this.aspect=.5,this.fovBase=62,this.snap=!0,this.shake=0,this.t=0}reset(){this.snap=!0}update(t,e,n){t=Math.min(t,.05),this.t+=t;let s=this.aspect>=.8,r=e.donut||0;this.snap&&(Object.assign(this,{yaw:e.yaw,yawV:0,ex:0,ez:0,vx:0,vz:0,roll:0,rollV:0,fov:this.fovBase,y:e.y,dist:s?2.6:3.3,driftK:0,back:1,swing:0,swingV:0,fax:0,faz:0,room:0,hv:0,hb:0,push:0,spin:0,gas0:0}),this.snap=!1),this.driftK=Fe(this.driftK,e.slide,e.slide>this.driftK?5:2.2,t),this.spin=Fe(this.spin,r,r>this.spin?3:1.6,t);let o=e.speed>2.5?Math.atan2(e.vx,e.vz):e.yaw,a=e.speed>2.5&&Math.cos(o-e.yaw)<0?e.yaw:o,c=a+ir(e.yaw-a)*.22,l=Math.max(1,Math.ceil(t/(1/120))),u=t/l,d=Fn(4.2,2.6,this.driftK)*(1-.94*this.spin),f=Fn(3.3,2.5,this.driftK),h=Fn(.62,1.35,this.driftK)*(1-.75*this.spin),p=s?1.15:.8;this.fax=Fe(this.fax,Jt(e.ax,-16,16),12,t),this.faz=Fe(this.faz,Jt(e.az,-16,16),12,t);for(let Z=0;Z<l;Z++){this.yawV+=(ir(c-this.yaw)*d*d-this.yawV*2*.8*Math.max(d,1.4))*u,this.yaw+=this.yawV*u,this.vx+=(-this.ex*f*f-this.vx*2*.6*f-this.fax*h*p)*u,this.vz+=(-this.ez*f*f-this.vz*2*.6*f-this.faz*h*p)*u,this.ex+=this.vx*u,this.ez+=this.vz*u,this.rollV+=((e.lean*Fn(.4,.46,this.driftK)*(1-.7*this.spin)-this.roll)*24-this.rollV*7)*u,this.roll+=this.rollV*u;let $=this.fax*Math.cos(this.yaw)-this.faz*Math.sin(this.yaw),Q=(e.steer||0)*3.2*Jt(e.speed/9,0,1)*(1-.6*this.spin);this.swingV+=(($*h*1.1+Q)*p-this.swing*f*f-this.swingV*2*.62*f)*u,this.swing+=this.swingV*u,this.hv+=(((e.aLong||0)*.016-Jt(e.vy||0,-6,6)*.05-this.hb)*46-this.hv*9)*u,this.hb+=this.hv*u}this.yaw=ir(this.yaw),this.y=Fe(this.y,e.y,e.grounded?9:6,t),e.throttle>.5&&this.gas0<.5&&(this.push=1),this.gas0=e.throttle,this.push=Math.max(0,this.push-t*1.5);let y=Math.sin(this.yaw),v=Math.cos(this.yaw),m=this.swing,A=this.ex*y+this.ez*v,M=Jt(e.speed/46,0,1),_=Jt((e.up||0)/.5,0,1),S=e.grounded?0:Jt((e.air||0)*3,0,1);this.fov=Fe(this.fov,this.fovBase+17*M+4*this.driftK+5*this.push*this.push,4,t);let b=Jt((e.speed-9)/37,0,1)**.85*(1-.8*this.driftK)*(1-.7*_)*(1-S)*(1-.6*(e.skid||0));this.close=Fe(this.close||0,b,3,t),this.dist=Fe(this.dist,(s?2.6:3.3)-(s?1.05:1.2)*b+(s?.3:.9)*this.driftK+.55*this.spin+.75*_+1.1*S,4,t);let I=this.dist*Tv,O=Math.tan(this.fov*Math.PI/360)*this.aspect*I,g=1.5*Math.max(0,Math.sin(e.lean-this.roll)*Math.sign(m||1)*-1);this.room=Fe(this.room,g,8,t);let x=Math.max(O*.2,Math.min(O*.86-.25-this.room,O*(s&&m>0?.4:.5))),E=(Z,$)=>$*Math.tanh(Z/$);m=E(m,x),A=A<0?E(A,.55):Math.min(A,.55),this.latOut=m,this.halfW=O,this.shake=Math.max(0,this.shake-t*2.4);let N=this.shake*this.shake*.13+M*M*.006+this.driftK*.004+this.spin*.004,P=Math.sin(this.t*47)+Math.sin(this.t*31.3),k=Math.sin(this.t*53.1)+Math.sin(this.t*38.7);this.pin=Fe(this.pin??1,this.tight?0:1,this.tight?14:3,t),m*=this.pin,A*=this.pin;let Y=e.x+m*v+A*y,L=e.z-m*y+A*v,G=(s?1.5:1.62)+.12*this.driftK+.45*this.spin+Jt(this.hb,-.22,.2)+.06*this.close,R,B,q=1;this.tight=!0;for(let Z of[1,.8,.62,.46,.3,.14])if(q=Z,!n.solid(Y-y*I*Z,L-v*I*Z,.45,this.y+G)){this.tight=Z<.4;break}this.back=q<this.back?Fe(this.back,q,14,t):Fe(this.back,q,3,t),R=Y-y*I*this.back,B=L-v*I*this.back;let X=Jt((.5-this.back)/.36,0,1)*1.7,st=n.height(R,B,this.y+1.5),ht=Z=>{var $;return n.car?(($=n.car(R+y*Z,B+v*Z))==null?void 0:$.d)??2:2},U=Math.min(ht(0),ht(.9));this.over=Fe(this.over||0,Math.max(e.hop?1:0,Jt((.9-U)/.9,0,1)),16,t);let w=Math.max(this.y+G,st+.6,this.y+G+(st+1.95-this.y-G)*this.over)+X,z=this.y+(s?1.1+(.4-(this.air=Fe(this.air||0,S,6,t))*.62)*Jt(e.speed/26,0,1):1.4)-.16*Math.max(e.skid||0,this.driftK)-Jt(this.hb,-.22,.2)*.9+Jt(e.pitch-.02,0,.12)*1.3,V=10/(I*this.back);return this.pos=[R+P*N*v,w+k*N,B-P*N*y],this.look=[R+y*10,w+(z-w)*V+k*N,B+v*10],this}};var Av=`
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
    A=mix(vec3(.7),vec3(1.12),s)*(.7+.4*g)*mix(.45,1.,smoothstep(.0,.14,f.y)*smoothstep(0.,.25,w));`}};function cf(i,t){let e=new $e(new Hi(2,2));e.frustumCulled=!1;let n=new ji;n.add(e);let s=new $i,r="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",o=(u,d,f)=>{let h=new Rn(u,u,{type:d,depthBuffer:!1,wrapS:Is,wrapT:Is,generateMipmaps:!0,minFilter:pi,magFilter:An});return h.texture.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),h},a={},c=1,l=8;for(let[u,d]of Object.entries(Rv)){let f=o(t,Gi),h=o(t,Oi),p=new Dn({glslVersion:Bi,vertexShader:r,uniforms:{uSeed:{value:c++*13.7}},fragmentShader:Av+`void main(){ vec2 uv=vUv; vec3 A=vec3(1.); float H=0.; ${d.body} o=vec4(A,clamp(H,0.,1.)); }`});e.material=p,i.setRenderTarget(f),i.render(n,s);let y=new Dn({glslVersion:Bi,vertexShader:r,uniforms:{t:{value:f.texture},k:{value:d.nrm},r:{value:new zt(...d.rough)}},fragmentShader:`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; uniform float k; uniform vec2 r;
      float H(vec2 d){ return textureLod(t,vUv+d/float(textureSize(t,0).x),0.).a; }
      void main(){ float s=float(textureSize(t,0).x)/512.;
        float dx=(H(vec2(1,-1)*s)+2.*H(vec2(1,0)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(-1,0)*s)+H(vec2(-1,1)*s));
        float dy=(H(vec2(-1,1)*s)+2.*H(vec2(0,1)*s)+H(vec2(1,1)*s))-(H(vec2(-1,-1)*s)+2.*H(vec2(0,-1)*s)+H(vec2(1,-1)*s));
        vec3 n=normalize(vec3(-vec2(dx,dy)*k*.5,1.));
        float h=H(vec2(0)),oc=0.; for(int i=0;i<16;i++){ float a=float(i)*2.4,q=(1.5+float(i)*.85)*s; oc+=max(H(vec2(cos(a),sin(a))*q)-h,0.); }
        o=vec4(n.xy*.5+.5,mix(r.x,r.y,h),clamp(1.-oc/16.*2.6,.12,1.)); }`});e.material=y,i.setRenderTarget(h),i.render(n,s),a[u]={a:f.texture,b:h.texture,rep:d.rep},p.dispose(),y.dispose()}return i.setRenderTarget(null),a}function lf(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<150;r++){let o=n()*6.28,a=Math.sqrt(n())*104,c=128+Math.cos(o)*a,l=128+Math.sin(o)*a,u=9+n()*9,d=130+n()*125|0;t.fillStyle=`rgb(${d},${d},${d})`,t.save(),t.translate(c,l),t.rotate(n()*6.28),t.beginPath(),t.moveTo(0,-u),t.quadraticCurveTo(u*.75,-u*.1,0,u),t.quadraticCurveTo(-u*.75,-u*.1,0,-u),t.fill(),t.restore()}let s=new Qs(i);return s.anisotropy=4,s}var dh=["KAFFEBAR","BAKERI","BOKHANDEL","APOTEK","SYKKEL","VINMONOPOL","KINO","FRIS\xD8R","PLATEBAR","FISK & SKALL","HOTELL","BLOMSTER","RAMEN","KL\xC6R","MATHALL","GALLERI","JAZZKJELLER","OPTIKER","BURGER","MUSEUM","BAR","ISKREM","VERKSTED","TEATER"];function hf(){let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.textAlign="center",t.textBaseline="middle";let e=["#ffd9a0","#ff5a3c","#7fe0ff","#fff4e0","#ffcf3a","#ff7ab0","#9dffcf"];dh.forEach((s,r)=>{let o=r%2*512+256,a=(r>>1)*85.33+42.6,c=['800 52px "Familjen Grotesk",Arial,sans-serif',"italic 700 54px Georgia,serif",'700 50px "Trebuchet MS",Arial,sans-serif'][r%3];t.font=c,t.fillStyle=e[r%e.length];let l=t.measureText(s).width,u=Math.min(1,470/l);t.save(),t.translate(o,a),t.scale(u,1),t.fillText(s,0,2),t.restore()});let n=new Qs(i);return n.anisotropy=8,n.colorSpace=oi,n}var yi=9,Ze=6,vh=-1.1,Cv=96,mh=84,uf=3.4,Pv=["Ullev\xE5lsveien","Pilestredet","Grensen","Karl Johans gate","R\xE5dhusgata","Dronning Eufemias gate","Operagata"],Iv=["Bygd\xF8y all\xE9","Drammensveien","Universitetsgata","Akersgata","Kirkegata","Skippergata","Storgata","Torggata","Markveien","Trondheimsveien"],gh=(i,t,e)=>Math.min(e,Math.max(t,i)),_o=20230401,Qn=()=>{_o=_o+1831565813|0;let i=Math.imul(_o^_o>>>15,1|_o);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},jn=(i,t)=>i+(t-i)*Qn(),vs=i=>i[Qn()*i.length|0],ze=i=>{let t=new ge(i);return[t.r,t.g,t.b]},We=(i,t)=>[i[0]-t[0],i[1]-t[1]],dt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e],ke=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],ts=i=>Math.hypot(i[0],i[1]),bn=i=>{let t=ts(i)||1;return[i[0]/t,i[1]/t]},_i=(i,t)=>{let e=bn(We(t,i));return[e[1],-e[0]]},Ke=class{constructor(t){this.attrs=t,this.d={};for(let e in t)this.d[e]=[];this.idx=[],this.n=0}v(t){for(let e in this.attrs){let n=t[e];if(typeof n=="number")this.d[e].push(n);else for(let s=0;s<this.attrs[e];s++)this.d[e].push(n[s])}return this.n++}tri(t,e,n){this.idx.push(t,e,n)}quad(t,e,n,s){this.idx.push(t,e,n,t,n,s)}geo(){let t=new Ln;for(let e in this.attrs)t.setAttribute(e,new Ne(this.d[e],this.attrs[e]));return t.setIndex(this.idx),t.computeBoundingSphere(),t}},Lv={position:3,normal:3,uv:2,aCol:3,aPar:4,aSty:1},ff={position:3,normal:3,aTyp:1,aCol:3},Dv={position:3,normal:3,uv:2,aK:1},bo=()=>new Ke(Lv),Ee={plaster:0,brick:1,glass:2,barcode:3,funkis:4,palace:5,blind:8,blindBrick:9,tile:10,metal:11,gen:12,emi:13},an={asphalt:0,mark:1,rail:2,cobble:3,paving:4,kerb:5,grass:6,marble:7,seabed:8,quay:9};function qn(i,t,e,n,s,r){let o=ts(We(e,t));if(o<.05||s-n<.02)return;let a=_i(t,e),c=[a[0],0,a[1]],l=r.col,u=r.sty,d=Math.max(1,Math.round(o/(r.bay||2.7))),f=[o/d,r.fh||3.3,r.floors||5,r.seed||0],h=r.base??n,p=i.v({position:[e[0],n,e[1]],normal:c,uv:[0,n-h],aCol:l,aPar:f,aSty:u});i.v({position:[t[0],n,t[1]],normal:c,uv:[o,n-h],aCol:l,aPar:f,aSty:u}),i.v({position:[t[0],s,t[1]],normal:c,uv:[o,s-h],aCol:l,aPar:f,aSty:u}),i.v({position:[e[0],s,e[1]],normal:c,uv:[0,s-h],aCol:l,aPar:f,aSty:u}),i.quad(p,p+1,p+2,p+3)}function je(i,t,e){let n=new j(...t[0]),s=new j(...t[1]),r=new j(...t[2]),o=s.clone().sub(n).cross(r.clone().sub(n)).normalize(),a=t;e.up!==void 0&&o.y*e.up<0&&(o.negate(),a=[...t].reverse());let c=new j(o.z,0,-o.x);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();let l=new j().crossVectors(o,c),u=-1;for(let d of a){let f=new j(...d),h=i.v({position:d,normal:[o.x,o.y,o.z],uv:[f.dot(c),f.dot(l)],aCol:e.col,aPar:e.par||[0,.8,0,0],aSty:e.sty??Ee.gen});u<0&&(u=h)}for(let d=1;d<a.length-1;d++)i.tri(u,u+d,u+d+1)}function Xn(i,t,e,n,s){let[r,o,a]=t,[c,l,u]=n,d=[e[0],e[1]],f=[-e[1],e[0]],h=(y,v,m)=>[r+d[0]*y*c+f[0]*m*u,o+v*l,a+d[1]*y*c+f[1]*m*u];[[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],[[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,1]],[[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]]].forEach((y,v)=>{v===3&&s.nobot||je(i,y.map(m=>h(...m)),s)})}function wn(i,t,e,n,s,r,o,a,c,l){let u=i.n,d=(r-o)/Math.max(.01,s-n);for(let f=0;f<=a;f++){let h=f/a*Math.PI*2,p=Math.cos(h),y=Math.sin(h),v=(a-f)/a*Math.PI*2*Math.max(r,o),m=new j(p,d,y).normalize();i.v({position:[t+p*r,n,e+y*r],normal:[m.x,m.y,m.z],uv:[v,c.v0||0],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??Ee.gen}),i.v({position:[t+p*o,s,e+y*o],normal:[m.x,m.y,m.z],uv:[v,(c.v0||0)+s-n],aCol:c.col,aPar:c.par||[0,.7,0,0],aSty:c.sty??Ee.gen})}for(let f=0;f<a;f++){let h=u+f*2;i.quad(h,h+1,h+3,h+2)}l&&je(i,Array.from({length:a},(f,h)=>{let p=h/a*Math.PI*2;return[t+Math.cos(p)*o,s,e+Math.sin(p)*o]}),{...c,up:1})}function ci(i,t,e,n=[1,1,1]){let s=new j(...t[0]),r=new j(...t[1]),o=new j(...t[2]),a=r.sub(s).cross(o.sub(s)).normalize(),c=t;a.y<-.01&&(a.negate(),c=[...t].reverse());let l=i.n;for(let u of c)i.v({position:u,normal:[a.x,a.y,a.z],aTyp:e,aCol:n});for(let u=1;u<c.length-1;u++)i.tri(l,l+u,l+u+1)}var Gt=(i,t)=>[i[0],t,i[1]];function Mo(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[(s+e-1)%e],o=i[s],a=i[(s+1)%e],c=_i(r,o),l=_i(o,a),u=t[(s+e-1)%e],d=t[s],f=dt(o,c,-u),h=dt(o,l,-d),p=bn(We(o,r)),y=bn(We(a,o)),v=p[0]*y[1]-p[1]*y[0];if(Math.abs(v)<.001){n.push(f);continue}let m=We(h,f),A=(m[0]*y[1]-m[1]*y[0])/v;n.push(dt(f,p,A))}return n}function ph(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=t[r],a=i[r];if(!o){s.push(a);continue}let c=dt(a,bn(We(i[(r+n-1)%n],a)),o),l=dt(a,bn(We(i[(r+1)%n],a)),o);for(let u=0;u<=e;u++){let d=u/e;s.push(ke(ke(c,a,d),ke(a,l,d),d))}}return s}var Gr=(i,t,e)=>{let n=-1e9,s=0,r=i.pts,o=i.nrm;for(let a=0;a<r.length;a++){let c=(t-r[a][0])*o[a][0]+(e-r[a][1])*o[a][1];c>n&&(n=c,s=a)}return i.k=s,n};function Yn(i,t){let e={pts:i,nrm:i.map((r,o)=>_i(r,i[(o+1)%i.length])),...t},n=i.map(r=>r[0]),s=i.map(r=>r[1]);return e.bb=[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)],e}var wo=class i{constructor(t){this.c=t,this.m=new Map}add(t,e,n){let s=this.c;for(let r=Math.floor((e[0]-n)/s);r<=Math.floor((e[2]+n)/s);r++)for(let o=Math.floor((e[1]-n)/s);o<=Math.floor((e[3]+n)/s);o++){let a=r*4096+o;this.m.has(a)||this.m.set(a,[]),this.m.get(a).push(t)}}at(t,e){return this.m.get(Math.floor(t/this.c)*4096+Math.floor(e/this.c))||i.E}};wo.E=[];var df=["#c9a36a","#b0705a","#d8c39a","#8f9a86","#c98a63","#9a5a4a","#d9cdb8","#7d8d97","#c2a88c","#b8bfae","#d2a24f","#94625a"].map(ze),Va=["#8c5140","#744435","#966350","#64483e"].map(ze),Uv=[[Ee.tile,ze("#7a3b2a")],[Ee.tile,ze("#3b3a3e")],[Ee.metal,ze("#3e4448")],[Ee.metal,ze("#5f8f7c")],[Ee.tile,ze("#5b2f26")]],Nv=["#d9dbdd","#1c1f24","#5e646c","#7a1f1c","#274a6b","#c9c4b8","#2f4a3c"].map(ze);function mf(){let i={polys:[],slabs:[],lamps:[],trees:[],parked:[],chunks:new Map,signs:new Ke(Dv),surf:new Ke(ff),marks:new Ke(ff),glow:[],places:[],bulbs:[],posts:bo()},t=(g,x)=>[g*Cv+13*Math.sin(x*.9+g*.45)+7*Math.sin(x*1.7),x*mh+15*Math.sin(g*.72+.6)+8*Math.sin(g*1.5+x*.8)];i.node=t;let e=g=>[7,6.5,6,8.5,7,9.5,9][g],n=g=>[6.5,7.5,6,6.5,6,7.5,6,7.5,6,6.5][g],s=(g,x)=>g>=0&&g<=yi&&x>=0&&x<=Ze,r=(g,x)=>s(g,x)&&s(g+1,x)&&!(x===3&&g===0)?e(x):0,o=(g,x)=>s(g,x)&&s(g,x+1)?n(g):0;Object.assign(i,{hE:r,vE:o});let a=(g,x)=>{let E=(g+2>>1)+","+(x+2>>1);return i.chunks.has(E)||i.chunks.set(E,bo()),i.chunks.get(E)},c=g=>g.detail||(g.detail=bo());function l(){let g=Qn();return g<.55?{sty:Ee.plaster,col:vs(df),bay:jn(2.3,3),fh:3.6,floors:4+(Qn()*2|0),gf:4.4}:g<.78?{sty:Ee.brick,col:vs(Va),bay:jn(2.4,3.1),fh:3.4,floors:4+(Qn()*3|0),gf:4.2}:g<.9?{sty:Ee.funkis,col:vs([ze("#d8d6cf"),ze("#b9bdb9"),ze("#cbb892")]),bay:3.2,fh:3.2,floors:5+(Qn()*2|0),gf:4}:{sty:Ee.glass,col:vs([ze("#33414a"),ze("#4a4038"),ze("#2c3338")]),bay:1.5,fh:3.5,floors:6+(Qn()*2|0),gf:4.4}}function u(g,x,E,N,P,k,Y){let L=Math.floor(Qn()*900)+1,G=k.gf+k.fh*k.floors,R=.1,B={...k,seed:L,base:R},q=_i(x,E),X=ts(We(E,x)),st=k.sty===Ee.glass||k.sty===Ee.funkis;qn(g,x,E,R,R+G,B);let ht={sty:k.sty===Ee.brick?Ee.blindBrick:Ee.blind,col:k.col.map(W=>W*.8),seed:L};Y?qn(g,E,P,R,R+G,ht):qn(g,E,N,R,R+G,ht),Y||qn(g,N,P,R,R+G,{...B,seed:L+2e3}),qn(g,P,x,R,R+G,ht);let U=R+G,w=bn(We(E,x)),z=ke(x,E,.5),V=k.col.map(W=>Math.min(1,W*1.15+.04)),Z=(W,T,et,nt)=>Xn(g,[z[0]+q[0]*et*.5,W,z[1]+q[1]*et*.5],w,[X/2+(st?0:.06),T/2,et/2],{col:nt,par:[0,.8,0,0]});st?Z(U+.25,.5,.06,[.12,.12,.13]):(Z(U-.2,.55,.5,V),Z(U-.65,.2,.28,V),Z(R+k.gf-.02,.22,.2,V));let $=vs(Uv),Q=jn(3.2,5);if(Y){let W=dt(z,q,-1.2),T=Math.min(2.6,X*.34),et=V;wn(g,W[0],W[1],R+k.gf+k.fh,U+2.6,T,T,14,{sty:k.sty,col:et,par:[T*2*Math.PI/8,k.fh,9,L],v0:k.gf+k.fh}),wn(g,W[0],W[1],R+k.gf+k.fh-1.4,R+k.gf+k.fh,.4,T,14,{col:et});let nt=ze("#4f8f7a"),yt={sty:Ee.metal,col:nt,par:[.6,.5,0,0]};wn(g,W[0],W[1],U+2.6,U+3,T+.3,T+.3,14,{col:et},!0),wn(g,W[0],W[1],U+3,U+5,T+.15,T*.72,14,yt),wn(g,W[0],W[1],U+5,U+7.6,T*.72,.1,14,yt),wn(g,W[0],W[1],U+7.4,U+10,.06,.03,6,{col:[.4,.35,.2],par:[1,.4,0,0]});let bt=Gt(ke(z,P,.45),U+Q),Bt={sty:$[0],col:$[1],up:1};je(g,[Gt(x,U),Gt(E,U),bt],Bt),je(g,[Gt(E,U),Gt(P,U),bt],Bt),je(g,[Gt(P,U),Gt(x,U),bt],Bt)}else if(st){je(g,[Gt(x,U),Gt(E,U),Gt(N,U),Gt(P,U)],{col:[.16,.16,.17],up:1,par:[0,.9,0,0]});let W=ke(z,ke(P,N,.5),.5);Xn(g,[W[0],U+1.2,W[1]],w,[X*.22,1.2,2.4],{col:[.3,.31,.32],par:[.3,.6,0,0]})}else{let W=Gt(ke(x,P,.5),U+Q),T=Gt(ke(E,N,.5),U+Q),et={sty:$[0],col:$[1],up:1},nt=dt(x,q,.35),yt=dt(E,q,.35);je(g,[Gt(nt,U+.02),Gt(yt,U+.02),T,W],et),je(g,[Gt(P,U),Gt(N,U),T,W],et),je(g,[Gt(x,U),W,Gt(P,U)],{col:ht.col,sty:ht.sty}),je(g,[Gt(N,U),T,Gt(E,U)],{col:ht.col,sty:ht.sty});let bt=Math.floor(X/5);for(let F=0;F<bt;F++)if(Qn()<.8){let C=dt(dt(x,w,(F+.5)*X/bt),q,-1.5),ct=dt(C,w,-.75),wt=dt(C,w,.75),J=dt(C,q,-2.2),rt={sty:Ee.funkis,col:V,bay:1.5,fh:1.7,floors:1,seed:L+F+4e3},St=dt(ct,q,.5),xt=dt(wt,q,.5);qn(g,St,xt,U+.5,U+2.2,rt);let Et=dt(ct,q,-2),Rt=dt(wt,q,-2);qn(g,xt,Rt,U+.5,U+2.2,ht),qn(g,Et,St,U+.5,U+2.2,ht);let _t=Gt(dt(C,q,.65),U+2.95),it=Gt(J,U+2.95);je(g,[Gt(dt(St,q,.1),U+2.2),_t,it,Gt(Et,U+2.2)],et),je(g,[Gt(dt(xt,q,.1),U+2.2),_t,it,Gt(Rt,U+2.2)],et),je(g,[Gt(St,U+2.2),Gt(xt,U+2.2),Gt(dt(C,q,.5),U+2.95)].reverse(),{col:V})}let Bt=ke(x,P,.5),Ut=dt(Bt,w,X*jn(.2,.8));Xn(g,[Ut[0],U+Q+.5,Ut[1]],w,[.6,1.2,.45],{sty:Ee.blindBrick,col:Va[1]})}let mt=c(g);if(!Y&&(k.sty===Ee.glass||d(L)<.62)){if(Qn()<.75)f(dt(z,q,.14),w,q,R+k.gf-.62,Math.min(X*.7,5.2),.62);else{let W=dt(dt(x,w,X*jn(.25,.75)),q,.75);f(W,q,[-w[0],-w[1]],4.3,1.3,.3,!0),f(W,[-q[0],-q[1]],w,4.3,1.3,.3,!0,i.signs.lastS)}if(i.glow.push([z[0]+q[0]*2.2,z[1]+q[1]*2.2,X*.42,[1,.62,.32],.42]),Qn()<.4){let W=dt(x,w,.6),T=dt(E,w,-.6),et=vs([ze("#8c2f22"),ze("#24463d"),ze("#c8b590"),ze("#26364d")]);je(mt,[Gt(dt(W,q,.1),3.6),Gt(dt(T,q,.1),3.6),Gt(dt(T,q,1.4),2.75),Gt(dt(W,q,1.4),2.75)],{col:et,up:1,par:[0,.95,0,0]}),je(mt,[Gt(dt(W,q,.1),3.58),Gt(dt(T,q,.1),3.58),Gt(dt(T,q,1.4),2.73),Gt(dt(W,q,1.4),2.73)],{col:et.map(nt=>nt*.5),up:-1,par:[0,.95,0,0]})}}if(!Y&&!st&&Qn()<.45){let W=Math.max(1,Math.round(X/k.bay)),T=X/W,et=Qn()*W|0;for(let nt=1;nt<k.floors;nt++){let yt=dt(dt(x,w,(et+.5)*T),q,.5),bt=R+k.gf+k.fh*nt+.2;Xn(mt,[yt[0],bt,yt[1]],w,[1.1,.09,.5],{col:V});for(let Ut of[-1,1])Xn(mt,[yt[0]+w[0]*Ut*1.05,bt+.55,yt[1]+w[1]*Ut*1.05],w,[.03,.5,.48],{col:[.02,.02,.022],par:[.5,.5,0,0]});let Bt=dt(yt,q,.47);for(let Ut=-4;Ut<=4;Ut++)Xn(mt,[Bt[0]+w[0]*Ut*.26,bt+.52,Bt[1]+w[1]*Ut*.26],w,[.018,.5,.018],{col:[.02,.02,.022],par:[.5,.5,0,0],nobot:!0});Xn(mt,[Bt[0],bt+1.03,Bt[1]],w,[1.1,.03,.03],{col:[.02,.02,.022],par:[.5,.5,0,0]})}}return G}let d=g=>{let x=Math.sin(g*91.17)*43758.5;return x-Math.floor(x)};function f(g,x,E,N,P,k,Y,L){let G=i.signs,R=L??Qn()*dh.length|0;G.lastS=R;let B=R%2*.5,q=1-(R>>1)/12,X=q-1/12,st=[E[0],0,E[1]],ht=jn(.7,1.3),U=P/2,w=(V,Z)=>Y?[g[0]+x[0]*Z*k,N-V*U,g[1]+x[1]*Z*k]:[g[0]+x[0]*V*U,N+Z*k/2,g[1]+x[1]*V*U],z=G.v({position:w(1,-1),normal:st,uv:[B,X],aK:ht});G.v({position:w(-1,-1),normal:st,uv:[B+.5,X],aK:ht}),G.v({position:w(-1,1),normal:st,uv:[B+.5,q],aK:ht}),G.v({position:w(1,1),normal:st,uv:[B,q],aK:ht}),G.quad(z,z+1,z+2,z+3)}let h=(g,x)=>x===Ze-1&&g>=4&&g<=6?"barcode":g===2&&x===Ze-1?"radhus":g===0&&(x===2||x===3)?"palace":g===5&&x===1||g===7&&x===3||g===3&&x===3?"park":"block",p=[];for(let g=-1;g<Ze;g++)for(let x=-1;x<=yi;x++){let E=[t(x,g),t(x+1,g),t(x+1,g+1),t(x,g+1)];x===-1&&(E[0]=[E[1][0]-62,E[1][1]],E[3]=[E[2][0]-62,E[2][1]]),x===yi&&(E[1]=[E[0][0]+62,E[0][1]],E[2]=[E[3][0]+62,E[3][1]]),g===-1&&(E[0]=[E[3][0],E[3][1]-62],E[1]=[E[2][0],E[2][1]-62]),g===-1&&x===-1&&(E[2]=dt(E[2],[-9,-9])),g===-1&&x===yi&&(E[3]=dt(E[3],[9,-9]));let N=[r(x,g),o(x+1,g),r(x,g+1),o(x,g)];p.push({i:x,j:g,q:E,w:N,k:s(x,g)&&s(x+1,g+1)?h(x,g):"block"})}for(let g of p){let{i:x,j:E,w:N}=g,P=a(x,E),k=Mo(g.q,N),Y=X=>N[(X+3)%4]>0&&N[X]>0,L=ph(k,[0,1,2,3].map(X=>Y(X)?6.5:0),6);g.slab=k;let G=g.k==="park"||g.k==="palace"?an.grass:an.paving,R=ph(Mo(k,N.map(X=>X?.32:0)),[0,1,2,3].map(X=>Y(X)?6.25:0),6),B=[0,1].map(X=>k.reduce((st,ht)=>st+ht[X],0)/4);if(G===an.grass){let X=ph(Mo(k,N.map(st=>st?3.6:0)),[0,1,2,3].map(st=>Y(st)?6:0),6);for(let st=0;st<R.length;st++){let ht=(st+1)%R.length;ci(i.surf,[Gt(R[st],.13),Gt(R[ht],.13),Gt(X[ht],.13),Gt(X[st],.13)],an.paving)}ci(i.surf,X.map(st=>Gt(st,.13)),an.grass)}else ci(i.surf,R.map(X=>Gt(X,.13)),G);for(let X=0;X<L.length;X++){let st=(X+1)%L.length,ht=L[X],U=L[st];ci(i.surf,[Gt(ht,.13),Gt(U,.13),Gt(R[st],.13),Gt(R[X],.13)],an.kerb);let w=_i(ht,U),z=i.surf.n;for(let[V,Z]of[[U,0],[ht,0],[ht,.13],[U,.13]])i.surf.v({position:Gt(V,Z),normal:[w[0],0,w[1]],aTyp:an.kerb,aCol:[1,1,1]});i.surf.quad(z,z+1,z+2,z+3)}i.slabs.push(Yn(L));let q=Mo(k,N.map(X=>X?uf:0));if(g.inn=q,g.ctr=B,g.k==="block"){let X=[0,1,2,3].map(w=>Y(w)?jn(9,11):0),st=12.5,ht=Mo(q,N.map(w=>w?st:0)),U=[];for(let w=0;w<4;w++){let z=q[w],V=q[(w+1)%4],Z=bn(We(V,z)),$=dt(z,Z,X[w]),Q=dt(V,Z,-X[(w+1)%4]);if(X[w]){let nt=bn(We(q[(w+3)%4],z)),yt=dt(z,nt,X[w]),bt=l();bt.sty!==Ee.brick&&(bt={sty:Ee.plaster,col:vs(df),bay:2.5,fh:3.6,floors:5,gf:4.4}),u(P,yt,$,$,ht[w],bt,!0),U.push(yt)}if(U.push($),X[(w+1)%4]===0&&U.push(Q),!N[w])continue;let mt=ht[w],H=ht[(w+1)%4],W=ts(We(Q,$)),T=Math.max(1,Math.round(W/jn(14,19))),et=[0];for(let nt=1;nt<T;nt++)et.push((nt+jn(-.18,.18))/T);et.push(1);for(let nt=0;nt<T;nt++)u(P,ke($,Q,et[nt]),ke($,Q,et[nt+1]),ke(mt,H,et[nt+1]),ke(mt,H,et[nt]),l())}i.polys.push(Yn(U.filter((w,z)=>ts(We(w,U[(z+1)%U.length]))>.05),{top:26,solid:!0}))}if(g.k==="barcode"){let[X,st,ht,U]=q,w=3;for(let z=0;z<w;z++){let V=(z+.04)/w,Z=(z+.72+.1*d(x*3+z))/w,$=[52,66,44,72,58,40,63,49,69][((x-4)*3+z)%9],Q=[ke(X,st,V),ke(X,st,Z),ke(U,ht,Z),ke(U,ht,V)],mt=vs([ze("#e6e4df"),ze("#1d1e21"),ze("#6b4030"),ze("#d4d2cc"),ze("#3b4a55")]),H={sty:z%3===1?Ee.glass:Ee.barcode,col:mt,bay:1.35,fh:3.7,floors:$/3.7|0,seed:5e3+x*10+z,base:.1};for(let nt=0;nt<4;nt++)qn(P,Q[nt],Q[(nt+1)%4],.1,$,H);je(P,Q.map(nt=>Gt(nt,$)),{col:[.2,.2,.2],up:1,par:[0,.9,0,0]});let W=ke(ke(Q[0],Q[1],.5),ke(Q[2],Q[3],.5),.5);Xn(P,[W[0],$+1.6,W[1]],bn(We(Q[1],Q[0])),[5,1.6,9],{col:[.25,.26,.28],par:[.4,.5,0,0]}),i.polys.push(Yn(Q,{top:$,solid:!0}));let T=_i(Q[2],Q[3]),et=ke(Q[2],Q[3],.5);i.glow.push([et[0]+T[0]*3,et[1]+T[1]*3,9,[1,.75,.5],.5])}}if(g.k==="radhus"){let X=bn(We(q[1],q[0])),st=[-X[1],X[0]],ht=dt(B,st,-8),U=(V,Z,$,Q,mt,H,W)=>{let T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([et,nt])=>dt(dt(ht,X,V+et*$),st,Z+nt*Q));for(let et=0;et<4;et++)qn(P,T[et],T[(et+1)%4],.1,mt,{sty:H,col:Va[0],bay:W,fh:4,floors:mt/4|0,seed:7e3+V,base:.1});return je(P,T.map(et=>Gt(et,mt)),{col:[.18,.1,.08],up:1}),i.polys.push(Yn(T,{top:mt,solid:!0})),T};U(0,6,15,12,21,Ee.brick,3),U(-22,-4,8.5,13,58,Ee.brick,4.2),U(22,-4,8.5,13,62,Ee.brick,4.2);let w=dt(dt(ht,X,22),st,9.2);wn(P,0,0,0,0,0,0,3,{col:[0,0,0]});let z=Array.from({length:28},(V,Z)=>{let $=Z/28*6.283;return[w[0]+X[0]*Math.cos($)*4.6,50+Math.sin($)*4.6,w[1]+X[1]*Math.cos($)*4.6]});je(P,z,{col:ze("#ffd9a0"),sty:Ee.emi,par:[.55,0,0,0]});for(let[V,Z,$]of[[1,3.8,.16],[2.5,2.6,.22]]){let Q=[Math.cos(V),Math.sin(V)],mt=[-Q[1],Q[0]],H=dt(w,st,.06),W=(T,et)=>[H[0]+X[0]*(Q[0]*et+mt[0]*T),50+Q[1]*et+mt[1]*T,H[1]+X[1]*(Q[0]*et+mt[0]*T)];je(P,[W(-$,-.5),W($,-.5),W($,Z),W(-$,Z)],{col:[.01,.01,.01]})}i.places.push(["R\xE5dhuset",ht[0],ht[1],48]);for(let V of[-1,1])for(let Z=0;Z<2;Z++)i.trees.push([...dt(dt(B,X,V*(30-Z*12)),st,27),1])}if(g.k==="park"){let X=bn(We(q[1],q[0])),st=[-X[1],X[0]],ht=x===5;for(let[U,w]of[[X,st],[st,X]]){let z=dt(B,U,-60),V=dt(B,U,60);kv(i,q,z,V,w,2.4)}for(let U=0;U<26;U++){let w=dt(dt(B,X,jn(-36,36)),st,jn(-29,29)),z=We(w,B),V=Math.abs(z[0]*X[0]+z[1]*X[1]),Z=Math.abs(z[0]*st[0]+z[1]*st[1]);V>5&&Z>5&&i.trees.every($=>Math.hypot($[0]-w[0],$[1]-w[1])>6)&&i.trees.push([...w,jn(.85,1.35)])}if(wn(P,B[0],B[1],.13,.9,3.4,3.2,24,{col:[.36,.35,.34]},!0),wn(P,B[0],B[1],.9,1.7,2.1,1.9,24,{col:[.36,.35,.34]},!0),ht)for(let U=0;U<9;U++)wn(P,B[0],B[1],1.7+U*1.3,3+U*1.3,1.05-U*.05+U%2*.12,1.05-U*.05,10,{col:[.42,.41,.4]},U===8);else wn(P,B[0],B[1],1.7,4.6,.7,.5,12,{col:[.3,.3,.3]},!0),wn(P,B[0],B[1],4.6,6.6,.45,.25,10,{col:ze("#4f8f7a"),par:[.7,.5,0,0]},!0);i.polys.push(Yn(Array.from({length:10},(U,w)=>[B[0]+Math.cos(w*.6283)*3.4,B[1]+Math.sin(w*.6283)*3.4]),{top:14})),i.places.push([ht?"Vigelandsparken":x===3?"Studenterlunden":"Sofienbergparken",B[0],B[1],34])}}{let g=t(0,3),x=t(1,3),E=bn(We(x,g)),N=[-E[1],E[0]],P=dt(g,E,41),k=a(0,3),Y=ze("#e3c98d"),L=(R,B,q,X,st,ht={})=>{let U=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Q,mt])=>dt(dt(P,E,R+Q*q),N,B+mt*X));for(let Q=0;Q<4;Q++)qn(k,U[Q],U[(Q+1)%4],.1,st,{sty:Ee.palace,col:Y,bay:3,fh:4.6,floors:3,seed:8001,base:.1,...ht});let w=2.4,z=U.map(Q=>Gt(Q,st)),V=Gt(dt(dt(P,E,R),N,B-X+q),st+w),Z=Gt(dt(dt(P,E,R),N,B+X-q),st+w),$={sty:Ee.metal,col:ze("#50565a"),up:1};je(k,[z[0],z[1],V],$),je(k,[z[1],z[2],Z,V],$),je(k,[z[2],z[3],Z],$),je(k,[z[3],z[0],V,Z],$);for(let Q=0;Q<4;Q++){let mt=U[Q],H=U[(Q+1)%4],W=bn(We(H,mt)),T=ke(mt,H,.5),et=_i(mt,H);Xn(k,[T[0]+et[0]*.3,st-.2,T[1]+et[1]*.3],W,[ts(We(H,mt))/2+.5,.4,.4],{col:[.75,.7,.6]})}i.polys.push(Yn(U,{top:st+2,solid:!0}))};L(-8,0,8,42,15),L(-16,-34,14,8,15),L(-16,34,14,8,15);for(let R=-3;R<=3;R++){let B=dt(dt(P,E,5),N,R*3);wn(k,B[0],B[1],5,14,.55,.48,12,{col:[.78,.74,.66]})}{let R=dt(P,E,2.8);Xn(k,[R[0],2.6,R[1]],E,[3,2.5,11],{col:[.72,.68,.58]}),Xn(k,[R[0],14.6,R[1]],E,[3,.7,11],{col:[.78,.74,.66]});let B=dt(P,E,5.8),q=[dt(B,N,-11),dt(B,N,11)];je(k,[Gt(q[0],15.3),Gt(q[1],15.3),Gt(B,18.6)].reverse(),{col:[.78,.74,.66]}),je(k,[Gt(q[0],15.3),Gt(B,18.6),Gt(P,18.6),Gt(dt(P,N,-11),15.3)],{sty:Ee.metal,col:ze("#50565a"),up:1}),je(k,[Gt(q[1],15.3),Gt(B,18.6),Gt(P,18.6),Gt(dt(P,N,11),15.3)],{sty:Ee.metal,col:ze("#50565a"),up:1}),i.polys.push(Yn([[-1,-1],[1,-1],[1,1],[-1,1]].map(([X,st])=>dt(dt(P,E,3+X*3),N,st*11)),{top:19,solid:!0}))}ci(i.marks,[dt(dt(P,E,6),N,-24),dt(dt(P,E,46),N,-9),dt(dt(P,E,46),N,9),dt(dt(P,E,6),N,24)].map(R=>Gt(R,.16)),an.cobble,[1.25,1.1,.92]);let G=dt(P,E,27);wn(k,G[0],G[1],.13,3.6,1.8,1.4,4,{col:[.34,.33,.32]},!0),wn(k,G[0],G[1],3.6,5.6,.55,.7,8,{col:ze("#4f8f7a"),par:[.7,.5,0,0]},!0),i.polys.push(Yn(Array.from({length:8},(R,B)=>[G[0]+Math.cos(B*.785)*1.8,G[1]+Math.sin(B*.785)*1.8]),{top:6}));for(let R=0;R<90;R++){let B=jn(-32,44),q=jn(-72,72);if(B>2&&Math.abs(q)<28||Math.abs(q)<48&&B<6)continue;let X=dt(dt(P,E,B),N,q);Fv(p,X,5)&&i.trees.every(st=>Math.hypot(st[0]-X[0],st[1]-X[1])>6.5)&&i.trees.push([...X,jn(.9,1.5)])}for(let R of[-36,-24,-13,13,24,36]){let B=dt(dt(P,E,9),N,R);i.glow.push([B[0],B[1],13,[1,.78,.5],.85])}for(let R of[-1,1])for(let B of[16,34])pf(i,dt(dt(P,E,B),N,R*15),[-N[0]*R,-N[1]*R]);i.places.push(["Slottet",dt(P,E,16)[0],dt(P,E,16)[1],46])}let y=[];for(let g=0;g<=yi;g++){let x=t(g,Ze),E=t(Math.max(0,g-1),Ze),N=t(Math.min(yi,g+1),Ze),P=_i(N,E);y.push([dt(x,P,e(Ze)),dt(x,P,e(Ze)+27)])}{let g=y[0],x=y[yi];y.unshift([[g[0][0]-60,g[0][1]],[g[1][0]-60,g[1][1]]]),y.push([[x[0][0]+60,x[0][1]],[x[1][0]+60,x[1][1]]])}i.coast=y;for(let g=0;g<y.length-1;g++){let[x,E]=y[g],[N,P]=y[g+1],k=bn(We(E,x)),Y=bn(We(P,N)),L=6;for(let B=0;B<L;B++){let q=B/L,X=(B+1)/L,st=ke(x,E,q),ht=ke(N,P,q),U=ke(N,P,X),w=ke(x,E,X);ci(i.surf,[Gt(st,.13),Gt(ht,.13),Gt(U,.13),Gt(w,.13)],B===0||B===L-1?an.kerb:an.paving)}for(let[B,q,X,st,ht]of[[x,N,0,.13,an.kerb],[P,E,-5,.13,an.quay]]){let U=_i(B,q),w=i.surf.n,z=ht===an.kerb?[q,B]:[q,B],V=(ht===an.kerb,U);for(let[Z,$]of[[z[0],X],[z[1],X],[z[1],st],[z[0],st]])i.surf.v({position:Gt(Z,$),normal:[V[0],0,V[1]],aTyp:ht,aCol:[1,1,1]});i.surf.quad(w,w+1,w+2,w+3)}ci(i.surf,[Gt(E,-2.7),Gt(P,-2.7),Gt(dt(P,Y,60),-9),Gt(dt(E,k,60),-9)],an.seabed),i.slabs.push(Yn([x,N,P,E]));let G=ts(We(P,E)),R=Math.floor(G/9);for(let B=0;B<R;B++){let q=dt(ke(E,P,(B+.5)/R),k,-.7);wn(i.posts,q[0],q[1],.13,.62,.16,.2,8,{col:[.03,.03,.032],par:[.6,.5,0,0]},!0)}}i.land=(g,x)=>{for(let E=0;E<y.length-1;E++){let N=y[E][1],P=y[E+1][1];if(g>=N[0]&&g<=P[0])return x<N[1]+(P[1]-N[1])*(g-N[0])/(P[0]-N[0])}return x<y[0][1][1]},i.minX=t(0,3)[0]-60,i.maxX=t(yi,3)[0]+60;for(let g of[0,1]){let x=t(g?yi:0,Ze),E=t(g?yi:0,Ze-1),N=x[0]+(g?15:-60),P=a(g?yi:-1,Ze),k=[[N,x[1]-12],[N+45,x[1]-12],[N+45,x[1]+33],[N,x[1]+33]];for(let Y=0;Y<4;Y++)qn(P,k[Y],k[(Y+1)%4],.1,16,{sty:Ee.brick,col:Va[2],bay:3.4,fh:4,floors:4,seed:9e3+g,base:.1});je(P,k.map(Y=>Gt(Y,16)),{col:[.2,.18,.17],up:1}),i.polys.push(Yn(k,{top:16,solid:!0}))}i.patches=[];{let g=y[6][1],x=y[7][1],E=bn(We(x,g)),N=[-E[1],E[0]],P=dt(ke(g,x,.5),N,-1.5),k=a(5,Ze),Y=(st,ht)=>dt(dt(P,E,st),N,ht),L=(st,ht,U)=>Gt(Y(st,ht),U),G=ze("#ece9e2");i.opera={o:P,u:E,v:N};let R=(st,ht,U,w,z,V,Z=6)=>{i.patches.push({x0:st,x1:ht,z0:U,z1:w,h0:z,k:(V-z)/(w-U)});let $=Math.max(2,Math.round((ht-st)/8));for(let Q=0;Q<Z;Q++)for(let mt=0;mt<$;mt++){let H=Q/Z,W=(Q+1)/Z,T=st+(ht-st)*mt/$,et=st+(ht-st)*(mt+1)/$,nt=bt=>z+(V-z)*bt,yt=bt=>U+(w-U)*bt;ci(i.surf,[L(T,yt(H),nt(H)),L(et,yt(H),nt(H)),L(et,yt(W),nt(W)),L(T,yt(W),nt(W))],an.marble)}},B=9.13;R(-20,20,0,20,.14,.14,3),R(-46,-20,0,46,.14,B),R(20,46,0,46,.14,B),R(-46,46,46,62,B,B,2),R(-20,20,20,46,B+.02,B+.02,3),R(-46,46,62,110,B,-4,8);let q=(st,ht)=>{let U=[L(st,0,-5),L(st,110,-5),L(st,62,B),L(st,46,B),L(st,0,.14)],w=[E[0]*ht,0,E[1]*ht],z=i.surf.n;for(let V of ht<0?U:[...U].reverse())i.surf.v({position:V,normal:w,aTyp:an.marble,aCol:[.9,.9,.9]});for(let V=1;V<4;V++)i.surf.tri(z,z+V,z+V+1)};q(-46,-1),q(46,1);for(let st of[-1,1]){let ht=Y(20*st,20),U=Y(20*st,46);st<0?qn(k,ht,U,.1,B,{sty:Ee.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1}):qn(k,U,ht,.1,B,{sty:Ee.glass,col:[.5,.5,.48],bay:1.6,fh:9,floors:1,seed:8600,base:.1})}qn(k,Y(-20,20),Y(20,20),.1,B-.9,{sty:Ee.glass,col:[.45,.46,.46],bay:1.7,fh:8.4,floors:1,seed:8600,base:.1});{let st=Y(0,19.2);Xn(k,[st[0],B-.42,st[1]],E,[20,.45,1.4],{col:G,par:[0,.35,0,0]})}let X=[[-15,30],[15,30],[15,58],[-15,58]].map(st=>Y(...st));for(let st=0;st<4;st++)qn(k,X[st],X[(st+1)%4],B,B+12,{sty:Ee.metal,col:ze("#c9cbcc"),seed:1});je(k,X.map(st=>Gt(st,B+12)),{col:G,up:1}),i.polys.push(Yn(X,{top:B+12,bot:B-1,solid:!0}));{let st=Y(0,12);i.glow.push([st[0],st[1],16,[1,.7,.4],.9]),i.places.push(["Operahuset",Y(0,30)[0],Y(0,30)[1],52])}{let st=y[8][1],ht=y[9][1],U=bn(We(ht,st)),w=[-U[1],U[0]],z=dt(ke(st,ht,.42),w,-13),V=44,Z=a(8,Ze),$=[[-13,-8],[13,-8],[13,8],[-13,8]].map(([H,W])=>dt(dt(z,U,H),w,W));for(let H=0;H<4;H++)qn(Z,$[H],$[(H+1)%4],.1,V,{sty:Ee.barcode,col:ze("#a9b3b5"),bay:2.2,fh:1.6,floors:27,seed:8700,base:.1});let Q=$.map(H=>dt(H,U,5)),mt={sty:Ee.glass,col:ze("#8b989c"),par:[2.2,1.6,9,8701]};for(let H=0;H<4;H++){let W=(H+1)%4;je(Z,[Gt($[W],V),Gt($[H],V),Gt(Q[H],V+16),Gt(Q[W],V+16)],mt)}je(Z,Q.map(H=>Gt(H,V+16)),{col:[.3,.3,.3],up:1}),i.polys.push(Yn($,{top:V,solid:!0})),i.places.push(["MUNCH",z[0],z[1],34])}i.places.push(["Barcode",t(5,Ze-1)[0],t(5,Ze-1)[1]+42,60])}let v=40;{let g=i.minX-v,x=i.maxX+v,E=t(4,0)[1]-110,N=24;for(let P=g;P<x;P+=N)for(let k=E;k<Ze*mh+60;k+=N){let Y=[[P,k],[P+N,k],[P+N,k+N],[P,k+N]];if(Y.every(G=>!i.land(G[0],G[1]+14)))continue;let L=Y.map(G=>{let R=G[1];for(let B=0;B<y.length-1;B++){let q=y[B][0],X=y[B+1][0];G[0]>=q[0]&&G[0]<=X[0]&&(R=Math.min(R,q[1]+(X[1]-q[1])*(G[0]-q[0])/(X[0]-q[0])+4))}return[G[0],R]});ci(i.surf,[L[0],L[1],L[2],L[3]].map(G=>Gt(G,0)),an.asphalt)}}let m=(g,x,E,N,P,k)=>{let Y=_i(g,x);ci(i.marks,[dt(g,Y,E),dt(x,Y,E),dt(x,Y,-E),dt(g,Y,-E)].map(L=>Gt(L,N)),P,k)},A=new Set,M=(g,x)=>[g,x].sort().join("|"),_=[];for(let g=1;g<8;g++)_.push([g,1]);for(let g=1;g<4;g++)_.push([8,g]);for(let g=8;g>1;g--)_.push([g,4]);for(let g=4;g>1;g--)_.push([1,g]);_.forEach((g,x)=>A.add(M(g+"",_[(x+1)%_.length]+"")));let S=i.edges=[];for(let g=0;g<=Ze;g++)for(let x=0;x<=yi;x++)x<yi&&r(x,g)&&S.push({a:[x,g],b:[x+1,g],w:r(x,g),row:g,name:Pv[g]}),g<Ze&&S.push({a:[x,g],b:[x,g+1],w:o(x,g),col:x,name:Iv[x]});for(let g of S){let x=t(...g.a),E=t(...g.b),N=ts(We(E,x)),P=bn(We(E,x)),k=_i(x,E);g.A=x,g.B=E,g.t=P,g.L=N;let Y=(g.row!==void 0?n(g.a[0]):e(g.a[1]))+7,L=(g.row!==void 0?n(g.b[0]):e(g.b[1]))+7;g.c0=Y,g.c1=L;let G=A.has(M(g.a+"",g.b+""));if(g.row===3){let q=Y-4.5,X=L-4.5,st=6;for(let ht=0;ht<st;ht++)m(dt(x,P,q+(N-q-X)*ht/st),dt(x,P,q+(N-q-X)*(ht+1)/st),g.w-.02,.012,an.cobble)}else{for(let q=Y+2;q<N-L-2;q+=7.5)G||m(dt(x,P,q),dt(x,P,Math.min(q+3.4,N-L)),.07,.014,an.mark);if(g.row===Ze||g.row===Ze-1)for(let q of[-1,1])m(dt(dt(x,P,Y),k,q*(g.w-.45)),dt(dt(E,P,-L),k,q*(g.w-.45)),.06,.014,an.mark)}for(let[q,X,st]of[[x,1,Y],[E,-1,L]]){let ht=dt(q,P,X*(st-2.2)),U=Math.floor(g.w*2/1);if((g.a[0]*7+g.a[1]*3+(X>0?1:2))%3&&g.row!==3)for(let z=0;z<U;z++){let V=dt(ht,k,(z+.5)/U*2*g.w-g.w);m(dt(V,P,-1.5),dt(V,P,1.5),.25,.016,an.mark)}let w=dt(q,P,X*(st+.1));ci(i.marks,[dt(dt(w,k,X*.1),P,-.2),dt(dt(w,k,X*(g.w-.3)),P,-.2),dt(dt(w,k,X*(g.w-.3)),P,.2),dt(dt(w,k,X*.1),P,.2)].map(z=>Gt(z,.015)),an.mark)}let R=Math.max(2,Math.round(N/27));for(let q=0;q<R;q++){let X=dt(x,P,(q+.5)*N/R);if(g.row===Ze||g.row===Ze-1||g.row===3)for(let ht of[-1,1]){let U=dt(X,k,ht*(g.w+.7));pf(i,U,[-k[0]*ht,-k[1]*ht])}else i.lamps.push([X[0],7.4,X[1],1]),i.bulbs.push([X[0],7.35,X[1],1]),Xn(i.posts,[X[0],7.62,X[1]],k,[.34,.14,.34],{col:[.03,.03,.03]}),Xn(i.posts,[X[0],8,X[1]],k,[g.w+uf,.014,.014],{col:[.02,.02,.02]})}if(!G&&g.row!==3&&g.row!==Ze){for(let q of[-1,1])for(let X=Y+5;X<N-L-5;X+=5.7)if(Qn()<.42){let st=dt(dt(x,P,X),k,q*(g.w-1.15)),ht=Math.atan2(P[0],P[1])+(q<0?0:Math.PI);i.parked.push([st[0],st[1],ht,vs(Nv),Qn()])}}if(g.row===3||g.row===Ze||g.col===1||g.col===5)for(let q of[-1,1])for(let X=Y+7;X<N-L-4;X+=13.5)g.row,i.trees.push([...dt(dt(x,P,X),k,q*(g.w+1.25)),jn(.7,.95)])}{let g=_.map(k=>t(...k)),x=g.length,E=[];for(let k=0;k<x;k++){let Y=g[(k+x-1)%x],L=g[k],G=g[(k+1)%x],R=bn(We(Y,L)),B=bn(We(G,L)),q=R[0]*B[0]+R[1]*B[1]<-.7,X=q?18:17,st=dt(L,R,X),ht=dt(L,B,X);for(let U=0;U<=10;U++){let w=U/10;E.push(ke(ke(st,L,w),ke(L,ht,w),w))}}let N=[];for(let k=0;k<E.length;k++){let Y=E[k],L=E[(k+1)%E.length],G=Math.max(1,Math.round(ts(We(L,Y))/8));for(let R=0;R<G;R++)N.push(ke(Y,L,R/G))}i.tram=N;let P=N.map((k,Y)=>{let L=N[(Y+N.length-1)%N.length],G=N[(Y+1)%N.length];return _i(L,G)});i.tramN=P;for(let k of[-1.75,1.75])for(let Y of[-.72,.72])for(let L=0;L<N.length;L++){let G=(L+1)%N.length,R=dt(N[L],P[L],k+Y),B=dt(N[G],P[G],k+Y),q=.045;ci(i.marks,[dt(R,P[L],q),dt(B,P[G],q),dt(B,P[G],-q),dt(R,P[L],-q)].map(X=>Gt(X,.017)),an.rail),ci(i.marks,[dt(R,P[L],.11),dt(B,P[G],.11),dt(B,P[G],q),dt(R,P[L],q)].map(X=>Gt(X,.013)),an.asphalt,[.35,.35,.35])}for(let k of[-1.75,1.75])for(let Y=0;Y<N.length;Y++){let L=(Y+1)%N.length,G=dt(N[Y],P[Y],k),R=dt(N[L],P[L],k),B=ke(G,R,.5),q=bn(We(R,G));Xn(i.posts,[B[0],5.9,B[1]],q,[ts(We(R,G))/2,.012,.012],{col:[.02,.02,.02]})}}i.lamps.push(...[-1,1].flatMap(g=>[8,30,52].map(x=>{let{o:E,u:N,v:P}=i.opera,k=dt(dt(E,N,g*45),P,x);return[k[0],.8+x*.17,k[1],.35]})));let b=new wo(16),I=new wo(16);for(let g of i.trees)i.polys.push(Yn(Array.from({length:6},(x,E)=>[g[0]+Math.cos(E*1.047)*.22,g[1]+Math.sin(E*1.047)*.22]),{top:6}));for(let g of i.parked){let x=[Math.sin(g[2]),Math.cos(g[2])],E=[x[1],-x[0]],N=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,Y])=>dt(dt([g[0],g[1]],x,Y*2.15),E,k*.88)),P=(N[1][0]-N[0][0])*(N[2][1]-N[0][1])-(N[1][1]-N[0][1])*(N[2][0]-N[0][0]);i.polys.push(Yn(P>0?N:N.reverse(),{top:1.4}))}for(let g of i.polys)b.add(g,g.bb,1.5);for(let g of i.slabs)I.add(g,g.bb,.5);let O=i.world={grip:1,dyn:[],patch(g,x,E){let{o:N,u:P,v:k}=i.opera,Y=g-N[0],L=x-N[1],G=Y*P[0]+L*P[1],R=Y*k[0]+L*k[1];if(G<-46||G>46||R<0||R>110)return null;let B=null,q=-99,X=null,st=99;for(let ht of i.patches)if(G>=ht.x0&&G<=ht.x1&&R>=ht.z0&&R<=ht.z1){let U=ht.h0+ht.k*(R-ht.z0);U<=E+.55?U>q&&(q=U,B=ht):U<st&&(st=U,X=ht)}return O.ph=B?q:st,B||X},height(g,x,E=0){if(O.patch(g,x,E))return O.ph;for(let N of I.at(g,x)){let P=Gr(N,g,x);if(P<0)return .13*gh(-P/.22,0,1)}return i.land(g,x)?0:-4},gradient(g,x,E){let N=O.patch(g,x,E);if(!N||!N.k)return[0,0];let P=i.opera.v;return[N.k*P[0],N.k*P[1]]},wallNormal(g,x,E,N,P){let k=0,Y=0;for(let G=0;G<16;G++){let R=G*.3927,B=Math.cos(R),q=Math.sin(R);O.height(g+B*.9,x+q*.9,E)-E<.55&&(k+=B,Y+=q)}let L=Math.hypot(k,Y);if(L<.1){let G=Math.hypot(N,P)||1;return[-N/G,-P/G]}return[k/L,Y/L]},car(g,x){let E=null,N=P=>{if(P.top>1.5||P.solid)return;let k=Gr(P,g,x);k<1.15&&(!E||k<E.d)&&(E={d:k})};for(let P of b.at(g,x))N(P);for(let P of O.dyn)Math.abs(P.cx-g)<6&&Math.abs(P.cz-x)<6&&N(P);return E},collide(g,x,E,N,P){let k=null,Y=(L,G,R)=>{if(P&&!L.solid&&L.top<=1.5||N>L.top-.3||L.bot!==void 0&&N<L.bot)return;let B=Gr(L,g,x);B<E&&(!k||E-B>k.depth)&&(k={nx:L.nrm[L.k][0],nz:L.nrm[L.k][1],depth:E-B,vx:G,vz:R,p:L})};for(let L of b.at(g,x))Y(L,0,0);for(let L of O.dyn)Math.abs(L.cx-g)<20&&Math.abs(L.cz-x)<20&&Y(L,L.vx,L.vz);return k},solid(g,x,E,N){for(let P of b.at(g,x))if(P.solid&&N<P.top&&!(P.bot!==void 0&&N<P.bot)&&Gr(P,g,x)<E)return!0;return!1}};return i.street=(g,x)=>{let E=null,N=14;for(let P of S){let k=g-P.A[0],Y=x-P.A[1],L=k*P.t[0]+Y*P.t[1];if(L<-4||L>P.L+4)continue;let G=Math.abs(k*P.t[1]-Y*P.t[0]);G<N&&(N=G,E=P)}return E&&E.name},i.cells=p,i.mkPoly=Yn,i.H=b,zv(i,p),i}function Fv(i,t,e){return i.some(n=>n.k==="palace"&&Gr(Yn(n.inn),t[0],t[1])<-e*.3)}function kv(i,t,e,n,s,r){let o=Yn(t),a=0,c=1,l=We(n,e);for(let f=0;f<4;f++){let h=o.nrm[f],p=o.pts[f],y=l[0]*h[0]+l[1]*h[1],v=(p[0]-e[0])*h[0]+(p[1]-e[1])*h[1];if(Math.abs(y)<1e-6)continue;let m=v/y;y>0?c=Math.min(c,m):a=Math.max(a,m)}let u=dt(e,l,a),d=dt(e,l,c);ci(i.marks,[dt(u,s,r),dt(d,s,r),dt(d,s,-r),dt(u,s,-r)].map(f=>Gt(f,.15)),an.paving)}function pf(i,t,e){let n=i.posts,s={col:[.025,.027,.03],par:[.7,.45,0,0]};wn(n,t[0],t[1],.1,.8,.11,.09,8,s),wn(n,t[0],t[1],.8,7.2,.07,.05,8,s);let r=dt(t,e,1.7),o=dt(t,e,.85);Xn(n,[o[0],7.2,o[1]],e,[.9,.035,.035],s),Xn(n,[r[0],7.2,r[1]],e,[.36,.06,.15],s),i.lamps.push([r[0],7.1,r[1],.8]),i.bulbs.push([r[0],7.12,r[1],.8])}function zv(i,t){let e=i.minX-30,n=i.maxX+30,s=i.node(4,0)[1]-95,r=Ze*mh+175,o=1024,a=768,c=(n-e)/o,l=(r-s)/a,u=new Float32Array(o*a*3),d=(S,b,I,O)=>{let g=Math.max(0,(S-I-e)/c|0),x=Math.min(o-1,(S+I-e)/c|0),E=Math.max(0,(b-I-s)/l|0),N=Math.min(a-1,(b+I-s)/l|0);for(let P=E;P<=N;P++)for(let k=g;k<=x;k++){let Y=Math.hypot(e+(k+.5)*c-S,s+(P+.5)*l-b);Y<I&&O((P*o+k)*3,Y)}},f=[1,.66,.34];for(let[S,b,I,O]of i.lamps)d(S,I,24,(g,x)=>{let E=Math.max(b,3),N=O*1.1*E*E*E/Math.pow(x*x+E*E,1.5)*(1-(x/24)**2);for(let P=0;P<3;P++)u[g+P]+=N*f[P]});for(let[S,b,I,O,g]of i.glow)d(S,b,I+3,(x,E)=>{let N=g*(1-E/(I+3))**1.6;for(let P=0;P<3;P++)u[x+P]+=N*O[P]});let h=4,p=o/h,y=a/h,v=new Float32Array(p*y),m=new Float32Array(p*y);for(let S of i.polys)if(S.top>8){let b=Math.max(0,(S.bb[0]-e)/c/h|0),I=Math.min(p-1,(S.bb[2]-e)/c/h|0),O=Math.max(0,(S.bb[1]-s)/l/h|0),g=Math.min(y-1,(S.bb[3]-s)/l/h|0);for(let x=O;x<=g;x++)for(let E=b;E<=I;E++)Gr(S,e+(E+.5)*c*h,s+(x+.5)*l*h)<0&&(v[x*p+E]=Math.max(v[x*p+E],S.top))}for(let S of i.trees){let b=(S[0]-e)/c/h|0,I=(S[1]-s)/l/h|0;b>=0&&I>=0&&b<p&&I<y&&(v[I*p+b]=Math.max(v[I*p+b],4.5))}for(let S=0;S<y;S++)for(let b=0;b<p;b++){if(v[S*p+b]>8){m[S*p+b]=-1;continue}let I=0;for(let O=0;O<12;O++){let g=Math.cos(O*.5236),x=Math.sin(O*.5236),E=0;for(let N=1;N<13;N++){let P=b+g*N|0,k=S+x*N|0;if(P<0||k<0||P>=p||k>=y)break;E=Math.max(E,v[k*p+P]/(N*c*h))}I+=1/(1+E*E)}m[S*p+b]=I/12}for(let S=0;S<5;S++){let b=m.slice();for(let I=1;I<y-1;I++)for(let O=1;O<p-1;O++)if(b[I*p+O]<0){let g=0,x=0;for(let E=-1;E<=1;E++)for(let N=-1;N<=1;N++){let P=b[(I+E)*p+O+N];P>=0&&(g+=P,x++)}x&&(m[I*p+O]=g/x)}}let A=new Uint16Array(o*a*4),M=Ju.toHalfFloat;for(let S=0;S<a;S++)for(let b=0;b<o;b++){let I=S*o+b,O=gh((b+.5)/h-.5,0,p-1.001),g=gh((S+.5)/h-.5,0,y-1.001),x=O|0,E=g|0,N=O-x,P=g-E,k=(Y,L)=>Math.max(.3,m[Math.min(y-1,L)*p+Math.min(p-1,Y)]);for(let Y=0;Y<3;Y++)A[I*4+Y]=M(Math.min(6,u[I*3+Y]));A[I*4+3]=M((k(x,E)*(1-N)+k(x+1,E)*N)*(1-P)+(k(x,E+1)*(1-N)+k(x+1,E+1)*N)*P)}let _=new js(A,o,a,mi,Gi);_.minFilter=_.magFilter=An,_.needsUpdate=!0,i.map=_,i.mapRect=new Je(e,s,1/(n-e),1/(r-s))}var So=`
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec3 h23(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`,Wi=So+`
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
`,Us=`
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
`;var gf=new Uint8Array(65536);function Ov(){let i=gf,t=1234567;for(let n=0;n<i.length;n++)t=t*48271%2147483647,i[n]=t>>8&255;let e=new js(i,256,256,yo);return e.wrapS=e.wrapT=Is,e.minFilter=e.magFilter=An,e.needsUpdate=!0,e}var ti={};for(let[i,t]of Object.entries({uSunDir:new j(0,1,0),uSunCol:new ge,uZen:new ge,uHor:new ge,uGlow:new ge,uGnd:new ge,uRim:new ge,uTime:0,uLamp:1,uWet:1,uCaus:1,uLit:.4,uShNear:null,uShFar:null,uShNearM:new de,uShFarM:new de,uCity:null,uCityR:new Je,uHeadP:new j,uHeadD:new j(0,0,1),uHeadC:new ge,uTailP:new j,uTailC:new ge,uRefl:null,uReflM:new de,uOpera:new Je,uBrake:0,uStars:0,uNoise:Ov()}))ti[i]={value:t};var sr=[.6,.655],Bv=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,c)=>gf[(c&255)*256+(a&255)]/255;return(o(e,n)*(1-s)+o(e+1,n)*s)*(1-r)+(o(e,n+1)*(1-s)+o(e+1,n+1)*s)*r};function xh(i,t){let e=i*.16+7.3,n=t*.16+7.3,s=.5,r=0;for(let a=0;a<4;a++)r+=s*Bv(e,n),[e,n]=[1.6*e-1.2*n,1.2*e+1.6*n],s*=.5;let o=Math.min(1,Math.max(0,(r-sr[0])/(sr[1]-sr[0])));return o*o*(3-2*o)}var Mi=i=>new Dn({glslVersion:Bi,...i,uniforms:{...ti,...i.uniforms||{}}}),bi=`layout(location=0) out vec4 oCol;
`;function vf(i){return Mi({uniforms:{pA:{value:i.plaster.a},pB:{value:i.plaster.b},bA:{value:i.brick.a},bB:{value:i.brick.b},tA:{value:i.tile.a},tB:{value:i.tile.b}},vertexShader:Us+`in vec3 aCol; in vec4 aPar; in float aSty; out vec3 vW,vN,vC; out vec2 vUv; flat out vec4 vP; flat out float vS;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vUv=uv; vC=aCol; vP=aPar; vS=aSty; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Wi+bi+`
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
      }`})}var xf=`
uniform sampler2D uRefl; uniform mat4 uReflM;
vec3 planar(vec3 p,vec2 off,float r){ vec4 q=uReflM*vec4(p,1.); vec2 u=q.xy/q.w+off; float l=r*5.5; 
  vec3 c=textureLod(uRefl,u,l).rgb*.4; float st=.012+r*.11; c+=textureLod(uRefl,u+vec2(0.,st*.55),l+.4).rgb*.3+textureLod(uRefl,u-vec2(0.,st*.55),l+.4).rgb*.3; return c; }
`;function yh(i){let t={};for(let[e,n]of[["a","asphalt"],["p","paving"],["c","cobble"]])t[e+"A"]={value:i[n].a},t[e+"B"]={value:i[n].b};return Mi({uniforms:t,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:0,vertexShader:Us+`in float aTyp; in vec3 aCol; out vec3 vW,vN,vC; flat out float vT;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vT=aTyp; vC=aCol; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Wi+xf+bi+`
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
        float pud=smoothstep(${sr[0]},${sr[1]},low+(.5-hgt)*.16)*pk; float damp_=max(wetK*smoothstep(.25,.6,low+.15),smoothstep(${(sr[0]-.09).toFixed(3)},${sr[0]},low)*pk*.9);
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
      }`})}function yf(){return Mi({transparent:!0,depthWrite:!0,vertexShader:"in float aD; out vec3 vW; out float vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vD=aD; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:Wi+xf+bi+`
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
      }`,blending:eh,blendSrc:nh,blendDst:lo})}function _f(i){return Mi({side:Gn,uniforms:{tL:{value:i}},vertexShader:Us+`in float aR; uniform float uTime; out vec3 vW,vN; out vec2 vUv; out float vR,vI;
      void main(){ vec4 w=wpos(); 
        #ifdef USE_INSTANCING
          vI=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071);
        #else
          vI=0.;
        #endif
        w.xz+=sin(uTime*1.7+w.x*.7+w.y*2.+aR*6.)*.035*(w.y*.2); vW=w.xyz; vN=wnrm(normal); vUv=uv; vR=aR; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Wi+bi+`in vec3 vW,vN; in vec2 vUv; in float vR,vI; uniform sampler2D tL;
      void main(){ vec4 t=texture(tL,vUv); if(t.a<.42) discard; vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
        Surf s; vec3 au=mix(vec3(.55,.30,.045),vec3(.62,.42,.07),vR); vec3 gr=mix(vec3(.10,.16,.03),vec3(.2,.24,.05),vR); s.alb=mix(gr,au,smoothstep(.25,.75,vI+.25*(vR-.5)))*(.35+.75*t.r)*(.55+.45*smoothstep(-.9,.6,N.y)); s.n=N; s.rough=.75; s.metal=0.; s.ao=.55+.45*vR; s.spec=.6; s.emi=vec3(0.);
        vec3 c=shade(s,vW,vec3(0,1,0),V,vec3(0.),0.,.25); float bk=pow(max(dot(-V,uSunDir),0.),3.); c+=s.alb*uSunCol*(.10+bk*.5)*sunShadow(vW,vec3(0,1,0));
        oCol=vec4(c,1.); }`})}function Mf(i){return Mi({side:Gn,uniforms:{tL:{value:i}},vertexShader:Us+"out vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:bi+"in vec2 vUv; uniform sampler2D tL; void main(){ if(texture(tL,vUv).a<.42) discard; oCol=vec4(1.); }"})}var Ga=(i={},t)=>Mi({defines:i,uniforms:t?{uB:t}:{},side:Gn,vertexShader:Us+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:bi+"void main(){ oCol=vec4(1.); }"});function bf(){return Mi({side:$n,depthWrite:!1,vertexShader:"out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:Wi+bi+`in vec3 vD; uniform float uStars; uniform vec4 uCloud;
      void main(){ vec3 d=normalize(vD); vec3 c=skyGrad(d); float s=max(dot(d,uSunDir),0.);
        if(d.y>.01){ vec2 p=d.xz/(d.y+.12)*1.15; float t=uTime*.006; float n=fbm(p*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float cl=smoothstep(uCloud.x,uCloud.x+.32,n)*smoothstep(.01,.16,d.y);
          float n2=fbm((p+normalize(uSunDir.xz)*.22)*vec2(.55,1.25)+t+fbm(p*1.6-t)*.7); float lit=clamp(.5+(n-n2)*3.2,0.,1.);
          vec3 cc=mix(uZen*.55+uHor*.28,uGlow*1.05+uHor*.6,lit*(.35+.65*pow(s,1.5))); cc+=uGlow*pow(s,14.)*(1.-cl)*.9; c=mix(c,cc,cl*uCloud.y);
          vec2 g=floor(d.xz/(d.y+.3)*190.); float st=step(.9965,h21(g)); c+=st*uStars*(1.-cl)*h21(g+3.)*(.6+.4*sin(uTime*3.+h21(g)*40.)); }
        c+=uSunCol*smoothstep(.99955,.99985,dot(d,uSunDir))*uCloud.z*1.6;
        oCol=vec4(min(c,vec3(40.)),1.); }`,uniforms:{uCloud:ti.uCloud||(ti.uCloud={value:new Je(.42,.8,1,0)})}})}function wf(){return Mi({vertexShader:"in vec3 aCol; out vec3 vW,vN,vC; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vC=aCol; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Wi+bi+`in vec3 vW,vN,vC; void main(){ vec3 N=normalize(vN+ (vec3(tnoise(vW.xz*.09),.5,tnoise(vW.zx*.11))-.5)*1.1); float n=fbm(vW.xz*.05); vec3 al=vC*(.5+n);
      vec3 c=al*(envDiff(N)+uSunCol/PI*max(dot(N,uSunDir),0.)); vec2 g=floor(vW.xz/14.); float li=step(.975,h21(g))*step(vW.y,120.)*step(length(fract(vW.xz/14.)-.5),.28); c+=li*vec3(1.,.6,.3)*uLamp*1.6*step(.12,vC.g+.1); oCol=vec4(c,1.); }`})}function Sf(i){return Mi({uniforms:{tS:{value:i}},vertexShader:"in float aK; out vec2 vUv; out float vK; void main(){ vUv=uv; vK=aK; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:bi+"in vec2 vUv; in float vK; uniform sampler2D tS; uniform float uLamp; void main(){ vec3 t=texture(tS,vUv).rgb; vec3 g=textureLod(tS,vUv,4.).rgb; oCol=vec4(t*t*(1.6+4.2*uLamp)*vK+g*.25*uLamp+vec3(.012),1.); }"})}function Ef(){return Mi({vertexShader:Us+"void main(){ gl_Position=projectionMatrix*viewMatrix*wpos(); }",fragmentShader:bi+"uniform float uLamp; void main(){ oCol=vec4(vec3(1.,.72,.42)*(.4+uLamp*15.),1.); }"})}function Hv(){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,512),t.strokeStyle=t.fillStyle="#fff",t.lineWidth=34,t.lineJoin="round",t.lineCap="butt";let e={D:[[[0,0],[70,0],[100,30],[100,130],[70,160],[0,160],[0,48]]],A:[[[0,160],[0,40],[32,0],[100,0],[100,160]],[[0,98],[100,98]]],I:[[[0,0],[0,160]]],N:[[[0,160],[0,0],[68,0],[100,34],[100,160]]],E:[[[104,0],[24,0],[0,24],[0,136],[24,160],[104,160]],[[0,80],[92,80]]],S:[[[104,0],[24,0],[0,22],[0,58],[22,80],[78,80],[100,102],[100,138],[76,160],[-4,160]]]},n=40;t.setTransform(1,0,-.1,1,24,48);for(let r of"DAINESE"){for(let o of e[r])t.beginPath(),o.forEach((a,c)=>t[c?"lineTo":"moveTo"](n+a[0],a[1])),t.stroke();n+=r==="I"?44:146}t.setTransform(1,0,0,1,0,256),t.beginPath(),t.moveTo(10,34),t.quadraticCurveTo(128,78,246,34),t.quadraticCurveTo(206,150,128,236),t.quadraticCurveTo(50,150,10,34),t.fill(),t.fillStyle="#000";for(let r of[-1,1])t.beginPath(),t.moveTo(128+r*74,74),t.quadraticCurveTo(128+r*40,92,128+r*12,92),t.lineTo(128+r*12,190),t.quadraticCurveTo(128+r*22,132,128+r*74,74),t.fill();let s=new Qs(i);return s.colorSpace=Yi,s.anisotropy=8,s.wrapS=s.wrapT=hs,s.generateMipmaps=!0,s.minFilter=pi,s}function Eo(i={}){return Mi({defines:i,vertexShader:Us+`in vec3 aCol; in vec4 aMat; in float aAO; out vec3 vW,vN,vC,vL; out float vA; flat out vec4 vM; out vec2 vUv;
      void main(){ vec4 w=wpos(); vW=w.xyz; vN=wnrm(normal); vC=aCol; vM=aMat; vA=aAO; vL=position; vUv=uv;
        #ifdef SKIN
          vL=aRest;
        #endif
        #ifdef USE_INSTANCING_COLOR
          if(int(aMat.w+.5)==4) vC=instanceColor;
        #endif
        gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Wi+bi+`in vec3 vW,vN,vC,vL; in float vA; flat in vec4 vM; in vec2 vUv; uniform float uBrake; uniform float uKick; uniform sampler2D tLogo; uniform float uFit;
      // tusz: rozeta z li\u015Bci z \u017Cy\u0142kami i cieniowaniem kresk\u0105; opaska z tr\xF3jk\u0105t\xF3w
      float leaves(vec2 p,float n){ float r=length(p),a=atan(p.y,p.x)/6.2832*n+.5,i=floor(a),f=(fract(a)-.5)*6.2832/n*max(r,.05); float L=.82+.18*sin(i*2.7),t=r/L; float w=.30*sin(clamp(t,0.,1.)*3.1416)*(1.15-.5*t),q=w-abs(f),e=fwidth(p.x)+fwidth(p.y)+1e-4; float in_=smoothstep(-e,e,q)*step(t,1.); float line=smoothstep(.035+e,.035,abs(q))*step(t,1.02),vein=smoothstep(.012+e,.012,abs(f))*in_,hat=in_*(.35+.5*smoothstep(.1,.9,1.-t))*smoothstep(.2,-.2,sin((r*1.4+abs(f))*46.))*smoothstep(.12,.03,e)+in_*.28*smoothstep(.03,.12,e); return clamp(line+vein+hat+smoothstep(.11+e,.11,r),0.,1.); }
      float bandInk(float y,float c){ float v=abs(y-c),e=fwidth(y)+1e-5; return max(smoothstep(.0035+e,.0035,v),smoothstep(.0016+e,.0016,abs(v-.009))); }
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
        else if(k==8&&uFit>.5){ // koszulka bez r\u0119kaw\xF3w, sk\xF3rzane spodnie motocyklowe, tatua\u017Ce na r\u0119kach i \u0142opatkach
          int pt=int(vM.x+.5); float o=vM.z>0.?1.:-1.; vec3 p=vL; s.metal=0.; s.emi=vec3(0.); float X=abs(p.x),y=p.y,aa=max(fwidth(y),max(fwidth(p.x),fwidth(p.z)))*.75+1e-5,e=1.,ink=0.; vec2 d=normalize(vec2(p.x*o,p.z)+1e-5); float an=atan(d.y,d.x);
          if(pt==0){ e=p.z<0.?X-mix(.150,.040,smoothstep(.17,.30,y))-.045*smoothstep(.33,.40,y):X-mix(.150,.088,smoothstep(.20,.32,y)); e=max(e,y-(p.z<0.?.415:.385));
            // tusz na \u0142opatkach: li\u015Bcie rozchodz\u0105ce si\u0119 od karku
            if(p.z<0.) ink=max(leaves(vec2((X-.085)*9.,(y-.33)*9.),7.),leaves(vec2((X-.115)*13.,(y-.23)*13.),5.)); }
          else if(pt!=2&&pt!=3) e=-1.;
          if(pt==2) ink=max(leaves(vec2(an*1.05-.4,(y-.09)*17.),8.),max(leaves(vec2(an*1.05+1.5,(y-.18)*20.),6.),bandInk(y,.262)));
          else if(pt==3) ink=o>0.?max(leaves(vec2(an*.95,(y-.08)*22.),6.),bandInk(y,.165)):bandInk(y,.175);
          float suit=1.-smoothstep(-aa,aa,e),m=tnoise(vL.xy*14.+vL.z*11.),pore=tnoise(vL.xy*310.+vL.z*270.)-.5;
          vec3 skin=mix(vec3(.40,.225,.150),vec3(.46,.265,.180),m); skin=mix(skin,vec3(.028,.032,.036),ink*.86*(1.-suit)); s.alb=skin; s.rough=.50+.08*m; s.spec=.75; N=normalize(N+pore*.05*near);
          float lth=pt==1||pt>3?1.:0.; // spodnie
          vec3 cl=vec3(.030,.031,.034); float mt=0.,edge=smoothstep(.007,.0055,-e)*step(e,0.)*(1.-lth); cl=mix(cl,vec3(.012),edge);
          if(lth>.5){ cl=vec3(.016,.016,.018); float seam=0.,rb=0.;
            if(pt==1){ float by=y-mix(.090,.052,smoothstep(.02,-.07,p.z)),bl=smoothstep(-aa,aa,by+.0085)*(1.-smoothstep(-aa,aa,by-.0085)); seam=smoothstep(.0022,.0008,X)*(1.-bl); cl=mix(cl,vec3(.006),bl); s.ao*=1.-.45*smoothstep(.007,.0,abs(abs(by)-.0095))*(1.-bl);
              // cienki pas na spodniach z okr\u0105g\u0142\u0105 z\u0142ot\u0105 klamr\u0105 z ty\u0142u
              float w2=fwidth(y)*1.2+1e-5,bk=step(p.z,0.); vec2 bq=vec2(p.x,by); float br=length(bq),disc=(1.-smoothstep(.0215,.0215+w2,br))*bk,ring=(1.-smoothstep(.0036,.0036+w2,abs(br-.0185)))*bk; ring=max(ring,(1.-smoothstep(.0026,.0026+w2,abs(br-.0085)))*bk);
              cl=mix(cl,vec3(.010),disc); mt=max(ring,(1.-smoothstep(.0011,.0011+w2,abs(abs(by)-.0078)))*(1.-disc)*.85);
              N=normalize(N+vec3(bq.x,bq.y,0.)*sin((br-.0185)*600.)*ring*22.*near); }
            else { seam=smoothstep(.055,.02,abs(d.y+.05))*step(0.,d.x); if(pt==4){ rb=step(.2,d.y)*smoothstep(-aa,aa,y-.300)*(1.-smoothstep(-aa,aa,y-.370)); seam=max(seam,smoothstep(.0020,.0008,abs(y-.300))*step(.2,d.y)); } else rb=step(.2,-d.y)*(1.-smoothstep(-aa,aa,y-.050)); }
            float rk=rb*smoothstep(1.2,.4,fwidth(y)*300.); s.ao*=(1.-.45*seam)*(1.-.4*rk*(.5+.5*sin(y*900.)));
            vec3 q=vL*340.; float g=smoothstep(1.4,.4,max(fwidth(q.x)+fwidth(q.z),fwidth(q.y))); vec3 b=vec3(tnoise(q.yz+q.x*.7),tnoise(q.xz+q.y*.7),tnoise(q.xy+q.z*.7))-.5; N=normalize(N+b*.16*g*near); }
          float wv=sin(vL.x*2600.)*sin(vL.y*2600.); s.alb=mix(s.alb,cl*(1.+.12*wv*near*(1.-lth)),suit); s.rough=mix(s.rough,lth>.5?.36+.10*m:.62,suit); s.spec=mix(s.spec,1.,suit*lth); s.alb=mix(s.alb,vec3(.62,.50,.30),mt); s.metal=mt; s.rough=mix(s.rough,.24,mt); s.ao*=1.-.35*smoothstep(.004,.0,abs(e))*(1.-lth); }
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
        s.n=N; vec3 c=shade(s,vW,gn,V,vec3(0.),0.,kick); oCol=vec4(min(c,vec3(45.)),1.); }`,uniforms:{uKick:{value:1},tLogo:{value:i.RIDER?Hv():null},uFit:{value:0},...i.SKIN?{uB:{value:Array.from({length:10},()=>new de)}}:{}}})}function Tf(){return Mi({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"in float aA; in float aS; out float vA,vS; out vec2 vP; void main(){ vA=aA; vS=aS; vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:So+bi+"in float vA,vS; in vec2 vP; void main(){ float t=.7+.5*vnoise(vP*22.); oCol=vec4(vec3(.004),clamp(vA*t*smoothstep(1.,.65,abs(vS)),0.,.82)); }"})}function Af(){return Mi({transparent:!0,depthWrite:!1,vertexShader:"in vec4 iP; in vec4 iQ; out vec2 vU; out float vA,vK; out vec3 vW; void main(){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iQ.y),s=sin(iQ.y); vec2 p=mat2(c,s,-s,c)*position.xy; vW=iP.xyz+(R*p.x+U*p.y)*iP.w; vU=position.xy; vA=iQ.x; vK=iQ.z; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:Wi+bi+`in vec2 vU; in float vA,vK; in vec3 vW; void main(){ float r=length(vU); float n=fbm(vU*1.9+vK*37.); float a=smoothstep(1.,.1,r+(n-.5)*.9)*vA; if(a<.004) discard; vec4 cm=cityMap(vW,vec3(0.)); vec3 V=normalize(cameraPosition-vW); float ph=.35+1.4*pow(max(dot(-V,uSunDir),0.),4.);
      vec3 L=vW-uHeadP; vec3 c=envDiff(vec3(0,1,0))*cm.a*.75+cm.rgb*uLamp*.4+uSunCol*.16*ph*sunShadow(vW,vec3(0,1,0))+uTailC*.3/(.4+dot(vW-uTailP,vW-uTailP)); oCol=vec4(c*(.75+.4*n),a); }`})}var qa=Math.min,To=Math.max,rr=Math.abs,Cf=Math.hypot,Wr=(i,t=0,e=1)=>qa(e,To(t,i)),Wa=(i,t,e)=>i+(t-i)*e,nn=(i,t,e)=>{let n=Wr((e-i)/(t-i));return n*n*(3-2*n)},Pf=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),xs=i=>{let t=i-Math.floor(i),e=1-rr(2*t-1);return e*Math.sqrt(e)},ii=10,Rf=new Float64Array(5);function ys(i,t){let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=nn(0,1,(t-n[0])/(s[0]-n[0]))*.5+Wr((t-n[0])/(s[0]-n[0]))*.5;for(let o=0;o<5;o++)Rf[o]=Wa(n[o+1]||0,s[o+1]||0,r);return Rf}function _s(i,t,e,n){let s=e[0],r=t-e[4],o=r>0?e[1]:e[2],a=rr(i-e[3])/s,c=rr(r)/o,l=(a**n+c**n)**(1/n);return l<.001?-qa(s,o):(l-1)/Cf((a/l)**(n-1)/s,(c/l)**(n-1)/o)}var Gv=[[-.06,.139,.102,.098],[.02,.14,.1,.096],[.09,.143,.104,.1],[.17,.163,.11,.112],[.25,.184,.114,.122],[.31,.192,.108,.122],[.36,.178,.092,.112],[.42,.13,.075,.09]],Wv=[[-.11,.118,.085,.105],[-.05,.137,.098,.104],[.03,.14,.1,.116],[.09,.142,.1,.102],[.15,.134,.1,.097]],qv=i=>.045*Math.sqrt(Wr((i-.165)/.16))+.006*nn(.3,.44,i);function Xv(i,t,e){let n=_s(i,e,ys(Gv,t),3.1);n=Qe(n,t-(.405-.3*To(0,i-.05)),.035),n=Qe(n,-(t+.07),.02),n=qe(n,On(i-.15+(t-.23)*-.22,t-.215,e+.05,.036,.115,.052,.026),.035);{let a=i-.092,c=e+.103,l=.94*a-.34*c,u=.34*a+.94*c;n=qe(n,On(l,t-.292,u,.062,.078,.018,.014),.034)}n=qe(n,On(i-.078,t-.262,e-.094,.074,.052,.022,.016),.024),n=qe(n,or(i,t,e,[.03,.44,-.016],[.178,.372,-.022],.05,.042),.04),n=qe(n,or(i,t,e,[0,.36,-.012],[0,.474,.014],.072,.065),.035);let s=e<0?1:0;return n-=s*(.005*nn(.007,-.003,i-qv(t))*nn(.15,.17,t)*nn(.47,.44,t)),n+=s*.0065*Pf(i,0,.02)*nn(.16,.1,t)*nn(0,.04,t),n-=.0048*xs((t*1.25+e*.9)*21)*nn(.075,.125,i)*nn(.02,.06,t)*nn(.2,.13,t),n-=(1-s)*.0042*xs((t-i*.7)*20)*nn(.03,.08,t)*nn(.21,.15,t),n}function Yv(i,t,e){let n=_s(i,e,ys(Wv,t),2.8);n=Qe(n,t-.16,.02),n=Qe(n,-(t+.092),.03);let s=nn(0,-.05,e);return n=qe(n,qr(i-.056,t+.02,e+.04,.064,.092,.062),.07),n=qe(n,or(i,t,e,[.05,.055,-.044],[.086,-.04,-.03],.04,.046),.06),n-=s*.0022*xs((t-i*.9)*17)*nn(-.03,-.07,t),n-=.0045*xs((t+i*.8)*19)*(e>0?1:0)*nn(-.09,-.04,t)*nn(.09,.04,t),n}var Zv=[[-.06,.052,.054,.056],[0,.064,.06,.064],[.05,.066,.06,.066],[.11,.056,.055,.06],[.17,.05,.054,.056],[.23,.046,.048,.05],[.3,.044,.044,.046]];function Kv(i,t,e){let n=_s(i,e,ys(Zv,t),2.7);return n=Qe(n,-(t+.058),.035),n=Qe(n,t-.312,.025),n=qe(n,On(i-.026,t-.03,e+.002,.046,.06,.05,.024),.022),n=qe(n,On(i,t-.15,e-.026,.03,.055,.026,.018),.02),n=qe(n,On(i-.008,t-.14,e+.036,.03,.06,.022,.016),.02),n-.005*xs((t+e*.5)*21)*nn(.17,.21,t)*nn(.3,.27,t)*(e>0?1:.35)}var Jv=[[-.04,.044,.044,.046],[.02,.048,.046,.05],[.07,.05,.047,.05],[.13,.043,.042,.044],[.2,.034,.035,.035],[.27,.03,.032,.031]];function $v(i,t,e){let n=_s(i,e,ys(Jv,t),2.7);return n=Qe(n,-(t+.044),.03),n=Qe(n,t-.268,.01),n=qe(n,On(i-.012,t-.07,e+.01,.038,.072,.034,.02),.02),n-.005*xs((t-e*.6)*21)*nn(0,.03,t)*nn(.11,.07,t)*(e>0?1:0)}var jv=[[-.08,.07,.078,.08],[0,.081,.086,.088],[.1,.089,.09,.09,0,.002],[.2,.08,.086,.078,0,.004],[.29,.067,.072,.066,0,.003],[.37,.058,.062,.058],[.47,.054,.058,.052]];function Qv(i,t,e){let n=_s(i,e,ys(jv,t),2.7);return n=Qe(n,-(t+.085),.04),n=Qe(n,t-.47,.03),n=qe(n,On(i-.034,t-.19,e-.03,.042,.13,.046,.026),.022),n=qe(n,On(i+.028,t-.27,e-.04,.03,.065,.034,.02),.022),n=qe(n,On(i,t-.428,e-.012,.052,.046,.05,.022),.018),n-.006*xs((t-e*.9)*17)*nn(-.03,.01,t)*nn(.12,.06,t)*(e>0?1:.3)-.005*xs((t+e*.5)*19)*(e<0?1:0)*nn(.3,.34,t)*nn(.45,.42,t)}var tx=[[-.05,.05,.05,.046],[.02,.055,.052,.052],[.09,.056,.048,.066,0,-.004],[.15,.055,.046,.07,0,-.006],[.22,.049,.044,.058,0,-.004],[.3,.044,.044,.046],[.36,.044,.044,.046]];function ex(i,t,e){let n=_s(i,e,ys(tx,t),2.6);return n=Qe(n,-(t+.052),.03),n=Qe(n,t-.345,.01),n=qe(n,Qe(On(i,t-.115,e-.03,.036,.115,.026,.01),rr(i)*.8+e-.074,.006),.014),n=qe(n,On(i+.018,t-.125,e+.044,.026,.07,.026,.018),.02),n-.005*xs((t-e*.7)*19)*nn(.01,.04,t)*nn(.1,.07,t)*(e<0?1:0)}var nx=[[-.06,.116,.084,.09],[.02,.107,.078,.08],[.09,.11,.082,.082],[.17,.127,.094,.09],[.25,.143,.096,.098],[.31,.15,.088,.1],[.36,.136,.074,.09],[.42,.08,.056,.066]],ix=[[-.11,.116,.084,.098],[-.05,.139,.094,.102],[.03,.138,.094,.106],[.09,.122,.087,.092],[.15,.11,.08,.083]],sx=[[-.06,.04,.042,.044],[0,.048,.046,.049],[.05,.046,.045,.048],[.12,.041,.041,.045],[.2,.036,.037,.039],[.3,.033,.033,.035]],rx=[[-.04,.033,.033,.035],[.03,.036,.035,.037],[.08,.036,.034,.036],[.15,.03,.03,.031],[.22,.025,.026,.026],[.27,.024,.025,.025]],ox=[[-.08,.066,.072,.076],[0,.076,.079,.082],[.1,.079,.081,.081],[.2,.07,.074,.07,0,.003],[.3,.058,.061,.057,0,.002],[.4,.049,.053,.049],[.47,.047,.051,.046]],ax=[[-.05,.043,.044,.041],[.03,.046,.044,.048],[.1,.047,.04,.059,0,-.004],[.16,.045,.038,.058,0,-.005],[.24,.037,.034,.043,0,-.003],[.36,.033,.034,.036]];function cx(i,t,e){let n=_s(i,e,ys(nx,t),2.4);return n=Qe(n,t-(.402-.34*To(0,i-.04)),.035),n=Qe(n,-(t+.07),.02),n=qe(n,qr(i-.06,t-.243,e-.07,.06,.056,.05),.04),n=qe(n,qr(i-.08,t-.29,e+.066,.058,.08,.034),.04),n=qe(n,or(i,t,e,[.02,.43,-.01],[.15,.366,-.016],.034,.03),.036),n=qe(n,or(i,t,e,[0,.36,-.01],[0,.474,.014],.052,.047),.03),n+(e<0?.005*Pf(i,0,.016)*nn(.02,.08,t)*nn(.36,.28,t):0)}function lx(i,t,e){let n=_s(i,e,ys(ix,t),2.4);return n=Qe(n,t-.16,.02),n=Qe(n,-(t+.092),.03),qe(n,or(i,t,e,[.05,.05,-.04],[.084,-.04,-.03],.04,.046),.06)}var Xa=(i,t,e,n=2.1)=>(s,r,o)=>Qe(Qe(_s(s,o,ys(i,r),n),-(r-t),.03),r-e,.02),hx=Xa(sx,-.046,.312),ux=Xa(rx,-.036,.268),fx=Xa(ox,-.085,.47),dx=Xa(ax,-.045,.345);function If(i,t,e=.01,n=!1){let s=[0,1,2,4,6,8].map(H=>i[H].clone().invert().elements),r=new Float64Array(6),o=n?[lx,cx,hx,ux,fx,dx]:[Yv,Xv,Kv,$v,Qv,ex],a=[[-.05,.1,.235],[.02,.44,.275],[0,.28,.115],[0,.25,.085],[0,.43,.145],[0,.34,.11]],c=new Float64Array(6),l=(H,W,T)=>{let et=rr(H),nt=9;for(let F=0;F<6;F++){let C=s[F],ct=a[F],wt=C[0]*et+C[4]*W+C[8]*T+C[12],J=C[1]*et+C[5]*W+C[9]*T+C[13],rt=C[2]*et+C[6]*W+C[10]*T+C[14],St=J-Wr(J,ct[0],ct[1]);c[F]=Math.sqrt(wt*wt+St*St+rt*rt)-ct[2],nt=qa(nt,c[F]+.16)}let yt=9;for(let F=0;F<6;F++){if(c[F]>yt+.07||c[F]>nt+.07){r[F]=c[F];continue}let C=s[F],ct=C[0]*et+C[4]*W+C[8]*T+C[12],wt=C[1]*et+C[5]*W+C[9]*T+C[13],J=C[2]*et+C[6]*W+C[10]*T+C[14];r[F]=F<2?o[F](rr(ct),wt,J):o[F](-ct,wt,J),r[F]<yt&&(yt=r[F])}let bt=qe(r[0],r[1],.045),Bt=qe(r[2],r[3],.026),Ut=qe(r[4],r[5],.02);return bt=qe(bt,Ut,.034),qa(qe(bt,r[2],.04),Bt)},u=[-.46,.22,-.62],d=[.46,1.5,.42],f=[0,1,2].map(H=>Math.ceil((d[H]-u[H])/e/4)*4+1),[h,p,y]=f,v=new Float32Array(h*p*y).fill(1),m=new Int32Array(h*p*y).fill(-1),A=(H,W,T)=>(T*p+W)*h+H,M=e*3.47*1.25+.012,_=new Uint8Array((h-1>>2)*(p-1>>2)*(y-1>>2)),S=h-1>>2,b=p-1>>2,I=new Uint8Array(v.length);for(let H=0;H<y-1;H+=4)for(let W=0;W<p-1;W+=4)for(let T=h-5;T>=0;T-=4){if(T+4<=h>>1){let yt=_[((H>>2)*b+(W>>2))*S+(h-5-T>>2)];_[((H>>2)*b+(W>>2))*S+(T>>2)]=yt;for(let bt=H;bt<=H+4;bt++)for(let Bt=W;Bt<=W+4;Bt++)for(let Ut=T;Ut<=T+4;Ut++){let F=A(Ut,Bt,bt);I[F]||(v[F]=v[A(h-1-Ut,Bt,bt)],yt&&(I[F]=1))}continue}let et=l(u[0]+(T+2)*e,u[1]+(W+2)*e,u[2]+(H+2)*e),nt=rr(et)<M;_[((H>>2)*b+(W>>2))*S+(T>>2)]=nt?1:0;for(let yt=H;yt<=H+4;yt++)for(let bt=W;bt<=W+4;bt++)for(let Bt=T;Bt<=T+4;Bt++){let Ut=A(Bt,bt,yt);I[Ut]||(nt?(v[Ut]=l(u[0]+Bt*e,u[1]+bt*e,u[2]+yt*e),I[Ut]=1):v[Ut]=et)}}let O=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8),x=[],E=[],N=[],P=[],k=e*.45,Y=[],L=[0,1,3,2,5,4,7,6,9,8];for(let H=0;H<y-1;H++)for(let W=0;W<p-1;W++)for(let T=h-2;T>=0;T--){if(T<h-1>>1){let it=m[A(h-2-T,W,H)];if(it>=0){m[A(T,W,H)]=x.length;let pt=x[it],Nt=E[it];x.push([-pt[0],pt[1],pt[2]]),E.push([-Nt[0],Nt[1],Nt[2]]),N.push(N[it]),P.push(Float32Array.from(L,It=>P[it][It]))}continue}if(!_[((H>>2)*b+(W>>2))*S+(T>>2)])continue;let et=0;for(let it=0;it<8;it++)g[it]=v[A(T+(it&1),W+(it>>1&1),H+(it>>2))],g[it]<0&&(et|=1<<it);if(et===0||et===255)continue;let nt=0,yt=0,bt=0,Bt=0;for(let[it,pt]of O)if(g[it]<0!=g[pt]<0){let Nt=g[it]/(g[it]-g[pt]);nt+=Wa(it&1,pt&1,Nt),yt+=Wa(it>>1&1,pt>>1&1,Nt),bt+=Wa(it>>2,pt>>2,Nt),Bt++}nt=u[0]+(T+nt/Bt)*e,yt=u[1]+(W+yt/Bt)*e,bt=u[2]+(H+bt/Bt)*e;let Ut=0,F=0,C=0,ct=1;for(let it=0;it<2&&(Ut=l(nt+k,yt,bt)-l(nt-k,yt,bt),F=l(nt,yt+k,bt)-l(nt,yt-k,bt),C=l(nt,yt,bt+k)-l(nt,yt,bt-k),ct=Cf(Ut,F,C)||1,!it);it++){let pt=Wr(l(nt,yt,bt)/(ct/(2*k)),-e*.6,e*.6);nt-=Ut/ct*pt,yt-=F/ct*pt,bt-=C/ct*pt}Ut/=ct,F/=ct,C/=ct;let wt=0,J=1;for(let it of[.014,.035,.07,.12])wt+=To(0,it-l(nt+Ut*it,yt+F*it,bt+C*it))/it*J,J*=.75;l(nt,yt,bt);let rt=nt>=0?0:1,St=new Float32Array(ii),xt=[0,1,2+rt,4+rt,6+rt,8+rt],Et=0;for(let it=1;it<6;it++)r[it]<r[Et]&&(Et=it);let Rt=[[0,1,4],[1,0,2],[2,1,3],[3,2],[4,0,5],[5,4]][Et],_t=0;for(let it of Rt){let pt=Math.exp(-(r[it]-r[Et])/.012);St[xt[it]]=pt,_t+=pt}for(let it=0;it<ii;it++)St[it]/=_t;m[A(T,W,H)]=x.length,x.push([nt,yt,bt]),E.push([Ut,F,C]),N.push(Wr(1-wt*.4,.12,1)),P.push(St)}let G=(H,W,T,et)=>{H<0||W<0||T<0||et<0||Y.push([H,W,T],[H,T,et])},R=(H,W,T,et,nt)=>nt?G(H,et,T,W):G(H,W,T,et);for(let H=1;H<y-1;H++)for(let W=1;W<p-1;W++)for(let T=1;T<h-1;T++){let et=m[A(T,W,H)];if(et<0)continue;let nt=v[A(T,W,H)]<0;nt!==v[A(T+1,W,H)]<0&&R(et,m[A(T,W-1,H)],m[A(T,W-1,H-1)],m[A(T,W,H-1)],!nt),nt!==v[A(T,W+1,H)]<0&&R(et,m[A(T,W,H-1)],m[A(T-1,W,H-1)],m[A(T-1,W,H)],!nt),nt!==v[A(T,W,H+1)]<0&&R(et,m[A(T-1,W,H)],m[A(T-1,W-1,H)],m[A(T,W-1,H)],!nt)}let B=x.length,q=[];{let H=new Set;for(let W of Y)for(let T=0;T<3;T++){let et=W[T],nt=W[(T+1)%3],yt=et<nt?et*B+nt:nt*B+et;H.has(yt)||(H.add(yt),q.push(et,nt))}}let X=new Float32Array(B*ii),st=new Float32Array(B*ii);P.forEach((H,W)=>X.set(H,W*ii));let ht=new Float32Array(B).fill(1);for(let H of q)ht[H]++;for(let H=0;H<14;H++){st.set(X);for(let W=0;W<q.length;W+=2){let T=q[W]*ii,et=q[W+1]*ii;for(let nt=0;nt<ii;nt++)st[T+nt]+=X[et+nt],st[et+nt]+=X[T+nt]}for(let W=0;W<B;W++){let T=1/ht[W];for(let et=0;et<ii;et++)st[W*ii+et]*=T}[X,st]=[st,X]}let w=P.map((H,W)=>X.subarray(W*ii,(W+1)*ii)).map(H=>{let W=[...H.keys()].sort((et,nt)=>H[nt]-H[et]).slice(0,4),T=W.reduce((et,nt)=>et+H[nt],0);return[W,W.map(et=>H[et]/T)]}),z=P.map(H=>H.indexOf(To(...H))),V=new Ke({...Sn,aRest:3,aBi:4,aBw:4}),Z=new Map,$=i.map(H=>H.clone().invert()),Q=new j,mt=(H,W)=>{let T=H*16+W,et=Z.get(T);if(et!==void 0)return et;Q.set(...x[H]).applyMatrix4($[W]);let nt=t(W);return et=V.v({position:x[H],normal:E[H],uv:[0,0],aCol:nt[0],aMat:nt[1],aAO:N[H],aRest:[Q.x,Q.y,Q.z],aBi:w[H][0],aBw:w[H][1]}),Z.set(T,et),et};for(let H of Y){let W=H.map(et=>z[et]),T=W[0]===W[1]||W[0]===W[2]?W[0]:W[1];V.tri(...H.map(et=>mt(et,T)))}return{buf:V,field:l,inv:$}}var qi=Math.hypot,Lf=Math.min,Xr=Math.max,Le=i=>(i-185)/430-.677,Pe=i=>(612-i)/430,Za=i=>(i+.677)*430+185,Df=i=>612-i*430;function Ms(i,t=2,e=!0){let n=i.map(s=>[s[0],s[1],s[2]||0]);for(let s=0;s<t;s++){let r=[],o=n.length;for(let a=0;a<(e?o:o-1);a++){let c=n[a],l=n[(a+1)%o];c[2]||!e&&a===0?r.push(c):r.push([c[0]*.75+l[0]*.25,c[1]*.75+l[1]*.25,0]),!l[2]&&(e||a<o-2)?r.push([c[0]*.25+l[0]*.75,c[1]*.25+l[1]*.75,0]):!e&&a===o-2&&r.push(l)}n=r}return n}var Uf=i=>i.filter((t,e)=>{let n=i[(e+1)%i.length];return qi(t[0]-n[0],t[1]-n[1])>1e-5}),px=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},mx=(i,t)=>{let e=qi(t[0]-i[0],t[1]-i[1])||1;return[(t[1]-i[1])/e,-(t[0]-i[0])/e]},Ya=(i,t,e,n)=>{let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=(o[t]-e)*n,l=(a[t]-e)*n;if(c>=0&&s.push(o),c>=0!=l>=0){let u=c/(c-l);s.push([o[0]+(a[0]-o[0])*u,o[1]+(a[1]-o[1])*u])}}return s};function ye(i,t,e){let n=e.it??2,s=Uf(Ms(t,n).map(M=>[Le(M[0]),Pe(M[1])]));px(s)<0&&s.reverse();let r=s.length,o=typeof e.w=="function"?(M,_)=>e.w(Za(_),Df(M)):()=>e.w,a=typeof e.m=="function"?(M,_)=>e.m(Za(_),Df(M)):()=>e.m,[c,l]=e.bev||[.006,.006],u=e.steps||1,d=e.rim,f=e.side?[e.side]:[1,-1],h=s.map((M,_)=>mx(M,s[(_+1)%r])),p=s.map((M,_)=>{let S=h[(_+r-1)%r],b=h[_],I=S[0]+b[0],O=S[1]+b[1],g=qi(I,O)||1;I/=g,O/=g;let x=Xr(.5,I*b[0]+O*b[1]);return[I,O,1/x,S[0]*b[0]+S[1]*b[1]<.8]}),y=M=>s.map((_,S)=>[_[0]-p[S][0]*p[S][2]*M,_[1]-p[S][1]*p[S][2]*M]),v=(M,_)=>{let b=(o(M+.004,_)-o(M-.004,_))/.008,I=(o(M,_+.004)-o(M,_-.004))/(2*.004),O=qi(1,b,I);return[1/O,-b/O,-I/O]},m=i.idx.length,A=(M,_,S,b,I,O)=>i.v({position:[M*_,S,b],normal:[M*I[0],I[1],I[2]],uv:[b,S],aCol:O[0],aMat:O[1],aAO:1});for(let M of f){let _=y(c),S=e.h||.016,b=1e9,I=-1e9,O=1e9,g=-1e9;for(let U of _)b=Lf(b,U[0]),I=Xr(I,U[0]),O=Lf(O,U[1]),g=Xr(g,U[1]);let x=new Map,E=(U,w)=>{let z=Math.round(U*2e5)+"_"+Math.round(w*2e5),V=x.get(z);return V===void 0&&(V=A(M,o(w,U),w,U,v(w,U),a(w,U)),x.set(z,V)),V},N=Math.ceil((I-b)/S),P=Math.ceil((g-O)/S);for(let U=0;U<N;U++){let w=Ya(Ya(_,0,b+U*S,1),0,b+(U+1)*S,-1);if(!(w.length<3))for(let z=0;z<P;z++){let V=Uf(Ya(Ya(w,1,O+z*S,1),1,O+(z+1)*S,-1));if(V.length<3)continue;let Z=V.map($=>new zt($[0],$[1]));for(let $ of zi.triangulateShape(Z,[]))i.idx.push(...$.map(Q=>E(V[Q][0],V[Q][1])))}}let k=U=>{let w=U/u*Math.PI/2;return u===1?{r:c*(1-U),d:l*U}:{r:c*(1-Math.sin(w)),d:l*(1-Math.cos(w)),th:w}},Y=(U,w,z,V,Z,$,Q)=>{for(let mt=0;mt<r;mt++){let H=(mt+1)%r,W=h[mt],T=p[mt][3]?W:p[mt],et=p[H][3]?W:p[H];if(qi(s[H][0]-s[mt][0],s[H][1]-s[mt][1])<1e-6)continue;let nt=[[U,w,mt,T,Z],[U,w,H,et,Z],[z,V,H,et,$],[z,V,mt,T,$]].map(([yt,bt,Bt,Ut,F])=>A(M,bt(Bt),yt[Bt][1],yt[Bt][0],F(Ut,Bt),Q(Bt)));i.idx.push(nt[0],nt[1],nt[2],nt[0],nt[2],nt[3])}},L=y(c*.5).map(U=>o(U[1],U[0])),G=s.map(U=>d||a(U[1],U[0])),R=(U,w,z,V)=>{let Z=v(_[w][1],_[w][0]),$=[Z[0]*z,Z[1]*z+U[1]*V,Z[2]*z+U[0]*V],Q=qi(...$);return[$[0]/Q,$[1]/Q,$[2]/Q]},B=_.map(U=>o(U[1],U[0]));for(let U=0;U<u;U++){let w=k(U),z=k(U+1),V=u===1?.785:w.th,Z=u===1?.785:z.th;Y(y(w.r),$=>(U?L[$]:B[$])-w.d,y(z.r),$=>L[$]-z.d,($,Q)=>R($,Q,Math.cos(V),Math.sin(V)),($,Q)=>R($,Q,Math.cos(Z),Math.sin(Z)),$=>G[$])}let q=L.map(U=>U-l),X=e.crown||0,st=e.inner!==void 0?1:X?4:1,ht=U=>1-(1-U)**2;for(let U=0;U<st;U++){let w=U/st,z=(U+1)/st,V=Q=>e.inner??0,Z=Q=>s.map((mt,H)=>[mt[0]+p[H][0]*X*ht(Q),mt[1]+p[H][1]*X*ht(Q)]),$=Q=>(mt,H)=>{let W=X?2*X*(1-Q)/Xr(.03,q[H]):0,T=qi(1,W);return[W/T,mt[1]/T,mt[0]/T]};Y(Z(w),Q=>q[Q]+(V(Q)-q[Q])*w,Z(z),Q=>q[Q]+(V(Q)-q[Q])*z,$(w),$(z),Q=>G[Q])}if(e.inner!==void 0){let U=s.map(z=>new zt(z[0],z[1])),w=s.map(z=>A(M,e.inner,z[1],z[0],[-1,0,0],d||a(z[1],z[0])));for(let z of zi.triangulateShape(U,[]))i.idx.push(...z.map(V=>w[V]))}}Ns(i,m)}function Ns(i,t=0){let e=i.d.position,n=i.d.normal,s=i.idx;for(let r=t;r<s.length;r+=3){let[o,a,c]=[s[r]*3,s[r+1]*3,s[r+2]*3],l=e[a]-e[o],u=e[a+1]-e[o+1],d=e[a+2]-e[o+2],f=e[c]-e[o],h=e[c+1]-e[o+1],p=e[c+2]-e[o+2];if((u*p-d*h)*(n[o]+n[a]+n[c])+(d*f-l*p)*(n[o+1]+n[a+1]+n[c+1])+(l*h-u*f)*(n[o+2]+n[a+2]+n[c+2])<0){let v=s[r+1];s[r+1]=s[r+2],s[r+2]=v}}}var gx={D:[[0,0,0,4,1.4,4,2,3.2,2,.8,1.4,0,0,0]],C:[[2,4,0,4,0,0,2,0]],4:[[0,4,0,1.4,2,1.4],[1.6,2.4,1.6,0]],0:[[0,0,0,4,2.2,4,2.2,0,0,0]],1:[[.6,4,.6,0]],S:[[2,4,0,4,0,2,2,2,2,0,0,0]],V:[[0,4,1,0,2,4]],A:[[0,0,1,4,2,0],[.5,1.3,1.5,1.3]],R:[[0,0,0,4,2,4,2,2,0,2],[1,2,2,0]],T:[[0,4,2,4],[1,4,1,0]],P:[[0,0,0,4,2,4,2,2,0,2]],I:[[1,4,1,0]],L:[[0,4,0,0,2,0]],E:[[2,4,0,4,0,0,2,0],[0,2,1.6,2]],N:[[0,0,0,4,2,0,2,4]],H:[[0,0,0,4],[2,0,2,4],[0,2,2,2]],U:[[0,4,0,0,2,0,2,4]],Q:[[0,0,0,4,2,4,2,0,0,0],[1.3,1,2.4,-.6]],W:[[0,4,.5,0,1,3,1.5,0,2,4]]};function Fs(i,t,e,n,s,r,o,a,c,l=.55,u=3.1,d=1){let f=s/4,h=Math.cos(r),p=Math.sin(r),y=i.idx.length,v=a<0?1:-1,m=0;for(let A of t){for(let M of gx[A]||[])for(let _=0;_<M.length-2;_+=2){let[S,b,I,O]=[M[_],M[_+1],M[_+2],M[_+3]],g=qi(I-S,O-b),x=(I-S)/g*l/2,E=(O-b)/g*l/2;S-=x,b-=E,I+=x,O+=E;let N=[[S-E,b+x],[S+E,b-x],[I+E,O-x],[I-E,O+x]].map(([P,k])=>{let Y=(m+P)*f*d,L=(4-k)*f,G=e+v*(Y*h-L*p),R=n+Y*p+L*h;return i.v({position:[a*o(G,R),Pe(R),Le(G)],normal:[a,0,0],uv:[0,0],aCol:c[0],aMat:c[1],aAO:1})});i.idx.push(N[0],N[1],N[2],N[0],N[2],N[3])}m+=(A==="1"||A==="I")&&d>1?1.9:u}Ns(i,y)}function Ao(i,t,e=1.25,n=.0135,s=[-.45,0,-1.08],r=[68,104,152]){let o=new Uint8Array(r[0]*r[1]*r[2]),a=(l,u,d)=>{let f=(l-s[0])/n|0,h=(u-s[1])/n|0,p=(d-s[2])/n|0;return f<0||h<0||p<0||f>=r[0]||h>=r[1]||p>=r[2]?-1:(p*r[1]+h)*r[0]+f};for(let l of i){let u=l.d.position,d=l.idx;for(let f=0;f<d.length;f+=3){let h=d[f]*3,p=d[f+1]*3,y=d[f+2]*3,v=Xr(qi(u[p]-u[h],u[p+1]-u[h+1],u[p+2]-u[h+2]),qi(u[y]-u[h],u[y+1]-u[h+1],u[y+2]-u[h+2]),qi(u[y]-u[p],u[y+1]-u[p+1],u[y+2]-u[p+2])),m=Math.ceil(v/n)||1;for(let A=0;A<=m;A++)for(let M=0;M<=m-A;M++){let _=A/m,S=M/m,b=1-_-S,I=a(u[h]*b+u[p]*_+u[y]*S,u[h+1]*b+u[p+1]*_+u[y+1]*S,u[h+2]*b+u[p+2]*_+u[y+2]*S);I>=0&&(o[I]=1)}}}let c=[];for(let l=0;l<30;l++){let u=1-(l+.5)/15,d=Math.sqrt(1-u*u),f=l*2.39996;c.push([Math.cos(f)*d,u,Math.sin(f)*d])}for(let l of t){let u=l.d.position,d=l.d.normal,f=l.d.aAO;for(let h=0;h<f.length;h++){let p=u[h*3],y=u[h*3+1],v=u[h*3+2],m=d[h*3],A=d[h*3+1],M=d[h*3+2],_=0,S=0;for(let b of c){let I=b[0]*m+b[1]*A+b[2]*M;if(!(I<.15)){S+=I;for(let O=1;O<8;O++){let g=n*(.7+O),x=a(p+m*n*1.3+b[0]*g,y+A*n*1.3+b[1]*g,v+M*n*1.3+b[2]*g);if(x>=0&&o[x]){_+=I*(1-O/10);break}}}}f[h]*=Xr(.1,1-_/S*e)}}}var Ae=j,Bf=Math.hypot,Ii=Math.min,pn=Math.max,li=Math.abs,bs=Math.PI,fn=(i,t=0,e=1)=>Ii(e,pn(t,i)),He=(i,t,e)=>i+(t-i)*e,En=(i,t,e)=>{let n=fn((e-i)/(t-i));return n*n*(3-2*n)},pe,vx={helmet:[[.018,.018,.02],[0,.2,0,3]],helmetB:[[.01,.01,.011],[0,.3,0,3]],sRed:[[.03,.03,.033],[0,.3,0,3]],sWhite:[[.045,.045,.048],[0,.4,0,3]]},Nf=(i,t,e)=>Math.exp(-(((i-t)/e)**2));var xx=i=>612-i*430;function Ff(i,t){let e=n=>{let s=0;for(;s<i.length-2&&n>i[s+1][0];)s++;let r=i[pn(0,s-1)],o=i[s],a=i[s+1],c=i[Ii(i.length-1,s+2)],l=fn((n-o[0])/(a[0]-o[0]));return o.map((u,d)=>{let f=(a[d]-r[d])/(a[0]-r[0]||1)*(a[0]-o[0]),h=(c[d]-o[d])/(c[0]-o[0]||1)*(a[0]-o[0]),p=l*l,y=p*l;return(2*y-3*p+1)*u+(y-2*p+l)*f+(3*p-2*y)*a[d]+(y-p)*h})};return(n,s,r=0)=>{let o=e(s),a=Math.cos(n),c=Math.sin(n),l=2/(o[6]||2.4),u=pn(.002,o[1]),d=pn(.002,c>0?o[2]:o[3]),f=u*Math.sign(a)*li(a)**l,h=d*Math.sign(c)*li(c)**l,p=f/(u*u),y=h/(d*d),v=Bf(p,y)||1;p/=v,y/=v;let m=r+(t?t(n,s,f,h):0);return[f+(o[4]||0)+p*m,s,h+(o[5]||0)+y*m]}}function kf(i,t,e,n,s,r,o,a=3){let c=[];for(let h=0;h<=r;h++)for(let p=0;p<=s;p++)c.push(t(p/s*2*bs,He(e,n,h/r)));let l=i.n,u=i.idx.length,d=s+1,f=(h,p)=>[h[0]-p[0],h[1]-p[1],h[2]-p[2]];for(let h=0;h<=r;h++)for(let p=0;p<=s;p++){let y=c[h*d+p],v=f(c[h*d+(p+1>s?1:p+1)],c[h*d+(p?p-1:s-1)]),m=f(c[Ii(r,h+1)*d+p],c[pn(0,h-1)*d+p]),A=[m[1]*v[2]-m[2]*v[1],m[2]*v[0]-m[0]*v[2],m[0]*v[1]-m[1]*v[0]],M=Bf(...A)||1;A=A.map(b=>b/M);let _=p/s*2*bs;A[0]*Math.cos(_)+A[2]*Math.sin(_)<0&&(A=A.map(b=>-b));let S=o(_,y[1],y[0],y[2]);i.v({position:y,normal:A,uv:[p/s,y[1]],aCol:S[0],aMat:S[1],aAO:1})}for(let h=0;h<r;h++)for(let p=0;p<s;p++){let y=l+h*d+p;i.quad(y,y+d,y+d+1,y+1)}for(let[h,p,y]of[[1,0,-1],[2,r,1]])if(a&h){let v=[0,0,0];for(let M=0;M<s;M++)for(let _=0;_<3;_++)v[_]+=c[p*d+M][_]/s;let m=o(0,v[1],v[0],v[2]),A=i.v({position:v,normal:[0,y,0],uv:[0,0],aCol:m[0],aMat:m[1],aAO:1});for(let M=0;M<s;M++){let _=l+p*d+M,S=i.v({position:c[p*d+M],normal:[0,y,0],uv:[0,0],aCol:m[0],aMat:m[1],aAO:1});M===s-1&&i.v({position:c[p*d],normal:[0,y,0],uv:[0,0],aCol:m[0],aMat:m[1],aAO:1}),i.tri(A,S,S+1)}}Ns(i,u)}function Yr(i,t,e,n,s,r){let o=new zr(new gs(t.map(a=>new zt(a[0],a[1]))),{depth:e,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:1});mn(i,o,s,r,1)}var _h=(i,t=-.2)=>Ao([i],[i],1,.0125,[-.32,t,-.32],[52,80,52]),zf=(i,t=1)=>[[1,1,1],[i,.52,t,8]];function Of(i,t,e,n){let s=(r,o=20)=>Array.from({length:o},(a,c)=>[Math.cos(c/o*6.2832)*r,Math.sin(c/o*6.2832)*r]);Yr(i,s(t),.01,.006,pe.armor,e),n&&Yr(i,s(t*.9),.015,.0025,pe.sRed,e),Yr(i,s(t*.78),.0165,.003,pe.armor,e),Yr(i,[[-t*.46,t*.34],[0,t*.16],[t*.46,t*.34],[t*.3,-t*.06],[0,-t*.48],[-t*.3,-t*.06]].map(r=>[-r[0],-r[1]]),.0205,.0012,pe.sWhite,e)}function Hf({mesh:i,flesh:t,body:e,steerIn:n,PIV:s,girl:r=!1}){pe=r?{...ot,...vx}:ot;let o=r?{g:[-.045,-.145,.14],f:[.182,.478,-.315],hy:-.012,hz:.03,hp:.1,cp:.1,max:1.16}:{g:[0,0,0],f:[.19,.412,-.272],hy:0,hz:0,hp:0,cp:0,max:9},a=new Mn,c=new Mn,l=new Mn;e.add(a),a.add(c),c.add(l),c.position.set(0,.115,-.008);{let J=new Ke(Sn);l.position.set(0,.434,.024),l.scale.setScalar(r?.86:.93),kf(J,Ff([[-.03,.052,.05,.055,0,0,2],[.03,.054,.052,.056,0,.004,2],[.08,.056,.054,.058,0,.008,2]]),-.03,.08,20,6,()=>pe.pants2);let rt=(xt,Et,Rt)=>Qe(Qe(li(Et-.15+(Rt-.1)*.1)-.043,-(Rt-.03-li(xt)*.1),.006),li(xt)-.2,.002),St=(xt,Et,Rt)=>{let _t=li(xt),it=qr(xt,Et-.15,Rt+.004,.124,.134,.146);return it=qe(it,On(xt,Et-.16,Rt+.072,.078,.07,.078,.03),.05),it=qe(it,Qe(On(xt,Et-.078,Rt-.07,.088,.04,.088,.03),_t*.62+(Rt-.1)*.8-.062,.012),.022),it=Qe(it,-(Et-.036-Rt*.1),.006),it=qe(it,Qe(On(xt,Et-.236,Rt+.115,.052,.01,.05,.006),-(Et-.222),.004),.012),it=qe(it,Qe(On(_t-.036,Et-.28,Rt-.012,.012,.012,.058,.005),Et-.292,.003),.006),Qe(it,-Qe(rt(xt,Et,Rt),-(it+.009),.002),.002)};Vf(J,St,[-.15,.01,-.18],[.15,.312,.19],.0078,(xt,Et,Rt)=>{let _t=li(xt),it=Et-.15+(Rt-.1)*.1;return li(it)<.0445&&Rt>.026||Et<.05||Et<.095-Rt*.12||Et-.17>li(Rt+.02)*-.2&&_t<.018||Et-.125+Rt*.32<0&&Rt<.04?pe.helmetB:pe.helmet});for(let xt of[-1,1]){let Et=[];for(let Rt=0;Rt<=16;Rt++){let _t=He(bs,1.22,Rt/16),it=.05,pt=.22;for(let Nt=0;Nt<18;Nt++){let It=(it+pt)/2,$t=Math.cos(_t)*It;St(xt*Math.sin(_t)*It,.125-$t*.32,$t)<0?it=It:pt=It}Et.push([xt*Math.sin(_t)*(it+6e-4),.125-Math.cos(_t)*it*.32,Math.cos(_t)*(it+6e-4)])}Ie(J,Et,.0052,pe.sRed,40,6,1)}{let Rt=J.n,_t=J.idx.length;for(let it=0;it<=8;it++)for(let pt=0;pt<=36;pt++){let Nt=He(-1.38,1.38,pt/36),It=He(-.31,.33,it/8),$t=[Math.sin(Nt)*Math.cos(It)*.1255,.15-(Math.cos(Nt)*.144-.1)*.1+Math.sin(It)*.134,-.004+Math.cos(Nt)*Math.cos(It)*.1475];J.v({position:$t,normal:[Math.sin(Nt)*Math.cos(It),Math.sin(It),Math.cos(Nt)*Math.cos(It)],uv:[0,0],aCol:pe.visor[0],aMat:pe.visor[1],aAO:1})}for(let it=0;it<8;it++)for(let pt=0;pt<36;pt++){let Nt=Rt+it*37+pt;J.quad(Nt,Nt+1,Nt+36+2,Nt+36+1)}Ns(J,_t);for(let it of[-.32,.34])Ie(J,Array.from({length:13},(pt,Nt)=>{let It=He(-1.36,1.36,Nt/12);return[Math.sin(It)*Math.cos(it)*.1275,.15-(Math.cos(It)*.144-.1)*.1+Math.sin(it)*.134,-.004+Math.cos(It)*Math.cos(it)*.1495]}),.0032,pe.helmetB,30,5,1)}for(let xt of[-1,1]){Zt(J,[xt*.112,.15,.012],[xt*.131,.15,.012],.024,.02,pe.armor,8,1),Zt(J,[xt*.129,.15,.012],[xt*.1325,.15,.012],.009,.008,pe.steel,6,1);for(let Et=0;Et<3;Et++)we(J,xt*(.03+Et*.013),.086-Et*.002,.1505-Et*.009,.0045,.01,.004,pe.dark,0,xt*.5);we(J,xt*.036,.292,.045,.008,.003,.014,pe.dark,.28)}for(let xt=-1;xt<=1;xt++)we(J,xt*.024,.168,-.152,.008,.013,.004,pe.dark,-.1);_h(J,-.1),i(J.geo(),l)}let u=.285,d=.262,f=.425,h=.425,p=[],y=r?[.16,.352,-.012]:[.202,.352,-.014],v=r?[.088,-.032,.008]:[.096,-.032,.01];for(let J of[1,-1]){let rt=new Ke(Sn),St=new Mn,xt=[.293+o.g[0],1.0512+o.g[1],.2795+o.g[2]],Et=[.388+o.g[0],1.0512+o.g[1],.237+o.g[2]],Rt=new Ae(Et[0]-xt[0],0,Et[2]-xt[2]).normalize(),_t=new Ae(-Rt.z,0,Rt.x).normalize();_t.z<0&&_t.negate();let it=(ut,Tt,Ct)=>{let Wt=new Ae(He(xt[0],Et[0],ut),xt[1],He(xt[2],Et[2],ut)).addScaledVector(_t,Math.cos(Ct)*Tt);return[J*Wt.x,Wt.y+Math.sin(Ct)*Tt,Wt.z]};for(let ut=0;ut<4;ut++){let Tt=.16+ut*.235,Ct=.0285;ut===0?Ie(rt,[it(Tt,.044,1.9),it(Tt,.05,1.1),it(Tt,.068,.55),it(Tt,.08,.12),it(Tt,.076,-.18)],.0098,pe.glove,14,8,1):Ie(rt,[it(Tt,.042,2),it(Tt,.041,1.25),it(Tt,.037,.45),it(Tt,Ct+.003,-.5),it(Tt,Ct,-1.4),it(Tt,Ct,-2.1)],.01-ut*4e-4,pe.glove,18,8,1);let he=it(Tt,.049,1.55);Zt(rt,he,it(Tt,.056,1.5),.0088,.006,pe.sWhite,6,1)}Ie(rt,[it(.02,.046,2.6),it(-.06,.04,3.3),it(-.02,.032,4.1),it(.12,.03,4.7)],.0108,pe.glove,12,8,1);let pt=[J*(.345+o.g[0]),1.082+o.g[1],.178+o.g[2]];{let ut=it(.08,.04,1.9),Tt=it(.93,.038,1.9),Ct=it(.93,.034,3.4),Wt=it(.08,.034,3.4),he=(ie,Xe)=>[pt[0]+ie,pt[1]+Xe,pt[2]+.004],_e=[[ut,he(-J*.027,.017)],[Tt,he(J*.025,.017)],[Ct,he(J*.025,-.017)],[Wt,he(-J*.027,-.017)]],ae=rt.idx.length;for(let ie=0;ie<4;ie++){let Xe=_e[ie],Zn=_e[(ie+1)%4],on=[Xe[0],Zn[0],Zn[1],Xe[1]],ln=new Ae(...on[1]).sub(new Ae(...on[0])),gn=new Ae(...on[3]).sub(new Ae(...on[0])),Oe=ln.cross(gn).normalize(),sn=new Ae(...on[0]).add(new Ae(...on[2])).multiplyScalar(.5),hn=new Ae(...ut).add(new Ae(...Ct)).add(new Ae(..._e[0][1])).add(new Ae(..._e[2][1])).multiplyScalar(.25);Oe.dot(sn.sub(hn))<0&&Oe.negate();let Ve=on.map(xn=>rt.v({position:xn,normal:[Oe.x,Oe.y,Oe.z],uv:[0,0],aCol:pe.leather[0],aMat:pe.leather[1],aAO:1}));rt.quad(...Ve)}for(let ie of _e.flatMap((Xe,Zn)=>[[Xe[0],Xe[1]],[Xe[0],_e[(Zn+1)%4][0]]]))Zt(rt,ie[0],ie[1],.0085,.0085,pe.leather,7,1);Ns(rt,ae);let De=[(ut[0]+Tt[0]+pt[0]*2)/4,(ut[1]+Tt[1])/4+pt[1]/2+.014,(ut[2]+Tt[2])/4+pt[2]/2];we(rt,De[0],De[1],De[2]+.004,.027,.005,.021,pe.sWhite,-.1,0,0,1),we(rt,De[0],De[1]+.005,De[2]+.004,.017,.003,.013,pe.sRed,-.1,0,0,1)}Zt(rt,[pt[0],pt[1]-.002,pt[2]+.014],[pt[0]+J*.004,pt[1]+.01,pt[2]-.036],.034,.04,pe.leather,14,1),Zt(rt,[pt[0]+J*.001,pt[1]+.003,pt[2]-.006],[pt[0]+J*.002,pt[1]+.006,pt[2]-.018],.0385,.0395,pe.armor,14,1),Ao([rt],[rt],.9,.008,[J>0?.2+o.g[0]:-.5+o.g[0],.95+o.g[1],.08+o.g[2]],[40,34,40]),n.add(St),St.position.set(...pt);let Nt=new Ke(Sn),It=Ff([[.28,.05,.05,.052,0,0,2.4],[.34,.049,.049,.052,0,0,2.4],[.4,.045,.05,.048,0,.004,2.4],[.44,.04,.048,.044,0,.008,2.3]],(ut,Tt)=>-.002*Nf(Tt,.345,.004));kf(Nt,It,.275,.44,26,18,(ut,Tt,Ct,Wt)=>Tt<.3?pe.leather:Wt>.012?pe.sWhite:pe.leather);for(let ut of[.325,.372]){for(let Wt=0;Wt<22;Wt++){let he=Wt/22*2*bs;Zt(Nt,It(he,ut,.001),It(he+2*bs/22,ut,.001),.0065,.0065,pe.leather,4,1)}let Tt=m(J),Ct=It(Tt>0?0:bs,ut,.004);we(Nt,Ct[0],ut,0,.005,.012,.014,pe.redD,0,0,0,1)}_h(Nt,-.12);let $t=new Ke(Sn),Dt=(ut,Tt,Ct)=>[Za(ut),xx(Tt),Ct],Qt=ut=>Le(ut);ye($t,[Dt(-.052,.075,1),Dt(.046,.078,1),Dt(.052,.045),Dt(.075,.008),Dt(.12,-.022),Dt(.168,-.036),Dt(.196,-.056),Dt(.197,-.074,1),Dt(-.07,-.074,1),Dt(-.077,-.045),Dt(-.066,0),Dt(-.058,.04)],{w:(ut,Tt)=>{let Ct=Qt(ut),Wt=Pe(Tt);return He(.036,.046,En(-.02,.11,Ct))-.02*En(.14,.2,Ct)-.012*En(-.045,.05,Wt)*En(0,.08,Ct)-.014*En(-.05,0,Wt)*En(.05,.15,Ct)+.004*En(-.05,-.075,Wt)},bev:[.013,.014],steps:2,m:(ut,Tt)=>{let Ct=Qt(ut),Wt=Pe(Tt);return Ct>.135?pe.leather:Ct<-.035?Wt>.012&&Wt<.04?pe.redD:pe.leather:Wt<-.028+Ct*.12?pe.sWhite:pe.leather},crown:.004,h:.011}),ye($t,[Dt(-.08,-.07,1),Dt(.2,-.07,1),Dt(.201,-.082,1),Dt(.18,-.089,1),Dt(.055,-.089,1),Dt(.04,-.083,1),Dt(.008,-.083,1),Dt(.002,-.1,1),Dt(-.074,-.1,1),Dt(-.081,-.092,1)],{w:ut=>{let Tt=Qt(ut);return He(.039,.05,En(-.02,.11,Tt))-.019*En(.14,.205,Tt)-.006*Nf(Tt,.025,.03)},bev:[.003,.003],m:pe.pants2,it:0,h:.012});for(let ut=0;ut<5;ut++){let Tt=.056+ut*.013,Ct=.026-ut*.0125;Zt($t,[-.022,Ct,Tt],[.022,Ct,Tt],.0032,.0032,pe.pants2,5,1)}we($t,0,-.02,.128,.024,.004,.022,pe.pants2,.32,0,0,1);for(let ut of[-1,1])we($t,ut*.0415,.022,-.004,.004,.022,.022,pe.armor,.1,0,0,1),Zt($t,[ut*.042,.024,-.002],[ut*.048,.024,-.002],.008,.007,pe.steel,8,1);_h($t,-.14);let tt=()=>{let ut=new Mn;return e.add(ut),ut};i(rt.geo(),St).position.set(-pt[0],-pt[1],-pt[2]);let Mt=[tt(),i(Nt.geo(),e),i($t.geo(),e)];p.push({s:J,arm:[tt(),tt()],hand:St,leg:Mt,wr:new Ae(...pt),off:0})}function m(J){return-J}let A=new Ae,M=new Ae,_=new Ae,S=new Ae,b=new Ae,I=new de,O=new de,g=new Ae,x=new Ae,E=new Ae,N=new Ae,P=(J,rt,St,xt)=>{S.subVectors(St,rt).normalize(),_.crossVectors(S,xt).normalize(),b.crossVectors(_,S),I.makeBasis(_,S,b),J.position.copy(rt),J.quaternion.setFromRotationMatrix(I)},k=(J,rt,St,xt,Et,Rt)=>{let _t=A.subVectors(rt,J),it=Ii(_t.length(),(St+xt)*.999);_t.normalize();let pt=(St*St-xt*xt+it*it)/(2*it),Nt=Math.sqrt(pn(0,St*St-pt*pt));return M.copy(Et).addScaledVector(_t,-Et.dot(_t)).normalize(),Rt.copy(J).addScaledVector(_t,pt).addScaledVector(M,Nt)},Y={},L=(J,rt,St,xt,Et)=>{let Rt=Y[J]||(Y[J]=[rt,0]);for(let _t=pn(1,Math.ceil(Et*120)),it=Et/_t;_t--;)Rt[1]+=((rt-Rt[0])*St*St-Rt[1]*2*xt*St)*it,Rt[0]+=Rt[1]*it;return Rt[0]},G=(J,rt,St)=>Math.sin(J*rt+St)*.5+Math.sin(J*rt*1.73+St*2.1)*.3+Math.sin(J*rt*2.91+St*.7)*.2,R=0,B=null,q=0,X=0,st=0,ht=0,U=0,w=0,z={t:2,y:0,p:0,hold:0},V=new de,Z=new zn,$=new zn,Q=new Ae,mt=new Ae(0,0,1),H=new de,W=(J,rt)=>.01*G(rt,2.3,1)*fn(J.speed/6)*(1-J.slide)+.05*G(rt,.5,4)*J.foot*fn(1-J.speed)*.4;function T(J,rt,St,xt,Et=!1){let Rt=J.slide,_t=J.donut||0,it=J.speed,pt=J.foot,Nt=J.footSide,It=1-Rt,$t=J.grounded?0:1,Dt=Et?0:1,Qt=He(J.lean,J.steer*.95*fn(it/6),.72),tt=fn(li(Qt)*1.75)*It*(1-pt),Ot=fn(J.beta,-1.1,1.1)*fn(it/4),Mt=fn(J.aLong,-11,8),ut=fn(Mt/5)*(1-.6*Rt),Tt=fn(-Mt/9),Ct=fn((Mt-w)/pn(rt,.001)*.02,-1,1);w=Mt,B===null&&(B=J.cue),J.cue!==B&&(B=J.cue,R=1),R=pn(0,R-rt*2.6),J.shiftT&&!X&&(st=1),X=J.shiftT,st=pn(0,st-rt*5),it>.15&&(q=(q+it*rt/.8)%1),ht=it<.4&&J.throttle<.08?ht+rt:0;let Wt=fn(it/9)*Dt,he=En(12,32,it)*Dt,_e=fn(1-it/1.5)*Dt,ae=Math.sin(St*He(1.7,2.5,Wt))*Dt,De=fn(J.suspV,-2.5,2.5)*Dt;if(z.t-=rt,z.t<0&&Dt)if(z.hold)z.hold=0,z.y=z.p=0,z.t=He(1.6,3.2,Math.random())*(_e>.5?1:1.7);else{let ue=Math.random(),tn=Math.random()<.5?-1:1;z.hold=1,ue<.28?(z.y=0,z.p=.3,z.t=.45):(z.y=tn*He(.35,.85,Math.random())*He(.55,1,_e),z.p=He(-.05,.1,Math.random()),z.t=He(.5,1.5,Math.random())*He(.6,1,_e))}let ie=Dt*(1-tt)*It*(1-.5*he),Xe=L("gy",z.y*ie,9,.85,rt),Zn=L("gp",z.p*ie,9,.85,rt),on=Math.sin(St*90)*.0012*(J.rpm/9e3)*Dt,ln=L("hx",Qt*.118*It*(1-pt)+Nt*.035*pt-J.lean*.15*Rt+J.steer*.1*_t,11.5,.72,rt)+.01*G(St,.43,2)*ie*He(.6,1.5,_e),gn=L("hz",-.335+o.hz-.035*ut-.09*fn(J.up||0)+.06*Tt-.03*En(20,38,it)+.085*Rt+.05*_t+.055*pt,9,.65,rt)+.008*G(St,.31,5)*ie,Oe=L("hy",.9+o.hy-J.susp*.55*(1-(J.sit||0))+.085*$t+.04*Rt+.02*R+.014*fn(-J.suspV,0,3)+.012*tt,13,.42,rt)+on;a.position.set(ln,Oe,gn),a.rotation.set(L("hp",.43+o.hp+.07*ut+.1*En(18,40,it)-.05*Tt-.17*pt-.1*Rt,9,.7,rt),L("hyw",Qt*.24*It*(1-pt)+Ot*.2,11,.75,rt),L("hr",-Qt*.07*It*(1-pt)+J.lean*.34*Rt,11,.7,rt)+.014*G(St,.43,2)*ie*(1+_e),"YXZ");let sn=L("cp",Ii(o.max-a.rotation.x,.3+o.cp+.3*ut+.3*En(14,38,it)-.2*Tt-Ct*.1+.1*tt-.12*Rt-.12*$t+.42*fn(J.up||0,-.2,.6)+.1*R-.15*pt),9,.55,rt)+ae*He(.007,.017,_e)+.01*G(St,6.1,1)*he+L("sv",De*.035,14,.4,rt)+.035*st*(1-st)*4;c.rotation.set(sn,L("cy",Qt*.16*It*(1-pt)+Ot*.42+J.delta*.3,11,.6,rt)+.02*G(St,.57,3)*ie*(1+1.4*_e)+Xe*.16,L("cr",-Qt*.12*It*(1-pt)+J.lean*.5*Rt+J.steer*.1*_t,11,.6,rt)+.013*G(St,4.7,6)*he+.014*G(St,.5,8)*ie,"YXZ");let hn=L("ly",fn(Ot*.62+Qt*.75*It*(1-pt)+J.steer*.55*_t,-.95,.95),12,.8,rt),Ve=L("lr",J.lean*.62+Qt*.1*It,11,.75,rt),xn=a.rotation.x+sn;l.rotation.set(-xn*.86+.04+.85*fn(J.up||0,-.2,.6)+Zn+L("np",Tt*.1-ut*.05-De*.05,13,.35,rt)+.016*G(St,7.3,2)*he-ae*.01,hn+Xe,Ve+.022*G(St,.8,9)*ie+.012*G(St,5.9,4)*he,"YXZ"),a.updateMatrix(),c.updateMatrix(),O.makeRotationFromQuaternion(xt),U=L("rest",ht>2.6&&ht%17<11.5?1:0,5.5,.95,rt);let _n=p.map(ue=>ue.wr.clone().sub(s).applyMatrix4(O).add(s)),Bn=ue=>new Ae(ue.s*(y[0]-.012*tt*(ue.s===Math.sign(Qt)?1:0)),y[1]+ae*He(.002,.006,_e)+.01*ut+.008*Tt+.004*G(St,1.1,ue.s*3)*ie,y[2]+.016*Tt+.01*ut).applyMatrix4(c.matrix).applyMatrix4(a.matrix);p.forEach((ue,tn)=>{ue.off=ue.s>0?fn(U):0,ue.off>.001&&(V.makeRotationFromQuaternion(ue.leg[0].quaternion).setPosition(ue.leg[0].position),Q.set(-ue.s*.012,.215,.128).applyMatrix4(V),_n[tn].lerp(Q,ue.off),_n[tn].y+=.07*Math.sin(bs*ue.off))});for(let ue=0;ue<7;ue++){let tn=0;if(p.forEach((at,gt)=>{at.off<.5&&(tn=pn(tn,Bn(at).distanceTo(_n[gt])-(u+d)*.985))}),tn<=0)break;let D=1-fn(tn*3.5,.08,.45);c.rotation.x+=Ii(tn,.1)*1.1,c.rotation.y*=D,c.rotation.z*=D,a.rotation.y*=D,a.position.x*=D,a.position.z+=Ii(tn,.1)*.5,a.updateMatrix(),c.updateMatrix()}p.forEach((ue,tn)=>{let D=ue.s,at=Bn(ue),gt=_n[tn],vt=Math.sign(Qt||1)===D?1:0;g.set(D*(.8+.45*Rt+.3*ut-.25*tt*vt+.1*G(St,2.7,D)*he+.05*G(St,.7,D*2)*ie),-.78+.7*Rt+.15*ut-.25*tt*vt+.2*tt*(1-vt)-.25*pt+.1*G(St,3.3,D*4)*he-.5*ue.off,-.4-.5*ue.off),k(at,gt,u,d,g,E),x.set(-D*.25,.35,1),P(ue.arm[0],at,E,x),P(ue.arm[1],E,gt,x.set(-D*.7,.25,.7)),ue.off>.001?(H.copy(O).invert(),Q.copy(gt).sub(s).applyMatrix4(H).add(s),ue.hand.position.copy(Q),S.set(0,1,0).applyQuaternion(ue.leg[0].quaternion),Z.setFromUnitVectors(mt,S),ue.hand.quaternion.copy($).slerp(Z,ue.off*.9)):(ue.hand.position.copy(ue.wr),ue.hand.quaternion.copy($));let lt=Math.sign(J.lean||1)===D,kt=lt?pn(fn((Rt-.18)*1.6)*(it>3||_t>.2?1:0),_t):0,jt=D===Nt?pt*(1-_t)*($t?0:1):0,Xt=L("ft"+tn,pn(kt,jt),9,.62,rt),ne=L("kn"+tn,vt?tt*fn(it/5)*(1-.45*En(.62,.95,li(J.lean))):-.1*tt,13,.58,rt),le=jt>kt&&D===Nt,fe=new Ae(D*v[0],v[1],v[2]).applyMatrix4(a.matrix),se=J.lean,Te=le?En(.15,.5,it)*(1-En(1.7,2.6,it)):0,K=q<.6,ft=K?He(.27,-.21,q/.6):He(-.21,.27,En(0,1,(q-.6)/.4)),At=K?0:.06*Math.sin((q-.6)/.4*bs),Pt=Math.sin(St*23+tn)*.012*Xt*fn(it/6),Lt=le?.32:.5,te=le?He(He(-.05,.2,En(.8,3,it)),ft,Te):He(.34,.2,_t),qt=le?.1+At*Te+En(1.8,3.4,it)*(.035+.02*Math.sin(St*17)):pn(.1,.115+Math.tan(li(se))*Lt*.95)+Pt,oe=new Ae(D*He(o.f[0]+.012*pn(0,ne),Lt,Xt),He(o.f[1]+.01*pn(0,ne),qt,Xt)+($t?.02:0),He(o.f[2]-.018*pn(0,ne),te,Xt)),xe=Math.cos(J.lean),me=Math.sin(J.lean),Ue=e.position.y+Ii((oe.z-.07)*J.pitch,(oe.z+.19)*J.pitch),re=Be=>(.106+(le?At*Te+En(1.8,3.4,it)*(.03+.02*Math.sin(St*17)):0)*Xt+.008+.045*(1-Xt)*li(me)-Ue+Be*me)/xe;$t||(oe.y=pn(oe.y,re(oe.x)));let ce=oe.distanceTo(fe),ve=(f+h)*.985;ce>ve&&oe.lerp(fe,1-ve/ce);let Ce=He(.17+1.75*pn(0,ne)+.8*Ii(0,ne)+.05*G(St,.61,D*5)*ie+.12*_e,1,Xt),Ht=re(0)+.03;if(g.set(D*Ce,.55,He(1,.85,Xt)),k(fe,oe,f,h,g,E),!$t)for(let Be=0;Be<6&&E.y<re(E.x)-.035;Be++)g.x*=.72,g.y+=.12,k(fe,oe,f,h,g,E);P(ue.leg[0],fe,E,x.set(D*.1,1,.5)),P(ue.leg[1],E,oe,x.set(D*He(.12+.55*pn(0,ne),.5,Xt),.25,1));let Vt=D*He(.12+.42*pn(0,ne),.42,Xt),Yt=He(.1+(D<0?.16*Tt:0)-(D>0?.5*st*(1-st)*2:0)+.02*G(St,.9,D*7)*ie,.03,Xt);N.set(-Math.sin(se)*Xt,1,0).normalize(),b.set(Math.sin(Vt),-Math.sin(Yt),Math.cos(Vt)).normalize(),_.crossVectors(N,b).normalize(),S.crossVectors(b,_),I.makeBasis(_,S,b),ue.leg[2].position.copy(oe),ue.leg[2].quaternion.setFromRotationMatrix(I)}),et&&et(J,rt,St),Bt&&Ut((ue,tn)=>bt[tn].multiplyMatrices(ue,Bt.inv[tn]))}let et=null,nt=null;if(r){let Et=new Ae(0,.045,-.112),Rt=Array.from({length:11},()=>new Ae),_t=Rt.map(()=>new Ae),it=new de,pt=new de,Nt=new de,It=new Ae,$t=new Ae,Dt=new Ae,Qt=new Ae,tt=new Ae,Ot=new Ke(Sn),Mt=0,ut=Wt=>[[.03+.004*(Wt%3),.014+.002*(Wt%3),.008],[0,.4,0,7]];for(let Wt=0;Wt<9;Wt++){let he=Ot.n,_e=ut(Wt);for(let ae=0;ae<11;ae++)for(let De=0;De<=6;De++)Ot.v({position:[0,0,0],normal:[0,1,0],uv:[De/6,ae/11],aCol:_e[0],aMat:_e[1],aAO:He(.55,1,ae/11)});for(let ae=0;ae<10;ae++)for(let De=0;De<6;De++){let ie=he+ae*7+De;Ot.quad(ie,ie+1,ie+6+2,ie+6+1)}}nt=i(Ot.geo(),e);let Tt=nt.geometry.attributes.position,Ct=nt.geometry.attributes.normal;{let Wt=new Ke(Sn);Zt(Wt,[0,.05,-.09],[0,.04,-.122],.017,.015,pe.dark,12,1),i(Wt.geo(),l)}et=(Wt,he,_e)=>{l.updateMatrix(),pt.multiplyMatrices(a.matrix,c.matrix),it.multiplyMatrices(pt,l.matrix),Nt.copy(pt).invert(),tt.copy(Et).applyMatrix4(it);let ae=Wt.speed,De=Wt.beta||0,ie=!Mt||tt.distanceTo(Rt[0])>.6,Xe=ie?.008:he/pn(1,Math.ceil(he/.0085)),Zn=ie?140:Math.round(he/Xe),on=1.4+ae*.13;ie&&(Mt=1,Rt.forEach((ln,gn)=>{ln.set(tt.x,tt.y-gn*.04*.8,tt.z-gn*.04*.6),_t[gn].copy(ln)}));for(let ln=0;ln<Zn;ln++){let gn=_e+ln*Xe,Oe=3+ae*.62,sn=Ii(1,ae/16)*(2.2+ae*.1);for(let hn=1;hn<11;hn++){let Ve=Rt[hn],xn=_t[hn],_n=hn/11;It.copy(Ve).sub(xn).multiplyScalar(Math.exp(-(ie?14:2.2)*Xe)).clampLength(0,.05),xn.copy(Ve),Ve.add(It);let Bn=Math.sin(De)*ae-(Wt.r||0)*.5,ue=-Math.cos(De)*ae,tn=Math.sin(gn*Oe-hn*.85)+.6*Math.sin(gn*Oe*1.7-hn*1.3+2);It.set(Math.sin(Wt.lean)*-9.8+on*(Bn-It.x/Xe)*.55+tn*sn*_n,-9.8*Math.cos(Wt.lean)+on*(.1*ae-It.y/Xe)*.45+Math.cos(gn*Oe*1.2-hn*.9)*sn*.8*_n,on*(ue*.55-It.z/Xe)*.55);let D=It.length();D>260&&It.multiplyScalar(260/D),Ve.addScaledVector(It,Xe*Xe)}Rt[0].copy(tt),Dt.set(0,-.55,-.83).transformDirection(it),Rt[1].lerp(Qt.copy(tt).addScaledVector(Dt,.04),.5);for(let hn=0;hn<5;hn++)for(let Ve=1;Ve<11;Ve++){let xn=It.subVectors(Rt[Ve],Rt[Ve-1]),_n=xn.length()||1e-4,Bn=(_n-.04)/_n;Ve===1?Rt[Ve].addScaledVector(xn,-Bn):(Rt[Ve].addScaledVector(xn,-Bn*.6),Rt[Ve-1].addScaledVector(xn,Bn*.4)),Qt.copy(Rt[Ve]).applyMatrix4(Nt),Qt.y>-.1&&Qt.y<.43&&Qt.z>-.122&&li(Qt.x)<.15&&(Qt.z=-.122,Rt[Ve].copy(Qt.applyMatrix4(pt)),_t[Ve].lerp(Rt[Ve],.35))}}for(let ln=0;ln<9;ln++){let gn=ln/8*6.283,Oe=ln===8?0:1;for(let sn=0;sn<11;sn++){let hn=sn/10;$t.subVectors(Rt[Ii(10,sn+1)],Rt[pn(0,sn-1)]).normalize(),Dt.set(1,0,0).addScaledVector($t,-$t.x).normalize(),Qt.crossVectors($t,Dt);let Ve=Math.sin(bs*Ii(1,hn*1.15+.16)),xn=Oe*(.008+.013*Ve)*(1+.35*Math.sin(ln*2.4+hn*5+_e*(2+ae*.3))),_n=(.0065+.006*Ve)*(1-.82*En(.72,1,hn)),Bn=Rt[sn].x+(Dt.x*Math.cos(gn)+Qt.x*Math.sin(gn))*xn,ue=Rt[sn].y+(Dt.y*Math.cos(gn)+Qt.y*Math.sin(gn))*xn,tn=Rt[sn].z+(Dt.z*Math.cos(gn)+Qt.z*Math.sin(gn))*xn;for(let D=0;D<=6;D++){let at=D/6*6.2832,gt=Dt.x*Math.cos(at)+Qt.x*Math.sin(at),vt=Dt.y*Math.cos(at)+Qt.y*Math.sin(at),lt=Dt.z*Math.cos(at)+Qt.z*Math.sin(at),kt=(ln*11+sn)*7+D;Tt.setXYZ(kt,Bn+gt*_n,ue+vt*_n,tn+lt*_n),Ct.setXYZ(kt,gt,vt,lt)}}}Tt.needsUpdate=Ct.needsUpdate=!0}}let yt=Array.from({length:ii},()=>new de),bt=t.uB?t.uB.value:Array.from({length:ii},()=>new de),Bt=null;function Ut(J){yt[0].copy(a.matrix),yt[1].multiplyMatrices(a.matrix,c.matrix),p.forEach((rt,St)=>{[rt.arm[0],rt.arm[1],rt.leg[0],rt.leg[1]].forEach((xt,Et)=>{xt.updateMatrix(),yt[2+Et*2+St].copy(xt.matrix)})}),yt.forEach(J)}T({slide:0,donut:0,speed:13,foot:0,footSide:1,lean:0,steer:0,beta:0,aLong:0,grounded:!0,cue:0,shiftT:0,throttle:.3,suspV:0,susp:0,rpm:3e3,delta:0,pitch:0},1/60,0,new zn,!0);let C=[];Ut((J,rt)=>{C[rt]=J.clone()}),Bt=If(C,J=>J<2?zf(J===0?1:0):zf(1+(J>>1),m(J&1?-1:1)),.01,r);let ct=new $e(Bt.buf.geo(),t.mat);t.depth&&(ct.userData.depthMat=t.depth),e.add(ct);let wt=(J,rt,St,xt,Et)=>{let Rt=C[J],_t=new Ae(0,rt,0).applyMatrix4(Rt),it=new Ae(St,0,xt).normalize().transformDirection(Rt),pt=.01;for(let It=0;It<60;It++){let $t=Bt.field(_t.x+it.x*pt,_t.y+it.y*pt,_t.z+it.z*pt);if($t>-4e-4)break;pt+=pn(8e-4,-$t*.6)}let Nt=new Ae(St,0,xt).normalize();return Pn(Nt.x*(pt-Et),rt,Nt.z*(pt-Et),0,Math.atan2(Nt.x,Nt.z),0)};p.forEach((J,rt)=>{let St=m(J.s),xt=new Ke(Sn),Et=wt(2+rt,.026,St,.1,.008);r||(Yr(xt,[[-.036,-.046],[-.046,-.008],[-.034,.044],[0,.058],[.034,.044],[.046,-.008],[.036,-.046],[0,-.056]],.006,.006,pe.alu2,Et),Yr(xt,[[-.018,-.024],[-.02,.008],[0,.03],[.02,.008],[.018,-.024]],.0115,.003,pe.sRed,Et),i(xt.geo(),J.arm[0]),xt=new Ke(Sn),Of(xt,.034,wt(4+rt,.002,St*.45,-.9,.008),0),i(xt.geo(),J.arm[1])),xt=new Ke(Sn),Of(xt,r?.046:.054,wt(8+rt,.02,St*.62,.78,.009),1);let Rt=new Mn;i(xt.geo(),Rt),J.leg[1].add(Rt)});for(let J in Y)delete Y[J];return B=null,w=0,{update:T,micro:W,parts:[a,...p.flatMap(J=>[...J.arm,J.hand,...J.leg]),ct,...nt?[nt]:[]]}}var yx=Math.min,_x=Math.max;var wh=(i,t=0,e=1)=>yx(e,_x(t,i)),cn=(i,t,e)=>{let n=wh((i-t)/(e-t));return n*n*(3-2*n)},es=(i,t,e)=>i+(t-i)*e,Ro=1.8484,Sh=i=>(i-122)*Ro+175.1,Eh=i=>612-(337-i)*Ro,Mh=i=>(i-175.1)/Ro+122,bh=i=>337-(612-i)/Ro,wi=i=>Le(Sh(i)),Si=i=>Pe(Eh(i)),Kt=(i,t,e)=>[e,Si(t),wi(i)],Ka={RAKE:21*Math.PI/180,PIV:[0,.9,.495],FZ:.74,RZ:-.7,FR:.293,RR:.312},Ft,Gf=()=>Ft={...ot,red:[[.6,.01,.006],[0,.22,0,3]],redD:[[.42,.006,.004],[0,.26,0,3]],grey:[[.085,.085,.09],[.3,.42,0,3]],can:[[.2,.2,.205],[.8,.4,0,0]],cover:[[.27,.235,.175],[.75,.38,0,0]],slick:[[.017,.017,.018],[0,.62,0,0]],smoke:[[.028,.03,.034],[.1,.06,0,0]]};function Th(i,t,e,n,s){Gf();let r=new Ke(Sn),o=t/2,a=Ft.slick,c=Ft.gloss,l=o*.74,u=[];for(let d=0;d<=14;d++){let f=d/7-1;u.push([i-(s?.05:.036)*f*f-.01*f**4,o*f,f,a])}Ei(r,[...u,[i-.08,o*.97,0,a],[e+.012,o*.76,0,a],[e+.004,o*.72,0,a]],80,.95),Ei(r,[[e+.004,-o*.72,0,a],[e+.012,-o*.76,0,a],[i-.08,-o*.97,0,a],[i-(s?.06:.046),-o,0,a]],80,.95);for(let d=0;d<22;d++)for(let f of[-1,1]){let h=(d+(f>0?.5:0))/22*6.2832,p=(y,v)=>{let m=i-(s?.05:.036)*y*y-.01*y**4+4e-4,A=h+v;return[f*o*y,Math.cos(A)*m,Math.sin(A)*m]};Zt(r,p(.42,0),p(.88,.1),.0022,.0014,Ft.rubber,4,.3)}Ei(r,[[e-.006,-l,0,c],[e+.008,-l,0,c],[e+.008,-l+.01,0,c],[e-.012,-l*.6,0,c],[e-.012,l*.6,0,c],[e+.008,l-.01,0,c],[e+.008,l,0,c],[e-.006,l,0,c],[e-.022,l*.5,0,c],[e-.022,-l*.5,0,c],[e-.006,-l,0,c]].reverse(),60,.75),Ei(r,[[0,-o*.7,0,Ft.dark],[.04,-o*.7,0,Ft.dark],[.046,-o*.4,0,Ft.dark],[.046,o*.4,0,Ft.dark],[.04,o*.7,0,Ft.dark],[0,o*.7,0,Ft.dark]],24,.8);for(let d=0;d<5;d++){let f=d/5*6.2832,h=(p,y,v)=>[v,Math.cos(f+y)*p,Math.sin(f+y)*p];for(let p of[-.012,.012])Zt(r,h(.036,0,p),h(e*.52,0,p*.8),.013,.01,c,6,.9);for(let p of[-1,1])Zt(r,h(e*.5,0,0),h(e-.014,p*.23,0),.0115,.0085,c,6,.95)}for(let d of s?[-o*.78]:[-o-.012,o+.012]){for(let f of[0,1]){let h=[[n*.72,d-.0025,0,Ft.disc],[n,d-.0025,0,Ft.disc],[n,d+.0025,0,Ft.disc],[n*.72,d+.0025,0,Ft.disc]];Ei(r,f?h.reverse():h,44,.9)}for(let f=0;f<10;f++){let h=f/10*6.2832;Zt(r,[d,Math.cos(h)*.045,Math.sin(h)*.045],[d,Math.cos(h+.2)*n*.76,Math.sin(h+.2)*n*.76],.006,.005,Ft.dark,5,.8)}for(let f=0;f<40;f++){let h=f/40*6.2832,p=n*(.78+.15*(f%3)/2);Zt(r,[d-.003,Math.cos(h)*p,Math.sin(h)*p],[d+.003,Math.cos(h)*p,Math.sin(h)*p],.004,.004,Ft.dark,6,.4)}}return r.geo()}function Wf(i,t){Gf();let e=(h,p,y)=>ye(h,p.map(v=>[Sh(v[0]),Eh(v[1]),v[2]]),{...y,w:typeof y.w=="function"?(v,m)=>y.w(Mh(v),bh(m)):y.w,m:typeof y.m=="function"?(v,m)=>y.m(Mh(v),bh(m)):y.m}),n=(h,p,y,v,m,A,M,_,S,b,I)=>Fs(i,h,Sh(p),Eh(y),v*Ro,m,(O,g)=>A(Mh(O),bh(g))+.0012,M,_,S,b,I);e(i,[[253,150,1],[254,139],[259,129],[268,122],[285,117],[300,113],[320,113],[345,117],[362,122],[372,131],[368,138],[352,144],[335,152],[312,167,1],[309,158,1],[284,157],[262,154]],{w:(h,p)=>{let y=es(.08,.15,cn(h,250,302))-.055*cn(h,335,374),v=wh((133-p)/20);return y*(1-.5*v*v)-.014*cn(p,126,134)*(1-cn(h,312,326))},bev:[.014,.016],steps:3,m:Ft.red,crown:.014,h:.012}),e(i,[[254,158,1],[284,156,1],[311,157,1],[313,167],[335,154],[354,146],[370,139],[380,140],[375,153],[352,158],[334,168],[300,186],[291,188],[270,174],[252,172]],{w:h=>.112+.036*cn(h,280,330)-.03*cn(h,345,380),bev:[.006,.006],it:1,m:Ft.grey,h:.02});for(let h of[-1,1])for(let[p,y]of[[293,187],[307,163],[377,146]])Zt(i,Kt(p,y,h*.1),Kt(p,y,h*.146),.01,.009,Ft.steel,10,1);e(i,[[168,121,1],[178,133],[190,142],[203,146],[230,147],[249,145],[255,150],[254,160],[231,167],[212,161],[195,153],[180,145],[170,133]],{w:h=>es(.075,.122,cn(h,170,222))-.04*cn(h,228,254),bev:[.014,.018],steps:3,m:Ft.seat,crown:.005,h:.014}),e(i,[[149,104,1],[165,108],[170,121],[174,133,1],[160,124],[150,113,1]],{w:h=>es(.055,.07,cn(h,148,172)),bev:[.01,.012],steps:2,m:Ft.seat,h:.02});let o=h=>es(.04,.092,cn(h,105,165))+.03*cn(h,170,245);e(i,[[107,102,1],[126,102],[150,105],[158,115],[168,131],[182,147],[205,157],[228,166],[252,160],[271,169,1],[257,172],[242,178],[225,181],[205,174],[185,163],[172,157],[155,145],[142,130],[128,114]],{w:o,bev:[.008,.008],steps:2,m:Ft.red,crown:.01,h:.014}),e(i,[[174,161,1],[196,170],[219,182],[217,192,1],[203,190],[190,178]],{w:h=>.078+.02*cn(h,175,215),bev:[.007,.007],m:Ft.redD,it:1,h:.02}),e(i,[[140,130,1],[172,157],[205,174],[228,181],[255,172],[272,172],[292,186],[282,196],[240,192],[215,184],[178,164],[150,145]],{w:.078,m:Ft.black,it:1,bev:[.006,.006],h:.02});for(let h of[-1,1])Ie(i,[Kt(109,103,h*.012),Kt(112,104.5,h*.03),Kt(122,109,h*.046),Kt(133,117,h*.058)],.0045,Ft.tail,16,6,1),Ie(i,Ms([[170,134],[184,148],[206,158],[229,167]],1,!1).map(p=>Kt(p[0],p[1]+1.5,h*(o(p[0])+4e-4))),.0013,Ft.dark,20,4,1);e(i,[[77,125,1],[83,123],[100,127],[135,127],[143,131,1],[140,137,1],[125,134],[106,133],[93,141],[81,153],[71,170,1],[62,172,1],[68,158],[80,138],[86,132]],{w:.022,m:Ft.black,it:1,bev:[.004,.004],h:.03}),we(i,0,Si(160),wi(68)-.012,.076,.056,.0025,Ft.plate,.42),we(i,0,Si(160),wi(68)-.009,.081,.061,.0015,Ft.dark,.42);for(let h of[-1,1])Zt(i,Kt(82,141,h*.02),Kt(80,141,h*.085),.005,.004,Ft.dark,6),we(i,h*.1,Si(141),wi(79),.02,.008,.01,Ft.black),we(i,h*.1,Si(141),wi(79)-.01,.017,.006,.003,Ft.amber);let a=(h,p)=>p-(221-(h-318)*.39),c=(h,p)=>es(.15,.188,cn(h,300,350))-.062*cn(h,372,446)-.02*cn(p,170,150)+.012*cn(a(h,p),3,-3)-.068*cn(p,232,307)-.01*cn(h,300,246);e(i,[[315,168,1],[331,159],[355,154],[370,153,1],[374,158],[388,160],[412,157],[447,148,1],[449,166],[444,180],[431,201,1],[418,204],[405,212],[395,225],[388,242],[383,265],[376,307,1],[336,306,1],[325,297],[300,286],[256,275],[244,259,1],[262,250,1],[266,262],[275,268],[290,269],[302,262],[307,248],[303,233],[297,228,1],[311,219],[319,200],[317,180]],{w:c,inner:.088,bev:[.007,.007],steps:2,m:(h,p)=>a(h,p)<0?Ft.red:Ft.redD,h:.011});let l=(h=0)=>(p,y)=>c(p,y)+h;e(i,[[384,173,1],[397,175],[410,187,1],[394,183,1]],{w:l(.003),inner:.1,m:Ft.black,it:0,bev:[.002,.002],h:.03}),e(i,[[359,233,1],[362,250],[364.5,272],[365,290,1],[360,280],[357,256]],{w:l(.0025),inner:.1,m:Ft.black,it:1,bev:[.001,.001],h:.03});for(let h of[-1,1]){let p=Math.atan2(-24,41);n("DUCATI",h<0?367:407,h<0?208:185,9.2,h<0?p:-p,c,h,Ft.black,.95,3,1.15),n("V4",h<0?297:314,273,6.5,h<0?.16:-.16,c,h,Ft.black,.9,3,1.2),Ie(i,Ms([[326,190],[340,174],[356,164],[400,158],[443,151]],2,!1).map(y=>Kt(y[0],y[1]+2,h*c(y[0],y[1]+2))),.0013,Ft.redD,40,4,.7)}e(i,[[441,172,1],[462,176],[479,180,1],[477,198,1],[446,195,1],[440,188]],{w:.232,inner:.225,m:Ft.red,it:1,bev:[.0025,.0025],h:.03});for(let h of[-1,1])for(let[p,y]of[[176,.1],[194,.118]])mn(i,new ni(.232-y,.007,.085),Ft.red,Pn(h*(.232+y)/2,Si(p),wi(459),.1,0,0),1);let u=(h,p)=>es(.128,.022,wh((h-440)/46)**1.7)-.03*cn(p,140,112);e(i,[[431,112,1],[446,126],[463,137],[475,151],[486,171,1],[479,177],[473,183],[458,185],[444,178,1],[447,160],[446,147],[441,138]],{w:u,bev:[.008,.008],steps:2,m:Ft.red,crown:.01,h:.01}),e(i,[[455,153,1],[465,152],[483,168,1],[474,171],[463,166],[457,160]],{w:(h,p)=>u(h,p)+.0028,inner:.015,m:Ft.black,it:1,bev:[.002,.002],h:.012});for(let h of[-1,1])Ie(i,[[459,154],[466,155],[474,161],[480,167]].map(p=>Kt(p[0],p[1],h*(u(...p)+.0035))),.0034,Ft.ring,14,6,1),Zt(i,Kt(467,163,h*(u(467,163)-.01)),Kt(468.5,163.4,h*(u(467,163)+.004)),.011,.011,Ft.led,12,1);e(i,[[398,92,1],[407,81],[420,71],[440,98],[456,122],[466,138,1],[447,126],[432,113],[416,99]],{w:(h,p)=>es(.03,.112,cn(p,70,128))-.035*cn(h,440,466),bev:[.004,.005],steps:2,m:Ft.smoke,crown:.012,h:.016}),e(i,[[372,158,1],[374,144],[398,138,1],[415,136],[428,122],[420,104,1],[434,114],[444,138],[446,150,1],[412,158]],{w:.074,m:Ft.black,it:0,bev:[.005,.005],h:.03}),we(i,0,Si(111),wi(417),.058,.032,.006,Ft.black,-.55),we(i,0,Si(111)+.003,wi(417)-.006,.05,.025,.003,Ft.lcd,-.55);for(let h of[-1,1])Ie(i,[Kt(430,120,h*.1),Kt(420,112,h*.16),Kt(409,104,h*.215)],.008,Ft.red,10,8,1),mn(i,new Ds(1,18,10),Ft.red,Pn(h*.238,Si(100),wi(406),.3,h*.15,0,[.058,.028,.016]),1),mn(i,new Ds(1,16,8),Ft.glass,Pn(h*.238,Si(100),wi(406)-.01,.3,h*.15,0,[.051,.023,.011]),1);e(i,[[230,193,1],[262,180,1],[320,176,1],[335,200,1],[335,278,1],[262,276,1],[236,262,1],[226,230,1]],{w:h=>.1-.02*cn(h,250,226),m:Ft.dark,it:0,bev:[.012,.012],h:.03}),e(i,[[326,160,1],[418,162,1],[404,212,1],[384,240,1],[370,300,1],[326,298,1]],{w:.09,m:Ft.black,it:0,bev:[.006,.006],h:.04});for(let h=0;h<24;h++)we(i,0,Si(214+h*3.4),wi(386-h*.55)+.012,.088,.0012,.014,Ft.alu,-.15,0,0,.7);for(let h of[-1,1]){let v=h<0?.168:.16,m=h<0?.084:.074,A=(_,S,b,I,O=_,g=40)=>Zt(i,Kt(286,248,h*S),Kt(286,248,h*b),_,O,I,g,1);A(m,.09,v-.006,Ft.cover),A(m,v-.006,v+.003,Ft.cover,m-.009),A(m*.6,v+.002,v+.005,Ft.cover,m*.57),A(m*.4,v+.004,v+.0062,Ft.cover,m*.38);for(let _=0;_<8;_++){let S=_/8*6.2832;Zt(i,Kt(286+Math.cos(S)*m/.0043*.93,248+Math.sin(S)*m/.0043*.93,h*.12),Kt(286+Math.cos(S)*m/.0043*.93,248+Math.sin(S)*m/.0043*.93,h*(v+5e-4)),.006,.005,Ft.steel,6,1)}Zt(i,Kt(276,208,h*.07),Kt(292,188,h*.12),.01,.01,Ft.alu,8,1),Ie(i,[Kt(244,196,h*.09),Kt(262,206,h*.108),Kt(280,212,h*.112),Kt(300,222,h*.1)],.007,Ft.rubber,18,7,.9),Ie(i,[Kt(236,216,h*.085),Kt(256,224,h*.105),Kt(268,232,h*.11)],.005,Ft.rubber,14,6,.9);let M=_=>es(.14,.125,cn(_,110,215));e(i,[[213,222,1],[192,222],[160,237],[125,249],[104,256],[102,266],[126,262],[162,249],[196,243],[216,246,1]],{w:M,inner:.108,side:h,m:Ft.black,it:1,bev:[.006,.005],h:.03}),e(i,[[102,262],[126,266],[166,262],[200,262],[214,256,1],[215,271,1],[166,272],[126,276],[104,273]],{w:M,inner:.108,side:h,m:Ft.black,it:1,bev:[.006,.005],h:.03}),e(i,[[192,214,1],[224,204,1],[232,240,1],[226,268,1],[200,271,1]],{w:.122,inner:.06,side:h,m:Ft.black,it:0,bev:[.01,.01],h:.04}),Zt(i,Kt(122,263,h*.1),Kt(122,263,h*.15),.02,.018,Ft.steel,8,1),Zt(i,Kt(122,263,h*.1),Kt(122,263,h*.154),.009,.008,Ft.dark,10,1),e(i,[[200,226,1],[216,232],[226,238],[250,233],[260,236],[261,247],[251,251],[232,250],[224,262,1],[216,252,1],[214,244]],{w:.148,inner:.136,side:h,m:Ft.grey,it:1,bev:[.003,.003],h:.03});for(let[_,S]of[[255,241],[221,247]])Zt(i,Kt(_,S,h*.12),Kt(_,S,h*.154),.011,.01,Ft.steel,12,1);Zt(i,Kt(221,249,h*.145),Kt(221,249,h*.222),.0085,.0095,Ft.steel,10,1);for(let _=0;_<5;_++)Zt(i,Kt(221,249,h*(.165+_*.012)),Kt(221,249,h*(.168+_*.012)),.0108,.0108,Ft.dark,10,1);Ie(i,[Kt(222,254,h*.15),Kt(236,258,h*.155),Kt(250,256,h*.158)],.005,Ft.dark,10,6,1),Zt(i,Kt(250,256,h*.15),Kt(250,256,h*.195),.0065,.0065,Ft.steel,8,1)}for(let h of[1,-1])Zt(i,Kt(218,246-h*7,.12),Kt(122,263-h*18,.12),.0075,.0075,Ft.dark,6,.8);{let h=[214,206],p=[250,188],y=[];for(let v=0;v<=70;v++){let m=v/70,A=m*5*6.2832;y.push([Math.sin(A)*.027,Si(es(h[1],p[1],m))+Math.cos(A)*.024,wi(es(h[0],p[0],m))-Math.cos(A)*.013])}Ie(i,y,.0055,Ft.steel,150,6,1)}e(i,[[194,285,1],[214,276],[231,266],[246,268],[259,277],[290,285],[304,298],[303,307,1],[212,307,1],[198,297]],{w:(h,p)=>.138-.022*cn(p,292,307)-.02*cn(h,212,194),bev:[.012,.012],steps:2,m:Ft.can,it:1,h:.02}),e(i,[[286,285,1],[311,287],[329,295],[338,307,1],[299,307,1]],{w:.124,m:Ft.black,it:1,bev:[.008,.008],h:.03});for(let h of[-1,1])Zt(i,Kt(206,292,h*.08),Kt(196.5,295,h*.083),.028,.03,Ft.can,20,1),Zt(i,Kt(200,294,h*.082),Kt(196,295.2,h*.083),.024,.024,Ft.rubber,18,.12);e(i,[[143,183,1],[160,187],[180,197],[193,208],[198,218,1],[186,222],[177,211],[160,198]],{w:.07,m:Ft.grey,it:2,bev:[.008,.008],crown:.006});let f=h=>401.5+(h-125)*.3835;for(let h of[-1,1]){let p=h*.106,y=(v,m,A,M,_=A)=>Zt(t,Kt(f(v),v,p),Kt(f(m),m,p),A,_,M,18,1);y(118,170,.0275,Ft.dark),y(170,232,.0265,Ft.can),y(232,236,.029,Ft.dark),y(236,262,.0215,Ft.chrome),y(258,282,.027,Ft.dark,.022),Zt(t,Kt(458,270,h*.07),Kt(458,270,h*.13),.017,.015,Ft.steel,12,1),e(t,[[421,256,1],[431,251],[441,262],[438,282,1],[425,284],[418,271]],{w:.104,inner:.058,side:h,m:Ft.can,it:1,bev:[.006,.006],h:.03});for(let v of[262,274])Zt(t,Kt(429,v,h*.09),Kt(429,v,h*.107),.009,.008,Ft.dark,12,1);Zt(t,Kt(432,247,h*.1),Kt(432,247,h*.112),.024,.024,Ft.reflex,18,1),Zt(t,Kt(f(126),126,p-h*.02),Kt(f(126),126,p+h*.028),.034,.034,Ft.dark,18,1),Ie(t,[Kt(396,125,h*.125),Kt(388,125.5,h*.19),Kt(382.6,126.3,h*.248),Kt(372.6,126.3,h*.343)],.0115,Ft.dark,16,10,1),Zt(t,Kt(382,126.3,h*.252),Kt(372.6,126.3,h*.343),.0168,.0162,Ft.rubber,14,1),Zt(t,Kt(372.6,126.3,h*.343),Kt(371,126.3,h*.36),.0172,.015,Ft.steel,12,1),Zt(t,Kt(383.5,126.3,h*.238),Kt(382,126.3,h*.248),.025,.025,Ft.dark,14,1),Ie(t,[Kt(390,127,h*.205),Kt(394,128,h*.25),Kt(388,129,h*.345)],.0052,Ft.dark,12,6,1),we(t,h*.222,Si(125),wi(386),.02,.017,.02,Ft.black,0,h*.4),Zt(t,Kt(392,121,h*.165),Kt(392,113,h*.165),.015,.014,Ft.dark,12,1),Ie(t,[Kt(394,122,h*.15),Kt(410,140,h*.1),Kt(424,190,h*.085),Kt(432,250,h*.1)],.0038,Ft.rubber,24,6,1)}e(t,[[388,118,1],[410,113,1],[413,121,1],[392,127,1]],{w:.126,m:Ft.grey,it:0,bev:[.005,.005],h:.05}),e(t,[[416,168,1],[428,165,1],[432,175,1],[420,179,1]],{w:.126,m:Ft.dark,it:0,bev:[.005,.005],h:.05}),Zt(t,Kt(395,112,0),Kt(422,180,0),.028,.028,Ft.dark,14,1),e(t,[[430,203,1],[442,199],[458,198],[475,203],[490,210],[503,217,1],[490,218],[477,216],[462,212],[444,212]],{w:h=>.068-.02*cn(h,478,503),m:Ft.grey,it:2,bev:[.01,.01],crown:.006,h:.02}),e(t,[[440,210,1],[470,214],[467,232],[464,248],[470,268],[462,272,1],[452,246]],{w:.08,inner:.066,m:Ft.grey,it:1,bev:[.004,.004],h:.03})}var Sn={position:3,normal:3,uv:2,aCol:3,aMat:4,aAO:1},Ti=j,zs=Math.hypot,Ja=Math.min,ks=Math.max,Zr=Math.abs,Ah=(i,t=0,e=1)=>Ja(e,ks(t,i)),Mx=(i,t,e)=>{let n=Ah((e-i)/(t-i));return n*n*(3-2*n)},hi=(i,t,e)=>i+(t-i)*e,qe=(i,t,e)=>{let n=ks(e-Zr(i-t),0)/e;return Ja(i,t)-n*n*e*.25},Qe=(i,t,e)=>-qe(-i,-t,e),On=(i,t,e,n,s,r,o)=>{let a=Zr(i)-n+o,c=Zr(t)-s+o,l=Zr(e)-r+o;return zs(ks(a,0),ks(c,0),ks(l,0))+Ja(ks(a,c,l),0)-o},qr=(i,t,e,n,s,r)=>{let o=zs(i/n,t/s,e/r),a=zs(i/n/n,t/s/s,e/r/r);return a<1e-6?-Ja(n,s,r):o*(o-1)/a},or=(i,t,e,n,s,r,o)=>{let a=s[0]-n[0],c=s[1]-n[1],l=s[2]-n[2],u=i-n[0],d=t-n[1],f=e-n[2],h=Ah((u*a+d*c+f*l)/(a*a+c*c+l*l));return zs(u-a*h,d-c*h,f-l*h)-hi(r,o,h)};var ot={black:[[.016,.016,.018],[0,.42,0,3]],gloss:[[.012,.012,.014],[0,.2,0,3]],bronze:[[.31,.225,.165],[.7,.36,0,0]],brown:[[.1,.062,.036],[.35,.4,0,3]],steel:[[.55,.54,.52],[1,.28,0,0]],chrome:[[.75,.75,.76],[1,.1,0,0]],alu:[[.38,.38,.39],[1,.42,0,0]],dark:[[.03,.03,.032],[.6,.5,0,0]],frame:[[.02,.02,.022],[.4,.4,0,0]],rubber:[[.016,.016,.017],[0,.85,0,0]],knob:[[.024,.024,.025],[0,.8,0,0]],tread:[[.02,.02,.021],[0,.85,0,1]],seat:[[.022,.021,.021],[0,.72,0,2]],yellow:[[.75,.85,.02],[0,.45,.25,0]],heat:[[.42,.3,.2],[1,.3,0,0]],led:[[1,.96,.9],[0,.2,14,0]],ring:[[1,.97,.92],[0,.2,9,0]],tail:[[1,.03,.015],[0,.3,11,5]],amber:[[.8,.3,.03],[0,.3,.5,0]],lcd:[[.35,.7,.9],[0,.2,1.1,0]],glass:[[.01,.012,.014],[0,.06,0,0]],plate:[[.34,.34,.33],[0,.6,0,0]],disc:[[.46,.46,.47],[.55,.38,0,0]],shell:[[.046,.047,.049],[.2,.34,0,3]],bronze2:[[.2,.16,.13],[.5,.36,0,3]],badge:[[.62,.62,.6],[.3,.35,0,0]],badge2:[[.42,.3,.21],[.8,.25,0,0]],alu2:[[.075,.075,.08],[.8,.42,0,0]],fork:[[.022,.022,.024],[.5,.24,0,3]],white:[[.72,.72,.7],[0,.35,0,3]],red:[[.55,.03,.025],[.3,.3,0,3]],amber2:[[.55,.2,.05],[.7,.3,0,0]],reflex:[[.85,.3,.02],[0,.15,.12,0]],jacket:[[.03,.033,.038],[0,.8,0,2]],jacket2:[[.085,.055,.03],[0,.75,0,2]],jeans:[[.022,.03,.052],[0,.85,0,2]],glove:[[.02,.018,.016],[0,.6,0,2]],boot:[[.035,.02,.012],[0,.5,0,2]],sole:[[.3,.27,.2],[0,.9,0,0]],pack:[[.055,.058,.05],[0,.85,0,2]],sRed:[[.5,.024,.008],[0,.38,0,3]],redD:[[.26,.012,.005],[0,.5,0,7]],sWhite:[[.4,.4,.395],[0,.4,0,3]],leather:[[.02,.02,.022],[0,.42,0,7]],leather2:[[.42,.41,.39],[0,.5,0,7]],leather3:[[.145,.07,.032],[0,.46,0,7]],tex:[[.055,.058,.066],[0,.78,0,7]],pants:[[.052,.076,.125],[0,.8,0,7]],pants2:[[.03,.031,.034],[0,.7,0,7]],armor:[[.028,.029,.031],[0,.32,0,3]],bootL:[[.05,.042,.036],[0,.42,0,7]],piping:[[.62,.7,.04],[0,.5,0,0]],helmet:[[.4,.4,.395],[0,.22,0,3]],helmetB:[[.015,.015,.017],[0,.25,0,3]],visor:[[.01,.012,.016],[.2,.05,0,0]],bone:[[.7,.68,.6],[0,.6,0,2]]};function mn(i,t,e,n,s=1){let r=t.attributes.position,o=t.attributes.normal,a=t.attributes.uv,c=i.n,l=new Ti,u=new Ti,d=new Me;n=n||new de,d.getNormalMatrix(n);for(let f=0;f<r.count;f++)l.fromBufferAttribute(r,f).applyMatrix4(n),u.fromBufferAttribute(o,f).applyMatrix3(d).normalize(),i.v({position:[l.x,l.y,l.z],normal:[u.x,u.y,u.z],uv:a?[a.getX(f),a.getY(f)]:[0,0],aCol:e[0],aMat:e[1],aAO:typeof s=="function"?s(l):s});if(t.index)for(let f=0;f<t.index.count;f++)i.idx.push(c+t.index.getX(f));else for(let f=0;f<r.count;f++)i.idx.push(c+f)}var Pn=(i,t,e,n=0,s=0,r=0,o=1)=>new de().compose(new Ti(i,t,e),new zn().setFromEuler(new vi(n,s,r)),typeof o=="number"?new Ti(o,o,o):new Ti(...o));function Ie(i,t,e,n,s=24,r=8,o=.8){let a=new po(t.map(c=>new Ti(...c)),!1,"centripetal");mn(i,new La(a,s,e,r),n,null,o)}function Zt(i,t,e,n,s,r,o=10,a=.85){let c=new Ti(...t),l=new Ti(...e),u=l.clone().sub(c),d=u.length(),f=new zn().setFromUnitVectors(new Ti(0,1,0),u.normalize());mn(i,new ms(s,n,d,o,1),r,new de().compose(c.add(l).multiplyScalar(.5),f,new Ti(1,1,1)),a)}var we=(i,t,e,n,s,r,o,a,c=0,l=0,u=0,d=.85)=>mn(i,new ni(s*2,r*2,o*2),a,Pn(t,e,n,c,l,u),d);function Vf(i,t,e,n,s,r,o){let a=[0,1,2].map(A=>Math.ceil((n[A]-e[A])/s)+1),[c,l,u]=a,d=new Float32Array(c*l*u),f=new Int32Array(c*l*u).fill(-1),h=(A,M,_)=>(_*l+M)*c+A;for(let A=0;A<u;A++)for(let M=0;M<l;M++)for(let _=0;_<c;_++)d[h(_,M,A)]=t(e[0]+_*s,e[1]+M*s,e[2]+A*s);let p=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],y=new Float32Array(8),v=o||t,m=s*.5;for(let A=0;A<u-1;A++)for(let M=0;M<l-1;M++)for(let _=0;_<c-1;_++){let S=0;for(let R=0;R<8;R++)y[R]=d[h(_+(R&1),M+(R>>1&1),A+(R>>2))],y[R]<0&&(S|=1<<R);if(S===0||S===255)continue;let b=0,I=0,O=0,g=0;for(let[R,B]of p)if(y[R]<0!=y[B]<0){let q=y[R]/(y[R]-y[B]);b+=hi(R&1,B&1,q),I+=hi(R>>1&1,B>>1&1,q),O+=hi(R>>2,B>>2,q),g++}b=e[0]+(_+b/g)*s,I=e[1]+(M+I/g)*s,O=e[2]+(A+O/g)*s;let x=t(b+m,I,O)-t(b-m,I,O),E=t(b,I+m,O)-t(b,I-m,O),N=t(b,I,O+m)-t(b,I,O-m),P=zs(x,E,N)||1;x/=P,E/=P,N/=P;let k=t(b,I,O);b-=x*k*.8,I-=E*k*.8,O-=N*k*.8;let Y=0,L=1;for(let R of[.012,.03,.06,.11])Y+=ks(0,R-v(b+x*R,I+E*R,O+N*R))/R*L,L*=.7;let G=r(b,I,O,x,E,N);f[h(_,M,A)]=i.v({position:[b,I,O],normal:[x,E,N],uv:[b,I],aCol:G[0],aMat:G[1],aAO:Ah(1-Y*.42,.12,1)})}for(let A=0;A<u-1;A++)for(let M=0;M<l-1;M++)for(let _=0;_<c-1;_++){let S=d[h(_,M,A)]<0,b=(I,O,g,x,E)=>{I<0||O<0||g<0||x<0||(E?i.quad(I,x,g,O):i.quad(I,O,g,x))};M&&A&&S!==d[h(_+1,M,A)]<0&&b(f[h(_,M,A)],f[h(_,M-1,A)],f[h(_,M-1,A-1)],f[h(_,M,A-1)],!S),_&&A&&S!==d[h(_,M+1,A)]<0&&b(f[h(_,M,A)],f[h(_,M,A-1)],f[h(_-1,M,A-1)],f[h(_-1,M,A)],!S),_&&M&&S!==d[h(_,M,A+1)]<0&&b(f[h(_,M,A)],f[h(_-1,M,A)],f[h(_-1,M-1,A)],f[h(_,M-1,A)],!S)}}function Ei(i,t,e,n=.9){for(let s=0;s<t.length-1;s++){let[r,o,a,c]=t[s],[l,u,d]=t[s+1],f=zs(l-r,u-o)||1,h=(u-o)/f,p=-(l-r)/f,y=i.n,v=_=>{let S=t[_],b=t[_+1],I=zs(b[0]-S[0],b[1]-S[1])||1;return[(b[1]-S[1])/I,-(b[0]-S[0])/I]},m=(_,S)=>{if(!t[_]||!t[S+1]||_<0||t[_][3]!==t[S][3])return null;let b=v(_),I=v(S);return b[0]*I[0]+b[1]*I[1]>.6?[(b[0]+I[0])/2,(b[1]+I[1])/2]:null},A=m(s-1,s)||[h,p],M=m(s,s+1)||[h,p];for(let _=0;_<=e;_++){let S=_/e*6.283185,b=Math.cos(S),I=Math.sin(S);i.v({position:[o,b*r,I*r],normal:[A[1],b*A[0],I*A[0]],uv:[_/e,a],aCol:c[0],aMat:c[1],aAO:n}),i.v({position:[u,b*l,I*l],normal:[M[1],b*M[0],I*M[0]],uv:[_/e,d],aCol:c[0],aMat:c[1],aAO:n})}for(let _=0;_<e;_++){let S=y+_*2;i.quad(S,S+2,S+3,S+1)}}}function qf(i,t,e,n,s){let r=new Ke(Sn),o=t/2,a=ot.tread,c=ot.rubber,l=[];for(let h=0;h<=10;h++){let p=h/5-1;l.push([i-.011-.034*p*p-.012*p**4,o*p*.985,p,c])}Ei(r,[...l,[i-.062,o*.98,0,c],[e+.012,o*.72,0,c],[e+.004,o*.66,0,c]],72,.95),Ei(r,[[e+.004,-o*.66,0,c],[e+.012,-o*.72,0,c],[i-.062,-o*.98,0,c],[i-.046,-o*.985,0,c]],72,.95);{let p=[[0,.3,1],[.62,.27,0],[-.62,.27,0]];for(let y=0;y<30;y++)for(let[v,m,A]of p){let M=(y+(A?.5:0))/30*6.2832,_=i-.034*v*v-.012*v**4-.008,S=-Math.atan(.068*v/o*1.25),b=new de().makeRotationX(M).multiply(Pn(v*o,_,0,0,0,S));mn(r,new ni(m*2*o,.017,6.2832*i/30*(A?.74:.7)),ot.knob,b,1)}for(let y=0;y<30;y++)for(let v of[-1,1]){let m=(y+.5)/30*6.2832;mn(r,new ni(.01,.026,6.2832*i/30*.62),ot.knob,new de().makeRotationX(m).multiply(Pn(v*(o*.975),i-.057,0,0,0,v*.16)),1)}}let u=ot.gloss,d=o*.7;Ei(r,[[e-.006,-d,0,u],[e+.008,-d,0,u],[e+.008,-d+.012,0,u],[e-.012,-d*.5,0,u],[e-.012,d*.5,0,u],[e+.008,d-.012,0,u],[e+.008,d,0,u],[e-.006,d,0,u],[e-.026,d*.42,0,u],[e-.026,-d*.42,0,u],[e-.006,-d,0,u]].reverse(),56,.7),Ei(r,[[0,-o*.62,0,ot.dark],[.034,-o*.62,0,ot.dark],[.034,-o*.5,0,ot.dark],[.05,-o*.46,0,ot.dark],[.05,-o*.38,0,ot.dark],[.028,-o*.3,0,ot.dark],[.028,o*.3,0,ot.dark],[.05,o*.38,0,ot.dark],[.05,o*.46,0,ot.dark],[.034,o*.5,0,ot.dark],[.034,o*.62,0,ot.dark],[0,o*.62,0,ot.dark]],20,.7);for(let h=0;h<32;h++){let p=h/32*6.2832,y=h%2?1:-1,v=p+(h%4<2?.42:-.42);Zt(r,[y*o*.42,Math.cos(v)*.046,Math.sin(v)*.046],[y*.012,Math.cos(p)*(e-.02),Math.sin(p)*(e-.02)],.0021,.0021,ot.black,4,1)}let f=s?-o-.012:o+.02;Ei(r,[[n*.74,f-.0025,0,ot.disc],[n,f-.0025,0,ot.disc],[n,f+.0025,0,ot.disc],[n*.74,f+.0025,0,ot.disc],[n*.74,f-.0025,0,ot.disc]].reverse(),40,.85),Ei(r,[[n*.74,f-.0025,0,ot.disc],[n,f-.0025,0,ot.disc],[n,f+.0025,0,ot.disc],[n*.74,f+.0025,0,ot.disc]].map(h=>[h[0],h[1],0,ot.disc]),40,.85);for(let h=0;h<6;h++){let p=h/6*6.2832;Zt(r,[f,Math.cos(p)*.04,Math.sin(p)*.04],[f,Math.cos(p+.3)*n*.78,Math.sin(p+.3)*n*.78],.007,.005,ot.bronze,6,.8)}for(let h=0;h<30;h++){let p=h/30*6.2832,y=n*(.8+.13*(h%3)/2);Zt(r,[f-.003,Math.cos(p)*y,Math.sin(p)*y],[f+.003,Math.cos(p)*y,Math.sin(p)*y],.0042,.0042,ot.dark,6,.4)}if(s)for(let h of[0,1])Ei(r,[[.05,o*.66,0,ot.dark],[.098,o*.66,0,ot.dark],[.102,o*.66+.006,0,ot.dark],[.05,o*.66+.006,0,ot.dark],[.05,o*.66,0,ot.dark]][h?"reverse":"slice"](),44,.7);return r.geo()}function Xf(i,t=i,e=null,n="svart"){let s=n==="pani",r=new Mn,o=new Mn,a=new Mn,c=new Mn,l=new Mn;r.add(o),o.add(a);let u=(B,q)=>{let X=new $e(B,i);return q.add(X),X},d=s?Ka.RAKE:25*Math.PI/180,f=new Ti(0,Math.cos(d),-Math.sin(d)),h=new Ti(...s?Ka.PIV:[0,.9,.347]),{FZ:p,RZ:y,FR:v,RR:m}=s?Ka:{FZ:.68,RZ:-.677,FR:.293,RR:.306},A=B=>p-(B-v)*Math.tan(d),M=new Ke(Sn),_=new Ke(Sn),S=(B,q,X)=>[X,Pe(q),Le(B)],b=(B,q,X)=>Mx(q,X,B);c.position.copy(h),l.position.copy(h).negate(),c.add(l),a.add(c),s?Wf(M,_):I();function I(){let B=(w,z)=>{let V=hi(.066,.104,b(w,150,390));V=hi(V,.137,b(w,400,500)),V-=.034*b(w,545,618),V-=.045*b(z,232,210)*b(w,430,470),V-=.022*b(z,285,372);let Z=b(w+(z-250)*.9,452,466)*(1-b(w,592,604))*b(z,224,230)*(1-b(z,262,280));return V-.017*Z};ye(M,[[455,213,1],[490,211],[540,210],[572,212],[590,222],[604,238],[613,256,1],[603,271],[590,285],[574,291],[535,296],[495,301],[462,305],[441,312],[424,324],[404,343],[393,356],[384,363],[373,366,1],[340,346],[302,320],[282,303],[277,294],[283,286],[298,284],[380,286],[394,281],[408,266],[436,236]],{w:B,bev:[.009,.008],steps:2,m:ot.shell,crown:.012,h:.0125}),ye(M,[[146,270,1],[158,257,1],[200,259],[262,265],[330,272],[385,279],[402,276,1],[400,340],[374,368,1],[353,367],[334,363,1],[290,336],[250,311],[231,299],[208,289],[180,279]],{w:(w,z)=>B(w,z)-.0055,bev:[.007,.007],m:ot.bronze2,h:.016});for(let w of[-1,1]){let z=(V,Z)=>B(V,Z)+8e-4;Ie(M,Ms([[392,291],[385,289],[300,288],[287,292],[287,300],[304,313]],2,!1).map(V=>S(V[0],V[1],w*z(...V))),.0011,ot.badge,40,4,1),Fs(M,"SVARTPILEN",w<0?306:350,291.5,4.4,0,z,w,ot.badge,.7,3.2),Zt(M,S(379,351,w*.1),S(379,351,w*(B(379,351)+.003)),.0155,.0155,ot.dark,6),Zt(M,S(379,351,w*.1),S(379,351,w*(B(379,351)+.0045)),.007,.007,ot.black,6)}ye(M,[[508,228],[574,230],[589,232],[589,249],[574,249],[508,246],[496,245],[496,228]],{w:(w,z)=>B(w,224)*.4+B(w,285)*.6+.0015,inner:.1,bev:[.0025,.002],m:ot.black,h:.03});for(let w of[-1,1])Fs(M,"401",w<0?521:577,233,11.5,0,(z,V)=>B(z,224)*.4+B(z,285)*.6+.003,w,ot.badge,.85,4,2.45);let st=[[155,256,1],[155,246],[160,237],[171,232],[215,231],[262,231,1],[273,231],[284,238],[299,248],[318,253],[345,255],[366,253],[383,245],[402,231],[422,220],[447,212,1],[436,235],[410,263],[397,275],[384,278],[330,271],[262,264],[200,258]],ht=(w,z)=>hi(.07,.113,b(w,150,285))-.043*b(w,335,440)+.006*b(z,236,262);ye(M,st,{w:ht,bev:[.0135,.02],steps:3,m:(w,z)=>Zr(w-264)<1.1?ot.dark:ot.seat,crown:.006,h:.014});for(let w of[-1,1])Ie(M,[[157,243],[205,243],[216,245],[226,252],[239,263]].map(z=>S(z[0],z[1],w*(ht(...z)+6e-4))),.0013,ot.yellow,24,4,1),ye(M,[[168,259,1],[173,249,1],[203,250,1],[209,260,1]],{w:(z,V)=>ht(z,V)+.004,inner:.05,bev:[.004,.003],m:ot.badge,it:0,h:.05,side:w});for(let w of[172,188,204,220,236,250])Zt(M,S(w,230.4,-.055),S(w,230.4,.055),.0016,.0016,ot.black,4,.8);ye(M,[[150,272,1],[160,262,1],[178,264,1],[205,284,1],[190,291,1],[165,284,1]],{w:.046,m:ot.black,it:0,bev:[.006,.006],h:.05}),we(M,0,Pe(268),Le(151)-.003,.058,.0105,.007,ot.black,.25),we(M,0,Pe(268),Le(151)-.008,.052,.0055,.005,ot.tail,.25);{ye(M,[[441,206,1],[447,202,1],[578,203,1],[587,206,1],[585,212,1],[548,210,1],[470,209,1],[445,212,1]],{w:(z,V)=>.082-.012*b(z,545,590),inner:.05,m:ot.black,it:0,bev:[.004,.003],h:.04});for(let z of[447,480,514,548,580])we(M,0,Pe(206.5),Le(z),.055,.0045,.01,ot.black,.02);for(let[z,V]of[[470,215],[550,217]])for(let Z of[-1,1])we(M,Z*.055,Pe(V),Le(z),.012,.014,.02,ot.dark,-.3)}ye(M,[[583,213,1],[603,211,1],[611,222],[618,240],[617,249,1],[612,255,1],[603,236],[594,224]],{w:(w,z)=>.098-.03*b(z,235,210),bev:[.006,.006],m:ot.bronze2,it:1,crown:.008}),ye(M,[[580,302,1],[604,299,1],[617,312,1],[612,335,1],[585,347,1]],{w:.118,inner:.06,m:ot.shell,it:0,bev:[.009,.008],h:.03}),ye(M,[[624,344,1],[643,349,1],[640,362,1],[617,421,1],[600,414,1],[600,400,1]],{w:.135,inner:.118,m:ot.black,it:0,bev:[.006,.005],h:.03});{let w=[630,352],z=[610,412],V=26;for(let Z=0;Z<=V;Z++){let $=Z/V,Q=hi(w[0],z[0],$),mt=hi(w[1],z[1],$);we(M,0,Pe(mt),Le(Q)+.004,.118,.0012,.017,ot.alu,-.32,0,0,.8)}we(M,0,Pe(382),Le(618),.117,.072,.009,ot.dark,.32)}for(let w of[-1,1]){let z=[];for(let V=0;V<=28;V++){let Z=V/28*6.2832,$=Math.cos(Z)*5,Q=Math.sin(Z)*5+(Math.sin(Z)>=0?19:-19),mt=.37;z.push(S(616.5+$*Math.cos(mt)-Q*Math.sin(mt),386+$*Math.sin(mt)+Q*Math.cos(mt),w*.1362))}Ie(M,z,.0021,ot.yellow,80,5,1)}for(let w of[-1,1]){let z=(Z,$,Q=.0125,mt=ot.frame)=>Zt(M,S(Z[0],Z[1],w*Z[2]),S($[0],$[1],w*$[2]),Q,Q,mt,9,.9);z([640,248,.03],[606,282,.098],.0165),z([606,282,.098],[448,378,.118],.0165),z([448,378,.118],[418,336,.1],.0115),z([636,268,.03],[612,334,.1],.0125),z([612,334,.1],[570,366,.122]),z([570,366,.122],[508,405,.124]),z([508,405,.124],[450,418,.122]),z([427,334,.1],[562,299,.112],.0085),z([578,300,.105],[580,358,.118],.0105),z([487,360,.118],[572,362,.122],.0095),z([475,366,.12],[505,404,.124],.0095),z([448,378,.118],[450,418,.122],.013),z([418,336,.1],[370,366,.085],.011),z([448,378,.11],[350,340,.075],.0095),ye(M,[[432,372,1],[454,372,1],[456,395,1],[438,418,1],[432,446,1],[414,452,1],[410,432,1],[424,404,1]],{w:.128,inner:.112,m:ot.frame,it:0,bev:[.004,.004],side:w,h:.05}),ye(M,[[552,390,1],[588,366,1],[591,384,1],[578,410,1],[574,446,1],[562,450,1],[562,410,1]],{w:.132,inner:.118,m:ot.frame,it:0,bev:[.004,.004],side:w,h:.05});for(let[Z,$]of[[559,391],[586,373],[569,443],[443,384],[444,410],[420,440]])Zt(M,S(Z,$,w*.12),S(Z,$,w*.1365),.0065,.0055,ot.steel,6,1);ye(M,[[300,437,1],[313,433,1],[331,444,1],[351,467,1],[420,463,1],[431,447,1],[439,456,1],[441,484,1],[431,495,1],[352,491,1],[341,480,1],[318,470,1]],{w:.134,inner:.118,m:ot.black,it:0,bev:[.006,.005],side:w,h:.05});for(let[Z,$,Q]of[[429,460,.0105],[420,494,.008],[434,490,.008],[413,505,.007],[350,485,.009]])Zt(M,S(Z,$,w*.13),S(Z,$,w*.142),Q,Q*.85,ot.steel,10,1);Zt(M,S(374,478,w*.13),S(374,478,w*.225),.0095,.0105,ot.steel,8,1),we(M,w*.19,Pe(475),Le(374),.036,.0055,.018,ot.dark);for(let Z=0;Z<5;Z++)we(M,w*(.162+Z*.014),Pe(473),Le(374),.0025,.005,.017,ot.steel);Zt(M,S(430,497,w*.14),S(478,512,w*.15),.006,.005,ot.dark,6),Zt(M,S(478,512,w*.14),S(478,512,w*.2),.0065,.0065,ot.steel,7);let V=(Z,$)=>hi(.122,.098,b(Z,210,400));ye(M,[[418,452,1],[424,478,1],[345,482,1],[262,492],[205,502],[175,500],[170,484],[182,474],[262,462],[330,450,1]],{w:V,inner:.084,m:ot.black,it:1,bev:[.006,.005],side:w,h:.03}),ye(M,[[402,418,1],[412,432,1],[330,450,1],[240,470,1],[226,466,1],[320,430,1]],{w:Z=>V(Z)-.006,inner:.086,m:ot.black,it:0,bev:[.005,.004],side:w,h:.05}),Zt(M,S(184,487,w*.1),S(184,487,w*.137),.019,.017,ot.steel,6,1),Zt(M,S(184,487,w*.1),S(184,487,w*.142),.009,.009,ot.dark,10,1)}Zt(M,S(644,205,0),S(662,252,0),.031,.031,ot.frame,14),ye(M,[[402,462,1],[440,432,1],[500,424,1],[566,430,1],[588,470,1],[592,505,1],[560,534,1],[440,534,1],[402,512,1]],{w:(w,z)=>.118-.02*b(w,545,590)-.02*b(w,440,405),m:ot.dark,it:0,bev:[.012,.01],h:.02}),ye(M,[[507,408,1],[562,402,1],[570,436,1],[512,440,1]],{w:.086,m:ot.dark,it:0,bev:[.004,.004],h:.05});for(let w=0;w<5;w++)ye(M,[[504+w,410+w*5.4,1],[565+w*1.2,403.5+w*5.4,1],[565.4+w*1.2,405.8+w*5.4,1],[504.4+w,412.3+w*5.4,1]],{w:.1,m:ot.alu2,it:0,bev:[.001,.001],h:.1});ye(M,[[508,356,1],[520,348,1],[566,350,1],[578,366,1],[566,402,1],[506,408,1]],{w:.09,m:(w,z)=>z<370?ot.bronze2:ot.dark,it:0,bev:[.01,.008],h:.02}),ye(M,[[452,385,1],[500,372,1],[506,402,1],[462,418,1]],{w:.06,m:ot.dark,it:1,bev:[.006,.006],h:.05});for(let w of[-1,1]){let z=w<0?485:500,V=479,Z=w<0?.15:.14,$=w<0?.081:.071,Q=(H,W,T,et,nt=36,yt=H)=>Zt(M,S(z,V,w*W),S(z,V,w*T),H,yt,et,nt,1);if(ye(M,w<0?[[449,462,1],[455,444,1],[474,436,1],[522,439,1],[539,462,1],[540,480,1],[527,505,1],[511,531,1],[480,531,1],[450,521,1],[446,492,1]]:[[462,452,1],[490,440,1],[528,446,1],[540,474,1],[530,506,1],[500,524,1],[466,510,1]],{w:Z-.013,inner:.1,m:ot.bronze,it:0,bev:[.006,.006],side:w,h:.05}),Q($,.1,Z+.004,ot.bronze),Q($,Z+.004,Z+.013,ot.bronze,36,$-.009),Q($*.62,Z+.012,Z+.0145,ot.bronze2),Q($*.52,Z+.0145,Z+.0155,ot.bronze),w<0){Fs(M,"H",z-5.5,V-10,20,0,()=>Z+.0163,w,ot.badge2,.62),Ie(M,Ms([[471,465],[499,465],[499,493],[471,493]],2).concat([[474.5,465]]).map(H=>S(H[0],H[1],w*(Z+.0157))),.0016,ot.badge2,40,4,1);for(let H of[-7,0,7])we(M,w*(Z+.016),Pe(462.5-(H?0:1.5)),Le(z+H),.001,.0055,.004,ot.badge2)}let mt=w<0?[[450,462],[457,443],[482,434],[524,438],[540,474],[529,502],[512,529],[486,533],[461,526],[447,494]]:[[462,452],[490,440],[528,446],[540,474],[530,506],[500,524],[466,510]];for(let[H,W]of mt)Zt(M,S(H,W,w*.11),S(H,W,w*(Z-.008)),.0095,.0085,ot.bronze,8,1),Zt(M,S(H,W,w*(Z-.009)),S(H,W,w*(Z-.003)),.0052,.0045,ot.steel,6,1);if(w<0){for(let[H,W]of[[492,520],[504,517],[515,511]])Zt(M,S(H,W,w*(Z-.01)),S(H+5,W-14,w*(Z-.01)),.003,.003,ot.bronze2,5,1);Zt(M,S(462,504,-.12),S(462,504,-.146),.013,.012,ot.dark,14,1),Zt(M,S(534,461,-.12),S(534,461,-.15),.015,.014,ot.dark,8,1),Zt(M,S(537,523,-.09),S(537,523,-.12),.024,.022,ot.dark,20,1)}}ye(M,[[446,330,1],[500,312,1],[566,298,1],[574,352,1],[508,352,1],[470,372,1],[446,366,1]],{w:w=>.066-.012*b(w,520,570),m:ot.black,it:0,bev:[.012,.01],h:.03});for(let w of[-1,1])Ie(M,[S(436,352,w*.06),S(480,330,w*.078),S(520,318,w*.075),S(566,306,w*.07),S(612,296,w*.05)],.0042,ot.rubber,20,5),Ie(M,[S(470,410,w*.1),S(482,380,w*.09),S(500,344,w*.078),S(540,330,w*.07)],.0035,ot.rubber,16,5),we(M,w*.07,Pe(330),Le(486),.006,.012,.02,ot.dark,.3),Zt(M,S(526,372,w*.088),S(526,372,w*.1),.022,.019,ot.alu2,16);ye(M,[[405,462,1],[440,455,1],[452,480,1],[440,512,1],[408,506,1]],{w:.134,inner:.1,m:ot.black,it:0,bev:[.007,.006],side:1,h:.05});for(let w of[1,-1]){let z=S(420,484-w*13,.108),V=S(184,481-w*41,.108);Zt(M,z,V,.0078,.0078,ot.dark,6,.8)}ye(M,[[205,444,1],[215,434,1],[400,463,1],[398,471,1]],{w:.118,inner:.1,m:ot.black,it:0,bev:[.004,.003],side:1,h:.08}),ye(M,[[432,547,1],[452,524,1],[540,522,1],[596,499,1],[604,524,1],[579,546,1]],{w:w=>.112-.03*b(w,550,604),m:ot.black,it:0,bev:[.008,.008],h:.03});for(let w of[-1,1])for(let[z,V]of[[448,541],[501,542],[544,539],[567,533],[584,520]])Zt(M,S(z,V,w*.09),S(z,V,w*.115),.0055,.005,ot.steel,6,1);Ie(M,[S(566,392,-.02),S(594,398,-.03),S(606,430,-.05),S(604,480,-.06),S(588,515,-.05),S(560,528,-.03)],.021,ot.heat,34,12,1),ye(M,[[330,508],[342,497],[368,494,1],[402,505,1],[410,532,1],[388,541,1],[350,536,1]],{w:.118,m:ot.dark,it:1,bev:[.014,.012],steps:2,h:.03}),Ie(M,[S(372,518,-.1),S(352,517,-.122),S(332,512,-.142),S(312,503,-.155)],.023,ot.steel,20,14,1);for(let w of[349,356])Zt(M,S(w,517,-.112),S(w+3,517.5,-.114),.0265,.0265,ot.steel,18,1);{let w=[[168,393,1],[201,396,1],[213,409,1],[232,427,1],[287,457,1],[326,498,1],[312,523,1],[256,508,1],[232,486,1],[170,441,1],[159,434,1],[158,414,1]],z=(V,Z)=>.213-.038*b(V,235,325)-.006*b(V,185,158)-.012*b(Zr(Z-418-(V-180)*.52),14,40);ye(M,w,{w:z,inner:.128,m:(V,Z)=>ot.black,it:0,bev:[.018,.016],side:-1,h:.02}),Ie(M,[[199,397.5],[187,416],[172,440]].map(([V,Z])=>S(V,Z,-(z(V,Z)-(Z<400||Z>435?.008:-8e-4)))),.0022,ot.dark,10,5,.6),Zt(M,S(172,404,-.17),S(164,398,-.17),.029,.029,ot.dark,18,.5),Zt(M,S(165,399,-.17),S(161.5,396.5,-.17),.031,.031,ot.steel,18,1),Zt(M,S(162.5,397.2,-.17),S(161,396,-.17),.026,.026,ot.rubber,18,.15),Fs(M,"HUSQVARNA",226,452,7.5,.62,(V,Z)=>z(V,Z)+8e-4,-1,ot.badge,.62,3),Ie(M,Ms([[232,485],[238,480],[262,493],[271,488],[268,477],[252,468]],2,!1).map(V=>S(V[0],V[1],-(z(...V)+6e-4))),.0011,ot.badge2,30,4,1),we(M,-.128,Pe(424),Le(262),.012,.03,.012,ot.dark,.5)}{let w=[366,356],z=[334,434],V=(Q,mt,H)=>{let W=z[0]-w[0],T=z[1]-w[1],et=zs(W,T),nt=-T/et,yt=W/et;return S(w[0]+W*Q+nt*Math.cos(H)*mt,w[1]+T*Q+yt*Math.cos(H)*mt,-.045+Math.sin(H)*mt/430)},Z=[];for(let Q=0;Q<=90;Q++)Z.push(V(.12+.66*Q/90,16,Q/90*6*6.2832));Ie(M,Z,.0062,ot.white,190,7,1);let $=(Q,mt,H,W)=>Zt(M,V(Q,0,0),V(mt,0,0),H,H,W,16,.9);$(0,1.08,.015,ot.dark),$(.06,.12,.041,ot.white),$(.78,.84,.041,ot.white),$(.84,.92,.03,ot.amber2),$(.92,.97,.034,ot.dark)}ye(M,[[262,367,1],[274,374],[294,396],[308,420],[313,442,1],[301,446,1],[290,424],[276,397],[258,376,1]],{w:.062,m:ot.black,it:1,bev:[.008,.008],crown:.006}),ye(M,[[116,357,1],[114,372],[96,392],[76,424],[62,452],[56,470],[38,481,1],[36,466],[44,434],[66,396],[92,368],[108,358]],{w:w=>.082-.018*b(w,60,34),m:ot.black,it:2,bev:[.01,.012],crown:.004,h:.02}),ye(M,[[36,366,1],[92,367,1],[78,388,1],[57,428,1],[28,441,1],[33,419,1],[50,397,1],[51,374,1]],{w:.034,m:ot.black,it:0,bev:[.004,.004],h:.05});for(let w of[-1,1])Ie(M,[S(184,474,w*.128),S(150,420,w*.13),S(112,384,w*.105),S(92,380,w*.06)],.0085,ot.dark,18,7),Zt(M,S(52,384,w*.03),S(50,384,w*.105),.0055,.0045,ot.dark,6),we(M,w*.122,Pe(384),Le(49),.021,.01,.011,ot.black),we(M,w*.123,Pe(384),Le(44),.018,.0075,.003,ot.amber);we(M,0,Pe(406),Le(35),.078,.058,.0025,ot.plate,.36),we(M,0,Pe(406),Le(35)+.003,.083,.063,.0015,ot.dark,.36),we(M,0,Pe(368),Le(40),.03,.006,.012,ot.dark);{let w=new Ke(Sn);Fs(w,"NA 401",0,0,20,0,()=>0,-1,ot.dark,.75,3.6);let z=w.d.position,V=Le(0),Z=Pe(10),$=0;for(let T=2;T<z.length;T+=3)$=ks($,z[T]-V);let Q=Pn(0,Pe(406),Le(35),.36),mt=new Ti,H=M.n;for(let T=0;T<w.n;T++)mt.set(-(z[T*3+2]-V-$/2)*.6,(z[T*3+1]-Z)*.95,-.0036).applyMatrix4(Q),M.v({position:[mt.x,mt.y,mt.z],normal:[0,.35,-.94],uv:[0,0],aCol:ot.dark[0],aMat:ot.dark[1],aAO:1});let W=M.idx.length;M.idx.push(...w.idx.map(T=>T+H)),Ns(M,W)}for(let w of[-1,1]){let z=w*.099,V=($,Q=0)=>{let mt=($-205)/275;return S(641+mt*123+Q,$,z)},Z=($,Q,mt,H,W=18,T=mt)=>Zt(_,V($),V(Q),mt,T,H,W,1);Z(200,372,.0275,ot.fork),Z(372,380,.0295,ot.steel),Z(380,392,.0265,ot.steel),Z(392,398,.0285,ot.red),Z(398,463,.0215,ot.chrome),Z(458,480,.0275,ot.dark),Z(480,500,.024,ot.dark,18,.018),Z(197,201,.0245,ot.steel),we(_,z-w*.002,Pe(496),Le(769),.017,.022,.022,ot.dark,.42),Zt(_,S(770,497,w*.08),S(770,497,w*.124),.013,.012,ot.steel,6,1),ye(_,[[702,384,1],[709,381,1],[742,466,1],[741,478,1],[735,474,1]],{w:.112,inner:.088,m:ot.black,it:0,bev:[.003,.003],side:w,h:.05}),ye(_,[[738,376,1],[745,380,1],[782,463,1],[775,470,1],[764,452,1]],{w:.112,inner:.088,m:ot.black,it:0,bev:[.003,.003],side:w,h:.05}),ye(_,[[694,334,1],[704,330,1],[719,364,1],[709,369,1]],{w:.1305,inner:.12,m:ot.reflex,it:0,bev:[.002,.002],side:w,h:.05}),Ie(_,[S(626,186,w*.03),S(624,183,w*.1),S(612,164,w*.19),S(600,160,w*.27),S(578,160,w*.395)],.0112,ot.dark,22,10,1),Zt(_,S(598,160,w*.28),S(578,160,w*.395),.0172,.0165,ot.rubber,14,1);for(let $=0;$<7;$++){let Q=$/6.5,mt=S(hi(596,580,Q),160,w*hi(.29,.385,Q)),H=S(hi(596,580,Q)-.7,160,w*(hi(.29,.385,Q)+.005));Zt(_,mt,H,.0182,.0182,ot.rubber,12,1)}Zt(_,S(578,160,w*.395),S(575.5,160,w*.409),.0172,.015,ot.steel,14,1),we(_,w*.262,Pe(163),Le(603),.019,.022,.024,ot.black,0,w*.4),Zt(_,S(601,160,w*.273),S(600,160,w*.281),.025,.025,ot.dark,16),Ie(_,[S(613,163,w*.245),S(620,166,w*.29),S(612,167,w*.392)],.0055,ot.dark,12,6,1),we(_,w*.225,Pe(155),Le(618),.022,.012,.017,ot.black,0,w*.3),Ie(_,[S(606,150,w*.245),S(603,125,w*.262),S(598,92,w*.3)],.0052,ot.dark,12,7,1);{let $=Pn(w*.318,Pe(67),Le(596),-.1,w*-.1,w*-.1),Q=[[-.04,-.052],[.03,-.056],[.05,-.018],[.048,.04],[.026,.058],[-.03,.052],[-.05,.016]].map(et=>[et[0]*w,et[1]]),mt=Ms(Q,2),H=mt.map(et=>new zt(et[0],et[1])),W=new Ia(new gs(H));mn(_,W,ot.visor,$.clone().multiply(Pn(0,0,-.0035,0,Math.PI,0,[-1,1,1])),1);let T=new zr(new gs(H),{depth:.006,bevelEnabled:!0,bevelThickness:.013,bevelSize:-.018,bevelOffset:.004,bevelSegments:3});mn(_,T,ot.black,$.clone().multiply(Pn(0,0,.01)))}Zt(_,S(626,200,w*.045),S(626,184,w*.045),.013,.012,ot.dark,10),we(_,w*.045,Pe(184),Le(626),.014,.012,.016,ot.dark),ye(_,[[664,214,1],[676,207,1],[692,212,1],[696,246,1],[690,288,1],[680,290,1],[676,250,1]],{w:.072,inner:.06,m:ot.dark,it:0,bev:[.003,.003],side:w,h:.05}),Zt(_,S(686,262,w*.06),S(686,262,w*.084),.009,.008,ot.steel,8,1),Ie(_,[S(672,236,w*.08),S(690,246,w*.12),S(700,249,w*.145)],.0055,ot.dark,8,6),we(_,w*.155,Pe(249),Le(702),.02,.01,.011,ot.black),we(_,w*.156,Pe(249),Le(707),.017,.0075,.003,ot.amber)}ye(_,[[622,208,1],[652,196,1],[662,208,1],[630,222,1]],{w:.124,m:ot.dark,it:0,bev:[.006,.006],h:.06}),ye(_,[[672,300,1],[699,291,1],[707,304,1],[679,316,1]],{w:.126,m:ot.dark,it:0,bev:[.006,.006],h:.06});{let w=Pn(0,Pe(258),Le(704),-.05),z=(Z,$,Q,mt,H,W=44)=>{let T=new ms($,Z,mt-Q,W,1);mn(_,T,H,w.clone().multiply(Pn(0,0,(Q+mt)/2,Math.PI/2)),1)},V=(Z,$,Q=0)=>mn(_,Z,$,w.clone().multiply(Pn(0,0,Q)),1);z(.052,.082,-.058,-.02,ot.black),z(.082,.0965,-.02,-.006,ot.black),z(.0985,.0985,-.006,.02,ot.black),z(.0985,.094,.02,.026,ot.dark),V(new kr(.092,44),ot.glass,.0265),V(new xo(.074,.084,48),ot.ring,.0275),V(new kr(.026,24),ot.led,.0275),V(new xo(.03,.034,32),ot.steel,.0275);for(let Z of[-1,1])V(new Hi(.04,.005),ot.steel,.0276)}{let w=Pn(0,Pe(191),Le(683),-1.14),z=(V,Z,$,Q,mt)=>mn(_,new ms(Z,V,Q-$,36),mt,w.clone().multiply(Pn(0,0,-($+Q)/2,Math.PI/2)),1);z(.05,.04,.004,.026,ot.black),z(.056,.056,-.01,.004,ot.black),mn(_,new kr(.05,36),ot.glass,w.clone().multiply(Pn(0,0,.0105)),1),mn(_,new Hi(.062,.04),ot.lcd,w.clone().multiply(Pn(0,.002,.0112)),1)}we(_,0,Pe(212),Le(668),.02,.02,.03,ot.dark),ye(_,[[814,364,1],[790,357],[760,354],[733,357],[704,368],[674,392],[650,420],[637,442,1],[655,444,1],[672,420],[700,391],[735,374],[762,369],[790,370],[811,373,1]],{w:w=>.07-.022*b(w,760,814)-.012*b(w,690,640),m:ot.black,it:2,bev:[.012,.009],crown:.006,h:.02});for(let w of[-1,1])ye(_,[[702,378,1],[742,366,1],[752,384,1],[716,396,1]],{w:.092,inner:.062,m:ot.black,it:0,bev:[.004,.004],side:w,h:.05});ye(_,[[694,462,1],[704,452,1],[714,466,1],[712,484,1],[686,492,1],[684,474,1]],{w:.112,inner:.066,m:ot.dark,it:0,bev:[.006,.006],side:1,h:.05}),Ie(_,[S(700,460,.1),S(676,400,.1),S(680,330,.07),S(660,270,.06),S(640,200,.1),S(618,160,.2)],.0035,ot.rubber,30,6),Ie(_,[S(616,160,-.2),S(650,190,-.1),S(662,240,-.06),S(640,300,-.05)],.0035,ot.rubber,20,6)}Ao([M,_],[M,_]),u(M.geo(),a),u(_.geo(),l);let O=new Mn;O.position.set(0,v,p),l.add(O);let g=u(s?Th(v,.122,.216,.165,!1):qf(v,.112,.222,.157,!1),O),x=new Mn;x.position.set(0,m,y),o.add(x);let E=u(s?Th(m,.196,.216,.122,!0):qf(m,.15,.222,.113,!0),x),N=Hf({mesh:(B,q)=>{let X=new $e(B,t);return q.add(X),X},flesh:e||{mat:t},body:a,steerIn:l,PIV:h,girl:s}),P=new zn;function k(B,q,X){r.position.set(B.x,B.y,B.z),r.rotation.set(0,B.yaw,0),o.rotation.set(-B.slopePitch,0,-B.lean);let st=.045*Math.sin(B.lean);o.position.set(-st,0,0);let ht=-B.pitch,U=Math.sin(ht),w=Math.cos(ht),z=B.pitch>0?y:0,V=B.pitch>0?m:0;a.rotation.set(ht,0,0),a.position.set(0,B.susp+V-(V*w-z*U),z-(V*U+z*w));let Z=B.pitch>0?Math.min(.025,(p-y)*B.pitch):p*B.pitch;P.setFromAxisAngle(f,B.delta*1.05+N.micro(B,X)),c.quaternion.copy(P),O.position.y=v-B.susp*.9-Z,g.rotation.x=B.wheelF,E.rotation.x=B.wheelR,N.update(B,q,X,P)}r.traverse(B=>{B.isMesh&&(B.frustumCulled=!1)});let Y=new Cn;s?(Y.position.set(0,.74,1),a.add(Y)):(Y.position.set(0,.823,.56),l.add(Y));let L=new Cn;L.position.set(0,s?1:.8,s?-.84:-.79),a.add(L);let G=new Cn;G.position.set(0,.03,y),o.add(G);let R=N.parts;return{root:r,update:k,headL:Y,tailL:L,contact:G,steerIn:l,riderParts:R}}var Kr=(i,t,e,n=0,s=0,r=0)=>new de().compose(new j(i,t,e),new zn().setFromEuler(new vi(n,s,r)),new j(1,1,1)),$a=[[1,1,1],[0,.24,0,4]],ar=[[.012,.014,.017],[0,.06,0,0]],Co=[[.02,.02,.022],[0,.6,0,0]];function Kf(i,t,e,n){for(let s of[1,-1])for(let r=0;r<e;r++){let o=t.map(c=>[c.p[r],c.p[r+1],c.z]),a=[];for(let c=0;c<t.length-1;c++){let l=o[c],u=o[c+1],d=new j(l[0][0],l[0][1],l[2]),f=new j(l[1][0],l[1][1],l[2]),h=new j(u[0][0],u[0][1],u[2]),p=new j(u[1][0],u[1][1],u[2]),y=f.sub(h).cross(p.sub(d)).normalize();y.lengthSq()<.5&&y.set(0,1,0),a.push(y)}for(let c=0;c<t.length-1;c++){let l=n(r,c),u=p=>{let y=a[c].clone();return a[p]&&a[p].dot(a[c])>.55&&n(r,p)===l&&y.add(a[p]),y.normalize()},d=u(c-1),f=u(c+1),h=i.n;for(let[p,y,v]of[[o[c][0],o[c][2],d],[o[c][1],o[c][2],d],[o[c+1][1],o[c+1][2],f],[o[c+1][0],o[c+1][2],f]])i.v({position:[p[0]*s,p[1],y],normal:[v.x*s,v.y,v.z],uv:[0,0],aCol:l[0],aMat:l[1],aAO:.45+.55*Math.min(1,p[1]/.7)});s>0?i.quad(h,h+1,h+2,h+3):i.quad(h,h+3,h+2,h+1)}}}function Yf(i){let t=new Ke(Sn),e=i?[[-2.2,.9,1,1.02,.8,.5],[-2.16,.95,1.62,1.72,.86,.7],[-1.3,.97,1.78,1.86,.9,.74],[.6,.97,1.78,1.86,.9,.74],[1.25,1,1.25,1.3,.9,.74],[1.95,.85,.9,.95,.86,.7],[2.2,.55,.6,.62,.74,.6]]:[[-2.12,.82,.84,.86,.74,.5],[-2.02,.93,.97,1,.84,.62],[-1.5,.95,1.32,1.38,.88,.6],[-.8,.94,1.42,1.47,.9,.62],[.15,.92,1.4,1.45,.9,.62],[1,.9,.93,.95,.89,.72],[1.75,.78,.8,.83,.86,.66],[2.1,.56,.58,.6,.76,.56]],n=e.map(([l,u,d,f,h,p])=>({z:l,p:[[0,f],[p*.85,f-.01],[p,d],[h,u],[h+.02,u-.12],[h,.42],[h-.08,.24],[0,.22]]}));Kf(t,n,7,(l,u)=>{if(l===6||l===5)return Co;let d=i?u>=1&&u<=3:u>=1&&u<=4;return l===2&&d||l<=1&&!i&&(u===4||u===1)||l<=1&&i&&u===3?ar:$a});for(let[l,u]of[[e[0][0],-1],[e.at(-1)[0],1]]){let d=u<0?n[0].p:n.at(-1).p,f=t.n,h=[...d.map(p=>[p[0],p[1]]),...d.slice(1,-1).reverse().map(p=>[-p[0],p[1]])];for(let p of h)t.v({position:[p[0],p[1],l],normal:[0,0,u],uv:[0,0],aCol:$a[0],aMat:$a[1],aAO:.8});for(let p=1;p<h.length-1;p++)u>0?t.tri(f,f+p+1,f+p):t.tri(f,f+p,f+p+1)}let s=(l,u,d,f,h,p,y)=>mn(t,new ni(f,h,p),y,Kr(l,u,d)),r=[[1,.93,.8],[0,.2,7,6]],o=[[1,.03,.02],[0,.3,3.4,6]],a=i?2.16:2.02,c=i?-2.2:-2.08;for(let l of[-1,1])s(l*.56,.6,a+.02,.3,.07,.1,r),s(l*.56,.8,c-.01,.34,.06,.08,o),s(l*.97,.98,i?.95:.72,.16,.11,.08,$a);s(0,.78,c-.03,1,.02,.04,o),s(0,.5,c-.06,.5,.11,.02,ot.plate),s(0,.42,a+.11,.5,.11,.02,ot.plate);for(let l of[-1,1])for(let u of[-1.32,1.32]){mn(t,new ms(.32,.32,.2,16),ot.rubber,Kr(l*.79,.32,u,0,0,Math.PI/2),.7),mn(t,new ms(.2,.2,.012,10),ot.alu,Kr(l*.895,.32,u,0,0,Math.PI/2));for(let d=0;d<5;d++)mn(t,new ni(.014,.05,.1),ot.dark,Kr(l*.903,.32,u,d*1.2566).multiply(Kr(0,0,.13)))}return t.geo()}function Zf(i){let t=new Ke(Sn),e=8.6,n=[[.62,.72,.8],[0,.25,0,3]],s=[[.02,.075,.22],[0,.25,0,3]],r=[[1,.84,.6],[0,.1,.85,6]],o=(l,u,d,f,h,p,y)=>mn(t,new ni(f,h,p),y,Kr(l,u,d)),a=i?1.3:0,c=[[-e/2,1],[e/2-a,1],...i?[[e/2-.5,.93],[e/2,.72]]:[]].map(([l,u])=>({z:l,p:[[0,3.42],[.95*u,3.38],[1.2*u,3.05],[1.24*u,1.05],[1.24*u,.55],[1.18*u,.28],[0,.28]]}));Kf(t,c,6,(l,u)=>l===2&&u>0?ar:l>=3?l===3?s:Co:n);{let l=c.at(-1).p,u=t.n,d=[...l,...l.slice(1,-1).reverse().map(f=>[-f[0],f[1]])];for(let f of d)t.v({position:[f[0],f[1],e/2],normal:[0,0,1],uv:[0,0],aCol:i?ar[0]:Co[0],aMat:i?ar[1]:Co[1],aAO:1});for(let f=1;f<d.length-1;f++)t.tri(u,u+f+1,u+f)}for(let l of[-1,1]){for(let u=0;u<5;u++){let d=-e/2+1+u*(e-a-1.2)/5+.3;o(l*1.225,2.05,d,.03,1.25,u%2?1.25:1,r),u%2&&o(l*1.235,1.05,d,.02,.8,1.1,ar)}i&&o(l*.62,.82,e/2+.02,.3,.12,.06,[[1,.95,.85],[0,.2,9,6]])}return i&&o(0,3,e/2+.02,.9,.22,.04,[[1,.55,.1],[0,.3,2.2,6]]),o(0,3.55,0,1.1,.22,3.2,ot.alu),t.geo()}function Jf(i,t,e,n=16){let s=Yf(!1),r=Yf(!0),o=i.world,a=Math.random,c=new ge,l=new Cn,u=new Map;i.parked.forEach(L=>{let G=(L[0]/150|0)+","+(L[1]/150|0)+(L[4]<.22?"v":"c");u.has(G)||u.set(G,[]),u.get(G).push(L)});let d=[];for(let[L,G]of u){let R=new ps(L.endsWith("v")?r:s,t,G.length);G.forEach((B,q)=>{l.position.set(B[0],0,B[1]),l.rotation.set(0,B[2],0),l.updateMatrix(),R.setMatrixAt(q,l.matrix),R.setColorAt(q,c.setRGB(...B[3]))}),R.computeBoundingSphere(),e.add(R),d.push(R)}let f=new Map,h=L=>L+"";for(let L of i.edges)for(let[G,R]of[[L.a,L.b],[L.b,L.a]])f.has(h(G))||f.set(h(G),[]),f.get(h(G)).push({to:R,e:L});let p=[new ps(s,t,n),new ps(r,t,n)];p.forEach(L=>{L.frustumCulled=!1,L.instanceMatrix.setUsage(Yu),e.add(L)});let y=["#c9ccd0","#15181c","#6b1c1a","#2a4c70","#b7b2a6","#44505a"],v=[];for(let L=0;L<n;L++){let G=i.edges[(L*7+3)%i.edges.length],R=L%2,B={a:R?G.a:G.b,b:R?G.b:G.a,e:G,s:G.L*.5,v:0,van:L%4===0,col:y[L%6],prev:null,x:0,z:0,yaw:0,top:9+a()*4};v.push(B),p[B.van?1:0].setColorAt(L,c.set(B.col)),p[B.van?0:1].setColorAt(L,c.set(B.col))}let m=(L,G,R)=>{let B=i.node(...L.a),q=i.node(...L.b),X=Math.hypot(q[0]-B[0],q[1]-B[1]),st=(q[0]-B[0])/X,ht=(q[1]-B[1])/X,U=Math.min(L.e.w*.42,2.9);return R.L=X,R.x=B[0]+st*G-ht*U,R.z=B[1]+ht*G+st*U,R.tx=st,R.tz=ht,R},A={},M={},_=L=>{let G=f.get(h(L.b)).filter(R=>h(R.to)!==h(L.a));return G[a()*G.length|0]||f.get(h(L.b))[0]},S=11,b=[0,.5].map((L,G)=>({s:L,dir:G?-1:1,v:7.5,stop:0})),I=[0];for(let L=0;L<i.tram.length;L++){let G=i.tram[L],R=i.tram[(L+1)%i.tram.length];I.push(I[L]+Math.hypot(R[0]-G[0],R[1]-G[1]))}let O=I.at(-1),g=(L,G)=>{L=(L%O+O)%O;let R=0,B=I.length-1;for(;B-R>1;){let w=R+B>>1;I[w]<=L?R=w:B=w}let q=i.tram[R],X=i.tram[(R+1)%i.tram.length],st=i.tramN[R],ht=i.tramN[(R+1)%i.tram.length],U=(L-I[R])/(I[R+1]-I[R]);return[q[0]+(X[0]-q[0])*U+(st[0]+(ht[0]-st[0])*U)*G,q[1]+(X[1]-q[1])*U+(st[1]+(ht[1]-st[1])*U)*G]},x=Zf(!0),E=Zf(!1),N=b.map(()=>[x,E,E,x].map(L=>{let G=new $e(L,t);return e.add(G),G})),P=o.dyn,k=(L,G,R,B,q,X,st,ht,U)=>{let w=[Math.sin(B),Math.cos(B)],z=[w[1],-w[0]];L.cx=G,L.cz=R,L.vx=st,L.vz=ht,L.top=U,L.pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([$,Q])=>[G+w[0]*Q*q+z[0]*$*X,R+w[1]*Q*q+z[1]*$*X]);let V=L.pts;return(V[1][0]-V[0][0])*(V[2][1]-V[0][1])-(V[1][1]-V[0][1])*(V[2][0]-V[0][0])<0&&V.reverse(),L.nrm=V.map(($,Q)=>{let mt=V[(Q+1)%4],H=Math.hypot(mt[0]-$[0],mt[1]-$[1]);return[(mt[1]-$[1])/H,-(mt[0]-$[0])/H]}),L};function Y(L,G){P.length=0,v.forEach((R,B)=>{m(R,R.s,A);let q=R.top,X=A.L,st=X-R.s;st<26&&(q=Math.min(q,5.2));let ht=[Math.sin(R.yaw),Math.cos(R.yaw)],U=($,Q,mt)=>{let H=$-R.x,W=Q-R.z,T=H*ht[0]+W*ht[1],et=Math.abs(H*ht[1]-W*ht[0]);T>0&&T<mt&&et<2.1&&(q=Math.min(q,Math.max(0,(T-6.2)*.9)))};U(G.x,G.z,20);for(let $ of v)$!==R&&(Math.sin($.yaw)*ht[0]+Math.cos($.yaw)*ht[1]>.3||B>v.indexOf($))&&U($.x,$.z,15);for(let $ of N)for(let Q of $)U(Q.position.x,Q.position.z,16);R.wait=q<.4?(R.wait||0)+L:0,R.wait>6&&(q=3),R.v+=Math.max(-9*L,Math.min(2.6*L,q-R.v)),R.s+=R.v*L,R.next||(R.next=_(R));let w,z;if(st<S){let $={a:R.b,b:R.next.to,e:R.next.e};m(R,X-S,A),m($,S,M);let Q=Math.min(1,(R.s-(X-S))/(S*1.6)),mt=A.x+A.tx*S,H=A.z+A.tz*S,W=M.x-M.tx*S,T=M.z-M.tz*S,et=(mt+W)/2,nt=(H+T)/2,yt=1-Q;w=yt*yt*A.x+2*yt*Q*et+Q*Q*M.x,z=yt*yt*A.z+2*yt*Q*nt+Q*Q*M.z,Q>=1&&(R.a=R.b,R.b=R.next.to,R.e=R.next.e,R.s=S,R.next=null)}else w=A.x,z=A.z;let V=w-R.x,Z=z-R.z;if(V*V+Z*Z>1e-5&&V*V+Z*Z<25){let $=Math.atan2(V,Z);R.yaw+=Math.atan2(Math.sin($-R.yaw),Math.cos($-R.yaw))*Math.min(1,L*9)}else V*V+Z*Z>=25&&(R.yaw=Math.atan2(A.tx,A.tz));R.x=w,R.z=z,l.position.set(w,0,z),l.rotation.set(0,R.yaw,0),l.scale.setScalar(1),l.updateMatrix(),p[R.van?1:0].setMatrixAt(B,l.matrix),l.scale.setScalar(0),l.updateMatrix(),p[R.van?0:1].setMatrixAt(B,l.matrix),P.push(k(R.box||(R.box={}),w,z,R.yaw,2.15,.92,Math.sin(R.yaw)*R.v,Math.cos(R.yaw)*R.v,1.45))}),p.forEach(R=>R.instanceMatrix.needsUpdate=!0),b.forEach((R,B)=>{let q=1.75*R.dir,X=g(R.s*O+R.dir*7,q),st=Math.hypot(X[0]-G.x,X[1]-G.z),ht=g(R.s*O,q),U=(G.x-ht[0])*(X[0]-ht[0])+(G.z-ht[1])*(X[1]-ht[1])>0,w=st<14&&U?0:8;R.v+=Math.max(-5*L,Math.min(1.2*L,w-R.v)),R.s=(R.s+R.dir*R.v*L/O+1)%1,N[B].forEach((z,V)=>{let Z=R.s*O-R.dir*V*8.95,$=g(Z+4.3*R.dir,q),Q=g(Z-4.3*R.dir,q),mt=Math.atan2($[0]-Q[0],$[1]-Q[1]);z.position.set(($[0]+Q[0])/2,0,($[1]+Q[1])/2),z.rotation.y=V===3?mt+Math.PI:mt,P.push(k(z.box||(z.box={}),z.position.x,z.position.z,mt,4.5,1.27,Math.sin(mt)*R.v,Math.cos(mt)*R.v,3.4))})})}return{update:Y,parked:d,live:p,cars:v,tm:N}}var Rh=620,Li=Math.random,ja=class{constructor(){let t=new Br;t.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.P=new Qi(new Float32Array(Rh*4),4),this.Q=new Qi(new Float32Array(Rh*4),4),t.setAttribute("iP",this.P),t.setAttribute("iQ",this.Q),t.instanceCount=0,this.g=t,this.m=new Dn({glslVersion:Bi,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAsp:{value:2}},vertexShader:"in vec4 iP,iQ; uniform float uAsp; out vec2 p; out vec2 k; void main(){ p=position.xy*1.15; k=iQ.zw; float c=cos(iQ.y),s=sin(iQ.y); vec2 q=mat2(c,s,-s,c)*(p*vec2(1.,iQ.x))*iP.z; gl_Position=vec4(iP.x*2.-1.+q.x*2./uAsp,iP.y*2.-1.+q.y*2.,0.,1.); }",fragmentShader:"in vec2 p; in vec2 k; layout(location=0) out vec4 o; void main(){ float a=atan(p.y,p.x); float r=length(p)*(1.+k.y*(.10*sin(a*2.+k.x*20.)+.06*sin(a*3.-k.x*37.))); if(r>1.) discard; float h=1.-r*r; vec2 n=p*(.35+.65*r*r); o=vec4(n*.43+.5,h,smoothstep(1.,.72,r)); }"}),this.scene=new ji;let e=new $e(t,this.m);e.frustumCulled=!1,this.scene.add(e),this.cam=new $i,this.rt=new Rn(2,2,{depthBuffer:!1}),this.d=[],this.mist=0,this.seed=0,this.c0=new ge().setRGB(.5,.5,0,xi)}size(t,e){this.rt.setSize(Math.max(2,t),Math.max(2,e)),this.m.uniforms.uAsp.value=t/e}get on(){return this.d.length>0||this.mist>.01}splash(t,e=.5){this.mist<.04&&(this.seed=Li()*90),this.mist=Math.min(1,this.mist+.08+t*.3);let n=16+Math.round(t*80*(.6+Li()*.8)),s=this.m.uniforms.uAsp.value;for(let r=0;r<n&&this.d.length<Rh;r++){let o=Math.PI*(.5+(Li()+Li()-1)*.62),a=.1+Li()**.75*(.55+.55*t),c=Math.cos(o),l=Math.sin(o),u=Li(),d=u<.07?.01+Li()*.0055:.0036+u*u*.0098,f=.05+Li()*.09,h=e+c*a*1.5/s*1.3,p=.04+l*a;this.d.push({x:h,y:p,r:d,vx:c*.5/s,vy:l*.5,an:Math.atan2(-c,l),hit:f,l:-Li()*.08,L:.16+Li()*.34+d*16,k:Li(),st:1.6+Li()*2.4})}}update(t,e){let n=Math.min(1,e/30);this.mist=Math.max(0,this.mist-t*(1.15+.6*n));let s=0;for(let r of this.d)r.l+=t,!(r.l>r.L||r.y<-.02||r.y>1.02)&&(r.l>=0&&(r.hit>0?(r.hit-=t,r.x+=r.vx*t,r.y+=r.vy*t):(r.st+=(1.05-r.st)*Math.min(1,t*11),r.x+=(r.x-.5)*n*.1*t,r.y+=((r.y-.45)*n*.08-r.r*1.5)*t)),this.d[s++]=r);this.d.length=s,this.d.forEach((r,o)=>{let a=Math.max(0,r.l)/r.L;this.P.setXYZW(o,r.x,r.y,r.l<0?0:r.r*Math.min(1,r.l*26+.4)*Math.sqrt(1-a*a),0),this.Q.setXYZW(o,r.st,r.an*Math.min(1,Math.max(0,r.st-1)),r.k,.7)}),this.g.instanceCount=s,this.P.needsUpdate=this.Q.needsUpdate=!0}render(t){t.setRenderTarget(this.rt),t.setClearColor(this.c0,0),t.clear(),t.render(this.scene,this.cam),t.setClearColor(0,0)}};var bx=Gi,wx="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Qa=[{name:"niska",px:55e4,msaa:0,steps:8,refl:.34,shadow:1024,bloom:4,ao:5,blur:0},{name:"\u015Brednia",px:95e4,msaa:2,steps:11,refl:.42,shadow:1536,bloom:5,ao:7,blur:0},{name:"wysoka",px:15e5,msaa:4,steps:15,refl:.5,shadow:2048,bloom:5,ao:9,blur:1},{name:"ultra",px:29e5,msaa:4,steps:20,refl:.6,shadow:2048,bloom:6,ao:11,blur:1}],Ch=`
uniform vec4 uFog;            // g\u0119sto\u015B\u0107, wysoko\u015B\u0107, zamglenie sta\u0142e, si\u0142a \u015Bwiat\u0142a
uniform vec3 uCam; uniform mat4 uIP,uCW; uniform highp sampler2D tDepth; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 rayV(vec2 uv){ vec4 p=uIP*vec4(uv*2.-1.,1.,1.); return p.xyz/-p.z; }
float optD(float y0,float dy,float t){ float a=max(y0,0.)/uFog.y; float k=dy*t/uFog.y; float e=abs(k)<1e-3?1.:(1.-exp(-clamp(k,-20.,40.)))/k; return uFog.x*exp(-a)*e*t+uFog.z*t; }
`,tc=class{constructor(t,e){this.r=t,this.scene=e,this.depthMat=Ga(),this.quad=new $e(new Hi(2,2)),this.quad.frustumCulled=!1,this.qs=new ji,this.qs.add(this.quad),this.qc=new $i,this.shCam=new uo(-1,1,1,-1,1,900),this.refCam=new Vn,this.bias=new de().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.farRT=this.shadowRT(2048),this.dirtyFar=!0,this.u={uFog:{value:new Je(.004,18,4e-4,1)},uCam:{value:new j},uIP:{value:new de},uCW:{value:new de},tDepth:{value:null},uNF:{value:new zt}};let n=(r,o,a)=>new Dn({glslVersion:Bi,vertexShader:wx,fragmentShader:`layout(location=0) out vec4 o; in vec2 vUv;
`+o,uniforms:r,depthTest:!1,depthWrite:!1,defines:a||{}});this.mAtmo=n({...ti,...this.u,uRes:{value:new zt}},Wi+Ch+`uniform vec2 uRes;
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
        o=vec4(L,ao); }`),this.mBlur=n({t:{value:null},uPx:{value:new zt},...this.u},Ch+`uniform sampler2D t; uniform vec2 uPx;
      void main(){ float z=linZ(textureLod(tDepth,vUv,0.).r); vec4 s=vec4(0.); float w=0.; for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){ vec2 u=vUv+(vec2(x,y)+.5)*uPx; float q=linZ(textureLod(tDepth,u,0.).r); float k=1./(1.+abs(q-z)*22./z*2.); s+=textureLod(t,u,0.)*k; w+=k; } o=s/w; }`);let s=Ch+`uniform sampler2D tS,tA; uniform vec2 uHalf; 
      vec4 atmo(vec2 uv,float z){ vec2 q=uv/uHalf-.5; vec2 i=floor(q),f=q-i; vec4 s=vec4(0.); float w=0.; for(int k=0;k<4;k++){ vec2 g=vec2(k&1,k>>1); vec2 u=(i+g+.5)*uHalf; float d=linZ(textureLod(tDepth,u,0.).r); float b=(k%2==1?f.x:1.-f.x)*(k>1?f.y:1.-f.y)+.02; b/=1.+abs(d-z)*30./z; s+=textureLod(tA,u,0.)*b; w+=b; } return s/w; }
      float trans(vec2 uv,float d){ float z=linZ(d); vec3 rv=rayV(uv); float l=length(rv); vec3 rd=mat3(uCW)*rv/l; return exp(-optD(uCam.y,rd.y,d>=1.?2600.:z*l)); }
      vec3 scene(vec2 uv){ float d=textureLod(tDepth,uv,0.).r; vec4 a=atmo(uv,linZ(d)); vec3 c=textureLod(tS,uv,0.).rgb; float lum=dot(c,vec3(.3,.6,.1)); float ao=mix(a.a,1.,smoothstep(1.2,3.5,lum)); return c*ao*trans(uv,d)+a.rgb; }`;this.mPre=n({...this.u,tS:{value:null},tA:{value:null},uHalf:{value:new zt},uPx:{value:new zt}},s+`uniform vec2 uPx;
      void main(){ vec3 s=vec3(0.); float w=0.; for(int i=0;i<5;i++){ vec2 q=i==0?vec2(0.):vec2(i==1||i==3?-1.:1.,i<3?-1.:1.); vec3 c=textureLod(tS,vUv+q*uPx,0.).rgb; float d=textureLod(tDepth,vUv+q*uPx,0.).r; c=min(c,vec3(24.))*trans(vUv,d); float k=1./(1.+max(c.r,max(c.g,c.b))); s+=c*k; w+=k; } vec3 c=s/w+textureLod(tA,vUv,0.).rgb*.6; float l=max(c.r,max(c.g,c.b)); float kn=clamp(l-.75,0.,.9); kn=kn*kn/3.6; o=vec4(c*max(kn,l-1.2)/max(l,1e-3),1.); }`),this.mDown=n({t:{value:null},uPx:{value:new zt}},`uniform sampler2D t; uniform vec2 uPx; #define S(x,y) textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb
      void main(){ vec3 c=S(0.,0.)*.125+(S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))*.125+(S(-2.,0.)+S(2.,0.)+S(0.,-2.)+S(0.,2.))*.0625+(S(-2.,-2.)+S(2.,-2.)+S(-2.,2.)+S(2.,2.))*.03125; o=vec4(c,1.); }`.replace("#define",`
#define`).replace(`.rgb
`,`.rgb
`)),this.mUp=n({t:{value:null},uPx:{value:new zt},k:{value:1}},`uniform sampler2D t; uniform vec2 uPx; uniform float k;
      vec3 S(float x,float y){ return textureLod(t,vUv+vec2(x,y)*uPx,0.).rgb; }
      void main(){ o=vec4((S(0.,0.)*4.+(S(-1.,0.)+S(1.,0.)+S(0.,-1.)+S(0.,1.))*2.+S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))/16.*k,1.); }`),this.mUp.blending=ha,this.mUp.transparent=!0,this.mFinal=n({...this.u,tS:{value:null},tA:{value:null},tB:{value:null},uHalf:{value:new zt},uExp:{value:1},uSpd:{value:0},uRush:{value:0},uNear:{value:0},uTime:ti.uTime,uFade:{value:0},tW:{value:null},uDrops:{value:0},uGr:{value:1},uMist:{value:new j},uTint:{value:new ge(1,1,1)},uC:{value:new zt(.5,.45)}},So+s+`uniform sampler2D tB,tW; uniform float uDrops,uGr; uniform vec3 uMist; uniform float uExp,uSpd,uRush,uNear,uTime,uFade; uniform vec3 uTint; uniform vec2 uC;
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
        c=aces(c); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.08); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); { float fr=floor(uTime*24.); vec2 gp=gl_FragCoord.xy*uGr; float g1=h21(floor(gp)+fr*17.3)-.5,g2=vnoise(gp*.45+fr*9.1)-.5,lm=dot(c,vec3(.3,.6,.1)); c+=(g1*.052+g2*.050)*(.32+.78*uRush)*(.35+.65*smoothstep(1.,.15,lm))*smoothstep(-.02,.10,lm); } c+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.008; o=vec4(c*(1.-uFade),1.); }`,{BN:8}),this.tier=-1,this.lens=new ja}shadowRT(t){let e=new Rn(t,t,{generateMipmaps:!1});return e.depthTexture=new $s(t,t,Ji),e.depthTexture.compareFunction=Fa,e.depthTexture.minFilter=e.depthTexture.magFilter=An,e}setTier(t){this.tier=t,this.size(this.w,this.h,!0)}size(t,e,n){var f;if(!n&&t===this.w&&e===this.h)return;this.w=t,this.h=e;let s=Qa[this.tier];if(!s||!t)return;let r=Math.min(window.devicePixelRatio||1,3),o=Math.min(r,Math.sqrt(s.px/(t*e))),a=Math.max(2,Math.round(t*o)),c=Math.max(2,Math.round(e*o));this.r.setPixelRatio(1),this.r.setSize(a,c,!1),this.W=a,this.H=c;for(let h of[this.main,this.refl,this.atA,this.atB,this.nearRT,...this.bl||[]])h&&((f=h.depthTexture)==null||f.dispose(),h.dispose());let l={type:bx,depthBuffer:!1,minFilter:An,magFilter:An};this.main=new Rn(a,c,{...l,depthBuffer:!0,samples:s.msaa}),this.main.depthTexture=new $s(a,c,Ji),this.refl=new Rn(Math.round(a*s.refl),Math.round(c*s.refl),{...l,depthBuffer:!0,generateMipmaps:!0,minFilter:pi}),this.lens.size(a,c);let u=a>>1,d=c>>1;this.atA=new Rn(u,d,l),this.atB=new Rn(u,d,l),this.hw=u,this.hh=d,this.bl=[];for(let h=0;h<s.bloom;h++)this.bl.push(new Rn(Math.max(1,u>>h),Math.max(1,d>>h),l));this.nearRT=this.shadowRT(s.shadow),ti.uShNear.value=this.nearRT.depthTexture,ti.uShFar.value=this.farRT.depthTexture,ti.uRefl.value=this.refl.texture,Object.assign(this.mAtmo.defines,{STEPS:s.steps,AOS:s.ao}),this.mAtmo.needsUpdate=!0,this.mFinal.defines.BN=s.blur?12:8,this.mFinal.needsUpdate=!0}pass(t,e,n){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}shadow(t,e,n,s,r,o,a){let c=this.shCam,l=ti.uSunDir.value,u=330;c.left=c.bottom=-r,c.right=c.top=r,c.near=1,c.far=760,c.up.set(0,1,0),c.position.set(0,0,0).add(l),c.lookAt(0,0,0),c.updateMatrixWorld();let d=new j(e,n,s).applyQuaternion(c.quaternion.clone().invert()),f=2*r/t.width;d.x=Math.round(d.x/f)*f,d.y=Math.round(d.y/f)*f,d.applyQuaternion(c.quaternion),c.position.copy(d).addScaledVector(l,u),c.updateMatrixWorld(),c.updateProjectionMatrix(),o.multiplyMatrices(this.bias,c.projectionMatrix).multiply(c.matrixWorldInverse);let h=[],p=[];this.scene.traverse(y=>{!y.isMesh||!y.visible||(y.userData.noShadow||!a(y)?(y.visible=!1,h.push(y)):(p.push([y,y.material]),y.material=y.userData.depthMat||this.depthMat))}),this.r.setRenderTarget(t),this.r.clear(),this.r.render(this.scene,c);for(let y of h)y.visible=!0;for(let[y,v]of p)y.material=v}reflect(t){let e=this.refCam,n=0;t.updateMatrixWorld();let s=new j().setFromMatrixPosition(t.matrixWorld),r=new j(0,0,-1).transformDirection(t.matrixWorld),o=new j(0,1,0).transformDirection(t.matrixWorld);s.y=2*n-s.y,r.y*=-1,o.y*=-1,e.position.copy(s),e.up.copy(o),e.lookAt(s.clone().add(r)),e.projectionMatrix.copy(t.projectionMatrix),e.updateMatrixWorld(),ti.uReflM.value.multiplyMatrices(this.bias,e.projectionMatrix).multiply(e.matrixWorldInverse);let a=new ki(new j(0,1,0),.02).applyMatrix4(e.matrixWorldInverse),c=new Je(a.normal.x,a.normal.y,a.normal.z,a.constant),l=e.projectionMatrix.elements,u=new Je((Math.sign(c.x)+l[8])/l[0],(Math.sign(c.y)+l[9])/l[5],-1,(1+l[10])/l[14]);c.multiplyScalar(2/c.dot(u)),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let d=[];this.scene.traverse(f=>{f.visible&&f.userData.noRefl&&(f.visible=!1,d.push(f))}),this.r.setRenderTarget(this.refl),this.r.clear(),this.r.render(this.scene,e);for(let f of d)f.visible=!0}render(t,e,n){let s=this.r,r=Qa[this.tier];s.autoClear=!1,this.dirtyFar&&(this.shadow(this.farRT,432,10,250,610,ti.uShFarM.value,l=>l.userData.static),this.dirtyFar=!1),this.shadow(this.nearRT,e.x,e.y,e.z,44,ti.uShNearM.value,()=>!0),this.reflect(t),s.setRenderTarget(this.main),s.clear(),s.render(this.scene,t);let o=this.u;o.uCam.value.setFromMatrixPosition(t.matrixWorld),o.uIP.value.copy(t.projectionMatrixInverse),o.uCW.value.copy(t.matrixWorld),o.uNF.value.set(t.near,t.far),o.tDepth.value=this.main.depthTexture,this.mAtmo.uniforms.uRes.value.set(this.hw,this.hh),this.pass(this.mAtmo,this.atA),this.mBlur.uniforms.t.value=this.atA.texture,this.mBlur.uniforms.uPx.value.set(1/this.hw,1/this.hh),this.pass(this.mBlur,this.atB);let a=this.mPre.uniforms;a.tS.value=this.main.texture,a.tA.value=this.atB.texture,a.uHalf.value.set(1/this.hw,1/this.hh),a.uPx.value.set(1/this.W,1/this.H),this.pass(this.mPre,this.bl[0]);for(let l=1;l<r.bloom;l++)this.mDown.uniforms.t.value=this.bl[l-1].texture,this.mDown.uniforms.uPx.value.set(1/this.bl[l-1].width,1/this.bl[l-1].height),this.pass(this.mDown,this.bl[l]);for(let l=r.bloom-1;l>0;l--)this.mUp.uniforms.t.value=this.bl[l].texture,this.mUp.uniforms.k.value=.72,this.mUp.uniforms.uPx.value.set(1/this.bl[l].width,1/this.bl[l].height),this.pass(this.mUp,this.bl[l-1]);let c=this.mFinal.uniforms;c.tS.value=this.main.texture,c.tA.value=this.atB.texture,c.tB.value=this.bl[0].texture,c.uHalf.value.set(1/this.hw,1/this.hh),c.uSpd.value=n.speed,c.uRush.value=n.rush||0,c.uNear.value=n.near||0,c.uFade.value=n.fade,c.uGr.value=Math.min(1,720/this.H),c.uDrops.value=this.lens.d.length?1:0,c.uMist.value.set(this.lens.mist,this.lens.seed,this.lens.m.uniforms.uAsp.value),this.lens.d.length&&(this.lens.render(s),c.tW.value=this.lens.rt.texture),this.pass(this.mFinal,null)}};var ec=class{constructor(){this.on=!0}start(){var m,A,M;if(this.c){(A=(m=this.c).resume)==null||A.call(m);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.sampleRate,s=this.out=e.createGain(),r=e.createDynamicsCompressor();s.gain.value=0,s.connect(r),r.connect(e.destination);let o=16,a=Math.round(n/50),c=e.createBuffer(1,a*o,n),l=c.getChannelData(0);for(let _=0;_<o;_++){let S=.85+Math.random()*.3;for(let b=0;b<a;b++){let I=b/n,O=Math.exp(-I*210)*Math.sin(2*Math.PI*118*I*(1+.5*Math.exp(-I*90)))*1.1+Math.exp(-I*420)*(Math.random()*2-1)*.55+Math.exp(-((I-.01)**2)*9e4)*-.35+.1*Math.sin(2*Math.PI*25*I);l[_*a+b]+=O*S*.8}}let u=this.eng=e.createBufferSource();u.buffer=c,u.loop=!0;let d=e.createWaveShaper(),f=new Float32Array(257);for(let _=0;_<257;_++)f[_]=Math.tanh((_/128-1)*2.6);d.curve=f,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.Q.value=1.2;let h=e.createBiquadFilter();h.type="peaking",h.frequency.value=240,h.gain.value=7,h.Q.value=1,this.eg=e.createGain(),u.connect(d),d.connect(h),h.connect(this.lp),this.lp.connect(this.eg),this.eg.connect(s),u.start();let p=e.createBuffer(1,n*2,n),y=p.getChannelData(0);for(let _=0;_<y.length;_++)y[_]=Math.random()*2-1;this.nb=p;let v=(_,S,b)=>{let I=e.createBufferSource();I.buffer=p,I.loop=!0;let O=e.createBiquadFilter();O.type=_,O.frequency.value=S,O.Q.value=b;let g=e.createGain();return g.gain.value=0,I.connect(O),O.connect(g),g.connect(s),I.start(),{fl:O,g}};this.sq=v("bandpass",1150,7),this.sq2=v("bandpass",760,2.2),this.wind=v("lowpass",500,.4),this.road=v("highpass",3200,.3),(M=e.resume)==null||M.call(e)}set(t,e){this.c&&t.setTargetAtTime(e,this.c.currentTime,.035)}update(t,e,n){if(!this.c)return;this.set(this.out.gain,this.on&&e?.85:0);let s=this.v4?1:0,r=s?t.rpm*.66:t.rpm;this.eng.playbackRate.setTargetAtTime((s?t.rpm/6e3*1.75:r/6e3)*(t.shiftT?.93:1),this.c.currentTime,.02),this.set(this.lp.frequency,420+2600*t.throttle*(r/9e3)+r*.09+s*900),this.set(this.eg.gain,.2+.26*t.throttle+.05*r/9e3);let o=Math.max(t.slide,(t.skid||0)*.85)*Math.min(1,t.speed/14);this.set(this.sq.g.gain,o*.16*(1-n*.45)),this.set(this.sq.fl.frequency,900+420*Math.abs(t.beta)+t.speed*9),this.set(this.sq2.g.gain,o*.26);let a=Math.min(1,t.speed/45);this.set(this.wind.g.gain,a*a*.34),this.set(this.wind.fl.frequency,260+1100*a),this.set(this.road.g.gain,n*Math.min(1,t.speed/18)*.045*(t.grounded?1:.1))}hit(t,e=220){if(!this.c||!this.on)return;let n=this.c,s=n.createBufferSource(),r=n.createGain(),o=n.createBiquadFilter();s.buffer=this.nb,o.type="lowpass",o.frequency.value=e,r.gain.setValueAtTime(Math.min(1.4,t),n.currentTime),r.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),s.connect(o),o.connect(r),r.connect(this.out),s.start(0,Math.random()),s.stop(n.currentTime+.4)}chime(t=0){if(!this.c||!this.on)return;let e=this.c;[0,4,7].forEach((n,s)=>{let r=e.createOscillator(),o=e.createGain();r.type="triangle",r.frequency.value=440*2**((n+t)/12),o.gain.setValueAtTime(0,e.currentTime+s*.07),o.gain.linearRampToValueAtTime(.09,e.currentTime+s*.07+.01),o.gain.exponentialRampToValueAtTime(.001,e.currentTime+s*.07+.5),r.connect(o),o.connect(this.out),r.start(e.currentTime+s*.07),r.stop(e.currentTime+s*.07+.55)})}};var nc=class{constructor(t,e){this.on=t;let n=window.OsloApp;if(this.app=n&&n.vibrate?n:null,this.vib="vibrate"in navigator,!this.app&&!this.vib&&e&&/iP(hone|od)|Mac/.test(navigator.platform||navigator.userAgent)){let s=this.lab=document.createElement("label"),r=document.createElement("input");r.type="checkbox",r.setAttribute("switch",""),r.tabIndex=-1,s.style.cssText="position:absolute;left:-99px;top:0;opacity:0;pointer-events:none",s.setAttribute("aria-hidden","true"),s.append(r),document.body.append(s)}this.ok=!!this.app||e&&this.vib||!!this.lab,this.busy=0,this.t=0,this.next=0,this.n=0}raw(t,e){if(!(!this.on||!this.ok)){this.n++;try{this.app?this.app.vibrate(Math.round(t),Math.max(1,Math.min(255,Math.round(e*255)))):this.lab?this.lab.click():navigator.vibrate(Math.max(5,Math.round(t*(.3+.7*e))))}catch{}}}hit(t,e){this.t<this.busy&&e<this.pow||(this.pow=e,this.busy=this.t+t/1e3+.03,this.raw(t,e))}update(t,e){this.t+=t,!(this.t<this.busy||this.t<this.next||e<.06)&&(this.next=this.t+(this.lab?.13:.075),this.raw(48,Math.min(1,e)))}};var Re=i=>document.getElementById(i),yn=ti,rn=(i,t,e)=>Math.min(e,Math.max(t,i)),Di={get(i,t){try{return JSON.parse(localStorage.getItem("oslodrift."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("oslodrift."+i,JSON.stringify(t))}catch{}}},Sx=()=>new Promise(i=>setTimeout(i,0)),Os=async(i,t)=>{Re("bar").style.transform=`scaleX(${i})`,Re("loadtxt").textContent=t,await Sx()},ic={dusk:{label:"Zmierzch",sun:[-.62,.235,.75],col:[12,6,2.5],zen:[.11,.24,.52],hor:[.52,.46,.53],glow:[1.9,.74,.22],gnd:[.05,.052,.064],rim:[2.3,1.3,.72],lamp:.8,lit:.42,fog:[.0048,15,32e-5,1],exp:1.08,cloud:[.4,.85,1,0],stars:0,wet:.32,head:11},night:{label:"Noc",sun:[-.5,.62,.6],col:[.34,.48,.8],zen:[.006,.012,.03],hor:[.045,.05,.075],glow:[.05,.06,.085],gnd:[.012,.012,.016],rim:[.55,.78,1.3],lamp:1.25,lit:.5,fog:[.0075,12,3e-4,1],exp:1.5,cloud:[.46,.7,2,0],stars:1.6,wet:.4,head:16},dawn:{label:"Mg\u0142a",sun:[.74,.2,.62],col:[9,6,3.9],zen:[.24,.33,.44],hor:[.62,.56,.53],glow:[1.5,.85,.42],gnd:[.08,.076,.072],rim:[1,.85,.7],lamp:.55,lit:.25,fog:[.0125,15,7e-4,1.25],exp:1.2,cloud:[.36,.7,.8,0],stars:0,wet:.3,head:8}},Io=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,Ph=Re("stage"),ns=0,Po=i=>{let t=i.clientX,e=i.clientY,n=innerWidth,s=innerHeight;return ns===90?[e,n-t]:ns===180?[n-t,s-e]:ns===270?[s-e,t]:[t,e]},$f=90,jf=!1,Ex=()=>{var i;return((typeof window.orientation=="number"?window.orientation:((i=screen.orientation)==null?void 0:i.angle)||0)+360)%360};function Qf(){let i=innerWidth,t=innerHeight;if(!i||!t)return null;let e=t>i,n=Ex();Io&&!e&&n%180&&(!jf||document.body.className!=="play")&&($f=n,jf=!0),ns=Io?n%180!==0==!e?($f-n+360)%360:e?90:0:0;let s=ns%180!==0,r=s?t:i,o=s?i:t,a=document.documentElement.classList;Ph.style.cssText=ns?`width:${r}px;height:${o}px;transform:translate(${ns===270?0:i}px,${ns===90?0:t}px) rotate(${ns}deg)`:"";for(let c of[90,180,270])a.toggle("rot"+c,ns===c);return a.toggle("port",r<o),a.toggle("low",o<440),a.toggle("touch",Io),[r,o]}Qf();async function Tx(){var ne,le,fe,se,Te;await Os(.05,"Uruchamiam silnik");try{await Promise.race([document.fonts.load('800 40px "Familjen Grotesk"'),new Promise(K=>setTimeout(K,1500))])}catch{}let i=Re("gl"),t;try{t=new wa({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{return Lo("Ta gra potrzebuje WebGL 2. Otw\xF3rz j\u0105 w aktualnej przegl\u0105darce Chrome, Safari lub Firefox.")}let e=t.getContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return Lo("Ta karta graficzna nie obs\u0142uguje renderowania HDR, kt\xF3rego gra wymaga.");e.getExtension("OES_texture_float_linear"),t.outputColorSpace=xi,t.toneMapping=Ki,t.info.autoReset=!1,i.addEventListener("webglcontextlost",K=>{K.preventDefault(),Lo("Przegl\u0105darka zwolni\u0142a pami\u0119\u0107 grafiki. Od\u015Bwie\u017C stron\u0119, \u017Ceby jecha\u0107 dalej.")});let n=matchMedia("(pointer:coarse)").matches,s=new ji,r=new Vn(60,1,.25,5200),o=new tc(t,s);await Os(.15,"Licz\u0119 tekstury: asfalt, ceg\u0142a, bruk");let a=cf(t,n?512:1024);await Os(.35,"Stawiam kwarta\u0142y i Operahuset");let c=mf(),l=c.world;yn.uCity.value=c.map,yn.uCityR.value.copy(c.mapRect);{let{o:K,u:ft}=c.opera;yn.uOpera.value.set(K[0],K[1],ft[0],ft[1])}await Os(.55,"Gasz\u0119 i zapalam latarnie");let u=vf(a),d=yh(a),f=(K,ft,At={})=>{let Pt=new $e(K,ft);return Object.assign(Pt.userData,At),s.add(Pt),Pt.matrixAutoUpdate=!1,Pt},h=[];for(let K of c.chunks.values())f(K.geo(),u,{static:1}),K.detail&&h.push(f(K.detail.geo(),u,{noRefl:1}));f(c.posts.geo(),u,{}),f(c.surf.geo(),d,{noRefl:1,noShadow:1});{let K=yh(a);K.polygonOffsetFactor=-1,K.polygonOffsetUnits=-2,f(c.marks.geo(),K,{noRefl:1,noShadow:1}).renderOrder=1}f(c.signs.geo(),Sf(hf()),{noShadow:1});{let K=new ps(new Ds(.26,10,6).scale(1,.32,1),Ef(),c.bulbs.length),ft=new Cn;c.bulbs.forEach((At,Pt)=>{ft.position.set(At[0],At[1],At[2]),ft.updateMatrix(),K.setMatrixAt(Pt,ft.matrix)}),K.computeBoundingSphere(),K.userData.noShadow=1,s.add(K)}E(),N(),P();{let K=f(new Ds(1,32,20),bf(),{noShadow:1});K.frustumCulled=!1,K.renderOrder=-1}await Os(.68,"Skr\u0119cam Svartpilena 401");let p=Eo(),y=Eo();y.side=Gn,y.uniforms.uKick.value=.35,p.uniforms.uKick.value=.18;let v=Eo({RIDER:1});v.side=Gn;let m=(K,ft)=>{let At=Eo({RIDER:1,SKIN:1});At.uniforms.uFit.value=ft;let Pt=Xf(y,v,{mat:At,uB:At.uniforms.uB,depth:Ga({SKIN:1},At.uniforms.uB)},K);return Pt.root.visible=!1,s.add(Pt.root),Pt},A=[{name:"Husqvarna Svartpilen 401",top:182,spec:Ha,v4:0,bike:m("svart",0)}];await Os(.78,"Skr\u0119cam Panigale V4"),A.push({name:"Ducati Panigale V4",top:280,spec:af,v4:1,bike:m("pani",1)});let M=0,_=A[0].bike,S=Jf(c,p,s,16),b=new Oa(l),I=new Ba,O=new ec,g=k();O.on=Di.get("sound",!0);function x(K){M=(K+A.length)%A.length;let ft=A[M];A.forEach(At=>At.bike.root.visible=At===ft),_=ft.bike,b.S=ft.spec,b.gear=0,O.v4=ft.v4,Di.set("ride",M),Re("who").textContent=ft.name,Re("vmax").textContent=ft.top+" km/h"}x(Di.get("ride",0)|0),Re("prev").onclick=()=>x(M-1),Re("next").onclick=()=>x(M+1);{let K=null,ft=Re("menu");ft.addEventListener("pointerdown",At=>{K=Nt||At.target.closest("button")?null:Po(At)[0]}),ft.addEventListener("pointerup",At=>{if(K===null)return;let Pt=Po(At)[0]-K;K=null,Math.abs(Pt)>40&&x(M+(Pt<0?1:-1))})}function E(){let K=new Ke({position:3,normal:3,uv:2,aR:1}),ft=5,At=()=>(ft=ft*16807%2147483647)/2147483647;for(let ce=0;ce<74;ce++){let ve=At()*6.283,Ce=At()*2-1,Ht=Math.cbrt(At())*.95,Vt=Math.sqrt(1-Ce*Ce),Yt=new j(Math.cos(ve)*Vt,Ce,Math.sin(ve)*Vt),Be=new j(Yt.x*Ht*1.75,4.7+Yt.y*Ht*2.15,Yt.z*Ht*1.75),be=.75+At()*.45,Ye=new j(At()-.5,At()-.5,At()-.5).normalize(),In=new j().crossVectors(Ye,new j(At()-.5,At()+.2,At()-.5)).normalize(),ui=Yt.clone().multiplyScalar(.85).add(new j(0,.3,0)).normalize(),si=(Ai,cr)=>{let Jr=Be.clone().addScaledVector(Ye,Ai*be).addScaledVector(In,cr*be);return{position:[Jr.x,Jr.y,Jr.z],normal:[ui.x,ui.y,ui.z],uv:[Ai*.5+.5,cr*.5+.5],aR:.35+.65*Ht}},un=K.v(si(-1,-1));K.v(si(1,-1)),K.v(si(1,1)),K.v(si(-1,1)),K.quad(un,un+1,un+2,un+3)}let Pt=bo(),Lt={col:[.1,.085,.07],par:[0,.95,0,0]};wn(Pt,0,0,0,3.4,.17,.1,7,Lt);for(let ce=0;ce<5;ce++){let ve=ce*1.26,Ce=Pt.n;wn(Pt,0,0,0,2.2,.06,.03,5,Lt);for(let Ht=Ce;Ht<Pt.n;Ht++){let Vt=Pt.d.position,Yt=Vt[Ht*3+1];Vt[Ht*3]+=Math.cos(ve)*Yt*.42,Vt[Ht*3+2]+=Math.sin(ve)*Yt*.42,Vt[Ht*3+1]=Yt*.9+2.9}}let te=lf(),qt=_f(te),oe=Mf(te),xe=K.geo(),me=Pt.geo(),Ue=new Map,re=new Cn;c.trees.forEach(ce=>{let ve=(ce[0]/170|0)+","+(ce[1]/170|0);Ue.has(ve)||Ue.set(ve,[]),Ue.get(ve).push(ce)});for(let ce of Ue.values())for(let[ve,Ce]of[[me,u],[xe,qt]]){let Ht=new ps(ve,Ce,ce.length);ce.forEach((Vt,Yt)=>{re.position.set(Vt[0],.1,Vt[1]),re.rotation.y=Vt[0]*7,re.scale.set(Vt[2],Vt[2]*(1+.16*Math.sin(Vt[1])),Vt[2]),re.updateMatrix(),Ht.setMatrixAt(Yt,re.matrix)}),Ht.computeBoundingSphere(),Ce===qt&&(Ht.userData.depthMat=oe),s.add(Ht)}}function N(){let K=new Ke({position:3,aD:1}),ft=c.coast,At=[-1,5,14,34,80,400,3800];for(let Lt=0;Lt<ft.length-1;Lt++)for(let te=0;te<At.length-1;te++){let qt=(xe,me)=>{let[Ue,re]=ft[xe],ce=[re[0]-Ue[0],re[1]-Ue[1]],ve=Math.hypot(...ce),Ce=rn((me-80)/400,0,1),Ht=ce[0]/ve*(1-Ce)+(xe/(ft.length-1)-.5)*1.8*Ce,Vt=ce[1]/ve*(1-Ce)+Ce;return{position:[re[0]+Ht*me,vh,re[1]+Vt*me],aD:Math.max(0,me)}},oe=K.v(qt(Lt,At[te]));K.v(qt(Lt+1,At[te])),K.v(qt(Lt+1,At[te+1])),K.v(qt(Lt,At[te+1])),K.quad(oe,oe+3,oe+2,oe+1)}let Pt=f(K.geo(),yf(),{noRefl:1,noShadow:1});Pt.renderOrder=2}function P(){let K=new Ke({position:3,normal:3,aCol:3}),ft=432,At=245,Pt=96,Lt=22,te=(Ht,Vt)=>Math.sin(Ht*.0021+1.3)*Math.cos(Vt*.0017)+.5*Math.sin(Ht*.0052+Vt*.0041)+.25*Math.sin(Ht*.013-Vt*.011)+.1*Math.sin(Ht*.04+Vt*.037),qt=[],oe=(Ht,Vt)=>{let Yt=Ht/Pt*Math.PI*2,Be=Vt/Lt,be=1+6*Be**1.7,Ye=ft+Math.cos(Yt)*575*be,In=At+Math.sin(Yt)*385*be,ui=Math.sin(Yt),si=rn((ui-.12)/.3,0,1),un=rn((be-1.05)/2.6,0,1),Ai=(18+330*un**1.25)*(.62+.38*te(Ye,In))*rn((be-1)*9,0,1)-1.5*rn(1.2-be,0,1),cr=-30+75*rn(te(Ye*1.7+300,In*1.7)-.25,0,1)*rn(be-2.2,0,1)+120*rn(be-4.6,0,1);return[Ye,Ai*(1-si)+cr*si,In]};for(let Ht=0;Ht<=Lt;Ht++)for(let Vt=0;Vt<=Pt;Vt++){let Yt=oe(Vt,Ht),Be=oe(Vt+.5,Ht),be=oe(Vt,Ht+.5),Ye=new j(be[0]-Yt[0],be[1]-Yt[1],be[2]-Yt[2]).cross(new j(Be[0]-Yt[0],Be[1]-Yt[1],Be[2]-Yt[2])).normalize();Ye.y<0&&Ye.negate(),K.v({position:Yt,normal:[Ye.x,Ye.y,Ye.z],aCol:Yt[1]<60?[.07,.08,.045]:[.03,.052,.034]})}for(let Ht=0;Ht<Lt;Ht++)for(let Vt=0;Vt<Pt;Vt++){let Yt=Ht*(Pt+1)+Vt;K.quad(Yt,Yt+1,Yt+Pt+2,Yt+Pt+1)}let xe=-760,me=-1e3,Ue=215,re=[.55,.56,.57],ce=[];for(let Ht=0;Ht<=14;Ht++){let Vt=Ht/14;ce.push([xe+Vt*170,Ue+118*(1-Vt)**1.9+12,me+Vt*60])}let ve=(Ht,Vt,Yt)=>{let Be=new j(Vt[0]-Ht[0],Vt[1]-Ht[1],Vt[2]-Ht[2]).cross(new j(Yt[0]-Ht[0],Yt[1]-Ht[1],Yt[2]-Ht[2])).normalize(),be=K.n;for(let Ye of[Ht,Vt,Yt])K.v({position:Ye,normal:[Be.x,Be.y,Be.z],aCol:re});K.tri(be,be+1,be+2),K.tri(be,be+2,be+1)};for(let Ht=0;Ht<14;Ht++)for(let[Vt,Yt,Be,be]of[[0,0,-7,7],[0,-9-5*(1-Ht/14),7,7],[0,-9-5*(1-Ht/14),-7,-7]]){let Ye=ce[Ht],In=ce[Ht+1],ui=[Ye[0]-Be*.35,Ye[1]+Vt,Ye[2]+Be],si=[Ye[0]-be*.35,Ye[1]+Yt,Ye[2]+be],un=[In[0]-be*.35,In[1]+Yt,In[2]+be],Ai=[In[0]-Be*.35,In[1]+Vt,In[2]+Be];ve(ui,si,un),ve(ui,un,Ai)}for(let Ht of[-1,1])ve([xe+6,Ue+118,me-6*Ht],[xe+22,Ue-40,me-6*Ht],[xe+6,Ue-40,me-6*Ht]);let Ce=f(K.geo(),wf(),{noShadow:1,noRefl:1});Ce.material.side=Gn,Ce.frustumCulled=!1}function k(){let ft=new Br;ft.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),ft.setIndex([0,1,2,0,2,3]);let At=new Qi(new Float32Array(380*4),4),Pt=new Qi(new Float32Array(380*4),4);ft.setAttribute("iP",At),ft.setAttribute("iQ",Pt),ft.instanceCount=380;let Lt=new $e(ft,Af());Lt.frustumCulled=!1,Lt.renderOrder=5,Object.assign(Lt.userData,{noShadow:1,noRefl:1}),s.add(Lt);let te=Array.from({length:380},()=>({l:0})),qt=0,oe=520,xe=new Ln,me=new Float32Array(oe*12),Ue=new Float32Array(oe*4),re=new Float32Array(oe*4),ce=[];for(let Vt=0;Vt<oe;Vt++)ce.push(Vt*4,Vt*4+1,Vt*4+2,Vt*4,Vt*4+2,Vt*4+3),re.set([-1,1,1,-1],Vt*4);xe.setIndex(ce),xe.setAttribute("position",new Wn(me,3)),xe.setAttribute("aA",new Wn(Ue,1)),xe.setAttribute("aS",new Wn(re,1));let ve=new $e(xe,Tf());ve.frustumCulled=!1,ve.renderOrder=1.5,Object.assign(ve.userData,{noShadow:1,noRefl:1}),s.add(ve);let Ce=0,Ht=null;return{puff(Vt,Yt,Be,be,Ye,In,ui,si,un,Ai,cr=0){let Jr=te[qt++%380];Object.assign(Jr,{x:Vt,y:Yt,z:Be,vx:be,vy:Ye,vz:In,s:ui,gr:si,a:un,fall:cr,l:Ai,L:Ai,rot:Math.random()*6,rv:Math.random()-.5,k:Math.random()})},skid(Vt,Yt,Be,be,Ye){if(Ye<.04){Ht=null;return}let In=.058,ui=Math.cos(be),si=-Math.sin(be),un=[Vt-ui*In,Yt+.018,Be-si*In,Vt+ui*In,Yt+.018,Be+si*In,Ye];if(!Ht){Ht=un;return}if(Math.hypot(un[0]-Ht[0],un[2]-Ht[2])<.22)return;if(Math.hypot(un[0]-Ht[0],un[2]-Ht[2])>4){Ht=un;return}let Ai=Ce++%oe;me.set([Ht[0],Ht[1],Ht[2],Ht[3],Ht[4],Ht[5],un[3],un[4],un[5],un[0],un[1],un[2]],Ai*12),Ue.set([Ht[6],Ht[6],Ye,Ye],Ai*4),Ht=un,xe.attributes.position.needsUpdate=xe.attributes.aA.needsUpdate=!0},update(Vt){te.forEach((Yt,Be)=>{if(Yt.l>0){Yt.l-=Vt,Yt.vy-=Yt.fall*Vt,Yt.x+=Yt.vx*Vt,Yt.y+=Yt.vy*Vt,Yt.fall&&Yt.y<.02&&(Yt.l=Math.min(Yt.l,.04)),Yt.z+=Yt.vz*Vt;let be=Math.exp((Yt.fall?-.5:-1.7)*Vt);Yt.vx*=be,Yt.vy*=be,Yt.vz*=be,Yt.s+=Yt.gr*Vt,Yt.rot+=Yt.rv*Vt;let Ye=Math.max(0,Yt.l/Yt.L);At.setXYZW(Be,Yt.x,Yt.y,Yt.z,Yt.s),Pt.setXYZW(Be,Yt.a*Ye*Ye*Math.min(1,(1-Ye)*9+.15),Yt.rot,Yt.k,0)}else At.setXYZW(Be,0,-50,0,0),Pt.setXYZW(Be,0,0,0,0)}),At.needsUpdate=Pt.needsUpdate=!0}}}let Y=Di.get("time","dusk");ic[Y]||(Y="dusk");function L(K){Y=K;let ft=ic[K],At=(Pt,Lt)=>yn[Pt].value.setRGB(...Lt,xi);yn.uSunDir.value.set(...ft.sun).normalize(),At("uSunCol",ft.col),At("uZen",ft.zen),At("uHor",ft.hor),At("uGlow",ft.glow),At("uGnd",ft.gnd),At("uRim",ft.rim),yn.uLamp.value=ft.lamp,yn.uLit.value=ft.lit,yn.uStars.value=ft.stars,yn.uWet.value=ft.wet,yn.uCloud.value.set(...ft.cloud),yn.uHeadC.value.setRGB(1,.93,.82,xi).multiplyScalar(ft.head),o.u.uFog.value.set(...ft.fog),o.mFinal.uniforms.uExp.value=ft.exp,o.dirtyFar=!0,Di.set("time",K),document.querySelectorAll("#times button").forEach(Pt=>Pt.setAttribute("aria-pressed",Pt.dataset.t===K))}Re("times").innerHTML=Object.entries(ic).map(([K,ft])=>`<button data-t="${K}">${ft.label}</button>`).join(""),Re("times").onclick=K=>{let ft=K.target.dataset.t;ft&&L(ft)},L(Y);let G=Di.get("tier","auto"),R=G==="auto"?n?1:2:rn(G|0,0,3),B=0,q=0,X=0,st=Re("quality"),ht=["Auto",...Qa.map(K=>K.name[0].toUpperCase()+K.name.slice(1))],U=()=>st.textContent="Jako\u015B\u0107: "+ht[G==="auto"?0:G+1].toLowerCase();U(),st.onclick=()=>{G=G==="auto"?0:G>=3?"auto":G+1,G!=="auto"&&(R=G,o.setTier(R)),Di.set("tier",G),U()};let w=()=>{let K=Qf();if(!K)return;let[ft,At]=K;o.size(ft,At),r.aspect=ft/At,I.aspect=ft/At,I.fovBase=ft>At?50:64,r.updateProjectionMatrix()};o.tier=R,w(),addEventListener("resize",w);let z=()=>{w(),setTimeout(w,120),setTimeout(w,450)};addEventListener("orientationchange",z),(le=(ne=screen.orientation)==null?void 0:ne.addEventListener)==null||le.call(ne,"change",z),document.addEventListener("fullscreenchange",()=>setTimeout(w,60));let V={steer:0,gas:0,brake:0,lift:0},Z=new Set,$={steer:0,gas:0,brake:0,lift:0},Q=(K,ft)=>{let At=Math.max(0,Math.abs(ft)-.34-.55*Math.abs(K))/.5;return Math.sign(ft)*Math.min(1,At)},mt=new Map,H=Re("stick"),W=Re("knob"),T=Re("pad"),et=44,nt=null,yt=0,bt=0,Bt=K=>{let[ft,At]=Po(K),Pt=H.offsetWidth/2,Lt=H.offsetLeft+Pt,te=H.offsetTop+Pt;nt=K.pointerId,yt=ft,bt=At;let qt=Math.hypot(ft-Lt,At-te)>Pt*1.05,oe=Ph.offsetHeight,xe=qt?Math.max(Pt+6,ft)-Lt:0,me=qt?rn(At,Pt+6,oe-Pt-6)-te:0;H.style.transform=`translate(${xe}px,${me}px)`,H.classList.add("on"),$.steer=0},Ut=K=>{let[ft,At]=Po(K),Pt=ft-yt,Lt=At-bt,te=Math.hypot(Pt,Lt);te>et&&(Pt*=et/te,Lt*=et/te),W.style.transform=`translate(${Pt}px,${Lt}px) rotateY(${Pt*.35}deg) rotateX(${-Lt*.35}deg)`;let qt=rn(te>et?(ft-yt)/et:Pt/et,-1,1),oe=Math.max(0,(Math.abs(qt)-.07)/.93);$.steer=Math.sign(qt)*oe**1.5,$.lift=Q(Pt/et,Lt/et)},F=()=>{nt=null,$.steer=$.lift=0,W.style.transform=H.style.transform="",H.classList.remove("on")},C=K=>{let ft=null,At=1e9;for(let Pt of["gas","brake"]){let Lt=Re("b-"+Pt).getBoundingClientRect(),te=Math.hypot(K.clientX-Lt.left-Lt.width/2,K.clientY-Lt.top-Lt.height/2)-Lt.width/2;te<At&&(At=te,ft=Pt)}return At<60?ft:null},ct=()=>{let K=new Set(mt.values());for(let ft of["gas","brake"])K.has(ft)&&!$[ft]&&Ct.hit(10,.3),$[ft]=K.has(ft)?1:0,Re("b-"+ft).classList.toggle("on",K.has(ft))};T.addEventListener("pointerdown",K=>{if(pt){K.preventDefault();try{T.setPointerCapture(K.pointerId)}catch{}Po(K)[0]<Ph.offsetWidth*.48?nt===null&&Bt(K):(mt.set(K.pointerId,C(K)),ct())}}),T.addEventListener("pointermove",K=>{K.pointerId===nt?Ut(K):mt.has(K.pointerId)&&(mt.set(K.pointerId,C(K)),ct())});let wt=K=>{K.pointerId===nt&&F(),mt.delete(K.pointerId)&&ct()};T.addEventListener("pointerup",wt),T.addEventListener("pointercancel",wt),addEventListener("contextmenu",K=>K.preventDefault());for(let K of["touchstart","touchmove"])T.addEventListener(K,ft=>ft.preventDefault(),{passive:!1});addEventListener("gesturestart",K=>K.preventDefault());let J=()=>{Z.clear(),mt.clear(),ct(),F()};addEventListener("keydown",K=>{let ft=K.key.toLowerCase();[" ","arrowup","arrowdown","arrowleft","arrowright"].includes(ft)&&pt&&K.preventDefault(),K.repeat||((ft==="escape"||ft==="p")&&(pt?ae():Nt&&_e()),ft==="r"&&pt&&Tt()),Z.add(ft)}),addEventListener("keyup",K=>Z.delete(K.key.toLowerCase())),addEventListener("blur",J);let rt=()=>{var qt,oe,xe,me;let K=(...Ue)=>Ue.some(re=>Z.has(re))?1:0,ft=0,At=K("arrowright","d")-K("arrowleft","a")+$.steer,Pt=Math.max(K("arrowup","w"),$.gas),Lt=Math.max(K("arrowdown","s"," "),$.brake),te=navigator.getGamepads?[...navigator.getGamepads()].find(Ue=>Ue&&Ue.connected):null;if(te){let Ue=te.axes[0]||0;Math.abs(Ue)>.12&&(At+=Ue),ft=Q(Ue,te.axes[1]||0),Pt=Math.max(Pt,((qt=te.buttons[7])==null?void 0:qt.value)||0,((oe=te.buttons[0])==null?void 0:oe.value)||0),Lt=Math.max(Lt,((xe=te.buttons[6])==null?void 0:xe.value)||0,((me=te.buttons[1])==null?void 0:me.value)||0)}V.steer=rn(At,-1,1),V.gas=Pt,V.brake=Lt,V.lift=rn(K("shift","q")+$.lift+ft,-1,1)},St=document.documentElement,xt=!window.OsloApp&&!!(St.requestFullscreen||St.webkitRequestFullscreen)&&document.fullscreenEnabled!==!1,Et=Di.get("fs",Io),Rt=()=>Re("fs").textContent="Pe\u0142ny ekran: "+(Et?"tak":"nie");Re("fs").hidden=!xt,Rt();let _t=async()=>{var K,ft;if(!(!xt||!Et)){try{document.fullscreenElement||document.webkitFullscreenElement||await(St.requestFullscreen?St.requestFullscreen({navigationUI:"hide"}):St.webkitRequestFullscreen()),await((ft=(K=screen.orientation)==null?void 0:K.lock)==null?void 0:ft.call(K,"landscape"))}catch{}setTimeout(w,80)}};Re("fs").onclick=async()=>{if(Et=!Et,Di.set("fs",Et),Rt(),Et)_t();else try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}};let it=0,pt=!1,Nt=!1,It=0,$t=0,Dt=0,Qt=0,tt=null,Ot="",Mt=0,ut=()=>{let K=c.node(4,Ze),ft=c.node(5,Ze),At=Math.atan2(ft[0]-K[0],ft[1]-K[1]),Pt=Math.hypot(ft[0]-K[0],ft[1]-K[1]),Lt=-(ft[1]-K[1])/Pt,te=(ft[0]-K[0])/Pt;b.reset(K[0]+(ft[0]-K[0])*.3+Lt*3.4,K[1]+(ft[1]-K[1])*.3+te*3.4,At),I.reset()};ut();let Tt=()=>{if(!tt)return ut();let K=1e9,ft=null;for(let At of c.edges)for(let Pt=.25;Pt<.8;Pt+=.25){let Lt=At.A[0]+(At.B[0]-At.A[0])*Pt,te=At.A[1]+(At.B[1]-At.A[1])*Pt,qt=Math.hypot(Lt-tt[0],te-tt[1]);qt<K&&(K=qt,ft=[Lt,te,Math.atan2(At.t[0],At.t[1])])}Math.cos(ft[2]-tt[2])<0&&(ft[2]+=Math.PI),b.reset(...ft),I.reset()};Re("snd").textContent="D\u017Awi\u0119k: "+(O.on?"tak":"nie"),Re("snd").onclick=()=>{O.on=!O.on,Di.set("sound",O.on),Re("snd").textContent="D\u017Awi\u0119k: "+(O.on?"tak":"nie")};let Ct=new nc(Di.get("hap",!0),Io),Wt=Re("hap");Wt.hidden=!Ct.ok;let he=()=>Wt.textContent="Wibracje: "+(Ct.on?"tak":"nie");he(),Wt.onclick=()=>{Ct.on=!Ct.on,Di.set("hap",Ct.on),he(),Ct.hit(40,.7)};function _e(){_t(),Nt=pt=!0,document.body.className="play",O.start(),Qt=0,Re("go").textContent="Jed\u017A dalej"}function ae(){pt=!1,document.body.className="menu started",J()}Re("road").onclick=()=>{Tt(),_e()},Re("swap").onclick=()=>{Nt=pt=!1,document.body.className="menu",Re("go").textContent="Jed\u017A",ut(),tt=null},Re("go").onclick=_e,Re("pause").onclick=ae,document.addEventListener("visibilitychange",()=>{document.hidden&&pt&&ae()});let De=Re("map"),ie=De.getContext("2d"),Xe=2,Zn=document.createElement("canvas"),on=c.minX-20,ln=-150;Zn.width=(c.maxX-on+20)*Xe,Zn.height=860*Xe;{let K=Zn.getContext("2d");K.scale(Xe,Xe),K.translate(-on,-ln),K.fillStyle="#4b5661",K.fillRect(on,ln,2e3,1e3),K.fillStyle="#16384a",K.beginPath(),c.coast.forEach((qt,oe)=>K[oe?"lineTo":"moveTo"](qt[1][0],qt[1][1])),K.lineTo(3e3,2e3),K.lineTo(-1e3,2e3),K.fill();let ft=(qt,oe)=>{K.fillStyle=oe,K.beginPath(),qt.forEach((xe,me)=>K[me?"lineTo":"moveTo"](xe[0],xe[1])),K.closePath(),K.fill()};for(let qt of c.cells)ft(c.slabs[c.cells.indexOf(qt)].pts,qt.k==="park"||qt.k==="palace"?"#2f5a3b":"#1d242b");for(let qt of c.polys)qt.solid&&ft(qt.pts,"#2b343d");let{o:At,u:Pt,v:Lt}=c.opera,te=(qt,oe)=>[At[0]+Pt[0]*qt+Lt[0]*oe,At[1]+Pt[1]*qt+Lt[1]*oe];ft([te(-46,0),te(46,0),te(46,100),te(-46,100)],"#e9e6df")}let gn=()=>{let K=De.width,ft=K/260;ie.setTransform(1,0,0,1,0,0),ie.fillStyle="#1d242b",ie.fillRect(0,0,K,K),ie.translate(K/2,K*.6),ie.rotate(I.yaw+Math.PI),ie.scale(ft/Xe,ft/Xe),ie.drawImage(Zn,-(b.x-on)*Xe,-(b.z-ln)*Xe),ie.setTransform(1,0,0,1,0,0),ie.fillStyle="#fff";for(let At of S.cars){let Pt=At.x-b.x,Lt=At.z-b.z,te=I.yaw+Math.PI,qt=K/2+(Pt*Math.cos(te)-Lt*Math.sin(te))*ft,oe=K*.6+(Pt*Math.sin(te)+Lt*Math.cos(te))*ft;ie.globalAlpha=.7,ie.fillRect(qt-2,oe-2,4,4)}ie.globalAlpha=1,ie.translate(K/2,K*.6),ie.rotate(-ir(b.yaw-I.yaw)),ie.fillStyle="#e4ff1a",ie.beginPath(),ie.moveTo(0,-13),ie.lineTo(9,10),ie.lineTo(0,5),ie.lineTo(-9,10),ie.fill()},Oe=new j,sn=new j,hn=new j,Ve=0,xn=0,_n=0,Bn=0,ue=0,tn=0,D=!0;function at(K){if(pt){if(rt(),$t>0&&(V.steer=V.gas=V.brake=V.lift=0),b.step(K,V),l.collide(b.x,b.z,.3,b.y)===null&&b.grounded&&!b.hop&&b.y>-.1&&(!tt||Math.hypot(tt[0]-b.x,tt[1]-b.z)>6)&&(tt=[b.x,b.z,b.yaw]),b.impact>2&&(I.shake=Math.min(1,b.impact/12),O.hit(b.impact/9,260+b.impact*40),Ct.hit(Math.min(160,30+b.impact*9),rn(b.impact/11,.3,1))),b.landed>2.5){let re=b.sit>.4?.5:1;if(I.shake=Math.min(.9,b.landed/12*re),O.hit(b.landed/12*(.4+.6*re),130),Ct.hit(45,rn(b.landed/9,.3,1)),re<1)for(let ce=0;ce<16;ce++){let ve=Math.random()*6.28,Ce=.8+Math.random()*1.6;g.puff(b.x+Math.cos(ve)*.3,b.y+.1,b.z+Math.sin(ve)*.3,b.vx*.45+Math.cos(ve)*Ce,.3+Math.random()*.7,b.vz*.45+Math.sin(ve)*Ce,.2,1.3,.26,1.1)}}if(b.y<-.95&&$t<=0&&!c.land(b.x,b.z)){$t=1.25,O.hit(1.2,900),Ct.hit(260,1),o.lens.splash(1),o.lens.splash(1);for(let re=0;re<46;re++){let ce=Math.random()*6.28,ve=1+Math.random()*4;g.puff(b.x,vh+.1,b.z,Math.cos(ce)*ve+b.vx*.2,3+Math.random()*6,Math.sin(ce)*ve+b.vz*.2,.3,1.3,.6,1.2)}}b.thump>1&&(Ct.hit(28,rn(b.thump/6,.3,.9)),O.hit(b.thump/10,220),I.shake=Math.max(I.shake,rn(b.thump/10,0,.5))),it=V.gas>.5&&b.speed<.7?it+K:0,it>2.2&&$t<=0&&(it=0,It=1,Tt()),$t>0?($t-=K,b.vx*=Math.exp(-3*K),b.vz*=Math.exp(-3*K),b.y=Math.max(-3.2,b.y),It=rn(1.4-$t*1.6,0,1),$t<=0&&Tt()):It=Math.max(0,It-K*2.2),b.cue!==Mt&&(Mt=b.cue,Ct.hit(35,.8),I.shake=Math.max(I.shake,.28))}S.update(K,b),_.update(b,K,Dt),(pt||!Nt)&&I.update(K,b,l),_.root.updateMatrixWorld(!0),_.contact.getWorldPosition(Oe);let ft=yn.uWet.value,At=b.speed,Pt=b.grounded&&b.y<.08&&pt,Lt=Math.sin(b.yaw),te=Math.cos(b.yaw),qt=Pt?xh(Oe.x,Oe.z):0,oe=Pt?xh(Oe.x+Lt*1.36,Oe.z+te*1.36):0,xe=b.grounded?Math.max(b.slide,b.skid*rn(At/7,0,1)):0;for(g.skid(Oe.x,l.height(Oe.x,Oe.z,b.y),Oe.z,b.yaw,xe>.15?xe*.75:0),xn+=K*(xe*(46+34*b.brk)+(ft*.25+qt)*rn((b.speed-7)/20,0,1)*24)*(b.grounded&&pt?1:0);xn>1;){xn--;let re=()=>Math.random()-.5,ce=xe>.15;g.puff(Oe.x+re()*.2,Oe.y+.08,Oe.z+re()*.2,b.vx*(ce?.3:.5)+re()*1.4,.5+Math.random()*(ce?1.1:1.6),b.vz*(ce?.3:.5)+re()*1.4,ce?.16:.1,ce?1.15:.8,ce?.3*xe+.06:.1,ce?1.25:.6)}let me=rn((At-2.5)/14,0,1),Ue=(re,ce,ve,Ce)=>{for(_n+=K*ve*me*190;_n>1;){_n--;let Ht=Math.random()<.5?-1:1,Vt=Math.random,Yt=(.6+Vt()*1.9)*(.5+me),Be=Ce*(1.2+Vt()*2.4)*me,be=Vt()<.3;g.puff(re+te*Ht*.06,.05,ce-Lt*Ht*.06,b.vx*.35+te*Ht*Yt-Lt*Be,(1+Vt()*2.6)*(.45+me),b.vz*.35-Lt*Ht*Yt-te*Be,be?.13:.014+Vt()*.026,be?1.5:.03,be?.34:.8,be?.5:.5+Vt()*.35,be?4:9.8)}};if(oe>.1&&Ue(Oe.x+Lt*1.36,Oe.z+te*1.36,oe,0),qt>.1&&Ue(Oe.x,Oe.z,qt,1),pt){if(Bn=Math.max(0,Bn-K),qt>.25&&me>.08&&Bn<=0){hn.copy(Oe).project(r);let ve=ue<.25;o.lens.splash(qt*me*(ve?1:.55),rn(hn.x*.5+.5,.1,.9)),Bn=ve?.06:.1+.16*(1-me),ve&&(O.hit(.25+.5*me,1900),Ct.hit(55,.45+.5*me))}ue=qt,b.shiftT&&!tn&&Ct.hit(22,.42),tn=b.shiftT;let re=b.foot>.8&&At<2;re&&!D&&At>.2&&Ct.hit(16,.35),D=re;let ce=Math.abs(b.suspV);ce>.55&&b.grounded&&b.landed<1&&Ct.hit(24,rn(ce*.5,.25,.8)),Ct.update(K,Math.max(xe>.12?.16+.42*xe*rn(At/12,.4,1):0,b.donut*.6,b.burn>.3?.5:0,qt*me*.7))}o.lens.update(K,pt?At:0),g.update(K)}function gt(K){if(yn.uTime.value=Dt,yn.uBrake.value+=((pt&&V.brake?1:0)-yn.uBrake.value)*Math.min(1,K*18),Nt)r.position.set(...I.pos),r.up.set(0,1,0),r.lookAt(...I.look),r.rotateZ(-I.roll*-1),r.fov=I.fov;else{let te=Dt*.16+2.2+b.yaw,qt=r.aspect<1,oe=qt?4.8:4;r.position.set(b.x+Math.sin(te)*oe,b.y+1+.25*Math.sin(Dt*.3),b.z+Math.cos(te)*oe);let xe=0;r.up.set(0,1,0),r.lookAt(b.x-Math.cos(te)*xe,b.y+(qt?.55:.62),b.z+Math.sin(te)*xe),r.fov=qt?50:42}r.updateProjectionMatrix(),r.updateMatrixWorld(),_.headL.getWorldPosition(yn.uHeadP.value),yn.uHeadD.value.set(0,-.085,1).transformDirection(_.steerIn.matrixWorld),_.tailL.getWorldPosition(yn.uTailP.value),yn.uTailC.value.setRGB(1,.05,.03,xi).multiplyScalar(.25+yn.uBrake.value*.8);for(let te of h){let qt=te.geometry.boundingSphere;te.visible=qt.center.distanceTo(r.position)<qt.radius+75}let ft=Nt?I.yaw:0,At=Nt?24:0;sn.set(b.x+Math.sin(ft)*At,b.y+2,b.z+Math.cos(ft)*At),t.info.reset();let Pt=Nt?rn((b.speed-27.8)/22.2,0,1):0,Lt=Nt?rn((b.speed-50)/27.8,0,1):0;o.render(r,sn,{speed:(Pt*(.55+.5*Pt)+.22*Lt)*(1-.5*b.slide),rush:Pt*(1+.45*Lt),near:I.dist*.956+.55,fade:It})}function vt(K){let ft=rn(b.rpm/(b.S.top*1.068),0,1);if(Re("rpm").style.strokeDasharray=`${(ft*100).toFixed(1)} 1000`,Re("dash").classList.toggle("lim",b.rpm>b.S.up),Ve+=K,Ve<.06)return;Ve=0,Re("kmh").textContent=Math.round(b.kmh),Re("gear").textContent=b.speed<.5&&!V.gas?"N":b.gear+1,gn();let At=c.street(b.x,b.z);At&&At!==Ot&&(Ot=At,Re("street").textContent=At)}function lt(K){if(requestAnimationFrame(lt),window.__manual)return;let ft=Qt?(K-Qt)/1e3:1/60;Qt=K;let At=Math.min(ft,.05);if(Dt+=At,!(Nt&&!pt&&(O.update(b,!1,0),document.hidden))&&((pt||!Nt)&&at(At),O.update(b,pt,Math.max(yn.uWet.value*.3,ue)),gt(At),pt&&vt(At),G==="auto"&&ft<1&&(B+=ft,q++,X-=ft,B>1.6))){let Pt=B/q*1e3;B=q=0,X<0&&(jt&&Math.abs(Pt-33.4)<1.6&&Pt>jt*.93?(kt=R+1,o.setTier(++R),X=1e9,jt=0):Pt>25&&R>0?(jt=Pt,o.setTier(--R),X=4,kt=R):Pt<17.6&&R<Math.min(3,kt)&&(o.setTier(++R),X=5))}}let kt=n?2:3,jt=0;X=3,await Os(.88,"Kompiluj\u0119 shadery"),at(1/60),gt(1/60),await Os(1,"Gotowe");let Xt=(fe=window.claude)==null?void 0:fe.hot;(se=Xt==null?void 0:Xt.snapshot)==null||se.call(Xt,()=>({x:b.x,z:b.z,yaw:b.yaw,started:Nt})),(Te=Xt==null?void 0:Xt.ready)==null||Te.call(Xt,K=>{K&&K.started&&(b.reset(K.x,K.z,K.yaw),I.reset(),Nt=!0,ae(),Re("go").textContent="Jed\u017A dalej")}),document.body.className="menu",requestAnimationFrame(lt),window.__back=()=>pt?(ae(),!0):!1,window.__game={hap:Ct,get bike(){return _},choose:x,RIDES:A,phys:b,chase:I,inp:V,keys:Z,C:c,G:yn,pipe:o,cam:r,traffic:S,renderer:t,TIMES:ic,setTime:L,play:_e,step(K,ft=1/60){for(let At=0;At<K;At++)Dt+=ft,at(ft)},draw:()=>{gt(1/60),vt(1)},setTier:K=>{R=K,G=K,o.setTier(K)},get tier(){return R},setCam:(K,ft,At=45)=>{r.position.set(...K),r.up.set(0,1,0),r.lookAt(...ft),r.fov=At,r.updateProjectionMatrix(),r.updateMatrixWorld(),sn.set(...ft),t.info.reset(),o.render(r,sn,{speed:0,fade:0})},info:()=>({calls:t.info.render.calls,tris:t.info.render.triangles})}}function Lo(i){document.body.className="load",Re("loadtxt").textContent=i,Re("bar").parentElement.style.display="none"}addEventListener("error",i=>{document.body.className==="load"&&Lo("Gra nie wystartowa\u0142a: "+i.message)});Tx().catch(i=>{console.error(i),Lo("Gra nie wystartowa\u0142a: "+i.message)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
