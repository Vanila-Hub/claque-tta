var cf=0,jc=1,uf=2;var Bs=1,hf=2,Ar=3,ps=0,pn=1,Ft=2,zs=0,Er=1,Ao=2,Kc=3,Qc=4,ff=5;var Gs=100,df=101,pf=102,mf=103,gf=104,xf=200,vf=201,_f=202,yf=203,eu=204,tu=205,bf=206,Mf=207,Sf=208,Tf=209,wf=210,Af=211,Ef=212,Cf=213,Rf=214,Aa=0,Ea=1,Ca=2,pr=3,Ra=4,Pa=5,Ia=6,La=7,cl=0,Pf=1,If=2,ci=0,nu=1,iu=2,su=3,ru=4,ou=5,au=6,lu=7;var cu=300,$i=301,ms=302,Eo=303,Co=304,Ln=1e3,Ii=1001,Da=1002,$t=1003,ul=1004;var uu=1005;var On=1006,Lf=1007;var ks=1008;var kn=1009,hu=1010,fu=1011,Cr=1012,hl=1013,$n=1014,Vn=1015,Jn=1016,fl=1017,dl=1018,Vs=1020,du=35902,pu=35899,mu=1021,gu=1022,Ti=1023,Di=1026,Fi=1027,pl=1028,ml=1029,gs=1030,gl=1031;var xl=1033,Ro=33776,Po=33777,Io=33778,Lo=33779,vl=35840,_l=35841,yl=35842,bl=35843,Ml=36196,Sl=37492,Tl=37496,wl=37488,Al=37489,Do=37490,El=37491,Cl=37808,Rl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,Gl=37820,kl=37821,Vl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,No=36285,Yl=36286;var to=2300,Na=2301,Ta=2302,Gc=2303,kc=2400,Vc=2401,Hc=2402;var Df=3200;var Rr=0,Nf=1,Ji="",Ut="srgb",Cs="srgb-linear",no="linear",Gt="srgb";var wa=7680;var Uf=519,Ff=512,Of=513,Bf=514,xu=515,zf=516,Gf=517,vu=518,_u=519,kf=35044;var yu="300 es",si=2e3,mr=2001;function Dp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Np.Float16Array=Float16Array);function Up(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vf(){let n=io("canvas");return n.style.display="block",n}var Th={},gr=null;function bu(...n){let e="THREE."+n.shift();gr?gr("log",e,...n):console.log(e,...n)}function Hf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=Hf(n);let e="THREE."+n.shift();if(gr)gr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ot(...n){n=Hf(n);let e="THREE."+n.shift();if(gr)gr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ri(...n){let e=n.join(" ");e in Th||(Th[e]=!0,rt(...n))}function Wf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Xf={[Aa]:Aa,[Ca]:Ia,[Ra]:Ra,[pr]:Pa,[Ea]:Ea,[Ia]:Ca,[La]:La,[Pa]:pr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,Ua=180/Math.PI;function Pr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function Fp(n,e){return(n%e+e)%e}function dc(n,e,t){return(1-t)*n+t*e}function Zl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Mu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Bp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);m=Math.sin(m*_)/A,a=Math.sin(a*_)/A,l=l*m+d*a,c=c*m+f*a,u=u*m+p*a,h=h*m+x*a}else{l=l*m+d*a,c=c*m+f*a,u=u*m+p*a,h=h*m+x*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new O,wh=new oi,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],A=s[4],b=s[7],T=s[2],y=s[5],v=s[8];return r[0]=o*x+a*_+l*T,r[3]=o*g+a*A+l*y,r[6]=o*m+a*b+l*v,r[1]=c*x+u*_+h*T,r[4]=c*g+u*A+h*y,r[7]=c*m+u*b+h*v,r[2]=d*x+f*_+p*T,r[5]=d*g+f*A+p*y,r[8]=d*m+f*b+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mc=new ut,Ah=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zp(){let n={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cs]:{primaries:e,whitePoint:i,transfer:no,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var At=zp();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qs,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=io("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var kp=0,xc=new O,Bn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=On,o=ks,a=Ti,l=kn,c=n.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Pr(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=cu;Bn.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(f+1)/2,T=(m+1)/2,y=(u+d)/4,v=(h+x)/4,S=(p+g)/4;return A>b&&A>T?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=y/i,r=v/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=y/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Oa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},so=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,x,g)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Hp)}lookAt(e,t,i){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ss.crossVectors(i,Xn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ss.crossVectors(i,Xn)),ss.normalize(),Zo.crossVectors(Xn,ss),s[0]=ss.x,s[4]=Zo.x,s[8]=Xn.x,s[1]=ss.y,s[5]=Zo.y,s[9]=Xn.y,s[2]=ss.z,s[6]=Zo.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],A=i[7],b=i[11],T=i[15],y=s[0],v=s[4],S=s[8],C=s[12],M=s[1],w=s[5],R=s[9],E=s[13],D=s[2],L=s[6],N=s[10],G=s[14],B=s[3],z=s[7],V=s[11],ee=s[15];return r[0]=o*y+a*M+l*D+c*B,r[4]=o*v+a*w+l*L+c*z,r[8]=o*S+a*R+l*N+c*V,r[12]=o*C+a*E+l*G+c*ee,r[1]=u*y+h*M+d*D+f*B,r[5]=u*v+h*w+d*L+f*z,r[9]=u*S+h*R+d*N+f*V,r[13]=u*C+h*E+d*G+f*ee,r[2]=p*y+x*M+g*D+m*B,r[6]=p*v+x*w+g*L+m*z,r[10]=p*S+x*R+g*N+m*V,r[14]=p*C+x*E+g*G+m*ee,r[3]=_*y+A*M+b*D+T*B,r[7]=_*v+A*w+b*L+T*z,r[11]=_*S+A*R+b*N+T*V,r[15]=_*C+A*E+b*G+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*f-c*d,A=a*f-c*h,b=a*d-l*h,T=o*f-c*u,y=o*d-l*u,v=o*h-a*u;return t*(x*_-g*A+m*b)-i*(p*_-g*T+m*y)+s*(p*A-x*T+m*v)-r*(p*b-x*y+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*a-i*o,A=t*l-s*o,b=t*c-r*o,T=i*l-s*a,y=i*c-r*a,v=s*c-r*l,S=u*x-h*p,C=u*g-d*p,M=u*m-f*p,w=h*g-d*x,R=h*m-f*x,E=d*m-f*g,D=_*E-A*R+b*w+T*M-y*C+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return e[0]=(a*E-l*R+c*w)*L,e[1]=(s*R-i*E-r*w)*L,e[2]=(x*v-g*y+m*T)*L,e[3]=(d*y-h*v-f*T)*L,e[4]=(l*M-o*E-c*C)*L,e[5]=(t*E-s*M+r*C)*L,e[6]=(g*b-p*v-m*A)*L,e[7]=(u*v-d*b+f*A)*L,e[8]=(o*R-a*M+c*S)*L,e[9]=(i*M-t*R-r*S)*L,e[10]=(p*y-x*b+m*_)*L,e[11]=(h*b-u*y-f*_)*L,e[12]=(a*C-o*w-l*S)*L,e[13]=(t*w-i*C+s*S)*L,e[14]=(x*A-p*T-g*_)*L,e[15]=(u*T-h*A+d*_)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,g=o*h,m=a*h,_=l*c,A=l*u,b=l*h,T=i.x,y=i.y,v=i.z;return s[0]=(1-(x+m))*T,s[1]=(f+b)*T,s[2]=(p-A)*T,s[3]=0,s[4]=(f-b)*y,s[5]=(1-(d+m))*y,s[6]=(g+_)*y,s[7]=0,s[8]=(p+A)*v,s[9]=(g-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=er.set(s[0],s[1],s[2]).length(),a=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,u=1/a,h=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=si,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===si)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===mr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=si,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===si)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===mr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},er=new O,mi=new Rt,Vp=new O(0,0,0),Hp=new O(1,1,1),ss=new O,Zo=new O,Xn=new O,Ch=new Rt,Rh=new oi,Ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wp=0,Ph=new O,tr=new oi,ki=new Rt,$o=new O,Xr=new O,Xp=new O,qp=new oi,Ih=new O(1,0,0),Lh=new O(0,1,0),Dh=new O(0,0,1),Nh={type:"added"},Yp={type:"removed"},nr={type:"childadded",child:null},vc={type:"childremoved",child:null},_c=!0,yc=!0,Jt=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Ui,i=new oi,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ut}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=_c,this.matrixWorldAutoUpdate=yc,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$o.copy(e):$o.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Xr,$o,this.up):ki.lookAt($o,Xr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(ki),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nh),nr.child=e,this.dispatchEvent(nr),nr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yp),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nh),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc=e}};Jt.DEFAULT_UP=new O(0,1,0);var Z=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Z,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Z,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Z,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Z;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function bc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=Fp(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=bc(o,r,e+1/3),this.g=bc(o,r,e),this.b=bc(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return At.workingToColorSpace(Rn.copy(this),e),Math.round(xt(Rn.r*255,0,255))*65536+Math.round(xt(Rn.g*255,0,255))*256+Math.round(xt(Rn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Rn.copy(this),t);let i=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Ut){At.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,i=Rn.g,s=Rn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Ss),gi.s===0&&(gi.h=Ss.h),Ss.s===0&&(Ss.h=gi.h);let i=dc(gi.h,Ss.h,t),s=dc(gi.s,Ss.s,t),r=dc(gi.l,Ss.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new ve;ve.NAMES=qf;var _r=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ls=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new O,Vi=new O,Mc=new O,Hi=new O,ir=new O,sr=new O,Uh=new O,Sc=new O,Tc=new O,wc=new O,Ac=new Yt,Ec=new Yt,Cc=new Yt,oo=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),Vi.subVectors(i,t),Mc.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(Vi),l=xi.dot(Mc),c=Vi.dot(Vi),u=Vi.dot(Mc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ac.setScalar(0),Ec.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Cc,r.z),o}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),Vi.subVectors(e,t),xi.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),xi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,i),sr.subVectors(r,i),Sc.subVectors(e,i);let l=ir.dot(Sc),c=sr.dot(Sc);if(l<=0&&c<=0)return t.copy(i);Tc.subVectors(e,s);let u=ir.dot(Tc),h=sr.dot(Tc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(ir,o);wc.subVectors(e,r);let f=ir.dot(wc),p=sr.dot(wc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(sr,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Uh.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Uh,a);let m=1/(g+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qr),jo.subVectors(this.max,qr),rr.subVectors(e.a,qr),or.subVectors(e.b,qr),ar.subVectors(e.c,qr),!Rc($p,rr,or,ar,jo)))return!1;rs.subVectors(or,rr),os.subVectors(ar,or),Ts.subVectors(rr,ar);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ts.z,Ts.y,rs.z,0,-rs.x,os.z,0,-os.x,Ts.z,0,-Ts.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ts.y,Ts.x,0];return Rc(t,rr,or,ar,jo)?(Ko.crossVectors(rs,os),t=[Ko.x,Ko.y,Ko.z],Rc(t,rr,or,ar,jo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new O,new O,new O,new O,new O,new O,new O,new O],vi=new O,Jo=new ai,rr=new O,or=new O,ar=new O,rs=new O,os=new O,Ts=new O,qr=new O,jo=new O,Ko=new O,ws=new O,$p=[1,0,0,0,1,0,0,0,1];function Rc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ws.fromArray(n,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),u=i.dot(ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var gn=new O,Qo=new se,Jp=0,In=class extends Ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kf,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?Mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Op(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bp(e,this.array)}};var Rs=class extends In{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ps=class extends In{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends In{constructor(e,t,i){super(new Float32Array(e),t,i)}},jp=new ai,Yr=new O,Pc=new O,Yi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Pc)),this.expandByPoint(Yr.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kp=0,ii=new Rt,Ic=new Jt,lr=new O,qn=new ai,Zr=new ai,Ri=new O,ea=new O,ta=new O,Ht=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dp(e)?Ps:Rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,qn.min),ta.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(ta)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(ea.addVectors(qn.min,Zr.min),ta.addVectors(qn.max,Zr.max),qn.expandByPoint(ea),qn.expandByPoint(ta)):(qn.expandByPoint(Zr.min),qn.expandByPoint(Zr.max))}qn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ri.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(e,c),Ri.add(lr)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new O,l[C]=new O;let u=new O,h=new O,d=new O,f=new se,p=new se,x=new se,g=new O,m=new O;function _(C,M,w){c[C]=c[M]=c[w]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,w),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,w),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(R),a[C].add(g),a[M].add(g),a[w].add(g),l[C].add(m),l[M].add(m),l[w].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let C=0,M=A.length;C<M;++C){let w=A[C],R=w.start,E=w.count;for(let D=R,L=Math.min(e.count,R+E);D<L;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new O,T=new O,y=new O,v=new O;function S(C){y.fromBufferAttribute(s,C),v.copy(y);let M=a[C];b.copy(M),b.sub(y.multiplyScalar(y.dot(M))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),T.crossVectors(v,M);let R=T.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,R)}for(let C=0,M=i.count;C<M;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new In(d,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new O,Qp=new O,em=new ut,_i=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Lc.subVectors(i,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||em.getNormalMatrix(e),s=this.coplanarPoint(Lc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tm=0,yi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=Er,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=tu,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new O,Dc=new O,na=new O,ia=new O,ao=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Dc.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),ia.copy(this.origin).sub(Dc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(na),a=ia.dot(this.direction),l=-ia.dot(na),c=ia.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Dc).addScaledVector(na,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=i.x-o.x,_=i.y-o.y,A=i.z-o.z,b=Math.abs(l),T=Math.abs(c),y=Math.abs(u),v,S,C,M,w,R,E,D,L,N,G,B;if(b>=T&&b>=y?(C=l,R=h,L=p,B=m,l>=0?(v=c,S=u,M=d,w=f,E=x,D=g,N=_,G=A):(v=u,S=c,M=f,w=d,E=g,D=x,N=A,G=_)):T>=y?(C=c,R=d,L=x,B=_,c>=0?(v=u,S=l,M=f,w=h,E=g,D=p,N=A,G=m):(v=l,S=u,M=h,w=f,E=p,D=g,N=m,G=A)):(C=u,R=f,L=g,B=A,u>=0?(v=l,S=c,M=h,w=d,E=p,D=x,N=m,G=_):(v=c,S=l,M=d,w=h,E=x,D=p,N=_,G=m)),C===0)return null;let z=v/C,V=S/C,ee=1/C,he=M-z*R,Te=w-V*R,Q=E-z*L,fe=D-V*L,Ce=N-z*B,we=G-V*B,ue=Ce*fe-we*Q,Qe=he*we-Te*Ce,Bt=Q*Te-fe*he;if(s){if(ue<0||Qe<0||Bt<0)return null}else if((ue<0||Qe<0||Bt<0)&&(ue>0||Qe>0||Bt>0))return null;let ke=ue+Qe+Bt;if(ke===0)return null;let tt=ee*(ue*R+Qe*L+Bt*B);return(ke>0?tt<0:tt>0)?null:this.at(tt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fh=new Rt,As=new ao,sa=new Yi,Oh=new O,ra=new O,oa=new O,aa=new O,Bh=new O,zh=new O,Gh=new O,la=new se,ca=new se,ua=new se,Nc=new Yt,ha=new Yt,kh=new O,fa=new O,$e=class extends Jt{constructor(e=new Ht,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ha.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Nc.fromBufferAttribute(o[c],t),a?ha.addScaledVector(Nc,h):ha.addScaledVector(Nc.sub(i),h))}i.add(ha)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(sa.containsPoint(As.origin)===!1&&(As.intersectSphere(sa,Oh)===null||As.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Fh.copy(r).invert(),As.copy(e.ray).applyMatrix4(Fh),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,T=A;b<T;b+=3){let y=a.getX(b),v=a.getX(b+1),S=a.getX(b+2);s=da(this,m,e,i,c,u,h,y,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),A=a.getX(g+1),b=a.getX(g+2);s=da(this,o,e,i,c,u,h,_,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,T=A;b<T;b+=3){let y=b,v=b+1,S=b+2;s=da(this,m,e,i,c,u,h,y,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,A=g+1,b=g+2;s=da(this,o,e,i,c,u,h,_,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function nm(n,e,t,i,s,r,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ps,a),l===null)return null;fa.copy(a),fa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:n}}function da(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,ra),n.getVertexAttribute("position",l,oa),n.getVertexAttribute("position",c,aa);let u=nm(n,e,t,i,ra,oa,aa,kh);if(u){let h=new O;oo.getBarycoord(kh,ra,oa,aa,h),s&&(n.getVertexAttribute("uv",a,la),n.getVertexAttribute("uv",l,ca),n.getVertexAttribute("uv",c,ua),u.uv=new se().addScaledVector(la,h.x).addScaledVector(ca,h.y).addScaledVector(ua,h.z)),r&&(n.getVertexAttribute("uv1",a,la),n.getVertexAttribute("uv1",l,ca),n.getVertexAttribute("uv1",c,ua),u.uv1=new se().addScaledVector(la,h.x).addScaledVector(ca,h.y).addScaledVector(ua,h.z)),o&&(n.getVertexAttribute("normal",a,Bh),n.getVertexAttribute("normal",l,zh),n.getVertexAttribute("normal",c,Gh),u.normal=new O().addScaledVector(Bh,h.x).addScaledVector(zh,h.y).addScaledVector(Gh,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};oo.getNormal(ra,oa,aa,d.normal),u.face=d,u.barycoord=h}return u}var Is=class extends Bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=$t,u=$t,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends In{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Rt,Vh=new Rt,pa=[],Hh=new ai,im=new Rt,$r=new $e,Jr=new Yi,Dn=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),Hh.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),Jr.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Vh.multiplyMatrices(i,cr),$r.matrixWorld=Vh,$r.raycast(e,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,t.push(l)}pa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,pl,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new Yi,sm=new se(.5,.5),ma=new O,cs=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],A=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,m-p,T-_).normalize(),s[1].setComponents(c+o,f+u,m+p,T+_).normalize(),s[2].setComponents(c+a,f+h,m+x,T+A).normalize(),s[3].setComponents(c-a,f-h,m-x,T-A).normalize(),i)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,f-d,m-g,T-b).normalize();else if(s[4].setComponents(c-l,f-d,m-g,T-b).normalize(),t===si)s[5].setComponents(c+l,f+d,m+g,T+b).normalize();else if(t===mr)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=sm.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wh=new Rt,za=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(Wh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var lo=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new O,ka=new O,Xh=new Rt,jr=new ao,ga=new Yi,Uc=new O,qh=new O,Va=class extends Jt{constructor(e=new Ht,t=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),ka.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ga.distanceTo(ka);e.setAttribute("lineDistance",new Ke(i,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Xh.copy(s).invert(),jr.copy(e.ray).applyMatrix4(Xh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),A=xa(this,e,jr,l,m,_,x);A&&t.push(A)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=xa(this,e,jr,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=xa(this,e,jr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=xa(this,e,jr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),ka.fromBufferAttribute(a,r),t.distanceSqToSegment(Ga,ka,Uc,qh)>i)return;Uc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Uc);if(!(c<e.near||c>e.far))return{distance:c,point:qh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Yh=new O,Zh=new O,Ha=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Yh.fromBufferAttribute(t,s),Zh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Yh.distanceTo(Zh);e.setAttribute("lineDistance",new Ke(i,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var co=class extends Bn{constructor(e=[],t=$i,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fn=class extends Bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Bn{constructor(e,t,i=$n,s,r,o,a=$t,l=$t,c,u=Di,h=1){if(u!==Di&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uo=class extends bi{constructor(e,t=$n,i=$i,s,r,o=$t,a=$t,l,c=Di){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ho=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lt=class n extends Ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function p(x,g,m,_,A,b,T,y,v,S,C){let M=b/v,w=T/S,R=b/2,E=T/2,D=y/2,L=v+1,N=S+1,G=0,B=0,z=new O;for(let V=0;V<N;V++){let ee=V*w-E;for(let he=0;he<L;he++){let Te=he*M-R;z[x]=Te*_,z[g]=ee*A,z[m]=D,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=y>0?1:-1,u.push(z.x,z.y,z.z),h.push(he/v),h.push(1-V/S),G+=1}}for(let V=0;V<S;V++)for(let ee=0;ee<v;ee++){let he=d+ee+L*V,Te=d+ee+L*(V+1),Q=d+(ee+1)+L*(V+1),fe=d+(ee+1)+L*V;l.push(he,Te,fe),l.push(Te,Q,fe),B+=6}a.addGroup(f,B,C),f+=B,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qt=class n extends Ht{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=i*2+r,x=s+1,g=new O,m=new O;for(let _=0;_<=p;_++){let A=0,b=0,T=0,y=0;if(_<=i){let C=_/i,M=C*Math.PI/2;b=-u-e*Math.cos(M),T=e*Math.sin(M),y=-e*Math.cos(M),A=C*h}else if(_<=i+r){let C=(_-i)/r;b=-u+C*t,T=e,y=0,A=h+C*d}else{let C=(_-i-r)/i,M=C*Math.PI/2;b=u+e*Math.sin(M),T=e*Math.cos(M),y=e*Math.sin(M),A=h+d+C*h}let v=Math.max(0,Math.min(1,A/f)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let C=0;C<=s;C++){let M=C/s,w=M*Math.PI*2,R=Math.sin(w),E=Math.cos(w);m.x=-T*E,m.y=b,m.z=T*R,a.push(m.x,m.y,m.z),g.set(-T*E,y,T*R),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+S,v)}if(_>0){let C=(_-1)*x;for(let M=0;M<s;M++){let w=C+M,R=C+M+1,E=_*x+M,D=_*x+M+1;o.push(w,R,E),o.push(R,D,E)}}}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Mi=class n extends Ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,u=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ze=class n extends Ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=i/2,m=0;_(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function _(){let b=new O,T=new O,y=0,v=(t-e)/i;for(let S=0;S<=r;S++){let C=[],M=S/r,w=M*(t-e)+e;for(let R=0;R<=s;R++){let E=R/s,D=E*l+a,L=Math.sin(D),N=Math.cos(D);T.x=w*L,T.y=-M*i+g,T.z=w*N,h.push(T.x,T.y,T.z),b.set(L,v,N).normalize(),d.push(b.x,b.y,b.z),f.push(E,1-M),C.push(p++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let M=x[C][S],w=x[C+1][S],R=x[C+1][S+1],E=x[C][S+1];(e>0||C!==0)&&(u.push(M,w,E),y+=3),(t>0||C!==r-1)&&(u.push(w,R,E),y+=3)}c.addGroup(m,y,0),m+=y}function A(b){let T=p,y=new se,v=new O,S=0,C=b===!0?e:t,M=b===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let w=p;for(let R=0;R<=s;R++){let D=R/s*l+a,L=Math.cos(D),N=Math.sin(D);v.x=C*N,v.y=g*M,v.z=C*L,h.push(v.x,v.y,v.z),d.push(0,M,0),y.x=L*.5+.5,y.y=N*.5*M+.5,f.push(y.x,y.y),p++}for(let R=0;R<s;R++){let E=T+R,D=w+R;b===!0?u.push(D,D+1,E):u.push(D+1,D,E),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mt=class n extends ze{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fo=class n extends Ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let A=new O,b=new O,T=new O;for(let y=0;y<t.length;y+=3)f(t[y+0],A),f(t[y+1],b),f(t[y+2],T),l(A,b,T,_)}function l(_,A,b,T){let y=T+1,v=[];for(let S=0;S<=y;S++){v[S]=[];let C=_.clone().lerp(b,S/y),M=A.clone().lerp(b,S/y),w=y-S;for(let R=0;R<=w;R++)R===0&&S===y?v[S][R]=C:v[S][R]=C.clone().lerp(M,R/w)}for(let S=0;S<y;S++)for(let C=0;C<2*(y-S)-1;C++){let M=Math.floor(C/2);C%2===0?(d(v[S][M+1]),d(v[S+1][M]),d(v[S][M])):(d(v[S][M+1]),d(v[S+1][M+1]),d(v[S+1][M]))}}function c(_){let A=new O;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(_),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function u(){let _=new O;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let b=g(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;o.push(b,1-T)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let A=o[_+0],b=o[_+2],T=o[_+4],y=Math.max(A,b,T),v=Math.min(A,b,T);y>.9&&v<.1&&(A<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,A){let b=_*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function p(){let _=new O,A=new O,b=new O,T=new O,y=new se,v=new se,S=new se;for(let C=0,M=0;C<r.length;C+=9,M+=6){_.set(r[C+0],r[C+1],r[C+2]),A.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),y.set(o[M+0],o[M+1]),v.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),T.copy(_).add(A).add(b).divideScalar(3);let w=g(T);x(y,M+0,_,w),x(v,M+2,A,w),x(S,M+4,b,w)}}function x(_,A,b,T){T<0&&_.x===1&&(o[A]=_.x-1),b.x===0&&b.z===0&&(o[A]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ls=class n extends fo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Rt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends Yn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wa=class extends br{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var $h=new O,Jh=new O,Fc=new Su,Oc=new Su,Bc=new Su,xn=class extends Yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),c=Jh);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($h.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$h),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Fc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),Oc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),Bc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Oc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Bc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Fc.calc(l),Oc.calc(l),Bc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function rm(n,e){let t=1-n;return t*t*e}function om(n,e){return 2*(1-n)*n*e}function am(n,e){return n*n*e}function Qr(n,e,t,i){return rm(n,e)+om(n,t)+am(n,i)}function lm(n,e){let t=1-n;return t*t*t*e}function cm(n,e){let t=1-n;return 3*t*t*n*e}function um(n,e){return 3*(1-n)*n*n*e}function hm(n,e){return n*n*n*e}function eo(n,e,t,i,s){return lm(n,e)+cm(n,t)+um(n,i)+hm(n,s)}var po=class extends Yn{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Yn{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y),eo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mo=class extends Yn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Yn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Yn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zi=class extends Yn{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y),Qr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Si=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(jh(a,l.x,c.x,u.x,h.x),jh(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:xn,CubicBezierCurve:po,CubicBezierCurve3:Xa,EllipseCurve:br,LineCurve:mo,LineCurve3:qa,QuadraticBezierCurve:go,QuadraticBezierCurve3:Zi,SplineCurve:Si}),Za=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ds=class extends Za{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new mo(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new go(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new po(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Si(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new br(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wt=class extends Ds{constructor(e){super(e),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ds().fromJSON(s))}return this}};function fm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Yf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=xm(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return xo(r,o,t,a,l,c,0),o}function Yf(n,e,t,i,s){let r;if(s===Cm(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Kh(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Kh(o/i|0,n[o],n[o+1],r);return r&&Mr(r,r.next)&&(_o(r),r=r.next),r}function Ns(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Mr(t,t.next)||rn(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Mm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?pm(n,i,s,r):dm(n)){e.push(l.i,n.i,c.i),_o(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=mm(Ns(n),e),xo(n,e,t,i,s,r,2)):o===2&&gm(n,e,t,i,s,r):xo(Ns(n),e,t,i,s,r,1);break}}}function dm(n){let e=n.prev,t=n,i=n.next;if(rn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Kr(s,a,r,l,o,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),m=Wc(f,p,e,t,i),_=Wc(x,g,e,t,i),A=n.prevZ,b=n.nextZ;for(;A&&A.z>=m&&b&&b.z<=_;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=g&&A!==s&&A!==o&&Kr(a,u,l,h,c,d,A.x,A.y)&&rn(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Kr(a,u,l,h,c,d,b.x,b.y)&&rn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=g&&A!==s&&A!==o&&Kr(a,u,l,h,c,d,A.x,A.y)&&rn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Kr(a,u,l,h,c,d,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function mm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Mr(i,s)&&$f(i,t,t.next,s)&&vo(i,s)&&vo(s,i)&&(e.push(i.i,t.i,s.i),_o(t),_o(t.next),t=n=s),t=t.next}while(t!==n);return Ns(t)}function gm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wm(o,a)){let l=Jf(o,a);o=Ns(o,o.next),l=Ns(l,l.next),xo(o,e,t,i,s,r,0),xo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function xm(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Yf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Tm(c))}s.sort(vm);for(let r=0;r<s.length;r++)t=_m(s[r],t);return t}function vm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function _m(n,e){let t=ym(n,e);if(!t)return e;let i=Jf(t,n);return Ns(i,i.next),Ns(t,t.next)}function ym(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Mr(n,t))return t;do{if(Mr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Zf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);vo(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&bm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function bm(n,e){return rn(n.prev,n,e.prev)<0&&rn(e.next,n,n.next)<0}function Mm(n,e,t,i){let s=n;do s.z===0&&(s.z=Wc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Wc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Tm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zf(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Kr(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Zf(n,e,t,i,s,r,o,a)}function wm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Am(n,e)&&(vo(n,e)&&vo(e,n)&&Em(n,e)&&(rn(n.prev,n,e.prev)||rn(n,e.prev,e))||Mr(n,e)&&rn(n.prev,n,n.next)>0&&rn(e.prev,e,e.next)>0)}function rn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Mr(n,e){return n.x===e.x&&n.y===e.y}function $f(n,e,t,i){let s=_a(rn(n,e,t)),r=_a(rn(n,e,i)),o=_a(rn(t,i,n)),a=_a(rn(t,i,e));return!!(s!==r&&o!==a||s===0&&va(n,t,e)||r===0&&va(n,i,e)||o===0&&va(t,n,i)||a===0&&va(t,e,i))}function va(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _a(n){return n>0?1:n<0?-1:0}function Am(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$f(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function vo(n,e){return rn(n.prev,n,n.next)<0?rn(n,e,n.next)>=0&&rn(n,n.prev,e)>=0:rn(n,e,n.prev)<0||rn(n,n.next,e)<0}function Em(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Jf(n,e){let t=Xc(n.i,n.x,n.y),i=Xc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Kh(n,e,t,i){let s=Xc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var qc=class{static triangulate(e,t,i=2){return fm(e,t,i)}},Li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Qh(e),ef(i,e);let o=e.length;t.forEach(Qh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ef(i,t[l]);let a=qc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ef(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Gn=class n extends Ht{constructor(e=new Wt([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Rm,A,b=!1,T,y,v,S;if(m){A=m.getSpacedPoints(u),b=!0,d=!1;let ce=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,ce),y=new O,v=new O,S=new O}d||(g=0,f=0,p=0,x=0);let C=a.extractPoints(c),M=C.shape,w=C.holes;!Li.isClockWise(M)&&(M=M.reverse());for(let ce=0,Se=w.length;ce<Se;ce++){let be=w[ce];Li.isClockWise(be)&&(w[ce]=be.reverse())}function E(ce){let be=10000000000000001e-36,He=ce[0];for(let Re=1;Re<=ce.length;Re++){let ct=Re%ce.length,Ze=ce[ct],dt=Ze.x-He.x,yt=Ze.y-He.y,Ct=dt*dt+yt*yt,H=Math.max(Math.abs(Ze.x),Math.abs(Ze.y),Math.abs(He.x),Math.abs(He.y)),un=be*H*H;if(Ct<=un){ce.splice(ct,1),Re--;continue}He=Ze}}E(M),w.forEach(E);let D=w.length,L=M;for(let ce=0;ce<D;ce++){let Se=w[ce];M=M.concat(Se)}function N(ce,Se,be){return Se||ot("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(Se,be)}let G=M.length;function B(ce,Se,be){let He,Re,ct,Ze=ce.x-Se.x,dt=ce.y-Se.y,yt=be.x-ce.x,Ct=be.y-ce.y,H=Ze*Ze+dt*dt,un=Ze*Ct-dt*yt;if(Math.abs(un)>Number.EPSILON){let $=Math.sqrt(H),ne=Math.sqrt(yt*yt+Ct*Ct),q=Se.x-dt/$,ge=Se.y+Ze/$,xe=be.x-Ct/ne,Fe=be.y+yt/ne,F=((xe-q)*Ct-(Fe-ge)*yt)/(Ze*Ct-dt*yt);He=q+Ze*F-ce.x,Re=ge+dt*F-ce.y;let P=He*He+Re*Re;if(P<=2)return new se(He,Re);ct=Math.sqrt(P/2)}else{let $=!1;Ze>Number.EPSILON?yt>Number.EPSILON&&($=!0):Ze<-Number.EPSILON?yt<-Number.EPSILON&&($=!0):Math.sign(dt)===Math.sign(Ct)&&($=!0),$?(He=-dt,Re=Ze,ct=Math.sqrt(H)):(He=Ze,Re=dt,ct=Math.sqrt(H/2))}return new se(He/ct,Re/ct)}let z=[];for(let ce=0,Se=L.length,be=Se-1,He=ce+1;ce<Se;ce++,be++,He++)be===Se&&(be=0),He===Se&&(He=0),z[ce]=B(L[ce],L[be],L[He]);let V=[],ee,he=z.concat();for(let ce=0,Se=D;ce<Se;ce++){let be=w[ce];ee=[];for(let He=0,Re=be.length,ct=Re-1,Ze=He+1;He<Re;He++,ct++,Ze++)ct===Re&&(ct=0),Ze===Re&&(Ze=0),ee[He]=B(be[He],be[ct],be[Ze]);V.push(ee),he=he.concat(ee)}let Te;if(g===0)Te=Li.triangulateShape(L,w);else{let ce=[],Se=[];for(let be=0;be<g;be++){let He=be/g,Re=f*Math.cos(He*Math.PI/2),ct=p*Math.sin(He*Math.PI/2)+x;for(let Ze=0,dt=L.length;Ze<dt;Ze++){let yt=N(L[Ze],z[Ze],ct);Qe(yt.x,yt.y,-Re),He===0&&ce.push(yt)}for(let Ze=0,dt=D;Ze<dt;Ze++){let yt=w[Ze];ee=V[Ze];let Ct=[];for(let H=0,un=yt.length;H<un;H++){let $=N(yt[H],ee[H],ct);Qe($.x,$.y,-Re),He===0&&Ct.push($)}He===0&&Se.push(Ct)}}Te=Li.triangulateShape(ce,Se)}let Q=Te.length,fe=p+x;for(let ce=0;ce<G;ce++){let Se=d?N(M[ce],he[ce],fe):M[ce];b?(v.copy(T.normals[0]).multiplyScalar(Se.x),y.copy(T.binormals[0]).multiplyScalar(Se.y),S.copy(A[0]).add(v).add(y),Qe(S.x,S.y,S.z)):Qe(Se.x,Se.y,0)}for(let ce=1;ce<=u;ce++)for(let Se=0;Se<G;Se++){let be=d?N(M[Se],he[Se],fe):M[Se];b?(v.copy(T.normals[ce]).multiplyScalar(be.x),y.copy(T.binormals[ce]).multiplyScalar(be.y),S.copy(A[ce]).add(v).add(y),Qe(S.x,S.y,S.z)):Qe(be.x,be.y,h/u*ce)}for(let ce=g-1;ce>=0;ce--){let Se=ce/g,be=f*Math.cos(Se*Math.PI/2),He=p*Math.sin(Se*Math.PI/2)+x;for(let Re=0,ct=L.length;Re<ct;Re++){let Ze=N(L[Re],z[Re],He);Qe(Ze.x,Ze.y,h+be)}for(let Re=0,ct=w.length;Re<ct;Re++){let Ze=w[Re];ee=V[Re];for(let dt=0,yt=Ze.length;dt<yt;dt++){let Ct=N(Ze[dt],ee[dt],He);b?Qe(Ct.x,Ct.y+A[u-1].y,A[u-1].x+be):Qe(Ct.x,Ct.y,h+be)}}}Ce(),we();function Ce(){let ce=s.length/3;if(d){let Se=0,be=G*Se;for(let He=0;He<Q;He++){let Re=Te[He];Bt(Re[2]+be,Re[1]+be,Re[0]+be)}Se=u+g*2,be=G*Se;for(let He=0;He<Q;He++){let Re=Te[He];Bt(Re[0]+be,Re[1]+be,Re[2]+be)}}else{for(let Se=0;Se<Q;Se++){let be=Te[Se];Bt(be[2],be[1],be[0])}for(let Se=0;Se<Q;Se++){let be=Te[Se];Bt(be[0]+G*u,be[1]+G*u,be[2]+G*u)}}i.addGroup(ce,s.length/3-ce,0)}function we(){let ce=s.length/3,Se=0;ue(L,Se),Se+=L.length;for(let be=0,He=w.length;be<He;be++){let Re=w[be];ue(Re,Se),Se+=Re.length}i.addGroup(ce,s.length/3-ce,1)}function ue(ce,Se){let be=ce.length;for(;--be>=0;){let He=be,Re=be-1;Re<0&&(Re=ce.length-1);for(let ct=0,Ze=u+g*2;ct<Ze;ct++){let dt=G*ct,yt=G*(ct+1),Ct=Se+He+dt,H=Se+Re+dt,un=Se+Re+yt,$=Se+He+yt;ke(Ct,H,un,$)}}}function Qe(ce,Se,be){l.push(ce),l.push(Se),l.push(be)}function Bt(ce,Se,be){tt(ce),tt(Se),tt(be);let He=s.length/3,Re=_.generateTopUV(i,s,He-3,He-2,He-1);St(Re[0]),St(Re[1]),St(Re[2])}function ke(ce,Se,be,He){tt(ce),tt(Se),tt(He),tt(Se),tt(be),tt(He);let Re=s.length/3,ct=_.generateSideWallUV(i,s,Re-6,Re-3,Re-2,Re-1);St(ct[0]),St(ct[1]),St(ct[3]),St(ct[1]),St(ct[2]),St(ct[3])}function tt(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function St(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Pm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ya[s.type]().fromJSON(s)),new n(i,e.options)}},Rm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(d,1-p),new se(x,1-m)]:[new se(a,1-l),new se(u,1-h),new se(f,1-p),new se(g,1-m)]}};function Pm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var en=class n extends fo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},kt=class n extends Ht{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new O,d=new se,f=new O,p=new O,x=new O,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let A=i+_*u*s,b=Math.sin(A),T=Math.cos(A);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*b,h.y=e[y].y,h.z=e[y].x*T,o.push(h.x,h.y,h.z),d.x=_/t,d.y=y/(e.length-1),a.push(d.x,d.y);let v=l[3*y+0]*b,S=l[3*y+1],C=l[3*y+0]*T;c.push(v,S,C)}}for(let _=0;_<t;_++)for(let A=0;A<e.length-1;A++){let b=A+_*e.length,T=b,y=b+e.length,v=b+e.length+1,S=b+1;r.push(T,y,S),r.push(v,S,y)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Pt=class n extends Ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*d-o;for(let A=0;A<c;A++){let b=A*h-r;p.push(b,-_,0),x.push(0,0,1),g.push(A/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let A=_+c*m,b=_+c*(m+1),T=_+1+c*(m+1),y=_+1+c*m;f.push(A,b,y),f.push(b,T,y)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Us=class n extends Ht{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new O,p=new se;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let _=m+g,A=_,b=_+i+1,T=_+i+2,y=_+1;a.push(A,b,y),a.push(b,T,y)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},li=class n extends Ht{constructor(e=new Wt([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(o,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;Li.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Li.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=Li.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],A=_[0]+h,b=_[1]+h,T=_[2]+h;i.push(A,b,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Im(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Im(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var _e=class n extends Ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,d=new O,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],A=m/i,b=o+A*a,T=e*Math.cos(b),y=Math.sqrt(e*e-T*T),v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let C=S/t,M=s+C*r;h.x=-y*Math.cos(M),h.y=T,h.z=y*Math.sin(M),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(C+v,1-A),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let A=u[m][_+1],b=u[m][_],T=u[m+1][_],y=u[m+1][_+1];(m!==0||o>0)&&f.push(A,b,y),(m!==i-1||l<Math.PI)&&f.push(b,T,y)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var it=class n extends Ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new O,f=new O,p=new O;for(let x=0;x<=i;x++){let g=o+x/i*a;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,A=(s+1)*(x-1)+g,b=(s+1)*x+g;l.push(m,_,b),l.push(_,A,b)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var dn=class n extends Ht{constructor(e=new Zi(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new se,u=new O,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function x(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),_(),m()}function g(A){u=e.getPointAt(A/t,u);let b=o.normals[A],T=o.binormals[A];for(let y=0;y<=s;y++){let v=y/s*Math.PI*2,S=Math.sin(v),C=-Math.cos(v);l.x=C*b.x+S*T.x,l.y=C*b.y+S*T.y,l.z=C*b.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let A=1;A<=t;A++)for(let b=1;b<=s;b++){let T=(s+1)*(A-1)+(b-1),y=(s+1)*A+(b-1),v=(s+1)*A+b,S=(s+1)*(A-1)+b;p.push(T,y,S),p.push(y,v,S)}}function _(){for(let A=0;A<=t;A++)for(let b=0;b<=s;b++)c.x=A/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(tf(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(tf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=Hs(n[t]);for(let s in i)e[s]=i[s]}return e}function tf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var jf={clone:Hs,merge:Nn},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$a=class extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bn=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sr=class extends yi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},yo=class extends yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ja=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ur(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ya(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vc:r=e,a=2*t-i;break;case Hc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:o=e,l=2*i-t;break;case Hc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,A=(-1-f)*g+(1.5+f)*x+.5*p,b=f*g-f*x;for(let T=0;T!==a;++T)r[T]=m*o[u+T]+_*o[c+T]+A*o[l+T]+b*o[h+T];return r}},Qa=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},el=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tl=class extends us{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=f*d+p*2,_=h[m],A=h[m+1],b=e*d+p*2,T=u[b],y=u[b+1],v=Fm(i,t,_,T,s);r[p]=Kf(v,x,A,y,g)}return r}};function Kf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Um(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Fm(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Kf(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Um(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ya(e.settings)&&(i.settings={inTangents:ur(e.settings.inTangents,Array),outTangents:ur(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break;case Gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ya(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ya(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Up(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function sf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Na;var hs=class extends Zn{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=to;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="color";var il=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="number";var sl=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)oi.slerpFlat(r,0,o,c-a,o,c,l);return r}},bo=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Zn{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=to;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};rl.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new ol,al=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mo=class extends Tr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zc=new Rt,rf=new O,of=new O,So=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(rf),of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(of),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ba=new O,Ma=new oi,Pi=new O,To=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ba,Ma,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ma,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ba,Ma,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ma,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new O,af=new se,lf=new se,Pn=class extends To{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,af,lf),t.subVectors(lf,af)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yc=class extends So{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},Fs=class extends Tr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Os=class extends To{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zc=class extends So{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hr=-90,fr=1,wr=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(hr,fr,e,t);s.layers=this.layers,this.add(s);let r=new Pn(hr,fr,e,t);r.layers=this.layers,this.add(r);let o=new Pn(hr,fr,e,t);o.layers=this.layers,this.add(o);let a=new Pn(hr,fr,e,t);a.layers=this.layers,this.add(a);let l=new Pn(hr,fr,e,t);l.layers=this.layers,this.add(l);let c=new Pn(hr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ll=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wu="\\[\\]\\.:\\/",Om=new RegExp("["+wu+"]","g"),Au="[^"+wu+"]",Bm="[^"+wu.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",Au),Gm=/(WCOD+)?/.source.replace("WCOD",Bm),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),Hm=new RegExp("^"+zm+Gm+km+Vm+"$"),Wm=["material","materials","bones","map"],Sa=["__proto__","constructor","prototype"],$c=class{constructor(e,t,i){let s=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(e){let t=Hm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sa.includes(i)||Sa.includes(t.objectIndex)||Sa.includes(s)||Sa.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=$c;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var Jc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var wo=class extends Ha{constructor(e=10,t=10,i=4473924,s=8947848){i=new ve(i),s=new ve(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=d===r?i:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new Ht;u.setAttribute("position",new Ke(l,3)),u.setAttribute("color",new Ke(c,3));let h=new lo({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Eu(n,e,t,i){let s=Xm(i);switch(t){case mu:return n*e;case pl:return n*e/s.components*s.byteLength;case ml:return n*e/s.components*s.byteLength;case gs:return n*e*2/s.components*s.byteLength;case gl:return n*e*2/s.components*s.byteLength;case gu:return n*e*3/s.components*s.byteLength;case Ti:return n*e*4/s.components*s.byteLength;case xl:return n*e*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:case bl:return Math.max(n,16)*Math.max(e,8)/4;case vl:case yl:return Math.max(n,8)*Math.max(e,8)/2;case Ml:case Sl:case wl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Do:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Hl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xl:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case No:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xm(n){switch(n){case kn:case hu:return{byteLength:1,components:1};case Cr:case fu:case Jn:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case $n:case hl:case Vn:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bd(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qm(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];n.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,j0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,K0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Bg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,a1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,x1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,y1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,b1=`#define PHONG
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
}`,M1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,S1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,w1=`#define TOON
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
}`,A1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,E1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,P1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,I1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:e0,alphahash_pars_fragment:t0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:u0,beginnormal_vertex:h0,bsdfs:f0,iridescence_fragment:d0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:x0,clipping_planes_vertex:v0,color_fragment:_0,color_pars_fragment:y0,color_pars_vertex:b0,color_vertex:M0,common:S0,defaultnormal_vertex:T0,displacementmap_pars_vertex:w0,displacementmap_vertex:A0,emissivemap_fragment:E0,emissivemap_pars_fragment:C0,colorspace_fragment:R0,colorspace_pars_fragment:P0,envmap_fragment:I0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:F0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:z0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:k0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:H0,lights_pars_begin:W0,lights_toon_fragment:q0,lights_toon_pars_fragment:Y0,lights_phong_fragment:Z0,lights_phong_pars_fragment:$0,lights_physical_fragment:J0,lights_physical_pars_fragment:j0,lights_fragment_begin:K0,lights_fragment_maps:Q0,lights_fragment_end:eg,lightprobes_pars_fragment:tg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:og,map_pars_fragment:ag,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:hg,morphinstance_vertex:fg,morphcolor_vertex:dg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:xg,normal_fragment_maps:vg,normal_pars_fragment:_g,normal_pars_vertex:yg,normal_vertex:bg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Ag,opaque_fragment:Eg,packing:Cg,premultiplied_alpha_fragment:Rg,project_vertex:Pg,dithering_fragment:Ig,dithering_pars_fragment:Lg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Fg,shadowmap_vertex:Og,shadowmask_pars_fragment:Bg,skinbase_vertex:zg,skinning_pars_vertex:Gg,skinning_vertex:kg,skinnormal_vertex:Vg,specularmap_fragment:Hg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:qg,transmission_fragment:Yg,transmission_pars_fragment:Zg,uv_pars_fragment:$g,uv_pars_vertex:Jg,uv_vertex:jg,worldpos_vertex:Kg,background_vert:Qg,background_frag:e1,backgroundCube_vert:t1,backgroundCube_frag:n1,cube_vert:i1,cube_frag:s1,depth_vert:r1,depth_frag:o1,distance_vert:a1,distance_frag:l1,equirect_vert:c1,equirect_frag:u1,linedashed_vert:h1,linedashed_frag:f1,meshbasic_vert:d1,meshbasic_frag:p1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:x1,meshmatcap_frag:v1,meshnormal_vert:_1,meshnormal_frag:y1,meshphong_vert:b1,meshphong_frag:M1,meshphysical_vert:S1,meshphysical_frag:T1,meshtoon_vert:w1,meshtoon_frag:A1,points_vert:E1,points_frag:C1,shadow_vert:R1,shadow_frag:P1,sprite_vert:I1,sprite_frag:L1},Oo=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new co(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:zs});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===ks&&(t.minFilter=On),new wr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},jl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wr(1,10,null),this._boxMesh=new $e(new Lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===$i||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kl(n,e,t){return new Oo(n,{minFilter:ks,generateMipmaps:e,type:Jn,colorSpace:Cs,depthBuffer:t})}function Dr(n,e,t){return new zn({name:n,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:pn,blending:zs,depthTest:!1,depthWrite:!1})}function ed(n){return Dr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function td(n){return Dr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D1=256,nd=256,N1=512,Pu=class{constructor(e){this._cubeMapGenerator=new jl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zl(6/r),16),D1),a=Math.min(2*o,nd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Kl(o,!1,!1),i.texture.minFilter=On);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=U1());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Zl(s),nd),N1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function U1(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ge={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Bi={basic:{uniforms:Nn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Nn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Nn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Nn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Nn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ve(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Nn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Nn([Ge.points,Ge.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Nn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Nn([Ge.common,Ge.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Nn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Nn([Ge.sprite,Ge.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Nn([Ge.common,Ge.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Nn([Ge.lights,Ge.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Bi.physical={uniforms:Nn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var $l={r:0,b:0,g:0},F1=new Rt,Md=new ut;Md.set(-1,0,0,0,1,0,0,0,1);function O1(n,e,t,i,s,r){let o=new ve(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let v=y.mapping;(v===$i||v===ms||v===Eo||v===Co)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(T):y=e.get(y)}return y}function g(T){let y=T.background,v=f.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(T,v));let S=T.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==S){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Pu(n)),v.renderTarget=p.fromTexture(y,S,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(T){let y=!1,v=x(T);v===null?A(o,a):v&&v.isColor&&(A(v,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,y){let v=x(y);v&&v.isCubeTexture?(c===void 0&&(c=new $e(new Lt(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Hs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=At.getTransfer(v.colorSpace)!==Gt,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $e(new Pt(2,2),new zn({name:"BackgroundMaterial",uniforms:Hs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=At.getTransfer(v.colorSpace)!==Gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,y){T.getRGB($l,Tu(n)),t.buffers.color.setClear($l.r,$l.g,$l.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),a=y,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,A(o,a)},render:m,addToRenderList:_,dispose:b}}function B1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(w,R,E,D,L){let N=!1,G=h(w,D,E,R);r!==G&&(r=G,c(r.object)),N=f(w,D,E,L),N&&p(w,D,E,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,b(w,R,E,D),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,R,E,D){let L=D.wireframe===!0,N=i[R.id];N===void 0&&(N={},i[R.id]=N);let G=w.isInstancedMesh===!0?w.id:0,B=N[G];B===void 0&&(B={},N[G]=B);let z=B[E.id];z===void 0&&(z={},B[E.id]=z);let V=z[L];return V===void 0&&(V=d(l()),z[L]=V),V}function d(w){let R=[],E=[],D=[];for(let L=0;L<t;L++)R[L]=0,E[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:E,attributeDivisors:D,object:w,attributes:{},index:null}}function f(w,R,E,D){let L=r.attributes,N=R.attributes,G=0,B=E.getAttributes();for(let z in B)if(B[z].location>=0){let ee=L[z],he=N[z];if(he===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),ee===void 0||ee.attribute!==he||he&&ee.data!==he.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function p(w,R,E,D){let L={},N=R.attributes,G=0,B=E.getAttributes();for(let z in B)if(B[z].location>=0){let ee=N[z];ee===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor));let he={};he.attribute=ee,ee&&ee.data&&(he.data=ee.data),L[z]=he,G++}r.attributes=L,r.attributesNum=G,r.index=D}function x(){let w=r.newAttributes;for(let R=0,E=w.length;R<E;R++)w[R]=0}function g(w){m(w,0)}function m(w,R){let E=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;E[w]=1,D[w]===0&&(n.enableVertexAttribArray(w),D[w]=1),L[w]!==R&&(n.vertexAttribDivisor(w,R),L[w]=R)}function _(){let w=r.newAttributes,R=r.enabledAttributes;for(let E=0,D=R.length;E<D;E++)R[E]!==w[E]&&(n.disableVertexAttribArray(E),R[E]=0)}function A(w,R,E,D,L,N,G){G===!0?n.vertexAttribIPointer(w,R,E,L,N):n.vertexAttribPointer(w,R,E,D,L,N)}function b(w,R,E,D){x();let L=D.attributes,N=E.getAttributes(),G=R.defaultAttributeValues;for(let B in N){let z=N[B];if(z.location>=0){let V=L[B];if(V===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),V!==void 0){let ee=V.normalized,he=V.itemSize,Te=e.get(V);if(Te===void 0)continue;let Q=Te.buffer,fe=Te.type,Ce=Te.bytesPerElement,we=fe===n.INT||fe===n.UNSIGNED_INT||V.gpuType===hl;if(V.isInterleavedBufferAttribute){let ue=V.data,Qe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Bt=V.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let ke=0;ke<z.locationSize;ke++)m(z.location+ke,ue.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ke=0;ke<z.locationSize;ke++)g(z.location+ke);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ke=0;ke<z.locationSize;ke++)A(z.location+ke,he/z.locationSize,fe,ee,Qe*Ce,(Bt+he/z.locationSize*ke)*Ce,we)}else{if(V.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)m(z.location+ue,V.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ue=0;ue<z.locationSize;ue++)g(z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ue=0;ue<z.locationSize;ue++)A(z.location+ue,he/z.locationSize,fe,ee,he*Ce,he/z.locationSize*ue*Ce,we)}}else if(G!==void 0){let ee=G[B];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(z.location,ee);break;case 3:n.vertexAttrib3fv(z.location,ee);break;case 4:n.vertexAttrib4fv(z.location,ee);break;default:n.vertexAttrib1fv(z.location,ee)}}}}_()}function T(){C();for(let w in i){let R=i[w];for(let E in R){let D=R[E];for(let L in D){let N=D[L];for(let G in N)u(N[G].object),delete N[G];delete D[L]}}delete i[w]}}function y(w){if(i[w.id]===void 0)return;let R=i[w.id];for(let E in R){let D=R[E];for(let L in D){let N=D[L];for(let G in N)u(N[G].object),delete N[G];delete D[L]}}delete i[w.id]}function v(w){for(let R in i){let E=i[R];for(let D in E){let L=E[D];if(L[w.id]===void 0)continue;let N=L[w.id];for(let G in N)u(N[G].object),delete N[G];delete L[w.id]}}}function S(w){for(let R in i){let E=i[R],D=w.isInstancedMesh===!0?w.id:0,L=E[D];if(L!==void 0){for(let N in L){let G=L[N];for(let B in G)u(G[B].object),delete G[B];delete L[N]}delete E[D],Object.keys(E).length===0&&delete i[R]}}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function z1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function G1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ti&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==kn&&v!==Vn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:b,maxSamples:T,samples:y}}function k1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new _i,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,A=_*4,b=m.clippingState||null;l.value=b,b=u(p,d,A,f);for(let T=0;T!==A;++T)b[T]=t[T];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,b=f;A!==x;++A,b+=4)o.copy(h[A]).applyMatrix4(_,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var id=256,V1=3,H1=20,Sd=256,Td=16,W1=3,X1=new O,q1=new ve,Lr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=X1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(q1));let g=new wr(i,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(id,Zl(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===ms?this._setSize(e.image.length===0?id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kl(e,!1,!1),i=Math.log2(e)-V1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Y1(),this._integrationMaterial=Z1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Td);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-W1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Sd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Y1(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Z1(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Td}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $1(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function J1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Eo||f===Co)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Oo(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Eo||f===Co,x=f===$i||f===ms;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Lr(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Lr(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===Eo?d.mapping=$i:f===Co&&(d.mapping=ms),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function j1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ri("WebGLRenderer: "+i+" extension not supported."),s}}}function K1(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,A=g.count>=65535?Ps:Rs,b=new A(Math.ceil(_/3)*6,1),T=b.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,C=0;S<_;S+=3){let M=v[S+0],w=v[S+1],R=v[S+2];T[C++]=M,T[C++]=w,T[C++]=w,T[C++]=R,T[C++]=R,T[C++]=M}}else{m=g.version;for(let v=0,S=0;v<_;v+=3){let C=v+0,M=v+1,w=v+2;T[S++]=C,T[S++]=M,T[S++]=M,T[S++]=w,T[S++]=w,T[S++]=C}}b.version=m;let y=r.get(p);y&&e.remove(y),r.set(p,b)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Q1(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ex(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tx(n,e,t){let i=new WeakMap,s=new Yt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let C=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let b=a.attributes.position.count*A,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*T*4*h),v=new so(y,b,T,h);v.type=Vn,v.needsUpdate=!0;let S=A*4;for(let M=0;M<h;M++){let w=g[M],R=m[M],E=_[M],D=b*T*4*M;for(let L=0;L<w.count;L++){let N=L*S;f===!0&&(s.fromBufferAttribute(w,L),y[D+N+0]=s.x,y[D+N+1]=s.y,y[D+N+2]=s.z,y[D+N+3]=0),p===!0&&(s.fromBufferAttribute(R,L),y[D+N+4]=s.x,y[D+N+5]=s.y,y[D+N+6]=s.z,y[D+N+7]=0),x===!0&&(s.fromBufferAttribute(E,L),y[D+N+8]=s.x,y[D+N+9]=s.y,y[D+N+10]=s.z,y[D+N+11]=E.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new se(b,T)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function nx(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var ix={[nu]:"LINEAR_TONE_MAPPING",[iu]:"REINHARD_TONE_MAPPING",[su]:"CINEON_TONE_MAPPING",[ru]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function sx(n,e,t,i,s,r){let o=new hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ht;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let h=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new $e(u,h),f=new Os(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,A=[],b=!1,T=performance.now();this.setSize=function(y,v){o.setSize(y,v),a!==null&&a.setSize(y,v),l!==null&&l.setSize(y,v);for(let S=0;S<A.length;S++){let C=A[S];C.setSize&&C.setSize(y,v)}},this.setEffects=function(y){A=y,b=A.length>0&&A[0].isRenderPass===!0;let v=o.width,S=o.height;A.length>0&&a===null&&(a=new hn(v,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(v,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&A.some(M=>M.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new bi(v,S),r===!0&&(c.format=Fi,c.type=Vs)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let M=0;M<A.length;M++){let w=A[M];w.setSize&&w.setSize(v,S),C&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(y,v){if(g||y.toneMapping===ci&&A.length===0)return!1;if(_=v,v!==null){let S=v.width,C=v.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return b===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=ci,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=m,g=!0;let v=performance.now(),S=(v-T)/1e3;T=v;let C=o,M=a;for(let w=0;w<A.length;w++){let R=A[w];R.enabled!==!1&&(R.render(y,M,C,S),R.needsSwap!==!1&&(C=M,M=M===a?l:a))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,h.defines={},At.getTransfer(p)===Gt&&(h.defines.SRGB_TRANSFER="");let w=ix[x];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(_),y.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var wd=new Bn,Ad=new bi(1,1),Ed=new uo(1),Cd=new so,Rd=new Ba,Pd=new co,sd=[],rd=[],od=new Float32Array(16),ad=new Float32Array(9),ld=new Float32Array(4);function Nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function cx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;ld.set(i),n.uniformMatrix2fv(this.addr,!1,ld),Sn(t,i)}}function ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;ad.set(i),n.uniformMatrix3fv(this.addr,!1,ad),Sn(t,i)}}function hx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;od.set(i),n.uniformMatrix4fv(this.addr,!1,od),Sn(t,i)}}function fx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function _x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function tc(n){return n.version===0&&(n.compareFunction=_u,n.needsUpdate=!0),n}function yx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tc(Ad):r=wd,t.setTexture2D(e||r,s)}function bx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rd,s)}function Mx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tc(Ed):r=Pd,t.setTextureCube(e||r,s)}function Sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cd,s)}function Tx(n){switch(n){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return ux;case 35676:return hx;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return vx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}function wx(n,e){n.uniform1fv(this.addr,e)}function Ax(n,e){let t=Nr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ex(n,e){let t=Nr(e,this.size,3);n.uniform3fv(this.addr,t)}function Cx(n,e){let t=Nr(e,this.size,4);n.uniform4fv(this.addr,t)}function Rx(n,e){let t=Nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Px(n,e){let t=Nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ix(n,e){let t=Nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lx(n,e){n.uniform1iv(this.addr,e)}function Dx(n,e){n.uniform2iv(this.addr,e)}function Nx(n,e){n.uniform3iv(this.addr,e)}function Ux(n,e){n.uniform4iv(this.addr,e)}function Fx(n,e){n.uniform1uiv(this.addr,e)}function Ox(n,e){n.uniform2uiv(this.addr,e)}function Bx(n,e){n.uniform3uiv(this.addr,e)}function zx(n,e){n.uniform4uiv(this.addr,e)}function Gx(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=tc(Ad):o=wd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function kx(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rd,r[o])}function Vx(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=tc(Ed):o=Pd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Hx(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cd,r[o])}function Wx(n){switch(n){case 5126:return wx;case 35664:return Ax;case 35665:return Ex;case 35666:return Cx;case 35674:return Rx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}var Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tx(t.type)}},Lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wx(t.type)}},Du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function cd(n,e){n.seq.push(e),n.map[e.id]=e}function Xx(n,e,t){let i=n.name,s=i.length;for(Cu.lastIndex=0;;){let r=Cu.exec(i),o=Cu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cd(t,c===void 0?new Iu(a,n,e):new Lu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Du(a),cd(t,h)),t=h}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Xx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ud(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var qx=37297,Yx=0;function Zx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var hd=new ut;function $x(n){At._getMatrix(hd,At.workingColorSpace,n);let e=`mat3( ${hd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case no:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zx(n.getShaderSource(e),a)}else return r}function Jx(n,e){let t=$x(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[nu]:"Linear",[iu]:"Reinhard",[su]:"Cineon",[ru]:"ACESFilmic",[au]:"AgX",[lu]:"Neutral",[ou]:"Custom"};function Kx(n,e){let t=jx[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new O;function Qx(){At.getLuminanceCoefficients(Jl);let n=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function t2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function n2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fo(n){return n!==""}function dd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(n){return n.replace(i2,s2)}function s2(n,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nu(t)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(n){return n.replace(r2,o2)}function o2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var a2={[Bs]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function l2(n){return a2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c2={[ms]:"ENVMAP_MODE_REFRACTION"};function u2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":c2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h2={[cl]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};function f2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":h2[n.combine]||"ENVMAP_BLENDING_NONE"}function d2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=l2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u2(t),h=f2(t),d=e2(t),f=t2(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),g.length>0&&(g+=`
`)):(x=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),g=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?vt.tonemapping_pars_fragment:"",t.toneMapping!==ci?Kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Jx("linearToOutputTexel",t.outputColorSpace),Qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Nu(o),o=dd(o,t),o=pd(o,t),a=Nu(a),a=dd(a,t),a=pd(a,t),o=md(o),a=md(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+o,A=m+g+a,b=ud(s,s.VERTEX_SHADER,_),T=ud(s,s.FRAGMENT_SHADER,A);s.attachShader(p,b),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(M){if(n.debug.checkShaderErrors){let w=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(T)||"",D=w.trim(),L=R.trim(),N=E.trim(),G=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,T);else{let z=fd(s,b,"vertex"),V=fd(s,T,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+D+`
`+z+`
`+V)}else D!==""?rt("WebGLProgram: Program Info Log:",D):(L===""||N==="")&&(B=!1);B&&(M.diagnostics={runnable:G,programLog:D,vertexShader:{log:L,prefix:x},fragmentShader:{log:N,prefix:g}})}s.deleteShader(b),s.deleteShader(T),v=new Ir(s,p),S=n2(s,p)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,qx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}var p2=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fu(e),t.set(e,i)),i}},Fu=class{constructor(e){this.id=p2++,this.code=e,this.usedTimes=0}};function m2(n){return n===gs||n===Do||n===No}function g2(n,e,t,i,s,r){let o=new ro,a=new Uu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,C,M,w,R){let E=M.fog,D=w.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?M.environment:null,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||L,N),B=d[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&rt("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ee=V!==void 0?V.length:0,he=0;D.morphAttributes.position!==void 0&&(he=1),D.morphAttributes.normal!==void 0&&(he=2),D.morphAttributes.color!==void 0&&(he=3);let Te,Q,fe,Ce;if(B){let Be=Bi[B];Te=Be.vertexShader,Q=Be.fragmentShader}else{Te=v.vertexShader,Q=v.fragmentShader;let Be=a.getVertexShaderStage(v),gt=a.getFragmentShaderStage(v);a.update(v,Be,gt),fe=Be.id,Ce=gt.id}let we=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Qe=w.isInstancedMesh===!0,Bt=w.isBatchedMesh===!0,ke=!!v.map,tt=!!v.matcap,St=!!G,ce=St&&G.isPMREMTexture===!0,Se=!!v.aoMap,be=!!v.lightMap,He=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,ct=!!v.displacementMap,Ze=!!v.emissiveMap,dt=!!v.metalnessMap,yt=!!v.roughnessMap,Ct=v.anisotropy>0,H=v.clearcoat>0,un=v.diffuseRoughness>0,$=v.dispersion>0,ne=v.retroreflectivity>0,q=v.iridescence>0,ge=v.sheen>0,xe=v.transmission>0,Fe=Ct&&!!v.anisotropyMap,F=H&&!!v.clearcoatMap,P=H&&!!v.clearcoatNormalMap,J=H&&!!v.clearcoatRoughnessMap,de=un&&!!v.diffuseRoughnessMap,le=q&&!!v.iridescenceMap,Ae=q&&!!v.iridescenceThicknessMap,Ie=ge&&!!v.sheenColorMap,re=ge&&!!v.sheenRoughnessMap,ae=!!v.specularMap,Ee=!!v.specularColorMap,Xe=!!v.specularIntensityMap,k=xe&&!!v.transmissionMap,ie=xe&&!!v.thicknessMap,pe=!!v.gradientMap,Me=!!v.alphaMap,Ue=v.alphaTest>0,Oe=!!v.alphaHash,at=!!v.extensions,me=ci;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(me=n.toneMapping);let pt=ce?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,je={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:Te,fragmentShader:Q,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:Ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:Bt,batchingColor:Bt&&w._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&w.instanceColor!==null,instancingMorph:Qe&&w.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ke,matcap:tt,envMap:St,envMapMode:St&&G.mapping,envMapPMREM:ce,envMapMaxLod:ce?pt.length-1:null,envMapSize:ce?pt[0].width:null,aoMap:Se,lightMap:be,bumpMap:He,normalMap:Re,displacementMap:ct,emissiveMap:Ze,normalMapObjectSpace:Re&&v.normalMapType===Nf,normalMapTangentSpace:Re&&v.normalMapType===Rr,packedNormalMap:Re&&v.normalMapType===Rr&&m2(v.normalMap.format),metalnessMap:dt,roughnessMap:yt,anisotropy:Ct,anisotropyMap:Fe,clearcoat:H,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:J,diffuseRoughness:un,diffuseRoughnessMap:de,dispersion:$,retroreflection:ne,iridescence:q,iridescenceMap:le,iridescenceThicknessMap:Ae,sheen:ge,sheenColorMap:Ie,sheenRoughnessMap:re,specularMap:ae,specularColorMap:Ee,specularIntensityMap:Xe,transmission:xe,transmissionMap:k,thicknessMap:ie,gradientMap:pe,opaque:v.transparent===!1&&v.blending===Er&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ue,alphaHash:Oe,combine:v.combine,mapUv:ke&&f(v.map.channel),aoMapUv:Se&&f(v.aoMap.channel),lightMapUv:be&&f(v.lightMap.channel),bumpMapUv:He&&f(v.bumpMap.channel),normalMapUv:Re&&f(v.normalMap.channel),displacementMapUv:ct&&f(v.displacementMap.channel),emissiveMapUv:Ze&&f(v.emissiveMap.channel),metalnessMapUv:dt&&f(v.metalnessMap.channel),roughnessMapUv:yt&&f(v.roughnessMap.channel),anisotropyMapUv:Fe&&f(v.anisotropyMap.channel),clearcoatMapUv:F&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(v.sheenRoughnessMap.channel),specularMapUv:ae&&f(v.specularMap.channel),specularColorMapUv:Ee&&f(v.specularColorMap.channel),specularIntensityMapUv:Xe&&f(v.specularIntensityMap.channel),transmissionMapUv:k&&f(v.transmissionMap.channel),thicknessMapUv:ie&&f(v.thicknessMap.channel),alphaMapUv:Me&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Re||Ct),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!D.attributes.uv&&(ke||Me),fog:!!E,useFog:v.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:ke&&v.map.isVideoTexture===!0&&At.getTransfer(v.map.colorSpace)===Gt,decodeVideoTextureEmissive:Ze&&v.emissiveMap.isVideoTexture===!0&&At.getTransfer(v.emissiveMap.colorSpace)===Gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ft,flipSided:v.side===pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:at&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&v.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let S=d[v.type],C;if(S){let M=Bi[S];C=jf.clone(M.uniforms)}else C=v.uniforms;return C}function A(v,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new d2(n,S,v,s),c.push(C),u.set(S,C)),C}function b(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:y}}function x2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function v2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,g,m){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function l(d,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let A=a(d,f,p,x,g,m);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,x,g,m){let _=a(d,f,p,x,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||v2),i.length>1&&i.sort(f||xd),s.length>1&&s.sort(f||xd)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function _2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new vd,n.set(i,[o])):s>=r.length?(o=new vd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function y2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ve};break;case"SpotLight":t={position:new O,direction:new O,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function b2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var M2=0;function S2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function T2(n){let e=new y2,t=b2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Rt,o=new Rt;function a(c){let u=0,h=0,d=0,f=0,p=0,x=0,g=0,m=0,_=0,A=0,b=0,T=0,y=0,v=0,S=0,C=0;c.sort(S2);for(let w=0,R=c.length;w<R;w++){let E=c[w],D=E.color,L=E.intensity,N=E.distance,G=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===gs?G=E.shadow.map.texture:G=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=D.r*L,h+=D.g*L,d+=D.b*L;else if(E.isSunLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,V=t.get(E);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=V,i.sunShadowMap[p]=G;let ee=z.getViewportCount();for(let he=0;he<ee;he++)i.sunShadowMatrix[x+he]=z.getMatrix(he),i.sunShadowCascade[x+he]=z._cascadeData[he];x+=ee,p++}i.sun[f]=B,f++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,V=t.get(E);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=E.shadow.matrix,T++}i.directional[g]=B,g++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(D).multiplyScalar(L),B.distance=N,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,i.spot[_]=B;let z=E.shadow;if(E.map&&(i.spotLightMap[S]=E.map,S++,z.updateMatrices(E),E.castShadow&&C++),i.spotLightMatrix[_]=z.matrix,E.castShadow){let V=t.get(E);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=G,v++}_++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(D).multiplyScalar(L),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),i.rectArea[A]=B,A++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let z=E.shadow,V=t.get(E);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=E.shadow.matrix,y++}i.point[m]=B,m++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(L),B.groundColor.copy(E.groundColor).multiplyScalar(L),i.hemi[b]=B,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let M=i.hash;(M.sunLength!==f||M.directionalLength!==g||M.pointLength!==m||M.spotLength!==_||M.rectAreaLength!==A||M.hemiLength!==b||M.numSunShadows!==p||M.numDirectionalShadows!==T||M.numPointShadows!==y||M.numSpotShadows!==v||M.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,M.sunLength=f,M.directionalLength=g,M.pointLength=m,M.spotLength=_,M.rectAreaLength=A,M.hemiLength=b,M.numSunShadows=p,M.numDirectionalShadows=T,M.numPointShadows=y,M.numSpotShadows=v,M.numSpotMaps=S,i.version=M2++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let b=c[_];if(b.isSunLight){let T=i.sun[h];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),h++}else if(b.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(b.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function _d(n){let e=new T2(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function w2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _d(n),e.set(s,[a])):r>=o.length?(a=new _d(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var A2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,C2=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],R2=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],yd=new Rt,Uo=new O,Ru=new O;function P2(n,e,t){let i=new cs,s=new se,r=new se,o=new Yt,a=new Ja,l=new ja,c={},u=t.maxTextureSize,h={[ps]:pn,[pn]:ps,[Ft]:Ft},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:A2,fragmentShader:E2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ht;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let m=this.type;this.render=function(y,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===hf&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let C=n.getRenderTarget(),M=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),R=n.state;R.setBlending(zs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let E=m!==this.type;E&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=y.length;D<L;D++){let N=y[D],G=N.shadow;if(G===void 0){rt("WebGLShadowMap:",N,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let B=G.getFrameExtents();s.multiply(B),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,G.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||E===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ar){if(N.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new hn(s.x,s.y,{format:gs,type:Jn,minFilter:On,magFilter:On,generateMipmaps:!1}),G.map.texture.name=N.name+".shadowMap",G.map.depthTexture=new bi(s.x,s.y,Vn),G.map.depthTexture.name=N.name+".shadowMapDepth",G.map.depthTexture.format=Di,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=$t,G.map.depthTexture.magFilter=$t}else N.isPointLight?(G.map=new Oo(s.x),G.map.depthTexture=new uo(s.x,$n)):(G.map=new hn(s.x,s.y),G.map.depthTexture=new bi(s.x,s.y,$n)),G.map.depthTexture.name=N.name+".shadowMap",G.map.depthTexture.format=Di,this.type===Bs?(G.map.depthTexture.compareFunction=z?vu:xu,G.map.depthTexture.minFilter=On,G.map.depthTexture.magFilter=On):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=$t,G.map.depthTexture.magFilter=$t);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let V=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();N.isPointLight!==!0&&G.updateMatrices(N,S);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let he=0;he<V;he++){let Te=G.getCamera(he);if(N.isPointLight){let Q=G.camera,fe=G.matrix,Ce=N.distance||Q.far;Ce!==Q.far&&(Q.far=Ce,Q.updateProjectionMatrix()),Uo.setFromMatrixPosition(N.matrixWorld),Q.position.copy(Uo),Ru.copy(Q.position),Ru.add(C2[he]),Q.up.copy(R2[he]),Q.lookAt(Ru),Q.updateMatrixWorld(),fe.makeTranslation(-Uo.x,-Uo.y,-Uo.z),yd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),G._frustum.setFromProjectionMatrix(yd,Q.coordinateSystem,Q.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,he),n.clear();else{he===0&&(n.setRenderTarget(G.map),n.clear());let Q=G.getViewport(he);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),R.viewport(o)}i=G.getFrustum(he),b(v,S,Te,N,ee,this.type)}G.isPointLightShadow!==!0&&this.type===Ar&&_(G,S),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(C,M,w)};function _(y,v){let S=e.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new hn(s.x,s.y,{format:gs,type:Jn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(v,null,S,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(v,null,S,f,x,null)}function A(y,v,S,C){let M=null,w=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(w!==void 0)M=w;else if(M=S.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=M.uuid,E=v.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let L=D[E];L===void 0&&(L=M.clone(),D[E]=L,v.addEventListener("dispose",T)),M=L}if(M.visible=v.visible,M.wireframe=v.wireframe,C===Ar?M.side=v.shadowSide!==null?v.shadowSide:v.side:M.side=v.shadowSide!==null?v.shadowSide:h[v.side],M.alphaMap=v.alphaMap,M.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,M.map=v.map,M.clipShadows=v.clipShadows,M.clippingPlanes=v.clippingPlanes,M.clipIntersection=v.clipIntersection,M.displacementMap=v.displacementMap,M.displacementScale=v.displacementScale,M.displacementBias=v.displacementBias,M.wireframeLinewidth=v.wireframeLinewidth,M.linewidth=v.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=n.properties.get(M);R.light=S}return M}function b(y,v,S,C,M,w){if(y.visible===!1)return;if(y.layers.test(M)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===Ar)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let D=e.update(y),L=y.material;if(Array.isArray(L)){let N=D.groups;for(let G=0,B=N.length;G<B;G++){let z=N[G],V=L[z.materialIndex];if(V&&V.visible){let ee=A(y,V,C,w);y.onBeforeShadow(n,y,v,S,D,ee,z),n.renderBufferDirect(S,null,D,ee,y,z),y.onAfterShadow(n,y,v,S,D,ee,z)}}}else if(L.visible){let N=A(y,L,C,w);y.onBeforeShadow(n,y,v,S,D,N,null),n.renderBufferDirect(S,null,D,N,y,null),y.onAfterShadow(n,y,v,S,D,N,null)}}let E=y.children;for(let D=0,L=E.length;D<L;D++)b(E[D],v,S,C,M,w)}function T(y){y.target.removeEventListener("dispose",T);for(let S in c){let C=c[S],M=y.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}}function I2(n,e){function t(){let k=!1,ie=new Yt,pe=null,Me=new Yt(0,0,0,0);return{setMask:function(Ue){pe!==Ue&&!k&&(n.colorMask(Ue,Ue,Ue,Ue),pe=Ue)},setLocked:function(Ue){k=Ue},setClear:function(Ue,Oe,at,me,pt){pt===!0&&(Ue*=me,Oe*=me,at*=me),ie.set(Ue,Oe,at,me),Me.equals(ie)===!1&&(n.clearColor(Ue,Oe,at,me),Me.copy(ie))},reset:function(){k=!1,pe=null,Me.set(-1,0,0,0)}}}function i(){let k=!1,ie=!1,pe=null,Me=null,Ue=null;return{setReversed:function(Oe){if(ie!==Oe){let at=e.get("EXT_clip_control");Oe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ie=Oe;let me=Ue;Ue=null,this.setClear(me)}},getReversed:function(){return ie},setTest:function(Oe){Oe?ue(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(Oe){pe!==Oe&&!k&&(n.depthMask(Oe),pe=Oe)},setFunc:function(Oe){if(ie&&(Oe=Xf[Oe]),Me!==Oe){switch(Oe){case Aa:n.depthFunc(n.NEVER);break;case Ea:n.depthFunc(n.ALWAYS);break;case Ca:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case Ra:n.depthFunc(n.EQUAL);break;case Pa:n.depthFunc(n.GEQUAL);break;case Ia:n.depthFunc(n.GREATER);break;case La:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Oe}},setLocked:function(Oe){k=Oe},setClear:function(Oe){Ue!==Oe&&(Ue=Oe,ie&&(Oe=1-Oe),n.clearDepth(Oe))},reset:function(){k=!1,pe=null,Me=null,Ue=null,ie=!1}}}function s(){let k=!1,ie=null,pe=null,Me=null,Ue=null,Oe=null,at=null,me=null,pt=null;return{setTest:function(je){k||(je?ue(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(je){ie!==je&&!k&&(n.stencilMask(je),ie=je)},setFunc:function(je,Be,gt){(pe!==je||Me!==Be||Ue!==gt)&&(n.stencilFunc(je,Be,gt),pe=je,Me=Be,Ue=gt)},setOp:function(je,Be,gt){(Oe!==je||at!==Be||me!==gt)&&(n.stencilOp(je,Be,gt),Oe=je,at=Be,me=gt)},setLocked:function(je){k=je},setClear:function(je){pt!==je&&(n.clearStencil(je),pt=je)},reset:function(){k=!1,ie=null,pe=null,Me=null,Ue=null,Oe=null,at=null,me=null,pt=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,A=null,b=null,T=null,y=null,v=null,S=new ve(0,0,0),C=0,M=!1,w=null,R=null,E=null,D=null,L=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,B=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=B>=2);let V=null,ee={},he=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),Q=new Yt().fromArray(he),fe=new Yt().fromArray(Te);function Ce(k,ie,pe,Me){let Ue=new Uint8Array(4),Oe=n.createTexture();n.bindTexture(k,Oe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let at=0;at<pe;at++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(ie+at,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Oe}let we={};we[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(pr),Re(!1),ct(jc),ue(n.CULL_FACE),be(zs);function ue(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function Qe(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Bt(k,ie){return k===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ie&&d[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),d[n.DRAW_FRAMEBUFFER]=ie,d[n.READ_FRAMEBUFFER]=ie,!0):d[k]===ie?!1:(n.bindFramebuffer(k,ie),d[k]=ie,!0)}function ke(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),d[k]||null}function tt(k,ie){let pe=p,Me=!1;if(k){pe=f.get(ie),pe===void 0&&(pe=[],f.set(ie,pe));let Ue=k.textures;if(pe.length!==Ue.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Oe=0,at=Ue.length;Oe<at;Oe++)pe[Oe]=n.COLOR_ATTACHMENT0+Oe;pe.length=Ue.length,Me=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(pe)}function St(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let ce={[Gs]:n.FUNC_ADD,[df]:n.FUNC_SUBTRACT,[pf]:n.FUNC_REVERSE_SUBTRACT};ce[mf]=n.MIN,ce[gf]=n.MAX;let Se={[xf]:n.ZERO,[vf]:n.ONE,[_f]:n.SRC_COLOR,[eu]:n.SRC_ALPHA,[wf]:n.SRC_ALPHA_SATURATE,[Sf]:n.DST_COLOR,[bf]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[tu]:n.ONE_MINUS_SRC_ALPHA,[Tf]:n.ONE_MINUS_DST_COLOR,[Mf]:n.ONE_MINUS_DST_ALPHA,[Af]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[Cf]:n.CONSTANT_ALPHA,[Rf]:n.ONE_MINUS_CONSTANT_ALPHA};function be(k,ie,pe,Me,Ue,Oe,at,me,pt,je){if(k===zs){g===!0&&(Qe(n.BLEND),g=!1);return}if(g===!1&&(ue(n.BLEND),g=!0),k!==ff){if(k!==m||je!==M){if((_!==Gs||T!==Gs)&&(n.blendEquation(n.FUNC_ADD),_=Gs,T=Gs),je)switch(k){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",k);break}else switch(k){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",k);break}A=null,b=null,y=null,v=null,S.set(0,0,0),C=0,m=k,M=je}return}Ue=Ue||ie,Oe=Oe||pe,at=at||Me,(ie!==_||Ue!==T)&&(n.blendEquationSeparate(ce[ie],ce[Ue]),_=ie,T=Ue),(pe!==A||Me!==b||Oe!==y||at!==v)&&(n.blendFuncSeparate(Se[pe],Se[Me],Se[Oe],Se[at]),A=pe,b=Me,y=Oe,v=at),(me.equals(S)===!1||pt!==C)&&(n.blendColor(me.r,me.g,me.b,pt),S.copy(me),C=pt),m=k,M=!1}function He(k,ie){k.side===Ft?Qe(n.CULL_FACE):ue(n.CULL_FACE);let pe=k.side===pn;ie&&(pe=!pe),Re(pe),k.blending===Er&&k.transparent===!1?be(zs):be(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Me=k.stencilWrite;a.setTest(Me),Me&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(k){w!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),w=k)}function ct(k){k!==cf?(ue(n.CULL_FACE),k!==R&&(k===jc?n.cullFace(n.BACK):k===uf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),R=k}function Ze(k){k!==E&&(G&&n.lineWidth(k),E=k)}function dt(k,ie,pe){k?(ue(n.POLYGON_OFFSET_FILL),(D!==ie||L!==pe)&&(D=ie,L=pe,o.getReversed()&&(ie=-ie,pe=-pe),n.polygonOffset(ie,pe))):Qe(n.POLYGON_OFFSET_FILL)}function yt(k){k?ue(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function Ct(k){k===void 0&&(k=n.TEXTURE0+N-1),V!==k&&(n.activeTexture(k),V=k)}function H(k,ie,pe){pe===void 0&&(V===null?pe=n.TEXTURE0+N-1:pe=V);let Me=ee[pe];Me===void 0&&(Me={type:void 0,texture:void 0},ee[pe]=Me),(Me.type!==k||Me.texture!==ie)&&(V!==pe&&(n.activeTexture(pe),V=pe),n.bindTexture(k,ie||we[k]),Me.type=k,Me.texture=ie)}function un(){let k=ee[V];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function $(){try{n.compressedTexImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function q(){try{n.texSubImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function ge(){try{n.texSubImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function xe(){try{n.compressedTexSubImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function F(){try{n.texStorage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function P(){try{n.texStorage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function J(){try{n.texImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function de(){try{n.texImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function le(k){return h[k]!==void 0?h[k]:n.getParameter(k)}function Ae(k,ie){h[k]!==ie&&(n.pixelStorei(k,ie),h[k]=ie)}function Ie(k){Q.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Q.copy(k))}function re(k){fe.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),fe.copy(k))}function ae(k,ie){let pe=c.get(ie);pe===void 0&&(pe=new WeakMap,c.set(ie,pe));let Me=pe.get(k);Me===void 0&&(Me=n.getUniformBlockIndex(ie,k.name),n.uniformBlockBinding(ie,Me,Me),pe.set(k,Me))}function Ee(k,ie,pe){let Ue=c.get(ie).get(k);l[Ue]!==pe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ue,pe),l[Ue]=pe)}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,ee={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,A=null,b=null,T=null,y=null,v=null,S=new ve(0,0,0),C=0,M=!1,w=null,R=null,E=null,D=null,L=null,Q.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Qe,bindFramebuffer:Bt,getBoundFramebuffer:ke,drawBuffers:tt,useProgram:St,setBlending:be,setMaterial:He,setFlipSided:Re,setCullFace:ct,setLineWidth:Ze,setPolygonOffset:dt,setScissorTest:yt,activeTexture:Ct,bindTexture:H,unbindTexture:un,compressedTexImage2D:$,compressedTexImage3D:ne,texImage2D:J,texImage3D:de,pixelStorei:Ae,getParameter:le,updateUBOMapping:ae,uniformBlockBinding:Ee,texStorage2D:F,texStorage3D:P,texSubImage2D:q,texSubImage3D:ge,compressedTexSubImage2D:xe,compressedTexSubImage3D:Fe,scissor:Ie,viewport:re,reset:Xe}}function L2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(F=>p.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,P){return g?new OffscreenCanvas(F,P):io("canvas")}function _(F,P,J){let de=1,le=Fe(F);if((le.width>J||le.height>J)&&(de=J/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ae=Math.floor(de*le.width),Ie=Math.floor(de*le.height);d===void 0&&(d=m(Ae,Ie));let re=P?m(Ae,Ie):d;return re.width=Ae,re.height=Ie,re.getContext("2d").drawImage(F,0,0,Ae,Ie),rt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Ae+"x"+Ie+")."),re}else return"data"in F&&rt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function A(F){return F.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function b(F){n.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,P,J,de,le,Ae=!1){if(F!==null){if(n[F]!==void 0)return n[F];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ie;de&&(Ie=e.get("EXT_texture_norm16"),Ie||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=P;if(P===n.RED&&(J===n.FLOAT&&(re=n.R32F),J===n.HALF_FLOAT&&(re=n.R16F),J===n.UNSIGNED_BYTE&&(re=n.R8),J===n.UNSIGNED_SHORT&&Ie&&(re=Ie.R16_EXT),J===n.SHORT&&Ie&&(re=Ie.R16_SNORM_EXT)),P===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.R8UI),J===n.UNSIGNED_SHORT&&(re=n.R16UI),J===n.UNSIGNED_INT&&(re=n.R32UI),J===n.BYTE&&(re=n.R8I),J===n.SHORT&&(re=n.R16I),J===n.INT&&(re=n.R32I)),P===n.RG&&(J===n.FLOAT&&(re=n.RG32F),J===n.HALF_FLOAT&&(re=n.RG16F),J===n.UNSIGNED_BYTE&&(re=n.RG8),J===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RG16_EXT),J===n.SHORT&&Ie&&(re=Ie.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RG8UI),J===n.UNSIGNED_SHORT&&(re=n.RG16UI),J===n.UNSIGNED_INT&&(re=n.RG32UI),J===n.BYTE&&(re=n.RG8I),J===n.SHORT&&(re=n.RG16I),J===n.INT&&(re=n.RG32I)),P===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RGB8UI),J===n.UNSIGNED_SHORT&&(re=n.RGB16UI),J===n.UNSIGNED_INT&&(re=n.RGB32UI),J===n.BYTE&&(re=n.RGB8I),J===n.SHORT&&(re=n.RGB16I),J===n.INT&&(re=n.RGB32I)),P===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),J===n.UNSIGNED_INT&&(re=n.RGBA32UI),J===n.BYTE&&(re=n.RGBA8I),J===n.SHORT&&(re=n.RGBA16I),J===n.INT&&(re=n.RGBA32I)),P===n.RGB&&(J===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RGB16_EXT),J===n.SHORT&&Ie&&(re=Ie.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),P===n.RGBA){let ae=Ae?no:At.getTransfer(le);J===n.FLOAT&&(re=n.RGBA32F),J===n.HALF_FLOAT&&(re=n.RGBA16F),J===n.UNSIGNED_BYTE&&(re=ae===Gt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RGBA16_EXT),J===n.SHORT&&Ie&&(re=Ie.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(F,P){let J;return F?P===null||P===$n||P===Vs?J=n.DEPTH24_STENCIL8:P===Vn?J=n.DEPTH32F_STENCIL8:P===Cr&&(J=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===$n||P===Vs?J=n.DEPTH_COMPONENT24:P===Vn?J=n.DEPTH_COMPONENT32F:P===Cr&&(J=n.DEPTH_COMPONENT16),J}function S(F,P){return A(F)===!0||F.isFramebufferTexture&&F.minFilter!==$t&&F.minFilter!==On?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function C(F){let P=new WeakRef(F);i.get(F).__ref=P,p.add(P),x.register(F,P,P)}function M(F){let P=i.get(F).__ref;P!==void 0&&(p.delete(P),x.unregister(P))}function w(F){E(F.target)}function R(F){D(F.target)}function E(F){F.removeEventListener("dispose",w),M(F),N(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function D(F){F.removeEventListener("dispose",R),M(F),B(F)}function L(){for(let F of p){let P=F.deref();P!==void 0&&(P.isRenderTarget===!0?D(P):E(P))}p.clear(),h.clear()}function N(F){let P=i.get(F);if(P.__webglInit===void 0)return;let J=F.source,de=f.get(J);if(de){let le=de[P.__cacheKey];le.usedTimes--,le.usedTimes===0&&G(F),Object.keys(de).length===0&&f.delete(J)}i.remove(F)}function G(F){let P=i.get(F);n.deleteTexture(P.__webglTexture);let J=F.source,de=f.get(J);delete de[P.__cacheKey],o.memory.textures--}function B(F){let P=i.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();let J=F.depthTexture;if(J&&J.renderTarget===F&&E(J),F.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(P.__webglFramebuffer[le]))for(let Ae=0;Ae<P.__webglFramebuffer[le].length;Ae++)n.deleteFramebuffer(P.__webglFramebuffer[le][Ae]);else n.deleteFramebuffer(P.__webglFramebuffer[le]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[le])}else{if(Array.isArray(P.__webglFramebuffer))for(let le=0;le<P.__webglFramebuffer.length;le++)n.deleteFramebuffer(P.__webglFramebuffer[le]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let le=0;le<P.__webglColorRenderbuffer.length;le++)P.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[le]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let de=F.textures;for(let le=0,Ae=de.length;le<Ae;le++){let Ie=i.get(de[le]);Ie.__webglTexture&&(n.deleteTexture(Ie.__webglTexture),o.memory.textures--),i.remove(de[le])}i.remove(F)}let z=0;function V(){z=0}function ee(){return z}function he(F){z=F}function Te(){let F=z;return F>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,F}function Q(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function fe(F,P){let J=i.get(F);if(F.isVideoTexture&&ge(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&J.__version!==F.version){let de=F.image;if(de===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(J,F,P);return}}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+P)}function Ce(F,P){let J=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){be(J,F,P);return}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+P)}function we(F,P){let J=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){be(J,F,P);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+P)}function ue(F,P){let J=i.get(F);if(F.version>0&&J.__version!==F.version){He(J,F,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+P)}let Qe={[Ln]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Da]:n.MIRRORED_REPEAT},Bt={[$t]:n.NEAREST,[ul]:n.NEAREST_MIPMAP_NEAREST,[uu]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[Lf]:n.LINEAR_MIPMAP_NEAREST,[ks]:n.LINEAR_MIPMAP_LINEAR},ke={[Ff]:n.NEVER,[_u]:n.ALWAYS,[Of]:n.LESS,[xu]:n.LEQUAL,[Bf]:n.EQUAL,[vu]:n.GEQUAL,[zf]:n.GREATER,[Gf]:n.NOTEQUAL};function tt(F,P){let J=P.magFilter,de=P.minFilter;if(P.type===Vn&&P.format!==Di&&P.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((J!==$t||de!==$t&&de!==ul)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=$t,de=de!==$t&&de!==On&&P.mipmaps.length>0?ul:$t),n.texParameteri(F,n.TEXTURE_WRAP_S,Qe[P.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Qe[P.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Qe[P.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Bt[J]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Bt[de]),P.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,ke[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===$t||P.minFilter!==uu&&P.minFilter!==ks||P.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function St(F,P){let J=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",w),C(P));let de=P.source,le=f.get(de);le===void 0&&(le={},f.set(de,le));let Ae=Q(P);if(Ae!==F.__cacheKey){le[Ae]===void 0&&(le[Ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),le[Ae].usedTimes++;let Ie=le[F.__cacheKey];Ie!==void 0&&(le[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&G(P)),F.__cacheKey=Ae,F.__webglTexture=le[Ae].texture}return J}function ce(F,P,J){return Math.floor(Math.floor(F/J)/P)}function Se(F,P,J,de){let Ae=F.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,J,de,P.data);else{Ae.sort((Xe,k)=>Xe.start-k.start);let Ie=0;for(let Xe=1;Xe<Ae.length;Xe++){let k=Ae[Ie],ie=Ae[Xe],pe=k.start+k.count,Me=ce(ie.start,P.width,4),Ue=ce(k.start,P.width,4);ie.start<=pe+1&&Me===Ue&&ce(ie.start+ie.count-1,P.width,4)===Me?k.count=Math.max(k.count,ie.start+ie.count-k.start):(++Ie,Ae[Ie]=ie)}Ae.length=Ie+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Xe=0,k=Ae.length;Xe<k;Xe++){let ie=Ae[Xe],pe=Math.floor(ie.start/4),Me=Math.ceil(ie.count/4),Ue=pe%P.width,Oe=Math.floor(pe/P.width),at=Me,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,Ue,Oe,at,me,J,de,P.data)}F.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function be(F,P,J){let de=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(de=n.TEXTURE_3D);let le=St(F,P),Ae=P.source;t.bindTexture(de,F.__webglTexture,n.TEXTURE0+J);let Ie=i.get(Ae);if(Ae.version!==Ie.__version||le===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let me=At.getPrimaries(At.workingColorSpace),pt=P.colorSpace===Ji?null:At.getPrimaries(P.colorSpace),je=P.colorSpace===Ji||me===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let ae=_(P.image,!1,s.maxTextureSize);ae=xe(P,ae);let Ee=r.convert(P.format,P.colorSpace),Xe=r.convert(P.type),k=y(P.internalFormat,Ee,Xe,P.normalized,P.colorSpace,P.isVideoTexture);tt(de,P);let ie,pe=P.mipmaps,Me=P.isVideoTexture!==!0,Ue=Ie.__version===void 0||le===!0,Oe=Ae.dataReady,at=S(P,ae);if(P.isDepthTexture)k=v(P.format===Fi,P.type),Ue&&(Me?t.texStorage2D(n.TEXTURE_2D,1,k,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,k,ae.width,ae.height,0,Ee,Xe,null));else if(P.isDataTexture)if(pe.length>0){Me&&Ue&&t.texStorage2D(n.TEXTURE_2D,at,k,pe[0].width,pe[0].height);for(let me=0,pt=pe.length;me<pt;me++)ie=pe[me],Me?Oe&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ie.width,ie.height,Ee,Xe,ie.data):t.texImage2D(n.TEXTURE_2D,me,k,ie.width,ie.height,0,Ee,Xe,ie.data);P.generateMipmaps=!1}else Me?(Ue&&t.texStorage2D(n.TEXTURE_2D,at,k,ae.width,ae.height),Oe&&Se(P,ae,Ee,Xe)):t.texImage2D(n.TEXTURE_2D,0,k,ae.width,ae.height,0,Ee,Xe,ae.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Me&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,k,pe[0].width,pe[0].height,ae.depth);for(let me=0,pt=pe.length;me<pt;me++)if(ie=pe[me],P.format!==Ti)if(Ee!==null)if(Me){if(Oe)if(P.layerUpdates.size>0){let je=Eu(ie.width,ie.height,P.format,P.type);for(let Be of P.layerUpdates){let gt=ie.data.subarray(Be*je/ie.data.BYTES_PER_ELEMENT,(Be+1)*je/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Be,ie.width,ie.height,1,Ee,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ae.depth,Ee,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,k,ie.width,ie.height,ae.depth,0,ie.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ae.depth,Ee,Xe,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,k,ie.width,ie.height,ae.depth,0,Ee,Xe,ie.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Me&&Ue&&t.texStorage2D(n.TEXTURE_2D,at,k,pe[0].width,pe[0].height);for(let me=0,pt=pe.length;me<pt;me++)ie=pe[me],P.format!==Ti?Ee!==null?Me?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,ie.width,ie.height,Ee,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,me,k,ie.width,ie.height,0,ie.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Oe&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ie.width,ie.height,Ee,Xe,ie.data):t.texImage2D(n.TEXTURE_2D,me,k,ie.width,ie.height,0,Ee,Xe,ie.data)}else if(P.isDataArrayTexture)if(Me){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,k,ae.width,ae.height,ae.depth),Oe)if(P.layerUpdates.size>0){let me=Eu(ae.width,ae.height,P.format,P.type);for(let pt of P.layerUpdates){let je=ae.data.subarray(pt*me/ae.data.BYTES_PER_ELEMENT,(pt+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,ae.width,ae.height,1,Ee,Xe,je)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ee,Xe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,ae.width,ae.height,ae.depth,0,Ee,Xe,ae.data);else if(P.isData3DTexture)Me?(Ue&&t.texStorage3D(n.TEXTURE_3D,at,k,ae.width,ae.height,ae.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ee,Xe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,k,ae.width,ae.height,ae.depth,0,Ee,Xe,ae.data);else if(P.isFramebufferTexture){if(Ue)if(Me)t.texStorage2D(n.TEXTURE_2D,at,k,ae.width,ae.height);else{let me=ae.width,pt=ae.height;for(let je=0;je<at;je++)t.texImage2D(n.TEXTURE_2D,je,k,me,pt,0,Ee,Xe,null),me>>=1,pt>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let me=n.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==me){me.appendChild(ae),h.add(P),me.onpaint=gt=>{let mn=gt.changedElements;for(let di of h)mn.includes(di.image)&&(di.needsUpdate=!0)},me.requestPaint();return}let pt;try{pt=me.getElementImageDefaultSize(ae)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;me.requestPaint();return}let je=Math.ceil(pt.width),Be=Math.ceil(pt.height);if(je===0||Be===0)return;(Ue||F.__width!==je||F.__height!==Be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,Be,0,n.RGBA,n.UNSIGNED_BYTE,null),F.__width=je,F.__height=Be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:je,height:Be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(Me&&Ue){let me=Fe(pe[0]);t.texStorage2D(n.TEXTURE_2D,at,k,me.width,me.height)}for(let me=0,pt=pe.length;me<pt;me++)ie=pe[me],Me?Oe&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ee,Xe,ie):t.texImage2D(n.TEXTURE_2D,me,k,Ee,Xe,ie);P.generateMipmaps=!1}else if(Me){if(Ue){let me=Fe(ae);t.texStorage2D(n.TEXTURE_2D,at,k,me.width,me.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Xe,ae)}else t.texImage2D(n.TEXTURE_2D,0,k,Ee,Xe,ae);A(P)&&P.mipmapsAutoUpdate===!0&&b(de),Ie.__version=Ae.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function He(F,P,J){if(P.image.length!==6)return;let de=St(F,P),le=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+J);let Ae=i.get(le);if(le.version!==Ae.__version||de===!0){t.activeTexture(n.TEXTURE0+J);let Ie=At.getPrimaries(At.workingColorSpace),re=P.colorSpace===Ji?null:At.getPrimaries(P.colorSpace),ae=P.colorSpace===Ji||Ie===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ee=P.isCompressedTexture||P.image[0].isCompressedTexture,Xe=P.image[0]&&P.image[0].isDataTexture,k=[];for(let Be=0;Be<6;Be++)!Ee&&!Xe?k[Be]=_(P.image[Be],!0,s.maxCubemapSize):k[Be]=Xe?P.image[Be].image:P.image[Be],k[Be]=xe(P,k[Be]);let ie=k[0],pe=r.convert(P.format,P.colorSpace),Me=r.convert(P.type),Ue=y(P.internalFormat,pe,Me,P.normalized,P.colorSpace),Oe=P.isVideoTexture!==!0,at=Ae.__version===void 0||de===!0,me=le.dataReady,pt=S(P,ie);tt(n.TEXTURE_CUBE_MAP,P);let je;if(P.isDepthTexture){if(Ue=v(P.format===Fi,P.type),at)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ue,ie.width,ie.height);else for(let Be=0;Be<6;Be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,ie.width,ie.height,0,pe,Me,null)}else if(Ee){Oe&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Ue,ie.width,ie.height);for(let Be=0;Be<6;Be++){je=k[Be].mipmaps;for(let gt=0;gt<je.length;gt++){let mn=je[gt];P.format!==Ti?pe!==null?Oe?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,0,0,mn.width,mn.height,pe,mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,Ue,mn.width,mn.height,0,mn.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,0,0,mn.width,mn.height,pe,Me,mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,Ue,mn.width,mn.height,0,pe,Me,mn.data)}}}else{if(je=P.mipmaps,Oe&&at){je.length>0&&pt++;let Be=Fe(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Ue,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Xe){Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,k[Be].width,k[Be].height,pe,Me,k[Be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,k[Be].width,k[Be].height,0,pe,Me,k[Be].data);for(let gt=0;gt<je.length;gt++){let di=je[gt].image[Be].image;Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,0,0,di.width,di.height,pe,Me,di.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,Ue,di.width,di.height,0,pe,Me,di.data)}}else{Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,pe,Me,k[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,pe,Me,k[Be]);for(let gt=0;gt<je.length;gt++){let mn=je[gt];Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,0,0,pe,Me,mn.image[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,Ue,pe,Me,mn.image[Be])}}}A(P)&&P.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Ae.__version=le.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Re(F,P,J,de,le,Ae){let Ie=r.convert(J.format,J.colorSpace),re=r.convert(J.type),ae=y(J.internalFormat,Ie,re,J.normalized,J.colorSpace),Ee=i.get(P),Xe=i.get(J);if(Xe.__renderTarget=P,!Ee.__hasExternalTextures){let k=Math.max(1,P.width>>Ae),ie=Math.max(1,P.height>>Ae);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,Ae,ae,k,ie,P.depth,0,Ie,re,null):t.texImage2D(le,Ae,ae,k,ie,0,Ie,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),q(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,le,Xe.__webglTexture,0,ne(P)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,le,Xe.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(F,P,J){if(n.bindRenderbuffer(n.RENDERBUFFER,F),P.depthBuffer){let de=P.depthTexture,le=de&&de.isDepthTexture?de.type:null,Ae=v(P.stencilBuffer,le),Ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;q(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne(P),Ae,P.width,P.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne(P),Ae,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,F)}else{let de=P.textures;for(let le=0;le<de.length;le++){let Ae=de[le],Ie=r.convert(Ae.format,Ae.colorSpace),re=r.convert(Ae.type),ae=y(Ae.internalFormat,Ie,re,Ae.normalized,Ae.colorSpace);q(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne(P),ae,P.width,P.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne(P),ae,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ae,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ze(F,P,J){let de=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(P.depthTexture);le.__renderTarget=P;let Ae=de?P.depthTexture.image[0]:P.depthTexture.image;(!le.__webglTexture||Ae.width!==P.width||Ae.height!==P.height)&&(Ae.width=P.width,Ae.height=P.height,P.depthTexture.needsUpdate=!0),de?ue(P.depthTexture,0):fe(P.depthTexture,0);let Ie=le.__webglTexture,re=ne(P),ae=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Ee=P.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===Di)q(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ae,Ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ae,Ie,0);else if(P.depthTexture.format===Fi)q(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ae,Ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ae,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(F){let P=i.get(F),J=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let de=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),de){let le=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),P.__depthDisposeCallback=le}P.__boundDepthTexture=de}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if(J)for(let de=0;de<6;de++)Ze(P.__webglFramebuffer[de],F,de);else F.texture.mipmaps.length>0?Ze(P.__webglFramebuffer[0],F,0):Ze(P.__webglFramebuffer,F,0);else if(J){P.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[de]),P.__webglDepthbuffer[de]===void 0)P.__webglDepthbuffer[de]=n.createRenderbuffer(),ct(P.__webglDepthbuffer[de],F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=P.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Ae)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ct(P.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(F,P,J){let de=i.get(F);P!==void 0&&Re(de.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&dt(F)}function Ct(F){let P=F.texture,J=i.get(F),de=i.get(P);F.addEventListener("dispose",R),C(F);let le=F.textures,Ae=F.isWebGLCubeRenderTarget===!0,Ie=le.length>1;if(Ie||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=P.version,o.memory.textures++),Ae){J.__webglFramebuffer=[];for(let re=0;re<6;re++)if(P.mipmaps.length>0){J.__webglFramebuffer[re]=[];for(let ae=0;ae<P.mipmaps.length;ae++)J.__webglFramebuffer[re][ae]=n.createFramebuffer()}else J.__webglFramebuffer[re]=n.createFramebuffer()}else{if(P.mipmaps.length>0){J.__webglFramebuffer=[];for(let re=0;re<P.mipmaps.length;re++)J.__webglFramebuffer[re]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let re=0,ae=le.length;re<ae;re++){let Ee=i.get(le[re]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&q(F)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let re=0;re<le.length;re++){let ae=le[re];J.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[re]);let Ee=r.convert(ae.format,ae.colorSpace),Xe=r.convert(ae.type),k=y(ae.internalFormat,Ee,Xe,ae.normalized,ae.colorSpace,F.isXRRenderTarget===!0),ie=ne(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,k,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,J.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(J.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),tt(n.TEXTURE_CUBE_MAP,P);for(let re=0;re<6;re++)if(P.mipmaps.length>0)for(let ae=0;ae<P.mipmaps.length;ae++)Re(J.__webglFramebuffer[re][ae],F,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else Re(J.__webglFramebuffer[re],F,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);A(P)?b(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let re=0,ae=le.length;re<ae;re++){let Ee=le[re],Xe=i.get(Ee),k=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(k=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,Xe.__webglTexture),tt(k,Ee),Re(J.__webglFramebuffer,F,Ee,n.COLOR_ATTACHMENT0+re,k,0),A(Ee)&&b(k)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(re=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,de.__webglTexture),tt(re,P),P.mipmaps.length>0)for(let ae=0;ae<P.mipmaps.length;ae++)Re(J.__webglFramebuffer[ae],F,P,n.COLOR_ATTACHMENT0,re,ae);else Re(J.__webglFramebuffer,F,P,n.COLOR_ATTACHMENT0,re,0);A(P)?b(re):P.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&dt(F)}function H(F){let P=F.textures;for(let J=0,de=P.length;J<de;J++){let le=P[J];if(A(le)&&le.mipmapsAutoUpdate===!0){let Ae=T(F),Ie=i.get(le).__webglTexture;t.bindTexture(Ae,Ie),b(Ae),t.unbindTexture()}}}let un=[];function $(F){if(F.samples>0){if(q(F)===!1){let P=F.textures,J=F.width,de=F.height,le=n.COLOR_BUFFER_BIT,Ae=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(F),re=P.length>1;if(re)for(let Ee=0;Ee<P.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ee=0;Ee<P.length;Ee++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let Xe=i.get(P[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,J,de,0,0,J,de,le,n.NEAREST),l===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+Ee),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&un.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Ee=0;Ee<P.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let Xe=i.get(P[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let P=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function ne(F){return Math.min(s.maxSamples,F.samples)}function q(F){let P=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ge(F){let P=o.render.frame;u.get(F)!==P&&(u.set(F,P),F.update())}function xe(F,P){let J=F.colorSpace,de=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||J!==Cs&&J!==Ji&&(At.getTransfer(J)===Gt?(de!==Ti||le!==kn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",J)),P}function Fe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=V,this.getTextureUnits=ee,this.setTextureUnits=he,this.setTexture2D=fe,this.setTexture2DArray=Ce,this.setTexture3D=we,this.setTextureCube=ue,this.rebindTextures=yt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=q,this.dispose=L}function D2(n,e){function t(i,s=Ji){let r,o=At.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hu)return n.BYTE;if(i===fu)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===hl)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===mu)return n.ALPHA;if(i===gu)return n.RGB;if(i===Ti)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===pl)return n.RED;if(i===ml)return n.RED_INTEGER;if(i===gs)return n.RG;if(i===gl)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===Ro||i===Po||i===Io||i===Lo)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===_l||i===yl||i===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===Sl||i===Tl||i===wl||i===Al||i===Do||i===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===Sl)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wl)return r.COMPRESSED_R11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return r.COMPRESSED_RG11_EAC;if(i===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cl||i===Rl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===Gl||i===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Hl||i===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vl)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===ql||i===No||i===Yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var N2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U2=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zn({vertexShader:N2,fragmentShader:U2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Pt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Ni{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Ou,m={},_=t.getContextAttributes(),A=null,b=null,T=[],y=[],v=new se,S=null,C=null,M=new Pn;M.viewport=new Yt;let w=new Pn;w.viewport=new Yt;let R=[M,w],E=new ll,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let fe=T[Q];return fe===void 0&&(fe=new vr,T[Q]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Q){let fe=T[Q];return fe===void 0&&(fe=new vr,T[Q]=fe),fe.getGripSpace()},this.getHand=function(Q){let fe=T[Q];return fe===void 0&&(fe=new vr,T[Q]=fe),fe.getHandSpace()};function N(Q){let fe=y.indexOf(Q.inputSource);if(fe===-1)return;let Ce=T[fe];Ce!==void 0&&(Ce.update(Q.inputSource,Q.frame,c||o),Ce.dispatchEvent({type:Q.type,data:Q.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",B);for(let Q=0;Q<T.length;Q++){let fe=y[Q];fe!==null&&(y[Q]=null,T[Q].disconnect(fe))}D=null,L=null,g.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(A),f=null,d=null,h=null,s=null,b=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),C!==null){let Q=C.camera;Q.fov=C.fov,Q.zoom=C.zoom,Q.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,we=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=_.stencil?Fi:Di,we=_.stencil?Vs:$n);let Qe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new hn(d.textureWidth,d.textureHeight,{format:Ti,type:kn,depthTexture:new bi(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new hn(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Q){for(let fe=0;fe<Q.removed.length;fe++){let Ce=Q.removed[fe],we=y.indexOf(Ce);we>=0&&(y[we]=null,T[we].disconnect(Ce))}for(let fe=0;fe<Q.added.length;fe++){let Ce=Q.added[fe],we=y.indexOf(Ce);if(we===-1){for(let Qe=0;Qe<T.length;Qe++)if(Qe>=y.length){y.push(Ce),we=Qe;break}else if(y[Qe]===null){y[Qe]=Ce,we=Qe;break}if(we===-1)break}let ue=T[we];ue&&ue.connect(Ce)}}function z(Q,fe){fe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(fe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let fe=Q.near,Ce=Q.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),E.near=w.near=M.near=fe,E.far=w.far=M.far=Ce,(D!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,L=E.far),E.layers.mask=Q.layers.mask|6,M.layers.mask=E.layers.mask&-5,w.layers.mask=E.layers.mask&-3;let we=Q.parent,ue=E.cameras;z(E,we);for(let Qe=0;Qe<ue.length;Qe++)z(ue[Qe],we);E.projectionMatrix.copy(M.projectionMatrix),E.projectionMatrixInverse.copy(M.projectionMatrixInverse),C===null&&Q.isPerspectiveCamera&&(C={camera:Q,fov:Q.fov,zoom:Q.zoom}),V(Q,E,we)};function V(Q,fe,Ce){Ce===null?Q.matrix.copy(fe.matrixWorld):(Q.matrix.copy(Ce.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(fe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(fe.projectionMatrix),Q.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ua*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(Q){return m[Q]};let ee=null;function he(Q,fe){if(u=fe.getViewerPose(c||o),p=fe,u!==null){let Ce=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let we=!1;Ce.length!==E.cameras.length&&(E.cameras.length=0,we=!0);for(let ke=0;ke<Ce.length;ke++){let tt=Ce[ke],St=null;if(f!==null)St=f.getViewport(tt);else{let Se=h.getViewSubImage(d,tt);St=Se.viewport,ke===0&&(e.setRenderTargetTextures(b,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(b))}let ce=R[ke];ce===void 0&&(ce=new Pn,ce.layers.enable(ke),ce.viewport=new Yt,R[ke]=ce),ce.matrix.fromArray(tt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(tt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(St.x,St.y,St.width,St.height),ke===0&&(E.matrix.copy(ce.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),we===!0&&E.cameras.push(ce)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let ke=h.getDepthInformation(Ce[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let ke=0;ke<Ce.length;ke++){let tt=Ce[ke].camera;if(tt){let St=m[tt];St||(St=new ho,m[tt]=St);let ce=h.getCameraImage(tt);St.sourceTexture=ce}}}}for(let Ce=0;Ce<T.length;Ce++){let we=y[Ce],ue=T[Ce];we!==null&&ue!==void 0&&ue.update(we,fe,c||o)}ee&&ee(Q,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Te=new bd;Te.setAnimationLoop(he),this.setAnimationLoop=function(Q){ee=Q},this.dispose=function(){}}},F2=new Rt,Id=new ut;Id.set(-1,0,0,0,1,0,0,0,1);function O2(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Tu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),A=_.envMap,b=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(F2.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Id),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B2(n,e,t,i){let s={},r={};function o(_,A){let b=A.program;i.uniformBlockBinding(_,b,s[_.id])}function a(_,A){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));let T=A.program;i.updateUBOMapping(_,T);let y=e.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let A=n.createBuffer(),b=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],b=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,v=b.length;y<v;y++){let S=b[y];if(Array.isArray(S))for(let C=0,M=S.length;C<M;C++)u(S[C],y,C,T);else u(S,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,A,b,T){if(d(_,A,b,T)===!0){let y=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let M=v[C],w=x(M,!0);h(M,_.__data,S),S+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,_.__data)}}function h(_,A,b){typeof _=="number"||typeof _=="boolean"?A[b]=_:_.isMatrix3?(A[b]=_.elements[0],A[b+1]=_.elements[1],A[b+2]=_.elements[2],A[b+3]=0,A[b+4]=_.elements[3],A[b+5]=_.elements[4],A[b+6]=_.elements[5],A[b+7]=0,A[b+8]=_.elements[6],A[b+9]=_.elements[7],A[b+10]=_.elements[8],A[b+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-b),b):_.toArray(A,b)}function d(_,A,b,T){let y=_.value,v=A+"_"+b;if(Array.isArray(y)){T[v]===void 0&&(T[v]=[]);let S=T[v],C=!1;for(let M=0;M<y.length;M++)f(y[M],S,M)===!0&&(C=!0);return C}return f(y,T,v)}function f(_,A,b){if(A[b]===void 0)return typeof _=="number"||typeof _=="boolean"?A[b]=_:ArrayBuffer.isView(_)?A[b]=_.slice():A[b]=_.clone(),!0;{let T=A[b];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return A[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let A=_.uniforms,b=0,T=16;for(let v=0,S=A.length;v<S;v++){let C=Array.isArray(A[v])?A[v]:[A[v]];for(let M=0,w=C.length;M<w;M++){let R=C[M],E=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(A[v])||Array.isArray(R.value),L=b;for(let G=0,B=E.length;G<B;G++){let z=E[G],V=x(z,D),ee=b%T,he=ee%V.boundary,Te=ee+he;b+=he,Te!==0&&T-Te<V.storage&&(b+=T-Te),G===0&&(L=b),b+=V.storage}let N=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new N((b-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let y=b%T;return y>0&&(b+=T-y),_.__size=b,_.__cache={},this}function x(_,A){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let A=_.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var z2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function G2(){return Oi===null&&(Oi=new Is(z2,16,16,gs,Jn),Oi.name="DFG_LUT",Oi.minFilter=On,Oi.magFilter=On,Oi.wrapS=Ii,Oi.wrapT=Ii,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Ql=class{constructor(e={}){let{canvas:t=Vf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,g=new Set([xl,gl,ml]),m=new Set([kn,$n,Cr,Vs,fl,dl]),_=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,v=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1,R=null,E=null,D=null,L=null;this._outputColorSpace=Ut;let N=0,G=0,B=null,z=-1,V=null,ee=new Yt,he=new Yt,Te=null,Q=new ve(0),fe=0,Ce=t.width,we=t.height,ue=1,Qe=null,Bt=null,ke=new Yt(0,0,Ce,we),tt=new Yt(0,0,Ce,we),St=!1,ce=new cs,Se=new za,be=!1,He=!1,Re=new Rt,ct=new O,Ze=new Yt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Ct(){return B===null?ue:1}let H=i;function un(I,X){return t.getContext(I,X)}let $,ne,q,ge,xe,Fe,F,P,J,de,le,Ae,Ie,re,ae,Ee,Xe,k,ie,pe,Me,Ue,Oe;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Be,!1),H===null){let X="webgl2";if(H=un(X,I),H===null)throw un(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(I){throw t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ot("WebGLRenderer: "+I.message),I}function at(){$=new j1(H),$.init(),Me=new D2(H,$),ne=new G1(H,$,e,Me),q=new I2(H,$),ne.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),E=H.createFramebuffer(),D=H.createFramebuffer(),L=H.createFramebuffer(),ge=new ex(H),xe=new x2,Fe=new L2(H,$,q,xe,ne,Me,ge),F=new J1(M),P=new Qm(H),Ue=new B1(H,P),J=new K1(H,P,ge,Ue),de=new nx(H,J,P,Ue,ge),k=new tx(H,ne,Fe),ae=new k1(xe),le=new g2(M,F,$,ne,Ue,ae),Ae=new O2(M,xe),Ie=new _2,re=new w2($),Xe=new O1(M,F,q,de,p,l),Ee=new P2(M,de,ne),Oe=new B2(H,ge,ne,q),ie=new z1(H,$,ge),pe=new Q1(H,$,ge),ge.programs=le.programs,M.capabilities=ne,M.extensions=$,M.properties=xe,M.renderLists=Ie,M.shadowMap=Ee,M.state=q,M.info=ge}x!==kn&&(C=new sx(x,t.width,t.height,a,s,r));let me=new Bu(M,H);this.xr=me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=$.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=$.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(I){I===void 0||I===ue||(ue=I,this.setSize(Ce,we,!1))},this.getSize=function(I){return I.set(Ce,we)},this.setSize=function(I,X,te=!0){if(me.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=I,we=X,t.width=Math.floor(I*ue),t.height=Math.floor(X*ue),te===!0&&(t.style.width=I+"px",t.style.height=X+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(Ce*ue,we*ue).floor()},this.setDrawingBufferSize=function(I,X,te){Ce=I,we=X,ue=te,t.width=Math.floor(I*te),t.height=Math.floor(X*te),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(x===kn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ee)},this.getViewport=function(I){return I.copy(ke)},this.setViewport=function(I,X,te,j){I.isVector4?ke.set(I.x,I.y,I.z,I.w):ke.set(I,X,te,j),q.viewport(ee.copy(ke).multiplyScalar(Ct()).round())},this.getScissor=function(I){return I.copy(tt)},this.setScissor=function(I,X,te,j){I.isVector4?tt.set(I.x,I.y,I.z,I.w):tt.set(I,X,te,j),q.scissor(he.copy(tt).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(I){q.setScissorTest(St=I)},this.setOpaqueSort=function(I){Qe=I},this.setTransparentSort=function(I){Bt=I},this.getClearColor=function(I){return I.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,te=!0){let j=0;if(I){let K=!1;if(B!==null){let Le=B.texture.format;K=g.has(Le)}if(K){let Le=B.texture.type,qe=m.has(Le),De=Xe.getClearColor(),Ve=Xe.getClearAlpha(),nt=De.r,lt=De.g,wt=De.b;qe?(_[0]=nt,_[1]=lt,_[2]=wt,_[3]=Ve,H.clearBufferuiv(H.COLOR,0,_)):(A[0]=nt,A[1]=lt,A[2]=wt,A[3]=Ve,H.clearBufferiv(H.COLOR,0,A))}else j|=H.COLOR_BUFFER_BIT}X&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),C!==null&&C.dispose(),Xe.dispose(),Ie.dispose(),re.dispose(),Fe.dispose(),xe.dispose(),F.dispose(),de.dispose(),J.dispose(),Ue.dispose(),Oe.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",ph),me.removeEventListener("sessionend",mh),ys.stop()};function pt(I){I.preventDefault(),bu("WebGLRenderer: Context Lost."),w=!0}function je(){bu("WebGLRenderer: Context Restored."),w=!1;let I=ge.autoReset,X=Ee.enabled,te=Ee.autoUpdate,j=Ee.needsUpdate,K=Ee.type;at(),ge.autoReset=I,Ee.enabled=X,Ee.autoUpdate=te,Ee.needsUpdate=j,Ee.type=K}function Be(I){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function gt(I){let X=I.target;X.removeEventListener("dispose",gt),mn(X)}function mn(I){di(I),xe.remove(I)}function di(I){let X=xe.get(I).programs;X!==void 0&&(X.forEach(function(te){le.releaseProgram(te)}),(I.isShaderMaterial||I.isNodeMaterial)&&le.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,te,j,K,Le){X===null&&(X=dt);let qe=K.isMesh&&K.matrixWorld.determinantAffine()<0,De=Pp(I,X,te,j,K);q.setMaterial(j,qe);let Ve=te.index,nt=1;if(j.wireframe===!0){if(Ve=J.getWireframeAttribute(te),Ve===void 0)return;nt=2}let lt=te.drawRange,wt=te.attributes.position,Je=lt.start*nt,bt=(lt.start+lt.count)*nt;Le!==null&&(Je=Math.max(Je,Le.start*nt),bt=Math.min(bt,(Le.start+Le.count)*nt)),Ve!==null?(Je=Math.max(Je,0),bt=Math.min(bt,Ve.count)):wt!=null&&(Je=Math.max(Je,0),bt=Math.min(bt,wt.count));let ln=bt-Je;if(ln<0||ln===1/0)return;Ue.setup(K,j,De,te,Ve);let Zt,qt=ie;if(Ve!==null&&(Zt=P.get(Ve),qt=pe,qt.setIndex(Zt)),K.isMesh)j.wireframe===!0?(q.setLineWidth(j.wireframeLinewidth*Ct()),qt.setMode(H.LINES)):qt.setMode(H.TRIANGLES);else if(K.isLine){let An=j.linewidth;An===void 0&&(An=1),q.setLineWidth(An*Ct()),K.isLineSegments?qt.setMode(H.LINES):K.isLineLoop?qt.setMode(H.LINE_LOOP):qt.setMode(H.LINE_STRIP)}else K.isPoints?qt.setMode(H.POINTS):K.isSprite&&qt.setMode(H.TRIANGLES);if(K.isBatchedMesh)if($.get("WEBGL_multi_draw"))qt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let An=K._multiDrawStarts,Ye=K._multiDrawCounts,Fn=K._multiDrawCount,zt=Ve?P.get(Ve).bytesPerElement:1,bs=xe.get(j).currentProgram.getUniforms();for(let En=0;En<Fn;En++)bs.setValue(H,"_gl_DrawID",En),qt.render(An[En]/zt,Ye[En])}else if(K.isInstancedMesh)qt.renderInstances(Je,ln,K.count);else if(te.isInstancedBufferGeometry){let An=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ye=Math.min(te.instanceCount,An);qt.renderInstances(Je,ln,Ye)}else qt.render(Je,ln)};function dh(I,X,te,j){R!==null&&I.isNodeMaterial&&R.setObject(j,I),be===!0&&ae.setState(I,te,!1),I.transparent===!0&&I.side===Ft&&I.forceSinglePass===!1?(I.side=pn,I.needsUpdate=!0,Wr(I,X,j),I.side=ps,I.needsUpdate=!0,Wr(I,X,j),I.side=Ft):Wr(I,X,j)}this.compile=function(I,X,te=null){te===null&&(te=I),R!==null&&R.renderStart(I,X,te),y=re.get(te),y.init(X),S.push(y),te.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),I!==te&&I.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights(),R!==null&&R.updateLights(y.state.lightsArray),He=this.localClippingEnabled,be=ae.init(this.clippingPlanes,He),be===!0&&ae.setGlobalState(this.clippingPlanes,X),R!==null&&Ee.render(y.state.shadowsArray,te,X);let j=new Set;return I.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Le=K.material;if(Le)if(Array.isArray(Le))for(let qe=0;qe<Le.length;qe++){let De=Le[qe];dh(De,te,X,K),j.add(De)}else dh(Le,te,X,K),j.add(Le)}),y=S.pop(),R!==null&&R.renderEnd(),j},this.compileAsync=function(I,X,te=null){let j=this.compile(I,X,te);return new Promise(K=>{function Le(){if(j.forEach(function(qe){let Ve=xe.get(qe).currentProgram;(Ve===void 0||Ve.isReady())&&j.delete(qe)}),j.size===0){K(I);return}setTimeout(Le,10)}$.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let uc=null;function Cp(I){uc&&uc(I)}function ph(){ys.stop()}function mh(){ys.start()}let ys=new bd;ys.setAnimationLoop(Cp),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(I){uc=I,me.setAnimationLoop(I),I===null?ys.stop():ys.start()},me.addEventListener("sessionstart",ph),me.addEventListener("sessionend",mh),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;R!==null&&R.renderStart(I,X);let te=me.enabled===!0&&me.isPresenting===!0,j=C!==null&&(B===null||te)&&C.begin(M,B);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(X),X=me.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,X,B),y=re.get(I,S.length),y.init(X),y.state.textureUnits=Fe.getTextureUnits(),S.push(y),Re.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Se.setFromArrayCamera(X):ce.setFromProjectionMatrix(Re,si,X.reversedDepth),He=this.localClippingEnabled,be=ae.init(this.clippingPlanes,He),T=Ie.get(I,v.length),T.init(),v.push(T),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let qe=M.xr.getDepthSensingMesh();qe!==null&&hc(qe,X,-1/0,M.sortObjects)}hc(I,X,0,M.sortObjects),T.finish(),R!==null&&R.updateLights(y.state.lightsArray),M.sortObjects===!0&&T.sort(Qe,Bt),yt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,yt&&Xe.addToRenderList(T,I),this.info.autoReset===!0&&this.info.reset(),be===!0&&ae.beginShadows();let K=y.state.shadowsArray;if(Ee.render(K,I,X),be===!0&&ae.endShadows(),(j&&C.hasRenderPass())===!1){let qe=T.opaque,De=T.transmissive;if(y.setupLights(),X.isArrayCamera){let Ve=X.cameras;if(De.length>0)for(let nt=0,lt=Ve.length;nt<lt;nt++){let wt=Ve[nt];xh(qe,De,I,wt)}yt&&Xe.render(I);for(let nt=0,lt=Ve.length;nt<lt;nt++){let wt=Ve[nt];gh(T,I,wt,wt.viewport)}}else De.length>0&&xh(qe,De,I,X),yt&&Xe.render(I),gh(T,I,X)}B!==null&&G===0&&(Fe.updateMultisampleRenderTarget(B),Fe.updateRenderTargetMipmap(B)),j&&C.end(M),I.isScene===!0&&I.onAfterRender(M,I,X),Ue.resetDefaultState(),z=-1,V=null,S.pop(),S.length>0?(y=S[S.length-1],Fe.setTextureUnits(y.state.textureUnits),be===!0&&ae.setGlobalState(M.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,R!==null&&R.renderEnd()};function hc(I,X,te,j){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)y.pushLight(I),I.castShadow&&y.pushShadow(I);else if(I.isSprite){let qe=X.isArrayCamera?Se:ce;if(!I.frustumCulled||I.intersectsFrustum(qe)){j&&Ze.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Re);let De=de.update(I),Ve=I.material;Ve.visible&&T.push(I,De,Ve,te,Ze.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let qe=X.isArrayCamera?Se:ce;if(!I.frustumCulled||I.intersectsFrustum(qe)){let De=de.update(I),Ve=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ze.copy(I.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ze.copy(De.boundingSphere.center)),Ze.applyMatrix4(I.matrixWorld).applyMatrix4(Re)),Array.isArray(Ve)){let nt=De.groups;for(let lt=0,wt=nt.length;lt<wt;lt++){let Je=nt[lt],bt=Ve[Je.materialIndex];bt&&bt.visible&&T.push(I,De,bt,te,Ze.z,Je,X)}}else Ve.visible&&T.push(I,De,Ve,te,Ze.z,null,X)}}}let Le=I.children;for(let qe=0,De=Le.length;qe<De;qe++)hc(Le[qe],X,te,j)}function gh(I,X,te,j){let{opaque:K,transmissive:Le,transparent:qe}=I;y.setupLightsView(te),be===!0&&ae.setGlobalState(M.clippingPlanes,te),j&&q.viewport(ee.copy(j)),K.length>0&&qo(K,X,te),Le.length>0&&qo(Le,X,te),qe.length>0&&qo(qe,X,te),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function xh(I,X,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[j.id]===void 0){let Je=$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[j.id]=new hn(1,1,{generateMipmaps:!0,type:Je?Jn:kn,minFilter:ks,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Le=y.state.transmissionRenderTarget[j.id],qe=j.viewport||ee;Le.setSize(qe.z*M.transmissionResolutionScale,qe.w*M.transmissionResolutionScale);let De=M.getRenderTarget(),Ve=M.getActiveCubeFace(),nt=M.getActiveMipmapLevel();M.setRenderTarget(Le),M.getClearColor(Q),fe=M.getClearAlpha(),fe<1&&M.setClearColor(16777215,.5),M.clear(),yt&&Xe.render(te);let lt=M.toneMapping;M.toneMapping=ci;let wt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),y.setupLightsView(j),be===!0&&ae.setGlobalState(M.clippingPlanes,j),qo(I,te,j),Fe.updateMultisampleRenderTarget(Le),Fe.updateRenderTargetMipmap(Le),$.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let bt=0,ln=X.length;bt<ln;bt++){let Zt=X[bt],{object:qt,geometry:An,material:Ye,group:Fn}=Zt;if(Ye.side===Ft&&qt.layers.test(j.layers)){let zt=Ye.side;Ye.side=pn,Ye.needsUpdate=!0,vh(qt,te,j,An,Ye,Fn),Ye.side=zt,Ye.needsUpdate=!0,Je=!0}}Je===!0&&(Fe.updateMultisampleRenderTarget(Le),Fe.updateRenderTargetMipmap(Le))}M.setRenderTarget(De,Ve,nt),M.setClearColor(Q,fe),wt!==void 0&&(j.viewport=wt),M.toneMapping=lt}function qo(I,X,te){let j=X.isScene===!0?X.overrideMaterial:null;for(let K=0,Le=I.length;K<Le;K++){let qe=I[K],{object:De,geometry:Ve,group:nt}=qe,lt=qe.material;lt.allowOverride===!0&&j!==null&&(lt=j),De.layers.test(te.layers)&&vh(De,X,te,Ve,lt,nt)}}function vh(I,X,te,j,K,Le){R!==null&&K.isNodeMaterial&&R.setObject(I,K),I.onBeforeRender(M,X,te,j,K,Le),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),K.onBeforeRender(M,X,te,j,I,Le),K.transparent===!0&&K.side===Ft&&K.forceSinglePass===!1?(K.side=pn,K.needsUpdate=!0,M.renderBufferDirect(te,X,j,K,I,Le),K.side=ps,K.needsUpdate=!0,M.renderBufferDirect(te,X,j,K,I,Le),K.side=Ft):M.renderBufferDirect(te,X,j,K,I,Le),I.onAfterRender(M,X,te,j,K,Le)}function _h(I){let X=0;for(let te of I)te.texture!==null&&X++;return X}function Wr(I,X,te){X.isScene!==!0&&(X=dt);let j=xe.get(I),K=y.state.lights,Le=y.state.shadowsArray,qe=K.state.version,De=le.getParameters(I,K.state,Le,X,te,y.state.lightProbeGridArray),Ve=le.getProgramCacheKey(De),nt=j.programs;j.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let lt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;j.envMap=F.get(I.envMap||j.environment,lt),j.envMapRotation=j.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,nt===void 0&&(I.addEventListener("dispose",gt),nt=new Map,j.programs=nt,j.programVariants=new Map);let wt=nt.get(Ve);if(wt!==void 0){if(j.currentProgram===wt&&j.lightsStateVersion===qe)return bh(I,De),wt}else De.uniforms=le.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,te,De),I.onBeforeCompile(De,M),wt=le.acquireProgram(De,Ve),nt.set(Ve,wt),j.uniforms=De.uniforms;let Je=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Je.clippingPlanes=ae.uniform),bh(I,De),j.needsLights=Lp(I),j.lightsStateVersion=qe,j.needsLights&&(Je.ambientLightColor.value=K.state.ambient,Je.sunLights.value=K.state.sun,Je.sunLightShadows.value=K.state.sunShadow,Je.directionalLights.value=K.state.directional,Je.directionalLightShadows.value=K.state.directionalShadow,Je.spotLights.value=K.state.spot,Je.spotLightShadows.value=K.state.spotShadow,Je.rectAreaLights.value=K.state.rectArea,Je.ltc_1.value=K.state.rectAreaLTC1,Je.ltc_2.value=K.state.rectAreaLTC2,Je.pointLights.value=K.state.point,Je.pointLightShadows.value=K.state.pointShadow,Je.hemisphereLights.value=K.state.hemi,Je.sunShadowMatrix.value=K.state.sunShadowMatrix,Je.sunShadowCascade.value=K.state.sunShadowCascade,Je.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Je.spotLightMatrix.value=K.state.spotLightMatrix,Je.spotLightMap.value=K.state.spotLightMap,Je.pointShadowMatrix.value=K.state.pointShadowMatrix),j.numLightProbeGrids=_h(y.state.lightProbeGridArray),j.currentProgram=wt,j.uniformsList=null,wt}function Rp(I,X,te,j,K){let Le=xe.get(I),qe=Le.currentProgram.id+","+j+","+K,De=Le.programVariants.get(qe);return De===void 0?(De=Wr(I,X,te),Le.programVariants.set(qe,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=j,Le.toneMapping=K),De}function yh(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=Ir.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function bh(I,X){let te=xe.get(I);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function Pp(I,X,te,j,K){X.isScene!==!0&&(X=dt),Fe.resetTextureUnits();let Le=X.fog,qe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,De=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:At.workingColorSpace,Ve=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,nt=F.get(j.envMap||qe,Ve),lt=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,wt=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Je=!!te.morphAttributes.position,bt=!!te.morphAttributes.normal,ln=!!te.morphAttributes.color,Zt=ci;j.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Zt=M.toneMapping);let qt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,An=qt!==void 0?qt.length:0,Ye=xe.get(j),Fn=y.state.lights;if(be===!0&&(He===!0||I!==V)){let jt=I===V&&j.id===z;ae.setState(j,I,jt)}let zt=!1,bs=!1;j.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Fn.state.version||K.isBatchedMesh&&Ye.batching===!1||!K.isBatchedMesh&&Ye.batching===!0||K.isBatchedMesh&&Ye.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ye.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ye.instancing===!1||!K.isInstancedMesh&&Ye.instancing===!0||K.isSkinnedMesh&&Ye.skinning===!1||!K.isSkinnedMesh&&Ye.skinning===!0||K.isInstancedMesh&&Ye.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ye.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ye.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ye.instancingMorph===!1&&K.morphTexture!==null||Ye.envMap!==nt||j.fog===!0&&Ye.fog!==Le||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ae.numPlanes||Ye.numIntersection!==ae.numIntersection)||Ye.vertexAlphas!==lt||Ye.vertexTangents!==wt||Ye.morphTargets!==Je||Ye.morphNormals!==bt||Ye.morphColors!==ln||Ye.morphTargetsCount!==An||Ye.numLightProbeGrids!==_h(y.state.lightProbeGridArray)?zt=!0:(Ye.outputColorSpace!==De||Ye.toneMapping!==Zt)&&(bs=!0):(zt=!0,Ye.__version=j.version);let En=Ye.currentProgram;(zt===!0||bs===!0)&&(En=bs===!0?Rp(j,X,K,De,Zt):Wr(j,X,K),R&&j.isNodeMaterial&&R.onUpdateProgram(j,En,Ye));let Yo=!1,is=!1,Ms=!1,Nt=En.getUniforms(),wn=Ye.uniforms;if(q.useProgram(En.program)&&(Yo=!0,is=!0,Ms=!0),j.id!==z&&(z=j.id,is=!0),Yo||V!==I){q.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Nt.setValue(H,"projectionMatrix",I.projectionMatrix),Nt.setValue(H,"viewMatrix",I.matrixWorldInverse);let yn=Nt.map.cameraPosition;yn!==void 0&&yn.setValue(H,ct.setFromMatrixPosition(I.matrixWorld)),ne.logarithmicDepthBuffer&&Nt.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Nt.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),V!==I&&(V=I,is=!0,Ms=!0)}if(Ye.needsLights&&(Fn.state.sunShadowMap.length>0&&Nt.setValue(H,"sunShadowMap",Fn.state.sunShadowMap,Fe),Fn.state.directionalShadowMap.length>0&&Nt.setValue(H,"directionalShadowMap",Fn.state.directionalShadowMap,Fe),Fn.state.spotShadowMap.length>0&&Nt.setValue(H,"spotShadowMap",Fn.state.spotShadowMap,Fe),Fn.state.pointShadowMap.length>0&&Nt.setValue(H,"pointShadowMap",Fn.state.pointShadowMap,Fe)),K.isSkinnedMesh){Nt.setOptional(H,K,"bindMatrix"),Nt.setOptional(H,K,"bindMatrixInverse");let jt=K.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Nt.setValue(H,"boneTexture",jt.boneTexture,Fe))}K.isBatchedMesh&&(Nt.setOptional(H,K,"batchingTexture"),Nt.setValue(H,"batchingTexture",K._matricesTexture,Fe),Nt.setOptional(H,K,"batchingIdTexture"),Nt.setValue(H,"batchingIdTexture",K._indirectTexture,Fe),Nt.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Nt.setValue(H,"batchingColorTexture",K._colorsTexture,Fe));let pi=te.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&k.update(K,te,En),(is||Ye.receiveShadow!==K.receiveShadow)&&(Ye.receiveShadow=K.receiveShadow,Nt.setValue(H,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(wn.envMapIntensity.value=X.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=G2()),is){if(Nt.setValue(H,"toneMappingExposure",M.toneMappingExposure),Ye.needsLights&&Ip(wn,Ms),Le&&j.fog===!0&&Ae.refreshFogUniforms(wn,Le),Ae.refreshMaterialUniforms(wn,j,ue,we,y.state.transmissionRenderTarget[I.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let jt=b,yn=0;for(let Ci of y.state.lightProbeGridArray)Ci.texture!==null&&(jt.textures[yn]=Ci.texture,jt.min[yn]=Ci.boundingBox.min,jt.max[yn]=Ci.boundingBox.max,jt.resolution[yn]=Ci.resolution,jt.intensity[yn]=Ci.intensity,yn++);for(let Ci in jt)jt[Ci].length=yn;wn.probesSH.value=jt.textures,wn.probesMin.value=jt.min,wn.probesMax.value=jt.max,wn.probesResolution.value=jt.resolution,wn.probesIntensity.value=jt.intensity}Ir.upload(H,yh(Ye),wn,Fe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ir.upload(H,yh(Ye),wn,Fe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Nt.setValue(H,"center",K.center),Nt.setValue(H,"modelViewMatrix",K.modelViewMatrix),Nt.setValue(H,"normalMatrix",K.normalMatrix),Nt.setValue(H,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){let jt=j.uniformsGroups;for(let yn=0,Ci=jt.length;yn<Ci;yn++){let Sh=jt[yn];Oe.update(Sh,En),Oe.bind(Sh,En)}}return En}function Ip(I,X){I.ambientLightColor.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function Lp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(I,X,te){let j=xe.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),xe.get(I.texture).__webglTexture=X,xe.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:te,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let te=xe.get(I);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,te=0){B=I,N=X,G=te;let j=null,K=!1,Le=!1;if(I){let De=xe.get(I);if(De.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(H.FRAMEBUFFER,De.__webglFramebuffer),ee.copy(I.viewport),he.copy(I.scissor),Te=I.scissorTest,q.viewport(ee),q.scissor(he),q.setScissorTest(Te),z=-1;return}else if(De.__webglFramebuffer===void 0)Fe.setupRenderTarget(I);else if(De.__hasExternalTextures)Fe.rebindTextures(I,xe.get(I.texture).__webglTexture,xe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let lt=I.depthTexture;if(De.__boundDepthTexture!==lt){if(lt!==null&&xe.has(lt)&&(I.width!==lt.image.width||I.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(I)}}let Ve=I.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Le=!0);let nt=xe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[X])?j=nt[X][te]:j=nt[X],K=!0):I.samples>0&&Fe.useMultisampledRTT(I)===!1?j=xe.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?j=nt[te]:j=nt,ee.copy(I.viewport),he.copy(I.scissor),Te=I.scissorTest}else ee.copy(ke).multiplyScalar(ue).round(),he.copy(tt).multiplyScalar(ue).round(),Te=St;if(te!==0&&(j=E),q.bindFramebuffer(H.FRAMEBUFFER,j)&&q.drawBuffers(I,j),q.viewport(ee),q.scissor(he),q.setScissorTest(Te),K){let De=xe.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,De.__webglTexture,te)}else if(Le){let De=X;for(let Ve=0;Ve<I.textures.length;Ve++){let nt=xe.get(I.textures[Ve]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ve,nt.__webglTexture,te,De)}}else if(I!==null&&te!==0){let De=xe.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,De.__webglTexture,te)}z=-1};function Mh(I){let X=xe.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=ne.textureFormatReadable(I.format),X.__typeReadable=ne.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,te,j,K,Le,qe,De=0){if(!(I&&I.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let nt=q.getBoundFramebuffer(H.READ_FRAMEBUFFER);q.bindFramebuffer(H.READ_FRAMEBUFFER,Ve);try{let lt=I.textures[De],wt=lt.format,Je=lt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+De);let bt=Mh(lt);if(bt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-j&&te>=0&&te<=I.height-K&&H.readPixels(X,te,j,K,Me.convert(wt),Me.convert(Je),Le)}finally{q.bindFramebuffer(H.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(I,X,te,j,K,Le,qe,De=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(X>=0&&X<=I.width-j&&te>=0&&te<=I.height-K){let nt=q.getBoundFramebuffer(H.READ_FRAMEBUFFER);q.bindFramebuffer(H.READ_FRAMEBUFFER,Ve);let lt=I.textures[De],wt=lt.format,Je=lt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+De);let bt=Mh(lt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ln),H.bufferData(H.PIXEL_PACK_BUFFER,Le.byteLength,H.STREAM_READ),H.readPixels(X,te,j,K,Me.convert(wt),Me.convert(Je),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(H.READ_FRAMEBUFFER,nt);let Zt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Wf(H,Zt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ln),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Le),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ln),H.deleteSync(Zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,te=0){let j=Math.pow(2,-te),K=Math.floor(I.image.width*j),Le=Math.floor(I.image.height*j),qe=X!==null?X.x:0,De=X!==null?X.y:0;Fe.setTexture2D(I,0),q.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,qe,De,K,Le),q.unbindTexture()},this.copyTextureToTexture=function(I,X,te=null,j=null,K=0,Le=0){let qe,De,Ve,nt,lt,wt,Je,bt,ln,Zt=I.isCompressedTexture?I.mipmaps[Le]:I.image;if(te!==null)qe=te.max.x-te.min.x,De=te.max.y-te.min.y,Ve=te.isBox3?te.max.z-te.min.z:1,nt=te.min.x,lt=te.min.y,wt=te.isBox3?te.min.z:0;else{let Nt=Math.pow(2,-K);qe=Math.floor(I.width*Nt),De=Math.floor(I.height*Nt),I.isDataArrayTexture?Ve=Zt.depth:I.isData3DTexture?Ve=Math.floor(Zt.depth*Nt):Ve=1,nt=0,lt=0,wt=0}j!==null?(Je=j.x,bt=j.y,ln=j.z):(Je=0,bt=0,ln=0);let qt=Me.convert(X.format),An=Me.convert(X.type),Ye;X.isData3DTexture?(Fe.setTexture3D(X,0),Ye=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Fe.setTexture2DArray(X,0),Ye=H.TEXTURE_2D_ARRAY):(Fe.setTexture2D(X,0),Ye=H.TEXTURE_2D),q.activeTexture(H.TEXTURE0),q.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),q.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),q.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let Fn=q.getParameter(H.UNPACK_ROW_LENGTH),zt=q.getParameter(H.UNPACK_IMAGE_HEIGHT),bs=q.getParameter(H.UNPACK_SKIP_PIXELS),En=q.getParameter(H.UNPACK_SKIP_ROWS),Yo=q.getParameter(H.UNPACK_SKIP_IMAGES);q.pixelStorei(H.UNPACK_ROW_LENGTH,Zt.width),q.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Zt.height),q.pixelStorei(H.UNPACK_SKIP_PIXELS,nt),q.pixelStorei(H.UNPACK_SKIP_ROWS,lt),q.pixelStorei(H.UNPACK_SKIP_IMAGES,wt);let is=I.isDataArrayTexture||I.isData3DTexture,Ms=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Nt=xe.get(I),wn=xe.get(X),pi=xe.get(Nt.__renderTarget),jt=xe.get(wn.__renderTarget);q.bindFramebuffer(H.READ_FRAMEBUFFER,pi.__webglFramebuffer),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let yn=0;yn<Ve;yn++)is&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xe.get(I).__webglTexture,K,wt+yn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xe.get(X).__webglTexture,Le,ln+yn)),H.blitFramebuffer(nt,lt,nt+qe,lt+De,Je,bt,Je+qe,bt+De,H.DEPTH_BUFFER_BIT,H.NEAREST);q.bindFramebuffer(H.READ_FRAMEBUFFER,null),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||I.isRenderTargetTexture||xe.has(I)){let Nt=xe.get(I),wn=xe.get(X);q.bindFramebuffer(H.READ_FRAMEBUFFER,D),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,L);for(let pi=0;pi<Ve;pi++)is?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Nt.__webglTexture,K,wt+pi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Nt.__webglTexture,K),Ms?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,Le,ln+pi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,Le),K!==0?H.blitFramebuffer(nt,lt,nt+qe,lt+De,Je,bt,Je+qe,bt+De,H.COLOR_BUFFER_BIT,H.NEAREST):Ms?H.copyTexSubImage3D(Ye,Le,Je,bt,ln+pi,nt,lt,qe,De):H.copyTexSubImage2D(Ye,Le,Je,bt,nt,lt,qe,De);q.bindFramebuffer(H.READ_FRAMEBUFFER,null),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ms?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Ye,Le,Je,bt,ln,qe,De,Ve,qt,An,Zt.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Ye,Le,Je,bt,ln,Zt.width,Zt.height,Ve,qt,Zt.data):H.texSubImage3D(Ye,Le,Je,bt,ln,qe,De,Ve,qt,An,Zt):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Le,Je,bt,qe,De,qt,An,Zt.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Le,Je,bt,Zt.width,Zt.height,qt,Zt.data):H.texSubImage2D(H.TEXTURE_2D,Le,Je,bt,qe,De,qt,An,Zt);q.pixelStorei(H.UNPACK_ROW_LENGTH,Fn),q.pixelStorei(H.UNPACK_IMAGE_HEIGHT,zt),q.pixelStorei(H.UNPACK_SKIP_PIXELS,bs),q.pixelStorei(H.UNPACK_SKIP_ROWS,En),q.pixelStorei(H.UNPACK_SKIP_IMAGES,Yo),Le===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&H.generateMipmap(Ye),q.unbindTexture()},this.initRenderTarget=function(I){xe.get(I).__webglFramebuffer===void 0&&Fe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Fe.setTextureCube(I,0):I.isData3DTexture?Fe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Fe.setTexture2DArray(I,0):Fe.setTexture2D(I,0),q.unbindTexture()},this.resetState=function(){N=0,G=0,B=null,q.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var nc=class extends ls{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Lt;e.deleteAttribute("uv");let t=new bn({side:pn}),i=new bn,s=new Fs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Dn(e,i,6),a=new Jt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new $e(e,Ur(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new $e(e,Ur(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new $e(e,Ur(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new $e(e,Ur(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new $e(e,Ur(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new $e(e,Ur(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ur(n){return new yo({color:0,emissive:16777215,emissiveIntensity:n})}var Nd=new Float64Array(1),Ld=new Int32Array(Nd.buffer);function Ud(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let y of i)s+=y.itemSize;let r=i.length>0?i[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),h=0;for(let y of i){let v=y.itemSize;for(let S=0;S<r;S++)for(let C=0;C<v;C++){let M=Math.trunc(y.getComponent(S,C)*l+c)+0;u[S*s+h+C]=M===M?M:.5}h+=v}let d=1;for(;d<r*2;)d<<=1;let f=d-1,p=new Uint32Array(d).fill(4294967295),x=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),m=new Uint32Array(o),_=0;for(let y=0;y<o;y++){let v=t?t.getX(y):y,S=x[v];if(S===4294967295){let C=v*s,M=-2128831035;for(let R=0;R<s;R++)Nd[0]=u[C+R],M^=Ld[0]^Ld[1],M=Math.imul(M,2654435761),M^=M>>>16;M=Math.imul(M,2246822507),M^=M>>>13,M=Math.imul(M,3266489909),M^=M>>>16;let w=M&f;for(;;){let R=p[w];if(R===4294967295){g[_]=v,S=_++,p[w]=v;break}let E=R*s,D=!0;for(let L=0;L<s;L++)if(u[E+L]!==u[C+L]){D=!1;break}if(D){S=x[R];break}w=w+1&f}x[v]=S}m[y]=S}let A=g.subarray(0,_),b=new Map,T=n.clone();for(let y in n.attributes)T.setAttribute(y,Dd(n.attributes[y],A,b));for(let y in n.morphAttributes)T.morphAttributes[y]=n.morphAttributes[y].map(v=>Dd(v,A,b));return T.setIndex(_>65535?new Ps(m.buffer,1):new Rs(m,1)),T}function Dd(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var Bo=new O;function hi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Bo.copy(e),Bo[i]=0,Bo.normalize();let c=.5*o/(o+a),u=1-Bo.angleTo(n)/l;return Math.sign(Bo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ic=class n extends Lt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,u=new O(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new O,g=.5/o;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[_+0]=hi(x,c,"z","y",r,i),f[_+1]=1-hi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[_+0]=1-hi(x,c,"z","y",r,i),f[_+1]=1-hi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[_+0]=1-hi(x,c,"x","z",r,e),f[_+1]=hi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[_+0]=1-hi(x,c,"x","z",r,e),f[_+1]=1-hi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[_+0]=1-hi(x,c,"x","y",r,e),f[_+1]=1-hi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[_+0]=hi(x,c,"x","y",r,e),f[_+1]=1-hi(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var on=n=>{let e=[...String(n)].reduce((t,i)=>Math.imul(t^i.codePointAt(0),16777619)>>>0,2166136261);return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},U=(n,{r:e=.8,m:t=0,e:i,ei:s=1,mapa:r,relieve:o,rep:a,dos:l,plano:c}={})=>{let u=new bn({color:n,roughness:e,metalness:t,...i&&{emissive:i,emissiveIntensity:s},...l&&{side:Ft},flatShading:!!c});return r&&(u.map=a?k2(r,a):r,o&&(u.bumpMap=u.map,u.bumpScale=o)),u},k2=(n,[e,t])=>{let i=n.clone();return i.wrapS=i.wrapT=Ln,i.repeat.set(e,t),i.needsUpdate=!0,i},We=(n,e="#cccccc")=>n==="metal"?U(e,{m:1,r:.24}):n==="oro"?U("#ffc53d",{m:.8,r:.24,e:"#a86400",ei:.4}):n==="cristal"?new vn({color:e,roughness:.06,metalness:0,transparent:!0,opacity:.34,clearcoat:1,envMapIntensity:1.8,side:Ft,depthWrite:!1}):n==="luz"?U(e,{e,ei:2.2}):n==="madera"?U("#ffffff",{mapa:It("madera"),r:.75,relieve:1}):n==="mate"?U(e,{r:1}):new vn({color:e,roughness:.38,clearcoat:.5,clearcoatRoughness:.3});function W(n,e,t,i,s=.02){let r=new $e(s>.004?new ic(n,e,t,3,Math.min(s,n/2.01,e/2.01,t/2.01)):new Lt(n,e,t),i);return r.castShadow=r.receiveShadow=!0,r}var Y=(n,e,t=0,i=0,s=0)=>{let r=new $e(n,e);return r.castShadow=r.receiveShadow=!0,r.position.set(t,i,s),r};function nn(n,e,t,i=!0){let s=new Dn(n,e,t.length),r=new Jt;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r??[0,0,0]),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix),o.c&&s.setColorAt(a,new ve(o.c))}),s.castShadow=i,s.receiveShadow=!0,s.frustumCulled=!1,s}var zu=new Map;function It(n){if(zu.has(n))return zu.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),s=on(n),r=(a,l)=>{for(let c=0;c<a;c++){i.fillStyle=s()<.5?`rgba(0,0,0,${l*s()})`:`rgba(255,255,255,${l*s()})`;let u=1+s()*5;i.fillRect(s()*e,s()*e,u,u)}};if(n==="huellas"){i.fillStyle="#808080",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){let l=s()*e,c=s()*e;i.strokeStyle=`rgba(${s()<.5?60:190},${s()<.5?60:190},120,.3)`,i.lineWidth=3;for(let u=1;u<7;u++)i.beginPath(),i.ellipse(l,c,u*7,u*9,a,0,5),i.stroke()}for(let a=0;a<60;a++){let l=s()*e,c=s()*e,u=i.createRadialGradient(l,c,0,l,c,50);u.addColorStop(0,s()<.5?"rgba(20,20,20,.35)":"rgba(235,235,235,.35)"),u.addColorStop(1,"rgba(128,128,128,0)"),i.fillStyle=u,i.fillRect(l-50,c-50,100,100)}}if(n==="adoquin"){i.fillStyle="#4d525b",i.fillRect(0,0,e,e);for(let a=0;a<9;a++)for(let l=0;l<9;l++){let c=105+s()*60;i.fillStyle=`rgb(${c},${c+3},${c+10})`,i.beginPath(),i.roundRect(l*57+(a%2?28:0)-14+s()*4,a*57+3+s()*4,48+s()*5,48+s()*4,14),i.fill()}r(3e3,.12)}else if(n==="madera"){i.fillStyle="#9a6b3f",i.fillRect(0,0,e,e);for(let a=0;a<4;a++){let l=s()*20-10;i.fillStyle=`rgb(${154+l},${107+l},${63+l})`,i.fillRect(a*128,0,125,e),i.strokeStyle="#5b3a1d55";for(let c=0;c<16;c++){i.beginPath();let u=a*128+s()*122;i.moveTo(u,0),i.bezierCurveTo(u+8*s(),170,u-8*s(),340,u,e),i.lineWidth=.6+s()*1.6,i.stroke()}i.fillStyle="#3a2412",i.fillRect(a*128+125,0,3,e)}}else if(n==="ladrillo"){i.fillStyle="#c9bfae",i.fillRect(0,0,e,e);for(let a=0;a<16;a++)for(let l=-1;l<8;l++){let c=s()*34;i.fillStyle=`rgb(${228-c},${219-c},${200-c})`,i.fillRect(l*64+(a%2?32:0)+2,a*32+2,60,28)}r(2500,.08)}else if(n==="hierba"){i.fillStyle="#5aa236",i.fillRect(0,0,e,e);for(let a=0;a<7e3;a++)i.fillStyle=["#6bbb3e","#4c9230","#80cc4b","#589f38"][s()*4|0],i.fillRect(s()*e,s()*e,2,3+s()*7)}else if(n==="arena"){i.fillStyle="#ecd29a",i.fillRect(0,0,e,e),r(9e3,.1),i.strokeStyle="#c9a96a40";for(let a=0;a<26;a++){i.lineWidth=3,i.beginPath();let l=a*20;i.moveTo(0,l),i.bezierCurveTo(170,l+14,340,l-14,e,l),i.stroke()}}else if(n==="roca"){i.fillStyle="#8b8d92",i.fillRect(0,0,e,e),r(9e3,.16);for(let a=0;a<40;a++)i.fillStyle=`rgba(0,0,0,${s()*.1})`,i.beginPath(),i.ellipse(s()*e,s()*e,20+s()*60,10+s()*30,s()*3,0,7),i.fill()}else if(n==="asfalto")i.fillStyle="#4a4e56",i.fillRect(0,0,e,e),r(12e3,.13);else if(n==="baldosa"){i.fillStyle="#d9dde3",i.fillRect(0,0,e,e);for(let a=0;a<4;a++)for(let l=0;l<4;l++){let c=232+s()*14;i.fillStyle=`rgb(${c},${c},${c+3})`,i.fillRect(l*128+3,a*128+3,122,122)}}else if(n==="teja"){i.fillStyle="#ffffff",i.fillRect(0,0,e,e);for(let a=0;a<12;a++)for(let l=-1;l<12;l++){let c=190+s()*60;i.fillStyle=`rgb(${c},${c},${c})`,i.beginPath(),i.roundRect(l*43+(a%2?21:0),a*43,40,48,[0,0,18,18]),i.fill(),i.strokeStyle="#0005",i.lineWidth=3,i.stroke()}}else if(n==="ventanas"||n==="ventanas-luz"){let a=n!=="ventanas";i.fillStyle=a?"#000":"#cfd3da",i.fillRect(0,0,e,e);for(let l=0;l<8;l++)for(let c=0;c<8;c++){let u=s()<.5;i.fillStyle=a?u?["#ffd98a","#ffc66b","#fff0c4"][s()*3|0]:"#000":u?"#8fa5c0":"#6f86a3",i.fillRect(c*64+12,l*64+12,40,44),a||(i.fillStyle="#ffffff35",i.fillRect(c*64+12,l*64+12,40,10))}}else if(n==="planeta"){i.fillStyle="#2f6fc4",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){i.fillStyle=["#4fa04a","#6cb35a","#c9b27a"][s()*3|0];let l=s()*e,c=90+s()*330;for(let u=0;u<14;u++)i.beginPath(),i.ellipse(l+(s()-.5)*90,c+(s()-.5)*70,10+s()*26,8+s()*18,s()*3,0,7),i.fill()}i.fillStyle="#fff",i.fillRect(0,0,e,26),i.fillRect(0,e-26,e,26);for(let a=0;a<60;a++)i.fillStyle=`rgba(255,255,255,${.25+s()*.4})`,i.beginPath(),i.ellipse(s()*e,s()*e,20+s()*50,4+s()*9,0,0,7),i.fill()}else if(n==="crateres"){i.fillStyle="#b4b6bb",i.fillRect(0,0,e,e),r(9e3,.1);for(let a=0;a<46;a++){let l=s()*e,c=s()*e,u=5+s()*s()*50;i.fillStyle="#8d9097",i.beginPath(),i.arc(l,c,u,0,7),i.fill(),i.fillStyle="#c9cbd0",i.beginPath(),i.arc(l+u*.14,c+u*.16,u*.84,0,7),i.fill(),i.fillStyle="#a4a7ad",i.beginPath(),i.arc(l+u*.05,c+u*.06,u*.74,0,7),i.fill()}}let o=new fn(t);return o.colorSpace=Ut,o.wrapS=o.wrapT=Ln,o.anisotropy=8,o.userData.n=n,zu.set(n,o),o}function ji(n,{fondo:e="#ffffff",letra:t="#14181f",w:i=512,h:s=320,fuente:r="Montserrat"}={}){let o=new OffscreenCanvas(i,s),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,i,s),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle";let l=130,c;for(;l>16;l-=4){a.font=`800 ${l}px ${r}, sans-serif`,c=[];let h="";for(let d of String(n).split(/\s+/)){let f=h?h+" "+d:d;a.measureText(f).width>i*.88&&h?(c.push(h),h=d):h=f}if(c.push(h),c.length*l*1.12<s*.86&&c.every(d=>a.measureText(d).width<=i*.9))break}c.forEach((h,d)=>a.fillText(h,i/2,s/2+(d-(c.length-1)/2)*l*1.12));let u=new fn(o);return u.colorSpace=Ut,u.anisotropy=8,u}function Fd(n){let e=new OffscreenCanvas(256,256),t=e.getContext("2d");t.font='200px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(n,128,140);let i=new fn(e);return i.colorSpace=Ut,i}var Ws=Math.sin,Fr=Math.cos,an=Math.PI,_n=(n,e,t=0,i=0,s=0,r)=>{let o=new $e(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,s),r&&o.scale.set(...Array.isArray(r)?r:[r,r,r]),o.userData.hecho=!0,o},Gu=(n,e)=>"#"+new ve(n).multiplyScalar(e).getHexString(),Od={solapa:null,gola:!1,bufanda:!1,obi:!1,correa:null,cinto:!1,alambre:!1,sombrero:null,mono:!1,falda:null},Xs=n=>!!(n.armadura||n.tunica||n.bata||n.traje);function V2(n,e,t,i,s,r,o,a=40,l=18){let c=new Ht,u=[],h=[];for(let d=0;d<=l;d++)for(let f=0;f<=a;f++){let p=d/l,x=an+(f/a*2-1)*r*(1-.12*p),g=(e+(t-e)*p**.8)*(1+.075*p*Ws(f/a*an*9));u.push(Ws(x)*g,i+(s-i)*p,Fr(x)*g*o)}for(let d=0;d<l;d++)for(let f=0;f<a;f++){let p=d*(a+1)+f;h.push(p,p+a+1,p+1,p+1,p+a+1,p+a+2)}return c.setAttribute("position",new Ke(u,3)),c.setIndex(h),c.computeVertexNormals(),_n(c,n)}function Or(n,e,t,i){let s=i.mascara,r=Gu(s,.42),o="#0c0d10";n.clearRect(0,0,256,256),n.lineCap="round",n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.moveTo(128,20),n.lineTo(128,74),n.stroke();for(let a of[-1,1]){n.save(),n.translate(128+a*46,110),n.scale(a,1),n.fillStyle=o,n.beginPath(),n.moveTo(-26,4),n.lineTo(26,e==="triste"||e==="miedo"?0:-16),n.lineTo(30,14),n.lineTo(-18,20),n.closePath(),n.fill(),t&&(n.fillStyle="#ffffff",n.beginPath(),n.ellipse(2,5,11,6,-.12,0,7),n.fill(),n.fillStyle=i.brillo??"#3a2a1c",n.beginPath(),n.arc(0,5,5.5,0,7),n.fill()),n.strokeStyle=r,n.lineWidth=7,n.beginPath(),n.moveTo(-32,-8),n.lineTo(32,e==="triste"?-16:-32),n.stroke(),n.lineWidth=4,n.beginPath(),n.moveTo(-14,40),n.lineTo(38,66),n.stroke(),n.fillStyle=r;for(let[l,c]of[[62,-36],[66,6],[58,52],[40,96]])n.beginPath(),n.arc(l,c,5,0,7),n.fill();n.restore()}n.fillStyle=o,n.beginPath(),n.roundRect(86,186,84,28,7),n.fill(),n.fillStyle=s;for(let a=1;a<6;a++)n.fillRect(86+a*14-2,186,4,28)}var H2=n=>{let e=new Wt;for(let t=0;t<10;t++){let i=an/2+t*an/5,s=t%2?n*.42:n;e[t?"lineTo":"moveTo"](Fr(i)*s,Ws(i)*s)}return new Gn(e,{depth:n*.12,bevelEnabled:!1})};function Br(n,{K:e,tr:t,cab:i,cad:s,bra:r,pie:o,cy:a,P:l,M:c}){let[u,h,d]=e.cab,f=e.ez??.6,p=Math.max(...l.filter(b=>b[1]>e.hy*.5).map(b=>b[0]),.1),x=Math.max(e.sb+e.brazo[2],p),g=b=>(b.side=Ft,b),m=e.cad+e.hy,_=()=>We("oro"),A=b=>{for(let T=1;T<l.length;T++)if(l[T][1]>=b){let[y,v]=l[T-1],[S,C]=l[T];return(y+(S-y)*(b-v)/Math.max(.001,C-v))*f}return p*f};if(n.armadura){let b=c(n.armadura,{m:.72,r:.34}),T=c(Gu(n.armadura,.5),{m:.6,r:.45});for(let y of[0,1]){let v=_n(new _e(1,24,14,0,2*an,0,an*.56),b,0,-.01,0,[e.brazo[2]*1.75,e.brazo[2]*1.6,e.brazo[2]*1.75]),S=_n(new ze(e.brazo[3]*1.65,e.brazo[3]*1.35,e.brazo[1]*.72,20),b,0,-e.brazo[1]*.52,0),C=_n(new it(e.brazo[3]*1.55,e.brazo[3]*.2,8,24),T,0,-e.brazo[1]*.18,0);C.rotation.x=an/2,r[y].add(v),r[y].b.add(S,C);let[,M,,w]=e.pierna,R=_n(new ze(w*1.75,w*1.5,M*.74,20),b,0,-M*.5,0),E=_n(new _e(w*1.7,18,12),T,0,0,w*.35);o[y].b.add(R,E)}for(let y of[.12,.3]){let v=_n(new it(A(e.hy*y)/f*1.02,p*.035,8,40),T,0,e.hy*y,0);v.rotation.x=an/2,v.scale.y=f,t.add(v)}}if(n.tunica){let b=g(c(n.tunica)),T=["sentado","cae","corre"].includes(n.hace),y=Math.max(l[2][0],.12)*1.08,v=Math.max(y*1.32,(e.sp+e.pierna[2])*1.3),S=e.cad*(T?.42:.9),C=_n(new kt([[y,.12],[Math.max(y*1.1,v*.86),0],[v*.92,-S*.22],[v*.94,-S*.7],[v,-S]].reverse().map(w=>new se(...w)),36),b);C.scale.z=1,s.traverse(w=>{w.isMesh&&w!==C&&w.parent===s&&(w.visible=!1)});let M=_n(new it(y*1.03,y*.13,8,36),c(n.cinturon??Gu(n.tunica,.5)),0,e.cinto??.08,0);M.rotation.x=an/2,M.scale.y=Math.max(f,.75),s.add(C,M)}if(n.pecho){let b=e.hy*.7,T=A(b)+.006,y=c(n.pecho_color??"#ffffff",{r:.5}),v=n.pecho==="estrella"?_n(H2(p*.42),y,0,b,T):n.pecho==="franjas"?new Z:_n(new ze(p*.34,p*.34,.02,32),y,0,b,T);if(n.pecho==="circulo"?v.rotation.x=an/2-.2:v.rotation.x=-.16,n.pecho==="franjas"){v.rotation.x=0;for(let S=-2;S<=2;S++){let C=S*.3,M=l[3]?l[3][0]*1.03:p*.9,w=_n(new Qt(p*.055,e.hy*.26,4,8),y,Ws(C)*M,e.hy*.22,Fr(C)*M*f);w.rotation.y=C,v.add(w)}}t.add(v)}if(n.capa){let b=g(c(n.capa,{r:.95})),T=new Z,y=e.hy+e.brazo[2]*.6;T.position.y=y,T.add(V2(b,x*1.02,x*1.5,0,-m*.93,an*.4,.72)),t.add(T),T.userData.capa=!0;let v=_n(new it(p*.72,e.brazo[2]*.75,12,36),b,0,Math.min(e.cuello,y+e.brazo[2]*.3),-.01);v.rotation.x=an/2+.12,v.scale.y=Math.max(f,.7)*1.05,t.add(v);for(let S of[-1,1]){let C=_n(new ze(p*.13,p*.13,p*.08,22),_(),S*p*.55,y-e.brazo[2]*.3,p*f*.86+.02);C.rotation.x=an/2-.25,t.add(C)}}if(n.capucha){let b=g(c(n.capucha,{r:.95})),T=.86,y=_n(new _e(1,40,24,an/2+T,2*an-2*T,0,an*.86),b,0,a+h*.06,-d*.08,[u*1.27,h*1.27,d*1.34]);i.add(y);let v=[];for(let C=0;C<=24;C++){let M=.1+C/24*an*.76,w=Ws(M);v.push([-Fr(an/2+T)*w*u*1.27,Fr(M)*h*1.27,Ws(an/2+T)*w*d*1.34])}let S=[...v].reverse().map(([C,M,w])=>new O(-C,M,w)).concat(v.map(C=>new O(...C)));i.add(_n(new dn(new xn(S),80,u*.13,10),b,0,a+h*.06,-d*.08)),i.add(_n(new _e(1,28,14,0,2*an,0,an/2),b,0,a+h*.5,-d*.3,[u*1.1,h*.92,d*1.12]))}if(n.corona){let b=_(),T=a+h*.72,y=9;i.add(_n(new ze(u*.98,u*.92,h*.26,36,1,!0),g(b),0,T,-d*.04));for(let v=0;v<y;v++){let S=v/y*2*an;i.add(_n(new mt(u*.17,h*.42,8),b,Ws(S)*u*.97,T+h*.32,Fr(S)*u*.97-d*.04))}}if(n.escudo){let b=new Z,T=e.brazo[1]*1.15;[[1,n.escudo],[.76,"#f1f1ee"],[.54,n.escudo],[.32,"#f1f1ee"]].forEach(([y,v],S)=>{let C=_n(new ze(T*y,T*y,.03,48),c(v,{m:.35,r:.4}),0,S*.012,0);b.add(C)}),b.rotation.z=an/2,b.position.set(-e.brazo[3]*1.8,-e.brazo[1]*.5,0),r[0].b.add(b)}}var Ot=Math.PI,Mt=Math.sin,Tn=Math.cos,Ys=(n,e)=>"#"+new ve(n).multiplyScalar(e).getHexString(),kd=`float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.03)*.27+n3(p*4.1)*.15+n3(p*8.3)*.08;}`;function Kn(n,e="mundo",t=!1){if(n.userData.gastado||!n.isMeshStandardMaterial)return n;n.userData.gastado=e;let i=e==="mundo",s=n.onBeforeCompile;n.onBeforeCompile=(o,a)=>{s?.call(n,o,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${i?`vec4 gw=vec4(transformed,1.);
#ifdef USE_INSTANCING
gw=instanceMatrix*gw;
#endif
vGp=(modelMatrix*gw).xyz;`:"vGp=position;"}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGp;
`+kd).replace("#include <color_fragment>",`#include <color_fragment>
`+(i?`float gA=fb(vGp*1.1),gB=fb(vec3(vGp.x*7.,vGp.y*.9,vGp.z*7.)),gC=n3(vGp*38.);diffuseColor.rgb*=${t?".85+.22":".66+.5"}*gA;diffuseColor.rgb*=1.-${t?".07":".3"}*smoothstep(.5,.78,gB);diffuseColor.rgb*=.93+.14*gC;diffuseColor.rgb*=mix(${t?".86":".62"},1.,smoothstep(-.05,.9,vGp.y+gA*.5));`:e==="tela"?"float gA=fb(vGp*7.),gC=n3(vGp*150.);diffuseColor.rgb*=.88+.22*gA;diffuseColor.rgb*=.96+.08*gC;":"float gA=fb(vGp*9.);diffuseColor.rgb*=.93+.13*gA;")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor*(${i?".72+.6*gB":".9+.2*gA"}),.05,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float gh=${i?"fb(vGp*9.)*.02+gC*.004":e==="tela"?"gC*.0005+fb(vGp*14.)*.004":"fb(vGp*40.)*.0008"};vec3 gx=dFdx(-vViewPosition),gy=dFdy(-vViewPosition);vec3 r1=cross(gy,normal),r2=cross(normal,gx);float dt=dot(gx,r1);vec3 gg=sign(dt)*(dFdx(gh)*r1+dFdy(gh)*r2);normal=normalize(abs(dt)*normal-gg);}`)};let r=n.customProgramCacheKey?.bind(n);return n.customProgramCacheKey=()=>"gastado"+e+t+(r?.()??""),n.needsUpdate=!0,n}var Ki=(n,e=.92)=>Kn(U(n,{r:e}),"tela"),Bd=n=>Kn(U(n,{r:.55}),"piel"),zd=new Map;function cn(n,e,t,i,{r:s=.035,arruga:r=.009,canale:o=0,s:a=0,baja:l=0}={}){let c=[n,e,t,s,r,o,a,l].join(),u=zd.get(c);if(!u){u=new Lt(n,e,t,o?48:18,o?3:26,o?24:12),u.deleteAttribute("uv"),u.deleteAttribute("normal"),u=Ud(u,1e-5);let d=u.attributes.position,f=new O,p=new O,x=[n/2-s,e/2-s,t/2-s];for(let g=0;g<d.count;g++){f.fromBufferAttribute(d,g);let m=new O(...["x","y","z"].map((y,v)=>Math.max(-x[v],Math.min(x[v],f[y]))));p.copy(f).sub(m),p.lengthSq()>1e-10&&(p.normalize(),f.copy(m).addScaledVector(p,s));let _=Math.atan2(f.x/n,f.z/t),A=f.y/e,b=r*(Mt(A*23+1.7*Mt(_*2+a)+a)*.55+Mt(A*41+2.3*Mt(_*3+a*2)+a*3)*.3+Mt(_*5+A*9+a)*.35)*(.5+.8*Math.max(0,l?.5-A:.6)),T=new O(p.x,p.y*.3,p.z);f.addScaledVector(T,b+(o?o*Mt(Math.abs(p.z)>Math.abs(p.x)?f.x*190:f.z*190):0)),d.setXYZ(g,f.x,f.y,f.z)}u.computeVertexNormals(),zd.set(c,u)}let h=new $e(u,i);return h.castShadow=h.receiveShadow=!0,h.userData.hecho=!0,h}function W2(n,e,t,i,s){n.clearRect(0,0,256,256);let r="#17120f",o=124,a=e==="miedo"||e==="sorpresa";n.lineCap=n.lineJoin="round";for(let c of[-1,1]){let u=128+c*37;if(!t||e==="feliz"&&i>.5)n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.moveTo(u-12,o+3),n.quadraticCurveTo(u,o+(t?-11:9),u+12,o+3),n.stroke();else if(a&&(n.fillStyle="#f7f3ec",n.beginPath(),n.ellipse(u,o,17,23,0,0,7),n.fill(),n.strokeStyle=r,n.lineWidth=3,n.stroke()),n.fillStyle=r,n.beginPath(),n.ellipse(u,o,a?7:10.5,a?9:20,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(u-3,o-(a?4:8),a?2:3.2,a?2.4:4.6,0,0,7),n.fill(),e==="enfado"||e==="triste"){n.globalCompositeOperation="destination-out",n.beginPath();let p=e==="enfado"?1:-1;n.moveTo(u-c*20,o-8+p*8),n.lineTo(u+c*20,o-14-p*4),n.lineTo(u+c*20,o-32),n.lineTo(u-c*20,o-32),n.closePath(),n.fill(),n.globalCompositeOperation="source-over"}let[h,d]={enfado:[10,-7],triste:[-9,5],miedo:[-11,1],sorpresa:[-12,-12],duda:c<0?[2,2]:[-9,-12],feliz:[-3,-2]}[e]??[0,0],f=o-37;n.strokeStyle=Ys(s.pelo,.55),n.lineWidth=6,n.beginPath(),n.moveTo(u-c*14,f+h),n.lineTo(u+c*15,f+d),n.stroke(),n.strokeStyle="#d8574a88",n.lineWidth=3;for(let p=0;p<3;p++)n.beginPath(),n.moveTo(u+c*14+p*7,o+25),n.lineTo(u+c*14+p*7-4,o+36),n.stroke();s.gafas&&(n.strokeStyle="#1d2026",n.lineWidth=5,n.beginPath(),n.roundRect(u-26,o-25,52,50,14),n.stroke())}s.gafas&&(n.beginPath(),n.moveTo(117,o-3),n.lineTo(139,o-3),n.stroke());let l=171;if(n.strokeStyle=r,n.lineWidth=5,s.barba){let c=u=>190-46*Math.min(1,Math.abs(u-128)/128)**2.4*1;n.fillStyle=s.pelo,n.beginPath(),n.moveTo(0,256);for(let u=0;u<=256;u+=8)n.lineTo(u,c(u)+(u/8%2?5:-3));n.lineTo(256,256),n.closePath(),n.fill(),n.lineWidth=2;for(let u=0;u<190;u++){let h=u*61.8%256,d=c(h)+4+u*37%70;n.strokeStyle=u%2?"#ffffff2c":"#00000038",n.beginPath(),n.moveTo(h,d),n.lineTo(h+(h-128)*.03,d+13),n.stroke()}n.fillStyle=s.pelo,n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.ellipse(128,l-11,27,6,0,0,7),n.fill()}if(i>.15)n.fillStyle="#3a0f12",n.beginPath(),n.ellipse(128,l,a?9:13,3+10*i,0,0,7),n.fill(),i>.5&&(n.fillStyle="#b84a50",n.beginPath(),n.ellipse(128,l+6*i,7,3.4*i,0,0,7),n.fill());else{let c={feliz:11,triste:-9,enfado:-5,miedo:-4,sorpresa:0}[e]??1;n.beginPath(),n.moveTo(113,l-c*.3),n.quadraticCurveTo(128,l+c,143,l-c*.3-(e==="duda"?5:0)),n.stroke()}}var X2=(()=>{let n;return()=>{if(n)return n;n=new mt(1,1,6,7),n.translate(0,.5,0);let e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getY(t),s=(i<.35,1);e.setXYZ(t,e.getX(t)*s*(1.15-.15*i),i,e.getZ(t)*.42-.42*i*i*4)}return n.computeVertexNormals(),n}})(),jn=.272,sc=.25,qs=.25;function q2(n,e,t){let i=e.peinado??"revuelto",s=[],r=new ve(e.pelo),o=new O(0,1,0),a=(d,f)=>{let p=new O(Mt(f)*Mt(d),Tn(f),Mt(f)*Tn(d)),x=_=>{let A=new O(Mt(_)*Mt(d),Tn(_),Mt(_)*Tn(d)),b=((Math.abs(Mt(_))/jn)**4+(Math.abs(Tn(_))/sc)**4)**-.25;return A.multiplyScalar(b)},g=x(f),m=x(f+.05).sub(g).normalize();return{P:g,t:m,n:p}},l=(d,f,p,x,g,m=0)=>{let{P:_,t:A,n:b}=a(d,f),T=new O().crossVectors(b,A),y=A.clone().multiplyScalar(Tn(g)).addScaledVector(b,Mt(g)).addScaledVector(T,m).normalize(),v=new O().crossVectors(y,b).normalize(),S=new O().crossVectors(v,y),C=new Rt().makeBasis(v,y,S),M={};r.getHSL(M),s.push({q:new oi().setFromRotationMatrix(C),p:_.addScaledVector(b,-.012),s:[x,p,x],c:new ve().setHSL(M.h+(t()-.5)*.02,M.s*(.8+.3*t()),Math.min(.92,M.l*(.62+.75*t())))})},c=e.gorro,u=d=>Math.abs(Math.atan2(Mt(d),Tn(d)))<1.05,h=()=>{let d=[[jn+.012,.375],[jn+.012,.425]];for(let p=1;p<=8;p++)d.push([jn-.073+.085*Tn(p/8*Ot/2),.427+.085*Mt(p/8*Ot/2)]);d.push([.001,.515]),n.add(Y(new kt(d.map(p=>new se(...p)),40),Kn(U(Ys(e.pelo,.7),{r:.85}),"piel")));let f=Y(new ze(jn*1.02,jn*.98,.26,28,1,!0,Ot*.5+.5,Ot-1),Ki(Ys(e.pelo,.5)),0,qs+.02,0);n.add(f)};if(i==="rizado"){h();let d=[];for(let f=0;f<230;f++){let p=t()*2*Ot,x=Math.abs(Math.atan2(Mt(p),Tn(p)))<1.35?t()*1.02:t()*1.62;if(c&&x<1)continue;let{P:g,n:m}=a(p,x);d.push({p:g.addScaledVector(m,.01+t()*.045).toArray().map((_,A)=>_+(A===1?qs:0)),s:.03+t()*.032,c:r.clone().multiplyScalar(.6+.8*t())})}n.add(nn(new en(1,2),Kn(U("#ffffff",{r:.8}),"tela"),d))}else if(i!=="calvo"){let d=i==="corto"||i==="mono",f=i==="cresta",p=[[.12,10],[.38,16],[.66,22],[.95,26],[1.25,24],[1.55,20],[1.8,16]];for(let[m,_]of p)for(let A=0;A<_;A++){let b=A/_*2*Ot+t()*.3,T=m+(t()-.5)*.2;if(u(b)&&T>.8||c&&T<1.05)continue;if(f&&Math.abs(Mt(b))*Mt(T)>.42&&T<1.1){l(b,T,.09,.03,.1);continue}let v=i==="largo"&&T>.9?.42+t()*.18:f?.24+t()*.08:d?.13+t()*.05:.19+t()*.11,S=f?1.15:i==="largo"?.08+t()*.12:d?.12+t()*.2:T<.8?.35+t()*.6:.2+t()*.4;l(b,T,v,.062+t()*.034,S,(t()-.5)*(d||i==="largo"?.4:.9))}if(!f)for(let m=0;m<15;m++){let _=(m/14-.5)*2.3+(t()-.5)*.08;l(_,c?1:.82+t()*.12,(d?.09:.105)+t()*.065,.058+t()*.026,.12+t()*.16,(t()-.5)*.5)}let x=new Dn(X2(),Kn(U("#ffffff",{r:.7,dos:!0}),"piel"),s.length),g=new Rt;if(s.forEach((m,_)=>{g.compose(m.p.setY(m.p.y+qs),m.q,new O(...m.s)),x.setMatrixAt(_,g),x.setColorAt(_,m.c)}),x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,n.add(x),h(),i==="mono"){let m=[];for(let _=0;_<60;_++){let A=t()*7,b=Math.acos(2*t()-1);m.push({p:[Mt(b)*Tn(A)*.1,.55+Tn(b)*.09,-.16+Mt(b)*Mt(A)*.1],s:[.035,.05,.035],r:[A,b,0],c:r.clone().multiplyScalar(.6+.7*t())})}n.add(nn(new en(1,1),Kn(U("#ffffff",{r:.7}),"tela"),m))}}if(c){let d=Ki(typeof e.gorro=="string"?e.gorro:Ys(e.ropa,.7)),f=new kt([[.001,.3],[.1,.29],[.2,.25],[.275,.16],[.295,.04]].reverse().map(m=>new se(...m)),60),p=f.attributes.position;for(let m=0;m<p.count;m++){let _=Math.atan2(p.getX(m),p.getZ(m)),A=1+.014*Mt(_*34);p.setX(m,p.getX(m)*A),p.setZ(m,p.getZ(m)*A)}f.computeVertexNormals();let x=Y(f,d,0,qs+.07,-.01),g=Y(new it(.29,.034,10,60),d,0,qs+.13,-.01);g.rotation.x=Ot/2,g.scale.z=1.7,n.add(x,g)}}var Gd=["sudadera","chaqueta","sudadera","jersey","camiseta"];function Vd(n){let e=n,t=on(n.nombre+"barrio"),i=Xs(n),s=new Z,r=[...String(n.nombre)].reduce((B,z)=>B*31+z.codePointAt(0)>>>0,7);i&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&Ys(n.armadura,.55))??n.pantalon});let o=i?n.traje&&!n.pecho&&!n.tunica&&!n.bata?"traje":"liso":Gd.includes(n.prenda)?n.prenda:n.pecho?"jersey":n.nombre?.startsWith("Vecino")?Gd[r%5]:"sudadera",a=n.armadura&&!n.tunica?Kn(U(n.ropa,{m:.7,r:.4}),"piel"):Ki(n.ropa),l=Ki(Ys(n.ropa,.74)),c=Ki(n.pantalon,.95),u=Bd(n.mascara??n.piel),h=n.armadura?Kn(U(Ys(n.armadura,.55),{m:.6,r:.45}),"piel"):Bd(n.piel),d=Ki("#e4ddd0"),f=new Z;f.position.y=.8,s.add(f);let p=new Z;f.add(p);let x=(B,z,V=0,ee=0,he=0,Te=0,Q=0)=>(z.position.set(V,ee,he),z.rotation.set(Te,0,Q),B.add(z),z);if(o==="chaqueta"||o==="traje"){x(p,cn(.76,.79,.38,o==="traje"?Ki("#e9e6de"):d,{s:r%7,arruga:.005}),0,.4,0);for(let B of[-1,1])x(p,cn(o==="traje"?.335:.3,.82,.44,a,{s:B+r%5,r:.04,arruga:o==="traje"?.003:.011}),B*(o==="traje"?.244:.262),.4,0),o==="traje"&&x(p,cn(.09,.44,.03,l,{r:.012,arruga:0}),B*.1,.56,.222,0,B*-.2);if(x(p,cn(.8,.82,.2,a,{s:3,arruga:.006}),0,.4,-.125),o==="traje"){let B=Kn(U("#8f2226",{r:.5}),"tela");x(p,cn(.085,.46,.02,B,{r:.008,arruga:0}),0,.47,.2),x(p,cn(.1,.07,.035,B,{r:.012,arruga:0}),0,.73,.2)}else{let B=Y(new it(.235,.05,10,40,Ot*1.45),a,0,.8,-.02);B.rotation.set(Ot/2,0,Ot*.77+Ot/2+0),p.add(B);for(let z of[-1,1])for(let V=0;V<14;V++)x(p,W(.012,.02,.012,U("#b9b4a6",{m:.8,r:.35}),.002),z*.118,.04+V*.055,.226)}}else if(x(p,cn(.8,.8,.41,a,{s:r%7,r:.045,arruga:o==="camiseta"?.006:.011,baja:1}),0,.4,0),o!=="liso"&&o!=="camiseta"&&x(p,cn(.79,.085,.405,l,{canale:.004,arruga:0,r:.03}),0,.03,0),o==="sudadera"){let B=x(p,cn(.46,.2,.035,a,{r:.016,arruga:.003}),0,.2,.213);B.scale.y=1;for(let V of[-1,1])x(p,cn(.012,.17,.02,l,{r:.004,arruga:0}),V*.222,.215,.225,0,V*-.22);let z=Y(new it(.235,.062,12,44),a,0,.8,-.015);z.rotation.x=Ot/2-.16,z.scale.set(1.12,.86,1.1),p.add(z),x(p,cn(.5,.3,.13,a,{r:.06,arruga:.012,s:2}),0,.67,-.25,.1);for(let V of[-1,1])x(p,Y(new ze(.0095,.0095,.23,8),d),V*.085,.6,.222,-.02,V*.05),x(p,Y(new ze(.013,.013,.035,8),U("#8d8a82",{m:.8,r:.3})),V*.091,.475,.224)}else if(o==="jersey"||o==="camiseta"){let B=Y(new it(.225,.028,10,40),l,0,.8,0);if(B.rotation.x=Ot/2,B.scale.y=.78,p.add(B),o==="jersey"&&!n.pecho)for(let z of[.42,.5])x(p,cn(.808,.05,.42,z<.45?d:l,{r:.03,arruga:.006}),0,z,0)}let g=new Z;g.position.y=.8,p.add(g);let m=.085,_=[[.001,0],[jn-m,0]];for(let B=1;B<=8;B++)_.push([jn-m+m*Mt(B/8*Ot/2),m-m*Tn(B/8*Ot/2)]);for(let B=0;B<=8;B++)_.push([jn-m+m*Tn(B/8*Ot/2),sc*2-m+m*Mt(B/8*Ot/2)]);_.push([.001,sc*2]);let A=Y(new kt(_.map(B=>new se(...B)),48),u);g.add(A);let b=new OffscreenCanvas(512,512),T=b.getContext("2d");T.scale(2,2);let y=new fn(b);y.colorSpace=Ut,y.anisotropy=8;let v=1.86,S=new $e(new ze(jn+.002,jn+.002,.46,40,1,!0,-v/2,v),new bn({map:y,transparent:!0,depthWrite:!1,roughness:.6}));S.position.y=qs,g.add(S),!n.capucha&&!n.mascara&&q2(g,n,t);let C=(B,z)=>{let V=new Z,ee=new Z;return ee.position.y=-B,V.add(ee),V.b=ee,V},M=o==="camiseta",w=o==="traje"||M?.004:.013,R=[-1,1].map(B=>{let z=C(.2,.4);x(z,cn(.385,.44,.4,a,{s:B+3,r:.045,arruga:w}),0,-.02,0);let V=z.b;return M?x(V,cn(.35,.4,.365,h,{r:.045,arruga:0}),0,-.2,0):(x(V,cn(.375,.3,.39,a,{s:B+9,r:.045,arruga:w*1.2,baja:1}),0,-.125,0),x(V,cn(.35,.07,.365,l,{canale:o==="traje"?0:.004,r:.025,arruga:0}),0,-.285,0),x(V,cn(.325,.13,.34,h,{r:.045,arruga:0}),0,-.36,0)),z.position.set(B*.597,.6,0),p.add(z),z}),E=Ki(["#2b2a2c","#7a2a26","#3c4a63","#5a4532"][r%4],.7),D=Kn(U("#ded8ca",{r:.8}),"tela"),L=[-1,1].map(B=>{let z=C(.4,.4);return x(z,cn(.392,.43,.4,c,{s:B+5,r:.04,arruga:.008}),0,-.195,0),x(z.b,cn(.4,.31,.41,c,{s:B+11,r:.04,arruga:.015,baja:1}),0,-.14,0),x(z.b,cn(.37,.1,.46,E,{r:.04,arruga:0}),0,-.325,.03),x(z.b,cn(.385,.04,.48,D,{r:.012,arruga:0}),0,-.38,.03),z.position.set(B*.2,0,0),f.add(z),z});(i||n.pecho||n.capa||n.corona||n.escudo||n.capucha)&&Br({...e,traje:e.traje},{K:{cinto:.15,cab:[jn,sc,jn],cuello:.8,hy:.8,sb:.6,brazo:[.4,.4,.21,.2],pierna:[.4,.4,.2,.2],sp:.2,cad:.8,ez:.52},tr:p,cab:g,cad:f,bra:R,pie:L,cy:qs,P:[[0,-.05],[.38,-.02],[.4,.05],[.4,.4],[.4,.74],[.24,.8],[0,.81]],M:(B,z={})=>Kn(U(B,{r:.85,...z}),"tela")}),n.mochila&&x(p,cn(.56,.6,.24,Ki("#8a6a3c"),{r:.07}),0,.4,-.33),n.ser==="nino"&&s.scale.setScalar(.74);let N="";return{g:s,cad:f,tr:p,cab:g,bra:R,pie:L,pinta:(B,z,V)=>{let ee=B+z+V.toFixed(1);ee!==N&&(N=ee,n.mascara?Or(T,B,z,n):W2(T,B,z,V,n),y.needsUpdate=!0)},alto:n.ser==="nino"?1.55:2.1}}var ku=new Map;function Y2(n){if(ku.has(n))return ku.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),s=on(n),r=a=>`rgb(${a},${a},${a})`;if(n==="tablones")for(let a=0;a<16;a++){i.fillStyle=r(205+s()*40),i.fillRect(0,a*32,e,32);let l=i.createLinearGradient(0,a*32,0,a*32+32);l.addColorStop(0,"#0009"),l.addColorStop(.16,"#0000"),l.addColorStop(1,"#fff3"),i.fillStyle=l,i.fillRect(0,a*32,e,32);for(let c=0;c<12;c++)i.fillStyle=`rgba(0,0,0,${s()*.12})`,i.fillRect(s()*e,a*32+4+s()*26,40+s()*160,1)}if(n==="pizarras")for(let a=0;a<16;a++)for(let l=-1;l<12;l++)i.fillStyle=r(110+s()*110),i.fillRect(l*46+(a%2?23:0),a*32,45,31),i.fillStyle="#0007",i.fillRect(l*46+(a%2?23:0),a*32+27,45,5);if(n==="cesped"){i.fillStyle="#5a6a3a",i.fillRect(0,0,e,e);for(let a=0;a<15e3;a++)i.fillStyle=["#6f7c43","#4b5b30","#808a4e","#3f4c2a","#8d8a55"][s()*5|0],i.fillRect(s()*e,s()*e,1.4,3+s()*6)}if(n==="losas")for(let a=0;a<4;a++)for(let l=0;l<4;l++){i.fillStyle=r(165+s()*35),i.fillRect(l*128,a*128,128,128),i.strokeStyle="#0008",i.lineWidth=4,i.strokeRect(l*128,a*128,128,128);for(let c=0;c<160;c++)i.fillStyle=`rgba(0,0,0,${s()*.13})`,i.fillRect(l*128+s()*124,a*128+s()*124,2,2)}let o=new fn(t);return o.colorSpace=Ut,o.wrapS=o.wrapT=Ln,o.anisotropy=8,ku.set(n,o),o}var xs=(n,e,t,i,s=.9)=>{let r=Y2(e).clone();r.repeat.set(t,i),r.needsUpdate=!0;let o=U(n,{r:s});return o.map=o.bumpMap=r,o.bumpScale=2.4,o},Vt=(n,e,t=0,i=0,s=0,r=0)=>(e.position.set(t,i,s),e.rotation.y=r,n.add(e),e);function Z2(n,e){let t=new Z,i=3.6+n()*1.2,s=2.9+(n()<.5?1.7:0),r=4.4+n(),o=1.5+n()*.7,a=["#8f9c8a","#a08a6a","#6f8590","#9a6a58","#b3aa94","#5f7468"][n()*6|0],l=xs(a,"tablones",1,s/2.2),c=U("#d6cfbf",{r:.85}),u=xs(["#5d4a44","#4a4f57","#7a4238"][n()*3|0],"pizarras",2,1.6);Vt(t,W(i,s,r,l,0),0,s/2,0),Vt(t,W(i+.12,.3,r+.12,U("#77736a",{r:1}),0),0,.15,0);for(let m of[-1,1])for(let _ of[-1,1])Vt(t,W(.12,s,.12,c,0),m*i/2,s/2,_*r/2);let h=new Wt;h.moveTo(-i/2,0),h.lineTo(i/2,0),h.lineTo(0,o),h.closePath();let d=new $e(new Gn(h,{depth:r,bevelEnabled:!1}),xs(a,"tablones",.45,.45));d.castShadow=!0,Vt(t,d,0,s,-r/2);let f=Math.hypot(i/2+.3,o*(1+.6/i)),p=Math.atan2(o,i/2);for(let m of[-1,1]){let _=W(f,.1,r+.7,u,0);_.rotation.z=-m*p,_.position.set(m*(i/4+.06),s+o/2-.01,0),t.add(_)}let x=(m,_,A,b,T=1)=>{let y=new Z,v=e&&n()<.62,S=v?U("#ffcf85",{e:"#ff9d3a",ei:1.5+n()}):U("#26323c",{r:.12,m:.3});Vt(y,W(.72*T,.95*T,.05,S,0));for(let[C,M,w,R]of[[.86,.08,0,.5],[.92,.1,0,-.5],[.08,1.05,-.4,0],[.08,1.05,.4,0],[.72,.035,0,0],[.035,.95,0,0]])Vt(y,W(C*T,M*T,.1,c,0),w*T,R*T,.03);Vt(t,y,m,_,A,b)};for(let m of s>4?[1.55,3.7]:[1.55]){x(-i*.28,m,r/2+.02,0),x(i*.28,m,r/2+.02,0);for(let _ of[-r*.25,r*.2])x(i/2+.02,m,_,Ot/2),x(-i/2-.02,m,_,-Ot/2)}x(0,s+o*.36,r/2+.02,0,.62),Vt(t,W(.95,2,.08,U(["#5b2f24","#2f4a4a","#4a3a28"][n()*3|0],{r:.7}),.01),0,1.2,r/2+.04);for(let m of[-.54,.54])Vt(t,W(.1,2.1,.12,c,0),m,1.2,r/2+.06);Vt(t,W(2,.12,1.1,U("#8a8478",{r:1}),0),0,.2,r/2+.5);let g=W(2.2,.08,1.2,u,0);g.rotation.x=.18,g.position.set(0,2.55,r/2+.5),t.add(g);for(let m of[-.95,.95])Vt(t,W(.1,2.3,.1,c,0),m,1.35,r/2+.95);return Vt(t,W(.5,1.5,.5,xs("#8a5a48","pizarras",.5,1),0),i*.26,s+o*.75,-r*.2),t}function Vu(n){let e=new Z,t=1.5+n()*.8,i=Y(new ze(.09,.17,t+.5,9),U("#4d3d2e",{r:1}),0,t/2,0),s=[],r=["#4a5f34","#5b6b35","#3f5531","#6d7038"][n()*4|0];e.add(i);let o=[...Array(6)].map(()=>[(n()-.5)*1.3,t+.5+n()*1.2,(n()-.5)*1.3,.55+n()*.4]);for(let a=0;a<620;a++){let l=o[a%6],c=n()*7,u=Math.acos(2*n()-1),h=l[3]*(.75+.3*n());s.push({p:[l[0]+Mt(u)*Tn(c)*h,l[1]+Tn(u)*h*.85,l[2]+Mt(u)*Mt(c)*h],r:[n()*6,n()*6,n()*6],s:.1+n()*.09,c:new ve(r).multiplyScalar(.55+.8*n())})}return e.add(nn(new Mi(1,5),U("#ffffff",{r:1,dos:!0}),s)),e}function Hd(n,e,t){let i=new Z,s=[],r=e.noche,o=Y(new Pt(160,160),xs("#a6a58e","cesped",40,40,1));o.rotation.x=-Ot/2,i.add(o);let a=Y(new Pt(6.4,120),U("#d2d2d6",{mapa:It("asfalto"),rep:[2,38],r:e.clima==="lluvia"?.22:.8,relieve:1.5}),0,.012,-40);a.rotation.x=-Ot/2,i.add(a);let l=[];for(let _=0;_<16;_++)l.push({p:[0,.02,9-_*4.4]});i.add(nn(new Lt(.13,.008,1.7),U("#b8b19c",{r:1}),l,!1));let c=[];for(let _ of[-1,1]){let A=W(1.7,.16,120,xs("#a9a59b","losas",1.3,90,1),0);Vt(i,A,_*4.05,.06,-40);for(let b=-2;b<7;b++){let T=2-b*6.6;Vt(i,Z2(n,r),_*(9.2+n()*.8),0,T,-_*Ot/2),Vt(i,Vu(n),_*(5.7+n()*.5),0,T+3.3),b%2===0&&(Vt(i,t(r),_*3.5,.1,T+1.6),s.push([_*3.5,3.1,T+1.6]));for(let y=0;y<9;y++)Math.abs(y-4)>1&&c.push({p:[_*5.1,.5,T-2.2+y*.55],s:[.05,.8,.16]});for(let y of[.35,.68])for(let v of[-1.65,1.65])c.push({p:[_*5.13,y,T+v],s:[.04,.07,1.35]})}for(let b=0;b<5;b++){let T=4-b*9;Vt(i,Y(new ze(.09,.12,6.4,8),U("#54483a",{r:1})),_*4.75,3.2,T),Vt(i,W(1.3,.1,.1,U("#54483a",{r:1}),0),_*4.75,6,T);for(let y of[-.5,.5])if(b<4){let v=new xn([[0,6.08,T],[0,5.5,T-4.5],[0,6.08,T-9]].map(S=>new O(_*4.75+y,S[1],S[2])));i.add(new $e(new dn(v,14,.014,4),U("#15161a",{r:1})))}}}i.add(nn(new Lt(1,1,1),U("#cfc8b8",{r:.95}),c));let u=new Z,h=xs("#a8a18c","losas",1.2,4),d=xs("#4d5560","pizarras",2,3),f=U("#8b8472",{r:1});Vt(u,W(3.2,11,3.2,h,0),0,5.5,0);for(let _ of[4.2,7.6,11])Vt(u,W(3.5,.28,3.5,f,0),0,_,0);for(let _ of[-1,1])for(let A of[-1,1])Vt(u,W(.42,11.4,.42,f,0),_*1.6,5.7,A*1.6),Vt(u,Y(new mt(.3,1.3,4),d),_*1.6,12,A*1.6,Ot/4);Vt(u,Y(new mt(2.05,6.2,4),d),0,14.2,0,Ot/4),Vt(u,W(.07,1.1,.07,U("#b99a4a",{m:.7,r:.4}),0),0,17.7,0),Vt(u,W(.55,.07,.07,U("#b99a4a",{m:.7,r:.4}),0),0,17.9,0);for(let _=0;_<6;_++)Vt(u,W(.95,.09,.1,U("#2a2622"),0),0,8.4+_*.3,1.66);let p=Y(new ze(1.05,1.05,.12,48),U("#d9cfae",{r:.7,...r&&{e:"#ffc873",ei:.55}}),0,6,1.64);p.rotation.x=Ot/2,u.add(p);let x=Y(new it(1.08,.1,10,48),U("#4b3b2a",{r:.8}),0,6,1.7);u.add(x);for(let _=0;_<12;_++){let A=_*Ot/6,b=W(.06,_%3?.16:.28,.04,U("#2a211a"),0);b.position.set(Mt(A)*.84,6+Tn(A)*.84,1.72),b.rotation.z=-A,u.add(b)}for(let[_,A]of[[.52,-.12],[.76,.02]]){let b=W(.07,_,.05,U("#1d1712"),0);b.position.set(Mt(A)*_/2,6+Tn(A)*_/2,1.76),b.rotation.z=-A,u.add(b)}Vt(u,W(1.3,2.5,.12,U("#4a3423",{r:.9}),0),0,1.25,1.64),Vt(u,W(5.4,4.6,8,h,0),0,2.3,-5);let g=new Wt;g.moveTo(-2.9,0),g.lineTo(2.9,0),g.lineTo(0,2.6),g.closePath();let m=new $e(new Gn(g,{depth:8.4,bevelEnabled:!1}),d);return m.castShadow=!0,Vt(u,m,0,4.6,-9.2),Vt(i,u,0,0,-24),{g:i,luces:s,viejo:!0}}function Wd(n){let e=new Z,t={t:{value:0}},i=new zn({side:Ft,fog:!1,uniforms:t,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform float t;${kd}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
float red(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=h2(n+g);o=.5+.45*sin(t*.55+6.28*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void main(){float d=length(w-cameraPosition);vec2 p=w.xz*.42+vec2(fb(vec3(w.xz*.35,t*.12)),fb(vec3(w.zx*.35,t*.1+9.)))*2.6;float r1=red(p),r2=red(p*2.3+4.),n=fb(vec3(w.xz*.22,t*.06)),fi=fb(vec3(w.xz*2.6,t*.3));vec3 c=mix(vec3(.012,.085,.115),vec3(.05,.27,.32),n*1.25);float l=smoothstep(.09,.0,r1)*smoothstep(.38,.7,n+.25*fi)+.38*smoothstep(.1,.0,r2)*smoothstep(.35,.7,fi);c+=vec3(.5,.82,.82)*l*.85+vec3(.05,.14,.15)*fi;c=mix(c,vec3(.03,.16,.2),smoothstep(14.,62.,d)*.92);gl_FragColor=vec4(c,1.);}`}),s=new $e(new Pt(170,170),i);s.rotation.x=Ot/2,s.position.set(0,n,-20),s.userData.cielo=!0,e.add(s);let r=new tn({color:"#0a2830",transparent:!0,opacity:.8,fog:!1}),o=new Z,a=new $e(new kt([[.001,-4.4],[.16,-4.2],[.22,-3.2],[.5,-2],[.95,-.4],[1.12,1.1],[.98,2.5],[.55,3.5],[.001,3.85]].map(p=>new se(...p)),30),r);a.rotation.x=Ot/2,a.scale.z=.55,o.add(a);let l=(p,x,g,m)=>{let _=new Wt;_.moveTo(0,.3),_.quadraticCurveTo(g*.6,.35,g,-.55),_.quadraticCurveTo(g*.5,-.35,0,-.35);let A=new $e(new li(_,12),r.clone());return A.material.side=Ft,A.rotation.set(Ot/2,0,0),A.position.set(p,0,x),m&&(A.scale.x=-1),o.add(A),A},c=[l(.85,1.3,2.5),l(-.85,1.3,2.5,1)],u=[l(.05,-4.2,1.35),l(-.05,-4.2,1.35,1)];e.add(o);let h=160,d=new Dn(new _e(1,8,6),r,h),f=new Jt;return d.frustumCulled=!1,e.add(d),e.traverse(p=>{p.castShadow=!1,p.userData.adorno=!0}),{g:e,pon(p){t.t.value=p,o.position.set(-6+p*.55,n-1.25+.15*Mt(p*.5),-15),o.rotation.set(.05*Mt(p*.7),Ot/2-.35,.12*Mt(p*.5)),c.forEach((x,g)=>{x.rotation.y=(g?-1:1)*.28*Mt(p*.9)}),u.forEach(x=>{x.rotation.x=Ot/2+.3*Mt(p*1.1)});for(let x=0;x<h;x++){let g=x*2.399,m=.4+2.6*Math.sqrt(x/h),_=p*.25+x%2*2.6;f.position.set(5+Mt(_)*3+Tn(g)*m,n-2.2+Mt(g*3+p)*.35,-22+Tn(_)*2+Mt(g)*m*.6),f.rotation.y=_+Ot/2,f.scale.set(.05,.06,.17),f.updateMatrix(),d.setMatrixAt(x,f.matrix)}d.instanceMatrix.needsUpdate=!0}}}var Qn=Math.sin,Zs=Math.cos,Et=Math.PI,wi={ladrillos:"piezas",plastilina:"barro",dibujos:"toon",goma:"goma",comic:"heroe",anime:"anime",poligonos:"facetas",maqueta:"peon",papel:"recorte",riso:"recorte",vidriera:"recorte",sombras:"sombra",ukiyo:"kimono",acuarela:"cuento",oleo:"gola",grabado:"chistera",archivo:"abrigo",realista:"humano",cine:"humano",vhs:"humano",termica:"humano",holograma:"malla",retro:"consola",pizarra:"palo",linea:"palo",plano:"palo",boceto:"tubo",inflado:"globo",atleta:"atleta",arcade:"humano",nocturno:"humano",ilustrado:"lamina",soleado:"vecino",muneco:"alambre",manga:"manga"},Zu=n=>{let e=new ve(n.ropa).getHSL({}).h;return e<.12||e>.9?"#1f56c4":"#d3222a"},Qi={cad:.98,pierna:[.45,.42,.095,.05],sp:.1,brazo:[.29,.27,.062,.038],sb:.25,hy:.53,cuello:.64,rc:.062,cab:[.135,.175,.155],cara:"humano",miembro:"capsula",torso:[[0,-.06],[.15,-.05],[.17,.03],[.155,.18],[.19,.38],[.225,.5],[.17,.58],[.06,.63],[0,.64]],ez:.62,mano:[.042,.075,.03],pie:[.1,.09,.27],ojos:1},Xu={humano:Qi,malla:{...Qi,lados:7},abrigo:{...Qi,faldon:[.19,.31,.5],solapa:!0},chistera:{...Qi,faldon:[.19,.34,.56],solapa:!0,sombrero:"chistera"},gola:{...Qi,faldon:[.2,.4,.62],gola:!0},heroe:{...Qi,cad:1,pierna:[.47,.43,.125,.07],sp:.13,brazo:[.32,.3,.1,.065],sb:.39,hy:.58,cuello:.72,rc:.1,cab:[.155,.2,.17],cara:"heroe",torso:[[0,-.06],[.17,-.05],[.18,.04],[.19,.2],[.31,.42],[.38,.56],[.27,.67],[.1,.72],[0,.73]],ez:.56,mano:[.075,.095,.06],pie:[.14,.12,.34],botas:!0,cinto:!0,menton:1.12},atleta:{...Qi,cad:1,pierna:[.46,.44,.115,.05],sp:.125,brazo:[.31,.29,.08,.046],sb:.315,hy:.55,cuello:.69,rc:.082,cab:[.135,.178,.155],torso:[[0,-.06],[.165,-.05],[.17,.03],[.16,.16],[.225,.36],[.285,.5],[.2,.61],[.085,.68],[0,.69]],ez:.56,mano:[.05,.08,.038],pie:[.115,.1,.29],botas:!0,atleta:!0},anime:{cad:.84,pierna:[.4,.37,.075,.04],sp:.085,brazo:[.25,.25,.045,.032],sb:.185,hy:.4,cuello:.47,rc:.042,cab:[.29,.3,.28],cara:"anime",miembro:"capsula",torso:[[0,-.05],[.13,-.04],[.14,.02],[.1,.16],[.14,.34],[.155,.41],[.1,.46],[0,.47]],ez:.7,mano:[.04,.06,.035],pie:[.1,.08,.22],botas:!0,falda:!0,pelo:"puas",menton:.8},toon:{cad:.66,pierna:[.34,.3,.045,.04],sp:.12,brazo:[.3,.3,.04,.036],sb:.25,hy:.5,cuello:.58,rc:.05,cab:[.33,.38,.3],cara:"toon",miembro:"goma",torso:"vario",ez:.72,mano:[.085,.095,.06],pie:[.17,.11,.33],nariz:.06,orejas:!0,brio:1.5},goma:{cad:.66,pierna:[.34,.3,.048,.044],sp:.13,brazo:[.34,.32,.042,.04],sb:.22,hy:.44,cuello:.5,rc:.05,cab:[.37,.37,.34],cara:"goma",miembro:"goma",negro:!0,torso:[[0,-.16],[.22,-.13],[.31,0],[.3,.14],[.22,.34],[.12,.47],[0,.5]],ez:.85,mano:[.125,.12,.09],guante:!0,pie:[.24,.17,.44],orejas:!0,brio:2.2},barro:{cad:.5,pierna:[.24,.24,.105,.1],sp:.16,brazo:[.29,.27,.078,.07],sb:.3,hy:.42,cuello:.5,rc:.1,cab:[.4,.36,.36],cara:"barro",miembro:"goma",torso:[[0,-.14],[.26,-.12],[.36,.04],[.35,.2],[.26,.42],[.13,.52],[0,.54]],ez:.85,mano:[.11,.11,.09],dedos:!0,pie:[.27,.16,.36],nariz:.085,orejas:!0,brio:1.2},globo:{cad:.46,pierna:[.2,.22,.14,.13],sp:.19,brazo:[.24,.24,.115,.11],sb:.36,hy:.42,cuello:.5,rc:.12,cab:[.46,.43,.43],cara:"punto",gr:1.25,miembro:"goma",torso:[[0,-.2],[.27,-.17],[.41,0],[.44,.16],[.36,.36],[.2,.5],[0,.55]],ez:.95,mano:[.15,.15,.14],pie:[.28,.2,.36],brio:1.9},cuento:{cad:.56,pierna:[.27,.24,.06,.045],sp:.11,brazo:[.29,.26,.075,.055],sb:.2,hy:.6,cuello:.7,rc:.05,cab:[.27,.27,.26],cara:"punto",miembro:"capsula",torso:[[0,-.2],[.4,-.2],[.41,-.16],[.33,.1],[.22,.42],[.17,.6],[.1,.7],[0,.71]],ez:.86,mano:[.055,.065,.05],pie:[.13,.09,.24],bufanda:!0,nariz:.035},lamina:{cad:.52,pierna:[.24,.22,.1,.085],sp:.13,brazo:[.27,.24,.088,.07],sb:.235,hy:.47,cuello:.55,rc:.07,cab:[.36,.33,.32],cara:"punto",gr:1.45,miembro:"capsula",torso:[[0,-.2],[.3,-.2],[.315,-.16],[.27,.04],[.255,.2],[.25,.4],[.17,.52],[.08,.57],[0,.58]],ez:.8,mano:[.08,.085,.075],pie:[.18,.15,.29],nariz:.03,orejas:!0,fina:!0,correa:[.268,.06]},vecino:{cad:.9,pierna:[.43,.39,.1,.075],sp:.115,brazo:[.29,.27,.07,.05],sb:.265,hy:.5,cuello:.6,rc:.07,cab:[.2,.235,.2],cara:"punto",gr:1.1,miembro:"capsula",torso:[[0,-.08],[.19,-.08],[.2,.02],[.2,.2],[.225,.4],[.2,.53],[.08,.59],[0,.6]],ez:.72,mano:[.065,.085,.05],dedos:!0,pie:[.13,.11,.31],nariz:.05,orejas:!0,correa:[.2,.02]},alambre:{cad:.6,pierna:[.3,.28,.03,.028],sp:.1,brazo:[.29,.28,.028,.026],sb:.2,hy:.4,cuello:.47,rc:.05,cab:[.42,.38,.36],cara:"palo",miembro:"goma",torso:[[0,-.14],[.2,-.14],[.225,-.08],[.23,.16],[.2,.36],[.11,.46],[0,.48]],ez:.78,mano:[.05,.05,.05],pie:[.12,.08,.23],alambre:!0,blanca:!0,fina:!0,brio:1.6},peon:{cad:.5,pierna:[.2,.2,.05,.05],sp:.1,brazo:[.25,.22,.075,.065],sb:.235,hy:.62,cuello:.74,rc:.09,cab:[.28,.28,.28],cara:"punto",miembro:"capsula",torso:[[0,-.44],[.3,-.44],[.32,-.4],[.31,-.1],[.25,.4],[.2,.62],[.1,.74],[0,.75]],ez:1,mano:[.07,.07,.07],base:!0,sinPies:!0},facetas:{cad:.8,pierna:[.38,.34,.085,.05],sp:.13,brazo:[.32,.3,.075,.045],sb:.24,hy:.56,cuello:.66,rc:.07,cab:[.25,.3,.25],cara:"faceta",miembro:"capsula",lados:5,torso:[[0,-.06],[.2,-.06],[.21,.1],[.3,.5],[.12,.66],[0,.67]],ez:.8,mano:[.06,.08,.05],pie:[.13,.1,.28],pelo:"puas",facetas:!0},consola:{...Qi,cad:.92,pierna:[.42,.4,.12,.1],sp:.13,brazo:[.29,.28,.085,.075],sb:.33,hy:.52,cuello:.62,rc:.09,cab:[.19,.22,.19],lados:4,facetas:!0,torso:[[0,-.08],[.23,-.08],[.2,.12],[.35,.52],[.3,.6],[0,.62]],ez:.6,mano:[.085,.11,.08],pie:[.16,.13,.36],pelo:"puas",cara:"heroe"},piezas:{cad:.74,pierna:[.36,.3,.13,.13],sp:.165,brazo:[.29,.26,.085,.085],sb:.42,hy:.52,cuello:.62,rc:.12,cab:[.25,.25,.25],cara:"punto",miembro:"bloque",cubo:!0,torso:"cubo",mano:[.09,.08,.09],pie:[.29,.12,.36],rigido:!0},palo:{cad:.86,pierna:[.42,.4,.042,.04],sp:.05,brazo:[.33,.32,.038,.036],sb:.05,hy:.5,cuello:.56,rc:.035,cab:[.29,.29,.29],cara:"palo",miembro:"goma",torso:[[0,-.04],[.06,-.03],[.06,.2],[.06,.5],[.04,.56],[0,.57]],ez:1,mano:[.055,.055,.055],pie:[.09,.07,.2],hilo:!0,brio:1.3},tubo:{cad:.86,pierna:[.42,.4,.036,.036],sp:.09,brazo:[.33,.31,.034,.034],sb:.16,hy:.46,cuello:.56,rc:.034,cab:[.27,.3,.1],cara:"tubo",miembro:"goma",torso:"aro",ez:1,mano:[.05,.05,.05],pie:[.07,.06,.2],luz:!0,brio:1.2},recorte:{cad:.84,pierna:[.41,.38,.085,.045],sp:.12,brazo:[.32,.3,.07,.045],sb:.23,hy:.5,cuello:.6,rc:.06,cab:[.24,.27,.24],cara:"recorte",miembro:"capsula",torso:"geo",ez:.8,mano:[.06,.07,.06],pie:[.12,.09,.3],plano:.16,remaches:!0},sombra:{cad:.9,pierna:[.42,.4,.075,.035],sp:.09,brazo:[.36,.36,.055,.03],sb:.2,hy:.5,cuello:.64,rc:.045,cab:[.2,.24,.2],cara:"hueco",miembro:"capsula",torso:[[0,-.2],[.25,-.2],[.2,-.05],[.15,.1],[.26,.47],[.1,.6],[0,.62]],ez:.8,mano:[.045,.1,.045],pie:[.09,.08,.3],plano:.1,sombrero:"cono",varillas:!0},kimono:{cad:.78,pierna:[.36,.34,.06,.05],sp:.1,brazo:[.28,.26,.07,.05],sb:.2,hy:.56,cuello:.66,rc:.06,cab:[.19,.23,.2],cara:"ukiyo",miembro:"capsula",torso:[[0,-.52],[.3,-.52],[.27,-.2],[.23,.06],[.23,.34],[.22,.52],[.1,.66],[0,.67]],ez:.72,mano:[.045,.065,.035],pie:[.11,.07,.24],mangas:!0,obi:!0,mono:!0}},qu={heroe:{sb:.275,brazo:[.32,.3,.068,.046],sp:.11,pierna:[.47,.43,.1,.055],menton:void 0,torso:[[0,-.06],[.19,-.05],[.2,.04],[.14,.2],[.21,.42],[.26,.56],[.18,.66],[.07,.72],[0,.73]]},sombra:{sombrero:null,mono:!0,torso:[[0,-.3],[.36,-.3],[.3,-.12],[.13,.12],[.22,.46],[.1,.6],[0,.62]]},atleta:{sb:.25,brazo:[.3,.28,.056,.036],sp:.11,pierna:[.46,.44,.1,.046],torso:[[0,-.06],[.175,-.05],[.18,.03],[.135,.18],[.18,.38],[.21,.5],[.15,.6],[.07,.67],[0,.69]]},facetas:{torso:[[0,-.3],[.4,-.3],[.17,.3],[.21,.52],[.09,.66],[0,.67]]}};Xu.manga={...Xu.heroe,sb:.34,brazo:[.31,.29,.082,.052],pierna:[.47,.43,.1,.056],cinto:!1,pelo:"puas"};qu.manga=qu.heroe;var $2={geo:[[[0,-.2],[.4,-.2],[.12,.56],[0,.58]],[[0,-.08],[.16,-.08],[.36,.5],[.3,.58],[0,.6]],[[0,-.2],[.26,-.16],[.37,.08],[.33,.34],[.16,.56],[0,.6]]],vario:[[[0,-.14],[.17,-.13],[.2,0],[.33,.42],[.28,.54],[.1,.6],[0,.61]],[[0,-.18],[.33,-.16],[.38,0],[.2,.44],[.1,.58],[0,.6]],[[0,-.16],[.24,-.15],[.27,0],[.27,.4],[.2,.55],[0,.6]]]},Pe=(n,e,t=0,i=0,s=0,r)=>{let o=new $e(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,s),r&&o.scale.set(...Array.isArray(r)?r:[r,r,r]),o.userData.hecho=!0,o},Hu=(n,e,t,i=1)=>{let s=n.map(([o,a])=>new se(Math.max(o,1e-4),a)),r=Pe(new kt(t>9?new Si(s).getPoints(28).map(o=>new se(Math.max(o.x,1e-4),o.y)):s,t),e);return r.scale.z=i,t===4&&(r.rotation.y=Et/4),r},Yu=(n,e,t,i,s)=>{let r=[];for(let o=0;o<=6;o++)r.push([e*Qn(o/6*Et/2),e*Zs(o/6*Et/2)]);r.push([(e+t)/2,-n/2]);for(let o=0;o<=6;o++)r.push([t*Zs(o/6*Et/2),-n-t*Qn(o/6*Et/2)]);return Pe(new kt(r.map(([o,a])=>new se(Math.max(o,1e-4),a)).reverse(),s),i)};function Xd([n,e,t,i],s){let r=new Z,o=new Z,a=16,l=12,c=new Ht,u=new Float32Array((a+1)*(l+1)*3),h=new Float32Array(u.length),d=[];o.position.y=-n,r.add(o);for(let T=0;T<a;T++)for(let y=0;y<l;y++){let v=T*(l+1)+y;d.push(v,v+1,v+l+1,v+1,v+l+2,v+l+1)}c.setAttribute("position",new In(u,3)),c.setAttribute("normal",new In(h,3)),c.setAttribute("uv",new In(new Float32Array(u.length/3*2),2)),c.setIndex(d);let f=Pe(c,s);f.frustumCulled=!1,r.add(f,Pe(new _e(t,14,10),s)),r.b=o;let p=new O,x=new O,g=new O,m=new O,_=new O,A=new O(1,0,0),b=new O;return r.dobla=()=>{p.set(0,-e,0).applyEuler(o.rotation),p.y-=n;let T=-n*1.12;for(let y=0;y<=a;y++){let v=y/a,S=1-v,C=t+(i-t)*v;x.set(p.x*v*v,2*v*S*T+p.y*v*v,p.z*v*v),g.set(2*v*p.x,2*(S-v)*T+2*v*p.y,2*v*p.z).normalize(),_.crossVectors(g,A).normalize(),m.crossVectors(_,g);for(let M=0;M<=l;M++){let w=M/l*2*Et,R=(y*(l+1)+M)*3;b.copy(m).multiplyScalar(Zs(w)).addScaledVector(_,Qn(w)),u[R]=x.x+b.x*C,u[R+1]=x.y+b.y*C,u[R+2]=x.z+b.z*C,h[R]=b.x,h[R+1]=b.y,h[R+2]=b.z}}c.attributes.position.needsUpdate=c.attributes.normal.needsUpdate=!0},r.dobla(),r}function qd([n,e,t,i],s,r,o,a){let l=new Z,c=new Z,u=(t+i)/2;if(c.position.y=-n,a){let h=W(t*2,n+t*.4,t*2,s,.015),d=W(i*1.96,e,i*1.96,r,.015);h.position.y=-n/2,d.position.y=-e/2,l.add(h),c.add(d)}else l.add(Yu(n,t,u,s,o)),c.add(Yu(e,u,i,r,o));return l.add(c),l.b=c,l}var Yd={enfado:[16,-10],triste:[-12,8],miedo:[-14,6],sorpresa:[-14,-14],duda:[-14,0],feliz:[-6,-6]},J2={feliz:22,triste:-17,enfado:-11,miedo:-8,sorpresa:0,duda:4};function j2(n,e,t,i,s,r,o){let a=e.cara,l=t==="sorpresa"||t==="miedo",c=a==="tubo"?"#eaffff":a==="hueco"?"#fff3d0":"#1b181d",u=(M,w,R,E,D,L)=>{n.beginPath(),n.ellipse(M,w,R,E,0,0,7),D&&(n.fillStyle=D,n.fill()),L&&(n.lineWidth=L,n.strokeStyle=c,n.stroke())},h=(M,w,R=c)=>{n.strokeStyle=R,n.lineWidth=w,n.beginPath(),n.moveTo(M[0],M[1]),M.length>4?n.quadraticCurveTo(M[2],M[3],M[4],M[5]):n.lineTo(M[2],M[3]),n.stroke()};n.clearRect(0,0,256,256),n.lineCap=n.lineJoin="round";let d=J2[t]??9,[f,p]=Yd[t]??[0,0],[x,g]={humano:[43,112],ukiyo:[44,112],heroe:[45,110],anime:[55,132],toon:[36,98],goma:[31,92],barro:[46,96],punto:[46,116],recorte:[44,108],palo:[40,108],tubo:[42,112],hueco:[44,112],faceta:[46,116]}[a],m={humano:187,ukiyo:188,heroe:188,anime:196,toon:176,goma:176,barro:182,punto:166,recorte:176,palo:166,tubo:176,hueco:182,faceta:176}[a],_=new ve(r.piel),A=M=>"#"+M.getHexString(),b=A(_.clone().multiplyScalar(.62)),T=A(_.clone().multiplyScalar(.72).lerp(new ve("#b0323a"),.35)),y=["tubo","hueco","palo"].includes(a)?c:r.pelo;if(r.barba&&(n.fillStyle=r.pelo,n.beginPath(),n.moveTo(26,128),n.quadraticCurveTo(44,160,84,158),n.quadraticCurveTo(128,142,172,158),n.quadraticCurveTo(212,160,230,128),n.lineTo(236,256),n.lineTo(20,256),n.fill()),["punto","toon","barro","anime"].includes(a))for(let M of[-1,1])u(128+M*(a==="anime"?78:80),a==="punto"?146:a==="anime"?172:150,a==="punto"?23:18,a==="punto"?17:10,a==="punto"?"#ff6f6f70":"#ff5a5a38");a==="recorte"&&(u(202,150,20,20,"#e8564a66"),u(54,150,20,20,"#e8564a66"));for(let M of[-1,1]){let w=128+M*x,R=g;if(a==="goma"||a==="toon"){let N=a==="goma"?32:33,G=(a==="goma"?46:38)*(l?1.12:1);if(!i)u(w,R,N,G,a==="goma"?"#fff":A(_),6),h([w-N+4,R+8,w,R+24,w+N-4,R+8],7);else{u(w,R,N,G,"#fff",6);let B=w-M*7,z=R+9,V=l?.62:1;u(B,z,13*V,(a==="goma"?24:15)*V,c),a==="goma"?(n.fillStyle="#fff",n.beginPath(),n.moveTo(B,z-2),n.lineTo(B+20,z-22),n.lineTo(B+22,z-4),n.fill()):u(B+4,z-5,4.5,4.5,"#fff")}}else if(a==="anime"){let G=l?45:41;if(!i)h([w-32,R+8,w,R+26,w+32,R+8],8);else{n.save(),u(w,R,32,G,"#fff"),n.clip();let B=r.ojo??["#2f8fe0","#7a4fd0","#d0603a","#2fa57a","#b8468a"][o],z=n.createLinearGradient(0,R-40,0,R+40);z.addColorStop(0,"#1a1430"),z.addColorStop(.45,B),z.addColorStop(1,"#f4f7ff"),n.fillStyle=z,n.beginPath(),n.ellipse(w-M*3,R+3,25,G-2,0,0,7),n.fill(),u(w-M*3,R+5,l?7:11,l?11:17,"#160f22"),n.restore(),u(w+8,R-16,10,12,"#fff"),u(w-10,R+18,5,6,"#ffffffdd"),h([w-32-2,R-14,w,R-G-14,w+32+2,R-14],9),h([w+M*32,R-14,w+M*42,R-22],7)}}else if(a==="humano"||a==="ukiyo"){let G=l?15:a==="ukiyo"?6:10.5;i?(n.save(),n.beginPath(),n.moveTo(w-21,R+1),n.quadraticCurveTo(w,R-G*1.7,w+21,R),n.quadraticCurveTo(w,R+G*1.35,w-21,R+1),n.fillStyle="#f7f4ef",n.fill(),n.clip(),u(w,R-1,10.5,10.5,r.ojo??["#5a3a22","#3f2a1a","#4a6b8a","#5d6b3a","#2d1f16"][o]),u(w,R-1,5,5,"#0d0a0a"),u(w+3.5,R-5,2.6,2.6,"#fff"),n.restore(),h([w-21-1,R,w,R-G*1.75,w+21+1,R-1],5),a==="humano"&&h([w-21+2,R-9,w,R-G*1.7-9,w+21-2,R-9],2,b)):h([w-21,R+1,w,R+8,w+21,R+1],4,b)}else if(a==="heroe")i?(n.fillStyle="#fff",n.beginPath(),n.moveTo(w-M*21,R+9),n.lineTo(w-M*19,R-4),n.lineTo(w+M*24,R-(l?18:11)),n.lineTo(w+M*14,R+13),n.closePath(),n.fill(),u(w,R+1,l?5:8,l?5:9,"#1d4fa0"),u(w,R+1,4,4,c),h([w-M*22,R-3,w+M*26,R-(l?21:13)],7)):h([w-22,R+4,w+22,R+4],7),h([w+M*34,150,w+M*22,176],3,b);else if(a!=="barro")if(a==="hueco")i?(n.fillStyle=c,n.beginPath(),n.moveTo(w-24,R),n.quadraticCurveTo(w,R-(l?40:22),w+24,R),n.quadraticCurveTo(w,R+(l?30:12),w-24,R),n.fill()):h([w-22,R,w+22,R],8);else if(a==="tubo")i?(n.lineWidth=11,n.strokeStyle=c,n.beginPath(),t==="feliz"?n.arc(w,R+10,19,Et,2*Et):n.ellipse(w,R,l?20:13,l?24:19,0,0,7),n.stroke()):h([w-20,R+4,w+20,R+4],11);else{let N=(e.gr??1)*(a==="palo"?1.25:a==="faceta"?1.2:1);i?(l&&u(w,R,21*N,25*N,"#fff",5),u(w,R,(l?8:11)*N,(l?8:a==="recorte"?11:14)*N,c),!l&&a!=="recorte"&&u(w+4*N,R-5*N,3.6*N,3.6*N,"#fff")):h([w-14*N,R,w,R+10,w+14*N,R],8)}let E={goma:60,toon:54,anime:66,humano:27,ukiyo:38,heroe:27,barro:66,tubo:44,hueco:42}[a]??38,D={heroe:13,humano:8,ukiyo:5,anime:5,goma:9,toon:11,barro:13,tubo:9}[a]??8,L=a==="anime"?24:21;if(Yd[t]||["humano","heroe","anime","toon","barro","ukiyo"].includes(a)){let N=a==="goma"?c:y;h([w-M*L,R-E+(t==="duda"&&M>0?2:f),w,R-E-6+(f+p)/2,w+M*L,R-E+(t==="duda"&&M>0?4:p)],D,N)}if(r.gafas){let N={goma:46,toon:46,anime:48,barro:50,humano:31,ukiyo:31,heroe:32}[a]??32;n.lineWidth=a==="humano"?5:8,n.strokeStyle=["tubo","hueco"].includes(a)?c:"#20242c",n.beginPath(),n.ellipse(w,R,Math.min(N,x+(N>40?6:-3)),N*.86,0,0,7),n.stroke(),M>0&&h([128-x+N*.9,R-4,128+x-N*.9,R-4],6)}}a==="goma"&&u(128,142,17,12,c),(a==="faceta"||a==="recorte")&&(n.fillStyle=b,n.beginPath(),n.moveTo(128,116),n.lineTo(146,152),n.lineTo(118,152),n.fill()),a==="anime"&&h([128,168,125,172],4,b),a==="ukiyo"&&h([134,108,140,152,124,156],4,b);let v={goma:58,toon:36,anime:15,humano:25,ukiyo:11,heroe:27,barro:42,punto:20,recorte:25,palo:27,tubo:30,hueco:28,faceta:24}[a],S=a==="tubo"||a==="hueco"?c:"#5b1420",C=l?Math.max(s,.55):s;if(C>.15){let M=(a==="goma"?40:a==="toon"||a==="barro"?30:a==="anime"?20:a==="humano"||a==="ukiyo"?14:20)*C,w=v*(l?.6:.9);n.fillStyle=S,n.beginPath(),["goma","toon","anime"].includes(a)&&!l?(n.moveTo(128-w,m-4),n.quadraticCurveTo(128,m+3,128+w,m-4),n.quadraticCurveTo(128+w*.7,m+M*1.25,128,m+M*1.25),n.quadraticCurveTo(128-w*.7,m+M*1.25,128-w,m-4)):n.ellipse(128,m,w,4+M*.8,0,0,7),n.fill(),S!==c&&(n.save(),n.clip(),u(128,m+M*1.1,w*.6,M*.5,"#e8616c"),["humano","heroe","toon"].includes(a)&&(n.fillStyle="#fff",n.fillRect(128-w*.8,m-4-M,w*1.6,M*.95)),n.restore()),a==="humano"&&(n.lineWidth=6,n.strokeStyle=T,n.stroke())}else{let M=d*(a==="goma"?1.7:a==="toon"||a==="barro"?1.25:a==="humano"||a==="heroe"?.5:a==="anime"||a==="ukiyo"?.45:1),w={humano:7,ukiyo:7,heroe:7,anime:5,tubo:11,hueco:9,palo:9}[a]??8;if(h([128-v,m-M*.4,128,m+M,128+v,m-M*.4-(t==="duda"?7:0)],w,["humano","ukiyo"].includes(a)?T:c),a==="goma"&&d>0)for(let R of[-1,1])h([128+R*v-8,m-M*.4-8,128+R*(v+8),m-M*.4+2],6);a==="humano"&&h([116,m+14,128,m+17,140,m+14],3,b)}}function Zd(n,e,t,i,s,r){let[o,a,l]=e.cab,c=e.lados?Math.max(7,e.lados+2):28,u=e.pelo==="puas",h=(x,g,m,_)=>n.add(Pe(e.facetas?new en(1,0):new _e(1,16,12),r,x*o,s+g*a,m*l,Array.isArray(_)?_:o*_)),d=(x,g,m,_,A,b,T)=>{let y=Pe(new mt(A*o,_*a,e.facetas?4:10),r,x*o,s+g*a,m*l);y.rotation.set(b,0,T),n.add(y)};if(t.peinado==="calvo")return;let f=new Z;f.position.y=s,f.rotation.x=-.5;let p=Pe(new _e(1,c,14,0,2*Et,0,1.42),r);if(p.scale.set(o*1.07,a*1.07,l*1.09),r.side=Ft,f.add(p),n.add(f),e.mono){h(0,1.12,-.35,[o*.34,a*.28,l*.34]),h(0,.98,-.3,o*.3);return}if(u){for(let x=0;x<7;x++){let g=(x-3)/3;d(g*.82,.62-Math.abs(g)*.22,.82-Math.abs(g)*.42,.62+i()*.3,.24,Et+.32,g*.5+(i()-.5)*.3)}for(let x of[-1,1])d(x*1.02,.05,.3,1.15,.2,Et,x*-.06);if(t.peinado!=="largo")for(let x=0;x<9;x++){let g=x/9*2*Et;d(Zs(g)*.62,1+i()*.16,Qn(g)*.5-.18,.62+i()*.35,.3,Qn(g)*.7-.45,-Zs(g)*.8)}}else if(t.peinado==="corto"||!t.peinado)for(let x=0;x<6;x++)h((x-2.5)*.27,.84-Math.abs(x-3.2)*.07+i()*.06,.62-Math.abs(x-2.5)*.1,[o*.27,a*.2,l*.3]);if(t.peinado==="largo"){let x=Pe(new _e(1,c,16),r,0,s-a*.62,-l*.42,e.fina?[o*1.03,a*1.12,l*.7]:[o*1.06,a*1.45,l*.72]);if(n.add(x),!u)for(let g of[-1,1])n.add(Pe(new _e(1,14,12),r,g*o*(e.fina?.99:.97),s-a*(e.fina?.22:.35),l*.06,e.fina?[o*.13,a*.82,l*.34]:[o*.2,a*1.05,l*.36]));if(!u){h(0,.84,.3,[o*.82,a*.26,l*.6]);for(let g=0;g<8;g++){let m=(g-3.5)*.25;h(m,.84-m*m*.42+(m>.2?.05:0),.62-Math.abs(m)*.34,[o*.24,a*.22,l*.3])}}}if(t.peinado==="cresta")for(let x=0;x<6;x++)d(0,1.12-Math.abs(x-2)*.1,.62-x*.28,.85,.24,.55-x*.32,0);if(t.peinado==="rizado")for(let x=0;x<34;x++){let g=i()*2*Et,m=.22+i()*.8,_=Math.sqrt(Math.max(0,1.1-m*m)),A=Qn(g)*_;A>.45&&m<.62||h(Zs(g)*_,m,A-.05,.24+i()*.1)}}function Wu(n,e,t,i,s){let[r,o,a]=e.cab,l=(u,h,d,f,p=28)=>n.add(Pe(new ze(u,h,d,p),i,0,f,-a*.05)),c=t+o*.72;if(s==="chistera")l(r*1.8,r*1.8,.02,c),l(r*1.12,r*1.02,o*1.7,c+o*.85);else if(s==="cono")l(.004,r*2.1,o*.95,c+o*.3,32);else{let u=Pe(new _e(1,28,12,0,2*Et,0,Et/2),i,0,t+o*.3,-a*.04,[r*1.14,o*.92,a*1.16]),h=Pe(new ze(1,1,.16,24),i,0,t+o*.36,a*.9,[r*.85,o*.4,a*.75]);n.add(u,h)}}function $d(n,e){let t=n.peinado==="largo"&&["persona","nino"].includes(n.ser),i={...Xu[wi[e]],...t&&qu[wi[e]],...Xs(n)&&Od,...n.bata&&{faldon:[.2,.32,.56],solapa:!0}},s=Xs(n),r=on(n.nombre+e),o=Math.floor(on("forma"+n.nombre)()*3),a=n.ser==="robot",l=n.ser==="astronauta",c=i.lados??28,u=i.luz,h=($,ne={})=>{i.varillas&&($="#0b0809");let q=u?U("#0c1220",{r:.4,e:new ve($).lerp(new ve("#ffffff"),.12),ei:1.7}):U($,{r:.85,...ne});return i.facetas&&(q.flatShading=!0),i.plano&&(q.side=Ft),q};i.blanca&&(n={...n,piel:"#fdfcf8"});let d=l?"#eef0f3":a?"#c9d2dc":n.bata??n.tunica??n.traje??n.armadura??n.ropa,f=l?"#dfe3e8":a?"#8d99a8":n.traje??(n.armadura&&"#"+new ve(n.armadura).multiplyScalar(.55).getHexString())??n.pantalon,p=a||n.armadura&&!n.tunica?{m:.7,r:.35}:{},x=h(d,p),g=h(f,p),m=n.armadura?h("#"+new ve(n.armadura).multiplyScalar(.5).getHexString(),{m:.6,r:.4}):h(l?"#eef0f3":a?"#aeb9c6":n.piel,{r:.62,...a&&p}),_=n.mascara?h(n.mascara,{m:.72,r:.32}):h(a?"#aeb9c6":n.piel,{r:.62,...a&&p}),A=h(l?"#5a6470":a?"#59636f":i.negro?"#17151a":"#33291f",{r:.5}),b=h("#"+new ve(d).multiplyScalar(.68).getHexString()),T=h("#fbfaf6",{r:.7}),y=h("#17151a"),v=h(n.pelo,{r:.75}),S=new Z,C=new Z,M=new Z,w=new Z;C.position.y=i.cad,S.add(C),C.add(M),w.position.y=i.cuello,M.add(w);let[R,E,D]=i.cab.map(($,ne)=>wi[e]==="toon"?$*[[.92,1.14,.96],[1.12,.92,1.05],[1,1,1]][o][ne]:$),L=$2[i.torso]?.[o]??i.torso,N=E*(i.miembro==="goma"||i.cubo?.92:.96);if(i.torso==="cubo"){let $=new $e(new ze(.4,.5,.6,4),x);$.rotation.y=Et/4,$.scale.z=1;let ne=new Z;ne.add($),ne.scale.z=.56,ne.position.y=.3,$.castShadow=$.receiveShadow=!0,M.add(ne);let q=W(.66,.12,.37,A,.01);q.position.y=.02,C.add(q);let ge=W(.26,.2,.03,T,.01);ge.position.set(0,.36,.185),ge.rotation.x=-.07,M.add(ge)}else if(i.torso==="aro"){let $=new xn([[0,-.02],[.13,.02],[.2,.44],[0,.52],[-.2,.44],[-.13,.02]].map(([ne,q])=>new O(ne,q,0)),!0);M.add(Pe(new dn($,60,.034,10,!0),x)),M.add(Pe(new ze(.03,.03,.1,10),x,0,.54,0))}else M.add(Hu(L,x,c,i.ez)),!i.hilo&&!i.faldon&&!i.mangas&&!i.sinPies&&!i.varillas&&L[1][1]>-.17&&C.add(Pe(new _e(1,c,12),g,0,-.01,0,[Math.min(L[2][0],i.torso==="geo"?.19:9)*1.02,.11,Math.min(L[2][0],.4)*i.ez*1.04]));let G=i.rc&&!i.luz&&Pe(new ze(i.rc,i.rc*1.12,.16,c),m,0,i.cuello-.01,0);if(G&&M.add(G),i.faldon&&!l&&!a){let[$,ne,q]=i.faldon,ge=Pe(new kt([[$,.12],[($+ne)/2,-q*.4],[ne,-q]].map(([xe,Fe])=>new se(xe,Fe)),28,t?0:.42,t?2*Et:2*Et-.84),x);ge.scale.z=.72,C.add(ge),t||C.add(Pe(new _e(1,c,12),g,0,-.01,0,[.172,.11,.11])),x.side=Ft,C.add(Pe(new it($*.98,.018,8,28),b,0,.07,0,[1,1,1])),C.children.at(-1).rotation.x=Et/2,C.children.at(-1).scale.y=.7}if(i.solapa&&!l&&!a){let $=Pe(new mt(.075,.3,3),T,0,.42,.115);$.rotation.set(Et+.12,0,0),$.scale.z=.35,M.add($),M.add(Pe(new _e(1,12,8),y,0,.54,.125,[.045,.025,.02]))}if(wi[e]==="humano"&&!s&&!l&&!a){let $=Pe(new _e(1,20,16),T,0,.4,.062,[.062,.2,.085]);M.add($);for(let q of[-1,1]){let ge=Pe(new mt(.055,.3,3),b,q*.068,.43,.128);ge.rotation.set(Et+.1,0,q*-.2),ge.scale.z=.3,M.add(ge);let xe=Pe(new mt(.04,.09,4),T,q*.04,.585,.07);xe.rotation.set(Et-.3,0,q*.7),M.add(xe)}for(let q of[.1,.19])M.add(Pe(new _e(.012,10,8),y,0,q,.105));let ne=Pe(new it(.165,.02,8,32),y,0,0,0);ne.rotation.x=Et/2,ne.scale.y=.64,M.add(ne)}if(i.correa&&!l&&!a){let[$,ne]=i.correa,q=Pe(new it($,.026,8,36),h("#4a2f1c",{r:.5}),0,ne,0),ge=Pe(new Lt(.085,.075,.03),h("#e8b64c",{r:.35}),0,ne,$*i.ez+.02);q.rotation.x=Et/2,q.scale.set(1,i.ez,1.4),M.add(q,ge)}if(i.alambre&&!l&&!a){let $=Pe(new ze(.243,.238,.25,36),g,0,-.03,0);$.scale.z=i.ez,M.add($);let ne=Pe(new Lt(.2,.17,.03),g,0,.16,.172);ne.rotation.x=-.04,M.add(ne);for(let q of[-1,1]){let ge=Pe(new Qt(.021,.2,5,10),g,q*.095,.3,.148);ge.rotation.set(-.3,0,q*.12),M.add(ge,Pe(new _e(.02,12,10),h("#ffd34d",{r:.4}),q*.08,.215,.192))}}if(i.gola&&!l&&!a)for(let $=0;$<22;$++){let ne=$/22*2*Et;M.add(Pe(new _e(1,10,8),T,Zs(ne)*.13,.64,Qn(ne)*.115,[.035,.04,.035]))}if(i.bufanda&&!l&&!a){let $=h("#"+new ve(d).offsetHSL(.45,.05,.06).getHexString()),ne=Pe(new it(.15,.065,12,28),$,0,.66,.01);ne.rotation.x=Et/2+.12;let q=Pe(new Qt(.055,.26,6,12),$,.1,.47,.22);q.rotation.set(-.28,0,.12),M.add(ne,q)}if(i.obi&&!l&&!a){let $=h("#"+new ve(d).offsetHSL(.5,0,.1).getHexString());M.add(Hu([[.232,.08],[.245,.1],[.245,.28],[.236,.3]],$,c,.76));for(let ne of[-1,1]){let q=Pe(new Qt(.018,.28,4,8),T,ne*.055,.48,.148);q.rotation.set(-.12,0,ne*-.42),M.add(q)}}if(i.cinto&&!l&&!a){let $=Pe(new it(.185,.035,10,28),y,0,.03,0);$.rotation.x=Et/2,$.scale.y=.62,M.add($,Pe(new ze(.05,.05,.03,20),h("#ffc53d"),0,.03,.13)),M.children.at(-1).rotation.x=Et/2;let ne=Pe(new ze(.1,.1,.02,5),T,0,.46,.19);ne.rotation.x=Et/2-.25,M.add(ne)}if(i.negro&&!l&&!a)for(let $ of[.06,.2])M.add(Pe(new _e(.035,14,10),T,0,$,.262-$*.1));if(wi[e]==="anime"&&!s&&!l&&!a){for(let $ of[-1,1]){let ne=Pe(new mt(.055,.16,4),T,$*.05,.4,.1);ne.rotation.set(Et,0,$*.5),M.add(ne)}M.add(Pe(new mt(.03,.2,4),h("#d8343f"),0,.3,.1)),M.children.at(-1).rotation.x=Et}if(i.remaches)for(let $ of[-1,1])M.add(Pe(new ze(.018,.018,.02,12),y,$*i.sb,i.hy,.75));for(let $ of i.remaches?M.children.slice(-2):[])$.rotation.x=Et/2;let B=i.atleta&&!l&&!a,z=B&&!t&&(n.hace==="boxea"||n.boxeador),V=B&&(z?h(d,{r:.5}):g),ee=B&&(z?T:x);if(B){let $=z?m:x,ne=M.children.length;if(M.traverse(ge=>{z&&ge.material===x&&(ge.material=m)}),t)for(let ge of[-1,1])M.add(Pe(new _e(1,18,14),x,ge*.07,.4,.062,[.085,.085,.055]));else{for(let ge of[-1,1]){let xe=Pe(new _e(1,20,14),$,ge*.1,.43,.098,z?[.112,.085,.058]:[.11,.085,.042]);xe.rotation.z=ge*.22,M.add(xe);let Fe=Pe(new Qt(.05,.13,6,12),m,ge*.125,.625,-.015);Fe.rotation.z=ge*1.05,M.add(Fe);let F=Pe(new _e(1,16,12),$,ge*.175,.3,-.01,[.062,.17,.09]);F.rotation.z=ge*-.28,M.add(F)}if(z)for(let ge of[-1,1])for(let xe=0;xe<3;xe++)M.add(Pe(new _e(1,12,10),$,ge*.042,.125+xe*.08,.074+xe*.013,[.046,.043,.026]))}for(let ge of M.children.slice(ne))ge.userData.bulto=!0;let q=Pe(new ze(t?.165:.19,t?.205:.238,.11,32,1,!0),ee,0,.085,0);ee.side=Ft,q.scale.z=.74,C.add(q,Pe(new _e(1,28,16),V,0,-.03,0,[t?.195:.213,.15,t?.14:.155]))}let he=i.cubo||a?null:i.facetas?new en(1,1):new _e(1,i.lados?10:36,i.lados?8:26);if(he&&i.menton&&!i.facetas){let $=he.attributes.position;for(let ne=0;ne<$.count;ne++){let q=$.getY(ne);if(q<0){let ge=i.menton<1?1-.42*q*q:1+.16*-q*(1+q);$.setX(ne,$.getX(ne)*ge),i.menton<1&&$.setZ(ne,$.getZ(ne)*(1-.15*q*q))}}he.computeVertexNormals()}let Te=i.cubo||a?W(R*2,E*2,D*2,_,a?.05:.02):Pe(he,_,0,0,0,[R,E,D]);if(Te.position.y=N,Te.userData.hecho=!0,u&&!a){Te.geometry=new Mi(1,40),Te.material=new bn({color:"#070b14",roughness:1,side:Ft});let $=Pe(new it(1,.13,12,60),h(n.piel),0,N,0,[R,E,R]);w.add($)}w.add(Te);let Q=new OffscreenCanvas(256,256),fe=Q.getContext("2d"),Ce=new fn(Q);Ce.colorSpace=Ut,Ce.anisotropy=4;let we=i.cubo||a||u,ue=1.06,Qe=we?new Pt(2*R*.92,2*R*.92):new _e(1,28,24,Et/2-ue,2*ue,Et/2-ue*.92,2*ue*.92),Bt=u||i.cara==="hueco"||a,ke=new bn({map:Ce,transparent:!0,depthWrite:!1,roughness:.8,...Bt&&{emissive:"#ffffff",emissiveMap:Ce,emissiveIntensity:u?1.6:.8}}),tt=new $e(Qe,ke);if(tt.renderOrder=2,tt.receiveShadow=!0,we)tt.position.set(0,N,u&&!a?.02:D+.006);else{tt.position.y=N;let $=i.facetas?1:1.012;if(tt.scale.set(R*$,E*$,D*(i.facetas?1.03:$)),he&&i.menton&&!i.facetas){let ne=Qe.attributes.position;for(let q=0;q<ne.count;q++){let ge=ne.getY(q);if(ge<0){let xe=i.menton<1?1-.42*ge*ge:1+.16*-ge*(1+ge);ne.setX(q,ne.getX(q)*xe),i.menton<1&&ne.setZ(q,ne.getZ(q)*(1-.15*ge*ge))}}}}w.add(tt);let St=[];if(i.cara==="barro"&&!a&&(St=[-1,1].map($=>{let ne=new Z;return ne.position.set($*R*.36,N+E*.26,D*.86),ne.add(Pe(new _e(R*.3,22,18),h("#fdfcf7",{r:.35})),Pe(new _e(R*.125,16,12),h("#141216",{r:.2}),-$*R*.05,0,R*.22)),w.add(ne),ne})),!a){if(i.ojos&&!i.lados&&wi[e]!=="heroe"||wi[e]==="heroe"){let $=Pe(new mt(R*.17,E*.5,10),_,0,N-E*.02,D*.99);$.rotation.x=-.2,$.scale.z=.9,w.add($,Pe(new _e(R*.15,12,10),_,0,N-E*.22,D*1.06,[1.15,.8,1]))}else i.nariz&&w.add(Pe(new _e(i.nariz,18,14),h("#"+new ve(n.piel).lerp(new ve("#e0605a"),.3).getHexString()),0,N-E*(i.cara==="barro"?.12:.1),D*1.03,[1,.85,1]));if(i.ojos||i.orejas||i.cara==="heroe")for(let $ of[-1,1])w.add(Pe(new _e(1,14,12),_,$*R*.99,N-E*.02,-D*.02,i.orejas?[R*.2,E*.24,D*.14]:[R*.12,E*.26,D*.22]))}if(l){let $=Math.max(R,E,D)*1.42,ne=new $e(new _e($,32,24),new vn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1})),q=Pe(new it($*.68,$*.14,12,32),A,0,N-$*.72,0);ne.renderOrder=3,ne.position.y=N,q.rotation.x=Et/2,w.add(ne,q)}else if(a){let $=Pe(new ze(.015,.015,.2),A,0,N+E+.08,0);w.add($,Pe(new _e(.05),U("#ff5a4f",{e:"#ff5a4f",ei:2}),0,N+E+.2,0))}else if(i.cubo){for(let[$,ne]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])n.peinado==="calvo"&&w.add(Pe(new ze(.07,.07,.06,18),_,$*R,N+E+.03,ne*D));if(n.peinado!=="calvo"){let $=(ne,q,ge,xe,Fe,F)=>{let P=W(ne,q,ge,n.gorro?b:v,.012);P.position.set(xe,Fe,F),w.add(P)};$(R*2.12,.16,D*2.12,0,N+E,0),$(R*2.12,E*1.2,.1,0,N+E*.3,-D-.01);for(let ne of[-1,1])$(.05,E*.7,D*1.3,ne*(R+.015),N+E*.55,-D*.35);n.peinado==="largo"&&$(R*2.12,E*2.3,.14,0,N-E*.5,-D-.03);for(let ne of[-.5,.5])for(let q of[-.5,.5])w.add(Pe(new ze(.07,.07,.06,18),n.gorro?b:v,ne*R*1.05,N+E+.11,q*D*1.05));n.gorro&&$(R*1.9,.05,.24,0,N+E*.82,D+.1),n.peinado==="cresta"&&$(.12,.24,D*1.8,0,N+E+.16,0)}}else if(u){let $=h(n.pelo==="#1b1719"?"#ff4fd8":n.pelo),ne=n.peinado==="calvo"?[]:n.peinado==="largo"?[[-1.1,-1.3],[-1.2,0],[-.8,.95],[0,1.25],[.8,.95],[1.2,0],[1.1,-1.3]]:n.peinado==="cresta"?[[-.5,.95],[-.3,1.6],[0,1.1],[.3,1.7],[.5,.95]]:[[-1.05,.3],[-.7,1.05],[-.3,.85],[0,1.25],[.4,.9],[.75,1.05],[1.05,.3]];ne.length&&w.add(Pe(new dn(new xn(ne.map(([q,ge])=>new O(q*R,N+ge*E,.01))),50,.028,10),$))}else if(i.hilo){let $=h(n.gorro?d:n.pelo);if(n.gorro)Wu(w,i,N,$);else if(n.peinado!=="calvo"){let ne=n.peinado==="largo"?9:5;for(let q=0;q<ne;q++){let ge=(q-(ne-1)/2)/((ne-1)/2),Fe=n.peinado==="largo"?[[ge*.5,.95,0],[ge*1.2,.7,-.2],[ge*1.35,-.6,-.2]]:[[ge*.35,.92,.1],[ge*.7,1.2,.1],[ge*1.05+.12,1.32,.1]];w.add(Pe(new dn(new xn(Fe.map(([F,P,J])=>new O(F*R,N+P*E,J*D))),14,.022,8),$))}}}else i.sombrero&&!(i.sombrero==="chistera"&&n.peinado==="largo")?(i.sombrero==="chistera"&&Zd(w,i,n,r,N,v),Wu(w,i,N,i.sombrero==="cono"?b:y,i.sombrero)):(n.capucha||Zd(w,i,n,r,N,v),n.gorro&&Wu(w,i,N,b));let ce=i.falda&&n.peinado==="largo"&&!l&&!a,Se=i.cubo,be=i.negro&&!a&&!l||i.hilo||i.alambre?y:x,He=i.negro&&!a&&!l||i.hilo||i.alambre?y:u?h(f):ce?m:g,Re=!l&&!a&&!s&&["humano","malla","recorte","facetas","anime","consola","heroe"].includes(wi[e])&&!ce&&wi[e]!=="heroe",ct=$=>{let[ne,q,ge]=i.mano,xe=new Z,Fe=i.guante&&!a?T:u?x:i.hilo||i.alambre?y:l?A:m;if(xe.add(Se?Object.assign(W(ne*1.9,q*2,ge*1.9,Fe,.015)):Pe(i.facetas?new en(1,0):new _e(1,16,12),Fe,0,-q*.75,0,[ne,q,ge])),i.guante||i.dedos){for(let P of[-1,0,1])xe.add(Pe(new Qt(ne*.3,q*.42,5,10),Fe,P*ne*.58,-q*1.62,0));let F=Pe(new Qt(ne*.28,q*.35,5,10),Fe,-$*ne*.95,-q*.8,ge*.4);F.rotation.z=-$*.8,xe.add(F)}else if(i.ojos){let F=Pe(new Qt(ne*.32,q*.5,5,8),Fe,-$*ne*.8,-q*.6,ge*.6);F.rotation.z=-$*.4,xe.add(F)}if(i.guante){let F=Pe(new it(ne*.5,ne*.24,10,20),Fe,0,0,0);F.rotation.x=Et/2,xe.add(F)}return xe},Ze=[-1,1].map($=>{let ne=i.brazo,q=i.miembro==="goma"?Xd(ne,be):qd(ne,x,Re?m:x,c,Se);if(B){let xe=t?.72:1;q.traverse(Fe=>{Fe.material===x&&(Fe.material=m)}),q.add(Pe(new _e(1,18,14),m,$*.012,-.03,0,[.1*xe,.115*xe,.098*xe]),Pe(new _e(1,14,12),m,0,-.17,.026,[.064*xe,.1*xe,.064*xe])),q.b.add(Pe(new _e(1,14,12),m,0,-.075,0,[.066*xe,.1,.064*xe]))}q.position.set($*i.sb,i.hy,0);let ge=ct($);if(ge.position.y=-ne[1],q.b.add(ge),q.b.punta=ge,n.hace==="boxea"&&!a){let[xe,Fe]=i.mano,F=Math.max(xe*1.9,.1),P=h(Zu(n),{r:.35});ge.add(Pe(new _e(1,20,16),P,0,-Fe*.85,F*.12,[F,F*1.12,F*1.08]),Pe(new ze(F*.72,F*.8,F*.7,18),P,0,F*.42,0))}if(i.mangas&&!l&&!a){let xe=Pe(new ze(.075,.17,.3,20,1,!0),x,0,-.1,0);x.side=Ft,xe.scale.z=.5,q.b.add(xe)}return M.add(q),q}),dt=[-1,1].map($=>{let ne=i.pierna,q=i.miembro==="goma"?Xd(ne,He):qd(ne,B?m:He,B?m:He,c,Se);if(q.position.set($*i.sp,0,0),B){let[,,ge]=ne,xe=Pe(new kt([[ge*1.07,0],[ge*1.2,-.08],[ge*1.42,-.27],[ge*1.38,-.275]].map(F=>new se(...F)),24),V);V.side=Ft;let Fe=W(.012,.3,.05,ee,.004);Fe.position.set($*ge*1.36,-.12,0),Fe.rotation.z=$*.1,Fe.userData.hecho=!0,q.add(xe,Fe,Pe(new _e(ge*1.07,24,16),V,0,0,0)),q.b.add(Pe(new _e(1,14,12),m,0,-.13,-.032,[.066,.12,.062]))}if(i.sinPies)q.visible=!1;else{let[ge,xe,Fe]=i.pie,F=i.hilo?y:u?He:A,P=Se?W(ge,xe,Fe,F,.012):Pe(i.facetas?new Lt(1,1,1):new _e(.5,20,14),F,0,0,0,i.facetas?[ge,xe,Fe]:[ge*1.05,xe*1.35,Fe*1.05]);P.position.set(0,-ne[1]-xe*.28,Fe*.22),q.b.add(P),q.b.punta=P,i.botas&&q.b.add(Yu(ne[1]*.45,ne[3]*1.5,ne[3]*1.45,F,c).translateY(-ne[1]*.5))}return C.add(q),q});if(ce&&(C.add(Hu([[.135,.06],[.2,-.08],[.29,-.26],[.28,-.27]],g,28,.85)),g.side=Ft),i.base&&S.add(Pe(new ze(.42,.46,.06,40),h(d,{r:.5}),0,.03,0)),i.varillas&&S.add(Pe(new ze(.012,.012,1.2,8),y,.02,.3,-.4)),i.plano){for(let[$,ne]of[[0,-1],[1,1]])Ze[$].position.z=ne*.5,dt[$].position.z=ne*.22;w.position.z=.1}if(n.mochila||l){let $=i.brazo[2]+i.sb,ne=W($*1.1,.46,.2,h(l?"#e3e7ec":"#c9964a",{r:.9}),.06);ne.position.set(0,i.hy*.62,-(L[3]?.[0]??.2)*(i.ez??.6)-.1),M.add(ne)}Br(n,{K:i,tr:M,cab:w,cad:C,bra:Ze,pie:dt,cy:N,P:Array.isArray(L?.[0])&&L.length>3?L:Qi.torso,M:h});let yt=i.cad+i.cuello+N+E,Ct=n.ser==="nino";Ct&&(S.scale.setScalar(.72),w.scale.setScalar(1.18)),i.plano&&(S.scale.z*=i.plano);let H="";return{e:{g:S,cad:C,tr:M,cab:w,bra:Ze,pie:dt,pinta:($,ne,q)=>{let ge=$+ne+q.toFixed(1);if(ge!==H){H=ge,n.mascara&&!a?Or(fe,$,ne,n):j2(fe,a?{cara:"tubo"}:i,$,ne,q,n,Math.floor(on("ojo"+n.nombre)()*5)),a&&(fe.globalCompositeOperation="destination-over",fe.fillStyle="#10151d",fe.beginPath(),fe.roundRect(14,34,228,190,40),fe.fill(),fe.globalCompositeOperation="source-over"),Ce.needsUpdate=!0;for(let xe of St)xe.scale.set($==="sorpresa"||$==="miedo"?1.2:1,ne?$==="sorpresa"||$==="miedo"?1.2:1:.12,1)}}},K:i,ca:tt,alto:Ct?yt*.75:yt,libro:1.12*(i.cad+i.hy)/1.36-(i.cab[0]>.26&&!i.plano&&!i.rigido?.1:0)}}function Jd({e:n,K:e,ca:t},i,s,r){let{g:o,cad:a,tr:l,cab:c,bra:u,pie:h}=n,d=i.hace,f=d==="camina"||d==="corre";if(e.cab[0]>.26&&["saluda","celebra"].includes(d)&&(u[1].rotation.z-=.62,d==="celebra"&&(u[0].rotation.z+=.62)),e.cab[0]>.26&&!e.plano&&!e.rigido&&d==="lee")for(let p of u)p.rotation.x+=.42;if(e.plano){let p=r||0,x=(g,m,_)=>{let A=f&&!p?-Math.abs(g.rotation.x)*.8:g.rotation.x;g.rotation.set(0,0,g.rotation.z-A*(p||-m*_))};for(let[g,m]of[[0,-1],[1,1]])x(u[g],m,-.8),x(u[g].b,m,-.8),x(h[g],m,-.45),x(h[g].b,m,-.5);x(l,0,0),x(c,0,0),x(a,0,0),o.rotation.set(0,0,o.rotation.z-o.rotation.x*(p||1)),t.position.x=p*e.cab[0]*.2,f&&(l.rotation.z+=.05*Qn(s*7))}if(e.rigido){for(let p of h)p.b.rotation.x=["sentado","escribe","trepa"].includes(d)?p.b.rotation.x:0;for(let p of u)p.b.rotation.set(-.35,0,0);f&&(a.rotation.z=.07*Qn(s*(d==="corre"?9.7:6)))}if(e.sinPies&&!["duerme","cae","flota"].includes(d))if(a.rotation.x=0,f){let p=s*(d==="corre"?9.7:6);o.position.y=.16*Math.abs(Qn(p)),o.rotation.z=.13*Qn(p)}else["sentado","escribe"].includes(d)&&(o.position.y=0);if(e.brio){let p=e.brio*(d==="corre"||d==="celebra"||d==="baila"||d==="salta"?1.4:1),x=f?s*(d==="corre"?19.5:11.9):s*5.2,g=d==="duerme"?.01:.022*p*Qn(x);l.scale.set(1-g*.7,1+g,1-g*.7),c.scale.set((1-g*.5)*(i.ser==="nino"?1.18:1),(1+g*.8)*(i.ser==="nino"?1.18:1),(1-g*.5)*(i.ser==="nino"?1.18:1)),c.rotation.z+=.035*p*Qn(x*.5),f&&(o.position.y*=1+.5*p)}for(let p of[...u,...h])p.dobla?.()}var ye=Math.sin,zr=Math.cos,Hn=Math.PI,rc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),zo=n=>(n=rc(n),n*n*(3-2*n));function K2(n,e,t,i,s){n.clearRect(0,0,256,256);let r=s.ser==="robot",o=r?"#7ef7e6":"#1d1a1f";r&&(n.fillStyle="#10151d",n.beginPath(),n.roundRect(18,34,220,180,40),n.fill()),n.strokeStyle=n.fillStyle=o,n.lineWidth=10,n.lineCap="round";let a=112,l=e==="sorpresa"||e==="miedo";for(let u of[-1,1]){let h=128+u*48;t?l?(n.fillStyle=r?o:"#fff",n.beginPath(),n.ellipse(h,a,24,30,0,0,7),n.fill(),n.lineWidth=5,n.stroke(),n.lineWidth=10,n.fillStyle=r?"#10151d":o,n.beginPath(),n.arc(h,a+2,9,0,7),n.fill()):(n.fillStyle=o,n.beginPath(),n.ellipse(h,a,13,20,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(h+4,a-8,5,0,7),n.fill()):(n.beginPath(),n.moveTo(h-17,a+2),n.quadraticCurveTo(h,a+12,h+17,a+2),n.stroke());let[d,f]={enfado:[10,-14],triste:[-12,8],miedo:[-14,6],sorpresa:[-12,-12],duda:u<0?[-14,-8]:[2,2],feliz:[-6,-6]}[e]??[0,0];n.strokeStyle=r?o:s.pelo,n.lineWidth=11,n.beginPath(),n.moveTo(h-u*22,a-40+f*-.2+(e==="enfado"?14:d*.6)),n.lineTo(h+u*22,a-40+(e==="enfado"?-6:f)),n.stroke(),n.strokeStyle=o,n.lineWidth=10}let c=176;if(i>.15)n.fillStyle=r?o:"#5b1820",n.beginPath(),n.ellipse(128,c,l?17:26,6+19*i,0,0,7),n.fill(),!r&&i>.5&&(n.fillStyle="#e8717a",n.beginPath(),n.ellipse(128,c+11*i,14,7*i,0,0,7),n.fill());else{let u={feliz:24,triste:-18,enfado:-12,miedo:-8,sorpresa:0,duda:4}[e]??12;l?(n.fillStyle=r?o:"#5b1820",n.beginPath(),n.ellipse(128,c,13,17,0,0,7),n.fill()):(n.beginPath(),n.moveTo(98,c-u*.2),n.quadraticCurveTo(128,c+u,158,c-u*.2-(e==="duda"?8:0)),n.stroke())}if(!r){n.fillStyle="#ff5a5a30";for(let u of[-1,1])n.beginPath(),n.ellipse(128+u*76,146,18,11,0,0,7),n.fill()}if(s.gafas){n.strokeStyle="#20242c",n.lineWidth=8;for(let u of[-1,1])n.beginPath(),n.roundRect(128+u*48-34,a-28,68,56,18),n.stroke();n.beginPath(),n.moveTo(114,a),n.lineTo(142,a),n.stroke()}s.barba&&(n.fillStyle=s.pelo,n.beginPath(),n.moveTo(128,154),n.quadraticCurveTo(176,150,172,168),n.quadraticCurveTo(128,160,84,168),n.quadraticCurveTo(80,150,128,154),n.fill(),n.beginPath(),n.ellipse(128,212,40,20,0,0,7),n.fill())}function ju(n,e,t,i,s,r,o){let a=new Z,l=new Z,c=W(n,e+n*.3,n,i,n*.3),u=W(n*.94,t,n*.94,s,n*.3);if(c.position.y=-e/2,l.position.y=-e,u.position.y=-t/2,l.add(u),r){let h=W(...r,o,Math.min(...r)*.35);h.position.set(0,-t-r[1]*.1,r[2]>n*1.2?n*.3:0),l.add(h),l.punta=h}return a.add(c,l),a.b=l,a}function Ku(n,e){if(wi[e]){let L=$d(n,e),N=$u(L.e,n),G={e:L.e,K:L.K,g:L.e.g,mano:L.e.bra[1].b,alto:L.alto,libro:L.libro,plano:!!L.K.plano,lado:0,pon:(B,z)=>{let V=N(B,z);return Jd(L,n,B,G.lado),V}};return G}if(e==="barrio"&&!["robot","astronauta"].includes(n.ser)){let L=Vd(n);return{e:L,g:L.g,mano:L.bra[1].b,alto:L.alto,pon:$u(L,n)}}let t=Xs(n),i=L=>"#"+new ve(L).multiplyScalar(.55).getHexString(),s=n;t&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&i(n.armadura))??n.pantalon});let r=n.armadura&&!n.tunica,o=new Z,a=on(n.nombre),l=n.ser==="robot",c=n.ser==="astronauta",u=U(c?"#eef0f3":l?"#c9d2dc":n.ropa,l||r?{m:.7,r:.35}:{r:.85}),h=U(c?"#dfe3e8":l?"#8d99a8":n.pantalon,l?{m:.7,r:.4}:{r:.9}),d=U(c?"#eef0f3":l?"#aeb9c6":n.mascara??n.piel,n.mascara?{m:.7,r:.32}:{r:.7}),f=n.armadura?U(i(n.armadura),{m:.6,r:.4}):U(c||l?"#aeb9c6":n.piel,{r:.7}),p=U(c?"#5a6470":l?"#59636f":"#2a2422",{r:.7}),x=U(new ve(c?"#d5dae0":n.ropa).multiplyScalar(.72),{r:.9}),g=new Z;g.position.y=.76,o.add(g);let m=new Z;g.add(m);let _=W(.66,.66,.38,u,.09);_.position.y=.33,m.add(_);let A=W(.68,.1,.4,l||c?p:U("#4a3020"),.03);if(A.position.y=.05,m.add(A),s.traje&&!s.pecho&&!s.escudo&&!s.tunica&&!s.bata&&!s.armadura&&!l&&!c){let L=(G,B,z,V,ee,he,Te,Q=0)=>{let fe=W(G,B,z,V,.012);fe.position.set(ee,he,Te),fe.rotation.z=Q,m.add(fe)},N=U(i(s.traje),{r:.8});L(.24,.44,.02,U("#f4f1ea",{r:.9}),0,.43,.19),L(.075,.36,.025,U("#a5262c",{r:.6}),0,.4,.203),L(.1,.08,.035,U("#a5262c",{r:.6}),0,.6,.203);for(let G of[-1,1])L(.11,.46,.03,N,G*.145,.43,.2,G*-.16);for(let G of[.13,.05])L(.04,.04,.03,N,0,G+.08,.205)}else if(!(t&&!n.bata&&!l&&!c))if(!l&&!c){let L=W(.2,.56,.03,U("#f4f1ea"),.01);L.position.set(0,.37,.19),m.add(L);for(let N of[-1,1]){let G=W(.13,.13,.03,x,.02);G.position.set(N*.22,.42,.195),m.add(G)}}else{let L=W(.3,.18,.04,U(l?"#1b222c":"#2f6fd0",{e:l?"#27d7c4":0,ei:.8}),.03);L.position.set(0,.4,.2),m.add(L)}let b=new Z;b.position.y=.68,m.add(b);let T=W(.56,.54,.52,d,l?.06:.13);T.position.y=.28,b.add(T);let y=new OffscreenCanvas(256,256),v=y.getContext("2d"),S=new fn(y);S.colorSpace=Ut;let C=new $e(new Pt(.5,.5),new bn({map:S,transparent:!0,depthWrite:!1,roughness:.8,...l&&{emissive:"#ffffff",emissiveMap:S,emissiveIntensity:.8}}));if(C.position.set(0,.28,.263),b.add(C),c){let L=new $e(new _e(.44,32,24),new vn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1}));L.renderOrder=3,L.position.y=.3;let N=new $e(new it(.3,.06,12,32),p);N.rotation.x=Hn/2,N.position.y=.02,b.add(L,N),T.material=U(n.piel,{r:.7})}else if(l){let L=new $e(new ze(.015,.015,.2),p),N=new $e(new _e(.05),U("#ff5a4f",{e:"#ff5a4f",ei:2}));L.position.y=.64,N.position.y=.76,b.add(L,N)}else{let L=U(n.pelo,{r:.95}),N=(B,z,V,ee,he,Te,Q=0,fe=0)=>{let Ce=W(B,z,V,L,Math.min(B,z,V)*.35);Ce.position.set(ee,he,Te),Ce.rotation.set(fe,0,Q),b.add(Ce)};if(n.capucha&&(n={...n,peinado:"calvo"}),n.peinado!=="calvo"){N(.6,.16,.56,0,.56,-.01),N(.6,.34,.12,0,.4,-.25);for(let B of[-1,1])N(.07,.2,.4,B*.285,.42,-.06);for(let B=0;B<6;B++)N(.16,.12+a()*.07,.17,-.24+B*.096,.56+a()*.03,.2+a()*.04,(a()-.5)*.5,.2)}if(n.peinado==="largo"){N(.62,.7,.14,0,.16,-.27);for(let B of[-1,1])N(.1,.52,.3,B*.3,.2,-.12)}if(n.peinado==="cresta")for(let B=0;B<7;B++)N(.15,.24,.15,(a()-.5)*.3,.66,.2-B*.075,(a()-.5)*.6,-.3);if(n.peinado==="rizado")for(let B=0;B<20;B++){let z=new $e(new _e(.09+a()*.04,10,8),L);z.castShadow=!0,z.position.set((a()-.5)*.56,.54+a()*.14,.24-a()*.54),b.add(z)}if(n.gorro){let B=U(x.color.clone().multiplyScalar(1.2),{r:.9}),z=W(.62,.2,.58,B,.09),V=W(.5,.05,.26,B,.02);z.position.y=.62,V.position.set(0,.55,.38),b.add(z,V)}let G=W(.07,.08,.06,d,.02);G.position.set(0,.23,.28),b.add(G)}let M=[-1,1].map(L=>{let N=ju(.2,.33,.31,u,l||c?u:x,[.19,.17,.19],c?p:l?d:f);return N.position.set(L*.44,.6,0),m.add(N),N}),w=[-1,1].map(L=>{let N=ju(.25,.37,.32,h,h,[.25,.13,.36],p);return N.position.set(L*.17,0,0),g.add(N),N});if(!l&&!c&&Br(s,{K:{cab:[.33,.33,.33],cuello:.68,hy:.6,sb:.44,brazo:[.33,.31,.13,.115],pierna:[.37,.32,.14,.14],sp:.17,cad:.76,ez:.6},tr:m,cab:b,cad:g,bra:M,pie:w,cy:.28,P:[[0,-.06],[.33,-.02],[.35,.05],[.35,.33],[.35,.56],[.2,.66],[0,.67]],M:(L,N={})=>U(L,{r:.85,...N})}),n.mochila||c){let L=W(.5,.56,.24,U(c?"#e3e7ec":"#c9964a",{r:.9}),.07);L.position.set(0,.38,-.32),m.add(L)}if(n.ser==="nino"&&o.scale.setScalar(.72),n.hace==="boxea"||n.boxeador)for(let L of M){let N=W(.29,.28,.3,U(Zu(n),{r:.45}),.11);N.position.set(0,-.34,.02),L.b.add(N)}let R="",D={g:o,cad:g,tr:m,cab:b,bra:M,pie:w,pinta:(L,N,G)=>{let B=L+N+G.toFixed(1);B!==R&&(R=B,n.mascara?Or(v,L,N,n):K2(v,L,N,G,n),S.needsUpdate=!0)}};return{e:D,g:o,mano:M[1].b,alto:n.ser==="nino"?1.45:2,pon:$u(D,n)}}function $u(n,e){let t=[[n.g,0],[n.cad,0],[n.tr,.02],[n.cab,.07],...n.bra.flatMap(o=>[[o,.03],[o.b,.08]]),...n.pie.flatMap(o=>[[o,0],[o.b,.01]])],i=[[-.075,.2],[-.035,.25],[0,.25],[.035,.2],[.07,.1]],s=()=>{},r=e.hace==="duerme";return(o,a)=>{if(r)return Ju(n,e,o,a);let l=0,c=t.map(()=>[0,0,0]),u=[...new Set(t.flatMap(([,d])=>i.map(([f])=>+(f-d).toFixed(3))))];for(let d of u){let f=t.map(([,x],g)=>[g,i.find(([m])=>+(m-x).toFixed(3)===d)?.[1]]).filter(x=>x[1]);Ju({...n,pinta:s},e,o+d,a);let p=i.find(([x])=>x===d)?.[1]??0;l+=n.g.position.y*p;for(let[x,g]of f){let m=t[x][0].rotation;c[x][0]+=m.x*g,c[x][1]+=m.y*g,c[x][2]+=m.z*g}}let h=Ju(n,e,o,a);return n.g.position.y=l,t.forEach(([d],f)=>d.rotation.set(...c[f])),h}}function Ju(n,e,t,i){let{g:s,cad:r,tr:o,cab:a,bra:[l,c],pie:[u,h]}=n,d=[...e.nombre].reduce((w,R)=>w+R.codePointAt(0),0)%17,f=t+d*.37,p=e.hace,x=0,g=0,m=0,_=e.cara,A=0,b=0,T=(w,R=0,E=0,D=0)=>w.rotation.set(R,E,D),y=(w,R)=>{w.b.rotation.set(-R,0,0)},v=(w,R)=>{w.b.rotation.set(R,0,0)};T(r),T(o,.02*ye(f*1.7),.04*ye(f*.6)),T(a,.05*ye(f*1.1),.16*ye(f*.7)+.08*ye(f*1.9),.03*ye(f*.9)),T(l,.05*ye(f*1.5),0,-.1),T(c,-.05*ye(f*1.5+1),0,.1),y(l,.22),y(c,.22),T(u,0,0,-.04),T(h,0,0,.04),v(u,0),v(h,0),o.scale.set(1,1+.008*ye(f*2.2),1),s.rotation.x=s.rotation.z=0;let S=["habla","explica","saluda","senala"].includes(p),C=S?rc(ye(f*13)*.5+ye(f*7.3)*.5+.25)*(ye(f*1.3)>-.86?1:0):p==="cae"||p==="asustado"?.8:p==="celebra"?.7:0;if(p==="camina"||p==="corre"){let w=p==="corre",R=f*2*Hn*(w?1.55:.95),E=w?.95:.55,D=(L,N)=>{T(L,-E*ye(R+N)),v(L,(w?1.5:.85)*Math.max(0,zr(R+N))+.08)};D(u,0),D(h,Hn),T(l,E*ye(R),0,-.08),T(c,-E*ye(R),0,.08),y(l,w?1.5:.4),y(c,w?1.5:.4),T(o,w?.22:.06,.1*ye(R)),x=(w?.1:.04)*Math.abs(zr(R)),g=t*(w?3.6:1.35),a.rotation.y*=.4}else if(p==="habla"||p==="explica"){let w=p==="explica"?1:.6;T(c,-.55*w-.4*w*ye(f*2.1),0,.25+.15*ye(f*1.3)),y(c,1.1+.45*ye(f*2.7)),T(l,-.45*w-.35*w*ye(f*1.7+2),0,-.22),y(l,1+.4*ye(f*2.3+1)),a.rotation.x+=.07*ye(f*3.1),r.rotation.y=.1*ye(f*.8)}else if(p==="saluda")T(c,-.2,0,2.55),c.b.rotation.set(0,0,.35+.5*ye(f*9)),a.rotation.z=.1;else if(p==="senala"){let w=zo(t/.35);T(c,-1.45*w,-.25,.35*w),y(c,.05),T(l,.1,0,-.35),y(l,1.2),o.rotation.y=-.15*w,c.rotation.x+=.05*ye(f*5)}else if(p==="piensa")T(c,-1,-.45,0),y(c,2.1),T(l,-.5,.5,0),y(l,1.5),a.rotation.set(-.12+.06*ye(f),.3*ye(f*.8),.14);else if(p==="celebra"){let w=f*2*Hn*1.6;x=.34*Math.abs(ye(w/2)),T(l,0,0,-2.7+.25*ye(w)),T(c,0,0,2.7-.25*ye(w)),y(l,.2),y(c,.2),v(u,.5*Math.abs(ye(w/2))),v(h,.5*Math.abs(ye(w/2)))}else if(p==="salta"){let w=(t%1.15+1.15)%1.15/1.15,R=rc((w-.22)/.56),E=4*R*(1-R);x=E*1.05-(w<.22?.16*ye(w/.22*Hn):w>.78?.16*ye((w-.78)/.22*Hn):0);let D=w<.22||w>.78?1:0;v(u,D*.7+E*.9),v(h,D*.7+E*.4),T(u,-D*.4-E*.5),T(h,-D*.4+E*.2),T(l,0,0,-.4-E*2),T(c,0,0,.4+E*2)}else if(p==="baila"){let w=f*2*Hn*.95;x=.09*ye(w)**2,T(r,0,.42*ye(w/2),.12*ye(w)),o.rotation.y+=.22*ye(w/2-.5),o.rotation.z=-.1*ye(w-.3),T(l,-1.2-.6*ye(w),0,-.5),T(c,-1.2+.6*ye(w),0,.5),y(l,1.3),y(c,1.3),v(u,.3+.3*ye(w)),v(h,.3-.3*ye(w)),T(u,-.15-.15*ye(w)),T(h,-.15+.15*ye(w)),a.rotation.z=.15*ye(w)}else if(p==="boxea"){let w=0,R=0,E=1;for(let z of[...e.golpea??[],...e.recibe??[]])E=Math.min(E,zo(Math.abs(t-z.c)/.3-.6));for(let z of e.golpea??[]){let V=t-z.c,ee=V<0?zo(1+V/.2):zo(1-(V-.08)/.3);ee>w&&(w=ee,R=z.zona==="cuerpo"?1:0)}let D=f*.62%1,L=(z,V)=>{let ee=(D-z)/V;return Math.abs(ee)<1?zo(1-Math.abs(ee)):0},N=Math.max(L(.2,.1),L(.42,.1))*E,G=Math.max(L(.62,.13)*E,w),B=ye(f*7.8);x=.035*Math.abs(B)-.05-.12*w*R,A=.24*w,T(o,.16+.08*G,.3-.28*N-.85*G,.03*B),T(a,-.02,-.22+.25*N+.7*G,.05*ye(f*3.9)),T(l,-.75-.82*N,-.1,-.12*(1-N)),y(l,2.05-1.95*N),T(c,-.7-(.87-.5*R)*G-.42*w*(1-R),.1,.14*(1-G)),y(c,2.15-(2.05-.75*R)*G),T(u,-.34-.1*N,0,-.1),v(u,.36+.1*B),T(h,.22+.12*G,0,.1),v(h,.3-.1*B)}else if(p==="cae")s.rotation.x=-.5+.25*ye(f*2),s.rotation.z=.5*ye(f*1.6),x=1.6+.2*ye(f*2),T(l,-.6+ye(f*11)*.7,0,-1.9),T(c,-.6+ye(f*11+2)*.7,0,1.9),T(u,.5*ye(f*9)),T(h,-.5*ye(f*9)),v(u,.8),v(h,.6);else if(p==="sentado"||p==="escribe")x=.52-r.position.y,T(u,-1.5,0,-.05),T(h,-1.5,0,.05),v(u,1.5),v(h,1.5),p==="escribe"&&(T(l,-.95+.05*ye(f*17),.15,0),T(c,-.95+.05*ye(f*19+1),-.15,0),y(l,.55+.1*ye(f*23)),y(c,.55+.1*ye(f*21)),o.rotation.x=.1,a.rotation.x=.1+.04*ye(f*2));else if(p==="trepa"){let w=f*2*Hn*.8;m=t*.75,T(l,-2.6+.35*ye(w),0,-.05),T(c,-2.6-.35*ye(w),0,.05),y(l,.5+.4*ye(w)),y(c,.5-.4*ye(w)),T(u,-.9+.4*ye(w+Hn)),T(h,-.9+.4*ye(w)),v(u,1.3-.3*ye(w)),v(h,1.3+.3*ye(w)),a.rotation.x=-.35}else if(p==="mira-arriba")T(a,(e.peinado==="largo"?-.14:-.5)+.04*ye(f),.12*ye(f*.7)),o.rotation.x=-.1,T(c,-2.1,-.5,.2),y(c,1.5);else if(p==="asustado"){let w=.022*ye(t*23)+.012*ye(t*37);s.rotation.z=w,T(l,-1.5,.3,-.2),T(c,-1.5,-.3,.2),y(l,1.9),y(c,1.9),o.rotation.x=-.12,v(u,.25),v(h,.25),T(u,-.15),T(h,-.12)}else if(p==="triste")o.rotation.x=.22,T(a,.42+.04*ye(f),.1*ye(f*.6)),T(l,-.12),T(c,-.12),y(l,.1),y(c,.1);else if(p==="empuja"){let w=f*5;T(o,.4),T(l,-1.75),T(c,-1.75),y(l,.25),y(c,.25),T(u,-.5*ye(w)),T(h,.5*ye(w)),v(u,.3+.4*Math.max(0,zr(w))),v(h,.3+.4*Math.max(0,-zr(w))),g=t*.5}else p==="lee"?(T(l,-.9,.3,0),T(c,-.9,-.3,0),y(l,1.1),y(c,1.1),T(a,.3+.03*ye(f),.12*ye(f*1.1))):p==="flota"?(x=.7+.18*ye(f*.9),s.rotation.z=.16*ye(f*.5),s.rotation.x=-.15+.12*ye(f*.7),T(l,-.3+.3*ye(f*.8),0,-.75),T(c,-.3+.3*ye(f*.8+2),0,.75),T(u,-.3+.2*ye(f)),T(h,.1+.2*ye(f+2)),v(u,.5),v(h,.7)):p==="duerme"&&(s.rotation.x=-Hn/2,x=.25,o.scale.z=1+.05*ye(f*1.6),a.rotation.set(0,0,0));for(let w of e.recibe??[]){let R=t-w.c;if(R<=0)continue;let E=(1-Math.exp(-R*26))*(w.que==="ko"?1:Math.exp(-R*2.3)),D=w.zona==="cuerpo";if(!(E<.01)){o.rotation.x+=(D?.6:-.5)*E,a.rotation.x+=(D?.35:-.85)*E,a.rotation.y+=.5*E,a.rotation.z+=.25*E,A-=(D?.16:.26)*E;for(let[L,N]of[[l,-1],[c,1]])L.rotation.z+=N*.75*E,L.rotation.x*=1-.4*E,L.b.rotation.x*=1-.6*E;if(_=R<.5||w.que==="ko"?"miedo":_,w.que==="ko"){let L=rc(R/.7),N=L*L;s.rotation.x=-Hn/2*N,x=.2*N+(R>.7?.12*Math.abs(ye((R-.7)*9))*Math.exp(-(R-.7)*5):0),o.rotation.x+=.42*N,a.rotation.x+=.5*N;for(let G of[u,h])G.rotation.x*=1-N,G.b.rotation.x*=1-N;b=L}}}r.position.z=A,s.position.y=x+m;let M=p==="duerme"||(t+d*.4)%3.1<.12;return n.pinta(_,!M&&b<.8,C),g}function jd(n){let e=new Z,t=n.ser==="gato",i=U(n.pelo,{r:.95}),s=U(new ve(n.pelo).lerp(new ve("#fff"),.55),{r:.95}),r=U("#1b1719",{r:.4}),o=new Z;o.position.y=.46,e.add(o);let a=W(.36,.34,.82,i,.12);o.add(a);let l=new Z;l.position.set(0,.26,.46),o.add(l),l.add(W(.4,.36,.36,i,.12));let c=W(.2,.16,t?.1:.24,s,.06);c.position.set(0,-.07,t?.2:.25),l.add(c);let u=W(.08,.06,.05,r,.02);u.position.set(0,-.02,t?.26:.38),l.add(u);let h=[-1,1].map(x=>{let g=new $e(new _e(.036,12,10),r);g.position.set(x*.1,.05,.18),l.add(g);let m=t?new $e(new mt(.08,.17,4),i):W(.1,.24,.06,i,.03);return m.position.set(x*(t?.13:.21),t?.24:.06,0),m.castShadow=!0,l.add(m),g}),d=new Z;d.position.set(0,.12,-.42);let f=W(.08,.42,.08,i,.035);f.position.y=.2,d.add(f),o.add(d);let p=[[-.12,.28],[.12,.28],[-.12,-.28],[.12,-.28]].map(([x,g])=>{let m=ju(.12,.2,.2,i,s,[.13,.07,.17],s);return m.position.set(x,-.08,g),o.add(m),m});return{g:e,mano:l,alto:.95,pon(x){let g=n.hace,m=g==="corre",_=m||g==="camina",A=x*2*Hn*(m?2.2:1.2);p.forEach((T,y)=>{let v=[0,Hn,Hn,0][y];T.rotation.x=_?-(m?.9:.5)*ye(A+v):0,T.b.rotation.x=_?.9*Math.max(0,zr(A+v)):0}),d.rotation.set(-.6,0,.5*ye(x*(t?2:9))),l.rotation.set(.06*ye(x*2),.25*ye(x*.9),.12*ye(x*1.3)),h.forEach(T=>{T.scale.y=x%2.9<.1?.1:1});let b=_?.05*Math.abs(zr(A)):0;if(g==="salta"||g==="celebra"){let T=x%.8/.8;b=1.6*T*(1-T)}return o.rotation.x=0,g==="sentado"&&(o.rotation.x=-.5,p[2].rotation.x=p[3].rotation.x=-1),e.position.y=b,_?x*(m?3.6:1.35):0}}}var Dt=Math.PI,sn=Math.sin,vs=Math.cos,oc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),$s=n=>(n=oc(n),n*n*(3-2*n)),Go={piel:["#f0a9b4","#d9788d","celdas",.8,"Piel"],grasa:["#f6cf72","#e0a63c","bolas",.8,"Grasa"],musculo:["#c23a3a","#8f1f28","fibras",1.3,"M\xFAsculo"],sangre:["#a3121f","#e0404a","bolas",.55,"Sangre"],nervio:["#f3e2a0","#c79a3a","fibras",.35,"Nervio"],hueso:["#f1e8d2","#cdb98f","poros",1.1,"Hueso"],medula:["#8c2f36","#e9b44c","poros",.7,"M\xE9dula"],hierba:["#5fae3a","#3f8a2c","motas",.3,"Hierba"],tierra:["#7a5233","#563620","motas",1,"Tierra"],arena:["#e8cb8c","#c9a35c","motas",.9,"Arena"],arcilla:["#b5653e","#8f4526","fibras",.8,"Arcilla"],roca:["#80858e","#5b6069","celdas",1.2,"Roca"],agua:["#2c8fd1","#7fd0ff","ondas",1,"Agua"],petroleo:["#17161c","#4a4560","ondas",.7,"Petr\xF3leo"],lava:["#ff6a1f","#ffd34d","ondas",.9,"Lava"],hielo:["#bfe6f7","#ffffff","celdas",.8,"Hielo"],nieve:["#f4f8fc","#d3e0ec","motas",.5,"Nieve"],asfalto:["#454952","#2c2f36","motas",.5,"Asfalto"],hormigon:["#b4b5b3","#8e908f","motas",.8,"Hormig\xF3n"],ladrillo:["#b9553d","#e2cdb8","ladrillos",.9,"Ladrillo"],madera:["#b17a45","#80532b","fibras",.8,"Madera"],metal:["#aab4c0","#7a8592","liso",.5,"Metal"],plastico:["#3f7fe0","#2c62b8","liso",.5,"Pl\xE1stico"],cristal:["#a9dcea","#e9fbff","liso",.4,"Cristal"],cable:["#d98a3d","#a85f1f","fibras",.5,"Cobre"],pan:["#d99a4e","#b87530","poros",.7,"Pan"],queso:["#ffc93c","#eba61c","poros",.4,"Queso"],chocolate:["#5a3220","#7d4a30","liso",.6,"Chocolate"]},Qu=new Map;function Q2(n){if(Qu.has(n))return Qu.get(n);let[e,t,i]=Go[n],s=512,r=new OffscreenCanvas(s,s),o=r.getContext("2d"),a=on("capa"+n),l=u=>{for(let h of[-s,0,s])for(let d of[-s,0,s])o.save(),o.translate(h,d),u(),o.restore()};if(o.fillStyle=e,o.fillRect(0,0,s,s),o.strokeStyle=o.fillStyle=t,i==="celdas")for(let u=0;u<8;u++)for(let h=0;h<8;h++){let d=[h*64+(u%2?32:0)+a()*8,u*64+32+a()*8,24+a()*7,22+a()*7];l(()=>{o.globalAlpha=.55,o.lineWidth=6,o.beginPath(),o.ellipse(...d,0,0,7),o.stroke(),o.globalAlpha=.7,o.beginPath(),o.arc(d[0],d[1],7,0,7),o.fill()})}if(i==="bolas")for(let u=0;u<70;u++){let h=[a()*s,a()*s,16+a()*26];l(()=>{o.globalAlpha=.5,o.lineWidth=5,o.beginPath(),o.arc(...h,0,7),o.stroke(),o.globalAlpha=.28,o.beginPath(),o.arc(...h,0,7),o.fill(),o.globalAlpha=.5,o.save(),o.fillStyle="#fff",o.beginPath(),o.arc(h[0]-h[2]*.35,h[1]-h[2]*.35,h[2]*.18,0,7),o.fill(),o.restore()})}if(i==="fibras")for(let u=0;u<26;u++){let h=u/26*s;o.globalAlpha=.35+a()*.4,o.lineWidth=3+a()*6,o.beginPath();for(let d=0;d<=s;d+=16)o.lineTo(d,h+5*sn(d/s*Dt*4+u));o.stroke(),o.globalAlpha=.3;for(let d=a()*30;d<s;d+=26)o.fillRect(d,h+6,3,10)}if(i==="poros")for(let u=0;u<90;u++){let h=[a()*s,a()*s,5+a()*15,4+a()*10,a()*3];o.globalAlpha=.4+a()*.4,l(()=>{o.beginPath(),o.ellipse(...h,0,7),o.fill()})}if(i==="motas")for(let u=0;u<520;u++){o.globalAlpha=.25+a()*.5;let h=3+a()*a()*22;o.beginPath(),o.ellipse(a()*s,a()*s,h,h*.7,a()*3,0,7),o.fill()}if(i==="ondas")for(let u=0;u<12;u++){o.globalAlpha=.3+a()*.3,o.lineWidth=5+a()*5,o.beginPath();for(let h=0;h<=s;h+=8)o.lineTo(h,u/12*s+9*sn(h/s*Dt*6+u*2));o.stroke()}if(i==="ladrillos"){o.lineWidth=8;for(let u=0;u<8;u++){o.beginPath(),o.moveTo(0,u*64),o.lineTo(s,u*64);for(let h=0;h<5;h++)o.moveTo(h*128+(u%2?64:0),u*64),o.lineTo(h*128+(u%2?64:0),u*64+64);o.stroke()}}if(i==="liso"){o.globalAlpha=.35;for(let u=0;u<5;u++)o.fillRect(0,u*104+20,s,10+a()*20)}let c=new fn(r);return c.colorSpace=Ut,c.wrapS=c.wrapT=Ln,c.repeat.set(.72,.72),c.anisotropy=8,Qu.set(n,c),c}var Xt=(n,e,t,i,s=0,r=32)=>Y(new ze(n,e,t,r),i,0,s,0),ac={flecha:()=>{let n=new Z,e=Y(new mt(.2,.55,4),We("metal","#dfe5ec"),0,.275,0);e.rotation.x=Dt,e.scale.z=.35,n.add(e,Xt(.06,.06,.16,U("#4a4f58",{m:.6,r:.4}),.6),Xt(.045,.045,2.6,U("#8a6239",{r:.8}),1.95));for(let t=0;t<3;t++){let i=new Z,s=W(.02,.55,.2,U("#d8353b",{r:.7}),.005);s.position.set(0,3,.12),i.add(s),i.rotation.y=t*Dt*2/3,n.add(i)}return n},aguja:()=>{let n=new Z,e=We("metal","#e3e9f0"),t=Y(new mt(.05,.4,20),e,0,.2,0);return t.rotation.x=Dt,n.add(t,Xt(.05,.05,1.2,e,1),Xt(.13,.1,.2,U("#2f8fe0"),1.68),Xt(.24,.24,1.3,new vn({color:"#dff3ff",roughness:.1,transparent:!0,opacity:.5}),2.4),Xt(.21,.21,.8,U("#58c8ff",{e:"#2a8fd0",ei:.5}),2.2)),n},clavo:()=>{let n=new Z,e=We("metal","#b9c2cc"),t=Y(new mt(.1,.35,24),e,0,.175,0);return t.rotation.x=Dt,n.add(t,Xt(.1,.1,1.7,e,1.2),Xt(.28,.28,.1,e,2.1)),n},taladro:()=>{let n=new Z,e=We("metal","#cfd7e0"),t=Y(new mt(.17,.3,28),e,0,.15,0);t.rotation.x=Dt,n.add(t,Xt(.1,.1,2,e,1.3));let i=[];for(let s=0;s<=90;s++)i.push(new O(vs(s/90*Dt*12)*.13,.3+s/90*1.9,sn(s/90*Dt*12)*.13));return n.add(Y(new dn(new xn(i),220,.05,8),e),Xt(.28,.2,.5,U("#2b2f38",{r:.5}),2.5),Xt(.42,.36,.7,U("#f5b81f",{r:.4}),3.1)),n.giro=16,n},raiz:()=>{let n=new Z,e=U("#8a6239",{r:1}),t=on("raiz");for(let i=0;i<9;i++){let s=i/9*Dt*2,r=i?.5+t()*.7:0,o=i?.5+t()*1.2:2.4;n.add(Y(new dn(new xn([new O(0,i?o+.5:2.6,0),new O(vs(s)*r*.5,o,sn(s)*.1),new O(vs(s)*r,i?o-.45:0,sn(s)*.1)]),24,i?.035:.09,8),e))}return n.add(Y(new en(.6,1),U("#4c9a3c",{plano:!0}),0,3,0)),n},gota:()=>{let n=[];for(let t=0;t<=24;t++){let i=t/24;n.push(new se(sn(i*Dt)*.3*(1-i*.62)+.001,i))}let e=new Z;return e.add(Y(new kt(n,32),U("#3aa9ff",{r:.1,e:"#1d6fc0",ei:.4}))),e},rayo:()=>{let n=new Z;return n.add(Xt(.05,.05,4,new tn({color:new ve("#ffd98a").multiplyScalar(4),toneMapped:!1}),2),Y(new _e(.13,24,16),new tn({color:new ve("#fff0c0").multiplyScalar(5),toneMapped:!1}))),n}};function Kd(n){let e=new Z,t=3.3,i=.62,s=n.capas,r=2.9,o=s.reduce((p,x)=>p+Go[x.capa][3],0),a=(p,x)=>p===0?0:(p===s.length?.035:.055)*(sn(x*3.1+p*2.3)+.5*sn(x*7.3+p)),l=[],c=0;[...s].reverse().forEach((p,x)=>{let[g,,,m]=Go[p.capa],_=m/o*r,A=new Wt,b=40,T=M=>(M/b-.5)*t;for(let M=0;M<=b;M++)A[M?"lineTo":"moveTo"](T(M),c+a(x,T(M)));for(let M=b;M>=0;M--)A.lineTo(T(M),c+_+a(x+1,T(M)));let y=Q2(p.capa),v=U("#ffffff",{mapa:y,r:["agua","sangre","petroleo","metal","cristal","plastico"].includes(p.capa)?.25:.75,...p.capa==="lava"&&{e:"#ff5a10",ei:.7}}),S=U(g,{r:.8}),C=new $e(new Gn(A,{depth:i*2,bevelEnabled:!1}),[v,S]);C.position.z=-i,C.castShadow=C.receiveShadow=!0,e.add(C),l.push({...p,a:c,b:c+_}),c+=_}),e.marcas=[];let u=n.entra?l[Math.max(0,l.length-1-oc(Math.round(n.hasta??s.length-2),0,s.length-1))]:null,h=u?(u.a+u.b)/2:0,d=p=>Math.min(1.1,p*.3);if(u){let p=(ac[n.entra]??ac.flecha)(),x=new Z;x.add(p),x.position.z=i+.02,e.add(x);let g=new Wt;g.moveTo(-.3,0),g.bezierCurveTo(-.2,-.3,-.1,-.8,0,-1),g.bezierCurveTo(.1,-.8,.2,-.3,.3,0);let m=new $e(new li(g,16),new tn({color:s[0].capa==="piel"?"#4a0d18":"#1d1512"}));m.position.set(0,r+.03,i+.012),e.add(m);let _=s[0].capa==="piel"?"#c81e2d":Go[s[Math.min(1,s.length-1)].capa][0],A=new Dn(new en(.045,0),U(_,{r:.4}),46),b=new Jt;A.frustumCulled=!1,e.add(A);let T=n.fase??"entra",y=r-h,v=T==="entra"?null:["#d8323f","#f6f1ff","#ffb347"].map((C,M)=>{let w=[T==="limpia"?20:54,{dentro:12,limpia:46,tapa:6}[T]??22,{cura:40,tapa:150}[T]??14][M],R=new Dn(M?new _e(M===1?.1:.055,16,12):new _e(.07,14,10),U(C,{r:.4,e:C,ei:.15}),w);return R.frustumCulled=!1,e.add(R),R}),S=T==="cura"?[...Array(19)].map((C,M)=>{let w=h+(M+.5)/19*y,R=.08+.42*(M+.5)/19,E=Y(new dn(new Zi(new O(-R,w+.025*(M%2?1:-1),0),new O(0,w-.06,.05),new O(R,w+.025*(M%2?-1:1),0)),16,.066,8),U("#f7c1c6",{r:.6}),0,0,i+.03);return E.userData.i=M,e.add(E),E}):[];e.anima=(C,M)=>{let w=C-(T==="entra"?d(M):T==="sale"?n.sale??M*.42:0),R=T==="cura"?$s((C-.4)/Math.max(1,M-1.1)):0,E=T==="dentro"?h+.03*sn(C*6):T==="sale"?w<0?h:h+7*w*w:["cura","tapa","limpia"].includes(T)?99:w<0?r+2.6*Math.pow(-w/d(M),1.6):r-y*(1-Math.exp(-w*9));x.position.y=E,x.visible=E<9,p.giro&&(p.rotation.y=-C*p.giro);let D=T==="entra"?r-E:y*(1-R);if(m.scale.set(oc(D/1.4,.001,["sale","cura","tapa","limpia"].includes(T)?1.3:.72)*(1-R*.5),Math.max(.001,D),1),S.forEach(L=>{L.scale.x=Math.max(.001,$s((R*21-L.userData.i)/2))}),v?.forEach((L,N)=>{for(let G=0;G<L.count;G++){let B=Te=>{let Q=sn(G*12.98+N*37.7+Te*78.2)*43758.5;return Q-Math.floor(Q)},z=(B(1)+C*(.12+.14*B(2))*(N===1?.6:1))%1,V=B(3)*y*.95,ee=(.06+.3*(1-V/y))*(1-R*.6),he=B(4)<.5?-1:1;if(T==="tapa"&&N===2){let Te=$s((C-B(1)*Math.max(1,M-1.6))/.7),Q=(.05+.4*(1-V/y))*(B(6)*2-1);b.scale.setScalar(Te*(1.5+B(5))),b.position.set(Q+he*1.3*(1-Te),r-V-.06,i+.06+.08*B(7)),b.updateMatrix(),L.setMatrixAt(G,b.matrix);continue}b.scale.setScalar((.6+.6*B(5))*sn(z*Dt)*(N===0?1-R*.85:1)),b.position.set(he*(1.2*(1-z)**2+ee*B(6)),r-V-.1+.06*sn(C*3+G),i+.05+.1*B(7)),b.updateMatrix(),L.setMatrixAt(G,b.matrix)}L.instanceMatrix.needsUpdate=!0}),!(T!=="entra"&&(A.visible=T==="sale"&&w>0,!A.visible))){e.position.x=w>0&&w<.5?.05*sn(w*80)*(1-w*2):0;for(let L=0;L<46;L++){let N=B=>{let z=sn(L*12.98+B*78.2)*43758.5;return z-Math.floor(z)},G=w-N(1)*.12;b.scale.setScalar(G<0||G>1.1?0:1.2-G),b.position.set((N(2)-.5)*3.4*G,r+(1.5+N(3)*2.6)*G-4.6*G*G,i+N(4)*.9*G),b.updateMatrix(),A.setMatrixAt(L,b.matrix)}A.instanceMatrix.needsUpdate=!0}},T==="entra"&&e.marcas.push({foco:.3,de:C=>d(C)+.1,dura:.7,en:()=>new O(0,x.position.y,i+.1)})}let f=l.length;return l.forEach((p,x)=>{let g=f-1-x;e.marcas.push({texto:p.etiqueta??Go[p.capa][4],de:m=>(u?d(m)+.25:.35)+g*Math.min(.45,m*.55/f),en:()=>new O((g%2?-1:1)*t*.33,(p.a+p.b)/2,i)})}),e.alto=r+(u?.75:.1),e.ancho=t,e}function Qd(n){let e=new Z,t=U(n.color??"#e6a883",{r:.7}),i=[[.001,.3],[.2,.3],[.185,.5],[.2,.8],[.29,1.2],[.3,1.45],[.25,1.75],[.24,1.95],[.3,2.15],[.34,2.5],[.36,2.9]].map(p=>new se(...p)),s=U("#6d7a4a",{r:.95}),r=U("#2f3440",{r:.6}),o=n.fase??"dentro";e.add(Y(new kt(new Si(i).getPoints(60),48),t),Xt(.47,.43,1.1,s,2.85,40),Xt(.225,.215,.34,U("#f2f0ea",{r:.95}),.46));let a=W(.5,.3,.95,r,.13);a.position.set(0,.2,.2);let l=W(.54,.1,1,U("#f2f0ea"),.04);if(l.position.set(0,.05,.2),e.add(a,l),e.alto=2.9,e.ancho=2.6,e.marcas=[],o==="cura"){for(let p=0;p<5;p++){let x=Y(new it(.262+.012*p,.05,10,48),U(p%2?"#f7f3ea":"#e9e2d3",{r:1}),0,1.12+p*.085,0);x.rotation.set(Dt/2+.08*(p%2?1:-1),0,0),e.add(x)}return e.anima=()=>{},e}let c=(ac[n.entra]??ac.flecha)(),u=new Z;c.scale.setScalar(.62),u.add(c),u.rotation.z=-Dt/2+.12,e.add(u);let h=Y(new _e(.09,20,14),U("#8f1424",{r:.4}),.27,1.3,.06),d=new Dn(new _e(.035,12,10),U("#c81e2d",{r:.25}),16),f=new Jt;return h.scale.set(.4,1,1),d.frustumCulled=!1,e.add(h,d),e.anima=(p,x)=>{let g=o==="entra"?.45:-1,m=p-g;u.position.set(m<0?-.14+9*-m:-.14,1.3-.1*Math.max(0,-m),.04),u.rotation.y=m>0?.1*sn(m*40)*Math.exp(-m*2.2)+.012*sn(p*5):0,h.visible=m>0,e.rotation.y=.06*sn(p*.9);for(let _=0;_<16;_++){let A=sn(_*12.98)*43758.5,b=A-Math.floor(A),T=(b+p*.32)%1,y=m>b*1.2;f.scale.set(y?1:0,y?1.5:0,y?1:0),f.position.set(.3-.06*T+.02*b,1.24-.85*T*T,.1*(b-.3)),f.updateMatrix(),d.setMatrixAt(_,f.matrix)}d.instanceMatrix.needsUpdate=!0},e.marcas.push({foco:.34,de:()=>o==="entra"?.47:.25,dura:.7,en:()=>e.localToWorld(new O(.28,1.3,.1))}),e}var ev={carcasa:[.62,n=>{let e=new Z,t=U(n??"#f5b81f",{r:.4,dos:!0}),i=Y(new ze(.62,.62,.62,48,1,!0,.5,Dt*2-1.5),t);e.add(i);for(let s of[-.31,.31]){let r=Y(new it(.62,.035,10,60),t,0,s,0);r.rotation.x=Dt/2,e.add(r)}return e}],tapa:[.2,n=>{let e=new Z,t=U(n??"#2b2f38",{r:.45});e.add(Xt(.6,.64,.16,t,0,48));for(let i=0;i<6;i++)e.add(Y(new ze(.05,.05,.05,16),We("metal"),vs(i*Dt/3)*.47,.1,sn(i*Dt/3)*.47));return e}],engranaje:[.24,n=>{let e=new Z,t=We("metal",n??"#e0803a");e.add(Xt(.44,.44,.2,t,0,48),Xt(.16,.16,.26,We("metal","#dfe5ec"),0));for(let i=0;i<16;i++){let s=new Z,r=W(.15,.2,.1,t,.015);r.position.x=.49,s.add(r),s.rotation.y=i*Dt/8,e.add(s)}return e.gira=1.6,e}],muelle:[.62,n=>{let e=[];for(let t=0;t<=160;t++)e.push(new O(vs(t/160*Dt*11)*.34,(t/160-.5)*.58,sn(t/160*Dt*11)*.34));return Y(new dn(new xn(e),320,.045,10),We("metal",n??"#cfd8e2"))}],iman:[.36,n=>{let e=new Z;for(let t=0;t<4;t++)e.add(Y(new ze(.44,.44,.34,16,1,!1,t*Dt/2+.04,Dt/2-.08),U(t%2?"#2f6fe0":n??"#e0322b",{r:.35})));return e.gira=3.4,e}],bobina:[.5,n=>{let e=new Z,t=We("metal",n??"#d9803a");e.add(Xt(.2,.2,.5,U("#4a505b",{m:.5,r:.5})));for(let i=0;i<9;i++){let s=Y(new it(.36,.036,10,48),t,0,-.2+i*.05,0);s.rotation.x=Dt/2,e.add(s)}return e}],eje:[.7,n=>Xt(.09,.09,.7,We("metal",n??"#dfe5ec"))],aro:[.14,n=>{let e=Y(new it(.46,.07,14,56),We("metal",n??"#b9c4d0")),t=new Z;return e.rotation.x=Dt/2,t.add(e),t}],rodamiento:[.2,n=>{let e=new Z,t=We("metal",n??"#cfd8e2");for(let i of[.5,.26]){let s=Y(new it(i,.05,12,56),t);s.rotation.x=Dt/2,e.add(s)}for(let i=0;i<9;i++)e.add(Y(new _e(.085,20,14),We("metal","#ffffff"),vs(i*Dt/4.5)*.38,0,sn(i*Dt/4.5)*.38));return e.gira=2.2,e}],cilindro:[.5,n=>Xt(.42,.42,.5,We("plastico",n??"#4f8bff"))],piston:[.6,n=>{let e=new Z,t=We("metal",n??"#cfd8e2");e.add(Xt(.4,.4,.3,t,.14,40),Xt(.09,.09,.4,t,-.14));for(let i of[.08,.2]){let s=Y(new it(.4,.02,8,48),U("#2b2f38"),0,i,0);s.rotation.x=Dt/2,e.add(s)}return e.bombea=.1,e}],ventilador:[.18,n=>{let e=new Z,t=U(n??"#39c0d8",{r:.4,dos:!0});e.add(Xt(.13,.13,.16,U("#2b2f38")));for(let i=0;i<7;i++){let s=new Z,r=W(.42,.02,.2,t,.005);r.position.x=.32,r.rotation.x=.5,s.add(r),s.rotation.y=i*Dt/3.5,e.add(s)}return e.gira=8,e}],pila:[.6,n=>{let e=new Z;return e.add(Xt(.3,.3,.5,U(n??"#2fae5a",{r:.35})),Xt(.305,.305,.14,We("oro"),.16),Xt(.1,.1,.08,We("metal"),.29)),e}],chip:[.12,n=>{let e=new Z;e.add(W(1,.06,1,U(n??"#1d6b46",{r:.5}),.02));let t=W(.42,.08,.42,U("#1c1f27",{r:.3}),.01);t.position.y=.06,e.add(t);for(let i=0;i<24;i++){let s=i>>2>>1,r=W(.03,.02,.12,We("oro"),.002),o=i%4*Dt/2;r.position.set(vs(o)*.28+sn(o)*(s-1)*.13,.05,sn(o)*.28-vs(o)*(s-1)*.13),r.rotation.y=Dt/2-o,e.add(r)}return e}],lente:[.16,n=>{let e=Y(new _e(.48,48,24),new vn({color:n??"#a8dcff",roughness:.03,transparent:!0,opacity:.55,clearcoat:1,envMapIntensity:2}));e.scale.y=.17;let t=new Z,i=Y(new it(.48,.04,12,56),U("#23262e",{r:.4}));return i.rotation.x=Dt/2,t.add(e,i),t}],pantalla:[.08,n=>{let e=new Z;e.add(W(.72,.05,1.2,U("#15171d",{r:.15}),.02));let t=W(.64,.01,1.1,U(n??"#2f7bff",{e:n??"#2f7bff",ei:.7}),.003);return t.position.y=.03,e.add(t),e}],punta:[.6,n=>{let e=new Z;return e.add(Y(new mt(.3,.5,40),We("metal",n??"#e6ebf1"),0,.05,0),Xt(.3,.3,.1,We("metal","#aab4c0"),-.25)),e}],bola:[.6,n=>Y(new _e(.3,40,28),We("plastico",n??"#ff5a4f"))],caja:[.5,n=>W(.95,.5,.95,We("plastico",n??"#8a93a3"),.06)],tornillo:[.5,n=>{let e=new Z,t=We("metal",n??"#c4ccd6");e.add(Xt(.09,.09,.42,t,-.04),Y(new ze(.2,.2,.1,6),t,0,.2,0));for(let i=0;i<6;i++){let s=Y(new it(.095,.016,6,24),t,0,-.22+i*.06,0);s.rotation.x=Dt/2,e.add(s)}return e}]};function ep(n){let e=new Z,t=n.piezas.map(d=>{let[f,p]=ev[d.pieza],x=new Z,g=p(d.color);return x.add(g),e.add(x),{...d,h:f,q:x,x:g}}),i=t.reduce((d,f)=>d+f.h*.8,0),s=Math.min(1.35,2.1/i),r=Math.min(.34,1.7/t.length),o=t.length,a=(d,f)=>$s((d-Math.min(.7,f*.14))/.7)*(1-$s((d-f+.75)/.55));e.marcas=[];let l=(d,f)=>{let p=a(d,f),x=0;e.alto=i*s+p*r*(o-1)+.25,[...t].reverse().forEach((g,m)=>{let _=g.h*.8*s;g.q.position.y=x+_/2+.06,x+=_+p*r,g.q.scale.setScalar(s),g.x.gira&&(g.x.rotation.y=d*g.x.gira),g.x.bombea&&(g.x.position.y=g.x.bombea*sn(d*9)*p)}),t.forEach((g,m)=>{let _=h(m,d,f);g.q.position.z=_*.5,g.q.scale.setScalar(s*(1+_*.16))}),e.rotation.y=.5+d*.35,e.rotation.z=.07},c=d=>Math.max(.3,(d-2.1)/o),u=(d,f)=>Math.min(.7,f*.14)+.55+d*c(f),h=(d,f,p)=>$s((f-u(d,p))/.2)*(1-$s((f-u(d,p)-c(p))/.2))*a(f,p);return t.forEach((d,f)=>{let p=()=>d.q.getWorldPosition(new O);d.etiqueta&&e.marcas.push({texto:d.etiqueta,lado:f%2?-1:1,aparte:.62*s,de:x=>u(f,x),hasta:x=>x-.75,en:p}),e.marcas.push({foco:Math.max(.42,d.h*.7)*s,de:x=>u(f,x),dura:.55,en:p})}),e.anima=l,e.alto=i*s,e.ancho=1.9,l(0,4),e}var tp=n=>{let e=new Z,t=.25+1.75*oc(n.alto??1),i=We(n.material??"plastico",n.color??"#ffb02e"),s=W(.62,t,.62,i,.07);return s.position.y=t/2,e.add(s),e};var ht=Math.PI,et=(...n)=>{let e=new Z;return e.add(...n.filter(Boolean)),e},ft=(n,e,t,i,s=0,r=0,o=0,a=28)=>Y(new ze(n,e,t,a),i,s,r,o),es=(n,e,t=0,i=0,s=0)=>Y(new _e(n,32,24),e,t,i,s),Ne=(n,e,t,i)=>(n.position.set(e,t,i),n),fi=n=>(n.castShadow=!1,n),Js=(n,e,t,i=.03)=>{let s=new Gn(n,{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:3,curveSegments:24});return s.center(),Y(s,t)},np={0:[[[0,1],[-.5,.8],[-.52,.25],[0,0],[.52,.25],[.5,.8],[0,1]]],1:[[[-.35,.74],[-.15,.88],[.05,1]],[[.05,1],[.05,.5],[.05,0]]],2:[[[-.45,.78],[-.1,1],[.4,.86],[.36,.55],[-.45,0]],[[-.45,0],[0,0],[.5,0]]],3:[[[-.42,.88],[0,1],[.42,.8],[.3,.58],[-.05,.52]],[[-.05,.52],[.38,.45],[.46,.2],[.05,0],[-.45,.12]]],4:[[[.2,0],[.2,.5],[.2,1]],[[.2,1],[-.2,.62],[-.52,.32]],[[-.52,.32],[0,.32],[.52,.32]]],5:[[[.42,1],[0,1],[-.38,1]],[[-.38,1],[-.42,.8],[-.42,.58]],[[-.42,.58],[.1,.66],[.48,.38],[.2,.03],[-.45,.08]]],6:[[[.34,.97],[-.15,.85],[-.48,.4],[-.2,.02],[.3,.06],[.46,.32],[.1,.54],[-.38,.38]]],7:[[[-.45,1],[0,1],[.46,1]],[[.46,1],[.12,.5],[-.12,0]]],8:[[[0,.53],[-.38,.74],[0,1],[.38,.74],[0,.53],[-.46,.26],[0,0],[.46,.26],[0,.53]]],9:[[[-.34,.03],[.15,.15],[.48,.6],[.2,.98],[-.3,.94],[-.46,.68],[-.1,.46],[.38,.62]]],"%":[[[.4,1],[0,.5],[-.4,0]],[[-.38,.88],[-.36,.87]],[[.38,.12],[.36,.13]]],"+":[[[0,.8],[0,.2]],[[-.42,.5],[.42,.5]]],"-":[[[-.38,.5],[.38,.5]]],x:[[[-.38,.75],[.38,.15]],[[.38,.75],[-.38,.15]]],".":[[[-.01,.01],[.01,0]]],",":[[[.02,.06],[-.06,-.12]]]},tv={cubos:"cubo",barrio:"hojas",papel:"disco",riso:"disco",vidriera:"disco",sombras:"disco",linea:"disco",pizarra:"disco",plastilina:"bola",inflado:"bola",goma:"bola",dibujos:"bola",maqueta:"bola",ladrillos:"cubo",pixel:"cubo",ukiyo:"capas",poligonos:"cono",retro:"cono"},ei,sp=n=>{ei=tv[n]};function ko(n,e){if(ei==="hojas")return Vu(n);if(ei){let r=new Z,o=1+n()*.8,a=U(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:ei==="cono"}),l=U("#6f4a2c",{r:1}),c=(u,h,d,f,p)=>{let x=Y(u,a,h,d,f);p&&x.scale.set(...p),r.add(x)};if(r.add(ei==="cubo"?W(.26,o,.26,l,.01).translateY(o/2):ft(.07,ei==="bola"?.2:.11,o,l,0,o/2,0,ei==="cono"?5:14)),ei==="disco")c(new _e(.78,32,22),0,o+.55,0,[1,1.12,1]);else if(ei==="bola")for(let[u,h,d,f]of[[0,.35,0,.66],[-.42,.15,.12,.44],[.44,.2,.05,.47],[.05,.85,0,.46]])c(new _e(f,26,18),u,o+h,d);else if(ei==="cubo")for(let[u,h,d,f]of[[0,.4,0,1.25],[.12,1.15,0,.8],[-.62,.3,.15,.5]]){let p=W(f,f*.8,f,a,.01);p.position.set(u,o+h,d),r.add(p)}else if(ei==="capas")for(let u=0;u<4;u++)c(new _e(1,24,14),(u%2?-.35:.3)*(1-u*.15),o*.75+u*.36,0,[.9-u*.15,.17,.62-u*.1]);else for(let u=0;u<2;u++)c(new mt(.82-u*.22,1.25,6),0,o+.4+u*.62,0);return r}let t=new Z,i=1+n()*.8,s=U(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:!0});t.add(ft(.09,.15,i,U("#6f4a2c",{r:1}),0,i/2,0,8));for(let r=0;r<6;r++){let o=Y(new en(.45+n()*.3,1),s,(n()-.5)*.9,i+.25+n()*.7,(n()-.5)*.9);o.rotation.set(n()*3,n()*3,0),t.add(o)}return t}function th(n){let e=new Z,t=U(["#2f6b41","#27593a","#397a48"][n()*3|0],{r:1,plano:!0}),i=.5;e.add(ft(.09,.13,i,U("#5a3c25"),0,i/2,0,8));for(let s=0;s<4;s++)e.add(ft(.02,.85-s*.17,.85,t,0,i+.3+s*.5,0,9));return e}function nh(n,e){let t=new Z,i=2.4+n()*.8,s=2.4+(n()*2|0)*1.3,r=2.6,o=U(e??["#f3ead8","#ead9bd","#f6f1e6","#d9c7e6","#e9cfae"][n()*5|0],{r:.95}),a=U("#5b3b22",{r:.9}),l=U(["#c0432f","#a8392c","#8f4a2a","#b65a34"][n()*4|0],{mapa:It("teja"),rep:[3,2],r:.9,relieve:2});t.add(Ne(W(i,s,r,o,0),0,s/2,0));let c=new Wt([[-i/2-.25,0],[i/2+.25,0],[0,1.5]].map(p=>new se(...p))),u=new Gn(c,{depth:r+.3,bevelEnabled:!1}),h=Y(u,o,0,s,-r/2-.15);h.scale.set(.96,.96,.98),t.add(h);let d=Math.hypot(i/2+.3,1.5);for(let p of[-1,1]){let x=W(d+.15,.14,r+.55,l,.02);x.position.set(p*(i/4+.07),s+.78,0),x.rotation.z=-p*Math.atan2(1.5,i/2+.25),t.add(x)}let f=(p,x,g)=>{if(t.add(Ne(W(.62,.8,.06,a,.01),p,x,r/2+.02),Ne(W(.5,.68,.07,U(g?"#ffd27a":"#86a5bf",g?{e:"#ffb84a",ei:1.1}:{r:.2,m:.3}),.01),p,x,r/2+.035),Ne(W(.04,.68,.08,a,0),p,x,r/2+.045)),n()<.6){t.add(Ne(W(.66,.14,.2,a,.02),p,x-.48,r/2+.12));for(let m=0;m<5;m++)t.add(es(.07,U(["#ff5d8f","#ffd23f","#ff7a45"][m%3]),p-.24+m*.12,x-.36,r/2+.15))}};t.add(Ne(W(.7,1.35,.08,U("#6d4526",{mapa:It("madera")}),.02),-i*.22,.68,r/2+.03)),f(i*.24,1.15,n()<.7);for(let p=2.35;p<s;p+=1.3)f(-i*.22,p+.05,n()<.5),f(i*.24,p+.05,n()<.7);for(let p=1.85;p<s;p+=1.3)t.add(Ne(W(i+.04,.11,r+.04,a,.01),0,p,0));for(let p of[-i/2,i/2])t.add(Ne(W(.13,s,.13,a,.01),p,s/2,r/2));return t}function Vo(n,e=8+n()*14,t){let i=2.6+n()*1.8,s=new bn({color:["#dfe3ea","#c8cfda","#b7a998","#9fb0c4","#d8c6b0"][n()*5|0],roughness:.55,metalness:.15}),r=Math.round(i),o=Math.max(1,Math.round(e/4));s.map=It("ventanas").clone(),s.emissiveMap=It("ventanas-luz").clone();for(let l of[s.map,s.emissiveMap])l.wrapS=l.wrapT=Ln,l.repeat.set(r/3,o/2),l.offset.set((n()*8|0)/8,(n()*8|0)/8),l.needsUpdate=!0;s.emissive.set("#ffffff"),s.emissiveIntensity=t?1.25:.05;let a=et(Ne(W(i,e,i,s,0),0,e/2,0),Ne(W(i+.12,.24,i+.12,U("#8b93a0"),0),0,e,0));return n()<.5&&a.add(ft(.03,.03,1.6,U("#555c66"),0,e+.9,0,8)),a.add(Ne(W(.8,.5,.8,U("#7c8590"),.02),i*.2,e+.3,-i*.1)),a}function Ho(n){let e=U("#23272e",{m:.5,r:.5});return et(ft(.05,.08,3,e,0,1.5,0,10),Ne(W(.34,.06,.34,e,.01),0,3.35,0),fi(Ne(W(.24,.36,.24,U("#ffe2a0",{e:"#ffb347",ei:n?3.2:.3}),.02),0,3.14,0)),ft(.14,.16,.1,e,0,.05,0,12))}function rp(n,e,t){let i=new Z,s=14,r=["#e23c3c","#ffd23f","#3fae5a","#3f7fe0","#ffffff","#b23f8f"],o=new Wt([[-.17,0],[.17,0],[0,-.42]].map(l=>new se(...l))),a=new li(o);for(let l=0;l<s;l++){let c=(l+.5)/s,u=Y(a,U(r[l%6],{dos:!0}));u.position.set(n[0]+(e[0]-n[0])*c,n[1]+(e[1]-n[1])*c-Math.sin(c*ht)*.8,n[2]+(e[2]-n[2])*c),u.userData.ond=l*.7,i.add(u)}return i}function js(n,e=9,t="#ffffff"){let i=[];for(let r=0;r<e;r++){let o=(n()-.5)*90,a=15+n()*12,l=-22-n()*45,c=1.6+n()*2.2;for(let u=0;u<11;u++)i.push({p:[o+(n()-.5)*8*c*.6,a+n()*1.3*c*.5,l+(n()-.5)*3],s:[c*(.7+n()*.7),c*(.55+n()*.4),c*.8]})}let s=nn(ei==="cubo"?new Lt(1.7,1.3,1.7):ei==="cono"?new en(1,0):new en(1,2),U(t,{r:1,e:t,ei:.22}),i,!1);return s.receiveShadow=!1,s}var ip=(n=10,e=.7,t=.2)=>{let i=new Wt;for(let r=0;r<=n*4;r++){let o=r/(n*4)*2*ht,a=r%4<2?e+t:e;i[r?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let s=new Ds;return s.absarc(0,0,e*.32,0,2*ht,!0),i.holes.push(s),i},nv=n=>{let e=new Z,t=ft(.5,.5,.1,n,0,0,0,48),i=Y(new it(.46,.045,12,48),n);i.rotation.x=ht/2,t.castShadow=!0;let s=W(.12,.14,.44,n,.03);return e.add(t,i,s),e.rotation.x=ht/2,et(Ne(e,0,.55,0))};function iv(n,e){let t=new Z,i=[[0,0],[.62,0],[.66,.05],[.56,.1],[.42,1.12],[.34,1.24],[0,1.26]].map(u=>new se(Math.max(u[0],.001),u[1])),s=n.color??"#6a22b8",r=ht*.62,o=U(s,{m:.85,r:.22,dos:!0}),a=U("#d8dbe2",{m:.9,r:.25}),l=["#5a2f17","#7a4523","#3d1f10"].map(u=>U(u,{r:.9}));t.add(Y(new kt(i,56,r/2,ht*2-r),o),Y(new it(.65,.025,10,56),a,0,.02,0)),t.children[1].rotation.x=ht/2;let c=[[],[],[]];for(let u=0;u<900;u++){let h=.1+e()*.72,d=(.55-(h-.1)*.135)*Math.sqrt(e())*.98,f=e()*ht*2,p=.018+e()*.03;c[e()*3|0].push({p:[Math.cos(f)*d,h,Math.sin(f)*d],r:[e()*6,e()*6,e()*6],s:[p,p,p]})}c.forEach((u,h)=>t.add(nn(new en(1,0),l[h],u,!1)));for(let u=-3;u<=3;u++)for(let h=-3;h<=3;h++)u*u+h*h<=10&&t.add(Y(new Lt(.09,.06,.09),a,u*.15,-.05,h*.15));for(let u of[-.15,.15]){let h=Y(new mt(.045,.34,4),a,u,1.34,.05);h.rotation.x=ht,t.add(h)}return t.add(Y(new ze(.34,.34,.16,48),U("#17181b",{r:.4,m:.5}),0,1.56,0)),t.position.y=.08,et(t)}var Tt={capsula:iv,arbol:(n,e)=>ko(e,n.color),casa:(n,e)=>nh(e,n.color),edificio:(n,e,t)=>Vo(e,9,t.noche),farola:(n,e,t)=>Ho(t.noche),coche:(n,e)=>{let t=We("plastico",n.color??"#e0452f"),i=U("#1d2733",{r:.1,m:.4}),s=U("#17181b",{r:.9}),r=et(Ne(W(1.5,.5,3.4,t,.14),0,.62,0),Ne(W(1.3,.52,1.8,t,.16),0,1.06,-.15),Ne(W(1.32,.36,1.5,i,.08),0,1.08,-.15),Ne(W(1.16,.36,1.84,i,.08),0,1.08,-.15));r.ruedas=[];for(let o of[-.72,.72])for(let a of[-1.05,1.05]){let l=new Z,c=ft(.34,.34,.24,s),u=ft(.18,.18,.26,U("#c9ced6",{m:.8,r:.3}),0,0,0,6);c.rotation.z=u.rotation.z=ht/2,l.add(c,u),l.position.set(o,.34,a),r.add(l),r.ruedas.push(l)}for(let o of[-.5,.5])r.add(Ne(W(.3,.14,.06,U("#fff6d8",{e:"#ffe9ad",ei:1.5}),.02),o,.68,1.7),Ne(W(.3,.12,.06,U("#ff3b30",{e:"#ff2a1f",ei:1}),.02),o,.7,-1.7));return r},barco:n=>{let e=new Wt;e.moveTo(-.8,-1.8),e.lineTo(.8,-1.8),e.quadraticCurveTo(1,1,0,2.2),e.quadraticCurveTo(-1,1,-.8,-1.8);let t=Js(e,.7,We("plastico",n.color??"#d9512c"),.06);t.rotation.x=-ht/2,t.rotation.z=ht,t.position.set(0,.3,0);let i=new Wt([[0,0],[1.5,0],[0,3]].map(r=>new se(...r))),s=Y(new li(i),U("#fbf7ec",{dos:!0}),0,1,-.2);return s.rotation.y=ht/2,et(t,Ne(W(.9,.1,2.6,U("#b98a56"),.02),0,.68,0),ft(.05,.06,3.6,U("#6b4a2d"),0,2.3,.1,8),s)},avion:n=>{let e=We("plastico","#f4f6fa"),t=We("plastico",n.color??"#e0452f"),i=Y(new Qt(.36,2.6,8,24),e,0,1,0);i.rotation.x=ht/2;let s=et(i,Ne(W(4.2,.07,.8,e,.03),0,.95,.1),Ne(W(1.5,.06,.42,e,.03),0,1.15,-1.45),Ne(W(.07,.8,.5,t,.03),0,1.6,-1.5),Ne(W(.5,.16,.4,U("#17202b",{r:.1}),.06),0,1.22,1.35));for(let r of[-1.1,1.1]){let o=ft(.17,.14,.6,t,r,.76,.3);o.rotation.x=ht/2,s.add(o)}return s},cohete:n=>{let e=We("plastico","#f2f4f8"),t=We("plastico",n.color??"#e0452f"),i=[[0,3.6],[.16,3.3],[.36,2.8],[.5,2.1],[.52,1.2],[.42,.5],[0,.5]].map(o=>new se(...o)),s=et(Y(new kt(i.reverse(),36),e),Y(new _e(.24,24,18),U("#5fc3ff",{r:.1,m:.3,e:"#1d6fa8",ei:.5}),0,2.1,.36),ft(.3,.4,.22,U("#545c68",{m:.8,r:.35}),0,.42,0));s.add(Y(new kt([[0,3.62],[.17,3.31],[.38,2.78]].map(o=>new se(...o)).reverse(),36),t));for(let o=0;o<3;o++){let a=new Wt;a.moveTo(0,1.3),a.quadraticCurveTo(.7,.9,.72,0),a.lineTo(0,.45);let l=Js(a,.06,t,.02),c=new Z;l.position.set(.72,.72,0),c.rotation.y=o*2*ht/3+ht/2,c.add(l),s.add(c)}let r=fi(Y(new mt(.3,1.5,24),U("#ffb02e",{e:"#ff8a1f",ei:3}),0,-.35,0));return r.rotation.x=ht,s.llama=r,s.add(r),s},satelite:()=>{let n=U("#2b4fa8",{m:.5,r:.3,e:"#16337d",ei:.3}),e=et(Ne(W(.8,.9,.8,We("oro"),.05),0,1,0));for(let i of[-1,1]){e.add(Ne(W(.4,.06,.06,U("#ccd2da"),0),i*.6,1,0));for(let s=0;s<3;s++)e.add(Ne(W(.58,.8,.04,n,.01),i*(1.1+s*.62),1,0))}let t=Y(new _e(.42,24,12,0,2*ht,0,1),U("#f1f3f6",{dos:!0,r:.4}),0,1.35,.4);return t.rotation.x=-2,e.add(t),e},planeta:n=>{let e=n.color?U(n.color,{r:.85,mapa:It("roca")}):U("#ffffff",{mapa:It("planeta"),r:.7}),t=fi(Y(new _e(1.06,48,32),new tn({color:n.color??"#7ec8ff",transparent:!0,opacity:.16,side:pn})));return et(Ne(et(es(1,e),t),0,1,0))},sol:()=>et(fi(es(1,U("#ffd23f",{e:"#ffae1a",ei:2.4}),0,1,0))),luna:()=>et(es(1,U("#ffffff",{mapa:It("crateres"),r:1,relieve:2}),0,1,0)),moneda:()=>nv(We("oro")),monedas:(n,e)=>{let t=We("oro"),i=new Z;for(let[s,r,o]of[[0,0,12],[-.62,.2,7],[.6,.1,9],[.1,.66,4],[-.3,-.6,14],[.5,-.55,6]])for(let a=0;a<o;a++){let l=ft(.29,.29,.07,t,s+(e()-.5)*.05,.036+a*.074,r+(e()-.5)*.05,32);i.add(l)}return i},billetes:(n,e)=>{let t=new Z,i=U("#6fae6a",{r:.9}),s=U("#f0ead2");for(let r=0;r<5;r++){let o=et(Ne(W(1.1,.15,.52,i,.02),0,0,0),Ne(W(.16,.16,.53,s,.01),0,0,0));o.position.set((e()-.5)*.12,.08+r*.155,0),o.rotation.y=(e()-.5)*.3,t.add(o)}return t},caja:n=>et(Ne(W(1,1,1,n.color?We(n.material??"plastico",n.color):U("#ffffff",{mapa:It("madera"),relieve:1}),.03),0,.5,0)),cofre:()=>{let n=U("#a8713f",{mapa:It("madera")}),e=We("oro"),t=new Z,i=ft(.5,.5,1.4,n);i.rotation.z=ht/2,i.scale.set(1,1,1);let s=Y(new ze(.5,.5,1.4,24,1,!1,0,ht),n);s.rotation.z=ht/2,t.add(s,Ne(W(.2,.24,.1,e,.02),0,0,.5)),t.children[1].position.z=1,s.position.z=.5,t.position.set(0,.7,-.5);let r=et(Ne(W(1.4,.7,1,n,.02),0,.35,0),t,fi(Ne(W(1.2,.1,.8,U("#ffd76a",{e:"#ffbf2e",ei:1.6}),.02),0,.68,0)));for(let o of[-.55,.55])r.add(Ne(W(.12,.72,1.03,e,.02),o,.36,0));return r.abre=t,r},movil:n=>eh(et(Ne(W(.92,1.9,.1,U("#15171b",{r:.25,m:.6}),.05),0,1,0)),ji(n.texto??"\u2665",{fondo:n.color??"#7a3ff0",letra:"#ffffff",w:300,h:640}),.82,1.76,1,.056),pantalla:n=>eh(et(Ne(W(2.9,1.75,.1,U("#1a1d23",{r:.4}),.04),0,1.9,0),Ne(W(.1,1.1,.1,U("#30353d"),0),0,.5,-.06),Ne(W(1.1,.06,.5,U("#30353d"),.02),0,.03,0)),ji(n.texto??"\u2582\u2584\u2586\u2588",{fondo:n.color??"#12305c",letra:"#ffffff"}),2.74,1.6,1.9,.06),trono:n=>{let e=U(n.color??"#565d5a",{r:.7}),t=U("#2e6b45",{r:.9}),i=et(Ne(W(1.3,.55,1.1,e,.04),0,.28,0),Ne(W(1.05,.1,.9,t,.04),0,.58,.04),Ne(W(1.3,2.3,.22,e,.04),0,1.4,-.5),Ne(W(.9,1.5,.06,t,.03),0,1.4,-.37));for(let s of[-1,1])i.add(Ne(W(.2,.5,1.1,e,.04),s*.62,.78,0),Ne(Y(new mt(.16,.7,4),e),s*.55,2.85,-.5));return i.add(Ne(Y(new mt(.2,.95,4),e),0,3,-.5)),i},pizarra:n=>{let e=U("#ffffff",{mapa:It("madera")}),t=et(Ne(W(2.5,1.55,.07,e,.02),0,1.75,0),Ne(Y(new Pt(2.34,1.4),U("#ffffff",{r:1,mapa:ji(n.texto??"E = mc\xB2",{fondo:"#1f4a39",letra:"#f2f5ee",w:430,h:257,fuente:"Caveat"})})),0,1.75,.045));for(let i of[-1,1])t.add(Ne(W(.08,2.2,.08,e,0),i*1.05,1.1,-.06));return t},maquina:n=>{let e=We("metal","#6b7480"),t=U(n.color??"#5fe3ff",{e:n.color??"#5fe3ff",ei:2.2}),i=et(Ne(Y(new ze(1.15,1.3,.3,36),e),0,.15,0),Ne(Y(new it(1.05,.13,16,60),e),0,1.55,0),Ne(Y(new it(.9,.035,10,60),t),0,1.55,.06),Ne(Y(new _e(.34,32,20),t),0,1.55,0));for(let s=0;s<8;s++){let r=s/8*2*Math.PI,o=W(.26,.3,.34,U("#3b424c",{m:.5,r:.5}),.03);o.position.set(Math.cos(r)*1.05,1.55+Math.sin(r)*1.05,0),o.rotation.z=r,i.add(o)}for(let s of[-1,1])i.add(Ne(W(.2,1.2,.3,e,.03),s*1.02,.75,0));return i},cartel:n=>{let e=Ne(W(1.7,1.05,.08,U("#e8dcc0"),.02),0,1.75,0),t=Y(new Pt(1.6,.95),U("#ffffff",{mapa:ji(n.texto??"!",{fondo:n.color??"#fff7e2",letra:n.color?"#ffffff":"#7a1f14"})}),0,1.75,.045),i=U("#ffffff",{mapa:It("madera")});return et(e,t,Ne(W(.12,1.4,.1,i,0),-.5,.6,-.05),Ne(W(.12,1.4,.1,i,0),.5,.6,-.05))},libro:(n,e)=>et(Ne(W(1,.2,1.3,U(n.color??"#b23a48"),.03),0,.12,0),Ne(W(.95,.15,1.24,U("#f5efdf"),.01),.04,.12,0)),libros:(n,e)=>{let t=new Z,i=0;for(let s of["#b23a48","#2f6fb0","#e0a72e","#3a8f5a","#7a4fb0"]){let r=.16+e()*.1,o=Tt.libro({color:s},e);o.scale.set(1,r/.2,1),o.position.set((e()-.5)*.2,i,0),o.rotation.y=(e()-.5)*.5,i+=r*1.15,t.add(o)}return t},bombilla:()=>{let n=[[0,1.9],[.32,1.82],[.52,1.5],[.5,1.2],[.3,.85],[.24,.6],[.24,.5]].map(i=>new se(...i)).reverse(),e=fi(Y(new kt(new Si(n).getPoints(40),48),new vn({color:"#fff2c4",transparent:!0,opacity:.45,roughness:.05,emissive:"#ffcf5a",emissiveIntensity:.9}))),t=et(e,fi(Y(new it(.14,.025,8,24),U("#fff0b8",{e:"#ffc23a",ei:6}),0,1.35,0)));for(let i=0;i<4;i++)t.add(ft(.23-i*.015,.23-i*.015,.09,U("#aab1bb",{m:1,r:.3}),0,.46-i*.11,0));return t},reloj:()=>{let n=new Z,e=ft(.95,.95,.14,U("#ffffff",{r:.5}),0,0,0,56),t=Y(new it(.95,.09,14,56),U("#2a2f38",{m:.6,r:.3}));e.rotation.x=ht/2,n.add(e,t);for(let r=0;r<12;r++){let o=W(.05,r%3?.1:.2,.03,U("#20242b"),.005),a=r*ht/6;o.position.set(Math.sin(a)*.76,Math.cos(a)*.76,.085),o.rotation.z=-a,n.add(o)}let i=(r,o,a)=>{let l=new Z;return l.add(Ne(W(o,r,.03,U(a),.01),0,r/2-.06,.11)),n.add(l),l},s=et(Ne(n,0,1.05,0));return s.agujas=[i(.72,.06,"#20242b"),i(.48,.09,"#20242b"),i(.8,.025,"#e0322b")],s},taza:n=>{let e=We("plastico",n.color??"#f5f1ea"),t=[[0,0],[.4,0],[.46,.1],[.5,.9],[.46,.9],[.4,.14],[0,.12]].map(s=>new se(...s)),i=Y(new it(.24,.06,12,24,ht),e,.48,.5,0);return i.rotation.z=-ht/2,et(Y(new kt(t,40),e),ft(.46,.46,.02,U("#4a2a17",{r:.15}),0,.8,0),i)},maceta:(n,e)=>{let t=et(ft(.36,.26,.5,U("#c9683d",{r:.9}),0,.25,0),ft(.32,.32,.04,U("#4a3222"),0,.5,0)),i=U(n.color??"#3f9a4a",{r:.7,dos:!0});for(let s=0;s<11;s++){let r=Y(new _e(.5,12,8),i);r.scale.set(.16,.62+e()*.4,.05);let o=new Z,a=s/11*2*ht+e();r.position.y=.4,o.add(r),o.position.y=.5,o.rotation.set(Math.cos(a)*(.3+e()*.5),a,Math.sin(a)*(.3+e()*.5)),o.userData.ond=s,t.add(o)}return t},mesa:n=>{let e=U(n.color??"#ffffff",{mapa:It("madera")}),t=et(Ne(W(2,.1,.95,e,.02),0,.78,0));for(let i of[-.9,.9])for(let s of[-.38,.38])t.add(Ne(W(.1,.75,.1,e,.01),i,.37,s));return t},silla:n=>{let e=U(n.color??"#3d4657"),t=et(Ne(W(.6,.1,.6,e,.03),0,.48,0),Ne(W(.6,.75,.1,e,.03),0,.95,-.27));for(let i of[-.24,.24])for(let s of[-.24,.24])t.add(Ne(W(.07,.46,.07,e,0),i,.23,s));return t},flecha:n=>{let e=new Wt([[-.22,0],[.22,0],[.22,1],[.55,1],[0,1.75],[-.55,1],[-.22,1]].map(i=>new se(...i))),t=Js(e,.2,We(n.material??"plastico",n.color??"#37c26b"),.05);return t.position.y=.95,et(t)},engranaje:n=>{let e=Js(ip(),.22,We(n.material??"metal",n.color??"#aeb7c4"),.03),t=Js(ip(8,.45,.16),.2,We("metal","#d99a3d"),.03);e.position.y=1,t.position.set(1.22,1.62,0);let i=et(e,t);return i.dientes=[e,t],i},nube:n=>{let e=new Z,t=U(n.color??"#ffffff",{r:1,e:n.color??"#ffffff",ei:.15});for(let[i,s,r]of[[0,.6,.6],[-.6,.45,.42],[.6,.48,.46],[-.25,.9,.42],[.3,.95,.4]])e.add(es(r,t,i,s,0));return e},fuego:(n,e)=>{let t=new Z;t.fuego=[];for(let i=0;i<16;i++){let s=fi(Y(new mt(.2+e()*.12,.9+e()*.6,7),U(["#ffd23f","#ff8a1f","#ff4a1f"][i%3],{e:["#ffc21f","#ff7a12","#ff3a10"][i%3],ei:1.1}),(e()-.5)*.8,.5,(e()-.5)*.5));t.fuego.push(s),t.add(s)}for(let i of[-.5,.5,1.6]){let s=ft(.09,.09,1.2,U("#4a2f1d"),0,.08,0,8);s.rotation.set(ht/2,i,0),t.add(s)}return t},volcan:(n,e)=>{let t=new ze(.7,3,3.4,40,14,!0),i=t.attributes.position;for(let r=0;r<i.count;r++){let o=Math.atan2(i.getZ(r),i.getX(r)),a=1+.09*Math.sin(o*5+i.getY(r)*1.3)+.06*Math.sin(o*11-i.getY(r)*2.1);i.setX(r,i.getX(r)*a),i.setZ(r,i.getZ(r)*a)}t.computeVertexNormals();let s=et(Y(t,U("#5c4a44",{plano:!0,dos:!0}),0,1.7,0),fi(ft(.62,.62,.05,U("#ff7a1f",{e:"#ff5a10",ei:3}),0,3.2,0)));for(let r=0;r<4;r++){let o=new Z,a=2+e()*1.6,l=fi(W(.3,a,.22,U("#ff7a1f",{e:"#ff4a08",ei:1.8}),.09));l.position.set(.78+a*.28,3.28-a*.41,0),l.rotation.z=.595,o.rotation.y=r*1.7-1,o.add(l),s.add(o)}return s.chispas=3.4,s},servidor:(n,e)=>{let t=et(Ne(W(1,2.1,.9,U("#20252d",{r:.4,m:.5}),.03),0,1.05,0));t.leds=[];for(let i=0;i<9;i++){t.add(Ne(W(.86,.16,.04,U("#333b47",{m:.6,r:.4}),.01),0,.25+i*.21,.45));for(let s=0;s<4;s++){let r=fi(Ne(W(.05,.05,.03,U("#3dff9a",{e:s%3?"#28e07d":"#3aa0ff",ei:2}),0),-.34+s*.11,.25+i*.21,.475));t.leds.push(r),t.add(r)}}return t},corazon:n=>{let e=new Wt;e.moveTo(0,-.75),e.bezierCurveTo(-1.35,.1,-.75,1.05,0,.42),e.bezierCurveTo(.75,1.05,1.35,.1,0,-.75);let t=Js(e,.3,We(n.material??"plastico",n.color??"#ff3b5c"),.12);return t.position.y=1,et(t)},estrella:n=>{let e=new Wt;for(let i=0;i<10;i++){let s=ht/2+i*ht/5,r=i%2?.42:.95;e[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}let t=Js(e,.22,We(n.material??"oro",n.color??"#ffd23f"),.06);return t.position.y=1,et(t)},ola:n=>{let e=new Wt;e.moveTo(-1.7,0),e.bezierCurveTo(-1.1,.5,-.9,1.9,.15,2.1),e.bezierCurveTo(.75,2.2,1.05,1.75,.95,1.35),e.bezierCurveTo(.8,1.7,.4,1.75,.2,1.35),e.bezierCurveTo(-.05,.8,.3,.25,1,0);let t=9,i=new Gn(e,{depth:t,steps:48,bevelEnabled:!1,curveSegments:18}),s=i.attributes.position,r=h=>1+.1*Math.sin(h*1.1)+.06*Math.sin(h*2.7+1);for(let h=0;h<s.count;h++){let d=s.getZ(h);s.setY(h,s.getY(h)*r(d)),s.setX(h,s.getX(h)+.16*Math.sin(d*.9))}i.computeVertexNormals();let o=new Z,a=Y(i,new vn({color:n.color??"#1f7fc0",roughness:.18,clearcoat:.7,emissive:"#0b4a7a",emissiveIntensity:.45,side:Ft})),l=[],c=[];for(let h=0;h<900;h++){let d=(h+.5)/900*t,f=h%3,p=.12*Math.sin(h*12.9),x=.12*Math.sin(h*7.7);l.push({p:[t/2-d,[2.1,1.98,1.5][f]*r(d)+p,[.25,.72,.95][f]+x+.16*Math.sin(d*.9)],s:.025+.075*Math.abs(Math.sin(h*7.3))**3}),f&&c.push({p:[t/2-d,.05+.1*Math.abs(p),1.05+.45*Math.sin(h*3.1)],s:.03+.08*Math.abs(Math.sin(h*5.1))**3})}a.rotation.y=-ht/2,a.position.x=t/2;let u=nn(new _e(1,12,9),U("#f4fbff",{r:.9,e:"#9fd4ee",ei:.25}),[...l,...c]);return o.add(a,u),o.anima=h=>{o.rotation.x=.035*Math.sin(h*1.6),u.position.y=.03*Math.sin(h*3.1)},o},charco:n=>{let e=n.material==="cristal",t=1.1,i=(s,r,o,a)=>{let l=Y(new ze(t*s,t*s*1.02,r,40),U(o,a),0,r/2,0);return l.scale.z=.72,l};return et(i(1.12,.05,"#8a6a42",{r:1}),i(1,.075,n.color??(e?"#d8f3ff":"#3fa9d6"),{r:.06,m:.1,e:e?"#7fcdf0":"#1b6f96",ei:.35}))},agujero:n=>{let e=new Z,t=Y(new it(.95,.2,10,40),U(n.color??"#a87a45",{r:1}),0,.06,0),i=Y(new Mi(.9,40),new tn({color:"#0c0705"}),0,.07,0);t.rotation.x=i.rotation.x=-ht/2,t.scale.z=.7,e.add(t,i);for(let s=0;s<16;s++){let r=s*2.4,o=1.05+.25*Math.abs(Math.sin(s*5.3));e.add(Y(new Ls(.07+.07*Math.abs(Math.sin(s*3.7)),0),U(n.color??"#a87a45",{r:1,plano:!0}),Math.cos(r)*o,.08,Math.sin(r)*o))}return e},globo:n=>{let e=Y(new _e(.55,28,22),We("plastico",n.color??"#ff4d5e"),0,1.7,0);return e.scale.y=1.18,et(e,ft(.008,.008,1.1,U("#dddddd"),0,.5,0,5))},pez:n=>{let e=We("plastico",n.color??"#ff8a2b"),t=Y(new _e(.4,24,18),e,0,1,0);t.scale.set(.5,.8,1.3);let i=Y(new mt(.3,.5,4),e,0,1,-.68);i.rotation.x=ht/2,i.scale.x=.25;let s=et(t,i);for(let r of[-.17,.17])s.add(es(.06,U("#ffffff"),r,1.1,.32),es(.035,U("#111111"),r*1.2,1.1,.36));return s.cola=i,s},roca:(n,e)=>{let t=new en(.8,2),i=t.attributes.position;for(let s=0;s<i.count;s++){let r=new O().fromBufferAttribute(i,s),o=1+.18*Math.sin(r.x*5+1)*Math.sin(r.y*6)+.1*Math.sin(r.z*9);i.setXYZ(s,r.x*o,r.y*o*.75,r.z*o)}return t.computeVertexNormals(),et(Y(t,U(n.color??"#9a9ca2",{plano:!0,mapa:It("roca")}),0,.5,0))},muro:n=>et(Ne(W(3.4,2.4,.4,U(n.color??"#ffffff",{mapa:It("ladrillo"),rep:[2,1.4],relieve:2}),.01),0,1.2,0)),numero:n=>{let e=new Z,t=new vn({color:n.color??"#2f9bf0",roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3}),i=[...String(n.texto??"1").replace(/[^0-9%+x.,-]/gi,"")].slice(0,7),s=1.02,r=new _e(.2,24,18),o=c=>/[.,]/.test(c)?.46:s,l=-(i.reduce((c,u)=>c+o(u),0)||s)/2;return(i.length?i:["1"]).forEach(c=>{let u=new Z;u.position.x=l+o(c)/2,l+=o(c);for(let h of np[c.toLowerCase()]??np[1]){let d=h.map(([p,x])=>new O(p*.62,.2+x*1.35,0)),f=new xn(d,!1,"centripetal");u.add(Y(new dn(f,48,.2,20),t));for(let p of[d[0],d.at(-1)])u.add(Y(r,t,p.x,p.y,0))}e.add(u)}),e},corte:Kd,despiece:ep,columna:tp,pierna:Qd,faro:(n,e,t)=>{let i=new Z,s=U("#f4efe6",{r:.6}),r=U(n.color??"#d33a35",{r:.6}),o=U("#2b2f38",{m:.4,r:.5}),a=3.6;i.add(Y(new ze(1.15,1.5,.4,9),U("#6d6a69",{r:1,plano:!0}),0,.2,0));for(let c=0;c<6;c++){let u=c/6,h=d=>.62-.24*d;i.add(ft(h(u+1/6),h(u),a/6,c%2?r:s,0,.4+a*(u+1/12),0))}i.add(ft(.52,.52,.08,o,0,a+.44,0),ft(.25,.25,.5,U("#fff3c4",{e:"#ffd873",ei:t?.noche?4:1}),0,a+.72,0),Y(new mt(.42,.4,28),r,0,a+1.16,0));let l=i.haz=new Z;l.position.y=a+.72;for(let c of[-1,1]){let u=new mt(1.5,11,32,12,!0),h=u.attributes.position;u.setAttribute("color",new Ke([...Array(h.count)].flatMap((f,p)=>Array(3).fill(((h.getY(p)+5.5)/11)**1.6)),3));let d=new $e(u,new tn({color:"#ffe9a8",vertexColors:!0,transparent:!0,opacity:t?.noche?.42:.08,blending:Ao,depthWrite:!1,side:Ft,fog:!1}));d.rotation.z=c*ht/2,d.position.x=c*5.5,d.userData.adorno=!0,l.add(d)}return i.add(l),i},torre:n=>{let e=new Z,t=U(n.color??"#8a5f3c",{m:.35,r:.6}),i=a=>1.75*Math.pow(1-a/10,2.1)+.1,s=(a,l,c)=>{let u=l.clone().sub(a),h=ft(c,c,u.length(),t,0,0,0,6);h.position.copy(a).addScaledVector(u,.5),h.quaternion.setFromUnitVectors(new O(0,1,0),u.normalize()),e.add(h)},r=[[1,1],[1,-1],[-1,-1],[-1,1]],o=(a,l)=>new O(r[a%4][0]*i(l),l,r[a%4][1]*i(l));for(let a=0;a<4;a++){e.add(Y(new dn(new xn([...Array(12)].map((d,f)=>o(a,f/11*9.4))),40,.1,8),t));let l=[1.9,2.7,3.5,4.4,5.4,6.5,7.7,9];for(let d=0;d<l.length-1;d++)s(o(a,l[d]),o(a+1,l[d+1]),.035),s(o(a+1,l[d]),o(a,l[d+1]),.035);let c=o(a,.25),u=o(a+1,.25),h=c.clone().add(u).multiplyScalar(.5);h.y=3.05,e.add(Y(new dn(new Zi(c,h,u),24,.06,6),t)),e.add(Ne(W(.62,.3,.62,U("#cbbfae"),.03),r[a][0]*i(0),.15,r[a][1]*i(0)))}for(let[a,l,c]of[[1.9,.3,.26],[4.4,.2,.2],[9.1,.14,.22]])e.add(Ne(W(i(a)*2+l,c,i(a)*2+l,t,.03),0,a,0));return e.add(ft(.02,.06,1.3,t,0,9.9,0,8)),e},escalera:()=>{let n=U("#d6a45c",{mapa:It("madera")}),e=new Z;for(let t of[-.36,.36])e.add(ft(.05,.05,9,n,t,4.5,0,10));for(let t=.35;t<9;t+=.42){let i=ft(.04,.04,.78,n,0,t,0,10);i.rotation.z=ht/2,e.add(i)}return e},gota:n=>{let e=[];for(let t=0;t<=24;t++){let i=t/24;e.push(new se(Math.sin(i*ht)*.55*(1-i*.62)+.001,i*1.7))}return et(Y(new kt(e,32),new vn({color:n.color??"#2f9df0",roughness:.05,transparent:!0,opacity:.82,clearcoat:1,envMapIntensity:1.7}),0,.1,0))},atomo:n=>{let e=new Z,t=on("at");for(let i=0;i<9;i++)e.add(es(.17,We("plastico",i%2?"#ff5a4f":"#4f8bff"),(t()-.5)*.34,(t()-.5)*.34,(t()-.5)*.34));e.orb=[];for(let i=0;i<3;i++){let s=new Z,r=Y(new it(.95,.014,8,72),U("#9fd0ff",{e:"#6fb4ff",ei:1})),o=fi(es(.09,U("#ffe14a",{e:"#ffd21f",ei:2}),.95,0,0)),a=new Z;a.add(o),s.add(r,a),s.rotation.set(1.1,i*ht/3,i*1.05),e.orb.push(a),e.add(s)}return Object.assign(et(Ne(e,0,1.05,0)),{orb:e.orb})},iman:()=>{let n=We("plastico","#e0322b"),e=We("metal","#dfe4ea"),t=Y(new it(.55,.2,18,36,ht),n,0,.95,0);return et(t,ft(.2,.2,.5,n,-.55,.72,0),ft(.2,.2,.5,n,.55,.72,0),ft(.205,.205,.26,e,-.55,.36,0),ft(.205,.205,.26,e,.55,.36,0))},pila:n=>et(ft(.42,.42,1.5,We("plastico","#22262e"),0,.75,0),ft(.425,.425,.5,We("oro"),0,1.25,0),ft(.15,.15,.14,We("metal"),0,1.57,0)),balon:n=>{let t=We("plastico",n.color??"#f7f8fa"),i=U("#1b1f28",{r:.5}),s=et(Y(new _e(.42,48,32),t,0,.42,0)),r=(1+Math.sqrt(5))/2;for(let o of[-1,1])for(let a of[-1,1])for(let l of[[0,o,a*r],[o,a*r,0],[a*r,0,o]]){let c=new O(...l).normalize(),u=Y(new ze(.15,.15,.02,5),i);u.position.copy(c).multiplyScalar(.42*.955).add(new O(0,.42,0)),u.quaternion.setFromUnitVectors(new O(0,1,0),c),u.scale.y=2,s.add(u)}return s},"balon-americano":n=>{let e=[];for(let r=0;r<=24;r++){let o=r/24*2-1;e.push(new se(.33*Math.pow(1-o*o,.72)+.001,o*.6))}let t=U(n.color??"#8a4a24",{r:.75}),i=U("#f6f1e6",{r:.8}),s=new Z;s.add(Y(new kt(e,40),t));for(let r of[-.38,.38]){let o=Y(new it(.225,.02,10,40),i,0,r,0);o.rotation.x=ht/2,s.add(o)}s.add(Ne(W(.03,.34,.03,i,.01),0,0,.335));for(let r=0;r<6;r++)s.add(Ne(W(.13,.025,.03,i,.01),0,-.14+r*.056,.335));return s.rotation.z=-ht/2+.35,s.position.y=.45,et(s)},porteria:n=>{let e=U(n.color??"#ffffff",{r:.4}),t=et(ft(.06,.06,2.4,e,-2.4,1.2,0,16),ft(.06,.06,2.4,e,2.4,1.2,0,16)),i=ft(.06,.06,4.92,e,0,2.4,0,16);i.rotation.z=ht/2,t.add(i);let s=U("#e9eef5",{r:1}),r=(a,l)=>{let c=l.clone().sub(a),u=Y(new ze(.009,.009,c.length(),4),s);u.position.copy(a).add(l).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new O(0,1,0),c.normalize()),u.castShadow=!1,t.add(u)},o=(a,l,c)=>new O(a,l,c);for(let a=0;a<=16;a++){let l=-2.4+a*.3;r(o(l,2.4,0),o(l,0,-1.3))}for(let a=0;a<=8;a++){let l=a/8;r(o(-2.4,2.4*(1-l),-1.3*l),o(2.4,2.4*(1-l),-1.3*l));for(let c of[-2.4,2.4])r(o(c,2.4*(1-l),0),o(c,2.4*(1-l),-1.3*l))}return t},trofeo:n=>{let e=We("oro",n.color??"#f2b632"),t=[[.001,.62],[.12,.62],[.16,.7],[.34,.92],[.42,1.2],[.44,1.42],[.4,1.42],[.37,1.2],[.29,.96],[.001,.8]].map(s=>new se(...s)),i=et(Y(new kt(t,48),e),ft(.07,.1,.34,e,0,.46,0,24),ft(.2,.26,.12,e,0,.27,0,32),Ne(W(.62,.22,.62,U("#2b2e38",{r:.4}),.03),0,.11,0));for(let s of[-1,1]){let r=Y(new it(.2,.032,12,32,ht),e,s*.4,1.17,0);r.rotation.z=-s*ht/2,i.add(r)}return i},cubo:n=>et(Ne(W(1,1,1,We(n.material??"plastico",n.color??"#4f8bff"),.06),0,.5,0)),esfera:n=>et(Y(new _e(.6,48,32),We(n.material??"plastico",n.color??"#ff6a4f"),0,.6,0)),cilindro:n=>et(ft(.5,.5,1.2,We(n.material??"plastico",n.color??"#37c26b"),0,.6,0,48)),cono:n=>et(Y(new mt(.6,1.3,48),We(n.material??"plastico",n.color??"#ffb02e"),0,.65,0)),aro:n=>et(Y(new it(.6,.16,20,60),We(n.material??"metal",n.color??"#c9d2dc"),0,.8,0)),torno:n=>et(Y(new kt(n.perfil.map(e=>new se(Math.abs(e[0]),e[1])),72),Object.assign(We(n.material??"plastico",n.color??"#7a3ff0"),{side:Ft}))),tubo:n=>et(Y(new dn(new xn(n.puntos.map(e=>new O(e[0],e[1]??0,e[2]??0))),120,.12,18),We(n.material??"plastico",n.color??"#4f8bff")))};function eh(n,e,t,i,s,r){let o=Y(new Pt(t,i),new tn({map:e,toneMapped:!1}));return o.castShadow=!1,o.position.set(0,s,r),n.add(o),n}Tt.ordenador=n=>{let e=U("#22262d",{r:.4,m:.3});return eh(et(Ne(W(1.5,.95,.07,e,.03),0,.98,0),Ne(W(.12,.5,.08,e,.02),0,.3,-.05),Ne(W(.6,.05,.36,e,.02),0,.03,0)),ji(n.texto??"\u2582\u2584\u2586\u2588",{fondo:"#10233f",letra:"#7fe3ff",h:300}),1.4,.84,.98,.042)};function ih(n,e,t){let i=Tt[n.cosa];if(i)return i(n,e,t);let s=Fd(n.cosa),r=new Z;for(let o=0;o<5;o++){let a=Y(new Pt(1.5,1.5),new bn({map:s,alphaTest:.4,side:Ft,roughness:.6,color:o===4?"#ffffff":"#9a9aa2"}),0,.8,-.06+o*.02);a.userData.adorno=!0,r.add(a)}return r}function lc(n,e,t=0){n.haz&&(n.haz.rotation.y=e*.9+.5),n.agujas&&(n.agujas[0].rotation.z=-e*1.4,n.agujas[1].rotation.z=-e*.25-1,n.agujas[2].rotation.z=-Math.floor(e*4)*ht/15),n.dientes&&(n.dientes[0].rotation.z=e*.9,n.dientes[1].rotation.z=-e*1.18+.2),n.llama&&n.llama.scale.set(1+.12*Math.sin(e*41),1+.22*Math.sin(e*33),1),n.fuego?.forEach((i,s)=>{i.scale.y=.75+.4*Math.sin(e*9+s*2.1),i.position.y=.48*i.scale.y,i.rotation.z=.16*Math.sin(e*7+s)}),n.leds?.forEach((i,s)=>{i.visible=Math.sin(e*(5+s%7)+s*1.9)>-.3}),n.orb?.forEach((i,s)=>{i.rotation.z=e*(3+s*.6)+s}),n.ruedas?.forEach(i=>{i.rotation.x=t*2.9}),n.cola&&(n.cola.rotation.z=.5*Math.sin(e*9))}var _t=Math.PI,oe=(n,e,t,i,s=0)=>(n.position.set(e,t,i),n.rotation.y=s,n),Ai=(n,e,t="#ffffff",i=160,s={})=>{let r=Y(new Pt(i,i,s.seg??1,s.seg??1),U(t,{mapa:n&&It(n),rep:n&&[e,e],r:s.r??1,relieve:n&&1.5,m:s.m??0}));return r.rotation.x=-_t/2,r.castShadow=!1,r};function op(n,e,t,i=["#6cc23a","#55a831","#86d44a","#4a9630"]){let s=new Ht;s.setAttribute("position",new Ke([-.035,0,0,.035,0,0,-.022,.5,.02,.022,.5,.02,0,1,.09],3)),s.setIndex([0,1,2,1,3,2,2,3,4]),s.setAttribute("normal",new Ke(Array(5).fill([0,1,0]).flat(),3));let r=U("#ffffff",{r:1,dos:!0}),o={value:0};r.onBeforeCompile=c=>{c.uniforms.uT=o,c.vertexShader=`uniform float uT;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float fx=instanceMatrix[3].x,fz=instanceMatrix[3].z;transformed.x+=position.y*position.y*(.22*sin(uT*2.1+fx*.7+fz*.4)+.1*sin(uT*5.+fx*2.));`)};let a=[];for(let c=0;c<e;c++){let u=n()*2*_t,h=Math.sqrt(n())*t,d=Math.cos(u)*h,f=Math.sin(u)*h-2,p=(.16+n()*.26)*(Math.hypot(d,f)<1.6?.5:1);a.push({p:[d,0,f],r:[0,n()*6,0],s:[1,p,1],c:i[n()*i.length|0]})}let l=nn(s,r,a,!1);return l.userData.viento=o,l.userData.hierba=!0,l}function sv(n,e,t){let i=["#ff5d8f","#ffd23f","#ffffff","#b57bff","#ff8a45"],s=[],r=[];for(let a=0;a<e;a++){let l=n()*2*_t,c=1.8+n()*t,u=Math.cos(l)*c,h=Math.sin(l)*c-1;if(h>1&&Math.abs(u)<3.5)continue;let d=.28+n()*.2;s.push({p:[u,d/2,h],s:[1,d,1]}),r.push({p:[u,d,h],s:.07+n()*.04,c:i[n()*5|0]})}let o=new Z;return o.add(nn(new ze(.012,.012,1,5),U("#3f8a35"),s,!1),nn(new en(1,1),U("#ffffff",{r:.8}),r)),o}function ap(n,e,t=0){let i=new vn({color:n,roughness:.16,metalness:.05,clearcoat:.6,envMapIntensity:1.2}),s={value:0},r={value:new ve(e)};i.onBeforeCompile=a=>{a.uniforms.uT=s,a.uniforms.uK=r,a.vertexShader=`uniform float uT;varying float vH;float ola(vec2 p){return .16*sin(p.x*.55+uT*1.1)+.12*sin(p.y*.8-uT*1.5+p.x*.3)+.05*sin(p.x*2.1+p.y*1.7+uT*2.6)+.03*sin(p.y*4.3-uT*3.1);}
`+a.vertexShader.replace("#include <beginnormal_vertex>","float e=.12;float h0=ola(position.xy),hx=ola(position.xy+vec2(e,0.)),hy=ola(position.xy+vec2(0.,e));vec3 objectNormal=normalize(vec3(h0-hx,h0-hy,e));").replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,h0);vH=h0;"),a.fragmentShader=`uniform vec3 uK;varying float vH;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,uK,smoothstep(.1,.34,vH)*.6);`)};let o=Y(new Pt(150,150,220,220),i,0,t,-40);return o.rotation.x=-_t/2,o.castShadow=!1,o.userData.viento=s,o}var _s=(n,e,t)=>{let i=-(e+40);return .16*Math.sin(n*.55+t*1.1)+.12*Math.sin(i*.8-t*1.5+n*.3)+.05*Math.sin(n*2.1+i*1.7+t*2.6)};function lp(n,e,t=9,i=45,s=7){let r=new Z;for(let o=0;o<t;o++){let a=-_t*(.08+.84*o/(t-1)),l=11+n()*10,c=Y(new _e(1,28,16),U(e[o%e.length],{r:1}),Math.cos(a)*i,-1.5,Math.sin(a)*i);c.scale.set(l,s*(.6+n()*.7),l*.7),c.castShadow=!1,r.add(c)}return r}function rv(n,e,t,i=11,s=42,r=20){let o=new Z;for(let a=0;a<i;a++){let l=-_t*(.04+.92*a/(i-1)),c=r*(.55+n()*.7),u=new mt(c*.62,c,9,7),h=u.attributes.position,d=[],f=new ve(e),p=new ve(t);for(let m=0;m<h.count;m++){let _=h.getY(m)/c+.5,A=1+Math.sin(h.getX(m)*3.1+a)*Math.cos(h.getZ(m)*2.7)*.16;h.setX(m,h.getX(m)*A),h.setZ(m,h.getZ(m)*A);let b=f.clone().lerp(p,_>.52+.08*Math.sin(m*2.3)?1:0);d.push(b.r,b.g,b.b)}u.setAttribute("color",new Ke(d,3)),u.computeVertexNormals();let x=U("#ffffff",{r:1,plano:!0});x.vertexColors=!0;let g=Y(u,x,Math.cos(l)*s,c/2-1.5,Math.sin(l)*s-4);g.castShadow=!1,o.add(g)}return o}function Wo(n,e,t,i,s){let r=new Z,o=7.5,a=4.4,l=7,c=Y(new Pt(o,14),U("#ffffff",{mapa:It(n),rep:[3,5],r:.7,relieve:1}),0,0,2.2);c.rotation.x=-_t/2;let u=U(e,{r:.95}),h=U(t,{r:.8});return r.add(c,oe(W(o,a,.1,u,0),0,a/2,-3.2),oe(W(.1,a,12,u,0),-o/2,a/2,2.2),oe(W(.1,a,12,u,0),o/2,a/2,2.2),...[[o,.1,0,-3.2],[.1,12,-o/2,2.2],[.1,12,o/2,2.2]].map(([d,f,p,x])=>{let g=oe(W(d,5,f,u,0),p,a+2.5,x);return g.castShadow=!1,g}),oe(W(o,.16,.16,h,.02),0,.08,-3.1),oe(W(.16,.16,12,h,.02),-o/2+.06,.08,2.2),oe(W(.16,.16,12,h,.02),o/2-.06,.08,2.2)),r}function sh(n,e=1.9,t=1.7){let i=new Z,s=new OffscreenCanvas(256,256),r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,256),[a,l]={noche:["#0c1638","#27407a"],atardecer:["#4f5fa8","#ffb27a"],gris:["#8d99a8","#c4ccd5"]}[n.hora]??["#69b7f5","#d5efff"];o.addColorStop(0,a),o.addColorStop(1,l),r.fillStyle=o,r.fillRect(0,0,256,256);let c=on("vent");for(let f=0;f<9;f++){let p=f*30,x=50+c()*110;r.fillStyle=n.noche?"#101a38":"#6f8fb8",r.fillRect(p,256-x,28,x);for(let g=0;g<14;g++)c()<.5&&(r.fillStyle=n.noche?"#ffd27a":"#dcebf8",r.fillRect(p+4+g%3*8,262-x+(g/3|0)*16,5,8))}let u=new fn(s);u.colorSpace=Ut;let h=new $e(new Pt(e,t),new tn({map:u})),d=U("#f5f2ea");i.add(h);for(let[f,p,x,g]of[[0,t/2,e+.16,.1],[0,-t/2,e+.3,.12],[-e/2,0,.1,t],[e/2,0,.1,t],[0,0,.06,t],[0,.1,e,.06]])i.add(oe(W(x,g,.12,d,.01),f,p,.03));return i}var cp=n=>{let e=new Z,t=U("#ffffff",{mapa:It("madera")}),i=["#d9483b","#3b7dd9","#f0b429","#3aa568","#8a56d6","#f2efe6","#e8763a"];for(let s of[-.72,.72])e.add(oe(W(.08,2.5,.38,t,.01),s,1.25,0));e.add(oe(W(1.44,2.5,.04,U("#5b3b22"),0),0,1.25,-.17));for(let s=0;s<5;s++)if(e.add(oe(W(1.44,.06,.38,t,.01),0,.05+s*.6,0)),s<4){let r=-.62;for(;r<.55;){let o=.06+n()*.07,a=.3+n()*.17,l=W(o,a,.26,U(i[n()*7|0]),.01);l.position.set(r+o/2,.08+s*.6+a/2,.02),n()<.12&&(l.rotation.z=.22,r+=.06),e.add(l),r+=o+.008,n()<.1&&(r+=.16)}}return e},rh=n=>{let e=new Z;e.add(oe(Y(new ze(.012,.012,1.2),U("#222")),0,.75,0),Y(new ze(.12,.42,.32,32,1,!0),U("#e04f38",{dos:!0,r:.5})));let t=Y(new _e(.11),U("#fff1c9",{e:"#ffd98a",ei:3}),0,-.08,0);return t.castShadow=!1,e.add(t),e};var ov={pueblo(n,e){if(e.dibujo==="barrio")return Hd(n,e,Ho);let t=new Z,i=[],s=js(n);t.add(Ai("hierba",40));let r=Y(new Pt(7,90),U("#ffffff",{mapa:It("adoquin"),rep:[2,26],r:.85,relieve:3}),0,.012,-25);r.rotation.x=-_t/2,t.add(r,s);for(let u of[-1,1])for(let h=-5;h<8;h++)t.add(oe(nh(n),u*(5+n()*.4),0,1.5-h*3.6,-u*_t/2)),h%2&&(h>0&&i.push([u*3.1,3.1,-h*3.6+3]),t.add(oe(Ho(e.noche),u*3.1,0,-h*3.6+3)));for(let u=-3;u<4;u++)t.add(rp([-3.7,4.6,-1.5-u*5],[3.7,4.6,-3.5-u*5],n));let o=U("#ffffff",{mapa:It("ladrillo"),rep:[1,5],relieve:2}),a=new Z;a.add(oe(W(3,13,3,o,0),0,6.5,0),oe(W(3.4,.4,3.4,U("#d8cdb8"),0),0,10,0),oe(Y(new mt(2.5,4.4,4),U("#2f9c84",{r:.6})),0,15.2,0,_t/4));let l=Tt.reloj();l.scale.setScalar(1.15),l.position.set(0,10.4,1.55),a.add(l),a.position.set(0,0,-29),t.add(a);let c=new Z;for(let[u,h,d]of[[-2.5,-5.5,"#d9483b"],[2.5,-8.5,"#3a9c68"]]){let f=new Z;for(let p of[-.75,.75])f.add(oe(W(.08,2,.08,U("#6d4526"),0),p,1,.4));f.add(oe(W(1.7,.8,.8,U("#ffffff",{mapa:It("madera")}),.02),0,.4,0));for(let p=0;p<6;p++){let x=W(.3,.05,1.2,U(p%2?"#ffffff":d),0);x.position.set(-.75+p*.3,2.05,.1),x.rotation.x=.3,f.add(x)}for(let p=0;p<9;p++)f.add(oe(Y(new _e(.11,12,10),U(["#ff7a2f","#e0322b","#7ac23f"][p%3])),-.62+p%5*.31,.88,-.15+(p/5|0)*.3));c.add(oe(f,u,0,h,u<0?.7:-.7))}return t.add(c),{g:t,luces:i,nubes:s}},ciudad(n,e){let t=new Z,i=[],s=e.noche?null:js(n,7),r=U("#ffffff",{mapa:It("asfalto"),rep:[2,24],r:e.clima==="lluvia"?.25:.85}),o=Y(new Pt(9,120),r,0,0,-40);o.rotation.x=-_t/2,t.add(Ai("baldosa",60,"#b9bfc8"),oe(new Z,0,0,0)),o.position.y=.012,t.add(o);let a=[];for(let c=0;c<26;c++)for(let u of[-1.5,1.5])a.push({p:[u,.02,8-c*3.4]});t.add(nn(new Lt(.13,.01,1.4),U("#f4f1e2"),a,!1));for(let c of[-1,1]){t.add(oe(W(3,.16,120,U("#c3c8cf",{r:1}),0),c*6,.08,-40));for(let u=-5;u<12;u++)t.add(oe(Vo(n,7+n()*17,e.noche),c*(9.2+n()),0,3-u*5));t.add(oe(Vo(n,16,e.noche),c*2.6,0,34));for(let u=-3;u<6;u++)t.add(oe(Ho(e.noche),c*4.9,.1,1-u*7)),u>=0&&i.push([c*4.9,3.2,1-u*7]),(!e.noche||u%2)&&t.add(oe(ko(n),c*6.3,.1,-2.5-u*7))}for(let c=0;c<9;c++)t.add(oe(Vo(n,18+n()*24,e.noche),(c-4)*5.5,0,-62-n()*9));let l=[];for(let c=0;c<6;c++){let u=Tt.coche({color:["#e0452f","#f0b429","#3b7dd9","#f4f6fa","#2d3340","#37a868"][c]},n),h=c%2?1:-1;u.rotation.y=h>0?_t:0,u.userData.va={x:h*3,z0:-c*11,v:-h*(5+n()*3)},t.add(u),l.push(u)}return s&&t.add(s),{g:t,luces:i,coches:l,nubes:s}},campo(n,e){let t=new Z,i=js(n);t.add(Ai("hierba",44),op(n,14e3,17),sv(n,150,13),lp(n,["#6fae45","#5b9c3f","#83bd52"]),i);for(let r=0;r<16;r++){let o=-_t*n(),a=9+n()*22;t.add(oe(ko(n),Math.cos(o)*a,0,Math.sin(o)*a-3))}let s=U("#ffffff",{mapa:It("madera")});for(let r=0;r<12;r++)if(t.add(oe(W(.13,1,.13,s,.02),-11+r*2,.5,-6)),r<11)for(let o of[.45,.8])t.add(oe(W(2,.11,.06,s,.01),-10+r*2,o,-6));return{g:t,nubes:i,pajaros:9}},bosque(n,e){let t=new Z;t.add(Ai("hierba",44,"#9fbf8a"),op(n,9e3,14,["#4b8f35","#3c7a30","#62a340"]));for(let i=0;i<90;i++){let s=n()*2*_t,r=4.4+n()*24,o=Math.cos(s)*r,a=Math.sin(s)*r-3;if(a>-1.2&&Math.abs(o)<6)continue;let l=n()<.72?th(n):ko(n);l.scale.setScalar(1.3+n()*1.4),t.add(oe(l,o,0,a,n()*6))}for(let i=0;i<14;i++){let s=new Z;s.add(oe(Y(new ze(.05,.07,.22,10),U("#f3ead8")),0,.11,0),oe(Y(new _e(.16,18,10,0,2*_t,0,_t/2),U("#e0322b",{r:.5})),0,.19,0)),t.add(oe(s,(n()-.5)*8,0,-1-n()*6))}for(let i=0;i<9;i++)t.add(oe(Tt.roca({},n),(n()-.5)*14,-.15,-3-n()*9,n()*6));return{g:t,niebla:1.3,pajaros:4,motas:"#fff3b0"}},playa(n){let e=new Z,t=js(n,7),i=ap("#1fa3c9","#d9fbff",-.12);i.position.z=-80,e.add(Ai("arena",26),i,t),e.children[0].position.z=70;let s=Y(new Pt(150,2.2),U("#ffffff",{r:1}),0,.03,-5.6);s.rotation.x=-_t/2,s.material.transparent=!0,s.material.opacity=.75,s.userData.espuma=!0,e.add(s);for(let[o,a,l]of[[-3.4,-2.5,1],[3.9,-3.6,1.2],[-6,-4,1.4],[6.8,-1,1]]){let c=new Z,u=U("#a87a4a",{r:1}),h=0;for(let d=0;d<9;d++)h+=.05*d*.5,c.add(oe(Y(new ze(.13,.17,.52,10),u),h,.25+d*.47,0));for(let d=0;d<9;d++){let f=Y(new _e(1,14,6),U("#3f9c42",{dos:!0,r:.8}));f.scale.set(1.15,.06,.24);let p=new Z;f.position.x=1,p.add(f),p.position.set(h,4.4,0),p.rotation.set(0,d*2*_t/9,-.42),p.userData.ond=d,c.add(p)}c.scale.setScalar(l),e.add(oe(c,o,0,a,n()*6))}let r=new Z;r.add(oe(Y(new ze(.04,.04,2.6),U("#ffffff")),0,1.3,0));for(let o=0;o<8;o++)r.add(oe(Y(new mt(1.4,.6,5,1,!0,o*_t/4,_t/4),U(o%2?"#ffffff":"#ff5a4f",{dos:!0})),0,2.55,0));return e.add(oe(r,2.5,0,-2.2)),{g:e,nubes:t,pajaros:6}},mar(n,e){let t=new Z,i=ap("#0f63a8","#bfe9ff"),s=js(n,9),r=new Z;i.position.z+=22,t.add(i,s);for(let o=0;o<7;o++)r.add(oe(W(.42,.16,3,U("#ffffff",{mapa:It("madera")}),.04),-1.32+o*.44,0,0));return r.add(oe(W(3.2,.12,.2,U("#6d4526"),.02),0,.12,-1.1),oe(W(3.2,.12,.2,U("#6d4526"),.02),0,.12,1.1)),t.add(r),{g:t,nubes:s,balsa:r,pajaros:5}},submarino(n){let e=new Z;e.add(Ai("arena",26,"#7fb7c4"));for(let i=0;i<26;i++){let s=Tt.roca({color:["#53707e","#6a5a7e","#4d6672"][i%3]},n);s.scale.setScalar(.6+n()*2.2);let r=-_t*n(),o=4+n()*20;e.add(oe(s,Math.cos(r)*o,-.2,Math.sin(r)*o-1,n()*6))}for(let i=0;i<60;i++){let s=new Z,r=1+n()*3,o=U(["#2f9c6a","#3fb87a","#c2477f","#e8763a"][n()*4|0],{dos:!0}),a=Y(new _e(1,10,10),o,0,r/2,0);a.scale.set(.12,r/2,.05),s.add(a),s.userData.ond=n()*6;let l=n()*2*_t,c=2.2+n()*14;Math.sin(l)*c>2&&Math.abs(Math.cos(l)*c)<3||e.add(oe(s,Math.cos(l)*c,0,Math.sin(l)*c-2,n()*6))}let t=[];for(let i=0;i<16;i++){let s=Tt.pez({color:["#ff8a2b","#ffd23f","#4fc3ff","#ff5d8f"][i%4]});s.scale.setScalar(.35+n()*.5),s.userData.nada={r:2.5+n()*7,y:.6+n()*4,v:.25+n()*.3,f:n()*6},t.push(s),e.add(s)}return{g:e,peces:t,cielo:["#0a4f7a","#1f9fc0"],niebla:3.2,burbujas:!0,luz:"#9fe8ff"}},montana(n){let e=new Z,t=js(n,8);e.add(Ai(null,1,"#eef4fb",160),rv(n,"#6f7888","#ffffff"),t);for(let i=0;i<40;i++){let s=-_t*n(),r=6+n()*24,o=th(n);o.scale.setScalar(1+n()),o.children.forEach((a,l)=>{if(l){let c=a.clone();c.material=U("#f4f9ff"),c.scale.set(.82,.5,.82),c.position.y+=.24,o.add(c)}}),e.add(oe(o,Math.cos(s)*r,0,Math.sin(s)*r-3))}for(let i=0;i<9;i++)e.add(oe(Tt.roca({},n),(n()-.5)*15,-.1,-2-n()*9,n()*6));return{g:e,nubes:t,clima:"nieve"}},desierto(n){let e=new Z;e.add(Ai("arena",30,"#ffdfae"),lp(n,["#e8b873","#dba75f","#f0c585"],9,38,5));for(let[t,i,s,r]of[[-14,-34,5,8],[-8.5,-38,2.6,11],[11,-40,7,7],[17,-44,3.4,12],[1,-54,9,5]]){let o=new Z,a=0;for(let l=0;l<5;l++){let c=r*(.12+n()*.16),u=s*(1-l*.07)*(.92+n()*.16);o.add(oe(Y(new ze(u*.96,u,c,11),U(["#c9743f","#dd9055","#b8632f","#e6a468","#cf7d48"][l],{r:1,plano:!0})),0,a+c/2,0)),a+=c}e.add(oe(o,t,0,i,n()*6))}for(let t=0;t<12;t++){let i=new Z,s=U("#4d8f4a",{r:.9});i.add(oe(Y(new Qt(.2,1.5,6,14),s),0,.9,0));for(let r of[-1,1])i.add(oe(Y(new Qt(.12,.4,6,12),s),r*.42,1.25+n()*.3,0));e.add(oe(i,(n()<.5?-1:1)*(2.8+n()*11),0,-1-n()*15,n()*6))}return{g:e,luz:"#ffe2b0",motas:"#f0cf95"}},habitacion(n,e){let t=Wo("madera","#8fb7c9","#f5f2ea",n,e),i=U("#ffffff",{mapa:It("madera")}),s=rh(e);t.add(oe(sh(e),-1.3,2.3,-3.12),oe(cp(n),2.6,0,-2.85),oe(s,0,3.35,-1.2));let r=new Z;r.add(oe(W(1.5,.35,2.3,i,.03),0,.25,0),oe(W(1.4,.25,2.2,U("#f4f1ea"),.1),0,.52,0),oe(W(1.46,.16,1.5,U("#d9534a"),.07),0,.63,.35),oe(W(1,.2,.5,U("#ffffff"),.09),0,.72,-.8),oe(W(1.5,1.1,.1,i,.03),0,.55,-1.15)),t.add(oe(r,-2.75,0,-1.5),oe(Tt.maceta({},n),1.4,0,-2.6));let o=Y(new ze(1.3,1.3,.03,48),U("#f0b45a",{r:1}),0,.02,-.2);t.add(o);for(let[a,l,c]of[[.5,2.7,"#ff8a45"],[1.1,2.2,"#3f6fd9"]])t.add(oe(W(.5,.62,.04,U(c),.01),a,l,-3.12));return{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:s}},oficina(n,e){let t=Wo("baldosa","#5b4a9e","#3f3278",n,e),i=rh(e),s=new Z;t.add(oe(sh(e,2.3,1.8),-1.2,2.4,-3.12),oe(cp(n),2.7,0,-2.85),oe(i,0,3.35,-1.2));let r=Tt.mesa({});r.scale.x=1.15;let o=Tt.ordenador({texto:e.pantalla});o.scale.setScalar(.72),s.add(r,oe(o,.1,.83,-.15),oe(W(.7,.03,.22,U("#e9ecf1"),.01),0,.85,.25));let a=Tt.taza({color:"#ff7a45"},n);a.scale.setScalar(.22),s.add(oe(a,.85,.83,.15)),t.add(oe(s,.3,0,-2.1),oe(Tt.maceta({},n),-3.1,0,-2.5),oe(Tt.silla({}),-1.3,0,-1.7,.6));let l=Tt.reloj();return l.scale.setScalar(.36),t.add(oe(l,1.1,2.75,-3.1)),{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:i}},aula(n,e){let t=Wo("madera","#f0e2c2","#8a5f38",n,e),i=new Z;i.add(W(4,1.9,.08,U("#8a5f38"),.02),oe(W(3.8,1.7,.1,U("#22543d",{r:1}),.01),0,0,.01),oe(Y(new Pt(3.6,1.6),U("#ffffff",{r:1,mapa:ji(e.pantalla??"E = mc\xB2",{fondo:"#22543d",letra:"#f2f5ee",w:720,fuente:"Caveat"})})),0,0,.07)),t.add(oe(i,0,2.3,-3.1));for(let[r,o]of[[-2.4,1],[2.4,1],[-2.4,-.9],[2.4,-.9]]){let a=Tt.mesa({});a.scale.set(.6,.9,.7),t.add(oe(a,r,0,o),oe(Tt.silla({color:"#3f6fd9"}),r,0,o+.75,_t));let l=Tt.libros({},n);l.scale.setScalar(.3),t.add(oe(l,r+.2,.75,o))}let s=Tt.planeta({});return s.scale.setScalar(.32),t.add(oe(s,1.9,.85,-2.5),oe(Tt.mesa({}),2,0,-2.6)),{g:t,dentro:!0,luces:[[0,3.6,0]]}},laboratorio(n,e){let t=Wo("baldosa","#dfe9f0","#7fa3b8",n,e),i=U("#f7fafc",{r:.35});for(let[r,o,a]of[[0,-2.6,0],[-3.1,-.4,_t/2],[3.1,-.4,-_t/2]]){let l=new Z;l.add(oe(W(3.2,.1,.8,i,.02),0,.95,0),oe(W(3.1,.9,.7,U("#a8c3d2"),.02),0,.45,0));for(let c=0;c<6;c++){let u=["#ff4d6d","#3fd98a","#4fa8ff","#ffc53d","#b06bff","#2fe0d0"][c],h=c%2?[[0,0],[.17,0],[.17,.06],[.05,.32],[.05,.46]]:[[0,0],[.09,0],[.09,.5]],d=new Z;d.add(Y(new kt(h.map(f=>new se(...f)),24),We("cristal","#e8f6ff")),oe(Y(new ze(c%2?.1:.08,c%2?.155:.08,.16,20),U(u,{e:u,ei:.8})),0,.09,0)),l.add(oe(d,-1.3+c*.5,1,0))}t.add(oe(l,r,0,o,a))}let s=Tt.pantalla({texto:e.pantalla??"H\u2082O",color:"#0f3d4f"});return s.scale.setScalar(.8),t.add(oe(s,0,1.1,-3)),{g:t,dentro:!0,luces:[[0,3.7,0]]}},nubes(n,e){let t=new Z,i=[],s=new ve;for(let o=0;o<5200;o++){let a=n()*7,l=34*n()**.62,c=(o%5?.16+n()*.3:.5+n()*.7)+l*.03,u=Math.cos(a)*l,h=Math.sin(a)*l-6,d=l<3?0:Math.max(0,Math.sin(u*.5+1)*Math.cos(h*.42))*Math.min(2.2,l*.09);i.push({p:[u,d-c*(o%5?.45:.72),h],s:[c*1.25,c*.8,c],c:s.setScalar(.86+n()*.14).clone()})}let r=nn(new en(1,3),U("#ffffff",{r:1}),i);return r.userData.adorno=!0,t.add(r),{g:t,pajaros:5}},castillo(n,e){let t=new Z,i=U("#6d7470",{r:.95}),s=U("#4a504e",{r:.95}),r=U("#ffffff",{mapa:It("adoquin"),rep:[4,7],r:.55,relieve:2}),o=Y(new Pt(14,26),r,0,0,1),a=Y(new Pt(2.6,20),U("#2e6b45",{r:1}),0,.012,1.5);o.rotation.x=a.rotation.x=-_t/2,t.add(o,a,oe(W(14,11,.3,s,0),0,5.5,-8.2));for(let p of[-1,1]){t.add(oe(W(.3,11,26,s,0),p*7,5.5,1));for(let x=0;x<5;x++){let g=-6.4+x*3.4;t.add(oe(Y(new ze(.42,.48,9,20),i),p*4.3,4.5,g),oe(W(1.3,.5,1.3,i,.04),p*4.3,.25,g),oe(W(1.2,.4,1.2,i,.04),p*4.3,7.6,g))}}let l=new OffscreenCanvas(384,768),c=l.getContext("2d"),u=["#1f8a4c","#2fbf6b","#0f5e38","#8fe3a4","#d8c65a","#176b52"];c.fillStyle="#0b1410",c.fillRect(0,0,384,768),c.beginPath(),c.moveTo(12,768),c.lineTo(12,230),c.quadraticCurveTo(30,70,192,10),c.quadraticCurveTo(354,70,372,230),c.lineTo(372,768),c.closePath(),c.clip();for(let p=0;p<14;p++)for(let x=0;x<7;x++){let g=x*56+p%2*28-28,m=p*56;c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(g+28,m),c.lineTo(g+56,m+28),c.lineTo(g+28,m+56),c.lineTo(g,m+28),c.closePath(),c.fill(),c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(g+56,m+28),c.lineTo(g+84,m+56),c.lineTo(g+56,m+84),c.lineTo(g+28,m+56),c.closePath(),c.fill()}c.strokeStyle="#0b1410",c.lineWidth=5;for(let p=-14;p<21;p++)c.beginPath(),c.moveTo(p*56,0),c.lineTo(p*56+768,768),c.moveTo(p*56+768,0),c.lineTo(p*56,768),c.stroke();c.lineWidth=14,c.beginPath(),c.moveTo(192,0),c.lineTo(192,768),c.moveTo(0,300),c.lineTo(384,300),c.stroke();let h=new fn(l);h.colorSpace=Ut;let d=new tn({map:h,transparent:!0});for(let[p,x,g]of[[0,3.4,6.8],[-3.1,1.7,5],[3.1,1.7,5]])t.add(oe(new $e(new Pt(x,g),d),p,1.7+g/2,-8.02));for(let p=0;p<3;p++)t.add(oe(W(5.4-p*.8,.2,3-p*.5,i,.02),0,.1+p*.2,-6));t.add(oe(Tt.trono({}),0,.6,-6.1));let f=[];for(let[p,x]of[[-2.7,-4.3],[2.7,-4.3],[-3.3,.4],[3.3,.4]]){let g=Y(new mt(.13,.42,12),U("#ffb347",{e:"#ff8a2b",ei:3}),p,1.95,x);g.castShadow=!1,t.add(g,oe(Y(new ze(.26,.1,.22,16),We("metal","#3a3d40")),p,1.68,x),oe(Y(new ze(.04,.06,1.6,10),We("metal","#3a3d40")),p,.8,x)),f.push([p,2.1,x])}return{g:t,dentro:!0,luces:[[0,4.6,1.5],...f.slice(0,2)],motas:"#d9f5de"}},cocina(n,e){let t=Wo("baldosa","#f7dfb8","#d98a4a",n,e),i=U("#3f8f86",{r:.6}),s=U("#f5efe4",{r:.4});for(let a=0;a<6;a++)t.add(oe(W(1.16,.9,.8,i,.02),-3+a*1.2,.45,-2.7),oe(W(.4,.04,.05,We("metal"),.01),-3+a*1.2,.72,-2.28)),(a<2||a>3)&&t.add(oe(W(1.16,1,.5,i,.02),-3+a*1.2,2.9,-2.9));t.add(oe(W(7.3,.1,.9,s,.02),0,.95,-2.68),oe(sh(e,1.9,1.4),0,2.6,-3.12));let r=Tt.mesa({});t.add(oe(r,2.3,0,-.9));for(let a=0;a<6;a++)t.add(oe(Y(new _e(.12,16,12),U(["#ff7a2f","#e0322b","#7ac23f"][a%3])),1.9+a%3*.24,.95,-1+(a/3|0)*.24));for(let[a,l]of[[-1.7,"#d9483b"],[-1,"#3f3f48"]])t.add(oe(Y(new ze(.24,.22,.28,28),U(l,{m:.5,r:.35})),a,1.14,-2.6));let o=rh(e);return t.add(oe(o,0,3.35,-.9)),{g:t,dentro:!0,luces:[[0,3.1,-.9]],cuelga:o,vapor:[-1.35,1.3,-2.6]}},luna(n){let e=new Z,t=Y(new Pt(160,160,120,120),U("#c3c5ca",{mapa:It("crateres"),rep:[9,9],r:1,relieve:5})),i=t.geometry.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=Math.hypot(o,a);i.setZ(r,l<5?0:(Math.sin(o*.22)*Math.cos(a*.19)*1.5+Math.sin(o*.6+a*.4)*.3)*Math.min(1,(l-5)/14))}t.geometry.computeVertexNormals(),t.rotation.x=-_t/2;let s=Tt.planeta({});s.scale.setScalar(5.5),e.add(t,oe(s,9,11,-46));for(let r=0;r<16;r++){let o=Tt.roca({color:"#a3a5aa"},n);o.scale.setScalar(.3+n()*1.1),e.add(oe(o,(n()-.5)*24,-.1,-2-n()*18,n()*6))}return{g:e,cielo:["#000004","#05070f"],estrellas:!0,dura:!0,gira:s}},espacio(n){let e=new Z,t=Tt.planeta({});t.scale.setScalar(9),e.add(oe(t,-7,-9,-30));let i=Tt.luna({});i.scale.setScalar(1.6),e.add(oe(i,9,8,-34));for(let s=0;s<26;s++){let r=Tt.roca({color:"#8a7f78"},n);r.scale.setScalar(.15+n()*.6),r.userData.rueda=.2+n(),e.add(oe(r,(n()-.5)*26,(n()-.3)*12,-5-n()*22))}return{g:e,cielo:["#02030b","#0a0f2c"],estrellas:!0,aire:!0,gira:t,dura:!0}},datos(n){let e=new Z;e.add(Ai(null,1,"#0a1022",160,{r:.3,m:.4}));let t=new wo(120,80,"#2fd6ff","#164a86");t.position.y=.01,t.material.transparent=!0,t.material.opacity=.7,e.add(t);let i=[],s=[];for(let r=0;r<170;r++){let o=n()*2*_t,a=5+n()*26,l=Math.cos(o)*a,c=Math.sin(o)*a-5;if(c>-1&&Math.abs(l)<5)continue;let u=.6+n()*n()*7;i.push({p:[l,u/2,c],s:[.9+n(),u,.9+n()]}),s.push({p:[l,u+.03,c],s:[.8,.05,.8],c:["#28e0ff","#7a5cff","#ff4fb0"][n()*3|0]})}return e.add(nn(new Lt(1,1,1),U("#152244",{r:.35,m:.5}),i),nn(new Lt(1,1,1),new tn({color:"#ffffff",toneMapped:!1}),s,!1)),{g:e,cielo:["#050716","#1b1550"],niebla:1.4,motas:"#5fe6ff",paquetes:26,luces:[[-3,3,-2],[3,3,-4]],colorLuz:["#28e0ff","#ff4fb0"]}},estadio(n,e){let t=new Z,i=[],s=U("#f4f7f2",{r:1}),r=(f,p,x,g)=>{let m=W(f,.012,p,s,0);m.castShadow=!1,t.add(oe(m,x,.012,g))};t.add(Ai("hierba",40,"#cfe8c4"));for(let f=0;f<16;f+=2){let p=Y(new Pt(36,3.4),U("#8fd05f",{mapa:It("hierba"),rep:[9,1],r:1}),0,.006,12-f*3.4);p.rotation.x=-_t/2,p.castShadow=!1,t.add(p)}r(.12,46,-17,-15),r(.12,46,17,-15),r(34,.12,0,-37),r(34,.12,0,-12),r(.12,8,-8,-33),r(.12,8,8,-33),r(16,.12,0,-29);let o=Y(new Us(4.4,4.52,64),s,0,.014,-12);o.rotation.x=-_t/2,o.castShadow=!1,t.add(o);let a=Tt.porteria({});a.scale.setScalar(1.5),t.add(oe(a,0,0,-37));let l=U("#5d6678",{r:1}),c=[],u=["#e0452f","#f0b429","#f4f6fa","#3b7dd9","#e8e2d2","#c23b5a","#2d3340"],h=(f,p,x,g)=>{let m=new Z;for(let b=0;b<9;b++)m.add(oe(W(g,.8,1.3,l,0),0,1.3+b*.8,-b*1.3));t.add(oe(m,f,0,p,x));let _=Math.cos(x),A=Math.sin(x);for(let b=0;b<9;b++)for(let T=-g/2+.4;T<g/2;T+=.75){if(n()<.1)continue;let y=-b*1.3+.1,v=T+n()*.2;c.push({p:[f+v*_+y*A,2.05+b*.8+n()*.12,p-v*A+y*_],r:[0,x,0],c:u[n()*u.length|0]})}};h(0,-42,0,46),h(-22,-15,_t/2,48),h(22,-15,-_t/2,48),t.add(nn(new Qt(.24,.42,3,8),U("#ffffff",{r:1}),c,!1),nn(new _e(.17,8,6),U("#ffffff",{r:1}),c.map(f=>({...f,p:[f.p[0],f.p[1]+.55,f.p[2]],c:["#f2c9a0","#a86b43","#7a4a2c","#ffd9b8"][n()*4|0]})),!1));let d=["#2f6fd0","#e8663d","#22a06b","#f0b429"];for(let f=0;f<12;f++)t.add(oe(W(3.6,.8,.12,U(d[f%4],{r:.5}),.02),-20.5+f*3.7,.42,-39.6));for(let[f,p]of[[-27,-46],[27,-46],[-29,2],[29,2]]){let x=new Z;x.add(oe(W(.5,16,.5,U("#aab2bf",{m:.5,r:.4}),.02),0,8,0),oe(W(4.6,2.4,.4,U("#39404d"),.03),0,16.6,0));for(let g=0;g<8;g++)x.add(oe(W(.8,.8,.1,U("#ffffff",{e:"#fff6dc",ei:e.noche?4:1.2}),.02),-1.65+g%4*1.1,16.1+(g>>2),.26));x.rotation.y=Math.atan2(-f,-12-p),x.position.set(f,0,p),t.add(x)}return i.push([-5,6,3],[5,6,3],[0,7,-9]),{g:t,luces:i,nubes:null}},ring(n,e){let t=new Z,i=4.3,s=U("#dfe6ee",{r:.95}),r=U("#1c3f94",{r:.7}),o=U("#c9252c",{r:.7}),a=U("#f3f5f8",{r:.6}),l=U("#10131d",{r:1});t.add(oe(W(i*2+.5,.1,i*2+.5,s,.02),0,-.05,0),oe(W(i*2+.5,1.1,i*2+.5,r,.02),0,-.66,0));let c=Ai(null,1,"#1a1f30");c.position.y=-1.2,t.add(c);let u=(x,g,m)=>{let _=Y(x,U(g,{r:1}),0,m,0);_.rotation.x=-_t/2,_.castShadow=!1,t.add(_)};u(new Mi(1.95,64),"#c9d6ea",.004),u(new Us(1.95,2.07,64),"#c9252c",.006),u(new Us(2.2,2.26,64),"#1c3f94",.006);for(let[x,g,m]of[[-i,-i,o],[i,-i,r],[-i,i,a],[i,i,a]])t.add(oe(Y(new ze(.07,.07,1.75,16),U("#3a4150",{m:.6,r:.35})),x,.85,g),oe(W(.24,1.15,.24,m,.06),x*.975,.82,g*.975));for(let[x,g]of[.45,.8,1.15,1.5].entries())for(let[m,_,A]of[[0,-i,0],[-i,0,_t/2],[i,0,_t/2]]){let b=Y(new ze(.028,.028,i*2,10),[o,a,r,a][x]);b.rotation.set(0,A,_t/2,"YXZ"),b.position.set(m,g,_),t.add(b)}let h=[],d=["#8a3a35","#b98a35","#aab0c0","#3b5d99","#8f8674","#7c3550","#262b3a"],f=(x,g,m,_)=>{let A=Math.cos(m),b=Math.sin(m),T=new Z;for(let y=0;y<11;y++)T.add(oe(W(_,.75,1.1,l,0),0,-1+y*.62,-y*1.05));t.add(oe(T,x,0,g,m));for(let y=0;y<11;y++)for(let v=-_/2;v<_/2;v+=.62){if(n()<.06)continue;let S=-y*1.05,C=v+n()*.2;h.push({p:[x+C*A+S*b,-.28+y*.62+n()*.12,g-C*b+S*A],r:[0,m,0],c:d[n()*d.length|0]})}};f(0,-7.6,0,30),f(-8.4,0,_t/2,26),f(8.4,0,-_t/2,26),t.add(nn(new Qt(.22,.4,3,8),U("#ffffff",{r:1}),h,!1),nn(new _e(.155,8,6),U("#ffffff",{r:1}),h.map(x=>({...x,p:[x.p[0],x.p[1]+.5,x.p[2]],c:["#c79a74","#8a5736","#5f3a22","#d6b08e"][n()*4|0]})),!1));let p=Y(new Pt(14,1),U("#ffffff",{r:.8,mapa:ji(e.pantalla??"\u2605  BOX  \u2605  BOX  \u2605",{fondo:"#141d3d",letra:"#ffd34d",w:1400})}),0,4.1,-11.6);p.castShadow=!1,t.add(p);for(let x=0;x<6;x++){let g=new Z;g.add(W(.9,.5,.3,l,.04),oe(W(.75,.36,.06,U("#ffffff",{e:"#fff1cf",ei:4}),.02),0,0,.17)),g.rotation.x=.6,g.position.set(-6.2+x*2.5,7.4,-7.5),t.add(g)}return{g:t,cielo:["#04050c","#10142a"],luces:[[-2.6,4.6,3.2],[2.8,4.8,2.6],[0,5.2,-3]],colorLuz:["#ffe2b0","#fff0d8","#9fc0ff"],nubes:null}},estudio(n,e){let t=new Z,i=new ve(e.color??["#2b3a67","#5b2a6e","#0f5a5a","#8a3b2a"][e.semilla%4]),s=[];for(let h=0;h<=20;h++){let d=h/20*_t/2;s.push([Math.sin(d)*5,5-Math.cos(d)*5])}new Wt().moveTo(14,0);let o=new Ht,a=[],l=[],c=[[22,0],[0,0],...s.map(([h,d])=>[-h-3,d]),[-8,30]];c.forEach(([h,d])=>a.push(-40,d,h,40,d,h));for(let h=0;h<c.length-1;h++)l.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);o.setAttribute("position",new Ke(a,3)),o.setIndex(l),o.computeVertexNormals();let u=Y(o,U(i,{r:1,dos:!0}));return u.castShadow=!1,t.add(u),{g:t,cielo:["#"+i.clone().multiplyScalar(.5).getHexString(),"#"+i.getHexString()],estudio:!0}}},up=(n,e,t)=>ov[n](e,t);var Ks=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Gr="Montserrat, sans-serif",kr="#ffd23f",oh=(n,e)=>{let[t,i]=n.toFixed(e).split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,".")+(i?","+i:"")};function hp(n,e,t,i,s,r,o,a){let l=Math.min(e,t)/1080,c=f=>{let p=f.clone().project(a);return p.z<1&&Math.abs(p.x)<1.15&&Math.abs(p.y)<1.15?[(p.x*.5+.5)*e,(.5-p.y*.5)*t]:null},u=[];n.save(),n.textBaseline="middle",n.lineJoin="round";for(let f of o.cosas){for(let p of f.g.marcas??[])u.push({...p,de:p.de(s),hasta:p.hasta?.(s)??s+1,radio:p.foco&&p.foco*f.o.tam});f.o.etiqueta&&u.push({texto:f.o.etiqueta,de:(f.o.cuando??.08+f.i*.16)+.25,hasta:s+1,encima:1,en:()=>f.w.position.clone().add(new O(0,f.alto*1.04,0))})}for(let f of u){if(!f.radio||i<f.de||i>f.de+f.dura)continue;let p=f.en(),x=c(p);if(!x)continue;let g=new O().setFromMatrixColumn(a.matrixWorld,0),m=c(p.clone().addScaledVector(g,f.radio))??x,_=Math.max(30*l,Math.abs(m[0]-x[0])),A=(i-f.de)/f.dura;n.globalAlpha=Ks((1-A)*2),n.strokeStyle=kr,n.lineWidth=6*l,n.beginPath(),n.arc(...x,_*(1.7-.7*(1-(1-A)**4)),0,7),n.stroke()}let h=[],d=(e<t?40:34)*l;for(let f of u){if(!f.texto||i<f.de||i>f.hasta)continue;let p=f.en(),x=c(p);if(!x)continue;let g=Ks((i-f.de)/.22),m=1-(1-g)**3;n.font=`800 ${d}px ${Gr}`;let _=n.measureText(f.texto).width+d*1.1,A=d*1.6,b=x[0],T=x[1]-(f.encima?d*1.6:0);if(f.lado){let y=new O().setFromMatrixColumn(a.matrixWorld,0);b=(c(p.clone().addScaledVector(y,f.lado*f.aparte))??x)[0]+f.lado*(_/2+34*l)}b=Ks(b,_/2+26*l,e-_/2-26*l);for(let y=0;y<6;y++){let v=h.find(S=>Math.abs(S[0]-b)<(S[2]+_)/2+8*l&&Math.abs(S[1]-T)<A+6*l);if(!v)break;T=v[1]-A-10*l}h.push([b,T,_]),n.globalAlpha=Ks(g*1.6),(f.lado||f.encima)&&(n.strokeStyle="#fff",n.lineWidth=4*l,n.beginPath(),n.moveTo(...x),n.lineTo(x[0]+(b-x[0])*m,x[1]+(T-x[1])*m),n.stroke(),n.fillStyle=kr,n.beginPath(),n.arc(...x,8*l,0,7),n.fill()),n.save(),n.translate(b,e<t&&T>t*.67&&T<t*.79?t*.8:T),n.scale(.7+.3*m,.7+.3*m),n.fillStyle="rgba(13,16,28,.9)",n.beginPath(),n.roundRect(-_/2,-A/2,_,A,A*.28),n.fill(),n.strokeStyle=kr,n.lineWidth=3*l,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.fillText(f.texto,0,d*.06),n.restore()}if(n.globalAlpha=1,r.progreso){let[f,p]=r.progreso,x=e*.08,g=e*.84,m=t*(e<t?.052:.035),_=10*l;n.fillStyle="rgba(255,255,255,.3)",n.beginPath(),n.roundRect(x,m,g,_,_/2),n.fill(),n.fillStyle=kr,n.beginPath(),n.roundRect(x,m,Math.max(_,g*(f+(p-f)*Ks(i/s))),_,_/2),n.fill()}if(r.contador?.suya){let{de:f,a:p,unidad:x}=r.contador,g=Ks(i/s/.8),m=f+(p-f)*(1-(1-g)**2),_=(e<t?120:92)*l,A=t*(e<t?.098:.09),b=oh(m,r.contador.dec??0),T=oh(p,r.contador.dec??0);n.textAlign="left",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=20*l,n.font=`800 ${_}px ${Gr}`;let y=n.measureText(T).width,v=x?16*l:0;n.font=`800 ${_*.5}px ${Gr}`;let S=e/2-(y+v+(x?n.measureText(x).width:0))/2;x&&(n.fillStyle=kr,n.fillText(x,S+y+v,A+_*.14)),n.textAlign="right",n.font=`800 ${_}px ${Gr}`,n.fillStyle="#fff",n.fillText(b,S+y,A)}else if(r.contador){let{de:f,a:p,unidad:x}=r.contador,g=f+(p-f)*Ks(i/s),m=(e<t?78:64)*l,_=t*(e<t?.092:.085);n.textAlign="right",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=18*l;let A=e*.92;x&&(n.font=`800 ${m*.5}px ${Gr}`,n.fillStyle=kr,n.fillText(x,A,_+m*.14),A-=n.measureText(x).width+10*l),n.font=`800 ${m}px ${Gr}`,n.fillStyle="#fff",n.fillText(oh(g,r.contador.dec??0),A,_)}n.restore()}var fp=Math.PI,dp={campo:"#3f8f35",bosque:"#2c6b3a",pueblo:"#4a8f3c",playa:"#3a9a58",ciudad:"#3c7d45",habitacion:"#3f8a4c",oficina:"#3f8a4c",submarino:"#1f8f72"},pp={desierto:"#b9793f",luna:"#8d9097",montana:"#7f8ea3"},av=(n,e)=>{let t=new Wt;t.moveTo(0,0),t.quadraticCurveTo(e,n*.45,0,n),t.quadraticCurveTo(-e,n*.45,0,0);let i=new li(t,10),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setZ(r,.35*s.getY(r)**2/n-Math.abs(s.getX(r))*.4);return i.computeVertexNormals(),i};function mp(n){if(n.encima||n.gris||n.dibujo==="barrio"&&!["campo","bosque"].includes(n.lugar)||n.semilla%3===2)return null;let e=on("cerca"+n.lugar+n.semilla),t=new Z,i=[],s=n.semilla%2?1:-1,r=(a,l,c=1)=>{let u=new Z;return u.userData.en=[a,l,c],t.add(u),i.push(u),u};if(dp[n.lugar])for(let a of[s,-s]){let l=r(a*1.02,-1.06,a===s?1:.7),c=7;for(let u=0;u<c;u++){let h=new ve(dp[n.lugar]).multiplyScalar(.6+.5*e()),d=Y(av(.5+.35*e(),.1+.05*e()),U(h,{dos:!0,r:.7}));d.rotation.set(-.2+.5*e(),.6*(e()-.5),(u/(c-1)-.5)*2.1+a*.25),l.add(d)}}else if(pp[n.lugar])for(let a of[s,-s]){let l=r(a*1.05,-1.1,a===s?1:.6);for(let c=0;c<3;c++){let u=Y(new Ls(.2+.13*e(),0),U(new ve(pp[n.lugar]).multiplyScalar(.6+.3*e()),{r:1,plano:!0}),(c-1)*.22,.04*c,-.1*c);u.rotation.set(e()*3,e()*3,e()*3),l.add(u)}}else if(n.lugar==="estadio")for(let a of[-1,1]){let l=r(a*.82,-1.12),c=U(["#7a1f2b","#1f3a7a"][a>0?1:0]),u=U(["#8a5a3c","#d9a077"][a>0?1:0]),h=Y(new Qt(.2,.2,6,16),c,0,-.1,0);h.scale.set(1.25,1,.8),l.add(h,Y(new _e(.13,20,16),u,0,.24,0),Y(new _e(.137,20,16,0,7,0,1.7),U("#2a1c16"),0,.255,.005))}else if(n.lugar==="ring"){let a=r(0,-.9),l=Y(new ze(.045,.045,6,16),U("#c5252f",{r:.5}));l.rotation.z=fp/2+s*.035,a.add(l)}else return null;t.traverse(a=>{a.castShadow=a.receiveShadow=!1,a.frustumCulled=!1,a.userData.hecho=!0});let o=new O;return{g:t,pon(a,l){let u=Math.tan(a.fov*fp/360)*.8,h=u*a.aspect;a.updateMatrixWorld(),t.position.copy(a.position),t.quaternion.copy(a.quaternion),i.forEach((d,f)=>{let[p,x,g]=d.userData.en;o.set(p*h,x*u,-.8),d.position.copy(o),d.scale.setScalar(g*u*.95),d.rotation.z=.035*Math.sin(l*1.1+f*2)})}}}var ni=Math.sin,Vr=Math.cos,ts=Math.PI,vp=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ei=n=>1-(1-vp(n))**3,ti=n=>{let e=ni(n*127.1)*43758.5453;return e-Math.floor(e)},gp={golpe:[.06,.4,.34],radiografia:[.1,1.2,.1],ko:[.1,.85,.38],cristal:[.05,.25,.4]},xp={golpe:.2,radiografia:.34,ko:.1,cristal:0};function _p(n){let e=n.pasa.filter(r=>gp[r.que]).sort((r,o)=>r.cuando-o.cuando).map(r=>({...r})),t=n.quien,i=t.map((r,o)=>o).filter(r=>t[r].hace==="boxea");e.forEach((r,o)=>{let a=r.a?t.findIndex(f=>f.nombre===r.a):-1;r.v=r.que==="cristal"?-1:a>=0?a:i.length?i.at(-1):t.length-1,r.de=r.que==="cristal"?i[0]??(t.length?0:-1):i.find(f=>f!==r.v)??-1;let l=(e[o+1]?.cuando??1e9)-r.cuando,c=r.cuando-(e[o-1]?.cuando??-1e9),[u,h,d]=gp[r.que];r.h=Math.min(u,l*.15),r.l=l<.7?0:Math.min(h,l-.3),r.k=d,r.fuerte=c>.4});let s=r=>e.reduce((o,a)=>{let l=r-a.cuando;return l<=0?o:o-Math.min(l,a.h)-(1-a.k)*vp(l-a.h,0,a.l)},r);for(let r of e)r.c=s(r.cuando);return{L:e,tm:s}}function yp(n,e,{p:t,a:i},s,r,o){for(let a of n.L){let l=e-a.cuando,c=s(a);if(a.que==="cristal"){let u=r(a),h=Ei((l+.3)/.3)*(1-Ei((l-1)/.3));if(u&&h>0&&(t.lerp(u,h),i.lerp(c,h)),l>0){let d=.3*Math.exp(-l*5);i.y+=d*1.6,t.z+=d*.4}}else{let u=a.que==="radiografia"?xp.radiografia*Ei((l+.16)/.16)*(1-Ei((l-a.h-a.l)/.35)):l>0?xp[a.que]*(a.fuerte?1:.5)*Math.exp(-l*2.4):-.05*Ei((l+.2)/.2);u&&(t.lerp(c,u),i.lerp(c,Math.max(0,u)*1.1))}if(a.que==="ko"&&l>.35){let u=o(a).sub(i).multiplyScalar(.6*Ei((l-.35)/1.1));i.add(u),t.add(u.setY(u.y*.3))}if(l>0&&l<.7){let u=(a.fuerte?.13:.07)*Math.exp(-l*8);t.x+=u*ni(l*97),t.y+=u*ni(l*121+1),i.x+=u*.8*ni(l*88+2),i.y+=u*.8*ni(l*109)}}}function bp(n,e){let t=0,i=0;for(let s of n.L){let r=e-s.cuando;s.fuerte&&r>=0&&r<.085&&(t=r<.04?2:1),s.que==="radiografia"&&(i=Math.max(i,Ei((r+.05)/.05)*(1-Ei((r-s.h-s.l)/.15))))}return{impacto:t,rayos:i}}function Mp(n,e){let t=v=>{let S=new tn({color:v,depthWrite:!1,transparent:!0,toneMapped:!1});return S.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 ce=vec4(mvPosition.xyz*(1.-.24/length(mvPosition.xyz)),1.);ce=projectionMatrix*ce;gl_Position.z=ce.z/ce.w*gl_Position.w;`)},S.customProgramCacheKey=()=>"hueso",S},i=t("#f3fbff"),s=t("#0d3f9e"),r=[],o=(v,S,C,M,w,R,E=i,D=6)=>{let L=new $e(S,E);return L.position.set(C,M,w),R&&L.scale.set(...R),L.renderOrder=D,L.visible=!1,L.userData.hecho=L.userData.adorno=L.userData.hueso=!0,v.add(L),r.push(L),L},[a,l,c]=e?.cab??[.27,.27,.25],u=e?l*.96:.28,h=e?.hy??.6,d=e?.sb??.44,f=e?.sp??.17,p=e?.brazo??[.33,.31,.1,.1],x=e?.pierna??[.37,.32,.12,.12],g=new _e(1,20,14),m=Math.min(.034,p[3]*.75);o(n.cab,g,0,u+l*.14,-c*.08,[a*.84,l*.78,c*.86]),o(n.cab,new Lt(1,1,1),0,u-l*.58,c*.22,[a*.92,l*.42,c*.8]);for(let v of[-1,1])o(n.cab,g,v*a*.36,u+l*.06,c*.62,[a*.23,l*.19,c*.2],s,7);o(n.cab,g,0,u-l*.2,c*.72,[a*.1,l*.13,c*.1],s,7);for(let v=-2;v<=2;v++)o(n.cab,new Lt(1,1,1),v*a*.16,u-l*.52,c*.64,[a*.03,l*.22,c*.06],s,7);let _=8;for(let v=0;v<_;v++)o(n.tr,new ze(.03,.034,h/_*.72,10),0,h*(v+.5)/_,-.03);let A=[];for(let v=0;v<6;v++){let S=d*(.5+.22*ni((v+1)/6*ts)),C=o(n.tr,new it(S,.0125,6,26,ts*1.82),0,h*(.42+v*.085),.005,[1,.62,1]);C.rotation.set(ts/2+.18,0,ts*.59),A.push(C)}let b=(v,S,C,M=0,w=m)=>{o(v,new Qt(w*.62,S*.78,4,10),M,C-S/2,0);for(let R of[0,-S])o(v,g,M,C+R*.92-S*.04,0,[w*1.05,w*.95,w*1.05])};for(let v of[-1,1]){let S=o(n.tr,new Qt(.016,d*.8,4,8),v*d*.5,h+.01,.04);S.rotation.z=ts/2+v*.12;let C=o(n.cad,new it(f*.62,.026,8,20),v*f*.62,.02,0,[1,.85,1]);C.rotation.y=v*.5}n.bra.forEach(v=>{b(v,p[0],0,0,m*1.1),b(v.b,p[1],0,-m*.5,m*.72),b(v.b,p[1],0,m*.6,m*.72),o(v.b,g,0,-p[1]-.05,0,[m*1.7,m*2.1,m*1.3])}),n.pie.forEach(v=>{b(v,x[0],0,0,m*1.45),b(v.b,x[1],0,-m*.3,m*1.15),o(v.b,g,0,-x[1]-.03,.06,[m*1.4,m,m*3.2])});let T=t("#ff3a2f"),y={cabeza:r.slice(0,2),cuerpo:A.slice(0,4)};return(v,S,C)=>{for(let M of r)M.visible=v;for(let[M,w]of Object.entries(y))for(let R of w)R.material=v&&M===S?T:i;T.color.set("#ff3a2f").lerp(new ve("#ffffff"),.35+.35*ni(C*16))}}function Sp(n,e,t,i,s,r,o){let a=Math.min(e,t*.7);for(let l of s.L){let c=i-l.cuando;if(c<0||c>1.6)continue;let u=r(l);if(!u)continue;let h=u[0]*e,d=u[1]*t,f=Math.round(l.cuando*100)+3,p=l.fuerte?1:.6;if(n.save(),n.lineJoin=n.lineCap="round",c<.24){let x=1-c/.24;n.fillStyle=`rgba(255,255,255,${.5*x*p})`,n.beginPath();let g=34,m=Math.floor(i*24);for(let _=0;_<g;_++){let A=_/g*2*ts+ti(f+_+m)*.16,b=.008+.03*ti(_*3+m),T=a*(.3+.3*ti(_*7+m));n.moveTo(h+Vr(A)*T,d+ni(A)*T),n.lineTo(h+Vr(A-b)*(e+t),d+ni(A-b)*(e+t)),n.lineTo(h+Vr(A+b)*(e+t),d+ni(A+b)*(e+t))}n.fill()}if(l.fuerte&&c>.08&&c<.2&&(n.fillStyle=`rgba(255,250,238,${.5*(1-(c-.08)/.12)})`,n.fillRect(0,0,e,t)),c<.42){let x=a*(.05+.3*Ei(c/.42)),g=1-c/.42;n.strokeStyle=`rgba(255,255,255,${g})`,n.lineWidth=a*.014*g+1,n.beginPath(),n.arc(h,d,x,0,7),n.stroke()}if(c<.62)for(let x=0;x<13;x++){let g=-ts*ti(f+x*5)*1.1+.15,m=a*(.35+.75*ti(f+x*9)),_=h+Vr(g)*m*c,A=d+ni(g)*m*c+a*1.3*c*c,b=a*(.004+.009*ti(x+f))*(1-c/.62);n.fillStyle=o?"#fff":"#d9f1ff",n.beginPath(),n.arc(_,A,Math.max(.1,b),0,7),n.fill()}if(c<.3&&l.que!=="cristal"){let x=a*(l.fuerte?.15:.1)*(c<.05?.6+8*c:1-.7*Ei((c-.05)/.25)),g=(m,_=11)=>{n.beginPath();for(let A=0;A<_*2;A++){let b=A/_*ts+f+c*2,T=x*m*(A%2?.42:.8+.35*ti(f+A));n[A?"lineTo":"moveTo"](h+Vr(b)*T,d+ni(b)*T)}n.closePath()};g(1),n.lineWidth=a*.012,n.strokeStyle="#1c0f08",n.stroke(),n.fillStyle=o?"#fff":"#ffb800",n.fill(),g(.72),n.fillStyle=o?"#fff":"#fff27a",n.fill(),g(.4),n.fillStyle="#fff",n.fill()}if(l.que==="cristal"&&c<1.25){let x=c<1?1:1-(c-1)/.25,g=[];for(let m=0;m<15;m++){let _=m/15*2*ts+ti(f+m)*.3,A=a*.02,b=[[h,d]],T=(e+t)*(.22+.5*ti(f+m*4));for(;A<T*Ei((c+.03)/.07);)A+=a*(.05+.09*ti(f+A+m)),_+=(ti(f+A*3+m)-.5)*.2,b.push([h+Vr(_)*A,d+ni(_)*A]);g.push(b)}for(let[m,_]of[[`rgba(10,14,24,${.55*x})`,5],[`rgba(255,255,255,${.95*x})`,2]]){n.strokeStyle=m,n.lineWidth=Math.max(1,a/1080*_*1.6),n.beginPath();for(let A of g)A.forEach((b,T)=>n[T?"lineTo":"moveTo"](...b));for(let A=1;A<5;A++)g.forEach((b,T)=>{let y=b[A],v=g[(T+1)%g.length][A];y&&v&&ti(f+T*3+A)>.28&&(n.moveTo(...y),n.lineTo(...v))});n.stroke()}n.fillStyle=`rgba(255,255,255,${.35*x})`;for(let m=0;m<9;m++){let _=g[m][1+m%3],A=g[(m+1)%15][1+m%3];_&&A&&(n.beginPath(),n.moveTo(h,d),n.lineTo(..._),n.lineTo(...A),ti(m+f)>.6&&n.fill())}}n.restore()}}var ns=Math.PI,st=Math.sin,Wn=Math.cos,Gi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Xo=n=>(n=Gi(n),n*n*(3-2*n)),Hr=n=>1-(1-Gi(n))**3,lv=n=>(n=Gi(n),n===0?0:n===1?1:2**(-9*n)*st((n*9-.75)*2*ns/3)+1),cc=(n,e,t)=>n+(e-n)*t,cv={dia:["#2f8fe6","#c9ecff"],atardecer:["#4a5fae","#ffc08a"],noche:["#050a24","#1d2f66"],gris:["#8494a6","#cbd3db"]},Tp={dia:["#fff4dc",3.1,[6,11,7]],atardecer:["#ffb070",3,[-9,5,6]],noche:["#8fb0ff",1.05,[-5,10,5]],gris:["#e6edf5",1.5,[4,12,5]]},uv={dia:1.05,atardecer:.85,noche:.55,gris:1.15},hv={general:1.9,medio:1.28,"primer-plano":.74,bajo:.95,orbita:1.15,dron:2.6,cenital:2.1,espalda:1.3,seguir:1.15,zambullida:1.1,revelar:1.9,lateral:1.2,detalle:.5},ah={"primer-plano":1,detalle:1,medio:.5,bajo:.45,espalda:.5,seguir:.35,orbita:.4,lateral:.3},fv="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",dv="precision highp float;varying vec2 v;uniform sampler2D a;uniform vec2 d;uniform float corte;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/18.);vec3 c=texture2D(a,v+d*float(i)).rgb;if(corte>0.)c=max(vec3(0.),min(c,vec3(8.))-corte);s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}",pv="precision highp float;varying vec2 v;uniform sampler2D a,z;uniform mat4 inv,antes;void main(){vec4 w=inv*vec4(v*2.-1.,texture2D(z,v).x*2.-1.,1.);vec4 q=antes*vec4(w.xyz/w.w,1.);vec2 d=q.w>0.?v-(q.xy/q.w*.5+.5):vec2(0.);float l=length(d);if(l>.2)d*=.2/l;float r=fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453)-.5;vec3 s=vec3(0.);for(int i=0;i<16;i++)s+=min(texture2D(a,clamp(v+d*((float(i)+.5+r)/16.-.5),0.,1.)).rgb,vec3(12.));gl_FragColor=vec4(s/16.,1.);}",wp=new O(0,1,0),mv=`precision highp float;varying vec2 v;uniform sampler2D a,b,g,n,z;uniform vec2 px;uniform int modo;uniform float quieto,foco,nitido,cerca,lejos,exp_,t,destello,bloom,impacto,rayos,gris;uniform vec3 luzc;
float dist(vec2 p){float d=texture2D(z,p).x*2.-1.;return 2.*cerca*lejos/(lejos+cerca-d*(lejos-cerca));}
float az(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 tono(vec3 c){c*=exp_;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24;float q=1.-d*d/(p+d-.76);c*=q/p;float k=1.-1./(.15*(p-q)+1.);return mix(c,vec3(q),k);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));}
float borde(vec2 p,float w){vec2 e=px*w;float d=dist(p);float s=0.;vec3 n0=texture2D(n,p).rgb;for(int i=0;i<4;i++){vec2 o=i==0?vec2(e.x,0.):i==1?vec2(0.,e.y):i==2?vec2(-e.x,0.):vec2(0.,-e.y);s=max(s,smoothstep(.35,.7,distance(n0,texture2D(n,p+o).rgb)));float q=dist(p+o);s=max(s,smoothstep(.05,.13,(q-d)/d));}return s*smoothstep(60.,24.,d)*quieto;}
vec3 color(vec2 p){vec3 c=texture2D(a,p).rgb;float d=dist(p);float k=cl_(d);return c;}
float lum(vec2 p){return dot(srgb(tono(texture2D(a,p).rgb)),vec3(.299,.587,.114));}
float rasgo(vec2 p){vec2 e=px*1.2;float x=lum(p+vec2(e.x,0.))-lum(p-vec2(e.x,0.)),y=lum(p+vec2(0.,e.y))-lum(p-vec2(0.,e.y));return smoothstep(.12,.34,length(vec2(x,y)))*smoothstep(14.,7.,dist(p))*quieto;}
float ao(vec2 p,float d){float s=0.;float R=clamp(.34/d,.004,.12);float g=az(p*vec2(731.,417.))*6.28;for(int i=0;i<8;i++){float a=g+float(i)*2.4;float q=(float(i)+.7)/8.;vec2 o=vec2(cos(a),sin(a)*px.y/px.x)*R*q;float k=d-.5*(dist(p+o)+dist(p-o));s+=smoothstep(.006,.09,k)*smoothstep(.75,.2,k);}return 1.-.62*s/8.*smoothstep(40.,18.,d);}
vec3 kuw(vec2 p,float w){vec3 mejor=vec3(0.);float mn=1e9;for(int q=0;q<4;q++){vec2 g=vec2(q==0||q==2?-1.:1.,q<2?-1.:1.);vec3 m=vec3(0.),m2=vec3(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 c=srgb(tono(texture2D(a,p+g*vec2(float(i),float(j))*px*w).rgb));m+=c;m2+=c*c;}m/=16.;vec3 u=abs(m2/16.-m*m);float e=u.r+u.g+u.b;if(e<mn){mn=e;mejor=m;}}return mejor;}
float ruido(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(az(i),az(i+vec2(1.,0.)),f.x),mix(az(i+vec2(0.,1.)),az(i+1.),f.x),f.y);}
float papelon(vec2 q){return ruido(q*.5)*.5+ruido(q*.17)*.3+ruido(q*1.3)*.2;}
vec3 satura(vec3 c,float k){float l=dot(c,vec3(.299,.587,.114));return clamp(mix(vec3(l),c,k),0.,1.);}
vec3 escalon(vec3 c,float n,float k){float l=dot(c,vec3(.299,.587,.114)),q=floor(l*n+.5)/n;return c*mix(1.,clamp((q+.03)/(l+.03),.5,1.7),k);}
void main(){vec2 p=v;float W=1./px.x,esc=W<1./px.y?W/1080.:1./px.y/1080.;vec2 pix=v/px/esc;if(modo==12){vec2 q=vec2(W/(17.*esc),1./px.y/(17.*esc));p=(floor(v*q)+.5)/q;}if(modo==18)p+=vec2(sin(floor(t*18.)*7.3),cos(floor(t*18.)*5.1))*px*2.5*esc;if(modo==19)p.x+=(ruido(vec2(v.y*40.,floor(t*24.)))-.5)*.004+(smoothstep(.02,0.,abs(v.y-fract(t*.21)))*.03);if(modo==22)p.x+=step(.985,az(vec2(floor(v.y*50.),floor(t*9.))))*.02;if(modo==6){vec2 q=vec2(px.y/px.x>1.?150.:80.,0.);q.y=floor(q.x*px.x/px.y);p=(floor(v*q)+.5)/q;}if(modo==7){vec2 q=vec2(px.y/px.x>1.?300.:160.,0.);q.y=floor(q.x*px.x/px.y);p=(floor(v*q)+.5)/q;}if(modo==31){vec2 q=vec2(px.y/px.x>1.?270.:180.,0.);q.y=floor(q.x*px.x/px.y);p=(floor(v*q)+.5)/q;}
float d=dist(p);vec3 c=texture2D(a,p).rgb;if(modo<2||modo==2||modo==39||(modo>7&&modo<17))c*=mix(1.,ao(p,d),(modo==39?1.35:modo==9?1.2:.9)*quieto);float f=clamp(abs(d-foco)/max(foco,.6)-.12,0.,1.)*nitido;if(modo==8)f=max(f,smoothstep(.2,.55,abs(v.y-.5))*.8);if(modo<2||modo==39||(modo>7&&modo<13))c=mix(c,texture2D(g,p).rgb,clamp(f*1.5,0.,1.));
c+=texture2D(b,p).rgb*bloom;c=srgb(tono(c));float l=dot(c,vec3(.299,.587,.114));vec3 r=c;
if(modo==1){r=mix(vec3(l),c,1.06);r=mix(r,r*r*(3.-2.*r),.55);r+=mix(vec3(-.03,.01,.06),vec3(.08,.02,-.05),l);r+=(az(v*vec2(913.,517.)+fract(t))-.5)*.045;}
else if(modo==2){r=mix(vec3(l),c,1.35);{float k=floor(l*6.+.6)/6.;r*=mix(1.,clamp((k+.04)/(l+.04),.6,1.5),.8);}vec2 h=v/px/6.;h=mat2(.8,-.6,.6,.8)*h;float pt=length(fract(h)-.5);r*=l<.5&&l>.1?mix(.86,1.,smoothstep(.26,.32,pt)):1.;r=mix(r,vec3(.05,.04,.08),borde(v,2.2));}
else if(modo==3){vec2 u=v+vec2(sin(v.y*90.),cos(v.x*80.))*px*.8;float e=max(borde(u,3.4*max(esc,.5)),rasgo(u)*.9);float m=az(floor(v/px/1.7));vec3 pi=vec3(.13,.27,.2)*(.88+.16*az(floor(v/px/5.))+.1*sin(v.x*7.+v.y*4.));vec3 ti=mix(vec3(.94,.96,.9),clamp(c*1.5+.25,0.,1.),.55);float ce=smoothstep(foco*2.4,foco*1.2,d),sa=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));r=mix(pi+c*.14,ti,smoothstep(.12,.3,sa)*ce*(.42+.35*m*step(.3,ruido(v/px/2.6/max(esc,.5)))));r=mix(r,ti*1.08,e*(.62+.4*ce)*(.78+.3*m));}
else if(modo==4){float w=max(esc,.5),e=max(borde(v,2.8*w),rasgo(v)*.7),h=0.;for(int i=1;i<5;i++)h+=borde(v,(3.+float(i*i)*2.2)*w)/float(i+1);vec3 ne=c+.05;ne/=max(ne.r,max(ne.g,ne.b));ne=satura(ne,2.4);ne=mix(ne,mix(vec3(1.,.15,.75),vec3(.1,.85,1.),v.y),smoothstep(.35,.0,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)))*.85);float fo=smoothstep(foco*3.5,foco*1.2,d);r=mix(vec3(.10,.02,.16),vec3(.015,.03,.10),v.y)+c*.17+ne*h*(.2+.25*fo)+mix(ne,vec3(1.),.45)*e*(.55+.75*fo);}
else if(modo==5){float w=max(esc,.5),ce=smoothstep(foco*2.6,foco*1.35,d),e=max(borde(v,mix(1.6,3.2,ce)*w),rasgo(v)*.8);float sa=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));vec3 q=mix(vec3(.985,.98,.965),satura(escalon(c,3.,.9),1.25)*1.06,smoothstep(.16,.3,sa)*ce*step(.02,quieto+1.));q*=1.-.1*(1.-ce)*step(d,200.);r=mix(q,vec3(.08,.08,.12),e*mix(.45,1.,ce));}
else if(modo==6){r=mix(vec3(l),c,1.28);vec2 q=floor(p*(px.y/px.x>1.?150.:80.)*vec2(1.,px.x/px.y));float m=mod(q.x+q.y,2.)*.02-.01;r=floor((r+m)*14.+.5)/14.;}
else if(modo==7){vec2 q=floor(p*(px.y/px.x>1.?300.:160.)*vec2(1.,px.x/px.y));r=floor((c*vec3(.98,.95,.86)+(mod(q.x+q.y,2.)-.5)*.07)*11.+.5)/11.;r=mix(r,vec3(.45,.47,.42),smoothstep(8.,34.,d)*.5);r*=.93+.07*sin(pix.y*1.57);}
else if(modo==8){r=mix(vec3(l),c,1.3);r=r*1.04;}
else if(modo==9){c=pow(c,vec3(.8));vec3 x=c*c*(3.-2.*c);r=mix(c,x,.55);r=satura(r,.9);r+=mix(vec3(-.02,.0,.02),vec3(.03,.012,-.015),l);r+=(az(v*vec2(913.,517.)+fract(t))-.5)*.035;}
else if(modo==10){r=satura(c,1.28)*vec3(1.05,1.,.93);r=mix(r,vec3(1.,.93,.84),.09);}
else if(modo==11){r=satura(c,1.4);r=mix(r,r*vec3(1.07,.98,1.05),.6)*1.06;}
else if(modo==12){vec2 q=fract(pix/17.)-.5;r=satura(escalon(c,9.,.9),1.3);float e=max(abs(q.x),abs(q.y));float s=length(q-vec2(0.,0.)),som=length(q-vec2(.05,-.07));r*=mix(1.,.72,smoothstep(.44,.5,e));r*=mix(.8,1.,smoothstep(.27,.36,som));if(s<.29)r=satura(escalon(c,9.,.9),1.3)*(1.06+.16*dot(normalize(q+1e-4),vec2(-.6,.8))*smoothstep(.2,.29,s));}
else if(modo==13){r=satura(escalon(c,4.,.85),1.42)*1.05;r=mix(r,vec3(.09,.05,.12),max(borde(v,2.6*max(esc,.5)),rasgo(v)*.35));}
else if(modo==14){r=satura(escalon(pow(c,vec3(.84)),3.,.8),1.4);r=mix(r,vec3(1.,.95,.97),.05+.2*smoothstep(.55,1.,l));r+=vec3(.16,.1,.02)*smoothstep(.75,.0,distance(v,vec2(.85,1.)));r+=texture2D(b,p).rgb*.12;r=mix(r,vec3(.2,.12,.28),borde(v,1.3*max(esc,.5))*.85);r=mix(r,r*vec3(.86,.9,1.12),smoothstep(.45,.1,l)*.6);}
else if(modo==15){vec2 o=(vec2(ruido(pix*.02),ruido(pix*.02+9.))-.5)*px*22.*esc;r=kuw(p+o,3.4*esc+.6);r=satura(r,1.2);r=mix(r,c*.8,rasgo(v)*.8);float n=papelon(pix*.6);r=mix(r,vec3(1.),.2+.12*n);r*=1.-.3*borde(v+o*.5,3.*max(esc,.5));r*=.9+.16*ruido(pix*.011);float ma=smoothstep(.0,.13,min(min(v.x,1.-v.x)*px.y/px.x,min(v.y,1.-v.y)*1.)+ (ruido(pix*.018)-.5)*.08);r=mix(vec3(.985,.97,.94),r,ma);r*=.94+.08*n;}
else if(modo==16){r=kuw(p,4.2*esc+.8);vec2 g=vec2(dot(kuw(p+px*3.,4.*esc+.8)-r,vec3(1.)),dot(kuw(p-vec2(px.x,-px.y)*3.,4.*esc+.8)-r,vec3(1.)));r=mix(satura(r,1.32),c*.85,rasgo(v)*.7);r+=clamp(g.x+g.y,-.3,.3)*.35;float an=ruido(vec2(pix.x*.05+pix.y*.02,pix.y*.35))-.5;r+=an*.07;r*=.96+.06*step(.5,fract(pix.x*.16))*step(.5,fract(pix.y*.16));}
else if(modo==17){r=satura(escalon(c,5.,.95),1.18);float n=papelon(pix);r*=.9+.16*n;float e=borde(v+px*vec2(-5.,6.)*esc,3.*max(esc,.5));r*=1.-.34*e;r=mix(r,vec3(.98,.96,.92),borde(v,1.5*max(esc,.5))*.75);}
else if(modo==18){float g=pow(l,.92);g=smoothstep(.03,.93,g);float fl=.93+.1*az(vec2(floor(t*18.),3.));g=g*fl+(az(v*vec2(771.,413.)+floor(t*18.)*.37)-.5)*.17;float ra=az(vec2(floor(v.x*W*.25),floor(t*9.)));g+=step(.9985,ra)*.35;g-=step(.9975,az(floor(pix/7.)+floor(t*18.)))*.4*step(.6,ruido(pix*.2));r=vec3(g)*vec3(1.02,1.,.93);r*=1.-1.1*dot(v-.5,v-.5);}
else if(modo==19){float o=.007;vec3 x=vec3(srgb(tono(texture2D(a,p+vec2(o,0.)).rgb)).r,c.g,srgb(tono(texture2D(a,p-vec2(o,0.)).rgb)).b);r=satura(x,1.28);r=mix(r,vec3(.09,.05,.14),.1);r*=.9+.12*sin(pix.y*1.57);r+=(az(v*vec2(311.,917.)+fract(t*1.3))-.5)*.1;r+=smoothstep(.03,0.,abs(v.y-fract(t*.21)))*.12*az(vec2(floor(pix.x*.2),t));}
else if(modo==20){float an=pix.y+pix.x*.16;vec3 kc=kuw(p,1.5*esc+.6);float g=pow(dot(kc,vec3(.3,.59,.11)),.85)*1.02+.05;float h=abs(fract(an/10.)-.5)*2.;float tr=smoothstep(g-.16,g+.16,h*1.02);float an2=pix.x*.8+pix.y*.8;float h2=abs(fract(an2/10.)-.5)*2.;tr=max(tr,smoothstep(g*2.+.1,g*2.+.36,h2));vec3 pa=vec3(.955,.925,.85)*(.96+.06*papelon(pix*.5));r=mix(pa,vec3(.11,.09,.1),clamp(max(tr*.92,max(rasgo(v)*.9,borde(v,1.6*max(esc,.5)))),0.,1.));}
else if(modo==21){float ce=smoothstep(foco*2.4,foco*1.2,d),e=max(borde(v,mix(1.5,3.2,ce)*max(esc,.55)),rasgo(v)*.7)*mix(.6,1.,ce);vec2 q=fract(pix/54.);float g=max(step(.965,q.x),step(.965,q.y))*.13;vec2 q2=fract(pix/270.);g+=max(step(.992,q2.x),step(.992,q2.y))*.16;r=vec3(.055,.2,.46)*(.9+.14*papelon(pix*.4))+c*vec3(.05,.08,.12)+ce*l*vec3(.18,.26,.3);r+=vec3(.6,.8,1.)*g;r=mix(r,vec3(.93,.97,1.),e*.95);}
else if(modo==22){float w=max(esc,.55),ce=smoothstep(foco*2.8,foco*1.2,d),e=max(borde(v,2.4*w),rasgo(v)*.7);vec3 h=mix(vec3(.12,.55,1.),vec3(.35,1.,.95),ce);r=vec3(.0,.03,.075)+h*(.07+l*.62)*(.35+.65*ce)*(.7+.3*sin(pix.y*.9-t*9.));r+=h*e*(.45+.75*ce)+h*(borde(v,6.*w)+borde(v,12.*w)*.6)*(.12+.2*ce);r+=vec3(1.)*e*ce*.3;r*=.92+.1*sin(t*31.)*step(.7,az(vec2(floor(t*7.),1.)));r+=vec3(.5,.1,.6)*pow(l,3.)*.25;}
else if(modo==23){float g=clamp(l*1.05+(c.r-c.b)*.35,0.,1.);r=g<.25?mix(vec3(.02,.0,.13),vec3(.33,.0,.55),g*4.):g<.5?mix(vec3(.33,.0,.55),vec3(.9,.16,.28),g*4.-1.):g<.75?mix(vec3(.9,.16,.28),vec3(1.,.66,.06),g*4.-2.):mix(vec3(1.,.66,.06),vec3(1.,1.,.86),g*4.-3.);r+=(az(v*vec2(391.,617.)+fract(t))-.5)*.05;}
else if(modo==24){vec2 h=mat2(.966,-.259,.259,.966)*pix/8.,k=mat2(.707,-.707,.707,.707)*(pix+vec2(3.,2.))/8.;float ro=clamp(1.-(c.g*.75+c.b*.25),0.,1.),az_=clamp(1.-(c.r*.9+.1*c.g),0.,1.);float x=length(fract(h)-.5),y=length(fract(k)-.5);float A_=smoothstep(.06,-.06,x-sqrt(ro)*.68),B_=smoothstep(.06,-.06,y-sqrt(az_)*.68);vec3 pa=vec3(.965,.945,.9);r=pa*mix(vec3(1.),vec3(1.,.36,.42),A_*.95)*mix(vec3(1.),vec3(.12,.36,.72),B_*.92);r*=.95+.08*papelon(pix*.8);}
else if(modo==25){float le=smoothstep(foco*1.3,foco*2.4,d);vec3 k=kuw(p,3.2*esc+.6);float g=mix(l,dot(k,vec3(.299,.587,.114))*.55+.36,le);g=mix(g,floor(g*5.+.5)/5.,.55);g=smoothstep(.02,.92,g);g=mix(g,.04,borde(v,3.4*max(esc,.5))*(1.-.65*le));g*=.95+.07*az(vec2(floor(t*12.),3.));g+=(az(v*vec2(771.,413.)+floor(t*24.)*.37)-.5)*.1;g-=step(.9985,az(vec2(floor(v.x*W*.3),floor(t*8.))))*.25;r=vec3(g)*vec3(1.05,1.,.89)+vec3(.02,.012,0.);float R=length((v-.5)*vec2(1.,px.x/px.y)/max(1.,px.x/px.y));r*=smoothstep(.74,.5,R)*.9+.1;}
else if(modo==26){float q=clamp((d-foco*.8)/(foco*2.6),0.,1.),k=mix(floor(q*4.+.2)/4.,q,.25);float R=length((v-vec2(.5,.52))*vec2(1.,px.x/px.y)/max(1.,px.x/px.y));vec3 lu=mix(vec3(1.,.86,.5),vec3(.86,.3,.07),smoothstep(.0,.62,R));lu*=.93+.09*papelon(pix*.7)+.02*sin(t*9.);r=mix(vec3(.05,.018,.03),lu,pow(k,.72));float bo=borde(v,1.8*max(esc,.5))*(1.-k);r=mix(r,lu*.8,bo*.6);r=mix(r,lu,smoothstep(.72,.9,l)*(1.-k)*smoothstep(foco*1.35,foco*1.1,d));}
else if(modo==27){float ce=smoothstep(foco*1.7,foco*1.35,d);vec2 u=pix/62.,n0=floor(u),m1=vec2(0.);float a1=9.,a2=9.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 g=n0+vec2(float(i),float(j)),o=g+.5+.42*(vec2(az(g),az(g+7.3))*2.-1.);float x=distance(u,o);if(x<a1){a2=a1;a1=x;m1=o;}else if(x<a2)a2=x;}vec3 ce_=srgb(tono(texture2D(a,clamp(m1*62.*esc*px,.002,.998)).rgb));ce_*=.82+.4*az(m1*3.1);vec3 k=mix(ce_,escalon(c,4.,.8),ce);k=satura(k,1.75);k=pow(k,vec3(.86))*1.12;k*=.86+.24*ruido(pix*.035)+.1*ruido(pix*.2);float pl=max(smoothstep(.13,.07,a2-a1)*(1.-ce),borde(v,3.6*max(esc,.5)));r=mix(k,vec3(.045,.04,.055),pl);r+=k*k*.18*(1.-pl)*smoothstep(.8,.1,distance(v,vec2(.5,.72)));}
else if(modo==28){vec3 k=satura(escalon(pow(kuw(p,2.*esc+.5),vec3(.8)),4.,.95),.95);vec3 pa=vec3(.95,.89,.75);k=mix(k,k*pa,.75)+vec3(.05,.035,.0);k=mix(k,mix(k,vec3(.13,.27,.43),.5),smoothstep(.45,.12,l));if(d>200.){k=mix(vec3(.94,.66,.5),pa,smoothstep(.35,.62,v.y));k=mix(k,vec3(.12,.27,.45),smoothstep(.68,1.02,v.y));}else k=mix(k,pa*vec3(.92,.95,.93),smoothstep(foco*2.,foco*7.,d)*.55);float an=ruido(vec2(pix.x*.012,pix.y*.28));k*=.93+.11*an;k*=.96+.06*papelon(pix*.6);r=mix(k,vec3(.09,.11,.2),max(borde(v,2.3*max(esc,.5))*mix(1.,.6,smoothstep(foco*1.5,foco*4.,d)),rasgo(v)*.55));}
else if(modo==29){r=satura(c,1.16);r=mix(r,vec3(1.,.97,.96),.07);r+=texture2D(b,p).rgb*.08;}
else if(modo==30){float w=max(esc,.5),le=smoothstep(foco*1.35,foco*2.3,d);vec3 k=mix(c,kuw(p,1.6*esc+.4),.55);k=mix(k,escalon(k,5.,.9),.6);k=pow(k,vec3(.92));float L_=dot(k,vec3(.299,.587,.114));k=satura(k,mix(1.3,1.02,le));k*=mix(vec3(.84,.86,1.06),vec3(1.06,1.02,.93),smoothstep(.12,.6,L_));k*=1.-.12*le;float tr=abs(fract((pix.x+pix.y)/7.)-.5)*2.;k*=1.-.1*smoothstep(.42,.12,L_)*smoothstep(.35,.7,tr)*(1.-le);float a_=borde(v,5.6*w)*(1.-le),b_=max(borde(v,2.5*w),rasgo(v)*.3);r=mix(k,vec3(1.,.72,.25),a_*.55);r=mix(r,vec3(.09,.05,.06),b_*mix(1.,.5,le));r*=.97+.05*papelon(pix*.7);}
else if(modo==31){float n=px.y/px.x>1.?270.:180.;vec2 q=floor(p*vec2(n,n*px.x/px.y));float ce=smoothstep(foco*2.6,foco*1.4,d);vec2 w=mod(q,4.);float by=mod(w.x*2.+w.y*3.+floor(w.x/2.)*floor(w.y/2.)*5.,8.)/8.-.5;c=pow(c,vec3(.9));c=mix(c,c*c*(3.-2.*c),.4);r=satura(c,1.42);r=mix(vec3(.05,.05,.16)+r*.55,r,smoothstep(.02,.5,l));r=floor((r+by*.032)*9.+.5)/9.;vec2 e=1./vec2(n,n*px.x/px.y);float bo=borde(p,e.x/px.x*.8);r=mix(r,vec3(.06,.04,.12),step(.42,bo)*mix(.45,.95,ce));float cl_=step(.42,borde(p+vec2(-e.x,e.y)*1.2,e.x/px.x*.8))*(1.-step(.42,bo))*ce;r+=cl_*.1;}
else if(modo==32){c=pow(c,vec3(mix(.66,.95,smoothstep(foco*1.3,foco*3.,d))));l=dot(c,vec3(.299,.587,.114));float ca=smoothstep(.02,.3,c.r-c.b)*smoothstep(.05,.4,max(c.r,c.g));float k=smoothstep(.0,.95,l);vec3 az_=k<.5?mix(vec3(.008,.016,.06),vec3(.05,.15,.42),k*2.):mix(vec3(.05,.15,.42),vec3(.62,.8,1.),k*2.-1.);vec3 or_=mix(vec3(.2,.08,.02),vec3(1.,.76,.32),smoothstep(.05,.62,l));or_=mix(or_,vec3(1.,.95,.8),smoothstep(.62,.95,l));r=mix(mix(az_,satura(c,.8)*vec3(.7,.86,1.2),.28),mix(or_,c,.42),ca*.9);r+=texture2D(b,p).rgb*vec3(.55,.4,.2)*.5;r=mix(r,r*r*(3.-2.*r),.35);r+=(az(v*vec2(913.,517.)+fract(t))-.5)*.03;}
else if(modo==33){float w=max(esc,.5),ce=smoothstep(foco*2.6,foco*1.3,d);vec3 k=mix(c,kuw(p,1.9*esc+.5),.72);k=satura(k,1.12);float L_=dot(k,vec3(.299,.587,.114));k*=mix(vec3(.7,.56,.66),vec3(1.14,1.02,.84),smoothstep(.04,.62,L_));k=mix(k,k*.32+vec3(.03,.01,.0),borde(v,1.7*w)*.75*ce);k=mix(k,k*.6,rasgo(v)*.4*ce);float vi=distance((v-vec2(.5,.54))*vec2(.85,1.),vec2(0.));k*=mix(1.12,.56,smoothstep(.24,.78,vi));k+=vec3(1.,.62,.25)*smoothstep(.5,.0,vi)*.07;k+=texture2D(b,p).rgb*vec3(.3,.22,.12);k*=.95+.09*papelon(pix*.8);vec2 g=vec2(pix.x*.011+sin(t*.6+pix.y*.004)*.35,pix.y*.011-t*.32),gi=floor(g);float mo=az(gi+3.7);k+=vec3(1.,.66,.26)*step(.93,mo)*smoothstep(.075,.0,length(fract(g)-.5-(vec2(az(gi+1.3),az(gi+8.1))-.5)*.6))*.85;r=k;}
else if(modo==34){float w=max(esc,.5),le=smoothstep(foco*1.4,foco*4.,d);vec3 k=pow(c,vec3(.74));float pi_=smoothstep(.03,.1,c.r-c.g)*smoothstep(.02,.1,c.g-c.b)*smoothstep(.62,.4,c.r-c.b)*(1.-le);k=mix(k,escalon(k,3.,.94),mix(.82,.3,pi_));k=mix(k,pow(k,vec3(.72)),pi_*.6);k=satura(k,mix(1.3,1.05,le));float L_=dot(k,vec3(.299,.587,.114));k=mix(k*vec3(.86,.9,1.04)+vec3(.05,.055,.07),k,smoothstep(.18,.5,L_));k=d>200.?satura(k,1.55)*1.1:mix(k,vec3(.93,.95,.97),le*.1);r=mix(k,vec3(.07,.07,.09),max(borde(v,mix(2.7,1.1,le)*w),rasgo(v)*.55)*mix(.95,.4,le));}
else if(modo==35){float w=max(esc,.5),ce=smoothstep(foco*1.75,foco*1.25,d)*smoothstep(foco*.3,foco*.55,d);vec3 k=c*c*(3.-2.*c);k=mix(c,k,.4);k=satura(k,1.14);k+=mix(vec3(-.01,.0,.02),vec3(.025,.012,-.01),l);float bl=smoothstep(.72,.9,min(c.r,min(c.g,c.b)));k=mix(k,vec3(.985),bl*ce*.55);r=mix(k,vec3(.055,.04,.09),borde(v,5.6*w)*ce);}
else if(modo==36){float ce=smoothstep(foco*1.6,foco*4.,d);vec3 k=pow(c,vec3(.86));k=satura(k,1.32);k*=mix(vec3(.82,.86,1.02),vec3(1.14,1.04,.9),smoothstep(.1,.7,l));r=mix(k,vec3(.66,.76,.9),ce*.38);}
else if(modo==37){float ce=smoothstep(foco*1.4,foco*3.2,d);vec3 k=satura(c,1.34);k=mix(k,escalon(k,3.,.92),.85);k*=mix(vec3(.62,.66,.92),vec3(1.1,1.04,.96),smoothstep(.16,.5,l));k=mix(k,k*vec3(.55,.92,.9)+vec3(.02,.07,.08),ce);vec2 q=v-vec2(.5,1.08);float a=atan(q.x,-q.y);k+=vec3(.25,.5,.42)*ce*pow(max(0.,sin(a*17.+sin(a*7.)*3.+t*.3)),6.)*.35;k*=1.-smoothstep(.72,1.,v.y)*.45;r=mix(k,vec3(.07,.05,.08),borde(v,2.6*max(esc,.5))*(1.-ce*.7));}
else if(modo==38){float ce=smoothstep(foco*1.25,foco*2.6,d);vec3 k=pow(c,vec3(1.22))*.9;k=mix(k,k*k*(3.-2.*k),.6);k=satura(k,mix(1.14,.7,ce));k*=mix(vec3(.78,.72,.78),vec3(1.16,1.02,.86),smoothstep(.08,.75,l));k*=mix(1.,.42,ce);float rayo=smoothstep(.55,.95,sin((v.x*.8+v.y*.55)*9.-1.));k+=vec3(.16,.1,.05)*rayo*smoothstep(.2,.9,v.y)*.55;vec2 q=v-vec2(.5,.5);r=k*(1.-dot(q,q)*.75);}
else if(modo==39){vec3 k=pow(c,vec3(.8));k=mix(k,k*k*(3.-2.*k),.45);k=satura(k,1.02);float L_=dot(k,vec3(.299,.587,.114));k*=mix(vec3(.78,.98,1.06),vec3(1.08,1.01,.9),smoothstep(.05,.55,L_));k+=texture2D(b,p).rgb*vec3(.3,.24,.17);k=mix(k,vec3(.02,.035,.04),.05);vec2 q=v-.5;k*=1.-.5*dot(q,q);r=k+(az(v*vec2(913.,517.)+fract(t))-.5)*.038;}
else r=mix(vec3(l),c,1.16);
vec2 w=v-.5;r*=1.-dot(w,w)*(modo==1?.62:.24);r=mix(r,r*vec3(.26,.32,.5),rayos*smoothstep(foco*1.12,foco*1.7,d));if(impacto>.5){float q=smoothstep(.3,.36,l)*(1.-borde(v,3.*max(esc,.5)));if(d>foco*1.7)q=0.;if(impacto>1.5)q=1.-q;r=mix(vec3(.05,.01,.03),vec3(1.,.97,.92),q);}{float q=dot(r,vec3(.299,.587,.114));r=mix(r,(vec3(q)*.6+.2)*vec3(.95,.99,1.04),gris);}r=mix(r,luzc,destello);gl_FragColor=vec4(r,1.);}`.replace(`vec3 color(vec2 p){vec3 c=texture2D(a,p).rgb;float d=dist(p);float k=cl_(d);return c;}
`,""),gv={bloques:0,cine:1,comic:2,pizarra:3,boceto:4,linea:5,pixel:6,retro:7,maqueta:8,realista:9,plastilina:10,poligonos:11,ladrillos:12,dibujos:13,anime:14,acuarela:15,oleo:16,papel:17,archivo:18,vhs:19,grabado:20,plano:21,holograma:22,termica:23,riso:24,goma:25,sombras:26,vidriera:27,ukiyo:28,inflado:29,atleta:30,arcade:31,nocturno:32,ilustrado:33,soleado:34,muneco:35,cubos:36,manga:37,macro:38,barrio:39},xv=[37,2,3,4,5,13,14,15,17,20,21,22,25,26,27,28,30,31],lh={},Ap=n=>(n.userData.media??=(()=>{let e=new OffscreenCanvas(1,1),t=e.getContext("2d");t.imageSmoothingQuality="high",t.drawImage(n.image,0,0,1,1);let[i,s,r]=t.getImageData(0,0,1,1).data;return[i/255,s/255,r/255]})(),new ve().setRGB(...n.userData.media,Ut)),vv=(n,e)=>{let t=e!=="plastilina",i=e==="retro"?".04":e==="poligonos"?".0004":".12";n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",t?`vec3 transformed=sign(position)*floor(abs(position)/${i}+${e==="facetas"?".5":".02"})*${i};vLp=transformed;`:"vec3 transformed=position-normal*(.5+.5*sin(position.x*9.+position.y*5.)*cos(position.y*11.-position.z*7.))*.035;vLp=position;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`),["poligonos","facetas"].includes(e)&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fa=floor(normalize(cross(dFdx(vLp),dFdy(vLp))+1e-6)*5.+.5);diffuseColor.rgb*=.8+.4*fract(sin(dot(fa,vec3(12.98,78.23,37.71)))*437.5);`))},n.customProgramCacheKey=()=>"amasa"+e},_v=n=>{let e=n.geometry;if(!e||n.isInstancedMesh)return!1;e.boundingBox??e.computeBoundingBox();let t=e.boundingBox;return Math.min(t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z)>.13&&t.min.distanceTo(t.max)>.32};function yv(n,e,t,i){if(e==="barrio"){let r=new Set,o={};n.traverse(a=>{if(!(a.userData.cielo||a.userData.adorno))for(let l of[a.material].flat())!l?.isMeshStandardMaterial||r.has(l)||l.transparent||l.isMeshPhysicalMaterial||(r.add(l),!l.userData.gastado&&(l.vertexColors||(l.color.getHSL(o),l.color.setHSL(o.h,o.s*.74,o.l*.95)),l.roughness=Math.max(.35,l.roughness),Kn(l,"mundo",i)))});return}if(e==="cubos"&&bv(n),e==="macro"){let r=new Set;n.traverse(o=>{for(let a of[o.material].flat())a?.isMeshStandardMaterial&&!r.has(a)&&!o.userData.cielo&&(r.add(a),a.envMapIntensity=1.6,a.roughness=Math.max(.08,a.roughness*.42),a.metalness=Math.min(1,a.metalness+.18))})}if(["plastilina","poligonos","retro"].includes(e)){let r=new Map;n.traverse(o=>{o.userData.cielo||o.userData.hecho||!o.material?.isMeshStandardMaterial||o.material.transparent||o.geometry?.type==="PlaneGeometry"||!_v(o)||(r.has(o.material)||r.set(o.material,[e,"facetas"].map(a=>{let l=o.material.clone();return vv(l,a),l})),o.material=r.get(o.material)[e==="poligonos"&&/Sphere|Icosa|Dodeca/.test(o.geometry.type)?1:0])})}if(!["plastilina","poligonos","dibujos","anime","papel","realista","ladrillos","inflado","goma","ukiyo","vidriera"].includes(e))return;let s=new Set;n.traverse(r=>{if(!r.userData.cielo)for(let o of[r.material].flat()){if(!o||s.has(o)||!o.isMeshStandardMaterial)continue;if(s.add(o),e==="realista"){if(o.envMapIntensity=1,o.roughness=Math.max(.12,o.roughness*(o.map&&t,.8)),o.color&&!o.map){let l={};o.color.getHSL(l),o.color.setHSL(l.h,l.s*.82,l.l*.96)}continue}let a=o.transparent&&o.map;if(e==="inflado"){if(a)continue;o.map&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja","crateres"].includes(o.map.userData.n)&&(o.color.multiply(Ap(o.map)),o.map=null),o.bumpMap=null,o.flatShading=!1,o.metalness=0,o.roughness=.3,o.envMapIntensity=1.5;let l={};o.color.getHSL(l),o.color.setHSL(l.h,Math.min(1,l.s*1.05),l.l+(.72-l.l)*.38),o.needsUpdate=!0;continue}["poligonos","dibujos","papel","goma","ukiyo","vidriera"].includes(e)&&o.map&&!a&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja"].includes(o.map.userData.n)&&(o.color.multiply(Ap(o.map)),o.map=null,o.bumpMap=null),e==="plastilina"?(o.roughness=.82,o.metalness*=.2,!a&&!o.map&&(o.bumpMap=It("huellas"),o.bumpScale=5)):e==="poligonos"?(o.flatShading=!0,o.roughness=1,o.map&&!a&&!o.emissiveMap&&(o.bumpMap=null)):(o.roughness=1,o.metalness=0,o.bumpMap=null,e!=="ladrillos"&&(o.envMapIntensity=.3)),o.needsUpdate=!0}})}var Ep,ch=new Map;function bv(n){Ep??=(()=>{let i=on("grano"),s=8,r=new Uint8Array(s*s*4);for(let a=0;a<s*s;a++){let l=190+i()*65;r.set([l,l,l,255],a*4)}let o=new Is(r,s,s);return o.colorSpace=Ut,o.magFilter=o.minFilter=$t,o.wrapS=o.wrapT=Ln,o.needsUpdate=!0,o})();let e=i=>{if(!ch.has(i)){let s=new OffscreenCanvas(24,24);s.getContext("2d").drawImage(i.image,0,0,24,24);let r=new fn(s);r.colorSpace=Ut,r.magFilter=r.minFilter=$t,r.wrapS=r.wrapT=Ln,r.repeat.copy(i.repeat),ch.set(i,r)}return ch.get(i)};n.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||!i.geometry||i.material?.transparent||!/Rounded|Sphere|Icosa|Capsule|Lathe|Box/.test(i.geometry.type+i.geometry.constructor.name)||i.userData.cielo)return;let s=i.geometry;s.computeBoundingBox();let r=s.boundingBox,o=r.getSize(new O);if(o.length()>1.6)return;let a=r.getCenter(new O);i.geometry=new Lt(Math.max(o.x,.01),Math.max(o.y,.01),Math.max(o.z,.01)).translate(a.x,a.y,a.z)});let t=new Set;n.traverse(i=>{if(!i.userData.cielo)for(let s of[i.material].flat())!s?.isMeshStandardMaterial||t.has(s)||s.transparent||s.emissiveMap||(t.add(s),s.map?s.map.userData.n&&(s.map=e(s.map)):s.map=Ep,s.bumpMap=null,s.roughness=.9,s.metalness*=.3,s.needsUpdate=!0)})}function Mv(n){let e=on(n),t=new Z,i=new Lt(1,1,1),s={piel:[],rojo:[],azul:[],casco:[],palo:[],punta:[],pluma:[]};for(let o=0;o<9;o++)for(let a=-9;a<=9;a++){let l=a*.66+(e()-.5)*.2,c=-4.2-o*.9-(e()-.5)*.25,u=a<0?s.rojo:s.azul,h=e()*.06;u.push({p:[l,.62+h,c],s:[.34,.5,.22]},{p:[l-.09,.2,c],s:[.13,.4,.16]},{p:[l+.09,.2,c],s:[.13,.4,.16]},{p:[l-.2,.66+h,c+.17],s:[.3,.4,.06]}),s.piel.push({p:[l,1.03+h,c],s:[.3,.3,.3]}),s.casco.push({p:[l,1.2+h,c],s:[.35,.14,.35]}),s.pluma.push({p:[l,1.34+h,c],s:[.07,.2,.24]});let d=(e()-.5)*.5;s.palo.push({p:[l+.25,1.25,c],r:[d,0,(e()-.5)*.25],s:[.04,2,.04]}),s.punta.push({p:[l+.25,2.25,c+d],s:[.09,.18,.09]})}let r={piel:"#d89a6e",rojo:"#b3261e",azul:"#2456b8",casco:"#d79a2b",palo:"#6b4526",punta:"#c9ced6",pluma:"#e23c3c"};for(let[o,a]of Object.entries(s))t.add(nn(i,U(r[o],{r:.9}),a,o!=="punta"));return t}function Un(n,e,t,i){let s=new Dn(e,t,n),r=new Jt;return s.frustumCulled=!1,s.userData.adorno=!0,{o:s,pon(o,a){for(let l=0;l<n;l++)r.scale.setScalar(1),r.rotation.set(0,0,0),i(r,l,o,a),r.updateMatrix(),s.setMatrixAt(l,r.matrix);s.instanceMatrix.needsUpdate=!0}}}var zi=(n,e=1)=>new tn({color:new ve(n).multiplyScalar(e),toneMapped:!1,transparent:!0,opacity:.95}),uh=n=>n.scale.setScalar(0),hh=class{constructor(e,t,i){this.m=e,this.D=t,sp(e.dibujo);let s=on(e.lugar+e.semilla),r=this.sc=new ls,o=e.hora==="noche",a=this.st=up(e.lugar,s,{...e,noche:o,clima:e.clima,pantalla:e.pantalla??e.cosas.find(S=>S.texto&&(S.cosa!=="pizarra"||e.lugar==="aula"))?.texto}),l=e.lugar==="espacio",c=!!a.dentro;l&&a.gira&&e.cosas.some(S=>S.cosa==="planeta")&&(a.gira.visible=!1),r.add(a.g);let[u,h]=a.cielo??cv[e.clima==="lluvia"&&!o?"gris":e.hora];this.hora=e.hora;let d=new $e(new _e(180,32,24),new zn({side:pn,depthWrite:!1,fog:!1,uniforms:{a:{value:new ve(u)},b:{value:new ve(h)},k:{value:a.estrellas||o&&!a.cielo?1:0},s:{value:new O(...Tp[e.hora][2]).normalize()},q:{value:a.cielo||o?0:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,s;uniform float k,q;float h(vec3 x){return fract(sin(dot(x,vec3(12.98,78.23,37.71)))*43758.54);}void main(){vec3 d=normalize(p);float y=clamp(d.y*1.7+.04,0.,1.);vec3 c=mix(b,a,pow(y,.62));if(k>0.){vec3 g=floor(d*150.);float e=h(g);c+=k*step(.9965,e)*vec3(1.,.96,.9)*(.35+e*.9)*smoothstep(-.1,.2,d.y+(k>1.?1.:0.));}c+=q*vec3(1.,.8,.5)*(pow(max(dot(d,s),0.),260.)*3.+pow(max(dot(d,s),0.),9.)*.14);gl_FragColor=vec4(c,1.);}"}));d.userData.cielo=!0,r.add(d),this.cu=d,a.balsa&&!e.quien.length&&(a.balsa.visible=!1),!l&&!c&&!a.estudio&&e.lugar!=="luna"&&(r.fog=new _r(h,.0095*(a.niebla??1)*(e.clima==="niebla"?5:e.clima?1.7:1)));let[f,p,x]=Tp[e.hora],g=this.sol=new ds(a.luz??f,c?o?.5:1.6:a.dura?3.6:p);this.lp=a.estudio?[4,8,6]:x,g.castShadow=!0,g.shadow.mapSize.set(2048,2048);let m=c?6:13;if(Object.assign(g.shadow.camera,{left:-m,right:m,top:m,bottom:-m,near:.5,far:60}),g.shadow.bias=-4e-4,g.shadow.normalBias=.035,g.shadow.radius=4,r.add(g,g.target),r.add(new Mo(a.dura?"#8fa3d6":o?"#4a62b5":"#dcefff",o?"#1a2040":"#b79f7c",a.dura?.3:c||o?.75:1.05)),r.environmentIntensity=a.estudio?.7:c?.32:o?.2:.42,a.estudio||a.dura){let S=new ds(a.estudio?"#ffb0e0":"#7fa8ff",a.estudio?2:1.1);S.position.set(-6,4,-6),r.add(S)}e.quien.length&&!a.colorLuz&&(this.relleno=new ds("#fff1e0",e.dibujo==="atleta"?c?2.3:o?1.7:1.1:e.dibujo==="barrio"?c?.9:o?.95:.5:c?.75:o?.4:.3),r.add(this.relleno,this.relleno.target)),(a.luces??[]).slice(0,5).forEach((S,C)=>{if(!o&&!c&&!a.colorLuz)return;let M=new Fs(a.colorLuz?.[C]??"#ffc075",c?o?26:11:a.colorLuz?23:32,17,1.7);M.position.set(...S),r.add(M)});let _=this.G=_p(e);if(this.gente=e.quien.map((S,C)=>{let M={...S,ser:S.ser==="persona"&&(e.lugar==="luna"||l)?"astronauta":S.ser,boxeador:e.lugar==="ring"&&["cae","celebra","asustado","triste"].includes(S.hace),golpea:_.L.filter(ee=>ee.de===C),recibe:_.L.filter(ee=>ee.v===C)},w=["perro","gato"].includes(M.ser)?jd(M):Ku(M,e.dibujo),R=["camina","corre","empuja"].includes(M.hace),E=new Z,D=M.hace==="sentado"&&e.cosas.some(ee=>ee.cosa==="trono"&&ee.en&&Math.hypot(ee.en[0]-M.en[0],ee.en[1]-M.en[1])<1),L=new Z;L.add(w.g),D&&L.position.set(0,.3,.22),E.add(L),r.add(E);let N=["pueblo","ciudad","bosque"].includes(e.lugar),G=M.hacia??(M.hace==="trepa"?"fondo":R?N?"camara":"derecha":null),B=G==="derecha"?1.2:G==="izquierda"?-1.2:G==="fondo"?ns:G==="camara"?0:w.plano&&["escribe","sentado"].includes(M.hace)?M.en[0]>.1?-1.3:1.3:e.quien.length>1?-Math.sign(M.en[0]||.01)*(M.hace==="boxea"?1.25:.42):["escribe","sentado"].includes(M.hace)?.5:.16;w.plano&&(w.lado=M.hace==="empuja"?Math.sign(st(B))||1:Math.abs(st(B))>.6?Math.sign(st(B)):0),E.rotation.y=B;let z=R?w.pon(t,t):0,V=c&&z>4.4?4.4/z:1;if(M.lleva){let ee=ih({cosa:M.lleva,tam:1},s,{noche:o});ee.scale.setScalar(.34),ee.position.set(0,-.42,.16),w.mano.add(ee)}if(M.hace==="trepa"){let ee=Tt.escalera();ee.position.set(0,0,.5),E.add(ee)}if(["escribe","sentado"].includes(M.hace)&&(D||E.add(Tt.silla({})),M.hace==="escribe")){let ee=Tt.mesa({}),he=Tt.ordenador({});ee.scale.set(.8,.95,.72),ee.position.z=.92,he.scale.setScalar(.42),he.rotation.y=ns,he.position.set(0,.8,1.02),E.add(ee,he)}if(M.hace==="lee"){let ee=Tt.libro({});ee.scale.set(.42,.3,.36),ee.rotation.x=-.7,ee.position.set(0,w.libro??1.12,.5),E.add(ee)}return M.talla&&(E.scale.setScalar(M.talla),w.alto*=M.talla),{q:M,p:w,w:E,dir:[st(B),Wn(B)],fre:V,tot:z*V,x:M.en[0],z:M.en[1],y:M.en[2]??(l?.4:0)}}),this.vecinos=(e.vecinos??[]).map((S,C)=>{let M=Ku(S,e.dibujo),w=new Z,R=S.hace==="camina",E=C%2?1:-1;return w.add(M.g),w.rotation.y=R?C%4<2?0:ns:-E*(.9+.3*st(C*3)),w.position.set(S.en[0],0,S.en[1]),r.add(w),{p:M,w,z:S.en[1],an:R?C%4<2?1:-1:0,f:C*1.7}}),e.cielo==="mar")this.techo=Wd(e.lugar==="ciudad"?15:11.5),r.add(this.techo.g),r.fog&&(r.fog=new _r("#0f3e49",.022)),d.material.uniforms.a.value.set("#062028"),d.material.uniforms.b.value.set("#0f3e49"),d.material.uniforms.q.value=d.material.uniforms.k.value=0,a.nubes&&(a.nubes.visible=!1),this.sol.color.set("#8fd6dc"),this.sol.intensity*=o?1.6:.7;else if(e.cielo){let S=new ve(e.cielo);d.material.uniforms.a.value.copy(S).multiplyScalar(.5),d.material.uniforms.b.value.copy(S),r.fog&&r.fog.color.copy(S),this.sol.color.lerp(S,.4)}if(e.dibujo==="barrio"&&!a.estudio){let S=new ds(o||e.cielo==="mar"?"#6fa8c8":"#ffd9a0",o?1.1:.9);S.position.set(-5,5,-7),r.add(S),r.environmentIntensity*=o?.7:.8,this.sol.shadow.radius=7,a.nubes&&(a.nubes.visible=!1),r.fog&&e.cielo!=="mar"&&(r.fog.density*=o?2.4:1.7)}this.cosas=e.cosas.map((S,C)=>{let M=ih(S,s,{noche:o}),w=new Z;w.add(M),w.position.set(S.en[0],S.en[2]??0,S.en[1]),w.rotation.y=(S.giro??{coche:38,barco:60,avion:40,pez:65,caja:24,cubo:24,cofre:18,libro:20,servidor:18,casa:16}[S.cosa]??0)*ns/180,r.add(w),M.anima?.(0,t);let R=new ai().setFromObject(M);M.ancho&&(R.min.set(-M.ancho/2,0,-.6),R.max.set(M.ancho/2,M.alto,.6));let E=["ola","charco","agujero","arbol","casa","edificio","farola","faro","mesa","silla","muro","roca","escalera","libros","maceta","ordenador","pantalla","cartel","servidor","volcan","fuego","coche","barco","avion","cohete","taza","caja","cofre","monedas","billetes","torno","tubo","corte","despiece","pierna"].includes(S.cosa);return{o:S,g:M,w,i:C,alto:Math.max(.3,R.max.y)*S.tam,ancho:Math.max(.3,R.max.x-R.min.x,(R.max.z-R.min.z)*.85)*S.tam,hondo:(R.max.z-R.min.z)*S.tam/2,mueve:S.mueve??(S.cosa==="avion"?"pasa":E?"quieto":"balancea")}}),this.nub=[];let A=[],b=new en(1,1),T=new Lt(1,1,1),y=(S,C)=>{let M=st(S*12.9898+C*78.233)*43758.5453;return M-Math.floor(M)},v=e.clima??a.clima;v==="lluvia"&&A.push(Un(700,T,zi("#b9d6ff",.8),(S,C,M,w)=>{let R=9-(y(C,1)*9+M*13)%9;S.position.set(w.x+(y(C,2)-.5)*15-R*.08,R,w.z+(y(C,3)-.55)*15),S.scale.set(.011,.42,.011),S.rotation.z=.08}),Un(130,new it(1,.06,4,18),zi("#cfe2ff",.5),(S,C,M,w)=>{let R=(M*1.9+y(C,4))%1,E=Math.floor(M*1.9+y(C,4));S.position.set(w.x+(y(C+E*7,5)-.5)*9,.03,w.z+(y(C+E*3,6)-.5)*9),S.rotation.x=ns/2,S.scale.setScalar((c?0:.2)*R)})),v==="nieve"&&A.push(Un(520,b,zi("#ffffff"),(S,C,M,w)=>{S.position.set(w.x+(y(C,2)-.5)*16+st(M*.8+C)*.4,8-(y(C,1)*8+M*(.8+y(C,7)))%8,w.z+(y(C,3)-.55)*15),S.scale.setScalar(.022+y(C,9)*.035)})),v==="viento"&&A.push(Un(120,T,U("#e79a3a",{dos:!0}),(S,C,M,w)=>{S.position.set(w.x-9+(y(C,1)*18+M*(3+2*y(C,5)))%18,.3+y(C,2)*4+st(M*2+C)*.4,w.z+(y(C,3)-.5)*10),S.rotation.set(M*4+C,M*3+C,C),S.scale.set(.13,.01,.09)})),(v==="chispas"||a.motas)&&A.push(Un(110,b,zi(v==="chispas"?"#ffa53a":a.motas,v==="chispas"?3:1.4),(S,C,M,w)=>{let R=v==="chispas"?.9:.12;S.position.set(w.x+(y(C,1)-.5)*9+st(M*.6+C)*.4,.1+(y(C,2)*5+M*R*(.5+y(C,4)))%5,w.z+(y(C,3)-.5)*9),S.scale.setScalar((.009+.014*y(C,5))*(.6+.4*st(M*3+C)))})),a.burbujas&&A.push(Un(120,b,Object.assign(zi("#d8f8ff"),{opacity:.55}),(S,C,M,w)=>{S.position.set((y(C%9,1)-.5)*9+st(M*2+C)*.12,(y(C,2)*7+M*1.1)%7,-4+(y(C%9,3)-.5)*9),S.scale.setScalar(.02+y(C,5)*.05)})),a.pajaros&&!o&&A.push(Un(a.pajaros*2,T,U("#ffffff",{r:1}),(S,C,M)=>{let w=C>>1,R=C%2?1:-1,E=M*.22+w*.5,D=.55*st(M*9+w*2);S.position.set(Wn(E)*(9+w)+R*.17*Wn(D),7.4+w*.5+st(M+w)*.3+.17*st(D),-15+st(E)*6),S.rotation.set(0,0,R*D),S.scale.set(.36,.025,.13)})),a.paquetes&&A.push(Un(a.paquetes,T,zi("#5ff0ff",2.6),(S,C,M)=>{let w=C%2,R=(y(C,1)*50+M*(6+y(C,2)*8))%50-25,E=Math.round((y(C,3)-.5)*14)*1.5;S.position.set(w?R:E,.1,w?E-6:R-8),S.scale.set(w?.8:.08,.08,w?.08:.8)})),a.vapor&&A.push(Un(26,b,Object.assign(zi("#ffffff",.9),{opacity:.13}),(S,C,M)=>{let w=(y(C,1)+M*.35)%1;S.position.set(a.vapor[0]+st(M+C)*.1*w+(C%2-.5)*.7,a.vapor[1]+w*1.2,a.vapor[2]),S.scale.setScalar(.06+w*.2)})),e.cosas.forEach((S,C)=>{if(S.cosa==="volcan"||S.cosa==="fuego"){let M=S.cosa==="volcan";A.push(Un(M?90:34,b,zi("#ff9a2a",2.6),(w,R,E)=>{let D=(y(R,1)+E*(M?.55:.8))%1,L=y(R,2)*7,N=M?1.8*y(R,3):.35;w.position.set(S.en[0]+Wn(L)*N*D*S.tam,(M?3.2+4.5*D-5.5*D*D:.5+D*1.7)*S.tam,S.en[1]+st(L)*N*D*S.tam),w.scale.setScalar((M?.075:.03)*(1-D)*S.tam)}))}});for(let S of e.pasa){let C=this.gente[0]??this.cosas[0]?.w.position??{x:0,z:0},M=Math.min(0,...this.gente.map(w=>w.z-Math.max(0,w.dir[1])*w.tot/2))-(e.dibujo==="inflado"?2.6:1.7);if(S.que==="explosion"&&A.push(Un(90,new en(1,0),U("#ff9a3a",{e:"#ff5a10",ei:2,plano:!0}),(w,R,E)=>{let D=E-S.cuando;if(D<0||D>1.8)return uh(w);let L=y(R,1)*7,N=2+y(R,2)*6;w.position.set(C.x+Wn(L)*N*D,Math.max(.05,.8+(2+y(R,3)*6)*D-5.5*D*D),M+st(L)*N*D),w.rotation.set(D*9,R,D*7),w.scale.setScalar((.05+y(R,4)*.17)*(1-D/1.8))})),(S.que==="humo"||S.que==="explosion")&&A.push(Un(40,b,U("#8b8f96",{r:1}),(w,R,E)=>{let D=E-S.cuando;if(D<0||D>2.6)return uh(w);let L=y(R,1)*7;w.position.set(C.x+Wn(L)*D*(.5+y(R,2)),.3+D*(.7+y(R,3)),M+st(L)*D*.7),w.scale.setScalar((.2+.55*Hr(D))*(1-D/2.6)*(.6+y(R,5)))})),S.que==="confeti"){let w=["#ff4d6d","#ffd23f","#3fd98a","#4fa8ff","#b06bff"].map((R,E)=>Un(60,T,U(R,{r:.6,dos:!0}),(D,L,N,G)=>{let B=N-S.cuando;if(B<0)return uh(D);L+=E*60;let z=y(L,1)*7,V=.8+y(L,2)*2.6;D.position.set(G.x+Wn(z)*V*Hr(B*.7),Math.max(.02,1.4+4.8*Hr(B*1.2)*(.5+y(L,3)*.5)-1.1*B*B*.7),G.z+st(z)*V*Hr(B*.7)+.4),D.rotation.set(B*7+L,B*5+L,L),D.scale.set(.07,.012,.045)}));A.push(...w)}}e.dibujo==="cubos"&&!a.dentro&&!a.estudio&&!l&&e.lugar!=="mar"&&e.lugar!=="luna"&&r.add(Mv(e.lugar+e.semilla)),e.dibujo==="manga"&&(A.push(Un(70,T,U("#7fbf3f",{r:1,dos:!0,e:"#2c5a18",ei:.6}),(S,C,M,w)=>{let R=5-(y(C,1)*5+M*(.5+y(C,6)*.6))%5;S.position.set(w.x+(y(C,2)-.5)*9+st(M*1.6+C)*.5,R,w.z+(y(C,3)-.45)*7),S.scale.set(.11,.012,.055),S.rotation.set(M*2+C,C,M*1.4)})),A.push(Un(60,b,zi("#c8fff0",1.6),(S,C,M,w)=>{S.position.set(w.x+(y(C,4)-.5)*10+st(M*.5+C)*.3,.2+y(C,5)*3.6,w.z-y(C,7)*6),S.scale.setScalar(.008+y(C,8)*.022)}))),e.dibujo==="macro"&&A.push(Un(90,b,zi("#ffd9a0",1.3),(S,C,M,w)=>{S.position.set(w.x+(y(C,4)-.5)*6+st(M*.4+C)*.2,.2+(y(C,5)*3+M*.12)%3,w.z+(y(C,7)-.5)*4),S.scale.setScalar(.004+y(C,8)*.012)})),this.e=A,A.forEach(S=>r.add(S.o)),this.ond=[],this.viento=[],r.traverse(S=>{S.userData.ond!=null&&this.ond.push([S,S.rotation.clone()]),S.userData.viento&&this.viento.push(S.userData.viento)}),this.marco=mp(e),this.marco&&r.add(this.marco.g),this.planos(i)}planos(e){let t=this.m,i=this.D,s=this.gente[0]?.q,r=t.camara;if(!r.length){let o=t.encima?Math.max(1,Math.round(i/4)):Math.max(1,Math.round(i/1.8)),a=t.semilla,l=s?.hace,c=t.encima?["medio","orbita","lateral"]:!s&&t.cosas[0]?.cosa==="numero"?["medio","orbita","bajo"]:!s&&t.cosas[0]?.cosa==="corte"?["medio"]:!s&&t.cosas[0]?.cosa==="despiece"?["medio","orbita"]:!s&&t.cosas[0]?.cosa==="pierna"?["detalle","detalle"]:t.cosas.some(u=>u.etiqueta||["corte","despiece"].includes(u.cosa))?["medio","medio","bajo"]:t.cosas.some(u=>u.cosa==="numero")?["medio","bajo","general"]:s?["camina","corre"].includes(l)?["seguir","bajo","espalda","primer-plano","lateral"]:l==="trepa"?["bajo","medio","dron"]:l==="mira-arriba"?[t.cosas.some(u=>u.texto)?"general":"espalda","primer-plano","bajo"]:l==="duerme"?["dron","orbita","general"]:["medio","primer-plano","bajo","general","orbita"]:["orbita","detalle","bajo","general","lateral"];r=[...Array(o)].map((u,h)=>c[(h+a)%c.length]),!a&&!t.encima&&t.cosas[0]?.cosa!=="pierna"&&(r[0]="zambullida"),t.pasa.some(u=>u.que==="explosion"||u.que==="confeti")&&o>1&&(r[o-1]="general")}t.cielo==="mar"&&!t.camara.length&&(r=r.map((o,a)=>a?{dron:"general",cenital:"bajo",orbita:"bajo",zambullida:"general"}[o]??o:"general")),t.gris&&(r=[r[0]==="zambullida"?"medio":r[0]]),this.L=r,this.asp=e}pon(e,t){let i=this.D,s=this.m,r=s.lugar==="mar";for(let E of this.viento)E.value=e;for(let[E,D]of this.ond){let L=E.userData.ond;E.rotation.z=D.z+.07*st(e*1.9+L*1.3),E.rotation.x=D.x+.05*st(e*1.5+L)}let o=this.st;o.nubes&&(o.nubes.position.x=e*.35),o.gira&&(o.gira.rotation.y=e*.05),o.cuelga&&(o.cuelga.rotation.z=.05*st(e*1.4)),o.coches?.forEach((E,D)=>{let L=E.userData.va;E.position.set(L.x,.02,((L.z0+L.v*e-14)%78-78)%78+10),Math.abs(E.position.x-(this.gente[0]?.x??99))<1.7&&(E.position.z-=22),lc(E,e,Math.abs(L.v)*e)}),o.peces?.forEach(E=>{let D=E.userData.nada,L=e*D.v+D.f;E.position.set(Wn(L)*D.r,D.y+.2*st(e+D.f),-3.5+st(L)*D.r*.6),E.rotation.y=-L,lc(E,e+D.f)}),this.st.g.children.forEach(E=>{E.userData.rueda&&E.rotation.set(e*E.userData.rueda,e*.3,0),E.userData.espuma&&(E.position.z=-5.6+.7*st(e*.8))}),o.balsa&&(o.balsa.position.y=_s(0,0,e)+.1,o.balsa.rotation.set((_s(0,1,e)-_s(0,-1,e))*.4,0,(_s(1,0,e)-_s(-1,0,e))*.4));for(let E of this.vecinos??[]){let D=E.p.pon(e+E.f,i);E.an&&(E.w.position.z=E.z+E.an*(D-E.f*1.35))}this.techo?.pon(e);let a=new O,l=9,c=-9,u=0,h=0;for(let E of this.gente){let D=E.p.pon(this.G.tm(e),i)*E.fre,L=E.x+E.dir[0]*(D-E.tot/2),N=E.z+E.dir[1]*(D-E.tot/2);if(E.w.position.set(L,E.y+(r?_s(L,N,e)+.2:0),N),Math.abs(E.z)<3||this.gente.length<2){a.x+=L,a.z+=N,a.y+=E.w.position.y+(E.q.hace==="trepa"?e*.75:E.q.hace==="cae"?1.4:E.q.hace==="flota"?.7:0);let G=s.dibujo==="inflado"?.72:.55;l=Math.min(l,L-G),c=Math.max(c,L+G),u=Math.max(u,E.p.alto*(E.q.hace==="duerme"?.7:1)),h++}}for(let E of this.cosas){let D=E.o,L=e-(D.cuando??(E.mueve==="crece"||E.mueve==="balancea"?.08+E.i*.16:0)),N=E.w,G=E.g,B=D.tam,z=0,V=0,ee=0,he=L;if((D.cuando!=null||E.mueve==="crece"||E.mueve==="balancea")&&(B*=Math.max(1e-4,lv(L/.8))),E.mueve==="gira")G.rotation.y=e*1.3;else if(E.mueve==="balancea")G.rotation.y=.5*st(e*1.3+E.i),z=.06+.06*st(e*2+E.i);else if(E.mueve==="flota")z=.35+.16*st(e*1.6+E.i),G.rotation.y=.4*st(e*.8+E.i);else if(E.mueve==="late")B*=1+.12*Math.max(0,st(e*7))**3;else if(E.mueve==="tiembla")V=.025*st(e*61),G.rotation.z=.03*st(e*53);else if(E.mueve==="rebota")z=1.1*Math.abs(st(e*3.4+E.i));else if(E.mueve==="cae"){let Te=6-9*Math.max(0,L)**2;z=Te>0?Te:.35*Math.abs(st((L-.816)*6))*Math.exp(-(L-.816)*3.5),G.rotation.x=Te>0?Te*.22:0}else if(E.mueve==="pasa"){let Te=13/i;V=-6.5+Te*e-D.en[0],he=Math.abs(Te)*e,N.rotation.y=ns/2,D.cosa==="avion"&&(z=1.6+.1*st(e*2))}else if(E.mueve==="sube"){let Te=Math.max(0,e-.35);z=Te*Te*1.4,V=Te<.6?.015*st(e*70):0}else E.mueve==="se-abre"&&!G.abre&&G.children.forEach((Te,Q)=>{Te.userData.p0??=Te.position.clone(),Te.position.copy(Te.userData.p0).add(new O((Q%3-1)*.5,.18*Q,Q%2*.4).multiplyScalar(Xo((L-.4)/1.2)))});G.abre&&(G.abre.rotation.x=E.mueve==="quieto"?0:-1.9*Hr((L-.5)/.7)),r&&(D.cosa==="barco"||E.mueve!=="pasa")&&(z+=_s(D.en[0]+V,D.en[1],e)),N.position.set(D.en[0]+V,(D.en[2]??0)+z,D.en[1]+ee),N.scale.setScalar(B),D.cosa==="barco"&&(N.rotation.z=.07*st(e*1.2)),G.llama&&(G.llama.visible=E.mueve==="sube"||E.mueve==="pasa"||E.mueve==="flota"),G.anima&&(G.anima(e,i),E.alto=G.alto*D.tam),lc(G,e+E.i,D.cosa==="coche"&&E.mueve!=="pasa"?0:he),this.gente.length?Math.abs(D.en[1])<2.2&&(E.ancho<2.6||["numero","corte","despiece"].includes(D.cosa))&&E.mueve!=="pasa"&&(l=Math.min(l,N.position.x-E.ancho/2),c=Math.max(c,N.position.x+E.ancho/2),G.anima&&(u=Math.max(u,E.alto))):(a.x+=N.position.x,a.z+=N.position.z,a.y+=Math.min(z,E.mueve==="cae"?0:99)*(E.mueve==="rebota"?.3:1),l=Math.min(l,N.position.x-E.ancho/2),c=Math.max(c,N.position.x+E.ancho/2),u=Math.max(u,E.alto),h++)}if(h)a.multiplyScalar(1/h);else{let E=this.cosas[0];u=2,c=E?.o.cosa==="numero"?(u=Math.max(1.4,E.alto),E.ancho/2+.15):1,l=-c}s.globo&&(u*=1.55);for(let E of this.e)E.pon(e,a);let d=this.L.length,f=this.asp<1?46:36,p=Math.tan(f*ns/360),x=(E,D)=>{let L=this.L[E],N=cc(D,Xo(D),.3),G=u/2/p*1.12,B=Math.max(a.x-l,c-a.x,.4)/(p*this.asp),z=["primer-plano","detalle"].includes(L),V=Math.max(G,z?0:B)*hv[L]*(s.encima?this.asp<1.05?1.62:1.4:1)+(this.gente.length?0:Math.max(0,...this.cosas.map(ke=>ke.hondo))),ee=u,he=this.gente[z?E%Math.max(1,this.gente.length):0],Te=z&&he?he.w.position.clone():a.clone(),Q=he?.dir??[0,1],fe=(s.semilla+E)%2?-1:1;z&&he&&(Te.y=a.y);let Ce=Te.clone(),we=Te.clone(),ue=ke=>{Ce.y+=ke*ee*(s.globo?.84:1)},Qe=this.gente.some(ke=>ke.tot>0),Bt=s.cielo==="mar";if(L==="general")ue(Bt?1.45:.62),we.add(new O(fe*(1-N*.7)*V*.3,ee*(Bt?.34:.9-.2*N),V*(1.06-.14*N)));else if(L==="medio")ue(.6),we.add(new O(fe*V*(.24-.16*N),ee*.74,V*(1.05-.15*N)));else if(z){ue(he?.8:.55);let ke=Math.atan2(Q[0],Q[1])*(he?.75:0)+fe*(.3-.16*N),tt=Math.max(V,.95)*(1.08-.16*N);we.add(new O(st(ke)*tt,ee*(he?.84:.62),Wn(ke)*tt))}else if(L==="bajo")ue(Bt?1.02:.66),we.add(new O(fe*V*(.42-.3*N),ee*.13,V*(.98-.08*N)));else if(L==="orbita"){ue(.55);let ke=fe*(-.62+1.24*N);we.add(new O(st(ke)*V,ee*(.8+.15*N),Wn(ke)*V))}else if(L==="dron")ue(.3),we.add(new O(fe*V*.3*(1-N),V*(.5+.22*N),V*(.86+.12*N)));else if(L==="cenital")ue(.2),we.add(new O(.01,V*(1.05-.2*N),V*.32));else if(L==="espalda")we.add(new O(-Q[0]*V+fe*.45,ee*1.05,-Q[1]*V)),Ce.add(new O(Q[0]*5,ee*(he?.q.hace==="mira-arriba"?1.6:.62),Q[1]*5));else if(L==="seguir"){ue(.6);let ke=Math.atan2(Q[0],Q[1])*.72+fe*.34;we.add(new O(st(ke)*V,ee*(.72+.06*N),Wn(ke)*V))}else if(L==="zambullida"){ue(.62);let ke=1-Hr(D*1.25),tt=this.st.dentro?.55:1;we.add(new O(fe*ke*5*tt,ee*.8+ke*8*tt,V+ke*13*tt))}else if(L==="revelar"){ue(.62);let ke=cc(.32,1.25,Xo(D));we.add(new O(fe*.3,ee*(.75+.7*N),V*ke))}else ue(.58),we.add(new O(fe*V*(.62-1.24*N),ee*.68,V*.95));return this.st.dentro?(we.x=Gi(we.x,-3.4,3.4),we.z=Gi(we.z,-2.8,8),we.y=Math.min(we.y,L==="zambullida"||L==="dron"||L==="cenital"?9:4)):["pueblo","ciudad"].includes(s.lugar)&&we.y<6&&(we.x=Gi(we.x,-3.2,3.2)),we.y=Math.max(we.y,r?.7:["campo","bosque"].includes(s.lugar)?.62:.16),L==="espalda"&&he&&this.st.dentro&&(we.z=Math.max(we.z,-2.6)),{p:we,a:Ce,P:Te,q:L}},g=E=>{let D=Gi(E/i)*d,L=Math.min(d-1,Math.floor(D)),N=x(L,D-L),G=Math.min(.42,.3*i/d)*d/i,B=Math.round(D);if(B<1||B>=d||Math.abs(D-B)>=G)return N;let z=[B-1,B].map(ue=>ue===L?N:x(ue,D-ue)),V=Xo((D-B+G)/(2*G)),ee=z.map(ue=>ue.p.clone().sub(ue.P)),he=ee.map(ue=>Math.atan2(ue.x,ue.z)),Te=Math.atan2(st(he[1]-he[0]),Wn(he[1]-he[0]));if(Math.abs(Te)>1.9||z.some(ue=>ue.q==="espalda"))return N;let Q=ee.map(ue=>Math.hypot(ue.x,ue.z)),fe=Q[0]**(1-V)*Q[1]**V,Ce=he[0]+Te*V,we=z[0].P.clone().lerp(z[1].P,V);return{P:we,a:z[0].a.clone().lerp(z[1].a,V),p:we.clone().add(new O(st(Ce)*fe,cc(ee[0].y,ee[1].y,V),Wn(Ce)*fe)),q:z[V<.5?0:1].q,mezcla:[z[0].q,z[1].q,V]}},m=({p:E,a:D},L)=>{let[N,G]=s.enlace??[];for(let[B,z]of[[G,L>i-.28?((L-i+.28)/.28)**2.4:0],[N,L<.4?-((1-L/.4)**2.6):0]]){if(!z||!B||B==="corte")continue;let V=D.clone().sub(E);if(B==="empuje")E.addScaledVector(V,z>0?.62*z:.75*z);else{let ee=B==="sube"?0:B==="derecha"?-1.05:1.05;ee?V.applyAxisAngle(wp,ee*z):V.applyAxisAngle(new O().crossVectors(V,wp).normalize(),.75*z),D.copy(E).add(V)}}},_=0,A=({p:E,a:D},L)=>{let N=.012;_=0;for(let B of s.pasa){let z=L-B.cuando;z>=0&&(B.que==="temblor"&&(N+=.13*Math.exp(-z*1.4)),B.que==="explosion"&&(N+=.3*Math.exp(-z*3),_=Math.max(_,.85*Math.exp(-z*9))),B.que==="destello"&&(_=Math.max(_,Math.exp(-z*6))),B.que==="rayo"&&(_=Math.max(_,.75*Math.exp(-z*8)+.5*Math.exp(-Math.abs(z-.22)*26))))}let G=N>.03?31:1.3;E.x+=N*st(L*G),E.y+=N*st(L*G*1.3+1),D.x+=N*.6*st(L*G*.9+2),D.y+=N*.5*st(L*G*1.1)},b=E=>{if(s.gris)return{...x(0,.5),mezcla:null};let D=g(E);return A(D,E),this.G.L.length&&yp(this.G,E,D,L=>this.punto(L),L=>{let N=this.gente[L.de];return N&&new O(N.w.position.x+N.dir[0]*1.32,N.p.alto*.86,N.w.position.z+N.dir[1]*1.32)},L=>{let N=this.gente[L.v],G=this.gente[L.de];if(!N)return this.punto(L);let B=N.w.position.clone(),z=G?B.clone().sub(G.w.position).setY(0).normalize():new O(-N.dir[0],0,-N.dir[1]);return B.addScaledVector(z,.55).setY(B.y+.45)}),m(D,E),this.st.dentro&&(D.p.x=Gi(D.p.x,-3.4,3.4),D.p.z=Math.min(D.p.z,8)),r||(D.p.y=Math.max(D.p.y,.12)),D},T=({p:E,a:D})=>{let L=this.sc.fog;L&&s.lugar==="pueblo"&&s.clima!=="niebla"&&(this.fo_??=L.density,L.density=this.fo_*Math.min(1,Math.max(.3,11/E.distanceTo(D)))),t.position.copy(E),t.up.set(0,1,0),t.lookAt(D)},{p:y,a:v,P:S,q:C,mezcla:M}=b(e),w=b(e-.016),R=u;this.vista=()=>{T(w),t.updateMatrixWorld();let E=t.projectionMatrix.clone().multiply(t.matrixWorldInverse);return T({p:y,a:v}),t.updateMatrixWorld(),E};for(let E of this.gente)if(E.p.plano){let D=Math.atan2(y.x-E.w.position.x,y.z-E.w.position.z),L=st(D)*E.dir[0]+Wn(D)*E.dir[1]<-.5;E.p.g.rotation.order="YXZ",E.p.g.rotation.y=D+(L?ns:0)-E.w.rotation.y}if(this.prisa=Math.max(y.distanceTo(w.p)/Math.max(.6,y.distanceTo(S)),v.clone().sub(y).angleTo(w.a.clone().sub(w.p))),t.fov=f,t.aspect=this.asp,T({p:y,a:v}),s.encima){let E=1e3*this.asp;this.asp>1.05?t.setViewOffset(E,1e3,-.235*E,0,E,1e3):t.setViewOffset(E,1e3,0,-240,E,1e3)}else t.clearViewOffset();return t.near=.08,t.far=260,t.updateProjectionMatrix(),this.marco?.pon(t,e),this.cu.position.copy(y),this.relleno&&(this.relleno.position.copy(y).setY(y.y+.6),this.relleno.target.position.copy(v)),this.sol.position.set(a.x+this.lp[0],this.lp[1],a.z+this.lp[2]),this.sol.target.position.set(a.x,0,a.z),{foco:y.distanceTo(S.clone().setY(S.y+R*.6)),nitido:s.dibujo==="cine"||s.dibujo==="macro"?1:s.dibujo==="realista"?.55:(M?cc(ah[M[0]]??.15,ah[M[1]]??.15,M[2]):ah[C]??.15)*.85,destello:_}}punto(e){let t=this.gente[e.que==="cristal"?e.de:e.v],i=t?.w.position??this.cosas[0]?.w.position??new O(0,1,0),s=this.gente[e.de]?.w.position;if(!t)return i.clone().setY(i.y+.8);let r=i.clone();if(r.y+=t.p.alto*(e.zona==="cuerpo"?.56:.85),e.que==="cristal")return r;let o=s?s.clone().sub(i).setY(0).normalize():new O(t.dir[0],0,t.dir[1]);return r.addScaledVector(o,.17)}radio(e){for(let t of this.G.L){if(t.que!=="radiografia")continue;let i=this.gente[t.v];if(!i?.p.e)continue;let s=e-t.cuando,r=s>-.02&&s<t.h+t.l+.06;if(i.hueso||(i.hueso=Mp(i.p.e,i.p.K),i.azul=new tn({color:"#0f4fc4"})),r!==!!i.radio&&(i.radio=r,i.p.g.traverse(o=>{!o.isMesh||o.userData.hueso||(r?(o.userData.suyo=o.material,o.material=i.azul,(o.userData.suyo.transparent||o.userData.bulto)&&(o.userData.veia=o.visible,o.visible=!1)):o.userData.suyo&&(o.material=o.userData.suyo,o.userData.veia!=null&&(o.visible=o.userData.veia),delete o.userData.suyo,delete o.userData.veia))})),i.hueso(r,t.zona,e),r)break}}fuera(){this.env?.dispose(),this.sc.traverse(e=>{e.geometry?.dispose(),e.dispose?.();for(let t of[e.material].flat())t?.dispose()})}},fh=class{constructor(){let e=this.r=new Ql({canvas:new OffscreenCanvas(16,16),antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Bs,e.outputColorSpace=Cs,e.toneMapping=ci;let t=this.pm=new Lr(e);this.amb=t.fromScene(new nc,.04).texture,this.cam=new Pn,this.ya=new Map,this.sq=new ls,this.qc=new Os(-1,1,1,-1,0,1),this.tri=new $e(new Pt(2,2)),this.tri.frustumCulled=!1,this.sq.add(this.tri);let i=(s,r)=>new zn({vertexShader:fv,fragmentShader:s,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(r).map(([o,a])=>[o,{value:a}]))});this.mb=i(dv,{a:null,d:new se,corte:0}),this.mf=i(mv,{a:null,b:null,g:null,n:null,z:null,px:new se,modo:0,quieto:1,foco:5,nitido:0,cerca:.08,lejos:260,exp_:1,t:0,destello:0,impacto:0,rayos:0,gris:0,bloom:.5,luzc:new ve("#fffdf4")}),this.mn=new Sr,this.me=i(pv,{a:null,z:null,inv:new Rt,antes:new Rt})}medida(e,t){if(this.W===e&&this.H===t)return;this.W=e,this.H=t,this.r.setSize(e,t,!1);for(let r of["A","N","E","b1","b2","g1","g2"])this[r]?.dispose();let i={type:Jn};this.A=new hn(e,t,{...i,samples:4,depthTexture:new bi(e,t,$n)}),this.N=new hn(e,t,{samples:4}),this.E=new hn(e,t,i);let s=r=>[Math.max(8,e/r|0),Math.max(8,t/r|0)];this.b1=new hn(...s(5),i),this.b2=new hn(...s(5),i),this.g1=new hn(...s(2.5),i),this.g2=new hn(...s(2.5),i)}pasa(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.sq,this.qc)}pinta(e,t,i,s){let r=s.width,o=s.height,a=JSON.stringify([e,t,+(r/o).toFixed(3)]);this.medida(r,o);let l=this.ya.get(a);if(l)this.ya.delete(a);else{if(l=new hh(e,t,r/o),l.sc.environment=this.amb,yv(l.sc,e.dibujo,e.hora==="noche"||e.clima==="lluvia"||l.st.dentro,!!l.st.dentro),e.dibujo==="realista"&&!l.st.estudio){for(let b of l.gente)b.w.visible=!1;l.env=this.pm.fromScene(l.sc,.012,.1,200,{position:new O(0,1.4,1)});for(let b of l.gente)b.w.visible=!0;l.sc.environment=l.env.texture,l.sc.environmentIntensity=l.st.dentro?.9:.8}if(this.ya.size>9){let[b,T]=this.ya.entries().next().value;T.fuera(),this.ya.delete(b)}}this.ya.set(a,l);let c=this.r,u=l.pon(lh[e.dibujo]?Math.floor(Gi(i,0,t)*lh[e.dibujo]+.001)/lh[e.dibujo]:Gi(i,0,t),this.cam),h=(l.radio(i),gv[e.dibujo]??0),d=this.mf.uniforms,f=bp(l.G,i),p=xv.includes(h);if(c.setClearColor("#000000",1),c.setRenderTarget(this.A),c.render(l.sc,this.cam),p){let b=[];l.sc.traverse(y=>{y.visible&&(y.userData.hierba||y.userData.adorno||y.userData.cielo)&&(y.visible=!1,b.push(y))});let T=l.sc.fog;l.sc.fog=null,l.sc.overrideMaterial=h===22?this.mf_??=new Sr({flatShading:!0}):this.mn,c.shadowMap.autoUpdate=!1,c.setRenderTarget(this.N),c.render(l.sc,this.cam),c.shadowMap.autoUpdate=!0,l.sc.overrideMaterial=null,l.sc.fog=T,b.forEach(y=>{y.visible=!0})}let x=this.mb.uniforms,g=(b,T,y,v,S)=>{x.a.value=b.texture,x.corte.value=v,x.d.value.set(S/T.width,0),this.pasa(this.mb,T),x.a.value=T.texture,x.corte.value=0,x.d.value.set(0,S/T.height),this.pasa(this.mb,y)},m=this.A,_=l.prisa;if(_>.0025){let b=this.me.uniforms;b.antes.value.copy(l.vista()),b.inv.value.copy(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse).invert(),b.a.value=this.A.texture,b.z.value=this.A.depthTexture,this.pasa(this.me,m=this.E)}d.quieto.value=1-Xo((_-.01)/.05),g(m,this.b1,this.b2,1.7,1.5),g(m,this.g1,this.g2,0,.95),d.a.value=m.texture,d.z.value=this.A.depthTexture,d.b.value=this.b2.texture,d.g.value=this.g2.texture,d.n.value=this.N.texture,d.px.value.set(1/r,1/o),d.modo.value=h,d.foco.value=u.foco,d.nitido.value=e.encima?.7:u.nitido,d.t.value=i,d.destello.value=u.destello,d.impacto.value=f.impacto,d.rayos.value=f.rayos,d.gris.value=e.gris?.94:0,d.exp_.value=(uv[e.hora]??1)*(l.st.dentro?.95:l.st.dura||l.st.estudio?.8:1)*(e.hora==="noche"?1.75:.8),d.bloom.value=e.hora==="noche"||l.st.colorLuz?.6:.24,this.pasa(this.mf,null);let A=s.getContext("2d");A.drawImage(c.domElement,0,0),hp(A,r,o,i,t,e,l,this.cam),l.G.L.length&&Sp(A,r,o,i,l.G,b=>{if(b.que==="cristal")return[.5,.43];let T=l.punto(b).project(this.cam);return T.z<1&&[T.x*.5+.5,.5-T.y*.5]},["goma","archivo","grabado","sombras"].includes(e.dibujo))}},Sv,lM=()=>Sv??=new fh;export{fh as Mundo,lM as motor};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
