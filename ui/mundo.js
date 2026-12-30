var cf=0,jc=1,uf=2;var Bs=1,hf=2,Ar=3,ps=0,pn=1,Ft=2,zs=0,Er=1,Ao=2,Kc=3,Qc=4,ff=5;var Gs=100,df=101,pf=102,mf=103,gf=104,xf=200,vf=201,_f=202,yf=203,eu=204,tu=205,bf=206,Mf=207,Sf=208,Tf=209,wf=210,Af=211,Ef=212,Cf=213,Rf=214,Aa=0,Ea=1,Ca=2,pr=3,Ra=4,Pa=5,Ia=6,La=7,cl=0,Pf=1,If=2,ci=0,nu=1,iu=2,su=3,ru=4,ou=5,au=6,lu=7;var cu=300,Ji=301,ms=302,Eo=303,Co=304,Ln=1e3,Ii=1001,Da=1002,$t=1003,ul=1004;var uu=1005;var On=1006,Lf=1007;var ks=1008;var kn=1009,hu=1010,fu=1011,Cr=1012,hl=1013,$n=1014,Vn=1015,Jn=1016,fl=1017,dl=1018,Vs=1020,du=35902,pu=35899,mu=1021,gu=1022,Ti=1023,Di=1026,Fi=1027,pl=1028,ml=1029,gs=1030,gl=1031;var xl=1033,Ro=33776,Po=33777,Io=33778,Lo=33779,vl=35840,_l=35841,yl=35842,bl=35843,Ml=36196,Sl=37492,Tl=37496,wl=37488,Al=37489,Do=37490,El=37491,Cl=37808,Rl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,Gl=37820,kl=37821,Vl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,No=36285,Yl=36286;var to=2300,Na=2301,Ta=2302,Gc=2303,kc=2400,Vc=2401,Hc=2402;var Df=3200;var Rr=0,Nf=1,ji="",Ut="srgb",Cs="srgb-linear",no="linear",zt="srgb";var wa=7680;var Uf=519,Ff=512,Of=513,Bf=514,xu=515,zf=516,Gf=517,vu=518,_u=519,kf=35044;var yu="300 es",si=2e3,mr=2001;function Np(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);function Fp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vf(){let n=io("canvas");return n.style.display="block",n}var Th={},gr=null;function bu(...n){let e="THREE."+n.shift();gr?gr("log",e,...n):console.log(e,...n)}function Hf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=Hf(n);let e="THREE."+n.shift();if(gr)gr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ot(...n){n=Hf(n);let e="THREE."+n.shift();if(gr)gr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ri(...n){let e=n.join(" ");e in Th||(Th[e]=!0,rt(...n))}function Wf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Xf={[Aa]:Aa,[Ca]:Ia,[Ra]:Ra,[pr]:Pa,[Ea]:Ea,[Ia]:Ca,[La]:La,[Pa]:pr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,Ua=180/Math.PI;function Pr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Op(n,e){return(n%e+e)%e}function dc(n,e,t){return(1-t)*n+t*e}function Zl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Mu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function zp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);m=Math.sin(m*_)/A,a=Math.sin(a*_)/A,l=l*m+d*a,c=c*m+f*a,u=u*m+p*a,h=h*m+x*a}else{l=l*m+d*a,c=c*m+f*a,u=u*m+p*a,h=h*m+x*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new O,wh=new oi,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],A=s[4],y=s[7],T=s[2],b=s[5],v=s[8];return r[0]=o*x+a*_+l*T,r[3]=o*g+a*A+l*b,r[6]=o*m+a*y+l*v,r[1]=c*x+u*_+h*T,r[4]=c*g+u*A+h*b,r[7]=c*m+u*y+h*v,r[2]=d*x+f*_+p*T,r[5]=d*g+f*A+p*b,r[8]=d*m+f*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mc=new ut,Ah=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let n={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cs]:{primaries:e,whitePoint:i,transfer:no,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var At=Gp();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qs,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=io("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kp=0,xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Vp=0,xc=new O,Bn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=On,o=ks,a=Ti,l=kn,c=n.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Pr(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=cu;Bn.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=vt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,y=(f+1)/2,T=(m+1)/2,b=(u+d)/4,v=(h+x)/4,S=(p+g)/4;return A>y&&A>T?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=b/i,r=v/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Oa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},so=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,x,g)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hp,e,Wp)}lookAt(e,t,i){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ss.crossVectors(i,Xn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ss.crossVectors(i,Xn)),ss.normalize(),Zo.crossVectors(Xn,ss),s[0]=ss.x,s[4]=Zo.x,s[8]=Xn.x,s[1]=ss.y,s[5]=Zo.y,s[9]=Xn.y,s[2]=ss.z,s[6]=Zo.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],A=i[7],y=i[11],T=i[15],b=s[0],v=s[4],S=s[8],E=s[12],M=s[1],w=s[5],C=s[9],F=s[13],R=s[2],L=s[6],D=s[10],B=s[14],z=s[3],G=s[7],V=s[11],q=s[15];return r[0]=o*b+a*M+l*R+c*z,r[4]=o*v+a*w+l*L+c*G,r[8]=o*S+a*C+l*D+c*V,r[12]=o*E+a*F+l*B+c*q,r[1]=u*b+h*M+d*R+f*z,r[5]=u*v+h*w+d*L+f*G,r[9]=u*S+h*C+d*D+f*V,r[13]=u*E+h*F+d*B+f*q,r[2]=p*b+x*M+g*R+m*z,r[6]=p*v+x*w+g*L+m*G,r[10]=p*S+x*C+g*D+m*V,r[14]=p*E+x*F+g*B+m*q,r[3]=_*b+A*M+y*R+T*z,r[7]=_*v+A*w+y*L+T*G,r[11]=_*S+A*C+y*D+T*V,r[15]=_*E+A*F+y*B+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*f-c*d,A=a*f-c*h,y=a*d-l*h,T=o*f-c*u,b=o*d-l*u,v=o*h-a*u;return t*(x*_-g*A+m*y)-i*(p*_-g*T+m*b)+s*(p*A-x*T+m*v)-r*(p*y-x*b+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*a-i*o,A=t*l-s*o,y=t*c-r*o,T=i*l-s*a,b=i*c-r*a,v=s*c-r*l,S=u*x-h*p,E=u*g-d*p,M=u*m-f*p,w=h*g-d*x,C=h*m-f*x,F=d*m-f*g,R=_*F-A*C+y*w+T*M-b*E+v*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return e[0]=(a*F-l*C+c*w)*L,e[1]=(s*C-i*F-r*w)*L,e[2]=(x*v-g*b+m*T)*L,e[3]=(d*b-h*v-f*T)*L,e[4]=(l*M-o*F-c*E)*L,e[5]=(t*F-s*M+r*E)*L,e[6]=(g*y-p*v-m*A)*L,e[7]=(u*v-d*y+f*A)*L,e[8]=(o*C-a*M+c*S)*L,e[9]=(i*M-t*C-r*S)*L,e[10]=(p*b-x*y+m*_)*L,e[11]=(h*y-u*b-f*_)*L,e[12]=(a*E-o*w-l*S)*L,e[13]=(t*w-i*E+s*S)*L,e[14]=(x*A-p*T-g*_)*L,e[15]=(u*T-h*A+d*_)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,g=o*h,m=a*h,_=l*c,A=l*u,y=l*h,T=i.x,b=i.y,v=i.z;return s[0]=(1-(x+m))*T,s[1]=(f+y)*T,s[2]=(p-A)*T,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+m))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(p+A)*v,s[9]=(g-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=er.set(s[0],s[1],s[2]).length(),a=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,u=1/a,h=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=si,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===si)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===mr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=si,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===si)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===mr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},er=new O,mi=new Rt,Hp=new O(0,0,0),Wp=new O(1,1,1),ss=new O,Zo=new O,Xn=new O,Ch=new Rt,Rh=new oi,Ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Ph=new O,tr=new oi,Vi=new Rt,$o=new O,Xr=new O,qp=new O,Yp=new oi,Ih=new O(1,0,0),Lh=new O(0,1,0),Dh=new O(0,0,1),Nh={type:"added"},Zp={type:"removed"},nr={type:"childadded",child:null},vc={type:"childremoved",child:null},_c=!0,yc=!0,Jt=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Ui,i=new oi,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ut}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=_c,this.matrixWorldAutoUpdate=yc,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$o.copy(e):$o.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Xr,$o,this.up):Vi.lookAt($o,Xr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Vi),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nh),nr.child=e,this.dispatchEvent(nr),nr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nh),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc=e}};Jt.DEFAULT_UP=new O(0,1,0);var $=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($p)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function bc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=Op(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=bc(o,r,e+1/3),this.g=bc(o,r,e),this.b=bc(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return At.workingToColorSpace(Rn.copy(this),e),Math.round(vt(Rn.r*255,0,255))*65536+Math.round(vt(Rn.g*255,0,255))*256+Math.round(vt(Rn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Rn.copy(this),t);let i=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Ut){At.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,i=Rn.g,s=Rn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Ss),gi.s===0&&(gi.h=Ss.h),Ss.s===0&&(Ss.h=gi.h);let i=dc(gi.h,Ss.h,t),s=dc(gi.s,Ss.s,t),r=dc(gi.l,Ss.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new ve;ve.NAMES=qf;var _r=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ls=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new O,Hi=new O,Mc=new O,Wi=new O,ir=new O,sr=new O,Uh=new O,Sc=new O,Tc=new O,wc=new O,Ac=new Yt,Ec=new Yt,Cc=new Yt,oo=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),Hi.subVectors(i,t),Mc.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(Hi),l=xi.dot(Mc),c=Hi.dot(Hi),u=Hi.dot(Mc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ac.setScalar(0),Ec.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Cc,r.z),o}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),Hi.subVectors(e,t),xi.cross(Hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),xi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,i),sr.subVectors(r,i),Sc.subVectors(e,i);let l=ir.dot(Sc),c=sr.dot(Sc);if(l<=0&&c<=0)return t.copy(i);Tc.subVectors(e,s);let u=ir.dot(Tc),h=sr.dot(Tc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(ir,o);wc.subVectors(e,r);let f=ir.dot(wc),p=sr.dot(wc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(sr,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Uh.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Uh,a);let m=1/(g+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qr),jo.subVectors(this.max,qr),rr.subVectors(e.a,qr),or.subVectors(e.b,qr),ar.subVectors(e.c,qr),!Rc(Jp,rr,or,ar,jo)))return!1;rs.subVectors(or,rr),os.subVectors(ar,or),Ts.subVectors(rr,ar);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ts.z,Ts.y,rs.z,0,-rs.x,os.z,0,-os.x,Ts.z,0,-Ts.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ts.y,Ts.x,0];return Rc(t,rr,or,ar,jo)?(Ko.crossVectors(rs,os),t=[Ko.x,Ko.y,Ko.z],Rc(t,rr,or,ar,jo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new O,new O,new O,new O,new O,new O,new O,new O],vi=new O,Jo=new ai,rr=new O,or=new O,ar=new O,rs=new O,os=new O,Ts=new O,qr=new O,jo=new O,Ko=new O,ws=new O,Jp=[1,0,0,0,1,0,0,0,1];function Rc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ws.fromArray(n,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),u=i.dot(ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var gn=new O,Qo=new se,jp=0,In=class extends Ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kf,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?Mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zp(e,this.array)}};var Rs=class extends In{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ps=class extends In{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends In{constructor(e,t,i){super(new Float32Array(e),t,i)}},Kp=new ai,Yr=new O,Pc=new O,Zi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Pc)),this.expandByPoint(Yr.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qp=0,ii=new Rt,Ic=new Jt,lr=new O,qn=new ai,Zr=new ai,Ri=new O,ea=new O,ta=new O,Vt=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Np(e)?Ps:Rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,qn.min),ta.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(ta)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(ea.addVectors(qn.min,Zr.min),ta.addVectors(qn.max,Zr.max),qn.expandByPoint(ea),qn.expandByPoint(ta)):(qn.expandByPoint(Zr.min),qn.expandByPoint(Zr.max))}qn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ri.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(e,c),Ri.add(lr)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new O,l[E]=new O;let u=new O,h=new O,d=new O,f=new se,p=new se,x=new se,g=new O,m=new O;function _(E,M,w){c[E]=c[M]=c[w]=1,u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,w),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,w),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(C),a[E].add(g),a[M].add(g),a[w].add(g),l[E].add(m),l[M].add(m),l[w].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,M=A.length;E<M;++E){let w=A[E],C=w.start,F=w.count;for(let R=C,L=Math.min(e.count,C+F);R<L;R+=3)_(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new O,T=new O,b=new O,v=new O;function S(E){b.fromBufferAttribute(s,E),v.copy(b);let M=a[E];y.copy(M),y.sub(b.multiplyScalar(b.dot(M))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),T.crossVectors(v,M);let C=T.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,C)}for(let E=0,M=i.count;E<M;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new In(d,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new O,em=new O,tm=new ut,_i=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Lc.subVectors(i,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tm.getNormalMatrix(e),s=this.coplanarPoint(Lc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nm=0,yi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=Er,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=tu,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=new O,Dc=new O,na=new O,ia=new O,ao=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Dc.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),ia.copy(this.origin).sub(Dc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(na),a=ia.dot(this.direction),l=-ia.dot(na),c=ia.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Dc).addScaledVector(na,d),f}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=i.x-o.x,_=i.y-o.y,A=i.z-o.z,y=Math.abs(l),T=Math.abs(c),b=Math.abs(u),v,S,E,M,w,C,F,R,L,D,B,z;if(y>=T&&y>=b?(E=l,C=h,L=p,z=m,l>=0?(v=c,S=u,M=d,w=f,F=x,R=g,D=_,B=A):(v=u,S=c,M=f,w=d,F=g,R=x,D=A,B=_)):T>=b?(E=c,C=d,L=x,z=_,c>=0?(v=u,S=l,M=f,w=h,F=g,R=p,D=A,B=m):(v=l,S=u,M=h,w=f,F=p,R=g,D=m,B=A)):(E=u,C=f,L=g,z=A,u>=0?(v=l,S=c,M=h,w=d,F=p,R=x,D=m,B=_):(v=c,S=l,M=d,w=h,F=x,R=p,D=_,B=m)),E===0)return null;let G=v/E,V=S/E,q=1/E,ue=M-G*C,Pe=w-V*C,J=F-G*L,fe=R-V*L,be=D-G*z,qe=B-V*z,he=be*fe-qe*J,Ae=ue*qe-Pe*be,Wt=J*Pe-fe*ue;if(s){if(he<0||Ae<0||Wt<0)return null}else if((he<0||Ae<0||Wt<0)&&(he>0||Ae>0||Wt>0))return null;let et=he+Ae+Wt;if(et===0)return null;let He=q*(he*C+Ae*L+Wt*z);return(et>0?He<0:He>0)?null:this.at(He/et,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fh=new Rt,As=new ao,sa=new Zi,Oh=new O,ra=new O,oa=new O,aa=new O,Bh=new O,zh=new O,Gh=new O,la=new se,ca=new se,ua=new se,Nc=new Yt,ha=new Yt,kh=new O,fa=new O,Je=class extends Jt{constructor(e=new Vt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ha.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Nc.fromBufferAttribute(o[c],t),a?ha.addScaledVector(Nc,h):ha.addScaledVector(Nc.sub(i),h))}i.add(ha)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(sa.containsPoint(As.origin)===!1&&(As.intersectSphere(sa,Oh)===null||As.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Fh.copy(r).invert(),As.copy(e.ray).applyMatrix4(Fh),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,T=A;y<T;y+=3){let b=a.getX(y),v=a.getX(y+1),S=a.getX(y+2);s=da(this,m,e,i,c,u,h,b,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),A=a.getX(g+1),y=a.getX(g+2);s=da(this,o,e,i,c,u,h,_,A,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,T=A;y<T;y+=3){let b=y,v=y+1,S=y+2;s=da(this,m,e,i,c,u,h,b,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,A=g+1,y=g+2;s=da(this,o,e,i,c,u,h,_,A,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function im(n,e,t,i,s,r,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ps,a),l===null)return null;fa.copy(a),fa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:n}}function da(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,ra),n.getVertexAttribute("position",l,oa),n.getVertexAttribute("position",c,aa);let u=im(n,e,t,i,ra,oa,aa,kh);if(u){let h=new O;oo.getBarycoord(kh,ra,oa,aa,h),s&&(n.getVertexAttribute("uv",a,la),n.getVertexAttribute("uv",l,ca),n.getVertexAttribute("uv",c,ua),u.uv=new se().addScaledVector(la,h.x).addScaledVector(ca,h.y).addScaledVector(ua,h.z)),r&&(n.getVertexAttribute("uv1",a,la),n.getVertexAttribute("uv1",l,ca),n.getVertexAttribute("uv1",c,ua),u.uv1=new se().addScaledVector(la,h.x).addScaledVector(ca,h.y).addScaledVector(ua,h.z)),o&&(n.getVertexAttribute("normal",a,Bh),n.getVertexAttribute("normal",l,zh),n.getVertexAttribute("normal",c,Gh),u.normal=new O().addScaledVector(Bh,h.x).addScaledVector(zh,h.y).addScaledVector(Gh,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};oo.getNormal(ra,oa,aa,d.normal),u.face=d,u.barycoord=h}return u}var Is=class extends Bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=$t,u=$t,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends In{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Rt,Vh=new Rt,pa=[],Hh=new ai,sm=new Rt,$r=new Je,Jr=new Zi,Dn=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),Hh.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),Jr.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Vh.multiplyMatrices(i,cr),$r.matrixWorld=Vh,$r.raycast(e,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,t.push(l)}pa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,pl,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new Zi,rm=new se(.5,.5),ma=new O,cs=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],A=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,m-p,T-_).normalize(),s[1].setComponents(c+o,f+u,m+p,T+_).normalize(),s[2].setComponents(c+a,f+h,m+x,T+A).normalize(),s[3].setComponents(c-a,f-h,m-x,T-A).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,T-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,T-y).normalize(),t===si)s[5].setComponents(c+l,f+d,m+g,T+y).normalize();else if(t===mr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=rm.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wh=new Rt,za=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(Wh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var lo=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new O,ka=new O,Xh=new Rt,jr=new ao,ga=new Zi,Uc=new O,qh=new O,Va=class extends Jt{constructor(e=new Vt,t=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),ka.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ga.distanceTo(ka);e.setAttribute("lineDistance",new Qe(i,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Xh.copy(s).invert(),jr.copy(e.ray).applyMatrix4(Xh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),A=xa(this,e,jr,l,m,_,x);A&&t.push(A)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=xa(this,e,jr,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=xa(this,e,jr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=xa(this,e,jr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),ka.fromBufferAttribute(a,r),t.distanceSqToSegment(Ga,ka,Uc,qh)>i)return;Uc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Uc);if(!(c<e.near||c>e.far))return{distance:c,point:qh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Yh=new O,Zh=new O,Ha=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Yh.fromBufferAttribute(t,s),Zh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Yh.distanceTo(Zh);e.setAttribute("lineDistance",new Qe(i,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var co=class extends Bn{constructor(e=[],t=Ji,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fn=class extends Bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Bn{constructor(e,t,i=$n,s,r,o,a=$t,l=$t,c,u=Di,h=1){if(u!==Di&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uo=class extends bi{constructor(e,t=$n,i=Ji,s,r,o=$t,a=$t,l,c=Di){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ho=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lt=class n extends Vt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function p(x,g,m,_,A,y,T,b,v,S,E){let M=y/v,w=T/S,C=y/2,F=T/2,R=b/2,L=v+1,D=S+1,B=0,z=0,G=new O;for(let V=0;V<D;V++){let q=V*w-F;for(let ue=0;ue<L;ue++){let Pe=ue*M-C;G[x]=Pe*_,G[g]=q*A,G[m]=R,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=b>0?1:-1,u.push(G.x,G.y,G.z),h.push(ue/v),h.push(1-V/S),B+=1}}for(let V=0;V<S;V++)for(let q=0;q<v;q++){let ue=d+q+L*V,Pe=d+q+L*(V+1),J=d+(q+1)+L*(V+1),fe=d+(q+1)+L*V;l.push(ue,Pe,fe),l.push(Pe,J,fe),z+=6}a.addGroup(f,z,E),f+=z,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qt=class n extends Vt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=i*2+r,x=s+1,g=new O,m=new O;for(let _=0;_<=p;_++){let A=0,y=0,T=0,b=0;if(_<=i){let E=_/i,M=E*Math.PI/2;y=-u-e*Math.cos(M),T=e*Math.sin(M),b=-e*Math.cos(M),A=E*h}else if(_<=i+r){let E=(_-i)/r;y=-u+E*t,T=e,b=0,A=h+E*d}else{let E=(_-i-r)/i,M=E*Math.PI/2;y=u+e*Math.sin(M),T=e*Math.cos(M),b=e*Math.sin(M),A=h+d+E*h}let v=Math.max(0,Math.min(1,A/f)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let E=0;E<=s;E++){let M=E/s,w=M*Math.PI*2,C=Math.sin(w),F=Math.cos(w);m.x=-T*F,m.y=y,m.z=T*C,a.push(m.x,m.y,m.z),g.set(-T*F,b,T*C),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+S,v)}if(_>0){let E=(_-1)*x;for(let M=0;M<s;M++){let w=E+M,C=E+M+1,F=_*x+M,R=_*x+M+1;o.push(w,C,F),o.push(C,R,F)}}}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Mi=class n extends Vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,u=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ze=class n extends Vt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=i/2,m=0;_(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function _(){let y=new O,T=new O,b=0,v=(t-e)/i;for(let S=0;S<=r;S++){let E=[],M=S/r,w=M*(t-e)+e;for(let C=0;C<=s;C++){let F=C/s,R=F*l+a,L=Math.sin(R),D=Math.cos(R);T.x=w*L,T.y=-M*i+g,T.z=w*D,h.push(T.x,T.y,T.z),y.set(L,v,D).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-M),E.push(p++)}x.push(E)}for(let S=0;S<s;S++)for(let E=0;E<r;E++){let M=x[E][S],w=x[E+1][S],C=x[E+1][S+1],F=x[E][S+1];(e>0||E!==0)&&(u.push(M,w,F),b+=3),(t>0||E!==r-1)&&(u.push(w,C,F),b+=3)}c.addGroup(m,b,0),m+=b}function A(y){let T=p,b=new se,v=new O,S=0,E=y===!0?e:t,M=y===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let w=p;for(let C=0;C<=s;C++){let R=C/s*l+a,L=Math.cos(R),D=Math.sin(R);v.x=E*D,v.y=g*M,v.z=E*L,h.push(v.x,v.y,v.z),d.push(0,M,0),b.x=L*.5+.5,b.y=D*.5*M+.5,f.push(b.x,b.y),p++}for(let C=0;C<s;C++){let F=T+C,R=w+C;y===!0?u.push(R,R+1,F):u.push(R+1,R,F),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gt=class n extends ze{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fo=class n extends Vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let A=new O,y=new O,T=new O;for(let b=0;b<t.length;b+=3)f(t[b+0],A),f(t[b+1],y),f(t[b+2],T),l(A,y,T,_)}function l(_,A,y,T){let b=T+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let E=_.clone().lerp(y,S/b),M=A.clone().lerp(y,S/b),w=b-S;for(let C=0;C<=w;C++)C===0&&S===b?v[S][C]=E:v[S][C]=E.clone().lerp(M,C/w)}for(let S=0;S<b;S++)for(let E=0;E<2*(b-S)-1;E++){let M=Math.floor(E/2);E%2===0?(d(v[S][M+1]),d(v[S+1][M]),d(v[S][M])):(d(v[S][M+1]),d(v[S+1][M+1]),d(v[S+1][M]))}}function c(_){let A=new O;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(_),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function u(){let _=new O;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let y=g(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;o.push(y,1-T)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let A=o[_+0],y=o[_+2],T=o[_+4],b=Math.max(A,y,T),v=Math.min(A,y,T);b>.9&&v<.1&&(A<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,A){let y=_*3;A.x=e[y+0],A.y=e[y+1],A.z=e[y+2]}function p(){let _=new O,A=new O,y=new O,T=new O,b=new se,v=new se,S=new se;for(let E=0,M=0;E<r.length;E+=9,M+=6){_.set(r[E+0],r[E+1],r[E+2]),A.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),b.set(o[M+0],o[M+1]),v.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),T.copy(_).add(A).add(y).divideScalar(3);let w=g(T);x(b,M+0,_,w),x(v,M+2,A,w),x(S,M+4,y,w)}}function x(_,A,y,T){T<0&&_.x===1&&(o[A]=_.x-1),y.x===0&&y.z===0&&(o[A]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ls=class n extends fo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Rt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(vt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(vt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends Yn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wa=class extends br{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var $h=new O,Jh=new O,Fc=new Su,Oc=new Su,Bc=new Su,xn=class extends Yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),c=Jh);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($h.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$h),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Fc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),Oc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),Bc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Oc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Bc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Fc.calc(l),Oc.calc(l),Bc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function om(n,e){let t=1-n;return t*t*e}function am(n,e){return 2*(1-n)*n*e}function lm(n,e){return n*n*e}function Qr(n,e,t,i){return om(n,e)+am(n,t)+lm(n,i)}function cm(n,e){let t=1-n;return t*t*t*e}function um(n,e){let t=1-n;return 3*t*t*n*e}function hm(n,e){return 3*(1-n)*n*n*e}function fm(n,e){return n*n*n*e}function eo(n,e,t,i,s){return cm(n,e)+um(n,t)+hm(n,i)+fm(n,s)}var po=class extends Yn{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Yn{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y),eo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mo=class extends Yn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Yn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Yn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$i=class extends Yn{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y),Qr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Si=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(jh(a,l.x,c.x,u.x,h.x),jh(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:xn,CubicBezierCurve:po,CubicBezierCurve3:Xa,EllipseCurve:br,LineCurve:mo,LineCurve3:qa,QuadraticBezierCurve:go,QuadraticBezierCurve3:$i,SplineCurve:Si}),Za=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ds=class extends Za{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new mo(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new go(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new po(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Si(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new br(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ht=class extends Ds{constructor(e){super(e),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ds().fromJSON(s))}return this}};function dm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Yf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=vm(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return xo(r,o,t,a,l,c,0),o}function Yf(n,e,t,i,s){let r;if(s===Rm(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Kh(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Kh(o/i|0,n[o],n[o+1],r);return r&&Mr(r,r.next)&&(_o(r),r=r.next),r}function Ns(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Mr(t,t.next)||rn(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Sm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?mm(n,i,s,r):pm(n)){e.push(l.i,n.i,c.i),_o(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=gm(Ns(n),e),xo(n,e,t,i,s,r,2)):o===2&&xm(n,e,t,i,s,r):xo(Ns(n),e,t,i,s,r,1);break}}}function pm(n){let e=n.prev,t=n,i=n.next;if(rn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Kr(s,a,r,l,o,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),m=Wc(f,p,e,t,i),_=Wc(x,g,e,t,i),A=n.prevZ,y=n.nextZ;for(;A&&A.z>=m&&y&&y.z<=_;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=g&&A!==s&&A!==o&&Kr(a,u,l,h,c,d,A.x,A.y)&&rn(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Kr(a,u,l,h,c,d,y.x,y.y)&&rn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=g&&A!==s&&A!==o&&Kr(a,u,l,h,c,d,A.x,A.y)&&rn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Kr(a,u,l,h,c,d,y.x,y.y)&&rn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Mr(i,s)&&$f(i,t,t.next,s)&&vo(i,s)&&vo(s,i)&&(e.push(i.i,t.i,s.i),_o(t),_o(t.next),t=n=s),t=t.next}while(t!==n);return Ns(t)}function xm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Am(o,a)){let l=Jf(o,a);o=Ns(o,o.next),l=Ns(l,l.next),xo(o,e,t,i,s,r,0),xo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function vm(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Yf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(wm(c))}s.sort(_m);for(let r=0;r<s.length;r++)t=ym(s[r],t);return t}function _m(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function ym(n,e){let t=bm(n,e);if(!t)return e;let i=Jf(t,n);return Ns(i,i.next),Ns(t,t.next)}function bm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Mr(n,t))return t;do{if(Mr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Zf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);vo(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Mm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Mm(n,e){return rn(n.prev,n,e.prev)<0&&rn(e.next,n,n.next)<0}function Sm(n,e,t,i){let s=n;do s.z===0&&(s.z=Wc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Wc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function wm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zf(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Kr(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Zf(n,e,t,i,s,r,o,a)}function Am(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Em(n,e)&&(vo(n,e)&&vo(e,n)&&Cm(n,e)&&(rn(n.prev,n,e.prev)||rn(n,e.prev,e))||Mr(n,e)&&rn(n.prev,n,n.next)>0&&rn(e.prev,e,e.next)>0)}function rn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Mr(n,e){return n.x===e.x&&n.y===e.y}function $f(n,e,t,i){let s=_a(rn(n,e,t)),r=_a(rn(n,e,i)),o=_a(rn(t,i,n)),a=_a(rn(t,i,e));return!!(s!==r&&o!==a||s===0&&va(n,t,e)||r===0&&va(n,i,e)||o===0&&va(t,n,i)||a===0&&va(t,e,i))}function va(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _a(n){return n>0?1:n<0?-1:0}function Em(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$f(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function vo(n,e){return rn(n.prev,n,n.next)<0?rn(n,e,n.next)>=0&&rn(n,n.prev,e)>=0:rn(n,e,n.prev)<0||rn(n,n.next,e)<0}function Cm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Jf(n,e){let t=Xc(n.i,n.x,n.y),i=Xc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Kh(n,e,t,i){let s=Xc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rm(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var qc=class{static triangulate(e,t,i=2){return dm(e,t,i)}},Li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Qh(e),ef(i,e);let o=e.length;t.forEach(Qh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ef(i,t[l]);let a=qc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ef(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Gn=class n extends Vt{constructor(e=new Ht([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Pm,A,y=!1,T,b,v,S;if(m){A=m.getSpacedPoints(u),y=!0,d=!1;let ce=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,ce),b=new O,v=new O,S=new O}d||(g=0,f=0,p=0,x=0);let E=a.extractPoints(c),M=E.shape,w=E.holes;!Li.isClockWise(M)&&(M=M.reverse());for(let ce=0,Te=w.length;ce<Te;ce++){let Me=w[ce];Li.isClockWise(Me)&&(w[ce]=Me.reverse())}function F(ce){let Me=10000000000000001e-36,Ve=ce[0];for(let Ce=1;Ce<=ce.length;Ce++){let ct=Ce%ce.length,$e=ce[ct],pt=$e.x-Ve.x,bt=$e.y-Ve.y,Ct=pt*pt+bt*bt,H=Math.max(Math.abs($e.x),Math.abs($e.y),Math.abs(Ve.x),Math.abs(Ve.y)),un=Me*H*H;if(Ct<=un){ce.splice(ct,1),Ce--;continue}Ve=$e}}F(M),w.forEach(F);let R=w.length,L=M;for(let ce=0;ce<R;ce++){let Te=w[ce];M=M.concat(Te)}function D(ce,Te,Me){return Te||ot("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(Te,Me)}let B=M.length;function z(ce,Te,Me){let Ve,Ce,ct,$e=ce.x-Te.x,pt=ce.y-Te.y,bt=Me.x-ce.x,Ct=Me.y-ce.y,H=$e*$e+pt*pt,un=$e*Ct-pt*bt;if(Math.abs(un)>Number.EPSILON){let j=Math.sqrt(H),ne=Math.sqrt(bt*bt+Ct*Ct),Y=Te.x-pt/j,ge=Te.y+$e/j,xe=Me.x-Ct/ne,Fe=Me.y+bt/ne,U=((xe-Y)*Ct-(Fe-ge)*bt)/($e*Ct-pt*bt);Ve=Y+$e*U-ce.x,Ce=ge+pt*U-ce.y;let P=Ve*Ve+Ce*Ce;if(P<=2)return new se(Ve,Ce);ct=Math.sqrt(P/2)}else{let j=!1;$e>Number.EPSILON?bt>Number.EPSILON&&(j=!0):$e<-Number.EPSILON?bt<-Number.EPSILON&&(j=!0):Math.sign(pt)===Math.sign(Ct)&&(j=!0),j?(Ve=-pt,Ce=$e,ct=Math.sqrt(H)):(Ve=$e,Ce=pt,ct=Math.sqrt(H/2))}return new se(Ve/ct,Ce/ct)}let G=[];for(let ce=0,Te=L.length,Me=Te-1,Ve=ce+1;ce<Te;ce++,Me++,Ve++)Me===Te&&(Me=0),Ve===Te&&(Ve=0),G[ce]=z(L[ce],L[Me],L[Ve]);let V=[],q,ue=G.concat();for(let ce=0,Te=R;ce<Te;ce++){let Me=w[ce];q=[];for(let Ve=0,Ce=Me.length,ct=Ce-1,$e=Ve+1;Ve<Ce;Ve++,ct++,$e++)ct===Ce&&(ct=0),$e===Ce&&($e=0),q[Ve]=z(Me[Ve],Me[ct],Me[$e]);V.push(q),ue=ue.concat(q)}let Pe;if(g===0)Pe=Li.triangulateShape(L,w);else{let ce=[],Te=[];for(let Me=0;Me<g;Me++){let Ve=Me/g,Ce=f*Math.cos(Ve*Math.PI/2),ct=p*Math.sin(Ve*Math.PI/2)+x;for(let $e=0,pt=L.length;$e<pt;$e++){let bt=D(L[$e],G[$e],ct);Ae(bt.x,bt.y,-Ce),Ve===0&&ce.push(bt)}for(let $e=0,pt=R;$e<pt;$e++){let bt=w[$e];q=V[$e];let Ct=[];for(let H=0,un=bt.length;H<un;H++){let j=D(bt[H],q[H],ct);Ae(j.x,j.y,-Ce),Ve===0&&Ct.push(j)}Ve===0&&Te.push(Ct)}}Pe=Li.triangulateShape(ce,Te)}let J=Pe.length,fe=p+x;for(let ce=0;ce<B;ce++){let Te=d?D(M[ce],ue[ce],fe):M[ce];y?(v.copy(T.normals[0]).multiplyScalar(Te.x),b.copy(T.binormals[0]).multiplyScalar(Te.y),S.copy(A[0]).add(v).add(b),Ae(S.x,S.y,S.z)):Ae(Te.x,Te.y,0)}for(let ce=1;ce<=u;ce++)for(let Te=0;Te<B;Te++){let Me=d?D(M[Te],ue[Te],fe):M[Te];y?(v.copy(T.normals[ce]).multiplyScalar(Me.x),b.copy(T.binormals[ce]).multiplyScalar(Me.y),S.copy(A[ce]).add(v).add(b),Ae(S.x,S.y,S.z)):Ae(Me.x,Me.y,h/u*ce)}for(let ce=g-1;ce>=0;ce--){let Te=ce/g,Me=f*Math.cos(Te*Math.PI/2),Ve=p*Math.sin(Te*Math.PI/2)+x;for(let Ce=0,ct=L.length;Ce<ct;Ce++){let $e=D(L[Ce],G[Ce],Ve);Ae($e.x,$e.y,h+Me)}for(let Ce=0,ct=w.length;Ce<ct;Ce++){let $e=w[Ce];q=V[Ce];for(let pt=0,bt=$e.length;pt<bt;pt++){let Ct=D($e[pt],q[pt],Ve);y?Ae(Ct.x,Ct.y+A[u-1].y,A[u-1].x+Me):Ae(Ct.x,Ct.y,h+Me)}}}be(),qe();function be(){let ce=s.length/3;if(d){let Te=0,Me=B*Te;for(let Ve=0;Ve<J;Ve++){let Ce=Pe[Ve];Wt(Ce[2]+Me,Ce[1]+Me,Ce[0]+Me)}Te=u+g*2,Me=B*Te;for(let Ve=0;Ve<J;Ve++){let Ce=Pe[Ve];Wt(Ce[0]+Me,Ce[1]+Me,Ce[2]+Me)}}else{for(let Te=0;Te<J;Te++){let Me=Pe[Te];Wt(Me[2],Me[1],Me[0])}for(let Te=0;Te<J;Te++){let Me=Pe[Te];Wt(Me[0]+B*u,Me[1]+B*u,Me[2]+B*u)}}i.addGroup(ce,s.length/3-ce,0)}function qe(){let ce=s.length/3,Te=0;he(L,Te),Te+=L.length;for(let Me=0,Ve=w.length;Me<Ve;Me++){let Ce=w[Me];he(Ce,Te),Te+=Ce.length}i.addGroup(ce,s.length/3-ce,1)}function he(ce,Te){let Me=ce.length;for(;--Me>=0;){let Ve=Me,Ce=Me-1;Ce<0&&(Ce=ce.length-1);for(let ct=0,$e=u+g*2;ct<$e;ct++){let pt=B*ct,bt=B*(ct+1),Ct=Te+Ve+pt,H=Te+Ce+pt,un=Te+Ce+bt,j=Te+Ve+bt;et(Ct,H,un,j)}}}function Ae(ce,Te,Me){l.push(ce),l.push(Te),l.push(Me)}function Wt(ce,Te,Me){He(ce),He(Te),He(Me);let Ve=s.length/3,Ce=_.generateTopUV(i,s,Ve-3,Ve-2,Ve-1);ft(Ce[0]),ft(Ce[1]),ft(Ce[2])}function et(ce,Te,Me,Ve){He(ce),He(Te),He(Ve),He(Te),He(Me),He(Ve);let Ce=s.length/3,ct=_.generateSideWallUV(i,s,Ce-6,Ce-3,Ce-2,Ce-1);ft(ct[0]),ft(ct[1]),ft(ct[3]),ft(ct[1]),ft(ct[2]),ft(ct[3])}function He(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function ft(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Im(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ya[s.type]().fromJSON(s)),new n(i,e.options)}},Pm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(d,1-p),new se(x,1-m)]:[new se(a,1-l),new se(u,1-h),new se(f,1-p),new se(g,1-m)]}};function Im(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var en=class n extends fo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Gt=class n extends Vt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new O,d=new se,f=new O,p=new O,x=new O,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let A=i+_*u*s,y=Math.sin(A),T=Math.cos(A);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*y,h.y=e[b].y,h.z=e[b].x*T,o.push(h.x,h.y,h.z),d.x=_/t,d.y=b/(e.length-1),a.push(d.x,d.y);let v=l[3*b+0]*y,S=l[3*b+1],E=l[3*b+0]*T;c.push(v,S,E)}}for(let _=0;_<t;_++)for(let A=0;A<e.length-1;A++){let y=A+_*e.length,T=y,b=y+e.length,v=y+e.length+1,S=y+1;r.push(T,b,S),r.push(v,S,b)}this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Pt=class n extends Vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*d-o;for(let A=0;A<c;A++){let y=A*h-r;p.push(y,-_,0),x.push(0,0,1),g.push(A/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let A=_+c*m,y=_+c*(m+1),T=_+1+c*(m+1),b=_+1+c*m;f.push(A,y,b),f.push(y,T,b)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Us=class n extends Vt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new O,p=new se;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let _=m+g,A=_,y=_+i+1,T=_+i+2,b=_+1;a.push(A,y,b),a.push(y,T,b)}}this.setIndex(a),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},li=class n extends Vt{constructor(e=new Ht([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(o,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;Li.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Li.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=Li.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],A=_[0]+h,y=_[1]+h,T=_[2]+h;i.push(A,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Lm(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Lm(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var _e=class n extends Vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,d=new O,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],A=m/i,y=o+A*a,T=e*Math.cos(y),b=Math.sqrt(e*e-T*T),v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let E=S/t,M=s+E*r;h.x=-b*Math.cos(M),h.y=T,h.z=b*Math.sin(M),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(E+v,1-A),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let A=u[m][_+1],y=u[m][_],T=u[m+1][_],b=u[m+1][_+1];(m!==0||o>0)&&f.push(A,y,b),(m!==i-1||l<Math.PI)&&f.push(y,T,b)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var it=class n extends Vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new O,f=new O,p=new O;for(let x=0;x<=i;x++){let g=o+x/i*a;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,A=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(m,_,y),l.push(_,A,y)}this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var dn=class n extends Vt{constructor(e=new $i(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new se,u=new O,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function x(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),_(),m()}function g(A){u=e.getPointAt(A/t,u);let y=o.normals[A],T=o.binormals[A];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,S=Math.sin(v),E=-Math.cos(v);l.x=E*y.x+S*T.x,l.y=E*y.y+S*T.y,l.z=E*y.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let A=1;A<=t;A++)for(let y=1;y<=s;y++){let T=(s+1)*(A-1)+(y-1),b=(s+1)*A+(y-1),v=(s+1)*A+y,S=(s+1)*(A-1)+y;p.push(T,b,S),p.push(b,v,S)}}function _(){for(let A=0;A<=t;A++)for(let y=0;y<=s;y++)c.x=A/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(tf(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(tf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=Hs(n[t]);for(let s in i)e[s]=i[s]}return e}function tf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Dm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var jf={clone:Hs,merge:Nn},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$a=class extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bn=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sr=class extends yi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},yo=class extends yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ja=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ur(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ya(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vc:r=e,a=2*t-i;break;case Hc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:o=e,l=2*i-t;break;case Hc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,A=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let T=0;T!==a;++T)r[T]=m*o[u+T]+_*o[c+T]+A*o[l+T]+y*o[h+T];return r}},Qa=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},el=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tl=class extends us{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=f*d+p*2,_=h[m],A=h[m+1],y=e*d+p*2,T=u[y],b=u[y+1],v=Om(i,t,_,T,s);r[p]=Kf(v,x,A,b,g)}return r}};function Kf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Fm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Om(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Kf(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Fm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ya(e.settings)&&(i.settings={inTangents:ur(e.settings.inTangents,Array),outTangents:ur(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break;case Gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ya(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ya(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Fp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function sf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Na;var hs=class extends Zn{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=to;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="color";var il=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="number";var sl=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)oi.slerpFlat(r,0,o,c-a,o,c,l);return r}},bo=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Zn{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=to;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};rl.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new ol,al=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mo=class extends Tr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zc=new Rt,rf=new O,of=new O,So=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(rf),of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(of),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ba=new O,Ma=new oi,Pi=new O,To=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ba,Ma,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ma,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ba,Ma,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ma,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new O,af=new se,lf=new se,Pn=class extends To{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,af,lf),t.subVectors(lf,af)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yc=class extends So{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},Fs=class extends Tr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Os=class extends To{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zc=class extends So{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hr=-90,fr=1,wr=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(hr,fr,e,t);s.layers=this.layers,this.add(s);let r=new Pn(hr,fr,e,t);r.layers=this.layers,this.add(r);let o=new Pn(hr,fr,e,t);o.layers=this.layers,this.add(o);let a=new Pn(hr,fr,e,t);a.layers=this.layers,this.add(a);let l=new Pn(hr,fr,e,t);l.layers=this.layers,this.add(l);let c=new Pn(hr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ll=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wu="\\[\\]\\.:\\/",Bm=new RegExp("["+wu+"]","g"),Au="[^"+wu+"]",zm="[^"+wu.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",Au),km=/(WCOD+)?/.source.replace("WCOD",zm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),Wm=new RegExp("^"+Gm+km+Vm+Hm+"$"),Xm=["material","materials","bones","map"],Sa=["__proto__","constructor","prototype"],$c=class{constructor(e,t,i){let s=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(e){let t=Wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sa.includes(i)||Sa.includes(t.objectIndex)||Sa.includes(s)||Sa.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=$c;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var Jc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var wo=class extends Ha{constructor(e=10,t=10,i=4473924,s=8947848){i=new ve(i),s=new ve(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=d===r?i:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new Vt;u.setAttribute("position",new Qe(l,3)),u.setAttribute("color",new Qe(c,3));let h=new lo({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Eu(n,e,t,i){let s=qm(i);switch(t){case mu:return n*e;case pl:return n*e/s.components*s.byteLength;case ml:return n*e/s.components*s.byteLength;case gs:return n*e*2/s.components*s.byteLength;case gl:return n*e*2/s.components*s.byteLength;case gu:return n*e*3/s.components*s.byteLength;case Ti:return n*e*4/s.components*s.byteLength;case xl:return n*e*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:case bl:return Math.max(n,16)*Math.max(e,8)/4;case vl:case yl:return Math.max(n,8)*Math.max(e,8)/2;case Ml:case Sl:case wl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Do:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Hl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xl:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case No:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qm(n){switch(n){case kn:case hu:return{byteLength:1,components:1};case Cr:case fu:case Jn:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case $n:case hl:case Vn:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bd(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function e0(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];n.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q0=`#ifdef USE_ANISOTROPY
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,Q0=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform float backgroundBlurriness;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,l1=`#define DISTANCE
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
}`,c1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,M1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,E1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,D1=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:u0,begin_vertex:h0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:y0,color_pars_fragment:b0,color_pars_vertex:M0,color_vertex:S0,common:T0,defaultnormal_vertex:w0,displacementmap_pars_vertex:A0,displacementmap_vertex:E0,emissivemap_fragment:C0,emissivemap_pars_fragment:R0,colorspace_fragment:P0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:N0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:q0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:z0,fog_pars_fragment:G0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:V0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:$0,lights_phong_pars_fragment:J0,lights_physical_fragment:j0,lights_physical_pars_fragment:K0,lights_fragment_begin:Q0,lights_fragment_maps:eg,lights_fragment_end:tg,lightprobes_pars_fragment:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:ug,metalnessmap_fragment:hg,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:vg,normal_fragment_maps:_g,normal_pars_fragment:yg,normal_pars_vertex:bg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Eg,opaque_fragment:Cg,packing:Rg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Gg,skinning_pars_vertex:kg,skinning_vertex:Vg,skinnormal_vertex:Hg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:$g,uv_pars_fragment:Jg,uv_pars_vertex:jg,uv_vertex:Kg,worldpos_vertex:Qg,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distance_vert:l1,distance_frag:c1,equirect_vert:u1,equirect_frag:h1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:_1,meshnormal_vert:y1,meshnormal_frag:b1,meshphong_vert:M1,meshphong_frag:S1,meshphysical_vert:T1,meshphysical_frag:w1,meshtoon_vert:A1,meshtoon_frag:E1,points_vert:C1,points_frag:R1,shadow_vert:P1,shadow_frag:I1,sprite_vert:L1,sprite_frag:D1},Oo=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new co(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:zs});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===ks&&(t.minFilter=On),new wr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},jl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wr(1,10,null),this._boxMesh=new Je(new Lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ji||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kl(n,e,t){return new Oo(n,{minFilter:ks,generateMipmaps:e,type:Jn,colorSpace:Cs,depthBuffer:t})}function Dr(n,e,t){return new zn({name:n,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:pn,blending:zs,depthTest:!1,depthWrite:!1})}function ed(n){return Dr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var N1=256,nd=256,U1=512,Pu=class{constructor(e){this._cubeMapGenerator=new jl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zl(6/r),16),N1),a=Math.min(2*o,nd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Kl(o,!1,!1),i.texture.minFilter=On);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=F1());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ji||e.mapping===ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Zl(s),nd),U1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function F1(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Bi={basic:{uniforms:Nn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Nn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Nn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Nn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Nn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ve(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Nn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Nn([Ge.points,Ge.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Nn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Nn([Ge.common,Ge.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Nn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Nn([Ge.sprite,Ge.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:Nn([Ge.common,Ge.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:Nn([Ge.lights,Ge.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Bi.physical={uniforms:Nn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var $l={r:0,b:0,g:0},O1=new Rt,Md=new ut;Md.set(-1,0,0,0,1,0,0,0,1);function B1(n,e,t,i,s,r){let o=new ve(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Ji||v===ms||v===Eo||v===Co)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(T):b=e.get(b)}return b}function g(T){let b=T.background,v=f.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(T,v));let S=T.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new Pu(n)),v.renderTarget=p.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(T){let b=!1,v=x(T);v===null?A(o,a):v&&v.isColor&&(A(v,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new Je(new Lt(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Hs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=At.getTransfer(v.colorSpace)!==zt,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Je(new Pt(2,2),new zn({name:"BackgroundMaterial",uniforms:Hs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=At.getTransfer(v.colorSpace)!==zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,b){T.getRGB($l,Tu(n)),t.buffers.color.setClear($l.r,$l.g,$l.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,A(o,a)},render:m,addToRenderList:_,dispose:y}}function z1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(w,C,F,R,L){let D=!1,B=h(w,R,F,C);r!==B&&(r=B,c(r.object)),D=f(w,R,F,L),D&&p(w,R,F,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(w,C,F,R),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,C,F,R){let L=R.wireframe===!0,D=i[C.id];D===void 0&&(D={},i[C.id]=D);let B=w.isInstancedMesh===!0?w.id:0,z=D[B];z===void 0&&(z={},D[B]=z);let G=z[F.id];G===void 0&&(G={},z[F.id]=G);let V=G[L];return V===void 0&&(V=d(l()),G[L]=V),V}function d(w){let C=[],F=[],R=[];for(let L=0;L<t;L++)C[L]=0,F[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:R,object:w,attributes:{},index:null}}function f(w,C,F,R){let L=r.attributes,D=C.attributes,B=0,z=F.getAttributes();for(let G in z)if(z[G].location>=0){let q=L[G],ue=D[G];if(ue===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(ue=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(ue=w.instanceColor)),q===void 0||q.attribute!==ue||ue&&q.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function p(w,C,F,R){let L={},D=C.attributes,B=0,z=F.getAttributes();for(let G in z)if(z[G].location>=0){let q=D[G];q===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(q=w.instanceColor));let ue={};ue.attribute=q,q&&q.data&&(ue.data=q.data),L[G]=ue,B++}r.attributes=L,r.attributesNum=B,r.index=R}function x(){let w=r.newAttributes;for(let C=0,F=w.length;C<F;C++)w[C]=0}function g(w){m(w,0)}function m(w,C){let F=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;F[w]=1,R[w]===0&&(n.enableVertexAttribArray(w),R[w]=1),L[w]!==C&&(n.vertexAttribDivisor(w,C),L[w]=C)}function _(){let w=r.newAttributes,C=r.enabledAttributes;for(let F=0,R=C.length;F<R;F++)C[F]!==w[F]&&(n.disableVertexAttribArray(F),C[F]=0)}function A(w,C,F,R,L,D,B){B===!0?n.vertexAttribIPointer(w,C,F,L,D):n.vertexAttribPointer(w,C,F,R,L,D)}function y(w,C,F,R){x();let L=R.attributes,D=F.getAttributes(),B=C.defaultAttributeValues;for(let z in D){let G=D[z];if(G.location>=0){let V=L[z];if(V===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),V!==void 0){let q=V.normalized,ue=V.itemSize,Pe=e.get(V);if(Pe===void 0)continue;let J=Pe.buffer,fe=Pe.type,be=Pe.bytesPerElement,qe=fe===n.INT||fe===n.UNSIGNED_INT||V.gpuType===hl;if(V.isInterleavedBufferAttribute){let he=V.data,Ae=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Wt=V.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let et=0;et<G.locationSize;et++)m(G.location+et,he.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let et=0;et<G.locationSize;et++)g(G.location+et);n.bindBuffer(n.ARRAY_BUFFER,J);for(let et=0;et<G.locationSize;et++)A(G.location+et,ue/G.locationSize,fe,q,Ae*be,(Wt+ue/G.locationSize*et)*be,qe)}else{if(V.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)m(G.location+he,V.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let he=0;he<G.locationSize;he++)g(G.location+he);n.bindBuffer(n.ARRAY_BUFFER,J);for(let he=0;he<G.locationSize;he++)A(G.location+he,ue/G.locationSize,fe,q,ue*be,ue/G.locationSize*he*be,qe)}}else if(B!==void 0){let q=B[z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(G.location,q);break;case 3:n.vertexAttrib3fv(G.location,q);break;case 4:n.vertexAttrib4fv(G.location,q);break;default:n.vertexAttrib1fv(G.location,q)}}}}_()}function T(){E();for(let w in i){let C=i[w];for(let F in C){let R=C[F];for(let L in R){let D=R[L];for(let B in D)u(D[B].object),delete D[B];delete R[L]}}delete i[w]}}function b(w){if(i[w.id]===void 0)return;let C=i[w.id];for(let F in C){let R=C[F];for(let L in R){let D=R[L];for(let B in D)u(D[B].object),delete D[B];delete R[L]}}delete i[w.id]}function v(w){for(let C in i){let F=i[C];for(let R in F){let L=F[R];if(L[w.id]===void 0)continue;let D=L[w.id];for(let B in D)u(D[B].object),delete D[B];delete L[w.id]}}}function S(w){for(let C in i){let F=i[C],R=w.isInstancedMesh===!0?w.id:0,L=F[R];if(L!==void 0){for(let D in L){let B=L[D];for(let z in B)u(B[z].object),delete B[z];delete L[D]}delete F[R],Object.keys(F).length===0&&delete i[C]}}}function E(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function G1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ti&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==kn&&v!==Vn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:y,maxSamples:T,samples:b}}function V1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new _i,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,A=_*4,y=m.clippingState||null;l.value=y,y=u(p,d,A,f);for(let T=0;T!==A;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,y=f;A!==x;++A,y+=4)o.copy(h[A]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var id=256,H1=3,W1=20,Sd=256,Td=16,X1=3,q1=new O,Y1=new ve,Lr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=q1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Y1));let g=new wr(i,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(id,Zl(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===ms?this._setSize(e.image.length===0?id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kl(e,!1,!1),i=Math.log2(e)-H1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=$1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Td);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-X1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Sd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=J1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Z1(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function $1(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Td}},`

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
	`)}function J1(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W1}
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
	`)}function j1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Eo||f===Co)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Oo(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Eo||f===Co,x=f===Ji||f===ms;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Lr(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Lr(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===Eo?d.mapping=Ji:f===Co&&(d.mapping=ms),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function K1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ri("WebGLRenderer: "+i+" extension not supported."),s}}}function Q1(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,A=g.count>=65535?Ps:Rs,y=new A(Math.ceil(_/3)*6,1),T=y.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,E=0;S<_;S+=3){let M=v[S+0],w=v[S+1],C=v[S+2];T[E++]=M,T[E++]=w,T[E++]=w,T[E++]=C,T[E++]=C,T[E++]=M}}else{m=g.version;for(let v=0,S=0;v<_;v+=3){let E=v+0,M=v+1,w=v+2;T[S++]=E,T[S++]=M,T[S++]=M,T[S++]=w,T[S++]=w,T[S++]=E}}y.version=m;let b=r.get(p);b&&e.remove(b),r.set(p,y)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function ex(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function nx(n,e,t){let i=new WeakMap,s=new Yt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let E=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let y=a.attributes.position.count*A,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*T*4*h),v=new so(b,y,T,h);v.type=Vn,v.needsUpdate=!0;let S=A*4;for(let M=0;M<h;M++){let w=g[M],C=m[M],F=_[M],R=y*T*4*M;for(let L=0;L<w.count;L++){let D=L*S;f===!0&&(s.fromBufferAttribute(w,L),b[R+D+0]=s.x,b[R+D+1]=s.y,b[R+D+2]=s.z,b[R+D+3]=0),p===!0&&(s.fromBufferAttribute(C,L),b[R+D+4]=s.x,b[R+D+5]=s.y,b[R+D+6]=s.z,b[R+D+7]=0),x===!0&&(s.fromBufferAttribute(F,L),b[R+D+8]=s.x,b[R+D+9]=s.y,b[R+D+10]=s.z,b[R+D+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new se(y,T)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ix(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var sx={[nu]:"LINEAR_TONE_MAPPING",[iu]:"REINHARD_TONE_MAPPING",[su]:"CINEON_TONE_MAPPING",[ru]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function rx(n,e,t,i,s,r){let o=new hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Vt;u.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let h=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Je(u,h),f=new Os(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,A=[],y=!1,T=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<A.length;S++){let E=A[S];E.setSize&&E.setSize(b,v)}},this.setEffects=function(b){A=b,y=A.length>0&&A[0].isRenderPass===!0;let v=o.width,S=o.height;A.length>0&&a===null&&(a=new hn(v,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(v,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&A.some(M=>M.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new bi(v,S),r===!0&&(c.format=Fi,c.type=Vs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let M=0;M<A.length;M++){let w=A[M];w.setSize&&w.setSize(v,S),E&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,v){if(g||b.toneMapping===ci&&A.length===0)return!1;if(_=v,v!==null){let S=v.width,E=v.height;(o.width!==S||o.height!==E)&&this.setSize(S,E)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=ci,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let v=performance.now(),S=(v-T)/1e3;T=v;let E=o,M=a;for(let w=0;w<A.length;w++){let C=A[w];C.enabled!==!1&&(C.render(b,M,E,S),C.needsSwap!==!1&&(E=M,M=M===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,h.defines={},At.getTransfer(p)===zt&&(h.defines.SRGB_TRANSFER="");let w=sx[x];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(_),b.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var wd=new Bn,Ad=new bi(1,1),Ed=new uo(1),Cd=new so,Rd=new Ba,Pd=new co,sd=[],rd=[],od=new Float32Array(16),ad=new Float32Array(9),ld=new Float32Array(4);function Nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ox(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;ld.set(i),n.uniformMatrix2fv(this.addr,!1,ld),Sn(t,i)}}function hx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;ad.set(i),n.uniformMatrix3fv(this.addr,!1,ad),Sn(t,i)}}function fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;od.set(i),n.uniformMatrix4fv(this.addr,!1,od),Sn(t,i)}}function dx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function xx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function _x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function tc(n){return n.version===0&&(n.compareFunction=_u,n.needsUpdate=!0),n}function bx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tc(Ad):r=wd,t.setTexture2D(e||r,s)}function Mx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rd,s)}function Sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tc(Ed):r=Pd,t.setTextureCube(e||r,s)}function Tx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cd,s)}function wx(n){switch(n){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return ux;case 35675:return hx;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Tx}}function Ax(n,e){n.uniform1fv(this.addr,e)}function Ex(n,e){let t=Nr(e,this.size,2);n.uniform2fv(this.addr,t)}function Cx(n,e){let t=Nr(e,this.size,3);n.uniform3fv(this.addr,t)}function Rx(n,e){let t=Nr(e,this.size,4);n.uniform4fv(this.addr,t)}function Px(n,e){let t=Nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ix(n,e){let t=Nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lx(n,e){let t=Nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dx(n,e){n.uniform1iv(this.addr,e)}function Nx(n,e){n.uniform2iv(this.addr,e)}function Ux(n,e){n.uniform3iv(this.addr,e)}function Fx(n,e){n.uniform4iv(this.addr,e)}function Ox(n,e){n.uniform1uiv(this.addr,e)}function Bx(n,e){n.uniform2uiv(this.addr,e)}function zx(n,e){n.uniform3uiv(this.addr,e)}function Gx(n,e){n.uniform4uiv(this.addr,e)}function kx(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=tc(Ad):o=wd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Vx(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rd,r[o])}function Hx(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=tc(Ed):o=Pd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Wx(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cd,r[o])}function Xx(n){switch(n){case 5126:return Ax;case 35664:return Ex;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}var Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wx(t.type)}},Lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xx(t.type)}},Du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function cd(n,e){n.seq.push(e),n.map[e.id]=e}function qx(n,e,t){let i=n.name,s=i.length;for(Cu.lastIndex=0;;){let r=Cu.exec(i),o=Cu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cd(t,c===void 0?new Iu(a,n,e):new Lu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Du(a),cd(t,h)),t=h}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ud(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yx=37297,Zx=0;function $x(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var hd=new ut;function Jx(n){At._getMatrix(hd,At.workingColorSpace,n);let e=`mat3( ${hd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case no:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$x(n.getShaderSource(e),a)}else return r}function jx(n,e){let t=Jx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kx={[nu]:"Linear",[iu]:"Reinhard",[su]:"Cineon",[ru]:"ACESFilmic",[au]:"AgX",[lu]:"Neutral",[ou]:"Custom"};function Qx(n,e){let t=Kx[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new O;function e2(){At.getLuminanceCoefficients(Jl);let n=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function n2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fo(n){return n!==""}function dd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(n){return n.replace(s2,r2)}function r2(n,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nu(t)}var o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(n){return n.replace(o2,a2)}function a2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var l2={[Bs]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function c2(n){return l2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u2={[ms]:"ENVMAP_MODE_REFRACTION"};function h2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":u2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f2={[cl]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};function d2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":f2[n.combine]||"ENVMAP_BLENDING_NONE"}function p2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=c2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=h2(t),h=d2(t),d=t2(t),f=n2(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),g.length>0&&(g+=`
`)):(x=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),g=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?_t.tonemapping_pars_fragment:"",t.toneMapping!==ci?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),e2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Nu(o),o=dd(o,t),o=pd(o,t),a=Nu(a),a=dd(a,t),a=pd(a,t),o=md(o),a=md(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+o,A=m+g+a,y=ud(s,s.VERTEX_SHADER,_),T=ud(s,s.FRAGMENT_SHADER,A);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(M){if(n.debug.checkShaderErrors){let w=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(T)||"",R=w.trim(),L=C.trim(),D=F.trim(),B=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,T);else{let G=fd(s,y,"vertex"),V=fd(s,T,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+R+`
`+G+`
`+V)}else R!==""?rt("WebGLProgram: Program Info Log:",R):(L===""||D==="")&&(z=!1);z&&(M.diagnostics={runnable:B,programLog:R,vertexShader:{log:L,prefix:x},fragmentShader:{log:D,prefix:g}})}s.deleteShader(y),s.deleteShader(T),v=new Ir(s,p),S=i2(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,Yx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var m2=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fu(e),t.set(e,i)),i}},Fu=class{constructor(e){this.id=m2++,this.code=e,this.usedTimes=0}};function g2(n){return n===gs||n===Do||n===No}function x2(n,e,t,i,s,r){let o=new ro,a=new Uu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,E,M,w,C){let F=M.fog,R=w.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?M.environment:null,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||L,D),z=d[v.type],G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&rt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,q=V!==void 0?V.length:0,ue=0;R.morphAttributes.position!==void 0&&(ue=1),R.morphAttributes.normal!==void 0&&(ue=2),R.morphAttributes.color!==void 0&&(ue=3);let Pe,J,fe,be;if(z){let Be=Bi[z];Pe=Be.vertexShader,J=Be.fragmentShader}else{Pe=v.vertexShader,J=v.fragmentShader;let Be=a.getVertexShaderStage(v),xt=a.getFragmentShaderStage(v);a.update(v,Be,xt),fe=Be.id,be=xt.id}let qe=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Ae=w.isInstancedMesh===!0,Wt=w.isBatchedMesh===!0,et=!!v.map,He=!!v.matcap,ft=!!B,ce=ft&&B.isPMREMTexture===!0,Te=!!v.aoMap,Me=!!v.lightMap,Ve=!!v.bumpMap&&v.wireframe===!1,Ce=!!v.normalMap,ct=!!v.displacementMap,$e=!!v.emissiveMap,pt=!!v.metalnessMap,bt=!!v.roughnessMap,Ct=v.anisotropy>0,H=v.clearcoat>0,un=v.diffuseRoughness>0,j=v.dispersion>0,ne=v.retroreflectivity>0,Y=v.iridescence>0,ge=v.sheen>0,xe=v.transmission>0,Fe=Ct&&!!v.anisotropyMap,U=H&&!!v.clearcoatMap,P=H&&!!v.clearcoatNormalMap,K=H&&!!v.clearcoatRoughnessMap,de=un&&!!v.diffuseRoughnessMap,le=Y&&!!v.iridescenceMap,we=Y&&!!v.iridescenceThicknessMap,Ie=ge&&!!v.sheenColorMap,re=ge&&!!v.sheenRoughnessMap,ae=!!v.specularMap,Ee=!!v.specularColorMap,Xe=!!v.specularIntensityMap,k=xe&&!!v.transmissionMap,ie=xe&&!!v.thicknessMap,pe=!!v.gradientMap,Se=!!v.alphaMap,Ue=v.alphaTest>0,Oe=!!v.alphaHash,at=!!v.extensions,me=ci;v.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(me=n.toneMapping);let mt=ce?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ke={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Pe,fragmentShader:J,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Wt,batchingColor:Wt&&w._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&w.instanceColor!==null,instancingMorph:Ae&&w.morphTexture!==null,outputColorSpace:qe===null?n.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:et,matcap:He,envMap:ft,envMapMode:ft&&B.mapping,envMapPMREM:ce,envMapMaxLod:ce?mt.length-1:null,envMapSize:ce?mt[0].width:null,aoMap:Te,lightMap:Me,bumpMap:Ve,normalMap:Ce,displacementMap:ct,emissiveMap:$e,normalMapObjectSpace:Ce&&v.normalMapType===Nf,normalMapTangentSpace:Ce&&v.normalMapType===Rr,packedNormalMap:Ce&&v.normalMapType===Rr&&g2(v.normalMap.format),metalnessMap:pt,roughnessMap:bt,anisotropy:Ct,anisotropyMap:Fe,clearcoat:H,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:K,diffuseRoughness:un,diffuseRoughnessMap:de,dispersion:j,retroreflection:ne,iridescence:Y,iridescenceMap:le,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Ie,sheenRoughnessMap:re,specularMap:ae,specularColorMap:Ee,specularIntensityMap:Xe,transmission:xe,transmissionMap:k,thicknessMap:ie,gradientMap:pe,opaque:v.transparent===!1&&v.blending===Er&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ue,alphaHash:Oe,combine:v.combine,mapUv:et&&f(v.map.channel),aoMapUv:Te&&f(v.aoMap.channel),lightMapUv:Me&&f(v.lightMap.channel),bumpMapUv:Ve&&f(v.bumpMap.channel),normalMapUv:Ce&&f(v.normalMap.channel),displacementMapUv:ct&&f(v.displacementMap.channel),emissiveMapUv:$e&&f(v.emissiveMap.channel),metalnessMapUv:pt&&f(v.metalnessMap.channel),roughnessMapUv:bt&&f(v.roughnessMap.channel),anisotropyMapUv:Fe&&f(v.anisotropyMap.channel),clearcoatMapUv:U&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(v.sheenRoughnessMap.channel),specularMapUv:ae&&f(v.specularMap.channel),specularColorMapUv:Ee&&f(v.specularColorMap.channel),specularIntensityMapUv:Xe&&f(v.specularIntensityMap.channel),transmissionMapUv:k&&f(v.transmissionMap.channel),thicknessMapUv:ie&&f(v.thicknessMap.channel),alphaMapUv:Se&&f(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ce||Ct),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!R.attributes.uv&&(et||Se),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&Ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ue,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:et&&v.map.isVideoTexture===!0&&At.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:$e&&v.emissiveMap.isVideoTexture===!0&&At.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ft,flipSided:v.side===pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:at&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&v.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)S.push(E),S.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let S=d[v.type],E;if(S){let M=Bi[S];E=jf.clone(M.uniforms)}else E=v.uniforms;return E}function A(v,S){let E=u.get(S);return E!==void 0?++E.usedTimes:(E=new p2(n,S,v,s),c.push(E),u.set(S,E)),E}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:A,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:b}}function v2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,g,m){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function l(d,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let A=a(d,f,p,x,g,m);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,x,g,m){let _=a(d,f,p,x,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||_2),i.length>1&&i.sort(f||xd),s.length>1&&s.sort(f||xd)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function y2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new vd,n.set(i,[o])):s>=r.length?(o=new vd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function b2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ve};break;case"SpotLight":t={position:new O,direction:new O,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function M2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var S2=0;function T2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w2(n){let e=new b2,t=M2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Rt,o=new Rt;function a(c){let u=0,h=0,d=0,f=0,p=0,x=0,g=0,m=0,_=0,A=0,y=0,T=0,b=0,v=0,S=0,E=0;c.sort(T2);for(let w=0,C=c.length;w<C;w++){let F=c[w],R=F.color,L=F.intensity,D=F.distance,B=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===gs?B=F.shadow.map.texture:B=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=R.r*L,h+=R.g*L,d+=R.b*L;else if(F.isSunLight){let z=e.get(F);if(z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,V=t.get(F);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=V,i.sunShadowMap[p]=B;let q=G.getViewportCount();for(let ue=0;ue<q;ue++)i.sunShadowMatrix[x+ue]=G.getMatrix(ue),i.sunShadowCascade[x+ue]=G._cascadeData[ue];x+=q,p++}i.sun[f]=z,f++}else if(F.isDirectionalLight){let z=e.get(F);if(z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,V=t.get(F);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=F.shadow.matrix,T++}i.directional[g]=z,g++}else if(F.isSpotLight){let z=e.get(F);z.position.setFromMatrixPosition(F.matrixWorld),z.color.copy(R).multiplyScalar(L),z.distance=D,z.coneCos=Math.cos(F.angle),z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),z.decay=F.decay,i.spot[_]=z;let G=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,G.updateMatrices(F),F.castShadow&&E++),i.spotLightMatrix[_]=G.matrix,F.castShadow){let V=t.get(F);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=B,v++}_++}else if(F.isRectAreaLight){let z=e.get(F);z.color.copy(R).multiplyScalar(L),z.halfWidth.set(F.width*.5,0,0),z.halfHeight.set(0,F.height*.5,0),i.rectArea[A]=z,A++}else if(F.isPointLight){let z=e.get(F);if(z.color.copy(F.color).multiplyScalar(F.intensity),z.distance=F.distance,z.decay=F.decay,F.castShadow){let G=F.shadow,V=t.get(F);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=F.shadow.matrix,b++}i.point[m]=z,m++}else if(F.isHemisphereLight){let z=e.get(F);z.skyColor.copy(F.color).multiplyScalar(L),z.groundColor.copy(F.groundColor).multiplyScalar(L),i.hemi[y]=z,y++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let M=i.hash;(M.sunLength!==f||M.directionalLength!==g||M.pointLength!==m||M.spotLength!==_||M.rectAreaLength!==A||M.hemiLength!==y||M.numSunShadows!==p||M.numDirectionalShadows!==T||M.numPointShadows!==b||M.numSpotShadows!==v||M.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,M.sunLength=f,M.directionalLength=g,M.pointLength=m,M.spotLength=_,M.rectAreaLength=A,M.hemiLength=y,M.numSunShadows=p,M.numDirectionalShadows=T,M.numPointShadows=b,M.numSpotShadows=v,M.numSpotMaps=S,i.version=S2++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let y=c[_];if(y.isSunLight){let T=i.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),h++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(y.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function _d(n){let e=new w2(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function A2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _d(n),e.set(s,[a])):r>=o.length?(a=new _d(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var E2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C2=`uniform sampler2D shadow_pass;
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
}`,R2=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],P2=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],yd=new Rt,Uo=new O,Ru=new O;function I2(n,e,t){let i=new cs,s=new se,r=new se,o=new Yt,a=new Ja,l=new ja,c={},u=t.maxTextureSize,h={[ps]:pn,[pn]:ps,[Ft]:Ft},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:E2,fragmentShader:C2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Vt;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let m=this.type;this.render=function(b,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===hf&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let E=n.getRenderTarget(),M=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),C=n.state;C.setBlending(zs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let F=m!==this.type;F&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(L=>L.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,L=b.length;R<L;R++){let D=b[R],B=D.shadow;if(B===void 0){rt("WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let z=B.getFrameExtents();s.multiply(z),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,B.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ar){if(D.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new hn(s.x,s.y,{format:gs,type:Jn,minFilter:On,magFilter:On,generateMipmaps:!1}),B.map.texture.name=D.name+".shadowMap",B.map.depthTexture=new bi(s.x,s.y,Vn),B.map.depthTexture.name=D.name+".shadowMapDepth",B.map.depthTexture.format=Di,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$t,B.map.depthTexture.magFilter=$t}else D.isPointLight?(B.map=new Oo(s.x),B.map.depthTexture=new uo(s.x,$n)):(B.map=new hn(s.x,s.y),B.map.depthTexture=new bi(s.x,s.y,$n)),B.map.depthTexture.name=D.name+".shadowMap",B.map.depthTexture.format=Di,this.type===Bs?(B.map.depthTexture.compareFunction=G?vu:xu,B.map.depthTexture.minFilter=On,B.map.depthTexture.magFilter=On):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$t,B.map.depthTexture.magFilter=$t);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();D.isPointLight!==!0&&B.updateMatrices(D,S);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ue=0;ue<V;ue++){let Pe=B.getCamera(ue);if(D.isPointLight){let J=B.camera,fe=B.matrix,be=D.distance||J.far;be!==J.far&&(J.far=be,J.updateProjectionMatrix()),Uo.setFromMatrixPosition(D.matrixWorld),J.position.copy(Uo),Ru.copy(J.position),Ru.add(R2[ue]),J.up.copy(P2[ue]),J.lookAt(Ru),J.updateMatrixWorld(),fe.makeTranslation(-Uo.x,-Uo.y,-Uo.z),yd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(yd,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(B.map),n.clear());let J=B.getViewport(ue);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),C.viewport(o)}i=B.getFrustum(ue),y(v,S,Pe,D,q,this.type)}B.isPointLightShadow!==!0&&this.type===Ar&&_(B,S),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,M,w)};function _(b,v){let S=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new hn(s.x,s.y,{format:gs,type:Jn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,S,f,x,null)}function A(b,v,S,E){let M=null,w=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)M=w;else if(M=S.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=M.uuid,F=v.uuid,R=c[C];R===void 0&&(R={},c[C]=R);let L=R[F];L===void 0&&(L=M.clone(),R[F]=L,v.addEventListener("dispose",T)),M=L}if(M.visible=v.visible,M.wireframe=v.wireframe,E===Ar?M.side=v.shadowSide!==null?v.shadowSide:v.side:M.side=v.shadowSide!==null?v.shadowSide:h[v.side],M.alphaMap=v.alphaMap,M.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,M.map=v.map,M.clipShadows=v.clipShadows,M.clippingPlanes=v.clippingPlanes,M.clipIntersection=v.clipIntersection,M.displacementMap=v.displacementMap,M.displacementScale=v.displacementScale,M.displacementBias=v.displacementBias,M.wireframeLinewidth=v.wireframeLinewidth,M.linewidth=v.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=n.properties.get(M);C.light=S}return M}function y(b,v,S,E,M,w){if(b.visible===!1)return;if(b.layers.test(M)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Ar)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let R=e.update(b),L=b.material;if(Array.isArray(L)){let D=R.groups;for(let B=0,z=D.length;B<z;B++){let G=D[B],V=L[G.materialIndex];if(V&&V.visible){let q=A(b,V,E,w);b.onBeforeShadow(n,b,v,S,R,q,G),n.renderBufferDirect(S,null,R,q,b,G),b.onAfterShadow(n,b,v,S,R,q,G)}}}else if(L.visible){let D=A(b,L,E,w);b.onBeforeShadow(n,b,v,S,R,D,null),n.renderBufferDirect(S,null,R,D,b,null),b.onAfterShadow(n,b,v,S,R,D,null)}}let F=b.children;for(let R=0,L=F.length;R<L;R++)y(F[R],v,S,E,M,w)}function T(b){b.target.removeEventListener("dispose",T);for(let S in c){let E=c[S],M=b.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}function L2(n,e){function t(){let k=!1,ie=new Yt,pe=null,Se=new Yt(0,0,0,0);return{setMask:function(Ue){pe!==Ue&&!k&&(n.colorMask(Ue,Ue,Ue,Ue),pe=Ue)},setLocked:function(Ue){k=Ue},setClear:function(Ue,Oe,at,me,mt){mt===!0&&(Ue*=me,Oe*=me,at*=me),ie.set(Ue,Oe,at,me),Se.equals(ie)===!1&&(n.clearColor(Ue,Oe,at,me),Se.copy(ie))},reset:function(){k=!1,pe=null,Se.set(-1,0,0,0)}}}function i(){let k=!1,ie=!1,pe=null,Se=null,Ue=null;return{setReversed:function(Oe){if(ie!==Oe){let at=e.get("EXT_clip_control");Oe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ie=Oe;let me=Ue;Ue=null,this.setClear(me)}},getReversed:function(){return ie},setTest:function(Oe){Oe?he(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(Oe){pe!==Oe&&!k&&(n.depthMask(Oe),pe=Oe)},setFunc:function(Oe){if(ie&&(Oe=Xf[Oe]),Se!==Oe){switch(Oe){case Aa:n.depthFunc(n.NEVER);break;case Ea:n.depthFunc(n.ALWAYS);break;case Ca:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case Ra:n.depthFunc(n.EQUAL);break;case Pa:n.depthFunc(n.GEQUAL);break;case Ia:n.depthFunc(n.GREATER);break;case La:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=Oe}},setLocked:function(Oe){k=Oe},setClear:function(Oe){Ue!==Oe&&(Ue=Oe,ie&&(Oe=1-Oe),n.clearDepth(Oe))},reset:function(){k=!1,pe=null,Se=null,Ue=null,ie=!1}}}function s(){let k=!1,ie=null,pe=null,Se=null,Ue=null,Oe=null,at=null,me=null,mt=null;return{setTest:function(Ke){k||(Ke?he(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Ke){ie!==Ke&&!k&&(n.stencilMask(Ke),ie=Ke)},setFunc:function(Ke,Be,xt){(pe!==Ke||Se!==Be||Ue!==xt)&&(n.stencilFunc(Ke,Be,xt),pe=Ke,Se=Be,Ue=xt)},setOp:function(Ke,Be,xt){(Oe!==Ke||at!==Be||me!==xt)&&(n.stencilOp(Ke,Be,xt),Oe=Ke,at=Be,me=xt)},setLocked:function(Ke){k=Ke},setClear:function(Ke){mt!==Ke&&(n.clearStencil(Ke),mt=Ke)},reset:function(){k=!1,ie=null,pe=null,Se=null,Ue=null,Oe=null,at=null,me=null,mt=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,A=null,y=null,T=null,b=null,v=null,S=new ve(0,0,0),E=0,M=!1,w=null,C=null,F=null,R=null,L=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=z>=2);let V=null,q={},ue=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),J=new Yt().fromArray(ue),fe=new Yt().fromArray(Pe);function be(k,ie,pe,Se){let Ue=new Uint8Array(4),Oe=n.createTexture();n.bindTexture(k,Oe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let at=0;at<pe;at++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(ie+at,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Oe}let qe={};qe[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),qe[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qe[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(pr),Ce(!1),ct(jc),he(n.CULL_FACE),Me(zs);function he(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function Ae(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Wt(k,ie){return k===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ie&&d[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),d[n.DRAW_FRAMEBUFFER]=ie,d[n.READ_FRAMEBUFFER]=ie,!0):d[k]===ie?!1:(n.bindFramebuffer(k,ie),d[k]=ie,!0)}function et(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),d[k]||null}function He(k,ie){let pe=p,Se=!1;if(k){pe=f.get(ie),pe===void 0&&(pe=[],f.set(ie,pe));let Ue=k.textures;if(pe.length!==Ue.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Oe=0,at=Ue.length;Oe<at;Oe++)pe[Oe]=n.COLOR_ATTACHMENT0+Oe;pe.length=Ue.length,Se=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Se=!0);Se&&n.drawBuffers(pe)}function ft(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let ce={[Gs]:n.FUNC_ADD,[df]:n.FUNC_SUBTRACT,[pf]:n.FUNC_REVERSE_SUBTRACT};ce[mf]=n.MIN,ce[gf]=n.MAX;let Te={[xf]:n.ZERO,[vf]:n.ONE,[_f]:n.SRC_COLOR,[eu]:n.SRC_ALPHA,[wf]:n.SRC_ALPHA_SATURATE,[Sf]:n.DST_COLOR,[bf]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[tu]:n.ONE_MINUS_SRC_ALPHA,[Tf]:n.ONE_MINUS_DST_COLOR,[Mf]:n.ONE_MINUS_DST_ALPHA,[Af]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[Cf]:n.CONSTANT_ALPHA,[Rf]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(k,ie,pe,Se,Ue,Oe,at,me,mt,Ke){if(k===zs){g===!0&&(Ae(n.BLEND),g=!1);return}if(g===!1&&(he(n.BLEND),g=!0),k!==ff){if(k!==m||Ke!==M){if((_!==Gs||T!==Gs)&&(n.blendEquation(n.FUNC_ADD),_=Gs,T=Gs),Ke)switch(k){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",k);break}else switch(k){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",k);break}A=null,y=null,b=null,v=null,S.set(0,0,0),E=0,m=k,M=Ke}return}Ue=Ue||ie,Oe=Oe||pe,at=at||Se,(ie!==_||Ue!==T)&&(n.blendEquationSeparate(ce[ie],ce[Ue]),_=ie,T=Ue),(pe!==A||Se!==y||Oe!==b||at!==v)&&(n.blendFuncSeparate(Te[pe],Te[Se],Te[Oe],Te[at]),A=pe,y=Se,b=Oe,v=at),(me.equals(S)===!1||mt!==E)&&(n.blendColor(me.r,me.g,me.b,mt),S.copy(me),E=mt),m=k,M=!1}function Ve(k,ie){k.side===Ft?Ae(n.CULL_FACE):he(n.CULL_FACE);let pe=k.side===pn;ie&&(pe=!pe),Ce(pe),k.blending===Er&&k.transparent===!1?Me(zs):Me(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Se=k.stencilWrite;a.setTest(Se),Se&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),pt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(k){w!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),w=k)}function ct(k){k!==cf?(he(n.CULL_FACE),k!==C&&(k===jc?n.cullFace(n.BACK):k===uf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),C=k}function $e(k){k!==F&&(B&&n.lineWidth(k),F=k)}function pt(k,ie,pe){k?(he(n.POLYGON_OFFSET_FILL),(R!==ie||L!==pe)&&(R=ie,L=pe,o.getReversed()&&(ie=-ie,pe=-pe),n.polygonOffset(ie,pe))):Ae(n.POLYGON_OFFSET_FILL)}function bt(k){k?he(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function Ct(k){k===void 0&&(k=n.TEXTURE0+D-1),V!==k&&(n.activeTexture(k),V=k)}function H(k,ie,pe){pe===void 0&&(V===null?pe=n.TEXTURE0+D-1:pe=V);let Se=q[pe];Se===void 0&&(Se={type:void 0,texture:void 0},q[pe]=Se),(Se.type!==k||Se.texture!==ie)&&(V!==pe&&(n.activeTexture(pe),V=pe),n.bindTexture(k,ie||qe[k]),Se.type=k,Se.texture=ie)}function un(){let k=q[V];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function j(){try{n.compressedTexImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function Y(){try{n.texSubImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function ge(){try{n.texSubImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function xe(){try{n.compressedTexSubImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function U(){try{n.texStorage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function P(){try{n.texStorage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function K(){try{n.texImage2D(...arguments)}catch(k){ot("WebGLState:",k)}}function de(){try{n.texImage3D(...arguments)}catch(k){ot("WebGLState:",k)}}function le(k){return h[k]!==void 0?h[k]:n.getParameter(k)}function we(k,ie){h[k]!==ie&&(n.pixelStorei(k,ie),h[k]=ie)}function Ie(k){J.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function re(k){fe.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),fe.copy(k))}function ae(k,ie){let pe=c.get(ie);pe===void 0&&(pe=new WeakMap,c.set(ie,pe));let Se=pe.get(k);Se===void 0&&(Se=n.getUniformBlockIndex(ie,k.name),n.uniformBlockBinding(ie,Se,Se),pe.set(k,Se))}function Ee(k,ie,pe){let Ue=c.get(ie).get(k);l[Ue]!==pe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ue,pe),l[Ue]=pe)}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,q={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,A=null,y=null,T=null,b=null,v=null,S=new ve(0,0,0),E=0,M=!1,w=null,C=null,F=null,R=null,L=null,J.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Ae,bindFramebuffer:Wt,getBoundFramebuffer:et,drawBuffers:He,useProgram:ft,setBlending:Me,setMaterial:Ve,setFlipSided:Ce,setCullFace:ct,setLineWidth:$e,setPolygonOffset:pt,setScissorTest:bt,activeTexture:Ct,bindTexture:H,unbindTexture:un,compressedTexImage2D:j,compressedTexImage3D:ne,texImage2D:K,texImage3D:de,pixelStorei:we,getParameter:le,updateUBOMapping:ae,uniformBlockBinding:Ee,texStorage2D:U,texStorage3D:P,texSubImage2D:Y,texSubImage3D:ge,compressedTexSubImage2D:xe,compressedTexSubImage3D:Fe,scissor:Ie,viewport:re,reset:Xe}}function D2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,P){return g?new OffscreenCanvas(U,P):io("canvas")}function _(U,P,K){let de=1,le=Fe(U);if((le.width>K||le.height>K)&&(de=K/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let we=Math.floor(de*le.width),Ie=Math.floor(de*le.height);d===void 0&&(d=m(we,Ie));let re=P?m(we,Ie):d;return re.width=we,re.height=Ie,re.getContext("2d").drawImage(U,0,0,we,Ie),rt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+we+"x"+Ie+")."),re}else return"data"in U&&rt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),U;return U}function A(U){return U.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function y(U){n.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(U,P,K,de,le,we=!1){if(U!==null){if(n[U]!==void 0)return n[U];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ie;de&&(Ie=e.get("EXT_texture_norm16"),Ie||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=P;if(P===n.RED&&(K===n.FLOAT&&(re=n.R32F),K===n.HALF_FLOAT&&(re=n.R16F),K===n.UNSIGNED_BYTE&&(re=n.R8),K===n.UNSIGNED_SHORT&&Ie&&(re=Ie.R16_EXT),K===n.SHORT&&Ie&&(re=Ie.R16_SNORM_EXT)),P===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.R8UI),K===n.UNSIGNED_SHORT&&(re=n.R16UI),K===n.UNSIGNED_INT&&(re=n.R32UI),K===n.BYTE&&(re=n.R8I),K===n.SHORT&&(re=n.R16I),K===n.INT&&(re=n.R32I)),P===n.RG&&(K===n.FLOAT&&(re=n.RG32F),K===n.HALF_FLOAT&&(re=n.RG16F),K===n.UNSIGNED_BYTE&&(re=n.RG8),K===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RG16_EXT),K===n.SHORT&&Ie&&(re=Ie.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RG8UI),K===n.UNSIGNED_SHORT&&(re=n.RG16UI),K===n.UNSIGNED_INT&&(re=n.RG32UI),K===n.BYTE&&(re=n.RG8I),K===n.SHORT&&(re=n.RG16I),K===n.INT&&(re=n.RG32I)),P===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RGB8UI),K===n.UNSIGNED_SHORT&&(re=n.RGB16UI),K===n.UNSIGNED_INT&&(re=n.RGB32UI),K===n.BYTE&&(re=n.RGB8I),K===n.SHORT&&(re=n.RGB16I),K===n.INT&&(re=n.RGB32I)),P===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),K===n.UNSIGNED_INT&&(re=n.RGBA32UI),K===n.BYTE&&(re=n.RGBA8I),K===n.SHORT&&(re=n.RGBA16I),K===n.INT&&(re=n.RGBA32I)),P===n.RGB&&(K===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RGB16_EXT),K===n.SHORT&&Ie&&(re=Ie.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),P===n.RGBA){let ae=we?no:At.getTransfer(le);K===n.FLOAT&&(re=n.RGBA32F),K===n.HALF_FLOAT&&(re=n.RGBA16F),K===n.UNSIGNED_BYTE&&(re=ae===zt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RGBA16_EXT),K===n.SHORT&&Ie&&(re=Ie.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(U,P){let K;return U?P===null||P===$n||P===Vs?K=n.DEPTH24_STENCIL8:P===Vn?K=n.DEPTH32F_STENCIL8:P===Cr&&(K=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===$n||P===Vs?K=n.DEPTH_COMPONENT24:P===Vn?K=n.DEPTH_COMPONENT32F:P===Cr&&(K=n.DEPTH_COMPONENT16),K}function S(U,P){return A(U)===!0||U.isFramebufferTexture&&U.minFilter!==$t&&U.minFilter!==On?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function E(U){let P=new WeakRef(U);i.get(U).__ref=P,p.add(P),x.register(U,P,P)}function M(U){let P=i.get(U).__ref;P!==void 0&&(p.delete(P),x.unregister(P))}function w(U){F(U.target)}function C(U){R(U.target)}function F(U){U.removeEventListener("dispose",w),M(U),D(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function R(U){U.removeEventListener("dispose",C),M(U),z(U)}function L(){for(let U of p){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?R(P):F(P))}p.clear(),h.clear()}function D(U){let P=i.get(U);if(P.__webglInit===void 0)return;let K=U.source,de=f.get(K);if(de){let le=de[P.__cacheKey];le.usedTimes--,le.usedTimes===0&&B(U),Object.keys(de).length===0&&f.delete(K)}i.remove(U)}function B(U){let P=i.get(U);n.deleteTexture(P.__webglTexture);let K=U.source,de=f.get(K);delete de[P.__cacheKey],o.memory.textures--}function z(U){let P=i.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let K=U.depthTexture;if(K&&K.renderTarget===U&&F(K),U.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(P.__webglFramebuffer[le]))for(let we=0;we<P.__webglFramebuffer[le].length;we++)n.deleteFramebuffer(P.__webglFramebuffer[le][we]);else n.deleteFramebuffer(P.__webglFramebuffer[le]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[le])}else{if(Array.isArray(P.__webglFramebuffer))for(let le=0;le<P.__webglFramebuffer.length;le++)n.deleteFramebuffer(P.__webglFramebuffer[le]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let le=0;le<P.__webglColorRenderbuffer.length;le++)P.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[le]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let de=U.textures;for(let le=0,we=de.length;le<we;le++){let Ie=i.get(de[le]);Ie.__webglTexture&&(n.deleteTexture(Ie.__webglTexture),o.memory.textures--),i.remove(de[le])}i.remove(U)}let G=0;function V(){G=0}function q(){return G}function ue(U){G=U}function Pe(){let U=G;return U>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,U}function J(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function fe(U,P){let K=i.get(U);if(U.isVideoTexture&&ge(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&K.__version!==U.version){let de=U.image;if(de===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(K,U,P);return}}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+P)}function be(U,P){let K=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){Me(K,U,P);return}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+P)}function qe(U,P){let K=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){Me(K,U,P);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+P)}function he(U,P){let K=i.get(U);if(U.version>0&&K.__version!==U.version){Ve(K,U,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+P)}let Ae={[Ln]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Da]:n.MIRRORED_REPEAT},Wt={[$t]:n.NEAREST,[ul]:n.NEAREST_MIPMAP_NEAREST,[uu]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[Lf]:n.LINEAR_MIPMAP_NEAREST,[ks]:n.LINEAR_MIPMAP_LINEAR},et={[Ff]:n.NEVER,[_u]:n.ALWAYS,[Of]:n.LESS,[xu]:n.LEQUAL,[Bf]:n.EQUAL,[vu]:n.GEQUAL,[zf]:n.GREATER,[Gf]:n.NOTEQUAL};function He(U,P){let K=P.magFilter,de=P.minFilter;if(P.type===Vn&&P.format!==Di&&P.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((K!==$t||de!==$t&&de!==ul)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=$t,de=de!==$t&&de!==On&&P.mipmaps.length>0?ul:$t),n.texParameteri(U,n.TEXTURE_WRAP_S,Ae[P.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Ae[P.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Ae[P.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Wt[K]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Wt[de]),P.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,et[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===$t||P.minFilter!==uu&&P.minFilter!==ks||P.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function ft(U,P){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",w),E(P));let de=P.source,le=f.get(de);le===void 0&&(le={},f.set(de,le));let we=J(P);if(we!==U.__cacheKey){le[we]===void 0&&(le[we]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),le[we].usedTimes++;let Ie=le[U.__cacheKey];Ie!==void 0&&(le[U.__cacheKey].usedTimes--,Ie.usedTimes===0&&B(P)),U.__cacheKey=we,U.__webglTexture=le[we].texture}return K}function ce(U,P,K){return Math.floor(Math.floor(U/K)/P)}function Te(U,P,K,de){let we=U.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,K,de,P.data);else{we.sort((Xe,k)=>Xe.start-k.start);let Ie=0;for(let Xe=1;Xe<we.length;Xe++){let k=we[Ie],ie=we[Xe],pe=k.start+k.count,Se=ce(ie.start,P.width,4),Ue=ce(k.start,P.width,4);ie.start<=pe+1&&Se===Ue&&ce(ie.start+ie.count-1,P.width,4)===Se?k.count=Math.max(k.count,ie.start+ie.count-k.start):(++Ie,we[Ie]=ie)}we.length=Ie+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Xe=0,k=we.length;Xe<k;Xe++){let ie=we[Xe],pe=Math.floor(ie.start/4),Se=Math.ceil(ie.count/4),Ue=pe%P.width,Oe=Math.floor(pe/P.width),at=Se,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,Ue,Oe,at,me,K,de,P.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function Me(U,P,K){let de=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(de=n.TEXTURE_3D);let le=ft(U,P),we=P.source;t.bindTexture(de,U.__webglTexture,n.TEXTURE0+K);let Ie=i.get(we);if(we.version!==Ie.__version||le===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let me=At.getPrimaries(At.workingColorSpace),mt=P.colorSpace===ji?null:At.getPrimaries(P.colorSpace),Ke=P.colorSpace===ji||me===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let ae=_(P.image,!1,s.maxTextureSize);ae=xe(P,ae);let Ee=r.convert(P.format,P.colorSpace),Xe=r.convert(P.type),k=b(P.internalFormat,Ee,Xe,P.normalized,P.colorSpace,P.isVideoTexture);He(de,P);let ie,pe=P.mipmaps,Se=P.isVideoTexture!==!0,Ue=Ie.__version===void 0||le===!0,Oe=we.dataReady,at=S(P,ae);if(P.isDepthTexture)k=v(P.format===Fi,P.type),Ue&&(Se?t.texStorage2D(n.TEXTURE_2D,1,k,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,k,ae.width,ae.height,0,Ee,Xe,null));else if(P.isDataTexture)if(pe.length>0){Se&&Ue&&t.texStorage2D(n.TEXTURE_2D,at,k,pe[0].width,pe[0].height);for(let me=0,mt=pe.length;me<mt;me++)ie=pe[me],Se?Oe&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ie.width,ie.height,Ee,Xe,ie.data):t.texImage2D(n.TEXTURE_2D,me,k,ie.width,ie.height,0,Ee,Xe,ie.data);P.generateMipmaps=!1}else Se?(Ue&&t.texStorage2D(n.TEXTURE_2D,at,k,ae.width,ae.height),Oe&&Te(P,ae,Ee,Xe)):t.texImage2D(n.TEXTURE_2D,0,k,ae.width,ae.height,0,Ee,Xe,ae.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Se&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,k,pe[0].width,pe[0].height,ae.depth);for(let me=0,mt=pe.length;me<mt;me++)if(ie=pe[me],P.format!==Ti)if(Ee!==null)if(Se){if(Oe)if(P.layerUpdates.size>0){let Ke=Eu(ie.width,ie.height,P.format,P.type);for(let Be of P.layerUpdates){let xt=ie.data.subarray(Be*Ke/ie.data.BYTES_PER_ELEMENT,(Be+1)*Ke/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Be,ie.width,ie.height,1,Ee,xt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ae.depth,Ee,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,k,ie.width,ie.height,ae.depth,0,ie.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ae.depth,Ee,Xe,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,k,ie.width,ie.height,ae.depth,0,Ee,Xe,ie.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Se&&Ue&&t.texStorage2D(n.TEXTURE_2D,at,k,pe[0].width,pe[0].height);for(let me=0,mt=pe.length;me<mt;me++)ie=pe[me],P.format!==Ti?Ee!==null?Se?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,ie.width,ie.height,Ee,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,me,k,ie.width,ie.height,0,ie.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Oe&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ie.width,ie.height,Ee,Xe,ie.data):t.texImage2D(n.TEXTURE_2D,me,k,ie.width,ie.height,0,Ee,Xe,ie.data)}else if(P.isDataArrayTexture)if(Se){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,k,ae.width,ae.height,ae.depth),Oe)if(P.layerUpdates.size>0){let me=Eu(ae.width,ae.height,P.format,P.type);for(let mt of P.layerUpdates){let Ke=ae.data.subarray(mt*me/ae.data.BYTES_PER_ELEMENT,(mt+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,ae.width,ae.height,1,Ee,Xe,Ke)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ee,Xe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,ae.width,ae.height,ae.depth,0,Ee,Xe,ae.data);else if(P.isData3DTexture)Se?(Ue&&t.texStorage3D(n.TEXTURE_3D,at,k,ae.width,ae.height,ae.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ee,Xe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,k,ae.width,ae.height,ae.depth,0,Ee,Xe,ae.data);else if(P.isFramebufferTexture){if(Ue)if(Se)t.texStorage2D(n.TEXTURE_2D,at,k,ae.width,ae.height);else{let me=ae.width,mt=ae.height;for(let Ke=0;Ke<at;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,k,me,mt,0,Ee,Xe,null),me>>=1,mt>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let me=n.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==me){me.appendChild(ae),h.add(P),me.onpaint=xt=>{let mn=xt.changedElements;for(let di of h)mn.includes(di.image)&&(di.needsUpdate=!0)},me.requestPaint();return}let mt;try{mt=me.getElementImageDefaultSize(ae)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;me.requestPaint();return}let Ke=Math.ceil(mt.width),Be=Math.ceil(mt.height);if(Ke===0||Be===0)return;(Ue||U.__width!==Ke||U.__height!==Be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ke,Be,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=Ke,U.__height=Be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:Ke,height:Be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(Se&&Ue){let me=Fe(pe[0]);t.texStorage2D(n.TEXTURE_2D,at,k,me.width,me.height)}for(let me=0,mt=pe.length;me<mt;me++)ie=pe[me],Se?Oe&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ee,Xe,ie):t.texImage2D(n.TEXTURE_2D,me,k,Ee,Xe,ie);P.generateMipmaps=!1}else if(Se){if(Ue){let me=Fe(ae);t.texStorage2D(n.TEXTURE_2D,at,k,me.width,me.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Xe,ae)}else t.texImage2D(n.TEXTURE_2D,0,k,Ee,Xe,ae);A(P)&&P.mipmapsAutoUpdate===!0&&y(de),Ie.__version=we.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Ve(U,P,K){if(P.image.length!==6)return;let de=ft(U,P),le=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+K);let we=i.get(le);if(le.version!==we.__version||de===!0){t.activeTexture(n.TEXTURE0+K);let Ie=At.getPrimaries(At.workingColorSpace),re=P.colorSpace===ji?null:At.getPrimaries(P.colorSpace),ae=P.colorSpace===ji||Ie===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ee=P.isCompressedTexture||P.image[0].isCompressedTexture,Xe=P.image[0]&&P.image[0].isDataTexture,k=[];for(let Be=0;Be<6;Be++)!Ee&&!Xe?k[Be]=_(P.image[Be],!0,s.maxCubemapSize):k[Be]=Xe?P.image[Be].image:P.image[Be],k[Be]=xe(P,k[Be]);let ie=k[0],pe=r.convert(P.format,P.colorSpace),Se=r.convert(P.type),Ue=b(P.internalFormat,pe,Se,P.normalized,P.colorSpace),Oe=P.isVideoTexture!==!0,at=we.__version===void 0||de===!0,me=le.dataReady,mt=S(P,ie);He(n.TEXTURE_CUBE_MAP,P);let Ke;if(P.isDepthTexture){if(Ue=v(P.format===Fi,P.type),at)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ue,ie.width,ie.height);else for(let Be=0;Be<6;Be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,ie.width,ie.height,0,pe,Se,null)}else if(Ee){Oe&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Ue,ie.width,ie.height);for(let Be=0;Be<6;Be++){Ke=k[Be].mipmaps;for(let xt=0;xt<Ke.length;xt++){let mn=Ke[xt];P.format!==Ti?pe!==null?Oe?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt,0,0,mn.width,mn.height,pe,mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt,Ue,mn.width,mn.height,0,mn.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt,0,0,mn.width,mn.height,pe,Se,mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt,Ue,mn.width,mn.height,0,pe,Se,mn.data)}}}else{if(Ke=P.mipmaps,Oe&&at){Ke.length>0&&mt++;let Be=Fe(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Ue,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Xe){Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,k[Be].width,k[Be].height,pe,Se,k[Be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,k[Be].width,k[Be].height,0,pe,Se,k[Be].data);for(let xt=0;xt<Ke.length;xt++){let di=Ke[xt].image[Be].image;Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt+1,0,0,di.width,di.height,pe,Se,di.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt+1,Ue,di.width,di.height,0,pe,Se,di.data)}}else{Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,pe,Se,k[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,pe,Se,k[Be]);for(let xt=0;xt<Ke.length;xt++){let mn=Ke[xt];Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt+1,0,0,pe,Se,mn.image[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt+1,Ue,pe,Se,mn.image[Be])}}}A(P)&&P.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),we.__version=le.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Ce(U,P,K,de,le,we){let Ie=r.convert(K.format,K.colorSpace),re=r.convert(K.type),ae=b(K.internalFormat,Ie,re,K.normalized,K.colorSpace),Ee=i.get(P),Xe=i.get(K);if(Xe.__renderTarget=P,!Ee.__hasExternalTextures){let k=Math.max(1,P.width>>we),ie=Math.max(1,P.height>>we);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,we,ae,k,ie,P.depth,0,Ie,re,null):t.texImage2D(le,we,ae,k,ie,0,Ie,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Y(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,le,Xe.__webglTexture,0,ne(P)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,le,Xe.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(U,P,K){if(n.bindRenderbuffer(n.RENDERBUFFER,U),P.depthBuffer){let de=P.depthTexture,le=de&&de.isDepthTexture?de.type:null,we=v(P.stencilBuffer,le),Ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Y(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne(P),we,P.width,P.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne(P),we,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,we,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,U)}else{let de=P.textures;for(let le=0;le<de.length;le++){let we=de[le],Ie=r.convert(we.format,we.colorSpace),re=r.convert(we.type),ae=b(we.internalFormat,Ie,re,we.normalized,we.colorSpace);Y(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne(P),ae,P.width,P.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne(P),ae,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ae,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $e(U,P,K){let de=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(P.depthTexture);le.__renderTarget=P;let we=de?P.depthTexture.image[0]:P.depthTexture.image;(!le.__webglTexture||we.width!==P.width||we.height!==P.height)&&(we.width=P.width,we.height=P.height,P.depthTexture.needsUpdate=!0),de?he(P.depthTexture,0):fe(P.depthTexture,0);let Ie=le.__webglTexture,re=ne(P),ae=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Ee=P.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===Di)Y(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ae,Ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ae,Ie,0);else if(P.depthTexture.format===Fi)Y(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ae,Ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ae,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(U){let P=i.get(U),K=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let de=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),de){let le=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),P.__depthDisposeCallback=le}P.__boundDepthTexture=de}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if(K)for(let de=0;de<6;de++)$e(P.__webglFramebuffer[de],U,de);else U.texture.mipmaps.length>0?$e(P.__webglFramebuffer[0],U,0):$e(P.__webglFramebuffer,U,0);else if(K){P.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[de]),P.__webglDepthbuffer[de]===void 0)P.__webglDepthbuffer[de]=n.createRenderbuffer(),ct(P.__webglDepthbuffer[de],U,!1);else{let le=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=P.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,we)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ct(P.__webglDepthbuffer,U,!1);else{let le=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(U,P,K){let de=i.get(U);P!==void 0&&Ce(de.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&pt(U)}function Ct(U){let P=U.texture,K=i.get(U),de=i.get(P);U.addEventListener("dispose",C),E(U);let le=U.textures,we=U.isWebGLCubeRenderTarget===!0,Ie=le.length>1;if(Ie||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=P.version,o.memory.textures++),we){K.__webglFramebuffer=[];for(let re=0;re<6;re++)if(P.mipmaps.length>0){K.__webglFramebuffer[re]=[];for(let ae=0;ae<P.mipmaps.length;ae++)K.__webglFramebuffer[re][ae]=n.createFramebuffer()}else K.__webglFramebuffer[re]=n.createFramebuffer()}else{if(P.mipmaps.length>0){K.__webglFramebuffer=[];for(let re=0;re<P.mipmaps.length;re++)K.__webglFramebuffer[re]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let re=0,ae=le.length;re<ae;re++){let Ee=i.get(le[re]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Y(U)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let re=0;re<le.length;re++){let ae=le[re];K.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[re]);let Ee=r.convert(ae.format,ae.colorSpace),Xe=r.convert(ae.type),k=b(ae.internalFormat,Ee,Xe,ae.normalized,ae.colorSpace,U.isXRRenderTarget===!0),ie=ne(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,k,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,K.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(K.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),He(n.TEXTURE_CUBE_MAP,P);for(let re=0;re<6;re++)if(P.mipmaps.length>0)for(let ae=0;ae<P.mipmaps.length;ae++)Ce(K.__webglFramebuffer[re][ae],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else Ce(K.__webglFramebuffer[re],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);A(P)?y(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let re=0,ae=le.length;re<ae;re++){let Ee=le[re],Xe=i.get(Ee),k=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(k=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,Xe.__webglTexture),He(k,Ee),Ce(K.__webglFramebuffer,U,Ee,n.COLOR_ATTACHMENT0+re,k,0),A(Ee)&&y(k)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(re=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,de.__webglTexture),He(re,P),P.mipmaps.length>0)for(let ae=0;ae<P.mipmaps.length;ae++)Ce(K.__webglFramebuffer[ae],U,P,n.COLOR_ATTACHMENT0,re,ae);else Ce(K.__webglFramebuffer,U,P,n.COLOR_ATTACHMENT0,re,0);A(P)?y(re):P.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&pt(U)}function H(U){let P=U.textures;for(let K=0,de=P.length;K<de;K++){let le=P[K];if(A(le)&&le.mipmapsAutoUpdate===!0){let we=T(U),Ie=i.get(le).__webglTexture;t.bindTexture(we,Ie),y(we),t.unbindTexture()}}}let un=[];function j(U){if(U.samples>0){if(Y(U)===!1){let P=U.textures,K=U.width,de=U.height,le=n.COLOR_BUFFER_BIT,we=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(U),re=P.length>1;if(re)for(let Ee=0;Ee<P.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ee=0;Ee<P.length;Ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let Xe=i.get(P[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,K,de,0,0,K,de,le,n.NEAREST),l===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+Ee),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&un.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Ee=0;Ee<P.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let Xe=i.get(P[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let P=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function ne(U){return Math.min(s.maxSamples,U.samples)}function Y(U){let P=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ge(U){let P=o.render.frame;u.get(U)!==P&&(u.set(U,P),U.update())}function xe(U,P){let K=U.colorSpace,de=U.format,le=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==Cs&&K!==ji&&(At.getTransfer(K)===zt?(de!==Ti||le!==kn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",K)),P}function Fe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=V,this.getTextureUnits=q,this.setTextureUnits=ue,this.setTexture2D=fe,this.setTexture2DArray=be,this.setTexture3D=qe,this.setTextureCube=he,this.rebindTextures=bt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Y,this.dispose=L}function N2(n,e){function t(i,s=ji){let r,o=At.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hu)return n.BYTE;if(i===fu)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===hl)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===mu)return n.ALPHA;if(i===gu)return n.RGB;if(i===Ti)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===pl)return n.RED;if(i===ml)return n.RED_INTEGER;if(i===gs)return n.RG;if(i===gl)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===Ro||i===Po||i===Io||i===Lo)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===_l||i===yl||i===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===Sl||i===Tl||i===wl||i===Al||i===Do||i===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===Sl)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wl)return r.COMPRESSED_R11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return r.COMPRESSED_RG11_EAC;if(i===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cl||i===Rl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===Gl||i===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Hl||i===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vl)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===ql||i===No||i===Yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var U2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F2=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zn({vertexShader:U2,fragmentShader:F2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Pt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Ni{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Ou,m={},_=t.getContextAttributes(),A=null,y=null,T=[],b=[],v=new se,S=null,E=null,M=new Pn;M.viewport=new Yt;let w=new Pn;w.viewport=new Yt;let C=[M,w],F=new ll,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=T[J];return fe===void 0&&(fe=new vr,T[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=T[J];return fe===void 0&&(fe=new vr,T[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=T[J];return fe===void 0&&(fe=new vr,T[J]=fe),fe.getHandSpace()};function D(J){let fe=b.indexOf(J.inputSource);if(fe===-1)return;let be=T[fe];be!==void 0&&(be.update(J.inputSource,J.frame,c||o),be.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",z);for(let J=0;J<T.length;J++){let fe=b[J];fe!==null&&(b[J]=null,T[J].disconnect(fe))}R=null,L=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(A),f=null,d=null,h=null,s=null,y=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),E!==null){let J=E.camera;J.fov=E.fov,J.zoom=E.zoom,J.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,qe=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=_.stencil?Fi:Di,qe=_.stencil?Vs:$n);let Ae={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hn(d.textureWidth,d.textureHeight,{format:Ti,type:kn,depthTexture:new bi(d.textureWidth,d.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hn(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(J){for(let fe=0;fe<J.removed.length;fe++){let be=J.removed[fe],qe=b.indexOf(be);qe>=0&&(b[qe]=null,T[qe].disconnect(be))}for(let fe=0;fe<J.added.length;fe++){let be=J.added[fe],qe=b.indexOf(be);if(qe===-1){for(let Ae=0;Ae<T.length;Ae++)if(Ae>=b.length){b.push(be),qe=Ae;break}else if(b[Ae]===null){b[Ae]=be,qe=Ae;break}if(qe===-1)break}let he=T[qe];he&&he.connect(be)}}function G(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let fe=J.near,be=J.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(be=g.depthFar)),F.near=w.near=M.near=fe,F.far=w.far=M.far=be,(R!==F.near||L!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),R=F.near,L=F.far),F.layers.mask=J.layers.mask|6,M.layers.mask=F.layers.mask&-5,w.layers.mask=F.layers.mask&-3;let qe=J.parent,he=F.cameras;G(F,qe);for(let Ae=0;Ae<he.length;Ae++)G(he[Ae],qe);F.projectionMatrix.copy(M.projectionMatrix),F.projectionMatrixInverse.copy(M.projectionMatrixInverse),E===null&&J.isPerspectiveCamera&&(E={camera:J,fov:J.fov,zoom:J.zoom}),V(J,F,qe)};function V(J,fe,be){be===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ua*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(J){return m[J]};let q=null;function ue(J,fe){if(u=fe.getViewerPose(c||o),p=fe,u!==null){let be=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let qe=!1;be.length!==F.cameras.length&&(F.cameras.length=0,qe=!0);for(let et=0;et<be.length;et++){let He=be[et],ft=null;if(f!==null)ft=f.getViewport(He);else{let Te=h.getViewSubImage(d,He);ft=Te.viewport,et===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let ce=C[et];ce===void 0&&(ce=new Pn,ce.layers.enable(et),ce.viewport=new Yt,C[et]=ce),ce.matrix.fromArray(He.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(He.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ft.x,ft.y,ft.width,ft.height),et===0&&(F.matrix.copy(ce.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),qe===!0&&F.cameras.push(ce)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let et=h.getDepthInformation(be[0]);et&&et.isValid&&et.texture&&g.init(et,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let et=0;et<be.length;et++){let He=be[et].camera;if(He){let ft=m[He];ft||(ft=new ho,m[He]=ft);let ce=h.getCameraImage(He);ft.sourceTexture=ce}}}}for(let be=0;be<T.length;be++){let qe=b[be],he=T[be];qe!==null&&he!==void 0&&he.update(qe,fe,c||o)}q&&q(J,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Pe=new bd;Pe.setAnimationLoop(ue),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}},O2=new Rt,Id=new ut;Id.set(-1,0,0,0,1,0,0,0,1);function B2(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Tu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,A,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),A=_.envMap,y=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(O2.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Id),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z2(n,e,t,i){let s={},r={};function o(_,A){let y=A.program;i.uniformBlockBinding(_,y,s[_.id])}function a(_,A){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let T=A.program;i.updateUBOMapping(_,T);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let A=n.createBuffer(),y=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],y=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let b=0,v=y.length;b<v;b++){let S=y[b];if(Array.isArray(S))for(let E=0,M=S.length;E<M;E++)u(S[E],b,E,T);else u(S,b,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,A,y,T){if(d(_,A,y,T)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let E=0;E<v.length;E++){let M=v[E],w=x(M,!0);h(M,_.__data,S),S+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function h(_,A,y){typeof _=="number"||typeof _=="boolean"?A[y]=_:_.isMatrix3?(A[y]=_.elements[0],A[y+1]=_.elements[1],A[y+2]=_.elements[2],A[y+3]=0,A[y+4]=_.elements[3],A[y+5]=_.elements[4],A[y+6]=_.elements[5],A[y+7]=0,A[y+8]=_.elements[6],A[y+9]=_.elements[7],A[y+10]=_.elements[8],A[y+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-y),y):_.toArray(A,y)}function d(_,A,y,T){let b=_.value,v=A+"_"+y;if(Array.isArray(b)){T[v]===void 0&&(T[v]=[]);let S=T[v],E=!1;for(let M=0;M<b.length;M++)f(b[M],S,M)===!0&&(E=!0);return E}return f(b,T,v)}function f(_,A,y){if(A[y]===void 0)return typeof _=="number"||typeof _=="boolean"?A[y]=_:ArrayBuffer.isView(_)?A[y]=_.slice():A[y]=_.clone(),!0;{let T=A[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return A[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let A=_.uniforms,y=0,T=16;for(let v=0,S=A.length;v<S;v++){let E=Array.isArray(A[v])?A[v]:[A[v]];for(let M=0,w=E.length;M<w;M++){let C=E[M],F=Array.isArray(C.value)?C.value:[C.value],R=Array.isArray(A[v])||Array.isArray(C.value),L=y;for(let B=0,z=F.length;B<z;B++){let G=F[B],V=x(G,R),q=y%T,ue=q%V.boundary,Pe=q+ue;y+=ue,Pe!==0&&T-Pe<V.storage&&(y+=T-Pe),B===0&&(L=y),y+=V.storage}let D=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new D((y-L)/Float32Array.BYTES_PER_ELEMENT),C.__offset=L}}let b=y%T;return b>0&&(y+=T-b),_.__size=y,_.__cache={},this}function x(_,A){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let A=_.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var G2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function k2(){return Oi===null&&(Oi=new Is(G2,16,16,gs,Jn),Oi.name="DFG_LUT",Oi.minFilter=On,Oi.magFilter=On,Oi.wrapS=Ii,Oi.wrapT=Ii,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Ql=class{constructor(e={}){let{canvas:t=Vf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,g=new Set([xl,gl,ml]),m=new Set([kn,$n,Cr,Vs,fl,dl]),_=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,v=[],S=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1,C=null,F=null,R=null,L=null;this._outputColorSpace=Ut;let D=0,B=0,z=null,G=-1,V=null,q=new Yt,ue=new Yt,Pe=null,J=new ve(0),fe=0,be=t.width,qe=t.height,he=1,Ae=null,Wt=null,et=new Yt(0,0,be,qe),He=new Yt(0,0,be,qe),ft=!1,ce=new cs,Te=new za,Me=!1,Ve=!1,Ce=new Rt,ct=new O,$e=new Yt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function Ct(){return z===null?he:1}let H=i;function un(I,X){return t.getContext(I,X)}let j,ne,Y,ge,xe,Fe,U,P,K,de,le,we,Ie,re,ae,Ee,Xe,k,ie,pe,Se,Ue,Oe;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Be,!1),H===null){let X="webgl2";if(H=un(X,I),H===null)throw un(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(I){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ot("WebGLRenderer: "+I.message),I}function at(){j=new K1(H),j.init(),Se=new N2(H,j),ne=new k1(H,j,e,Se),Y=new L2(H,j),ne.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),F=H.createFramebuffer(),R=H.createFramebuffer(),L=H.createFramebuffer(),ge=new tx(H),xe=new v2,Fe=new D2(H,j,Y,xe,ne,Se,ge),U=new j1(M),P=new e0(H),Ue=new z1(H,P),K=new Q1(H,P,ge,Ue),de=new ix(H,K,P,Ue,ge),k=new nx(H,ne,Fe),ae=new V1(xe),le=new x2(M,U,j,ne,Ue,ae),we=new B2(M,xe),Ie=new y2,re=new A2(j),Xe=new B1(M,U,Y,de,p,l),Ee=new I2(M,de,ne),Oe=new z2(H,ge,ne,Y),ie=new G1(H,j,ge),pe=new ex(H,j,ge),ge.programs=le.programs,M.capabilities=ne,M.extensions=j,M.properties=xe,M.renderLists=Ie,M.shadowMap=Ee,M.state=Y,M.info=ge}x!==kn&&(E=new rx(x,t.width,t.height,a,s,r));let me=new Bu(M,H);this.xr=me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=j.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=j.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(I){I===void 0||I===he||(he=I,this.setSize(be,qe,!1))},this.getSize=function(I){return I.set(be,qe)},this.setSize=function(I,X,te=!0){if(me.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}be=I,qe=X,t.width=Math.floor(I*he),t.height=Math.floor(X*he),te===!0&&(t.style.width=I+"px",t.style.height=X+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(be*he,qe*he).floor()},this.setDrawingBufferSize=function(I,X,te){be=I,qe=X,he=te,t.width=Math.floor(I*te),t.height=Math.floor(X*te),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(x===kn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(q)},this.getViewport=function(I){return I.copy(et)},this.setViewport=function(I,X,te,Q){I.isVector4?et.set(I.x,I.y,I.z,I.w):et.set(I,X,te,Q),Y.viewport(q.copy(et).multiplyScalar(Ct()).round())},this.getScissor=function(I){return I.copy(He)},this.setScissor=function(I,X,te,Q){I.isVector4?He.set(I.x,I.y,I.z,I.w):He.set(I,X,te,Q),Y.scissor(ue.copy(He).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(I){Y.setScissorTest(ft=I)},this.setOpaqueSort=function(I){Ae=I},this.setTransparentSort=function(I){Wt=I},this.getClearColor=function(I){return I.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,te=!0){let Q=0;if(I){let ee=!1;if(z!==null){let Le=z.texture.format;ee=g.has(Le)}if(ee){let Le=z.texture.type,Ye=m.has(Le),De=Xe.getClearColor(),ke=Xe.getClearAlpha(),nt=De.r,lt=De.g,wt=De.b;Ye?(_[0]=nt,_[1]=lt,_[2]=wt,_[3]=ke,H.clearBufferuiv(H.COLOR,0,_)):(A[0]=nt,A[1]=lt,A[2]=wt,A[3]=ke,H.clearBufferiv(H.COLOR,0,A))}else Q|=H.COLOR_BUFFER_BIT}X&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),E!==null&&E.dispose(),Xe.dispose(),Ie.dispose(),re.dispose(),Fe.dispose(),xe.dispose(),U.dispose(),de.dispose(),K.dispose(),Ue.dispose(),Oe.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",ph),me.removeEventListener("sessionend",mh),ys.stop()};function mt(I){I.preventDefault(),bu("WebGLRenderer: Context Lost."),w=!0}function Ke(){bu("WebGLRenderer: Context Restored."),w=!1;let I=ge.autoReset,X=Ee.enabled,te=Ee.autoUpdate,Q=Ee.needsUpdate,ee=Ee.type;at(),ge.autoReset=I,Ee.enabled=X,Ee.autoUpdate=te,Ee.needsUpdate=Q,Ee.type=ee}function Be(I){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xt(I){let X=I.target;X.removeEventListener("dispose",xt),mn(X)}function mn(I){di(I),xe.remove(I)}function di(I){let X=xe.get(I).programs;X!==void 0&&(X.forEach(function(te){le.releaseProgram(te)}),(I.isShaderMaterial||I.isNodeMaterial)&&le.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,te,Q,ee,Le){X===null&&(X=pt);let Ye=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,De=Ip(I,X,te,Q,ee);Y.setMaterial(Q,Ye);let ke=te.index,nt=1;if(Q.wireframe===!0){if(ke=K.getWireframeAttribute(te),ke===void 0)return;nt=2}let lt=te.drawRange,wt=te.attributes.position,je=lt.start*nt,Mt=(lt.start+lt.count)*nt;Le!==null&&(je=Math.max(je,Le.start*nt),Mt=Math.min(Mt,(Le.start+Le.count)*nt)),ke!==null?(je=Math.max(je,0),Mt=Math.min(Mt,ke.count)):wt!=null&&(je=Math.max(je,0),Mt=Math.min(Mt,wt.count));let ln=Mt-je;if(ln<0||ln===1/0)return;Ue.setup(ee,Q,De,te,ke);let Zt,qt=ie;if(ke!==null&&(Zt=P.get(ke),qt=pe,qt.setIndex(Zt)),ee.isMesh)Q.wireframe===!0?(Y.setLineWidth(Q.wireframeLinewidth*Ct()),qt.setMode(H.LINES)):qt.setMode(H.TRIANGLES);else if(ee.isLine){let An=Q.linewidth;An===void 0&&(An=1),Y.setLineWidth(An*Ct()),ee.isLineSegments?qt.setMode(H.LINES):ee.isLineLoop?qt.setMode(H.LINE_LOOP):qt.setMode(H.LINE_STRIP)}else ee.isPoints?qt.setMode(H.POINTS):ee.isSprite&&qt.setMode(H.TRIANGLES);if(ee.isBatchedMesh)if(j.get("WEBGL_multi_draw"))qt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let An=ee._multiDrawStarts,Ze=ee._multiDrawCounts,Fn=ee._multiDrawCount,Bt=ke?P.get(ke).bytesPerElement:1,bs=xe.get(Q).currentProgram.getUniforms();for(let En=0;En<Fn;En++)bs.setValue(H,"_gl_DrawID",En),qt.render(An[En]/Bt,Ze[En])}else if(ee.isInstancedMesh)qt.renderInstances(je,ln,ee.count);else if(te.isInstancedBufferGeometry){let An=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ze=Math.min(te.instanceCount,An);qt.renderInstances(je,ln,Ze)}else qt.render(je,ln)};function dh(I,X,te,Q){C!==null&&I.isNodeMaterial&&C.setObject(Q,I),Me===!0&&ae.setState(I,te,!1),I.transparent===!0&&I.side===Ft&&I.forceSinglePass===!1?(I.side=pn,I.needsUpdate=!0,Wr(I,X,Q),I.side=ps,I.needsUpdate=!0,Wr(I,X,Q),I.side=Ft):Wr(I,X,Q)}this.compile=function(I,X,te=null){te===null&&(te=I),C!==null&&C.renderStart(I,X,te),b=re.get(te),b.init(X),S.push(b),te.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),I!==te&&I.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),Ve=this.localClippingEnabled,Me=ae.init(this.clippingPlanes,Ve),Me===!0&&ae.setGlobalState(this.clippingPlanes,X),C!==null&&Ee.render(b.state.shadowsArray,te,X);let Q=new Set;return I.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Le=ee.material;if(Le)if(Array.isArray(Le))for(let Ye=0;Ye<Le.length;Ye++){let De=Le[Ye];dh(De,te,X,ee),Q.add(De)}else dh(Le,te,X,ee),Q.add(Le)}),b=S.pop(),C!==null&&C.renderEnd(),Q},this.compileAsync=function(I,X,te=null){let Q=this.compile(I,X,te);return new Promise(ee=>{function Le(){if(Q.forEach(function(Ye){let ke=xe.get(Ye).currentProgram;(ke===void 0||ke.isReady())&&Q.delete(Ye)}),Q.size===0){ee(I);return}setTimeout(Le,10)}j.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let uc=null;function Rp(I){uc&&uc(I)}function ph(){ys.stop()}function mh(){ys.start()}let ys=new bd;ys.setAnimationLoop(Rp),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(I){uc=I,me.setAnimationLoop(I),I===null?ys.stop():ys.start()},me.addEventListener("sessionstart",ph),me.addEventListener("sessionend",mh),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;C!==null&&C.renderStart(I,X);let te=me.enabled===!0&&me.isPresenting===!0,Q=E!==null&&(z===null||te)&&E.begin(M,z);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(X),X=me.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,X,z),b=re.get(I,S.length),b.init(X),b.state.textureUnits=Fe.getTextureUnits(),S.push(b),Ce.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Te.setFromArrayCamera(X):ce.setFromProjectionMatrix(Ce,si,X.reversedDepth),Ve=this.localClippingEnabled,Me=ae.init(this.clippingPlanes,Ve),T=Ie.get(I,v.length),T.init(),v.push(T),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ye=M.xr.getDepthSensingMesh();Ye!==null&&hc(Ye,X,-1/0,M.sortObjects)}hc(I,X,0,M.sortObjects),T.finish(),C!==null&&C.updateLights(b.state.lightsArray),M.sortObjects===!0&&T.sort(Ae,Wt),bt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,bt&&Xe.addToRenderList(T,I),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ae.beginShadows();let ee=b.state.shadowsArray;if(Ee.render(ee,I,X),Me===!0&&ae.endShadows(),(Q&&E.hasRenderPass())===!1){let Ye=T.opaque,De=T.transmissive;if(b.setupLights(),X.isArrayCamera){let ke=X.cameras;if(De.length>0)for(let nt=0,lt=ke.length;nt<lt;nt++){let wt=ke[nt];xh(Ye,De,I,wt)}bt&&Xe.render(I);for(let nt=0,lt=ke.length;nt<lt;nt++){let wt=ke[nt];gh(T,I,wt,wt.viewport)}}else De.length>0&&xh(Ye,De,I,X),bt&&Xe.render(I),gh(T,I,X)}z!==null&&B===0&&(Fe.updateMultisampleRenderTarget(z),Fe.updateRenderTargetMipmap(z)),Q&&E.end(M),I.isScene===!0&&I.onAfterRender(M,I,X),Ue.resetDefaultState(),G=-1,V=null,S.pop(),S.length>0?(b=S[S.length-1],Fe.setTextureUnits(b.state.textureUnits),Me===!0&&ae.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,C!==null&&C.renderEnd()};function hc(I,X,te,Q){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let Ye=X.isArrayCamera?Te:ce;if(!I.frustumCulled||I.intersectsFrustum(Ye)){Q&&$e.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ce);let De=de.update(I),ke=I.material;ke.visible&&T.push(I,De,ke,te,$e.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let Ye=X.isArrayCamera?Te:ce;if(!I.frustumCulled||I.intersectsFrustum(Ye)){let De=de.update(I),ke=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),$e.copy(I.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),$e.copy(De.boundingSphere.center)),$e.applyMatrix4(I.matrixWorld).applyMatrix4(Ce)),Array.isArray(ke)){let nt=De.groups;for(let lt=0,wt=nt.length;lt<wt;lt++){let je=nt[lt],Mt=ke[je.materialIndex];Mt&&Mt.visible&&T.push(I,De,Mt,te,$e.z,je,X)}}else ke.visible&&T.push(I,De,ke,te,$e.z,null,X)}}}let Le=I.children;for(let Ye=0,De=Le.length;Ye<De;Ye++)hc(Le[Ye],X,te,Q)}function gh(I,X,te,Q){let{opaque:ee,transmissive:Le,transparent:Ye}=I;b.setupLightsView(te),Me===!0&&ae.setGlobalState(M.clippingPlanes,te),Q&&Y.viewport(q.copy(Q)),ee.length>0&&qo(ee,X,te),Le.length>0&&qo(Le,X,te),Ye.length>0&&qo(Ye,X,te),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function xh(I,X,te,Q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let je=j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new hn(1,1,{generateMipmaps:!0,type:je?Jn:kn,minFilter:ks,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Le=b.state.transmissionRenderTarget[Q.id],Ye=Q.viewport||q;Le.setSize(Ye.z*M.transmissionResolutionScale,Ye.w*M.transmissionResolutionScale);let De=M.getRenderTarget(),ke=M.getActiveCubeFace(),nt=M.getActiveMipmapLevel();M.setRenderTarget(Le),M.getClearColor(J),fe=M.getClearAlpha(),fe<1&&M.setClearColor(16777215,.5),M.clear(),bt&&Xe.render(te);let lt=M.toneMapping;M.toneMapping=ci;let wt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),Me===!0&&ae.setGlobalState(M.clippingPlanes,Q),qo(I,te,Q),Fe.updateMultisampleRenderTarget(Le),Fe.updateRenderTargetMipmap(Le),j.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Mt=0,ln=X.length;Mt<ln;Mt++){let Zt=X[Mt],{object:qt,geometry:An,material:Ze,group:Fn}=Zt;if(Ze.side===Ft&&qt.layers.test(Q.layers)){let Bt=Ze.side;Ze.side=pn,Ze.needsUpdate=!0,vh(qt,te,Q,An,Ze,Fn),Ze.side=Bt,Ze.needsUpdate=!0,je=!0}}je===!0&&(Fe.updateMultisampleRenderTarget(Le),Fe.updateRenderTargetMipmap(Le))}M.setRenderTarget(De,ke,nt),M.setClearColor(J,fe),wt!==void 0&&(Q.viewport=wt),M.toneMapping=lt}function qo(I,X,te){let Q=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Le=I.length;ee<Le;ee++){let Ye=I[ee],{object:De,geometry:ke,group:nt}=Ye,lt=Ye.material;lt.allowOverride===!0&&Q!==null&&(lt=Q),De.layers.test(te.layers)&&vh(De,X,te,ke,lt,nt)}}function vh(I,X,te,Q,ee,Le){C!==null&&ee.isNodeMaterial&&C.setObject(I,ee),I.onBeforeRender(M,X,te,Q,ee,Le),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ee.onBeforeRender(M,X,te,Q,I,Le),ee.transparent===!0&&ee.side===Ft&&ee.forceSinglePass===!1?(ee.side=pn,ee.needsUpdate=!0,M.renderBufferDirect(te,X,Q,ee,I,Le),ee.side=ps,ee.needsUpdate=!0,M.renderBufferDirect(te,X,Q,ee,I,Le),ee.side=Ft):M.renderBufferDirect(te,X,Q,ee,I,Le),I.onAfterRender(M,X,te,Q,ee,Le)}function _h(I){let X=0;for(let te of I)te.texture!==null&&X++;return X}function Wr(I,X,te){X.isScene!==!0&&(X=pt);let Q=xe.get(I),ee=b.state.lights,Le=b.state.shadowsArray,Ye=ee.state.version,De=le.getParameters(I,ee.state,Le,X,te,b.state.lightProbeGridArray),ke=le.getProgramCacheKey(De),nt=Q.programs;Q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let lt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Q.envMap=U.get(I.envMap||Q.environment,lt),Q.envMapRotation=Q.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,nt===void 0&&(I.addEventListener("dispose",xt),nt=new Map,Q.programs=nt,Q.programVariants=new Map);let wt=nt.get(ke);if(wt!==void 0){if(Q.currentProgram===wt&&Q.lightsStateVersion===Ye)return bh(I,De),wt}else De.uniforms=le.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,te,De),I.onBeforeCompile(De,M),wt=le.acquireProgram(De,ke),nt.set(ke,wt),Q.uniforms=De.uniforms;let je=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(je.clippingPlanes=ae.uniform),bh(I,De),Q.needsLights=Dp(I),Q.lightsStateVersion=Ye,Q.needsLights&&(je.ambientLightColor.value=ee.state.ambient,je.sunLights.value=ee.state.sun,je.sunLightShadows.value=ee.state.sunShadow,je.directionalLights.value=ee.state.directional,je.directionalLightShadows.value=ee.state.directionalShadow,je.spotLights.value=ee.state.spot,je.spotLightShadows.value=ee.state.spotShadow,je.rectAreaLights.value=ee.state.rectArea,je.ltc_1.value=ee.state.rectAreaLTC1,je.ltc_2.value=ee.state.rectAreaLTC2,je.pointLights.value=ee.state.point,je.pointLightShadows.value=ee.state.pointShadow,je.hemisphereLights.value=ee.state.hemi,je.sunShadowMatrix.value=ee.state.sunShadowMatrix,je.sunShadowCascade.value=ee.state.sunShadowCascade,je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,je.spotLightMatrix.value=ee.state.spotLightMatrix,je.spotLightMap.value=ee.state.spotLightMap,je.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=_h(b.state.lightProbeGridArray),Q.currentProgram=wt,Q.uniformsList=null,wt}function Pp(I,X,te,Q,ee){let Le=xe.get(I),Ye=Le.currentProgram.id+","+Q+","+ee,De=Le.programVariants.get(Ye);return De===void 0?(De=Wr(I,X,te),Le.programVariants.set(Ye,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=Q,Le.toneMapping=ee),De}function yh(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=Ir.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function bh(I,X){let te=xe.get(I);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function Ip(I,X,te,Q,ee){X.isScene!==!0&&(X=pt),Fe.resetTextureUnits();let Le=X.fog,Ye=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,De=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:At.workingColorSpace,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,nt=U.get(Q.envMap||Ye,ke),lt=Q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,wt=!!te.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),je=!!te.morphAttributes.position,Mt=!!te.morphAttributes.normal,ln=!!te.morphAttributes.color,Zt=ci;Q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Zt=M.toneMapping);let qt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,An=qt!==void 0?qt.length:0,Ze=xe.get(Q),Fn=b.state.lights;if(Me===!0&&(Ve===!0||I!==V)){let jt=I===V&&Q.id===G;ae.setState(Q,I,jt)}let Bt=!1,bs=!1;Q.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Fn.state.version||ee.isBatchedMesh&&Ze.batching===!1||!ee.isBatchedMesh&&Ze.batching===!0||ee.isBatchedMesh&&Ze.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ze.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ze.instancing===!1||!ee.isInstancedMesh&&Ze.instancing===!0||ee.isSkinnedMesh&&Ze.skinning===!1||!ee.isSkinnedMesh&&Ze.skinning===!0||ee.isInstancedMesh&&Ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ze.instancingMorph===!1&&ee.morphTexture!==null||Ze.envMap!==nt||Q.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ae.numPlanes||Ze.numIntersection!==ae.numIntersection)||Ze.vertexAlphas!==lt||Ze.vertexTangents!==wt||Ze.morphTargets!==je||Ze.morphNormals!==Mt||Ze.morphColors!==ln||Ze.morphTargetsCount!==An||Ze.numLightProbeGrids!==_h(b.state.lightProbeGridArray)?Bt=!0:(Ze.outputColorSpace!==De||Ze.toneMapping!==Zt)&&(bs=!0):(Bt=!0,Ze.__version=Q.version);let En=Ze.currentProgram;(Bt===!0||bs===!0)&&(En=bs===!0?Pp(Q,X,ee,De,Zt):Wr(Q,X,ee),C&&Q.isNodeMaterial&&C.onUpdateProgram(Q,En,Ze));let Yo=!1,is=!1,Ms=!1,Nt=En.getUniforms(),wn=Ze.uniforms;if(Y.useProgram(En.program)&&(Yo=!0,is=!0,Ms=!0),Q.id!==G&&(G=Q.id,is=!0),Yo||V!==I){Y.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Nt.setValue(H,"projectionMatrix",I.projectionMatrix),Nt.setValue(H,"viewMatrix",I.matrixWorldInverse);let yn=Nt.map.cameraPosition;yn!==void 0&&yn.setValue(H,ct.setFromMatrixPosition(I.matrixWorld)),ne.logarithmicDepthBuffer&&Nt.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Nt.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),V!==I&&(V=I,is=!0,Ms=!0)}if(Ze.needsLights&&(Fn.state.sunShadowMap.length>0&&Nt.setValue(H,"sunShadowMap",Fn.state.sunShadowMap,Fe),Fn.state.directionalShadowMap.length>0&&Nt.setValue(H,"directionalShadowMap",Fn.state.directionalShadowMap,Fe),Fn.state.spotShadowMap.length>0&&Nt.setValue(H,"spotShadowMap",Fn.state.spotShadowMap,Fe),Fn.state.pointShadowMap.length>0&&Nt.setValue(H,"pointShadowMap",Fn.state.pointShadowMap,Fe)),ee.isSkinnedMesh){Nt.setOptional(H,ee,"bindMatrix"),Nt.setOptional(H,ee,"bindMatrixInverse");let jt=ee.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Nt.setValue(H,"boneTexture",jt.boneTexture,Fe))}ee.isBatchedMesh&&(Nt.setOptional(H,ee,"batchingTexture"),Nt.setValue(H,"batchingTexture",ee._matricesTexture,Fe),Nt.setOptional(H,ee,"batchingIdTexture"),Nt.setValue(H,"batchingIdTexture",ee._indirectTexture,Fe),Nt.setOptional(H,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Nt.setValue(H,"batchingColorTexture",ee._colorsTexture,Fe));let pi=te.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&k.update(ee,te,En),(is||Ze.receiveShadow!==ee.receiveShadow)&&(Ze.receiveShadow=ee.receiveShadow,Nt.setValue(H,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(wn.envMapIntensity.value=X.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=k2()),is){if(Nt.setValue(H,"toneMappingExposure",M.toneMappingExposure),Ze.needsLights&&Lp(wn,Ms),Le&&Q.fog===!0&&we.refreshFogUniforms(wn,Le),we.refreshMaterialUniforms(wn,Q,he,qe,b.state.transmissionRenderTarget[I.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let jt=y,yn=0;for(let Ci of b.state.lightProbeGridArray)Ci.texture!==null&&(jt.textures[yn]=Ci.texture,jt.min[yn]=Ci.boundingBox.min,jt.max[yn]=Ci.boundingBox.max,jt.resolution[yn]=Ci.resolution,jt.intensity[yn]=Ci.intensity,yn++);for(let Ci in jt)jt[Ci].length=yn;wn.probesSH.value=jt.textures,wn.probesMin.value=jt.min,wn.probesMax.value=jt.max,wn.probesResolution.value=jt.resolution,wn.probesIntensity.value=jt.intensity}Ir.upload(H,yh(Ze),wn,Fe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ir.upload(H,yh(Ze),wn,Fe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Nt.setValue(H,"center",ee.center),Nt.setValue(H,"modelViewMatrix",ee.modelViewMatrix),Nt.setValue(H,"normalMatrix",ee.normalMatrix),Nt.setValue(H,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let jt=Q.uniformsGroups;for(let yn=0,Ci=jt.length;yn<Ci;yn++){let Sh=jt[yn];Oe.update(Sh,En),Oe.bind(Sh,En)}}return En}function Lp(I,X){I.ambientLightColor.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function Dp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(I,X,te){let Q=xe.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),xe.get(I.texture).__webglTexture=X,xe.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:te,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let te=xe.get(I);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,te=0){z=I,D=X,B=te;let Q=null,ee=!1,Le=!1;if(I){let De=xe.get(I);if(De.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(H.FRAMEBUFFER,De.__webglFramebuffer),q.copy(I.viewport),ue.copy(I.scissor),Pe=I.scissorTest,Y.viewport(q),Y.scissor(ue),Y.setScissorTest(Pe),G=-1;return}else if(De.__webglFramebuffer===void 0)Fe.setupRenderTarget(I);else if(De.__hasExternalTextures)Fe.rebindTextures(I,xe.get(I.texture).__webglTexture,xe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let lt=I.depthTexture;if(De.__boundDepthTexture!==lt){if(lt!==null&&xe.has(lt)&&(I.width!==lt.image.width||I.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(I)}}let ke=I.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Le=!0);let nt=xe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[X])?Q=nt[X][te]:Q=nt[X],ee=!0):I.samples>0&&Fe.useMultisampledRTT(I)===!1?Q=xe.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?Q=nt[te]:Q=nt,q.copy(I.viewport),ue.copy(I.scissor),Pe=I.scissorTest}else q.copy(et).multiplyScalar(he).round(),ue.copy(He).multiplyScalar(he).round(),Pe=ft;if(te!==0&&(Q=F),Y.bindFramebuffer(H.FRAMEBUFFER,Q)&&Y.drawBuffers(I,Q),Y.viewport(q),Y.scissor(ue),Y.setScissorTest(Pe),ee){let De=xe.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,De.__webglTexture,te)}else if(Le){let De=X;for(let ke=0;ke<I.textures.length;ke++){let nt=xe.get(I.textures[ke]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ke,nt.__webglTexture,te,De)}}else if(I!==null&&te!==0){let De=xe.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,De.__webglTexture,te)}G=-1};function Mh(I){let X=xe.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=ne.textureFormatReadable(I.format),X.__typeReadable=ne.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,te,Q,ee,Le,Ye,De=0){if(!(I&&I.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye]),Array.isArray(ke)&&(ke=ke[0]),ke){let nt=Y.getBoundFramebuffer(H.READ_FRAMEBUFFER);Y.bindFramebuffer(H.READ_FRAMEBUFFER,ke);try{let lt=I.textures[De],wt=lt.format,je=lt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+De);let Mt=Mh(lt);if(Mt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-Q&&te>=0&&te<=I.height-ee&&H.readPixels(X,te,Q,ee,Se.convert(wt),Se.convert(je),Le)}finally{Y.bindFramebuffer(H.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(I,X,te,Q,ee,Le,Ye,De=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye]),Array.isArray(ke)&&(ke=ke[0]),ke)if(X>=0&&X<=I.width-Q&&te>=0&&te<=I.height-ee){let nt=Y.getBoundFramebuffer(H.READ_FRAMEBUFFER);Y.bindFramebuffer(H.READ_FRAMEBUFFER,ke);let lt=I.textures[De],wt=lt.format,je=lt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+De);let Mt=Mh(lt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ln),H.bufferData(H.PIXEL_PACK_BUFFER,Le.byteLength,H.STREAM_READ),H.readPixels(X,te,Q,ee,Se.convert(wt),Se.convert(je),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Y.bindFramebuffer(H.READ_FRAMEBUFFER,nt);let Zt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Wf(H,Zt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ln),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Le),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ln),H.deleteSync(Zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,te=0){let Q=Math.pow(2,-te),ee=Math.floor(I.image.width*Q),Le=Math.floor(I.image.height*Q),Ye=X!==null?X.x:0,De=X!==null?X.y:0;Fe.setTexture2D(I,0),Y.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,Ye,De,ee,Le),Y.unbindTexture()},this.copyTextureToTexture=function(I,X,te=null,Q=null,ee=0,Le=0){let Ye,De,ke,nt,lt,wt,je,Mt,ln,Zt=I.isCompressedTexture?I.mipmaps[Le]:I.image;if(te!==null)Ye=te.max.x-te.min.x,De=te.max.y-te.min.y,ke=te.isBox3?te.max.z-te.min.z:1,nt=te.min.x,lt=te.min.y,wt=te.isBox3?te.min.z:0;else{let Nt=Math.pow(2,-ee);Ye=Math.floor(I.width*Nt),De=Math.floor(I.height*Nt),I.isDataArrayTexture?ke=Zt.depth:I.isData3DTexture?ke=Math.floor(Zt.depth*Nt):ke=1,nt=0,lt=0,wt=0}Q!==null?(je=Q.x,Mt=Q.y,ln=Q.z):(je=0,Mt=0,ln=0);let qt=Se.convert(X.format),An=Se.convert(X.type),Ze;X.isData3DTexture?(Fe.setTexture3D(X,0),Ze=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Fe.setTexture2DArray(X,0),Ze=H.TEXTURE_2D_ARRAY):(Fe.setTexture2D(X,0),Ze=H.TEXTURE_2D),Y.activeTexture(H.TEXTURE0),Y.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),Y.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Y.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let Fn=Y.getParameter(H.UNPACK_ROW_LENGTH),Bt=Y.getParameter(H.UNPACK_IMAGE_HEIGHT),bs=Y.getParameter(H.UNPACK_SKIP_PIXELS),En=Y.getParameter(H.UNPACK_SKIP_ROWS),Yo=Y.getParameter(H.UNPACK_SKIP_IMAGES);Y.pixelStorei(H.UNPACK_ROW_LENGTH,Zt.width),Y.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Zt.height),Y.pixelStorei(H.UNPACK_SKIP_PIXELS,nt),Y.pixelStorei(H.UNPACK_SKIP_ROWS,lt),Y.pixelStorei(H.UNPACK_SKIP_IMAGES,wt);let is=I.isDataArrayTexture||I.isData3DTexture,Ms=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Nt=xe.get(I),wn=xe.get(X),pi=xe.get(Nt.__renderTarget),jt=xe.get(wn.__renderTarget);Y.bindFramebuffer(H.READ_FRAMEBUFFER,pi.__webglFramebuffer),Y.bindFramebuffer(H.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let yn=0;yn<ke;yn++)is&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xe.get(I).__webglTexture,ee,wt+yn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xe.get(X).__webglTexture,Le,ln+yn)),H.blitFramebuffer(nt,lt,nt+Ye,lt+De,je,Mt,je+Ye,Mt+De,H.DEPTH_BUFFER_BIT,H.NEAREST);Y.bindFramebuffer(H.READ_FRAMEBUFFER,null),Y.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ee!==0||I.isRenderTargetTexture||xe.has(I)){let Nt=xe.get(I),wn=xe.get(X);Y.bindFramebuffer(H.READ_FRAMEBUFFER,R),Y.bindFramebuffer(H.DRAW_FRAMEBUFFER,L);for(let pi=0;pi<ke;pi++)is?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Nt.__webglTexture,ee,wt+pi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Nt.__webglTexture,ee),Ms?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,Le,ln+pi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,Le),ee!==0?H.blitFramebuffer(nt,lt,nt+Ye,lt+De,je,Mt,je+Ye,Mt+De,H.COLOR_BUFFER_BIT,H.NEAREST):Ms?H.copyTexSubImage3D(Ze,Le,je,Mt,ln+pi,nt,lt,Ye,De):H.copyTexSubImage2D(Ze,Le,je,Mt,nt,lt,Ye,De);Y.bindFramebuffer(H.READ_FRAMEBUFFER,null),Y.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ms?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Ze,Le,je,Mt,ln,Ye,De,ke,qt,An,Zt.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Ze,Le,je,Mt,ln,Zt.width,Zt.height,ke,qt,Zt.data):H.texSubImage3D(Ze,Le,je,Mt,ln,Ye,De,ke,qt,An,Zt):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Le,je,Mt,Ye,De,qt,An,Zt.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Le,je,Mt,Zt.width,Zt.height,qt,Zt.data):H.texSubImage2D(H.TEXTURE_2D,Le,je,Mt,Ye,De,qt,An,Zt);Y.pixelStorei(H.UNPACK_ROW_LENGTH,Fn),Y.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Bt),Y.pixelStorei(H.UNPACK_SKIP_PIXELS,bs),Y.pixelStorei(H.UNPACK_SKIP_ROWS,En),Y.pixelStorei(H.UNPACK_SKIP_IMAGES,Yo),Le===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&H.generateMipmap(Ze),Y.unbindTexture()},this.initRenderTarget=function(I){xe.get(I).__webglFramebuffer===void 0&&Fe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Fe.setTextureCube(I,0):I.isData3DTexture?Fe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Fe.setTexture2DArray(I,0):Fe.setTexture2D(I,0),Y.unbindTexture()},this.resetState=function(){D=0,B=0,z=null,Y.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var nc=class extends ls{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Lt;e.deleteAttribute("uv");let t=new bn({side:pn}),i=new bn,s=new Fs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Dn(e,i,6),a=new Jt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Je(e,Ur(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Je(e,Ur(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Je(e,Ur(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Je(e,Ur(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Je(e,Ur(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Je(e,Ur(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ur(n){return new yo({color:0,emissive:16777215,emissiveIntensity:n})}var Nd=new Float64Array(1),Ld=new Int32Array(Nd.buffer);function Ud(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let b of i)s+=b.itemSize;let r=i.length>0?i[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),h=0;for(let b of i){let v=b.itemSize;for(let S=0;S<r;S++)for(let E=0;E<v;E++){let M=Math.trunc(b.getComponent(S,E)*l+c)+0;u[S*s+h+E]=M===M?M:.5}h+=v}let d=1;for(;d<r*2;)d<<=1;let f=d-1,p=new Uint32Array(d).fill(4294967295),x=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),m=new Uint32Array(o),_=0;for(let b=0;b<o;b++){let v=t?t.getX(b):b,S=x[v];if(S===4294967295){let E=v*s,M=-2128831035;for(let C=0;C<s;C++)Nd[0]=u[E+C],M^=Ld[0]^Ld[1],M=Math.imul(M,2654435761),M^=M>>>16;M=Math.imul(M,2246822507),M^=M>>>13,M=Math.imul(M,3266489909),M^=M>>>16;let w=M&f;for(;;){let C=p[w];if(C===4294967295){g[_]=v,S=_++,p[w]=v;break}let F=C*s,R=!0;for(let L=0;L<s;L++)if(u[F+L]!==u[E+L]){R=!1;break}if(R){S=x[C];break}w=w+1&f}x[v]=S}m[b]=S}let A=g.subarray(0,_),y=new Map,T=n.clone();for(let b in n.attributes)T.setAttribute(b,Dd(n.attributes[b],A,y));for(let b in n.morphAttributes)T.morphAttributes[b]=n.morphAttributes[b].map(v=>Dd(v,A,y));return T.setIndex(_>65535?new Ps(m.buffer,1):new Rs(m,1)),T}function Dd(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var Bo=new O;function hi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Bo.copy(e),Bo[i]=0,Bo.normalize();let c=.5*o/(o+a),u=1-Bo.angleTo(n)/l;return Math.sign(Bo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ic=class n extends Lt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,u=new O(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new O,g=.5/o;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[_+0]=hi(x,c,"z","y",r,i),f[_+1]=1-hi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[_+0]=1-hi(x,c,"z","y",r,i),f[_+1]=1-hi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[_+0]=1-hi(x,c,"x","z",r,e),f[_+1]=hi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[_+0]=1-hi(x,c,"x","z",r,e),f[_+1]=1-hi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[_+0]=1-hi(x,c,"x","y",r,e),f[_+1]=1-hi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[_+0]=hi(x,c,"x","y",r,e),f[_+1]=1-hi(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var on=n=>{let e=[...String(n)].reduce((t,i)=>Math.imul(t^i.codePointAt(0),16777619)>>>0,2166136261);return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},N=(n,{r:e=.8,m:t=0,e:i,ei:s=1,mapa:r,relieve:o,rep:a,dos:l,plano:c}={})=>{let u=new bn({color:n,roughness:e,metalness:t,...i&&{emissive:i,emissiveIntensity:s},...l&&{side:Ft},flatShading:!!c});return r&&(u.map=a?V2(r,a):r,o&&(u.bumpMap=u.map,u.bumpScale=o)),u},V2=(n,[e,t])=>{let i=n.clone();return i.wrapS=i.wrapT=Ln,i.repeat.set(e,t),i.needsUpdate=!0,i},We=(n,e="#cccccc")=>n==="metal"?N(e,{m:1,r:.24}):n==="oro"?N("#ffc53d",{m:.8,r:.24,e:"#a86400",ei:.4}):n==="cristal"?new vn({color:e,roughness:.06,metalness:0,transparent:!0,opacity:.34,clearcoat:1,envMapIntensity:1.8,side:Ft,depthWrite:!1}):n==="luz"?N(e,{e,ei:2.2}):n==="madera"?N("#ffffff",{mapa:It("madera"),r:.75,relieve:1}):n==="mate"?N(e,{r:1}):new vn({color:e,roughness:.38,clearcoat:.5,clearcoatRoughness:.3});function W(n,e,t,i,s=.02){let r=new Je(s>.004?new ic(n,e,t,3,Math.min(s,n/2.01,e/2.01,t/2.01)):new Lt(n,e,t),i);return r.castShadow=r.receiveShadow=!0,r}var Z=(n,e,t=0,i=0,s=0)=>{let r=new Je(n,e);return r.castShadow=r.receiveShadow=!0,r.position.set(t,i,s),r};function nn(n,e,t,i=!0){let s=new Dn(n,e,t.length),r=new Jt;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r??[0,0,0]),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix),o.c&&s.setColorAt(a,new ve(o.c))}),s.castShadow=i,s.receiveShadow=!0,s.frustumCulled=!1,s}var zu=new Map;function It(n){if(zu.has(n))return zu.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),s=on(n),r=(a,l)=>{for(let c=0;c<a;c++){i.fillStyle=s()<.5?`rgba(0,0,0,${l*s()})`:`rgba(255,255,255,${l*s()})`;let u=1+s()*5;i.fillRect(s()*e,s()*e,u,u)}};if(n==="huellas"){i.fillStyle="#808080",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){let l=s()*e,c=s()*e;i.strokeStyle=`rgba(${s()<.5?60:190},${s()<.5?60:190},120,.3)`,i.lineWidth=3;for(let u=1;u<7;u++)i.beginPath(),i.ellipse(l,c,u*7,u*9,a,0,5),i.stroke()}for(let a=0;a<60;a++){let l=s()*e,c=s()*e,u=i.createRadialGradient(l,c,0,l,c,50);u.addColorStop(0,s()<.5?"rgba(20,20,20,.35)":"rgba(235,235,235,.35)"),u.addColorStop(1,"rgba(128,128,128,0)"),i.fillStyle=u,i.fillRect(l-50,c-50,100,100)}}if(n==="adoquin"){i.fillStyle="#4d525b",i.fillRect(0,0,e,e);for(let a=0;a<9;a++)for(let l=0;l<9;l++){let c=105+s()*60;i.fillStyle=`rgb(${c},${c+3},${c+10})`,i.beginPath(),i.roundRect(l*57+(a%2?28:0)-14+s()*4,a*57+3+s()*4,48+s()*5,48+s()*4,14),i.fill()}r(3e3,.12)}else if(n==="madera"){i.fillStyle="#9a6b3f",i.fillRect(0,0,e,e);for(let a=0;a<4;a++){let l=s()*20-10;i.fillStyle=`rgb(${154+l},${107+l},${63+l})`,i.fillRect(a*128,0,125,e),i.strokeStyle="#5b3a1d55";for(let c=0;c<16;c++){i.beginPath();let u=a*128+s()*122;i.moveTo(u,0),i.bezierCurveTo(u+8*s(),170,u-8*s(),340,u,e),i.lineWidth=.6+s()*1.6,i.stroke()}i.fillStyle="#3a2412",i.fillRect(a*128+125,0,3,e)}}else if(n==="ladrillo"){i.fillStyle="#c9bfae",i.fillRect(0,0,e,e);for(let a=0;a<16;a++)for(let l=-1;l<8;l++){let c=s()*34;i.fillStyle=`rgb(${228-c},${219-c},${200-c})`,i.fillRect(l*64+(a%2?32:0)+2,a*32+2,60,28)}r(2500,.08)}else if(n==="hierba"){i.fillStyle="#5aa236",i.fillRect(0,0,e,e);for(let a=0;a<7e3;a++)i.fillStyle=["#6bbb3e","#4c9230","#80cc4b","#589f38"][s()*4|0],i.fillRect(s()*e,s()*e,2,3+s()*7)}else if(n==="arena"){i.fillStyle="#ecd29a",i.fillRect(0,0,e,e),r(9e3,.1),i.strokeStyle="#c9a96a40";for(let a=0;a<26;a++){i.lineWidth=3,i.beginPath();let l=a*20;i.moveTo(0,l),i.bezierCurveTo(170,l+14,340,l-14,e,l),i.stroke()}}else if(n==="roca"){i.fillStyle="#8b8d92",i.fillRect(0,0,e,e),r(9e3,.16);for(let a=0;a<40;a++)i.fillStyle=`rgba(0,0,0,${s()*.1})`,i.beginPath(),i.ellipse(s()*e,s()*e,20+s()*60,10+s()*30,s()*3,0,7),i.fill()}else if(n==="asfalto")i.fillStyle="#4a4e56",i.fillRect(0,0,e,e),r(12e3,.13);else if(n==="baldosa"){i.fillStyle="#d9dde3",i.fillRect(0,0,e,e);for(let a=0;a<4;a++)for(let l=0;l<4;l++){let c=232+s()*14;i.fillStyle=`rgb(${c},${c},${c+3})`,i.fillRect(l*128+3,a*128+3,122,122)}}else if(n==="teja"){i.fillStyle="#ffffff",i.fillRect(0,0,e,e);for(let a=0;a<12;a++)for(let l=-1;l<12;l++){let c=190+s()*60;i.fillStyle=`rgb(${c},${c},${c})`,i.beginPath(),i.roundRect(l*43+(a%2?21:0),a*43,40,48,[0,0,18,18]),i.fill(),i.strokeStyle="#0005",i.lineWidth=3,i.stroke()}}else if(n==="ventanas"||n==="ventanas-luz"){let a=n!=="ventanas";i.fillStyle=a?"#000":"#cfd3da",i.fillRect(0,0,e,e);for(let l=0;l<8;l++)for(let c=0;c<8;c++){let u=s()<.5;i.fillStyle=a?u?["#ffd98a","#ffc66b","#fff0c4"][s()*3|0]:"#000":u?"#8fa5c0":"#6f86a3",i.fillRect(c*64+12,l*64+12,40,44),a||(i.fillStyle="#ffffff35",i.fillRect(c*64+12,l*64+12,40,10))}}else if(n==="planeta"){i.fillStyle="#2f6fc4",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){i.fillStyle=["#4fa04a","#6cb35a","#c9b27a"][s()*3|0];let l=s()*e,c=90+s()*330;for(let u=0;u<14;u++)i.beginPath(),i.ellipse(l+(s()-.5)*90,c+(s()-.5)*70,10+s()*26,8+s()*18,s()*3,0,7),i.fill()}i.fillStyle="#fff",i.fillRect(0,0,e,26),i.fillRect(0,e-26,e,26);for(let a=0;a<60;a++)i.fillStyle=`rgba(255,255,255,${.25+s()*.4})`,i.beginPath(),i.ellipse(s()*e,s()*e,20+s()*50,4+s()*9,0,0,7),i.fill()}else if(n==="crateres"){i.fillStyle="#b4b6bb",i.fillRect(0,0,e,e),r(9e3,.1);for(let a=0;a<46;a++){let l=s()*e,c=s()*e,u=5+s()*s()*50;i.fillStyle="#8d9097",i.beginPath(),i.arc(l,c,u,0,7),i.fill(),i.fillStyle="#c9cbd0",i.beginPath(),i.arc(l+u*.14,c+u*.16,u*.84,0,7),i.fill(),i.fillStyle="#a4a7ad",i.beginPath(),i.arc(l+u*.05,c+u*.06,u*.74,0,7),i.fill()}}let o=new fn(t);return o.colorSpace=Ut,o.wrapS=o.wrapT=Ln,o.anisotropy=8,o.userData.n=n,zu.set(n,o),o}function Ki(n,{fondo:e="#ffffff",letra:t="#14181f",w:i=512,h:s=320,fuente:r="Montserrat"}={}){let o=new OffscreenCanvas(i,s),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,i,s),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle";let l=130,c;for(;l>16;l-=4){a.font=`800 ${l}px ${r}, sans-serif`,c=[];let h="";for(let d of String(n).split(/\s+/)){let f=h?h+" "+d:d;a.measureText(f).width>i*.88&&h?(c.push(h),h=d):h=f}if(c.push(h),c.length*l*1.12<s*.86&&c.every(d=>a.measureText(d).width<=i*.9))break}c.forEach((h,d)=>a.fillText(h,i/2,s/2+(d-(c.length-1)/2)*l*1.12));let u=new fn(o);return u.colorSpace=Ut,u.anisotropy=8,u}function Fd(n){let e=new OffscreenCanvas(256,256),t=e.getContext("2d");t.font='200px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(n,128,140);let i=new fn(e);return i.colorSpace=Ut,i}var Ws=Math.sin,Fr=Math.cos,an=Math.PI,_n=(n,e,t=0,i=0,s=0,r)=>{let o=new Je(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,s),r&&o.scale.set(...Array.isArray(r)?r:[r,r,r]),o.userData.hecho=!0,o},Gu=(n,e)=>"#"+new ve(n).multiplyScalar(e).getHexString(),Od={solapa:null,gola:!1,bufanda:!1,obi:!1,correa:null,cinto:!1,alambre:!1,sombrero:null,mono:!1,falda:null},Xs=n=>!!(n.armadura||n.tunica||n.bata||n.traje);function H2(n,e,t,i,s,r,o,a=40,l=18){let c=new Vt,u=[],h=[];for(let d=0;d<=l;d++)for(let f=0;f<=a;f++){let p=d/l,x=an+(f/a*2-1)*r*(1-.12*p),g=(e+(t-e)*p**.8)*(1+.075*p*Ws(f/a*an*9));u.push(Ws(x)*g,i+(s-i)*p,Fr(x)*g*o)}for(let d=0;d<l;d++)for(let f=0;f<a;f++){let p=d*(a+1)+f;h.push(p,p+a+1,p+1,p+1,p+a+1,p+a+2)}return c.setAttribute("position",new Qe(u,3)),c.setIndex(h),c.computeVertexNormals(),_n(c,n)}function Or(n,e,t,i){let s=i.mascara,r=Gu(s,.42),o="#0c0d10";n.clearRect(0,0,256,256),n.lineCap="round",n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.moveTo(128,20),n.lineTo(128,74),n.stroke();for(let a of[-1,1]){n.save(),n.translate(128+a*46,110),n.scale(a,1),n.fillStyle=o,n.beginPath(),n.moveTo(-26,4),n.lineTo(26,e==="triste"||e==="miedo"?0:-16),n.lineTo(30,14),n.lineTo(-18,20),n.closePath(),n.fill(),t&&(n.fillStyle="#ffffff",n.beginPath(),n.ellipse(2,5,11,6,-.12,0,7),n.fill(),n.fillStyle=i.brillo??"#3a2a1c",n.beginPath(),n.arc(0,5,5.5,0,7),n.fill()),n.strokeStyle=r,n.lineWidth=7,n.beginPath(),n.moveTo(-32,-8),n.lineTo(32,e==="triste"?-16:-32),n.stroke(),n.lineWidth=4,n.beginPath(),n.moveTo(-14,40),n.lineTo(38,66),n.stroke(),n.fillStyle=r;for(let[l,c]of[[62,-36],[66,6],[58,52],[40,96]])n.beginPath(),n.arc(l,c,5,0,7),n.fill();n.restore()}n.fillStyle=o,n.beginPath(),n.roundRect(86,186,84,28,7),n.fill(),n.fillStyle=s;for(let a=1;a<6;a++)n.fillRect(86+a*14-2,186,4,28)}var W2=n=>{let e=new Ht;for(let t=0;t<10;t++){let i=an/2+t*an/5,s=t%2?n*.42:n;e[t?"lineTo":"moveTo"](Fr(i)*s,Ws(i)*s)}return new Gn(e,{depth:n*.12,bevelEnabled:!1})};function Br(n,{K:e,tr:t,cab:i,cad:s,bra:r,pie:o,cy:a,P:l,M:c}){let[u,h,d]=e.cab,f=e.ez??.6,p=Math.max(...l.filter(y=>y[1]>e.hy*.5).map(y=>y[0]),.1),x=Math.max(e.sb+e.brazo[2],p),g=y=>(y.side=Ft,y),m=e.cad+e.hy,_=()=>We("oro"),A=y=>{for(let T=1;T<l.length;T++)if(l[T][1]>=y){let[b,v]=l[T-1],[S,E]=l[T];return(b+(S-b)*(y-v)/Math.max(.001,E-v))*f}return p*f};if(n.armadura){let y=c(n.armadura,{m:.72,r:.34}),T=c(Gu(n.armadura,.5),{m:.6,r:.45});for(let b of[0,1]){let v=_n(new _e(1,24,14,0,2*an,0,an*.56),y,0,-.01,0,[e.brazo[2]*1.75,e.brazo[2]*1.6,e.brazo[2]*1.75]),S=_n(new ze(e.brazo[3]*1.65,e.brazo[3]*1.35,e.brazo[1]*.72,20),y,0,-e.brazo[1]*.52,0),E=_n(new it(e.brazo[3]*1.55,e.brazo[3]*.2,8,24),T,0,-e.brazo[1]*.18,0);E.rotation.x=an/2,r[b].add(v),r[b].b.add(S,E);let[,M,,w]=e.pierna,C=_n(new ze(w*1.75,w*1.5,M*.74,20),y,0,-M*.5,0),F=_n(new _e(w*1.7,18,12),T,0,0,w*.35);o[b].b.add(C,F)}for(let b of[.12,.3]){let v=_n(new it(A(e.hy*b)/f*1.02,p*.035,8,40),T,0,e.hy*b,0);v.rotation.x=an/2,v.scale.y=f,t.add(v)}}if(n.tunica){let y=g(c(n.tunica)),T=["sentado","cae","corre"].includes(n.hace),b=Math.max(l[2][0],.12)*1.08,v=Math.max(b*1.32,(e.sp+e.pierna[2])*1.3),S=e.cad*(T?.42:.9),E=_n(new Gt([[b,.12],[Math.max(b*1.1,v*.86),0],[v*.92,-S*.22],[v*.94,-S*.7],[v,-S]].reverse().map(w=>new se(...w)),36),y);E.scale.z=1,s.traverse(w=>{w.isMesh&&w!==E&&w.parent===s&&(w.visible=!1)});let M=_n(new it(b*1.03,b*.13,8,36),c(n.cinturon??Gu(n.tunica,.5)),0,e.cinto??.08,0);M.rotation.x=an/2,M.scale.y=Math.max(f,.75),s.add(E,M)}if(n.pecho){let y=e.hy*.7,T=A(y)+.006,b=c(n.pecho_color??"#ffffff",{r:.5}),v=n.pecho==="estrella"?_n(W2(p*.42),b,0,y,T):n.pecho==="franjas"?new $:_n(new ze(p*.34,p*.34,.02,32),b,0,y,T);if(n.pecho==="circulo"?v.rotation.x=an/2-.2:v.rotation.x=-.16,n.pecho==="franjas"){v.rotation.x=0;for(let S=-2;S<=2;S++){let E=S*.3,M=l[3]?l[3][0]*1.03:p*.9,w=_n(new Qt(p*.055,e.hy*.26,4,8),b,Ws(E)*M,e.hy*.22,Fr(E)*M*f);w.rotation.y=E,v.add(w)}}t.add(v)}if(n.capa){let y=g(c(n.capa,{r:.95})),T=new $,b=e.hy+e.brazo[2]*.6;T.position.y=b,T.add(H2(y,x*1.02,x*1.5,0,-m*.93,an*.4,.72)),t.add(T),T.userData.capa=!0;let v=_n(new it(p*.72,e.brazo[2]*.75,12,36),y,0,Math.min(e.cuello,b+e.brazo[2]*.3),-.01);v.rotation.x=an/2+.12,v.scale.y=Math.max(f,.7)*1.05,t.add(v);for(let S of[-1,1]){let E=_n(new ze(p*.13,p*.13,p*.08,22),_(),S*p*.55,b-e.brazo[2]*.3,p*f*.86+.02);E.rotation.x=an/2-.25,t.add(E)}}if(n.capucha){let y=g(c(n.capucha,{r:.95})),T=.86,b=_n(new _e(1,40,24,an/2+T,2*an-2*T,0,an*.86),y,0,a+h*.06,-d*.08,[u*1.27,h*1.27,d*1.34]);i.add(b);let v=[];for(let E=0;E<=24;E++){let M=.1+E/24*an*.76,w=Ws(M);v.push([-Fr(an/2+T)*w*u*1.27,Fr(M)*h*1.27,Ws(an/2+T)*w*d*1.34])}let S=[...v].reverse().map(([E,M,w])=>new O(-E,M,w)).concat(v.map(E=>new O(...E)));i.add(_n(new dn(new xn(S),80,u*.13,10),y,0,a+h*.06,-d*.08)),i.add(_n(new _e(1,28,14,0,2*an,0,an/2),y,0,a+h*.5,-d*.3,[u*1.1,h*.92,d*1.12]))}if(n.corona){let y=_(),T=a+h*.72,b=9;i.add(_n(new ze(u*.98,u*.92,h*.26,36,1,!0),g(y),0,T,-d*.04));for(let v=0;v<b;v++){let S=v/b*2*an;i.add(_n(new gt(u*.17,h*.42,8),y,Ws(S)*u*.97,T+h*.32,Fr(S)*u*.97-d*.04))}}if(n.escudo){let y=new $,T=e.brazo[1]*1.15;[[1,n.escudo],[.76,"#f1f1ee"],[.54,n.escudo],[.32,"#f1f1ee"]].forEach(([b,v],S)=>{let E=_n(new ze(T*b,T*b,.03,48),c(v,{m:.35,r:.4}),0,S*.012,0);y.add(E)}),y.rotation.z=an/2,y.position.set(-e.brazo[3]*1.8,-e.brazo[1]*.5,0),r[0].b.add(y)}}var Ot=Math.PI,St=Math.sin,Tn=Math.cos,Ys=(n,e)=>"#"+new ve(n).multiplyScalar(e).getHexString(),kd=`float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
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
{float gh=${i?"fb(vGp*9.)*.02+gC*.004":e==="tela"?"gC*.0005+fb(vGp*14.)*.004":"fb(vGp*40.)*.0008"};vec3 gx=dFdx(-vViewPosition),gy=dFdy(-vViewPosition);vec3 r1=cross(gy,normal),r2=cross(normal,gx);float dt=dot(gx,r1);vec3 gg=sign(dt)*(dFdx(gh)*r1+dFdy(gh)*r2);normal=normalize(abs(dt)*normal-gg);}`)};let r=n.customProgramCacheKey?.bind(n);return n.customProgramCacheKey=()=>"gastado"+e+t+(r?.()??""),n.needsUpdate=!0,n}var Qi=(n,e=.92)=>Kn(N(n,{r:e}),"tela"),Bd=n=>Kn(N(n,{r:.55}),"piel"),zd=new Map;function cn(n,e,t,i,{r:s=.035,arruga:r=.009,canale:o=0,s:a=0,baja:l=0}={}){let c=[n,e,t,s,r,o,a,l].join(),u=zd.get(c);if(!u){u=new Lt(n,e,t,o?48:18,o?3:26,o?24:12),u.deleteAttribute("uv"),u.deleteAttribute("normal"),u=Ud(u,1e-5);let d=u.attributes.position,f=new O,p=new O,x=[n/2-s,e/2-s,t/2-s];for(let g=0;g<d.count;g++){f.fromBufferAttribute(d,g);let m=new O(...["x","y","z"].map((b,v)=>Math.max(-x[v],Math.min(x[v],f[b]))));p.copy(f).sub(m),p.lengthSq()>1e-10&&(p.normalize(),f.copy(m).addScaledVector(p,s));let _=Math.atan2(f.x/n,f.z/t),A=f.y/e,y=r*(St(A*23+1.7*St(_*2+a)+a)*.55+St(A*41+2.3*St(_*3+a*2)+a*3)*.3+St(_*5+A*9+a)*.35)*(.5+.8*Math.max(0,l?.5-A:.6)),T=new O(p.x,p.y*.3,p.z);f.addScaledVector(T,y+(o?o*St(Math.abs(p.z)>Math.abs(p.x)?f.x*190:f.z*190):0)),d.setXYZ(g,f.x,f.y,f.z)}u.computeVertexNormals(),zd.set(c,u)}let h=new Je(u,i);return h.castShadow=h.receiveShadow=!0,h.userData.hecho=!0,h}function X2(n,e,t,i,s){n.clearRect(0,0,256,256);let r="#17120f",o=124,a=e==="miedo"||e==="sorpresa";n.lineCap=n.lineJoin="round";for(let c of[-1,1]){let u=128+c*37;if(!t||e==="feliz"&&i>.5)n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.moveTo(u-12,o+3),n.quadraticCurveTo(u,o+(t?-11:9),u+12,o+3),n.stroke();else if(a&&(n.fillStyle="#f7f3ec",n.beginPath(),n.ellipse(u,o,17,23,0,0,7),n.fill(),n.strokeStyle=r,n.lineWidth=3,n.stroke()),n.fillStyle=r,n.beginPath(),n.ellipse(u,o,a?7:10.5,a?9:20,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(u-3,o-(a?4:8),a?2:3.2,a?2.4:4.6,0,0,7),n.fill(),e==="enfado"||e==="triste"){n.globalCompositeOperation="destination-out",n.beginPath();let p=e==="enfado"?1:-1;n.moveTo(u-c*20,o-8+p*8),n.lineTo(u+c*20,o-14-p*4),n.lineTo(u+c*20,o-32),n.lineTo(u-c*20,o-32),n.closePath(),n.fill(),n.globalCompositeOperation="source-over"}let[h,d]={enfado:[10,-7],triste:[-9,5],miedo:[-11,1],sorpresa:[-12,-12],duda:c<0?[2,2]:[-9,-12],feliz:[-3,-2]}[e]??[0,0],f=o-37;n.strokeStyle=Ys(s.pelo,.55),n.lineWidth=6,n.beginPath(),n.moveTo(u-c*14,f+h),n.lineTo(u+c*15,f+d),n.stroke(),n.strokeStyle="#d8574a88",n.lineWidth=3;for(let p=0;p<3;p++)n.beginPath(),n.moveTo(u+c*14+p*7,o+25),n.lineTo(u+c*14+p*7-4,o+36),n.stroke();s.gafas&&(n.strokeStyle="#1d2026",n.lineWidth=5,n.beginPath(),n.roundRect(u-26,o-25,52,50,14),n.stroke())}s.gafas&&(n.beginPath(),n.moveTo(117,o-3),n.lineTo(139,o-3),n.stroke());let l=171;if(n.strokeStyle=r,n.lineWidth=5,s.barba){let c=u=>190-46*Math.min(1,Math.abs(u-128)/128)**2.4*1;n.fillStyle=s.pelo,n.beginPath(),n.moveTo(0,256);for(let u=0;u<=256;u+=8)n.lineTo(u,c(u)+(u/8%2?5:-3));n.lineTo(256,256),n.closePath(),n.fill(),n.lineWidth=2;for(let u=0;u<190;u++){let h=u*61.8%256,d=c(h)+4+u*37%70;n.strokeStyle=u%2?"#ffffff2c":"#00000038",n.beginPath(),n.moveTo(h,d),n.lineTo(h+(h-128)*.03,d+13),n.stroke()}n.fillStyle=s.pelo,n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.ellipse(128,l-11,27,6,0,0,7),n.fill()}if(i>.15)n.fillStyle="#3a0f12",n.beginPath(),n.ellipse(128,l,a?9:13,3+10*i,0,0,7),n.fill(),i>.5&&(n.fillStyle="#b84a50",n.beginPath(),n.ellipse(128,l+6*i,7,3.4*i,0,0,7),n.fill());else{let c={feliz:11,triste:-9,enfado:-5,miedo:-4,sorpresa:0}[e]??1;n.beginPath(),n.moveTo(113,l-c*.3),n.quadraticCurveTo(128,l+c,143,l-c*.3-(e==="duda"?5:0)),n.stroke()}}var q2=(()=>{let n;return()=>{if(n)return n;n=new gt(1,1,6,7),n.translate(0,.5,0);let e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getY(t),s=(i<.35,1);e.setXYZ(t,e.getX(t)*s*(1.15-.15*i),i,e.getZ(t)*.42-.42*i*i*4)}return n.computeVertexNormals(),n}})(),jn=.272,sc=.25,qs=.25;function Y2(n,e,t){let i=e.peinado??"revuelto",s=[],r=new ve(e.pelo),o=new O(0,1,0),a=(d,f)=>{let p=new O(St(f)*St(d),Tn(f),St(f)*Tn(d)),x=_=>{let A=new O(St(_)*St(d),Tn(_),St(_)*Tn(d)),y=((Math.abs(St(_))/jn)**4+(Math.abs(Tn(_))/sc)**4)**-.25;return A.multiplyScalar(y)},g=x(f),m=x(f+.05).sub(g).normalize();return{P:g,t:m,n:p}},l=(d,f,p,x,g,m=0)=>{let{P:_,t:A,n:y}=a(d,f),T=new O().crossVectors(y,A),b=A.clone().multiplyScalar(Tn(g)).addScaledVector(y,St(g)).addScaledVector(T,m).normalize(),v=new O().crossVectors(b,y).normalize(),S=new O().crossVectors(v,b),E=new Rt().makeBasis(v,b,S),M={};r.getHSL(M),s.push({q:new oi().setFromRotationMatrix(E),p:_.addScaledVector(y,-.012),s:[x,p,x],c:new ve().setHSL(M.h+(t()-.5)*.02,M.s*(.8+.3*t()),Math.min(.92,M.l*(.62+.75*t())))})},c=e.gorro,u=d=>Math.abs(Math.atan2(St(d),Tn(d)))<1.05,h=()=>{let d=[[jn+.012,.375],[jn+.012,.425]];for(let p=1;p<=8;p++)d.push([jn-.073+.085*Tn(p/8*Ot/2),.427+.085*St(p/8*Ot/2)]);d.push([.001,.515]),n.add(Z(new Gt(d.map(p=>new se(...p)),40),Kn(N(Ys(e.pelo,.7),{r:.85}),"piel")));let f=Z(new ze(jn*1.02,jn*.98,.26,28,1,!0,Ot*.5+.5,Ot-1),Qi(Ys(e.pelo,.5)),0,qs+.02,0);n.add(f)};if(i==="rizado"){h();let d=[];for(let f=0;f<230;f++){let p=t()*2*Ot,x=Math.abs(Math.atan2(St(p),Tn(p)))<1.35?t()*1.02:t()*1.62;if(c&&x<1)continue;let{P:g,n:m}=a(p,x);d.push({p:g.addScaledVector(m,.01+t()*.045).toArray().map((_,A)=>_+(A===1?qs:0)),s:.03+t()*.032,c:r.clone().multiplyScalar(.6+.8*t())})}n.add(nn(new en(1,2),Kn(N("#ffffff",{r:.8}),"tela"),d))}else if(i!=="calvo"){let d=i==="corto"||i==="mono",f=i==="cresta",p=[[.12,10],[.38,16],[.66,22],[.95,26],[1.25,24],[1.55,20],[1.8,16]];for(let[m,_]of p)for(let A=0;A<_;A++){let y=A/_*2*Ot+t()*.3,T=m+(t()-.5)*.2;if(u(y)&&T>.8||c&&T<1.05)continue;if(f&&Math.abs(St(y))*St(T)>.42&&T<1.1){l(y,T,.09,.03,.1);continue}let v=i==="largo"&&T>.9?.42+t()*.18:f?.24+t()*.08:d?.13+t()*.05:.19+t()*.11,S=f?1.15:i==="largo"?.08+t()*.12:d?.12+t()*.2:T<.8?.35+t()*.6:.2+t()*.4;l(y,T,v,.062+t()*.034,S,(t()-.5)*(d||i==="largo"?.4:.9))}if(!f)for(let m=0;m<15;m++){let _=(m/14-.5)*2.3+(t()-.5)*.08;l(_,c?1:.82+t()*.12,(d?.09:.105)+t()*.065,.058+t()*.026,.12+t()*.16,(t()-.5)*.5)}let x=new Dn(q2(),Kn(N("#ffffff",{r:.7,dos:!0}),"piel"),s.length),g=new Rt;if(s.forEach((m,_)=>{g.compose(m.p.setY(m.p.y+qs),m.q,new O(...m.s)),x.setMatrixAt(_,g),x.setColorAt(_,m.c)}),x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,n.add(x),h(),i==="mono"){let m=[];for(let _=0;_<60;_++){let A=t()*7,y=Math.acos(2*t()-1);m.push({p:[St(y)*Tn(A)*.1,.55+Tn(y)*.09,-.16+St(y)*St(A)*.1],s:[.035,.05,.035],r:[A,y,0],c:r.clone().multiplyScalar(.6+.7*t())})}n.add(nn(new en(1,1),Kn(N("#ffffff",{r:.7}),"tela"),m))}}if(c){let d=Qi(typeof e.gorro=="string"?e.gorro:Ys(e.ropa,.7)),f=new Gt([[.001,.3],[.1,.29],[.2,.25],[.275,.16],[.295,.04]].reverse().map(m=>new se(...m)),60),p=f.attributes.position;for(let m=0;m<p.count;m++){let _=Math.atan2(p.getX(m),p.getZ(m)),A=1+.014*St(_*34);p.setX(m,p.getX(m)*A),p.setZ(m,p.getZ(m)*A)}f.computeVertexNormals();let x=Z(f,d,0,qs+.07,-.01),g=Z(new it(.29,.034,10,60),d,0,qs+.13,-.01);g.rotation.x=Ot/2,g.scale.z=1.7,n.add(x,g)}}var Gd=["sudadera","chaqueta","sudadera","jersey","camiseta"];function Vd(n){let e=n,t=on(n.nombre+"barrio"),i=Xs(n),s=new $,r=[...String(n.nombre)].reduce((z,G)=>z*31+G.codePointAt(0)>>>0,7);i&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&Ys(n.armadura,.55))??n.pantalon});let o=i?n.traje&&!n.pecho&&!n.tunica&&!n.bata?"traje":"liso":Gd.includes(n.prenda)?n.prenda:n.pecho?"jersey":n.nombre?.startsWith("Vecino")?Gd[r%5]:"sudadera",a=n.armadura&&!n.tunica?Kn(N(n.ropa,{m:.7,r:.4}),"piel"):Qi(n.ropa),l=Qi(Ys(n.ropa,.74)),c=Qi(n.pantalon,.95),u=Bd(n.mascara??n.piel),h=n.armadura?Kn(N(Ys(n.armadura,.55),{m:.6,r:.45}),"piel"):Bd(n.piel),d=Qi("#e4ddd0"),f=new $;f.position.y=.8,s.add(f);let p=new $;f.add(p);let x=(z,G,V=0,q=0,ue=0,Pe=0,J=0)=>(G.position.set(V,q,ue),G.rotation.set(Pe,0,J),z.add(G),G);if(o==="chaqueta"||o==="traje"){x(p,cn(.76,.79,.38,o==="traje"?Qi("#e9e6de"):d,{s:r%7,arruga:.005}),0,.4,0);for(let z of[-1,1])x(p,cn(o==="traje"?.335:.3,.82,.44,a,{s:z+r%5,r:.04,arruga:o==="traje"?.003:.011}),z*(o==="traje"?.244:.262),.4,0),o==="traje"&&x(p,cn(.09,.44,.03,l,{r:.012,arruga:0}),z*.1,.56,.222,0,z*-.2);if(x(p,cn(.8,.82,.2,a,{s:3,arruga:.006}),0,.4,-.125),o==="traje"){let z=Kn(N("#8f2226",{r:.5}),"tela");x(p,cn(.085,.46,.02,z,{r:.008,arruga:0}),0,.47,.2),x(p,cn(.1,.07,.035,z,{r:.012,arruga:0}),0,.73,.2)}else{let z=Z(new it(.235,.05,10,40,Ot*1.45),a,0,.8,-.02);z.rotation.set(Ot/2,0,Ot*.77+Ot/2+0),p.add(z);for(let G of[-1,1])for(let V=0;V<14;V++)x(p,W(.012,.02,.012,N("#b9b4a6",{m:.8,r:.35}),.002),G*.118,.04+V*.055,.226)}}else if(x(p,cn(.8,.8,.41,a,{s:r%7,r:.045,arruga:o==="camiseta"?.006:.011,baja:1}),0,.4,0),o!=="liso"&&o!=="camiseta"&&x(p,cn(.79,.085,.405,l,{canale:.004,arruga:0,r:.03}),0,.03,0),o==="sudadera"){let z=x(p,cn(.46,.2,.035,a,{r:.016,arruga:.003}),0,.2,.213);z.scale.y=1;for(let V of[-1,1])x(p,cn(.012,.17,.02,l,{r:.004,arruga:0}),V*.222,.215,.225,0,V*-.22);let G=Z(new it(.235,.062,12,44),a,0,.8,-.015);G.rotation.x=Ot/2-.16,G.scale.set(1.12,.86,1.1),p.add(G),x(p,cn(.5,.3,.13,a,{r:.06,arruga:.012,s:2}),0,.67,-.25,.1);for(let V of[-1,1])x(p,Z(new ze(.0095,.0095,.23,8),d),V*.085,.6,.222,-.02,V*.05),x(p,Z(new ze(.013,.013,.035,8),N("#8d8a82",{m:.8,r:.3})),V*.091,.475,.224)}else if(o==="jersey"||o==="camiseta"){let z=Z(new it(.225,.028,10,40),l,0,.8,0);if(z.rotation.x=Ot/2,z.scale.y=.78,p.add(z),o==="jersey"&&!n.pecho)for(let G of[.42,.5])x(p,cn(.808,.05,.42,G<.45?d:l,{r:.03,arruga:.006}),0,G,0)}let g=new $;g.position.y=.8,p.add(g);let m=.085,_=[[.001,0],[jn-m,0]];for(let z=1;z<=8;z++)_.push([jn-m+m*St(z/8*Ot/2),m-m*Tn(z/8*Ot/2)]);for(let z=0;z<=8;z++)_.push([jn-m+m*Tn(z/8*Ot/2),sc*2-m+m*St(z/8*Ot/2)]);_.push([.001,sc*2]);let A=Z(new Gt(_.map(z=>new se(...z)),48),u);g.add(A);let y=new OffscreenCanvas(512,512),T=y.getContext("2d");T.scale(2,2);let b=new fn(y);b.colorSpace=Ut,b.anisotropy=8;let v=1.86,S=new Je(new ze(jn+.002,jn+.002,.46,40,1,!0,-v/2,v),new bn({map:b,transparent:!0,depthWrite:!1,roughness:.6}));S.position.y=qs,g.add(S),!n.capucha&&!n.mascara&&Y2(g,n,t);let E=(z,G)=>{let V=new $,q=new $;return q.position.y=-z,V.add(q),V.b=q,V},M=o==="camiseta",w=o==="traje"||M?.004:.013,C=[-1,1].map(z=>{let G=E(.2,.4);x(G,cn(.385,.44,.4,a,{s:z+3,r:.045,arruga:w}),0,-.02,0);let V=G.b;return M?x(V,cn(.35,.4,.365,h,{r:.045,arruga:0}),0,-.2,0):(x(V,cn(.375,.3,.39,a,{s:z+9,r:.045,arruga:w*1.2,baja:1}),0,-.125,0),x(V,cn(.35,.07,.365,l,{canale:o==="traje"?0:.004,r:.025,arruga:0}),0,-.285,0),x(V,cn(.325,.13,.34,h,{r:.045,arruga:0}),0,-.36,0)),G.position.set(z*.597,.6,0),p.add(G),G}),F=Qi(["#2b2a2c","#7a2a26","#3c4a63","#5a4532"][r%4],.7),R=Kn(N("#ded8ca",{r:.8}),"tela"),L=[-1,1].map(z=>{let G=E(.4,.4);return x(G,cn(.392,.43,.4,c,{s:z+5,r:.04,arruga:.008}),0,-.195,0),x(G.b,cn(.4,.31,.41,c,{s:z+11,r:.04,arruga:.015,baja:1}),0,-.14,0),x(G.b,cn(.37,.1,.46,F,{r:.04,arruga:0}),0,-.325,.03),x(G.b,cn(.385,.04,.48,R,{r:.012,arruga:0}),0,-.38,.03),G.position.set(z*.2,0,0),f.add(G),G});(i||n.pecho||n.capa||n.corona||n.escudo||n.capucha)&&Br({...e,traje:e.traje},{K:{cinto:.15,cab:[jn,sc,jn],cuello:.8,hy:.8,sb:.6,brazo:[.4,.4,.21,.2],pierna:[.4,.4,.2,.2],sp:.2,cad:.8,ez:.52},tr:p,cab:g,cad:f,bra:C,pie:L,cy:qs,P:[[0,-.05],[.38,-.02],[.4,.05],[.4,.4],[.4,.74],[.24,.8],[0,.81]],M:(z,G={})=>Kn(N(z,{r:.85,...G}),"tela")}),n.mochila&&x(p,cn(.56,.6,.24,Qi("#8a6a3c"),{r:.07}),0,.4,-.33),n.ser==="nino"&&s.scale.setScalar(.74);let D="";return{g:s,cad:f,tr:p,cab:g,bra:C,pie:L,pinta:(z,G,V)=>{let q=z+G+V.toFixed(1);q!==D&&(D=q,n.mascara?Or(T,z,G,n):X2(T,z,G,V,n),b.needsUpdate=!0)},alto:n.ser==="nino"?1.55:2.1}}var ku=new Map;function Z2(n){if(ku.has(n))return ku.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),s=on(n),r=a=>`rgb(${a},${a},${a})`;if(n==="tablones")for(let a=0;a<16;a++){i.fillStyle=r(205+s()*40),i.fillRect(0,a*32,e,32);let l=i.createLinearGradient(0,a*32,0,a*32+32);l.addColorStop(0,"#0009"),l.addColorStop(.16,"#0000"),l.addColorStop(1,"#fff3"),i.fillStyle=l,i.fillRect(0,a*32,e,32);for(let c=0;c<12;c++)i.fillStyle=`rgba(0,0,0,${s()*.12})`,i.fillRect(s()*e,a*32+4+s()*26,40+s()*160,1)}if(n==="pizarras")for(let a=0;a<16;a++)for(let l=-1;l<12;l++)i.fillStyle=r(110+s()*110),i.fillRect(l*46+(a%2?23:0),a*32,45,31),i.fillStyle="#0007",i.fillRect(l*46+(a%2?23:0),a*32+27,45,5);if(n==="cesped"){i.fillStyle="#5a6a3a",i.fillRect(0,0,e,e);for(let a=0;a<15e3;a++)i.fillStyle=["#6f7c43","#4b5b30","#808a4e","#3f4c2a","#8d8a55"][s()*5|0],i.fillRect(s()*e,s()*e,1.4,3+s()*6)}if(n==="losas")for(let a=0;a<4;a++)for(let l=0;l<4;l++){i.fillStyle=r(165+s()*35),i.fillRect(l*128,a*128,128,128),i.strokeStyle="#0008",i.lineWidth=4,i.strokeRect(l*128,a*128,128,128);for(let c=0;c<160;c++)i.fillStyle=`rgba(0,0,0,${s()*.13})`,i.fillRect(l*128+s()*124,a*128+s()*124,2,2)}let o=new fn(t);return o.colorSpace=Ut,o.wrapS=o.wrapT=Ln,o.anisotropy=8,ku.set(n,o),o}var xs=(n,e,t,i,s=.9)=>{let r=Z2(e).clone();r.repeat.set(t,i),r.needsUpdate=!0;let o=N(n,{r:s});return o.map=o.bumpMap=r,o.bumpScale=2.4,o},kt=(n,e,t=0,i=0,s=0,r=0)=>(e.position.set(t,i,s),e.rotation.y=r,n.add(e),e);function $2(n,e){let t=new $,i=3.6+n()*1.2,s=2.9+(n()<.5?1.7:0),r=4.4+n(),o=1.5+n()*.7,a=["#8f9c8a","#a08a6a","#6f8590","#9a6a58","#b3aa94","#5f7468"][n()*6|0],l=xs(a,"tablones",1,s/2.2),c=N("#d6cfbf",{r:.85}),u=xs(["#5d4a44","#4a4f57","#7a4238"][n()*3|0],"pizarras",2,1.6);kt(t,W(i,s,r,l,0),0,s/2,0),kt(t,W(i+.12,.3,r+.12,N("#77736a",{r:1}),0),0,.15,0);for(let m of[-1,1])for(let _ of[-1,1])kt(t,W(.12,s,.12,c,0),m*i/2,s/2,_*r/2);let h=new Ht;h.moveTo(-i/2,0),h.lineTo(i/2,0),h.lineTo(0,o),h.closePath();let d=new Je(new Gn(h,{depth:r,bevelEnabled:!1}),xs(a,"tablones",.45,.45));d.castShadow=!0,kt(t,d,0,s,-r/2);let f=Math.hypot(i/2+.3,o*(1+.6/i)),p=Math.atan2(o,i/2);for(let m of[-1,1]){let _=W(f,.1,r+.7,u,0);_.rotation.z=-m*p,_.position.set(m*(i/4+.06),s+o/2-.01,0),t.add(_)}let x=(m,_,A,y,T=1)=>{let b=new $,v=e&&n()<.62,S=v?N("#ffcf85",{e:"#ff9d3a",ei:1.5+n()}):N("#26323c",{r:.12,m:.3});kt(b,W(.72*T,.95*T,.05,S,0));for(let[E,M,w,C]of[[.86,.08,0,.5],[.92,.1,0,-.5],[.08,1.05,-.4,0],[.08,1.05,.4,0],[.72,.035,0,0],[.035,.95,0,0]])kt(b,W(E*T,M*T,.1,c,0),w*T,C*T,.03);kt(t,b,m,_,A,y)};for(let m of s>4?[1.55,3.7]:[1.55]){x(-i*.28,m,r/2+.02,0),x(i*.28,m,r/2+.02,0);for(let _ of[-r*.25,r*.2])x(i/2+.02,m,_,Ot/2),x(-i/2-.02,m,_,-Ot/2)}x(0,s+o*.36,r/2+.02,0,.62),kt(t,W(.95,2,.08,N(["#5b2f24","#2f4a4a","#4a3a28"][n()*3|0],{r:.7}),.01),0,1.2,r/2+.04);for(let m of[-.54,.54])kt(t,W(.1,2.1,.12,c,0),m,1.2,r/2+.06);kt(t,W(2,.12,1.1,N("#8a8478",{r:1}),0),0,.2,r/2+.5);let g=W(2.2,.08,1.2,u,0);g.rotation.x=.18,g.position.set(0,2.55,r/2+.5),t.add(g);for(let m of[-.95,.95])kt(t,W(.1,2.3,.1,c,0),m,1.35,r/2+.95);return kt(t,W(.5,1.5,.5,xs("#8a5a48","pizarras",.5,1),0),i*.26,s+o*.75,-r*.2),t}function Vu(n){let e=new $,t=1.5+n()*.8,i=Z(new ze(.09,.17,t+.5,9),N("#4d3d2e",{r:1}),0,t/2,0),s=[],r=["#4a5f34","#5b6b35","#3f5531","#6d7038"][n()*4|0];e.add(i);let o=[...Array(6)].map(()=>[(n()-.5)*1.3,t+.5+n()*1.2,(n()-.5)*1.3,.55+n()*.4]);for(let a=0;a<620;a++){let l=o[a%6],c=n()*7,u=Math.acos(2*n()-1),h=l[3]*(.75+.3*n());s.push({p:[l[0]+St(u)*Tn(c)*h,l[1]+Tn(u)*h*.85,l[2]+St(u)*St(c)*h],r:[n()*6,n()*6,n()*6],s:.1+n()*.09,c:new ve(r).multiplyScalar(.55+.8*n())})}return e.add(nn(new Mi(1,5),N("#ffffff",{r:1,dos:!0}),s)),e}function Hd(n,e,t){let i=new $,s=[],r=e.noche,o=Z(new Pt(160,160),xs("#a6a58e","cesped",40,40,1));o.rotation.x=-Ot/2,i.add(o);let a=Z(new Pt(6.4,120),N("#d2d2d6",{mapa:It("asfalto"),rep:[2,38],r:e.clima==="lluvia"?.22:.8,relieve:1.5}),0,.012,-40);a.rotation.x=-Ot/2,i.add(a);let l=[];for(let _=0;_<16;_++)l.push({p:[0,.02,9-_*4.4]});i.add(nn(new Lt(.13,.008,1.7),N("#b8b19c",{r:1}),l,!1));let c=[];for(let _ of[-1,1]){let A=W(1.7,.16,120,xs("#a9a59b","losas",1.3,90,1),0);kt(i,A,_*4.05,.06,-40);for(let y=-2;y<7;y++){let T=2-y*6.6;kt(i,$2(n,r),_*(9.2+n()*.8),0,T,-_*Ot/2),kt(i,Vu(n),_*(5.7+n()*.5),0,T+3.3),y%2===0&&(kt(i,t(r),_*3.5,.1,T+1.6),s.push([_*3.5,3.1,T+1.6]));for(let b=0;b<9;b++)Math.abs(b-4)>1&&c.push({p:[_*5.1,.5,T-2.2+b*.55],s:[.05,.8,.16]});for(let b of[.35,.68])for(let v of[-1.65,1.65])c.push({p:[_*5.13,b,T+v],s:[.04,.07,1.35]})}for(let y=0;y<5;y++){let T=4-y*9;kt(i,Z(new ze(.09,.12,6.4,8),N("#54483a",{r:1})),_*4.75,3.2,T),kt(i,W(1.3,.1,.1,N("#54483a",{r:1}),0),_*4.75,6,T);for(let b of[-.5,.5])if(y<4){let v=new xn([[0,6.08,T],[0,5.5,T-4.5],[0,6.08,T-9]].map(S=>new O(_*4.75+b,S[1],S[2])));i.add(new Je(new dn(v,14,.014,4),N("#15161a",{r:1})))}}}i.add(nn(new Lt(1,1,1),N("#cfc8b8",{r:.95}),c));let u=new $,h=xs("#a8a18c","losas",1.2,4),d=xs("#4d5560","pizarras",2,3),f=N("#8b8472",{r:1});kt(u,W(3.2,11,3.2,h,0),0,5.5,0);for(let _ of[4.2,7.6,11])kt(u,W(3.5,.28,3.5,f,0),0,_,0);for(let _ of[-1,1])for(let A of[-1,1])kt(u,W(.42,11.4,.42,f,0),_*1.6,5.7,A*1.6),kt(u,Z(new gt(.3,1.3,4),d),_*1.6,12,A*1.6,Ot/4);kt(u,Z(new gt(2.05,6.2,4),d),0,14.2,0,Ot/4),kt(u,W(.07,1.1,.07,N("#b99a4a",{m:.7,r:.4}),0),0,17.7,0),kt(u,W(.55,.07,.07,N("#b99a4a",{m:.7,r:.4}),0),0,17.9,0);for(let _=0;_<6;_++)kt(u,W(.95,.09,.1,N("#2a2622"),0),0,8.4+_*.3,1.66);let p=Z(new ze(1.05,1.05,.12,48),N("#d9cfae",{r:.7,...r&&{e:"#ffc873",ei:.55}}),0,6,1.64);p.rotation.x=Ot/2,u.add(p);let x=Z(new it(1.08,.1,10,48),N("#4b3b2a",{r:.8}),0,6,1.7);u.add(x);for(let _=0;_<12;_++){let A=_*Ot/6,y=W(.06,_%3?.16:.28,.04,N("#2a211a"),0);y.position.set(St(A)*.84,6+Tn(A)*.84,1.72),y.rotation.z=-A,u.add(y)}for(let[_,A]of[[.52,-.12],[.76,.02]]){let y=W(.07,_,.05,N("#1d1712"),0);y.position.set(St(A)*_/2,6+Tn(A)*_/2,1.76),y.rotation.z=-A,u.add(y)}kt(u,W(1.3,2.5,.12,N("#4a3423",{r:.9}),0),0,1.25,1.64),kt(u,W(5.4,4.6,8,h,0),0,2.3,-5);let g=new Ht;g.moveTo(-2.9,0),g.lineTo(2.9,0),g.lineTo(0,2.6),g.closePath();let m=new Je(new Gn(g,{depth:8.4,bevelEnabled:!1}),d);return m.castShadow=!0,kt(u,m,0,4.6,-9.2),kt(i,u,0,0,-24),{g:i,luces:s,viejo:!0}}function Wd(n){let e=new $,t={t:{value:0}},i=new zn({side:Ft,fog:!1,uniforms:t,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform float t;${kd}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
float red(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=h2(n+g);o=.5+.45*sin(t*.55+6.28*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void main(){float d=length(w-cameraPosition);vec2 p=w.xz*.42+vec2(fb(vec3(w.xz*.35,t*.12)),fb(vec3(w.zx*.35,t*.1+9.)))*2.6;float r1=red(p),r2=red(p*2.3+4.),n=fb(vec3(w.xz*.22,t*.06)),fi=fb(vec3(w.xz*2.6,t*.3));vec3 c=mix(vec3(.012,.085,.115),vec3(.05,.27,.32),n*1.25);float l=smoothstep(.09,.0,r1)*smoothstep(.38,.7,n+.25*fi)+.38*smoothstep(.1,.0,r2)*smoothstep(.35,.7,fi);c+=vec3(.5,.82,.82)*l*.85+vec3(.05,.14,.15)*fi;c=mix(c,vec3(.03,.16,.2),smoothstep(14.,62.,d)*.92);gl_FragColor=vec4(c,1.);}`}),s=new Je(new Pt(170,170),i);s.rotation.x=Ot/2,s.position.set(0,n,-20),s.userData.cielo=!0,e.add(s);let r=new tn({color:"#0a2830",transparent:!0,opacity:.8,fog:!1}),o=new $,a=new Je(new Gt([[.001,-4.4],[.16,-4.2],[.22,-3.2],[.5,-2],[.95,-.4],[1.12,1.1],[.98,2.5],[.55,3.5],[.001,3.85]].map(p=>new se(...p)),30),r);a.rotation.x=Ot/2,a.scale.z=.55,o.add(a);let l=(p,x,g,m)=>{let _=new Ht;_.moveTo(0,.3),_.quadraticCurveTo(g*.6,.35,g,-.55),_.quadraticCurveTo(g*.5,-.35,0,-.35);let A=new Je(new li(_,12),r.clone());return A.material.side=Ft,A.rotation.set(Ot/2,0,0),A.position.set(p,0,x),m&&(A.scale.x=-1),o.add(A),A},c=[l(.85,1.3,2.5),l(-.85,1.3,2.5,1)],u=[l(.05,-4.2,1.35),l(-.05,-4.2,1.35,1)];e.add(o);let h=160,d=new Dn(new _e(1,8,6),r,h),f=new Jt;return d.frustumCulled=!1,e.add(d),e.traverse(p=>{p.castShadow=!1,p.userData.adorno=!0}),{g:e,pon(p){t.t.value=p,o.position.set(-6+p*.55,n-1.25+.15*St(p*.5),-15),o.rotation.set(.05*St(p*.7),Ot/2-.35,.12*St(p*.5)),c.forEach((x,g)=>{x.rotation.y=(g?-1:1)*.28*St(p*.9)}),u.forEach(x=>{x.rotation.x=Ot/2+.3*St(p*1.1)});for(let x=0;x<h;x++){let g=x*2.399,m=.4+2.6*Math.sqrt(x/h),_=p*.25+x%2*2.6;f.position.set(5+St(_)*3+Tn(g)*m,n-2.2+St(g*3+p)*.35,-22+Tn(_)*2+St(g)*m*.6),f.rotation.y=_+Ot/2,f.scale.set(.05,.06,.17),f.updateMatrix(),d.setMatrixAt(x,f.matrix)}d.instanceMatrix.needsUpdate=!0}}}var Qn=Math.sin,Zs=Math.cos,Et=Math.PI,wi={ladrillos:"piezas",plastilina:"barro",dibujos:"toon",goma:"goma",comic:"heroe",anime:"anime",poligonos:"facetas",maqueta:"peon",papel:"recorte",riso:"recorte",vidriera:"recorte",sombras:"sombra",ukiyo:"kimono",acuarela:"cuento",oleo:"gola",grabado:"chistera",archivo:"abrigo",realista:"humano",cine:"humano",vhs:"humano",termica:"humano",holograma:"malla",retro:"consola",pizarra:"palo",linea:"palo",plano:"palo",boceto:"tubo",inflado:"globo",atleta:"atleta",arcade:"humano",nocturno:"humano",ilustrado:"lamina",soleado:"vecino",muneco:"alambre",manga:"manga"},Zu=n=>{let e=new ve(n.ropa).getHSL({}).h;return e<.12||e>.9?"#1f56c4":"#d3222a"},es={cad:.98,pierna:[.45,.42,.095,.05],sp:.1,brazo:[.29,.27,.062,.038],sb:.25,hy:.53,cuello:.64,rc:.062,cab:[.135,.175,.155],cara:"humano",miembro:"capsula",torso:[[0,-.06],[.15,-.05],[.17,.03],[.155,.18],[.19,.38],[.225,.5],[.17,.58],[.06,.63],[0,.64]],ez:.62,mano:[.042,.075,.03],pie:[.1,.09,.27],ojos:1},Xu={humano:es,malla:{...es,lados:7},abrigo:{...es,faldon:[.19,.31,.5],solapa:!0},chistera:{...es,faldon:[.19,.34,.56],solapa:!0,sombrero:"chistera"},gola:{...es,faldon:[.2,.4,.62],gola:!0},heroe:{...es,cad:1,pierna:[.47,.43,.125,.07],sp:.13,brazo:[.32,.3,.1,.065],sb:.39,hy:.58,cuello:.72,rc:.1,cab:[.155,.2,.17],cara:"heroe",torso:[[0,-.06],[.17,-.05],[.18,.04],[.19,.2],[.31,.42],[.38,.56],[.27,.67],[.1,.72],[0,.73]],ez:.56,mano:[.075,.095,.06],pie:[.14,.12,.34],botas:!0,cinto:!0,menton:1.12},atleta:{...es,cad:1,pierna:[.46,.44,.115,.05],sp:.125,brazo:[.31,.29,.08,.046],sb:.315,hy:.55,cuello:.69,rc:.082,cab:[.135,.178,.155],torso:[[0,-.06],[.165,-.05],[.17,.03],[.16,.16],[.225,.36],[.285,.5],[.2,.61],[.085,.68],[0,.69]],ez:.56,mano:[.05,.08,.038],pie:[.115,.1,.29],botas:!0,atleta:!0},anime:{cad:.84,pierna:[.4,.37,.075,.04],sp:.085,brazo:[.25,.25,.045,.032],sb:.185,hy:.4,cuello:.47,rc:.042,cab:[.29,.3,.28],cara:"anime",miembro:"capsula",torso:[[0,-.05],[.13,-.04],[.14,.02],[.1,.16],[.14,.34],[.155,.41],[.1,.46],[0,.47]],ez:.7,mano:[.04,.06,.035],pie:[.1,.08,.22],botas:!0,falda:!0,pelo:"puas",menton:.8},toon:{cad:.66,pierna:[.34,.3,.045,.04],sp:.12,brazo:[.3,.3,.04,.036],sb:.25,hy:.5,cuello:.58,rc:.05,cab:[.33,.38,.3],cara:"toon",miembro:"goma",torso:"vario",ez:.72,mano:[.085,.095,.06],pie:[.17,.11,.33],nariz:.06,orejas:!0,brio:1.5},goma:{cad:.66,pierna:[.34,.3,.048,.044],sp:.13,brazo:[.34,.32,.042,.04],sb:.22,hy:.44,cuello:.5,rc:.05,cab:[.37,.37,.34],cara:"goma",miembro:"goma",negro:!0,torso:[[0,-.16],[.22,-.13],[.31,0],[.3,.14],[.22,.34],[.12,.47],[0,.5]],ez:.85,mano:[.125,.12,.09],guante:!0,pie:[.24,.17,.44],orejas:!0,brio:2.2},barro:{cad:.5,pierna:[.24,.24,.105,.1],sp:.16,brazo:[.29,.27,.078,.07],sb:.3,hy:.42,cuello:.5,rc:.1,cab:[.4,.36,.36],cara:"barro",miembro:"goma",torso:[[0,-.14],[.26,-.12],[.36,.04],[.35,.2],[.26,.42],[.13,.52],[0,.54]],ez:.85,mano:[.11,.11,.09],dedos:!0,pie:[.27,.16,.36],nariz:.085,orejas:!0,brio:1.2},globo:{cad:.46,pierna:[.2,.22,.14,.13],sp:.19,brazo:[.24,.24,.115,.11],sb:.36,hy:.42,cuello:.5,rc:.12,cab:[.46,.43,.43],cara:"punto",gr:1.25,miembro:"goma",torso:[[0,-.2],[.27,-.17],[.41,0],[.44,.16],[.36,.36],[.2,.5],[0,.55]],ez:.95,mano:[.15,.15,.14],pie:[.28,.2,.36],brio:1.9},cuento:{cad:.56,pierna:[.27,.24,.06,.045],sp:.11,brazo:[.29,.26,.075,.055],sb:.2,hy:.6,cuello:.7,rc:.05,cab:[.27,.27,.26],cara:"punto",miembro:"capsula",torso:[[0,-.2],[.4,-.2],[.41,-.16],[.33,.1],[.22,.42],[.17,.6],[.1,.7],[0,.71]],ez:.86,mano:[.055,.065,.05],pie:[.13,.09,.24],bufanda:!0,nariz:.035},lamina:{cad:.52,pierna:[.24,.22,.1,.085],sp:.13,brazo:[.27,.24,.088,.07],sb:.235,hy:.47,cuello:.55,rc:.07,cab:[.36,.33,.32],cara:"punto",gr:1.45,miembro:"capsula",torso:[[0,-.2],[.3,-.2],[.315,-.16],[.27,.04],[.255,.2],[.25,.4],[.17,.52],[.08,.57],[0,.58]],ez:.8,mano:[.08,.085,.075],pie:[.18,.15,.29],nariz:.03,orejas:!0,fina:!0,correa:[.268,.06]},vecino:{cad:.9,pierna:[.43,.39,.1,.075],sp:.115,brazo:[.29,.27,.07,.05],sb:.265,hy:.5,cuello:.6,rc:.07,cab:[.2,.235,.2],cara:"punto",gr:1.1,miembro:"capsula",torso:[[0,-.08],[.19,-.08],[.2,.02],[.2,.2],[.225,.4],[.2,.53],[.08,.59],[0,.6]],ez:.72,mano:[.065,.085,.05],dedos:!0,pie:[.13,.11,.31],nariz:.05,orejas:!0,correa:[.2,.02]},alambre:{cad:.6,pierna:[.3,.28,.03,.028],sp:.1,brazo:[.29,.28,.028,.026],sb:.2,hy:.4,cuello:.47,rc:.05,cab:[.42,.38,.36],cara:"palo",miembro:"goma",torso:[[0,-.14],[.2,-.14],[.225,-.08],[.23,.16],[.2,.36],[.11,.46],[0,.48]],ez:.78,mano:[.05,.05,.05],pie:[.12,.08,.23],alambre:!0,blanca:!0,fina:!0,brio:1.6},peon:{cad:.5,pierna:[.2,.2,.05,.05],sp:.1,brazo:[.25,.22,.075,.065],sb:.235,hy:.62,cuello:.74,rc:.09,cab:[.28,.28,.28],cara:"punto",miembro:"capsula",torso:[[0,-.44],[.3,-.44],[.32,-.4],[.31,-.1],[.25,.4],[.2,.62],[.1,.74],[0,.75]],ez:1,mano:[.07,.07,.07],base:!0,sinPies:!0},facetas:{cad:.8,pierna:[.38,.34,.085,.05],sp:.13,brazo:[.32,.3,.075,.045],sb:.24,hy:.56,cuello:.66,rc:.07,cab:[.25,.3,.25],cara:"faceta",miembro:"capsula",lados:5,torso:[[0,-.06],[.2,-.06],[.21,.1],[.3,.5],[.12,.66],[0,.67]],ez:.8,mano:[.06,.08,.05],pie:[.13,.1,.28],pelo:"puas",facetas:!0},consola:{...es,cad:.92,pierna:[.42,.4,.12,.1],sp:.13,brazo:[.29,.28,.085,.075],sb:.33,hy:.52,cuello:.62,rc:.09,cab:[.19,.22,.19],lados:4,facetas:!0,torso:[[0,-.08],[.23,-.08],[.2,.12],[.35,.52],[.3,.6],[0,.62]],ez:.6,mano:[.085,.11,.08],pie:[.16,.13,.36],pelo:"puas",cara:"heroe"},piezas:{cad:.74,pierna:[.36,.3,.13,.13],sp:.165,brazo:[.29,.26,.085,.085],sb:.42,hy:.52,cuello:.62,rc:.12,cab:[.25,.25,.25],cara:"punto",miembro:"bloque",cubo:!0,torso:"cubo",mano:[.09,.08,.09],pie:[.29,.12,.36],rigido:!0},palo:{cad:.86,pierna:[.42,.4,.042,.04],sp:.05,brazo:[.33,.32,.038,.036],sb:.05,hy:.5,cuello:.56,rc:.035,cab:[.29,.29,.29],cara:"palo",miembro:"goma",torso:[[0,-.04],[.06,-.03],[.06,.2],[.06,.5],[.04,.56],[0,.57]],ez:1,mano:[.055,.055,.055],pie:[.09,.07,.2],hilo:!0,brio:1.3},tubo:{cad:.86,pierna:[.42,.4,.036,.036],sp:.09,brazo:[.33,.31,.034,.034],sb:.16,hy:.46,cuello:.56,rc:.034,cab:[.27,.3,.1],cara:"tubo",miembro:"goma",torso:"aro",ez:1,mano:[.05,.05,.05],pie:[.07,.06,.2],luz:!0,brio:1.2},recorte:{cad:.84,pierna:[.41,.38,.085,.045],sp:.12,brazo:[.32,.3,.07,.045],sb:.23,hy:.5,cuello:.6,rc:.06,cab:[.24,.27,.24],cara:"recorte",miembro:"capsula",torso:"geo",ez:.8,mano:[.06,.07,.06],pie:[.12,.09,.3],plano:.16,remaches:!0},sombra:{cad:.9,pierna:[.42,.4,.075,.035],sp:.09,brazo:[.36,.36,.055,.03],sb:.2,hy:.5,cuello:.64,rc:.045,cab:[.2,.24,.2],cara:"hueco",miembro:"capsula",torso:[[0,-.2],[.25,-.2],[.2,-.05],[.15,.1],[.26,.47],[.1,.6],[0,.62]],ez:.8,mano:[.045,.1,.045],pie:[.09,.08,.3],plano:.1,sombrero:"cono",varillas:!0},kimono:{cad:.78,pierna:[.36,.34,.06,.05],sp:.1,brazo:[.28,.26,.07,.05],sb:.2,hy:.56,cuello:.66,rc:.06,cab:[.19,.23,.2],cara:"ukiyo",miembro:"capsula",torso:[[0,-.52],[.3,-.52],[.27,-.2],[.23,.06],[.23,.34],[.22,.52],[.1,.66],[0,.67]],ez:.72,mano:[.045,.065,.035],pie:[.11,.07,.24],mangas:!0,obi:!0,mono:!0}},qu={heroe:{sb:.275,brazo:[.32,.3,.068,.046],sp:.11,pierna:[.47,.43,.1,.055],menton:void 0,torso:[[0,-.06],[.19,-.05],[.2,.04],[.14,.2],[.21,.42],[.26,.56],[.18,.66],[.07,.72],[0,.73]]},sombra:{sombrero:null,mono:!0,torso:[[0,-.3],[.36,-.3],[.3,-.12],[.13,.12],[.22,.46],[.1,.6],[0,.62]]},atleta:{sb:.25,brazo:[.3,.28,.056,.036],sp:.11,pierna:[.46,.44,.1,.046],torso:[[0,-.06],[.175,-.05],[.18,.03],[.135,.18],[.18,.38],[.21,.5],[.15,.6],[.07,.67],[0,.69]]},facetas:{torso:[[0,-.3],[.4,-.3],[.17,.3],[.21,.52],[.09,.66],[0,.67]]}};Xu.manga={...Xu.heroe,sb:.34,brazo:[.31,.29,.082,.052],pierna:[.47,.43,.1,.056],cinto:!1,pelo:"puas"};qu.manga=qu.heroe;var J2={geo:[[[0,-.2],[.4,-.2],[.12,.56],[0,.58]],[[0,-.08],[.16,-.08],[.36,.5],[.3,.58],[0,.6]],[[0,-.2],[.26,-.16],[.37,.08],[.33,.34],[.16,.56],[0,.6]]],vario:[[[0,-.14],[.17,-.13],[.2,0],[.33,.42],[.28,.54],[.1,.6],[0,.61]],[[0,-.18],[.33,-.16],[.38,0],[.2,.44],[.1,.58],[0,.6]],[[0,-.16],[.24,-.15],[.27,0],[.27,.4],[.2,.55],[0,.6]]]},Re=(n,e,t=0,i=0,s=0,r)=>{let o=new Je(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,s),r&&o.scale.set(...Array.isArray(r)?r:[r,r,r]),o.userData.hecho=!0,o},Hu=(n,e,t,i=1)=>{let s=n.map(([o,a])=>new se(Math.max(o,1e-4),a)),r=Re(new Gt(t>9?new Si(s).getPoints(28).map(o=>new se(Math.max(o.x,1e-4),o.y)):s,t),e);return r.scale.z=i,t===4&&(r.rotation.y=Et/4),r},Yu=(n,e,t,i,s)=>{let r=[];for(let o=0;o<=6;o++)r.push([e*Qn(o/6*Et/2),e*Zs(o/6*Et/2)]);r.push([(e+t)/2,-n/2]);for(let o=0;o<=6;o++)r.push([t*Zs(o/6*Et/2),-n-t*Qn(o/6*Et/2)]);return Re(new Gt(r.map(([o,a])=>new se(Math.max(o,1e-4),a)).reverse(),s),i)};function Xd([n,e,t,i],s){let r=new $,o=new $,a=16,l=12,c=new Vt,u=new Float32Array((a+1)*(l+1)*3),h=new Float32Array(u.length),d=[];o.position.y=-n,r.add(o);for(let T=0;T<a;T++)for(let b=0;b<l;b++){let v=T*(l+1)+b;d.push(v,v+1,v+l+1,v+1,v+l+2,v+l+1)}c.setAttribute("position",new In(u,3)),c.setAttribute("normal",new In(h,3)),c.setAttribute("uv",new In(new Float32Array(u.length/3*2),2)),c.setIndex(d);let f=Re(c,s);f.frustumCulled=!1,r.add(f,Re(new _e(t,14,10),s)),r.b=o;let p=new O,x=new O,g=new O,m=new O,_=new O,A=new O(1,0,0),y=new O;return r.dobla=()=>{p.set(0,-e,0).applyEuler(o.rotation),p.y-=n;let T=-n*1.12;for(let b=0;b<=a;b++){let v=b/a,S=1-v,E=t+(i-t)*v;x.set(p.x*v*v,2*v*S*T+p.y*v*v,p.z*v*v),g.set(2*v*p.x,2*(S-v)*T+2*v*p.y,2*v*p.z).normalize(),_.crossVectors(g,A).normalize(),m.crossVectors(_,g);for(let M=0;M<=l;M++){let w=M/l*2*Et,C=(b*(l+1)+M)*3;y.copy(m).multiplyScalar(Zs(w)).addScaledVector(_,Qn(w)),u[C]=x.x+y.x*E,u[C+1]=x.y+y.y*E,u[C+2]=x.z+y.z*E,h[C]=y.x,h[C+1]=y.y,h[C+2]=y.z}}c.attributes.position.needsUpdate=c.attributes.normal.needsUpdate=!0},r.dobla(),r}function qd([n,e,t,i],s,r,o,a){let l=new $,c=new $,u=(t+i)/2;if(c.position.y=-n,a){let h=W(t*2,n+t*.4,t*2,s,.015),d=W(i*1.96,e,i*1.96,r,.015);h.position.y=-n/2,d.position.y=-e/2,l.add(h),c.add(d)}else l.add(Yu(n,t,u,s,o)),c.add(Yu(e,u,i,r,o));return l.add(c),l.b=c,l}var Yd={enfado:[16,-10],triste:[-12,8],miedo:[-14,6],sorpresa:[-14,-14],duda:[-14,0],feliz:[-6,-6]},j2={feliz:22,triste:-17,enfado:-11,miedo:-8,sorpresa:0,duda:4};function K2(n,e,t,i,s,r,o){let a=e.cara,l=t==="sorpresa"||t==="miedo",c=a==="tubo"?"#eaffff":a==="hueco"?"#fff3d0":"#1b181d",u=(M,w,C,F,R,L)=>{n.beginPath(),n.ellipse(M,w,C,F,0,0,7),R&&(n.fillStyle=R,n.fill()),L&&(n.lineWidth=L,n.strokeStyle=c,n.stroke())},h=(M,w,C=c)=>{n.strokeStyle=C,n.lineWidth=w,n.beginPath(),n.moveTo(M[0],M[1]),M.length>4?n.quadraticCurveTo(M[2],M[3],M[4],M[5]):n.lineTo(M[2],M[3]),n.stroke()};n.clearRect(0,0,256,256),n.lineCap=n.lineJoin="round";let d=j2[t]??9,[f,p]=Yd[t]??[0,0],[x,g]={humano:[43,112],ukiyo:[44,112],heroe:[45,110],anime:[55,132],toon:[36,98],goma:[31,92],barro:[46,96],punto:[46,116],recorte:[44,108],palo:[40,108],tubo:[42,112],hueco:[44,112],faceta:[46,116]}[a],m={humano:187,ukiyo:188,heroe:188,anime:196,toon:176,goma:176,barro:182,punto:166,recorte:176,palo:166,tubo:176,hueco:182,faceta:176}[a],_=new ve(r.piel),A=M=>"#"+M.getHexString(),y=A(_.clone().multiplyScalar(.62)),T=A(_.clone().multiplyScalar(.72).lerp(new ve("#b0323a"),.35)),b=["tubo","hueco","palo"].includes(a)?c:r.pelo;if(r.barba&&(n.fillStyle=r.pelo,n.beginPath(),n.moveTo(26,128),n.quadraticCurveTo(44,160,84,158),n.quadraticCurveTo(128,142,172,158),n.quadraticCurveTo(212,160,230,128),n.lineTo(236,256),n.lineTo(20,256),n.fill()),["punto","toon","barro","anime"].includes(a))for(let M of[-1,1])u(128+M*(a==="anime"?78:80),a==="punto"?146:a==="anime"?172:150,a==="punto"?23:18,a==="punto"?17:10,a==="punto"?"#ff6f6f70":"#ff5a5a38");a==="recorte"&&(u(202,150,20,20,"#e8564a66"),u(54,150,20,20,"#e8564a66"));for(let M of[-1,1]){let w=128+M*x,C=g;if(a==="goma"||a==="toon"){let D=a==="goma"?32:33,B=(a==="goma"?46:38)*(l?1.12:1);if(!i)u(w,C,D,B,a==="goma"?"#fff":A(_),6),h([w-D+4,C+8,w,C+24,w+D-4,C+8],7);else{u(w,C,D,B,"#fff",6);let z=w-M*7,G=C+9,V=l?.62:1;u(z,G,13*V,(a==="goma"?24:15)*V,c),a==="goma"?(n.fillStyle="#fff",n.beginPath(),n.moveTo(z,G-2),n.lineTo(z+20,G-22),n.lineTo(z+22,G-4),n.fill()):u(z+4,G-5,4.5,4.5,"#fff")}}else if(a==="anime"){let B=l?45:41;if(!i)h([w-32,C+8,w,C+26,w+32,C+8],8);else{n.save(),u(w,C,32,B,"#fff"),n.clip();let z=r.ojo??["#2f8fe0","#7a4fd0","#d0603a","#2fa57a","#b8468a"][o],G=n.createLinearGradient(0,C-40,0,C+40);G.addColorStop(0,"#1a1430"),G.addColorStop(.45,z),G.addColorStop(1,"#f4f7ff"),n.fillStyle=G,n.beginPath(),n.ellipse(w-M*3,C+3,25,B-2,0,0,7),n.fill(),u(w-M*3,C+5,l?7:11,l?11:17,"#160f22"),n.restore(),u(w+8,C-16,10,12,"#fff"),u(w-10,C+18,5,6,"#ffffffdd"),h([w-32-2,C-14,w,C-B-14,w+32+2,C-14],9),h([w+M*32,C-14,w+M*42,C-22],7)}}else if(a==="humano"||a==="ukiyo"){let B=l?15:a==="ukiyo"?6:10.5;i?(n.save(),n.beginPath(),n.moveTo(w-21,C+1),n.quadraticCurveTo(w,C-B*1.7,w+21,C),n.quadraticCurveTo(w,C+B*1.35,w-21,C+1),n.fillStyle="#f7f4ef",n.fill(),n.clip(),u(w,C-1,10.5,10.5,r.ojo??["#5a3a22","#3f2a1a","#4a6b8a","#5d6b3a","#2d1f16"][o]),u(w,C-1,5,5,"#0d0a0a"),u(w+3.5,C-5,2.6,2.6,"#fff"),n.restore(),h([w-21-1,C,w,C-B*1.75,w+21+1,C-1],5),a==="humano"&&h([w-21+2,C-9,w,C-B*1.7-9,w+21-2,C-9],2,y)):h([w-21,C+1,w,C+8,w+21,C+1],4,y)}else if(a==="heroe")i?(n.fillStyle="#fff",n.beginPath(),n.moveTo(w-M*21,C+9),n.lineTo(w-M*19,C-4),n.lineTo(w+M*24,C-(l?18:11)),n.lineTo(w+M*14,C+13),n.closePath(),n.fill(),u(w,C+1,l?5:8,l?5:9,"#1d4fa0"),u(w,C+1,4,4,c),h([w-M*22,C-3,w+M*26,C-(l?21:13)],7)):h([w-22,C+4,w+22,C+4],7),h([w+M*34,150,w+M*22,176],3,y);else if(a!=="barro")if(a==="hueco")i?(n.fillStyle=c,n.beginPath(),n.moveTo(w-24,C),n.quadraticCurveTo(w,C-(l?40:22),w+24,C),n.quadraticCurveTo(w,C+(l?30:12),w-24,C),n.fill()):h([w-22,C,w+22,C],8);else if(a==="tubo")i?(n.lineWidth=11,n.strokeStyle=c,n.beginPath(),t==="feliz"?n.arc(w,C+10,19,Et,2*Et):n.ellipse(w,C,l?20:13,l?24:19,0,0,7),n.stroke()):h([w-20,C+4,w+20,C+4],11);else{let D=(e.gr??1)*(a==="palo"?1.25:a==="faceta"?1.2:1);i?(l&&u(w,C,21*D,25*D,"#fff",5),u(w,C,(l?8:11)*D,(l?8:a==="recorte"?11:14)*D,c),!l&&a!=="recorte"&&u(w+4*D,C-5*D,3.6*D,3.6*D,"#fff")):h([w-14*D,C,w,C+10,w+14*D,C],8)}let F={goma:60,toon:54,anime:66,humano:27,ukiyo:38,heroe:27,barro:66,tubo:44,hueco:42}[a]??38,R={heroe:13,humano:8,ukiyo:5,anime:5,goma:9,toon:11,barro:13,tubo:9}[a]??8,L=a==="anime"?24:21;if(Yd[t]||["humano","heroe","anime","toon","barro","ukiyo"].includes(a)){let D=a==="goma"?c:b;h([w-M*L,C-F+(t==="duda"&&M>0?2:f),w,C-F-6+(f+p)/2,w+M*L,C-F+(t==="duda"&&M>0?4:p)],R,D)}if(r.gafas){let D={goma:46,toon:46,anime:48,barro:50,humano:31,ukiyo:31,heroe:32}[a]??32;n.lineWidth=a==="humano"?5:8,n.strokeStyle=["tubo","hueco"].includes(a)?c:"#20242c",n.beginPath(),n.ellipse(w,C,Math.min(D,x+(D>40?6:-3)),D*.86,0,0,7),n.stroke(),M>0&&h([128-x+D*.9,C-4,128+x-D*.9,C-4],6)}}a==="goma"&&u(128,142,17,12,c),(a==="faceta"||a==="recorte")&&(n.fillStyle=y,n.beginPath(),n.moveTo(128,116),n.lineTo(146,152),n.lineTo(118,152),n.fill()),a==="anime"&&h([128,168,125,172],4,y),a==="ukiyo"&&h([134,108,140,152,124,156],4,y);let v={goma:58,toon:36,anime:15,humano:25,ukiyo:11,heroe:27,barro:42,punto:20,recorte:25,palo:27,tubo:30,hueco:28,faceta:24}[a],S=a==="tubo"||a==="hueco"?c:"#5b1420",E=l?Math.max(s,.55):s;if(E>.15){let M=(a==="goma"?40:a==="toon"||a==="barro"?30:a==="anime"?20:a==="humano"||a==="ukiyo"?14:20)*E,w=v*(l?.6:.9);n.fillStyle=S,n.beginPath(),["goma","toon","anime"].includes(a)&&!l?(n.moveTo(128-w,m-4),n.quadraticCurveTo(128,m+3,128+w,m-4),n.quadraticCurveTo(128+w*.7,m+M*1.25,128,m+M*1.25),n.quadraticCurveTo(128-w*.7,m+M*1.25,128-w,m-4)):n.ellipse(128,m,w,4+M*.8,0,0,7),n.fill(),S!==c&&(n.save(),n.clip(),u(128,m+M*1.1,w*.6,M*.5,"#e8616c"),["humano","heroe","toon"].includes(a)&&(n.fillStyle="#fff",n.fillRect(128-w*.8,m-4-M,w*1.6,M*.95)),n.restore()),a==="humano"&&(n.lineWidth=6,n.strokeStyle=T,n.stroke())}else{let M=d*(a==="goma"?1.7:a==="toon"||a==="barro"?1.25:a==="humano"||a==="heroe"?.5:a==="anime"||a==="ukiyo"?.45:1),w={humano:7,ukiyo:7,heroe:7,anime:5,tubo:11,hueco:9,palo:9}[a]??8;if(h([128-v,m-M*.4,128,m+M,128+v,m-M*.4-(t==="duda"?7:0)],w,["humano","ukiyo"].includes(a)?T:c),a==="goma"&&d>0)for(let C of[-1,1])h([128+C*v-8,m-M*.4-8,128+C*(v+8),m-M*.4+2],6);a==="humano"&&h([116,m+14,128,m+17,140,m+14],3,y)}}function Zd(n,e,t,i,s,r){let[o,a,l]=e.cab,c=e.lados?Math.max(7,e.lados+2):28,u=e.pelo==="puas",h=(x,g,m,_)=>n.add(Re(e.facetas?new en(1,0):new _e(1,16,12),r,x*o,s+g*a,m*l,Array.isArray(_)?_:o*_)),d=(x,g,m,_,A,y,T)=>{let b=Re(new gt(A*o,_*a,e.facetas?4:10),r,x*o,s+g*a,m*l);b.rotation.set(y,0,T),n.add(b)};if(t.peinado==="calvo")return;let f=new $;f.position.y=s,f.rotation.x=-.5;let p=Re(new _e(1,c,14,0,2*Et,0,1.42),r);if(p.scale.set(o*1.07,a*1.07,l*1.09),r.side=Ft,f.add(p),n.add(f),e.mono){h(0,1.12,-.35,[o*.34,a*.28,l*.34]),h(0,.98,-.3,o*.3);return}if(u){for(let x=0;x<7;x++){let g=(x-3)/3;d(g*.82,.62-Math.abs(g)*.22,.82-Math.abs(g)*.42,.62+i()*.3,.24,Et+.32,g*.5+(i()-.5)*.3)}for(let x of[-1,1])d(x*1.02,.05,.3,1.15,.2,Et,x*-.06);if(t.peinado!=="largo")for(let x=0;x<9;x++){let g=x/9*2*Et;d(Zs(g)*.62,1+i()*.16,Qn(g)*.5-.18,.62+i()*.35,.3,Qn(g)*.7-.45,-Zs(g)*.8)}}else if(t.peinado==="corto"||!t.peinado)for(let x=0;x<6;x++)h((x-2.5)*.27,.84-Math.abs(x-3.2)*.07+i()*.06,.62-Math.abs(x-2.5)*.1,[o*.27,a*.2,l*.3]);if(t.peinado==="largo"){let x=Re(new _e(1,c,16),r,0,s-a*.62,-l*.42,e.fina?[o*1.03,a*1.12,l*.7]:[o*1.06,a*1.45,l*.72]);if(n.add(x),!u)for(let g of[-1,1])n.add(Re(new _e(1,14,12),r,g*o*(e.fina?.99:.97),s-a*(e.fina?.22:.35),l*.06,e.fina?[o*.13,a*.82,l*.34]:[o*.2,a*1.05,l*.36]));if(!u){h(0,.84,.3,[o*.82,a*.26,l*.6]);for(let g=0;g<8;g++){let m=(g-3.5)*.25;h(m,.84-m*m*.42+(m>.2?.05:0),.62-Math.abs(m)*.34,[o*.24,a*.22,l*.3])}}}if(t.peinado==="cresta")for(let x=0;x<6;x++)d(0,1.12-Math.abs(x-2)*.1,.62-x*.28,.85,.24,.55-x*.32,0);if(t.peinado==="rizado")for(let x=0;x<34;x++){let g=i()*2*Et,m=.22+i()*.8,_=Math.sqrt(Math.max(0,1.1-m*m)),A=Qn(g)*_;A>.45&&m<.62||h(Zs(g)*_,m,A-.05,.24+i()*.1)}}function Wu(n,e,t,i,s){let[r,o,a]=e.cab,l=(u,h,d,f,p=28)=>n.add(Re(new ze(u,h,d,p),i,0,f,-a*.05)),c=t+o*.72;if(s==="chistera")l(r*1.8,r*1.8,.02,c),l(r*1.12,r*1.02,o*1.7,c+o*.85);else if(s==="cono")l(.004,r*2.1,o*.95,c+o*.3,32);else{let u=Re(new _e(1,28,12,0,2*Et,0,Et/2),i,0,t+o*.3,-a*.04,[r*1.14,o*.92,a*1.16]),h=Re(new ze(1,1,.16,24),i,0,t+o*.36,a*.9,[r*.85,o*.4,a*.75]);n.add(u,h)}}function $d(n,e){let t=n.peinado==="largo"&&["persona","nino"].includes(n.ser),i={...Xu[wi[e]],...t&&qu[wi[e]],...Xs(n)&&Od,...n.bata&&{faldon:[.2,.32,.56],solapa:!0}},s=Xs(n),r=on(n.nombre+e),o=Math.floor(on("forma"+n.nombre)()*3),a=n.ser==="robot",l=n.ser==="astronauta",c=i.lados??28,u=i.luz,h=(j,ne={})=>{i.varillas&&(j="#0b0809");let Y=u?N("#0c1220",{r:.4,e:new ve(j).lerp(new ve("#ffffff"),.12),ei:1.7}):N(j,{r:.85,...ne});return i.facetas&&(Y.flatShading=!0),i.plano&&(Y.side=Ft),Y};i.blanca&&(n={...n,piel:"#fdfcf8"});let d=l?"#eef0f3":a?"#c9d2dc":n.bata??n.tunica??n.traje??n.armadura??n.ropa,f=l?"#dfe3e8":a?"#8d99a8":n.traje??(n.armadura&&"#"+new ve(n.armadura).multiplyScalar(.55).getHexString())??n.pantalon,p=a||n.armadura&&!n.tunica?{m:.7,r:.35}:{},x=h(d,p),g=h(f,p),m=n.armadura?h("#"+new ve(n.armadura).multiplyScalar(.5).getHexString(),{m:.6,r:.4}):h(l?"#eef0f3":a?"#aeb9c6":n.piel,{r:.62,...a&&p}),_=n.mascara?h(n.mascara,{m:.72,r:.32}):h(a?"#aeb9c6":n.piel,{r:.62,...a&&p}),A=h(l?"#5a6470":a?"#59636f":i.negro?"#17151a":"#33291f",{r:.5}),y=h("#"+new ve(d).multiplyScalar(.68).getHexString()),T=h("#fbfaf6",{r:.7}),b=h("#17151a"),v=h(n.pelo,{r:.75}),S=new $,E=new $,M=new $,w=new $;E.position.y=i.cad,S.add(E),E.add(M),w.position.y=i.cuello,M.add(w);let[C,F,R]=i.cab.map((j,ne)=>wi[e]==="toon"?j*[[.92,1.14,.96],[1.12,.92,1.05],[1,1,1]][o][ne]:j),L=J2[i.torso]?.[o]??i.torso,D=F*(i.miembro==="goma"||i.cubo?.92:.96);if(i.torso==="cubo"){let j=new Je(new ze(.4,.5,.6,4),x);j.rotation.y=Et/4,j.scale.z=1;let ne=new $;ne.add(j),ne.scale.z=.56,ne.position.y=.3,j.castShadow=j.receiveShadow=!0,M.add(ne);let Y=W(.66,.12,.37,A,.01);Y.position.y=.02,E.add(Y);let ge=W(.26,.2,.03,T,.01);ge.position.set(0,.36,.185),ge.rotation.x=-.07,M.add(ge)}else if(i.torso==="aro"){let j=new xn([[0,-.02],[.13,.02],[.2,.44],[0,.52],[-.2,.44],[-.13,.02]].map(([ne,Y])=>new O(ne,Y,0)),!0);M.add(Re(new dn(j,60,.034,10,!0),x)),M.add(Re(new ze(.03,.03,.1,10),x,0,.54,0))}else M.add(Hu(L,x,c,i.ez)),!i.hilo&&!i.faldon&&!i.mangas&&!i.sinPies&&!i.varillas&&L[1][1]>-.17&&E.add(Re(new _e(1,c,12),g,0,-.01,0,[Math.min(L[2][0],i.torso==="geo"?.19:9)*1.02,.11,Math.min(L[2][0],.4)*i.ez*1.04]));let B=i.rc&&!i.luz&&Re(new ze(i.rc,i.rc*1.12,.16,c),m,0,i.cuello-.01,0);if(B&&M.add(B),i.faldon&&!l&&!a){let[j,ne,Y]=i.faldon,ge=Re(new Gt([[j,.12],[(j+ne)/2,-Y*.4],[ne,-Y]].map(([xe,Fe])=>new se(xe,Fe)),28,t?0:.42,t?2*Et:2*Et-.84),x);ge.scale.z=.72,E.add(ge),t||E.add(Re(new _e(1,c,12),g,0,-.01,0,[.172,.11,.11])),x.side=Ft,E.add(Re(new it(j*.98,.018,8,28),y,0,.07,0,[1,1,1])),E.children.at(-1).rotation.x=Et/2,E.children.at(-1).scale.y=.7}if(i.solapa&&!l&&!a){let j=Re(new gt(.075,.3,3),T,0,.42,.115);j.rotation.set(Et+.12,0,0),j.scale.z=.35,M.add(j),M.add(Re(new _e(1,12,8),b,0,.54,.125,[.045,.025,.02]))}if(wi[e]==="humano"&&!s&&!l&&!a){let j=Re(new _e(1,20,16),T,0,.4,.062,[.062,.2,.085]);M.add(j);for(let Y of[-1,1]){let ge=Re(new gt(.055,.3,3),y,Y*.068,.43,.128);ge.rotation.set(Et+.1,0,Y*-.2),ge.scale.z=.3,M.add(ge);let xe=Re(new gt(.04,.09,4),T,Y*.04,.585,.07);xe.rotation.set(Et-.3,0,Y*.7),M.add(xe)}for(let Y of[.1,.19])M.add(Re(new _e(.012,10,8),b,0,Y,.105));let ne=Re(new it(.165,.02,8,32),b,0,0,0);ne.rotation.x=Et/2,ne.scale.y=.64,M.add(ne)}if(i.correa&&!l&&!a){let[j,ne]=i.correa,Y=Re(new it(j,.026,8,36),h("#4a2f1c",{r:.5}),0,ne,0),ge=Re(new Lt(.085,.075,.03),h("#e8b64c",{r:.35}),0,ne,j*i.ez+.02);Y.rotation.x=Et/2,Y.scale.set(1,i.ez,1.4),M.add(Y,ge)}if(i.alambre&&!l&&!a){let j=Re(new ze(.243,.238,.25,36),g,0,-.03,0);j.scale.z=i.ez,M.add(j);let ne=Re(new Lt(.2,.17,.03),g,0,.16,.172);ne.rotation.x=-.04,M.add(ne);for(let Y of[-1,1]){let ge=Re(new Qt(.021,.2,5,10),g,Y*.095,.3,.148);ge.rotation.set(-.3,0,Y*.12),M.add(ge,Re(new _e(.02,12,10),h("#ffd34d",{r:.4}),Y*.08,.215,.192))}}if(i.gola&&!l&&!a)for(let j=0;j<22;j++){let ne=j/22*2*Et;M.add(Re(new _e(1,10,8),T,Zs(ne)*.13,.64,Qn(ne)*.115,[.035,.04,.035]))}if(i.bufanda&&!l&&!a){let j=h("#"+new ve(d).offsetHSL(.45,.05,.06).getHexString()),ne=Re(new it(.15,.065,12,28),j,0,.66,.01);ne.rotation.x=Et/2+.12;let Y=Re(new Qt(.055,.26,6,12),j,.1,.47,.22);Y.rotation.set(-.28,0,.12),M.add(ne,Y)}if(i.obi&&!l&&!a){let j=h("#"+new ve(d).offsetHSL(.5,0,.1).getHexString());M.add(Hu([[.232,.08],[.245,.1],[.245,.28],[.236,.3]],j,c,.76));for(let ne of[-1,1]){let Y=Re(new Qt(.018,.28,4,8),T,ne*.055,.48,.148);Y.rotation.set(-.12,0,ne*-.42),M.add(Y)}}if(i.cinto&&!l&&!a){let j=Re(new it(.185,.035,10,28),b,0,.03,0);j.rotation.x=Et/2,j.scale.y=.62,M.add(j,Re(new ze(.05,.05,.03,20),h("#ffc53d"),0,.03,.13)),M.children.at(-1).rotation.x=Et/2;let ne=Re(new ze(.1,.1,.02,5),T,0,.46,.19);ne.rotation.x=Et/2-.25,M.add(ne)}if(i.negro&&!l&&!a)for(let j of[.06,.2])M.add(Re(new _e(.035,14,10),T,0,j,.262-j*.1));if(wi[e]==="anime"&&!s&&!l&&!a){for(let j of[-1,1]){let ne=Re(new gt(.055,.16,4),T,j*.05,.4,.1);ne.rotation.set(Et,0,j*.5),M.add(ne)}M.add(Re(new gt(.03,.2,4),h("#d8343f"),0,.3,.1)),M.children.at(-1).rotation.x=Et}if(i.remaches)for(let j of[-1,1])M.add(Re(new ze(.018,.018,.02,12),b,j*i.sb,i.hy,.75));for(let j of i.remaches?M.children.slice(-2):[])j.rotation.x=Et/2;let z=i.atleta&&!l&&!a,G=z&&!t&&(n.hace==="boxea"||n.boxeador),V=z&&(G?h(d,{r:.5}):g),q=z&&(G?T:x);if(z){let j=G?m:x,ne=M.children.length;if(M.traverse(ge=>{G&&ge.material===x&&(ge.material=m)}),t)for(let ge of[-1,1])M.add(Re(new _e(1,18,14),x,ge*.07,.4,.062,[.085,.085,.055]));else{for(let ge of[-1,1]){let xe=Re(new _e(1,20,14),j,ge*.1,.43,.098,G?[.112,.085,.058]:[.11,.085,.042]);xe.rotation.z=ge*.22,M.add(xe);let Fe=Re(new Qt(.05,.13,6,12),m,ge*.125,.625,-.015);Fe.rotation.z=ge*1.05,M.add(Fe);let U=Re(new _e(1,16,12),j,ge*.175,.3,-.01,[.062,.17,.09]);U.rotation.z=ge*-.28,M.add(U)}if(G)for(let ge of[-1,1])for(let xe=0;xe<3;xe++)M.add(Re(new _e(1,12,10),j,ge*.042,.125+xe*.08,.074+xe*.013,[.046,.043,.026]))}for(let ge of M.children.slice(ne))ge.userData.bulto=!0;let Y=Re(new ze(t?.165:.19,t?.205:.238,.11,32,1,!0),q,0,.085,0);q.side=Ft,Y.scale.z=.74,E.add(Y,Re(new _e(1,28,16),V,0,-.03,0,[t?.195:.213,.15,t?.14:.155]))}let ue=i.cubo||a?null:i.facetas?new en(1,1):new _e(1,i.lados?10:36,i.lados?8:26);if(ue&&i.menton&&!i.facetas){let j=ue.attributes.position;for(let ne=0;ne<j.count;ne++){let Y=j.getY(ne);if(Y<0){let ge=i.menton<1?1-.42*Y*Y:1+.16*-Y*(1+Y);j.setX(ne,j.getX(ne)*ge),i.menton<1&&j.setZ(ne,j.getZ(ne)*(1-.15*Y*Y))}}ue.computeVertexNormals()}let Pe=i.cubo||a?W(C*2,F*2,R*2,_,a?.05:.02):Re(ue,_,0,0,0,[C,F,R]);if(Pe.position.y=D,Pe.userData.hecho=!0,u&&!a){Pe.geometry=new Mi(1,40),Pe.material=new bn({color:"#070b14",roughness:1,side:Ft});let j=Re(new it(1,.13,12,60),h(n.piel),0,D,0,[C,F,C]);w.add(j)}w.add(Pe);let J=new OffscreenCanvas(256,256),fe=J.getContext("2d"),be=new fn(J);be.colorSpace=Ut,be.anisotropy=4;let qe=i.cubo||a||u,he=1.06,Ae=qe?new Pt(2*C*.92,2*C*.92):new _e(1,28,24,Et/2-he,2*he,Et/2-he*.92,2*he*.92),Wt=u||i.cara==="hueco"||a,et=new bn({map:be,transparent:!0,depthWrite:!1,roughness:.8,...Wt&&{emissive:"#ffffff",emissiveMap:be,emissiveIntensity:u?1.6:.8}}),He=new Je(Ae,et);if(He.renderOrder=2,He.receiveShadow=!0,qe)He.position.set(0,D,u&&!a?.02:R+.006);else{He.position.y=D;let j=i.facetas?1:1.012;if(He.scale.set(C*j,F*j,R*(i.facetas?1.03:j)),ue&&i.menton&&!i.facetas){let ne=Ae.attributes.position;for(let Y=0;Y<ne.count;Y++){let ge=ne.getY(Y);if(ge<0){let xe=i.menton<1?1-.42*ge*ge:1+.16*-ge*(1+ge);ne.setX(Y,ne.getX(Y)*xe),i.menton<1&&ne.setZ(Y,ne.getZ(Y)*(1-.15*ge*ge))}}}}w.add(He);let ft=[];if(i.cara==="barro"&&!a&&(ft=[-1,1].map(j=>{let ne=new $;return ne.position.set(j*C*.36,D+F*.26,R*.86),ne.add(Re(new _e(C*.3,22,18),h("#fdfcf7",{r:.35})),Re(new _e(C*.125,16,12),h("#141216",{r:.2}),-j*C*.05,0,C*.22)),w.add(ne),ne})),!a){if(i.ojos&&!i.lados&&wi[e]!=="heroe"||wi[e]==="heroe"){let j=Re(new gt(C*.17,F*.5,10),_,0,D-F*.02,R*.99);j.rotation.x=-.2,j.scale.z=.9,w.add(j,Re(new _e(C*.15,12,10),_,0,D-F*.22,R*1.06,[1.15,.8,1]))}else i.nariz&&w.add(Re(new _e(i.nariz,18,14),h("#"+new ve(n.piel).lerp(new ve("#e0605a"),.3).getHexString()),0,D-F*(i.cara==="barro"?.12:.1),R*1.03,[1,.85,1]));if(i.ojos||i.orejas||i.cara==="heroe")for(let j of[-1,1])w.add(Re(new _e(1,14,12),_,j*C*.99,D-F*.02,-R*.02,i.orejas?[C*.2,F*.24,R*.14]:[C*.12,F*.26,R*.22]))}if(l){let j=Math.max(C,F,R)*1.42,ne=new Je(new _e(j,32,24),new vn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1})),Y=Re(new it(j*.68,j*.14,12,32),A,0,D-j*.72,0);ne.renderOrder=3,ne.position.y=D,Y.rotation.x=Et/2,w.add(ne,Y)}else if(a){let j=Re(new ze(.015,.015,.2),A,0,D+F+.08,0);w.add(j,Re(new _e(.05),N("#ff5a4f",{e:"#ff5a4f",ei:2}),0,D+F+.2,0))}else if(i.cubo){for(let[j,ne]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])n.peinado==="calvo"&&w.add(Re(new ze(.07,.07,.06,18),_,j*C,D+F+.03,ne*R));if(n.peinado!=="calvo"){let j=(ne,Y,ge,xe,Fe,U)=>{let P=W(ne,Y,ge,n.gorro?y:v,.012);P.position.set(xe,Fe,U),w.add(P)};j(C*2.12,.16,R*2.12,0,D+F,0),j(C*2.12,F*1.2,.1,0,D+F*.3,-R-.01);for(let ne of[-1,1])j(.05,F*.7,R*1.3,ne*(C+.015),D+F*.55,-R*.35);n.peinado==="largo"&&j(C*2.12,F*2.3,.14,0,D-F*.5,-R-.03);for(let ne of[-.5,.5])for(let Y of[-.5,.5])w.add(Re(new ze(.07,.07,.06,18),n.gorro?y:v,ne*C*1.05,D+F+.11,Y*R*1.05));n.gorro&&j(C*1.9,.05,.24,0,D+F*.82,R+.1),n.peinado==="cresta"&&j(.12,.24,R*1.8,0,D+F+.16,0)}}else if(u){let j=h(n.pelo==="#1b1719"?"#ff4fd8":n.pelo),ne=n.peinado==="calvo"?[]:n.peinado==="largo"?[[-1.1,-1.3],[-1.2,0],[-.8,.95],[0,1.25],[.8,.95],[1.2,0],[1.1,-1.3]]:n.peinado==="cresta"?[[-.5,.95],[-.3,1.6],[0,1.1],[.3,1.7],[.5,.95]]:[[-1.05,.3],[-.7,1.05],[-.3,.85],[0,1.25],[.4,.9],[.75,1.05],[1.05,.3]];ne.length&&w.add(Re(new dn(new xn(ne.map(([Y,ge])=>new O(Y*C,D+ge*F,.01))),50,.028,10),j))}else if(i.hilo){let j=h(n.gorro?d:n.pelo);if(n.gorro)Wu(w,i,D,j);else if(n.peinado!=="calvo"){let ne=n.peinado==="largo"?9:5;for(let Y=0;Y<ne;Y++){let ge=(Y-(ne-1)/2)/((ne-1)/2),Fe=n.peinado==="largo"?[[ge*.5,.95,0],[ge*1.2,.7,-.2],[ge*1.35,-.6,-.2]]:[[ge*.35,.92,.1],[ge*.7,1.2,.1],[ge*1.05+.12,1.32,.1]];w.add(Re(new dn(new xn(Fe.map(([U,P,K])=>new O(U*C,D+P*F,K*R))),14,.022,8),j))}}}else i.sombrero&&!(i.sombrero==="chistera"&&n.peinado==="largo")?(i.sombrero==="chistera"&&Zd(w,i,n,r,D,v),Wu(w,i,D,i.sombrero==="cono"?y:b,i.sombrero)):(n.capucha||Zd(w,i,n,r,D,v),n.gorro&&Wu(w,i,D,y));let ce=i.falda&&n.peinado==="largo"&&!l&&!a,Te=i.cubo,Me=i.negro&&!a&&!l||i.hilo||i.alambre?b:x,Ve=i.negro&&!a&&!l||i.hilo||i.alambre?b:u?h(f):ce?m:g,Ce=!l&&!a&&!s&&["humano","malla","recorte","facetas","anime","consola","heroe"].includes(wi[e])&&!ce&&wi[e]!=="heroe",ct=j=>{let[ne,Y,ge]=i.mano,xe=new $,Fe=i.guante&&!a?T:u?x:i.hilo||i.alambre?b:l?A:m;if(xe.add(Te?Object.assign(W(ne*1.9,Y*2,ge*1.9,Fe,.015)):Re(i.facetas?new en(1,0):new _e(1,16,12),Fe,0,-Y*.75,0,[ne,Y,ge])),i.guante||i.dedos){for(let P of[-1,0,1])xe.add(Re(new Qt(ne*.3,Y*.42,5,10),Fe,P*ne*.58,-Y*1.62,0));let U=Re(new Qt(ne*.28,Y*.35,5,10),Fe,-j*ne*.95,-Y*.8,ge*.4);U.rotation.z=-j*.8,xe.add(U)}else if(i.ojos){let U=Re(new Qt(ne*.32,Y*.5,5,8),Fe,-j*ne*.8,-Y*.6,ge*.6);U.rotation.z=-j*.4,xe.add(U)}if(i.guante){let U=Re(new it(ne*.5,ne*.24,10,20),Fe,0,0,0);U.rotation.x=Et/2,xe.add(U)}return xe},$e=[-1,1].map(j=>{let ne=i.brazo,Y=i.miembro==="goma"?Xd(ne,Me):qd(ne,x,Ce?m:x,c,Te);if(z){let xe=t?.72:1;Y.traverse(Fe=>{Fe.material===x&&(Fe.material=m)}),Y.add(Re(new _e(1,18,14),m,j*.012,-.03,0,[.1*xe,.115*xe,.098*xe]),Re(new _e(1,14,12),m,0,-.17,.026,[.064*xe,.1*xe,.064*xe])),Y.b.add(Re(new _e(1,14,12),m,0,-.075,0,[.066*xe,.1,.064*xe]))}Y.position.set(j*i.sb,i.hy,0);let ge=ct(j);if(ge.position.y=-ne[1],Y.b.add(ge),Y.b.punta=ge,n.hace==="boxea"&&!a){let[xe,Fe]=i.mano,U=Math.max(xe*1.9,.1),P=h(Zu(n),{r:.35});ge.add(Re(new _e(1,20,16),P,0,-Fe*.85,U*.12,[U,U*1.12,U*1.08]),Re(new ze(U*.72,U*.8,U*.7,18),P,0,U*.42,0))}if(i.mangas&&!l&&!a){let xe=Re(new ze(.075,.17,.3,20,1,!0),x,0,-.1,0);x.side=Ft,xe.scale.z=.5,Y.b.add(xe)}return M.add(Y),Y}),pt=[-1,1].map(j=>{let ne=i.pierna,Y=i.miembro==="goma"?Xd(ne,Ve):qd(ne,z?m:Ve,z?m:Ve,c,Te);if(Y.position.set(j*i.sp,0,0),z){let[,,ge]=ne,xe=Re(new Gt([[ge*1.07,0],[ge*1.2,-.08],[ge*1.42,-.27],[ge*1.38,-.275]].map(U=>new se(...U)),24),V);V.side=Ft;let Fe=W(.012,.3,.05,q,.004);Fe.position.set(j*ge*1.36,-.12,0),Fe.rotation.z=j*.1,Fe.userData.hecho=!0,Y.add(xe,Fe,Re(new _e(ge*1.07,24,16),V,0,0,0)),Y.b.add(Re(new _e(1,14,12),m,0,-.13,-.032,[.066,.12,.062]))}if(i.sinPies)Y.visible=!1;else{let[ge,xe,Fe]=i.pie,U=i.hilo?b:u?Ve:A,P=Te?W(ge,xe,Fe,U,.012):Re(i.facetas?new Lt(1,1,1):new _e(.5,20,14),U,0,0,0,i.facetas?[ge,xe,Fe]:[ge*1.05,xe*1.35,Fe*1.05]);P.position.set(0,-ne[1]-xe*.28,Fe*.22),Y.b.add(P),Y.b.punta=P,i.botas&&Y.b.add(Yu(ne[1]*.45,ne[3]*1.5,ne[3]*1.45,U,c).translateY(-ne[1]*.5))}return E.add(Y),Y});if(ce&&(E.add(Hu([[.135,.06],[.2,-.08],[.29,-.26],[.28,-.27]],g,28,.85)),g.side=Ft),i.base&&S.add(Re(new ze(.42,.46,.06,40),h(d,{r:.5}),0,.03,0)),i.varillas&&S.add(Re(new ze(.012,.012,1.2,8),b,.02,.3,-.4)),i.plano){for(let[j,ne]of[[0,-1],[1,1]])$e[j].position.z=ne*.5,pt[j].position.z=ne*.22;w.position.z=.1}if(n.mochila||l){let j=i.brazo[2]+i.sb,ne=W(j*1.1,.46,.2,h(l?"#e3e7ec":"#c9964a",{r:.9}),.06);ne.position.set(0,i.hy*.62,-(L[3]?.[0]??.2)*(i.ez??.6)-.1),M.add(ne)}Br(n,{K:i,tr:M,cab:w,cad:E,bra:$e,pie:pt,cy:D,P:Array.isArray(L?.[0])&&L.length>3?L:es.torso,M:h});let bt=i.cad+i.cuello+D+F,Ct=n.ser==="nino";Ct&&(S.scale.setScalar(.72),w.scale.setScalar(1.18)),i.plano&&(S.scale.z*=i.plano);let H="";return{e:{g:S,cad:E,tr:M,cab:w,bra:$e,pie:pt,pinta:(j,ne,Y)=>{let ge=j+ne+Y.toFixed(1);if(ge!==H){H=ge,n.mascara&&!a?Or(fe,j,ne,n):K2(fe,a?{cara:"tubo"}:i,j,ne,Y,n,Math.floor(on("ojo"+n.nombre)()*5)),a&&(fe.globalCompositeOperation="destination-over",fe.fillStyle="#10151d",fe.beginPath(),fe.roundRect(14,34,228,190,40),fe.fill(),fe.globalCompositeOperation="source-over"),be.needsUpdate=!0;for(let xe of ft)xe.scale.set(j==="sorpresa"||j==="miedo"?1.2:1,ne?j==="sorpresa"||j==="miedo"?1.2:1:.12,1)}}},K:i,ca:He,alto:Ct?bt*.75:bt,libro:1.12*(i.cad+i.hy)/1.36-(i.cab[0]>.26&&!i.plano&&!i.rigido?.1:0)}}function Jd({e:n,K:e,ca:t},i,s,r){let{g:o,cad:a,tr:l,cab:c,bra:u,pie:h}=n,d=i.hace,f=d==="camina"||d==="corre";if(e.cab[0]>.26&&["saluda","celebra"].includes(d)&&(u[1].rotation.z-=.62,d==="celebra"&&(u[0].rotation.z+=.62)),e.cab[0]>.26&&!e.plano&&!e.rigido&&d==="lee")for(let p of u)p.rotation.x+=.42;if(e.plano){let p=r||0,x=(g,m,_)=>{let A=f&&!p?-Math.abs(g.rotation.x)*.8:g.rotation.x;g.rotation.set(0,0,g.rotation.z-A*(p||-m*_))};for(let[g,m]of[[0,-1],[1,1]])x(u[g],m,-.8),x(u[g].b,m,-.8),x(h[g],m,-.45),x(h[g].b,m,-.5);x(l,0,0),x(c,0,0),x(a,0,0),o.rotation.set(0,0,o.rotation.z-o.rotation.x*(p||1)),t.position.x=p*e.cab[0]*.2,f&&(l.rotation.z+=.05*Qn(s*7))}if(e.rigido){for(let p of h)p.b.rotation.x=["sentado","escribe","trepa"].includes(d)?p.b.rotation.x:0;for(let p of u)p.b.rotation.set(-.35,0,0);f&&(a.rotation.z=.07*Qn(s*(d==="corre"?9.7:6)))}if(e.sinPies&&!["duerme","cae","flota"].includes(d))if(a.rotation.x=0,f){let p=s*(d==="corre"?9.7:6);o.position.y=.16*Math.abs(Qn(p)),o.rotation.z=.13*Qn(p)}else["sentado","escribe"].includes(d)&&(o.position.y=0);if(e.brio){let p=e.brio*(d==="corre"||d==="celebra"||d==="baila"||d==="salta"?1.4:1),x=f?s*(d==="corre"?19.5:11.9):s*5.2,g=d==="duerme"?.01:.022*p*Qn(x);l.scale.set(1-g*.7,1+g,1-g*.7),c.scale.set((1-g*.5)*(i.ser==="nino"?1.18:1),(1+g*.8)*(i.ser==="nino"?1.18:1),(1-g*.5)*(i.ser==="nino"?1.18:1)),c.rotation.z+=.035*p*Qn(x*.5),f&&(o.position.y*=1+.5*p)}for(let p of[...u,...h])p.dobla?.()}var ye=Math.sin,zr=Math.cos,Hn=Math.PI,rc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),zo=n=>(n=rc(n),n*n*(3-2*n));function Q2(n,e,t,i,s){n.clearRect(0,0,256,256);let r=s.ser==="robot",o=r?"#7ef7e6":"#1d1a1f";r&&(n.fillStyle="#10151d",n.beginPath(),n.roundRect(18,34,220,180,40),n.fill()),n.strokeStyle=n.fillStyle=o,n.lineWidth=10,n.lineCap="round";let a=112,l=e==="sorpresa"||e==="miedo";for(let u of[-1,1]){let h=128+u*48;t?l?(n.fillStyle=r?o:"#fff",n.beginPath(),n.ellipse(h,a,24,30,0,0,7),n.fill(),n.lineWidth=5,n.stroke(),n.lineWidth=10,n.fillStyle=r?"#10151d":o,n.beginPath(),n.arc(h,a+2,9,0,7),n.fill()):(n.fillStyle=o,n.beginPath(),n.ellipse(h,a,13,20,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(h+4,a-8,5,0,7),n.fill()):(n.beginPath(),n.moveTo(h-17,a+2),n.quadraticCurveTo(h,a+12,h+17,a+2),n.stroke());let[d,f]={enfado:[10,-14],triste:[-12,8],miedo:[-14,6],sorpresa:[-12,-12],duda:u<0?[-14,-8]:[2,2],feliz:[-6,-6]}[e]??[0,0];n.strokeStyle=r?o:s.pelo,n.lineWidth=11,n.beginPath(),n.moveTo(h-u*22,a-40+f*-.2+(e==="enfado"?14:d*.6)),n.lineTo(h+u*22,a-40+(e==="enfado"?-6:f)),n.stroke(),n.strokeStyle=o,n.lineWidth=10}let c=176;if(i>.15)n.fillStyle=r?o:"#5b1820",n.beginPath(),n.ellipse(128,c,l?17:26,6+19*i,0,0,7),n.fill(),!r&&i>.5&&(n.fillStyle="#e8717a",n.beginPath(),n.ellipse(128,c+11*i,14,7*i,0,0,7),n.fill());else{let u={feliz:24,triste:-18,enfado:-12,miedo:-8,sorpresa:0,duda:4}[e]??12;l?(n.fillStyle=r?o:"#5b1820",n.beginPath(),n.ellipse(128,c,13,17,0,0,7),n.fill()):(n.beginPath(),n.moveTo(98,c-u*.2),n.quadraticCurveTo(128,c+u,158,c-u*.2-(e==="duda"?8:0)),n.stroke())}if(!r){n.fillStyle="#ff5a5a30";for(let u of[-1,1])n.beginPath(),n.ellipse(128+u*76,146,18,11,0,0,7),n.fill()}if(s.gafas){n.strokeStyle="#20242c",n.lineWidth=8;for(let u of[-1,1])n.beginPath(),n.roundRect(128+u*48-34,a-28,68,56,18),n.stroke();n.beginPath(),n.moveTo(114,a),n.lineTo(142,a),n.stroke()}s.barba&&(n.fillStyle=s.pelo,n.beginPath(),n.moveTo(128,154),n.quadraticCurveTo(176,150,172,168),n.quadraticCurveTo(128,160,84,168),n.quadraticCurveTo(80,150,128,154),n.fill(),n.beginPath(),n.ellipse(128,212,40,20,0,0,7),n.fill())}function ju(n,e,t,i,s,r,o){let a=new $,l=new $,c=W(n,e+n*.3,n,i,n*.3),u=W(n*.94,t,n*.94,s,n*.3);if(c.position.y=-e/2,l.position.y=-e,u.position.y=-t/2,l.add(u),r){let h=W(...r,o,Math.min(...r)*.35);h.position.set(0,-t-r[1]*.1,r[2]>n*1.2?n*.3:0),l.add(h),l.punta=h}return a.add(c,l),a.b=l,a}function Ku(n,e){if(wi[e]){let L=$d(n,e),D=$u(L.e,n),B={e:L.e,K:L.K,g:L.e.g,mano:L.e.bra[1].b,alto:L.alto,libro:L.libro,plano:!!L.K.plano,lado:0,pon:(z,G)=>{let V=D(z,G);return Jd(L,n,z,B.lado),V}};return B}if(e==="barrio"&&!["robot","astronauta"].includes(n.ser)){let L=Vd(n);return{e:L,g:L.g,mano:L.bra[1].b,alto:L.alto,pon:$u(L,n)}}let t=Xs(n),i=L=>"#"+new ve(L).multiplyScalar(.55).getHexString(),s=n;t&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&i(n.armadura))??n.pantalon});let r=n.armadura&&!n.tunica,o=new $,a=on(n.nombre),l=n.ser==="robot",c=n.ser==="astronauta",u=N(c?"#eef0f3":l?"#c9d2dc":n.ropa,l||r?{m:.7,r:.35}:{r:.85}),h=N(c?"#dfe3e8":l?"#8d99a8":n.pantalon,l?{m:.7,r:.4}:{r:.9}),d=N(c?"#eef0f3":l?"#aeb9c6":n.mascara??n.piel,n.mascara?{m:.7,r:.32}:{r:.7}),f=n.armadura?N(i(n.armadura),{m:.6,r:.4}):N(c||l?"#aeb9c6":n.piel,{r:.7}),p=N(c?"#5a6470":l?"#59636f":"#2a2422",{r:.7}),x=N(new ve(c?"#d5dae0":n.ropa).multiplyScalar(.72),{r:.9}),g=new $;g.position.y=.76,o.add(g);let m=new $;g.add(m);let _=W(.66,.66,.38,u,.09);_.position.y=.33,m.add(_);let A=W(.68,.1,.4,l||c?p:N("#4a3020"),.03);if(A.position.y=.05,m.add(A),s.traje&&!s.pecho&&!s.escudo&&!s.tunica&&!s.bata&&!s.armadura&&!l&&!c){let L=(B,z,G,V,q,ue,Pe,J=0)=>{let fe=W(B,z,G,V,.012);fe.position.set(q,ue,Pe),fe.rotation.z=J,m.add(fe)},D=N(i(s.traje),{r:.8});L(.24,.44,.02,N("#f4f1ea",{r:.9}),0,.43,.19),L(.075,.36,.025,N("#a5262c",{r:.6}),0,.4,.203),L(.1,.08,.035,N("#a5262c",{r:.6}),0,.6,.203);for(let B of[-1,1])L(.11,.46,.03,D,B*.145,.43,.2,B*-.16);for(let B of[.13,.05])L(.04,.04,.03,D,0,B+.08,.205)}else if(!(t&&!n.bata&&!l&&!c))if(!l&&!c){let L=W(.2,.56,.03,N("#f4f1ea"),.01);L.position.set(0,.37,.19),m.add(L);for(let D of[-1,1]){let B=W(.13,.13,.03,x,.02);B.position.set(D*.22,.42,.195),m.add(B)}}else{let L=W(.3,.18,.04,N(l?"#1b222c":"#2f6fd0",{e:l?"#27d7c4":0,ei:.8}),.03);L.position.set(0,.4,.2),m.add(L)}let y=new $;y.position.y=.68,m.add(y);let T=W(.56,.54,.52,d,l?.06:.13);T.position.y=.28,y.add(T);let b=new OffscreenCanvas(256,256),v=b.getContext("2d"),S=new fn(b);S.colorSpace=Ut;let E=new Je(new Pt(.5,.5),new bn({map:S,transparent:!0,depthWrite:!1,roughness:.8,...l&&{emissive:"#ffffff",emissiveMap:S,emissiveIntensity:.8}}));if(E.position.set(0,.28,.263),y.add(E),c){let L=new Je(new _e(.44,32,24),new vn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1}));L.renderOrder=3,L.position.y=.3;let D=new Je(new it(.3,.06,12,32),p);D.rotation.x=Hn/2,D.position.y=.02,y.add(L,D),T.material=N(n.piel,{r:.7})}else if(l){let L=new Je(new ze(.015,.015,.2),p),D=new Je(new _e(.05),N("#ff5a4f",{e:"#ff5a4f",ei:2}));L.position.y=.64,D.position.y=.76,y.add(L,D)}else{let L=N(n.pelo,{r:.95}),D=(z,G,V,q,ue,Pe,J=0,fe=0)=>{let be=W(z,G,V,L,Math.min(z,G,V)*.35);be.position.set(q,ue,Pe),be.rotation.set(fe,0,J),y.add(be)};if(n.capucha&&(n={...n,peinado:"calvo"}),n.peinado!=="calvo"){D(.6,.16,.56,0,.56,-.01),D(.6,.34,.12,0,.4,-.25);for(let z of[-1,1])D(.07,.2,.4,z*.285,.42,-.06);for(let z=0;z<6;z++)D(.16,.12+a()*.07,.17,-.24+z*.096,.56+a()*.03,.2+a()*.04,(a()-.5)*.5,.2)}if(n.peinado==="largo"){D(.62,.7,.14,0,.16,-.27);for(let z of[-1,1])D(.1,.52,.3,z*.3,.2,-.12)}if(n.peinado==="cresta")for(let z=0;z<7;z++)D(.15,.24,.15,(a()-.5)*.3,.66,.2-z*.075,(a()-.5)*.6,-.3);if(n.peinado==="rizado")for(let z=0;z<20;z++){let G=new Je(new _e(.09+a()*.04,10,8),L);G.castShadow=!0,G.position.set((a()-.5)*.56,.54+a()*.14,.24-a()*.54),y.add(G)}if(n.gorro){let z=N(x.color.clone().multiplyScalar(1.2),{r:.9}),G=W(.62,.2,.58,z,.09),V=W(.5,.05,.26,z,.02);G.position.y=.62,V.position.set(0,.55,.38),y.add(G,V)}let B=W(.07,.08,.06,d,.02);B.position.set(0,.23,.28),y.add(B)}let M=[-1,1].map(L=>{let D=ju(.2,.33,.31,u,l||c?u:x,[.19,.17,.19],c?p:l?d:f);return D.position.set(L*.44,.6,0),m.add(D),D}),w=[-1,1].map(L=>{let D=ju(.25,.37,.32,h,h,[.25,.13,.36],p);return D.position.set(L*.17,0,0),g.add(D),D});if(!l&&!c&&Br(s,{K:{cab:[.33,.33,.33],cuello:.68,hy:.6,sb:.44,brazo:[.33,.31,.13,.115],pierna:[.37,.32,.14,.14],sp:.17,cad:.76,ez:.6},tr:m,cab:y,cad:g,bra:M,pie:w,cy:.28,P:[[0,-.06],[.33,-.02],[.35,.05],[.35,.33],[.35,.56],[.2,.66],[0,.67]],M:(L,D={})=>N(L,{r:.85,...D})}),n.mochila||c){let L=W(.5,.56,.24,N(c?"#e3e7ec":"#c9964a",{r:.9}),.07);L.position.set(0,.38,-.32),m.add(L)}if(n.ser==="nino"&&o.scale.setScalar(.72),n.hace==="boxea"||n.boxeador)for(let L of M){let D=W(.29,.28,.3,N(Zu(n),{r:.45}),.11);D.position.set(0,-.34,.02),L.b.add(D)}let C="",R={g:o,cad:g,tr:m,cab:y,bra:M,pie:w,pinta:(L,D,B)=>{let z=L+D+B.toFixed(1);z!==C&&(C=z,n.mascara?Or(v,L,D,n):Q2(v,L,D,B,n),S.needsUpdate=!0)}};return{e:R,g:o,mano:M[1].b,alto:n.ser==="nino"?1.45:2,pon:$u(R,n)}}function $u(n,e){let t=[[n.g,0],[n.cad,0],[n.tr,.02],[n.cab,.07],...n.bra.flatMap(o=>[[o,.03],[o.b,.08]]),...n.pie.flatMap(o=>[[o,0],[o.b,.01]])],i=[[-.075,.2],[-.035,.25],[0,.25],[.035,.2],[.07,.1]],s=()=>{},r=e.hace==="duerme";return(o,a)=>{if(r)return Ju(n,e,o,a);let l=0,c=t.map(()=>[0,0,0]),u=[...new Set(t.flatMap(([,d])=>i.map(([f])=>+(f-d).toFixed(3))))];for(let d of u){let f=t.map(([,x],g)=>[g,i.find(([m])=>+(m-x).toFixed(3)===d)?.[1]]).filter(x=>x[1]);Ju({...n,pinta:s},e,o+d,a);let p=i.find(([x])=>x===d)?.[1]??0;l+=n.g.position.y*p;for(let[x,g]of f){let m=t[x][0].rotation;c[x][0]+=m.x*g,c[x][1]+=m.y*g,c[x][2]+=m.z*g}}let h=Ju(n,e,o,a);return n.g.position.y=l,t.forEach(([d],f)=>d.rotation.set(...c[f])),h}}function Ju(n,e,t,i){let{g:s,cad:r,tr:o,cab:a,bra:[l,c],pie:[u,h]}=n,d=[...e.nombre].reduce((w,C)=>w+C.codePointAt(0),0)%17,f=t+d*.37,p=e.hace,x=0,g=0,m=0,_=e.cara,A=0,y=0,T=(w,C=0,F=0,R=0)=>w.rotation.set(C,F,R),b=(w,C)=>{w.b.rotation.set(-C,0,0)},v=(w,C)=>{w.b.rotation.set(C,0,0)};T(r),T(o,.02*ye(f*1.7),.04*ye(f*.6)),T(a,.05*ye(f*1.1),.16*ye(f*.7)+.08*ye(f*1.9),.03*ye(f*.9)),T(l,.05*ye(f*1.5),0,-.1),T(c,-.05*ye(f*1.5+1),0,.1),b(l,.22),b(c,.22),T(u,0,0,-.04),T(h,0,0,.04),v(u,0),v(h,0),o.scale.set(1,1+.008*ye(f*2.2),1),s.rotation.x=s.rotation.z=0;let S=["habla","explica","saluda","senala"].includes(p),E=S?rc(ye(f*13)*.5+ye(f*7.3)*.5+.25)*(ye(f*1.3)>-.86?1:0):p==="cae"||p==="asustado"?.8:p==="celebra"?.7:0;if(p==="camina"||p==="corre"){let w=p==="corre",C=f*2*Hn*(w?1.55:.95),F=w?.95:.55,R=(L,D)=>{T(L,-F*ye(C+D)),v(L,(w?1.5:.85)*Math.max(0,zr(C+D))+.08)};R(u,0),R(h,Hn),T(l,F*ye(C),0,-.08),T(c,-F*ye(C),0,.08),b(l,w?1.5:.4),b(c,w?1.5:.4),T(o,w?.22:.06,.1*ye(C)),x=(w?.1:.04)*Math.abs(zr(C)),g=t*(w?3.6:1.35),a.rotation.y*=.4}else if(p==="habla"||p==="explica"){let w=p==="explica"?1:.6;T(c,-.55*w-.4*w*ye(f*2.1),0,.25+.15*ye(f*1.3)),b(c,1.1+.45*ye(f*2.7)),T(l,-.45*w-.35*w*ye(f*1.7+2),0,-.22),b(l,1+.4*ye(f*2.3+1)),a.rotation.x+=.07*ye(f*3.1),r.rotation.y=.1*ye(f*.8)}else if(p==="saluda")T(c,-.2,0,2.55),c.b.rotation.set(0,0,.35+.5*ye(f*9)),a.rotation.z=.1;else if(p==="senala"){let w=zo(t/.35);T(c,-1.45*w,-.25,.35*w),b(c,.05),T(l,.1,0,-.35),b(l,1.2),o.rotation.y=-.15*w,c.rotation.x+=.05*ye(f*5)}else if(p==="piensa")T(c,-1,-.45,0),b(c,2.1),T(l,-.5,.5,0),b(l,1.5),a.rotation.set(-.12+.06*ye(f),.3*ye(f*.8),.14);else if(p==="celebra"){let w=f*2*Hn*1.6;x=.34*Math.abs(ye(w/2)),T(l,0,0,-2.7+.25*ye(w)),T(c,0,0,2.7-.25*ye(w)),b(l,.2),b(c,.2),v(u,.5*Math.abs(ye(w/2))),v(h,.5*Math.abs(ye(w/2)))}else if(p==="salta"){let w=(t%1.15+1.15)%1.15/1.15,C=rc((w-.22)/.56),F=4*C*(1-C);x=F*1.05-(w<.22?.16*ye(w/.22*Hn):w>.78?.16*ye((w-.78)/.22*Hn):0);let R=w<.22||w>.78?1:0;v(u,R*.7+F*.9),v(h,R*.7+F*.4),T(u,-R*.4-F*.5),T(h,-R*.4+F*.2),T(l,0,0,-.4-F*2),T(c,0,0,.4+F*2)}else if(p==="baila"){let w=f*2*Hn*.95;x=.09*ye(w)**2,T(r,0,.42*ye(w/2),.12*ye(w)),o.rotation.y+=.22*ye(w/2-.5),o.rotation.z=-.1*ye(w-.3),T(l,-1.2-.6*ye(w),0,-.5),T(c,-1.2+.6*ye(w),0,.5),b(l,1.3),b(c,1.3),v(u,.3+.3*ye(w)),v(h,.3-.3*ye(w)),T(u,-.15-.15*ye(w)),T(h,-.15+.15*ye(w)),a.rotation.z=.15*ye(w)}else if(p==="boxea"){let w=0,C=0,F=1;for(let G of[...e.golpea??[],...e.recibe??[]])F=Math.min(F,zo(Math.abs(t-G.c)/.3-.6));for(let G of e.golpea??[]){let V=t-G.c,q=V<0?zo(1+V/.2):zo(1-(V-.08)/.3);q>w&&(w=q,C=G.zona==="cuerpo"?1:0)}let R=f*.62%1,L=(G,V)=>{let q=(R-G)/V;return Math.abs(q)<1?zo(1-Math.abs(q)):0},D=Math.max(L(.2,.1),L(.42,.1))*F,B=Math.max(L(.62,.13)*F,w),z=ye(f*7.8);x=.035*Math.abs(z)-.05-.12*w*C,A=.24*w,T(o,.16+.08*B,.3-.28*D-.85*B,.03*z),T(a,-.02,-.22+.25*D+.7*B,.05*ye(f*3.9)),T(l,-.75-.82*D,-.1,-.12*(1-D)),b(l,2.05-1.95*D),T(c,-.7-(.87-.5*C)*B-.42*w*(1-C),.1,.14*(1-B)),b(c,2.15-(2.05-.75*C)*B),T(u,-.34-.1*D,0,-.1),v(u,.36+.1*z),T(h,.22+.12*B,0,.1),v(h,.3-.1*z)}else if(p==="cae")s.rotation.x=-.5+.25*ye(f*2),s.rotation.z=.5*ye(f*1.6),x=1.6+.2*ye(f*2),T(l,-.6+ye(f*11)*.7,0,-1.9),T(c,-.6+ye(f*11+2)*.7,0,1.9),T(u,.5*ye(f*9)),T(h,-.5*ye(f*9)),v(u,.8),v(h,.6);else if(p==="sentado"||p==="escribe")x=.52-r.position.y,T(u,-1.5,0,-.05),T(h,-1.5,0,.05),v(u,1.5),v(h,1.5),p==="escribe"&&(T(l,-.95+.05*ye(f*17),.15,0),T(c,-.95+.05*ye(f*19+1),-.15,0),b(l,.55+.1*ye(f*23)),b(c,.55+.1*ye(f*21)),o.rotation.x=.1,a.rotation.x=.1+.04*ye(f*2));else if(p==="trepa"){let w=f*2*Hn*.8;m=t*.75,T(l,-2.6+.35*ye(w),0,-.05),T(c,-2.6-.35*ye(w),0,.05),b(l,.5+.4*ye(w)),b(c,.5-.4*ye(w)),T(u,-.9+.4*ye(w+Hn)),T(h,-.9+.4*ye(w)),v(u,1.3-.3*ye(w)),v(h,1.3+.3*ye(w)),a.rotation.x=-.35}else if(p==="mira-arriba")T(a,(e.peinado==="largo"?-.14:-.5)+.04*ye(f),.12*ye(f*.7)),o.rotation.x=-.1,T(c,-2.1,-.5,.2),b(c,1.5);else if(p==="asustado"){let w=.022*ye(t*23)+.012*ye(t*37);s.rotation.z=w,T(l,-1.5,.3,-.2),T(c,-1.5,-.3,.2),b(l,1.9),b(c,1.9),o.rotation.x=-.12,v(u,.25),v(h,.25),T(u,-.15),T(h,-.12)}else if(p==="triste")o.rotation.x=.22,T(a,.42+.04*ye(f),.1*ye(f*.6)),T(l,-.12),T(c,-.12),b(l,.1),b(c,.1);else if(p==="empuja"){let w=f*5;T(o,.4),T(l,-1.75),T(c,-1.75),b(l,.25),b(c,.25),T(u,-.5*ye(w)),T(h,.5*ye(w)),v(u,.3+.4*Math.max(0,zr(w))),v(h,.3+.4*Math.max(0,-zr(w))),g=t*.5}else p==="lee"?(T(l,-.9,.3,0),T(c,-.9,-.3,0),b(l,1.1),b(c,1.1),T(a,.3+.03*ye(f),.12*ye(f*1.1))):p==="flota"?(x=.7+.18*ye(f*.9),s.rotation.z=.16*ye(f*.5),s.rotation.x=-.15+.12*ye(f*.7),T(l,-.3+.3*ye(f*.8),0,-.75),T(c,-.3+.3*ye(f*.8+2),0,.75),T(u,-.3+.2*ye(f)),T(h,.1+.2*ye(f+2)),v(u,.5),v(h,.7)):p==="duerme"&&(s.rotation.x=-Hn/2,x=.25,o.scale.z=1+.05*ye(f*1.6),a.rotation.set(0,0,0));for(let w of e.recibe??[]){let C=t-w.c;if(C<=0)continue;let F=(1-Math.exp(-C*26))*(w.que==="ko"?1:Math.exp(-C*2.3)),R=w.zona==="cuerpo";if(!(F<.01)){o.rotation.x+=(R?.6:-.5)*F,a.rotation.x+=(R?.35:-.85)*F,a.rotation.y+=.5*F,a.rotation.z+=.25*F,A-=(R?.16:.26)*F;for(let[L,D]of[[l,-1],[c,1]])L.rotation.z+=D*.75*F,L.rotation.x*=1-.4*F,L.b.rotation.x*=1-.6*F;if(_=C<.5||w.que==="ko"?"miedo":_,w.que==="ko"){let L=rc(C/.7),D=L*L;s.rotation.x=-Hn/2*D,x=.2*D+(C>.7?.12*Math.abs(ye((C-.7)*9))*Math.exp(-(C-.7)*5):0),o.rotation.x+=.42*D,a.rotation.x+=.5*D;for(let B of[u,h])B.rotation.x*=1-D,B.b.rotation.x*=1-D;y=L}}}r.position.z=A,s.position.y=x+m;let M=p==="duerme"||(t+d*.4)%3.1<.12;return n.pinta(_,!M&&y<.8,E),g}function jd(n){let e=new $,t=n.ser==="gato",i=N(n.pelo,{r:.95}),s=N(new ve(n.pelo).lerp(new ve("#fff"),.55),{r:.95}),r=N("#1b1719",{r:.4}),o=new $;o.position.y=.46,e.add(o);let a=W(.36,.34,.82,i,.12);o.add(a);let l=new $;l.position.set(0,.26,.46),o.add(l),l.add(W(.4,.36,.36,i,.12));let c=W(.2,.16,t?.1:.24,s,.06);c.position.set(0,-.07,t?.2:.25),l.add(c);let u=W(.08,.06,.05,r,.02);u.position.set(0,-.02,t?.26:.38),l.add(u);let h=[-1,1].map(x=>{let g=new Je(new _e(.036,12,10),r);g.position.set(x*.1,.05,.18),l.add(g);let m=t?new Je(new gt(.08,.17,4),i):W(.1,.24,.06,i,.03);return m.position.set(x*(t?.13:.21),t?.24:.06,0),m.castShadow=!0,l.add(m),g}),d=new $;d.position.set(0,.12,-.42);let f=W(.08,.42,.08,i,.035);f.position.y=.2,d.add(f),o.add(d);let p=[[-.12,.28],[.12,.28],[-.12,-.28],[.12,-.28]].map(([x,g])=>{let m=ju(.12,.2,.2,i,s,[.13,.07,.17],s);return m.position.set(x,-.08,g),o.add(m),m});return{g:e,mano:l,alto:.95,pon(x){let g=n.hace,m=g==="corre",_=m||g==="camina",A=x*2*Hn*(m?2.2:1.2);p.forEach((T,b)=>{let v=[0,Hn,Hn,0][b];T.rotation.x=_?-(m?.9:.5)*ye(A+v):0,T.b.rotation.x=_?.9*Math.max(0,zr(A+v)):0}),d.rotation.set(-.6,0,.5*ye(x*(t?2:9))),l.rotation.set(.06*ye(x*2),.25*ye(x*.9),.12*ye(x*1.3)),h.forEach(T=>{T.scale.y=x%2.9<.1?.1:1});let y=_?.05*Math.abs(zr(A)):0;if(g==="salta"||g==="celebra"){let T=x%.8/.8;y=1.6*T*(1-T)}return o.rotation.x=0,g==="sentado"&&(o.rotation.x=-.5,p[2].rotation.x=p[3].rotation.x=-1),e.position.y=y,_?x*(m?3.6:1.35):0}}}var Dt=Math.PI,sn=Math.sin,vs=Math.cos,oc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),$s=n=>(n=oc(n),n*n*(3-2*n)),Go={piel:["#f0a9b4","#d9788d","celdas",.8,"Piel"],grasa:["#f6cf72","#e0a63c","bolas",.8,"Grasa"],musculo:["#c23a3a","#8f1f28","fibras",1.3,"M\xFAsculo"],sangre:["#a3121f","#e0404a","bolas",.55,"Sangre"],nervio:["#f3e2a0","#c79a3a","fibras",.35,"Nervio"],hueso:["#f1e8d2","#cdb98f","poros",1.1,"Hueso"],medula:["#8c2f36","#e9b44c","poros",.7,"M\xE9dula"],hierba:["#5fae3a","#3f8a2c","motas",.3,"Hierba"],tierra:["#7a5233","#563620","motas",1,"Tierra"],arena:["#e8cb8c","#c9a35c","motas",.9,"Arena"],arcilla:["#b5653e","#8f4526","fibras",.8,"Arcilla"],roca:["#80858e","#5b6069","celdas",1.2,"Roca"],agua:["#2c8fd1","#7fd0ff","ondas",1,"Agua"],petroleo:["#17161c","#4a4560","ondas",.7,"Petr\xF3leo"],lava:["#ff6a1f","#ffd34d","ondas",.9,"Lava"],hielo:["#bfe6f7","#ffffff","celdas",.8,"Hielo"],nieve:["#f4f8fc","#d3e0ec","motas",.5,"Nieve"],asfalto:["#454952","#2c2f36","motas",.5,"Asfalto"],hormigon:["#b4b5b3","#8e908f","motas",.8,"Hormig\xF3n"],ladrillo:["#b9553d","#e2cdb8","ladrillos",.9,"Ladrillo"],madera:["#b17a45","#80532b","fibras",.8,"Madera"],metal:["#aab4c0","#7a8592","liso",.5,"Metal"],plastico:["#3f7fe0","#2c62b8","liso",.5,"Pl\xE1stico"],cristal:["#a9dcea","#e9fbff","liso",.4,"Cristal"],cable:["#d98a3d","#a85f1f","fibras",.5,"Cobre"],pan:["#d99a4e","#b87530","poros",.7,"Pan"],queso:["#ffc93c","#eba61c","poros",.4,"Queso"],chocolate:["#5a3220","#7d4a30","liso",.6,"Chocolate"]},Qu=new Map;function ev(n){if(Qu.has(n))return Qu.get(n);let[e,t,i]=Go[n],s=512,r=new OffscreenCanvas(s,s),o=r.getContext("2d"),a=on("capa"+n),l=u=>{for(let h of[-s,0,s])for(let d of[-s,0,s])o.save(),o.translate(h,d),u(),o.restore()};if(o.fillStyle=e,o.fillRect(0,0,s,s),o.strokeStyle=o.fillStyle=t,i==="celdas")for(let u=0;u<8;u++)for(let h=0;h<8;h++){let d=[h*64+(u%2?32:0)+a()*8,u*64+32+a()*8,24+a()*7,22+a()*7];l(()=>{o.globalAlpha=.55,o.lineWidth=6,o.beginPath(),o.ellipse(...d,0,0,7),o.stroke(),o.globalAlpha=.7,o.beginPath(),o.arc(d[0],d[1],7,0,7),o.fill()})}if(i==="bolas")for(let u=0;u<70;u++){let h=[a()*s,a()*s,16+a()*26];l(()=>{o.globalAlpha=.5,o.lineWidth=5,o.beginPath(),o.arc(...h,0,7),o.stroke(),o.globalAlpha=.28,o.beginPath(),o.arc(...h,0,7),o.fill(),o.globalAlpha=.5,o.save(),o.fillStyle="#fff",o.beginPath(),o.arc(h[0]-h[2]*.35,h[1]-h[2]*.35,h[2]*.18,0,7),o.fill(),o.restore()})}if(i==="fibras")for(let u=0;u<26;u++){let h=u/26*s;o.globalAlpha=.35+a()*.4,o.lineWidth=3+a()*6,o.beginPath();for(let d=0;d<=s;d+=16)o.lineTo(d,h+5*sn(d/s*Dt*4+u));o.stroke(),o.globalAlpha=.3;for(let d=a()*30;d<s;d+=26)o.fillRect(d,h+6,3,10)}if(i==="poros")for(let u=0;u<90;u++){let h=[a()*s,a()*s,5+a()*15,4+a()*10,a()*3];o.globalAlpha=.4+a()*.4,l(()=>{o.beginPath(),o.ellipse(...h,0,7),o.fill()})}if(i==="motas")for(let u=0;u<520;u++){o.globalAlpha=.25+a()*.5;let h=3+a()*a()*22;o.beginPath(),o.ellipse(a()*s,a()*s,h,h*.7,a()*3,0,7),o.fill()}if(i==="ondas")for(let u=0;u<12;u++){o.globalAlpha=.3+a()*.3,o.lineWidth=5+a()*5,o.beginPath();for(let h=0;h<=s;h+=8)o.lineTo(h,u/12*s+9*sn(h/s*Dt*6+u*2));o.stroke()}if(i==="ladrillos"){o.lineWidth=8;for(let u=0;u<8;u++){o.beginPath(),o.moveTo(0,u*64),o.lineTo(s,u*64);for(let h=0;h<5;h++)o.moveTo(h*128+(u%2?64:0),u*64),o.lineTo(h*128+(u%2?64:0),u*64+64);o.stroke()}}if(i==="liso"){o.globalAlpha=.35;for(let u=0;u<5;u++)o.fillRect(0,u*104+20,s,10+a()*20)}let c=new fn(r);return c.colorSpace=Ut,c.wrapS=c.wrapT=Ln,c.repeat.set(.72,.72),c.anisotropy=8,Qu.set(n,c),c}var Xt=(n,e,t,i,s=0,r=32)=>Z(new ze(n,e,t,r),i,0,s,0),ac={flecha:()=>{let n=new $,e=Z(new gt(.2,.55,4),We("metal","#dfe5ec"),0,.275,0);e.rotation.x=Dt,e.scale.z=.35,n.add(e,Xt(.06,.06,.16,N("#4a4f58",{m:.6,r:.4}),.6),Xt(.045,.045,2.6,N("#8a6239",{r:.8}),1.95));for(let t=0;t<3;t++){let i=new $,s=W(.02,.55,.2,N("#d8353b",{r:.7}),.005);s.position.set(0,3,.12),i.add(s),i.rotation.y=t*Dt*2/3,n.add(i)}return n},aguja:()=>{let n=new $,e=We("metal","#e3e9f0"),t=Z(new gt(.05,.4,20),e,0,.2,0);return t.rotation.x=Dt,n.add(t,Xt(.05,.05,1.2,e,1),Xt(.13,.1,.2,N("#2f8fe0"),1.68),Xt(.24,.24,1.3,new vn({color:"#dff3ff",roughness:.1,transparent:!0,opacity:.5}),2.4),Xt(.21,.21,.8,N("#58c8ff",{e:"#2a8fd0",ei:.5}),2.2)),n},clavo:()=>{let n=new $,e=We("metal","#b9c2cc"),t=Z(new gt(.1,.35,24),e,0,.175,0);return t.rotation.x=Dt,n.add(t,Xt(.1,.1,1.7,e,1.2),Xt(.28,.28,.1,e,2.1)),n},taladro:()=>{let n=new $,e=We("metal","#cfd7e0"),t=Z(new gt(.17,.3,28),e,0,.15,0);t.rotation.x=Dt,n.add(t,Xt(.1,.1,2,e,1.3));let i=[];for(let s=0;s<=90;s++)i.push(new O(vs(s/90*Dt*12)*.13,.3+s/90*1.9,sn(s/90*Dt*12)*.13));return n.add(Z(new dn(new xn(i),220,.05,8),e),Xt(.28,.2,.5,N("#2b2f38",{r:.5}),2.5),Xt(.42,.36,.7,N("#f5b81f",{r:.4}),3.1)),n.giro=16,n},raiz:()=>{let n=new $,e=N("#8a6239",{r:1}),t=on("raiz");for(let i=0;i<9;i++){let s=i/9*Dt*2,r=i?.5+t()*.7:0,o=i?.5+t()*1.2:2.4;n.add(Z(new dn(new xn([new O(0,i?o+.5:2.6,0),new O(vs(s)*r*.5,o,sn(s)*.1),new O(vs(s)*r,i?o-.45:0,sn(s)*.1)]),24,i?.035:.09,8),e))}return n.add(Z(new en(.6,1),N("#4c9a3c",{plano:!0}),0,3,0)),n},gota:()=>{let n=[];for(let t=0;t<=24;t++){let i=t/24;n.push(new se(sn(i*Dt)*.3*(1-i*.62)+.001,i))}let e=new $;return e.add(Z(new Gt(n,32),N("#3aa9ff",{r:.1,e:"#1d6fc0",ei:.4}))),e},rayo:()=>{let n=new $;return n.add(Xt(.05,.05,4,new tn({color:new ve("#ffd98a").multiplyScalar(4),toneMapped:!1}),2),Z(new _e(.13,24,16),new tn({color:new ve("#fff0c0").multiplyScalar(5),toneMapped:!1}))),n}};function Kd(n){let e=new $,t=3.3,i=.62,s=n.capas,r=2.9,o=s.reduce((p,x)=>p+Go[x.capa][3],0),a=(p,x)=>p===0?0:(p===s.length?.035:.055)*(sn(x*3.1+p*2.3)+.5*sn(x*7.3+p)),l=[],c=0;[...s].reverse().forEach((p,x)=>{let[g,,,m]=Go[p.capa],_=m/o*r,A=new Ht,y=40,T=M=>(M/y-.5)*t;for(let M=0;M<=y;M++)A[M?"lineTo":"moveTo"](T(M),c+a(x,T(M)));for(let M=y;M>=0;M--)A.lineTo(T(M),c+_+a(x+1,T(M)));let b=ev(p.capa),v=N("#ffffff",{mapa:b,r:["agua","sangre","petroleo","metal","cristal","plastico"].includes(p.capa)?.25:.75,...p.capa==="lava"&&{e:"#ff5a10",ei:.7}}),S=N(g,{r:.8}),E=new Je(new Gn(A,{depth:i*2,bevelEnabled:!1}),[v,S]);E.position.z=-i,E.castShadow=E.receiveShadow=!0,e.add(E),l.push({...p,a:c,b:c+_}),c+=_}),e.marcas=[];let u=n.entra?l[Math.max(0,l.length-1-oc(Math.round(n.hasta??s.length-2),0,s.length-1))]:null,h=u?(u.a+u.b)/2:0,d=p=>Math.min(1.1,p*.3);if(u){let p=(ac[n.entra]??ac.flecha)(),x=new $;x.add(p),x.position.z=i+.02,e.add(x);let g=new Ht;g.moveTo(-.3,0),g.bezierCurveTo(-.2,-.3,-.1,-.8,0,-1),g.bezierCurveTo(.1,-.8,.2,-.3,.3,0);let m=new Je(new li(g,16),new tn({color:s[0].capa==="piel"?"#4a0d18":"#1d1512"}));m.position.set(0,r+.03,i+.012),e.add(m);let _=s[0].capa==="piel"?"#c81e2d":Go[s[Math.min(1,s.length-1)].capa][0],A=new Dn(new en(.045,0),N(_,{r:.4}),46),y=new Jt;A.frustumCulled=!1,e.add(A);let T=n.fase??"entra",b=r-h,v=T==="entra"?null:["#d8323f","#f6f1ff","#ffb347"].map((E,M)=>{let w=[T==="limpia"?20:54,{dentro:12,limpia:46,tapa:6}[T]??22,{cura:40,tapa:150}[T]??14][M],C=new Dn(M?new _e(M===1?.1:.055,16,12):new _e(.07,14,10),N(E,{r:.4,e:E,ei:.15}),w);return C.frustumCulled=!1,e.add(C),C}),S=T==="cura"?[...Array(19)].map((E,M)=>{let w=h+(M+.5)/19*b,C=.08+.42*(M+.5)/19,F=Z(new dn(new $i(new O(-C,w+.025*(M%2?1:-1),0),new O(0,w-.06,.05),new O(C,w+.025*(M%2?-1:1),0)),16,.066,8),N("#f7c1c6",{r:.6}),0,0,i+.03);return F.userData.i=M,e.add(F),F}):[];e.anima=(E,M)=>{let w=E-(T==="entra"?d(M):T==="sale"?n.sale??M*.42:0),C=T==="cura"?$s((E-.4)/Math.max(1,M-1.1)):0,F=T==="dentro"?h+.03*sn(E*6):T==="sale"?w<0?h:h+7*w*w:["cura","tapa","limpia"].includes(T)?99:w<0?r+2.6*Math.pow(-w/d(M),1.6):r-b*(1-Math.exp(-w*9));x.position.y=F,x.visible=F<9,p.giro&&(p.rotation.y=-E*p.giro);let R=T==="entra"?r-F:b*(1-C);if(m.scale.set(oc(R/1.4,.001,["sale","cura","tapa","limpia"].includes(T)?1.3:.72)*(1-C*.5),Math.max(.001,R),1),S.forEach(L=>{L.scale.x=Math.max(.001,$s((C*21-L.userData.i)/2))}),v?.forEach((L,D)=>{for(let B=0;B<L.count;B++){let z=Pe=>{let J=sn(B*12.98+D*37.7+Pe*78.2)*43758.5;return J-Math.floor(J)},G=(z(1)+E*(.12+.14*z(2))*(D===1?.6:1))%1,V=z(3)*b*.95,q=(.06+.3*(1-V/b))*(1-C*.6),ue=z(4)<.5?-1:1;if(T==="tapa"&&D===2){let Pe=$s((E-z(1)*Math.max(1,M-1.6))/.7),J=(.05+.4*(1-V/b))*(z(6)*2-1);y.scale.setScalar(Pe*(1.5+z(5))),y.position.set(J+ue*1.3*(1-Pe),r-V-.06,i+.06+.08*z(7)),y.updateMatrix(),L.setMatrixAt(B,y.matrix);continue}y.scale.setScalar((.6+.6*z(5))*sn(G*Dt)*(D===0?1-C*.85:1)),y.position.set(ue*(1.2*(1-G)**2+q*z(6)),r-V-.1+.06*sn(E*3+B),i+.05+.1*z(7)),y.updateMatrix(),L.setMatrixAt(B,y.matrix)}L.instanceMatrix.needsUpdate=!0}),!(T!=="entra"&&(A.visible=T==="sale"&&w>0,!A.visible))){e.position.x=w>0&&w<.5?.05*sn(w*80)*(1-w*2):0;for(let L=0;L<46;L++){let D=z=>{let G=sn(L*12.98+z*78.2)*43758.5;return G-Math.floor(G)},B=w-D(1)*.12;y.scale.setScalar(B<0||B>1.1?0:1.2-B),y.position.set((D(2)-.5)*3.4*B,r+(1.5+D(3)*2.6)*B-4.6*B*B,i+D(4)*.9*B),y.updateMatrix(),A.setMatrixAt(L,y.matrix)}A.instanceMatrix.needsUpdate=!0}},T==="entra"&&e.marcas.push({foco:.3,de:E=>d(E)+.1,dura:.7,en:()=>new O(0,x.position.y,i+.1)})}let f=l.length;return l.forEach((p,x)=>{let g=f-1-x;e.marcas.push({texto:p.etiqueta??Go[p.capa][4],de:m=>(u?d(m)+.25:.35)+g*Math.min(.45,m*.55/f),en:()=>new O((g%2?-1:1)*t*.33,(p.a+p.b)/2,i)})}),e.alto=r+(u?.75:.1),e.ancho=t,e}function Qd(n){let e=new $,t=N(n.color??"#e6a883",{r:.7}),i=[[.001,.3],[.2,.3],[.185,.5],[.2,.8],[.29,1.2],[.3,1.45],[.25,1.75],[.24,1.95],[.3,2.15],[.34,2.5],[.36,2.9]].map(p=>new se(...p)),s=N("#6d7a4a",{r:.95}),r=N("#2f3440",{r:.6}),o=n.fase??"dentro";e.add(Z(new Gt(new Si(i).getPoints(60),48),t),Xt(.47,.43,1.1,s,2.85,40),Xt(.225,.215,.34,N("#f2f0ea",{r:.95}),.46));let a=W(.5,.3,.95,r,.13);a.position.set(0,.2,.2);let l=W(.54,.1,1,N("#f2f0ea"),.04);if(l.position.set(0,.05,.2),e.add(a,l),e.alto=2.9,e.ancho=2.6,e.marcas=[],o==="cura"){for(let p=0;p<5;p++){let x=Z(new it(.262+.012*p,.05,10,48),N(p%2?"#f7f3ea":"#e9e2d3",{r:1}),0,1.12+p*.085,0);x.rotation.set(Dt/2+.08*(p%2?1:-1),0,0),e.add(x)}return e.anima=()=>{},e}let c=(ac[n.entra]??ac.flecha)(),u=new $;c.scale.setScalar(.62),u.add(c),u.rotation.z=-Dt/2+.12,e.add(u);let h=Z(new _e(.09,20,14),N("#8f1424",{r:.4}),.27,1.3,.06),d=new Dn(new _e(.035,12,10),N("#c81e2d",{r:.25}),16),f=new Jt;return h.scale.set(.4,1,1),d.frustumCulled=!1,e.add(h,d),e.anima=(p,x)=>{let g=o==="entra"?.45:-1,m=p-g;u.position.set(m<0?-.14+9*-m:-.14,1.3-.1*Math.max(0,-m),.04),u.rotation.y=m>0?.1*sn(m*40)*Math.exp(-m*2.2)+.012*sn(p*5):0,h.visible=m>0,e.rotation.y=.06*sn(p*.9);for(let _=0;_<16;_++){let A=sn(_*12.98)*43758.5,y=A-Math.floor(A),T=(y+p*.32)%1,b=m>y*1.2;f.scale.set(b?1:0,b?1.5:0,b?1:0),f.position.set(.3-.06*T+.02*y,1.24-.85*T*T,.1*(y-.3)),f.updateMatrix(),d.setMatrixAt(_,f.matrix)}d.instanceMatrix.needsUpdate=!0},e.marcas.push({foco:.34,de:()=>o==="entra"?.47:.25,dura:.7,en:()=>e.localToWorld(new O(.28,1.3,.1))}),e}var tv={carcasa:[.62,n=>{let e=new $,t=N(n??"#f5b81f",{r:.4,dos:!0}),i=Z(new ze(.62,.62,.62,48,1,!0,.5,Dt*2-1.5),t);e.add(i);for(let s of[-.31,.31]){let r=Z(new it(.62,.035,10,60),t,0,s,0);r.rotation.x=Dt/2,e.add(r)}return e}],tapa:[.2,n=>{let e=new $,t=N(n??"#2b2f38",{r:.45});e.add(Xt(.6,.64,.16,t,0,48));for(let i=0;i<6;i++)e.add(Z(new ze(.05,.05,.05,16),We("metal"),vs(i*Dt/3)*.47,.1,sn(i*Dt/3)*.47));return e}],engranaje:[.24,n=>{let e=new $,t=We("metal",n??"#e0803a");e.add(Xt(.44,.44,.2,t,0,48),Xt(.16,.16,.26,We("metal","#dfe5ec"),0));for(let i=0;i<16;i++){let s=new $,r=W(.15,.2,.1,t,.015);r.position.x=.49,s.add(r),s.rotation.y=i*Dt/8,e.add(s)}return e.gira=1.6,e}],muelle:[.62,n=>{let e=[];for(let t=0;t<=160;t++)e.push(new O(vs(t/160*Dt*11)*.34,(t/160-.5)*.58,sn(t/160*Dt*11)*.34));return Z(new dn(new xn(e),320,.045,10),We("metal",n??"#cfd8e2"))}],iman:[.36,n=>{let e=new $;for(let t=0;t<4;t++)e.add(Z(new ze(.44,.44,.34,16,1,!1,t*Dt/2+.04,Dt/2-.08),N(t%2?"#2f6fe0":n??"#e0322b",{r:.35})));return e.gira=3.4,e}],bobina:[.5,n=>{let e=new $,t=We("metal",n??"#d9803a");e.add(Xt(.2,.2,.5,N("#4a505b",{m:.5,r:.5})));for(let i=0;i<9;i++){let s=Z(new it(.36,.036,10,48),t,0,-.2+i*.05,0);s.rotation.x=Dt/2,e.add(s)}return e}],eje:[.7,n=>Xt(.09,.09,.7,We("metal",n??"#dfe5ec"))],aro:[.14,n=>{let e=Z(new it(.46,.07,14,56),We("metal",n??"#b9c4d0")),t=new $;return e.rotation.x=Dt/2,t.add(e),t}],rodamiento:[.2,n=>{let e=new $,t=We("metal",n??"#cfd8e2");for(let i of[.5,.26]){let s=Z(new it(i,.05,12,56),t);s.rotation.x=Dt/2,e.add(s)}for(let i=0;i<9;i++)e.add(Z(new _e(.085,20,14),We("metal","#ffffff"),vs(i*Dt/4.5)*.38,0,sn(i*Dt/4.5)*.38));return e.gira=2.2,e}],cilindro:[.5,n=>Xt(.42,.42,.5,We("plastico",n??"#4f8bff"))],piston:[.6,n=>{let e=new $,t=We("metal",n??"#cfd8e2");e.add(Xt(.4,.4,.3,t,.14,40),Xt(.09,.09,.4,t,-.14));for(let i of[.08,.2]){let s=Z(new it(.4,.02,8,48),N("#2b2f38"),0,i,0);s.rotation.x=Dt/2,e.add(s)}return e.bombea=.1,e}],ventilador:[.18,n=>{let e=new $,t=N(n??"#39c0d8",{r:.4,dos:!0});e.add(Xt(.13,.13,.16,N("#2b2f38")));for(let i=0;i<7;i++){let s=new $,r=W(.42,.02,.2,t,.005);r.position.x=.32,r.rotation.x=.5,s.add(r),s.rotation.y=i*Dt/3.5,e.add(s)}return e.gira=8,e}],pila:[.6,n=>{let e=new $;return e.add(Xt(.3,.3,.5,N(n??"#2fae5a",{r:.35})),Xt(.305,.305,.14,We("oro"),.16),Xt(.1,.1,.08,We("metal"),.29)),e}],chip:[.12,n=>{let e=new $;e.add(W(1,.06,1,N(n??"#1d6b46",{r:.5}),.02));let t=W(.42,.08,.42,N("#1c1f27",{r:.3}),.01);t.position.y=.06,e.add(t);for(let i=0;i<24;i++){let s=i>>2>>1,r=W(.03,.02,.12,We("oro"),.002),o=i%4*Dt/2;r.position.set(vs(o)*.28+sn(o)*(s-1)*.13,.05,sn(o)*.28-vs(o)*(s-1)*.13),r.rotation.y=Dt/2-o,e.add(r)}return e}],lente:[.16,n=>{let e=Z(new _e(.48,48,24),new vn({color:n??"#a8dcff",roughness:.03,transparent:!0,opacity:.55,clearcoat:1,envMapIntensity:2}));e.scale.y=.17;let t=new $,i=Z(new it(.48,.04,12,56),N("#23262e",{r:.4}));return i.rotation.x=Dt/2,t.add(e,i),t}],pantalla:[.08,n=>{let e=new $;e.add(W(.72,.05,1.2,N("#15171d",{r:.15}),.02));let t=W(.64,.01,1.1,N(n??"#2f7bff",{e:n??"#2f7bff",ei:.7}),.003);return t.position.y=.03,e.add(t),e}],punta:[.6,n=>{let e=new $;return e.add(Z(new gt(.3,.5,40),We("metal",n??"#e6ebf1"),0,.05,0),Xt(.3,.3,.1,We("metal","#aab4c0"),-.25)),e}],bola:[.6,n=>Z(new _e(.3,40,28),We("plastico",n??"#ff5a4f"))],caja:[.5,n=>W(.95,.5,.95,We("plastico",n??"#8a93a3"),.06)],tornillo:[.5,n=>{let e=new $,t=We("metal",n??"#c4ccd6");e.add(Xt(.09,.09,.42,t,-.04),Z(new ze(.2,.2,.1,6),t,0,.2,0));for(let i=0;i<6;i++){let s=Z(new it(.095,.016,6,24),t,0,-.22+i*.06,0);s.rotation.x=Dt/2,e.add(s)}return e}]};function ep(n){let e=new $,t=n.piezas.map(d=>{let[f,p]=tv[d.pieza],x=new $,g=p(d.color);return x.add(g),e.add(x),{...d,h:f,q:x,x:g}}),i=t.reduce((d,f)=>d+f.h*.8,0),s=Math.min(1.35,2.1/i),r=Math.min(.34,1.7/t.length),o=t.length,a=(d,f)=>$s((d-Math.min(.7,f*.14))/.7)*(1-$s((d-f+.75)/.55));e.marcas=[];let l=(d,f)=>{let p=a(d,f),x=0;e.alto=i*s+p*r*(o-1)+.25,[...t].reverse().forEach((g,m)=>{let _=g.h*.8*s;g.q.position.y=x+_/2+.06,x+=_+p*r,g.q.scale.setScalar(s),g.x.gira&&(g.x.rotation.y=d*g.x.gira),g.x.bombea&&(g.x.position.y=g.x.bombea*sn(d*9)*p)}),t.forEach((g,m)=>{let _=h(m,d,f);g.q.position.z=_*.5,g.q.scale.setScalar(s*(1+_*.16))}),e.rotation.y=.5+d*.35,e.rotation.z=.07},c=d=>Math.max(.3,(d-2.1)/o),u=(d,f)=>Math.min(.7,f*.14)+.55+d*c(f),h=(d,f,p)=>$s((f-u(d,p))/.2)*(1-$s((f-u(d,p)-c(p))/.2))*a(f,p);return t.forEach((d,f)=>{let p=()=>d.q.getWorldPosition(new O);d.etiqueta&&e.marcas.push({texto:d.etiqueta,lado:f%2?-1:1,aparte:.62*s,de:x=>u(f,x),hasta:x=>x-.75,en:p}),e.marcas.push({foco:Math.max(.42,d.h*.7)*s,de:x=>u(f,x),dura:.55,en:p})}),e.anima=l,e.alto=i*s,e.ancho=1.9,l(0,4),e}var tp=n=>{let e=new $,t=.25+1.75*oc(n.alto??1),i=We(n.material??"plastico",n.color??"#ffb02e"),s=W(.62,t,.62,i,.07);return s.position.y=t/2,e.add(s),e};var ht=Math.PI,tt=(...n)=>{let e=new $;return e.add(...n.filter(Boolean)),e},dt=(n,e,t,i,s=0,r=0,o=0,a=28)=>Z(new ze(n,e,t,a),i,s,r,o),ts=(n,e,t=0,i=0,s=0)=>Z(new _e(n,32,24),e,t,i,s),Ne=(n,e,t,i)=>(n.position.set(e,t,i),n),fi=n=>(n.castShadow=!1,n),Js=(n,e,t,i=.03)=>{let s=new Gn(n,{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:3,curveSegments:24});return s.center(),Z(s,t)},np={0:[[[0,1],[-.5,.8],[-.52,.25],[0,0],[.52,.25],[.5,.8],[0,1]]],1:[[[-.35,.74],[-.15,.88],[.05,1]],[[.05,1],[.05,.5],[.05,0]]],2:[[[-.45,.78],[-.1,1],[.4,.86],[.36,.55],[-.45,0]],[[-.45,0],[0,0],[.5,0]]],3:[[[-.42,.88],[0,1],[.42,.8],[.3,.58],[-.05,.52]],[[-.05,.52],[.38,.45],[.46,.2],[.05,0],[-.45,.12]]],4:[[[.2,0],[.2,.5],[.2,1]],[[.2,1],[-.2,.62],[-.52,.32]],[[-.52,.32],[0,.32],[.52,.32]]],5:[[[.42,1],[0,1],[-.38,1]],[[-.38,1],[-.42,.8],[-.42,.58]],[[-.42,.58],[.1,.66],[.48,.38],[.2,.03],[-.45,.08]]],6:[[[.34,.97],[-.15,.85],[-.48,.4],[-.2,.02],[.3,.06],[.46,.32],[.1,.54],[-.38,.38]]],7:[[[-.45,1],[0,1],[.46,1]],[[.46,1],[.12,.5],[-.12,0]]],8:[[[0,.53],[-.38,.74],[0,1],[.38,.74],[0,.53],[-.46,.26],[0,0],[.46,.26],[0,.53]]],9:[[[-.34,.03],[.15,.15],[.48,.6],[.2,.98],[-.3,.94],[-.46,.68],[-.1,.46],[.38,.62]]],"%":[[[.4,1],[0,.5],[-.4,0]],[[-.38,.88],[-.36,.87]],[[.38,.12],[.36,.13]]],"+":[[[0,.8],[0,.2]],[[-.42,.5],[.42,.5]]],"-":[[[-.38,.5],[.38,.5]]],x:[[[-.38,.75],[.38,.15]],[[.38,.75],[-.38,.15]]],".":[[[-.01,.01],[.01,0]]],",":[[[.02,.06],[-.06,-.12]]]},nv={cubos:"cubo",barrio:"hojas",papel:"disco",riso:"disco",vidriera:"disco",sombras:"disco",linea:"disco",pizarra:"disco",plastilina:"bola",inflado:"bola",goma:"bola",dibujos:"bola",maqueta:"bola",ladrillos:"cubo",pixel:"cubo",ukiyo:"capas",poligonos:"cono",retro:"cono"},ei,sp=n=>{ei=nv[n]};function ko(n,e){if(ei==="hojas")return Vu(n);if(ei){let r=new $,o=1+n()*.8,a=N(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:ei==="cono"}),l=N("#6f4a2c",{r:1}),c=(u,h,d,f,p)=>{let x=Z(u,a,h,d,f);p&&x.scale.set(...p),r.add(x)};if(r.add(ei==="cubo"?W(.26,o,.26,l,.01).translateY(o/2):dt(.07,ei==="bola"?.2:.11,o,l,0,o/2,0,ei==="cono"?5:14)),ei==="disco")c(new _e(.78,32,22),0,o+.55,0,[1,1.12,1]);else if(ei==="bola")for(let[u,h,d,f]of[[0,.35,0,.66],[-.42,.15,.12,.44],[.44,.2,.05,.47],[.05,.85,0,.46]])c(new _e(f,26,18),u,o+h,d);else if(ei==="cubo")for(let[u,h,d,f]of[[0,.4,0,1.25],[.12,1.15,0,.8],[-.62,.3,.15,.5]]){let p=W(f,f*.8,f,a,.01);p.position.set(u,o+h,d),r.add(p)}else if(ei==="capas")for(let u=0;u<4;u++)c(new _e(1,24,14),(u%2?-.35:.3)*(1-u*.15),o*.75+u*.36,0,[.9-u*.15,.17,.62-u*.1]);else for(let u=0;u<2;u++)c(new gt(.82-u*.22,1.25,6),0,o+.4+u*.62,0);return r}let t=new $,i=1+n()*.8,s=N(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:!0});t.add(dt(.09,.15,i,N("#6f4a2c",{r:1}),0,i/2,0,8));for(let r=0;r<6;r++){let o=Z(new en(.45+n()*.3,1),s,(n()-.5)*.9,i+.25+n()*.7,(n()-.5)*.9);o.rotation.set(n()*3,n()*3,0),t.add(o)}return t}function th(n){let e=new $,t=N(["#2f6b41","#27593a","#397a48"][n()*3|0],{r:1,plano:!0}),i=.5;e.add(dt(.09,.13,i,N("#5a3c25"),0,i/2,0,8));for(let s=0;s<4;s++)e.add(dt(.02,.85-s*.17,.85,t,0,i+.3+s*.5,0,9));return e}function nh(n,e){let t=new $,i=2.4+n()*.8,s=2.4+(n()*2|0)*1.3,r=2.6,o=N(e??["#f3ead8","#ead9bd","#f6f1e6","#d9c7e6","#e9cfae"][n()*5|0],{r:.95}),a=N("#5b3b22",{r:.9}),l=N(["#c0432f","#a8392c","#8f4a2a","#b65a34"][n()*4|0],{mapa:It("teja"),rep:[3,2],r:.9,relieve:2});t.add(Ne(W(i,s,r,o,0),0,s/2,0));let c=new Ht([[-i/2-.25,0],[i/2+.25,0],[0,1.5]].map(p=>new se(...p))),u=new Gn(c,{depth:r+.3,bevelEnabled:!1}),h=Z(u,o,0,s,-r/2-.15);h.scale.set(.96,.96,.98),t.add(h);let d=Math.hypot(i/2+.3,1.5);for(let p of[-1,1]){let x=W(d+.15,.14,r+.55,l,.02);x.position.set(p*(i/4+.07),s+.78,0),x.rotation.z=-p*Math.atan2(1.5,i/2+.25),t.add(x)}let f=(p,x,g)=>{if(t.add(Ne(W(.62,.8,.06,a,.01),p,x,r/2+.02),Ne(W(.5,.68,.07,N(g?"#ffd27a":"#86a5bf",g?{e:"#ffb84a",ei:1.1}:{r:.2,m:.3}),.01),p,x,r/2+.035),Ne(W(.04,.68,.08,a,0),p,x,r/2+.045)),n()<.6){t.add(Ne(W(.66,.14,.2,a,.02),p,x-.48,r/2+.12));for(let m=0;m<5;m++)t.add(ts(.07,N(["#ff5d8f","#ffd23f","#ff7a45"][m%3]),p-.24+m*.12,x-.36,r/2+.15))}};t.add(Ne(W(.7,1.35,.08,N("#6d4526",{mapa:It("madera")}),.02),-i*.22,.68,r/2+.03)),f(i*.24,1.15,n()<.7);for(let p=2.35;p<s;p+=1.3)f(-i*.22,p+.05,n()<.5),f(i*.24,p+.05,n()<.7);for(let p=1.85;p<s;p+=1.3)t.add(Ne(W(i+.04,.11,r+.04,a,.01),0,p,0));for(let p of[-i/2,i/2])t.add(Ne(W(.13,s,.13,a,.01),p,s/2,r/2));return t}function Vo(n,e=8+n()*14,t){let i=2.6+n()*1.8,s=new bn({color:["#dfe3ea","#c8cfda","#b7a998","#9fb0c4","#d8c6b0"][n()*5|0],roughness:.55,metalness:.15}),r=Math.round(i),o=Math.max(1,Math.round(e/4));s.map=It("ventanas").clone(),s.emissiveMap=It("ventanas-luz").clone();for(let l of[s.map,s.emissiveMap])l.wrapS=l.wrapT=Ln,l.repeat.set(r/3,o/2),l.offset.set((n()*8|0)/8,(n()*8|0)/8),l.needsUpdate=!0;s.emissive.set("#ffffff"),s.emissiveIntensity=t?1.25:.05;let a=tt(Ne(W(i,e,i,s,0),0,e/2,0),Ne(W(i+.12,.24,i+.12,N("#8b93a0"),0),0,e,0));return n()<.5&&a.add(dt(.03,.03,1.6,N("#555c66"),0,e+.9,0,8)),a.add(Ne(W(.8,.5,.8,N("#7c8590"),.02),i*.2,e+.3,-i*.1)),a}function Ho(n){let e=N("#23272e",{m:.5,r:.5});return tt(dt(.05,.08,3,e,0,1.5,0,10),Ne(W(.34,.06,.34,e,.01),0,3.35,0),fi(Ne(W(.24,.36,.24,N("#ffe2a0",{e:"#ffb347",ei:n?3.2:.3}),.02),0,3.14,0)),dt(.14,.16,.1,e,0,.05,0,12))}function rp(n,e,t){let i=new $,s=14,r=["#e23c3c","#ffd23f","#3fae5a","#3f7fe0","#ffffff","#b23f8f"],o=new Ht([[-.17,0],[.17,0],[0,-.42]].map(l=>new se(...l))),a=new li(o);for(let l=0;l<s;l++){let c=(l+.5)/s,u=Z(a,N(r[l%6],{dos:!0}));u.position.set(n[0]+(e[0]-n[0])*c,n[1]+(e[1]-n[1])*c-Math.sin(c*ht)*.8,n[2]+(e[2]-n[2])*c),u.userData.ond=l*.7,i.add(u)}return i}function js(n,e=9,t="#ffffff"){let i=[];for(let r=0;r<e;r++){let o=(n()-.5)*90,a=15+n()*12,l=-22-n()*45,c=1.6+n()*2.2;for(let u=0;u<11;u++)i.push({p:[o+(n()-.5)*8*c*.6,a+n()*1.3*c*.5,l+(n()-.5)*3],s:[c*(.7+n()*.7),c*(.55+n()*.4),c*.8]})}let s=nn(ei==="cubo"?new Lt(1.7,1.3,1.7):ei==="cono"?new en(1,0):new en(1,2),N(t,{r:1,e:t,ei:.22}),i,!1);return s.receiveShadow=!1,s}var ip=(n=10,e=.7,t=.2)=>{let i=new Ht;for(let r=0;r<=n*4;r++){let o=r/(n*4)*2*ht,a=r%4<2?e+t:e;i[r?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let s=new Ds;return s.absarc(0,0,e*.32,0,2*ht,!0),i.holes.push(s),i},iv=n=>{let e=new $,t=dt(.5,.5,.1,n,0,0,0,48),i=Z(new it(.46,.045,12,48),n);i.rotation.x=ht/2,t.castShadow=!0;let s=W(.12,.14,.44,n,.03);return e.add(t,i,s),e.rotation.x=ht/2,tt(Ne(e,0,.55,0))};function sv(n,e){let t=new $,i=[[0,0],[.62,0],[.66,.05],[.56,.1],[.42,1.12],[.34,1.24],[0,1.26]].map(u=>new se(Math.max(u[0],.001),u[1])),s=n.color??"#6a22b8",r=ht*.62,o=N(s,{m:.85,r:.22,dos:!0}),a=N("#d8dbe2",{m:.9,r:.25}),l=["#5a2f17","#7a4523","#3d1f10"].map(u=>N(u,{r:.9}));t.add(Z(new Gt(i,56,r/2,ht*2-r),o),Z(new it(.65,.025,10,56),a,0,.02,0)),t.children[1].rotation.x=ht/2;let c=[[],[],[]];for(let u=0;u<900;u++){let h=.1+e()*.72,d=(.55-(h-.1)*.135)*Math.sqrt(e())*.98,f=e()*ht*2,p=.018+e()*.03;c[e()*3|0].push({p:[Math.cos(f)*d,h,Math.sin(f)*d],r:[e()*6,e()*6,e()*6],s:[p,p,p]})}c.forEach((u,h)=>t.add(nn(new en(1,0),l[h],u,!1)));for(let u=-3;u<=3;u++)for(let h=-3;h<=3;h++)u*u+h*h<=10&&t.add(Z(new Lt(.09,.06,.09),a,u*.15,-.05,h*.15));for(let u of[-.15,.15]){let h=Z(new gt(.045,.34,4),a,u,1.34,.05);h.rotation.x=ht,t.add(h)}return t.add(Z(new ze(.34,.34,.16,48),N("#17181b",{r:.4,m:.5}),0,1.56,0)),t.position.y=.08,tt(t)}var Tt={capsula:sv,arbol:(n,e)=>ko(e,n.color),casa:(n,e)=>nh(e,n.color),edificio:(n,e,t)=>Vo(e,9,t.noche),farola:(n,e,t)=>Ho(t.noche),coche:(n,e)=>{let t=We("plastico",n.color??"#e0452f"),i=N("#1d2733",{r:.1,m:.4}),s=N("#17181b",{r:.9}),r=tt(Ne(W(1.5,.5,3.4,t,.14),0,.62,0),Ne(W(1.3,.52,1.8,t,.16),0,1.06,-.15),Ne(W(1.32,.36,1.5,i,.08),0,1.08,-.15),Ne(W(1.16,.36,1.84,i,.08),0,1.08,-.15));r.ruedas=[];for(let o of[-.72,.72])for(let a of[-1.05,1.05]){let l=new $,c=dt(.34,.34,.24,s),u=dt(.18,.18,.26,N("#c9ced6",{m:.8,r:.3}),0,0,0,6);c.rotation.z=u.rotation.z=ht/2,l.add(c,u),l.position.set(o,.34,a),r.add(l),r.ruedas.push(l)}for(let o of[-.5,.5])r.add(Ne(W(.3,.14,.06,N("#fff6d8",{e:"#ffe9ad",ei:1.5}),.02),o,.68,1.7),Ne(W(.3,.12,.06,N("#ff3b30",{e:"#ff2a1f",ei:1}),.02),o,.7,-1.7));return r},barco:n=>{let e=new Ht;e.moveTo(-.8,-1.8),e.lineTo(.8,-1.8),e.quadraticCurveTo(1,1,0,2.2),e.quadraticCurveTo(-1,1,-.8,-1.8);let t=Js(e,.7,We("plastico",n.color??"#d9512c"),.06);t.rotation.x=-ht/2,t.rotation.z=ht,t.position.set(0,.3,0);let i=new Ht([[0,0],[1.5,0],[0,3]].map(r=>new se(...r))),s=Z(new li(i),N("#fbf7ec",{dos:!0}),0,1,-.2);return s.rotation.y=ht/2,tt(t,Ne(W(.9,.1,2.6,N("#b98a56"),.02),0,.68,0),dt(.05,.06,3.6,N("#6b4a2d"),0,2.3,.1,8),s)},avion:n=>{let e=We("plastico","#f4f6fa"),t=We("plastico",n.color??"#e0452f"),i=Z(new Qt(.36,2.6,8,24),e,0,1,0);i.rotation.x=ht/2;let s=tt(i,Ne(W(4.2,.07,.8,e,.03),0,.95,.1),Ne(W(1.5,.06,.42,e,.03),0,1.15,-1.45),Ne(W(.07,.8,.5,t,.03),0,1.6,-1.5),Ne(W(.5,.16,.4,N("#17202b",{r:.1}),.06),0,1.22,1.35));for(let r of[-1.1,1.1]){let o=dt(.17,.14,.6,t,r,.76,.3);o.rotation.x=ht/2,s.add(o)}return s},cohete:n=>{let e=We("plastico","#f2f4f8"),t=We("plastico",n.color??"#e0452f"),i=[[0,3.6],[.16,3.3],[.36,2.8],[.5,2.1],[.52,1.2],[.42,.5],[0,.5]].map(o=>new se(...o)),s=tt(Z(new Gt(i.reverse(),36),e),Z(new _e(.24,24,18),N("#5fc3ff",{r:.1,m:.3,e:"#1d6fa8",ei:.5}),0,2.1,.36),dt(.3,.4,.22,N("#545c68",{m:.8,r:.35}),0,.42,0));s.add(Z(new Gt([[0,3.62],[.17,3.31],[.38,2.78]].map(o=>new se(...o)).reverse(),36),t));for(let o=0;o<3;o++){let a=new Ht;a.moveTo(0,1.3),a.quadraticCurveTo(.7,.9,.72,0),a.lineTo(0,.45);let l=Js(a,.06,t,.02),c=new $;l.position.set(.72,.72,0),c.rotation.y=o*2*ht/3+ht/2,c.add(l),s.add(c)}let r=fi(Z(new gt(.3,1.5,24),N("#ffb02e",{e:"#ff8a1f",ei:3}),0,-.35,0));return r.rotation.x=ht,s.llama=r,s.add(r),s},satelite:()=>{let n=N("#2b4fa8",{m:.5,r:.3,e:"#16337d",ei:.3}),e=tt(Ne(W(.8,.9,.8,We("oro"),.05),0,1,0));for(let i of[-1,1]){e.add(Ne(W(.4,.06,.06,N("#ccd2da"),0),i*.6,1,0));for(let s=0;s<3;s++)e.add(Ne(W(.58,.8,.04,n,.01),i*(1.1+s*.62),1,0))}let t=Z(new _e(.42,24,12,0,2*ht,0,1),N("#f1f3f6",{dos:!0,r:.4}),0,1.35,.4);return t.rotation.x=-2,e.add(t),e},planeta:n=>{let e=n.color?N(n.color,{r:.85,mapa:It("roca")}):N("#ffffff",{mapa:It("planeta"),r:.7}),t=fi(Z(new _e(1.06,48,32),new tn({color:n.color??"#7ec8ff",transparent:!0,opacity:.16,side:pn})));return tt(Ne(tt(ts(1,e),t),0,1,0))},sol:()=>tt(fi(ts(1,N("#ffd23f",{e:"#ffae1a",ei:2.4}),0,1,0))),luna:()=>tt(ts(1,N("#ffffff",{mapa:It("crateres"),r:1,relieve:2}),0,1,0)),moneda:()=>iv(We("oro")),monedas:(n,e)=>{let t=We("oro"),i=new $;for(let[s,r,o]of[[0,0,12],[-.62,.2,7],[.6,.1,9],[.1,.66,4],[-.3,-.6,14],[.5,-.55,6]])for(let a=0;a<o;a++){let l=dt(.29,.29,.07,t,s+(e()-.5)*.05,.036+a*.074,r+(e()-.5)*.05,32);i.add(l)}return i},billetes:(n,e)=>{let t=new $,i=N("#6fae6a",{r:.9}),s=N("#f0ead2");for(let r=0;r<5;r++){let o=tt(Ne(W(1.1,.15,.52,i,.02),0,0,0),Ne(W(.16,.16,.53,s,.01),0,0,0));o.position.set((e()-.5)*.12,.08+r*.155,0),o.rotation.y=(e()-.5)*.3,t.add(o)}return t},caja:n=>tt(Ne(W(1,1,1,n.color?We(n.material??"plastico",n.color):N("#ffffff",{mapa:It("madera"),relieve:1}),.03),0,.5,0)),cofre:()=>{let n=N("#a8713f",{mapa:It("madera")}),e=We("oro"),t=new $,i=dt(.5,.5,1.4,n);i.rotation.z=ht/2,i.scale.set(1,1,1);let s=Z(new ze(.5,.5,1.4,24,1,!1,0,ht),n);s.rotation.z=ht/2,t.add(s,Ne(W(.2,.24,.1,e,.02),0,0,.5)),t.children[1].position.z=1,s.position.z=.5,t.position.set(0,.7,-.5);let r=tt(Ne(W(1.4,.7,1,n,.02),0,.35,0),t,fi(Ne(W(1.2,.1,.8,N("#ffd76a",{e:"#ffbf2e",ei:1.6}),.02),0,.68,0)));for(let o of[-.55,.55])r.add(Ne(W(.12,.72,1.03,e,.02),o,.36,0));return r.abre=t,r},movil:n=>eh(tt(Ne(W(.92,1.9,.1,N("#15171b",{r:.25,m:.6}),.05),0,1,0)),Ki(n.texto??"\u2665",{fondo:n.color??"#7a3ff0",letra:"#ffffff",w:300,h:640}),.82,1.76,1,.056),pantalla:n=>eh(tt(Ne(W(2.9,1.75,.1,N("#1a1d23",{r:.4}),.04),0,1.9,0),Ne(W(.1,1.1,.1,N("#30353d"),0),0,.5,-.06),Ne(W(1.1,.06,.5,N("#30353d"),.02),0,.03,0)),Ki(n.texto??"\u2582\u2584\u2586\u2588",{fondo:n.color??"#12305c",letra:"#ffffff"}),2.74,1.6,1.9,.06),trono:n=>{let e=N(n.color??"#565d5a",{r:.7}),t=N("#2e6b45",{r:.9}),i=tt(Ne(W(1.3,.55,1.1,e,.04),0,.28,0),Ne(W(1.05,.1,.9,t,.04),0,.58,.04),Ne(W(1.3,2.3,.22,e,.04),0,1.4,-.5),Ne(W(.9,1.5,.06,t,.03),0,1.4,-.37));for(let s of[-1,1])i.add(Ne(W(.2,.5,1.1,e,.04),s*.62,.78,0),Ne(Z(new gt(.16,.7,4),e),s*.55,2.85,-.5));return i.add(Ne(Z(new gt(.2,.95,4),e),0,3,-.5)),i},pizarra:n=>{let e=N("#ffffff",{mapa:It("madera")}),t=tt(Ne(W(2.5,1.55,.07,e,.02),0,1.75,0),Ne(Z(new Pt(2.34,1.4),N("#ffffff",{r:1,mapa:Ki(n.texto??"E = mc\xB2",{fondo:"#1f4a39",letra:"#f2f5ee",w:430,h:257,fuente:"Caveat"})})),0,1.75,.045));for(let i of[-1,1])t.add(Ne(W(.08,2.2,.08,e,0),i*1.05,1.1,-.06));return t},maquina:n=>{let e=We("metal","#6b7480"),t=N(n.color??"#5fe3ff",{e:n.color??"#5fe3ff",ei:2.2}),i=tt(Ne(Z(new ze(1.15,1.3,.3,36),e),0,.15,0),Ne(Z(new it(1.05,.13,16,60),e),0,1.55,0),Ne(Z(new it(.9,.035,10,60),t),0,1.55,.06),Ne(Z(new _e(.34,32,20),t),0,1.55,0));for(let s=0;s<8;s++){let r=s/8*2*Math.PI,o=W(.26,.3,.34,N("#3b424c",{m:.5,r:.5}),.03);o.position.set(Math.cos(r)*1.05,1.55+Math.sin(r)*1.05,0),o.rotation.z=r,i.add(o)}for(let s of[-1,1])i.add(Ne(W(.2,1.2,.3,e,.03),s*1.02,.75,0));return i},cartel:n=>{let e=Ne(W(1.7,1.05,.08,N("#e8dcc0"),.02),0,1.75,0),t=Z(new Pt(1.6,.95),N("#ffffff",{mapa:Ki(n.texto??"!",{fondo:n.color??"#fff7e2",letra:n.color?"#ffffff":"#7a1f14"})}),0,1.75,.045),i=N("#ffffff",{mapa:It("madera")});return tt(e,t,Ne(W(.12,1.4,.1,i,0),-.5,.6,-.05),Ne(W(.12,1.4,.1,i,0),.5,.6,-.05))},libro:(n,e)=>tt(Ne(W(1,.2,1.3,N(n.color??"#b23a48"),.03),0,.12,0),Ne(W(.95,.15,1.24,N("#f5efdf"),.01),.04,.12,0)),libros:(n,e)=>{let t=new $,i=0;for(let s of["#b23a48","#2f6fb0","#e0a72e","#3a8f5a","#7a4fb0"]){let r=.16+e()*.1,o=Tt.libro({color:s},e);o.scale.set(1,r/.2,1),o.position.set((e()-.5)*.2,i,0),o.rotation.y=(e()-.5)*.5,i+=r*1.15,t.add(o)}return t},bombilla:()=>{let n=[[0,1.9],[.32,1.82],[.52,1.5],[.5,1.2],[.3,.85],[.24,.6],[.24,.5]].map(i=>new se(...i)).reverse(),e=fi(Z(new Gt(new Si(n).getPoints(40),48),new vn({color:"#fff2c4",transparent:!0,opacity:.45,roughness:.05,emissive:"#ffcf5a",emissiveIntensity:.9}))),t=tt(e,fi(Z(new it(.14,.025,8,24),N("#fff0b8",{e:"#ffc23a",ei:6}),0,1.35,0)));for(let i=0;i<4;i++)t.add(dt(.23-i*.015,.23-i*.015,.09,N("#aab1bb",{m:1,r:.3}),0,.46-i*.11,0));return t},reloj:()=>{let n=new $,e=dt(.95,.95,.14,N("#ffffff",{r:.5}),0,0,0,56),t=Z(new it(.95,.09,14,56),N("#2a2f38",{m:.6,r:.3}));e.rotation.x=ht/2,n.add(e,t);for(let r=0;r<12;r++){let o=W(.05,r%3?.1:.2,.03,N("#20242b"),.005),a=r*ht/6;o.position.set(Math.sin(a)*.76,Math.cos(a)*.76,.085),o.rotation.z=-a,n.add(o)}let i=(r,o,a)=>{let l=new $;return l.add(Ne(W(o,r,.03,N(a),.01),0,r/2-.06,.11)),n.add(l),l},s=tt(Ne(n,0,1.05,0));return s.agujas=[i(.72,.06,"#20242b"),i(.48,.09,"#20242b"),i(.8,.025,"#e0322b")],s},taza:n=>{let e=We("plastico",n.color??"#f5f1ea"),t=[[0,0],[.4,0],[.46,.1],[.5,.9],[.46,.9],[.4,.14],[0,.12]].map(s=>new se(...s)),i=Z(new it(.24,.06,12,24,ht),e,.48,.5,0);return i.rotation.z=-ht/2,tt(Z(new Gt(t,40),e),dt(.46,.46,.02,N("#4a2a17",{r:.15}),0,.8,0),i)},maceta:(n,e)=>{let t=tt(dt(.36,.26,.5,N("#c9683d",{r:.9}),0,.25,0),dt(.32,.32,.04,N("#4a3222"),0,.5,0)),i=N(n.color??"#3f9a4a",{r:.7,dos:!0});for(let s=0;s<11;s++){let r=Z(new _e(.5,12,8),i);r.scale.set(.16,.62+e()*.4,.05);let o=new $,a=s/11*2*ht+e();r.position.y=.4,o.add(r),o.position.y=.5,o.rotation.set(Math.cos(a)*(.3+e()*.5),a,Math.sin(a)*(.3+e()*.5)),o.userData.ond=s,t.add(o)}return t},mesa:n=>{let e=N(n.color??"#ffffff",{mapa:It("madera")}),t=tt(Ne(W(2,.1,.95,e,.02),0,.78,0));for(let i of[-.9,.9])for(let s of[-.38,.38])t.add(Ne(W(.1,.75,.1,e,.01),i,.37,s));return t},silla:n=>{let e=N(n.color??"#3d4657"),t=tt(Ne(W(.6,.1,.6,e,.03),0,.48,0),Ne(W(.6,.75,.1,e,.03),0,.95,-.27));for(let i of[-.24,.24])for(let s of[-.24,.24])t.add(Ne(W(.07,.46,.07,e,0),i,.23,s));return t},flecha:n=>{let e=new Ht([[-.22,0],[.22,0],[.22,1],[.55,1],[0,1.75],[-.55,1],[-.22,1]].map(i=>new se(...i))),t=Js(e,.2,We(n.material??"plastico",n.color??"#37c26b"),.05);return t.position.y=.95,tt(t)},engranaje:n=>{let e=Js(ip(),.22,We(n.material??"metal",n.color??"#aeb7c4"),.03),t=Js(ip(8,.45,.16),.2,We("metal","#d99a3d"),.03);e.position.y=1,t.position.set(1.22,1.62,0);let i=tt(e,t);return i.dientes=[e,t],i},nube:n=>{let e=new $,t=N(n.color??"#ffffff",{r:1,e:n.color??"#ffffff",ei:.15});for(let[i,s,r]of[[0,.6,.6],[-.6,.45,.42],[.6,.48,.46],[-.25,.9,.42],[.3,.95,.4]])e.add(ts(r,t,i,s,0));return e},fuego:(n,e)=>{let t=new $;t.fuego=[];for(let i=0;i<16;i++){let s=fi(Z(new gt(.2+e()*.12,.9+e()*.6,7),N(["#ffd23f","#ff8a1f","#ff4a1f"][i%3],{e:["#ffc21f","#ff7a12","#ff3a10"][i%3],ei:1.1}),(e()-.5)*.8,.5,(e()-.5)*.5));t.fuego.push(s),t.add(s)}for(let i of[-.5,.5,1.6]){let s=dt(.09,.09,1.2,N("#4a2f1d"),0,.08,0,8);s.rotation.set(ht/2,i,0),t.add(s)}return t},volcan:(n,e)=>{let t=new ze(.7,3,3.4,40,14,!0),i=t.attributes.position;for(let r=0;r<i.count;r++){let o=Math.atan2(i.getZ(r),i.getX(r)),a=1+.09*Math.sin(o*5+i.getY(r)*1.3)+.06*Math.sin(o*11-i.getY(r)*2.1);i.setX(r,i.getX(r)*a),i.setZ(r,i.getZ(r)*a)}t.computeVertexNormals();let s=tt(Z(t,N("#5c4a44",{plano:!0,dos:!0}),0,1.7,0),fi(dt(.62,.62,.05,N("#ff7a1f",{e:"#ff5a10",ei:3}),0,3.2,0)));for(let r=0;r<4;r++){let o=new $,a=2+e()*1.6,l=fi(W(.3,a,.22,N("#ff7a1f",{e:"#ff4a08",ei:1.8}),.09));l.position.set(.78+a*.28,3.28-a*.41,0),l.rotation.z=.595,o.rotation.y=r*1.7-1,o.add(l),s.add(o)}return s.chispas=3.4,s},servidor:(n,e)=>{let t=tt(Ne(W(1,2.1,.9,N("#20252d",{r:.4,m:.5}),.03),0,1.05,0));t.leds=[];for(let i=0;i<9;i++){t.add(Ne(W(.86,.16,.04,N("#333b47",{m:.6,r:.4}),.01),0,.25+i*.21,.45));for(let s=0;s<4;s++){let r=fi(Ne(W(.05,.05,.03,N("#3dff9a",{e:s%3?"#28e07d":"#3aa0ff",ei:2}),0),-.34+s*.11,.25+i*.21,.475));t.leds.push(r),t.add(r)}}return t},corazon:n=>{let e=new Ht;e.moveTo(0,-.75),e.bezierCurveTo(-1.35,.1,-.75,1.05,0,.42),e.bezierCurveTo(.75,1.05,1.35,.1,0,-.75);let t=Js(e,.3,We(n.material??"plastico",n.color??"#ff3b5c"),.12);return t.position.y=1,tt(t)},estrella:n=>{let e=new Ht;for(let i=0;i<10;i++){let s=ht/2+i*ht/5,r=i%2?.42:.95;e[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}let t=Js(e,.22,We(n.material??"oro",n.color??"#ffd23f"),.06);return t.position.y=1,tt(t)},ola:n=>{let e=new Ht;e.moveTo(-1.7,0),e.bezierCurveTo(-1.1,.5,-.9,1.9,.15,2.1),e.bezierCurveTo(.75,2.2,1.05,1.75,.95,1.35),e.bezierCurveTo(.8,1.7,.4,1.75,.2,1.35),e.bezierCurveTo(-.05,.8,.3,.25,1,0);let t=9,i=new Gn(e,{depth:t,steps:48,bevelEnabled:!1,curveSegments:18}),s=i.attributes.position,r=h=>1+.1*Math.sin(h*1.1)+.06*Math.sin(h*2.7+1);for(let h=0;h<s.count;h++){let d=s.getZ(h);s.setY(h,s.getY(h)*r(d)),s.setX(h,s.getX(h)+.16*Math.sin(d*.9))}i.computeVertexNormals();let o=new $,a=Z(i,new vn({color:n.color??"#1f7fc0",roughness:.18,clearcoat:.7,emissive:"#0b4a7a",emissiveIntensity:.45,side:Ft})),l=[],c=[];for(let h=0;h<900;h++){let d=(h+.5)/900*t,f=h%3,p=.12*Math.sin(h*12.9),x=.12*Math.sin(h*7.7);l.push({p:[t/2-d,[2.1,1.98,1.5][f]*r(d)+p,[.25,.72,.95][f]+x+.16*Math.sin(d*.9)],s:.025+.075*Math.abs(Math.sin(h*7.3))**3}),f&&c.push({p:[t/2-d,.05+.1*Math.abs(p),1.05+.45*Math.sin(h*3.1)],s:.03+.08*Math.abs(Math.sin(h*5.1))**3})}a.rotation.y=-ht/2,a.position.x=t/2;let u=nn(new _e(1,12,9),N("#f4fbff",{r:.9,e:"#9fd4ee",ei:.25}),[...l,...c]);return o.add(a,u),o.anima=h=>{o.rotation.x=.035*Math.sin(h*1.6),u.position.y=.03*Math.sin(h*3.1)},o},charco:n=>{let e=n.material==="cristal",t=1.1,i=(s,r,o,a)=>{let l=Z(new ze(t*s,t*s*1.02,r,40),N(o,a),0,r/2,0);return l.scale.z=.72,l};return tt(i(1.12,.05,"#8a6a42",{r:1}),i(1,.075,n.color??(e?"#d8f3ff":"#3fa9d6"),{r:.06,m:.1,e:e?"#7fcdf0":"#1b6f96",ei:.35}))},agujero:n=>{let e=new $,t=Z(new it(.95,.2,10,40),N(n.color??"#a87a45",{r:1}),0,.06,0),i=Z(new Mi(.9,40),new tn({color:"#0c0705"}),0,.07,0);t.rotation.x=i.rotation.x=-ht/2,t.scale.z=.7,e.add(t,i);for(let s=0;s<16;s++){let r=s*2.4,o=1.05+.25*Math.abs(Math.sin(s*5.3));e.add(Z(new Ls(.07+.07*Math.abs(Math.sin(s*3.7)),0),N(n.color??"#a87a45",{r:1,plano:!0}),Math.cos(r)*o,.08,Math.sin(r)*o))}return e},globo:n=>{let e=Z(new _e(.55,28,22),We("plastico",n.color??"#ff4d5e"),0,1.7,0);return e.scale.y=1.18,tt(e,dt(.008,.008,1.1,N("#dddddd"),0,.5,0,5))},pez:n=>{let e=We("plastico",n.color??"#ff8a2b"),t=Z(new _e(.4,24,18),e,0,1,0);t.scale.set(.5,.8,1.3);let i=Z(new gt(.3,.5,4),e,0,1,-.68);i.rotation.x=ht/2,i.scale.x=.25;let s=tt(t,i);for(let r of[-.17,.17])s.add(ts(.06,N("#ffffff"),r,1.1,.32),ts(.035,N("#111111"),r*1.2,1.1,.36));return s.cola=i,s},roca:(n,e)=>{let t=new en(.8,2),i=t.attributes.position;for(let s=0;s<i.count;s++){let r=new O().fromBufferAttribute(i,s),o=1+.18*Math.sin(r.x*5+1)*Math.sin(r.y*6)+.1*Math.sin(r.z*9);i.setXYZ(s,r.x*o,r.y*o*.75,r.z*o)}return t.computeVertexNormals(),tt(Z(t,N(n.color??"#9a9ca2",{plano:!0,mapa:It("roca")}),0,.5,0))},muro:n=>tt(Ne(W(3.4,2.4,.4,N(n.color??"#ffffff",{mapa:It("ladrillo"),rep:[2,1.4],relieve:2}),.01),0,1.2,0)),numero:n=>{let e=new $,t=new vn({color:n.color??"#2f9bf0",roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3}),i=[...String(n.texto??"1").replace(/[^0-9%+x.,-]/gi,"")].slice(0,7),s=1.02,r=new _e(.2,24,18),o=c=>/[.,]/.test(c)?.46:s,l=-(i.reduce((c,u)=>c+o(u),0)||s)/2;return(i.length?i:["1"]).forEach(c=>{let u=new $;u.position.x=l+o(c)/2,l+=o(c);for(let h of np[c.toLowerCase()]??np[1]){let d=h.map(([p,x])=>new O(p*.62,.2+x*1.35,0)),f=new xn(d,!1,"centripetal");u.add(Z(new dn(f,48,.2,20),t));for(let p of[d[0],d.at(-1)])u.add(Z(r,t,p.x,p.y,0))}e.add(u)}),e},corte:Kd,despiece:ep,columna:tp,pierna:Qd,faro:(n,e,t)=>{let i=new $,s=N("#f4efe6",{r:.6}),r=N(n.color??"#d33a35",{r:.6}),o=N("#2b2f38",{m:.4,r:.5}),a=3.6;i.add(Z(new ze(1.15,1.5,.4,9),N("#6d6a69",{r:1,plano:!0}),0,.2,0));for(let c=0;c<6;c++){let u=c/6,h=d=>.62-.24*d;i.add(dt(h(u+1/6),h(u),a/6,c%2?r:s,0,.4+a*(u+1/12),0))}i.add(dt(.52,.52,.08,o,0,a+.44,0),dt(.25,.25,.5,N("#fff3c4",{e:"#ffd873",ei:t?.noche?4:1}),0,a+.72,0),Z(new gt(.42,.4,28),r,0,a+1.16,0));let l=i.haz=new $;l.position.y=a+.72;for(let c of[-1,1]){let u=new gt(1.5,11,32,12,!0),h=u.attributes.position;u.setAttribute("color",new Qe([...Array(h.count)].flatMap((f,p)=>Array(3).fill(((h.getY(p)+5.5)/11)**1.6)),3));let d=new Je(u,new tn({color:"#ffe9a8",vertexColors:!0,transparent:!0,opacity:t?.noche?.42:.08,blending:Ao,depthWrite:!1,side:Ft,fog:!1}));d.rotation.z=c*ht/2,d.position.x=c*5.5,d.userData.adorno=!0,l.add(d)}return i.add(l),i},torre:n=>{let e=new $,t=N(n.color??"#8a5f3c",{m:.35,r:.6}),i=a=>1.75*Math.pow(1-a/10,2.1)+.1,s=(a,l,c)=>{let u=l.clone().sub(a),h=dt(c,c,u.length(),t,0,0,0,6);h.position.copy(a).addScaledVector(u,.5),h.quaternion.setFromUnitVectors(new O(0,1,0),u.normalize()),e.add(h)},r=[[1,1],[1,-1],[-1,-1],[-1,1]],o=(a,l)=>new O(r[a%4][0]*i(l),l,r[a%4][1]*i(l));for(let a=0;a<4;a++){e.add(Z(new dn(new xn([...Array(12)].map((d,f)=>o(a,f/11*9.4))),40,.1,8),t));let l=[1.9,2.7,3.5,4.4,5.4,6.5,7.7,9];for(let d=0;d<l.length-1;d++)s(o(a,l[d]),o(a+1,l[d+1]),.035),s(o(a+1,l[d]),o(a,l[d+1]),.035);let c=o(a,.25),u=o(a+1,.25),h=c.clone().add(u).multiplyScalar(.5);h.y=3.05,e.add(Z(new dn(new $i(c,h,u),24,.06,6),t)),e.add(Ne(W(.62,.3,.62,N("#cbbfae"),.03),r[a][0]*i(0),.15,r[a][1]*i(0)))}for(let[a,l,c]of[[1.9,.3,.26],[4.4,.2,.2],[9.1,.14,.22]])e.add(Ne(W(i(a)*2+l,c,i(a)*2+l,t,.03),0,a,0));return e.add(dt(.02,.06,1.3,t,0,9.9,0,8)),e},escalera:()=>{let n=N("#d6a45c",{mapa:It("madera")}),e=new $;for(let t of[-.36,.36])e.add(dt(.05,.05,9,n,t,4.5,0,10));for(let t=.35;t<9;t+=.42){let i=dt(.04,.04,.78,n,0,t,0,10);i.rotation.z=ht/2,e.add(i)}return e},gota:n=>{let e=[];for(let t=0;t<=24;t++){let i=t/24;e.push(new se(Math.sin(i*ht)*.55*(1-i*.62)+.001,i*1.7))}return tt(Z(new Gt(e,32),new vn({color:n.color??"#2f9df0",roughness:.05,transparent:!0,opacity:.82,clearcoat:1,envMapIntensity:1.7}),0,.1,0))},atomo:n=>{let e=new $,t=on("at");for(let i=0;i<9;i++)e.add(ts(.17,We("plastico",i%2?"#ff5a4f":"#4f8bff"),(t()-.5)*.34,(t()-.5)*.34,(t()-.5)*.34));e.orb=[];for(let i=0;i<3;i++){let s=new $,r=Z(new it(.95,.014,8,72),N("#9fd0ff",{e:"#6fb4ff",ei:1})),o=fi(ts(.09,N("#ffe14a",{e:"#ffd21f",ei:2}),.95,0,0)),a=new $;a.add(o),s.add(r,a),s.rotation.set(1.1,i*ht/3,i*1.05),e.orb.push(a),e.add(s)}return Object.assign(tt(Ne(e,0,1.05,0)),{orb:e.orb})},iman:()=>{let n=We("plastico","#e0322b"),e=We("metal","#dfe4ea"),t=Z(new it(.55,.2,18,36,ht),n,0,.95,0);return tt(t,dt(.2,.2,.5,n,-.55,.72,0),dt(.2,.2,.5,n,.55,.72,0),dt(.205,.205,.26,e,-.55,.36,0),dt(.205,.205,.26,e,.55,.36,0))},pila:n=>tt(dt(.42,.42,1.5,We("plastico","#22262e"),0,.75,0),dt(.425,.425,.5,We("oro"),0,1.25,0),dt(.15,.15,.14,We("metal"),0,1.57,0)),balon:n=>{let t=We("plastico",n.color??"#f7f8fa"),i=N("#1b1f28",{r:.5}),s=tt(Z(new _e(.42,48,32),t,0,.42,0)),r=(1+Math.sqrt(5))/2;for(let o of[-1,1])for(let a of[-1,1])for(let l of[[0,o,a*r],[o,a*r,0],[a*r,0,o]]){let c=new O(...l).normalize(),u=Z(new ze(.15,.15,.02,5),i);u.position.copy(c).multiplyScalar(.42*.955).add(new O(0,.42,0)),u.quaternion.setFromUnitVectors(new O(0,1,0),c),u.scale.y=2,s.add(u)}return s},"balon-americano":n=>{let e=[];for(let r=0;r<=24;r++){let o=r/24*2-1;e.push(new se(.33*Math.pow(1-o*o,.72)+.001,o*.6))}let t=N(n.color??"#8a4a24",{r:.75}),i=N("#f6f1e6",{r:.8}),s=new $;s.add(Z(new Gt(e,40),t));for(let r of[-.38,.38]){let o=Z(new it(.225,.02,10,40),i,0,r,0);o.rotation.x=ht/2,s.add(o)}s.add(Ne(W(.03,.34,.03,i,.01),0,0,.335));for(let r=0;r<6;r++)s.add(Ne(W(.13,.025,.03,i,.01),0,-.14+r*.056,.335));return s.rotation.z=-ht/2+.35,s.position.y=.45,tt(s)},porteria:n=>{let e=N(n.color??"#ffffff",{r:.4}),t=tt(dt(.06,.06,2.4,e,-2.4,1.2,0,16),dt(.06,.06,2.4,e,2.4,1.2,0,16)),i=dt(.06,.06,4.92,e,0,2.4,0,16);i.rotation.z=ht/2,t.add(i);let s=N("#e9eef5",{r:1}),r=(a,l)=>{let c=l.clone().sub(a),u=Z(new ze(.009,.009,c.length(),4),s);u.position.copy(a).add(l).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new O(0,1,0),c.normalize()),u.castShadow=!1,t.add(u)},o=(a,l,c)=>new O(a,l,c);for(let a=0;a<=16;a++){let l=-2.4+a*.3;r(o(l,2.4,0),o(l,0,-1.3))}for(let a=0;a<=8;a++){let l=a/8;r(o(-2.4,2.4*(1-l),-1.3*l),o(2.4,2.4*(1-l),-1.3*l));for(let c of[-2.4,2.4])r(o(c,2.4*(1-l),0),o(c,2.4*(1-l),-1.3*l))}return t},trofeo:n=>{let e=We("oro",n.color??"#f2b632"),t=[[.001,.62],[.12,.62],[.16,.7],[.34,.92],[.42,1.2],[.44,1.42],[.4,1.42],[.37,1.2],[.29,.96],[.001,.8]].map(s=>new se(...s)),i=tt(Z(new Gt(t,48),e),dt(.07,.1,.34,e,0,.46,0,24),dt(.2,.26,.12,e,0,.27,0,32),Ne(W(.62,.22,.62,N("#2b2e38",{r:.4}),.03),0,.11,0));for(let s of[-1,1]){let r=Z(new it(.2,.032,12,32,ht),e,s*.4,1.17,0);r.rotation.z=-s*ht/2,i.add(r)}return i},cubo:n=>tt(Ne(W(1,1,1,We(n.material??"plastico",n.color??"#4f8bff"),.06),0,.5,0)),esfera:n=>tt(Z(new _e(.6,48,32),We(n.material??"plastico",n.color??"#ff6a4f"),0,.6,0)),cilindro:n=>tt(dt(.5,.5,1.2,We(n.material??"plastico",n.color??"#37c26b"),0,.6,0,48)),cono:n=>tt(Z(new gt(.6,1.3,48),We(n.material??"plastico",n.color??"#ffb02e"),0,.65,0)),aro:n=>tt(Z(new it(.6,.16,20,60),We(n.material??"metal",n.color??"#c9d2dc"),0,.8,0)),torno:n=>tt(Z(new Gt(n.perfil.map(e=>new se(Math.abs(e[0]),e[1])),72),Object.assign(We(n.material??"plastico",n.color??"#7a3ff0"),{side:Ft}))),tubo:n=>tt(Z(new dn(new xn(n.puntos.map(e=>new O(e[0],e[1]??0,e[2]??0))),120,.12,18),We(n.material??"plastico",n.color??"#4f8bff")))};function eh(n,e,t,i,s,r){let o=Z(new Pt(t,i),new tn({map:e,toneMapped:!1}));return o.castShadow=!1,o.position.set(0,s,r),n.add(o),n}Tt.ordenador=n=>{let e=N("#22262d",{r:.4,m:.3});return eh(tt(Ne(W(1.5,.95,.07,e,.03),0,.98,0),Ne(W(.12,.5,.08,e,.02),0,.3,-.05),Ne(W(.6,.05,.36,e,.02),0,.03,0)),Ki(n.texto??"\u2582\u2584\u2586\u2588",{fondo:"#10233f",letra:"#7fe3ff",h:300}),1.4,.84,.98,.042)};function ih(n,e,t){let i=Tt[n.cosa];if(i)return i(n,e,t);let s=Fd(n.cosa),r=new $;for(let o=0;o<5;o++){let a=Z(new Pt(1.5,1.5),new bn({map:s,alphaTest:.4,side:Ft,roughness:.6,color:o===4?"#ffffff":"#9a9aa2"}),0,.8,-.06+o*.02);a.userData.adorno=!0,r.add(a)}return r}function lc(n,e,t=0){n.haz&&(n.haz.rotation.y=e*.9+.5),n.agujas&&(n.agujas[0].rotation.z=-e*1.4,n.agujas[1].rotation.z=-e*.25-1,n.agujas[2].rotation.z=-Math.floor(e*4)*ht/15),n.dientes&&(n.dientes[0].rotation.z=e*.9,n.dientes[1].rotation.z=-e*1.18+.2),n.llama&&n.llama.scale.set(1+.12*Math.sin(e*41),1+.22*Math.sin(e*33),1),n.fuego?.forEach((i,s)=>{i.scale.y=.75+.4*Math.sin(e*9+s*2.1),i.position.y=.48*i.scale.y,i.rotation.z=.16*Math.sin(e*7+s)}),n.leds?.forEach((i,s)=>{i.visible=Math.sin(e*(5+s%7)+s*1.9)>-.3}),n.orb?.forEach((i,s)=>{i.rotation.z=e*(3+s*.6)+s}),n.ruedas?.forEach(i=>{i.rotation.x=t*2.9}),n.cola&&(n.cola.rotation.z=.5*Math.sin(e*9))}var yt=Math.PI,oe=(n,e,t,i,s=0)=>(n.position.set(e,t,i),n.rotation.y=s,n),Ai=(n,e,t="#ffffff",i=160,s={})=>{let r=Z(new Pt(i,i,s.seg??1,s.seg??1),N(t,{mapa:n&&It(n),rep:n&&[e,e],r:s.r??1,relieve:n&&1.5,m:s.m??0}));return r.rotation.x=-yt/2,r.castShadow=!1,r};function op(n,e,t,i=["#6cc23a","#55a831","#86d44a","#4a9630"]){let s=new Vt;s.setAttribute("position",new Qe([-.035,0,0,.035,0,0,-.022,.5,.02,.022,.5,.02,0,1,.09],3)),s.setIndex([0,1,2,1,3,2,2,3,4]),s.setAttribute("normal",new Qe(Array(5).fill([0,1,0]).flat(),3));let r=N("#ffffff",{r:1,dos:!0}),o={value:0};r.onBeforeCompile=c=>{c.uniforms.uT=o,c.vertexShader=`uniform float uT;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float fx=instanceMatrix[3].x,fz=instanceMatrix[3].z;transformed.x+=position.y*position.y*(.22*sin(uT*2.1+fx*.7+fz*.4)+.1*sin(uT*5.+fx*2.));`)};let a=[];for(let c=0;c<e;c++){let u=n()*2*yt,h=Math.sqrt(n())*t,d=Math.cos(u)*h,f=Math.sin(u)*h-2,p=(.16+n()*.26)*(Math.hypot(d,f)<1.6?.5:1);a.push({p:[d,0,f],r:[0,n()*6,0],s:[1,p,1],c:i[n()*i.length|0]})}let l=nn(s,r,a,!1);return l.userData.viento=o,l.userData.hierba=!0,l}function rv(n,e,t){let i=["#ff5d8f","#ffd23f","#ffffff","#b57bff","#ff8a45"],s=[],r=[];for(let a=0;a<e;a++){let l=n()*2*yt,c=1.8+n()*t,u=Math.cos(l)*c,h=Math.sin(l)*c-1;if(h>1&&Math.abs(u)<3.5)continue;let d=.28+n()*.2;s.push({p:[u,d/2,h],s:[1,d,1]}),r.push({p:[u,d,h],s:.07+n()*.04,c:i[n()*5|0]})}let o=new $;return o.add(nn(new ze(.012,.012,1,5),N("#3f8a35"),s,!1),nn(new en(1,1),N("#ffffff",{r:.8}),r)),o}function ap(n,e,t=0){let i=new vn({color:n,roughness:.16,metalness:.05,clearcoat:.6,envMapIntensity:1.2}),s={value:0},r={value:new ve(e)};i.onBeforeCompile=a=>{a.uniforms.uT=s,a.uniforms.uK=r,a.vertexShader=`uniform float uT;varying float vH;float ola(vec2 p){return .16*sin(p.x*.55+uT*1.1)+.12*sin(p.y*.8-uT*1.5+p.x*.3)+.05*sin(p.x*2.1+p.y*1.7+uT*2.6)+.03*sin(p.y*4.3-uT*3.1);}
`+a.vertexShader.replace("#include <beginnormal_vertex>","float e=.12;float h0=ola(position.xy),hx=ola(position.xy+vec2(e,0.)),hy=ola(position.xy+vec2(0.,e));vec3 objectNormal=normalize(vec3(h0-hx,h0-hy,e));").replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,h0);vH=h0;"),a.fragmentShader=`uniform vec3 uK;varying float vH;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,uK,smoothstep(.1,.34,vH)*.6);`)};let o=Z(new Pt(150,150,220,220),i,0,t,-40);return o.rotation.x=-yt/2,o.castShadow=!1,o.userData.viento=s,o}var _s=(n,e,t)=>{let i=-(e+40);return .16*Math.sin(n*.55+t*1.1)+.12*Math.sin(i*.8-t*1.5+n*.3)+.05*Math.sin(n*2.1+i*1.7+t*2.6)};function lp(n,e,t=9,i=45,s=7){let r=new $;for(let o=0;o<t;o++){let a=-yt*(.08+.84*o/(t-1)),l=11+n()*10,c=Z(new _e(1,28,16),N(e[o%e.length],{r:1}),Math.cos(a)*i,-1.5,Math.sin(a)*i);c.scale.set(l,s*(.6+n()*.7),l*.7),c.castShadow=!1,r.add(c)}return r}function ov(n,e,t,i=11,s=42,r=20){let o=new $;for(let a=0;a<i;a++){let l=-yt*(.04+.92*a/(i-1)),c=r*(.55+n()*.7),u=new gt(c*.62,c,9,7),h=u.attributes.position,d=[],f=new ve(e),p=new ve(t);for(let m=0;m<h.count;m++){let _=h.getY(m)/c+.5,A=1+Math.sin(h.getX(m)*3.1+a)*Math.cos(h.getZ(m)*2.7)*.16;h.setX(m,h.getX(m)*A),h.setZ(m,h.getZ(m)*A);let y=f.clone().lerp(p,_>.52+.08*Math.sin(m*2.3)?1:0);d.push(y.r,y.g,y.b)}u.setAttribute("color",new Qe(d,3)),u.computeVertexNormals();let x=N("#ffffff",{r:1,plano:!0});x.vertexColors=!0;let g=Z(u,x,Math.cos(l)*s,c/2-1.5,Math.sin(l)*s-4);g.castShadow=!1,o.add(g)}return o}function Wo(n,e,t,i,s){let r=new $,o=7.5,a=4.4,l=7,c=Z(new Pt(o,14),N("#ffffff",{mapa:It(n),rep:[3,5],r:.7,relieve:1}),0,0,2.2);c.rotation.x=-yt/2;let u=N(e,{r:.95}),h=N(t,{r:.8});return r.add(c,oe(W(o,a,.1,u,0),0,a/2,-3.2),oe(W(.1,a,12,u,0),-o/2,a/2,2.2),oe(W(.1,a,12,u,0),o/2,a/2,2.2),...[[o,.1,0,-3.2],[.1,12,-o/2,2.2],[.1,12,o/2,2.2]].map(([d,f,p,x])=>{let g=oe(W(d,5,f,u,0),p,a+2.5,x);return g.castShadow=!1,g}),oe(W(o,.16,.16,h,.02),0,.08,-3.1),oe(W(.16,.16,12,h,.02),-o/2+.06,.08,2.2),oe(W(.16,.16,12,h,.02),o/2-.06,.08,2.2)),r}function sh(n,e=1.9,t=1.7){let i=new $,s=new OffscreenCanvas(256,256),r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,256),[a,l]={noche:["#0c1638","#27407a"],atardecer:["#4f5fa8","#ffb27a"],gris:["#8d99a8","#c4ccd5"]}[n.hora]??["#69b7f5","#d5efff"];o.addColorStop(0,a),o.addColorStop(1,l),r.fillStyle=o,r.fillRect(0,0,256,256);let c=on("vent");for(let f=0;f<9;f++){let p=f*30,x=50+c()*110;r.fillStyle=n.noche?"#101a38":"#6f8fb8",r.fillRect(p,256-x,28,x);for(let g=0;g<14;g++)c()<.5&&(r.fillStyle=n.noche?"#ffd27a":"#dcebf8",r.fillRect(p+4+g%3*8,262-x+(g/3|0)*16,5,8))}let u=new fn(s);u.colorSpace=Ut;let h=new Je(new Pt(e,t),new tn({map:u})),d=N("#f5f2ea");i.add(h);for(let[f,p,x,g]of[[0,t/2,e+.16,.1],[0,-t/2,e+.3,.12],[-e/2,0,.1,t],[e/2,0,.1,t],[0,0,.06,t],[0,.1,e,.06]])i.add(oe(W(x,g,.12,d,.01),f,p,.03));return i}var cp=n=>{let e=new $,t=N("#ffffff",{mapa:It("madera")}),i=["#d9483b","#3b7dd9","#f0b429","#3aa568","#8a56d6","#f2efe6","#e8763a"];for(let s of[-.72,.72])e.add(oe(W(.08,2.5,.38,t,.01),s,1.25,0));e.add(oe(W(1.44,2.5,.04,N("#5b3b22"),0),0,1.25,-.17));for(let s=0;s<5;s++)if(e.add(oe(W(1.44,.06,.38,t,.01),0,.05+s*.6,0)),s<4){let r=-.62;for(;r<.55;){let o=.06+n()*.07,a=.3+n()*.17,l=W(o,a,.26,N(i[n()*7|0]),.01);l.position.set(r+o/2,.08+s*.6+a/2,.02),n()<.12&&(l.rotation.z=.22,r+=.06),e.add(l),r+=o+.008,n()<.1&&(r+=.16)}}return e},rh=n=>{let e=new $;e.add(oe(Z(new ze(.012,.012,1.2),N("#222")),0,.75,0),Z(new ze(.12,.42,.32,32,1,!0),N("#e04f38",{dos:!0,r:.5})));let t=Z(new _e(.11),N("#fff1c9",{e:"#ffd98a",ei:3}),0,-.08,0);return t.castShadow=!1,e.add(t),e};var av={pueblo(n,e){if(e.dibujo==="barrio")return Hd(n,e,Ho);let t=new $,i=[],s=js(n);t.add(Ai("hierba",40));let r=Z(new Pt(7,90),N("#ffffff",{mapa:It("adoquin"),rep:[2,26],r:.85,relieve:3}),0,.012,-25);r.rotation.x=-yt/2,t.add(r,s);for(let u of[-1,1])for(let h=-5;h<8;h++)t.add(oe(nh(n),u*(5+n()*.4),0,1.5-h*3.6,-u*yt/2)),h%2&&(h>0&&i.push([u*3.1,3.1,-h*3.6+3]),t.add(oe(Ho(e.noche),u*3.1,0,-h*3.6+3)));for(let u=-3;u<4;u++)t.add(rp([-3.7,4.6,-1.5-u*5],[3.7,4.6,-3.5-u*5],n));let o=N("#ffffff",{mapa:It("ladrillo"),rep:[1,5],relieve:2}),a=new $;a.add(oe(W(3,13,3,o,0),0,6.5,0),oe(W(3.4,.4,3.4,N("#d8cdb8"),0),0,10,0),oe(Z(new gt(2.5,4.4,4),N("#2f9c84",{r:.6})),0,15.2,0,yt/4));let l=Tt.reloj();l.scale.setScalar(1.15),l.position.set(0,10.4,1.55),a.add(l),a.position.set(0,0,-29),t.add(a);let c=new $;for(let[u,h,d]of[[-2.5,-5.5,"#d9483b"],[2.5,-8.5,"#3a9c68"]]){let f=new $;for(let p of[-.75,.75])f.add(oe(W(.08,2,.08,N("#6d4526"),0),p,1,.4));f.add(oe(W(1.7,.8,.8,N("#ffffff",{mapa:It("madera")}),.02),0,.4,0));for(let p=0;p<6;p++){let x=W(.3,.05,1.2,N(p%2?"#ffffff":d),0);x.position.set(-.75+p*.3,2.05,.1),x.rotation.x=.3,f.add(x)}for(let p=0;p<9;p++)f.add(oe(Z(new _e(.11,12,10),N(["#ff7a2f","#e0322b","#7ac23f"][p%3])),-.62+p%5*.31,.88,-.15+(p/5|0)*.3));c.add(oe(f,u,0,h,u<0?.7:-.7))}return t.add(c),{g:t,luces:i,nubes:s}},ciudad(n,e){let t=new $,i=[],s=e.noche?null:js(n,7),r=N("#ffffff",{mapa:It("asfalto"),rep:[2,24],r:e.clima==="lluvia"?.25:.85}),o=Z(new Pt(9,120),r,0,0,-40);o.rotation.x=-yt/2,t.add(Ai("baldosa",60,"#b9bfc8"),oe(new $,0,0,0)),o.position.y=.012,t.add(o);let a=[];for(let c=0;c<26;c++)for(let u of[-1.5,1.5])a.push({p:[u,.02,8-c*3.4]});t.add(nn(new Lt(.13,.01,1.4),N("#f4f1e2"),a,!1));for(let c of[-1,1]){t.add(oe(W(3,.16,120,N("#c3c8cf",{r:1}),0),c*6,.08,-40));for(let u=-5;u<12;u++)t.add(oe(Vo(n,7+n()*17,e.noche),c*(9.2+n()),0,3-u*5));t.add(oe(Vo(n,16,e.noche),c*2.6,0,34));for(let u=-3;u<6;u++)t.add(oe(Ho(e.noche),c*4.9,.1,1-u*7)),u>=0&&i.push([c*4.9,3.2,1-u*7]),(!e.noche||u%2)&&t.add(oe(ko(n),c*6.3,.1,-2.5-u*7))}for(let c=0;c<9;c++)t.add(oe(Vo(n,18+n()*24,e.noche),(c-4)*5.5,0,-62-n()*9));let l=[];for(let c=0;c<6;c++){let u=Tt.coche({color:["#e0452f","#f0b429","#3b7dd9","#f4f6fa","#2d3340","#37a868"][c]},n),h=c%2?1:-1;u.rotation.y=h>0?yt:0,u.userData.va={x:h*3,z0:-c*11,v:-h*(5+n()*3)},t.add(u),l.push(u)}return s&&t.add(s),{g:t,luces:i,coches:l,nubes:s}},campo(n,e){let t=new $,i=js(n);t.add(Ai("hierba",44),op(n,14e3,17),rv(n,150,13),lp(n,["#6fae45","#5b9c3f","#83bd52"]),i);for(let r=0;r<16;r++){let o=-yt*n(),a=9+n()*22;t.add(oe(ko(n),Math.cos(o)*a,0,Math.sin(o)*a-3))}let s=N("#ffffff",{mapa:It("madera")});for(let r=0;r<12;r++)if(t.add(oe(W(.13,1,.13,s,.02),-11+r*2,.5,-6)),r<11)for(let o of[.45,.8])t.add(oe(W(2,.11,.06,s,.01),-10+r*2,o,-6));return{g:t,nubes:i,pajaros:9}},bosque(n,e){let t=new $;t.add(Ai("hierba",44,"#9fbf8a"),op(n,9e3,14,["#4b8f35","#3c7a30","#62a340"]));for(let i=0;i<90;i++){let s=n()*2*yt,r=4.4+n()*24,o=Math.cos(s)*r,a=Math.sin(s)*r-3;if(a>-1.2&&Math.abs(o)<6)continue;let l=n()<.72?th(n):ko(n);l.scale.setScalar(1.3+n()*1.4),t.add(oe(l,o,0,a,n()*6))}for(let i=0;i<14;i++){let s=new $;s.add(oe(Z(new ze(.05,.07,.22,10),N("#f3ead8")),0,.11,0),oe(Z(new _e(.16,18,10,0,2*yt,0,yt/2),N("#e0322b",{r:.5})),0,.19,0)),t.add(oe(s,(n()-.5)*8,0,-1-n()*6))}for(let i=0;i<9;i++)t.add(oe(Tt.roca({},n),(n()-.5)*14,-.15,-3-n()*9,n()*6));return{g:t,niebla:1.3,pajaros:4,motas:"#fff3b0"}},playa(n){let e=new $,t=js(n,7),i=ap("#1fa3c9","#d9fbff",-.12);i.position.z=-80,e.add(Ai("arena",26),i,t),e.children[0].position.z=70;let s=Z(new Pt(150,2.2),N("#ffffff",{r:1}),0,.03,-5.6);s.rotation.x=-yt/2,s.material.transparent=!0,s.material.opacity=.75,s.userData.espuma=!0,e.add(s);for(let[o,a,l]of[[-3.4,-2.5,1],[3.9,-3.6,1.2],[-6,-4,1.4],[6.8,-1,1]]){let c=new $,u=N("#a87a4a",{r:1}),h=0;for(let d=0;d<9;d++)h+=.05*d*.5,c.add(oe(Z(new ze(.13,.17,.52,10),u),h,.25+d*.47,0));for(let d=0;d<9;d++){let f=Z(new _e(1,14,6),N("#3f9c42",{dos:!0,r:.8}));f.scale.set(1.15,.06,.24);let p=new $;f.position.x=1,p.add(f),p.position.set(h,4.4,0),p.rotation.set(0,d*2*yt/9,-.42),p.userData.ond=d,c.add(p)}c.scale.setScalar(l),e.add(oe(c,o,0,a,n()*6))}let r=new $;r.add(oe(Z(new ze(.04,.04,2.6),N("#ffffff")),0,1.3,0));for(let o=0;o<8;o++)r.add(oe(Z(new gt(1.4,.6,5,1,!0,o*yt/4,yt/4),N(o%2?"#ffffff":"#ff5a4f",{dos:!0})),0,2.55,0));return e.add(oe(r,2.5,0,-2.2)),{g:e,nubes:t,pajaros:6}},mar(n,e){let t=new $,i=ap("#0f63a8","#bfe9ff"),s=js(n,9),r=new $;i.position.z+=22,t.add(i,s);for(let o=0;o<7;o++)r.add(oe(W(.42,.16,3,N("#ffffff",{mapa:It("madera")}),.04),-1.32+o*.44,0,0));return r.add(oe(W(3.2,.12,.2,N("#6d4526"),.02),0,.12,-1.1),oe(W(3.2,.12,.2,N("#6d4526"),.02),0,.12,1.1)),t.add(r),{g:t,nubes:s,balsa:r,pajaros:5}},submarino(n){let e=new $;e.add(Ai("arena",26,"#7fb7c4"));for(let i=0;i<26;i++){let s=Tt.roca({color:["#53707e","#6a5a7e","#4d6672"][i%3]},n);s.scale.setScalar(.6+n()*2.2);let r=-yt*n(),o=4+n()*20;e.add(oe(s,Math.cos(r)*o,-.2,Math.sin(r)*o-1,n()*6))}for(let i=0;i<60;i++){let s=new $,r=1+n()*3,o=N(["#2f9c6a","#3fb87a","#c2477f","#e8763a"][n()*4|0],{dos:!0}),a=Z(new _e(1,10,10),o,0,r/2,0);a.scale.set(.12,r/2,.05),s.add(a),s.userData.ond=n()*6;let l=n()*2*yt,c=2.2+n()*14;Math.sin(l)*c>2&&Math.abs(Math.cos(l)*c)<3||e.add(oe(s,Math.cos(l)*c,0,Math.sin(l)*c-2,n()*6))}let t=[];for(let i=0;i<16;i++){let s=Tt.pez({color:["#ff8a2b","#ffd23f","#4fc3ff","#ff5d8f"][i%4]});s.scale.setScalar(.35+n()*.5),s.userData.nada={r:2.5+n()*7,y:.6+n()*4,v:.25+n()*.3,f:n()*6},t.push(s),e.add(s)}return{g:e,peces:t,cielo:["#0a4f7a","#1f9fc0"],niebla:3.2,burbujas:!0,luz:"#9fe8ff"}},montana(n){let e=new $,t=js(n,8);e.add(Ai(null,1,"#eef4fb",160),ov(n,"#6f7888","#ffffff"),t);for(let i=0;i<40;i++){let s=-yt*n(),r=6+n()*24,o=th(n);o.scale.setScalar(1+n()),o.children.forEach((a,l)=>{if(l){let c=a.clone();c.material=N("#f4f9ff"),c.scale.set(.82,.5,.82),c.position.y+=.24,o.add(c)}}),e.add(oe(o,Math.cos(s)*r,0,Math.sin(s)*r-3))}for(let i=0;i<9;i++)e.add(oe(Tt.roca({},n),(n()-.5)*15,-.1,-2-n()*9,n()*6));return{g:e,nubes:t,clima:"nieve"}},desierto(n){let e=new $;e.add(Ai("arena",30,"#ffdfae"),lp(n,["#e8b873","#dba75f","#f0c585"],9,38,5));for(let[t,i,s,r]of[[-14,-34,5,8],[-8.5,-38,2.6,11],[11,-40,7,7],[17,-44,3.4,12],[1,-54,9,5]]){let o=new $,a=0;for(let l=0;l<5;l++){let c=r*(.12+n()*.16),u=s*(1-l*.07)*(.92+n()*.16);o.add(oe(Z(new ze(u*.96,u,c,11),N(["#c9743f","#dd9055","#b8632f","#e6a468","#cf7d48"][l],{r:1,plano:!0})),0,a+c/2,0)),a+=c}e.add(oe(o,t,0,i,n()*6))}for(let t=0;t<12;t++){let i=new $,s=N("#4d8f4a",{r:.9});i.add(oe(Z(new Qt(.2,1.5,6,14),s),0,.9,0));for(let r of[-1,1])i.add(oe(Z(new Qt(.12,.4,6,12),s),r*.42,1.25+n()*.3,0));e.add(oe(i,(n()<.5?-1:1)*(2.8+n()*11),0,-1-n()*15,n()*6))}return{g:e,luz:"#ffe2b0",motas:"#f0cf95"}},habitacion(n,e){let t=Wo("madera","#8fb7c9","#f5f2ea",n,e),i=N("#ffffff",{mapa:It("madera")}),s=rh(e);t.add(oe(sh(e),-1.3,2.3,-3.12),oe(cp(n),2.6,0,-2.85),oe(s,0,3.35,-1.2));let r=new $;r.add(oe(W(1.5,.35,2.3,i,.03),0,.25,0),oe(W(1.4,.25,2.2,N("#f4f1ea"),.1),0,.52,0),oe(W(1.46,.16,1.5,N("#d9534a"),.07),0,.63,.35),oe(W(1,.2,.5,N("#ffffff"),.09),0,.72,-.8),oe(W(1.5,1.1,.1,i,.03),0,.55,-1.15)),t.add(oe(r,-2.75,0,-1.5),oe(Tt.maceta({},n),1.4,0,-2.6));let o=Z(new ze(1.3,1.3,.03,48),N("#f0b45a",{r:1}),0,.02,-.2);t.add(o);for(let[a,l,c]of[[.5,2.7,"#ff8a45"],[1.1,2.2,"#3f6fd9"]])t.add(oe(W(.5,.62,.04,N(c),.01),a,l,-3.12));return{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:s}},oficina(n,e){let t=Wo("baldosa","#5b4a9e","#3f3278",n,e),i=rh(e),s=new $;t.add(oe(sh(e,2.3,1.8),-1.2,2.4,-3.12),oe(cp(n),2.7,0,-2.85),oe(i,0,3.35,-1.2));let r=Tt.mesa({});r.scale.x=1.15;let o=Tt.ordenador({texto:e.pantalla});o.scale.setScalar(.72),s.add(r,oe(o,.1,.83,-.15),oe(W(.7,.03,.22,N("#e9ecf1"),.01),0,.85,.25));let a=Tt.taza({color:"#ff7a45"},n);a.scale.setScalar(.22),s.add(oe(a,.85,.83,.15)),t.add(oe(s,.3,0,-2.1),oe(Tt.maceta({},n),-3.1,0,-2.5),oe(Tt.silla({}),-1.3,0,-1.7,.6));let l=Tt.reloj();return l.scale.setScalar(.36),t.add(oe(l,1.1,2.75,-3.1)),{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:i}},aula(n,e){let t=Wo("madera","#f0e2c2","#8a5f38",n,e),i=new $;i.add(W(4,1.9,.08,N("#8a5f38"),.02),oe(W(3.8,1.7,.1,N("#22543d",{r:1}),.01),0,0,.01),oe(Z(new Pt(3.6,1.6),N("#ffffff",{r:1,mapa:Ki(e.pantalla??"E = mc\xB2",{fondo:"#22543d",letra:"#f2f5ee",w:720,fuente:"Caveat"})})),0,0,.07)),t.add(oe(i,0,2.3,-3.1));for(let[r,o]of[[-2.4,1],[2.4,1],[-2.4,-.9],[2.4,-.9]]){let a=Tt.mesa({});a.scale.set(.6,.9,.7),t.add(oe(a,r,0,o),oe(Tt.silla({color:"#3f6fd9"}),r,0,o+.75,yt));let l=Tt.libros({},n);l.scale.setScalar(.3),t.add(oe(l,r+.2,.75,o))}let s=Tt.planeta({});return s.scale.setScalar(.32),t.add(oe(s,1.9,.85,-2.5),oe(Tt.mesa({}),2,0,-2.6)),{g:t,dentro:!0,luces:[[0,3.6,0]]}},laboratorio(n,e){let t=Wo("baldosa","#dfe9f0","#7fa3b8",n,e),i=N("#f7fafc",{r:.35});for(let[r,o,a]of[[0,-2.6,0],[-3.1,-.4,yt/2],[3.1,-.4,-yt/2]]){let l=new $;l.add(oe(W(3.2,.1,.8,i,.02),0,.95,0),oe(W(3.1,.9,.7,N("#a8c3d2"),.02),0,.45,0));for(let c=0;c<6;c++){let u=["#ff4d6d","#3fd98a","#4fa8ff","#ffc53d","#b06bff","#2fe0d0"][c],h=c%2?[[0,0],[.17,0],[.17,.06],[.05,.32],[.05,.46]]:[[0,0],[.09,0],[.09,.5]],d=new $;d.add(Z(new Gt(h.map(f=>new se(...f)),24),We("cristal","#e8f6ff")),oe(Z(new ze(c%2?.1:.08,c%2?.155:.08,.16,20),N(u,{e:u,ei:.8})),0,.09,0)),l.add(oe(d,-1.3+c*.5,1,0))}t.add(oe(l,r,0,o,a))}let s=Tt.pantalla({texto:e.pantalla??"H\u2082O",color:"#0f3d4f"});return s.scale.setScalar(.8),t.add(oe(s,0,1.1,-3)),{g:t,dentro:!0,luces:[[0,3.7,0]]}},nubes(n,e){let t=new $,i=[],s=new ve;for(let o=0;o<5200;o++){let a=n()*7,l=34*n()**.62,c=(o%5?.16+n()*.3:.5+n()*.7)+l*.03,u=Math.cos(a)*l,h=Math.sin(a)*l-6,d=l<3?0:Math.max(0,Math.sin(u*.5+1)*Math.cos(h*.42))*Math.min(2.2,l*.09);i.push({p:[u,d-c*(o%5?.45:.72),h],s:[c*1.25,c*.8,c],c:s.setScalar(.86+n()*.14).clone()})}let r=nn(new en(1,3),N("#ffffff",{r:1}),i);return r.userData.adorno=!0,t.add(r),{g:t,pajaros:5}},castillo(n,e){let t=new $,i=N("#6d7470",{r:.95}),s=N("#4a504e",{r:.95}),r=N("#ffffff",{mapa:It("adoquin"),rep:[4,7],r:.55,relieve:2}),o=Z(new Pt(14,26),r,0,0,1),a=Z(new Pt(2.6,20),N("#2e6b45",{r:1}),0,.012,1.5);o.rotation.x=a.rotation.x=-yt/2,t.add(o,a,oe(W(14,11,.3,s,0),0,5.5,-8.2));for(let p of[-1,1]){t.add(oe(W(.3,11,26,s,0),p*7,5.5,1));for(let x=0;x<5;x++){let g=-6.4+x*3.4;t.add(oe(Z(new ze(.42,.48,9,20),i),p*4.3,4.5,g),oe(W(1.3,.5,1.3,i,.04),p*4.3,.25,g),oe(W(1.2,.4,1.2,i,.04),p*4.3,7.6,g))}}let l=new OffscreenCanvas(384,768),c=l.getContext("2d"),u=["#1f8a4c","#2fbf6b","#0f5e38","#8fe3a4","#d8c65a","#176b52"];c.fillStyle="#0b1410",c.fillRect(0,0,384,768),c.beginPath(),c.moveTo(12,768),c.lineTo(12,230),c.quadraticCurveTo(30,70,192,10),c.quadraticCurveTo(354,70,372,230),c.lineTo(372,768),c.closePath(),c.clip();for(let p=0;p<14;p++)for(let x=0;x<7;x++){let g=x*56+p%2*28-28,m=p*56;c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(g+28,m),c.lineTo(g+56,m+28),c.lineTo(g+28,m+56),c.lineTo(g,m+28),c.closePath(),c.fill(),c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(g+56,m+28),c.lineTo(g+84,m+56),c.lineTo(g+56,m+84),c.lineTo(g+28,m+56),c.closePath(),c.fill()}c.strokeStyle="#0b1410",c.lineWidth=5;for(let p=-14;p<21;p++)c.beginPath(),c.moveTo(p*56,0),c.lineTo(p*56+768,768),c.moveTo(p*56+768,0),c.lineTo(p*56,768),c.stroke();c.lineWidth=14,c.beginPath(),c.moveTo(192,0),c.lineTo(192,768),c.moveTo(0,300),c.lineTo(384,300),c.stroke();let h=new fn(l);h.colorSpace=Ut;let d=new tn({map:h,transparent:!0});for(let[p,x,g]of[[0,3.4,6.8],[-3.1,1.7,5],[3.1,1.7,5]])t.add(oe(new Je(new Pt(x,g),d),p,1.7+g/2,-8.02));for(let p=0;p<3;p++)t.add(oe(W(5.4-p*.8,.2,3-p*.5,i,.02),0,.1+p*.2,-6));t.add(oe(Tt.trono({}),0,.6,-6.1));let f=[];for(let[p,x]of[[-2.7,-4.3],[2.7,-4.3],[-3.3,.4],[3.3,.4]]){let g=Z(new gt(.13,.42,12),N("#ffb347",{e:"#ff8a2b",ei:3}),p,1.95,x);g.castShadow=!1,t.add(g,oe(Z(new ze(.26,.1,.22,16),We("metal","#3a3d40")),p,1.68,x),oe(Z(new ze(.04,.06,1.6,10),We("metal","#3a3d40")),p,.8,x)),f.push([p,2.1,x])}return{g:t,dentro:!0,luces:[[0,4.6,1.5],...f.slice(0,2)],motas:"#d9f5de"}},cocina(n,e){let t=Wo("baldosa","#f7dfb8","#d98a4a",n,e),i=N("#3f8f86",{r:.6}),s=N("#f5efe4",{r:.4});for(let a=0;a<6;a++)t.add(oe(W(1.16,.9,.8,i,.02),-3+a*1.2,.45,-2.7),oe(W(.4,.04,.05,We("metal"),.01),-3+a*1.2,.72,-2.28)),(a<2||a>3)&&t.add(oe(W(1.16,1,.5,i,.02),-3+a*1.2,2.9,-2.9));t.add(oe(W(7.3,.1,.9,s,.02),0,.95,-2.68),oe(sh(e,1.9,1.4),0,2.6,-3.12));let r=Tt.mesa({});t.add(oe(r,2.3,0,-.9));for(let a=0;a<6;a++)t.add(oe(Z(new _e(.12,16,12),N(["#ff7a2f","#e0322b","#7ac23f"][a%3])),1.9+a%3*.24,.95,-1+(a/3|0)*.24));for(let[a,l]of[[-1.7,"#d9483b"],[-1,"#3f3f48"]])t.add(oe(Z(new ze(.24,.22,.28,28),N(l,{m:.5,r:.35})),a,1.14,-2.6));let o=rh(e);return t.add(oe(o,0,3.35,-.9)),{g:t,dentro:!0,luces:[[0,3.1,-.9]],cuelga:o,vapor:[-1.35,1.3,-2.6]}},luna(n){let e=new $,t=Z(new Pt(160,160,120,120),N("#c3c5ca",{mapa:It("crateres"),rep:[9,9],r:1,relieve:5})),i=t.geometry.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=Math.hypot(o,a);i.setZ(r,l<5?0:(Math.sin(o*.22)*Math.cos(a*.19)*1.5+Math.sin(o*.6+a*.4)*.3)*Math.min(1,(l-5)/14))}t.geometry.computeVertexNormals(),t.rotation.x=-yt/2;let s=Tt.planeta({});s.scale.setScalar(5.5),e.add(t,oe(s,9,11,-46));for(let r=0;r<16;r++){let o=Tt.roca({color:"#a3a5aa"},n);o.scale.setScalar(.3+n()*1.1),e.add(oe(o,(n()-.5)*24,-.1,-2-n()*18,n()*6))}return{g:e,cielo:["#000004","#05070f"],estrellas:!0,dura:!0,gira:s}},espacio(n){let e=new $,t=Tt.planeta({});t.scale.setScalar(9),e.add(oe(t,-7,-9,-30));let i=Tt.luna({});i.scale.setScalar(1.6),e.add(oe(i,9,8,-34));for(let s=0;s<26;s++){let r=Tt.roca({color:"#8a7f78"},n);r.scale.setScalar(.15+n()*.6),r.userData.rueda=.2+n(),e.add(oe(r,(n()-.5)*26,(n()-.3)*12,-5-n()*22))}return{g:e,cielo:["#02030b","#0a0f2c"],estrellas:!0,aire:!0,gira:t,dura:!0}},datos(n){let e=new $;e.add(Ai(null,1,"#0a1022",160,{r:.3,m:.4}));let t=new wo(120,80,"#2fd6ff","#164a86");t.position.y=.01,t.material.transparent=!0,t.material.opacity=.7,e.add(t);let i=[],s=[];for(let r=0;r<170;r++){let o=n()*2*yt,a=5+n()*26,l=Math.cos(o)*a,c=Math.sin(o)*a-5;if(c>-1&&Math.abs(l)<5)continue;let u=.6+n()*n()*7;i.push({p:[l,u/2,c],s:[.9+n(),u,.9+n()]}),s.push({p:[l,u+.03,c],s:[.8,.05,.8],c:["#28e0ff","#7a5cff","#ff4fb0"][n()*3|0]})}return e.add(nn(new Lt(1,1,1),N("#152244",{r:.35,m:.5}),i),nn(new Lt(1,1,1),new tn({color:"#ffffff",toneMapped:!1}),s,!1)),{g:e,cielo:["#050716","#1b1550"],niebla:1.4,motas:"#5fe6ff",paquetes:26,luces:[[-3,3,-2],[3,3,-4]],colorLuz:["#28e0ff","#ff4fb0"]}},estadio(n,e){let t=new $,i=[],s=N("#f4f7f2",{r:1}),r=(f,p,x,g)=>{let m=W(f,.012,p,s,0);m.castShadow=!1,t.add(oe(m,x,.012,g))};t.add(Ai("hierba",40,"#cfe8c4"));for(let f=0;f<16;f+=2){let p=Z(new Pt(36,3.4),N("#8fd05f",{mapa:It("hierba"),rep:[9,1],r:1}),0,.006,12-f*3.4);p.rotation.x=-yt/2,p.castShadow=!1,t.add(p)}r(.12,46,-17,-15),r(.12,46,17,-15),r(34,.12,0,-37),r(34,.12,0,-12),r(.12,8,-8,-33),r(.12,8,8,-33),r(16,.12,0,-29);let o=Z(new Us(4.4,4.52,64),s,0,.014,-12);o.rotation.x=-yt/2,o.castShadow=!1,t.add(o);let a=Tt.porteria({});a.scale.setScalar(1.5),t.add(oe(a,0,0,-37));let l=N("#5d6678",{r:1}),c=[],u=["#e0452f","#f0b429","#f4f6fa","#3b7dd9","#e8e2d2","#c23b5a","#2d3340"],h=(f,p,x,g)=>{let m=new $;for(let y=0;y<9;y++)m.add(oe(W(g,.8,1.3,l,0),0,1.3+y*.8,-y*1.3));t.add(oe(m,f,0,p,x));let _=Math.cos(x),A=Math.sin(x);for(let y=0;y<9;y++)for(let T=-g/2+.4;T<g/2;T+=.75){if(n()<.1)continue;let b=-y*1.3+.1,v=T+n()*.2;c.push({p:[f+v*_+b*A,2.05+y*.8+n()*.12,p-v*A+b*_],r:[0,x,0],c:u[n()*u.length|0]})}};h(0,-42,0,46),h(-22,-15,yt/2,48),h(22,-15,-yt/2,48),t.add(nn(new Qt(.24,.42,3,8),N("#ffffff",{r:1}),c,!1),nn(new _e(.17,8,6),N("#ffffff",{r:1}),c.map(f=>({...f,p:[f.p[0],f.p[1]+.55,f.p[2]],c:["#f2c9a0","#a86b43","#7a4a2c","#ffd9b8"][n()*4|0]})),!1));let d=["#2f6fd0","#e8663d","#22a06b","#f0b429"];for(let f=0;f<12;f++)t.add(oe(W(3.6,.8,.12,N(d[f%4],{r:.5}),.02),-20.5+f*3.7,.42,-39.6));for(let[f,p]of[[-27,-46],[27,-46],[-29,2],[29,2]]){let x=new $;x.add(oe(W(.5,16,.5,N("#aab2bf",{m:.5,r:.4}),.02),0,8,0),oe(W(4.6,2.4,.4,N("#39404d"),.03),0,16.6,0));for(let g=0;g<8;g++)x.add(oe(W(.8,.8,.1,N("#ffffff",{e:"#fff6dc",ei:e.noche?4:1.2}),.02),-1.65+g%4*1.1,16.1+(g>>2),.26));x.rotation.y=Math.atan2(-f,-12-p),x.position.set(f,0,p),t.add(x)}return i.push([-5,6,3],[5,6,3],[0,7,-9]),{g:t,luces:i,nubes:null}},ring(n,e){let t=new $,i=4.3,s=N("#dfe6ee",{r:.95}),r=N("#1c3f94",{r:.7}),o=N("#c9252c",{r:.7}),a=N("#f3f5f8",{r:.6}),l=N("#10131d",{r:1});t.add(oe(W(i*2+.5,.1,i*2+.5,s,.02),0,-.05,0),oe(W(i*2+.5,1.1,i*2+.5,r,.02),0,-.66,0));let c=Ai(null,1,"#1a1f30");c.position.y=-1.2,t.add(c);let u=(x,g,m)=>{let _=Z(x,N(g,{r:1}),0,m,0);_.rotation.x=-yt/2,_.castShadow=!1,t.add(_)};u(new Mi(1.95,64),"#c9d6ea",.004),u(new Us(1.95,2.07,64),"#c9252c",.006),u(new Us(2.2,2.26,64),"#1c3f94",.006);for(let[x,g,m]of[[-i,-i,o],[i,-i,r],[-i,i,a],[i,i,a]])t.add(oe(Z(new ze(.07,.07,1.75,16),N("#3a4150",{m:.6,r:.35})),x,.85,g),oe(W(.24,1.15,.24,m,.06),x*.975,.82,g*.975));for(let[x,g]of[.45,.8,1.15,1.5].entries())for(let[m,_,A]of[[0,-i,0],[-i,0,yt/2],[i,0,yt/2]]){let y=Z(new ze(.028,.028,i*2,10),[o,a,r,a][x]);y.rotation.set(0,A,yt/2,"YXZ"),y.position.set(m,g,_),t.add(y)}let h=[],d=["#8a3a35","#b98a35","#aab0c0","#3b5d99","#8f8674","#7c3550","#262b3a"],f=(x,g,m,_)=>{let A=Math.cos(m),y=Math.sin(m),T=new $;for(let b=0;b<11;b++)T.add(oe(W(_,.75,1.1,l,0),0,-1+b*.62,-b*1.05));t.add(oe(T,x,0,g,m));for(let b=0;b<11;b++)for(let v=-_/2;v<_/2;v+=.62){if(n()<.06)continue;let S=-b*1.05,E=v+n()*.2;h.push({p:[x+E*A+S*y,-.28+b*.62+n()*.12,g-E*y+S*A],r:[0,m,0],c:d[n()*d.length|0]})}};f(0,-7.6,0,30),f(-8.4,0,yt/2,26),f(8.4,0,-yt/2,26),t.add(nn(new Qt(.22,.4,3,8),N("#ffffff",{r:1}),h,!1),nn(new _e(.155,8,6),N("#ffffff",{r:1}),h.map(x=>({...x,p:[x.p[0],x.p[1]+.5,x.p[2]],c:["#c79a74","#8a5736","#5f3a22","#d6b08e"][n()*4|0]})),!1));let p=Z(new Pt(14,1),N("#ffffff",{r:.8,mapa:Ki(e.pantalla??"\u2605  BOX  \u2605  BOX  \u2605",{fondo:"#141d3d",letra:"#ffd34d",w:1400})}),0,4.1,-11.6);p.castShadow=!1,t.add(p);for(let x=0;x<6;x++){let g=new $;g.add(W(.9,.5,.3,l,.04),oe(W(.75,.36,.06,N("#ffffff",{e:"#fff1cf",ei:4}),.02),0,0,.17)),g.rotation.x=.6,g.position.set(-6.2+x*2.5,7.4,-7.5),t.add(g)}return{g:t,cielo:["#04050c","#10142a"],luces:[[-2.6,4.6,3.2],[2.8,4.8,2.6],[0,5.2,-3]],colorLuz:["#ffe2b0","#fff0d8","#9fc0ff"],nubes:null}},estudio(n,e){let t=new $,i=new ve(e.color??["#2b3a67","#5b2a6e","#0f5a5a","#8a3b2a"][e.semilla%4]),s=[];for(let h=0;h<=20;h++){let d=h/20*yt/2;s.push([Math.sin(d)*5,5-Math.cos(d)*5])}new Ht().moveTo(14,0);let o=new Vt,a=[],l=[],c=[[22,0],[0,0],...s.map(([h,d])=>[-h-3,d]),[-8,30]];c.forEach(([h,d])=>a.push(-40,d,h,40,d,h));for(let h=0;h<c.length-1;h++)l.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);o.setAttribute("position",new Qe(a,3)),o.setIndex(l),o.computeVertexNormals();let u=Z(o,N(i,{r:1,dos:!0}));return u.castShadow=!1,t.add(u),{g:t,cielo:["#"+i.clone().multiplyScalar(.5).getHexString(),"#"+i.getHexString()],estudio:!0}}},up=(n,e,t)=>av[n](e,t);var Ks=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Gr="Montserrat, sans-serif",kr="#ffd23f",oh=(n,e)=>{let[t,i]=n.toFixed(e).split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,".")+(i?","+i:"")};function hp(n,e,t,i,s,r,o,a){let l=Math.min(e,t)/1080,c=f=>{let p=f.clone().project(a);return p.z<1&&Math.abs(p.x)<1.15&&Math.abs(p.y)<1.15?[(p.x*.5+.5)*e,(.5-p.y*.5)*t]:null},u=[];n.save(),n.textBaseline="middle",n.lineJoin="round";for(let f of o.cosas){for(let p of f.g.marcas??[])u.push({...p,de:p.de(s),hasta:p.hasta?.(s)??s+1,radio:p.foco&&p.foco*f.o.tam});f.o.etiqueta&&u.push({texto:f.o.etiqueta,de:(f.o.cuando??.08+f.i*.16)+.25,hasta:s+1,encima:1,en:()=>f.w.position.clone().add(new O(0,f.alto*1.04,0))})}for(let f of u){if(!f.radio||i<f.de||i>f.de+f.dura)continue;let p=f.en(),x=c(p);if(!x)continue;let g=new O().setFromMatrixColumn(a.matrixWorld,0),m=c(p.clone().addScaledVector(g,f.radio))??x,_=Math.max(30*l,Math.abs(m[0]-x[0])),A=(i-f.de)/f.dura;n.globalAlpha=Ks((1-A)*2),n.strokeStyle=kr,n.lineWidth=6*l,n.beginPath(),n.arc(...x,_*(1.7-.7*(1-(1-A)**4)),0,7),n.stroke()}let h=[],d=(e<t?40:34)*l;for(let f of u){if(!f.texto||i<f.de||i>f.hasta)continue;let p=f.en(),x=c(p);if(!x)continue;let g=Ks((i-f.de)/.22),m=1-(1-g)**3;n.font=`800 ${d}px ${Gr}`;let _=n.measureText(f.texto).width+d*1.1,A=d*1.6,y=x[0],T=x[1]-(f.encima?d*1.6:0);if(f.lado){let b=new O().setFromMatrixColumn(a.matrixWorld,0);y=(c(p.clone().addScaledVector(b,f.lado*f.aparte))??x)[0]+f.lado*(_/2+34*l)}y=Ks(y,_/2+26*l,e-_/2-26*l);for(let b=0;b<6;b++){let v=h.find(S=>Math.abs(S[0]-y)<(S[2]+_)/2+8*l&&Math.abs(S[1]-T)<A+6*l);if(!v)break;T=v[1]-A-10*l}h.push([y,T,_]),n.globalAlpha=Ks(g*1.6),(f.lado||f.encima)&&(n.strokeStyle="#fff",n.lineWidth=4*l,n.beginPath(),n.moveTo(...x),n.lineTo(x[0]+(y-x[0])*m,x[1]+(T-x[1])*m),n.stroke(),n.fillStyle=kr,n.beginPath(),n.arc(...x,8*l,0,7),n.fill()),n.save(),n.translate(y,e<t&&T>t*.67&&T<t*.79?t*.8:T),n.scale(.7+.3*m,.7+.3*m),n.fillStyle="rgba(13,16,28,.9)",n.beginPath(),n.roundRect(-_/2,-A/2,_,A,A*.28),n.fill(),n.strokeStyle=kr,n.lineWidth=3*l,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.fillText(f.texto,0,d*.06),n.restore()}if(n.globalAlpha=1,r.progreso){let[f,p]=r.progreso,x=e*.08,g=e*.84,m=t*(e<t?.052:.035),_=10*l;n.fillStyle="rgba(255,255,255,.3)",n.beginPath(),n.roundRect(x,m,g,_,_/2),n.fill(),n.fillStyle=kr,n.beginPath(),n.roundRect(x,m,Math.max(_,g*(f+(p-f)*Ks(i/s))),_,_/2),n.fill()}if(r.contador?.suya){let{de:f,a:p,unidad:x}=r.contador,g=Ks(i/s/.8),m=f+(p-f)*(1-(1-g)**2),_=(e<t?120:92)*l,A=t*(e<t?.098:.09),y=oh(m,r.contador.dec??0),T=oh(p,r.contador.dec??0);n.textAlign="left",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=20*l,n.font=`800 ${_}px ${Gr}`;let b=n.measureText(T).width,v=x?16*l:0;n.font=`800 ${_*.5}px ${Gr}`;let S=e/2-(b+v+(x?n.measureText(x).width:0))/2;x&&(n.fillStyle=kr,n.fillText(x,S+b+v,A+_*.14)),n.textAlign="right",n.font=`800 ${_}px ${Gr}`,n.fillStyle="#fff",n.fillText(y,S+b,A)}else if(r.contador){let{de:f,a:p,unidad:x}=r.contador,g=f+(p-f)*Ks(i/s),m=(e<t?78:64)*l,_=t*(e<t?.092:.085);n.textAlign="right",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=18*l;let A=e*.92;x&&(n.font=`800 ${m*.5}px ${Gr}`,n.fillStyle=kr,n.fillText(x,A,_+m*.14),A-=n.measureText(x).width+10*l),n.font=`800 ${m}px ${Gr}`,n.fillStyle="#fff",n.fillText(oh(g,r.contador.dec??0),A,_)}n.restore()}var fp=Math.PI,dp={campo:"#3f8f35",bosque:"#2c6b3a",pueblo:"#4a8f3c",playa:"#3a9a58",ciudad:"#3c7d45",habitacion:"#3f8a4c",oficina:"#3f8a4c",submarino:"#1f8f72"},pp={desierto:"#b9793f",luna:"#8d9097",montana:"#7f8ea3"},lv=(n,e)=>{let t=new Ht;t.moveTo(0,0),t.quadraticCurveTo(e,n*.45,0,n),t.quadraticCurveTo(-e,n*.45,0,0);let i=new li(t,10),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setZ(r,.35*s.getY(r)**2/n-Math.abs(s.getX(r))*.4);return i.computeVertexNormals(),i};function mp(n){if(n.encima||n.gris||n.dibujo==="barrio"&&!["campo","bosque"].includes(n.lugar)||n.semilla%3===2)return null;let e=on("cerca"+n.lugar+n.semilla),t=new $,i=[],s=n.semilla%2?1:-1,r=(a,l,c=1)=>{let u=new $;return u.userData.en=[a,l,c],t.add(u),i.push(u),u};if(dp[n.lugar])for(let a of[s,-s]){let l=r(a*1.02,-1.06,a===s?1:.7),c=7;for(let u=0;u<c;u++){let h=new ve(dp[n.lugar]).multiplyScalar(.6+.5*e()),d=Z(lv(.5+.35*e(),.1+.05*e()),N(h,{dos:!0,r:.7}));d.rotation.set(-.2+.5*e(),.6*(e()-.5),(u/(c-1)-.5)*2.1+a*.25),l.add(d)}}else if(pp[n.lugar])for(let a of[s,-s]){let l=r(a*1.05,-1.1,a===s?1:.6);for(let c=0;c<3;c++){let u=Z(new Ls(.2+.13*e(),0),N(new ve(pp[n.lugar]).multiplyScalar(.6+.3*e()),{r:1,plano:!0}),(c-1)*.22,.04*c,-.1*c);u.rotation.set(e()*3,e()*3,e()*3),l.add(u)}}else if(n.lugar==="estadio")for(let a of[-1,1]){let l=r(a*.82,-1.12),c=N(["#7a1f2b","#1f3a7a"][a>0?1:0]),u=N(["#8a5a3c","#d9a077"][a>0?1:0]),h=Z(new Qt(.2,.2,6,16),c,0,-.1,0);h.scale.set(1.25,1,.8),l.add(h,Z(new _e(.13,20,16),u,0,.24,0),Z(new _e(.137,20,16,0,7,0,1.7),N("#2a1c16"),0,.255,.005))}else if(n.lugar==="ring"){let a=r(0,-.9),l=Z(new ze(.045,.045,6,16),N("#c5252f",{r:.5}));l.rotation.z=fp/2+s*.035,a.add(l)}else return null;t.traverse(a=>{a.castShadow=a.receiveShadow=!1,a.frustumCulled=!1,a.userData.hecho=!0});let o=new O;return{g:t,pon(a,l){let u=Math.tan(a.fov*fp/360)*.8,h=u*a.aspect;a.updateMatrixWorld(),t.position.copy(a.position),t.quaternion.copy(a.quaternion),i.forEach((d,f)=>{let[p,x,g]=d.userData.en;o.set(p*h,x*u,-.8),d.position.copy(o),d.scale.setScalar(g*u*.95),d.rotation.z=.035*Math.sin(l*1.1+f*2)})}}}var ni=Math.sin,Vr=Math.cos,ns=Math.PI,vp=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ei=n=>1-(1-vp(n))**3,ti=n=>{let e=ni(n*127.1)*43758.5453;return e-Math.floor(e)},gp={golpe:[.06,.4,.34],radiografia:[.1,1.2,.1],ko:[.1,.85,.38],cristal:[.05,.25,.4]},xp={golpe:.2,radiografia:.34,ko:.1,cristal:0};function _p(n){let e=n.pasa.filter(r=>gp[r.que]).sort((r,o)=>r.cuando-o.cuando).map(r=>({...r})),t=n.quien,i=t.map((r,o)=>o).filter(r=>t[r].hace==="boxea");e.forEach((r,o)=>{let a=r.a?t.findIndex(f=>f.nombre===r.a):-1;r.v=r.que==="cristal"?-1:a>=0?a:i.length?i.at(-1):t.length-1,r.de=r.que==="cristal"?i[0]??(t.length?0:-1):i.find(f=>f!==r.v)??-1;let l=(e[o+1]?.cuando??1e9)-r.cuando,c=r.cuando-(e[o-1]?.cuando??-1e9),[u,h,d]=gp[r.que];r.h=Math.min(u,l*.15),r.l=l<.7?0:Math.min(h,l-.3),r.k=d,r.fuerte=c>.4});let s=r=>e.reduce((o,a)=>{let l=r-a.cuando;return l<=0?o:o-Math.min(l,a.h)-(1-a.k)*vp(l-a.h,0,a.l)},r);for(let r of e)r.c=s(r.cuando);return{L:e,tm:s}}function yp(n,e,{p:t,a:i},s,r,o){for(let a of n.L){let l=e-a.cuando,c=s(a);if(a.que==="cristal"){let u=r(a),h=Ei((l+.3)/.3)*(1-Ei((l-1)/.3));if(u&&h>0&&(t.lerp(u,h),i.lerp(c,h)),l>0){let d=.3*Math.exp(-l*5);i.y+=d*1.6,t.z+=d*.4}}else{let u=a.que==="radiografia"?xp.radiografia*Ei((l+.16)/.16)*(1-Ei((l-a.h-a.l)/.35)):l>0?xp[a.que]*(a.fuerte?1:.5)*Math.exp(-l*2.4):-.05*Ei((l+.2)/.2);u&&(t.lerp(c,u),i.lerp(c,Math.max(0,u)*1.1))}if(a.que==="ko"&&l>.35){let u=o(a).sub(i).multiplyScalar(.6*Ei((l-.35)/1.1));i.add(u),t.add(u.setY(u.y*.3))}if(l>0&&l<.7){let u=(a.fuerte?.13:.07)*Math.exp(-l*8);t.x+=u*ni(l*97),t.y+=u*ni(l*121+1),i.x+=u*.8*ni(l*88+2),i.y+=u*.8*ni(l*109)}}}function bp(n,e){let t=0,i=0;for(let s of n.L){let r=e-s.cuando;s.fuerte&&r>=0&&r<.085&&(t=r<.04?2:1),s.que==="radiografia"&&(i=Math.max(i,Ei((r+.05)/.05)*(1-Ei((r-s.h-s.l)/.15))))}return{impacto:t,rayos:i}}function Mp(n,e){let t=v=>{let S=new tn({color:v,depthWrite:!1,transparent:!0,toneMapped:!1});return S.onBeforeCompile=E=>{E.vertexShader=E.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 ce=vec4(mvPosition.xyz*(1.-.24/length(mvPosition.xyz)),1.);ce=projectionMatrix*ce;gl_Position.z=ce.z/ce.w*gl_Position.w;`)},S.customProgramCacheKey=()=>"hueso",S},i=t("#f3fbff"),s=t("#0d3f9e"),r=[],o=(v,S,E,M,w,C,F=i,R=6)=>{let L=new Je(S,F);return L.position.set(E,M,w),C&&L.scale.set(...C),L.renderOrder=R,L.visible=!1,L.userData.hecho=L.userData.adorno=L.userData.hueso=!0,v.add(L),r.push(L),L},[a,l,c]=e?.cab??[.27,.27,.25],u=e?l*.96:.28,h=e?.hy??.6,d=e?.sb??.44,f=e?.sp??.17,p=e?.brazo??[.33,.31,.1,.1],x=e?.pierna??[.37,.32,.12,.12],g=new _e(1,20,14),m=Math.min(.034,p[3]*.75);o(n.cab,g,0,u+l*.14,-c*.08,[a*.84,l*.78,c*.86]),o(n.cab,new Lt(1,1,1),0,u-l*.58,c*.22,[a*.92,l*.42,c*.8]);for(let v of[-1,1])o(n.cab,g,v*a*.36,u+l*.06,c*.62,[a*.23,l*.19,c*.2],s,7);o(n.cab,g,0,u-l*.2,c*.72,[a*.1,l*.13,c*.1],s,7);for(let v=-2;v<=2;v++)o(n.cab,new Lt(1,1,1),v*a*.16,u-l*.52,c*.64,[a*.03,l*.22,c*.06],s,7);let _=8;for(let v=0;v<_;v++)o(n.tr,new ze(.03,.034,h/_*.72,10),0,h*(v+.5)/_,-.03);let A=[];for(let v=0;v<6;v++){let S=d*(.5+.22*ni((v+1)/6*ns)),E=o(n.tr,new it(S,.0125,6,26,ns*1.82),0,h*(.42+v*.085),.005,[1,.62,1]);E.rotation.set(ns/2+.18,0,ns*.59),A.push(E)}let y=(v,S,E,M=0,w=m)=>{o(v,new Qt(w*.62,S*.78,4,10),M,E-S/2,0);for(let C of[0,-S])o(v,g,M,E+C*.92-S*.04,0,[w*1.05,w*.95,w*1.05])};for(let v of[-1,1]){let S=o(n.tr,new Qt(.016,d*.8,4,8),v*d*.5,h+.01,.04);S.rotation.z=ns/2+v*.12;let E=o(n.cad,new it(f*.62,.026,8,20),v*f*.62,.02,0,[1,.85,1]);E.rotation.y=v*.5}n.bra.forEach(v=>{y(v,p[0],0,0,m*1.1),y(v.b,p[1],0,-m*.5,m*.72),y(v.b,p[1],0,m*.6,m*.72),o(v.b,g,0,-p[1]-.05,0,[m*1.7,m*2.1,m*1.3])}),n.pie.forEach(v=>{y(v,x[0],0,0,m*1.45),y(v.b,x[1],0,-m*.3,m*1.15),o(v.b,g,0,-x[1]-.03,.06,[m*1.4,m,m*3.2])});let T=t("#ff3a2f"),b={cabeza:r.slice(0,2),cuerpo:A.slice(0,4)};return(v,S,E)=>{for(let M of r)M.visible=v;for(let[M,w]of Object.entries(b))for(let C of w)C.material=v&&M===S?T:i;T.color.set("#ff3a2f").lerp(new ve("#ffffff"),.35+.35*ni(E*16))}}function Sp(n,e,t,i,s,r,o){let a=Math.min(e,t*.7);for(let l of s.L){let c=i-l.cuando;if(c<0||c>1.6)continue;let u=r(l);if(!u)continue;let h=u[0]*e,d=u[1]*t,f=Math.round(l.cuando*100)+3,p=l.fuerte?1:.6;if(n.save(),n.lineJoin=n.lineCap="round",c<.24){let x=1-c/.24;n.fillStyle=`rgba(255,255,255,${.5*x*p})`,n.beginPath();let g=34,m=Math.floor(i*24);for(let _=0;_<g;_++){let A=_/g*2*ns+ti(f+_+m)*.16,y=.008+.03*ti(_*3+m),T=a*(.3+.3*ti(_*7+m));n.moveTo(h+Vr(A)*T,d+ni(A)*T),n.lineTo(h+Vr(A-y)*(e+t),d+ni(A-y)*(e+t)),n.lineTo(h+Vr(A+y)*(e+t),d+ni(A+y)*(e+t))}n.fill()}if(l.fuerte&&c>.08&&c<.2&&(n.fillStyle=`rgba(255,250,238,${.5*(1-(c-.08)/.12)})`,n.fillRect(0,0,e,t)),c<.42){let x=a*(.05+.3*Ei(c/.42)),g=1-c/.42;n.strokeStyle=`rgba(255,255,255,${g})`,n.lineWidth=a*.014*g+1,n.beginPath(),n.arc(h,d,x,0,7),n.stroke()}if(c<.62)for(let x=0;x<13;x++){let g=-ns*ti(f+x*5)*1.1+.15,m=a*(.35+.75*ti(f+x*9)),_=h+Vr(g)*m*c,A=d+ni(g)*m*c+a*1.3*c*c,y=a*(.004+.009*ti(x+f))*(1-c/.62);n.fillStyle=o?"#fff":"#d9f1ff",n.beginPath(),n.arc(_,A,Math.max(.1,y),0,7),n.fill()}if(c<.3&&l.que!=="cristal"){let x=a*(l.fuerte?.15:.1)*(c<.05?.6+8*c:1-.7*Ei((c-.05)/.25)),g=(m,_=11)=>{n.beginPath();for(let A=0;A<_*2;A++){let y=A/_*ns+f+c*2,T=x*m*(A%2?.42:.8+.35*ti(f+A));n[A?"lineTo":"moveTo"](h+Vr(y)*T,d+ni(y)*T)}n.closePath()};g(1),n.lineWidth=a*.012,n.strokeStyle="#1c0f08",n.stroke(),n.fillStyle=o?"#fff":"#ffb800",n.fill(),g(.72),n.fillStyle=o?"#fff":"#fff27a",n.fill(),g(.4),n.fillStyle="#fff",n.fill()}if(l.que==="cristal"&&c<1.25){let x=c<1?1:1-(c-1)/.25,g=[];for(let m=0;m<15;m++){let _=m/15*2*ns+ti(f+m)*.3,A=a*.02,y=[[h,d]],T=(e+t)*(.22+.5*ti(f+m*4));for(;A<T*Ei((c+.03)/.07);)A+=a*(.05+.09*ti(f+A+m)),_+=(ti(f+A*3+m)-.5)*.2,y.push([h+Vr(_)*A,d+ni(_)*A]);g.push(y)}for(let[m,_]of[[`rgba(10,14,24,${.55*x})`,5],[`rgba(255,255,255,${.95*x})`,2]]){n.strokeStyle=m,n.lineWidth=Math.max(1,a/1080*_*1.6),n.beginPath();for(let A of g)A.forEach((y,T)=>n[T?"lineTo":"moveTo"](...y));for(let A=1;A<5;A++)g.forEach((y,T)=>{let b=y[A],v=g[(T+1)%g.length][A];b&&v&&ti(f+T*3+A)>.28&&(n.moveTo(...b),n.lineTo(...v))});n.stroke()}n.fillStyle=`rgba(255,255,255,${.35*x})`;for(let m=0;m<9;m++){let _=g[m][1+m%3],A=g[(m+1)%15][1+m%3];_&&A&&(n.beginPath(),n.moveTo(h,d),n.lineTo(..._),n.lineTo(...A),ti(m+f)>.6&&n.fill())}}n.restore()}}var Gi=Math.PI,st=Math.sin,Wn=Math.cos,ki=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Xo=n=>(n=ki(n),n*n*(3-2*n)),Hr=n=>1-(1-ki(n))**3,cv=n=>(n=ki(n),n===0?0:n===1?1:2**(-9*n)*st((n*9-.75)*2*Gi/3)+1),cc=(n,e,t)=>n+(e-n)*t,uv={dia:["#2f8fe6","#c9ecff"],atardecer:["#4a5fae","#ffc08a"],noche:["#050a24","#1d2f66"],gris:["#8494a6","#cbd3db"]},Tp={dia:["#fff4dc",3.1,[6,11,7]],atardecer:["#ffb070",3,[-9,5,6]],noche:["#8fb0ff",1.05,[-5,10,5]],gris:["#e6edf5",1.5,[4,12,5]]},hv={dia:1.05,atardecer:.85,noche:.55,gris:1.15},fv={general:1.9,medio:1.28,"primer-plano":.74,bajo:.95,orbita:1.15,dron:2.6,cenital:2.1,espalda:1.3,seguir:1.15,zambullida:1.1,revelar:1.9,lateral:1.2,detalle:.5},ah={"primer-plano":1,detalle:1,medio:.5,bajo:.45,espalda:.5,seguir:.35,orbita:.4,lateral:.3},dv="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",pv="precision highp float;varying vec2 v;uniform sampler2D a;uniform vec2 d;uniform float corte;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/18.);vec3 c=texture2D(a,v+d*float(i)).rgb;if(corte>0.)c=max(vec3(0.),min(c,vec3(8.))-corte);s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}",mv="precision highp float;varying vec2 v;uniform sampler2D a,z;uniform mat4 inv,antes;void main(){vec4 w=inv*vec4(v*2.-1.,texture2D(z,v).x*2.-1.,1.);vec4 q=antes*vec4(w.xyz/w.w,1.);vec2 d=q.w>0.?v-(q.xy/q.w*.5+.5):vec2(0.);float l=length(d);if(l>.2)d*=.2/l;float r=fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453)-.5;vec3 s=vec3(0.);for(int i=0;i<16;i++)s+=min(texture2D(a,clamp(v+d*((float(i)+.5+r)/16.-.5),0.,1.)).rgb,vec3(12.));gl_FragColor=vec4(s/16.,1.);}",wp=new O(0,1,0),gv=`precision highp float;varying vec2 v;uniform sampler2D a,b,g,n,z;uniform vec2 px;uniform int modo;uniform float quieto,foco,nitido,cerca,lejos,exp_,t,destello,bloom,impacto,rayos,gris;uniform vec3 luzc;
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
`,""),xv={bloques:0,cine:1,comic:2,pizarra:3,boceto:4,linea:5,pixel:6,retro:7,maqueta:8,realista:9,plastilina:10,poligonos:11,ladrillos:12,dibujos:13,anime:14,acuarela:15,oleo:16,papel:17,archivo:18,vhs:19,grabado:20,plano:21,holograma:22,termica:23,riso:24,goma:25,sombras:26,vidriera:27,ukiyo:28,inflado:29,atleta:30,arcade:31,nocturno:32,ilustrado:33,soleado:34,muneco:35,cubos:36,manga:37,macro:38,barrio:39},vv=[37,2,3,4,5,13,14,15,17,20,21,22,25,26,27,28,30,31],lh={},Ap=n=>(n.userData.media??=(()=>{let e=new OffscreenCanvas(1,1),t=e.getContext("2d");t.imageSmoothingQuality="high",t.drawImage(n.image,0,0,1,1);let[i,s,r]=t.getImageData(0,0,1,1).data;return[i/255,s/255,r/255]})(),new ve().setRGB(...n.userData.media,Ut)),_v=(n,e)=>{let t=e!=="plastilina",i=e==="retro"?".04":e==="poligonos"?".0004":".12";n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",t?`vec3 transformed=sign(position)*floor(abs(position)/${i}+${e==="facetas"?".5":".02"})*${i};vLp=transformed;`:"vec3 transformed=position-normal*(.5+.5*sin(position.x*9.+position.y*5.)*cos(position.y*11.-position.z*7.))*.035;vLp=position;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`),["poligonos","facetas"].includes(e)&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fa=floor(normalize(cross(dFdx(vLp),dFdy(vLp))+1e-6)*5.+.5);diffuseColor.rgb*=.8+.4*fract(sin(dot(fa,vec3(12.98,78.23,37.71)))*437.5);`))},n.customProgramCacheKey=()=>"amasa"+e},yv=n=>{let e=n.geometry;if(!e||n.isInstancedMesh)return!1;e.boundingBox??e.computeBoundingBox();let t=e.boundingBox;return Math.min(t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z)>.13&&t.min.distanceTo(t.max)>.32};function bv(n,e,t,i){if(e==="barrio"){let r=new Set,o={};n.traverse(a=>{if(!(a.userData.cielo||a.userData.adorno))for(let l of[a.material].flat())!l?.isMeshStandardMaterial||r.has(l)||l.transparent||l.isMeshPhysicalMaterial||(r.add(l),!l.userData.gastado&&(l.vertexColors||(l.color.getHSL(o),l.color.setHSL(o.h,o.s*.74,o.l*.95)),l.roughness=Math.max(.35,l.roughness),Kn(l,"mundo",i)))});return}if(e==="cubos"&&Mv(n),e==="macro"){let r=new Set;n.traverse(o=>{for(let a of[o.material].flat())a?.isMeshStandardMaterial&&!r.has(a)&&!o.userData.cielo&&(r.add(a),a.envMapIntensity=1.6,a.roughness=Math.max(.08,a.roughness*.42),a.metalness=Math.min(1,a.metalness+.18))})}if(["plastilina","poligonos","retro"].includes(e)){let r=new Map;n.traverse(o=>{o.userData.cielo||o.userData.hecho||!o.material?.isMeshStandardMaterial||o.material.transparent||o.geometry?.type==="PlaneGeometry"||!yv(o)||(r.has(o.material)||r.set(o.material,[e,"facetas"].map(a=>{let l=o.material.clone();return _v(l,a),l})),o.material=r.get(o.material)[e==="poligonos"&&/Sphere|Icosa|Dodeca/.test(o.geometry.type)?1:0])})}if(!["plastilina","poligonos","dibujos","anime","papel","realista","ladrillos","inflado","goma","ukiyo","vidriera"].includes(e))return;let s=new Set;n.traverse(r=>{if(!r.userData.cielo)for(let o of[r.material].flat()){if(!o||s.has(o)||!o.isMeshStandardMaterial)continue;if(s.add(o),e==="realista"){if(o.envMapIntensity=1,o.roughness=Math.max(.12,o.roughness*(o.map&&t,.8)),o.color&&!o.map){let l={};o.color.getHSL(l),o.color.setHSL(l.h,l.s*.82,l.l*.96)}continue}let a=o.transparent&&o.map;if(e==="inflado"){if(a)continue;o.map&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja","crateres"].includes(o.map.userData.n)&&(o.color.multiply(Ap(o.map)),o.map=null),o.bumpMap=null,o.flatShading=!1,o.metalness=0,o.roughness=.3,o.envMapIntensity=1.5;let l={};o.color.getHSL(l),o.color.setHSL(l.h,Math.min(1,l.s*1.05),l.l+(.72-l.l)*.38),o.needsUpdate=!0;continue}["poligonos","dibujos","papel","goma","ukiyo","vidriera"].includes(e)&&o.map&&!a&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja"].includes(o.map.userData.n)&&(o.color.multiply(Ap(o.map)),o.map=null,o.bumpMap=null),e==="plastilina"?(o.roughness=.82,o.metalness*=.2,!a&&!o.map&&(o.bumpMap=It("huellas"),o.bumpScale=5)):e==="poligonos"?(o.flatShading=!0,o.roughness=1,o.map&&!a&&!o.emissiveMap&&(o.bumpMap=null)):(o.roughness=1,o.metalness=0,o.bumpMap=null,e!=="ladrillos"&&(o.envMapIntensity=.3)),o.needsUpdate=!0}})}var Ep,ch=new Map;function Mv(n){Ep??=(()=>{let i=on("grano"),s=8,r=new Uint8Array(s*s*4);for(let a=0;a<s*s;a++){let l=190+i()*65;r.set([l,l,l,255],a*4)}let o=new Is(r,s,s);return o.colorSpace=Ut,o.magFilter=o.minFilter=$t,o.wrapS=o.wrapT=Ln,o.needsUpdate=!0,o})();let e=i=>{if(!ch.has(i)){let s=new OffscreenCanvas(24,24);s.getContext("2d").drawImage(i.image,0,0,24,24);let r=new fn(s);r.colorSpace=Ut,r.magFilter=r.minFilter=$t,r.wrapS=r.wrapT=Ln,r.repeat.copy(i.repeat),ch.set(i,r)}return ch.get(i)};n.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||!i.geometry||i.material?.transparent||!/Rounded|Sphere|Icosa|Capsule|Lathe|Box/.test(i.geometry.type+i.geometry.constructor.name)||i.userData.cielo)return;let s=i.geometry;s.computeBoundingBox();let r=s.boundingBox,o=r.getSize(new O);if(o.length()>1.6)return;let a=r.getCenter(new O);i.geometry=new Lt(Math.max(o.x,.01),Math.max(o.y,.01),Math.max(o.z,.01)).translate(a.x,a.y,a.z)});let t=new Set;n.traverse(i=>{if(!i.userData.cielo)for(let s of[i.material].flat())!s?.isMeshStandardMaterial||t.has(s)||s.transparent||s.emissiveMap||(t.add(s),s.map?s.map.userData.n&&(s.map=e(s.map)):s.map=Ep,s.bumpMap=null,s.roughness=.9,s.metalness*=.3,s.needsUpdate=!0)})}function Sv(n){let e=on(n),t=new $,i=new Lt(1,1,1),s={piel:[],rojo:[],azul:[],casco:[],palo:[],punta:[],pluma:[]};for(let o=0;o<9;o++)for(let a=-9;a<=9;a++){let l=a*.66+(e()-.5)*.2,c=-4.2-o*.9-(e()-.5)*.25,u=a<0?s.rojo:s.azul,h=e()*.06;u.push({p:[l,.62+h,c],s:[.34,.5,.22]},{p:[l-.09,.2,c],s:[.13,.4,.16]},{p:[l+.09,.2,c],s:[.13,.4,.16]},{p:[l-.2,.66+h,c+.17],s:[.3,.4,.06]}),s.piel.push({p:[l,1.03+h,c],s:[.3,.3,.3]}),s.casco.push({p:[l,1.2+h,c],s:[.35,.14,.35]}),s.pluma.push({p:[l,1.34+h,c],s:[.07,.2,.24]});let d=(e()-.5)*.5;s.palo.push({p:[l+.25,1.25,c],r:[d,0,(e()-.5)*.25],s:[.04,2,.04]}),s.punta.push({p:[l+.25,2.25,c+d],s:[.09,.18,.09]})}let r={piel:"#d89a6e",rojo:"#b3261e",azul:"#2456b8",casco:"#d79a2b",palo:"#6b4526",punta:"#c9ced6",pluma:"#e23c3c"};for(let[o,a]of Object.entries(s))t.add(nn(i,N(r[o],{r:.9}),a,o!=="punta"));return t}function Cp(n,e){let t=n?(e-n.desde)/n.paso:-1;if(t<0||t>=n.veces)return[0,0];let i=t%1;return[Math.sin(Gi*i),Math.exp(-i*4.5)]}function Un(n,e,t,i){let s=new Dn(e,t,n),r=new Jt;return s.frustumCulled=!1,s.userData.adorno=!0,{o:s,pon(o,a){for(let l=0;l<n;l++)r.scale.setScalar(1),r.rotation.set(0,0,0),i(r,l,o,a),r.updateMatrix(),s.setMatrixAt(l,r.matrix);s.instanceMatrix.needsUpdate=!0}}}var zi=(n,e=1)=>new tn({color:new ve(n).multiplyScalar(e),toneMapped:!1,transparent:!0,opacity:.95}),uh=n=>n.scale.setScalar(0),hh=class{constructor(e,t,i){this.m=e,this.D=t,sp(e.dibujo);let s=on(e.lugar+e.semilla),r=this.sc=new ls,o=e.hora==="noche",a=this.st=up(e.lugar,s,{...e,noche:o,clima:e.clima,pantalla:e.pantalla??e.cosas.find(S=>S.texto&&(S.cosa!=="pizarra"||e.lugar==="aula"))?.texto}),l=e.lugar==="espacio",c=!!a.dentro;l&&a.gira&&e.cosas.some(S=>S.cosa==="planeta")&&(a.gira.visible=!1),r.add(a.g);let[u,h]=a.cielo??uv[e.clima==="lluvia"&&!o?"gris":e.hora];this.hora=e.hora;let d=new Je(new _e(180,32,24),new zn({side:pn,depthWrite:!1,fog:!1,uniforms:{a:{value:new ve(u)},b:{value:new ve(h)},k:{value:a.estrellas||o&&!a.cielo?1:0},s:{value:new O(...Tp[e.hora][2]).normalize()},q:{value:a.cielo||o?0:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,s;uniform float k,q;float h(vec3 x){return fract(sin(dot(x,vec3(12.98,78.23,37.71)))*43758.54);}void main(){vec3 d=normalize(p);float y=clamp(d.y*1.7+.04,0.,1.);vec3 c=mix(b,a,pow(y,.62));if(k>0.){vec3 g=floor(d*150.);float e=h(g);c+=k*step(.9965,e)*vec3(1.,.96,.9)*(.35+e*.9)*smoothstep(-.1,.2,d.y+(k>1.?1.:0.));}c+=q*vec3(1.,.8,.5)*(pow(max(dot(d,s),0.),260.)*3.+pow(max(dot(d,s),0.),9.)*.14);gl_FragColor=vec4(c,1.);}"}));d.userData.cielo=!0,r.add(d),this.cu=d,a.balsa&&!e.quien.length&&(a.balsa.visible=!1),!l&&!c&&!a.estudio&&e.lugar!=="luna"&&(r.fog=new _r(h,.0095*(a.niebla??1)*(e.clima==="niebla"?5:e.clima?1.7:1)));let[f,p,x]=Tp[e.hora],g=this.sol=new ds(a.luz??f,c?o?.5:1.6:a.dura?3.6:p);this.lp=a.estudio?[4,8,6]:x,g.castShadow=!0,g.shadow.mapSize.set(2048,2048);let m=c?6:13;if(Object.assign(g.shadow.camera,{left:-m,right:m,top:m,bottom:-m,near:.5,far:60}),g.shadow.bias=-4e-4,g.shadow.normalBias=.035,g.shadow.radius=4,r.add(g,g.target),r.add(new Mo(a.dura?"#8fa3d6":o?"#4a62b5":"#dcefff",o?"#1a2040":"#b79f7c",a.dura?.3:c||o?.75:1.05)),r.environmentIntensity=a.estudio?.7:c?.32:o?.2:.42,a.estudio||a.dura){let S=new ds(a.estudio?"#ffb0e0":"#7fa8ff",a.estudio?2:1.1);S.position.set(-6,4,-6),r.add(S)}e.quien.length&&!a.colorLuz&&(this.relleno=new ds("#fff1e0",e.dibujo==="atleta"?c?2.3:o?1.7:1.1:e.dibujo==="barrio"?c?.9:o?.95:.5:c?.75:o?.4:.3),r.add(this.relleno,this.relleno.target)),(a.luces??[]).slice(0,5).forEach((S,E)=>{if(!o&&!c&&!a.colorLuz)return;let M=new Fs(a.colorLuz?.[E]??"#ffc075",c?o?26:11:a.colorLuz?23:32,17,1.7);M.position.set(...S),r.add(M)});let _=this.G=_p(e);if(this.gente=e.quien.map((S,E)=>{let M={...S,ser:S.ser==="persona"&&(e.lugar==="luna"||l)?"astronauta":S.ser,boxeador:e.lugar==="ring"&&["cae","celebra","asustado","triste"].includes(S.hace),golpea:_.L.filter(q=>q.de===E),recibe:_.L.filter(q=>q.v===E)},w=["perro","gato"].includes(M.ser)?jd(M):Ku(M,e.dibujo),C=["camina","corre","empuja"].includes(M.hace),F=new $,R=M.hace==="sentado"&&e.cosas.some(q=>q.cosa==="trono"&&q.en&&Math.hypot(q.en[0]-M.en[0],q.en[1]-M.en[1])<1),L=new $;L.add(w.g),R&&L.position.set(0,.3,.22),F.add(L),r.add(F);let D=["pueblo","ciudad","bosque"].includes(e.lugar),B=M.hacia??(M.hace==="trepa"?"fondo":C?D?"camara":"derecha":null),z=B==="derecha"?1.2:B==="izquierda"?-1.2:B==="fondo"?Gi:B==="camara"?0:w.plano&&["escribe","sentado"].includes(M.hace)?M.en[0]>.1?-1.3:1.3:e.quien.length>1?-Math.sign(M.en[0]||.01)*(M.hace==="boxea"?1.25:.42):["escribe","sentado"].includes(M.hace)?.5:.16;w.plano&&(w.lado=M.hace==="empuja"?Math.sign(st(z))||1:Math.abs(st(z))>.6?Math.sign(st(z)):0),F.rotation.y=z;let G=C?w.pon(t,t):0,V=c&&G>4.4?4.4/G:1;if(M.lleva){let q=ih({cosa:M.lleva,tam:1},s,{noche:o});q.scale.setScalar(.34),q.position.set(0,-.42,.16),w.mano.add(q)}if(M.hace==="trepa"){let q=Tt.escalera();q.position.set(0,0,.5),F.add(q)}if(["escribe","sentado"].includes(M.hace)&&(R||F.add(Tt.silla({})),M.hace==="escribe")){let q=Tt.mesa({}),ue=Tt.ordenador({});q.scale.set(.8,.95,.72),q.position.z=.92,ue.scale.setScalar(.42),ue.rotation.y=Gi,ue.position.set(0,.8,1.02),F.add(q,ue)}if(M.hace==="lee"){let q=Tt.libro({});q.scale.set(.42,.3,.36),q.rotation.x=-.7,q.position.set(0,w.libro??1.12,.5),F.add(q)}return M.talla&&(F.scale.setScalar(M.talla),w.alto*=M.talla),{q:M,p:w,w:F,dir:[st(z),Wn(z)],fre:V,tot:G*V,x:M.en[0],z:M.en[1],y:M.en[2]??(l?.4:0)}}),this.vecinos=(e.vecinos??[]).map((S,E)=>{let M=Ku(S,e.dibujo),w=new $,C=S.hace==="camina",F=E%2?1:-1;return w.add(M.g),w.rotation.y=C?E%4<2?0:Gi:-F*(.9+.3*st(E*3)),w.position.set(S.en[0],0,S.en[1]),r.add(w),{p:M,w,z:S.en[1],an:C?E%4<2?1:-1:0,f:E*1.7}}),e.cielo==="mar")this.techo=Wd(e.lugar==="ciudad"?15:11.5),r.add(this.techo.g),r.fog&&(r.fog=new _r("#0f3e49",.022)),d.material.uniforms.a.value.set("#062028"),d.material.uniforms.b.value.set("#0f3e49"),d.material.uniforms.q.value=d.material.uniforms.k.value=0,a.nubes&&(a.nubes.visible=!1),this.sol.color.set("#8fd6dc"),this.sol.intensity*=o?1.6:.7;else if(e.cielo){let S=new ve(e.cielo);d.material.uniforms.a.value.copy(S).multiplyScalar(.5),d.material.uniforms.b.value.copy(S),r.fog&&r.fog.color.copy(S),this.sol.color.lerp(S,.4)}if(e.dibujo==="barrio"&&!a.estudio){let S=new ds(o||e.cielo==="mar"?"#6fa8c8":"#ffd9a0",o?1.1:.9);S.position.set(-5,5,-7),r.add(S),r.environmentIntensity*=o?.7:.8,this.sol.shadow.radius=7,a.nubes&&(a.nubes.visible=!1),r.fog&&e.cielo!=="mar"&&(r.fog.density*=o?2.4:1.7)}this.cosas=e.cosas.map((S,E)=>{let M=ih(S,s,{noche:o}),w=new $;w.add(M),w.position.set(S.en[0],S.en[2]??0,S.en[1]),w.rotation.y=(S.giro??{coche:38,barco:60,avion:40,pez:65,caja:24,cubo:24,cofre:18,libro:20,servidor:18,casa:16}[S.cosa]??0)*Gi/180,r.add(w),M.anima?.(0,t);let C=new ai().setFromObject(M);M.ancho&&(C.min.set(-M.ancho/2,0,-.6),C.max.set(M.ancho/2,M.alto,.6));let F=["ola","charco","agujero","arbol","casa","edificio","farola","faro","mesa","silla","muro","roca","escalera","libros","maceta","ordenador","pantalla","cartel","servidor","volcan","fuego","coche","barco","avion","cohete","taza","caja","cofre","monedas","billetes","torno","tubo","corte","despiece","pierna"].includes(S.cosa);return{o:S,g:M,w,i:E,alto:Math.max(.3,C.max.y)*S.tam,ancho:Math.max(.3,C.max.x-C.min.x,(C.max.z-C.min.z)*.85)*S.tam,hondo:(C.max.z-C.min.z)*S.tam/2,mueve:S.mueve??(S.cosa==="avion"?"pasa":F?"quieto":"balancea")}}),this.nub=[];let A=[],y=new en(1,1),T=new Lt(1,1,1),b=(S,E)=>{let M=st(S*12.9898+E*78.233)*43758.5453;return M-Math.floor(M)},v=e.clima??a.clima;v==="lluvia"&&A.push(Un(700,T,zi("#b9d6ff",.8),(S,E,M,w)=>{let C=9-(b(E,1)*9+M*13)%9;S.position.set(w.x+(b(E,2)-.5)*15-C*.08,C,w.z+(b(E,3)-.55)*15),S.scale.set(.011,.42,.011),S.rotation.z=.08}),Un(130,new it(1,.06,4,18),zi("#cfe2ff",.5),(S,E,M,w)=>{let C=(M*1.9+b(E,4))%1,F=Math.floor(M*1.9+b(E,4));S.position.set(w.x+(b(E+F*7,5)-.5)*9,.03,w.z+(b(E+F*3,6)-.5)*9),S.rotation.x=Gi/2,S.scale.setScalar((c?0:.2)*C)})),v==="nieve"&&A.push(Un(520,y,zi("#ffffff"),(S,E,M,w)=>{S.position.set(w.x+(b(E,2)-.5)*16+st(M*.8+E)*.4,8-(b(E,1)*8+M*(.8+b(E,7)))%8,w.z+(b(E,3)-.55)*15),S.scale.setScalar(.022+b(E,9)*.035)})),v==="viento"&&A.push(Un(120,T,N("#e79a3a",{dos:!0}),(S,E,M,w)=>{S.position.set(w.x-9+(b(E,1)*18+M*(3+2*b(E,5)))%18,.3+b(E,2)*4+st(M*2+E)*.4,w.z+(b(E,3)-.5)*10),S.rotation.set(M*4+E,M*3+E,E),S.scale.set(.13,.01,.09)})),(v==="chispas"||a.motas)&&A.push(Un(110,y,zi(v==="chispas"?"#ffa53a":a.motas,v==="chispas"?3:1.4),(S,E,M,w)=>{let C=v==="chispas"?.9:.12;S.position.set(w.x+(b(E,1)-.5)*9+st(M*.6+E)*.4,.1+(b(E,2)*5+M*C*(.5+b(E,4)))%5,w.z+(b(E,3)-.5)*9),S.scale.setScalar((.009+.014*b(E,5))*(.6+.4*st(M*3+E)))})),a.burbujas&&A.push(Un(120,y,Object.assign(zi("#d8f8ff"),{opacity:.55}),(S,E,M,w)=>{S.position.set((b(E%9,1)-.5)*9+st(M*2+E)*.12,(b(E,2)*7+M*1.1)%7,-4+(b(E%9,3)-.5)*9),S.scale.setScalar(.02+b(E,5)*.05)})),a.pajaros&&!o&&A.push(Un(a.pajaros*2,T,N("#ffffff",{r:1}),(S,E,M)=>{let w=E>>1,C=E%2?1:-1,F=M*.22+w*.5,R=.55*st(M*9+w*2);S.position.set(Wn(F)*(9+w)+C*.17*Wn(R),7.4+w*.5+st(M+w)*.3+.17*st(R),-15+st(F)*6),S.rotation.set(0,0,C*R),S.scale.set(.36,.025,.13)})),a.paquetes&&A.push(Un(a.paquetes,T,zi("#5ff0ff",2.6),(S,E,M)=>{let w=E%2,C=(b(E,1)*50+M*(6+b(E,2)*8))%50-25,F=Math.round((b(E,3)-.5)*14)*1.5;S.position.set(w?C:F,.1,w?F-6:C-8),S.scale.set(w?.8:.08,.08,w?.08:.8)})),a.vapor&&A.push(Un(26,y,Object.assign(zi("#ffffff",.9),{opacity:.13}),(S,E,M)=>{let w=(b(E,1)+M*.35)%1;S.position.set(a.vapor[0]+st(M+E)*.1*w+(E%2-.5)*.7,a.vapor[1]+w*1.2,a.vapor[2]),S.scale.setScalar(.06+w*.2)})),e.cosas.forEach((S,E)=>{if(S.cosa==="volcan"||S.cosa==="fuego"){let M=S.cosa==="volcan";A.push(Un(M?90:34,y,zi("#ff9a2a",2.6),(w,C,F)=>{let R=(b(C,1)+F*(M?.55:.8))%1,L=b(C,2)*7,D=M?1.8*b(C,3):.35;w.position.set(S.en[0]+Wn(L)*D*R*S.tam,(M?3.2+4.5*R-5.5*R*R:.5+R*1.7)*S.tam,S.en[1]+st(L)*D*R*S.tam),w.scale.setScalar((M?.075:.03)*(1-R)*S.tam)}))}});for(let S of e.pasa){let E=this.gente[0]??this.cosas[0]?.w.position??{x:0,z:0},M=Math.min(0,...this.gente.map(w=>w.z-Math.max(0,w.dir[1])*w.tot/2))-(e.dibujo==="inflado"?2.6:1.7);if(S.que==="explosion"&&A.push(Un(90,new en(1,0),N("#ff9a3a",{e:"#ff5a10",ei:2,plano:!0}),(w,C,F)=>{let R=F-S.cuando;if(R<0||R>1.8)return uh(w);let L=b(C,1)*7,D=2+b(C,2)*6;w.position.set(E.x+Wn(L)*D*R,Math.max(.05,.8+(2+b(C,3)*6)*R-5.5*R*R),M+st(L)*D*R),w.rotation.set(R*9,C,R*7),w.scale.setScalar((.05+b(C,4)*.17)*(1-R/1.8))})),(S.que==="humo"||S.que==="explosion")&&A.push(Un(40,y,N("#8b8f96",{r:1}),(w,C,F)=>{let R=F-S.cuando;if(R<0||R>2.6)return uh(w);let L=b(C,1)*7;w.position.set(E.x+Wn(L)*R*(.5+b(C,2)),.3+R*(.7+b(C,3)),M+st(L)*R*.7),w.scale.setScalar((.2+.55*Hr(R))*(1-R/2.6)*(.6+b(C,5)))})),S.que==="confeti"){let w=["#ff4d6d","#ffd23f","#3fd98a","#4fa8ff","#b06bff"].map((C,F)=>Un(60,T,N(C,{r:.6,dos:!0}),(R,L,D,B)=>{let z=D-S.cuando;if(z<0)return uh(R);L+=F*60;let G=b(L,1)*7,V=.8+b(L,2)*2.6;R.position.set(B.x+Wn(G)*V*Hr(z*.7),Math.max(.02,1.4+4.8*Hr(z*1.2)*(.5+b(L,3)*.5)-1.1*z*z*.7),B.z+st(G)*V*Hr(z*.7)+.4),R.rotation.set(z*7+L,z*5+L,L),R.scale.set(.07,.012,.045)}));A.push(...w)}}e.dibujo==="cubos"&&!a.dentro&&!a.estudio&&!l&&e.lugar!=="mar"&&e.lugar!=="luna"&&r.add(Sv(e.lugar+e.semilla)),e.dibujo==="manga"&&(A.push(Un(70,T,N("#7fbf3f",{r:1,dos:!0,e:"#2c5a18",ei:.6}),(S,E,M,w)=>{let C=5-(b(E,1)*5+M*(.5+b(E,6)*.6))%5;S.position.set(w.x+(b(E,2)-.5)*9+st(M*1.6+E)*.5,C,w.z+(b(E,3)-.45)*7),S.scale.set(.11,.012,.055),S.rotation.set(M*2+E,E,M*1.4)})),A.push(Un(60,y,zi("#c8fff0",1.6),(S,E,M,w)=>{S.position.set(w.x+(b(E,4)-.5)*10+st(M*.5+E)*.3,.2+b(E,5)*3.6,w.z-b(E,7)*6),S.scale.setScalar(.008+b(E,8)*.022)}))),e.dibujo==="macro"&&A.push(Un(90,y,zi("#ffd9a0",1.3),(S,E,M,w)=>{S.position.set(w.x+(b(E,4)-.5)*6+st(M*.4+E)*.2,.2+(b(E,5)*3+M*.12)%3,w.z+(b(E,7)-.5)*4),S.scale.setScalar(.004+b(E,8)*.012)})),this.e=A,A.forEach(S=>r.add(S.o)),this.ond=[],this.viento=[],r.traverse(S=>{S.userData.ond!=null&&this.ond.push([S,S.rotation.clone()]),S.userData.viento&&this.viento.push(S.userData.viento)}),this.marco=mp(e),this.marco&&r.add(this.marco.g),this.planos(i)}planos(e){let t=this.m,i=this.D,s=this.gente[0]?.q,r=t.camara;if(!r.length){let o=t.encima?Math.max(1,Math.round(i/4)):Math.max(1,Math.round(i/(t.dibujo==="barrio"&&t.compas?1.35:1.8))),a=t.semilla,l=s?.hace,c=t.encima?["medio","orbita","lateral"]:!s&&t.cosas[0]?.cosa==="numero"?["medio","orbita","bajo"]:!s&&t.cosas[0]?.cosa==="corte"?["medio"]:!s&&t.cosas[0]?.cosa==="despiece"?["medio","orbita"]:!s&&t.cosas[0]?.cosa==="pierna"?["detalle","detalle"]:t.cosas.some(u=>u.etiqueta||["corte","despiece"].includes(u.cosa))?["medio","medio","bajo"]:t.cosas.some(u=>u.cosa==="numero")?["medio","bajo","general"]:s?["camina","corre"].includes(l)?["seguir","bajo","espalda","primer-plano","lateral"]:l==="trepa"?["bajo","medio","dron"]:l==="mira-arriba"?[t.cosas.some(u=>u.texto)?"general":"espalda","primer-plano","bajo"]:l==="duerme"?["dron","orbita","general"]:["medio","primer-plano","bajo","general","orbita"]:["orbita","detalle","bajo","general","lateral"];r=[...Array(o)].map((u,h)=>c[(h+a)%c.length]),!a&&!t.encima&&t.cosas[0]?.cosa!=="pierna"&&(r[0]="zambullida"),t.pasa.some(u=>u.que==="explosion"||u.que==="confeti")&&o>1&&(r[o-1]="general")}t.cielo==="mar"&&!t.camara.length&&(r=r.map((o,a)=>a?{dron:"general",cenital:"bajo",orbita:"bajo",zambullida:"general"}[o]??o:"general")),t.gris&&(r=[r[0]==="zambullida"?"medio":r[0]]),this.L=r,this.asp=e}pon(e,t){let i=this.D,s=this.m,r=s.lugar==="mar";for(let R of this.viento)R.value=e;for(let[R,L]of this.ond){let D=R.userData.ond;R.rotation.z=L.z+.07*st(e*1.9+D*1.3),R.rotation.x=L.x+.05*st(e*1.5+D)}let o=this.st;o.nubes&&(o.nubes.position.x=e*.35),o.gira&&(o.gira.rotation.y=e*.05),o.cuelga&&(o.cuelga.rotation.z=.05*st(e*1.4)),o.coches?.forEach((R,L)=>{let D=R.userData.va;R.position.set(D.x,.02,((D.z0+D.v*e-14)%78-78)%78+10),Math.abs(R.position.x-(this.gente[0]?.x??99))<1.7&&(R.position.z-=22),lc(R,e,Math.abs(D.v)*e)}),o.peces?.forEach(R=>{let L=R.userData.nada,D=e*L.v+L.f;R.position.set(Wn(D)*L.r,L.y+.2*st(e+L.f),-3.5+st(D)*L.r*.6),R.rotation.y=-D,lc(R,e+L.f)}),this.st.g.children.forEach(R=>{R.userData.rueda&&R.rotation.set(e*R.userData.rueda,e*.3,0),R.userData.espuma&&(R.position.z=-5.6+.7*st(e*.8))}),o.balsa&&(o.balsa.position.y=_s(0,0,e)+.1,o.balsa.rotation.set((_s(0,1,e)-_s(0,-1,e))*.4,0,(_s(1,0,e)-_s(-1,0,e))*.4));for(let R of this.vecinos??[]){let L=R.p.pon(e+R.f,i);R.an&&(R.w.position.z=R.z+R.an*(L-R.f*1.35))}this.techo?.pon(e);let a=Cp(s.compas,e)[0];for(let R of this.vecinos??[])R.w.position.y=a*.16;let l=new O,c=9,u=-9,h=0,d=0;for(let R of this.gente){let L=R.p.pon(this.G.tm(e),i)*R.fre,D=R.x+R.dir[0]*(L-R.tot/2),B=R.z+R.dir[1]*(L-R.tot/2);if(R.w.position.set(D,R.y+(r?_s(D,B,e)+.2:0)+a*.16*(R.q.talla??1),B),Math.abs(R.z)<3||this.gente.length<2){l.x+=D,l.z+=B,l.y+=R.w.position.y+(R.q.hace==="trepa"?e*.75:R.q.hace==="cae"?1.4:R.q.hace==="flota"?.7:0);let z=s.dibujo==="inflado"?.72:.55;c=Math.min(c,D-z),u=Math.max(u,D+z),h=Math.max(h,R.p.alto*(R.q.hace==="duerme"?.7:1)),d++}}for(let R of this.cosas){let L=R.o,D=e-(L.cuando??(R.mueve==="crece"||R.mueve==="balancea"?.08+R.i*.16:0)),B=R.w,z=R.g,G=L.tam,V=0,q=0,ue=0,Pe=D;if((L.cuando!=null||R.mueve==="crece"||R.mueve==="balancea")&&(G*=Math.max(1e-4,cv(D/.8))),R.mueve==="gira")z.rotation.y=e*1.3;else if(R.mueve==="balancea")z.rotation.y=.5*st(e*1.3+R.i),V=.06+.06*st(e*2+R.i);else if(R.mueve==="flota")V=.35+.16*st(e*1.6+R.i),z.rotation.y=.4*st(e*.8+R.i);else if(R.mueve==="late")G*=1+.12*Math.max(0,st(e*7))**3;else if(R.mueve==="tiembla")q=.025*st(e*61),z.rotation.z=.03*st(e*53);else if(R.mueve==="rebota")V=1.1*Math.abs(st(e*3.4+R.i));else if(R.mueve==="cae"){let J=6-9*Math.max(0,D)**2;V=J>0?J:.35*Math.abs(st((D-.816)*6))*Math.exp(-(D-.816)*3.5),z.rotation.x=J>0?J*.22:0}else if(R.mueve==="pasa"){let J=13/i;q=-6.5+J*e-L.en[0],Pe=Math.abs(J)*e,B.rotation.y=Gi/2,L.cosa==="avion"&&(V=1.6+.1*st(e*2))}else if(R.mueve==="sube"){let J=Math.max(0,e-.35);V=J*J*1.4,q=J<.6?.015*st(e*70):0}else R.mueve==="se-abre"&&!z.abre&&z.children.forEach((J,fe)=>{J.userData.p0??=J.position.clone(),J.position.copy(J.userData.p0).add(new O((fe%3-1)*.5,.18*fe,fe%2*.4).multiplyScalar(Xo((D-.4)/1.2)))});z.abre&&(z.abre.rotation.x=R.mueve==="quieto"?0:-1.9*Hr((D-.5)/.7)),r&&(L.cosa==="barco"||R.mueve!=="pasa")&&(V+=_s(L.en[0]+q,L.en[1],e)),B.position.set(L.en[0]+q,(L.en[2]??0)+V,L.en[1]+ue),B.scale.setScalar(G),L.cosa==="barco"&&(B.rotation.z=.07*st(e*1.2)),z.llama&&(z.llama.visible=R.mueve==="sube"||R.mueve==="pasa"||R.mueve==="flota"),z.anima&&(z.anima(e,i),R.alto=z.alto*L.tam),lc(z,e+R.i,L.cosa==="coche"&&R.mueve!=="pasa"?0:Pe),this.gente.length?Math.abs(L.en[1])<2.2&&(R.ancho<2.6||["numero","corte","despiece"].includes(L.cosa))&&R.mueve!=="pasa"&&(c=Math.min(c,B.position.x-R.ancho/2),u=Math.max(u,B.position.x+R.ancho/2),z.anima&&(h=Math.max(h,R.alto))):(l.x+=B.position.x,l.z+=B.position.z,l.y+=Math.min(V,R.mueve==="cae"?0:99)*(R.mueve==="rebota"?.3:1),c=Math.min(c,B.position.x-R.ancho/2),u=Math.max(u,B.position.x+R.ancho/2),h=Math.max(h,R.alto),d++)}if(d)l.multiplyScalar(1/d);else{let R=this.cosas[0];h=2,u=R?.o.cosa==="numero"?(h=Math.max(1.4,R.alto),R.ancho/2+.15):1,c=-u}s.globo&&(h*=1.55);for(let R of this.e)R.pon(e,l);let f=this.L.length,p=this.asp<1?46:36,x=Math.tan(p*Gi/360),g=(R,L)=>{let D=this.L[R],B=cc(L,Xo(L),.3),z=h/2/x*1.12,G=Math.max(l.x-c,u-l.x,.4)/(x*this.asp),V=["primer-plano","detalle"].includes(D),q=Math.max(z,V?0:G)*fv[D]*(s.encima?this.asp<1.05?1.62:1.4:1)+(this.gente.length?0:Math.max(0,...this.cosas.map(He=>He.hondo))),ue=h,Pe=this.gente[V?R%Math.max(1,this.gente.length):0],J=V&&Pe?Pe.w.position.clone():l.clone(),fe=Pe?.dir??[0,1],be=(s.semilla+R)%2?-1:1;V&&Pe&&(J.y=l.y);let qe=J.clone(),he=J.clone(),Ae=He=>{qe.y+=He*ue*(s.globo?.84:1)},Wt=this.gente.some(He=>He.tot>0),et=s.cielo==="mar";if(D==="general")Ae(et?1.45:.62),he.add(new O(be*(1-B*.7)*q*.3,ue*(et?.34:.9-.2*B),q*(1.06-.14*B)));else if(D==="medio")Ae(.6),he.add(new O(be*q*(.24-.16*B),ue*.74,q*(1.05-.15*B)));else if(V){Ae(Pe?.8:.55);let He=Math.atan2(fe[0],fe[1])*(Pe?.75:0)+be*(.3-.16*B),ft=Math.max(q,.95)*(1.08-.16*B);he.add(new O(st(He)*ft,ue*(Pe?.84:.62),Wn(He)*ft))}else if(D==="bajo")Ae(et?1.02:.66),he.add(new O(be*q*(.42-.3*B),ue*.13,q*(.98-.08*B)));else if(D==="orbita"){Ae(.55);let He=be*(-.62+1.24*B);he.add(new O(st(He)*q,ue*(.8+.15*B),Wn(He)*q))}else if(D==="dron")Ae(.3),he.add(new O(be*q*.3*(1-B),q*(.5+.22*B),q*(.86+.12*B)));else if(D==="cenital")Ae(.2),he.add(new O(.01,q*(1.05-.2*B),q*.32));else if(D==="espalda")he.add(new O(-fe[0]*q+be*.45,ue*1.05,-fe[1]*q)),qe.add(new O(fe[0]*5,ue*(Pe?.q.hace==="mira-arriba"?1.6:.62),fe[1]*5));else if(D==="seguir"){Ae(.6);let He=Math.atan2(fe[0],fe[1])*.72+be*.34;he.add(new O(st(He)*q,ue*(.72+.06*B),Wn(He)*q))}else if(D==="zambullida"){Ae(.62);let He=1-Hr(L*1.25),ft=this.st.dentro?.55:1;he.add(new O(be*He*5*ft,ue*.8+He*8*ft,q+He*13*ft))}else if(D==="revelar"){Ae(.62);let He=cc(.32,1.25,Xo(L));he.add(new O(be*.3,ue*(.75+.7*B),q*He))}else Ae(.58),he.add(new O(be*q*(.62-1.24*B),ue*.68,q*.95));return this.st.dentro?(he.x=ki(he.x,-3.4,3.4),he.z=ki(he.z,-2.8,8),he.y=Math.min(he.y,D==="zambullida"||D==="dron"||D==="cenital"?9:4)):["pueblo","ciudad"].includes(s.lugar)&&he.y<6&&(he.x=ki(he.x,-3.2,3.2)),he.y=Math.max(he.y,r?.7:["campo","bosque"].includes(s.lugar)?.62:.16),D==="espalda"&&Pe&&this.st.dentro&&(he.z=Math.max(he.z,-2.6)),{p:he,a:qe,P:J,q:D}},m=R=>{let L=ki(R/i)*f,D=Math.min(f-1,Math.floor(L)),B=g(D,L-D),z=Math.min(.42,.3*i/f)*f/i,G=Math.round(L);if(G<1||G>=f||Math.abs(L-G)>=z)return B;let V=[G-1,G].map(Ae=>Ae===D?B:g(Ae,L-Ae)),q=Xo((L-G+z)/(2*z)),ue=V.map(Ae=>Ae.p.clone().sub(Ae.P)),Pe=ue.map(Ae=>Math.atan2(Ae.x,Ae.z)),J=Math.atan2(st(Pe[1]-Pe[0]),Wn(Pe[1]-Pe[0]));if(Math.abs(J)>1.9||V.some(Ae=>Ae.q==="espalda"))return B;let fe=ue.map(Ae=>Math.hypot(Ae.x,Ae.z)),be=fe[0]**(1-q)*fe[1]**q,qe=Pe[0]+J*q,he=V[0].P.clone().lerp(V[1].P,q);return{P:he,a:V[0].a.clone().lerp(V[1].a,q),p:he.clone().add(new O(st(qe)*be,cc(ue[0].y,ue[1].y,q),Wn(qe)*be)),q:V[q<.5?0:1].q,mezcla:[V[0].q,V[1].q,q]}},_=({p:R,a:L},D)=>{let[B,z]=s.enlace??[];for(let[G,V]of[[z,D>i-.28?((D-i+.28)/.28)**2.4:0],[B,D<.4?-((1-D/.4)**2.6):0]]){if(!V||!G||G==="corte")continue;let q=L.clone().sub(R);if(G==="empuje")R.addScaledVector(q,V>0?.62*V:.75*V);else{let ue=G==="sube"?0:G==="derecha"?-1.05:1.05;ue?q.applyAxisAngle(wp,ue*V):q.applyAxisAngle(new O().crossVectors(q,wp).normalize(),.75*V),L.copy(R).add(q)}}},A=0,y=({p:R,a:L},D)=>{let B=.012;A=0;let z=Cp(s.compas,D)[1];z&&(R.lerp(L,.13*z),B+=.035*z);for(let V of s.pasa){let q=D-V.cuando;q>=0&&(V.que==="temblor"&&(B+=.13*Math.exp(-q*1.4)),V.que==="explosion"&&(B+=.3*Math.exp(-q*3),A=Math.max(A,.85*Math.exp(-q*9))),V.que==="destello"&&(A=Math.max(A,Math.exp(-q*6))),V.que==="rayo"&&(A=Math.max(A,.75*Math.exp(-q*8)+.5*Math.exp(-Math.abs(q-.22)*26))))}let G=B>.03?31:1.3;R.x+=B*st(D*G),R.y+=B*st(D*G*1.3+1),L.x+=B*.6*st(D*G*.9+2),L.y+=B*.5*st(D*G*1.1)},T=R=>{if(s.gris)return{...g(0,.5),mezcla:null};let L=m(R);return y(L,R),this.G.L.length&&yp(this.G,R,L,D=>this.punto(D),D=>{let B=this.gente[D.de];return B&&new O(B.w.position.x+B.dir[0]*1.32,B.p.alto*.86,B.w.position.z+B.dir[1]*1.32)},D=>{let B=this.gente[D.v],z=this.gente[D.de];if(!B)return this.punto(D);let G=B.w.position.clone(),V=z?G.clone().sub(z.w.position).setY(0).normalize():new O(-B.dir[0],0,-B.dir[1]);return G.addScaledVector(V,.55).setY(G.y+.45)}),_(L,R),this.st.dentro&&(L.p.x=ki(L.p.x,-3.4,3.4),L.p.z=Math.min(L.p.z,8)),r||(L.p.y=Math.max(L.p.y,.12)),L},b=({p:R,a:L})=>{let D=this.sc.fog;D&&s.lugar==="pueblo"&&s.clima!=="niebla"&&(this.fo_??=D.density,D.density=this.fo_*Math.min(1,Math.max(.3,11/R.distanceTo(L)))),t.position.copy(R),t.up.set(0,1,0),t.lookAt(L)},{p:v,a:S,P:E,q:M,mezcla:w}=T(e),C=T(e-.016),F=h;this.vista=()=>{b(C),t.updateMatrixWorld();let R=t.projectionMatrix.clone().multiply(t.matrixWorldInverse);return b({p:v,a:S}),t.updateMatrixWorld(),R};for(let R of this.gente)if(R.p.plano){let L=Math.atan2(v.x-R.w.position.x,v.z-R.w.position.z),D=st(L)*R.dir[0]+Wn(L)*R.dir[1]<-.5;R.p.g.rotation.order="YXZ",R.p.g.rotation.y=L+(D?Gi:0)-R.w.rotation.y}if(this.prisa=Math.max(v.distanceTo(C.p)/Math.max(.6,v.distanceTo(E)),S.clone().sub(v).angleTo(C.a.clone().sub(C.p))),t.fov=p,t.aspect=this.asp,b({p:v,a:S}),s.encima){let R=1e3*this.asp;this.asp>1.05?t.setViewOffset(R,1e3,-.235*R,0,R,1e3):t.setViewOffset(R,1e3,0,-240,R,1e3)}else t.clearViewOffset();return t.near=.08,t.far=260,t.updateProjectionMatrix(),this.marco?.pon(t,e),this.cu.position.copy(v),this.relleno&&(this.relleno.position.copy(v).setY(v.y+.6),this.relleno.target.position.copy(S)),this.sol.position.set(l.x+this.lp[0],this.lp[1],l.z+this.lp[2]),this.sol.target.position.set(l.x,0,l.z),{foco:v.distanceTo(E.clone().setY(E.y+F*.6)),nitido:s.dibujo==="cine"||s.dibujo==="macro"?1:s.dibujo==="realista"?.55:(w?cc(ah[w[0]]??.15,ah[w[1]]??.15,w[2]):ah[M]??.15)*.85,destello:A}}punto(e){let t=this.gente[e.que==="cristal"?e.de:e.v],i=t?.w.position??this.cosas[0]?.w.position??new O(0,1,0),s=this.gente[e.de]?.w.position;if(!t)return i.clone().setY(i.y+.8);let r=i.clone();if(r.y+=t.p.alto*(e.zona==="cuerpo"?.56:.85),e.que==="cristal")return r;let o=s?s.clone().sub(i).setY(0).normalize():new O(t.dir[0],0,t.dir[1]);return r.addScaledVector(o,.17)}radio(e){for(let t of this.G.L){if(t.que!=="radiografia")continue;let i=this.gente[t.v];if(!i?.p.e)continue;let s=e-t.cuando,r=s>-.02&&s<t.h+t.l+.06;if(i.hueso||(i.hueso=Mp(i.p.e,i.p.K),i.azul=new tn({color:"#0f4fc4"})),r!==!!i.radio&&(i.radio=r,i.p.g.traverse(o=>{!o.isMesh||o.userData.hueso||(r?(o.userData.suyo=o.material,o.material=i.azul,(o.userData.suyo.transparent||o.userData.bulto)&&(o.userData.veia=o.visible,o.visible=!1)):o.userData.suyo&&(o.material=o.userData.suyo,o.userData.veia!=null&&(o.visible=o.userData.veia),delete o.userData.suyo,delete o.userData.veia))})),i.hueso(r,t.zona,e),r)break}}fuera(){this.env?.dispose(),this.sc.traverse(e=>{e.geometry?.dispose(),e.dispose?.();for(let t of[e.material].flat())t?.dispose()})}},fh=class{constructor(){let e=this.r=new Ql({canvas:new OffscreenCanvas(16,16),antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Bs,e.outputColorSpace=Cs,e.toneMapping=ci;let t=this.pm=new Lr(e);this.amb=t.fromScene(new nc,.04).texture,this.cam=new Pn,this.ya=new Map,this.sq=new ls,this.qc=new Os(-1,1,1,-1,0,1),this.tri=new Je(new Pt(2,2)),this.tri.frustumCulled=!1,this.sq.add(this.tri);let i=(s,r)=>new zn({vertexShader:dv,fragmentShader:s,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(r).map(([o,a])=>[o,{value:a}]))});this.mb=i(pv,{a:null,d:new se,corte:0}),this.mf=i(gv,{a:null,b:null,g:null,n:null,z:null,px:new se,modo:0,quieto:1,foco:5,nitido:0,cerca:.08,lejos:260,exp_:1,t:0,destello:0,impacto:0,rayos:0,gris:0,bloom:.5,luzc:new ve("#fffdf4")}),this.mn=new Sr,this.me=i(mv,{a:null,z:null,inv:new Rt,antes:new Rt})}medida(e,t){if(this.W===e&&this.H===t)return;this.W=e,this.H=t,this.r.setSize(e,t,!1);for(let r of["A","N","E","b1","b2","g1","g2"])this[r]?.dispose();let i={type:Jn};this.A=new hn(e,t,{...i,samples:4,depthTexture:new bi(e,t,$n)}),this.N=new hn(e,t,{samples:4}),this.E=new hn(e,t,i);let s=r=>[Math.max(8,e/r|0),Math.max(8,t/r|0)];this.b1=new hn(...s(5),i),this.b2=new hn(...s(5),i),this.g1=new hn(...s(2.5),i),this.g2=new hn(...s(2.5),i)}pasa(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.sq,this.qc)}pinta(e,t,i,s){let r=s.width,o=s.height,a=JSON.stringify([e,t,+(r/o).toFixed(3)]);this.medida(r,o);let l=this.ya.get(a);if(l)this.ya.delete(a);else{if(l=new hh(e,t,r/o),l.sc.environment=this.amb,bv(l.sc,e.dibujo,e.hora==="noche"||e.clima==="lluvia"||l.st.dentro,!!l.st.dentro),e.dibujo==="realista"&&!l.st.estudio){for(let y of l.gente)y.w.visible=!1;l.env=this.pm.fromScene(l.sc,.012,.1,200,{position:new O(0,1.4,1)});for(let y of l.gente)y.w.visible=!0;l.sc.environment=l.env.texture,l.sc.environmentIntensity=l.st.dentro?.9:.8}if(this.ya.size>9){let[y,T]=this.ya.entries().next().value;T.fuera(),this.ya.delete(y)}}this.ya.set(a,l);let c=this.r,u=l.pon(lh[e.dibujo]?Math.floor(ki(i,0,t)*lh[e.dibujo]+.001)/lh[e.dibujo]:ki(i,0,t),this.cam),h=(l.radio(i),xv[e.dibujo]??0),d=this.mf.uniforms,f=bp(l.G,i),p=vv.includes(h);if(c.setClearColor("#000000",1),c.setRenderTarget(this.A),c.render(l.sc,this.cam),p){let y=[];l.sc.traverse(b=>{b.visible&&(b.userData.hierba||b.userData.adorno||b.userData.cielo)&&(b.visible=!1,y.push(b))});let T=l.sc.fog;l.sc.fog=null,l.sc.overrideMaterial=h===22?this.mf_??=new Sr({flatShading:!0}):this.mn,c.shadowMap.autoUpdate=!1,c.setRenderTarget(this.N),c.render(l.sc,this.cam),c.shadowMap.autoUpdate=!0,l.sc.overrideMaterial=null,l.sc.fog=T,y.forEach(b=>{b.visible=!0})}let x=this.mb.uniforms,g=(y,T,b,v,S)=>{x.a.value=y.texture,x.corte.value=v,x.d.value.set(S/T.width,0),this.pasa(this.mb,T),x.a.value=T.texture,x.corte.value=0,x.d.value.set(0,S/T.height),this.pasa(this.mb,b)},m=this.A,_=l.prisa;if(_>.0025){let y=this.me.uniforms;y.antes.value.copy(l.vista()),y.inv.value.copy(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse).invert(),y.a.value=this.A.texture,y.z.value=this.A.depthTexture,this.pasa(this.me,m=this.E)}d.quieto.value=1-Xo((_-.01)/.05),g(m,this.b1,this.b2,1.7,1.5),g(m,this.g1,this.g2,0,.95),d.a.value=m.texture,d.z.value=this.A.depthTexture,d.b.value=this.b2.texture,d.g.value=this.g2.texture,d.n.value=this.N.texture,d.px.value.set(1/r,1/o),d.modo.value=h,d.foco.value=u.foco,d.nitido.value=e.encima?.7:u.nitido,d.t.value=i,d.destello.value=u.destello,d.impacto.value=f.impacto,d.rayos.value=f.rayos,d.gris.value=e.gris?.94:0,d.exp_.value=(hv[e.hora]??1)*(l.st.dentro?.95:l.st.dura||l.st.estudio?.8:1)*(e.hora==="noche"?1.75:.8),d.bloom.value=e.hora==="noche"||l.st.colorLuz?.6:.24,this.pasa(this.mf,null);let A=s.getContext("2d");A.drawImage(c.domElement,0,0),hp(A,r,o,i,t,e,l,this.cam),l.G.L.length&&Sp(A,r,o,i,l.G,y=>{if(y.que==="cristal")return[.5,.43];let T=l.punto(y).project(this.cam);return T.z<1&&[T.x*.5+.5,.5-T.y*.5]},["goma","archivo","grabado","sombras"].includes(e.dibujo))}},Tv,cM=()=>Tv??=new fh;export{fh as Mundo,cM as motor};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
