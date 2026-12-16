(()=>{var Lf=0,bu=1,Uf=2;var Ed=1,xh=2,qi=3,xs=0,Nn=1,si=2,ms=0,pr=1,Su=2,wu=3,Eu=4,kf=5,Us=100,Nf=101,Ff=102,Bf=103,Of=104,zf=200,Vf=201,Hf=202,Gf=203,Xl=204,Yl=205,Wf=206,qf=207,Xf=208,Yf=209,Zf=210,$f=211,Jf=212,Kf=213,Qf=214,Zl=0,$l=1,Jl=2,_r=3,Kl=4,Ql=5,jl=6,tc=7,Td=0,jf=1,tp=2,gs=0,ep=1,np=2,ip=3,sp=4,rp=5,op=6,ap=7;var Ad=300,yr=301,vr=302,ec=303,nc=304,Ua=306,ic=1e3,Fs=1001,sc=1002,ai=1003,lp=1004;var Bo=1005;var ri=1006,dl=1007;var Bs=1008;var Ji=1009,Cd=1010,Rd=1011,so=1012,_h=1013,Os=1014,Yi=1015,co=1016,yh=1017,vh=1018,Mr=1020,Pd=35902,Id=1021,Dd=1022,oi=1023,Ld=1024,Ud=1025,mr=1026,br=1027,kd=1028,Mh=1029,Nd=1030,bh=1031;var Sh=1033,aa=33776,la=33777,ca=33778,ha=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,_c=37814,yc=37815,vc=37816,Mc=37817,bc=37818,Sc=37819,wc=37820,Ec=37821,ua=36492,Tc=36494,Ac=36495,Fd=36283,Cc=36284,Rc=36285,Pc=36286;var da=2300,Ic=2301,fl=2302,Tu=2400,Au=2401,Cu=2402;var cp=3200,hp=3201;var up=0,dp=1,ps="",di="srgb",vs="srgb-linear",ka="linear",Le="srgb";var fi=7680,Na=7681;var Bd=517;var Sr=519,fp=512,pp=513,mp=514,Od=515,gp=516,xp=517,_p=518,yp=519,Ru=35044;var Pu="300 es",Zi=2e3,fa=2001,_s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,Dc=180/Math.PI;function ho(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function An(i,t,e){return Math.max(t,Math.min(e,i))}function vp(i,t){return(i%t+t)%t}function ml(i,t,e){return(1-e)*i+e*t}function Zr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],w=s[4],v=s[7],D=s[2],A=s[5],R=s[8];return r[0]=o*x+a*y+l*D,r[3]=o*m+a*w+l*A,r[6]=o*p+a*v+l*R,r[1]=c*x+h*y+u*D,r[4]=c*m+h*w+u*A,r[7]=c*p+h*v+u*R,r[2]=d*x+f*y+g*D,r[5]=d*m+f*w+g*A,r[8]=d*p+f*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gl.makeScale(t,e)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new Yt;function zd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=pa("canvas");return i.style.display="block",i}var Iu={};function jr(i){i in Iu||(Iu[i]=!0,console.warn(i))}function bp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Sp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Le&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Le&&(i.r=gr(i.r),i.g=gr(i.g),i.b=gr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ps?ka:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Du=[.64,.33,.3,.6,.15,.06],Lu=[.2126,.7152,.0722],Uu=[.3127,.329],ku=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[vs]:{primaries:Du,whitePoint:Uu,transfer:ka,toXYZ:ku,fromXYZ:Nu,luminanceCoefficients:Lu,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:Du,whitePoint:Uu,transfer:Le,toXYZ:ku,fromXYZ:Nu,luminanceCoefficients:Lu,outputColorSpaceConfig:{drawingBufferColorSpace:di}}});var tr,Lc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{tr===void 0&&(tr=pa("canvas")),tr.width=t.width,tr.height=t.height;let n=tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ho(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xl(s[o].image)):r.push(xl(s[o]))}else r=xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tp=0,li=class i extends _s{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fs,s=Fs,r=ri,o=Bs,a=oi,l=Ji,c=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ho(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ic:t.x=t.x-Math.floor(t.x);break;case Fs:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ic:t.y=t.y-Math.floor(t.y);break;case Fs:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Ad;li.DEFAULT_ANISOTROPY=1;var ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(f+1)/2,D=(p+1)/2,A=(h+d)/4,R=(u+x)/4,L=(g+m)/4;return w>v&&w>D?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=R/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=L/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends _s{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new li(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends Uc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends li{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends li{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let D=Math.sqrt(w),A=Math.atan2(D,p*y);m=Math.sin(m*A)/D,a=Math.sin(a*A)/D}let v=a*y;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(An(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new T,Fu=new un,Ki=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),zo.subVectors(this.max,$r),er.subVectors(t.a,$r),nr.subVectors(t.b,$r),ir.subVectors(t.c,$r),ls.subVectors(nr,er),cs.subVectors(ir,nr),As.subVectors(er,ir);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-As.z,As.y,ls.z,0,-ls.x,cs.z,0,-cs.x,As.z,0,-As.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-As.y,As.x,0];return!yl(e,er,nr,ir,zo)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,er,nr,ir,zo))?!1:(Vo.crossVectors(ls,cs),e=[Vo.x,Vo.y,Vo.z],yl(e,er,nr,ir,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},zi=[new T,new T,new T,new T,new T,new T,new T,new T],vi=new T,Oo=new Ki,er=new T,nr=new T,ir=new T,ls=new T,cs=new T,As=new T,$r=new T,zo=new T,Vo=new T,Cs=new T;function yl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ap=new Ki,Jr=new T,vl=new T,ro=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(vl)),this.expandByPoint(Jr.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vi=new T,Ml=new T,Ho=new T,hs=new T,bl=new T,Go=new T,Sl=new T,Nc=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ml.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),hs.copy(this.origin).sub(Ml);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ho),a=hs.dot(this.direction),l=-hs.dot(Ho),c=hs.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ml).addScaledVector(Ho,d),f}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){bl.subVectors(e,t),Go.subVectors(n,t),Sl.crossVectors(bl,Go);let o=this.direction.dot(Sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,t);let l=a*this.direction.dot(Go.crossVectors(hs,Go));if(l<0)return null;let c=a*this.direction.dot(bl.cross(hs));if(c<0||l+c>o)return null;let h=-a*hs.dot(Sl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Rp)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),us.crossVectors(n,ni),us.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),us.crossVectors(n,ni)),us.normalize(),Wo.crossVectors(ni,us),s[0]=us.x,s[4]=Wo.x,s[8]=ni.x,s[1]=us.y,s[5]=Wo.y,s[9]=ni.y,s[2]=us.z,s[6]=Wo.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],w=n[7],v=n[11],D=n[15],A=s[0],R=s[4],L=s[8],M=s[12],S=s[1],U=s[5],W=s[9],z=s[13],H=s[2],J=s[6],Y=s[10],nt=s[14],$=s[3],pt=s[7],St=s[11],Nt=s[15];return r[0]=o*A+a*S+l*H+c*$,r[4]=o*R+a*U+l*J+c*pt,r[8]=o*L+a*W+l*Y+c*St,r[12]=o*M+a*z+l*nt+c*Nt,r[1]=h*A+u*S+d*H+f*$,r[5]=h*R+u*U+d*J+f*pt,r[9]=h*L+u*W+d*Y+f*St,r[13]=h*M+u*z+d*nt+f*Nt,r[2]=g*A+x*S+m*H+p*$,r[6]=g*R+x*U+m*J+p*pt,r[10]=g*L+x*W+m*Y+p*St,r[14]=g*M+x*z+m*nt+p*Nt,r[3]=y*A+w*S+v*H+D*$,r[7]=y*R+w*U+v*J+D*pt,r[11]=y*L+w*W+v*Y+D*St,r[15]=y*M+w*z+v*nt+D*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,w=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,D=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=e*y+n*w+s*v+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=y*R,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*R,t[4]=w*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*R,t[8]=v*R,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*R,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*R,t[12]=D*R,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=l*c,w=l*h,v=l*u,D=n.x,A=n.y,R=n.z;return s[0]=(1-(x+p))*D,s[1]=(f+v)*D,s[2]=(g-w)*D,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+w)*R,s[9]=(m-y)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mi.copy(this);let c=1/r,h=1/o,u=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Zi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Zi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,g,x;if(a===Zi)g=(o+r)*u,x=-2*u;else if(a===fa)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sr=new T,Mi=new ke,Cp=new T(0,0,0),Rp=new T(1,1,1),us=new T,Wo=new T,ni=new T,Bu=new ke,Ou=new un,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-An(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-An(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pp=0,zu=new T,rr=new un,Hi=new ke,qo=new T,Kr=new T,Ip=new T,Dp=new un,Vu=new T(1,0,0),Hu=new T(0,1,0),Gu=new T(0,0,1),Wu={type:"added"},Lp={type:"removed"},or={type:"childadded",child:null},wl={type:"childremoved",child:null},Zn=class i extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new T,e=new Rn,n=new un,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Yt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Kr,qo,this.up):Hi.lookAt(qo,Kr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Hi),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Zn.DEFAULT_UP=new T(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new T,Gi=new T,El=new T,Wi=new T,ar=new T,lr=new T,qu=new T,Tl=new T,Al=new T,Cl=new T,Rl=new ze,Pl=new ze,Il=new ze,ks=class i{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bi.subVectors(s,e),Gi.subVectors(n,e),El.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(Gi),l=bi.dot(El),c=Gi.dot(Gi),h=Gi.dot(El),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Rl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Rl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Pl,r.y),o.addScaledVector(Il,r.z),o}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),Gi.subVectors(t,e),bi.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),bi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),lr.subVectors(r,n),Tl.subVectors(t,n);let l=ar.dot(Tl),c=lr.dot(Tl);if(l<=0&&c<=0)return e.copy(n);Al.subVectors(t,s);let h=ar.dot(Al),u=lr.dot(Al);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ar,o);Cl.subVectors(t,r);let f=ar.dot(Cl),g=lr.dot(Cl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(lr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return qu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(qu,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(ar,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=vp(t,1),e=An(e,0,1),n=An(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dl(o,r,t+1/3),this.g=Dl(o,r,t),this.b=Dl(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=di){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let n=Vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return me.fromWorkingColorSpace(kn.copy(this),t),Math.round(An(kn.r*255,0,255))*65536+Math.round(An(kn.g*255,0,255))*256+Math.round(An(kn.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(kn.copy(this),e);let n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=di){me.fromWorkingColorSpace(kn.copy(this),t);let e=kn.r,n=kn.g,s=kn.b;return t!==di?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Xo);let n=ml(ds.h,Xo.h,e),s=ml(ds.s,Xo.s,e),r=ml(ds.l,Xo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new he;he.NAMES=Vd;var Up=0,wr=class extends _s{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ho(),this.name="",this.blending=pr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=Yl,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(n.blending=this.blending),this.side!==xs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xl&&(n.blendSrc=this.blendSrc),this.blendDst!==Yl&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ys=class extends wr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new T,Yo=new At,fn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),s=Yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),s=Yn(s,this.array),r=Yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ru&&(t.usage=this.usage),t}};var _a=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ya=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},kp=0,ui=new ke,Ll=new Zn,cr=new T,ii=new Ki,Qr=new Ki,yn=new T,Pn=class i extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?ya:_a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(ii.min,Qr.min),ii.expandByPoint(yn),yn.addVectors(ii.max,Qr.max),ii.expandByPoint(yn)):(ii.expandByPoint(Qr.min),ii.expandByPoint(Qr.max))}ii.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yn.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(t,c),yn.add(cr)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new T,l[L]=new T;let c=new T,h=new T,u=new T,d=new At,f=new At,g=new At,x=new T,m=new T;function p(L,M,S){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(U),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(U),a[L].add(x),a[M].add(x),a[S].add(x),l[L].add(m),l[M].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,M=y.length;L<M;++L){let S=y[L],U=S.start,W=S.count;for(let z=U,H=U+W;z<H;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let w=new T,v=new T,D=new T,A=new T;function R(L){D.fromBufferAttribute(s,L),A.copy(D);let M=a[L];w.copy(M),w.sub(D.multiplyScalar(D.dot(M))).normalize(),v.crossVectors(A,M);let U=v.dot(l[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,U)}for(let L=0,M=y.length;L<M;++L){let S=y[L],U=S.start,W=S.count;for(let z=U,H=U+W;z<H;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new fn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xu=new ke,Rs=new Nc,Zo=new ro,Yu=new T,$o=new T,Jo=new T,Ko=new T,Ul=new T,Qo=new T,Zu=new T,jo=new T,ln=class extends Zn{constructor(t=new Pn,e=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ul.fromBufferAttribute(u,t),o?Qo.addScaledVector(Ul,h):Qo.addScaledVector(Ul.sub(e),h))}e.add(Qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(Zo.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Zo,Yu)===null||Rs.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(Xu.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,D=w;v<D;v+=3){let A=a.getX(v),R=a.getX(v+1),L=a.getX(v+2);s=ta(this,p,t,n,c,h,u,A,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);s=ta(this,o,t,n,c,h,u,y,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,D=w;v<D;v+=3){let A=v,R=v+1,L=v+2;s=ta(this,p,t,n,c,h,u,A,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,w=m+1,v=m+2;s=ta(this,o,t,n,c,h,u,y,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Np(i,t,e,n,s,r,o,a){let l;if(t.side===Nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xs,a),l===null)return null;jo.copy(a),jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:i}}function ta(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,$o),i.getVertexPosition(l,Jo),i.getVertexPosition(c,Ko);let h=Np(i,t,e,n,$o,Jo,Ko,Zu);if(h){let u=new T;ks.getBarycoord(Zu,$o,Jo,Ko,u),s&&(h.uv=ks.getInterpolatedAttribute(s,a,l,c,u,new At)),r&&(h.uv1=ks.getInterpolatedAttribute(r,a,l,c,u,new At)),o&&(h.normal=ks.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new T,materialIndex:0};ks.getNormal($o,Jo,Ko,d.normal),h.face=d,h.barycoord=u}return h}var zs=class i extends Pn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function g(x,m,p,y,w,v,D,A,R,L,M){let S=v/R,U=D/L,W=v/2,z=D/2,H=A/2,J=R+1,Y=L+1,nt=0,$=0,pt=new T;for(let St=0;St<Y;St++){let Nt=St*U-z;for(let le=0;le<J;le++){let Ue=le*S-W;pt[x]=Ue*y,pt[m]=Nt*w,pt[p]=H,c.push(pt.x,pt.y,pt.z),pt[x]=0,pt[m]=0,pt[p]=A>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(le/R),u.push(1-St/L),nt+=1}}for(let St=0;St<L;St++)for(let Nt=0;Nt<R;Nt++){let le=d+Nt+J*St,Ue=d+Nt+J*(St+1),Q=d+(Nt+1)+J*(St+1),ot=d+(Nt+1)+J*St;l.push(le,Ue,ot),l.push(Ue,Q,ot),$+=6}a.addGroup(f,$,M),f+=$,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=Er(i[e]);for(let s in n)t[s]=n[s]}return t}function Fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var wh={clone:Er,merge:On},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends wr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},va=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new T,$u=new At,Ju=new At,zn=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dc*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Ju),e.subVectors(Ju,$u)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hr=-90,ur=1,Fc=class extends Zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(hr,ur,t,e);s.layers=this.layers,this.add(s);let r=new zn(hr,ur,t,e);r.layers=this.layers,this.add(r);let o=new zn(hr,ur,t,e);o.layers=this.layers,this.add(o);let a=new zn(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new zn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new zn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ma=class extends li{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:yr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bc=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ri}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zs(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:ms});r.uniforms.tEquirect.value=e;let o=new ln(s,r),a=e.minFilter;return e.minFilter===Bs&&(e.minFilter=ri),new Fc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kl=new T,zp=new T,Vp=new Yt,Xi=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kl.subVectors(n,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(kl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vp.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new ro,ea=new T,oo=class{constructor(t=new Xi,e=new Xi,n=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],w=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-f,v-p).normalize(),n[1].setComponents(l+r,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+g,v+y).normalize(),n[3].setComponents(l-o,d-h,m-g,v-y).normalize(),n[4].setComponents(l-a,d-u,m-x,v-w).normalize(),e===Zi)n[5].setComponents(l+a,d+u,m+x,v+w).normalize();else if(e===fa)n[5].setComponents(a,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ba=class i extends Pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let w=0;w<c;w++){let v=w*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let w=y+c*p,v=y+c*(p+1),D=y+1+c*(p+1),A=y+1+c*p;f.push(w,v,A),f.push(v,D,A)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p0=`vec3 transformedNormal = objectNormal;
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
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P0=`#ifdef USE_GRADIENTMAP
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
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,V0=`struct PhysicalMaterial {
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
}`,H0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Gp,alphahash_pars_fragment:Wp,alphamap_fragment:qp,alphamap_pars_fragment:Xp,alphatest_fragment:Yp,alphatest_pars_fragment:Zp,aomap_fragment:$p,aomap_pars_fragment:Jp,batching_pars_vertex:Kp,batching_vertex:Qp,begin_vertex:jp,beginnormal_vertex:t0,bsdfs:e0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:o0,clipping_planes_vertex:a0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:h0,color_vertex:u0,common:d0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:p0,displacementmap_pars_vertex:m0,displacementmap_vertex:g0,emissivemap_fragment:x0,emissivemap_pars_fragment:_0,colorspace_fragment:y0,colorspace_pars_fragment:v0,envmap_fragment:M0,envmap_common_pars_fragment:b0,envmap_pars_fragment:S0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:k0,envmap_vertex:E0,fog_vertex:T0,fog_pars_vertex:A0,fog_fragment:C0,fog_pars_fragment:R0,gradientmap_pars_fragment:P0,lightmap_pars_fragment:I0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:L0,lights_pars_begin:U0,lights_toon_fragment:N0,lights_toon_pars_fragment:F0,lights_phong_fragment:B0,lights_phong_pars_fragment:O0,lights_physical_fragment:z0,lights_physical_pars_fragment:V0,lights_fragment_begin:H0,lights_fragment_maps:G0,lights_fragment_end:W0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:Z0,map_fragment:$0,map_pars_fragment:J0,map_particle_fragment:K0,map_particle_pars_fragment:Q0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:tm,morphinstance_vertex:em,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:om,normal_fragment_maps:am,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:xm,premultiplied_alpha_fragment:_m,project_vertex:ym,dithering_fragment:vm,dithering_pars_fragment:Mm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Em,shadowmap_vertex:Tm,shadowmask_pars_fragment:Am,skinbase_vertex:Cm,skinning_pars_vertex:Rm,skinning_vertex:Pm,skinnormal_vertex:Im,specularmap_fragment:Dm,specularmap_pars_fragment:Lm,tonemapping_fragment:Um,tonemapping_pars_fragment:km,transmission_fragment:Nm,transmission_pars_fragment:Fm,uv_pars_fragment:Bm,uv_pars_vertex:Om,uv_vertex:zm,worldpos_vertex:Vm,background_vert:Hm,background_frag:Gm,backgroundCube_vert:Wm,backgroundCube_frag:qm,cube_vert:Xm,cube_frag:Ym,depth_vert:Zm,depth_frag:$m,distanceRGBA_vert:Jm,distanceRGBA_frag:Km,equirect_vert:Qm,equirect_frag:jm,linedashed_vert:tg,linedashed_frag:eg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:og,meshmatcap_frag:ag,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:dg,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:xg,shadow_vert:_g,shadow_frag:yg,sprite_vert:vg,sprite_frag:Mg},ht={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Di={basic:{uniforms:On([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:On([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new he(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:On([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:On([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:On([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new he(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:On([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:On([ht.points,ht.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:On([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:On([ht.common,ht.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:On([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:On([ht.sprite,ht.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:On([ht.common,ht.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:On([ht.lights,ht.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Di.physical={uniforms:On([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var na={r:0,b:0,g:0},Is=new Rn,bg=new ke;function Sg(i,t,e,n,s,r,o){let a=new he(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?e:t).get(w)),w}function x(y){let w=!1,v=g(y);v===null?p(a,l):v&&v.isColor&&(p(v,1),w=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,w){let v=g(w);v&&(v.isCubeTexture||v.mapping===Ua)?(h===void 0&&(h=new ln(new zs(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Er(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Is.copy(w.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(Is)),h.material.toneMapped=me.getTransfer(v.colorSpace)!==Le,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ln(new ba(2,2),new Vn({name:"BackgroundMaterial",uniforms:Er(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=me.getTransfer(v.colorSpace)!==Le,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,w){y.getRGB(na,Hd(i)),n.buffers.color.setClear(na.r,na.g,na.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m}}function wg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,U,W,z,H){let J=!1,Y=u(z,W,U);r!==Y&&(r=Y,c(r.object)),J=f(S,z,W,H),J&&g(S,z,W,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(S,U,W,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,U,W){let z=W.wireframe===!0,H=n[S.id];H===void 0&&(H={},n[S.id]=H);let J=H[U.id];J===void 0&&(J={},H[U.id]=J);let Y=J[z];return Y===void 0&&(Y=d(l()),J[z]=Y),Y}function d(S){let U=[],W=[],z=[];for(let H=0;H<e;H++)U[H]=0,W[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,U,W,z){let H=r.attributes,J=U.attributes,Y=0,nt=W.getAttributes();for(let $ in nt)if(nt[$].location>=0){let St=H[$],Nt=J[$];if(Nt===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(Nt=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(Nt=S.instanceColor)),St===void 0||St.attribute!==Nt||Nt&&St.data!==Nt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==z}function g(S,U,W,z){let H={},J=U.attributes,Y=0,nt=W.getAttributes();for(let $ in nt)if(nt[$].location>=0){let St=J[$];St===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(St=S.instanceColor));let Nt={};Nt.attribute=St,St&&St.data&&(Nt.data=St.data),H[$]=Nt,Y++}r.attributes=H,r.attributesNum=Y,r.index=z}function x(){let S=r.newAttributes;for(let U=0,W=S.length;U<W;U++)S[U]=0}function m(S){p(S,0)}function p(S,U){let W=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;W[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),H[S]!==U&&(i.vertexAttribDivisor(S,U),H[S]=U)}function y(){let S=r.newAttributes,U=r.enabledAttributes;for(let W=0,z=U.length;W<z;W++)U[W]!==S[W]&&(i.disableVertexAttribArray(W),U[W]=0)}function w(S,U,W,z,H,J,Y){Y===!0?i.vertexAttribIPointer(S,U,W,H,J):i.vertexAttribPointer(S,U,W,z,H,J)}function v(S,U,W,z){x();let H=z.attributes,J=W.getAttributes(),Y=U.defaultAttributeValues;for(let nt in J){let $=J[nt];if($.location>=0){let pt=H[nt];if(pt===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),pt!==void 0){let St=pt.normalized,Nt=pt.itemSize,le=t.get(pt);if(le===void 0)continue;let Ue=le.buffer,Q=le.type,ot=le.bytesPerElement,Dt=Q===i.INT||Q===i.UNSIGNED_INT||pt.gpuType===_h;if(pt.isInterleavedBufferAttribute){let mt=pt.data,Ht=mt.stride,$t=pt.offset;if(mt.isInstancedInterleavedBuffer){for(let ce=0;ce<$.locationSize;ce++)p($.location+ce,mt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ce=0;ce<$.locationSize;ce++)m($.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let ce=0;ce<$.locationSize;ce++)w($.location+ce,Nt/$.locationSize,Q,St,Ht*ot,($t+Nt/$.locationSize*ce)*ot,Dt)}else{if(pt.isInstancedBufferAttribute){for(let mt=0;mt<$.locationSize;mt++)p($.location+mt,pt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let mt=0;mt<$.locationSize;mt++)m($.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let mt=0;mt<$.locationSize;mt++)w($.location+mt,Nt/$.locationSize,Q,St,Nt*ot,Nt/$.locationSize*mt*ot,Dt)}}else if(Y!==void 0){let St=Y[nt];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv($.location,St);break;case 3:i.vertexAttrib3fv($.location,St);break;case 4:i.vertexAttrib4fv($.location,St);break;default:i.vertexAttrib1fv($.location,St)}}}}y()}function D(){L();for(let S in n){let U=n[S];for(let W in U){let z=U[W];for(let H in z)h(z[H].object),delete z[H];delete U[W]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let U=n[S.id];for(let W in U){let z=U[W];for(let H in z)h(z[H].object),delete z[H];delete U[W]}delete n[S.id]}function R(S){for(let U in n){let W=n[U];if(W[S.id]===void 0)continue;let z=W[S.id];for(let H in z)h(z[H].object),delete z[H];delete W[S.id]}}function L(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Eg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==oi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ji&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Yi&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:D,maxSamples:A}}function Ag(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xi,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,w=y*4,v=p.clippingState||null;l.value=v,v=h(g,d,w,f);for(let D=0;D!==w;++D)v[D]=e[D];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,v=f;w!==x;++w,v+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Cg(i){let t=new WeakMap;function e(o,a){return a===ec?o.mapping=yr:a===nc&&(o.mapping=vr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ec||a===nc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Tr=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fr=4,Ku=[.125,.215,.35,.446,.526,.582],Ns=20,Nl=new Tr,Qu=new he,Fl=null,Bl=0,Ol=0,zl=!1,Ls=(1+Math.sqrt(5))/2,dr=1/Ls,ju=[new T(-Ls,dr,0),new T(Ls,dr,0),new T(-dr,0,Ls),new T(dr,0,Ls),new T(0,Ls,-dr),new T(0,Ls,dr),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fl,Bl,Ol),this._renderer.xr.enabled=zl,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yr||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:co,format:oi,colorSpace:vs,depthBuffer:!1},s=td(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(r)),this._blurMaterial=Pg(r,t,e)}return s}_compileMaterial(t){let e=new ln(this._lodPlanes[0],t);this._renderer.compile(e,Nl)}_sceneToCubeUV(t,e,n,s){let a=new zn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Qu),h.toneMapping=gs,h.autoClear=!1;let f=new ys({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),g=new ln(new zs,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Qu),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let w=this._cubeSize;ia(s,y*w,p>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===yr||t.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ed());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ln(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ia(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Nl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ju[(s-r-1)%ju.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ln(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ns-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);let p=[],y=0;for(let R=0;R<Ns;++R){let L=R/x,M=Math.exp(-L*L/2);p.push(M),R===0?y+=M:R<m&&(y+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let v=this._sizeLods[s],D=3*v*(s>w-fr?s-w+fr:0),A=4*(this._cubeSize-v);ia(e,D,A,3*v,2*v),l.setRenderTarget(e),l.render(u,Nl)}};function Rg(i){let t=[],e=[],n=[],s=i,r=i-fr+1+Ku.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-fr?l=Ku[o-i+fr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),w=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,L=A>2?0:-1,M=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(M,x*g*A),w.set(d,m*g*A);let S=[A,A,A,A,A,A];v.set(S,p*g*A)}let D=new Pn;D.setAttribute("position",new fn(y,x)),D.setAttribute("uv",new fn(w,m)),D.setAttribute("faceIndex",new fn(v,p)),t.push(D),s>fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function td(i,t,e){let n=new Si(i,t,e);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ia(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pg(i,t,e){let n=new Float32Array(Ns),s=new T(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function ed(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function nd(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function Ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ec||l===nc,h=l===yr||l===vr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Sa(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Sa(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Dg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let w=0,v=y.length;w<v;w+=3){let D=y[w+0],A=y[w+1],R=y[w+2];d.push(D,A,A,R,R,D)}}else if(g!==void 0){let y=g.array;x=g.version;for(let w=0,v=y.length/3-1;w<v;w+=3){let D=w+0,A=w+1,R=w+2;d.push(D,A,A,R,R,D)}}else return;let m=new(zd(d)?ya:_a)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ug(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,t,e){let n=new WeakMap,s=new ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let v=a.attributes.position.count*w,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*D*4*u),R=new ga(A,v,D,u);R.type=Yi,R.needsUpdate=!0;let L=w*4;for(let S=0;S<u;S++){let U=m[S],W=p[S],z=y[S],H=v*D*4*S;for(let J=0;J<U.count;J++){let Y=J*L;f===!0&&(s.fromBufferAttribute(U,J),A[H+Y+0]=s.x,A[H+Y+1]=s.y,A[H+Y+2]=s.z,A[H+Y+3]=0),g===!0&&(s.fromBufferAttribute(W,J),A[H+Y+4]=s.x,A[H+Y+5]=s.y,A[H+Y+6]=s.z,A[H+Y+7]=0),x===!0&&(s.fromBufferAttribute(z,J),A[H+Y+8]=s.x,A[H+Y+9]=s.y,A[H+Y+10]=s.z,A[H+Y+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new At(v,D)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Fg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var wa=class extends li{constructor(t,e,n,s,r,o,a,l,c,h=mr){if(h!==mr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===mr&&(n=Os),n===void 0&&h===br&&(n=Mr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ai,this.minFilter=l!==void 0?l:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wd=new li,id=new wa(1,1),qd=new ga,Xd=new kc,Yd=new Ma,sd=[],rd=[],od=new Float32Array(16),ad=new Float32Array(9),ld=new Float32Array(4);function Pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fa(i,t){let e=rd[t];e===void 0&&(e=new Int32Array(t),rd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;ld.set(n),i.uniformMatrix2fv(this.addr,!1,ld),mn(e,n)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;ad.set(n),i.uniformMatrix3fv(this.addr,!1,ad),mn(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),mn(e,n)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(id.compareFunction=Od,r=id):r=Wd,e.setTexture2D(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xd,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yd,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qd,s)}function ix(i){switch(i){case 5126:return Bg;case 35664:return Og;case 35665:return zg;case 35666:return Vg;case 35674:return Hg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return qg;case 35667:case 35671:return Xg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return $g;case 36294:return Jg;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,t){i.uniform1fv(this.addr,t)}function rx(i,t){let e=Pr(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=Pr(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){let e=Pr(t,this.size,4);i.uniform4fv(this.addr,e)}function lx(i,t){let e=Pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cx(i,t){let e=Pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hx(i,t){let e=Pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ux(i,t){i.uniform1iv(this.addr,t)}function dx(i,t){i.uniform2iv(this.addr,t)}function fx(i,t){i.uniform3iv(this.addr,t)}function px(i,t){i.uniform4iv(this.addr,t)}function mx(i,t){i.uniform1uiv(this.addr,t)}function gx(i,t){i.uniform2uiv(this.addr,t)}function xx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wd,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xd,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yd,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qd,r[o])}function Sx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}var Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function cd(i,t){i.seq.push(t),i.map[t.id]=t}function wx(i,t,e){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),o=Vl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cd(e,c===void 0?new Oc(a,i,t):new zc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Vc(a),cd(e,u)),e=u}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ex=37297,Tx=0;function Ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ud=new Yt;function Cx(i){me._getMatrix(ud,me.workingColorSpace,i);let t=`mat3( ${ud.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ax(i.getShaderSource(t),o)}else return s}function Rx(i,t){let e=Cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Px(i,t){let e;switch(t){case ep:e="Linear";break;case np:e="Reinhard";break;case ip:e="Cineon";break;case sp:e="ACESFilmic";break;case op:e="AgX";break;case ap:e="Neutral";break;case rp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sa=new T;function Ix(){me.getLuminanceCoefficients(sa);let i=sa.x.toFixed(4),t=sa.y.toFixed(4),e=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function Lx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function to(i){return i!==""}function fd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(kx,Fx)}var Nx=new Map;function Fx(i,t){let e=se[t];if(e===void 0){let n=Nx.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(Bx,Ox)}function Ox(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Vx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yr:case vr:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vr&&(t="ENVMAP_MODE_REFRACTION"),t}function Gx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Td:t="ENVMAP_BLENDING_MULTIPLY";break;case jf:t="ENVMAP_BLENDING_MIX";break;case tp:t="ENVMAP_BLENDING_ADD";break}return t}function Wx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zx(e),c=Vx(e),h=Hx(e),u=Gx(e),d=Wx(e),f=Dx(e),g=Lx(r),x=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(to).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(to).join(`
`),p.length>0&&(p+=`
`)):(m=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),p=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gs?"#define TONE_MAPPING":"",e.toneMapping!==gs?se.tonemapping_pars_fragment:"",e.toneMapping!==gs?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),o=Hc(o),o=fd(o,e),o=pd(o,e),a=Hc(a),a=fd(a,e),a=pd(a,e),o=md(o),a=md(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=y+m+o,v=y+p+a,D=hd(s,s.VERTEX_SHADER,w),A=hd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,D),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(U){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(A).trim(),J=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,D,A);else{let nt=dd(s,D,"vertex"),$=dd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+nt+`
`+$)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||H==="")&&(Y=!1);Y&&(U.diagnostics={runnable:J,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(D),s.deleteShader(A),L=new xr(s,x),M=Ux(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Ex)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=A,this}var Xx=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wc(t),e.set(t,n)),n}},Wc=class{constructor(t){this.id=Xx++,this.code=t,this.usedTimes=0}};function Yx(i,t,e,n,s,r,o){let a=new xa,l=new Gc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,U,W,z){let H=W.fog,J=z.geometry,Y=M.isMeshStandardMaterial?W.environment:null,nt=(M.isMeshStandardMaterial?e:t).get(M.envMap||Y),$=nt&&nt.mapping===Ua?nt.image.height:null,pt=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let St=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Nt=St!==void 0?St.length:0,le=0;J.morphAttributes.position!==void 0&&(le=1),J.morphAttributes.normal!==void 0&&(le=2),J.morphAttributes.color!==void 0&&(le=3);let Ue,Q,ot,Dt;if(pt){let Re=Di[pt];Ue=Re.vertexShader,Q=Re.fragmentShader}else Ue=M.vertexShader,Q=M.fragmentShader,l.update(M),ot=l.getVertexShaderID(M),Dt=l.getFragmentShaderID(M);let mt=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),$t=z.isInstancedMesh===!0,ce=z.isBatchedMesh===!0,tn=!!M.map,Me=!!M.matcap,an=!!nt,B=!!M.aoMap,ci=!!M.lightMap,_e=!!M.bumpMap,ye=!!M.normalMap,zt=!!M.displacementMap,qe=!!M.emissiveMap,Ot=!!M.metalnessMap,P=!!M.roughnessMap,b=M.anisotropy>0,G=M.clearcoat>0,j=M.dispersion>0,et=M.iridescence>0,K=M.sheen>0,Lt=M.transmission>0,gt=b&&!!M.anisotropyMap,wt=G&&!!M.clearcoatMap,be=G&&!!M.clearcoatNormalMap,it=G&&!!M.clearcoatRoughnessMap,Et=et&&!!M.iridescenceMap,Vt=et&&!!M.iridescenceThicknessMap,Gt=K&&!!M.sheenColorMap,Tt=K&&!!M.sheenRoughnessMap,ve=!!M.specularMap,ie=!!M.specularColorMap,Be=!!M.specularIntensityMap,k=Lt&&!!M.transmissionMap,dt=Lt&&!!M.thicknessMap,Z=!!M.gradientMap,tt=!!M.alphaMap,yt=M.alphaTest>0,xt=!!M.alphaHash,jt=!!M.extensions,nn=gs;M.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(nn=i.toneMapping);let Ln={shaderID:pt,shaderType:M.type,shaderName:M.name,vertexShader:Ue,fragmentShader:Q,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:Dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ce,batchingColor:ce&&z._colorsTexture!==null,instancing:$t,instancingColor:$t&&z.instanceColor!==null,instancingMorph:$t&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:vs,alphaToCoverage:!!M.alphaToCoverage,map:tn,matcap:Me,envMap:an,envMapMode:an&&nt.mapping,envMapCubeUVHeight:$,aoMap:B,lightMap:ci,bumpMap:_e,normalMap:ye,displacementMap:d&&zt,emissiveMap:qe,normalMapObjectSpace:ye&&M.normalMapType===dp,normalMapTangentSpace:ye&&M.normalMapType===up,metalnessMap:Ot,roughnessMap:P,anisotropy:b,anisotropyMap:gt,clearcoat:G,clearcoatMap:wt,clearcoatNormalMap:be,clearcoatRoughnessMap:it,dispersion:j,iridescence:et,iridescenceMap:Et,iridescenceThicknessMap:Vt,sheen:K,sheenColorMap:Gt,sheenRoughnessMap:Tt,specularMap:ve,specularColorMap:ie,specularIntensityMap:Be,transmission:Lt,transmissionMap:k,thicknessMap:dt,gradientMap:Z,opaque:M.transparent===!1&&M.blending===pr&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:yt,alphaHash:xt,combine:M.combine,mapUv:tn&&x(M.map.channel),aoMapUv:B&&x(M.aoMap.channel),lightMapUv:ci&&x(M.lightMap.channel),bumpMapUv:_e&&x(M.bumpMap.channel),normalMapUv:ye&&x(M.normalMap.channel),displacementMapUv:zt&&x(M.displacementMap.channel),emissiveMapUv:qe&&x(M.emissiveMap.channel),metalnessMapUv:Ot&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:gt&&x(M.anisotropyMap.channel),clearcoatMapUv:wt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(M.sheenRoughnessMap.channel),specularMapUv:ve&&x(M.specularMap.channel),specularColorMapUv:ie&&x(M.specularColorMap.channel),specularIntensityMapUv:Be&&x(M.specularIntensityMap.channel),transmissionMapUv:k&&x(M.transmissionMap.channel),thicknessMapUv:dt&&x(M.thicknessMap.channel),alphaMapUv:tt&&x(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ye||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!J.attributes.uv&&(tn||tt),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ht,skinning:z.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:nn,decodeVideoTexture:tn&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===Le,decodeVideoTextureEmissive:qe&&M.emissiveMap.isVideoTexture===!0&&me.getTransfer(M.emissiveMap.colorSpace)===Le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===si,flipSided:M.side===Nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:jt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&M.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ln.vertexUv1s=c.has(1),Ln.vertexUv2s=c.has(2),Ln.vertexUv3s=c.has(3),c.clear(),Ln}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)S.push(U),S.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(y(S,M),w(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function w(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let S=g[M.type],U;if(S){let W=Di[S];U=wh.clone(W.uniforms)}else U=M.uniforms;return U}function D(M,S){let U;for(let W=0,z=h.length;W<z;W++){let H=h[W];if(H.cacheKey===S){U=H,++U.usedTimes;break}}return U===void 0&&(U=new qx(i,S,M,r),h.push(U)),U}function A(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function Zx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _d(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||$x),n.length>1&&n.sort(d||xd),s.length>1&&s.sort(d||xd)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _d,i.set(n,[o])):s>=r.length?(o=new _d,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new he};break;case"SpotLight":e={position:new T,direction:new T,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jx=0;function t1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e1(i){let t=new Kx,e=Qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);let s=new T,r=new ke,o=new ke;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,w=0,v=0,D=0,A=0,R=0;c.sort(t1);for(let M=0,S=c.length;M<S;M++){let U=c[M],W=U.color,z=U.intensity,H=U.distance,J=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=W.r*z,u+=W.g*z,d+=W.b*z;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(U.sh.coefficients[Y],z);R++}else if(U.isDirectionalLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let nt=U.shadow,$=e.get(U);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=U.shadow.matrix,y++}n.directional[f]=Y,f++}else if(U.isSpotLight){let Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(W).multiplyScalar(z),Y.distance=H,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,n.spot[x]=Y;let nt=U.shadow;if(U.map&&(n.spotLightMap[D]=U.map,D++,nt.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[x]=nt.matrix,U.castShadow){let $=e.get(U);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=J,v++}x++}else if(U.isRectAreaLight){let Y=t.get(U);Y.color.copy(W).multiplyScalar(z),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=Y,m++}else if(U.isPointLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let nt=U.shadow,$=e.get(U);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,$.shadowCameraNear=nt.camera.near,$.shadowCameraFar=nt.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=U.shadow.matrix,w++}n.point[g]=Y,g++}else if(U.isHemisphereLight){let Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(z),Y.groundColor.copy(U.groundColor).multiplyScalar(z),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==w||L.numSpotShadows!==v||L.numSpotMaps!==D||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=w,L.numSpotShadows=v,L.numSpotMaps=D,L.numLightProbes=R,n.version=jx++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let w=c[p];if(w.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(w.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function yd(i){let t=new e1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function n1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yd(i),t.set(s,[a])):r>=o.length?(a=new yd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var qc=class extends wr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends wr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s1=`uniform sampler2D shadow_pass;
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
}`;function r1(i,t,e){let n=new oo,s=new At,r=new At,o=new ze,a=new qc({depthPacking:hp}),l=new Xc,c={},h=e.maxTextureSize,u={[xs]:Nn,[Nn]:xs,[si]:si},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:i1,fragmentShader:s1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pn;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ln(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let p=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ms),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let z=p!==qi&&this.type===qi,H=p===qi&&this.type!==qi;for(let J=0,Y=A.length;J<Y;J++){let nt=A[J],$=nt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let pt=$.getFrameExtents();if(s.multiply(pt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,$.mapSize.y=r.y)),$.map===null||z===!0||H===!0){let Nt=this.type!==qi?{minFilter:ai,magFilter:ai}:{};$.map!==null&&$.map.dispose(),$.map=new Si(s.x,s.y,Nt),$.map.texture.name=nt.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let St=$.getViewportCount();for(let Nt=0;Nt<St;Nt++){let le=$.getViewport(Nt);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),W.viewport(o),$.updateMatrices(nt,Nt),n=$.getFrustum(),v(R,L,$.camera,nt,this.type)}$.isPointLightShadow!==!0&&this.type===qi&&y($,L),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,U)};function y(A,R){let L=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Si(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,f,x,null)}function w(A,R,L,M){let S=null,U=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)S=U;else if(S=L.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let W=S.uuid,z=R.uuid,H=c[W];H===void 0&&(H={},c[W]=H);let J=H[z];J===void 0&&(J=S.clone(),H[z]=J,R.addEventListener("dispose",D)),S=J}if(S.visible=R.visible,S.wireframe=R.wireframe,M===qi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=i.properties.get(S);W.light=L}return S}function v(A,R,L,M,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===qi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let z=t.update(A),H=A.material;if(Array.isArray(H)){let J=z.groups;for(let Y=0,nt=J.length;Y<nt;Y++){let $=J[Y],pt=H[$.materialIndex];if(pt&&pt.visible){let St=w(A,pt,M,S);A.onBeforeShadow(i,A,R,L,z,St,$),i.renderBufferDirect(L,null,z,St,A,$),A.onAfterShadow(i,A,R,L,z,St,$)}}}else if(H.visible){let J=w(A,H,M,S);A.onBeforeShadow(i,A,R,L,z,J,null),i.renderBufferDirect(L,null,z,J,A,null),A.onAfterShadow(i,A,R,L,z,J,null)}}let W=A.children;for(let z=0,H=W.length;z<H;z++)v(W[z],R,L,M,S)}function D(A){A.target.removeEventListener("dispose",D);for(let L in c){let M=c[L],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var o1={[Zl]:$l,[Jl]:jl,[Kl]:tc,[_r]:Ql,[$l]:Zl,[jl]:Jl,[tc]:Kl,[Ql]:_r};function a1(i,t){function e(){let k=!1,dt=new ze,Z=null,tt=new ze(0,0,0,0);return{setMask:function(yt){Z!==yt&&!k&&(i.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){k=yt},setClear:function(yt,xt,jt,nn,Ln){Ln===!0&&(yt*=nn,xt*=nn,jt*=nn),dt.set(yt,xt,jt,nn),tt.equals(dt)===!1&&(i.clearColor(yt,xt,jt,nn),tt.copy(dt))},reset:function(){k=!1,Z=null,tt.set(-1,0,0,0)}}}function n(){let k=!1,dt=!1,Z=null,tt=null,yt=null;return{setReversed:function(xt){if(dt!==xt){let jt=t.get("EXT_clip_control");dt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let nn=yt;yt=null,this.setClear(nn)}dt=xt},getReversed:function(){return dt},setTest:function(xt){xt?mt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(xt){Z!==xt&&!k&&(i.depthMask(xt),Z=xt)},setFunc:function(xt){if(dt&&(xt=o1[xt]),tt!==xt){switch(xt){case Zl:i.depthFunc(i.NEVER);break;case $l:i.depthFunc(i.ALWAYS);break;case Jl:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Ql:i.depthFunc(i.GEQUAL);break;case jl:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=xt}},setLocked:function(xt){k=xt},setClear:function(xt){yt!==xt&&(dt&&(xt=1-xt),i.clearDepth(xt),yt=xt)},reset:function(){k=!1,Z=null,tt=null,yt=null,dt=!1}}}function s(){let k=!1,dt=null,Z=null,tt=null,yt=null,xt=null,jt=null,nn=null,Ln=null;return{setTest:function(Re){k||(Re?mt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Re){dt!==Re&&!k&&(i.stencilMask(Re),dt=Re)},setFunc:function(Re,_i,Bi){(Z!==Re||tt!==_i||yt!==Bi)&&(i.stencilFunc(Re,_i,Bi),Z=Re,tt=_i,yt=Bi)},setOp:function(Re,_i,Bi){(xt!==Re||jt!==_i||nn!==Bi)&&(i.stencilOp(Re,_i,Bi),xt=Re,jt=_i,nn=Bi)},setLocked:function(Re){k=Re},setClear:function(Re){Ln!==Re&&(i.clearStencil(Re),Ln=Re)},reset:function(){k=!1,dt=null,Z=null,tt=null,yt=null,xt=null,jt=null,nn=null,Ln=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,w=null,v=null,D=null,A=null,R=new he(0,0,0),L=0,M=!1,S=null,U=null,W=null,z=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,nt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=nt>=1):$.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=nt>=2);let pt=null,St={},Nt=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Ue=new ze().fromArray(Nt),Q=new ze().fromArray(le);function ot(k,dt,Z,tt){let yt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(k,xt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<Z;jt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(dt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return xt}let Dt={};Dt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(_r),_e(!1),ye(bu),mt(i.CULL_FACE),B(ms);function mt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ht(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function $t(k,dt){return u[k]!==dt?(i.bindFramebuffer(k,dt),u[k]=dt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function ce(k,dt){let Z=f,tt=!1;if(k){Z=d.get(dt),Z===void 0&&(Z=[],d.set(dt,Z));let yt=k.textures;if(Z.length!==yt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,jt=yt.length;xt<jt;xt++)Z[xt]=i.COLOR_ATTACHMENT0+xt;Z.length=yt.length,tt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Z)}function tn(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Me={[Us]:i.FUNC_ADD,[Nf]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};Me[Bf]=i.MIN,Me[Of]=i.MAX;let an={[zf]:i.ZERO,[Vf]:i.ONE,[Hf]:i.SRC_COLOR,[Xl]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[Xf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[Yl]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Jf]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[Qf]:i.ONE_MINUS_CONSTANT_ALPHA};function B(k,dt,Z,tt,yt,xt,jt,nn,Ln,Re){if(k===ms){x===!0&&(Ht(i.BLEND),x=!1);return}if(x===!1&&(mt(i.BLEND),x=!0),k!==kf){if(k!==m||Re!==M){if((p!==Us||v!==Us)&&(i.blendEquation(i.FUNC_ADD),p=Us,v=Us),Re)switch(k){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Su:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Su:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,w=null,D=null,A=null,R.set(0,0,0),L=0,m=k,M=Re}return}yt=yt||dt,xt=xt||Z,jt=jt||tt,(dt!==p||yt!==v)&&(i.blendEquationSeparate(Me[dt],Me[yt]),p=dt,v=yt),(Z!==y||tt!==w||xt!==D||jt!==A)&&(i.blendFuncSeparate(an[Z],an[tt],an[xt],an[jt]),y=Z,w=tt,D=xt,A=jt),(nn.equals(R)===!1||Ln!==L)&&(i.blendColor(nn.r,nn.g,nn.b,Ln),R.copy(nn),L=Ln),m=k,M=!1}function ci(k,dt){k.side===si?Ht(i.CULL_FACE):mt(i.CULL_FACE);let Z=k.side===Nn;dt&&(Z=!Z),_e(Z),k.blending===pr&&k.transparent===!1?B(ms):B(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let tt=k.stencilWrite;a.setTest(tt),tt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),qe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function ye(k){k!==Lf?(mt(i.CULL_FACE),k!==U&&(k===bu?i.cullFace(i.BACK):k===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),U=k}function zt(k){k!==W&&(Y&&i.lineWidth(k),W=k)}function qe(k,dt,Z){k?(mt(i.POLYGON_OFFSET_FILL),(z!==dt||H!==Z)&&(i.polygonOffset(dt,Z),z=dt,H=Z)):Ht(i.POLYGON_OFFSET_FILL)}function Ot(k){k?mt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function P(k){k===void 0&&(k=i.TEXTURE0+J-1),pt!==k&&(i.activeTexture(k),pt=k)}function b(k,dt,Z){Z===void 0&&(pt===null?Z=i.TEXTURE0+J-1:Z=pt);let tt=St[Z];tt===void 0&&(tt={type:void 0,texture:void 0},St[Z]=tt),(tt.type!==k||tt.texture!==dt)&&(pt!==Z&&(i.activeTexture(Z),pt=Z),i.bindTexture(k,dt||Dt[k]),tt.type=k,tt.texture=dt)}function G(){let k=St[pt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(k){Ue.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ue.copy(k))}function Tt(k){Q.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Q.copy(k))}function ve(k,dt){let Z=c.get(dt);Z===void 0&&(Z=new WeakMap,c.set(dt,Z));let tt=Z.get(k);tt===void 0&&(tt=i.getUniformBlockIndex(dt,k.name),Z.set(k,tt))}function ie(k,dt){let tt=c.get(dt).get(k);l.get(dt)!==tt&&(i.uniformBlockBinding(dt,tt,k.__bindingPointIndex),l.set(dt,tt))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,St={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,w=null,v=null,D=null,A=null,R=new he(0,0,0),L=0,M=!1,S=null,U=null,W=null,z=null,H=null,Ue.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ht,bindFramebuffer:$t,drawBuffers:ce,useProgram:tn,setBlending:B,setMaterial:ci,setFlipSided:_e,setCullFace:ye,setLineWidth:zt,setPolygonOffset:qe,setScissorTest:Ot,activeTexture:P,bindTexture:b,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:et,texImage2D:Et,texImage3D:Vt,updateUBOMapping:ve,uniformBlockBinding:ie,texStorage2D:be,texStorage3D:it,texSubImage2D:K,texSubImage3D:Lt,compressedTexSubImage2D:gt,compressedTexSubImage3D:wt,scissor:Gt,viewport:Tt,reset:Be}}function vd(i,t,e,n){let s=l1(n);switch(e){case Id:return i*t;case Ld:return i*t;case Ud:return i*t*2;case kd:return i*t/s.components*s.byteLength;case Mh:return i*t/s.components*s.byteLength;case Nd:return i*t*2/s.components*s.byteLength;case bh:return i*t*2/s.components*s.byteLength;case Dd:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case Sh:return i*t*4/s.components*s.byteLength;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(i,8)*Math.max(t,8)/2;case cc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ua:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fd:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l1(i){switch(i){case Ji:case Cd:return{byteLength:1,components:1};case so:case Rd:case co:return{byteLength:2,components:1};case yh:case vh:return{byteLength:2,components:4};case Os:case _h:case Yi:return{byteLength:4,components:1};case Pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function c1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):pa("canvas")}function x(P,b,G){let j=1,et=Ot(P);if((et.width>G||et.height>G)&&(j=G/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(j*et.width),Lt=Math.floor(j*et.height);u===void 0&&(u=g(K,Lt));let gt=b?g(K,Lt):u;return gt.width=K,gt.height=Lt,gt.getContext("2d").drawImage(P,0,0,K,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+Lt+")."),gt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,b,G,j,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=b;if(b===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),b===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){let Lt=et?ka:me.getTransfer(j);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Lt===Le?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(P,b){let G;return P?b===null||b===Os||b===Mr?G=i.DEPTH24_STENCIL8:b===Yi?G=i.DEPTH32F_STENCIL8:b===so&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Os||b===Mr?G=i.DEPTH_COMPONENT24:b===Yi?G=i.DEPTH_COMPONENT32F:b===so&&(G=i.DEPTH_COMPONENT16),G}function D(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ai&&P.minFilter!==ri?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){let b=P.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function R(P){let b=P.target;b.removeEventListener("dispose",R),S(b)}function L(P){let b=n.get(P);if(b.__webglInit===void 0)return;let G=P.source,j=d.get(G);if(j){let et=j[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(P),Object.keys(j).length===0&&d.delete(G)}n.remove(P)}function M(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let G=P.source,j=d.get(G);delete j[b.__cacheKey],o.memory.textures--}function S(P){let b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let et=0;et<b.__webglFramebuffer[j].length;et++)i.deleteFramebuffer(b.__webglFramebuffer[j][et]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=P.textures;for(let j=0,et=G.length;j<et;j++){let K=n.get(G[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[j])}n.remove(P)}let U=0;function W(){U=0}function z(){let P=U;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),U+=1,P}function H(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function J(P,b){let G=n.get(P);if(P.isVideoTexture&&zt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,P,b);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function Y(P,b){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Q(G,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function nt(P,b){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Q(G,P,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function $(P,b){let G=n.get(P);if(P.version>0&&G.__version!==P.version){ot(G,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let pt={[ic]:i.REPEAT,[Fs]:i.CLAMP_TO_EDGE,[sc]:i.MIRRORED_REPEAT},St={[ai]:i.NEAREST,[lp]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[dl]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},Nt={[fp]:i.NEVER,[yp]:i.ALWAYS,[pp]:i.LESS,[Od]:i.LEQUAL,[mp]:i.EQUAL,[_p]:i.GEQUAL,[gp]:i.GREATER,[xp]:i.NOTEQUAL};function le(P,b){if(b.type===Yi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ri||b.magFilter===dl||b.magFilter===Bo||b.magFilter===Bs||b.minFilter===ri||b.minFilter===dl||b.minFilter===Bo||b.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,pt[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,pt[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,pt[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,St[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ai||b.minFilter!==Bo&&b.minFilter!==Bs||b.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ue(P,b){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));let j=b.source,et=d.get(j);et===void 0&&(et={},d.set(j,et));let K=H(b);if(K!==P.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[K].usedTimes++;let Lt=et[P.__cacheKey];Lt!==void 0&&(et[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&M(b)),P.__cacheKey=K,P.__webglTexture=et[K].texture}return G}function Q(P,b,G){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let et=Ue(P,b),K=b.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+G);let Lt=n.get(K);if(K.version!==Lt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let gt=me.getPrimaries(me.workingColorSpace),wt=b.colorSpace===ps?null:me.getPrimaries(b.colorSpace),be=b.colorSpace===ps||gt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let it=x(b.image,!1,s.maxTextureSize);it=qe(b,it);let Et=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),Gt=w(b.internalFormat,Et,Vt,b.colorSpace,b.isVideoTexture);le(j,b);let Tt,ve=b.mipmaps,ie=b.isVideoTexture!==!0,Be=Lt.__version===void 0||et===!0,k=K.dataReady,dt=D(b,it);if(b.isDepthTexture)Gt=v(b.format===br,b.type),Be&&(ie?e.texStorage2D(i.TEXTURE_2D,1,Gt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Gt,it.width,it.height,0,Et,Vt,null));else if(b.isDataTexture)if(ve.length>0){ie&&Be&&e.texStorage2D(i.TEXTURE_2D,dt,Gt,ve[0].width,ve[0].height);for(let Z=0,tt=ve.length;Z<tt;Z++)Tt=ve[Z],ie?k&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Vt,Tt.data):e.texImage2D(i.TEXTURE_2D,Z,Gt,Tt.width,Tt.height,0,Et,Vt,Tt.data);b.generateMipmaps=!1}else ie?(Be&&e.texStorage2D(i.TEXTURE_2D,dt,Gt,it.width,it.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,Et,Vt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,it.width,it.height,0,Et,Vt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ie&&Be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Gt,ve[0].width,ve[0].height,it.depth);for(let Z=0,tt=ve.length;Z<tt;Z++)if(Tt=ve[Z],b.format!==oi)if(Et!==null)if(ie){if(k)if(b.layerUpdates.size>0){let yt=vd(Tt.width,Tt.height,b.format,b.type);for(let xt of b.layerUpdates){let jt=Tt.data.subarray(xt*yt/Tt.data.BYTES_PER_ELEMENT,(xt+1)*yt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,xt,Tt.width,Tt.height,1,Et,jt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,it.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Gt,Tt.width,Tt.height,it.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,it.depth,Et,Vt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Gt,Tt.width,Tt.height,it.depth,0,Et,Vt,Tt.data)}else{ie&&Be&&e.texStorage2D(i.TEXTURE_2D,dt,Gt,ve[0].width,ve[0].height);for(let Z=0,tt=ve.length;Z<tt;Z++)Tt=ve[Z],b.format!==oi?Et!==null?ie?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Gt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?k&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Vt,Tt.data):e.texImage2D(i.TEXTURE_2D,Z,Gt,Tt.width,Tt.height,0,Et,Vt,Tt.data)}else if(b.isDataArrayTexture)if(ie){if(Be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Gt,it.width,it.height,it.depth),k)if(b.layerUpdates.size>0){let Z=vd(it.width,it.height,b.format,b.type);for(let tt of b.layerUpdates){let yt=it.data.subarray(tt*Z/it.data.BYTES_PER_ELEMENT,(tt+1)*Z/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,Et,Vt,yt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Et,Vt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,it.width,it.height,it.depth,0,Et,Vt,it.data);else if(b.isData3DTexture)ie?(Be&&e.texStorage3D(i.TEXTURE_3D,dt,Gt,it.width,it.height,it.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Et,Vt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,it.width,it.height,it.depth,0,Et,Vt,it.data);else if(b.isFramebufferTexture){if(Be)if(ie)e.texStorage2D(i.TEXTURE_2D,dt,Gt,it.width,it.height);else{let Z=it.width,tt=it.height;for(let yt=0;yt<dt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Gt,Z,tt,0,Et,Vt,null),Z>>=1,tt>>=1}}else if(ve.length>0){if(ie&&Be){let Z=Ot(ve[0]);e.texStorage2D(i.TEXTURE_2D,dt,Gt,Z.width,Z.height)}for(let Z=0,tt=ve.length;Z<tt;Z++)Tt=ve[Z],ie?k&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Et,Vt,Tt):e.texImage2D(i.TEXTURE_2D,Z,Gt,Et,Vt,Tt);b.generateMipmaps=!1}else if(ie){if(Be){let Z=Ot(it);e.texStorage2D(i.TEXTURE_2D,dt,Gt,Z.width,Z.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Vt,it)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Et,Vt,it);m(b)&&p(j),Lt.__version=K.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ot(P,b,G){if(b.image.length!==6)return;let j=Ue(P,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let K=n.get(et);if(et.version!==K.__version||j===!0){e.activeTexture(i.TEXTURE0+G);let Lt=me.getPrimaries(me.workingColorSpace),gt=b.colorSpace===ps?null:me.getPrimaries(b.colorSpace),wt=b.colorSpace===ps||Lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let tt=0;tt<6;tt++)!be&&!it?Et[tt]=x(b.image[tt],!0,s.maxCubemapSize):Et[tt]=it?b.image[tt].image:b.image[tt],Et[tt]=qe(b,Et[tt]);let Vt=Et[0],Gt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),ve=w(b.internalFormat,Gt,Tt,b.colorSpace),ie=b.isVideoTexture!==!0,Be=K.__version===void 0||j===!0,k=et.dataReady,dt=D(b,Vt);le(i.TEXTURE_CUBE_MAP,b);let Z;if(be){ie&&Be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,ve,Vt.width,Vt.height);for(let tt=0;tt<6;tt++){Z=Et[tt].mipmaps;for(let yt=0;yt<Z.length;yt++){let xt=Z[yt];b.format!==oi?Gt!==null?ie?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,0,0,xt.width,xt.height,Gt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,ve,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,0,0,xt.width,xt.height,Gt,Tt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,ve,xt.width,xt.height,0,Gt,Tt,xt.data)}}}else{if(Z=b.mipmaps,ie&&Be){Z.length>0&&dt++;let tt=Ot(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,ve,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et[tt].width,Et[tt].height,Gt,Tt,Et[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ve,Et[tt].width,Et[tt].height,0,Gt,Tt,Et[tt].data);for(let yt=0;yt<Z.length;yt++){let jt=Z[yt].image[tt].image;ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,0,0,jt.width,jt.height,Gt,Tt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,ve,jt.width,jt.height,0,Gt,Tt,jt.data)}}else{ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Gt,Tt,Et[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ve,Gt,Tt,Et[tt]);for(let yt=0;yt<Z.length;yt++){let xt=Z[yt];ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,0,0,Gt,Tt,xt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,ve,Gt,Tt,xt.image[tt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=et.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Dt(P,b,G,j,et,K){let Lt=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),wt=w(G.internalFormat,Lt,gt,G.colorSpace),be=n.get(b),it=n.get(G);if(it.__renderTarget=b,!be.__hasExternalTextures){let Et=Math.max(1,b.width>>K),Vt=Math.max(1,b.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,wt,Et,Vt,b.depth,0,Lt,gt,null):e.texImage2D(et,K,wt,Et,Vt,0,Lt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ye(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,et,it.__webglTexture,0,_e(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,et,it.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(P,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let j=b.depthTexture,et=j&&j.isDepthTexture?j.type:null,K=v(b.stencilBuffer,et),Lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=_e(b);ye(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,K,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,P)}else{let j=b.textures;for(let et=0;et<j.length;et++){let K=j[et],Lt=r.convert(K.format,K.colorSpace),gt=r.convert(K.type),wt=w(K.internalFormat,Lt,gt,K.colorSpace),be=_e(b);G&&ye(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,wt,b.width,b.height):ye(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J(b.depthTexture,0);let et=j.__webglTexture,K=_e(b);if(b.depthTexture.format===mr)ye(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(b.depthTexture.format===br)ye(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function $t(P){let b=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=j}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ht(b.__webglFramebuffer,P)}else if(G){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),mt(b.__webglDepthbuffer[j],P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),mt(b.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(P,b,G){let j=n.get(P);b!==void 0&&Dt(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&$t(P)}function tn(P){let b=P.texture,G=n.get(P),j=n.get(b);P.addEventListener("dispose",R);let et=P.textures,K=P.isWebGLCubeRenderTarget===!0,Lt=et.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)G.__webglFramebuffer[gt][wt]=i.createFramebuffer()}else G.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)G.__webglFramebuffer[gt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let gt=0,wt=et.length;gt<wt;gt++){let be=n.get(et[gt]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<et.length;gt++){let wt=et[gt];G.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);let be=r.convert(wt.format,wt.colorSpace),it=r.convert(wt.type),Et=w(wt.internalFormat,be,it,wt.colorSpace,P.isXRRenderTarget===!0),Vt=_e(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Et,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),le(i.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)Dt(G.__webglFramebuffer[gt][wt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt);else Dt(G.__webglFramebuffer[gt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let gt=0,wt=et.length;gt<wt;gt++){let be=et[gt],it=n.get(be);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),le(i.TEXTURE_2D,be),Dt(G.__webglFramebuffer,P,be,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(be)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,j.__webglTexture),le(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)Dt(G.__webglFramebuffer[wt],P,b,i.COLOR_ATTACHMENT0,gt,wt);else Dt(G.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,gt,0);m(b)&&p(gt),e.unbindTexture()}P.depthBuffer&&$t(P)}function Me(P){let b=P.textures;for(let G=0,j=b.length;G<j;G++){let et=b[G];if(m(et)){let K=y(P),Lt=n.get(et).__webglTexture;e.bindTexture(K,Lt),p(K),e.unbindTexture()}}}let an=[],B=[];function ci(P){if(P.samples>0){if(ye(P)===!1){let b=P.textures,G=P.width,j=P.height,et=i.COLOR_BUFFER_BIT,K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(P),gt=b.length>1;if(gt)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[wt]);let be=n.get(b[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,G,j,0,0,G,j,et,i.NEAREST),l===!0&&(an.length=0,B.length=0,an.push(i.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(an.push(K),B.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[wt]);let be=n.get(b[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,be,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function _e(P){return Math.min(s.maxSamples,P.samples)}function ye(P){let b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function zt(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function qe(P,b){let G=P.colorSpace,j=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==vs&&G!==ps&&(me.getTransfer(G)===Le?(j!==oi||et!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=nt,this.setTextureCube=$,this.rebindTextures=ce,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=ci,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ye}function h1(i,t){function e(n,s=ps){let r,o=me.getTransfer(s);if(n===Ji)return i.UNSIGNED_BYTE;if(n===yh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cd)return i.BYTE;if(n===Rd)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===_h)return i.INT;if(n===Os)return i.UNSIGNED_INT;if(n===Yi)return i.FLOAT;if(n===co)return i.HALF_FLOAT;if(n===Id)return i.ALPHA;if(n===Dd)return i.RGB;if(n===oi)return i.RGBA;if(n===Ld)return i.LUMINANCE;if(n===Ud)return i.LUMINANCE_ALPHA;if(n===mr)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===kd)return i.RED;if(n===Mh)return i.RED_INTEGER;if(n===Nd)return i.RG;if(n===bh)return i.RG_INTEGER;if(n===Sh)return i.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ha)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===hc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===bc||n===Sc||n===wc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fd||n===Cc||n===Rc||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yc=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Cn=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},u1={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f1=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new li,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Vn({vertexShader:d1,fragmentShader:f1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new ba(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends _s{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Zc,m=e.getContextAttributes(),p=null,y=null,w=[],v=[],D=new At,A=null,R=new zn;R.viewport=new ze;let L=new zn;L.viewport=new ze;let M=[R,L],S=new Yc,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=w[Q];return ot===void 0&&(ot=new eo,w[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=w[Q];return ot===void 0&&(ot=new eo,w[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=w[Q];return ot===void 0&&(ot=new eo,w[Q]=ot),ot.getHandSpace()};function z(Q){let ot=v.indexOf(Q.inputSource);if(ot===-1)return;let Dt=w[ot];Dt!==void 0&&(Dt.update(Q.inputSource,Q.frame,c||o),Dt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let Q=0;Q<w.length;Q++){let ot=v[Q];ot!==null&&(v[Q]=null,w[Q].disconnect(ot))}U=null,W=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,Ue.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Si(f.framebufferWidth,f.framebufferHeight,{format:oi,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Dt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?br:mr,Dt=m.stencil?Mr:Os);let Ht={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Si(d.textureWidth,d.textureHeight,{format:oi,type:Ji,depthTexture:new wa(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(Q){for(let ot=0;ot<Q.removed.length;ot++){let Dt=Q.removed[ot],mt=v.indexOf(Dt);mt>=0&&(v[mt]=null,w[mt].disconnect(Dt))}for(let ot=0;ot<Q.added.length;ot++){let Dt=Q.added[ot],mt=v.indexOf(Dt);if(mt===-1){for(let $t=0;$t<w.length;$t++)if($t>=v.length){v.push(Dt),mt=$t;break}else if(v[$t]===null){v[$t]=Dt,mt=$t;break}if(mt===-1)break}let Ht=w[mt];Ht&&Ht.connect(Dt)}}let Y=new T,nt=new T;function $(Q,ot,Dt){Y.setFromMatrixPosition(ot.matrixWorld),nt.setFromMatrixPosition(Dt.matrixWorld);let mt=Y.distanceTo(nt),Ht=ot.projectionMatrix.elements,$t=Dt.projectionMatrix.elements,ce=Ht[14]/(Ht[10]-1),tn=Ht[14]/(Ht[10]+1),Me=(Ht[9]+1)/Ht[5],an=(Ht[9]-1)/Ht[5],B=(Ht[8]-1)/Ht[0],ci=($t[8]+1)/$t[0],_e=ce*B,ye=ce*ci,zt=mt/(-B+ci),qe=zt*-B;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(qe),Q.translateZ(zt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ht[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Ot=ce+zt,P=tn+zt,b=_e-qe,G=ye+(mt-qe),j=Me*tn/P*Ot,et=an*tn/P*Ot;Q.projectionMatrix.makePerspective(b,G,j,et,Ot,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function pt(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ot=Q.near,Dt=Q.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(Dt=x.depthFar)),S.near=L.near=R.near=ot,S.far=L.far=R.far=Dt,(U!==S.near||W!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,W=S.far),R.layers.mask=Q.layers.mask|2,L.layers.mask=Q.layers.mask|4,S.layers.mask=R.layers.mask|L.layers.mask;let mt=Q.parent,Ht=S.cameras;pt(S,mt);for(let $t=0;$t<Ht.length;$t++)pt(Ht[$t],mt);Ht.length===2?$(S,R,L):S.projectionMatrix.copy(R.projectionMatrix),St(Q,S,mt)};function St(Q,ot,Dt){Dt===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(Dt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Dc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Nt=null;function le(Q,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){let Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let mt=!1;Dt.length!==S.cameras.length&&(S.cameras.length=0,mt=!0);for(let $t=0;$t<Dt.length;$t++){let ce=Dt[$t],tn=null;if(f!==null)tn=f.getViewport(ce);else{let an=u.getViewSubImage(d,ce);tn=an.viewport,$t===0&&(t.setRenderTargetTextures(y,an.colorTexture,d.ignoreDepthValues?void 0:an.depthStencilTexture),t.setRenderTarget(y))}let Me=M[$t];Me===void 0&&(Me=new zn,Me.layers.enable($t),Me.viewport=new ze,M[$t]=Me),Me.matrix.fromArray(ce.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(ce.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(tn.x,tn.y,tn.width,tn.height),$t===0&&(S.matrix.copy(Me.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),mt===!0&&S.cameras.push(Me)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let $t=u.getDepthInformation(Dt[0]);$t&&$t.isValid&&$t.texture&&x.init(t,$t,s.renderState)}}for(let Dt=0;Dt<w.length;Dt++){let mt=v[Dt],Ht=w[Dt];mt!==null&&Ht!==void 0&&Ht.update(mt,ot,c||o)}Nt&&Nt(Q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let Ue=new Gd;Ue.setAnimationLoop(le),this.setAnimationLoop=function(Q){Nt=Q},this.dispose=function(){}}},Ds=new Rn,p1=new ke;function m1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),w=y.envMap,v=y.envMapRotation;w&&(m.envMap.value=w,Ds.copy(v),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(Ds)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){let v=w.program;n.uniformBlockBinding(y,v)}function c(y,w){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let D=w.program;n.updateUBOMapping(y,D);let A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){let w=u();y.__bindingPointIndex=w;let v=i.createBuffer(),D=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let w=s[y.id],v=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,R=v.length;A<R;A++){let L=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,S=L.length;M<S;M++){let U=L[M];if(f(U,A,M,D)===!0){let W=U.__offset,z=Array.isArray(U.value)?U.value:[U.value],H=0;for(let J=0;J<z.length;J++){let Y=z[J],nt=x(Y);typeof Y=="number"||typeof Y=="boolean"?(U.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,W+H,U.__data)):Y.isMatrix3?(U.__data[0]=Y.elements[0],U.__data[1]=Y.elements[1],U.__data[2]=Y.elements[2],U.__data[3]=0,U.__data[4]=Y.elements[3],U.__data[5]=Y.elements[4],U.__data[6]=Y.elements[5],U.__data[7]=0,U.__data[8]=Y.elements[6],U.__data[9]=Y.elements[7],U.__data[10]=Y.elements[8],U.__data[11]=0):(Y.toArray(U.__data,H),H+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,w,v,D){let A=y.value,R=w+"_"+v;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{let L=D[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return D[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(y){let w=y.uniforms,v=0,D=16;for(let R=0,L=w.length;R<L;R++){let M=Array.isArray(w[R])?w[R]:[w[R]];for(let S=0,U=M.length;S<U;S++){let W=M[S],z=Array.isArray(W.value)?W.value:[W.value];for(let H=0,J=z.length;H<J;H++){let Y=z[H],nt=x(Y),$=v%D,pt=$%nt.boundary,St=$+pt;v+=pt,St!==0&&D-St<nt.storage&&(v+=D-St),W.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=v,v+=nt.storage}}}let A=v%D;return A>0&&(v+=D-A),y.__size=v,y.__cache={},this}function x(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function m(y){let w=y.target;w.removeEventListener("dispose",m);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ea=class{constructor(t={}){let{canvas:e=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=di,this.toneMapping=gs,this.toneMappingExposure=1;let v=this,D=!1,A=0,R=0,L=null,M=-1,S=null,U=new ze,W=new ze,z=null,H=new he(0),J=0,Y=e.width,nt=e.height,$=1,pt=null,St=null,Nt=new ze(0,0,Y,nt),le=new ze(0,0,Y,nt),Ue=!1,Q=new oo,ot=!1,Dt=!1,mt=new ke,Ht=new ke,$t=new T,ce=new ze,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function an(){return L===null?$:1}let B=n;function ci(E,N){return e.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),B===null){let N="webgl2";if(B=ci(N,E),B===null)throw ci(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let _e,ye,zt,qe,Ot,P,b,G,j,et,K,Lt,gt,wt,be,it,Et,Vt,Gt,Tt,ve,ie,Be,k;function dt(){_e=new Dg(B),_e.init(),ie=new h1(B,_e),ye=new Tg(B,_e,t,ie),zt=new a1(B,_e),ye.reverseDepthBuffer&&d&&zt.buffers.depth.setReversed(!0),qe=new kg(B),Ot=new Zx,P=new c1(B,_e,zt,Ot,ye,ie,qe),b=new Cg(v),G=new Ig(v),j=new Hp(B),Be=new wg(B,j),et=new Lg(B,j,qe,Be),K=new Fg(B,et,j,qe),Gt=new Ng(B,ye,P),it=new Ag(Ot),Lt=new Yx(v,b,G,_e,ye,Be,it),gt=new m1(v,Ot),wt=new Jx,be=new n1(_e),Vt=new Sg(v,b,G,zt,K,f,l),Et=new r1(v,K,ye),k=new g1(B,qe,ye,zt),Tt=new Eg(B,_e,qe),ve=new Ug(B,_e,qe),qe.programs=Lt.programs,v.capabilities=ye,v.extensions=_e,v.properties=Ot,v.renderLists=wt,v.shadowMap=Et,v.state=zt,v.info=qe}dt();let Z=new $c(v,B);this.xr=Z,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=_e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(Y,nt,!1))},this.getSize=function(E){return E.set(Y,nt)},this.setSize=function(E,N,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,nt=N,e.width=Math.floor(E*$),e.height=Math.floor(N*$),q===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(Y*$,nt*$).floor()},this.setDrawingBufferSize=function(E,N,q){Y=E,nt=N,$=q,e.width=Math.floor(E*q),e.height=Math.floor(N*q),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(U)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,N,q,X){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,N,q,X),zt.viewport(U.copy(Nt).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,N,q,X){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,N,q,X),zt.scissor(W.copy(le).multiplyScalar($).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(E){zt.setScissorTest(Ue=E)},this.setOpaqueSort=function(E){pt=E},this.setTransparentSort=function(E){St=E},this.getClearColor=function(E){return E.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(E=!0,N=!0,q=!0){let X=0;if(E){let F=!1;if(L!==null){let st=L.texture.format;F=st===Sh||st===bh||st===Mh}if(F){let st=L.texture.type,_t=st===Ji||st===Os||st===so||st===Mr||st===yh||st===vh,Rt=Vt.getClearColor(),Pt=Vt.getClearAlpha(),qt=Rt.r,te=Rt.g,It=Rt.b;_t?(g[0]=qt,g[1]=te,g[2]=It,g[3]=Pt,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=qt,x[1]=te,x[2]=It,x[3]=Pt,B.clearBufferiv(B.COLOR,0,x))}else X|=B.COLOR_BUFFER_BIT}N&&(X|=B.DEPTH_BUFFER_BIT),q&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),wt.dispose(),be.dispose(),Ot.dispose(),b.dispose(),G.dispose(),K.dispose(),Be.dispose(),k.dispose(),Lt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",pu),Z.removeEventListener("sessionend",mu),Ts.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let E=qe.autoReset,N=Et.enabled,q=Et.autoUpdate,X=Et.needsUpdate,F=Et.type;dt(),qe.autoReset=E,Et.enabled=N,Et.autoUpdate=q,Et.needsUpdate=X,Et.type=F}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function jt(E){let N=E.target;N.removeEventListener("dispose",jt),nn(N)}function nn(E){Ln(E),Ot.remove(E)}function Ln(E){let N=Ot.get(E).programs;N!==void 0&&(N.forEach(function(q){Lt.releaseProgram(q)}),E.isShaderMaterial&&Lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,q,X,F,st){N===null&&(N=tn);let _t=F.isMesh&&F.matrixWorld.determinant()<0,Rt=Pf(E,N,q,X,F);zt.setMaterial(X,_t);let Pt=q.index,qt=1;if(X.wireframe===!0){if(Pt=et.getWireframeAttribute(q),Pt===void 0)return;qt=2}let te=q.drawRange,It=q.attributes.position,we=te.start*qt,Oe=(te.start+te.count)*qt;st!==null&&(we=Math.max(we,st.start*qt),Oe=Math.min(Oe,(st.start+st.count)*qt)),Pt!==null?(we=Math.max(we,0),Oe=Math.min(Oe,Pt.count)):It!=null&&(we=Math.max(we,0),Oe=Math.min(Oe,It.count));let Xe=Oe-we;if(Xe<0||Xe===1/0)return;Be.setup(F,X,Rt,q,Pt);let Xn,Te=Tt;if(Pt!==null&&(Xn=j.get(Pt),Te=ve,Te.setIndex(Xn)),F.isMesh)X.wireframe===!0?(zt.setLineWidth(X.wireframeLinewidth*an()),Te.setMode(B.LINES)):Te.setMode(B.TRIANGLES);else if(F.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),zt.setLineWidth(Ut*an()),F.isLineSegments?Te.setMode(B.LINES):F.isLineLoop?Te.setMode(B.LINE_LOOP):Te.setMode(B.LINE_STRIP)}else F.isPoints?Te.setMode(B.POINTS):F.isSprite&&Te.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Te.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Te.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ut=F._multiDrawStarts,Oi=F._multiDrawCounts,Ae=F._multiDrawCount,yi=Pt?j.get(Pt).bytesPerElement:1,js=Ot.get(X).currentProgram.getUniforms();for(let ei=0;ei<Ae;ei++)js.setValue(B,"_gl_DrawID",ei),Te.render(Ut[ei]/yi,Oi[ei])}else if(F.isInstancedMesh)Te.renderInstances(we,Xe,F.count);else if(q.isInstancedBufferGeometry){let Ut=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Oi=Math.min(q.instanceCount,Ut);Te.renderInstances(we,Xe,Oi)}else Te.render(we,Xe)};function Re(E,N,q){E.transparent===!0&&E.side===si&&E.forceSinglePass===!1?(E.side=Nn,E.needsUpdate=!0,Fo(E,N,q),E.side=xs,E.needsUpdate=!0,Fo(E,N,q),E.side=si):Fo(E,N,q)}this.compile=function(E,N,q=null){q===null&&(q=E),p=be.get(q),p.init(N),w.push(p),q.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==q&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let X=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let st=F.material;if(st)if(Array.isArray(st))for(let _t=0;_t<st.length;_t++){let Rt=st[_t];Re(Rt,q,F),X.add(Rt)}else Re(st,q,F),X.add(st)}),w.pop(),p=null,X},this.compileAsync=function(E,N,q=null){let X=this.compile(E,N,q);return new Promise(F=>{function st(){if(X.forEach(function(_t){Ot.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){F(E);return}setTimeout(st,10)}_e.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let _i=null;function Bi(E){_i&&_i(E)}function pu(){Ts.stop()}function mu(){Ts.start()}let Ts=new Gd;Ts.setAnimationLoop(Bi),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(E){_i=E,Z.setAnimationLoop(E),E===null?Ts.stop():Ts.start()},Z.addEventListener("sessionstart",pu),Z.addEventListener("sessionend",mu),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(N),N=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,L),p=be.get(E,w.length),p.init(N),w.push(p),Ht.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Q.setFromProjectionMatrix(Ht),Dt=this.localClippingEnabled,ot=it.init(this.clippingPlanes,Dt),m=wt.get(E,y.length),m.init(),y.push(m),Z.enabled===!0&&Z.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&ul(st,N,-1/0,v.sortObjects)}ul(E,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(pt,St),Me=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Me&&Vt.addToRenderList(m,E),this.info.render.frame++,ot===!0&&it.beginShadows();let q=p.state.shadowsArray;Et.render(q,E,N),ot===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let st=N.cameras;if(F.length>0)for(let _t=0,Rt=st.length;_t<Rt;_t++){let Pt=st[_t];xu(X,F,E,Pt)}Me&&Vt.render(E);for(let _t=0,Rt=st.length;_t<Rt;_t++){let Pt=st[_t];gu(m,E,Pt,Pt.viewport)}}else F.length>0&&xu(X,F,E,N),Me&&Vt.render(E),gu(m,E,N);L!==null&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(v,E,N),Be.resetDefaultState(),M=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],ot===!0&&it.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ul(E,N,q,X){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){X&&ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ht);let _t=K.update(E),Rt=E.material;Rt.visible&&m.push(E,_t,Rt,q,ce.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){let _t=K.update(E),Rt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ce.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ce.copy(_t.boundingSphere.center)),ce.applyMatrix4(E.matrixWorld).applyMatrix4(Ht)),Array.isArray(Rt)){let Pt=_t.groups;for(let qt=0,te=Pt.length;qt<te;qt++){let It=Pt[qt],we=Rt[It.materialIndex];we&&we.visible&&m.push(E,_t,we,q,ce.z,It)}}else Rt.visible&&m.push(E,_t,Rt,q,ce.z,null)}}let st=E.children;for(let _t=0,Rt=st.length;_t<Rt;_t++)ul(st[_t],N,q,X)}function gu(E,N,q,X){let F=E.opaque,st=E.transmissive,_t=E.transparent;p.setupLightsView(q),ot===!0&&it.setGlobalState(v.clippingPlanes,q),X&&zt.viewport(U.copy(X)),F.length>0&&No(F,N,q),st.length>0&&No(st,N,q),_t.length>0&&No(_t,N,q),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function xu(E,N,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Si(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?co:Ji,minFilter:Bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let st=p.state.transmissionRenderTarget[X.id],_t=X.viewport||U;st.setSize(_t.z,_t.w);let Rt=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor(H),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),Me&&Vt.render(q);let Pt=v.toneMapping;v.toneMapping=gs;let qt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ot===!0&&it.setGlobalState(v.clippingPlanes,X),No(E,q,X),P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st),_e.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let It=0,we=N.length;It<we;It++){let Oe=N[It],Xe=Oe.object,Xn=Oe.geometry,Te=Oe.material,Ut=Oe.group;if(Te.side===si&&Xe.layers.test(X.layers)){let Oi=Te.side;Te.side=Nn,Te.needsUpdate=!0,_u(Xe,q,X,Xn,Te,Ut),Te.side=Oi,Te.needsUpdate=!0,te=!0}}te===!0&&(P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st))}v.setRenderTarget(Rt),v.setClearColor(H,J),qt!==void 0&&(X.viewport=qt),v.toneMapping=Pt}function No(E,N,q){let X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,st=E.length;F<st;F++){let _t=E[F],Rt=_t.object,Pt=_t.geometry,qt=X===null?_t.material:X,te=_t.group;Rt.layers.test(q.layers)&&_u(Rt,N,q,Pt,qt,te)}}function _u(E,N,q,X,F,st){E.onBeforeRender(v,N,q,X,F,st),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(v,N,q,X,E,st),F.transparent===!0&&F.side===si&&F.forceSinglePass===!1?(F.side=Nn,F.needsUpdate=!0,v.renderBufferDirect(q,N,X,F,E,st),F.side=xs,F.needsUpdate=!0,v.renderBufferDirect(q,N,X,F,E,st),F.side=si):v.renderBufferDirect(q,N,X,F,E,st),E.onAfterRender(v,N,q,X,F,st)}function Fo(E,N,q){N.isScene!==!0&&(N=tn);let X=Ot.get(E),F=p.state.lights,st=p.state.shadowsArray,_t=F.state.version,Rt=Lt.getParameters(E,F.state,st,N,q),Pt=Lt.getProgramCacheKey(Rt),qt=X.programs;X.environment=E.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(E.isMeshStandardMaterial?G:b).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",jt),qt=new Map,X.programs=qt);let te=qt.get(Pt);if(te!==void 0){if(X.currentProgram===te&&X.lightsStateVersion===_t)return vu(E,Rt),te}else Rt.uniforms=Lt.getUniforms(E),E.onBeforeCompile(Rt,v),te=Lt.acquireProgram(Rt,Pt),qt.set(Pt,te),X.uniforms=Rt.uniforms;let It=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=it.uniform),vu(E,Rt),X.needsLights=Df(E),X.lightsStateVersion=_t,X.needsLights&&(It.ambientLightColor.value=F.state.ambient,It.lightProbe.value=F.state.probe,It.directionalLights.value=F.state.directional,It.directionalLightShadows.value=F.state.directionalShadow,It.spotLights.value=F.state.spot,It.spotLightShadows.value=F.state.spotShadow,It.rectAreaLights.value=F.state.rectArea,It.ltc_1.value=F.state.rectAreaLTC1,It.ltc_2.value=F.state.rectAreaLTC2,It.pointLights.value=F.state.point,It.pointLightShadows.value=F.state.pointShadow,It.hemisphereLights.value=F.state.hemi,It.directionalShadowMap.value=F.state.directionalShadowMap,It.directionalShadowMatrix.value=F.state.directionalShadowMatrix,It.spotShadowMap.value=F.state.spotShadowMap,It.spotLightMatrix.value=F.state.spotLightMatrix,It.spotLightMap.value=F.state.spotLightMap,It.pointShadowMap.value=F.state.pointShadowMap,It.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=te,X.uniformsList=null,te}function yu(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=xr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function vu(E,N){let q=Ot.get(E);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Pf(E,N,q,X,F){N.isScene!==!0&&(N=tn),P.resetTextureUnits();let st=N.fog,_t=X.isMeshStandardMaterial?N.environment:null,Rt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:vs,Pt=(X.isMeshStandardMaterial?G:b).get(X.envMap||_t),qt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,te=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!q.morphAttributes.position,we=!!q.morphAttributes.normal,Oe=!!q.morphAttributes.color,Xe=gs;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Xe=v.toneMapping);let Xn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Te=Xn!==void 0?Xn.length:0,Ut=Ot.get(X),Oi=p.state.lights;if(ot===!0&&(Dt===!0||E!==S)){let hi=E===S&&X.id===M;it.setState(X,E,hi)}let Ae=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Oi.state.version||Ut.outputColorSpace!==Rt||F.isBatchedMesh&&Ut.batching===!1||!F.isBatchedMesh&&Ut.batching===!0||F.isBatchedMesh&&Ut.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ut.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ut.instancing===!1||!F.isInstancedMesh&&Ut.instancing===!0||F.isSkinnedMesh&&Ut.skinning===!1||!F.isSkinnedMesh&&Ut.skinning===!0||F.isInstancedMesh&&Ut.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ut.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ut.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ut.instancingMorph===!1&&F.morphTexture!==null||Ut.envMap!==Pt||X.fog===!0&&Ut.fog!==st||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==it.numPlanes||Ut.numIntersection!==it.numIntersection)||Ut.vertexAlphas!==qt||Ut.vertexTangents!==te||Ut.morphTargets!==It||Ut.morphNormals!==we||Ut.morphColors!==Oe||Ut.toneMapping!==Xe||Ut.morphTargetsCount!==Te)&&(Ae=!0):(Ae=!0,Ut.__version=X.version);let yi=Ut.currentProgram;Ae===!0&&(yi=Fo(X,N,F));let js=!1,ei=!1,Xr=!1,Ye=yi.getUniforms(),Ii=Ut.uniforms;if(zt.useProgram(yi.program)&&(js=!0,ei=!0,Xr=!0),X.id!==M&&(M=X.id,ei=!0),js||S!==E){zt.buffers.depth.getReversed()?(mt.copy(E.projectionMatrix),Sp(mt),wp(mt),Ye.setValue(B,"projectionMatrix",mt)):Ye.setValue(B,"projectionMatrix",E.projectionMatrix),Ye.setValue(B,"viewMatrix",E.matrixWorldInverse);let os=Ye.map.cameraPosition;os!==void 0&&os.setValue(B,$t.setFromMatrixPosition(E.matrixWorld)),ye.logarithmicDepthBuffer&&Ye.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ye.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,ei=!0,Xr=!0)}if(F.isSkinnedMesh){Ye.setOptional(B,F,"bindMatrix"),Ye.setOptional(B,F,"bindMatrixInverse");let hi=F.skeleton;hi&&(hi.boneTexture===null&&hi.computeBoneTexture(),Ye.setValue(B,"boneTexture",hi.boneTexture,P))}F.isBatchedMesh&&(Ye.setOptional(B,F,"batchingTexture"),Ye.setValue(B,"batchingTexture",F._matricesTexture,P),Ye.setOptional(B,F,"batchingIdTexture"),Ye.setValue(B,"batchingIdTexture",F._indirectTexture,P),Ye.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&Ye.setValue(B,"batchingColorTexture",F._colorsTexture,P));let Yr=q.morphAttributes;if((Yr.position!==void 0||Yr.normal!==void 0||Yr.color!==void 0)&&Gt.update(F,q,yi),(ei||Ut.receiveShadow!==F.receiveShadow)&&(Ut.receiveShadow=F.receiveShadow,Ye.setValue(B,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ii.envMap.value=Pt,Ii.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(Ii.envMapIntensity.value=N.environmentIntensity),ei&&(Ye.setValue(B,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&If(Ii,Xr),st&&X.fog===!0&&gt.refreshFogUniforms(Ii,st),gt.refreshMaterialUniforms(Ii,X,$,nt,p.state.transmissionRenderTarget[E.id]),xr.upload(B,yu(Ut),Ii,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(xr.upload(B,yu(Ut),Ii,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ye.setValue(B,"center",F.center),Ye.setValue(B,"modelViewMatrix",F.modelViewMatrix),Ye.setValue(B,"normalMatrix",F.normalMatrix),Ye.setValue(B,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let hi=X.uniformsGroups;for(let os=0,as=hi.length;os<as;os++){let Mu=hi[os];k.update(Mu,yi),k.bind(Mu,yi)}}return yi}function If(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Df(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,N,q){Ot.get(E.texture).__webglTexture=N,Ot.get(E.depthTexture).__webglTexture=q;let X=Ot.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let q=Ot.get(E);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,q=0){L=E,A=N,R=q;let X=!0,F=null,st=!1,_t=!1;if(E){let Pt=Ot.get(E);if(Pt.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(B.FRAMEBUFFER,null),X=!1;else if(Pt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Pt.__hasExternalTextures)P.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(Pt.__boundDepthTexture!==It){if(It!==null&&Ot.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let qt=E.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(_t=!0);let te=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(te[N])?F=te[N][q]:F=te[N],st=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?F=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(te)?F=te[q]:F=te,U.copy(E.viewport),W.copy(E.scissor),z=E.scissorTest}else U.copy(Nt).multiplyScalar($).floor(),W.copy(le).multiplyScalar($).floor(),z=Ue;if(zt.bindFramebuffer(B.FRAMEBUFFER,F)&&X&&zt.drawBuffers(E,F),zt.viewport(U),zt.scissor(W),zt.setScissorTest(z),st){let Pt=Ot.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pt.__webglTexture,q)}else if(_t){let Pt=Ot.get(E.texture),qt=N||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.__webglTexture,q||0,qt)}M=-1},this.readRenderTargetPixels=function(E,N,q,X,F,st,_t){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){zt.bindFramebuffer(B.FRAMEBUFFER,Rt);try{let Pt=E.texture,qt=Pt.format,te=Pt.type;if(!ye.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-X&&q>=0&&q<=E.height-F&&B.readPixels(N,q,X,F,ie.convert(qt),ie.convert(te),st)}finally{let Pt=L!==null?Ot.get(L).__webglFramebuffer:null;zt.bindFramebuffer(B.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,N,q,X,F,st,_t){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){let Pt=E.texture,qt=Pt.format,te=Pt.type;if(!ye.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-X&&q>=0&&q<=E.height-F){zt.bindFramebuffer(B.FRAMEBUFFER,Rt);let It=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.bufferData(B.PIXEL_PACK_BUFFER,st.byteLength,B.STREAM_READ),B.readPixels(N,q,X,F,ie.convert(qt),ie.convert(te),0);let we=L!==null?Ot.get(L).__webglFramebuffer:null;zt.bindFramebuffer(B.FRAMEBUFFER,we);let Oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await bp(B,Oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,st),B.deleteBuffer(It),B.deleteSync(Oe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,q=0){E.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let X=Math.pow(2,-q),F=Math.floor(E.image.width*X),st=Math.floor(E.image.height*X),_t=N!==null?N.x:0,Rt=N!==null?N.y:0;P.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,_t,Rt,F,st),zt.unbindTexture()},this.copyTextureToTexture=function(E,N,q=null,X=null,F=0){E.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],N=arguments[2],F=arguments[3]||0,q=null);let st,_t,Rt,Pt,qt,te,It,we,Oe,Xe=E.isCompressedTexture?E.mipmaps[F]:E.image;q!==null?(st=q.max.x-q.min.x,_t=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,qt=q.min.y,te=q.isBox3?q.min.z:0):(st=Xe.width,_t=Xe.height,Rt=Xe.depth||1,Pt=0,qt=0,te=0),X!==null?(It=X.x,we=X.y,Oe=X.z):(It=0,we=0,Oe=0);let Xn=ie.convert(N.format),Te=ie.convert(N.type),Ut;N.isData3DTexture?(P.setTexture3D(N,0),Ut=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Ut=B.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Ut=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let Oi=B.getParameter(B.UNPACK_ROW_LENGTH),Ae=B.getParameter(B.UNPACK_IMAGE_HEIGHT),yi=B.getParameter(B.UNPACK_SKIP_PIXELS),js=B.getParameter(B.UNPACK_SKIP_ROWS),ei=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Xe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Pt),B.pixelStorei(B.UNPACK_SKIP_ROWS,qt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,te);let Xr=E.isDataArrayTexture||E.isData3DTexture,Ye=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Ii=Ot.get(E),Yr=Ot.get(N),hi=Ot.get(Ii.__renderTarget),os=Ot.get(Yr.__renderTarget);zt.bindFramebuffer(B.READ_FRAMEBUFFER,hi.__webglFramebuffer),zt.bindFramebuffer(B.DRAW_FRAMEBUFFER,os.__webglFramebuffer);for(let as=0;as<Rt;as++)Xr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,F,te+as),E.isDepthTexture?(Ye&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(N).__webglTexture,F,Oe+as),B.blitFramebuffer(Pt,qt,st,_t,It,we,st,_t,B.DEPTH_BUFFER_BIT,B.NEAREST)):Ye?B.copyTexSubImage3D(Ut,F,It,we,Oe+as,Pt,qt,st,_t):B.copyTexSubImage2D(Ut,F,It,we,Oe+as,Pt,qt,st,_t);zt.bindFramebuffer(B.READ_FRAMEBUFFER,null),zt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ye?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Ut,F,It,we,Oe,st,_t,Rt,Xn,Te,Xe.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Ut,F,It,we,Oe,st,_t,Rt,Xn,Xe.data):B.texSubImage3D(Ut,F,It,we,Oe,st,_t,Rt,Xn,Te,Xe):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,It,we,st,_t,Xn,Te,Xe.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,It,we,Xe.width,Xe.height,Xn,Xe.data):B.texSubImage2D(B.TEXTURE_2D,F,It,we,st,_t,Xn,Te,Xe);B.pixelStorei(B.UNPACK_ROW_LENGTH,Oi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae),B.pixelStorei(B.UNPACK_SKIP_PIXELS,yi),B.pixelStorei(B.UNPACK_SKIP_ROWS,js),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ei),F===0&&N.generateMipmaps&&B.generateMipmap(Ut),zt.unbindTexture()},this.copyTextureToTexture3D=function(E,N,q=null,X=null,F=0){return E.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,q,X,F)},this.initRenderTarget=function(E){Ot.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),zt.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,zt.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Ar=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ta=class extends li{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ai,h=ai,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new At:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new T,s=[],r=[],o=[],a=new T,l=new ke;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(An(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(An(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ao=class extends pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jc=class extends ao{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ra=new T,Hl=new Th,Gl=new Th,Wl=new Th,Kc=class extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),c=ra);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Hl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Gl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Wl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Gl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Wl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Hl.calc(l),Gl.calc(l),Wl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function x1(i,t){let e=1-i;return e*e*t}function _1(i,t){return 2*(1-i)*i*t}function y1(i,t){return i*i*t}function no(i,t,e,n){return x1(i,t)+_1(i,e)+y1(i,n)}function v1(i,t){let e=1-i;return e*e*e*t}function M1(i,t){let e=1-i;return 3*e*e*i*t}function b1(i,t){return 3*(1-i)*i*i*t}function S1(i,t){return i*i*i*t}function io(i,t,e,n,s){return v1(i,t)+M1(i,e)+b1(i,n)+S1(i,s)}var Aa=class extends pi{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(t,s.x,r.x,o.x,a.x),io(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qc=class extends pi{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(t,s.x,r.x,o.x,a.x),io(t,s.y,r.y,o.y,a.y),io(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends pi{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jc=class extends pi{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends pi{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(no(t,s.x,r.x,o.x),no(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},th=class extends pi{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(no(t,s.x,r.x,o.x),no(t,s.y,r.y,o.y),no(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Md(a,l.x,c.x,h.x,u.x),Md(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},bd=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Kc,CubicBezierCurve:Aa,CubicBezierCurve3:Qc,EllipseCurve:ao,LineCurve:Ca,LineCurve3:jc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:th,SplineCurve:Pa}),eh=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new bd[s.type]().fromJSON(s))}return this}},nh=class extends eh{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ca(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ra(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Aa(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ao(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ih=class i extends Pn{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=An(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new T,d=new At,f=new T,g=new T,x=new T,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){let w=n+y*h*s,v=Math.sin(w),D=Math.cos(w);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*v,u.y=t[A].y,u.z=t[A].x*D,o.push(u.x,u.y,u.z),d.x=y/e,d.y=A/(t.length-1),a.push(d.x,d.y);let R=l[3*A+0]*v,L=l[3*A+1],M=l[3*A+0]*D;c.push(R,L,M)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let v=w+y*t.length,D=v,A=v+t.length,R=v+t.length+1,L=v+1;r.push(D,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ia=class i extends ih{constructor(t=1,e=1,n=4,s=8){let r=new nh;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Da=class i extends Pn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function y(){let v=new T,D=new T,A=0,R=(e-t)/n;for(let L=0;L<=r;L++){let M=[],S=L/r,U=S*(e-t)+t;for(let W=0;W<=s;W++){let z=W/s,H=z*l+a,J=Math.sin(H),Y=Math.cos(H);D.x=U*J,D.y=-S*n+m,D.z=U*Y,u.push(D.x,D.y,D.z),v.set(J,R,Y).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-S),M.push(g++)}x.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let S=x[M][L],U=x[M+1][L],W=x[M+1][L+1],z=x[M][L+1];(t>0||M!==0)&&(h.push(S,U,z),A+=3),(e>0||M!==r-1)&&(h.push(U,W,z),A+=3)}c.addGroup(p,A,0),p+=A}function w(v){let D=g,A=new At,R=new T,L=0,M=v===!0?t:e,S=v===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let U=g;for(let W=0;W<=s;W++){let H=W/s*l+a,J=Math.cos(H),Y=Math.sin(H);R.x=M*Y,R.y=m*S,R.z=M*J,u.push(R.x,R.y,R.z),d.push(0,S,0),A.x=J*.5+.5,A.y=Y*.5*S+.5,f.push(A.x,A.y),g++}for(let W=0;W<s;W++){let z=D+W,H=U+W;v===!0?h.push(H,H+1,z):h.push(H+1,H,z),L+=3}c.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lo=class i extends Pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new T,d=new T,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],w=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let A=D/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+v,1-w),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let w=h[p][y+1],v=h[p][y],D=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(w,v,A),(p!==n-1||l<Math.PI)&&f.push(v,D,A)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function oa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function w1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sh=class extends Cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Au:r=t,a=2*e-n;break;case Cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Au:o=t,l=2*n-e;break;case Cu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let D=0;D!==a;++D)r[D]=p*o[h+D]+y*o[c+D]+w*o[l+D]+v*o[u+D];return r}},rh=class extends Cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},oh=class extends Cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oa(e,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oa(t.times,Array),values:oa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case fl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&w1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Ic;var Vs=class extends wi{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=da;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends wi{};ah.prototype.ValueTypeName="color";var lh=class extends wi{};lh.prototype.ValueTypeName="number";var ch=class extends Cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)un.slerpFlat(r,0,o,c-a,o,c,l);return r}},La=class extends wi{InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends wi{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=da;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends wi{};hh.prototype.ValueTypeName="vector";var uh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},E1=new uh,dh=class{constructor(t){this.manager=t!==void 0?t:E1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var fh=class extends Zn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var ql=new ke,Sd=new T,wd=new T,ph=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oo,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wd),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mh=class extends ph{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends fh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.target=new Zn,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ah="\\[\\]\\.:\\/",T1=new RegExp("["+Ah+"]","g"),Ch="[^"+Ah+"]",A1="[^"+Ah.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",Ch),R1=/(WCOD+)?/.source.replace("WCOD",A1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),D1=new RegExp("^"+C1+R1+P1+I1+"$"),L1=["material","materials","bones","map"],gh=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T1,"")}static parseTrackName(t){let e=D1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=gh;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var C=(i,t,e,n=1)=>[i,t,e,n],Fe=(i,t)=>[i[0],i[1],i[2],t],Qi=(i,t)=>[i[0]*t,i[1]*t,i[2]*t,i[3]],Ve=(i,t,e)=>(e=Math.max(0,Math.min(1,e)),[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e,i[3]+(t[3]-i[3])*e]),O_=C(1,1,1),z_=C(.08,.06,.12);var Ir=Math.PI/180,Jt={stencil:1,outlineScale:1,res:new At(1920,1080)},U1=`
#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vN;
varying vec3 vV;
void main() {
  #include <beginnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <project_vertex>
  #include <worldpos_vertex>
  #include <shadowmap_vertex>
  vN = normalize(transformedNormal);
  vV = -mvPosition.xyz;
}`,k1=`
uniform vec3 uColor;
uniform vec3 uShade;
uniform vec3 uAmbient;
uniform vec3 uLightCol;
uniform float uRim;
uniform float uFade;
uniform float uFlash;
uniform vec4 uTint;
varying vec3 vN;
varying vec3 vV;
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
float dither4(vec2 p){
  int x = int(mod(p.x, 4.0)); int y = int(mod(p.y, 4.0));
  int i = x * 4 + y;
  float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
  return m[i] / 16.0;
}
void main() {
  if (uFade > 0.001 && dither4(gl_FragCoord.xy) - uFade < 0.0) discard;
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 l = vec3(0.0, 1.0, 0.0);
  #if NUM_DIR_LIGHTS > 0
    l = directionalLights[0].direction;
  #endif
  vec3 v = normalize(vV);
  float ndl = dot(n, l) * 0.5 + 0.5;
  float sh = getShadowMask();
  float lit = smoothstep(0.46, 0.54, ndl) * smoothstep(0.25, 0.65, sh);
  vec3 albedo = uColor;
  vec3 shade = albedo * uShade;
  vec3 col = mix(shade, albedo, lit) * mix(vec3(1.0), uLightCol, 0.5);
  col += albedo * uAmbient * 0.18;
  float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0);
  col += smoothstep(0.45, 0.6, rim) * uRim * (0.35 + 0.65 * lit);
  col = mix(col, uTint.rgb * (0.55 + 0.45 * lit) + col * 0.35, uTint.a);
  col = mix(col, vec3(1.0), uFlash);
  gl_FragColor = vec4(col, 1.0);
}`,N1=`
uniform float uWidth;
uniform vec2 uRes;
uniform float uScale;
#ifdef MERGED
attribute vec3 outDir;
#endif
void main() {
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #ifdef MERGED
    vec3 dirW = mat3(modelMatrix) * outDir;
  #else
    vec3 dirObj = position;
    if (dot(dirObj, dirObj) < 1e-8) dirObj = normal;
    dirObj = normalize(normalize(dirObj) * 0.85 + normal * 0.15);
    vec3 dirW = mat3(modelMatrix) * dirObj;
  #endif
  vec3 dirV = mat3(viewMatrix) * dirW;
  vec2 dirNdc = mat2(projectionMatrix[0].xy, projectionMatrix[1].xy) * dirV.xy;
  vec2 dirPix = dirNdc * uRes;
  float len = length(dirPix);
  dirPix = len > 1e-6 ? dirPix / len : vec2(0.0);
  float px = uWidth * 80.0 * uScale * (uRes.y / 1080.0);
  clip.xy += dirPix * px * 2.0 / uRes * clip.w;
  gl_Position = clip;
  if (uWidth <= 0.0001) gl_Position = vec4(0.0, 0.0, -10.0, 1.0);
}`,F1=`
uniform vec3 uInk;
uniform float uFade;
float dither4(vec2 p){
  int x = int(mod(p.x, 4.0)); int y = int(mod(p.y, 4.0));
  int i = x * 4 + y;
  float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
  return m[i] / 16.0;
}
void main(){
  if (uFade > 0.001 && dither4(gl_FragCoord.xy) - uFade < 0.0) discard;
  gl_FragColor = vec4(uInk, 1.0);
}`,Zd={ambient:new T(.75,.68,.72),color:new T(1.15,1.0925,.989)},uo={uRes:{value:Jt.res},uScale:{value:1},uAmbient:{value:Zd.ambient},uLightCol:{value:Zd.color}};function jd(i,t,e){let n=new Vn({uniforms:wh.merge([ht.lights,{uColor:{value:new T(i[0],i[1],i[2])},uShade:{value:new T(.7,.64,.82)},uRim:{value:.35},uFade:{value:0},uFlash:{value:0},uTint:{value:new ze(0,0,0,0)}}]),vertexShader:U1,fragmentShader:k1,lights:!0});return n.uniforms.uAmbient=uo.uAmbient,n.uniforms.uLightCol=uo.uLightCol,n.stencilWrite=!0,n.stencilRef=t&255,n.stencilFunc=Sr,n.stencilZPass=Na,n.stencilFail=fi,n.stencilZFail=fi,n.userData.toon=!0,n.userData.color=i,n.userData.outlineW=e,n.userData.stencil=t,e>1e-4&&(n.userData.outline=Ih(e,t)),n}var Rh=new Map;function Ih(i,t,e=!1,n=!1){let s=Math.round(i*1e3)+":"+t+":"+e;if(!n&&Rh.has(s))return Rh.get(s);let r=new Vn({uniforms:{uWidth:{value:i},uRes:uo.uRes,uScale:uo.uScale,uInk:{value:new T(.13,.09,.12)},uFade:{value:0}},vertexShader:N1,fragmentShader:F1,side:Nn,defines:e?{MERGED:1}:{}});return r.stencilWrite=!0,r.stencilRef=t&255,r.stencilFunc=Bd,r.stencilFail=fi,r.stencilZFail=fi,r.stencilZPass=fi,r.userData.outlineMat=!0,n||Rh.set(s,r),r}function fo(i){uo.uScale.value=i}var $d=new Map;function lt(i,t=.035){let e=i.map(s=>Math.round(s*255)).join(",")+"|"+Jt.stencil+"|"+Math.round(t*1e3),n=$d.get(e);return n||(n=jd(i,Jt.stencil,t),$d.set(e,n)),n}function tf(i,t,e){let n=jd(i,e,0);return t>1e-4&&(n.userData.outline=Ih(t,e,!1,!0)),n}var Jd=new Map;function Ke(i){let t=i.map(n=>Math.round(n*255)).join(","),e=Jd.get(t);return e||(e=Dr(i),Jd.set(t,e)),e}function Dr(i){return new ys({color:new he(i[0],i[1],i[2]),transparent:!0,opacity:i[3]??1,vertexColors:!0,depthWrite:!1,side:si})}function po(i){let t=i.attributes.position.count,e=new Float32Array(t*4).fill(1);return i.setAttribute("color",new fn(e,4)),i}var Ft={};Ft.sphere=po(new lo(.5,28,18));Ft.sphereLo=po(new lo(.5,14,10));Ft.cube=po(new zs(1,1,1));Ft.cylinder=po(new Da(.5,.5,2,28));Ft.capsule=po(new Ia(.5,1,8,18));function bs(i,t,e){let n=new Pn;return n.setAttribute("position",new Ne(i.flat(),3)),n.setAttribute("color",new Ne(t.flat(),4)),n.setIndex(e),n.computeVertexNormals(),n}Ft.build=bs;Ft.quad=bs([[-.5,0,-.5],[-.5,0,.5],[.5,0,.5],[.5,0,-.5]],[[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1]],[0,1,2,0,2,3]);{let i=Ft.quad,t=new Float32Array([0,0,0,1,1,1,1,0]);i.setAttribute("uv",new fn(t,2))}Ft.disc=(()=>{let t=[[0,0,0]],e=[[1,1,1,1]],n=[];for(let s=0;s<=40;s++){let r=s*Math.PI*2/40;t.push([Math.cos(r)*.5,0,Math.sin(r)*.5]),e.push([1,1,1,0]),s>0&&n.push(0,s+1,s)}return bs(t,e,n)})();Ft.filledDisc=(()=>{let t=[[0,0,0]],e=[[1,1,1,1]],n=[];for(let s=0;s<48;s++){let r=s*Math.PI*2/48,o=[Math.cos(r),0,Math.sin(r)];t.push([o[0]*.4,0,o[2]*.4]),e.push([1,1,1,1]),t.push([o[0]*.5,0,o[2]*.5]),e.push([1,1,1,0])}for(let s=0;s<48;s++){let r=1+s*2,o=r+1,a=1+(s+1)%48*2,l=a+1;n.push(0,a,r,r,a,l,r,l,o)}return bs(t,e,n)})();function Dh(i,t,e){let n=[],s=[],r=[];for(let o=0;o<=e;o++){let a=o*Math.PI*2/e,l=[Math.cos(a),0,Math.sin(a)];if(n.push([l[0]*i,0,l[2]*i],[l[0]*t,0,l[2]*t]),s.push([1,1,1,1],[1,1,1,1]),o>0){let c=o*2;r.push(c-2,c,c-1,c-1,c,c+1)}}return bs(n,s,r)}Ft.ring=Dh(.4,.5,48);Ft.arrow=bs([[-.16,0,.05],[-.16,0,.82],[.16,0,.82],[.16,0,.05],[-.38,0,.82],[0,0,1],[.38,0,.82]],[[1,1,1,.15],[1,1,1,.8],[1,1,1,.8],[1,1,1,.15],[1,1,1,.9],[1,1,1,.9],[1,1,1,.9]],[0,1,2,0,2,3,4,5,6]);Ft.cone=(()=>{let t=[],e=[],n=[];for(let r=0;r<14;r++){let o=r*Math.PI*2/14,a=(r+1)*Math.PI*2/14,l=t.length;t.push([Math.cos(o)*.5,0,Math.sin(o)*.5],[0,1,0],[Math.cos(a)*.5,0,Math.sin(a)*.5]),e.push([1,1,1,1],[1,1,1,1],[1,1,1,1]),n.push(l,l+1,l+2)}return bs(t,e,n)})();var vn=class{constructor(t){this.s=t>>>0||1}nextU(){let t=this.s;return t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,this.s=t,t}next(t,e){return e===void 0&&(e=t,t=0),t+Math.floor(this.double()*(e-t))}double(){return this.nextU()%1000000007/1000000007}},Ph=new Map;function Ba(i){if(Ph.has(i))return Ph.get(i);let t=new vn(i*7919+13),e=[[0,1,0],[0,-1,0],[-1,0,0],[1,0,0],[0,0,1],[0,0,-1]],n=[0,4,3,0,3,5,0,5,2,0,2,4,1,3,4,1,5,3,1,2,5,1,4,2];for(let r=0;r<2;r++){let o=new Map,a=[],l=(c,h)=>{let u=c<h?c*1e5+h:h*1e5+c;if(o.has(u))return o.get(u);let d=[(e[c][0]+e[h][0])/2,(e[c][1]+e[h][1])/2,(e[c][2]+e[h][2])/2],f=Math.hypot(...d);return e.push([d[0]/f,d[1]/f,d[2]/f]),o.set(u,e.length-1),e.length-1};for(let c=0;c<n.length;c+=3){let h=n[c],u=n[c+1],d=n[c+2],f=l(h,u),g=l(u,d),x=l(d,h);a.push(h,f,x,u,g,f,d,x,g,f,g,x)}n=a}e=e.map(r=>{let o=.82+t.double()*.3,a=[r[0]*o,r[1]*o,r[2]*o];return a[1]<0&&(a[1]*=.25),a});let s=bs(e,e.map(()=>[1,1,1,1]),n);return Ph.set(i,s),s}var Kd=new Rn;function Gs(i,t){t&&i.rotation.set(t[0]*Ir,t[1]*Ir,t[2]*Ir,"YXZ")}function Lh(i,t,e,n=new un){return Kd.set(i*Ir,t*Ir,e*Ir,"YXZ"),n.setFromEuler(Kd)}function B1(i,t){let e=t.userData&&t.userData.outline;if(!e)return;let n=new ln(i.geometry,e);n.renderOrder=10,n.castShadow=!1,n.receiveShadow=!1,n.userData.isOutline=!0,n.raycast=()=>{},i.add(n)}function ee(i,t,e,n,s,r){let o=new ln(i,s);e&&o.position.set(e[0],e[1],e[2]),n&&(typeof n=="number"?o.scale.setScalar(n):o.scale.set(n[0],n[1],n[2])),Gs(o,r);let a=s.userData&&s.userData.toon;return o.castShadow=!!a,o.receiveShadow=!!a,a||(o.renderOrder=20),B1(o,s),t&&t.add(o),o}var O1={Sphere:"sphere",Cube:"cube",Cylinder:"cylinder",Capsule:"capsule"};function V(i,t,e,n,s,r){return ee(Ft[O1[i]],t,e,n,s,r)}function sn(i){i.traverse(t=>{t.isMesh&&(t.castShadow=!1,t.receiveShadow=!1)})}function Kt(i,t,e){let n=new Cn;return e&&(n.name=e),t&&n.position.set(t[0],t[1],t[2]),i&&i.add(n),n}function en(i){i&&i.parent&&i.parent.remove(i)}var Ms=new T,Ei=new T,Qd=new Yt;function Li(i,t=!0,e=!0){i.updateMatrixWorld(!0);let n=new ke().copy(i.matrixWorld).invert(),s=new Map,r=[];i.traverse(o=>{if(!o.isMesh||o.userData.isOutline||!(o.material.userData&&o.material.userData.toon)||o.userData.noMerge)return;let a=s.get(o.material);a||(a=[],s.set(o.material,a)),a.push(o),r.push(o)});for(let[o,a]of s){let l=0,c=0;for(let y of a)l+=y.geometry.attributes.position.count,c+=y.geometry.index?y.geometry.index.count:y.geometry.attributes.position.count;let h=new Float32Array(l*3),u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Uint32Array(c),g=0,x=0;for(let y of a){let w=new ke().multiplyMatrices(n,y.matrixWorld);Qd.getNormalMatrix(w);let v=y.geometry,D=v.attributes.position,A=v.attributes.normal;for(let L=0;L<D.count;L++){Ms.fromBufferAttribute(D,L),Ei.fromBufferAttribute(A,L);let M=Ms.x,S=Ms.y,U=Ms.z;M*M+S*S+U*U<1e-8&&(M=Ei.x,S=Ei.y,U=Ei.z);let W=Math.hypot(M,S,U)||1,z=M/W*.85+Ei.x*.15,H=S/W*.85+Ei.y*.15,J=U/W*.85+Ei.z*.15,Y=Math.hypot(z,H,J)||1;z/=Y,H/=Y,J/=Y;let nt=w.elements;d[(g+L)*3]=nt[0]*z+nt[4]*H+nt[8]*J,d[(g+L)*3+1]=nt[1]*z+nt[5]*H+nt[9]*J,d[(g+L)*3+2]=nt[2]*z+nt[6]*H+nt[10]*J,Ms.applyMatrix4(w),Ei.applyMatrix3(Qd).normalize(),h.set([Ms.x,Ms.y,Ms.z],(g+L)*3),u.set([Ei.x,Ei.y,Ei.z],(g+L)*3)}let R=w.determinant()<0;if(v.index){let L=v.index.array;for(let M=0;M<L.length;M+=3)R?(f[x++]=L[M]+g,f[x++]=L[M+2]+g,f[x++]=L[M+1]+g):(f[x++]=L[M]+g,f[x++]=L[M+1]+g,f[x++]=L[M+2]+g)}else for(let L=0;L<D.count;L++)f[x++]=g+L;g+=D.count}let m=new Pn;m.setAttribute("position",new fn(h,3)),m.setAttribute("normal",new fn(u,3)),m.setAttribute("outDir",new fn(d,3)),m.setIndex(new fn(f,1)),m.computeBoundingSphere();let p=new ln(m,o);if(p.castShadow=t&&a.some(y=>y.castShadow),p.receiveShadow=e,i.add(p),o.userData.outline){let y=Ih(o.userData.outlineW,o.userData.stencil,!0),w=new ln(m,y);w.renderOrder=10,w.userData.isOutline=!0,i.add(w)}}for(let o of r)o.parent.remove(o)}var vt={Shot:"Shot",Lob:"Lob",Melee:"Melee",Boomerang:"Boomerang",Beam:"Beam",Dash:"Dash",Shield:"Shield",HealZone:"HealZone",Nova:"Nova",Spin:"Spin",Barrage:"Barrage",TeamBuff:"TeamBuff",Mine:"Mine",Shockwave:"Shockwave",Wave:"Wave",RollBarrel:"RollBarrel"},ut={None:0,Physical:1,Fire:2,Ice:3,Electric:4,Water:5,Poison:6},Ge={name(i){return["\uBCF4\uC870","\uBB3C\uB9AC","\uD654\uC5FC","\uBE59\uACB0","\uC804\uAE30","\uBB3C","\uB3C5"][i]},color(i){switch(i){case ut.Physical:return C(.95,.62,.32);case ut.Fire:return C(1,.38,.16);case ut.Ice:return C(.55,.88,1);case ut.Electric:return C(1,.88,.2);case ut.Water:return C(.25,.6,1);case ut.Poison:return C(.55,.9,.3);default:return C(.8,.8,.9)}},icon(i){return["support","physical","fire","ice","electric","water","poison"][i]}};function Qe(i,t,e,n){return Object.assign({name:i,desc:t,kind:e,damage:60,speed:16,range:7,cooldown:6,count:1,spread:0,burstInterval:0,radius:1.2,duration:0,knockback:0,pierce:!1,size:.22,color:C(1,1,1),element:ut.Physical,chargeTime:0},n)}var Ui=i=>Math.round(i).toString();function za(i){switch(i.kind){case vt.Shield:return"\uBC1B\uB294 \uD53C\uD574 -60% \xB7 "+Ui(i.duration)+"\uCD08";case vt.HealZone:return"\uCD08\uB2F9 \uD68C\uBCF5 "+Ui(i.damage)+" \xB7 "+Ui(i.duration)+"\uCD08";case vt.TeamBuff:if(i.damage<=0)return"\uACF5\uC18D\xB7\uC774\uC18D \uC99D\uAC00 \xB7 "+Ui(i.duration)+"\uCD08";break;case vt.Nova:return"\uB300\uBBF8\uC9C0 "+Ui(i.damage)+" x "+i.count+"\uC7A5";case vt.Spin:return"\uB300\uBBF8\uC9C0 "+Ui(i.damage)+" x "+Math.round(i.duration/.3)+"\uD68C";case vt.Beam:if(i.chargeTime>0)return"\uB300\uBBF8\uC9C0 "+Ui(i.damage)+"~"+Ui(i.damage*2)+" \xB7 \uCDA9\uC804";break}return i.count>1?"\uB300\uBBF8\uC9C0 "+Ui(i.damage)+" x "+i.count:"\uB300\uBBF8\uC9C0 "+Ui(i.damage)}var He={TopHat:0,Sunglasses:1,Mustache:2,Cowboy:3,Pirate:4,Crown:5,Chef:6,Headphones:7},ji={AttackSpeed:0,Damage:1,MoveSpeed:2,MaxHp:3,UltCharge:4,Regen:5,SkillCooldown:6,DodgeCooldown:7};var rt={Equipment:[],Plush:[],BodyColors:[C(.98,.97,.94),C(1,.93,.74),C(1,.86,.32),C(.66,.92,.8),C(1,.72,.8),C(.62,.82,1),C(.78,.68,.98),C(.62,.64,.68),C(.62,.44,.3),C(.22,.22,.26)],BodyNames:["\uC0C8\uD558\uC591","\uD06C\uB9BC","\uBCD1\uC544\uB9AC","\uBBFC\uD2B8","\uB538\uAE30\uC6B0\uC720","\uD558\uB298","\uB77C\uBCA4\uB354","\uD68C\uC0C9","\uCD08\uCF54","\uBA39\uBB3C"],BeakColors:[C(1,.8,.12),C(1,.6,.1),C(1,.42,.3),C(1,.55,.7),C(.95,.9,.4),C(.55,.85,.4),C(.45,.7,1),C(.7,.5,.95),C(.95,.95,.95),C(.25,.22,.22)],BeakNames:["\uAE30\uBCF8","\uB113\uC801","\uAE38\uCB49","\uCF55\uCF55","\uD1B5\uD1B5","\uBFB0\uC871","\uC624\uB9AC\uBC1C","\uD558\uD2B8","\uB0A9\uC791","\uC655\uBD80\uB9AC"],EyeNames:["\uC810\uB208","\uC655\uC810\uB208","\uC878\uB9B0\uB208","\uD654\uB09C\uB208","\uBC18\uC9DD\uB208","\uC6C3\uB294\uB208","\uB180\uB780\uB208","\uC2E4\uB208","\uBCC4\uB208","\uC719\uD06C"],AiNames:["\uC624\uB355\uB03D","\uAF65\uD615","\uC624\uB9AC\uB0A0\uB2E4","DJ\uB355","\uC624\uB9AC\uBC1C"],TargetEggs:20,MatchTime:120,LoadoutTime:30,RespawnTime:5,DodgeCooldown:3,DamageScale:1,BaseHp:520,GachaCost:50,Gacha5Cost:200,EquipChance:.35,EquipDupRefund:20,PetitDupRefund:8,GoldenEggPool:100};{let i=rt.Equipment;i.push({id:0,name:"\uB9C8\uC220\uC0AC \uC2E4\uD06C\uD587",flavor:"\uBAA8\uC790 \uC18D\uC5D0\uC11C \uBB34\uC5C7\uC774 \uB098\uC62C\uC9C0\uB294 \uC544\uBB34\uB3C4 \uBAB0\uB77C\uC694.",style:He.TopHat,tint:C(.18,.16,.22),hpMul:1,speedMul:1,attack:Qe("\uD2B8\uB7FC\uD504 \uCE74\uB4DC","\uCE74\uB4DC 2\uC7A5\uC744 \uBD80\uCC44\uAF34\uB85C \uB358\uC9D1\uB2C8\uB2E4.",vt.Shot,{damage:50,speed:12.5,range:7.5,count:2,spread:10,size:.34,color:C(1,.97,.9),element:ut.Physical}),skill:Qe("\uBAA8\uC790 \uBD80\uBA54\uB791","\uBAA8\uC790\uB97C \uB358\uC838 \uC801\uC744 \uAD00\uD1B5\uD558\uACE0 \uB418\uB3CC\uC544\uC635\uB2C8\uB2E4.",vt.Boomerang,{damage:110,speed:14,range:7,cooldown:6,pierce:!0,size:.55,color:C(.25,.2,.3),element:ut.Physical}),ult:Qe("\uBE44\uB458\uAE30 \uC1FC","\uBE44\uB458\uAE30\uC640 \uCE74\uB4DC 10\uC7A5\uC774 \uC0AC\uBC29\uC73C\uB85C \uB0A0\uC544\uAC11\uB2C8\uB2E4.",vt.Nova,{damage:110,speed:10,range:7,count:10,size:.34,color:C(1,.85,.95),element:ut.Physical})}),i.push({id:1,name:"\uCFE8\uB355 \uC120\uAE00\uB77C\uC2A4",flavor:"\uB208\uBD80\uC2E0 \uAC74 \uD587\uC0B4\uC77C\uAE4C, \uC774 \uC624\uB9AC\uC77C\uAE4C?",style:He.Sunglasses,tint:C(.1,.1,.12),hpMul:.85,speedMul:1,attack:Qe("\uC120\uC0E4\uC778 \uB808\uC774\uC800","\uBA40\uB9AC\uAE4C\uC9C0 \uB0A0\uC544\uAC00\uB294 \uB728\uAC70\uC6B4 \uB808\uC774\uC800 \uD0C4.",vt.Shot,{damage:115,speed:26,range:10.5,size:.3,color:C(1,.82,.25),element:ut.Fire}),skill:Qe("\uC120\uAE00 \uB300\uC2DC","\uC870\uC900 \uBC29\uD5A5\uC73C\uB85C \uBBF8\uB044\uB7EC\uC9C0\uBA70 \uBD80\uB52A\uD78C \uC801\uC5D0\uAC8C \uD53C\uD574.",vt.Dash,{damage:190,speed:22,range:4.5,cooldown:5,color:C(1,.9,.3),element:ut.Physical}),ult:Qe("\uD0DC\uC591 \uAD11\uC120","\uAE38\uAC8C \uB20C\uB7EC \uCDA9\uC804\uD558\uB294 \uAD00\uD1B5 \uAD11\uC120. \uCDA9\uC804\uD560\uC218\uB85D \uD53C\uD574 \uCD5C\uB300 2\uBC30, \uC0AC\uAC70\uB9AC +15%.",vt.Beam,{damage:160,range:12.8,radius:.7,chargeTime:1.2,color:C(1,.7,.2),element:ut.Fire})}),i.push({id:2,name:"\uC2E0\uC0AC \uCF67\uC218\uC5FC",flavor:"\uC2E4\uB840\uD569\uB2C8\uB2E4, \uAF65.",style:He.Mustache,tint:C(.25,.16,.1),hpMul:1.35,speedMul:1.05,attack:Qe("\uC9C0\uD321\uC774 \uD718\uB450\uB974\uAE30","\uADFC\uAC70\uB9AC \uBD80\uCC44\uAF34 \uBC94\uC704\uC5D0 \uAC15\uD55C \uD53C\uD574.",vt.Melee,{damage:145,range:2.4,spread:100,color:C(1,1,1),element:ut.Physical}),skill:Qe("\uCC0C\uB9BF \uB3CC\uC9C4","\uC804\uAE30\uB97C \uB450\uB974\uACE0 \uB3CC\uC9C4\uD574 \uC801\uC744 \uAC10\uC804\uC2DC\uD0B5\uB2C8\uB2E4.",vt.Dash,{damage:180,speed:20,range:5,cooldown:6,knockback:3,color:C(1,.9,.3),element:ut.Electric}),ult:Qe("\uD68C\uC624\uB9AC \uC648\uCE20","3\uCD08\uAC04 \uD68C\uC804\uD558\uBA70 \uC8FC\uBCC0 \uC801\uC5D0\uAC8C \uC5F0\uC18D \uD53C\uD574.",vt.Spin,{damage:38,range:2.4,duration:3,color:C(.95,.9,1),element:ut.Physical})}),i.push({id:3,name:"\uD669\uC57C\uC758 \uCE74\uC6B0\uBCF4\uC774 \uBAA8\uC790",flavor:"\uC774 \uBAA9\uC7A5\uC5D0 \uC624\uB9AC\uB294 \uC5EC\uC12F\uC774\uBA74 \uCDA9\uBD84\uD574.",style:He.Cowboy,tint:C(.62,.38,.2),hpMul:1,speedMul:1,attack:Qe("\uC30D\uAD8C\uCD1D","\uBE60\uB974\uAC8C 2\uC5F0\uBC1C\uC744 \uC3E9\uB2C8\uB2E4.",vt.Shot,{damage:58,speed:15,range:8.5,count:2,burstInterval:.14,size:.24,color:C(1,.75,.3),element:ut.Physical}),skill:Qe("\uD654\uC57D \uC9C0\uB8B0","\uBC1C\uBC11\uC5D0 \uC9C0\uB8B0 \uC124\uCE58. \uBC1F\uC73C\uBA74 \uBD88\uAF43 \uD3ED\uBC1C.",vt.Mine,{damage:230,radius:1.6,cooldown:7,duration:12,color:C(1,.35,.15),element:ut.Fire}),ult:Qe("\uD669\uC57C\uC758 \uB09C\uC0AC","\uC804\uBC29\uC73C\uB85C \uD0C4 8\uBC1C\uC744 \uB09C\uC0AC\uD569\uB2C8\uB2E4.",vt.Shot,{damage:48,speed:16,range:9,count:8,spread:5,burstInterval:.09,size:.24,color:C(1,.6,.2),element:ut.Physical})}),i.push({id:4,name:"\uD574\uC801 \uC120\uC7A5 \uBAA8\uC790",flavor:"\uBCF4\uBB3C\uC740 \uC624\uB9AC\uC54C\uC774\uB2E4!",style:He.Pirate,tint:C(.12,.12,.14),hpMul:1,speedMul:1,attack:Qe("\uBB3C\uD3ED\uD0C4 \uB300\uD3EC","\uBCBD \uB108\uBA38\uB85C \uBB3C\uD3ED\uD0C4\uC744 \uC3D8\uC544 \uBC94\uC704 \uD53C\uD574.",vt.Lob,{damage:115,range:8,radius:1.3,speed:1,size:.45,color:C(.3,.65,1),element:ut.Water}),skill:Qe("\uD654\uC57D\uD1B5 \uAD74\uB9AC\uAE30","\uD654\uC57D\uD1B5\uC744 \uC55E\uC73C\uB85C \uAD74\uB824 \uC801\uC5D0\uAC8C \uB2FF\uAC70\uB098 \uB05D\uAE4C\uC9C0 \uAD74\uB7EC\uAC00\uBA74 \uD3ED\uBC1C\uD569\uB2C8\uB2E4.",vt.RollBarrel,{damage:170,radius:2.2,speed:8.5,range:7.5,cooldown:7,knockback:3.5,color:C(1,.5,.2),element:ut.Fire}),ult:Qe("\uD568\uD3EC \uC0AC\uACA9","\uC870\uC900 \uC9C0\uC810 \uC8FC\uBCC0\uC5D0 \uBB3C\uD3ED\uD0C4 6\uBC1C\uC744 \uD37C\uBD93\uC2B5\uB2C8\uB2E4.",vt.Barrage,{damage:130,range:9,radius:1.4,count:6,speed:1.2,size:.48,color:C(.3,.65,1),element:ut.Water})}),i.push({id:5,name:"\uAF65\uC655\uC758 \uC655\uAD00",flavor:"\uC9D0\uC774 \uACE7 \uC5F0\uBABB\uC774\uB2C8\uB77C.",style:He.Crown,tint:C(1,.82,.2),hpMul:1.2,speedMul:1,attack:Qe("\uC5BC\uC74C \uBCF4\uC11D","\uC801\uC744 \uAD00\uD1B5\uD558\uB294 \uC5BC\uC74C \uBCF4\uC11D\uC744 \uBC1C\uC0AC\uD569\uB2C8\uB2E4.",vt.Shot,{damage:100,speed:18,range:8,pierce:!0,size:.36,color:C(.55,.9,1),element:ut.Ice}),skill:Qe("\uC655\uC758 \uBC29\uD328","3\uCD08\uAC04 \uBC1B\uB294 \uD53C\uD574 60% \uAC10\uC18C.",vt.Shield,{duration:3,cooldown:9,radius:1.2,color:C(1,.85,.3),element:ut.None}),ult:Qe("\uC655\uC758 \uC704\uC5C4","\uC544\uAD70\uC744 \uD68C\uBCF5\uD558\uACE0 \uC8FC\uBCC0 \uC801\uC744 \uC5BC\uB9BD\uB2C8\uB2E4.",vt.TeamBuff,{damage:300,radius:3.5,duration:0,color:C(.6,.9,1),element:ut.Ice})}),i.push({id:6,name:"\uAF65\uC170\uD504 \uBAA8\uC790",flavor:"\uC624\uB298\uC758 \uBA54\uB274\uB294... \uB108\uB2E4.",style:He.Chef,tint:C(1,1,1),hpMul:1,speedMul:1,attack:Qe("\uB3C5\uBC84\uC12F \uD30C\uC774","\uD30C\uC774\uB97C \uB358\uC838 \uBC94\uC704 \uD53C\uD574\uC640 \uC911\uB3C5.",vt.Lob,{damage:95,range:7,radius:1.2,speed:1.3,size:.45,color:C(.75,.5,.9),element:ut.Poison}),skill:Qe("\uB530\uB048\uD55C \uC218\uD504","\uD68C\uBCF5 \uC7A5\uD310\uC744 \uAE54\uC544 \uC544\uAD70\uC744 \uCE58\uC720\uD569\uB2C8\uB2E4.",vt.HealZone,{damage:50,radius:1.9,duration:4,cooldown:9,range:5,color:C(.5,1,.5),element:ut.None}),ult:Qe("\uAC70\uB300 \uB3C5\uCF00\uC774\uD06C","\uAC70\uB300\uD55C \uCF00\uC774\uD06C\uB85C \uB113\uC740 \uBC94\uC704\uC5D0 \uD070 \uD53C\uD574\uC640 \uB109\uBC31.",vt.Lob,{damage:330,range:9,radius:2.6,speed:.9,size:.9,knockback:3,color:C(.8,.45,.95),element:ut.Poison})}),i.push({id:7,name:"DJ \uD5E4\uB4DC\uD3F0",flavor:"\uBE44\uD2B8\uC5D0 \uB9DE\uCDB0 \uAF65!",style:He.Headphones,tint:C(.95,.3,.55),hpMul:1,speedMul:1,attack:Qe("\uCC0C\uB9BF \uC74C\uD30C","\uB113\uAC8C \uD37C\uC9C0\uBA70 \uAC10\uC804\uC2DC\uD0A4\uB294 \uAD00\uD1B5 \uC74C\uD30C.",vt.Wave,{damage:100,speed:11,range:6.5,pierce:!0,size:.7,color:C(1,.45,.85),element:ut.Electric}),skill:Qe("\uBCA0\uC774\uC2A4 \uB4DC\uB78D","\uC8FC\uBCC0 \uC801\uC744 \uBC00\uCCD0\uB0B4\uACE0 \uAC10\uC804\uC2DC\uD0B5\uB2C8\uB2E4.",vt.Shockwave,{damage:160,radius:2.8,cooldown:6,knockback:4,color:C(.8,.45,1),element:ut.Electric}),ult:Qe("\uC570\uD504 \uC5C5","5\uCD08\uAC04 \uC8FC\uBCC0 \uC544\uAD70 \uACF5\uACA9\uC18D\uB3C4\xB7\uC774\uB3D9\uC18D\uB3C4 \uC99D\uAC00.",vt.TeamBuff,{damage:0,radius:5,duration:5,color:C(1,.45,.85),element:ut.None})});let t=["\uBC84\uD130","\uD1A0\uB9C8\uD1A0","\uC18C\uB2E4","\uB9D0\uCC28","\uD3EC\uB3C4","\uBCF5\uC22D\uC544","\uC624\uB80C\uC9C0","\uBA39\uBB3C"],e=[C(1,.88,.35),C(1,.42,.38),C(.45,.75,1),C(.55,.85,.45),C(.7,.5,.95),C(1,.7,.78),C(1,.62,.25),C(.28,.28,.32)],n=[.2,.3,.2,.3,.4,1,.3,.4],s=["\uACF5\uACA9 \uC18D\uB3C4 +20%","\uACF5\uACA9\uB825 +30%","\uC774\uB3D9 \uC18D\uB3C4 +20%","\uCD5C\uB300 \uCCB4\uB825 +30%","\uAD81\uADF9\uAE30 \uCDA9\uC804 +40%","\uCCB4\uB825 \uD68C\uBCF5 \uC18D\uB3C4 2\uBC30","\uC2A4\uD0AC \uCFE8\uD0C0\uC784 -30%","\uD68C\uD53C \uCFE8\uD0C0\uC784 -40%"];for(let r=0;r<8;r++)rt.Plush.push({id:r,name:t[r]+" \uC058\uB760\uB355",desc:s[r],buff:r,value:n[r],color:e[r]})}var Lr={},ki={get(i,t){try{let e=localStorage.getItem(i);return e===null?i in Lr?Lr[i]:t:e}catch{return i in Lr?Lr[i]:t}},set(i,t){Lr[i]=String(t);try{localStorage.setItem(i,String(t))}catch{}},del(i){delete Lr[i];try{localStorage.removeItem(i)}catch{}}},ef="DuckVsDuck.Save.v2";function Oa(){return{goldenEggs:250,ownedEquip:[0],ownedPlush:[],equip:0,plush:-1,nickname:"\uB098\uC758 \uC624\uB9AC",bodyColor:0,beak:0,eyes:0,wins:0,losses:0,draws:0}}var $n=null,Pe={get cur(){if(!$n){try{$n=Object.assign(Oa(),JSON.parse(ki.get(ef,"")||"{}"))}catch{$n=Oa()}$n.nickname||($n.nickname="\uB098\uC758 \uC624\uB9AC"),$n.ownedEquip.includes($n.equip)||($n.equip=0),$n.plush>=0&&!$n.ownedPlush.includes($n.plush)&&($n.plush=-1)}return $n},save(){ki.set(ef,JSON.stringify(Pe.cur))},resetAll(){$n=Oa(),Pe.save()},fresh:Oa};function Va(){let i=Pe.cur;return{body:i.bodyColor,beak:i.beak,eyes:i.eyes,equip:i.equip,plush:i.plush}}function Uh(i){return{body:i.next(0,10),beak:i.next(0,10),eyes:i.next(0,10),equip:i.next(0,rt.Equipment.length),plush:i.next(0,rt.Plush.length)}}var Ur="DuckVsDuck.Settings.",gi={master:parseFloat(ki.get(Ur+"master","0.8")),sfx:parseFloat(ki.get(Ur+"sfx","0.8")),music:parseFloat(ki.get(Ur+"music","0.7")),save(){ki.set(Ur+"master",this.master),ki.set(Ur+"sfx",this.sfx),ki.set(Ur+"music",this.music),ue.save()}},rn={Up:0,Down:1,Left:2,Right:3,Dodge:4,Ult:5,Controls:6},nf="DuckVsDuck.Key.",ue={names:["\uC704\uB85C \uC774\uB3D9","\uC544\uB798\uB85C \uC774\uB3D9","\uC67C\uCABD \uC774\uB3D9","\uC624\uB978\uCABD \uC774\uB3D9","\uD68C\uD53C","\uAD81\uADF9\uAE30","\uC870\uC791\uD0A4 \uC5F4\uAE30"],defaults:["KeyW","KeyS","KeyA","KeyD","Space","KeyE","KeyO"],cur:[],get(i){return this.cur[i]},set(i,t){for(let e=0;e<this.cur.length;e++)e!==i&&this.cur[e]===t&&(this.cur[e]=this.cur[i]);this.cur[i]=t},resetOne(i){this.set(i,this.defaults[i])},resetAll(){this.cur=this.defaults.slice()},isDefault(i){return this.cur[i]===this.defaults[i]},load(){this.cur=this.defaults.map((i,t)=>ki.get(nf+t,i)),this.cur.some(i=>/^\d+$/.test(i))&&(this.cur=this.defaults.slice())},save(){this.cur.forEach((i,t)=>ki.set(nf+t,i))},label(i){if(!i)return"?";let t={Space:"Space",ShiftLeft:"LShift",ShiftRight:"RShift",ControlLeft:"LCtrl",ControlRight:"RCtrl",AltLeft:"LAlt",AltRight:"RAlt",ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right",Enter:"Enter",Tab:"Tab",CapsLock:"Caps",Backquote:"`",Minus:"-",Equal:"=",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\"};return t[i]?t[i]:i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):i.startsWith("Numpad")?"Num"+i.slice(6):i},bindable(i){return i&&i!=="Escape"}};ue.load();var Wt={time:0,unscaled:0,dt:0,udt:0,scale:1,frame:0},kr=new Set,Ha=new Set,sf=new Set,Wa=[!1,!1,!1],kh=[!1,!1,!1],Nh=[!1,!1,!1],fe={downX:-1,downY:-1,wheel:0,x:0,y:0,dx:0,dy:0,overUI:!1,gameDown:!1,target:null},Ga=null,re={key(i){return kr.has(i)},keyDown(i){return Ha.has(i)},held(i){return kr.has(ue.get(i))},down(i){return Ha.has(ue.get(i))},mouse(i){return Wa[i]},mouseDown(i){return kh[i]},mouseUp(i){return Nh[i]},capture(i){Ga=i},endFrame(){Ha.clear(),sf.clear(),kh.fill(!1),Nh.fill(!1),fe.dx=0,fe.dy=0},clear(){kr.clear(),Wa.fill(!1)}},z1=i=>{let t=i.target;return t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA")};addEventListener("keydown",i=>{if(Ga){let t=Ga;Ga=null,t(i.code),i.preventDefault();return}z1(i)||(kr.has(i.code)||Ha.add(i.code),kr.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(i.code)&&i.preventDefault())});addEventListener("keyup",i=>{kr.delete(i.code),sf.add(i.code)});addEventListener("blur",()=>re.clear());addEventListener("pointermove",i=>{fe.target=i.target,fe.overUI=!(i.target&&i.target.dataset&&i.target.dataset.game),fe.dx+=i.movementX||0,fe.dy+=i.movementY||0,fe.x=i.clientX,fe.y=i.clientY});addEventListener("pointerdown",i=>{fe.x=i.clientX,fe.y=i.clientY,fe.target=i.target,fe.gameDown=!!(i.target&&i.target.dataset&&i.target.dataset.game),i.button===0&&(fe.downX=i.clientX,fe.downY=i.clientY),i.button<3&&(Wa[i.button]=!0,kh[i.button]=!0)});addEventListener("pointerup",i=>{i.button<3&&(Wa[i.button]=!1,Nh[i.button]=!0)});addEventListener("contextmenu",i=>i.preventDefault());var Ee={Free:0,Flat:1,Billboard:2,Oriented:3},Mt=(i,t)=>i+Math.random()*(t-i),Ie={range:Mt,onUnitSphere(){let i=Math.random()*2-1,t=Math.random()*Math.PI*2,e=Math.sqrt(1-i*i);return new T(e*Math.cos(t),i,e*Math.sin(t))},insideUnitSphere(){return Ie.onUnitSphere().multiplyScalar(Math.cbrt(Math.random()))},insideUnitCircle(){let i=Math.random()*Math.PI*2,t=Math.sqrt(Math.random());return{x:Math.cos(i)*t,y:Math.sin(i)*t}},value(){return Math.random()}};function Ni(i,t,e){return Ft.build(i,t,e)}function rf(i,t,e){let n=[[0,0,0]],s=[[1,1,1,1]],r=[],o=i*2;for(let a=0;a<=o;a++){let l=Math.PI*.5+a*Math.PI*2/o,c=a%2===0?t:e;n.push([Math.cos(l)*c,Math.sin(l)*c,0]),s.push([1,1,1,1]),a>0&&r.push(0,a+1,a)}return Ni(n,s,r)}function V1(){let i=[[0,0,0]],t=[[1,1,1,1]],e=[],n=24;for(let s=0;s<=n;s++){let r=s*Math.PI*2/n;i.push([Math.cos(r)*.5,Math.sin(r)*.5,0]),t.push([1,1,1,0]),s>0&&e.push(0,s+1,s)}return Ni(i,t,e)}function H1(){let i=[],t=[],e=[];for(let s=0;s<=8;s++){let r=s/8,o=.5*Math.sin((.15+.85*r)*Math.PI*.5)*(r>.85?Math.cos((r-.85)/.15*Math.PI*.5):1);i.push([-o,0,r],[o,0,r]);let a=Math.pow(r,1.5);if(t.push([1,1,1,a],[1,1,1,a]),s>0){let l=s*2;e.push(l-2,l,l-1,l-1,l,l+1)}}return Ni(i,t,e)}function G1(i){let t=[],e=[],n=[];for(let r=0;r<=24;r++){let o=r/24,a=(-i*.5+i*o)*Math.PI/180,l=Math.sin(o*Math.PI)*.32,c=[Math.sin(a),0,Math.cos(a)];t.push([c[0]*(1-l),0,c[2]*(1-l)],c);let h=.15+.85*o;if(e.push([1,1,1,h*.4],[1,1,1,h]),r>0){let u=r*2;n.push(u-2,u-1,u,u-1,u+1,u)}}return Ni(t,e,n)}function W1(){let i=[],t=[],e=[],n=(r,o,a)=>{let l=i.length;i.push([r[0],r[1],0],[o[0],o[1],0],[a[0],a[1],0]),t.push([1,1,1,1],[1,1,1,1],[1,1,1,1]),e.push(l,l+1,l+2)},s=(r,o,a)=>{for(let c=0;c<12;c++){let h=c*Math.PI*2/12,u=(c+1)*Math.PI*2/12;n(r,[r[0]+Math.cos(h)*o,r[1]+Math.sin(h)*a],[r[0]+Math.cos(u)*o,r[1]+Math.sin(u)*a])}};return s([0,0],.12,.26),s([0,.26],.09,.09),n([0,.08],[-.5,.2],[-.1,-.1]),n([0,.08],[.5,.2],[.1,-.1]),n([-.5,.2],[-.38,.02],[-.1,-.1]),n([.5,.2],[.38,.02],[.1,-.1]),n([0,-.18],[-.12,-.42],[.12,-.42]),Ni(i,t,e)}function q1(){let i=[],t=[],e=[],n=(o,a,l,c)=>{let h=i.length;i.push([...o,0],[...a,0],[...l,0],[...c,0]);for(let u=0;u<4;u++)t.push([1,1,1,1]);e.push(h,h+1,h+2,h,h+2,h+3)},r=[-.12,-.3];for(let o=0;o<14;o++){let a=o*Math.PI*2/14,l=(o+1)*Math.PI*2/14,c=i.length;i.push([r[0],r[1],0],[r[0]+Math.cos(a)*.2,r[1]+Math.sin(a)*.15,0],[r[0]+Math.cos(l)*.2,r[1]+Math.sin(l)*.15,0]),t.push([1,1,1,1],[1,1,1,1],[1,1,1,1]),e.push(c,c+1,c+2)}return n([.04,-.3],[.04,.42],[.1,.42],[.1,-.3]),n([.1,.42],[.1,.3],[.3,.12],[.3,.26]),Ni(i,t,e)}function X1(){let i=[[0,-.05,0]],t=[[1,1,1,1]],e=[],n=20;for(let s=0;s<=n;s++){let r=s*Math.PI*2/n,o=Math.sin(r),a=.32*(1-Math.max(0,o)*.75);i.push([Math.cos(r)*a,o>0?o*.55:o*.3,0]),t.push([1,1,1,.85]),s>0&&e.push(0,s+1,s)}return Ni(i,t,e)}function Y1(i){let t=new vn(i*31+7),e=[],n=[],s=[],r=7,o=[];for(let a=0;a<=r;a++)o.push([a===0||a===r?0:(t.double()-.5)*.35,0,a/r]);for(let a=0;a<r;a++){let l=o[a],c=o[a+1],h=c[0]-l[0],u=c[2]-l[2],d=Math.hypot(h,u),f=u/d*.06,g=-h/d*.06,x=e.length;e.push([l[0]-f,0,l[2]-g],[l[0]+f,0,l[2]+g],[c[0]+f,0,c[2]+g],[c[0]-f,0,c[2]-g]);for(let m=0;m<4;m++)n.push([1,1,1,1]);s.push(x,x+1,x+2,x,x+2,x+3)}return Ni(e,n,s)}function Z1(i){let t=new vn(i*131+5),e=[],n=[],s=[],r=(o,a,l,c)=>{let h=e.length;e.push(o),n.push([1,1,1,1]);let u=[];for(let d=0;d<l;d++)u.push(a*(1-c+t.double()*c*2));for(let d=0;d<=l;d++){let f=d*Math.PI*2/l,g=u[d%l];e.push([o[0]+Math.cos(f)*g,0,o[2]+Math.sin(f)*g]),n.push([1,1,1,.9]),d>0&&s.push(h,h+d+1,h+d)}};r([0,0,0],.36,18,.22);for(let o=0;o<6;o++){let a=t.double()*Math.PI*2,l=.38+t.double()*.14;r([Math.cos(a)*l,0,Math.sin(a)*l],.04+t.double()*.06,8,.1)}return Ni(e,n,s)}function $1(i,t){let e=new vn(t*17+3),n=[],s=[],r=[];for(let o=0;o<i;o++){let a=o*Math.PI*2/i+(e.double()-.5)*.5,l=[0,0,0],c=.07,h=4;for(let u=0;u<h;u++){a+=(e.double()-.5)*.7;let d=.22+e.double()*.06,f=[l[0]+Math.cos(a)*d,0,l[2]+Math.sin(a)*d],g=f[0]-l[0],x=f[2]-l[2],m=Math.hypot(g,x),p=x/m,y=-g/m,w=c*(1-(u+1)/h*.85),v=n.length;n.push([l[0]-p*c,0,l[2]-y*c],[l[0]+p*c,0,l[2]+y*c],[f[0]+p*w,0,f[2]+y*w],[f[0]-p*w,0,f[2]-y*w]);for(let D=0;D<4;D++)s.push([1,1,1,1]);r.push(v,v+1,v+2,v,v+2,v+3),l=f,c=w}}return Ni(n,s,r)}var oe={Sphere:0,Ring:1,Disc:2,Cube:3,Star:4,Glow:5,Streak:6,Crescent:7,Dove:8,Splat:9,Note:10,Bolt:11,Crack:12,Flame:13,Spark:14},xo=[Ft.sphereLo,Ft.ring,Ft.disc,Ft.cube,rf(5,.5,.22),V1(),H1(),G1(150),W1(),null,q1(),null,$1(7,1),X1(),rf(4,.5,.1)],af=[0,1,2,3].map(i=>Y1(i+11)),Bh=[0,1,2].map(i=>Z1(i+3));xo[oe.Bolt]=af[0];xo[oe.Splat]=Bh[0];var _o={crescent:xo[oe.Crescent],splat:Bh[0],star:xo[oe.Star]},Fr=[],Oh=[],go=null,qs=[],Nr=0,zh={quat:new un},O={init(i){go=new Cn,go.name="Fx",i.add(go)},get root(){return go},clear(){for(let i of Fr)i.mesh.visible=!1,Oh.push(i.mesh);Fr.length=0,qs.length=0}};function J1(i){let t=Oh.pop();return t||(t=new ln(i,new ys({transparent:!0,vertexColors:!0,depthWrite:!1,side:si})),t.renderOrder=30,t.frustumCulled=!1,go.add(t)),t.geometry=i,t.visible=!0,t}function Jn(i,t,e,n,s,r,o,a){let l=J1(a||xo[i]),c={mesh:l,vel:new T,spin:null,life:n,maxLife:n,gravity:0,drag:0,flap:0,spinZ:0,angZ:0,s0:s,s1:r,color:e,mode:o,ground:!1,fadeStart:.6};return l.position.copy(t),l.quaternion.identity(),l.scale.copy(s),l.material.color.setRGB(e[0],e[1],e[2]),l.material.opacity=e[3],Fr.push(c),c}var Bt=(i,t,e)=>new T(i,t,e);function on(i,t,e,n,s,r,o=Ee.Free,a){return Jn(i,t,e,n,Bt(s,s,s),Bt(r,r,r),o,a)}var mo=(i,t=new un)=>{let e=i.x,n=i.z;return e*e+n*n<1e-8?t.identity():t.setFromAxisAngle(Fh,Math.atan2(e,n))},Fh=new T(0,1,0),Mn=(i,t)=>i.clone().add(Bt(0,t,0));Object.assign(O,{burst(i,t,e,n,s,r=.45,o=0){for(let a=0;a<e;a++){let l=Ie.onUnitSphere();l.y=Math.abs(l.y)*.8+.2;let c=on(oe.Sphere,i,t,r*Mt(.7,1.2),s*Mt(.7,1.3),0);c.vel.copy(l).multiplyScalar(n*Mt(.5,1.1)),c.gravity=o,c.drag=3}},puff(i,t,e=6,n=.35){for(let s=0;s<e;s++){let r=Ie.insideUnitCircle(),o=on(oe.Sphere,Bt(i.x+r.x*.2,i.y,i.z+r.y*.2),t,Mt(.35,.6),n*Mt(.6,1.1),n*1.6);o.vel.set(r.x*1.5,Mt(.6,1.6),r.y*1.5),o.drag=4}},feathers(i,t,e=10){for(let n=0;n<e;n++){let s=Jn(oe.Cube,i,t,Mt(.9,1.4),Bt(.18,.03,.1),Bt(.16,.03,.09),Ee.Oriented),r=Ie.insideUnitCircle();s.vel.set(r.x*3,Mt(3,6),r.y*3),s.gravity=9,s.drag=2.5,s.ground=!0,s.spin=Ie.insideUnitSphere().multiplyScalar(720)}},ring(i,t,e,n=.35){on(oe.Disc,Mn(i,.06),Fe(t,t[3]*.7),n,e*.6,e*2.2,Ee.Flat).fadeStart=0},flash(i,t,e,n=.25){on(oe.Disc,Mn(i,.05),t,n,e*2,e*2.3,Ee.Flat).fadeStart=0},text(i,t,e,n=1){qs.push({pos:Bt(i.x+Mt(-.25,.25),i.y,i.z),text:t,color:e,life:.9,maxLife:.9,scale:n})},shake(i){Nr=Math.max(Nr,i)},get shakeOffset(){return Nr<=.001?Bt(0,0,0):Ie.insideUnitSphere().multiplyScalar(Nr)},glow(i,t,e,n=.18){on(oe.Glow,i,t,n,e*.6,e,Ee.Billboard).fadeStart=0},sparkles(i,t,e,n=.6){for(let s=0;s<e;s++){let r=Ie.insideUnitSphere();r.y=Math.abs(r.y);let o=on(oe.Star,i.clone().addScaledVector(r,n*.3),t,Mt(.35,.7),Mt(.18,.32),0,Ee.Billboard);o.vel.copy(r).multiplyScalar(n*Mt(2,4)),o.drag=4,o.spinZ=Mt(-360,360),o.fadeStart=.3}},sparks(i,t,e){for(let n=0;n<e;n++){let s=Ie.onUnitSphere();s.y=Math.abs(s.y)*.6;let r=on(oe.Spark,i,t,Mt(.15,.3),Mt(.25,.45),.05,Ee.Billboard);r.vel.copy(s).multiplyScalar(Mt(3,6)),r.drag=6,r.angZ=Mt(0,90),r.fadeStart=.5}},impact(i,t,e=1){O.glow(i,Fe(Ve(t,C(1,1,1),.5),.9),1.1*e,.14);let n=on(oe.Spark,i,C(1,1,1,.95),.14,.5*e,1.2*e,Ee.Billboard);n.angZ=Mt(0,90),n.fadeStart=0,O.sparks(i,t,Math.round(5*e)),O.sparkles(i,Ve(t,C(1,1,1),.4),Math.round(3*e),.5*e)},speedLine(i,t,e,n=1.1,s=.12){let r=t.clone().normalize(),o=Jn(oe.Streak,i.clone().addScaledVector(r,-n),e,.22,Bt(s,1,n),Bt(s*.3,1,n*.6),Ee.Oriented);mo(t,o.mesh.quaternion),o.fadeStart=0},trail(i,t,e,n,s,r=.16){let o=t.clone().normalize(),a=Jn(oe.Streak,i.clone().addScaledVector(o,-s),e,r,Bt(n,1,s),Bt(n*.2,1,s*.8),Ee.Oriented);mo(t,a.mesh.quaternion),a.fadeStart=0},swipe(i,t,e,n,s=!1){let r=s?-1:1,o=Jn(oe.Crescent,Mn(i,.45),n,.2,Bt(r*e*.8,1,e*.8),Bt(r*e*1.1,1,e*1.1),Ee.Oriented);mo(t,o.mesh.quaternion),o.spin=Bt(0,s?300:-300,0),o.fadeStart=.3;let a=Jn(oe.Crescent,Mn(i,.42),C(1,1,1,.9),.12,Bt(r*e*.7,1,e*.7),Bt(r*e,1,e),Ee.Oriented);a.mesh.quaternion.copy(o.mesh.quaternion),a.spin=o.spin,a.fadeStart=0},whirl(i,t,e){for(let n=0;n<3;n++){let s=t*(.55+n*.2),r=Jn(oe.Crescent,Mn(i,.2+n*.25),Fe(e,e[3]*(.9-n*.2)),.32,Bt(s,1,s),Bt(s*1.1,1,s*1.1),Ee.Oriented);r.mesh.quaternion.setFromAxisAngle(Fh,Math.random()*Math.PI*2),r.spin=Bt(0,900,0),r.fadeStart=.2}O.puff(i,C(1,.95,.85,.6),2,.3)},explosion(i,t,e){O.glow(Mn(i,.4),C(1,.9,.6,.95),t*2.6,.2);for(let n=0;n<9;n++){let s=Ie.insideUnitSphere();s.y=Math.abs(s.y)*.7+.15;let r=Ve(C(1,.92,.45),e,Math.random()),o=on(oe.Sphere,i.clone().addScaledVector(s,t*.25).add(Bt(0,.3,0)),r,Mt(.25,.42),t*Mt(.35,.6),t*Mt(.7,1));o.vel.copy(s).multiplyScalar(t*3.5),o.drag=6,o.fadeStart=.35}for(let n=0;n<6;n++){let s=Ie.insideUnitCircle(),r=on(oe.Sphere,i.clone().add(Bt(s.x*t*.5,.15*t,s.y*t*.5)),C(1,.93,.84,.5),Mt(.45,.7),t*.3,t*.6);r.vel.set(s.x*t*1.5,Mt(1.2,2.2),s.y*t*1.5),r.drag=3,r.fadeStart=.2}for(let n=0;n<8;n++)O.flame(i.clone().add(Bt(Mt(-1,1)*t*.6,.2,Mt(-1,1)*t*.6)));O.sparks(Mn(i,.4),C(1,.8,.3),10),O.decal(i,t*1.1,C(.25,.18,.15,.45),2.2,1)},splash(i,t){let e=C(.45,.78,1,.95);O.glow(Mn(i,.2),C(.8,.95,1,.8),t*2,.15);for(let n=0;n<16;n++){let s=n/16*Math.PI*2+Mt(-.2,.2),r=Bt(Math.cos(s),0,Math.sin(s)),o=Jn(oe.Sphere,i.clone().addScaledVector(r,t*.35).add(Bt(0,.1,0)),n%3===0?C(1,1,1):e,Mt(.45,.7),Bt(.12,.2,.12).multiplyScalar(t),Bt(.06,.1,.06).multiplyScalar(t),Ee.Free);o.vel.copy(r).multiplyScalar(t*Mt(2.2,3.6)).add(Bt(0,Mt(4,6.5),0)),o.gravity=16,o.drag=1,o.ground=!0,o.fadeStart=.7}for(let n=0;n<6;n++){let s=Ie.insideUnitCircle(),r=on(oe.Sphere,i.clone().add(Bt(s.x*t*.4,.08*t,s.y*t*.4)),C(.85,.95,1,.6),.35,t*.3,t*.7);r.vel.set(s.x,2.2,s.y),r.drag=4,r.fadeStart=.2}O.decal(i,t*1.15,C(.35,.62,.95,.45),1.8,0)},gooSplat(i,t,e,n){for(let s=0;s<12;s++){let r=Ie.insideUnitCircle(),o=Math.hypot(r.x,r.y)||1,a=on(oe.Sphere,Mn(i,.25),s%2===0?e:C(1,1,1),Mt(.4,.6),t*Mt(.12,.2),t*.08);a.vel.set(r.x/o*t*Mt(2,4),Mt(2.5,4.5),r.y/o*t*Mt(2,4)),a.gravity=14,a.ground=!0,a.fadeStart=.7}O.decal(i,t*1.2,Fe(e,.75),2.6,0);for(let s=0;s<6;s++)O.bubble(i.clone().add(Bt(Mt(-1,1)*t*.6,.15,Mt(-1,1)*t*.6)),n);O.puff(Mn(i,.2),Fe(n,.5),5,t*.4)},shockwave(i,t,e){for(let s=0;s<18;s++){let r=s/18*Math.PI*2,o=Bt(Math.cos(r),0,Math.sin(r)),a=on(oe.Sphere,i.clone().addScaledVector(o,.4).add(Bt(0,.2,0)),s%2===0?C(1,.93,.8,.8):Fe(e,.7),.38,.35,t*.35);a.vel.copy(o).multiplyScalar(t*5.2),a.drag=7,a.fadeStart=.35;let l=Jn(oe.Streak,i.clone().addScaledVector(o,.3).add(Bt(0,.1,0)),Fe(e,.85),.25,Bt(.3,1,t*.4),Bt(.1,1,t*.9),Ee.Oriented);mo(o,l.mesh.quaternion),l.vel.copy(o).multiplyScalar(t*3),l.drag=6,l.fadeStart=0}O.decal(i,t*.9,C(.3,.2,.15,.5),1.6,2),O.glow(Mn(i,.3),Fe(Ve(e,C(1,1,1),.4),.8),t*1.6,.16)},decal(i,t,e,n,s){let r=Bt(i.x,.035,i.z),o;s===0?o=on(oe.Splat,r,e,n,t*1.4,t*1.5,Ee.Flat,Bh[Math.floor(Math.random()*3)]):s===1?o=on(oe.Disc,r,e,n,t*1.6,t*1.7,Ee.Flat):o=on(oe.Crack,r,e,n,t*.7,t,Ee.Flat),o.mesh.quaternion.setFromAxisAngle(Fh,Math.random()*Math.PI*2),o.mesh.renderOrder=5,o.fadeStart=.75},bolt(i,t,e,n=1,s=.16){let r=t.clone().sub(i);r.y=0;let o=r.length();if(o<.05)return;let a=af[Math.floor(Math.random()*4)],l=Jn(oe.Bolt,i,e,s,Bt(n*1.6,1,o),Bt(n*.6,1,o),Ee.Oriented,a);mo(r,l.mesh.quaternion),l.fadeStart=.2;let c=Jn(oe.Bolt,Mn(i,.01),C(1,1,1,.95),s*.8,Bt(n*.6,1,o),Bt(n*.2,1,o),Ee.Oriented,a);c.mesh.quaternion.copy(l.mesh.quaternion),c.fadeStart=.2},discharge(i,t,e,n=8){for(let s=0;s<n;s++){let r=(s+Math.random()*.6)/n*Math.PI*2,o=i.clone().add(Bt(Math.cos(r),0,Math.sin(r)).multiplyScalar(t*Mt(.75,1.05)));O.bolt(Mn(i,.3),Mn(o,.15),e,1.2,.22)}O.sparks(Mn(i,.4),e,10),O.glow(Mn(i,.4),Fe(Ve(e,C(1,1,1),.5),.9),t*1.5,.15)},doves(i,t){for(let e=0;e<t;e++){let n=e/t*Math.PI*2+Mt(-.2,.2),s=Bt(Math.cos(n),0,Math.sin(n)),r=on(oe.Dove,Mn(i,.9),C(1,1,1),Mt(.9,1.3),.55,.45,Ee.Billboard);r.vel.copy(s).multiplyScalar(Mt(3,5)).add(Bt(0,Mt(2.5,4),0)),r.drag=.8,r.gravity=-1,r.flap=Mt(14,20),r.angZ=-Math.atan2(s.x,s.z)*180/Math.PI*.3,r.fadeStart=.65}O.feathers(Mn(i,.9),C(1,1,1),8)},notes(i,t,e){for(let n=0;n<e;n++){let s=Ie.insideUnitCircle(),r=on(oe.Note,i.clone().add(Bt(s.x*.5,.4,s.y*.5)),Ve(t,C(1,1,1),Math.random()*.4),Mt(.7,1.1),.42,.3,Ee.Billboard);r.vel.set(s.x*1.2,Mt(1.8,2.8),s.y*1.2),r.drag=1.5,r.spinZ=Mt(-60,60),r.fadeStart=.5}},flame(i){let t=Ve(C(1,.85,.25,.95),C(1,.35,.1,.9),Math.random()),e=on(oe.Flame,i,t,Mt(.3,.5),Mt(.3,.45),.05,Ee.Billboard);e.vel.set(Mt(-.3,.3),Mt(1.6,2.6),Mt(-.3,.3)),e.drag=1,e.fadeStart=.4,e.angZ=Mt(-15,15)},bubble(i,t){let e=on(oe.Sphere,i,Fe(Ve(t,C(1,1,1),.15),.8),Mt(.5,.8),Mt(.1,.18),Mt(.22,.3));e.vel.set(Mt(-.2,.2),Mt(.8,1.4),Mt(-.2,.2)),e.drag=1,e.fadeStart=.75;let n=on(oe.Sphere,i.clone().add(Bt(-.03,.04,-.04)),C(1,1,1,.9),e.maxLife,e.s0.x*.3,e.s1.x*.3);n.vel.copy(e.vel),n.drag=1,n.fadeStart=.75},drip(i){let t=Jn(oe.Sphere,i,C(.55,.82,1,.95),.6,Bt(.07,.11,.07),Bt(.05,.14,.05),Ee.Free);t.vel.set(Mt(-.2,.2),-.3,Mt(-.2,.2)),t.gravity=6,t.ground=!0,t.fadeStart=.8},iceShards(i,t){for(let e=0;e<t;e++){let n=Ie.onUnitSphere();n.y=Math.abs(n.y)*.8+.2;let s=Jn(oe.Cube,i,e%3===0?C(1,1,1):C(.7,.93,1,.95),Mt(.4,.7),Bt(.08,.22,.08),Bt(.05,.12,.05),Ee.Oriented);s.mesh.quaternion.setFromEuler(new Rn(Mt(0,6.28),Mt(0,6.28),Mt(0,6.28))),s.vel.copy(n).multiplyScalar(Mt(3,5.5)),s.gravity=12,s.ground=!0,s.spin=Ie.insideUnitSphere().multiplyScalar(600),s.fadeStart=.7}O.puff(i,C(.85,.95,1,.7),4,.3)},confetti(i,t){let e=[C(1,.4,.5),C(1,.85,.3),C(.45,.8,1),C(.6,.95,.5),C(.8,.55,1)];for(let n=0;n<t;n++){let s=Ie.insideUnitCircle(),r=Jn(oe.Cube,i,e[n%5],Mt(.8,1.3),Bt(.1,.02,.14),Bt(.1,.02,.14),Ee.Oriented);r.vel.set(s.x*3,Mt(4,7),s.y*3),r.gravity=7,r.drag=2.5,r.ground=!0,r.spin=Ie.insideUnitSphere().multiplyScalar(900),r.fadeStart=.75}},muzzle(i,t,e,n=1){O.glow(i,Fe(Ve(e,C(1,1,1),.5),.9),.7*n,.08);let s=on(oe.Spark,i,Fe(e,.95),.08,.5*n,.7*n,Ee.Billboard);s.angZ=Mt(0,90),s.fadeStart=0,O.speedLine(i.clone().addScaledVector(t,.4),t,C(1,1,1,.8),.5*n,.1*n)}});var qa=new un,of=new un,Ws=new T,K1=new T(0,0,1),Q1=Math.PI/180;O.update=function(i){Nr=Math.max(0,Nr-i*1.6);for(let t=Fr.length-1;t>=0;t--){let e=Fr[t];if(e.life-=i,e.life<=0){e.mesh.visible=!1,Oh.push(e.mesh),Fr.splice(t,1);continue}let n=1-e.life/e.maxLife;e.vel.y-=e.gravity*i,e.vel.multiplyScalar(Math.max(0,1-e.drag*i));let s=e.mesh;s.position.addScaledVector(e.vel,i),e.ground&&s.position.y<.03&&(s.position.y=.03,e.vel.set(e.vel.x*.4,0,e.vel.z*.4),e.spin&&e.spin.multiplyScalar(.5));let r=e.mode===Ee.Flat?1-(1-n)*(1-n):n;switch(Ws.lerpVectors(e.s0,e.s1,r),e.mode){case Ee.Free:e.spin&&(Lh(e.spin.x*i,e.spin.y*i,e.spin.z*i,qa),s.quaternion.multiply(qa)),s.scale.copy(Ws);break;case Ee.Flat:s.scale.set(Ws.x,1,Ws.z);break;case Ee.Billboard:e.angZ+=e.spinZ*i,of.setFromAxisAngle(K1,e.angZ*Q1),s.quaternion.copy(zh.quat).multiply(of),e.flap>0&&(Ws.x*=.55+.45*Math.abs(Math.sin((e.maxLife-e.life)*e.flap))),s.scale.copy(Ws);break;case Ee.Oriented:e.spin&&(Lh(e.spin.x*i,e.spin.y*i,e.spin.z*i,qa),s.quaternion.premultiply(qa)),s.scale.copy(Ws);break}let o=e.color[3]*(n<e.fadeStart?1:1-(n-e.fadeStart)/Math.max(.001,1-e.fadeStart));s.material.opacity=o}for(let t=qs.length-1;t>=0;t--){let e=qs[t];e.life-=i,e.pos.y+=i*1.6,e.life<=0&&qs.splice(t,1)}};var j1=C(.1,.08,.1),lf=C(1,.62,.18),ts=Math.PI/180;function Kn(i,t=new T(0,1,0),e=new un){let n=i.clone().normalize(),s=new T().crossVectors(t,n);s.lengthSq()<1e-8&&s.set(1,0,0),s.normalize();let r=new T().crossVectors(n,s);return e.setFromRotationMatrix(new ke().makeBasis(s,r,n))}var Hh=class{constructor(){this.v=0,this.vel=0}step(t,e,n,s){let r=e*Math.PI*2;this.vel+=(-2*n*r*this.vel-r*r*(this.v-t))*s,this.v+=this.vel*s}kick(t){this.vel+=t}},t_=(i,t)=>{let e=(t-i)%360;return e>180&&(e-=360),e<-180&&(e+=360),e};function e_(i,t=.035){return lt(i,t)}var Ss=class{constructor(t,e,n=1,s=20,r=!0,o=!0){this.root=new Cn,this.root.name="DuckModel",t.add(this.root),this.scale=n,this.move01=0,this.worldVel=new T,this.worldYaw=0,this.frozen=!1,this._flash=0,this._punch=0,this._fade=0,this._t=0,this._quackT=0,this._visible=!0,this._tint=[0,0,0,0],this.mats=[];let a=new Map,l=o?(c,h=.035)=>{let u=c.join(",")+"|"+h;if(a.has(u))return a.get(u);let d=tf(c,h,s);return a.set(u,d),this.mats.push(d),d}:(c,h)=>{let u=Jt.stencil;Jt.stencil=s;let d=lt(c,h);return Jt.stencil=u,d};this._construct(e,r,l),this._prevVel=new T,this._prevYaw=0,["_leanF","_leanS","_squash","_twist","_hatX","_hatZ","_recoilX","_recoilZ","_look"].forEach(c=>this[c]=new Hh),this._phase=0,this._blinkT=2,this._blink=0,this._lookT=3,this._lookTarget=0,this._prevStepSign=1}_construct(t,e,n){let s=rt.BodyColors[Math.max(0,Math.min(9,t.body))],r=rt.BeakColors[Math.max(0,Math.min(9,t.beak))],o=n(s,.03),a=n(Ve(s,C(.8,.78,.86),.25),.025),l=n(r,.025),c=n(Qi(r,.85),.025),h=n(j1,0),u=this.pivot=Kt(this.root,null,"Pivot");u.scale.setScalar(this.scale),this.footL=V("Sphere",u,[-.16,.04,.06],[.2,.08,.27],n(lf,.02)),this.footR=V("Sphere",u,[.16,.04,.06],[.2,.08,.27],n(lf,.02)),this.body=V("Sphere",u,[0,.5,0],[.8,.9,.76],o),V("Sphere",this.body,[0,.05,-.46],[.25,.22,.2],o);let d=[[1,1,1],[1.3,.9,.95],[.9,.9,1.45],[.7,.75,.8],[1.05,1.35,1],[.75,.85,1.3],[1.45,.7,1.1],[1.15,1.1,.9],[1.2,.55,1],[1.35,1.3,1.3]],f=d[t.beak]||d[0];this.beakTop=V("Sphere",u,[0,.64,.36],[.46*f[0],.22*f[1],.36*f[2]],l),this.beakBottom=V("Sphere",u,[0,.53,.33],[.34*f[0],.15*f[1],.28*f[2]],c),this._eyes(t.eyes,h,n),this.wingL=V("Sphere",u,[-.39,.45,-.02],[.12,.3,.24],a,[0,0,-12]),this.wingR=V("Sphere",u,[.39,.45,-.02],[.12,.3,.24],a,[0,0,12]),e&&(this.hat=yo(u,rt.Equipment[Math.max(0,Math.min(7,t.equip))],n))}_eyes(t,e,n){let s=n(C(1,1,1),.015),r=n(C(1,.85,.2),.01),o=this.eyes=Kt(this.pivot,[0,.77,.3],"Eyes");for(let a=-1;a<=1;a+=2){let l=[.17*a,0,0],c=(u,d)=>[u[0]+d[0],u[1]+d[1],u[2]+d[2]];switch(t===9&&a>0?7:t){case 1:V("Sphere",o,l,[.11,.13,.08],e);break;case 2:V("Sphere",o,l,[.11,.035,.05],e);break;case 3:V("Sphere",o,l,[.08,.08,.08],e),V("Cube",o,c(l,[0,.08,.01]),[.13,.03,.03],e,[0,0,20*a]);break;case 4:V("Sphere",o,l,[.1,.12,.07],e),V("Sphere",o,c(l,[-.02,.03,.03]),[.035,.035,.035],s);break;case 5:V("Cube",o,c(l,[-.025,0,0]),[.06,.025,.03],e,[0,0,35]),V("Cube",o,c(l,[.025,0,0]),[.06,.025,.03],e,[0,0,-35]);break;case 6:V("Sphere",o,l,[.13,.14,.07],s),V("Sphere",o,c(l,[0,0,.03]),[.05,.05,.05],e);break;case 7:V("Cube",o,l,[.1,.02,.03],e);break;case 8:V("Sphere",o,l,[.1,.11,.07],e),V("Cube",o,c(l,[0,0,.035]),[.045,.045,.045],r,[0,0,45]);break;default:V("Sphere",o,l,[.075,.075,.075],e)}}}flash(t=1){this._flash=Math.max(this._flash,t)}setTint(t){let e=this._tint;Math.abs(t[3]-e[3])<.01&&Math.abs(t[0]-e[0])<.01&&Math.abs(t[1]-e[1])<.01&&Math.abs(t[2]-e[2])<.01||(this._tint=t.slice(),this._apply())}punch(){this._punch=1,this._squash.kick(-5.5),this._recoilX.kick(-90),this._hatX.kick(-120)}hit(t){this.flash();let e=Math.cos(this.worldYaw),n=Math.sin(this.worldYaw),s=e*t.x-n*t.z,r=n*t.x+e*t.z;this._recoilX.kick(r*260),this._recoilZ.kick(-s*260),this._squash.kick(-4),this._hatX.kick(r*200)}land(){this._squash.kick(-7),this._hatX.kick(80)}quack(){this._quackT=.28,this._squash.kick(3)}setFade(t){Math.abs(t-this._fade)<1e-4||(this._fade=t,this._apply())}setVisible(t){this._visible!==t&&(this._visible=t,this.root.visible=t)}_apply(){for(let t of this.mats)t.uniforms.uFade.value=this._fade,t.uniforms.uFlash.value=this._flash,t.uniforms.uTint.value.set(this._tint[0],this._tint[1],this._tint[2],this._tint[3]),t.userData.outline&&(t.userData.outline.uniforms.uFade.value=this._fade)}dispose(){this.root.parent&&this.root.parent.remove(this.root);for(let t of this.mats)t.dispose(),t.userData.outline&&t.userData.outline.dispose()}update(t){let e=Math.min(t,.05);if(e<=0)return;if(this.frozen){this._flash>0&&(this._flash=Math.max(0,this._flash-e*7),this._apply());return}this._t+=e;let n=this.worldVel,s=n.x,r=n.z,o=Math.cos(this.worldYaw),a=Math.sin(this.worldYaw),l=o*s-a*r,c=a*s+o*r,h=(s-this._prevVel.x)/e,u=(r-this._prevVel.z)/e;this._prevVel.set(s,0,r);let d=o*h-a*u,f=a*h+o*u,g=Math.hypot(s,r),x=Math.max(this.move01,Math.min(1,g/4.3)),m=this.worldYaw/ts,p=t_(this._prevYaw,m)/e;this._prevYaw=m;let y=(J,Y,nt)=>Math.max(Y,Math.min(nt,J));this._leanF.step(y(c*2.2+f*.35,-16,16),2.2,.45,e),this._leanS.step(y(-l*2.2-d*.35-p*.012,-14,14),2.2,.45,e),this._twist.step(y(-p*.04,-25,25),3,.5,e),this._squash.step(0,3.2,.32,e),this._recoilX.step(0,3.5,.35,e),this._recoilZ.step(0,3.5,.35,e),this._hatX.step(this._leanF.v*.8,4.5,.18,e),this._hatZ.step(this._leanS.v*.8-p*.01,4.5,.18,e),this._phase+=g*e*3.1;let w=Math.sin(this._phase),v=Math.abs(w)*.075*x,D=w*10*x;x>.2&&Math.abs(w)<.15&&this._prevStepSign!==Math.sign(w)&&(this._squash.kick(-1.2*x),this._prevStepSign=Math.sign(w));let A=1-x,R=Math.sin(this._t*2.4)*.025*A;this._lookT-=e,this._lookT<=0&&(this._lookT=1.5+Math.random()*3,this._lookTarget=A>.5&&Math.random()<.6?-28+Math.random()*56:0),this._look.step(this._lookTarget*A,1.6,.6,e);let L=y(this._squash.v*.05,-.28,.28),M=1+L+R,S=1-L*.55-R*.4;this.pivot.position.set(0,v,this._punch*.06),Gs(this.pivot,[this._leanF.v+this._recoilX.v*.12,this._twist.v+this._look.v*.35,D+this._leanS.v+this._recoilZ.v*.12]),this.pivot.scale.set(S*this.scale,M*this.scale,S*this.scale);let U=this._look.v*.4;this.beakTop.rotation.set(0,U*ts,0),this.eyes.rotation.set(0,U*ts,0);let W=.1*x;this.footL.position.set(-.16,.04+Math.max(0,w)*.1*x-v,.06+w*W),this.footR.position.set(.16,.04+Math.max(0,-w)*.1*x-v,.06-w*W),this.footL.rotation.set(-w*25*x*ts,0,0),this.footR.rotation.set(w*25*x*ts,0,0);let z=Math.max(x*.45,this._punch,Math.min(1,Math.abs(p)/600)),H=Math.sin(this._t*22)*30*z;Gs(this.wingL,[0,0,-12-H-this._leanS.v*.5]),Gs(this.wingR,[0,0,12+H-this._leanS.v*.5]),this.hat&&Gs(this.hat,[this._hatX.v*.5+(this.hat.userData.baseX||0),0,this._hatZ.v*.5+(this.hat.userData.baseZ||0)]),this._blinkT-=e,this._blinkT<=0&&(this._blink=.13,this._blinkT=1.8+Math.random()*3.2),this._blink>0&&(this._blink-=e),this.eyes.scale.set(1,this._blink>0?.12:1,1),this._quackT>0?(this._quackT-=e,this.beakBottom.rotation.x=Math.abs(Math.sin(this._quackT*34))*22*ts):this.beakBottom.rotation.x+=(0-this.beakBottom.rotation.x)*Math.min(1,e*12),this._punch=Math.max(0,this._punch-e*6),this._flash>0&&(this._flash=Math.max(0,this._flash-e*7),this._apply())}};function Vh(i,t,e,n,s){let r=t.clone().add(e).multiplyScalar(.5),o=e.clone().sub(t),a=o.length(),l=new T(r.x,0,r.z+.03).normalize(),c=Kn(o.clone().normalize()),h=new T().crossVectors(new T(0,1,0),o.clone().normalize()).dot(l)>0?1:-1;c=c.multiply(new un().setFromEuler(new Rn(0,0,38*h*ts,"YXZ")));let u=r.clone().addScaledVector(l,.02).add(new T(0,.04,0));V("Sphere",i,[u.x,u.y,u.z],[.2,.07,a*1.12],n).quaternion.copy(c);let f=r.clone().addScaledVector(l,.07).add(new T(0,.1,0));V("Sphere",i,[f.x,f.y,f.z],[.05,.03,a*.95],s).quaternion.copy(c)}function cf(i,t,e,n){let s=new T(.4,.45,.38),r=new T(t.x/s.x,t.y/s.y,t.z/s.z).normalize(),o=new T(e.x/s.x,e.y/s.y,e.z/s.z).normalize(),a=9,l=r.angleTo(o);for(let c=1;c<=a;c++){let h=c/a,u=l<1e-4?r.clone():r.clone().multiplyScalar(Math.sin((1-h)*l)/Math.sin(l)).addScaledVector(o,Math.sin(h*l)/Math.sin(l)),d=new T(u.x*s.x,u.y*s.y,u.z*s.z).multiplyScalar(1.025).add(new T(0,.5,0)),f=new T(u.x/s.x,u.y/s.y,u.z/s.z).normalize(),g=V("Sphere",i,[d.x,d.y,d.z],[.065,.045,.016],n);Kn(f,new T(0,1,0),g.quaternion)}}function yo(i,t,e=e_){let n=Kt(i,null,"Equip"),s=e(t.tint,.025),r=e(C(.1,.08,.1),.01);switch(t.style){case He.TopHat:V("Cylinder",n,[0,.93,-.02],[.52,.02,.52],s),V("Cylinder",n,[0,1.13,-.02],[.34,.2,.34],s),V("Cylinder",n,[0,.99,-.02],[.35,.04,.35],e(C(.85,.15,.2),.01)),n.userData.baseX=-8,n.userData.baseZ=8,Gs(n,[-8,0,8]);break;case He.Sunglasses:for(let o=-1;o<=1;o+=2)V("Cube",n,[.17*o,.78,.36],[.19,.12,.05],s,[0,12*o,0]);V("Cube",n,[0,.8,.385],[.14,.025,.03],s),V("Cube",n,[-.2,.81,.39],[.05,.02,.01],e(C(1,1,1),0),[0,0,30]),V("Sphere",n,[0,.95,-.05],[.16,.14,.3],e(C(1,.9,.3),.02),[-30,0,0]);break;case He.Mustache:{for(let l=-1;l<=1;l+=2)V("Capsule",n,[.11*l,.585,.52],[.07,.09,.07],s,[0,0,70*l]),V("Sphere",n,[.21*l,.62,.5],[.06,.06,.06],s);let o=e(C(1,.82,.25),.01);ee(n_,n,[.17,.77,.37],[.2,.2,.2],o,[-90,0,0]);let a=e(C(.2,.17,.15),.025);V("Sphere",n,[0,.95,-.02],[.42,.28,.42],a),V("Cylinder",n,[0,.9,-.02],[.56,.015,.56],a);break}case He.Cowboy:V("Sphere",n,[0,.93,-.02],[.85,.06,.7],s),V("Cylinder",n,[0,1.04,-.02],[.36,.12,.32],s),V("Sphere",n,[0,1.15,-.02],[.36,.1,.32],s),V("Cylinder",n,[0,.97,-.02],[.37,.03,.33],e(C(.3,.18,.1),.01)),V("Sphere",n,[0,.42,.2],[.55,.12,.42],e(C(.85,.2,.2),.02));break;case He.Pirate:{let o=e(C(1,.8,.25),.012),a=e(C(.98,.96,.9),.01);V("Sphere",n,[0,1,-.03],[.44,.3,.4],s);let l=(g,x,m)=>new T(g,x,m),c=l(0,.97,.34),h=l(-.37,.99,-.22),u=l(.37,.99,-.22);Vh(n,c,h,s,o),Vh(n,u,c,s,o),Vh(n,h,u,s,o),V("Capsule",n,[0,1,.205],[.032,.095,.032],a,[0,0,55]),V("Capsule",n,[0,1,.205],[.032,.095,.032],a,[0,0,-55]),V("Sphere",n,[0,1.075,.205],[.13,.115,.06],a),V("Sphere",n,[0,1.03,.215],[.08,.05,.045],a);let d=e(C(.08,.07,.09),0);V("Sphere",n,[-.03,1.078,.236],[.036,.04,.012],d),V("Sphere",n,[.03,1.078,.236],[.036,.04,.012],d),V("Sphere",n,[-.17,.77,.338],[.15,.14,.045],r);let f=l(-.17,.27,.338);cf(n,f,l(-.36,.42,-.05),r),cf(n,f,l(.22,.44,.22),r);break}case He.Crown:{let o=e(C(1,.8,.2),.02);V("Cylinder",n,[0,.98,-.02],[.36,.06,.36],o);for(let a=0;a<5;a++){let l=a*Math.PI*2/5,c=[Math.sin(l)*.16,1.03,Math.cos(l)*.16-.02];ee(Ft.cone,n,c,[.1,.16,.1],o),V("Sphere",n,[c[0],c[1]+.17,c[2]],[.04,.04,.04],o)}V("Sphere",n,[0,.98,.17],[.07,.07,.07],e(C(.9,.15,.3),.01)),V("Sphere",n,[0,.45,-.22],[.82,.62,.4],e(C(.75,.12,.22),.025));break}case He.Chef:{let o=e(C(1,1,1),.025);V("Cylinder",n,[0,1,-.02],[.36,.1,.36],o),V("Sphere",n,[0,1.2,-.02],[.46,.3,.46],o),V("Sphere",n,[-.13,1.18,.05],[.24,.24,.24],o),V("Sphere",n,[.13,1.18,.05],[.24,.24,.24],o),V("Sphere",n,[0,.4,.22],[.4,.12,.3],e(C(.9,.25,.25),.02));break}case He.Headphones:{let o=e(C(.25,.25,.3),.015);for(let a=0;a<=6;a++){let l=(-80+160*a/6)*ts;V("Cube",n,[Math.sin(l)*.42,.66+Math.cos(l)*.36,-.02],[.12,.06,.1],o,[0,0,-l/ts])}for(let a=-1;a<=1;a+=2)V("Cylinder",n,[.42*a,.66,-.02],[.26,.06,.26],s,[0,0,90]),V("Cylinder",n,[.46*a,.66,-.02],[.16,.03,.16],e(C(1,1,1),.01),[0,0,90]);break}}return n}var n_=Dh(.42,.5,24);function Br(i,t,e=1,n=60){let s=Jt.stencil;Jt.stencil=n;let r=Kt(i,null,"PetitDuck");r.scale.setScalar(e*.8);let o=lt(t.color,.022),a=lt(C(1,.8,.12),.02),l=lt(C(.98,.7,.1),.02),c=lt(C(.1,.08,.1),0),h=lt(C(1,.62,.66),0);return V("Sphere",r,[0,.15,0],[.38,.32,.35],o),V("Sphere",r,[-.17,.13,-.02],[.07,.13,.12],o,[0,0,20]),V("Sphere",r,[.17,.13,-.02],[.07,.13,.12],o,[0,0,-20]),V("Sphere",r,[0,.15,.17],[.19,.085,.12],a),V("Sphere",r,[0,.095,.165],[.14,.07,.1],l),V("Sphere",r,[-.075,.235,.14],[.032,.036,.02],c),V("Sphere",r,[.075,.235,.14],[.032,.036,.02],c),V("Sphere",r,[-.125,.16,.125],[.05,.025,.02],h,[0,-35,0]),V("Sphere",r,[.125,.16,.125],[.05,.025,.02],h,[0,35,0]),Jt.stencil=s,r}function hf(i){let t=Kt(i,null,"IceBlock"),e=Ke(C(.72,.92,1,.5)),n=Ke(C(1,1,1,.55));return ee(Ft.cube,t,[0,.55,0],[1,1.15,1],e,[0,20,0]),ee(Ft.cube,t,[.18,.8,-.1],[.6,.8,.6],e,[12,50,8]),ee(Ft.cube,t,[-.42,.35,.2],[.2,.6,.2],e,[0,30,25]),ee(Ft.cube,t,[.4,.25,.3],[.16,.45,.16],e,[0,-20,-30]),ee(Ft.cube,t,[-.2,.9,-.52],[.08,.5,.02],n,[0,20,30]),sn(t),t}function uf(i){let t=Kt(i,[0,1.3,0],"StunStars");for(let e=0;e<3;e++){let n=e*Math.PI*2/3;ee(_o.star,t,[Math.cos(n)*.38,0,Math.sin(n)*.38],[.26,.26,.26],Ke(C(1,.92,.3)),[60,0,0])}return sn(t),t}var Xt={match:null,flow:null,world:null,scene:null,camera:null,renderer:null},bn={Countdown:0,Playing:1,Ended:2};me.enabled=!1;var i_=new T(0,1,0),Gh=new T(.353,.788,-.504).normalize(),Ti={init(i){let t=new Ea({antialias:!0,stencil:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});t.outputColorSpace=vs,t.shadowMap.enabled=!0,t.shadowMap.type=xh,t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.domElement.dataset.game="1",t.domElement.id="gl",i.appendChild(t.domElement);let e=new Ar;e.background=new he(.78,.9,1);let n=new Cn;n.name="World(Unity)",n.scale.set(1,1,-1),e.add(n);let s=new zn(42,16/9,.1,220),r=new Rr(16777215,1);r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let o=r.shadow.camera;o.left=-16,o.right=16,o.top=16,o.bottom=-16,o.near=1,o.far=80,r.shadow.bias=-8e-4,r.shadow.normalBias=.03,n.add(r),n.add(r.target),O.init(n),Object.assign(Xt,{renderer:t,scene:e,world:n,camera:s,sun:r}),this.renderer=t,this.scene=e,this.world=n,this.camera=s,this.sun=r,Xt.screenToGround=(a,l,c)=>this.screenToGround(a,l,c),Xt.worldToScreen=a=>this.worldToScreen(a),this.resize(),addEventListener("resize",()=>this.resize())},resize(){let i=innerWidth,t=innerHeight;this.renderer.setSize(i,t),this.camera.aspect=i/t,this.camera.updateProjectionMatrix();let e=new At;this.renderer.getDrawingBufferSize(e),Jt.res.copy(e),fo(1),this.w=i,this.h=t},setCamera(i,t,e){let n=this.camera;n.position.set(i.x,i.y,-i.z);let s=new T(i.x+t.x,i.y+t.y,-(i.z+t.z));n.up.set(0,1,0),n.lookAt(s),n.fov!==e&&(n.fov=e,n.updateProjectionMatrix()),Kn(t,i_,zh.quat),n.updateMatrixWorld()},setShadowFocus(i,t=16){let e=this.sun;e.target.position.set(i.x,0,i.z),e.position.set(i.x+Gh.x*30,Gh.y*30,i.z+Gh.z*30);let n=e.shadow.camera;n.right!==t&&(n.left=-t,n.right=t,n.top=t,n.bottom=-t,n.updateProjectionMatrix())},screenToGround(i,t,e=0){let n=this.camera,s=new T(i/this.w*2-1,-(t/this.h)*2+1,.5);s.unproject(n);let r=s.sub(n.position).normalize();if(Math.abs(r.y)<1e-5)return null;let o=(e-n.position.y)/r.y;if(o<0)return null;let a=n.position.clone().addScaledVector(r,o);return new T(a.x,a.y,-a.z)},worldToScreen(i){let t=new T(i.x,i.y,-i.z),e=t.clone().applyMatrix4(this.camera.matrixWorldInverse).z;return t.project(this.camera),{x:(t.x+1)*.5*this.w,y:(1-t.y)*.5*this.h,z:-e}},render(){this.renderer.render(this.scene,this.camera)}};var ge=22050,gn=null,wo=null,$a=null,Or=null,mf={},Wh=7,s_=()=>(Wh=Wh*1103515245+12345&2147483647,Wh/2147483647),In=()=>s_()*2-1,Sn=(i,t,e)=>i+(t-i)*Math.max(0,Math.min(1,e)),Ce=i=>Math.sin(i*Math.PI*2),ws=i=>i-Math.floor(i)<.5?1:-1,Xs=i=>2*(i-Math.floor(i))-1,Ze=(i,t,e)=>i<t?i/t:Math.max(0,Math.min(1,1-(i-t)/e)),vo=(i,t,e)=>t[Math.min(t.length-1,Math.floor(i/e))],Ai=(i,t,e)=>Math.max(t,Math.min(e,i));function de(i,t){let e=Math.ceil(i*ge),n=new Float32Array(e);for(let s=0;s<e;s++){let r=s/ge;n[s]=Ai(t(r,r),-1,1)}return n}var Eo=class{constructor(){this.low=0,this.band=0}Band(t,e,n){let s=2*Math.sin(Math.PI*Math.min(e,ge*.2)/ge);this.low+=s*this.band;let r=t-this.low-n*this.band;return this.band+=s*r,this.band}};function df(i){let e=Math.ceil(.3*ge),n=new Float32Array(e),s=new Eo,r=new Eo,o=0;for(let a=0;a<e;a++){let l=a/ge,c=l/.3,h=(380+220*Math.sin(Ai(c*1.4,0,1)*Math.PI)-120*c+Math.sin(l*85)*18)*i;o+=h/ge;let u=o-Math.floor(o),d=(2*u-1)*.6+(u<.18?.8:-.2),f=Sn(700,1e3,c*2)*i,g=Sn(1100,1700,c*1.6)*i,x=s.Band(d,f,.22)*1.2+r.Band(d,g,.18)*.8+d*.08,m=Ze(l,.012,.3-.012)*(c>.3&&c<.38?.35:1);n[a]=Ai(x*m*.5,-1,1)}return n}function r_(i,t){let e=Math.ceil(i*ge),n=new Float32Array(e),s=new Eo;for(let r=0;r<e;r++){let o=r/ge,a=o/i,l=s.Band(In(),Sn(600,3500,a),.4);n[r]=Ai(l*Math.sin(a*Math.PI)*t*1.6,-1,1)}return n}function Xa(i,t,e,n){let s=i-t;if(s<0||s>.15)return 0;let r=e*s+.5*n*s*s;return Math.sin(r*Math.PI*2)*Math.sin(s/.15*Math.PI)}function Ya(i,t,e){let n=0;for(let s=0;s<t.length;s++){let r=i-t[s];if(r<0)continue;let o=Math.min(1,r/.004);n+=o*(Math.sin(e[s]*r*Math.PI*2)*Math.exp(-r*6.5)+.28*Math.sin(e[s]*2.005*r*Math.PI*2)*Math.exp(-r*11))}return n}function o_(i,t,e){if(i<t||i>e)return 0;let n=0;for(let s=0;s<6;s++){let r=t+(e-t)*(s*.13+.05*(s%2)),o=i-r;o<0||(n+=Math.sin((3e3+450*s)*o*Math.PI*2)*Math.exp(-o*25))}return n*Ai((e-i)/.2,0,1)}function a_(){let i={};return i.shoot=de(.12,(t,e)=>ws(e*Sn(900,380,t/.12))*Ze(t,.005,.11)*.35),i.heavy=de(.2,(t,e)=>(In()*.6+ws(e*Sn(220,90,t/.2))*.5)*Ze(t,.003,.19)*.45),i.hit=de(.1,(t,e)=>(In()*.5+Ce(e*160))*Ze(t,.002,.09)*.5),i.boom=de(.45,(t,e)=>(In()*Math.exp(-t*9)+Ce(e*Sn(120,40,t/.45))*Math.exp(-t*6))*.6),i.quack=df(1),i.quackHi=df(1.25),i.pickup=de(.22,(t,e)=>Ce(e*(t<.08?880:1320))*Ze(t,.003,.21)*.45),i.beep=de(.18,(t,e)=>ws(e*660)*Ze(t,.003,.17)*.3),i.go=de(.5,(t,e)=>(ws(e*990)*.5+Ce(e*1980)*.3)*Ze(t,.003,.48)*.35),i.whoosh=de(.25,t=>In()*Math.sin(t/.25*Math.PI)*.35),i.splash=de(.5,t=>In()*Math.exp(-t*6)*(.6+.4*Math.sin(t*70))*.5),i.ult=de(.6,(t,e)=>(Xs(e*Sn(200,800,t/.6))*.4+In()*.2)*Ze(t,.01,.58)*.45),i.click=de(.06,(t,e)=>Ce(e*1400)*Ze(t,.001,.055)*.4),i.coin=de(.35,(t,e)=>Ce(e*(t<.1?988:1319))*Ze(t,.002,.34)*.4),i.win=de(1.1,(t,e)=>Ce(e*vo(t,[523,659,784,1047],.18))*Ze(t,.01,1.08)*.4),i.lose=de(1,(t,e)=>ws(e*vo(t,[392,349,311,262],.2))*Ze(t,.01,.98)*.2),i.death=de(.4,(t,e)=>Xs(e*Sn(600,150,t/.4))*Ze(t,.005,.38)*.35),i.laser=de(.2,(t,e)=>(Ce(e*Sn(1500,420,Math.pow(t/.2,.5)))*.7+ws(e*Sn(750,210,t/.2))*.15)*Ze(t,.002,.19)*.4),i.card=de(.12,(t,e)=>(In()*Math.exp(-t*40)*.5+Ce(e*2400)*Math.exp(-t*60)*.3)*.6),i.ice=de(.35,(t,e)=>(Ce(e*2093)+Ce(e*2637)*.7+Ce(e*3136)*.5)*Math.exp(-t*12)*.18+In()*Math.exp(-t*60)*.2),i.wave=de(.3,(t,e)=>Xs(e*Sn(220,120,t/.3))*(.6+.4*Math.sin(t*70))*Ze(t,.01,.28)*.3),i.cannon=de(.4,(t,e)=>(Ce(e*Sn(140,45,t/.4))*Math.exp(-t*7)+In()*Math.exp(-t*25)*.6)*.55),i.throw=de(.22,(t,e)=>In()*Math.sin(t/.22*Math.PI)*.25+Ce(e*Sn(300,500,t/.22))*Ze(t,.02,.2)*.1),i.swing=r_(.2,.4),i.zap=de(.28,(t,e)=>(ws(e*90)*.4+ws(e*180+Math.sin(t*400))*.3+(In()>.6?.8:0))*Ze(t,.003,.27)*.3),i.shield=de(.5,(t,e)=>Ce(e*vo(t,[784,988,1175,1568],.08))*Ze(t,.005,.48)*.3+Ce(e*3136)*Math.exp(-t*6)*.08),i.soup=de(.5,(t,e)=>Ce(e*(300+200*Math.abs(Math.sin(t*37))))*(Math.sin(t*37)>.7?1:.15)*Ze(t,.01,.48)*.35),i.magic=de(.8,(t,e)=>Ce(e*vo(t,[1047,1319,1568,2093,2637],.09))*Ze(t,.005,.78)*.28+In()*Math.sin(Ai(t/.4,0,1)*Math.PI)*.12),i.amp=de(.6,(t,e)=>(Ce(e*55)*Math.exp(-t*5)*.8+(Xs(e*523)+Xs(e*659)+Xs(e*784))*.12*Ze(t,.005,.35))*.45),i.freeze=de(.6,(t,e)=>(In()*Math.exp(-t*18)*.5+(Ce(e*1760)+Ce(e*2349)*.6+Ce(e*3520)*.4)*Math.exp(-t*5)*.25)*.6),i.bass=de(.6,(t,e)=>Ai(Ce(e*Sn(110,38,t/.6))*1.6,-1,1)*Math.exp(-t*4)*.6),i.beam=de(.9,(t,e)=>(Xs(e*Sn(180,520,Ai(t/.25,0,1)))*.3+Ce(e*1040)*.2+In()*.25)*Ze(t,.01,.88)*.4),i.splat=de(.35,(t,e)=>(In()*Math.exp(-t*14)+Ce(e*Sn(220,80,t/.35))*Math.exp(-t*10)*.6)*.45),i.break=de(.4,(t,e)=>(In()*Math.exp(-t*10)*.6+Ce(e*2600)*Math.exp(-t*15)*.3+Ce(e*3900)*Math.exp(-t*20)*.2)*.5),i.open=de(.12,(t,e)=>Ce(e*Sn(600,900,t/.12))*Ze(t,.003,.11)*.3),i.close=de(.12,(t,e)=>Ce(e*Sn(900,600,t/.12))*Ze(t,.003,.11)*.3),i.gachaPull=de(.95,t=>Xa(t,0,280,5200)*.55+Xa(t,.1,420,6400)*.35+Ya(t,[.22,.3,.38,.5],[1319,1568,2093,2637])*.26),i.gachaNew=de(1.4,t=>Ya(t,[0,.07,.14,.21,.32],[1047,1319,1568,2093,2637])*.22+Ya(t,[.32],[1568])*.18+Xa(t,0,520,7e3)*.25+o_(t,.35,1.2)*.1),i.gachaDup=de(.7,t=>Xa(t,0,360,5e3)*.4+Ya(t,[.06,.15],[1568,2093])*.26),i.unlock=de(.9,(t,e)=>Ce(e*vo(t,[784,1047,1319,1568,2093],.1))*Ze(t,.005,.88)*.35),i}var Mo=null;function l_(){if(gn)return!0;try{let i=window.AudioContext||window.webkitAudioContext;gn=new i,wo=gn.createGain(),wo.connect(gn.destination),$a=gn.createGain(),$a.connect(wo),Or=gn.createGain(),Or.gain.value=0,Or.connect(wo),Xh(),Mo||(Mo=a_());for(let t in Mo){let e=gn.createBuffer(1,Mo[t].length,ge);e.copyToChannel(Mo[t],0),mf[t]=e}return setTimeout(f_,50),!0}catch{return gn=null,!1}}function Xh(){gn&&(wo.gain.value=gi.master,$a.gain.value=gi.sfx)}var gf=()=>{l_()&&gn.state==="suspended"&&gn.resume()};addEventListener("pointerdown",gf);addEventListener("keydown",gf);var qh={},at={Volume:.55,play(i,t=1,e=1){if(!gn||gn.state!=="running")return;let n=mf[i];if(!n)return;let s=gn.currentTime;if(qh[i]&&s-qh[i]<.025)return;qh[i]=s;let r=gn.createBufferSource();r.buffer=n,r.playbackRate.value=e*(.95+Math.random()*.1);let o=gn.createGain();o.gain.value=t*at.Volume,r.connect(o),o.connect($a),r.start()}},Za=0,bo=0,ff=!1,zr={MaxVolume:.42,lobby(i){Za=i?zr.MaxVolume:0},update(i){bo+=Math.sign(Za-bo)*Math.min(Math.abs(Za-bo),i*(Za>bo?.5:.9)),Or&&(Or.gain.value=bo*gi.music)}},c_=128,Hn=60/c_/2,pf=[76,-1,79,76,72,-1,74,76,74,-1,71,74,79,-1,0,0,72,-1,76,72,81,-1,79,76,77,-1,76,74,72,-1,0,0,76,79,84,-1,79,76,72,76,79,-1,77,76,74,-1,71,74,72,76,81,-1,79,76,74,72,74,-1,72,-1,71,74,79,-1,81,-1,79,77,76,-1,77,-1,79,-1,77,76,74,-1,0,74,76,-1,79,-1,83,-1,79,76,81,-1,-1,79,76,-1,72,-1,77,81,84,-1,81,77,76,77,79,-1,83,-1,86,-1,83,79,84,-1,79,76,79,-1,76,74,72,-1,0,76,72,-1,0,0],h_=[48,43,45,41,48,43,45,43,41,43,40,45,41,43,48,48],u_=[[60,64,67],[59,62,67],[60,64,69],[60,65,69],[60,64,67],[59,62,67],[60,64,69],[59,62,67],[60,65,69],[59,62,67],[59,64,67],[60,64,69],[60,65,69],[59,62,67],[60,64,67],[60,64,67]],So=i=>440*Math.pow(2,(i-69)/12);function d_(){let t=Hn*8,e=Math.round(t*16*ge),n=new Float32Array(e),s=2026,r=()=>(s=s*16807%2147483647,s/2147483647),o=(p,y)=>{p%=e,p<0&&(p+=e),n[p]+=y},a=p=>p%2===1?Hn*.12:0,l=(p,y,w,v)=>{let D=Math.round(p*ge),A=Ai(v*1.6,.25,.9),R=Math.round(A*2.2*ge);for(let L=0;L<R;L++){let M=L/ge,S=Math.exp(-M*4.5/A)*Ai(M/.003,0,1),U=Math.sin(2*Math.PI*y*M)+.35*Math.sin(2*Math.PI*y*3.93*M)*Math.exp(-M*30)+.15*Math.sin(2*Math.PI*y*2*M)*Math.exp(-M*8);o(D+L,U*S*w)}},c=(p,y,w)=>{let v=Math.round(p*ge),D=Math.round(.9*ge);for(let A=0;A<D;A++){let R=A/ge,L=Math.exp(-R*5),M=Math.sin(2*Math.PI*y*R)+.4*Math.sin(2*Math.PI*y*2.76*R)*Math.exp(-R*12)+.2*Math.sin(2*Math.PI*y*5.4*R)*Math.exp(-R*25);o(v+A,M*L*w)}},h=(p,y,w)=>{let v=Math.round(p*ge),D=Math.round(.3*ge),A=0;for(let R=0;R<D;R++){let L=R/ge;A+=y/ge;let M=A-Math.floor(A),S=1-4*Math.abs(M-.5),U=Math.exp(-L*9)*Ai(L/.004,0,1);o(v+R,(S*.8+Math.sin(2*Math.PI*y*L)*.5)*U*w)}},u=(p,y,w,v)=>{for(let D=0;D<y.length;D++){let A=v?D:y.length-1-D,R=So(y[A]),L=Math.max(2,Math.round(ge/R)),M=new Float32Array(L);for(let H=0;H<L;H++)M[H]=r()*2-1;let S=Math.round((p+D*.014)*ge),U=Math.round(.7*ge),W=0,z=0;for(let H=0;H<U;H++){let J=M[W],Y=.5*(J+z)*.996;z=J,M[W]=Y,W=(W+1)%L,o(S+H,J*w*(1-H/U))}}},d=(p,y)=>{let w=Math.round(p*ge),v=Math.round(.25*ge),D=0;for(let A=0;A<v;A++){let R=A/ge,L=45+110*Math.exp(-R*30);D+=L/ge,o(w+A,Math.sin(2*Math.PI*D)*Math.exp(-R*14)*y)}},f=(p,y)=>{let w=Math.round(p*ge),v=Math.round(.18*ge),D=0;for(let A=0;A<v;A++){let R=A/ge,L=r()*2-1;D+=(L-D)*.5;let M=L-D,S=R<.03?Math.sin(R*330)>0?1:.3:Math.exp(-(R-.03)*25);o(w+A,M*S*y)}},g=(p,y)=>{let w=Math.round(p*ge),v=Math.round(.06*ge),D=0;for(let A=0;A<v;A++){let R=A/ge,L=r()*2-1,M=L-D;D=L,o(w+A,M*Math.sin(R/.06*Math.PI)*y)}};for(let p=0;p<16;p++){let y=p*t,w=p>=8;for(let R=0;R<8;R++){let L=pf[p*8+R];if(L<=0)continue;let M=1;for(;R+M<8&&pf[p*8+R+M]===-1;)M++;let S=y+R*Hn+a(R);l(S,So(L),.32,Hn*M),w&&c(S+Hn,So(L+12),.07)}let v=h_[p],D=[0,-99,12,-99,0,0,12,-99];for(let R=0;R<8;R++)D[R]>-99&&h(y+R*Hn+a(R),So(v+D[R]-12),R%4===0?.32:.2);let A=u_[p];u(y+Hn*2,A,.12,!0),u(y+Hn*6,A,.12,!0),u(y+Hn*7+a(7),A,.06,!1),d(y,.55),d(y+Hn*4,.5),p%2===1&&d(y+Hn*5+a(5),.3),f(y+Hn*2,.22),f(y+Hn*6,.22);for(let R=0;R<8;R++)g(y+R*Hn+a(R),R%2===0?.05:.08);if(p%4===3)for(let R=0;R<4;R++)c(y+(4+R)*Hn,So(84+R*2),.05)}let x=.001;for(let p=0;p<e;p++)n[p]=Math.tanh(n[p]*1.2),x=Math.max(x,Math.abs(n[p]));let m=.85/x;for(let p=0;p<e;p++)n[p]*=m;return n}function f_(){if(ff||!gn)return;ff=!0;let i=d_(),t=gn.createBuffer(1,i.length,ge);t.copyToChannel(i,0);let e=gn.createBufferSource();e.buffer=t,e.loop=!0,e.connect(Or),e.start()}var Qn={Ink:[.08,.06,.12,1],Yellow:[1,.8,.12,1],Blue:[.22,.58,1,1],Red:[1,.3,.3,1],Green:[.35,.88,.35,1],Purple:[.62,.38,1,1],PanelCol:[.16,.12,.3,.92],PanelLight:[.28,.22,.5,.95],CardCol:[.24,.19,.42,1],SelCol:[1,.85,.3,1],SoftText:[.82,.84,1,1],White:[1,1,1,1]},je=(i,t)=>[i[0],i[1],i[2],t],p_=(i,t)=>[i[0]*t,i[1]*t,i[2]*t,i[3]??1],Zs=(i,t,e)=>(e=Math.max(0,Math.min(1,e)),[0,1,2,3].map(n=>(i[n]??1)+((t[n]??1)-(i[n]??1))*e)),Fi=i=>`rgba(${i[0]*255|0},${i[1]*255|0},${i[2]*255|0},${i[3]??1})`,I=(i,t,e,n)=>({x:i,y:t,w:e,h:n}),Ys=(i,t)=>t.x>=i.x&&t.x<=i.x+i.w&&t.y>=i.y&&t.y<=i.y+i.h,m_='"Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',xf=new Map,_f=new WeakMap,_={W:1920,H:1080,Scale:1,Blocked:!1,ctx:null,canvas:null,dpr:1,mouse:{x:0,y:0},down:{x:-1,y:-1},clicked:!1,pressed:!1,held:!1,hotThisFrame:!1,init(i){let t=document.createElement("canvas");t.id="ui",t.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;",i.appendChild(t),this.canvas=t,this.ctx=t.getContext("2d")},begin(){let i=innerWidth,t=innerHeight,e=Math.min(window.devicePixelRatio||1,2);(this.canvas.width!==Math.round(i*e)||this.canvas.height!==Math.round(t*e))&&(this.canvas.width=Math.round(i*e),this.canvas.height=Math.round(t*e)),this.dpr=e,this.Scale=Math.min(t/1080,i/1600),this.H=t/this.Scale,this.W=i/this.Scale;let n=this.ctx;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,this.canvas.width,this.canvas.height),n.setTransform(this.Scale*e,0,0,this.Scale*e,0,0),n.lineJoin="round",n.lineCap="round",this.mouse={x:fe.x/this.Scale,y:fe.y/this.Scale},this.down={x:fe.downX/this.Scale,y:fe.downY/this.Scale},this.clicked=re.mouseUp(0),this.pressed=re.mouseDown(0),this.held=re.mouse(0),this.Blocked=!1},pulse(i=4){return .5+.5*Math.sin(Wt.unscaled*i)},hover(i){return!this.Blocked&&Ys(i,this.mouse)},over(i){return Ys(i,this.mouse)},hit(i){return this.Blocked?!1:this.clicked&&Ys(i,this.mouse)&&Ys(i,this.down)?(this.clicked=!1,!0):!1},anyPress(){return this.pressed},rect(i,t){let e=this.ctx;e.fillStyle=Fi(t),e.fillRect(i.x,i.y,i.w,i.h)},box(i,t,e=22){if(i.w<=0||i.h<=0||(t[3]??1)<=.002)return;let n=this.ctx,s=Math.max(0,Math.min(e,i.w*.5,i.h*.5));n.fillStyle=Fi(t),n.beginPath(),n.roundRect(i.x,i.y,i.w,i.h,s),n.fill()},panel(i,t,e=22,n=!0,s=5){let r=t[3]??1;n&&this.box(I(i.x,i.y+8,i.w,i.h),[0,0,0,.35*r],e),this.box(i,je(Qn.Ink,r),e),this.box(I(i.x+s,i.y+s,i.w-s*2,i.h-s*2),t,Math.max(4,e-s))},circle(i,t,e){if(t<=0)return;let n=this.ctx;n.fillStyle=Fi(e),n.beginPath(),n.arc(i.x,i.y,t,0,Math.PI*2),n.fill()},ellipse(i,t,e,n,s){let r=this.ctx;r.fillStyle=Fi(s),r.beginPath(),r.ellipse(i,t,e,n,0,0,Math.PI*2),r.fill()},glow(i,t,e){let n=this.ctx,s=n.createRadialGradient(i.x,i.y,0,i.x,i.y,t),r=[0,.45,.6,.75,.9,1];for(let o of r){let a=Math.max(0,Math.min(1,(o-.45)/.55)),l=a*a*(3-2*a),c=(1-l)*(1-l);s.addColorStop(o,Fi(je(e,(e[3]??1)*c)))}n.fillStyle=s,n.fillRect(i.x-t,i.y-t,t*2,t*2)},dim(i){this.rect(I(0,0,this.W,this.H),[.05,.03,.1,i])},font(i){return`${Math.max(1,i)}px ${m_}`},textWidth(i,t){let e=this.ctx;return e.font=this.font(t),e.measureText(i).width},_lines(i,t,e,n){let s=String(i).split(`
`);if(!n)return s;let r=[];for(let o of s){if(this.textWidth(o,t)<=e){r.push(o);continue}let a=o.split(" "),l="";for(let c of a){let h=l?l+" "+c:c;this.textWidth(h,t)<=e||!l?l=h:(r.push(l),l=c)}l&&r.push(l)}return r},_draw(i,t,e,n,s,r){let o=this.ctx;o.font=this.font(e);let a=this._lines(t,e,i.w,s),l=e*1.18,c=a.length*l,h=n[0],u=n[1],d=h==="U"?i.y:h==="L"?i.y+i.h-c:i.y+(i.h-c)/2;o.textAlign=u==="L"?"left":u==="R"?"right":"center",o.textBaseline="middle";let f=u==="L"?i.x:u==="R"?i.x+i.w:i.x+i.w/2;for(let g=0;g<a.length;g++)r(a[g],f,d+l*(g+.5)+e*.04)},text(i,t,e,n,s="MC",r=3,o=!0){let a=this.ctx,l=n[3]??1;l<=.003||this._draw(i,t,e,s,!1,(c,h,u)=>{r>0&&(a.fillStyle=a.strokeStyle=Fi(je(Qn.Ink,l)),a.lineWidth=r*2,o&&(a.strokeText(c,h,u+r*1.6),a.fillText(c,h,u+r*1.6)),a.strokeText(c,h,u)),a.fillStyle=Fi(n),a.fillText(c,h,u)})},textPlain(i,t,e,n,s="ML",r=!1){let o=this.ctx;this._draw(i,t,e,s,r,(a,l,c)=>{o.fillStyle=Fi(n),o.fillText(a,l,c)})},button(i,t,e,n=40,s=!0,r=null){let o=`${i.x|0}:${i.y|0}:${t}`,a=s&&!this.Blocked&&Ys(i,this.mouse),l=xf.get(o)||0,c=a?this.held?1:.35:0,h=Wt.udt*8;l=Math.abs(c-l)<=h?c:l+Math.sign(c-l)*h,xf.set(o,l),s||(e=Zs(e,[.5,.5,.55,1],.7));let u=a?1.03:1,d=i.x+i.w/2,f=i.y+i.h/2,g=I(d-i.w*u/2,f-i.h*u/2,i.w*u,i.h*u),x=a&&this.held?6:0;this.box(I(g.x,g.y+12,g.w,g.h),[0,0,0,.35],24),this.box(I(g.x,g.y+2,g.w,g.h+8),Qn.Ink,26);let m=I(g.x,g.y+x,g.w,g.h);this.box(I(m.x+5,m.y+5+8-x,m.w-10,m.h-10),p_(e,.7),20),this.box(I(m.x+5,m.y+5,m.w-10,m.h-18),e,20),this.box(I(m.x+14,m.y+10,m.w-28,(m.h-18)*.36),[1,1,1,.28],14);let p=m.y-4;return r!=null?(this.text(I(m.x,p-n*.25,m.w,m.h),t,n,Qn.White),this.text(I(m.x,p+n*.55,m.w,m.h),r,Math.round(n*.5),[1,1,.85,1],"MC",2)):this.text(I(m.x,p,m.w,m.h),t,n,Qn.White),s&&this.hit(i)?(at.play("click"),!0):!1},bar(i,t,e,n=null,s=8){this.box(i,Qn.Ink,s);let r=I(i.x+3,i.y+3,i.w-6,i.h-6);if(this.box(r,n||[.25,.2,.3,1],s-2),t=Math.max(0,Math.min(1,t)),t>.001){let o=I(r.x,r.y,Math.max(s,r.w*t),r.h);this.box(o,e,s-2),this.box(I(o.x+2,o.y+2,o.w-4,o.h*.38),[1,1,1,.3],s-4)}},_arc(i,t,e,n,s){let r=this.ctx;r.strokeStyle=Fi(s),r.lineWidth=n,r.lineCap="round",r.beginPath(),e>=.999?r.arc(i.x,i.y,t,0,Math.PI*2):r.arc(i.x,i.y,t,-Math.PI/2,-Math.PI/2+e*Math.PI*2),r.stroke()},radial(i,t,e,n,s=9){e=Math.max(0,Math.min(1,e));let r=n[3]??1;this._arc(i,t,1,s+7,je(Qn.Ink,.55*r)),this._arc(i,t,1,s,[1,1,1,.16*r]),e>=.01&&(this._arc(i,t,e,s+7,je(Qn.Ink,r)),this._arc(i,t,e,s,n),this._arc(i,t,e,s*.35,[1,1,1,.35*r]))},keyCap(i,t,e=22,n=!1){let s=n?1:4;this.box(I(i.x,i.y+3,i.w,i.h),[0,0,0,.3],10),this.box(i,Qn.Ink,10),this.box(I(i.x+3,i.y+3,i.w-6,i.h-6),[.7,.68,.78,1],7),this.box(I(i.x+3,i.y+3+(4-s),i.w-6,i.h-6-s-(4-s)),[.97,.96,1,1],7),this.textPlain(I(i.x,i.y+1+(4-s)*.5,i.w,i.h-s-2),t,e,Qn.Ink,"MC")},keyCapWidth(i,t){return Math.max(t*1.7,this.textWidth(i,t)+t*.9)},badge(i,t,e,n){this.circle(i,t,Qn.Ink),this.circle(i,t-3,e),n&&this.icon(i,t*1.45,n)},tex(i,t,e=null){if(!t)return;let n=t;if(e){let c=_f.get(t);c||(c=new Map,_f.set(t,c));let h=e.join(",");if(n=c.get(h),!n){n=document.createElement("canvas"),n.width=t.width,n.height=t.height;let u=n.getContext("2d");u.drawImage(t,0,0),u.globalCompositeOperation="multiply",u.fillStyle=Fi([e[0],e[1],e[2],1]),u.fillRect(0,0,n.width,n.height),u.globalCompositeOperation="destination-in",u.drawImage(t,0,0),c.set(h,n)}}let s=Math.min(i.w/t.width,i.h/t.height),r=t.width*s,o=t.height*s,a=this.ctx,l=a.globalAlpha;e&&(a.globalAlpha=e[3]??1),a.drawImage(n,i.x+(i.w-r)/2,i.y+(i.h-o)/2,r,o),a.globalAlpha=l},icon(i,t,e,n=1){if(!e)return;let s=this.ctx,r=s.globalAlpha;s.globalAlpha=n,s.drawImage(e,i.x-t/2,i.y-t/2,t,t),s.globalAlpha=r},eggIcon(i,t,e){this.ellipse(i.x,i.y,t*.42,t*.55,Qn.Ink),this.ellipse(i.x,i.y,t*.34,t*.47,e),this.ellipse(i.x-t*.11,i.y-t*.21,t*.09,t*.13,[1,1,1,.6])}};var To=[.08,.06,.12,1],yf=new Map,Ja=Math.PI/180,Ao=i=>i<0?0:i>1?1:i,Ka=(i,t)=>Math.hypot(i,t),We=(i,t,e)=>(n,s)=>Ka(n-i,s-t)-e,xi=(i,t,e,n,s=0,r=0)=>{let o=Math.cos(-r*Ja),a=Math.sin(-r*Ja);return(l,c)=>{let h=l-i,u=c-t,d=h*o-u*a,f=h*a+u*o,g=Math.abs(d)-e+s,x=Math.abs(f)-n+s;return Ka(Math.max(g,0),Math.max(x,0))+Math.min(Math.max(g,x),0)-s}},xn=(i,t,e,n,s)=>(r,o)=>{let a=r-i,l=o-t,c=e-i,h=n-t,u=Ao((a*c+l*h)/(c*c+h*h));return Ka(a-c*u,l-h*u)-s},wn=(...i)=>{let t=i.length/2,e=[],n=[];for(let s=0;s<t;s++)e.push(i[s*2]),n.push(i[s*2+1]);return(s,r)=>{let o=(s-e[0])**2+(r-n[0])**2,a=1;for(let l=0,c=t-1;l<t;c=l,l++){let h=e[c]-e[l],u=n[c]-n[l],d=s-e[l],f=r-n[l],g=Ao((d*h+f*u)/(h*h+u*u)),x=d-h*g,m=f-u*g;o=Math.min(o,x*x+m*m);let p=r>=n[l],y=r<n[c],w=h*f>u*d;(p&&y&&w||!p&&!y&&!w)&&(a=-a)}return a*Math.sqrt(o)}},g_=(i,t)=>(e,n)=>i(e,n)-t,es=(...i)=>(t,e)=>{let n=1e9;for(let s of i)n=Math.min(n,s(t,e));return n},Yh=(i,t,e)=>(n,s)=>{let r=i(n,s),o=t(n,s),a=Ao(.5+.5*(o-r)/e);return o+(r-o)*a-e*a*(1-a)},Zh=(i,t)=>(e,n)=>Math.max(i(e,n),-t(e,n)),vf=(i,t,e,n)=>(s,r)=>Math.abs(Ka(s-i,r-t)-e)-n,Ci=(i,t,e,n,s,r=90)=>{let o=[];for(let a=0;a<e*2;a++){let l=(r+a*180/e)*Ja,c=a%2===0?n:s;o.push(i+Math.cos(l)*c,t+Math.sin(l)*c)}return wn(...o)},Mf=(i,t,e)=>es(We(i-.3*e,t+.18*e,.36*e),We(i+.3*e,t+.18*e,.36*e),wn(i-.63*e,t+.06*e,i+.63*e,t+.06*e,i,t-.72*e)),bt=(i,t,e,n=.075)=>i.push({f:t,c:e.length===3?[...e,1]:e,o:n});function bf(i,t,e,n,s){bt(i,wn(t-.25*n,e-.05*n,t+.62*n,e+.82*n,t+.7*n,e+.7*n,t+.05*n,e-.25*n),s),bt(i,xn(t-.42*n,e+.05*n,t+.05*n,e-.42*n,.09*n),[1,.78,.2]),bt(i,xn(t-.2*n,e-.2*n,t-.55*n,e-.55*n,.085*n),[.6,.36,.22]),bt(i,We(t-.6*n,e-.6*n,.11*n),[1,.78,.2])}function Sf(i,t){bt(i,We(0,0,.78),t,.08),bt(i,We(0,0,.6),[1,1,1],0),bt(i,xn(0,0,0,.42,.07),To,0),bt(i,xn(0,0,.3,-.12,.07),To,0),bt(i,We(0,0,.09),t,0)}function wf(i,t,e=0){for(let n=0;n<2;n++){let s=e-.42+n*.5;bt(i,es(xn(s-.2,.55,s+.22,0,.13),xn(s+.22,0,s-.2,-.55,.13)),t)}}function x_(i){let t=[];switch(i){case"lock":bt(t,Zh(vf(0,.18,.36,.1),xi(0,-.2,.6,.38)),[.78,.8,.86]),bt(t,xn(-.36,.18,-.36,-.1,.1),[.78,.8,.86]),bt(t,xn(.36,.18,.36,-.1,.1),[.78,.8,.86]),bt(t,xi(0,-.38,.6,.44,.14),[1,.78,.18]),bt(t,xi(0,-.18,.48,.08,.06),[1,.9,.55],0),bt(t,es(We(0,-.36,.12),wn(-.08,-.4,.08,-.4,.05,-.62,-.05,-.62)),To,0);break;case"physical":bt(t,Ci(0,0,8,.86,.45,90),[1,.6,.25]),bt(t,Ci(0,0,8,.48,.24,112.5),[1,.92,.5],0);break;case"fire":bt(t,Yh(We(0,-.3,.52),wn(-.48,-.1,-.3,.45,-.12,.2,.05,.9,.3,.3,.45,.5,.5,-.1),.15),[1,.38,.14]),bt(t,Yh(We(0,-.38,.3),wn(-.26,-.3,-.05,.3,.26,-.3),.1),[1,.85,.25],0);break;case"ice":{let e=[];for(let n=0;n<3;n++){let s=n*60*Ja,r=Math.cos(s+Math.PI/2),o=Math.sin(s+Math.PI/2);e.push(xn(-r*.78,-o*.78,r*.78,o*.78,.1));for(let a=-1;a<=1;a+=2){let l=r*.5*a,c=o*.5*a,h=-o,u=r;e.push(xn(l,c,l+r*a*.22+h*.2,c+o*a*.22+u*.2,.075)),e.push(xn(l,c,l+r*a*.22-h*.2,c+o*a*.22-u*.2,.075))}}bt(t,es(...e),[.62,.9,1]),bt(t,We(0,0,.16),[1,1,1],0);break}case"electric":bt(t,wn(.12,.92,-.52,-.08,-.06,-.08,-.18,-.92,.52,.14,.04,.14),[1,.86,.15]),bt(t,wn(.02,.62,-.3,.06,-.12,.06),[1,1,.75],0);break;case"water":bt(t,Yh(We(0,-.28,.52),wn(-.4,-.05,0,.9,.4,-.05),.08),[.3,.65,1]),bt(t,We(-.2,-.18,.14),[.85,.95,1],0);break;case"poison":{let e=[.3,.12,.4];bt(t,es(We(0,.12,.62),xi(0,-.5,.34,.24,.1)),[.6,.92,.32]),bt(t,We(-.24,.1,.17),e,0),bt(t,We(.24,.1,.17),e,0),bt(t,wn(0,-.06,-.08,-.2,.08,-.2),e,0);for(let n=-1;n<=1;n++)bt(t,xi(n*.15,-.58,.035,.12),e,0);break}case"support":bt(t,Ci(0,0,4,.88,.28,90),[1,.7,.9]),bt(t,Ci(.52,.52,4,.28,.1,90),[1,.92,.6],.06);break;case"attack":bf(t,0,0,1,[.88,.92,1]);break;case"skill":bt(t,Ci(0,-.05,5,.85,.38,90),[.45,.75,1]),bt(t,Ci(0,-.05,5,.42,.2,90),[.82,.94,1],0);break;case"ult":bt(t,wn(-.78,-.5,-.86,.42,-.4,.05,0,.72,.4,.05,.86,.42,.78,-.5),[1,.78,.18]),bt(t,xi(0,-.6,.8,.14,.07),[1,.6,.15]),bt(t,We(0,-.18,.13),[.85,.35,1],.05),bt(t,We(-.86,.5,.1),[1,.92,.5],.05),bt(t,We(.86,.5,.1),[1,.92,.5],.05),bt(t,We(0,.78,.1),[1,.92,.5],.05);break;case"dodge":wf(t,[.5,.95,.65],.05),bt(t,xn(-.86,.32,-.64,.32,.05),[1,1,1,.9],0),bt(t,xn(-.92,0,-.66,0,.05),[1,1,1,.9],0),bt(t,xn(-.86,-.32,-.64,-.32,.05),[1,1,1,.9],0);break;case"shield":bt(t,g_(wn(-.62,.62,0,.78,.62,.62,.6,0,0,-.78,-.6,0),.1),[.55,.75,1]),bt(t,wn(0,.62,.44,.5,.42,.02,0,-.56),[.85,.93,1],0);break;case"amp":bt(t,es(We(-.35,-.48,.26),xn(-.14,-.48,-.14,.6,.08),We(.45,-.3,.26),xn(.66,-.3,.66,.78,.08),xi(.26,.68,.44,.1,0,14)),[1,.5,.85]);break;case"atkspeed":bf(t,.1,-.05,.88,[.88,.92,1]),bt(t,xn(-.86,.5,-.45,.5,.06),[1,.85,.4],.05),bt(t,xn(-.9,.18,-.55,.18,.06),[1,.85,.4],.05);break;case"damage":bt(t,Ci(0,0,8,.86,.45,90),[1,.35,.3]),bt(t,Ci(0,0,8,.46,.22,112.5),[1,.8,.5],0);break;case"movespeed":wf(t,[.45,.75,1]);break;case"heart":bt(t,Mf(0,.05,1.15),[1,.32,.38]),bt(t,We(-.32,.3,.12),[1,.75,.78],0);break;case"regen":bt(t,Mf(0,.05,1.15),[1,.55,.72]),bt(t,es(xi(0,.05,.1,.32,.05),xi(0,.05,.32,.1,.05)),[1,1,1],0);break;case"ultcharge":bt(t,We(0,0,.84),[.6,.4,1]),bt(t,wn(.1,.66,-.38,-.06,-.04,-.06,-.12,-.66,.38,.1,.04,.1),[1,.9,.3],.06);break;case"skillcd":Sf(t,[.45,.72,1]);break;case"dodgecd":Sf(t,[.45,.92,.65]);break;case"stun":bt(t,Ci(-.35,.25,5,.42,.18,90),[1,.9,.3],.06),bt(t,Ci(.4,.35,5,.32,.14,90),[1,.9,.3],.06),bt(t,Ci(.05,-.4,5,.38,.16,90),[1,.9,.3],.06);break;case"gear":{let e=[We(0,0,.6)];for(let n=0;n<4;n++)e.push(xi(0,0,.17,.84,.05,n*45));bt(t,Zh(es(...e),We(0,0,.26)),[.8,.82,.9]);break}case"pencil":bt(t,wn(-.72,-.72,-.56,-.22,.5,.84,.84,.5,-.22,-.56),[1,.8,.2]),bt(t,wn(-.72,-.72,-.62,-.4,-.4,-.62),To,0),bt(t,xn(.5,.84,.84,.5,.06),[1,.5,.6],.04);break;case"reset":bt(t,es(Zh(vf(0,0,.5,.13),wn(0,0,1.13,.41,.21,1.18)),wn(.36,.56,.82,.2,.16,0)),[1,.82,.25]);break;case"pause":bt(t,xi(-.3,0,.17,.6,.08),[1,1,1]),bt(t,xi(.3,0,.17,.6,.08),[1,1,1]);break;default:bt(t,We(0,0,.7),[1,0,1])}return t}function __(i){let t=x_(i),e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d"),s=n.createImageData(128,128),r=2/128;for(let o=0;o<128;o++)for(let a=0;a<128;a++){let l=(a+.5)/128*2-1,c=(o+.5)/128*2-1,h=0,u=0,d=0,f=0,g=(m,p)=>{let y=p+f*(1-p);if(y<1e-5){h=u=d=f=0;return}h=(m[0]*p+h*f*(1-p))/y,u=(m[1]*p+u*f*(1-p))/y,d=(m[2]*p+d*f*(1-p))/y,f=y};for(let m of t){let p=m.f(l,c);if(m.o>0){let w=Ao(.5-(p-m.o)/r);w>0&&g(To,w)}let y=Ao(.5-p/r);y>0&&g(m.c,y*m.c[3])}let x=((127-o)*128+a)*4;s.data[x]=h*255,s.data[x+1]=u*255,s.data[x+2]=d*255,s.data[x+3]=f*255}return n.putImageData(s,0,0),e}var De={get(i){let t=yf.get(i);return t||(t=__(i),yf.set(i,t)),t},element(i){return this.get(["support","physical","fire","ice","electric","water","poison"][i]||"support")},buff(i){return this.get(["atkspeed","damage","movespeed","heart","ultcharge","regen","skillcd","dodgecd"][i]||"dodgecd")}};var dn=256,$h=new Map,Qa=[],Co,$s,En,Jh,ja,Gn=[22,16,32];function y_(){Co||(Co=new Ar,$s=new Cn,$s.scale.set(1,1,-1),Co.add($s),ja=new Rr(16777215,1),ja.position.set(.353*10,.788*10,-.504*10),$s.add(ja),$s.add(ja.target),En=new Tr(-1,1,1,-1,.05,40),Jh=new Si(dn,dn,{samples:4,stencilBuffer:!0,depthBuffer:!0}))}function v_(i){y_();let t=i.split(":"),e=new Cn;$s.add(e);let n,s=1.12,r=null,o=0,a=null,l=Math.PI/180;if(t[0]==="equip")yo(e,rt.Equipment[+t[1]]),e.rotation.y=200*l,n=[0,-.42,1],s=1.18;else if(t[0]==="petit")Br(e,rt.Plush[+t[1]],1),e.rotation.y=205*l,n=[0,-.3,1],s=1.12;else{let A={body:+t[1],beak:+t[2],eyes:+t[3],equip:0,plush:-1};a=new Ss(e,A,1,20,!1,!1);let R=+t[4];e.rotation.y=(R===1?180:195)*l,n=[0,-.16,1],R===1?(r=[0,.63,0],o=.43):(r=[0,.52,0],o=.56)}sn(e),e.traverse(A=>{A.isMesh&&(A.receiveShadow=!1)}),Co.updateMatrixWorld(!0);let c=new T(n[0],n[1],-n[2]).normalize(),h;if(r)h=new T(r[0],r[1],-r[2]);else{let A=new Ki;e.traverse(H=>{H.isMesh&&!H.userData.isOutline&&(H.geometry.computeBoundingBox(),A.union(H.geometry.boundingBox.clone().applyMatrix4(H.matrixWorld)))}),h=A.getCenter(new T),En.position.copy(h).addScaledVector(c,-10),En.up.set(0,1,0),En.lookAt(h),En.updateMatrixWorld();let R=En.matrixWorldInverse,L=1e9,M=-1e9,S=1e9,U=-1e9;for(let H=0;H<8;H++){let J=new T(H&1?A.max.x:A.min.x,H&2?A.max.y:A.min.y,H&4?A.max.z:A.min.z).applyMatrix4(R);L=Math.min(L,J.x),M=Math.max(M,J.x),S=Math.min(S,J.y),U=Math.max(U,J.y)}let W=new T().setFromMatrixColumn(En.matrixWorld,0),z=new T().setFromMatrixColumn(En.matrixWorld,1);h.addScaledVector(W,(L+M)*.5).addScaledVector(z,(S+U)*.5),o=Math.max(M-L,U-S)*.5*s}En.position.copy(h).addScaledVector(c,-10),En.up.set(0,1,0),En.lookAt(h),En.left=-o,En.right=o,En.top=o,En.bottom=-o,En.updateProjectionMatrix(),En.updateMatrixWorld();let u=Xt.renderer,d=Jt.res.clone();Jt.res.set(dn,dn),fo(1080/dn*.9);let f=new he;u.getClearColor(f);let g=u.getClearAlpha(),x=u.shadowMap.enabled;u.shadowMap.enabled=!1,u.setRenderTarget(Jh),u.setClearColor(0,0),u.clear(!0,!0,!0),u.render(Co,En);let m=new Uint8Array(dn*dn*4);u.readRenderTargetPixels(Jh,0,0,dn,dn,m),u.setRenderTarget(null),u.setClearColor(f,g),u.shadowMap.enabled=x,Jt.res.copy(d),fo(1),$s.remove(e),a&&a.dispose();let y=t[0]==="duck"&&t[4]==="1"?b_(m):M_(m,6),w=document.createElement("canvas");w.width=w.height=dn;let v=w.getContext("2d"),D=v.createImageData(dn,dn);for(let A=0;A<dn;A++)D.data.set(y.subarray((dn-1-A)*dn*4,(dn-A)*dn*4),A*dn*4);return v.putImageData(D,0,0),w}function M_(i,t){let e=dn,n=new Float32Array(e*e),s=1e6,r=1,o=1.4142;for(let l=0;l<n.length;l++)n[l]=i[l*4+3]>127?0:s;for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=l*e+c,u=n[h];c>0&&(u=Math.min(u,n[h-1]+r)),l>0&&(u=Math.min(u,n[h-e]+r),c>0&&(u=Math.min(u,n[h-e-1]+o)),c<e-1&&(u=Math.min(u,n[h-e+1]+o))),n[h]=u}for(let l=e-1;l>=0;l--)for(let c=e-1;c>=0;c--){let h=l*e+c,u=n[h];c<e-1&&(u=Math.min(u,n[h+1]+r)),l<e-1&&(u=Math.min(u,n[h+e]+r),c<e-1&&(u=Math.min(u,n[h+e+1]+o)),c>0&&(u=Math.min(u,n[h+e-1]+o))),n[h]=u}let a=new Uint8Array(i.length);for(let l=0;l<e*e;l++){let c=Math.max(0,Math.min(1,t+.5-n[l])),h=i[l*4+3]/255,u=h+c*(1-h);if(u<=.001)continue;let d=(i[l*4]*h+Gn[0]*c*(1-h))/u,f=(i[l*4+1]*h+Gn[1]*c*(1-h))/u,g=(i[l*4+2]*h+Gn[2]*c*(1-h))/u;h>.01&&h<.99&&c>.5&&(d=Gn[0]+(d-Gn[0])*h,f=Gn[1]+(f-Gn[1])*h,g=Gn[2]+(g-Gn[2])*h),a[l*4]=d,a[l*4+1]=f,a[l*4+2]=g,a[l*4+3]=u*255}return a}function b_(i){let t=dn,e=t*.5,n=t*.5-13,s=t*.5-2,r=new Uint8Array(i.length);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=(o*t+a)*4,c=Math.hypot(a+.5-e,o+.5-e),h=i[l+3]/255,u=.92+.08*(o/t),d=255*u+(i[l]-255*u)*h,f=219*u+(i[l+1]-219*u)*h,g=158*u+(i[l+2]-158*u)*h,x=Math.max(0,Math.min(1,n-c+.5));d=Gn[0]+(d-Gn[0])*x,f=Gn[1]+(f-Gn[1])*x,g=Gn[2]+(g-Gn[2])*x,r[l]=d,r[l+1]=f,r[l+2]=g,r[l+3]=Math.max(0,Math.min(1,s-c+.5))*255}return r}var cn={get(i){return $h.has(i)?$h.get(i):(Qa.includes(i)||Qa.push(i),null)},equip(i){return this.get("equip:"+i)},petit(i){return this.get("petit:"+i)},duck(i,t,e,n=0){return this.get(`duck:${i}:${t}:${e}:${n}`)},prerender(){for(let i=0;i<rt.Equipment.length;i++)this.get("equip:"+i);for(let i=0;i<rt.Plush.length;i++)this.get("petit:"+i);this.flush(99)},flush(i=6){let t=0;for(;Qa.length&&t++<i;){let e=Qa.shift(),n=null;try{n=v_(e)}catch(s){console.warn("IconRender "+e+": "+s.message)}$h.set(e,n)}}};var Kh=C(.3,.58,.95),Js=C(.78,.9,1),tl=Math.PI/180,S_=new T(0,1,0),Ro=class{constructor(t){this.root=Kt(t,[500,0,0],"LobbyStage"),this.pos=this.root.position,this.clouds=[],this.buildBackdrop();let e=Kt(this.root,null,"StageStatics");Jt.stencil=2,V("Cylinder",e,[0,-.15,0],[2.6,.15,2.6],lt(C(.95,.75,.5),.04)),V("Cylinder",e,[0,-.02,0],[2.2,.04,2.2],lt(C(1,.86,.6),0)),V("Cylinder",e,[0,-.6,0],[30,.3,30],lt(C(.95,.76,.52),0));for(let n=0;n<9;n++){let s=-5.5+n*1.4;V("Cube",e,[s,.2,4.5],[.22,1.1,.22],lt(C(.55,.33,.2))),n<8&&(V("Cube",e,[s+.7,.15,4.5],[1.4,.16,.12],lt(C(.78,.5,.3))),V("Cube",e,[s+.7,.5,4.5],[1.4,.16,.12],lt(C(.78,.5,.3))))}V("Cylinder",e,[-3.2,.2,2.6],[1.1,.5,1.1],lt(C(1,.8,.32)),[90,20,0]),Jt.stencil=3,V("Cube",e,[3.1,.25,2.4],[.9,.9,.9],lt(C(.88,.62,.36)),[0,25,0]),Jt.stencil=4,V("Cube",e,[3.4,1.05,2.6],[.7,.7,.7],lt(C(.88,.62,.36)),[0,50,0]),Jt.stencil=2,Li(e),this.duckRoot=Kt(this.root,null,"StageDuck"),this.duck=null,this.petit=null,this.yaw=180,this.yawVel=0}buildBackdrop(){let t=new vn(4242),e=(x,m)=>x+t.double()*(m-x),n=Ve(Js,Kh,.55),s=Ft.build([[-90,-10,0],[-90,18,0],[-90,60,0],[90,60,0],[90,18,0],[90,-10,0]],[Js,n,Kh,Kh,n,Js],[0,1,4,0,4,5,1,2,3,1,3,4]),r=Dr(C(1,1,1));r.transparent=!1,r.depthWrite=!1;let o=ee(s,this.root,[0,-2,70],1,r);o.renderOrder=-100,sn(o);let a=Kt(this.root,null,"Backdrop");Jt.stencil=80,V("Cylinder",a,[0,-.75,20],[150,.2,110],lt(C(.95,.76,.52),0)),V("Cylinder",a,[0,-.7,46],[170,.2,40],lt(C(.97,.83,.64),0));let l=()=>lt(C(1,1,1),.03),c=()=>lt(C(.9,.93,1),.03);for(let x=0;x<9;x++){Jt.stencil=90+x;let m=Kt(this.root,[-44+x*10.5+e(-2,2),e(4.5,9),e(48,58)],"Cloud"),p=e(1.6,2.6),y=t.next(4,7);for(let w=0;w<y;w++){let v=(w-(y-1)*.5)*1.25*p,D=p*(w===0||w===y-1?e(.9,1.2):e(1.4,2));V("Sphere",m,[v,D*.35,e(-.3,.3)],[D*1.5,D*1.25,D],l())}V("Sphere",m,[0,-.1*p,.4],[y*1.25*p+1,.9*p,1.5*p],c()),Li(m,!1,!1),sn(m),this.clouds.push(m)}let h=C(.84,.38,.24),u=C(.86,.52,.42);[[-24,40,14,9,6],[-11,46,7,12,5],[6,44,18,7,7],[22,38,8,11,5],[33,46,15,8.5,6],[-36,48,12,6.5,6],[15,50,5,9,4]].forEach((x,m)=>{Jt.stencil=100+m;let[p,y,w,v,D]=x,A=v*.6,R=Math.max(0,Math.min(1,(y-36)/16)),L=Ve(h,u,R*.8),M=Kt(a,[p,-.6,y]);V("Cylinder",M,[0,A*.18,0],[w*1.25,A*.18,D*1.3],lt(Ve(L,C(.93,.62,.42),.35),.03)),V("Cube",M,[0,A*.55,0],[w,A*.9,D],lt(L,.03)),V("Cube",M,[0,A*.42,-D*.502],[w*1.002,A*.06,.05],lt(Qi(L,.82),0)),V("Cube",M,[0,A*.7,-D*.502],[w*1.002,A*.04,.05],lt(Qi(L,.86),0)),V("Cube",M,[0,A,0],[w*1.06,A*.08,D*1.06],lt(Ve(L,C(1,.72,.5),.4),.03))});let f=[C(.9,.62,.4),C(.84,.56,.36),C(.92,.68,.45)];for(let x=0;x<8;x++){Jt.stencil=110+x;let m=-40+x*11.5+e(-2,2),p=e(12,18),y=e(2.2,4.2);V("Sphere",a,[m,-.9,e(28,34)],[p,y*2,e(6,9)],lt(f[x%3],.025))}[[-9,9,1.5],[-14,16,1.8],[10,11,1.4],[16,19,1.9],[-5,22,1.2],[5,24,1.1],[-20,25,1.5],[23,26,1.4],[.5,18,.9]].forEach((x,m)=>{Jt.stencil=120+m,this.saguaro(a,[x[0],-.6,x[1]],x[2],lt(C(.36,.66,.34),.035),m)});for(let x=0;x<26;x++){Jt.stencil=130+x%8;let m=[e(-26,26),-.55,e(7,26)];if(!(Math.abs(m[0])<6&&m[2]<10))if(x%3===0){let p=e(.6,1.2);V("Sphere",a,m,[.7*p,.45*p,.6*p],lt(C(.8,.55,.4),.025))}else{let p=e(.6,1.3);V("Sphere",a,[m[0],m[1]+.1,m[2]],[.9*p,.55*p,.9*p],lt(C(.62,.66,.36),.025))}}Jt.stencil=2,Li(a,!1,!1),sn(a)}saguaro(t,e,n,s,r){let o=Kt(t,e);o.scale.setScalar(n),o.rotation.y=r*47*tl;let a=2.6+r%3*.4;V("Capsule",o,[0,a*.5,0],[.55,a*.5,.55],s);let l=a*(.42+.06*(r%2));if(V("Capsule",o,[.42,l,0],[.34,.36,.34],s,[0,0,90]),V("Capsule",o,[.68,l+.45,0],[.34,.5,.34],s),r%3!==2){let c=a*.55;V("Capsule",o,[-.4,c,0],[.3,.3,.3],s,[0,0,90]),V("Capsule",o,[-.62,c+.38,0],[.3,.42,.3],s)}}rebuildDuck(){this.duck&&this.duck.dispose(),this.petit&&en(this.petit);let t=Va();this.duck=new Ss(this.duckRoot,t,1,20),this.petit=t.plush>=0?Br(this.root,rt.Plush[Math.max(0,Math.min(rt.Plush.length-1,t.plush))],1.3):null,this.petit&&this.petit.position.set(-.8,1.15,-.4),this.duck.punch(),this.duck.quack(),O.puff(this.pos.clone().add(new T(0,.2,0)),C(1,1,1,.8),8,.4)}update(t,e,n){if(n!==null)this.yaw-=n*.4,this.yawVel=0;else{let r=((180+Math.sin(e*.6)*18-this.yaw)%360+540)%360-180,o=this.yaw+r,a=.6,l=2/a,c=l*t,h=1/(1+c+.48*c*c+.235*c*c*c),u=this.yaw-o,d=(this.yawVel+l*u)*t;this.yawVel=(this.yawVel-l*d)*h,this.yaw=o+(u+d)*h}if(this.duckRoot.rotation.set(0,this.yaw*tl,0),this.duck&&(this.duck.move01=0,this.duck.worldYaw=this.yaw*tl,Math.random()<t*.25&&(this.duck.quack(),this.duck.punch()),this.duck.update(t)),this.petit){let s=new T(-.8,0,-.4).applyAxisAngle(S_,this.yaw*tl),r=new T(s.x,1.15+Math.sin(e*2.2)*.1,s.z);this.petit.position.lerp(r,Math.min(1,t*4)),this.petit.quaternion.slerp(this.duckRoot.quaternion,Math.min(1,t*3))}for(let s=0;s<this.clouds.length;s++){let r=this.clouds[s];r.position.x+=t*(.25+.08*(s%3)),r.position.x>46&&(r.position.x-=92)}}static framing(t){switch(t){case"lobby":return{cam:[.3,1.45,-4.6],look:[.3,.75,0]};case"loadout":return{cam:[0,1.3,-3.8],look:[0,.7,0]};case"customize":return{cam:[-1.25,1.25,-3.5],look:[-1.25,.7,0]};case"inventory":case"shop":return{cam:[-1.75,1.35,-4.4],look:[-1.75,.75,0]};default:return{cam:[0,1.35,-4.4],look:[0,.75,0]}}}};var Ct={Ground:0,Fence:1,Rock:2,Crate:3,Barrel:4,Hay:5,Water:6},ct=25,$e=1,xe=ct/2|0;var w_=C(.96,.76,.52),E_=C(.92,.7,.47),T_=C(.66,.46,.34),A_=C(.78,.5,.3),Qh=C(.55,.33,.2),jh=C(1,.8,.32),el=C(.93,.63,.22),ft=(i,t)=>[i,t],C_=[[ft(0,2),ft(1,2),ft(2,2),ft(2,1),ft(2,0)],[ft(0,2),ft(0,1),ft(0,0),ft(1,0),ft(2,0)],[ft(0,0),ft(1,0),ft(2,0)],[ft(0,0),ft(1,0),ft(2,0),ft(3,0)],[ft(0,0),ft(0,1),ft(0,2)],[ft(0,1),ft(1,1),ft(2,1),ft(1,0)],[ft(0,0),ft(1,0),ft(2,0),ft(1,1)],[ft(1,0),ft(1,1),ft(1,2),ft(0,1)],[ft(0,0),ft(0,1),ft(0,2),ft(1,1)]],R_=[[ft(0,0),ft(1,0),ft(2,0)],[ft(0,0),ft(1,0),ft(2,0),ft(3,0)],[ft(0,0),ft(0,1),ft(0,2)],[ft(0,0),ft(1,0),ft(0,1),ft(1,1)],[ft(0,0),ft(1,0),ft(2,0),ft(0,1),ft(1,1),ft(2,1)],[ft(0,2),ft(1,2),ft(2,2),ft(2,1),ft(2,0)],[ft(0,1),ft(1,1),ft(1,0)],[ft(0,2),ft(0,1),ft(0,0),ft(1,0),ft(2,0)],[ft(0,1),ft(0,0),ft(1,0)]],nl=[1,-1,0,0,1,1,-1,-1],il=[0,0,1,-1,1,-1,1,-1],Es=(i,t,e)=>i<t?t:i>e?e:i,Po=i=>i===Ct.Fence||i===Ct.Rock||i===Ct.Crate||i===Ct.Barrel,P_=`
uniform float uSize;
varying vec2 vP;
void main(){ vP = position.xz * uSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,I_=`
uniform float uTime; uniform sampler2D uMask; uniform vec4 uRect; uniform vec3 uShallow; uniform vec3 uDeep;
varying vec2 vP;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1.,0.)), u.x), mix(hash(i+vec2(0.,1.)), hash(i+vec2(1.,1.)), u.x), u.y); }
float cells(vec2 p, float t){ vec2 g = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
  for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++){ vec2 o = vec2(float(x), float(y));
    vec2 h = vec2(hash(g+o), hash(g+o+31.7)); vec2 pt = o + 0.5 + 0.38*sin(t*(0.6+h*0.5) + h*6.2831);
    float d = length(pt - f); if (d < d1){ d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
  return d2 - d1; }
void main(){
  float t = uTime; vec2 p = vP; vec2 uv = (p - uRect.xy) / uRect.z;
  vec2 wob = vec2(noise(p*1.7 + t*0.5), noise(p*1.7 - t*0.4 + 17.0)) - 0.5;
  float m = texture2D(uMask, uv).r;
  float depth = clamp((m - 0.5) * 2.2, 0.0, 1.0);
  vec3 col = mix(uShallow, uDeep, smoothstep(0.05, 0.95, depth));
  float c1 = cells(p*1.35 + wob*0.5, t*0.9); float c2 = cells(p*2.4 - wob*0.4 + 7.3, t*1.2);
  float cau = smoothstep(0.16, 0.0, c1)*0.55 + smoothstep(0.1, 0.0, c2)*0.3;
  col = mix(col, vec3(0.82, 0.97, 1.0), cau * (0.35 + 0.35*(1.0-depth)));
  float r1 = sin(p.x*1.9 + sin(p.y*1.1 + t*0.7)*1.4 + t*1.1);
  float r2 = sin(p.y*1.6 + sin(p.x*0.9 - t*0.6)*1.5 - t*0.9);
  col *= 0.95 + 0.07*(r1*0.5 + r2*0.5);
  vec2 sp = floor(p*5.0); float s = hash(sp + floor(t*1.4)); vec2 sf = fract(p*5.0) - 0.5;
  col += step(0.988, s) * smoothstep(0.16, 0.0, length(sf)) * 0.7;
  col *= mix(0.72, 1.0, smoothstep(0.5, 0.64, m));
  gl_FragColor = vec4(col, 1.0);
}`,tu={value:0},Zt=class i{static I=null;static N=ct;static T=$e;static C=xe;static TileCenter(t,e,n=new T){return n.set((t-xe)*$e,0,(e-xe)*$e)}static ToTile(t){let e=Math.round(t.x/$e)+xe,n=Math.round(t.z/$e)+xe;return{x:e,y:n,ok:e>=0&&n>=0&&e<ct&&n<ct}}static IsSolid(t){return Po(t)}constructor(t){i.I=this,this.root=Kt(t,null,"Arena"),this.tiles=[],this.hp=[],this.objs=[];for(let e=0;e<ct;e++)this.tiles.push(new Array(ct).fill(0)),this.hp.push(new Array(ct).fill(0)),this.objs.push(new Array(ct).fill(null));this.SpawnBlue=[new T,new T,new T],this.SpawnRed=[new T,new T,new T],this.hay=[],this.squash=[]}dispose(){en(this.root),i.I===this&&(i.I=null)}Get(t,e){return t<0||e<0||t>=ct||e>=ct?Ct.Fence:this.tiles[t][e]}Solid(t,e){return Po(this.Get(t,e))}TileAt(t){let e=i.ToTile(t);return e.ok?this.tiles[e.x][e.y]:Ct.Fence}InHay(t){return this.TileAt(t)===Ct.Hay}InWater(t){let e=i.ToTile(t);if(!e.ok||this.tiles[e.x][e.y]!==Ct.Water)return!1;let n=(e.x-xe)*$e,s=(e.y-xe)*$e;return Math.abs(t.x-n)<.42&&Math.abs(t.z-s)<.42}Generate(t){for(let e=0;e<40&&(this.rng=new vn(t+e*7919),this.layout(),!this.connected());e++);i.TileCenter(xe-3,2,this.SpawnBlue[0]),i.TileCenter(xe,2,this.SpawnBlue[1]),i.TileCenter(xe+3,2,this.SpawnBlue[2]),i.TileCenter(xe+3,ct-3,this.SpawnRed[0]),i.TileCenter(xe,ct-3,this.SpawnRed[1]),i.TileCenter(xe-3,ct-3,this.SpawnRed[2]),this.buildVisuals()}R(t,e){return this.rng.next(t,e)}reserved(t,e){return t<=0||e<=0||t>=ct-1||e>=ct-1||Math.abs(t-xe)<=5&&(e<=4||e>=ct-5)||Math.abs(t-xe)<=1&&Math.abs(e-xe)<=1}layout(){let t=this.tiles;for(let u=0;u<ct;u++)for(let d=0;d<ct;d++)t[u][d]=u===0||d===0||u===ct-1||d===ct-1?Ct.Fence:Ct.Ground,this.hp[u][d]=0;this.claimed=[];for(let u=0;u<ct;u++)this.claimed.push(new Array(ct).fill(!1));let e=this.rng.double()<.5,n=e?xe-2:ct-3,s=xe-2,r=e?1:1.8,o=e?this.R(1,3):this.R(2,4),a=Math.round(this.R(2,4)*r),l=Math.round(this.R(2,4)*r),c=Math.round(this.R(3,5)*r),h=[];for(let u=0;u<o;u++)h.push(Ct.Water);for(let u=0;u<a;u++)h.push(this.rng.double()<.55?Ct.Fence:Ct.Rock);for(let u=0;u<l;u++)h.push(Ct.Crate);for(let u=0;u<c;u++)h.push(Ct.Hay);for(let u of h){let d=u===Ct.Water?R_:C_;for(let f=0;f<60;f++){let g=d[this.R(0,d.length)],x=u===Ct.Hay?1:0,m=this.R(2,n+x+1),p=this.R(u===Ct.Water?5:2,s+x+1),y=u===Ct.Hay?1:2;if(this.canStamp(g,m,p,n+x,s+x,y,u)){for(let w of g){let v=m+w[0],D=p+w[1];t[v][D]=u===Ct.Crate?this.rng.double()<.65?Ct.Crate:Ct.Barrel:u,this.claimed[v][D]=!0}break}}}for(let u=0;u<ct;u++)for(let d=0;d<ct;d++)if(e){if(u<=xe&&d<=xe)continue;let f=u>xe?ct-1-u:u,g=d>xe?ct-1-d:d;t[u][d]=t[f][g]}else d<xe||d===xe&&u<=xe||(t[u][d]=t[ct-1-u][ct-1-d]);for(let u=0;u<ct;u++)for(let d=0;d<ct;d++)this.hp[u][d]=t[u][d]===Ct.Crate?1600:t[u][d]===Ct.Barrel?1100:0}canStamp(t,e,n,s,r,o,a){for(let l of t){let c=e+l[0],h=n+l[1];if(c<1||h<1||c>s||h>r||this.reserved(c,h)||c<2||h<2)return!1;for(let u=-o;u<=o;u++)for(let d=-o;d<=o;d++){let f=c+u,g=h+d;if(!(f<0||g<0||f>=ct||g>=ct)&&this.claimed[f][g]){if(u===0&&d===0)return!1;if(!(a===Ct.Hay||this.tiles[f][g]===Ct.Hay))return!1}}}return!0}Walkable(t,e){let n=this.Get(t,e);return!Po(n)&&n!==Ct.Water}connected(){let t=[];for(let o=0;o<ct;o++)t.push(new Array(ct).fill(!1));let e=[[xe,2]];t[xe][2]=!0;let n=0,s=0;for(;s<e.length;){let o=e[s++];n++;for(let a=0;a<4;a++){let l=o[0]+nl[a],c=o[1]+il[a];l<0||c<0||l>=ct||c>=ct||t[l][c]||!this.Walkable(l,c)||(t[l][c]=!0,e.push([l,c]))}}let r=0;for(let o=0;o<ct;o++)for(let a=0;a<ct;a++)this.Walkable(o,a)&&r++;return n===r}buildVisuals(){let t=this.root;for(let s=t.children.length-1;s>=0;s--)t.remove(t.children[s]);this.hay=[],this.squash=[],Jt.stencil=0,this.buildGround(),this.buildWater(),this.buildSurroundings();let e=Kt(t,null,"Statics"),n=new T;for(let s=0;s<ct;s++)for(let r=0;r<ct;r++){let o=this.tiles[s][r];i.TileCenter(s,r,n);let a=[n.x,n.y,n.z],l=s+r&1;switch(Jt.stencil=o===Ct.Fence?1:o===Ct.Hay?7:o===Ct.Rock?5+l:3+l,o){case Ct.Fence:this.objs[s][r]=this.buildFence(e,s,r,a);break;case Ct.Rock:this.objs[s][r]=this.buildRock(e,a,s*31+r);break;case Ct.Crate:this.objs[s][r]=this.buildCrate(a);break;case Ct.Barrel:this.objs[s][r]=this.buildBarrel(a);break;case Ct.Hay:this.objs[s][r]=this.buildHay(a,s*13+r*7);break}}Li(e),Jt.stencil=2}buildGround(){let t=[],e=[],n=[],s=[],r=[],a=$e*.5,l=(u,d,f,g,x,m)=>{let p=t.length/3;t.push(...d,...f,...g,...x);for(let y=0;y<4;y++)e.push(...m);u.push(p,p+1,p+2,p,p+2,p+3)};for(let u=0;u<ct;u++)for(let d=0;d<ct;d++){if(this.tiles[u][d]===Ct.Water)continue;let f=(u-xe)*$e,g=(d-xe)*$e,x=(m,p,y)=>[f+m,p,g+y];l((u+d&1)===0?n:s,x(-a,0,-a),x(-a,0,a),x(a,0,a),x(a,0,-a),[0,1,0]),this.Get(u+1,d)===Ct.Water&&l(r,x(a,0,-a),x(a,0,a),x(a,-.45,a),x(a,-.45,-a),[1,0,0]),this.Get(u-1,d)===Ct.Water&&l(r,x(-a,0,a),x(-a,0,-a),x(-a,-.45,-a),x(-a,-.45,a),[-1,0,0]),this.Get(u,d+1)===Ct.Water&&l(r,x(a,0,a),x(-a,0,a),x(-a,-.45,a),x(a,-.45,a),[0,0,1]),this.Get(u,d-1)===Ct.Water&&l(r,x(-a,0,-a),x(a,0,-a),x(a,-.45,-a),x(-a,-.45,-a),[0,0,-1])}let c=new Pn;c.setAttribute("position",new Ne(t,3)),c.setAttribute("normal",new Ne(e,3)),c.setIndex([...n,...s,...r]),c.addGroup(0,n.length,0),c.addGroup(n.length,s.length,1),c.addGroup(n.length+s.length,r.length,2);let h=new ln(c,[lt(w_,0),lt(E_,0),lt(T_,0)]);h.receiveShadow=!0,h.castShadow=!1,this.root.add(h),V("Cube",this.root,[0,-.6,0],[ct*$e,.2,ct*$e],lt(C(.45,.3,.22),0)).castShadow=!1}buildWater(){let e=ct*8,n=new Float32Array(e*e),s=new Float32Array(e*e);for(let u=0;u<e;u++)for(let d=0;d<e;d++)n[u*e+d]=this.tiles[d/8|0][u/8|0]===Ct.Water?1:0;let r=(u,d,f,g)=>{let x=1/(f*2+1);for(let m=0;m<e;m++)for(let p=0;p<e;p++){let y=0;for(let w=-f;w<=f;w++){let v=Es(p+w,0,e-1);y+=g?u[m*e+v]:u[v*e+m]}g?d[m*e+p]=y*x:d[p*e+m]=y*x}};for(let u=0;u<2;u++)r(n,s,3,!0),r(s,n,3,!1);let o=new Uint8Array(e*e*4);for(let u=0;u<n.length;u++){let d=Es(Math.round(n[u]*255),0,255);o[u*4]=o[u*4+1]=o[u*4+2]=d,o[u*4+3]=255}let a=new Ta(o,e,e,oi);a.magFilter=ri,a.minFilter=ri,a.needsUpdate=!0;let l=ct*$e*.5,c=new Vn({uniforms:{uTime:tu,uMask:{value:a},uRect:{value:new ze(-l,-l,ct*$e,0)},uShallow:{value:new T(.36,.84,1)},uDeep:{value:new T(.1,.47,.92)},uSize:{value:ct*$e}},vertexShader:P_,fragmentShader:I_});c.stencilWrite=!0,c.stencilRef=0,c.stencilFunc=Sr,c.stencilZPass=Na;let h=new ln(Ft.quad,c);h.position.set(0,-.2,0),h.scale.set(ct*$e,1,ct*$e),this.root.add(h),this.waterTex=a}buildSurroundings(){let t=Kt(this.root,null,"Surroundings"),e=ct*$e*.5;this.frame(t,e,60,-.02,C(.86,.58,.38)),this.frame(t,e,e+1.5,-.01,C(.8,.53,.34));let n=new vn(this.rng.next(0,2147483647));for(let s=0;s<70;s++){let r=n.double()*Math.PI*2,o=ct*.5+3+n.double()*22,a=[Math.cos(r)*o,-.1,Math.sin(r)*o],l=n.next(0,10);if(l<4)this.buildCactus(t,a,n);else if(l<8){let c=1.2+n.double()*3.5;ee(Ba(n.next(0,1e3)),t,a,[c,c*(.6+n.double()),c],lt(C(.85,.45,.3),.05),[0,n.next(0,360),0])}else ee(Ft.cone,t,a,[.6,.5,.6],lt(el,.02))}Li(t),t.traverse(s=>{s.isMesh&&!s.userData.isOutline&&(s.castShadow=!1)})}frame(t,e,n,s,r){let o=lt(r,0),a=n-e,l=(n+e)*.5,c=.5;V("Cube",t,[0,s-c*.5,l],[n*2,c,a],o),V("Cube",t,[0,s-c*.5,-l],[n*2,c,a],o),V("Cube",t,[l,s-c*.5,0],[a,c,e*2],o),V("Cube",t,[-l,s-c*.5,0],[a,c,e*2],o)}buildCactus(t,e,n){let s=Kt(t,e),r=lt(C(.4,.72,.38),.04),o=1.2+n.double()*1.2;V("Capsule",s,[0,o*.5,0],[.45,o*.5,.45],r),V("Capsule",s,[.38,o*.55,0],[.25,.35,.25],r),V("Capsule",s,[-.36,o*.4,0],[.22,.28,.22],r)}buildFence(t,e,n,s){let r=Kt(t,s),o=lt(A_),a=lt(Qh);V("Cube",r,[0,.5,0],[.26,1,.26],a),V("Cube",r,[0,1.02,0],[.32,.08,.32],o);let l=!1,c=h=>{let u=h?[1,.18,.14]:[.14,.18,1],d=h?[.5,0,0]:[0,0,.5];V("Cube",r,[d[0],.42,d[2]],u,o),V("Cube",r,[d[0],.8,d[2]],u,o)};return this.Get(e+1,n)===Ct.Fence&&e+1<ct&&(c(!0),l=!0),this.Get(e,n+1)===Ct.Fence&&n+1<ct&&(c(!1),l=!0),!l&&this.Get(e-1,n)!==Ct.Fence&&this.Get(e,n-1)!==Ct.Fence&&(V("Cube",r,[0,.45,0],[.8,.2,.18],o),V("Cube",r,[0,.8,0],[.8,.2,.18],o)),r}buildRock(t,e,n){let s=new vn(n+1),r=Kt(t,e),o=.62+s.double()*.1,a=Ve(C(.62,.58,.6),C(.78,.66,.58),s.double());return ee(Ba(n),r,[0,.05,0],[o,o*1.15,o],lt(a,.04),[0,s.next(0,360),0]),ee(Ba(n+1),r,[.28,0,-.3],.22,lt(Qi(a,.9),.03),[0,s.next(0,360),0]),r}buildCrate(t){let e=Kt(this.root,t),n=lt(C(.88,.62,.36)),s=lt(Qh,.02);return V("Cube",e,[0,.44,0],[.88,.88,.88],n),V("Cube",e,[0,.88,0],[.94,.08,.94],s),V("Cube",e,[0,.05,0],[.94,.1,.94],s),V("Cube",e,[0,.45,-.45],[.12,.9,.03],s,[0,0,45]),V("Cube",e,[-.45,.45,0],[.03,.9,.12],s,[45,0,0]),Li(e),this.squash.push(e),e}buildBarrel(t){let e=Kt(this.root,t);V("Cylinder",e,[0,.42,0],[.72,.42,.72],lt(C(.8,.5,.3)));let n=lt(C(.42,.4,.44),.02);return V("Cylinder",e,[0,.2,0],[.76,.04,.76],n),V("Cylinder",e,[0,.66,0],[.76,.04,.76],n),V("Cylinder",e,[0,.85,0],[.6,.01,.6],lt(Qh,0)),Li(e),this.squash.push(e),e}buildHay(t,e){let n=new vn(e+3),s=Kt(this.root,t),r=V("Cube",s,[0,.03,0],[1,.06,1],lt(el,0));r.castShadow=!1;let o=Kt(s,[0,0,0]);for(let a=0;a<3;a++){let l=[(n.double()-.5)*.55,.3+n.double()*.12,(n.double()-.5)*.55],c=.62+n.double()*.18;V("Sphere",o,l,[c,c*.85,c],lt(a===0?jh:Ve(jh,el,.4),.03))}for(let a=0;a<5;a++){let l=[(n.double()-.5)*.8,.25,(n.double()-.5)*.8],c=.5+n.double()*.3;ee(Ft.cone,o,l,[.22,c,.22],lt(a%2===0?jh:el,.02),[n.double()*14-7,n.next(0,360),n.double()*14-7])}return Li(o),this.hay.push({root:s,sway:o,phase:this.hay.length*.9}),s}update(t){let e=Wt.time;for(let s of this.hay){if(!s.root.parent)continue;let r=Math.sin(e*1.7+s.phase)*4*Math.PI/180;s.sway.rotation.set(r*.6,0,r*.3);let o=s.root.scale,a=Math.min(1,t*8);o.set(o.x+(1-o.x)*a,o.y+(1-o.y)*a,o.z+(1-o.z)*a)}let n=1-Math.pow(.7,t*50);for(let s of this.squash){if(!s.parent)continue;let r=s.scale;r.set(r.x+(1-r.x)*n,r.y+(1-r.y)*n,r.z+(1-r.z)*n)}}Rustle(t){let e=i.ToTile(t);if(!e.ok)return;let n=this.objs[e.x][e.y];n&&this.tiles[e.x][e.y]===Ct.Hay&&n.scale.set(1.08,.9,1.08)}HitTile(t,e,n){let s=this.Get(t,e);if(!Po(s))return!1;if(s===Ct.Crate||s===Ct.Barrel){this.hp[t][e]-=n;let r=this.objs[t][e];if(r&&r.scale.set(1.1,.88,1.1),this.hp[t][e]<=0){let o=i.TileCenter(t,e);o.y+=.4,O.burst(o,C(.85,.6,.35),12,6,.2,.6,12),O.puff(o,C(.95,.85,.7,.8),6,.5),at.play("heavy",.7),r&&en(r),this.objs[t][e]=null,this.tiles[t][e]=Ct.Ground}}return!0}Resolve(t,e){let n=i.ToTile(t),s=$e*.5;for(let r=0;r<2;r++)for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=n.x+o,c=n.y+a;if(!this.Solid(l,c))continue;let h=(l-xe)*$e,u=(c-xe)*$e,d=Es(t.x,h-s,h+s),f=Es(t.z,u-s,u+s),g=t.x-d,x=t.z-f,m=g*g+x*x;if(m<e*e)if(m<1e-6){let p=t.x-h,y=t.z-u;Math.abs(p)>Math.abs(y)?t.x=h+Math.sign(p||1)*(s+e):t.z=u+Math.sign(y||1)*(s+e)}else{let p=Math.sqrt(m);t.x=d+g/p*e,t.z=f+x/p*e}}return t}LineOfSight(t,e){let n=e.x-t.x,s=e.z-t.z,r=Math.hypot(n,s),o=Math.ceil(r/.25),a={x:0,z:0};for(let l=1;l<o;l++){a.x=t.x+n*l/o,a.z=t.z+s*l/o;let c=i.ToTile(a);if(!c.ok||Po(this.tiles[c.x][c.y]))return!1}return!0}InBounds(t){return Math.abs(t.x)<xe*$e+.5&&Math.abs(t.z)<xe*$e+.5}FindPath(t,e){let n=i.ToTile(t),s=i.ToTile(e),r=Es(n.x,0,ct-1),o=Es(n.y,0,ct-1),a=Es(s.x,0,ct-1),l=Es(s.y,0,ct-1);if(!this.Walkable(a,l)){let y=1e9,w=a,v=l;for(let D=-2;D<=2;D++)for(let A=-2;A<=2;A++)if(this.Walkable(a+D,l+A)){let R=D*D+A*A;R<y&&(y=R,w=a+D,v=l+A)}a=w,l=v}let c=ct*ct,h=new Float32Array(c).fill(1e9),u=new Int32Array(c).fill(-1),d=new Uint8Array(c),f=[];h[r*ct+o]=0,f.push(r*ct+o);let g=-1,x=0;for(;f.length>0&&x++<2e3;){let y=0,w=1e18;for(let R=0;R<f.length;R++){let L=f[R]/ct|0,M=f[R]%ct,S=h[f[R]]+Math.sqrt((L-a)*(L-a)+(M-l)*(M-l));S<w&&(w=S,y=R)}let v=f[y];f.splice(y,1);let D=v/ct|0,A=v%ct;if(!d[v]){if(d[v]=1,D===a&&A===l){g=v;break}for(let R=0;R<8;R++){let L=D+nl[R],M=A+il[R];if(L<0||M<0||L>=ct||M>=ct||d[L*ct+M]||!this.Walkable(L,M)||R>=4&&(!this.Walkable(D+nl[R],A)||!this.Walkable(D,A+il[R])))continue;let S=h[v]+(R>=4?1.414:1);this.nearWater(L,M)&&(S+=.6);let U=L*ct+M;S<h[U]&&(h[U]=S,u[U]=v,f.push(U))}}}let m=[];if(g<0)return m;let p=g;for(;p>=0&&p!==r*ct+o;){let y=p/ct|0,w=p%ct;m.push(i.TileCenter(y,w)),p=u[p]}return m.reverse(),m}nearWater(t,e){for(let n=0;n<8;n++)if(this.Get(t+nl[n],e+il[n])===Ct.Water)return!0;return!1}RandomWalkable(t,e,n){for(let s=0;s<100;s++){let r=t.next(1,ct-1),o=t.next(Math.max(1,e),Math.min(ct-1,n));if(this.Walkable(r,o))return i.TileCenter(r,o)}return new T}NearestHay(t,e){let n=null,s=e*e;for(let r=0;r<ct;r++)for(let o=0;o<ct;o++)if(this.tiles[r][o]===Ct.Hay){let a=(r-xe)*$e,l=(o-xe)*$e,c=(a-t.x)**2+t.y**2+(l-t.z)**2;c<s&&(s=c,n=new T(a,0,l))}return n||t.clone()}};var Io=new T(0,1,0),Ks=Math.PI/180;var Vr=(i,t,e)=>i<t?t:i>e?e:i,Hr=C(1,1,1),eu=(i,t)=>i.clone().applyAxisAngle(Io,t*Ks),Gr=.38,pe={Orb:0,Card:1,Laser:2,Bullet:3,Gem:4,Wave:5,Hat:6,Ball:7},is={list:[],add(i){this.list.push(i)},update(i){for(let t=this.list.length-1;t>=0;t--){let e=this.list[t];e.dead||e.update(i),e.dead&&(e.dispose(),this.list.splice(t,1))}},clear(){for(let i of this.list)i.dispose();this.list.length=0}};function D_(i,t){switch(i.equip.style){case He.TopHat:return t.kind===vt.Boomerang?pe.Hat:pe.Card;case He.Sunglasses:return pe.Laser;case He.Cowboy:return pe.Bullet;case He.Crown:return pe.Gem;case He.Headphones:return pe.Wave;default:return pe.Orb}}var Tn=(i,t)=>i.isPlayer?t:t*.38,sl=()=>Xt.match.Ducks,Wn={HitFx(i,t,e,n=1){switch(t){case ut.Fire:O.impact(i,C(1,.55,.2),n);for(let s=0;s<3;s++)O.flame(i.clone().add(Ie.insideUnitSphere().multiplyScalar(.25)));break;case ut.Ice:O.impact(i,C(.7,.93,1),n*.8),O.iceShards(i,Math.round(4*n));break;case ut.Electric:O.impact(i,Ge.color(ut.Electric),n*.8);for(let s=0;s<3;s++){let r=Math.random()*Math.PI*2,o=.8*n;O.bolt(i,i.clone().add(new T(Math.cos(r)*o,0,Math.sin(r)*o)),Ge.color(ut.Electric),.6,.12)}break;case ut.Water:O.impact(i,C(.55,.85,1),n*.7),O.burst(i,C(.5,.8,1,.95),Math.round(6*n),4,.1,.5,12);break;case ut.Poison:O.impact(i,Ge.color(ut.Poison),n*.7);for(let s=0;s<3;s++)O.bubble(i.clone().add(Ie.insideUnitSphere().multiplyScalar(.25)),Ge.color(ut.Poison));break;default:O.impact(i,Ve(e,Hr,.3),n)}},Use(i,t,e,n,s=0){let r=i.pos.clone(),o=e.clone().sub(r);o.y=0;let a=o.length();a>.01?o.divideScalar(a):o.copy(i.lastAim),o.lengthSq()===0&&o.copy(i.facing);let l=r.clone().add(new T(0,.55,0)).addScaledVector(o,.45),c=t.damage*i.dmgMul*rt.DamageScale,h=D_(i,t),u=t.element;switch(i.model.punch(),t.kind){case vt.Shot:{at.play(h===pe.Laser?"laser":h===pe.Card?"card":h===pe.Gem?"ice":"shoot",Tn(i,.8));let d=Math.max(1,t.count);if(t.burstInterval>0){let f=0;i.Burst(d,t.burstInterval,()=>{let g=(f++%2===0?1:-1)*t.spread*Math.random(),x=eu(i.lastAim,g),m=i.pos.clone().add(new T(0,.55,0)).addScaledVector(x,.45);ns.Shoot(i,m,x,t.speed,t.range,c,t.size,t.color,t.pierce,h,t.knockback,u),O.muzzle(m,x,t.color,.8),i.model.punch(),f>1&&at.play("shoot",Tn(i,.5),1.1)})}else{for(let f=0;f<d;f++){let g=d===1?0:-t.spread*(d-1)*.5+t.spread*f;ns.Shoot(i,l,eu(o,g),t.speed,t.range,c,t.size,t.color,t.pierce,h,t.knockback,u)}h===pe.Laser?O.muzzle(l,o,t.color,1.3):h===pe.Card?O.sparkles(l,C(1,.95,.8),3,.4):O.muzzle(l,o,t.color,.9)}break}case vt.Wave:at.play("wave",Tn(i,.8)),ns.Shoot(i,l,o,t.speed,t.range,c,t.size,t.color,!0,pe.Wave,t.knockback,u),O.notes(l,t.color,2);break;case vt.Lob:{let d=r.clone().addScaledVector(o,Vr(a,1.5,t.range)),f=.55/Math.max(.3,t.speed)+a*.025;ns.Lob(i,l,d,f,c,t.radius,t.color,t.size,t.knockback,n?3.2:2.2,u,n),at.play(u===ut.Water?"cannon":"throw",Tn(i,.7)),u===ut.Water&&O.muzzle(l,o,C(.8,.95,1),1.1);break}case vt.Barrage:{let d=r.clone().addScaledVector(o,Vr(a,2,t.range));for(let f=0;f<t.count;f++){let g=f===0?{x:0,y:0}:Ie.insideUnitCircle(),x=f===0?0:t.radius*1.4,m=d.clone().add(new T(g.x*x,0,g.y*x));ns.Lob(i,l,m,.6+f*.12,c,t.radius,t.color,t.size,t.knockback,3,u,!1)}at.play("cannon",Tn(i,.8),.8),O.muzzle(l,o,Hr,1.6),O.puff(l,C(.9,.9,.95,.7),6,.4);break}case vt.Melee:{at.play("swing",Tn(i,.9)),i.swingFlip=!i.swingFlip,O.swipe(r,o,t.range,Fe(C(1,.95,.8),.85),i.swingFlip);for(let f of sl()){if(!f.alive||f.team===i.team)continue;let g=f.pos.clone().sub(r);g.y=0,!(g.length()>t.range+Gr)&&(o.angleTo(g)/Ks>t.spread*.5+10||Zt.I.LineOfSight(r,f.pos)&&(f.TakeDamage(c,i,o,u),f.Knock(g.clone().normalize().multiplyScalar(3)),Wn.HitFx(f.Center,u,t.color,1.2)))}let d=Zt.ToTile(r.clone().add(o));Zt.I.HitTile(d.x,d.y,c);break}case vt.Boomerang:at.play("whoosh",Tn(i,.8)),ns.Shoot(i,l,o,t.speed,t.range,c,t.size,t.color,!0,pe.Hat,t.knockback,u,!0);break;case vt.Beam:{s=Vr(s,0,1);let d=t.range*(1+.15*s),f=t.radius*(1+.35*s);c*=1+s;let g=r.clone();g.y+=.55;let x=g.clone().addScaledVector(o,d);ru.Spawn(g,x,f,t.color,u),O.shake(.25+.2*s);for(let m of sl()){if(!m.alive||m.team===i.team)continue;let p=m.pos.clone();p.y+=.55;let y=p.clone().sub(g).dot(o);if(y<0||y>d)continue;let w=g.clone().addScaledVector(o,y);p.distanceTo(w)<f+Gr&&(m.TakeDamage(c,i,o,u),m.Knock(o.clone().multiplyScalar(4)),Wn.HitFx(m.Center,u,t.color,1.5))}for(let m=.5;m<d;m+=.5){let p=Zt.ToTile(g.clone().addScaledVector(o,m));if(!p.ok)break;let y=Zt.I.Get(p.x,p.y);(y===Ct.Crate||y===Ct.Barrel)&&Zt.I.HitTile(p.x,p.y,c)}break}case vt.Dash:i.StartDash(o,t.speed,t.range,c,t.knockback,u),O.puff(r,C(1,.92,.8,.8),6,.35),u===ut.Electric?O.discharge(r,1.2,Ge.color(ut.Electric),5):O.sparkles(r.clone().add(new T(0,.6,0)),t.color,4,.5),at.play(u===ut.Electric?"zap":"whoosh",Tn(i,.9),.9);break;case vt.Shield:{i.shieldT=t.duration;let d=r.clone();d.y+=.6,O.glow(d,C(1,.9,.5,.8),2.4,.25),O.sparkles(d,C(1,.88,.35),12,1),at.play("shield",Tn(i,.8));break}case vt.HealZone:iu.Spawn(i,r.clone().addScaledVector(o,Vr(a,0,t.range)),t.radius,t.duration,t.damage,t.color),at.play("soup",Tn(i,.8));break;case vt.Nova:for(let d=0;d<t.count;d++){let f=eu(o,d*360/t.count),g=r.clone();g.y+=.55,g.addScaledVector(f,.3),ns.Shoot(i,g,f,t.speed,t.range,c,t.size,t.color,!1,h===pe.Card?pe.Card:pe.Orb,0,u)}O.doves(r,7),O.confetti(r.clone().add(new T(0,1,0)),18),O.glow(r.clone().add(new T(0,.7,0)),C(1,.95,1,.9),3,.25),at.play("magic",Tn(i,.9));break;case vt.Spin:i.spinT=t.duration,i.spinTick=0,at.play("whoosh",Tn(i,.9),.7);break;case vt.TeamBuff:{let d=t.duration>0;d?(O.shockwave(r,t.radius*.7,t.color),O.notes(r,t.color,10),at.play("amp",Tn(i,.9))):(O.shockwave(r,t.radius,C(.75,.95,1)),O.iceShards(r.clone().add(new T(0,.4,0)),16),O.sparkles(r.clone().add(new T(0,.8,0)),C(1,.88,.35),12,1.5),at.play("freeze",Tn(i,.9)));for(let f of sl())if(f.alive&&!(f.pos.distanceTo(r)>t.radius)){if(f.team===i.team)if(d){f.ampT=t.duration;let g=f.Center;g.y+=.9,O.text(g,"\uC570\uD504 \uC5C5!",t.color,.9),O.notes(f.Center,t.color,3)}else f.Heal(c),O.sparkles(f.Center,C(.6,1,.6),6,.6);else if(c>0&&!d){let g=f.pos.clone().sub(r).normalize();f.TakeDamage(c,i,g,u),f.Knock(g.multiplyScalar(4)),Wn.HitFx(f.Center,u,t.color,1.3)}}break}case vt.Mine:su.Spawn(i,r,t.radius,t.duration,c,t.color,u),at.play("click",Tn(i,.8),.6);break;case vt.RollBarrel:ou.Spawn(i,r.clone().addScaledVector(o,.55),o,t,c),at.play("whoosh",Tn(i,.8),.7),O.puff(r.clone().addScaledVector(o,.5),C(.85,.75,.6,.8),5,.3);break;case vt.Shockwave:u===ut.Electric?(O.shockwave(r,t.radius,t.color),O.discharge(r,t.radius,Ge.color(ut.Electric),9),O.notes(r,t.color,5),at.play("bass",Tn(i,.9))):(O.explosion(r,t.radius*.6,C(1,.45,.15)),O.shockwave(r,t.radius,t.color),at.play("boom",Tn(i,.9),1.1)),O.shake(.25),Wn.AreaDamage(i,r,t.radius,c,t.knockback,!0,u);break}},AreaDamage(i,t,e,n,s,r,o=ut.None){for(let a of sl()){if(!a.alive||a.team===i.team)continue;let l=a.pos.clone().sub(t);if(l.y=0,l.length()>e+Gr)continue;let c=l.lengthSq()>.01?l.clone().normalize():i.facing.clone();a.TakeDamage(n,i,c,o),s>0&&a.Knock(c.multiplyScalar(s*3))}if(r){let a=Zt.ToTile(t),l=Math.ceil(e);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++)if(Zt.TileCenter(a.x+c,a.y+h).distanceTo(new T(t.x,0,t.z))<=e+.3+Math.abs(t.y)*0){let d=Zt.I.Get(a.x+c,a.y+h);(d===Ct.Crate||d===Ct.Barrel)&&Zt.I.HitTile(a.x+c,a.y+h,n)}}}},nu=null;function Ef(){if(nu)return nu;let i=[[0,0,.9],[0,0,-.6]];for(let r=0;r<6;r++){let o=r*Math.PI/3;i.push([Math.cos(o)*.42,Math.sin(o)*.42,.1])}let t=[];for(let r=0;r<6;r++){let o=2+r,a=2+(r+1)%6;t.push(0,o,a,1,a,o)}let e=[],n=[];for(let r of t)e.push(...i[r]),n.push(1,1,1,1);let s=new Pn;return s.setAttribute("position",new Ne(e,3)),s.setAttribute("color",new Ne(n,4)),s.computeVertexNormals(),nu=s,s}var ns=class i{constructor(t){this.owner=t,this.dead=!1,this.root=Kt(Xt.match.root,null,"Proj"),this.pos=this.root.position,this.hit=new Set,this.travel=0,this.trailT=0,this.returning=!1,this.lob=!1,this.big=!1}static Shoot(t,e,n,s,r,o,a,l,c,h,u,d,f=!1){let g=new i(t);return g.pos.copy(e),g.dir=n.clone().normalize(),g.speed=s,g.range=r,g.dmg=o,g.size=a,g.color=l,g.pierce=c,g.style=h,g.knock=u,g.boomerang=f,g.el=d,g.buildVisual(),is.add(g),g}static Lob(t,e,n,s,r,o,a,l,c,h,u,d){let f=new i(t);f.pos.copy(e),f.lob=!0,f.from=e.clone(),f.to=new T(n.x,.2,n.z),f.flight=s,f.dmg=r,f.radius=o,f.color=a,f.size=l,f.knock=c,f.arc=h,f.style=pe.Ball,f.el=u,f.big=d,f.t=0,f.buildVisual();let g=t.team===0?C(.3,.65,1,.35*.75):C(1,.25,.2,.4*.75);return f.telegraph=ee(Ft.filledDisc,Xt.match.root,[n.x,.06,n.z],o*2.1,Ke(g)),f.telegraph.renderOrder=6,sn(f.telegraph),f.telegraphCore=ee(Ft.filledDisc,f.telegraph,[0,.005,0],.1,Ke(Fe(Ve(g,Hr,.35),.45))),f.telegraphCore.renderOrder=7,sn(f.telegraphCore),is.add(f),f}buildVisual(){let t=Jt.stencil;Jt.stencil=2;let e=this.size,n=this.root,s;switch(this.style){case pe.Card:s=V("Cube",n,[0,0,0],[e*1.25,.05,e*1.75],lt(C(1,.98,.94),.02)),V("Cube",s,[0,.6,0],[.82,.2,.86],lt(C(.92,.2,.28),0)),V("Cube",s,[0,.8,0],[.36,.2,.36],lt(Hr,0),[0,45,0]);break;case pe.Laser:s=ee(Ft.sphere,n,[0,0,0],[e,e,e*4.5],Ke(this.color)),ee(Ft.sphere,s,[0,0,0],[.5,.5,.85],Ke(C(1,1,.9))),ee(Ft.sphere,s,[0,0,0],[1.9,1.9,1.25],Ke(Fe(this.color,.3)));break;case pe.Bullet:s=ee(Ft.sphere,n,[0,0,0],[e,e,e*2.4],Ke(C(1,.9,.55))),ee(Ft.sphere,s,[0,0,0],[1.8,1.8,1.3],Ke(Fe(this.color,.35)));break;case pe.Gem:s=ee(Ef(),n,[0,0,0],e,lt(this.color,.02)),ee(Ef(),s,[0,0,0],.55,Ke(C(1,1,1,.8)));break;case pe.Wave:s=Kt(n);for(let r=0;r<3;r++){let o=e*(.9+r*.35);ee(_o.crescent,s,[0,0,-r*.28],[o*1.3,1,o],Ke(Fe(r===0?Hr:this.color,.95-r*.25)))}break;case pe.Hat:{s=Kt(n),yo(s,this.owner.equip).position.set(0,-1.05,0),s.scale.setScalar(1.35);break}case pe.Ball:s=this.buildLobVisual();break;default:s=V("Sphere",n,[0,0,0],e,lt(this.color,.02))}Jt.stencil=t,sn(s),this.vis=s,this.lob||Kn(this.dir,Io,this.root.quaternion)}buildLobVisual(){let t=Kt(this.root),e=this.size;return(this.owner?this.owner.equip.style:He.Pirate)===He.Chef?this.big?(V("Cylinder",t,[0,-.15*e,0],[e*1.1,e*.22,e*1.1],lt(C(.95,.75,.55),.03)),V("Cylinder",t,[0,.12*e,0],[e*.85,e*.2,e*.85],lt(C(.8,.5,.95),.03)),V("Cylinder",t,[0,.34*e,0],[e*.6,e*.14,e*.6],lt(C(.6,.92,.4),.03)),V("Sphere",t,[0,.55*e,0],e*.22,lt(C(.95,.15,.25),.02))):(V("Cylinder",t,[0,0,0],[e*1.2,e*.18,e*1.2],lt(C(.95,.72,.42),.03)),V("Cylinder",t,[0,e*.12,0],[e*.95,e*.06,e*.95],lt(this.color,0)),V("Sphere",t,[0,e*.28,0],[e*.5,e*.3,e*.5],lt(C(.55,.85,.3),.02)),V("Sphere",t,[e*.1,e*.36,e*.12],e*.1,lt(Hr,0))):(V("Sphere",t,[0,0,0],e,lt(this.color,.03)),V("Sphere",t,[-e*.18,e*.22,-e*.12],e*.28,lt(C(.85,.95,1),0)),V("Cylinder",t,[0,e*.5,0],[e*.2,e*.08,e*.2],lt(Qi(this.color,.7),.02))),t}update(t){if(this.lob){this.updateLob(t);return}let e=this.speed*t,n=Math.max(1,Math.ceil(e/.2)),s=this.dir.clone(),r=Xt.match;for(let a=0;a<n;a++){if(s.copy(this.dir),this.returning&&this.owner){let h=this.owner.pos.clone();if(h.y+=.55,h.sub(this.pos),h.y=0,h.length()<.6||!this.owner.alive){this.dead=!0;return}s.copy(h).normalize()}this.pos.addScaledVector(s,e/n),this.travel+=e/n;let l=Zt.ToTile(this.pos);if(!l.ok){this.end();return}if(Zt.IsSolid(Zt.I.tiles[l.x][l.y])&&!this.returning)if(Zt.I.HitTile(l.x,l.y,this.dmg),Wn.HitFx(this.pos.clone().addScaledVector(s,-.2),this.el,this.color,.6),this.boomerang)this.returning=!0,this.hit.clear();else{this.end();return}let c=Gr+this.size*(this.style===pe.Wave?1.5:.55);for(let h of r.Ducks){if(!h.alive||h.team===this.owner.team||this.hit.has(h))continue;let u=h.pos.x-this.pos.x,d=h.pos.z-this.pos.z;if(Math.hypot(u,d)<c&&(this.hit.add(h),h.TakeDamage(this.dmg,this.owner,s.clone(),this.el),this.knock>0&&h.Knock(s.clone().multiplyScalar(this.knock*3)),Wn.HitFx(this.pos.clone(),this.el,this.color,this.size>.3?1:.8),!this.pierce)){this.dead=!0;return}}if(this.travel>=this.range&&!this.returning)if(this.boomerang)this.returning=!0,this.hit.clear();else{this.end();return}}(this.returning||this.boomerang)&&Kn(s,Io,this.root.quaternion);let o=this.vis;if((this.style===pe.Card||this.style===pe.Hat)&&(o.rotation.y+=900*Ks*t),this.style===pe.Gem&&(o.rotation.z+=400*Ks*t),this.style===pe.Wave){let a=this.travel/this.range;o.scale.setScalar((1+.7*Math.min(1,a))*(1+Math.sin(Wt.time*30)*.06))}if(this.trailT-=t,this.trailT<=0){this.trailT=.035;let a=this.pos.clone(),l=this.size;switch(this.style){case pe.Laser:O.trail(a,s,Fe(this.color,.9),l*1.4,1.6),Math.random()<.4&&O.flame(a);break;case pe.Bullet:O.trail(a,s,C(1,.85,.5,.9),l*.9,1.2);break;case pe.Card:O.trail(a,s,C(1,1,1,.55),l*1.1,.8);break;case pe.Gem:O.trail(a,s,Fe(this.color,.7),l*1.2,1),Math.random()<.4&&O.sparkles(a,C(.85,.97,1),1,.3);break;case pe.Hat:O.trail(a,s,C(.85,.8,1,.5),l*1.4,1.1);break;case pe.Wave:if(Math.random()<.25&&O.notes(a,this.color,1),Math.random()<.3){let c=Ie.insideUnitCircle();O.bolt(a,a.clone().add(new T(c.x*l,0,c.y*l)).addScaledVector(s,.4),Ge.color(ut.Electric),.5,.08)}break;default:O.trail(a,s,Fe(this.color,.6),l*1.2,.9)}}}end(){O.puff(this.pos.clone(),Fe(this.color,.6),2,.18),this.dead=!0}updateLob(t){this.t+=t;let e=Vr(this.t/this.flight,0,1);this.pos.lerpVectors(this.from,this.to,e),this.pos.y=this.from.y+(this.to.y-this.from.y)*e+Math.sin(e*Math.PI)*this.arc;let n=this.owner&&this.owner.equip.style===He.Chef;if(this.vis.rotation.x+=(n?0:400)*Ks*t,this.vis.rotation.y+=260*Ks*t,this.telegraph&&this.telegraph.scale.setScalar(this.radius*2.1*(1+(1-e)*.12)),this.telegraphCore&&this.telegraphCore.scale.setScalar(.15+(.92-.15)*e),e>=1){let s=new T(this.to.x,0,this.to.z),r=this.owner&&this.owner.isPlayer;switch(this.el){case ut.Water:O.splash(s,this.radius),at.play("splash",r?.8:.35);break;case ut.Poison:O.gooSplat(s,this.radius,C(.78,.55,.95,.9),Ge.color(ut.Poison)),this.big&&O.confetti(s,14),at.play("splat",r?.8:.35);break;case ut.Fire:O.explosion(s,this.radius,C(1,.4,.15)),at.play("boom",r?.7:.3);break;default:O.explosion(s,this.radius*.8,C(.9,.75,.55)),at.play("boom",r?.7:.3)}O.shake(r?this.big?.3:.15:.06),this.owner&&Wn.AreaDamage(this.owner,s,this.radius,this.dmg,this.knock,!0,this.el),this.dead=!0}}dispose(){en(this.root),this.telegraph&&en(this.telegraph)}},iu=class i{static Spawn(t,e,n,s,r,o){let a=new i;a.owner=t,a.r=n,a.life=s,a.heal=r,a.tick=0,a.fxT=0,a.dead=!1,a.root=Kt(Xt.match.root,[e.x,0,e.z],"HealZone"),a.pos=a.root.position,a.disc=ee(_o.splat,a.root,[0,.04,0],n*1.9,Ke(C(1,.72,.3,.75))),a.disc.renderOrder=6;let l=ee(Ft.disc,a.root,[0,.05,0],n*1.7,Ke(C(1,.9,.55,.6)));l.renderOrder=7,sn(a.root),O.splash(a.pos.clone(),n*.6),is.add(a)}update(t){if(this.life-=t,this.tick-=t,this.fxT-=t,this.disc.scale.setScalar(this.r*1.9*(.96+Math.sin(Wt.time*5)*.04)),this.disc.rotation.y+=t*20*Ks,this.fxT<=0){this.fxT=.12;let e=Ie.insideUnitCircle(),n=this.r*.8;O.bubble(this.pos.clone().add(new T(e.x*n,.1,e.y*n)),C(1,.85,.45)),Math.random()<.4&&O.puff(this.pos.clone().add(new T(e.y*n,.3,e.x*n)),C(1,1,1,.35),1,.3)}if(this.tick<=0){this.tick=.5;for(let e of Xt.match.Ducks)e.alive&&e.team===this.owner.team&&e.pos.distanceTo(this.pos)<this.r+Gr&&(e.Heal(this.heal*.5),O.sparkles(e.Center,C(.6,1,.6),2,.4))}this.life<=0&&(this.dead=!0)}dispose(){en(this.root)}},su=class i{static Spawn(t,e,n,s,r,o,a){let l=new i;l.owner=t,l.r=n,l.life=s,l.dmg=r,l.el=a,l.arm=.6,l.dead=!1,l.root=Kt(Xt.match.root,[e.x,0,e.z],"Mine"),l.pos=l.root.position;let c=Jt.stencil;Jt.stencil=2;let h=V("Cylinder",l.root,[0,.08,0],[.5,.07,.5],lt(C(.35,.3,.3),.025));V("Cylinder",h,[0,.9,0],[.7,.6,.7],lt(C(.55,.45,.35),0)),l.light=V("Sphere",h,[0,1.6,0],[.3,1.4,.3],lt(o,0)),Jt.stencil=c,l.vis=h,is.add(l)}update(t){this.arm-=t,this.life-=t;let e=Math.max(0,Math.sin(Wt.time*(this.arm>0?4:9)));this.vis.scale.set(.5,.07,.5).multiplyScalar(1+e*.08),this.light.visible=e>.3;let n=this.life<=0;if(this.arm<=0&&!n){for(let s of Xt.match.Ducks)if(s.alive&&s.team!==this.owner.team&&s.pos.distanceTo(this.pos)<.75){n=!0;break}}n&&(O.explosion(this.pos.clone(),this.r,C(1,.4,.12)),O.shake(.2),at.play("boom",.7),Wn.AreaDamage(this.owner,this.pos.clone(),this.r,this.dmg,2.5,!0,this.el),this.dead=!0)}dispose(){en(this.root)}},ru=class i{static Spawn(t,e,n,s,r){let o=new i;o.life=.55,o.w=n*2,o.c=s,o.dead=!1,o.m=Dr(s),o.hc=Fe(Ve(s,C(1,.35,.05),.45),.55),o.mg=Dr(o.hc);let a=t.clone().add(e).multiplyScalar(.5);o.root=Kt(Xt.match.root,[a.x,a.y,a.z],"Beam"),Kn(e.clone().sub(t),Io,o.root.quaternion);let l=e.distanceTo(t);o.glow=ee(Ft.cube,o.root,[0,0,0],[o.w*2.2,o.w*.4,l],o.mg),o.v=ee(Ft.cube,o.root,[0,0,0],[o.w,o.w*.5,l],o.m),ee(Ft.cube,o.v,[0,0,0],[.4,.6,1],Ke(C(1,1,.92))),o.glow.renderOrder=21,o.v.renderOrder=22,o.v.children[0].renderOrder=23,sn(o.root),O.glow(t,C(1,.95,.7,1),3.2,.35),O.sparkles(t,C(1,.92,.5),10,1);let c=e.clone().sub(t).normalize();for(let h=1;h<l;h+=1.1){let u=t.clone().addScaledVector(c,h);O.sparks(u,C(1,.85,.4),2),r===ut.Fire&&(O.flame(u.clone().add(Ie.insideUnitSphere().multiplyScalar(.3))),O.decal(u,.45,C(.3,.2,.12,.35),1.6,1))}at.play("beam",.9),is.add(o)}update(t){this.life-=t;let e=Vr(this.life/.55,0,1),n=1+Math.sin(Wt.time*60)*.12;this.v.scale.x=this.w*e*n,this.v.scale.y=this.w*.5*e,this.glow.scale.x=this.w*2.2*(.6+e*.4)*n,this.m.opacity=this.c[3]*e,this.mg.opacity=.55*e,this.life<=0&&(this.dead=!0)}dispose(){en(this.root),this.m.dispose(),this.mg.dispose()}},ou=class i{static Spawn(t,e,n,s,r){let a=new i;a.owner=t,a.dir=n.clone(),a.speed=s.speed,a.range=s.range,a.dmg=r,a.r=s.radius,a.knock=s.knockback,a.el=s.element,a.c=s.color,a.travel=0,a.fxT=0,a.dead=!1,a.root=Kt(Xt.match.root,[e.x,0,e.z],"RollingBarrel"),a.pos=a.root.position,Kn(n,Io,a.root.quaternion);let l=Jt.stencil;Jt.stencil=2;let c=Kt(a.root,[0,.3,0]),h=[0,0,90],u=lt(C(.62,.36,.2),.03),d=lt(C(.3,.3,.34),0),f=Kt(c);V("Cylinder",f,[0,0,0],[.3*2,.34,.3*2],u,h),V("Sphere",f,[0,0,0],[.3*2.25,.26,.3*2.25],u,h),V("Cylinder",f,[.2,0,0],[.3*2.12,.035,.3*2.12],d,h),V("Cylinder",f,[-.2,0,0],[.3*2.12,.035,.3*2.12],d,h),V("Cylinder",f,[0,0,0],[.3*2.36,.07,.3*2.36],lt(C(.78,.16,.12),0),h),V("Cylinder",f,[.37,.06,0],[.05,.06,.05],lt(C(.15,.12,.1),0),h),Jt.stencil=l,a.spark=ee(Ft.sphere,f,[.45,.06,0],.11,Ke(C(1,.85,.35))),sn(a.spark),a.body=c,a.inner=f,a.BR=.3,is.add(a)}update(t){if(!Xt.match||!this.owner){this.dead=!0;return}let e=this.speed*t,n=this.BR,s=this.pos.clone(),r=s.clone().addScaledVector(this.dir,e),o=r.clone().addScaledVector(this.dir,n);if(Zt.IsSolid(Zt.I.TileAt(o))){this.explode(s);return}if(this.pos.copy(r),this.travel+=e,Zt.I.InWater(r)){O.splash(r.clone(),.8),O.puff(r.clone().add(new T(0,.3,0)),C(.8,.8,.8,.7),5,.3),at.play("splash",.6),this.dead=!0;return}for(let l of Xt.match.Ducks)if(!(!l.alive||l.team===this.owner.team)&&Math.hypot(l.pos.x-r.x,l.pos.z-r.z)<Gr+n+.1){this.explode(r);return}if(this.travel>=this.range){this.explode(r);return}this.inner.rotation.set(this.travel/n,0,0),this.body.position.set(0,n+Math.abs(Math.sin(this.travel*5.3))*.04,0);let a=.09+(.5+.5*Math.sin(Wt.time*47)*Math.sin(Wt.time*31))*.08;if(this.spark.scale.setScalar(a),this.fxT-=t,this.fxT<=0){this.fxT=.045;let l=new T;this.spark.getWorldPosition(l),Xt.world.worldToLocal(l),O.sparks(l,C(1,.72,.25),1),Math.random()<.35&&O.puff(r.clone().addScaledVector(this.dir,-.25).add(new T(0,.05,0)),C(.85,.76,.6,.55),1,.22),this.range-this.travel<1.5&&Math.random()<.5&&O.glow(l,C(1,.6,.2,.9),.6,.08)}}explode(t){t=t.clone(),O.explosion(t,this.r*.65,C(1,.45,.15)),O.shockwave(t,this.r,this.c),O.decal(t,this.r*.55,C(.18,.12,.08,.45),2.5,1);for(let e=0;e<4;e++)O.flame(t.clone().add(Ie.insideUnitSphere().multiplyScalar(.6)));at.play("boom",this.owner&&this.owner.isPlayer?.9:.5,1.05),O.shake(.28),Wn.AreaDamage(this.owner,t,this.r,this.dmg,this.knock,!0,this.el),this.dead=!0}dispose(){en(this.root)}};var Do=new T(0,1,0),au=new T(0,0,1),Tf=new T(0,0,-1),Ri=new T,L_=new T,lu=new un,Qs=(i,t)=>i+Math.random()*(t-i),Af=i=>i<0?0:i>1?1:i;function Lo(){return{move:new T,aimPoint:new T,attack:!1,skill:!1,ult:!1,dodge:!1,ultHeld:!1,faceAim:!1}}function U_(i,t,e,n=new T){let s=Math.max(-1,Math.min(1,i.dot(t))),r=Math.acos(s);return r<1e-4?n.copy(t):(e=Af(e),Ri.crossVectors(i,t),Ri.lengthSq()<1e-10&&Ri.copy(Do),Ri.normalize(),n.copy(i).applyAxisAngle(Ri,r*e))}function k_(i,t,e,n,s){let r=2/n,o=r*s,a=1/(1+o+.48*o*o+.235*o*o*o);for(let l of["x","y","z"]){let c=i[l]-t[l],h=(e[l]+r*c)*s;e[l]=(e[l]-r*h)*a,i[l]=t[l]+(c+h)*a}}var ss=class i{static Radius=.38;static MaxAmmo=3;static DebugForceCharge=!1;constructor(t,e,n,s,r,o,a,l){if(this.root=Kt(t,null,"Duck"),this.parent=t,this.pos=this.root.position,this.team=e,this.isPlayer=n,this.displayName=s,this.look=r,this.brain=o,this.spawnPoint=a.clone(),this.pos.copy(a),this.StencilId=l,this.equip=rt.Equipment[Math.max(0,Math.min(rt.Equipment.length-1,r.equip))],this.plush=r.plush>=0&&r.plush<rt.Plush.length?rt.Plush[r.plush]:null,this.dmgMul=1,this.atkSpeedMul=1,this.ultChargeMul=1,this.regenMul=1,this.skillCdMul=1,this.dodgeCdMul=1,this.speedMul=1,this.maxHp=rt.BaseHp*this.equip.hpMul,this.baseSpeed=4.3*this.equip.speedMul,this.plush)switch(this.plush.buff){case ji.AttackSpeed:this.atkSpeedMul+=this.plush.value;break;case ji.Damage:this.dmgMul+=this.plush.value;break;case ji.MoveSpeed:this.speedMul+=this.plush.value;break;case ji.MaxHp:this.maxHp*=1+this.plush.value;break;case ji.UltCharge:this.ultChargeMul+=this.plush.value;break;case ji.Regen:this.regenMul+=this.plush.value;break;case ji.SkillCooldown:this.skillCdMul-=this.plush.value;break;case ji.DodgeCooldown:this.dodgeCdMul-=this.plush.value;break}this.hp=this.maxHp,this.ammo=i.MaxAmmo,this.fireCd=0,this.skillCd=0,this.dodgeCd=0,this.ult=0,this.ultCharging=!1,this.ultCharge=0,this._chargeMaxT=0,this._chargeFxT=0,this.shieldT=0,this.invulnT=0,this.ampT=0,this.revealT=0,this.spinT=0,this.spinTick=0,this.sinceDamage=10,this.sinceAttack=10,this.alive=!0,this.drowning=!1,this.respawnT=0,this.kills=0,this.deaths=0,this.eggsCollected=0,this.bounty=1,this.facing=new T(0,0,e===0?1:-1),this.velocity=new T,this.lastAim=new T,this.inHay=!1,this.swingFlip=!1,this.visibleToEnemies=!0,this.ModelVisible=!0,this._knock=new T,this._dashDir=new T,this._dashT=0,this._dashSpeed=0,this._dashDmg=0,this._dashKnock=0,this._dashEl=ut.None,this._dashHits=new Set,this._petitVel=new T,this._drownT=0,this.lastHitTime=-10,this.burnT=0,this.burnDps=0,this._burnSrc=null,this._burnTick=0,this.iceStacks=0,this.iceT=0,this.frozenT=0,this.stunT=0,this.stunImmuneT=0,this.wetT=0,this.poisonStacks=0,this.poisonT=0,this.poisonDps=0,this._poisonSrc=null,this._poisonTick=0,this._iceBlock=null,this._stars=null,this._fxT=0,this._bursts=[],this.model=new Ss(this.root,r,1,l),this.model.root.quaternion.copy(Kn(this.facing)),this.model.worldYaw=Math.atan2(this.facing.x,this.facing.z);let c=n?C(.35,1,.45,.62):e===0?C(.25,.6,1,.55):C(1,.28,.25,.55);this._ring=ee(Ft.filledDisc,this.root,[0,.04,0],1.12,Ke(c)),sn(this._ring),this._ring.renderOrder=6,n?(this._aim=ee(Ft.arrow,this.root,[0,.05,0],1,Ke(C(1,1,1,.55))),sn(this._aim),this._aim.renderOrder=7):this._aim=null,this._shieldFx=ee(Ft.sphere,this.root,[0,.5,0],1.4,Ke(C(1,.85,.3,.28))),sn(this._shieldFx),this._shieldFx.visible=!1,this.plush?(this._petit=Br(t,this.plush,1,l+40),this._petit.position.copy(this.pos).add(Ri.set(-.6,.9,-.4))):this._petit=null}get Disabled(){return this.frozenT>0||this.stunT>0}get SlowMul(){return this.frozenT>0?0:this.iceStacks===1?.9:this.iceStacks===2?.8:1}get Dashing(){return this._dashT>0}get AttackReload(){return 1.6/this.atkSpeedMul/(this.ampT>0?1.35:1)}get Speed(){return this.baseSpeed*this.speedMul*this.SlowMul*(this.ampT>0?1.25:1)*(this.spinT>0?.8:1)}get Center(){return new T(this.pos.x,this.pos.y+.5,this.pos.z)}dispose(){en(this.root),this.model.dispose(),this._petit&&en(this._petit)}Tick(t,e){if(this._tickBursts(t),!this.alive){this.drowning&&this.updateDrown(t),this.respawnT-=t,this.respawnT<=0&&Xt.match&&Xt.match.State===bn.Playing&&this.Respawn(),this.updatePetit(t),this.model.update(t);return}if(this.fireCd-=t,this.skillCd-=t,this.dodgeCd-=t,this.shieldT-=t,this.invulnT-=t,this.ampT-=t,this.revealT-=t,this.sinceDamage+=t,this.sinceAttack+=t,this.ammo<i.MaxAmmo&&(this.ammo=Math.min(i.MaxAmmo,this.ammo+t/this.AttackReload)),this.ult=Math.min(1,this.ult+t*.012*this.ultChargeMul),this.sinceDamage>3&&this.sinceAttack>2&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+this.maxHp*.12*this.regenMul*t)),this.tickStatus(t),!this.alive)return;let n=Lo();if(e&&this.brain&&(n=this.brain.Think(this,t)),this.Disabled){let f=n.aimPoint.clone();n=Lo(),n.aimPoint.copy(f),this._dashT=0,this.ultCharging&&(this.ultCharging=!1,this.ultCharge=0)}let s=L_.copy(n.aimPoint).sub(this.pos);s.y=0,s.lengthSq()>.01?this.lastAim.copy(s).normalize():this.lastAim.lengthSq()===0&&this.lastAim.copy(this.team===0?au:Tf);let r=new T;if(this._dashT>0)this._dashT-=t,r.copy(this._dashDir).multiplyScalar(this._dashSpeed),this.dashHits(),this._dashT<=0&&this.model.land();else{let f=n.move.clone();f.y=0,f.lengthSq()>1&&f.normalize(),r.copy(f).multiplyScalar(this.Speed*(this.ultCharging?.5:1))}r.add(this._knock);let o=this._knock.length(),a=t*18;o<=a?this._knock.set(0,0,0):this._knock.multiplyScalar((o-a)/o);let l=this.pos.clone(),c=l.clone().addScaledVector(r,t);Zt.I.Resolve(c,i.Radius),c.y=0,t>0?this.velocity.copy(c).sub(l).divideScalar(t):this.velocity.set(0,0,0),this.pos.copy(c);let h=Af(Math.hypot(r.x,r.z)/Math.max(.1,this.baseSpeed));this.model.move01+=(h-this.model.move01)*Math.min(1,t*10),this.model.worldVel.copy(this.velocity);let u;if(this.sinceAttack<.6||n.attack||this.ultCharging||n.faceAim?u=this.lastAim:u=r.x*r.x+r.z*r.z>.2?new T(r.x,0,r.z).normalize():this.facing,u.lengthSq()>.01&&(U_(this.facing,u,t*16,this.facing),this.facing.normalize()),Kn(this.facing,Do,this.model.root.quaternion),this.model.worldYaw=Math.atan2(this.facing.x,this.facing.z),this._aim){Kn(this.lastAim,Do,this._aim.quaternion);let f=this.equip.attack;this._aim.scale.set(1,1,f.kind===vt.Lob?f.range:Math.min(f.range,9))}if(this.spinT>0&&(this.spinT-=t,this.spinTick-=t,this.model.root.quaternion.setFromAxisAngle(Do,Wt.time*900*Math.PI/180),this.model.worldYaw=Wt.time*900*Math.PI/180,this.spinTick<=0)){this.spinTick=.3;let f=this.equip.ult;Wn.AreaDamage(this,this.pos,f.range,f.damage*this.dmgMul*rt.DamageScale,.8,!1,f.element),O.whirl(this.pos,f.range,Fe(f.color,.9))}n.dodge&&this.dodgeCd<=0&&this._dashT<=0&&this.Dodge(n.move.lengthSq()>.01?n.move.clone().normalize():this.lastAim.clone()),this.equip.ult.chargeTime>0?this.tickChargeUlt(t,n):n.ult&&this.ult>=1&&(this.ult=0,Wn.Use(this,this.equip.ult,n.aimPoint,!0),this.sinceAttack=0,this.revealT=1.2,at.play("ult"),this.model.quack()),n.skill&&this.skillCd<=0&&!this.ultCharging&&(this.skillCd=this.equip.skill.cooldown*Math.max(.3,this.skillCdMul),Wn.Use(this,this.equip.skill,n.aimPoint,!1),this.sinceAttack=0,this.revealT=1.2),n.attack&&this.fireCd<=0&&this.ammo>=1&&this.spinT<=0&&!this.ultCharging&&(this.ammo-=1,this.fireCd=.32/this.atkSpeedMul,Wn.Use(this,this.equip.attack,n.aimPoint,!1),this.sinceAttack=0,this.revealT=1.2);let d=Zt.I.InHay(this.pos);d&&(!this.inHay||h>.3)&&Math.random()<.1&&Zt.I.Rustle(this.pos),this.inHay=d,this._dashT<=0&&Zt.I.InWater(this.pos)&&this.drown(),this._shieldFx.visible=this.shieldT>0&&this.ModelVisible,this.shieldT>0&&this._shieldFx.scale.setScalar(1.4+Math.sin(Wt.time*10)*.04),this.updatePetit(t),this.model.update(t)}tickChargeUlt(t,e){let n=this.equip.ult;if(this.isPlayer&&i.DebugForceCharge&&(e.ult=!0,e.ultHeld=!0),!this.ultCharging)if(e.ult&&this.ult>=1&&this.spinT<=0&&this._dashT<=0)this.ultCharging=!0,this.ultCharge=0,this._chargeMaxT=0,this._chargeFxT=0,this.revealT=1.5,at.play("amp",this.isPlayer?.8:.35,.8),this.model.punch();else return;let s=this.ultCharge;if(this.ultCharge=Math.min(1,this.ultCharge+t/n.chargeTime),this.ultCharge>=1&&(this._chargeMaxT+=t),s<1&&this.ultCharge>=1&&(O.flash(this.Center,C(1,.9,.5,.9),1.2,.18),at.play("magic",this.isPlayer?.7:.3,1.3)),this.revealT=Math.max(this.revealT,.5),this.sinceAttack=0,this._chargeFxT-=t,this._chargeFxT<=0){this._chargeFxT=.05;let r=this.pos.clone().add(Ri.set(0,.55,0)).addScaledVector(this.lastAim,.5);O.glow(r,Fe(Ve(n.color,C(1,1,1),.3+.4*this.ultCharge),.85),.5+1.3*this.ultCharge,.09);let o=r.clone().addScaledVector(Ie.onUnitSphere(),1.1-.4*this.ultCharge);O.speedLine(o,r.clone().sub(o).normalize(),n.color,.5,.07),this.ultCharge>=1&&O.sparkles(r,C(1,.95,.6),1,.4)}if(this._aim&&this._aim.scale.set(1.6+this.ultCharge,1,n.range*(1+.15*this.ultCharge)),!e.ultHeld||this._chargeMaxT>.6){let r=this.ultCharge;this.ultCharging=!1,this.ultCharge=0,this.ult=0,Wn.Use(this,n,e.aimPoint,!0,r),this.sinceAttack=0,this.revealT=1.2,at.play("ult"),this.model.quack()}}updatePetit(t){let e=this._petit;if(!e)return;let n=this.facing.lengthSq()>.01?this.facing:au,s=Kn(n,Do,lu),r=Ri.set(-.55,0,-.45).applyQuaternion(s),o=this.pos.clone().add(r);o.y+=.95+Math.sin(Wt.time*3)*.08,t>0&&k_(e.position,o,this._petitVel,.18,t),e.quaternion.slerp(s,Math.min(1,t*6));let a=this.alive&&this.model.root.visible&&this.ModelVisible;e.visible=a}SetVisibility(t,e){this.ModelVisible=t,this.model.setVisible(t&&this._modelOn!==!1),this.model.setFade(e),this._ring.visible=t&&this.alive}_setModelOn(t){this._modelOn=t,this.model.root.visible=t&&this.ModelVisible,this.model._visible=this.model.root.visible}Dodge(t){this.dodgeCd=rt.DodgeCooldown*Math.max(.3,this.dodgeCdMul),this.invulnT=.3,this.StartDash(t,15,2.6,0,0),O.puff(this.pos,C(1,.92,.8,.8),5,.3),at.play("whoosh",this.isPlayer?1:.4)}StartDash(t,e,n,s,r,o=ut.None){this._dashEl=o;let a=t.clone();a.y=0,a.lengthSq()>.001?this._dashDir.copy(a).normalize():this._dashDir.copy(this.facing),this._dashSpeed=e,this._dashT=n/e,this._dashDmg=s,this._dashKnock=r,this._dashHits.clear(),this.facing.copy(this._dashDir)}dashHits(){if(this._dashDmg<=0)return;for(let e of Xt.match.Ducks)e===this||!e.alive||e.team===this.team||this._dashHits.has(e)||e.pos.distanceToSquared(this.pos)<.81&&(this._dashHits.add(e),e.TakeDamage(this._dashDmg*this.dmgMul,this,this._dashDir,this._dashEl),this._dashKnock>0&&e.Knock(this._dashDir.clone().multiplyScalar(this._dashKnock*4)),O.impact(e.Center,this._dashEl===ut.Electric?Ge.color(ut.Electric):C(1,1,1),1));O.puff(this.pos,C(1,.92,.8,.6),1,.25);let t=this.pos.clone();t.y+=Qs(.25,.8),t.add(Ie.insideUnitSphere().multiplyScalar(.25)),O.speedLine(t,this._dashDir,this._dashEl===ut.Electric?Ge.color(ut.Electric):C(1,1,1,.8))}Knock(t){this.invulnT>0||!this.alive||(this._knock.x+=t.x,this._knock.z+=t.z)}TakeDamage(t,e,n,s=ut.None,r=!1){if(!this.alive||this.invulnT>0&&!r||Xt.match&&Xt.match.State!==bn.Playing||(this.shieldT>0&&(t*=.4),this.wetT>0&&(t*=1.15),r||(t=Math.round(t)),t<(r?.05:1)))return;this.hp-=t,this.sinceDamage=0,this.lastHitTime=Wt.time,this.revealT=Math.max(this.revealT,.8);let o=this.Center;if(r){e&&(e.ult=Math.min(1,e.ult+t/240*e.ultChargeMul)),o.y+=.6,O.text(o,String(Math.max(1,Math.round(t))),Ge.color(s),.7),this.model.flash(.35),this.hp<=0&&this.die(e,!1);return}this.model.hit(n||new T),e&&(e.ult=Math.min(1,e.ult+t/240*e.ultChargeMul),e.sinceAttack=0);let a=this.team===0?this.isPlayer?C(1,.35,.35):C(1,.6,.6):C(1,1,1);if(o.y+=.7,O.text(o,String(Math.round(t)),a,e&&e.isPlayer?1.15:.9),O.burst(this.Center,C(1,1,1,.9),4,4,.12,.3),this.isPlayer&&O.shake(.12),at.play("hit",this.isPlayer||e&&e.isPlayer?.9:.35),this.hp<=0){this.die(e,!1);return}this.applyElement(s,t,e)}applyElement(t,e,n){let s=this.isPlayer||n&&n.isPlayer;switch(t){case ut.Fire:this.burnDps=Math.max(this.burnT>0?this.burnDps:0,e*.3/1.5),this.burnT=1.5,this._burnSrc=n;break;case ut.Ice:if(this.frozenT>0)break;this.iceStacks++,this.iceT=3.5,this.iceStacks>=3&&(this.iceStacks=3,this.frozenT=1.1,at.play("freeze",s?.9:.4),O.iceShards(this.Center,10));break;case ut.Electric:if(this.stunT<=0&&this.stunImmuneT<=0){this.stunT=.45,at.play("zap",s?.8:.35);let r=this.Center;r.y+=.3,O.sparks(r,Ge.color(ut.Electric),8)}break;case ut.Water:this.wetT=3;break;case ut.Poison:this.poisonStacks=Math.min(3,this.poisonStacks+1),this.poisonDps=Math.max(this.poisonT>0?this.poisonDps:0,e*.15/3),this.poisonT=3,this._poisonSrc=n;break}}tickStatus(t){if(this.burnT>0){if(this.burnT-=t,this._burnTick-=t,this._burnTick<=0&&(this._burnTick=.3,this.TakeDamage(this.burnDps*.3,this._burnSrc,null,ut.Fire,!0),!this.alive))return;this.burnT<=0&&(this.burnDps=0)}if(this.poisonT>0){if(this.poisonT-=t,this._poisonTick-=t,this._poisonTick<=0&&(this._poisonTick=.5,this.TakeDamage(this.poisonDps*(1+.1*this.poisonStacks)*.5,this._poisonSrc,null,ut.Poison,!0),!this.alive))return;this.poisonT<=0&&(this.poisonStacks=0,this.poisonDps=0)}this.frozenT>0?(this.frozenT-=t,this.frozenT<=0&&(this.iceStacks=0,this.iceT=0,O.iceShards(this.Center,14),at.play("break",this.isPlayer?.7:.3))):this.iceT>0&&(this.iceT-=t,this.iceT<=0&&(this.iceStacks=0)),this.stunT>0?(this.stunT-=t,this.stunT<=0&&(this.stunImmuneT=1.2)):this.stunImmuneT-=t,this.wetT-=t,this.updateStatusVisuals(t)}updateStatusVisuals(t){let e=[0,0,0,0],n=.5+.5*Math.sin(Wt.time*12);this.frozenT>0?e=[.75,.95,1,.75]:this.stunT>0?e=[1,.95,.35,.35+n*.45]:this.burnT>0?e=[1,.45,.15,.25+n*.25]:this.poisonT>0?e=[.55,.95,.3,.18+.08*this.poisonStacks+n*.1]:this.iceStacks>0?e=[.6,.88,1,.2*this.iceStacks]:this.wetT>0&&(e=[.45,.7,1,.18]),this.model.setTint(e),this.model.frozen=this.frozenT>0,this._fxT-=t;let s=this.ModelVisible;if(this._fxT<=0&&s){this._fxT=.07;let r=this.Center;if(this.burnT>0&&O.flame(r.clone().add(Ri.set(Qs(-.3,.3),Qs(-.1,.4),Qs(-.3,.3)))),this.poisonT>0&&Math.random()<.35+.15*this.poisonStacks&&O.bubble(r.clone().add(Ri.set(Qs(-.3,.3),Qs(0,.5),Qs(-.3,.3))),Ge.color(ut.Poison)),this.wetT>0&&Math.random()<.45){let o=Math.random()*Math.PI*2;O.drip(this.pos.clone().add(Ri.set(Math.sin(o)*.3,.75+Math.random()*.25,Math.cos(o)*.3)))}this.stunT>0&&Math.random()<.5&&O.sparks(r.clone().add(Ie.insideUnitSphere().multiplyScalar(.35)),Ge.color(ut.Electric),1)}this.frozenT>0&&!this._iceBlock&&(this._iceBlock=hf(this.root)),this._iceBlock&&(this._iceBlock.visible=this.frozenT>0&&s,this.frozenT<=0?(en(this._iceBlock),this._iceBlock=null):this._iceBlock.scale.setScalar(1+Math.max(0,this.frozenT-.95)*2)),this.stunT>0&&!this._stars&&(this._stars=uf(this.root)),this._stars&&(this._stars.visible=this.stunT>0&&s,this.stunT<=0?(en(this._stars),this._stars=null):this._stars.rotation.set(0,Wt.time*2*Math.PI,0))}ClearStatus(){this.burnT=0,this.burnDps=0,this.iceStacks=0,this.iceT=0,this.frozenT=0,this.stunT=0,this.stunImmuneT=0,this.wetT=0,this.poisonStacks=0,this.poisonT=0,this.poisonDps=0,this._iceBlock&&(en(this._iceBlock),this._iceBlock=null),this._stars&&(en(this._stars),this._stars=null),this.model.setTint([0,0,0,0]),this.model.frozen=!1}Heal(t){if(!this.alive||t<=0)return;let e=this.hp;this.hp=Math.min(this.maxHp,this.hp+t);let n=this.hp-e;if(n>=1){let s=this.Center;s.y+=.7,O.text(s,"+"+Math.round(n),C(.4,1,.4),.9)}}drown(){this.drowning=!0,this._drownT=0,O.splash(this.pos.clone(),1.2),at.play("splash"),this.die(null,!0)}updateDrown(t){this._drownT+=t,this._setModelOn(this._drownT<1),this.model.root.position.set(0,-this._drownT*.9,0),lu.setFromEuler(new Rn(0,this._drownT*600*Math.PI/180,Math.sin(this._drownT*20)*15*Math.PI/180,"YXZ")),this.model.root.quaternion.copy(lu),Math.random()<.25&&O.burst(this.pos.clone(),C(.8,.95,1,.8),1,2,.1,.4,6)}die(t,e){this.alive=!1,this.ultCharging=!1,this.ultCharge=0,this.deaths++,this.respawnT=rt.RespawnTime+Math.min(3,this.deaths*.4),this._dashT=0,this.spinT=0,this.shieldT=0,this._knock.set(0,0,0),this.ClearStatus(),this._ring.visible=!1,this._shieldFx.visible=!1,this._aim&&(this._aim.visible=!1),e||(this._setModelOn(!1),O.feathers(this.Center,rt.BodyColors[this.look.body],14),O.puff(this.Center,C(1,1,1,.9),8,.5),O.impact(this.Center,this.team===0?C(.5,.75,1):C(1,.5,.45),1.6),at.play("death"),Xt.match.DropEggs(this.pos.clone(),this.bounty>=3?2:1)),t&&(t.kills++,t.bounty=Math.min(3,t.bounty+1),t.ult=Math.min(1,t.ult+.15)),this.bounty=1,Xt.match.OnDuckDied(this,t,e)}Respawn(){this.alive=!0,this.drowning=!1,this.hp=this.maxHp,this.ammo=i.MaxAmmo,this.invulnT=1.5,this.pos.copy(this.spawnPoint),this.facing.copy(this.team===0?au:Tf),this._setModelOn(!0),this.model.root.position.set(0,0,0),this._ring.visible=!0,this._aim&&(this._aim.visible=!0),O.puff(this.pos.clone(),C(1,1,1,.9),10,.5),O.sparkles(this.Center,C(1,1,.8),10,1.2),this.model.quack()}Burst(t,e,n){if(t<=1||e<=0){for(let s=0;s<t;s++)n();return}n(),this._bursts.push({left:t-1,interval:e,t:e,fire:n})}_tickBursts(t){for(let e=this._bursts.length-1;e>=0;e--){let n=this._bursts[e];if(!this.alive){this._bursts.splice(e,1);continue}for(n.t-=t;n.t<=0&&n.left>0;)n.fire(),n.left--,n.t+=n.interval;n.left<=0&&this._bursts.splice(e,1)}}};var cu=new T(0,1,0),N_=Math.PI/180,jn=class i{static InputEnabled=!0;static UiBlock=!1;static SuppressUntilRelease=!1;Think(t,e){let n=Lo();if(!i.InputEnabled)return n.aimPoint.copy(t.pos).add(t.lastAim),n;let s=(re.held(rn.Right)||re.key("ArrowRight")?1:0)-(re.held(rn.Left)||re.key("ArrowLeft")?1:0),r=(re.held(rn.Up)||re.key("ArrowUp")?1:0)-(re.held(rn.Down)||re.key("ArrowDown")?1:0);n.move.set(s,0,r),n.move.lengthSq()>1&&n.move.normalize();let o=Xt.screenToGround?Xt.screenToGround(fe.x,fe.y,.5):null;o?n.aimPoint.set(o.x,0,o.z):n.aimPoint.copy(t.pos).add(t.lastAim),i.SuppressUntilRelease&&!re.mouse(0)&&!re.mouse(2)&&(i.SuppressUntilRelease=!1);let a=i.UiBlock||i.SuppressUntilRelease||!fe.gameDown;return n.attack=(re.mouse(0)||re.mouseDown(0))&&!a,n.skill=re.mouseDown(2)&&!a,n.dodge=re.down(rn.Dodge),n.ult=re.down(rn.Ult),n.ultHeld=re.held(rn.Ult),n}},qn={Patrol:0,Fight:1,Eggs:2,Retreat:3},Wr=class{constructor(t,e){this.r=new vn(t),this.aggro=.4+this.r.double()*.5,this.skill=e,this.path=[],this.pi=0,this.repath=0,this.strafeT=0,this.react=0,this.thinkT=0,this.patrolT=0,this.dodgeT=0,this.strafe=1,this.goal=new T,this.patrol=new T,this.target=null,this.aimErr=new T,this.aimAng=0,this.aimT=0,this.chargeGoal=0,this.track=new T,this.move=new T,this.trackInit=!1,this.mode=qn.Patrol}Rand(){return this.r.double()}Think(t,e){let n=Lo(),s=Xt.match,r=t.pos;if(this.repath-=e,this.strafeT-=e,this.react-=e,this.thinkT-=e,this.patrolT-=e,this.dodgeT-=e,this.thinkT<=0){this.thinkT=.25+this.Rand()*.15;let x=null,m=1e9;for(let D of s.Ducks){if(!D.alive||D.team===t.team||!s.IsVisibleTo(D,t.team))continue;let A=D.pos.distanceTo(r);if(A>12)continue;let R=A-(1-D.hp/D.maxHp)*3-(D.isPlayer?.5:0);R<m&&(m=R,x=D)}x!==this.target&&(this.react=.55+(1-this.skill)*.8),this.target=x;let p=null,y=9;for(let D of s.Eggs){if(!D||!D.Collectable)continue;let A=D.pos.distanceTo(r);A<y&&(y=A,p=D)}let w=t.hp/t.maxHp,v=this.target?this.target.pos.distanceTo(r):99;if(w<.4&&v<8&&this.Rand()>this.aggro*.3?this.mode=qn.Retreat:p&&(v>5||y<2.5)?(this.mode=qn.Eggs,this.goal.copy(p.pos)):this.target?this.mode=qn.Fight:this.mode=qn.Patrol,this.mode===qn.Retreat){let D=Zt.I.NearestHay(r,6);this.goal.copy(!D.equals(r)&&this.target&&D.distanceTo(this.target.pos)>v?D:t.spawnPoint)}if(this.mode===qn.Patrol&&(this.patrolT<=0||r.distanceTo(this.patrol)<1.2)){this.patrolT=4+this.Rand()*3;let D=t.team===0?Zt.C-3:3,A=t.team===0?Zt.N-3:Zt.C+4;this.patrol.copy(Zt.I.RandomWalkable(this.r,D,A))}this.mode===qn.Patrol&&this.goal.copy(this.patrol),this.mode===qn.Fight&&this.goal.copy(this.target.pos),this.aimErr.set(this.Rand()-.5,0,this.Rand()-.5).multiplyScalar(3.4-1.8*this.skill)}let o=new T,a=t.equip.attack,l=a.range,c=!1,h=99,u=this.target;if(u&&u.alive?(h=u.pos.distanceTo(r),c=Zt.I.LineOfSight(r,u.pos)):this.mode===qn.Fight&&(this.mode=qn.Patrol),this.mode===qn.Fight&&u){let x=a.kind===vt.Melee?1.2:l*(.55+(1-this.aggro)*.25);if(!c&&a.kind!==vt.Lob||h>x+1.2)o=this.followPath(t,u.pos);else{let m=u.pos.clone().sub(r);if(m.y=0,m.normalize(),this.strafeT<=0){this.strafeT=.9+this.Rand()*1.3;let y=this.Rand();this.strafe=y<.35?0:y<.675?-1:1}o=new T().crossVectors(cu,m).multiplyScalar(this.strafe).multiplyScalar(.5),h<x-1.2?o.addScaledVector(m,-.8):h>x&&o.addScaledVector(m,.6)}}else this.mode!==qn.Fight&&(o=this.followPath(t,this.goal));if(o.lengthSq()>.01){let x=o.clone().normalize(),m=Zt.I.TileAt(r.clone().addScaledVector(x,.75));if(m===Ct.Water||Zt.IsSolid(m)){this.strafe=this.strafe===0?1:-this.strafe,this.strafeT=1;let p=new T().crossVectors(cu,x).multiplyScalar(this.strafe),y=Zt.I.TileAt(r.clone().addScaledVector(p,.75));o=y===Ct.Water||Zt.IsSolid(y)?this.followPath(t,this.goal,!0):p}}for(let x of s.Ducks){if(x===t||!x.alive||x.team!==t.team)continue;let m=r.clone().sub(x.pos);m.y=0;let p=m.length();p<1.2&&p>.01&&o.addScaledVector(m,(1.2-p)*1.5/p)}o.length()>1&&o.normalize();let d=o.clone().sub(this.move),f=d.length(),g=e*5;if(f<=g?this.move.copy(o):this.move.addScaledVector(d,g/f),n.move.copy(this.move),n.move.length()>.9&&n.move.setLength(.9),n.faceAim=this.mode===qn.Fight&&!!u&&h<l+2,u&&u.alive){let x=u.pos;if((!this.trackInit||this.track.distanceToSquared(x)>25)&&(this.track.copy(x),this.trackInit=!0),this.track.lerp(x,1-Math.exp(-e*(2.2+1.2*this.skill))),this.aimT-=e,this.aimT<=0){this.aimT=.25+this.Rand()*.2;let D=30-10*this.skill;this.aimAng=(this.Rand()*2-1)*D,this.Rand()<.25&&(this.aimAng=Math.sign(this.aimAng+.001)*D*(.8+this.Rand()*.4))}let m=this.track.clone().sub(r);m.y=0;let p=r.clone().add(m.applyAxisAngle(cu,this.aimAng*N_));a.kind===vt.Lob&&p.addScaledVector(this.aimErr,1.1),n.aimPoint.copy(p);let y=(c||a.kind===vt.Lob)&&h<=l*.95+(a.kind===vt.Melee?.3:0);this.react<=0&&y&&(t.ammo>=2.5||this.Rand()<.04+this.aggro*.06||t.ammo>=1&&h<l*.45)&&(n.attack=!0);let w=t.equip.skill,v=t.hp/t.maxHp;if(t.skillCd<=0&&this.react<=0)switch(w.kind){case vt.Shield:n.skill=v<.7&&h<6;break;case vt.HealZone:n.skill=v<.6,n.skill&&n.aimPoint.copy(r);break;case vt.Dash:this.mode===qn.Retreat?(n.skill=h<4,n.aimPoint.copy(r).multiplyScalar(2).sub(x)):n.skill=c&&h<w.range+.5&&h>1.2&&this.Rand()<.5;break;case vt.Mine:n.skill=h<3.5;break;case vt.Shockwave:n.skill=h<w.radius;break;case vt.RollBarrel:n.skill=c&&h<w.range*.85&&this.Rand()<.6;break;default:n.skill=c&&h<w.range*.9}if(t.ult>=1&&this.react<=0){let D=t.equip.ult;switch(D.kind){case vt.Spin:n.ult=h<2.6;break;case vt.TeamBuff:n.ult=D.duration>0?h<7:h<D.radius||v<.4;break;case vt.Nova:n.ult=h<5;break;case vt.Beam:t.ultCharging||(n.ult=c&&h<D.range*.8,this.chargeGoal=.3+this.Rand()*.7);break;default:n.ult=h<D.range*.85&&(c||D.kind===vt.Barrage||D.kind===vt.Lob)}}}return t.ultCharging&&(n.ultHeld=!!u&&u.alive&&t.ultCharge<this.chargeGoal),(!u||!u.alive)&&n.aimPoint.copy(r).addScaledVector(n.move.lengthSq()>.01?n.move:t.facing,3),this.dodgeT<=0&&Wt.time-t.lastHitTime<.15&&t.dodgeCd<=0&&(this.dodgeT=1,this.Rand()<.25*this.skill+.05&&(n.dodge=!0)),n}followPath(t,e,n=!1){let s=t.pos;for((n||this.repath<=0||this.path.length===0||this.pi>=this.path.length||this.path[this.path.length-1].distanceTo(e)>1.5)&&(this.repath=.5+this.Rand()*.3,this.path=Zt.I.FindPath(s,e),this.pi=0);this.pi<this.path.length;){let o=this.path[this.pi];if(Math.hypot(o.x-s.x,o.z-s.z)<.5){this.pi++;continue}if(this.pi+1<this.path.length){let a=this.path[this.pi+1];if((a.x-o.x)*(s.x-o.x)+(a.z-o.z)*(s.z-o.z)>0){this.pi++;continue}}break}if(this.pi>=this.path.length){let o=e.clone().sub(s);return o.y=0,o.length()>.3?o.normalize():new T}let r=this.path[this.pi].clone().sub(s);return r.y=0,r.normalize()}};var Fn={None:0,Win:1,Lose:2,Draw:3},Cf=(i,t,e)=>i<t?t:i>e?e:i,hu=class{constructor(t,e,n){this.root=Kt(t,[e.x,e.y,e.z],"Egg"),this.pos=this.root.position,this.vel=n.clone(),this.age=0,this.life=22,this.bounceY=0,this.grounded=!1,this.dead=!1,this.vis=V("Sphere",this.root,[0,0,0],[.34,.42,.34],lt(C(1,.97,.88),.03)),V("Sphere",this.vis,[.3,.15,.35],.18,lt(C(.85,.75,.6),0)),V("Sphere",this.vis,[-.35,-.1,.25],.14,lt(C(.85,.75,.6),0)),this.glow=ee(Ft.disc,t,[e.x,.05,e.z],1.1,Ke(C(1,.9,.4,.55))),this.glow.renderOrder=6,sn(this.glow)}get Collectable(){return this.age>.45&&!this.dead}update(t){this.age+=t;let e=this.pos;if(this.grounded){if(e.y=this.bounceY+Math.abs(Math.sin(this.age*3))*.12,this.vis.rotation.set(0,this.age*90*Math.PI/180,Math.sin(this.age*3)*10*Math.PI/180,"YXZ"),Zt.I.TileAt(e)===Ct.Water){O.burst(e.clone(),C(.7,.9,1),6,3,.12),this.dead=!0;return}}else{this.vel.y-=22*t,e.addScaledVector(this.vel,t);let n=Zt.I.Resolve(new T(e.x,0,e.z),.2);e.x=n.x,e.z=n.z,e.y<=.25&&(e.y=.25,Math.abs(this.vel.y)>3?(this.vel.y=-this.vel.y*.45,this.vel.x*=.6,this.vel.z*=.6):(this.grounded=!0,this.bounceY=.25)),this.vis.rotation.x+=360*t*Math.PI/180,this.vis.rotation.z+=200*t*Math.PI/180}this.glow.position.set(e.x,.05,e.z),this.glow.scale.setScalar(1+Math.sin(this.age*5)*.1),this.life-=t,this.life<4&&(this.vis.visible=this.life%.3>.12),this.life<=0&&(O.puff(e.clone(),C(1,1,1,.7),4,.3),this.dead=!0)}dispose(){en(this.root),en(this.glow)}},rl=class{constructor(t,e,n=!1){Xt.match=this,this.root=Kt(t,null,"Match"),this.State=bn.Countdown,this.Result=Fn.None,this.Ducks=[],this.Eggs=[],this.Score=[0,0],this.TimeLeft=rt.MatchTime,this.StateT=0,this.Player=null,this.BigText="",this.BigTextT=0,this.RewardEggs=0,this.Feed=[],this.camPos=new T,this.camVel=new T,this._lastBeep=0;let s=1+Math.floor(Math.random()*999999);this.rng=new vn(s),this.Arena=new Zt(this.root),this.Arena.Generate(s);let r=rt.AiNames.slice();for(let o=0;o<3;o++){let a=o===1,l=a?e:Uh(this.rng),c=a?Pe.cur.nickname:this.pop(r),h=a?n?new Wr(this.rng.next(0,1e9),.8):new jn:new Wr(this.rng.next(0,1e9),.4+this.rng.double()*.2);this.spawn(0,a,c,l,h,this.Arena.SpawnBlue[o])}for(let o=0;o<3;o++)this.spawn(1,!1,this.pop(r),Uh(this.rng),new Wr(this.rng.next(0,1e9),.35+this.rng.double()*.25),this.Arena.SpawnRed[o]);this.camPos.copy(this.camTarget()),at.play("quack")}pop(t){let e=this.rng.next(0,t.length);return t.splice(e,1)[0]}spawn(t,e,n,s,r,o){let a=new ss(this.root,t,e,n,s,r,o,20+this.Ducks.length);a.facing.set(0,0,t===0?1:-1),a.lastAim.copy(a.facing),this.Ducks.push(a),e&&(this.Player=a)}update(t){this.StateT+=t,this.BigTextT-=t;for(let e=this.Feed.length-1;e>=0;e--)this.Feed[e].t-=t,this.Feed[e].t<=0&&this.Feed.splice(e,1);switch(this.State){case bn.Countdown:{let e=this.StateT<1?"READY":this.StateT<2?"DUCK":"FIGHT!";e!==this.BigText&&(this.BigText=e,this.BigTextT=e==="FIGHT!"?.9:1,at.play(e==="FIGHT!"?"go":"beep"),e==="DUCK"&&at.play("quack",.8));for(let n of this.Ducks)n.Tick(t,!1);this.StateT>=3&&(this.State=bn.Playing,this.StateT=0);break}case bn.Playing:this.TimeLeft-=t,this.TimeLeft<=10&&this.TimeLeft>0&&Math.ceil(this.TimeLeft)!==Math.ceil(this._lastBeep)&&at.play("beep",.6,1.3),this._lastBeep=this.TimeLeft;for(let e of this.Ducks)e.Tick(t,!0);this.separate(),this.pickups(),(this.Score[0]>=rt.TargetEggs||this.Score[1]>=rt.TargetEggs||this.TimeLeft<=0)&&this.endMatch();break;case bn.Ended:for(let e of this.Ducks)e.Tick(t,!1);break}is.update(t);for(let e=this.Eggs.length-1;e>=0;e--){let n=this.Eggs[e];n.update(t),n.dead&&(n.dispose(),this.Eggs.splice(e,1))}this.Arena.update(t),this.updateVisibility()}separate(){let t=this.Ducks,e=ss.Radius*2;for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){let r=t[n],o=t[s];if(!r.alive||!o.alive)continue;let a=r.pos.x-o.pos.x,l=r.pos.z-o.pos.z,c=Math.hypot(a,l);if(c<e&&c>.001){let h=(e-c)*.5/c;r.pos.x+=a*h,r.pos.z+=l*h,this.Arena.Resolve(r.pos,ss.Radius),o.pos.x-=a*h,o.pos.z-=l*h,this.Arena.Resolve(o.pos,ss.Radius)}}}pickups(){for(let t=this.Eggs.length-1;t>=0;t--){let e=this.Eggs[t];if(e.Collectable){for(let n of this.Ducks)if(n.alive&&Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z)<.75){this.Score[n.team]++,n.eggsCollected++,O.burst(e.pos.clone(),C(1,.9,.4),10,4,.14,.5,-2),O.sparkles(e.pos.clone().add(new T(0,.3,0)),C(1,.92,.5),8,.5);let s=n.Center;s.y+=1,O.text(s,"+1 \uC624\uB9AC\uC54C",n.team===0?C(.5,.8,1):C(1,.5,.5),1.1),at.play("pickup",n.team===0?.9:.5,n.team===0?1:.8),e.dispose(),this.Eggs.splice(t,1);break}}}}IsVisibleTo(t,e){if(t.team===e||!t.inHay||t.revealT>0||!t.alive)return!0;for(let n of this.Ducks)if(!(n.team!==e||!n.alive)&&n.pos.distanceToSquared(t.pos)<2.2*2.2)return!0;return!1}updateVisibility(){for(let t of this.Ducks)t.team===0?t.SetVisibility(!0,t.inHay&&t.alive?.5:0):t.SetVisibility(this.IsVisibleTo(t,0),0)}DropEggs(t,e){for(let n=0;n<e;n++){let s=n/e*Math.PI*2+(Math.random()*.8-.4),r=e===1?.6:1.5+Math.random()*1.3,o=new T(Math.cos(s)*r,6+Math.random()*2,Math.sin(s)*r);this.Eggs.push(new hu(this.root,t.clone().add(new T(0,.6,0)),o))}}OnDuckDied(t,e,n){let s,r=t.team===0?C(1,.45,.45):C(.45,.75,1);n?s=t.displayName+" \uB2D8\uC774 \uBB3C\uC5D0 \uBE60\uC84C\uC5B4\uC694!":e?s=e.displayName+"  \u25B6  "+t.displayName:s=t.displayName+" \uC4F0\uB7EC\uC9D0",this.Feed.unshift({text:s,color:r,t:4}),this.Feed.length>5&&this.Feed.pop(),e&&e.isPlayer&&(this.BigText="\uCC98\uCE58\uD588\uC2B5\uB2C8\uB2E4!",this.BigTextT=.9,at.play("quack"))}endMatch(){this.State=bn.Ended,this.StateT=0,this.Score[0]>this.Score[1]?this.Result=Fn.Win:this.Score[1]>this.Score[0]?this.Result=Fn.Lose:this.Result=Fn.Draw,this.BigText="",this.BigTextT=0,at.play(this.Result===Fn.Lose?"lose":"win"),console.log("DuckVsDuck match ended: elapsed="+(rt.MatchTime-Math.max(0,this.TimeLeft)).toFixed(1)+"s score="+this.Score[0]+":"+this.Score[1]);let t=rt.GoldenEggPool;this.RewardEggs=this.Result===Fn.Win?Math.round(t*.7):this.Result===Fn.Lose?Math.round(t*.3):t/2|0;let e=Pe.cur;e.goldenEggs+=this.RewardEggs,this.Result===Fn.Win?e.wins++:this.Result===Fn.Lose?e.losses++:e.draws++,Pe.save()}camTarget(){let t=this.Player?this.Player.pos.clone():new T,e=Zt.C*Zt.T-4.5;return t.x=Cf(t.x,-e+1,e-1),t.z=Cf(t.z,-e-1.5,e-1),t.y=0,t}camera(t){let e=this.camTarget();this.Player&&this.Player.alive&&e.addScaledVector(this.Player.lastAim,.8);let n=.16,s=2/n,r=s*t,o=1/(1+r+.48*r*r+.235*r*r*r);for(let u of["x","y","z"]){let d=this.camPos[u]-e[u],f=(this.camVel[u]+s*d)*t;this.camVel[u]=(this.camVel[u]-s*f)*o,this.camPos[u]=e[u]+(d+f)*o}let a=new T(0,13.5,-8.2),l=this.camPos.clone().add(a).add(O.shakeOffset),h=this.camPos.clone().add(new T(0,0,.6)).clone().sub(this.camPos.clone().add(a));return{pos:l,fwd:h,fov:42}}dispose(){is.clear();for(let t of this.Ducks)t.dispose();for(let t of this.Eggs)t.dispose();this.Arena.dispose(),en(this.root),Xt.match===this&&(Xt.match=null),O.clear()}};var{Ink:Dn,Yellow:ne,Blue:ol,Red:Uo,Green:Pi,Purple:uu,PanelCol:Bn,PanelLight:qr,CardCol:ko,SelCol:du,SoftText:ti,White:kt}=Qn,_n=i=>i<0?0:i>1?1:i,al=(i,t,e)=>(e=_n(e),e=e*e*(3-2*e),i+(t-i)*e),ll=(i,t,e)=>Math.abs(t-i)<=e?t:i+Math.sign(t-i)*e,ae=(i,t)=>({x:i,y:t}),rs=i=>ae(i.x+i.w/2,i.y+i.h/2),Se=i=>i.x+i.w,Qt=i=>i.y+i.h,cl=i=>(Math.round(i*10)/10).toFixed(1),Rf=3,hl=class{constructor(){Xt.flow=this,this.screen="lobby",this.fade=1,this.fadeTarget=0,this.afterFade=null,this.loadoutT=0,this.screenT=0,this.match=null,this.stage=new Ro(Xt.world),this.stage.rebuildDuck(),this.camPos=new T(500.3,1.45,-4.6),this.camLook=new T(500.3,.75,0),this.invTab=0,this.custTab=0,this.shownReward=0,this.nickEdit=!1,this.confirmReset=!1,this.keysOpen=!1,this.keysAnim=0,this.gachaShake=0,this.revealAge=-1,this.reveal=[],this.toast="",this.toastT=0,this.settingsOpen=!1,this.paused=!1,this.confirmExit=!1,this.settingsTab=0,this.rebind=-1,this.dragSlider=-1,this.settingsT=0,this.pauseT=0,this.press={onDuck:!1,dragging:!1,moved:0,x:0,y:0},zr.lobby(!0),this.nickInput=this.makeNickInput()}get anyMenuOpen(){return this.settingsOpen||this.paused||this.confirmExit}go(t){this.fadeTarget=1,this.afterFade=()=>{this.setNow(t),this.fadeTarget=0}}setNow(t){this.screen=t,this.screenT=0,this.onEnter(t)}onEnter(t){t==="loadout"&&(this.loadoutT=rt.LoadoutTime),t==="match"&&(this.stage.root.visible=!1,this.match=new rl(Xt.world,Va(),!!this.autoPlay),Xt.scene.background.setRGB(.86,.58,.38)),t==="lobby"&&(this.match&&(this.match.dispose(),this.match=null),this.stage.root.visible=!0,this.stage.rebuildDuck(),Xt.scene.background.setRGB(Js[0],Js[1],Js[2])),this.paused=!1,this.confirmExit=!1,this.settingsOpen=!1,this.rebind=-1,Wt.scale=1,jn.InputEnabled=t==="match",jn.UiBlock=!1,zr.lobby(t!=="match"&&t!=="results"),this.keysOpen=!1}rebuildStageDuck(){this.stage.rebuildDuck()}update(t){if(this.screenT+=t,this.fade=ll(this.fade,this.fadeTarget,t*3.5),this.afterFade&&this.fade>=1){let e=this.afterFade;this.afterFade=null,e()}this.screen==="loadout"?(this.loadoutT-=t,this.loadoutT<=0&&!this.afterFade&&this.go("match")):this.screen==="match"&&(this.match&&this.match.State===bn.Ended&&this.match.StateT>Rf&&this.setNow("results"),!this.anyMenuOpen&&re.down(rn.Controls)&&this.toggleKeys()),this.handleEscape()}simulate(t,e){if(this.match&&(this.screen==="match"||this.screen==="results")){this.match.update(t);let n=this.match.camera(e>0&&t>0?t:0);Ti.setCamera(n.pos,n.fwd,n.fov),Ti.setShadowFocus(this.match.camPos,16)}this.stage.root.visible&&this.updateStage(e)}mouseOverStageDuck(){let t=this.stage.pos,e=Ti.worldToScreen(new T(t.x,.6,t.z)),n=Ti.worldToScreen(new T(t.x,1.25,t.z)),s=Math.abs(n.y-e.y)*1.05;return e.z>0&&Math.hypot(fe.x-e.x,fe.y-e.y)<s}updateStage(t){let e=this.nickEdit||this.confirmReset||this.revealAge>=0||this.anyMenuOpen,n=this.press;if(re.mouseDown(0)&&!e&&fe.gameDown&&(n.x=fe.x,n.y=fe.y,n.onDuck=this.mouseOverStageDuck(),n.dragging=n.onDuck||fe.x>innerWidth*.3&&fe.x<innerWidth*.7,n.moved=0),re.mouse(0)||(n.dragging=!1),n.dragging&&(n.moved+=Math.abs(fe.dx)+Math.abs(fe.dy)),re.mouseUp(0)&&n.onDuck&&!e&&(n.onDuck=!1,Math.hypot(fe.x-n.x,fe.y-n.y)<innerHeight*.012)){let u=this.stage.duck;u.quack(),u.punch(),at.play(Math.random()<.5?"quack":"quackHi",.9,.92+Math.random()*.2),O.notes(this.stage.pos.clone().add(new T(0,1.4,0)),[1,.85,.3,1],3)}let s=n.dragging&&n.moved>4;this.stage.update(t,Wt.unscaled,s?fe.dx*1.25:null);let r=Ro.framing(this.screen),o=this.stage.pos,a=new T(o.x+r.cam[0],o.y+r.cam[1],o.z+r.cam[2]),l=new T(o.x+r.look[0],o.y+r.look[1],o.z+r.look[2]),c=this.screenT<.05?1:Math.min(1,t*5),h=this.screenT<.05?1:Math.min(1,t*6);this.camPos.lerp(a,c),this.camLook.lerp(l,h),Ti.setCamera(this.camPos,this.camLook.clone().sub(this.camPos),38),Ti.setShadowFocus(o,8)}openSettings(){this.settingsOpen=!0,this.settingsTab=0,this.rebind=-1,this.dragSlider=-1,this.settingsT=0,at.play("open",.7)}closeSettings(){this.settingsOpen=!1,this.rebind=-1,this.dragSlider=-1,re.capture(null),gi.save(),at.play("close",.7)}setPaused(t){this.paused!==t&&(this.paused=t,this.confirmExit=!1,this.pauseT=0,Wt.scale=t?0:1,jn.InputEnabled=!t&&this.screen==="match",t||(jn.SuppressUntilRelease=!0),t&&(this.keysOpen=!1),at.play(t?"open":"close",.7))}handleEscape(){if(!(!re.keyDown("Escape")||this.rebind>=0||this.nickEdit)){if(this.confirmReset){this.confirmReset=!1;return}this.confirmExit?(this.confirmExit=!1,at.play("close",.7)):this.settingsOpen?this.closeSettings():this.paused?this.setPaused(!1):this.screen==="match"&&this.match&&this.match.State!==bn.Ended&&!this.afterFade&&this.setPaused(!0)}}toggleKeys(){this.keysOpen=!this.keysOpen,at.play(this.keysOpen?"open":"close",.7)}showToast(t){this.toast=t,this.toastT=1.8}draw(){switch(_.begin(),_.Blocked=this.anyMenuOpen,this.screen){case"lobby":this.drawLobby();break;case"loadout":this.drawLoadout();break;case"match":this.drawHud();break;case"results":this.drawResults();break;case"inventory":this.drawInventory();break;case"customize":this.drawCustomize();break;case"shop":this.drawShop();break}_.Blocked=!1,this.paused&&this.screen==="match"&&this.drawPause(),this.settingsOpen&&this.drawSettings(),this.fade>.001&&_.rect(I(0,0,_.W,_.H),[.12,.06,.2,this.fade]),this.syncNickInput()}drawLobby(){let t=Pe.cur,e=_.W,n=_.H;_.Blocked=this.nickEdit||this.anyMenuOpen;let s=Math.sin(Wt.unscaled*2)*6,r=Math.max(.62,Math.min(1,(e-1160)/760)),o=Math.min(175,(1-r)*460);_.text(I(0,40+s+o,e,120*r),"DUCK vs DUCK",104*r,ne,"MC",6),_.text(I(0,40+100*r+s+o,e,50),"3 vs 3 \uC624\uB9AC\uC54C \uC7C1\uD0C8 \uC544\uB808\uB098",34*Math.max(.8,r),kt,"MC",3);let a=I(30,30,520,120);_.panel(a,Bn);let l=ae(a.x+66,a.y+60),c=cn.duck(t.bodyColor,t.beak,t.eyes,1);c?_.tex(I(l.x-50,l.y-50,100,100),c):(_.circle(l,48,Dn),_.circle(l,43,[1,.86,.62,1]));let h=Math.min(_.textWidth(t.nickname,34),290);_.text(I(a.x+128,a.y+12,300,50),t.nickname,34,kt,"ML");let u=I(a.x+138+h,a.y+16,42,42);_.box(u,_.hover(u)?ne:[1,1,1,.14],12),_.icon(rs(u),32,De.get("pencil")),_.text(I(a.x+128,a.y+64,380,40),`\uC2B9 ${t.wins}  \xB7  \uD328 ${t.losses}  \xB7  \uBB34 ${t.draws}`,26,ti,"ML",2),(_.hit(u)||_.hit(I(a.x+120,a.y+10,h+20,52)))&&(this.nickEdit=!0,this.nickBuf=t.nickname,this.nickFresh=!0,at.play("open",.7)),this.drawGoldenEggs(I(e-330,30,300,90),t.goldenEggs),_.button(I(40,300,320,110),"\uC778\uBCA4\uD1A0\uB9AC",Pi,44)&&this.go("inventory"),_.button(I(40,440,320,110),"\uAFB8\uBBF8\uAE30",Pi,44)&&this.go("customize"),_.button(I(40,580,320,110),"\uC0C1\uC810",Pi,44)&&this.go("shop"),_.button(I(40,724,153,84),"\uC124\uC815",[.55,.5,.75,1],32)&&this.openSettings(),_.button(I(207,724,153,84),"\uAC8C\uC784 \uC885\uB8CC",[.86,.36,.4,1],28)&&(at.play("close",.7),this.showToast("\uC6F9 \uBC84\uC804\uC740 \uBE0C\uB77C\uC6B0\uC800 \uD0ED\uC744 \uB2EB\uC73C\uBA74 \uC885\uB8CC\uB3FC\uC694")),_.hit(I(207,822,153,84))&&this.cheatUnlockAll(),_.hit(I(40,822,153,84))&&this.cheatResetDefault();let d=I(e-580,290,540,260);_.panel(d,Bn),_.text(I(d.x+28,d.y+16,d.w-50,56),"\uC624\uB9AC\uC54C \uC7C1\uD0C8\uC804",44,ne,"ML",3),_.eggIcon(ae(Se(d)-56,d.y+46),50,[1,.95,.85,1]),_.textPlain(I(d.x+30,d.y+82,d.w-60,170),`\uC0C1\uB300 \uC624\uB9AC\uB97C \uC4F0\uB7EC\uB728\uB9AC\uBA74 \uC624\uB9AC\uC54C\uC774 \uB5A8\uC5B4\uC838\uC694.
\uC54C\uC744 \uBA3C\uC800 ${rt.TargetEggs}\uAC1C \uBAA8\uC73C\uAC70\uB098, 2\uBD84 \uB4A4 \uB354 \uB9CE\uC774 \uAC00\uC9C4
\uD300\uC774 \uC2B9\uB9AC! \uBB3C\uC5D0 \uBE60\uC9C0\uBA74 \uC989\uC0AC (\uC54C\uC740 \uC548 \uB5A8\uC5B4\uC9D0)`,24,[.92,.92,1,1],"UL",!0);let f=1+_.pulse(3)*.03,g=I(e-480,n-220,440,170),x=rs(g);if(g=I(x.x-g.w*f/2,x.y-g.h*f/2,g.w*f,g.h*f),_.button(g,"PLAY",ne,84,!0,"3 vs 3")&&this.go("loadout"),this.currentGear(I(e/2-330,n-178,600,104)),_.text(I(0,n-62,e,40),"\uC624\uB9AC\uB97C \uD074\uB9AD\uD558\uBA74 \uAF65! \uB4DC\uB798\uADF8\uD558\uBA74 \uB3CC\uC544\uAC00\uC694",23,[1,1,1,.75],"MC",2),_.Blocked=!1,this.toastT>0){this.toastT-=Wt.udt;let m=_n(this.toastT*3),p=I(e/2-330,205,660,64);_.box(p,[.08,.05,.15,.8*m],20),_.text(p,this.toast,28,je(ne,m),"MC",2)}this.nickEdit&&this.drawNicknamePopup()}cheatUnlockAll(){let t=Pe.cur;for(let e=0;e<rt.Equipment.length;e++)t.ownedEquip.includes(e)||t.ownedEquip.push(e);for(let e=0;e<rt.Plush.length;e++)t.ownedPlush.includes(e)||t.ownedPlush.push(e);Pe.save(),at.play("gachaNew",.7),this.showToast("\uBAA8\uB4E0 \uC7A5\uBE44\uC640 \uC058\uB760\uB355\uC744 \uD574\uAE08\uD588\uC5B4\uC694")}cheatResetDefault(){let t=Pe.cur,e=Pe.fresh();t.ownedEquip=e.ownedEquip.slice(),t.ownedPlush=e.ownedPlush.slice(),t.equip=e.equip,t.plush=e.plush,t.goldenEggs=e.goldenEggs,Pe.save(),this.rebuildStageDuck(),at.play("close",.8),this.showToast("\uAE30\uBCF8 \uC0C1\uD0DC\uB85C \uB418\uB3CC\uB838\uC5B4\uC694")}currentGear(t){let e=Pe.cur,n=rt.Equipment[e.equip];_.panel(t,[.12,.09,.24,.86],20,!0,4),_.text(I(t.x,t.y-22,t.w,30),"\uD604\uC7AC \uC7A5\uBE44",21,[1,.92,.6,1],"MC",2);let s=t.w/2,r=I(t.x+14,t.y+10,84,84);_.box(r,[1,1,1,.1],16),_.tex(r,cn.equip(e.equip)),_.badge(ae(Se(r)-6,Qt(r)-8),15,Ge.color(n.attack.element),De.element(n.attack.element)),_.text(I(Se(r)+10,t.y+14,s-120,36),n.name,25,kt,"ML",2),_.textPlain(I(Se(r)+10,t.y+52,s-120,40),n.attack.name+" \xB7 "+n.ult.name,18,ti,"UL",!0),_.rect(I(t.x+s,t.y+16,2,t.h-32),[1,1,1,.15]);let o=I(t.x+s+14,t.y+10,84,84);if(_.box(o,[1,1,1,.1],16),e.plush>=0){let a=rt.Plush[e.plush];_.tex(o,cn.petit(e.plush)),_.badge(ae(Se(o)-6,Qt(o)-8),15,[.35,.3,.55,1],De.buff(a.buff)),_.text(I(Se(o)+10,t.y+14,s-120,36),a.name,25,kt,"ML",2),_.textPlain(I(Se(o)+10,t.y+52,s-120,40),a.desc,18,ti,"UL",!0)}else _.icon(rs(o),44,De.get("lock"),.6),_.text(I(Se(o)+10,t.y+14,s-120,36),"\uC058\uB760\uB355 \uC5C6\uC74C",25,[1,1,1,.75],"ML",2),_.textPlain(I(Se(o)+10,t.y+52,s-120,40),"\uC0C1\uC810\uC5D0\uC11C \uBF51\uC544\uBCF4\uC138\uC694!",18,ti,"UL",!0)}makeNickInput(){let t=document.createElement("input");return t.type="text",t.maxLength=8,t.id="nick",t.autocomplete="off",t.spellcheck=!1,t.style.cssText="position:absolute;display:none;border:none;outline:none;background:transparent;text-align:center;color:#140f1f;font-family:Jua,sans-serif;z-index:5;padding:0;caret-color:#140f1f;",document.getElementById("app").appendChild(t),t.addEventListener("keydown",e=>{e.key==="Enter"&&!e.isComposing&&(this.nickEnter=!0,e.preventDefault()),e.key==="Escape"&&(this.nickEsc=!0,e.preventDefault()),e.stopPropagation()}),t.addEventListener("input",()=>{this.nickBuf=t.value.slice(0,8)}),t}syncNickInput(){let t=this.nickInput;if(!this.nickEdit){t.style.display!=="none"&&(t.style.display="none",t.blur());return}let e=this.nickRect,n=_.Scale;t.style.display="block",t.style.left=e.x*n+"px",t.style.top=e.y*n+"px",t.style.width=e.w*n+"px",t.style.height=e.h*n+"px",t.style.fontSize=40*n+"px",this.nickFresh&&(t.value=this.nickBuf,this.nickFresh=!1,setTimeout(()=>{t.focus(),t.select()},0))}drawNicknamePopup(){let t=Pe.cur,e=_.W,n=_.H;_.dim(.55);let s=I(e/2-330,n/2-190,660,360);_.panel(s,Bn,28),_.text(I(s.x,s.y+18,s.w,60),"\uB2C9\uB124\uC784 \uBCC0\uACBD",44,ne,"MC",4),_.textPlain(I(s.x,s.y+78,s.w,36),"\uCD5C\uB300 8\uAE00\uC790",22,ti,"MC");let r=I(s.x+60,s.y+126,s.w-120,84);_.box(r,Dn,18),_.box(I(r.x+4,r.y+4,r.w-8,r.h-8),[.98,.97,1,1],15),this.nickRect=I(r.x+10,r.y+6,r.w-20,r.h-12);let o=(this.nickBuf||"").trim(),a=this.nickEsc,l=this.nickEnter;this.nickEsc=this.nickEnter=!1,_.button(I(s.x+60,Qt(s)-125,250,96),"\uCDE8\uC18C",[.55,.5,.7,1],38)||a?(this.nickEdit=!1,at.play("close",.7)):(_.button(I(Se(s)-310,Qt(s)-125,250,96),"\uD655\uC778",Pi,38,o.length>0)||l&&o.length>0)&&(t.nickname=o,Pe.save(),this.nickEdit=!1,this.stage.duck&&(this.stage.duck.quack(),this.stage.duck.punch()),at.play("quack",.7))}drawGoldenEggs(t,e){_.panel(t,Bn),_.eggIcon(ae(t.x+52,t.y+t.h/2),56,[1,.82,.2,1]),_.text(I(t.x+90,t.y,t.w-110,t.h),String(e),44,ne,"MR",3)}drawLoadout(){let t=Pe.cur,e=_.W,n=_.H;_.text(I(0,18,e,80),"\uB355 \uC138\uD305",64,kt,"MC",5),_.text(I(0,98,e,40),"\uC7A5\uBE44\uC640 \uC058\uB760\uB355\uC744 \uACE8\uB77C \uC7A5\uCC29\uD558\uC138\uC694",28,[1,.95,.8,1],"MC",2);let s=ae(e/2,232),r=Math.max(0,this.loadoutT);_.circle(s,54,Dn),_.circle(s,49,r<5?Zs(Uo,[1,.6,.5,1],_.pulse(8)):Bn),_.radial(s,66,r/rt.LoadoutTime,r<5?[1,.55,.45,1]:ne,10),_.text(I(s.x-60,s.y-40,120,80),String(Math.ceil(r)),52,kt);let o=[];for(let y=0;y<rt.Equipment.length;y++)t.ownedEquip.includes(y)&&o.push(y);let a=this.gridPanel(I(30,150,430,0),"\uC7A5\uBE44",o.length,"");o.forEach((y,w)=>{let v=rt.Equipment[y];this.miniCard(this.gridCell(a,w),cn.equip(y),v.name,t.equip===y,De.element(v.attack.element),Ge.color(v.attack.element))&&t.equip!==y&&(t.equip=y,Pe.save(),this.rebuildStageDuck())});let l=[];for(let y=0;y<rt.Plush.length;y++)t.ownedPlush.includes(y)&&l.push(y);let c=this.gridPanel(I(e-460,150,430,0),"\uC058\uB760\uB355",l.length,`\uC0C1\uC810\uC5D0\uC11C \uC058\uB760\uB355\uC744
\uBF51\uC544\uBCF4\uC138\uC694!`);l.forEach((y,w)=>{let v=rt.Plush[y];this.miniCard(this.gridCell(c,w),cn.petit(y),v.name.replace(" \uC058\uB760\uB355",""),t.plush===y,De.buff(v.buff),[.35,.3,.55,1])&&(t.plush=t.plush===y?-1:y,Pe.save(),this.rebuildStageDuck())}),l.length>0&&_.textPlain(I(c.x,Qt(c)+6,c.w,30),"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uD574\uC81C",19,[1,1,1,.7],"MC");let h=rt.Equipment[t.equip],u=36+Math.max(this.abilityRowWidth("LMB",h.attack),this.abilityRowWidth("RMB",h.skill),this.abilityRowWidth("E",h.ult)),d=300,f=16,g=e/2-(u+f+d)/2,x=I(g,n-344,u,186),m=I(Se(x)+f,x.y,d,186);_.panel(m,[.1,.08,.2,.84],20,!0,4),_.text(I(m.x,m.y+8,m.w,30),"\uC058\uB760\uB355 \uD6A8\uACFC",22,[1,.92,.6,1],"MC",2);let p=I(m.x+16,m.y+48,92,92);if(_.box(p,[1,1,1,.1],16),t.plush>=0){let y=rt.Plush[t.plush];_.tex(p,cn.petit(t.plush)),_.text(I(Se(p)+12,m.y+50,m.w-130,36),y.name.replace(" \uC058\uB760\uB355",""),25,kt,"ML",2),_.icon(ae(Se(p)+28,m.y+112),32,De.buff(y.buff)),_.textPlain(I(Se(p)+48,m.y+90,m.w-166,46),y.desc,20,ne,"ML",!0)}else _.icon(rs(p),46,De.get("lock"),.6),_.text(I(Se(p)+12,m.y+50,m.w-130,36),"\uC7A5\uCC29 \uC548 \uD568",24,[1,1,1,.75],"ML",2),_.textPlain(I(Se(p)+12,m.y+90,m.w-130,46),`\uC624\uB978\uCABD \uBAA9\uB85D\uC5D0\uC11C
\uACE8\uB77C \uC7A5\uCC29\uD558\uC138\uC694`,19,ti,"ML",!0);_.panel(x,[.1,.08,.2,.84],20,!0,4),this.abilityRow(I(x.x+18,x.y+12,x.w-36,52),"LMB","attack",h.attack,23,17),this.abilityRow(I(x.x+18,x.y+67,x.w-36,52),"RMB","skill",h.skill,23,17),this.abilityRow(I(x.x+18,x.y+122,x.w-36,52),"E","ult",h.ult,23,17),_.button(I(e/2-190,n-120,380,100),"\uC900\uBE44 \uC644\uB8CC!",Pi,46)&&!this.afterFade&&this.go("match")}gridPanel(t,e,n,s){let r=Math.max(1,(n+1)/2|0);return t.h=66+r*128+16,_.panel(t,Bn,22,!0,4),_.text(I(t.x,t.y+8,t.w,46),e,34,ne),n===0&&s&&_.textPlain(I(t.x+20,t.y+60,t.w-40,120),s,24,ti,"MC",!0),t}gridCell(t,e){let n=(t.w-36-12)/2;return I(t.x+18+e%2*(n+12),t.y+62+(e/2|0)*128,n,118)}miniCard(t,e,n,s,r,o){let a=_.hover(t);_.panel(t,s?du:a?qr:ko,18,!0,4);let l=I(t.x+8,t.y+10,98,98);_.box(l,s?[1,1,1,.35]:[1,1,1,.08],16),_.tex(l,e),r&&_.badge(ae(Se(l)-8,Qt(l)-8),15,o,r);let c=t.w-l.w-20,h=21;if(_.textWidth(n,h)>c){let d=n,f=1e9;for(let g=n.indexOf(" ");g>0;g=n.indexOf(" ",g+1)){let x=Math.max(_.textWidth(n.slice(0,g),h),_.textWidth(n.slice(g+1),h));x<f&&(f=x,d=n.slice(0,g)+`
`+n.slice(g+1))}for(n=d;h>16;){let g=0;for(let x of n.split(`
`))g=Math.max(g,_.textWidth(x,h));if(g<=c)break;h--}}_.textPlain(I(Se(l)+6,t.y+8,c,t.h-16),n,h,s?Dn:kt,"ML",!1),s&&_.text(I(Se(t)-74,t.y-14,74,30),"\uC7A5\uCC29",20,kt,"MC",3);let u=_.hit(t);return u&&at.play("click"),u}abilityRowWidth(t,e){return Math.max(64,_.keyCapWidth(t,20))+10+52+Math.max(_.textWidth(e.name,23)+8,24+_.textWidth(Ge.name(e.element)+"  \xB7  "+za(e),17))+10}abilityRow(t,e,n,s,r,o,a=!0){let l=t.x,c=t.y+t.h/2;if(a){let u=Math.max(64,_.keyCapWidth(e,20));_.keyCap(I(l,c-19,u,38),e,20),l+=u+10}_.icon(ae(l+22,c),44,De.get(n)),l+=52,_.text(I(l,t.y,t.w-(l-t.x),t.h*.58),s.name,r,kt,"ML",2);let h=Ge.color(s.element);_.icon(ae(l+10,t.y+t.h*.78),o+6,De.element(s.element)),_.textPlain(I(l+24,t.y+t.h*.56,t.w-(l-t.x)-24,t.h*.44),Ge.name(s.element)+"  \xB7  "+za(s),o,Zs(h,kt,.45))}toUI(t){let e=Ti.worldToScreen(t);return{x:e.x/_.Scale,y:e.y/_.Scale,front:e.z>0}}drawHud(){let t=this.match;if(!t)return;let e=_.W,n=_.H,s=t.State===bn.Ended;if(jn.UiBlock=!1,!s)for(let c of t.Ducks){if(!c.alive||!c.ModelVisible)continue;let h=this.toUI(new T(c.pos.x,1.55,c.pos.z));if(!h.front)continue;let u=c.isPlayer?[.5,1,.5,1]:c.team===0?[.55,.8,1,1]:[1,.55,.55,1];_.text(I(h.x-100,h.y-58,200,30),c.displayName,22,u,"MC",2);let d=c.isPlayer?Pi:c.team===0?[.3,.7,1,1]:Uo;if(_.bar(I(h.x-62,h.y-30,124,24),c.hp/c.maxHp,d,null,8),_.text(I(h.x-62,h.y-32,124,26),String(Math.ceil(c.hp)),18,kt,"MC",2,!1),c.isPlayer)for(let f=0;f<ss.MaxAmmo;f++){let g=_n(c.ammo-f);_.bar(I(h.x-62+f*42,h.y-3,38,14),g,g>=1?[1,.6,.15,1]:[.75,.45,.2,1],null,5)}if(c.ultCharging){let f=c.ultCharge>=1,g=I(h.x-62,c.isPlayer?h.y+16:h.y-2,124,13);_.bar(g,c.ultCharge,f?Zs(ne,kt,_.pulse(22)):[1,.62,.18,1],null,5),c.isPlayer&&_.text(I(h.x-100,Qt(g),200,28),f?"\uCD5C\uB300 \uCDA9\uC804!":"\uCDA9\uC804 "+Math.round(c.ultCharge*100)+"%",19,f?ne:[1,.9,.7,1],"MC",2)}c.bounty>=3&&(_.eggIcon(ae(h.x+82,h.y-18),28,[1,.95,.85,1]),_.text(I(h.x+92,h.y-34,50,30),"x2",20,ne,"ML",2)),this.statusIcons(c,ae(h.x,h.y-82))}if(!s)for(let c of qs){let h=this.toUI(c.pos);if(!h.front)continue;let u=c.life/c.maxLife,d=1+Math.max(0,(u-.75)*4)*.6;_.text(I(h.x-100,h.y-25,200,50),c.text,Math.round(32*c.scale*d),je(c.color,_n(u*2.5)),"MC",3)}let r=e/2;_.panel(I(r-120,18,240,92),Bn,22);let o=Math.ceil(Math.max(0,t.TimeLeft)),a=t.TimeLeft<10&&t.State===bn.Playing?Zs(kt,Uo,_.pulse(10)):kt;_.text(I(r-120,22,240,70),`${o/60|0}:${String(o%60).padStart(2,"0")}`,54,a),_.text(I(r-120,76,240,30),`\uBAA9\uD45C \uC624\uB9AC\uC54C ${rt.TargetEggs}\uAC1C`,20,[1,.9,.6,1],"MC",2),this.scorePanel(I(r-400,22,260,84),t.Score[0],ol,!0),this.scorePanel(I(r+140,22,260,84),t.Score[1],Uo,!1),t.Feed.forEach((c,h)=>{let u=_n(c.t*2),d=I(e-470,110+h*52,440,44);_.box(d,[.08,.05,.15,.65*u],14),_.text(I(d.x+15,d.y,d.w-30,d.h),c.text,24,je(c.color,u),"MR",2)});let l=t.Player;if(l&&this.drawAbilityPad(l),l&&!l.alive&&t.State===bn.Playing&&(_.dim(.35),_.text(I(0,n/2-120,e,80),l.drowning?"\uAF2C\uB974\uB975...":"\uC4F0\uB7EC\uC84C\uC5B4\uC694!",56,kt),_.text(I(0,n/2-40,e,80),"\uBD80\uD65C\uAE4C\uC9C0 "+cl(Math.max(0,l.respawnT))+"\uCD08",44,ne)),t.BigTextT>0&&t.BigText){let c=t.BigTextT,h=t.State===bn.Countdown?1+_n((c-.75)*4)*.8:1+_n((c-.6)*4)*.5,u=t.BigText==="FIGHT!"?ne:t.BigText==="DUCK"?[.5,.85,1,1]:kt,d=Math.round((t.State===bn.Playing?80:150)*h);_.text(I(0,n/2-200,e,260),t.BigText,d,je(u,_n(c*4)),"MC",7)}s&&this.drawEndBanner(t),this.screen==="match"&&(this.drawPauseButton(),this.drawControlsButton())}drawEndBanner(t){let e=_.W,n=_.H,s=t.StateT,r=Rf,o=_n(s/.25),a=_n((s-(r-.45))/.45),l=o*(1-a),c=t.Result===Fn.Win,h=t.Result===Fn.Lose,u=c?[1,.76,.22,1]:h?[1,.36,.28,1]:[.62,.82,1,1];_.rect(I(0,0,e,n),h?[.08,0,0,.5*l]:[.03,.02,.01,.35*l]);let d=n*.42,f=236*(.4+.6*o);_.rect(I(0,d-f/2,e,f),[.04,.025,.015,.6*l]),_.rect(I(0,d-f/2,e,3),je(u,l)),_.rect(I(0,d+f/2-3,e,3),je(u,l)),_.glow(ae(e/2,d-40),430,je(u,.2*l));let g=1-(1-o)*(1-o),x=(1.7+(1-1.7)*g)*(1+a*.1),m=c?"VICTORY":h?"DEFEAT":"DRAW",p=c?"\uC2B9\uB9AC! \uC624\uB9AC\uC54C\uC744 \uB354 \uB9CE\uC774 \uBAA8\uC558\uC5B4\uC694":h?"\uD328\uBC30... \uB2E4\uC74C\uC5D4 \uAF2D \uC774\uAE38 \uC218 \uC788\uC5B4\uC694":"\uBB34\uC2B9\uBD80 \xB7 \uB9C9\uC0C1\uB9C9\uD558\uC600\uC5B4\uC694";_.text(I(0,d-160,e,240),m,Math.round(116*x),je(u,l),"MC",6),_.text(I(0,d+52,e,50),p,30,je([1,.94,.8,1],l*_n((s-.15)/.25)),"MC",2.5),s<.12&&_.rect(I(0,0,e,n),[1,1,1,.35*(1-s/.12)])}keyRows(){let t=ue.label(ue.get(rn.Up))+ue.label(ue.get(rn.Left))+ue.label(ue.get(rn.Down))+ue.label(ue.get(rn.Right));return t.length>6&&(t="\uC774\uB3D9\uD0A4"),[[t,"\uC774\uB3D9"],["LMB","\uACF5\uACA9 (\uAFB9 \uB204\uB974\uBA74 \uC5F0\uC0AC)"],["RMB","\uC2A4\uD0AC"],[ue.label(ue.get(rn.Dodge)),"\uD68C\uD53C"],[ue.label(ue.get(rn.Ult)),"\uAD81\uADF9\uAE30"],[ue.label(ue.get(rn.Controls)),"\uC870\uC791\uD0A4 \uC5F4\uAE30 / \uB2EB\uAE30"],["Esc","\uC77C\uC2DC\uC815\uC9C0"]]}drawControlsButton(){let t=_.W;this.keysAnim=ll(this.keysAnim,this.keysOpen?1:0,Wt.udt*6);let e=1-Math.pow(1-this.keysAnim,3),n=I(t-226,22,200,64);_.panel(n,_.over(n)?qr:Bn,18,!0,4),_.text(I(n.x+18,n.y,110,n.h),"\uC870\uC791\uD0A4",26,kt,"ML",2);let s=ue.label(ue.get(rn.Controls)),r=Math.max(46,_.keyCapWidth(s,22));_.keyCap(I(Se(n)-18-r,n.y+12,r,40),s,22,this.keysOpen);let o=I(t-446,Qt(n)+10,420,0);if(e>.01){let a=this.keyRows(),l=a.length,c=22+l*50;o.h=c*e,_.panel(o,[.1,.08,.2,.94],18,!0,4);let h=_.ctx;h.save(),h.beginPath(),h.rect(o.x,o.y,o.w,o.h),h.clip(),a.forEach((u,d)=>{let f=o.y+14+d*50,g=_n(e*l-d*.6),x=Math.max(56,_.keyCapWidth(u[0],20));_.keyCap(I(o.x+20,f+3,x,38),u[0],20),_.text(I(o.x+20+Math.max(x,100)+14,f,280,44),u[1],23,je(kt,g),"ML",2)}),h.restore()}jn.UiBlock=jn.UiBlock||_.over(n)||e>.01&&_.over(o),!this.anyMenuOpen&&_.hit(n)&&this.toggleKeys()}statusIcons(t,e){let n=[];if(t.frozenT>0?n.push(["ice","!"]):t.iceStacks>0&&n.push(["ice",String(t.iceStacks)]),t.stunT>0&&n.push(["stun",null]),t.burnT>0&&n.push(["fire",null]),t.poisonStacks>0&&n.push(["poison",String(t.poisonStacks)]),t.wetT>0&&n.push(["water",null]),t.shieldT>0&&n.push(["shield",null]),t.ampT>0&&n.push(["amp",null]),!n.length)return;let s=32,r=4,o=e.x-(n.length*(s+r)-r)/2;n.forEach((a,l)=>{let c=ae(o+l*(s+r)+s/2,e.y);_.icon(c,s,De.get(a[0])),a[1]!=null&&_.text(I(c.x+4,c.y-2,24,22),a[1],17,kt,"ML",2,!1)})}scorePanel(t,e,n,s){_.panel(t,n,22),_.eggIcon(ae(s?Se(t)-50:t.x+50,t.y+t.h/2),54,[1,.96,.86,1]),_.text(I(s?t.x+20:t.x+90,t.y,t.w-110,t.h),String(e),56,kt,s?"MR":"ML",4),_.text(I(s?t.x+18:Se(t)-118,Qt(t)-4,100,30),s?"\uC6B0\uB9AC\uD300":"\uC0C1\uB300\uD300",20,kt,"MC",2)}drawAbilityPad(t){let e=_.W,n=_.H,s=ae(e-140,n-162),r=t.ult>=1,o=r?1+_.pulse(6)*.06:1;_.circle(s,74*o,Dn),_.circle(s,67*o,r?Zs(ne,kt,_.pulse(6)*.3):[.3,.25,.45,1]),_.radial(s,86,t.ult,r?kt:ne,10),_.icon(ae(s.x,s.y+(r?0:-8)),r?96*o:74,De.get("ult"),r?1:.55),r||_.text(I(s.x-60,s.y+18,120,36),Math.floor(t.ult*100)+"%",26,kt,"MC",2);let a=ue.label(ue.get(rn.Ult)),l=Math.max(48,_.keyCapWidth(a,22));_.keyCap(I(s.x-l/2,s.y+96,l,40),a,22,r&&re.held(rn.Ult));let c=ae(e-338,n-132),h=Math.max(0,t.skillCd),u=Math.max(.1,t.equip.skill.cooldown*Math.max(.3,t.skillCdMul));_.circle(c,54,Dn),_.circle(c,48,h<=0?ol:[.25,.3,.45,1]),_.radial(c,64,1-h/u,[.6,.85,1,1],8),_.icon(c,64,De.get("skill"),h>0?.35:1),h>0&&_.text(I(c.x-60,c.y-30,120,60),cl(h),34,kt,"MC",3),_.keyCap(I(c.x-34,c.y+72,68,38),"RMB",19,re.mouse(2));let d=ae(e-318,n-302),f=Math.max(0,t.dodgeCd),g=Math.max(.1,rt.DodgeCooldown*Math.max(.3,t.dodgeCdMul));_.circle(d,40,Dn),_.circle(d,35,f<=0?[.3,.75,.5,1]:[.25,.35,.35,1]),_.radial(d,48,1-f/g,[.6,1,.75,1],6),_.icon(d,50,De.get("dodge"),f>0?.35:1),f>0&&_.text(I(d.x-50,d.y-24,100,48),cl(f),26,kt,"MC",3);let x=ue.label(ue.get(rn.Dodge)),m=Math.max(46,_.keyCapWidth(x,17));_.keyCap(I(d.x-m/2,d.y+54,m,34),x,17,re.held(rn.Dodge));let p=e-480;t.shieldT>0&&(this.buffChip(ae(p,n-70),De.get("shield"),t.shieldT),p-=110),t.ampT>0&&this.buffChip(ae(p,n-70),De.get("amp"),t.ampT)}buffChip(t,e,n){_.box(I(t.x-50,t.y-24,100,48),[.08,.05,.15,.7],16),_.icon(ae(t.x-26,t.y),38,e),_.text(I(t.x-6,t.y-22,56,44),cl(n),22,kt,"ML",2)}drawResults(){let t=this.match;if(!t)return;let e=_.W,n=_.H,s=this.screenT;_.dim(_n(s*2)*.65);let r=al(0,1,s*2.5),o=I(e/2-560,n/2-400+(1-r)*200,1120,800);_.panel(o,Bn,30);let a=t.Result===Fn.Win?"\uC2B9\uB9AC!":t.Result===Fn.Lose?"\uD328\uBC30":"\uBB34\uC2B9\uBD80",l=t.Result===Fn.Win?ne:t.Result===Fn.Lose?[1,.5,.5,1]:kt,c=1+Math.max(0,.4-s)*1.5;_.text(I(o.x,o.y-70,o.w,160),a,Math.round(110*c),l,"MC",7),_.text(I(o.x,o.y+95,o.w/2-60,70),String(t.Score[0]),64,[.55,.8,1,1],"MR",4),_.text(I(o.x,o.y+95,o.w,70),":",56,kt),_.text(I(o.x+o.w/2+60,o.y+95,o.w/2-60,70),String(t.Score[1]),64,[1,.55,.55,1],"ML",4);let h=null,u=-1;for(let f of t.Ducks){let g=f.kills*2+f.eggsCollected-f.deaths*.5;g>u&&(u=g,h=f)}let d=o.y+190;_.text(I(o.x+60,d,400,40),"\uC624\uB9AC",24,ti,"ML",2),_.text(I(o.x+460,d,300,40),"\uC7A5\uBE44",24,ti,"ML",2),_.text(I(o.x+760,d,100,40),"\uCC98\uCE58",24,ti),_.text(I(o.x+860,d,100,40),"\uC4F0\uB7EC\uC9D0",24,ti),_.text(I(o.x+950,d,120,40),"\uC624\uB9AC\uC54C",24,ti),d+=46,t.Ducks.forEach((f,g)=>{let x=_n((s-.3-g*.08)*5);if(x<=0)return;let m=I(o.x+40+(1-x)*60,d+g*58,o.w-80,52),p=m.y+m.h/2;_.box(m,je(f.team===0?[.2,.45,.9]:[.8,.25,.3],.55*x),14),_.tex(I(m.x+5,p-24,48,48),cn.duck(f.look.body,f.look.beak,f.look.eyes,1)),_.text(I(m.x+64,m.y,360,m.h),f.displayName+(f===h?"   MVP":""),28,f===h?ne:kt,"ML",2),_.tex(I(m.x+412,m.y+3,46,46),cn.equip(f.equip.id)),_.text(I(m.x+462,m.y,260,m.h),f.equip.name,22,kt,"ML",2),_.text(I(m.x+720,m.y,100,m.h),String(f.kills),28,kt),_.text(I(m.x+820,m.y,100,m.h),String(f.deaths),28,kt),_.text(I(m.x+920,m.y,100,m.h),String(f.eggsCollected),28,kt)}),s>.9?(this.shownReward=ll(this.shownReward,t.RewardEggs,Wt.udt*90),_.eggIcon(ae(o.x+420,Qt(o)-150),64,[1,.82,.2,1]),_.text(I(o.x+460,Qt(o)-185,400,70),"+"+Math.round(this.shownReward)+" \uD669\uAE08 \uC624\uB9AC\uC54C",44,ne,"ML",4),Math.round(this.shownReward)<t.RewardEggs&&Math.random()<.3&&at.play("coin",.3)):this.shownReward=0,s>1.2&&_.button(I(e/2-200,Qt(o)-100,400,110),"\uACC4\uC18D\uD558\uAE30",Pi,48)&&this.go("lobby")}drawInventory(){let t=Pe.cur,e=_.W,n=_.H,s=I(30,30,1080,n-60);_.panel(s,Bn,28),_.text(I(s.x,s.y+15,s.w,70),"\uC778\uBCA4\uD1A0\uB9AC",56,kt,"MC",4),_.button(I(s.x+60,s.y+96,300,76),`\uC7A5\uBE44 ${t.ownedEquip.length}/8`,this.invTab===0?ne:[.4,.35,.6,1],32)&&(this.invTab=0),_.button(I(s.x+380,s.y+96,300,76),`\uC058\uB760\uB355 ${t.ownedPlush.length}/8`,this.invTab===1?ne:[.4,.35,.6,1],32)&&(this.invTab=1);for(let o=0;o<8;o++){let a=I(s.x+40+o%4*255,s.y+196+(o/4|0)*356,240,340);if(this.invTab===0){let l=t.ownedEquip.includes(o);this.equipCard(a,o,l,t.equip===o)&&l&&t.equip!==o&&(t.equip=o,Pe.save(),this.rebuildStageDuck())}else{let l=t.ownedPlush.includes(o);this.petitCard(a,o,l,t.plush===o)&&l&&(t.plush=t.plush===o?-1:o,Pe.save(),this.rebuildStageDuck())}}let r;if(this.invTab===0){let o=rt.Equipment[t.equip];r=o.name+" \u2014 "+o.flavor}else r=t.ownedPlush.length===0?"\uC058\uB760\uB355\uC740 \uC0C1\uC810\uC758 5\uD68C \uBF51\uAE30\uB85C \uBAA8\uC744 \uC218 \uC788\uC5B4\uC694.":"\uC7A5\uCC29\uD55C \uC058\uB760\uB355\uC744 \uB2E4\uC2DC \uB204\uB974\uBA74 \uD574\uC81C\uB3FC\uC694.";_.textPlain(I(s.x+50,Qt(s)-110,s.w-100,80),r,25,[1,.92,.75,1],"ML",!0),_.button(I(e-300,n-140,260,100),"\uB4A4\uB85C",[.55,.5,.7,1],40)&&this.go("lobby")}cardFrame(t,e,n,s,r,o,a,l=132){let c=_.hover(t),h=t;c&&s&&(t=I(t.x,t.y-5,t.w,t.h)),_.panel(t,r?du:c&&s?qr:ko,22,!0,5);let u=I(t.x+t.w/2-l/2,t.y+14,l,l);_.box(u,r?[1,1,1,.38]:[1,1,1,.08],22),s?_.tex(u,e):(_.tex(u,e,[.1,.08,.2,.55]),_.icon(rs(u),74,De.get("lock"))),o&&_.badge(ae(Se(u)-10,Qt(u)-10),20,a,o),_.text(I(t.x+8,Qt(u)+4,t.w-16,38),n,25,r?Dn:kt,"MC",r?0:2),r&&_.text(I(Se(t)-100,t.y-16,100,40),"\uC7A5\uCC29\uC911",24,kt,"MC",3);let d=_.hit(h);return d&&at.play(s?"click":"close",.6),{body:I(t.x+12,Qt(u)+46,t.w-24,Qt(t)-Qt(u)-52),clicked:d}}equipCard(t,e,n,s){let r=rt.Equipment[e],o=this.cardFrame(t,cn.equip(e),r.name,n,s,De.element(r.attack.element),Ge.color(r.attack.element)),a=n?1:.55,l=o.body;return this.cardAbility(I(l.x,l.y,l.w,44),"attack",r.attack,s,a),this.cardAbility(I(l.x,l.y+48,l.w,44),"skill",r.skill,s,a),this.cardAbility(I(l.x,l.y+96,l.w,44),"ult",r.ult,s,a),o.clicked}cardAbility(t,e,n,s,r){_.box(t,s?[1,1,1,.3]:[0,0,0,.18],12),_.icon(ae(t.x+21,t.y+t.h/2),34,De.get(e),r),_.icon(ae(Se(t)-15,t.y+14),22,De.element(n.element),r);let o=s?Dn:kt;_.textPlain(I(t.x+42,t.y+2,t.w-68,22),n.name,17,je(o,r)),_.textPlain(I(t.x+42,t.y+22,t.w-46,20),za(n),14,je(s?[.3,.2,.1]:[1,.9,.65],r))}petitCard(t,e,n,s){let r=rt.Plush[e],o=this.cardFrame(t,cn.petit(e),r.name,n,s,null,kt),[a,l]=fu(r.desc),c=n?1:.55,h=I(o.body.x,o.body.y+18,o.body.w,100);return _.box(h,s?[1,1,1,.3]:[0,0,0,.18],16),_.icon(ae(h.x+40,h.y+h.h/2),60,De.buff(r.buff),c),_.textPlain(I(h.x+78,h.y+12,h.w-84,36),a,21,je(s?Dn:kt,c)),_.text(I(h.x+78,h.y+46,h.w-84,44),l,32,je(s?Dn:ne,c),"ML",s?0:2),o.clicked}drawCustomize(){let t=Pe.cur,e=_.W,n=_.H;_.Blocked=this.confirmReset||this.anyMenuOpen;let s=I(30,30,900,n-60);_.panel(s,Bn,28),_.text(I(s.x,s.y+15,s.w,70),"\uAFB8\uBBF8\uAE30",56,kt,"MC",4);let r=["\uB208","\uBD80\uB9AC","\uBAB8\uD1B5"];for(let o=0;o<3;o++)_.button(I(s.x+60+o*265,s.y+100,250,80),r[o],this.custTab===o?ne:[.4,.35,.6,1],36)&&(this.custTab=o);for(let o=0;o<10;o++){let a=I(s.x+50+o%5*162,s.y+230+(o/5|0)*230,150,210),l=this.custTab===0?t.eyes:this.custTab===1?t.beak:t.bodyColor,c=l===o,h=_.hover(a);_.panel(a,c?du:h?qr:ko,20,!0,4);let u=I(a.x+a.w/2-64,a.y+12,128,128);_.box(u,c?[1,1,1,.4]:[1,1,1,.1],20);let d=this.custTab===0?cn.duck(t.bodyColor,0,o,1):this.custTab===1?cn.duck(t.bodyColor,o,0,1):cn.duck(o,t.beak,t.eyes,0);d?_.tex(u,d):(_.circle(rs(u),44,Dn),_.circle(rs(u),39,this.custTab===2?rt.BodyColors[o]:rt.BodyColors[t.bodyColor]));let f=this.custTab===0?rt.EyeNames[o]:this.custTab===1?rt.BeakNames[o]:rt.BodyNames[o];_.text(I(a.x,a.y+145,a.w,50),f,26,c?Dn:kt,"MC",c?0:2),_.hit(a)&&!c&&(this.custTab===0?t.eyes=o:this.custTab===1?t.beak=o:t.bodyColor=o,Pe.save(),this.rebuildStageDuck(),at.play("quack",.6))}_.textPlain(I(s.x+60,Qt(s)-130,s.w-120,80),"\uD56D\uBAA9\uB9C8\uB2E4 10\uC885! \uC120\uD0DD\uD558\uBA74 \uC624\uB978\uCABD \uC624\uB9AC\uC5D0 \uBC14\uB85C \uC801\uC6A9\uB3FC\uC694.",26,[1,.92,.75,1],"ML",!0),_.button(I(e-590,n-140,270,100),"\uAE30\uB85D \uCD08\uAE30\uD654",ne,34)&&(this.confirmReset=!0,at.play("open",.7)),_.button(I(e-300,n-140,260,100),"\uC644\uB8CC",Pi,40)&&this.go("lobby"),_.Blocked=!1,this.confirmReset&&this.drawResetConfirm()}drawResetConfirm(){let t=_.W,e=_.H;_.dim(.55);let n=I(t/2-360,e/2-200,720,380);_.panel(n,Bn,28),_.text(I(n.x,n.y+20,n.w,64),"\uAE30\uB85D \uCD08\uAE30\uD654",46,ne,"MC",4),_.textPlain(I(n.x+50,n.y+100,n.w-100,120),`\uC2B9\uD328 \uAE30\uB85D, \uD669\uAE08\uC54C, \uBF51\uC740 \uC7A5\uBE44\xB7\uC058\uB760\uB355, \uAFB8\uBBF8\uAE30\uC640 \uB2C9\uB124\uC784\uC774
\uBAA8\uB450 \uCC98\uC74C \uC0C1\uD0DC\uB85C \uB3CC\uC544\uAC00\uC694. \uC815\uB9D0 \uCD08\uAE30\uD654\uD560\uAE4C\uC694?`,26,kt,"MC",!0),_.button(I(n.x+70,Qt(n)-130,260,100),"\uCDE8\uC18C",[.55,.5,.7,1],38)?(this.confirmReset=!1,at.play("close",.7)):_.button(I(Se(n)-330,Qt(n)-130,260,100),"\uCD08\uAE30\uD654",Uo,38)&&(this.confirmReset=!1,Pe.resetAll(),this.rebuildStageDuck())}drawShop(){let t=Pe.cur,e=_.W,n=_.H,s=this.revealAge>=0;_.Blocked=s||this.anyMenuOpen;let r=I(30,30,900,n-60);_.panel(r,Bn,28),_.text(I(r.x,r.y+15,r.w,70),"\uC0C1\uC810",56,kt,"MC",4),this.drawGoldenEggs(I(r.x+r.w-330,r.y+20,300,80),t.goldenEggs),this.gachaShake=ll(this.gachaShake,0,Wt.udt*2);let o=ae(r.x+r.w/2,r.y+340),a=Math.sin(Wt.unscaled*40)*12*this.gachaShake,l=Math.sin(Wt.unscaled*2)*8;_.glow(ae(o.x,o.y+l),230+_.pulse(2)*20,[1,.9,.5,.35]),_.eggIcon(ae(o.x+a,o.y+l),290,[1,.82,.25,1]),_.text(I(r.x,r.y+530,r.w,50),"\uD669\uAE08 \uC624\uB9AC\uC54C \uBF51\uAE30",38,kt,"MC",3);let c=Math.round(rt.EquipChance*100);_.text(I(r.x,r.y+576,r.w,34),`\uC7A5\uBE44 ${c}%  \xB7  \uC058\uB760\uB355 ${100-c}%`,26,ne,"MC",2);let h=I(r.x+60,r.y+630,370,140),u=I(r.x+470,r.y+630,370,140);_.button(h,"\uBF51\uAE30 1\uD68C",uu,46,t.goldenEggs>=rt.GachaCost,rt.GachaCost+" \uD669\uAE08\uC54C")&&this.pull(1),_.button(u,"\uBF51\uAE30 5\uD68C",ol,46,t.goldenEggs>=rt.Gacha5Cost,rt.Gacha5Cost+" \uD669\uAE08\uC54C (1\uD68C \uBB34\uB8CC)")&&this.pull(5),_.text(I(r.x,Qt(h)+16,r.w,34),`\uC7A5\uBE44 ${t.ownedEquip.length} / 8   \xB7   \uC058\uB760\uB355 ${t.ownedPlush.length} / 8`,24,ti,"MC",2),_.textPlain(I(r.x+60,r.y+840,r.w-120,90),`\uC774\uBBF8 \uAC00\uC9C4 \uC7A5\uBE44\uAC00 \uB098\uC624\uBA74 \uD669\uAE08\uC54C ${rt.EquipDupRefund}\uAC1C, \uC058\uB760\uB355\uC740 ${rt.PetitDupRefund}\uAC1C\uB97C \uB3CC\uB824\uBC1B\uC544\uC694.
\uC544\uB808\uB098\uC5D0\uC11C \uC774\uAE30\uBA74 70\uAC1C, \uC9C0\uBA74 30\uAC1C\uB97C \uBC1B\uC544\uC694.`,23,[.9,.9,1,1],"UC",!0),_.button(I(e-300,n-140,260,100),"\uB4A4\uB85C",[.55,.5,.7,1],40)&&this.go("lobby"),_.Blocked=!1,s&&this.drawReveal()}drawReveal(){let t=_.W,e=_.H;this.revealAge+=Wt.udt;let n=this.revealAge,s=this.reveal,r=s.length;_.dim(.65*_n(n*3));let o;if(r===1){let a=_n(n*3),l=s[0];!l.played&&a>.6&&(l.played=!0,at.play(l.dup?"gachaDup":"gachaNew",.8));let c=al(.2,1,a)*(1+Math.max(0,.15-Math.abs(a-.85))),h=ae(t/2,e/2),u=l.equip?rt.Equipment[l.id].tint:rt.Plush[l.id].color;_.glow(h,400*c+_.pulse(5)*20,je(u,.6));let d=I(h.x-280*c,h.y-370*c,560*c,740*c);_.panel(d,ko,30,!0,6),c>.9&&this.bigReveal(d,0),o=.5}else{_.text(I(0,e/2-300,t,80),"\uBF51\uAE30 5\uD68C!",60,ne,"MC",5);let a=250,l=24,c=t/2-(r*a+(r-1)*l)/2;for(let h=0;h<r;h++){let u=s[h],d=_n((n-.15-h*.28)*4);if(d<=0)continue;u.played||(u.played=!0,at.play(u.dup?"gachaDup":"gachaNew",.6));let f=al(.3,1,d)*(1+Math.max(0,.12-Math.abs(d-.85))),g=ae(c+h*(a+l)+a/2,e/2+40),x=u.equip?rt.Equipment[u.id].tint:rt.Plush[u.id].color;u.dup||_.glow(g,185*f+_.pulse(5+h)*10,je(x,.55));let m=I(g.x-a/2*f,g.y-190*f,a*f,380*f);_.panel(m,u.dup?ko:[.32,.26,.55,1],24,!0,5),f>=.9&&this.smallReveal(m,h)}o=.15+r*.28+.3}n>o&&(_.text(I(0,e-110,t,50),"\uD074\uB9AD\uD574\uC11C \uB2EB\uAE30",28,[1,1,1,.6+_.pulse(4)*.4],"MC",2),_.pressed&&(this.revealAge=-1,_.pressed=!1,_.clicked=!1))}kindTag(t,e){_.box(t,e?uu:ol,12),_.text(t,e?"\uC7A5\uBE44":"\uC058\uB760\uB355",20,kt,"MC",2)}bigReveal(t,e){let n=this.reveal[e],s=n.id,r=I(t.x+t.w/2-140,t.y+30,280,280);if(_.box(r,[1,1,1,.1],30),this.kindTag(I(t.x+24,t.y+20,100,36),n.equip),n.equip){let a=rt.Equipment[s];_.tex(r,cn.equip(s)),_.badge(ae(Se(r)-14,Qt(r)-14),28,Ge.color(a.attack.element),De.element(a.attack.element)),_.text(I(t.x,Qt(r)+6,t.w,60),a.name,44,ne,"MC",4),this.abilityRow(I(t.x+40,Qt(r)+76,t.w-80,56),"","attack",a.attack,24,18,!1),this.abilityRow(I(t.x+40,Qt(r)+136,t.w-80,56),"","skill",a.skill,24,18,!1),this.abilityRow(I(t.x+40,Qt(r)+196,t.w-80,56),"","ult",a.ult,24,18,!1)}else{let a=rt.Plush[s];_.tex(r,cn.petit(s)),_.text(I(t.x,Qt(r)+6,t.w,60),a.name,44,ne,"MC",4);let[l,c]=fu(a.desc),h=I(t.x+60,Qt(r)+90,t.w-120,130);_.box(h,[0,0,0,.2],20),_.icon(ae(h.x+70,h.y+h.h/2),90,De.buff(a.buff)),_.text(I(h.x+130,h.y+18,h.w-140,40),l,28,kt,"ML",2),_.text(I(h.x+130,h.y+60,h.w-140,56),c,44,ne,"ML",3)}let o=n.equip?rt.EquipDupRefund:rt.PetitDupRefund;_.text(I(t.x,Qt(t)-80,t.w,60),n.dup?`\uC911\uBCF5! +${o} \uD669\uAE08\uC54C`:"NEW!",40,n.dup?[.8,.8,1,1]:Pi,"MC",3)}smallReveal(t,e){let n=this.reveal[e],s=n.id,r=I(t.x+t.w/2-85,t.y+16,170,170);_.box(r,[1,1,1,.1],24),this.kindTag(I(t.x+10,t.y+10,80,30),n.equip);let o,a,l,c;if(n.equip){let u=rt.Equipment[s];_.tex(r,cn.equip(s)),_.badge(ae(Se(r)-8,Qt(r)-8),20,Ge.color(u.attack.element),De.element(u.attack.element)),o=u.name,a=De.get("attack"),l=u.attack.name,c=Ge.name(u.attack.element)}else{let u=rt.Plush[s];_.tex(r,cn.petit(s)),o=u.name,a=De.buff(u.buff),[l,c]=fu(u.desc)}_.textPlain(I(t.x+8,Qt(r)+4,t.w-16,44),o,24,kt,"MC"),_.icon(ae(t.x+46,Qt(r)+86),52,a),_.textPlain(I(t.x+80,Qt(r)+56,t.w-86,30),l,18,kt),_.text(I(t.x+80,Qt(r)+84,t.w-86,36),c,26,ne,"ML",2);let h=n.equip?rt.EquipDupRefund:rt.PetitDupRefund;_.text(I(t.x,Qt(t)-52,t.w,44),n.dup?"\uC911\uBCF5 +"+h:"NEW!",30,n.dup?[.8,.8,1,1]:Pi,"MC",3)}pull(t){let e=Pe.cur,n=t>=5?rt.Gacha5Cost:rt.GachaCost*t;if(e.goldenEggs<n)return;e.goldenEggs-=n,this.reveal=[];let s=!1;for(let r=0;r<t;r++){let o=Math.random()<rt.EquipChance,a,l;o?(a=Math.floor(Math.random()*rt.Equipment.length),l=e.ownedEquip.includes(a),l?e.goldenEggs+=rt.EquipDupRefund:e.ownedEquip.push(a)):(a=Math.floor(Math.random()*rt.Plush.length),l=e.ownedPlush.includes(a),l?e.goldenEggs+=rt.PetitDupRefund:(e.ownedPlush.push(a),s=!0),e.plush<0&&(e.plush=a)),this.reveal.push({id:a,dup:l,equip:o,played:!1})}Pe.save(),s&&this.rebuildStageDuck(),this.revealAge=0,this.gachaShake=1,at.play("gachaPull",.9)}drawPause(){let t=_.W,e=_.H;this.pauseT+=Wt.udt;let n=al(0,1,this.pauseT*5);_.dim(.42*n);for(let o=0;o<24;o++){let a=1-o/24;_.rect(I(o*40,0,40,e),[.04,.02,.09,.45*a*a*n])}_.Blocked=this.settingsOpen||this.confirmExit;let s=110-(1-n)*80,r=e/2-175;_.text(I(s,r-20,600,100),"\uC77C\uC2DC\uC815\uC9C0",76,ne,"ML",6),_.textPlain(I(s+4,r+70,500,34),"\uAC8C\uC784 \uC2DC\uAC04\uC774 \uBA48\uCDB0 \uC788\uC5B4\uC694",24,[1,1,1,.75],"ML"),_.button(I(s,r+126,380,64),"\uACC4\uC18D\uD558\uAE30",ne,34)&&this.setPaused(!1),_.button(I(s,r+214,380,54),"\uC124\uC815",uu,30)&&this.openSettings(),_.button(I(s,r+292,380,54),"\uAC8C\uC784 \uD3EC\uAE30",[.86,.36,.4,1],30)&&(this.confirmExit=!0,at.play("open",.7)),_.textPlain(I(s+4,r+372,420,34),"Esc  \uACC4\uC18D\uD558\uAE30",22,[1,1,1,.6],"ML"),_.Blocked=!1,this.confirmExit&&this.drawConfirmExit()}drawConfirmExit(){let t=_.W,e=_.H;_.Blocked=this.settingsOpen,_.dim(.5);let n=I(t/2-468,e/2-169,936,338);_.panel(n,Bn,28),_.text(I(n.x,n.y+22,n.w,64),"\uAC8C\uC784\uC744 \uD3EC\uAE30\uD560\uAE4C\uC694?",46,ne,"MC",4),_.textPlain(I(n.x+40,n.y+96,n.w-80,96),`\uB098\uAC00\uBA74 \uC774\uBC88 \uD310 \uC9C4\uD589\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4.
\uBCF4\uC0C1\uB3C4 \uC9C0\uAE09\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.`,28,[.92,.92,1,1],"MC",!0);let s=n.x+n.w/2;_.button(I(s-330,Qt(n)-120,300,88),"\uB098\uAC00\uAE30",[.9,.35,.38,1],36)&&(this.confirmExit=!1,this.leaveMatch()),_.button(I(s+30,Qt(n)-120,300,88),"\uCDE8\uC18C",[.55,.5,.7,1],36)&&(this.confirmExit=!1,at.play("close",.7)),_.Blocked=!1}leaveMatch(){this.paused=!1,Wt.scale=1,this.afterFade||this.go("lobby")}drawPauseButton(){let t=I(_.W-312,22,72,64);_.panel(t,!this.anyMenuOpen&&_.over(t)?qr:Bn,18,!0,4),_.icon(rs(t),34,De.get("pause")),jn.UiBlock=jn.UiBlock||_.over(t),!this.anyMenuOpen&&_.hit(t)&&this.setPaused(!0)}drawSettings(){let t=_.W,e=_.H;this.settingsT+=Wt.udt,_.Blocked=!1,_.dim(.6);let n=1-Math.pow(1-_n(this.settingsT*6),3),s=I(t/2-520,e/2-380+(1-n)*40,1040,760);_.panel(s,Bn,28),_.text(I(s.x+40,s.y+6,140,60),"\uC124\uC815",44,ne,"ML",4),["\uC624\uB514\uC624","\uD0A4 \uC124\uC815"].forEach((o,a)=>{let l=I(s.x+170+a*172,s.y+14,160,42),c=this.settingsTab===a,h=_.over(l);_.box(l,Dn,14),_.box(I(l.x+3,l.y+3,l.w-6,l.h-6),c?ne:h?qr:[.24,.2,.42,1],11),_.text(l,o,24,c?Dn:kt,"MC",c?0:2,!c),!c&&_.hit(l)&&(this.settingsTab=a,this.rebind=-1,re.capture(null),at.play("click"))}),_.rect(I(s.x+30,s.y+66,s.w-60,3),[1,1,1,.14]),this.settingsTab===0?this.drawAudioTab(s):this.drawKeysTab(s);let r=this.settingsTab===0?"\uBCC0\uACBD \uB0B4\uC6A9\uC740 \uC790\uB3D9\uC73C\uB85C \uC800\uC7A5\uB429\uB2C8\uB2E4.":this.rebind>=0?"\uBC14\uAFC0 \uD0A4\uB97C \uB204\uB974\uC138\uC694 \xB7 Esc \uCDE8\uC18C":"\uD0A4 \uCE78\uC744 \uD074\uB9AD\uD55C \uB4A4 \uC6D0\uD558\uB294 \uD0A4\uB97C \uB204\uB974\uC138\uC694.";_.textPlain(I(s.x+44,Qt(s)-100,520,80),r,23,this.rebind>=0?ne:ti,"ML",!0),this.settingsTab===1&&_.button(I(Se(s)-560,Qt(s)-104,240,80),"\uBAA8\uB450 \uCD08\uAE30\uD654",[.55,.5,.7,1],28)&&(ue.resetAll(),this.rebind=-1,re.capture(null),gi.save()),_.button(I(Se(s)-296,Qt(s)-104,256,80),"\uB2EB\uAE30 (Esc)",Pi,30)&&this.closeSettings()}drawAudioTab(t){let e=["\uC804\uCCB4 \uBCFC\uB968","\uD6A8\uACFC\uC74C \uBCFC\uB968","\uC74C\uC545 \uBCFC\uB968"],n=["master","sfx","music"];for(let s=0;s<3;s++){let r=I(t.x+40,t.y+100+s*100,t.w-80,86),o=r.y+r.h/2;_.box(r,[.07,.05,.15,.62],18),_.text(I(r.x+30,r.y,260,r.h),e[s],30,kt,"ML",2);let a=gi[n[s]],l=I(r.x+300,o-11,500,22),c=I(l.x-24,r.y+8,l.w+48,r.h-16);_.pressed&&Ys(c,_.mouse)&&(this.dragSlider=s),this.dragSlider===s&&(_.held?(a=Math.round(_n((_.mouse.x-l.x)/l.w)*100)/100,gi[n[s]]=a,Xh()):(this.dragSlider=-1,gi.save(),s===1&&at.play("pickup",.8))),_.box(l,Dn,11);let h=I(l.x+4,l.y+4,l.w-8,l.h-8);_.box(h,[.25,.2,.36,1],7),a>.005&&_.box(I(h.x,h.y,Math.max(14,h.w*a),h.h),[1,.72,.18,1],7);let u=ae(l.x+l.w*a,o),d=this.dragSlider===s||_.over(c);_.circle(u,d?22:20,Dn),_.circle(u,d?17:15,d?kt:[1,.93,.75,1]),_.text(I(Se(r)-140,r.y,110,r.h),String(Math.round(a*100)),34,ne,"MR",3)}}drawKeysTab(t){let e=ue.names.length+3;for(let n=0;n<e;n++){let s=n/5|0,r=n%5,o=I(t.x+40+s*490,t.y+98+r*98,470,84),a=o.y+o.h/2;_.box(o,[.07,.05,.15,.62],18);let l=n>=ue.names.length,c,h;if(!l)c=ue.names[n],h=ue.label(ue.get(n));else{let x=n-ue.names.length;c=x===0?"\uACF5\uACA9":x===1?"\uC2A4\uD0AC":"\uC77C\uC2DC\uC815\uC9C0 \xB7 \uCC3D \uB2EB\uAE30",h=x===0?"LMB":x===1?"RMB":"Esc"}_.text(I(o.x+24,o.y,260,o.h),c,27,l?[1,1,1,.7]:kt,"ML",2);let u=this.rebind===n,d=u?"\uD0A4 \uC785\uB825...":h,f=Math.max(96,_.keyCapWidth(d,22)),g=I(Se(o)-70-f,a-22,f,44);if(u&&_.box(I(g.x-4,g.y-4,g.w+8,g.h+8),je(ne,.5+.4*_.pulse(7)),14),_.keyCap(g,d,22,u),l)_.box(g,[.07,.05,.15,.35],10);else{if(_.over(g)&&!u&&_.box(I(g.x,Qt(g)+2,g.w,3),ne,2),_.hit(g)){if(u)this.rebind=-1,re.capture(null);else{this.rebind=n;let x=n;re.capture(m=>{if(m==="Escape"){this.rebind=-1,at.play("close",.6);return}ue.bindable(m)&&(ue.set(x,m),this.rebind=-1,gi.save(),at.play("pickup",.6))})}at.play("click")}if(!ue.isDefault(n)){let x=I(Se(o)-56,a-20,40,40);_.box(x,_.over(x)?[1,1,1,.22]:[1,1,1,.08],12),_.icon(rs(x),30,De.get("reset")),_.hit(x)&&(ue.resetOne(n),this.rebind===n&&(this.rebind=-1,re.capture(null)),gi.save(),at.play("click"))}}}}};function fu(i){let t=i.lastIndexOf(" ");return t<=0?[i,""]:[i.slice(0,t),i.slice(t+1)]}async function F_(){let i=document.getElementById("app");try{await Promise.race([document.fonts.load('40px "Jua"',"\uC624\uB9AC DUCK"),new Promise(o=>setTimeout(o,4e3))])}catch{}Ti.init(i),_.init(i);let t=new hl;new URLSearchParams(location.search).has("auto")&&(t.autoPlay=!0),window.DVD=t;try{cn.prerender()}catch(o){console.warn("icon prerender",o)}let n=document.getElementById("loading");n&&n.remove();let s=performance.now();window.__stats={frames:0};function r(o){requestAnimationFrame(r);let a=(o-s)/1e3;s=o;let l=Math.max(0,Math.min(.05,a)),c=window.__speed||1;for(let h=0;h<c;h++){let u=window.__speed?.03333333333333333:l,d=u*Wt.scale;Wt.dt=d,Wt.udt=u,Wt.time+=d,Wt.unscaled+=u,Wt.frame++,tu.value=Wt.time,t.update(u),t.simulate(d,u),O.update(d),h<c-1&&re.endFrame()}zr.update(l),cn.flush(4),Ti.render(),t.draw(),re.endFrame(),window.__stats.frames++,window.__stats.calls=Xt.renderer.info.render.calls,window.__stats.screen=t.screen}requestAnimationFrame(r)}F_();})();
