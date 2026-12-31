var uf=0,Kc=1,hf=2;var zs=1,ff=2,Er=3,gs=0,mn=1,Ut=2,Gs=0,Cr=1,Eo=2,Qc=3,eu=4,df=5;var ks=100,pf=101,mf=102,gf=103,xf=104,vf=200,_f=201,yf=202,bf=203,tu=204,nu=205,Mf=206,Sf=207,Tf=208,wf=209,Af=210,Ef=211,Cf=212,Rf=213,Pf=214,Ea=0,Ca=1,Ra=2,mr=3,Pa=4,Ia=5,La=6,Da=7,ul=0,If=1,Lf=2,ui=0,iu=1,su=2,ru=3,ou=4,au=5,lu=6,cu=7;var uu=300,$i=301,xs=302,Co=303,Ro=304,Ln=1e3,Ii=1001,Na=1002,Jt=1003,hl=1004;var hu=1005;var On=1006,Df=1007;var Vs=1008;var kn=1009,fu=1010,du=1011,Rr=1012,fl=1013,$n=1014,Vn=1015,Jn=1016,dl=1017,pl=1018,Hs=1020,pu=35902,mu=35899,gu=1021,xu=1022,wi=1023,Di=1026,Fi=1027,ml=1028,gl=1029,vs=1030,xl=1031;var vl=1033,Po=33776,Io=33777,Lo=33778,Do=33779,_l=35840,yl=35841,bl=35842,Ml=35843,Sl=36196,Tl=37492,wl=37496,Al=37488,El=37489,No=37490,Cl=37491,Rl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,Gl=37819,kl=37820,Vl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Uo=36285,Zl=36286;var no=2300,Ua=2301,wa=2302,kc=2303,Vc=2400,Hc=2401,Wc=2402;var Nf=3200;var Pr=0,Uf=1,Ji="",Lt="srgb",Ps="srgb-linear",io="linear",Gt="srgb";var Aa=7680;var Ff=519,Of=512,Bf=513,zf=514,vu=515,Gf=516,kf=517,_u=518,yu=519,Vf=35044;var bu="300 es",si=2e3,gr=2001;function Np(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);function Fp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function so(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hf(){let n=so("canvas");return n.style.display="block",n}var wh={},xr=null;function Mu(...n){let e="THREE."+n.shift();xr?xr("log",e,...n):console.log(e,...n)}function Wf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=Wf(n);let e="THREE."+n.shift();if(xr)xr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=Wf(n);let e="THREE."+n.shift();if(xr)xr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ri(...n){let e=n.join(" ");e in wh||(wh[e]=!0,tt(...n))}function Xf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var qf={[Ea]:Ea,[Ra]:La,[Pa]:Pa,[mr]:Ia,[Ca]:Ca,[La]:Ra,[Da]:Da,[Ia]:mr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dc=Math.PI/180,Fa=180/Math.PI;function Ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function Op(n,e){return(n%e+e)%e}function pc(n,e,t){return(1-t)*n+t*e}function $l(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Su(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function zp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);m=Math.sin(m*_)/A,a=Math.sin(a*_)/A,l=l*m+d*a,c=c*m+f*a,u=u*m+p*a,h=h*m+x*a}else{l=l*m+d*a,c=c*m+f*a,u=u*m+p*a,h=h*m+x*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new O,Ah=new oi,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],A=s[4],b=s[7],w=s[2],y=s[5],v=s[8];return r[0]=o*x+a*_+l*w,r[3]=o*g+a*A+l*y,r[6]=o*m+a*b+l*v,r[1]=c*x+u*_+h*w,r[4]=c*g+u*A+h*y,r[7]=c*m+u*b+h*v,r[2]=d*x+f*_+p*w,r[5]=d*g+f*A+p*y,r[8]=d*m+f*b+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gc=new ct,Eh=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let n={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ps]:{primaries:e,whitePoint:i,transfer:io,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var At=Gp();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var er,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{er===void 0&&(er=so("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=er}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kp=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xc(s[o].image)):r.push(xc(s[o]))}else r=xc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Vp=0,vc=new O,Bn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=On,o=Vs,a=wi,l=kn,c=n.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Ir(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=uu;Bn.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(f+1)/2,w=(m+1)/2,y=(u+d)/4,v=(h+x)/4,M=(p+g)/4;return A>b&&A>w?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=y/i,r=v/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=y/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=M/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Ba{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ro=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ct=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,x,g)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),o=1/tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hp,e,Wp)}lookAt(e,t,i){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),rs.crossVectors(i,Xn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),rs.crossVectors(i,Xn)),rs.normalize(),$o.crossVectors(Xn,rs),s[0]=rs.x,s[4]=$o.x,s[8]=Xn.x,s[1]=rs.y,s[5]=$o.y,s[9]=Xn.y,s[2]=rs.z,s[6]=$o.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],A=i[7],b=i[11],w=i[15],y=s[0],v=s[4],M=s[8],R=s[12],S=s[1],T=s[5],P=s[9],C=s[13],U=s[2],L=s[6],F=s[10],G=s[14],B=s[3],z=s[7],W=s[11],ee=s[15];return r[0]=o*y+a*S+l*U+c*B,r[4]=o*v+a*T+l*L+c*z,r[8]=o*M+a*P+l*F+c*W,r[12]=o*R+a*C+l*G+c*ee,r[1]=u*y+h*S+d*U+f*B,r[5]=u*v+h*T+d*L+f*z,r[9]=u*M+h*P+d*F+f*W,r[13]=u*R+h*C+d*G+f*ee,r[2]=p*y+x*S+g*U+m*B,r[6]=p*v+x*T+g*L+m*z,r[10]=p*M+x*P+g*F+m*W,r[14]=p*R+x*C+g*G+m*ee,r[3]=_*y+A*S+b*U+w*B,r[7]=_*v+A*T+b*L+w*z,r[11]=_*M+A*P+b*F+w*W,r[15]=_*R+A*C+b*G+w*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*f-c*d,A=a*f-c*h,b=a*d-l*h,w=o*f-c*u,y=o*d-l*u,v=o*h-a*u;return t*(x*_-g*A+m*b)-i*(p*_-g*w+m*y)+s*(p*A-x*w+m*v)-r*(p*b-x*y+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*a-i*o,A=t*l-s*o,b=t*c-r*o,w=i*l-s*a,y=i*c-r*a,v=s*c-r*l,M=u*x-h*p,R=u*g-d*p,S=u*m-f*p,T=h*g-d*x,P=h*m-f*x,C=d*m-f*g,U=_*C-A*P+b*T+w*S-y*R+v*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/U;return e[0]=(a*C-l*P+c*T)*L,e[1]=(s*P-i*C-r*T)*L,e[2]=(x*v-g*y+m*w)*L,e[3]=(d*y-h*v-f*w)*L,e[4]=(l*S-o*C-c*R)*L,e[5]=(t*C-s*S+r*R)*L,e[6]=(g*b-p*v-m*A)*L,e[7]=(u*v-d*b+f*A)*L,e[8]=(o*P-a*S+c*M)*L,e[9]=(i*S-t*P-r*M)*L,e[10]=(p*y-x*b+m*_)*L,e[11]=(h*b-u*y-f*_)*L,e[12]=(a*R-o*T-l*M)*L,e[13]=(t*T-i*R+s*M)*L,e[14]=(x*A-p*w-g*_)*L,e[15]=(u*w-h*A+d*_)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,g=o*h,m=a*h,_=l*c,A=l*u,b=l*h,w=i.x,y=i.y,v=i.z;return s[0]=(1-(x+m))*w,s[1]=(f+b)*w,s[2]=(p-A)*w,s[3]=0,s[4]=(f-b)*y,s[5]=(1-(d+m))*y,s[6]=(g+_)*y,s[7]=0,s[8]=(p+A)*v,s[9]=(g-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=tr.set(s[0],s[1],s[2]).length(),a=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,u=1/a,h=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,t.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=si,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===si)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===gr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=si,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===si)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===gr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},tr=new O,xi=new Ct,Hp=new O(0,0,0),Wp=new O(1,1,1),rs=new O,$o=new O,Xn=new O,Rh=new Ct,Ph=new oi,Ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Ih=new O,nr=new oi,ki=new Ct,Jo=new O,qr=new O,qp=new O,Yp=new oi,Lh=new O(1,0,0),Dh=new O(0,1,0),Nh=new O(0,0,1),Uh={type:"added"},Zp={type:"removed"},ir={type:"childadded",child:null},_c={type:"childremoved",child:null},yc=!0,bc=!0,jt=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Ui,i=new oi,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ct}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jo.copy(e):Jo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(qr,Jo,this.up):ki.lookAt(Jo,qr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(ki),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),ir.child=e,this.dispatchEvent(ir),ir.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=e}};jt.DEFAULT_UP=new O(0,1,0);var Y=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Y,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Y,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Y,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($p)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Y;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Mc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=Op(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Mc(o,r,e+1/3),this.g=Mc(o,r,e),this.b=Mc(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=Yf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return At.workingToColorSpace(Rn.copy(this),e),Math.round(gt(Rn.r*255,0,255))*65536+Math.round(gt(Rn.g*255,0,255))*256+Math.round(gt(Rn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Rn.copy(this),t);let i=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Lt){At.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,i=Rn.g,s=Rn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(ws),vi.s===0&&(vi.h=ws.h),ws.s===0&&(ws.h=vi.h);let i=pc(vi.h,ws.h,t),s=pc(vi.s,ws.s,t),r=pc(vi.l,ws.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new xe;xe.NAMES=Yf;var yr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var cs=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new O,Vi=new O,Sc=new O,Hi=new O,sr=new O,rr=new O,Fh=new O,Tc=new O,wc=new O,Ac=new O,Ec=new Yt,Cc=new Yt,Rc=new Yt,ao=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),Vi.subVectors(i,t),Sc.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(Vi),l=_i.dot(Sc),c=Vi.dot(Vi),u=Vi.dot(Sc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ec.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),Ec.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,i),Rc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ec,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),Vi.subVectors(e,t),_i.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),_i.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,i),rr.subVectors(r,i),Tc.subVectors(e,i);let l=sr.dot(Tc),c=rr.dot(Tc);if(l<=0&&c<=0)return t.copy(i);wc.subVectors(e,s);let u=sr.dot(wc),h=rr.dot(wc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(sr,o);Ac.subVectors(e,r);let f=sr.dot(Ac),p=rr.dot(Ac);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(rr,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Fh.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Fh,a);let m=1/(g+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(sr,o).addScaledVector(rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Yr),Ko.subVectors(this.max,Yr),or.subVectors(e.a,Yr),ar.subVectors(e.b,Yr),lr.subVectors(e.c,Yr),!Pc(Jp,or,ar,lr,Ko)))return!1;os.subVectors(ar,or),as.subVectors(lr,ar),As.subVectors(or,lr);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-As.z,As.y,os.z,0,-os.x,as.z,0,-as.x,As.z,0,-As.x,-os.y,os.x,0,-as.y,as.x,0,-As.y,As.x,0];return Pc(t,or,ar,lr,Ko)?(Qo.crossVectors(os,as),t=[Qo.x,Qo.y,Qo.z],Pc(t,or,ar,lr,Ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new O,new O,new O,new O,new O,new O,new O,new O],yi=new O,jo=new ai,or=new O,ar=new O,lr=new O,os=new O,as=new O,As=new O,Yr=new O,Ko=new O,Qo=new O,Es=new O,Jp=[1,0,0,0,1,0,0,0,1];function Pc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Es.fromArray(n,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),u=i.dot(Es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var xn=new O,ea=new se,jp=0,In=class extends Ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vf,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?Su(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zp(e,this.array)}};var Is=class extends In{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ls=class extends In{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ze=class extends In{constructor(e,t,i){super(new Float32Array(e),t,i)}},Kp=new ai,Zr=new O,Ic=new O,Yi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Ic)),this.expandByPoint(Zr.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qp=0,ii=new Ct,Lc=new jt,cr=new O,qn=new ai,$r=new ai,Ri=new O,ta=new O,na=new O,Ht=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Np(e)?Ls:Is)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(ta.addVectors(this.boundingBox.min,qn.min),na.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(ta),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(ta.addVectors(qn.min,$r.min),na.addVectors(qn.max,$r.max),qn.expandByPoint(ta),qn.expandByPoint(na)):(qn.expandByPoint($r.min),qn.expandByPoint($r.max))}qn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ri.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(e,c),Ri.add(cr)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new O,l[R]=new O;let u=new O,h=new O,d=new O,f=new se,p=new se,x=new se,g=new O,m=new O;function _(R,S,T){c[R]=c[S]=c[T]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,T),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,T),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),a[R].add(g),a[S].add(g),a[T].add(g),l[R].add(m),l[S].add(m),l[T].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let R=0,S=A.length;R<S;++R){let T=A[R],P=T.start,C=T.count;for(let U=P,L=Math.min(e.count,P+C);U<L;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new O,w=new O,y=new O,v=new O;function M(R){y.fromBufferAttribute(s,R),v.copy(y);let S=a[R];b.copy(S),b.sub(y.multiplyScalar(y.dot(S))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),w.crossVectors(v,S);let P=w.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,P)}for(let R=0,S=i.count;R<S;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new In(d,u,h)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new O,em=new O,tm=new ct,bi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Dc.subVectors(i,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tm.getNormalMatrix(e),s=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nm=0,Mi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Cr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=nu,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new O,Nc=new O,ia=new O,sa=new O,lo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nc.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),sa.copy(this.origin).sub(Nc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nc).addScaledVector(ia,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=i.x-o.x,_=i.y-o.y,A=i.z-o.z,b=Math.abs(l),w=Math.abs(c),y=Math.abs(u),v,M,R,S,T,P,C,U,L,F,G,B;if(b>=w&&b>=y?(R=l,P=h,L=p,B=m,l>=0?(v=c,M=u,S=d,T=f,C=x,U=g,F=_,G=A):(v=u,M=c,S=f,T=d,C=g,U=x,F=A,G=_)):w>=y?(R=c,P=d,L=x,B=_,c>=0?(v=u,M=l,S=f,T=h,C=g,U=p,F=A,G=m):(v=l,M=u,S=h,T=f,C=p,U=g,F=m,G=A)):(R=u,P=f,L=g,B=A,u>=0?(v=l,M=c,S=h,T=d,C=p,U=x,F=m,G=_):(v=c,M=l,S=d,T=h,C=x,U=p,F=_,G=m)),R===0)return null;let z=v/R,W=M/R,ee=1/R,he=S-z*P,_e=T-W*P,j=C-z*L,fe=U-W*L,Ie=F-z*B,be=G-W*B,ue=Ie*fe-be*j,$e=he*be-_e*Ie,yt=j*_e-fe*he;if(s){if(ue<0||$e<0||yt<0)return null}else if((ue<0||$e<0||yt<0)&&(ue>0||$e>0||yt>0))return null;let Ne=ue+$e+yt;if(Ne===0)return null;let it=ee*(ue*P+$e*L+yt*B);return(Ne>0?it<0:it>0)?null:this.at(it/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oh=new Ct,Cs=new lo,ra=new Yi,Bh=new O,oa=new O,aa=new O,la=new O,zh=new O,Gh=new O,kh=new O,ca=new se,ua=new se,ha=new se,Uc=new Yt,fa=new Yt,Vh=new O,da=new O,Xe=class extends jt{constructor(e=new Ht,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){fa.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Uc.fromBufferAttribute(o[c],t),a?fa.addScaledVector(Uc,h):fa.addScaledVector(Uc.sub(i),h))}i.add(fa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(ra.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ra,Bh)===null||Cs.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Oh.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Oh),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,w=A;b<w;b+=3){let y=a.getX(b),v=a.getX(b+1),M=a.getX(b+2);s=pa(this,m,e,i,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),A=a.getX(g+1),b=a.getX(g+2);s=pa(this,o,e,i,c,u,h,_,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,w=A;b<w;b+=3){let y=b,v=b+1,M=b+2;s=pa(this,m,e,i,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,A=g+1,b=g+2;s=pa(this,o,e,i,c,u,h,_,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function im(n,e,t,i,s,r,o,a){let l;if(e.side===mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===gs,a),l===null)return null;da.copy(a),da.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:n}}function pa(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,oa),n.getVertexAttribute("position",l,aa),n.getVertexAttribute("position",c,la);let u=im(n,e,t,i,oa,aa,la,Vh);if(u){let h=new O;ao.getBarycoord(Vh,oa,aa,la,h),s&&(n.getVertexAttribute("uv",a,ca),n.getVertexAttribute("uv",l,ua),n.getVertexAttribute("uv",c,ha),u.uv=new se().addScaledVector(ca,h.x).addScaledVector(ua,h.y).addScaledVector(ha,h.z)),r&&(n.getVertexAttribute("uv1",a,ca),n.getVertexAttribute("uv1",l,ua),n.getVertexAttribute("uv1",c,ha),u.uv1=new se().addScaledVector(ca,h.x).addScaledVector(ua,h.y).addScaledVector(ha,h.z)),o&&(n.getVertexAttribute("normal",a,zh),n.getVertexAttribute("normal",l,Gh),n.getVertexAttribute("normal",c,kh),u.normal=new O().addScaledVector(zh,h.x).addScaledVector(Gh,h.y).addScaledVector(kh,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};ao.getNormal(oa,aa,la,d.normal),u.face=d,u.barycoord=h}return u}var Ds=class extends Bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Jt,u=Jt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends In{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Ct,Hh=new Ct,ma=[],Wh=new ai,sm=new Ct,Jr=new Xe,jr=new Yi,Dn=class extends Xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),Wh.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),jr.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Hh.multiplyMatrices(i,ur),Jr.matrixWorld=Hh,Jr.raycast(e,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=r,l.object=this,t.push(l)}ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,ml,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new Yi,rm=new se(.5,.5),ga=new O,us=class{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,o=new bi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],A=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-o,f-u,m-p,w-_).normalize(),s[1].setComponents(c+o,f+u,m+p,w+_).normalize(),s[2].setComponents(c+a,f+h,m+x,w+A).normalize(),s[3].setComponents(c-a,f-h,m-x,w-A).normalize(),i)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,f-d,m-g,w-b).normalize();else if(s[4].setComponents(c-l,f-d,m-g,w-b).normalize(),t===si)s[5].setComponents(c+l,f+d,m+g,w+b).normalize();else if(t===gr)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=rm.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Ct,Ga=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var co=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ka=new O,Va=new O,qh=new Ct,Kr=new lo,xa=new Yi,Fc=new O,Yh=new O,Ha=class extends jt{constructor(e=new Ht,t=new co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ka.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ka.distanceTo(Va);e.setAttribute("lineDistance",new Ze(i,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;qh.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(qh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),A=va(this,e,Kr,l,m,_,x);A&&t.push(A)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=va(this,e,Kr,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=va(this,e,Kr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=va(this,e,Kr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function va(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(ka.fromBufferAttribute(a,s),Va.fromBufferAttribute(a,r),t.distanceSqToSegment(ka,Va,Fc,Yh)>i)return;Fc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fc);if(!(c<e.near||c>e.far))return{distance:c,point:Yh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Zh=new O,$h=new O,Wa=class extends Ha{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Zh.fromBufferAttribute(t,s),$h.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Zh.distanceTo($h);e.setAttribute("lineDistance",new Ze(i,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var uo=class extends Bn{constructor(e=[],t=$i,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},un=class extends Bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends Bn{constructor(e,t,i=$n,s,r,o,a=Jt,l=Jt,c,u=Di,h=1){if(u!==Di&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ho=class extends Si{constructor(e,t=$n,i=$i,s,r,o=Jt,a=Jt,l,c=Di){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fo=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rt=class n extends Ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2));function p(x,g,m,_,A,b,w,y,v,M,R){let S=b/v,T=w/M,P=b/2,C=w/2,U=y/2,L=v+1,F=M+1,G=0,B=0,z=new O;for(let W=0;W<F;W++){let ee=W*T-C;for(let he=0;he<L;he++){let _e=he*S-P;z[x]=_e*_,z[g]=ee*A,z[m]=U,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=y>0?1:-1,u.push(z.x,z.y,z.z),h.push(he/v),h.push(1-W/M),G+=1}}for(let W=0;W<M;W++)for(let ee=0;ee<v;ee++){let he=d+ee+L*W,_e=d+ee+L*(W+1),j=d+(ee+1)+L*(W+1),fe=d+(ee+1)+L*W;l.push(he,_e,fe),l.push(_e,j,fe),B+=6}a.addGroup(f,B,R),f+=B,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},kt=class n extends Ht{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=i*2+r,x=s+1,g=new O,m=new O;for(let _=0;_<=p;_++){let A=0,b=0,w=0,y=0;if(_<=i){let R=_/i,S=R*Math.PI/2;b=-u-e*Math.cos(S),w=e*Math.sin(S),y=-e*Math.cos(S),A=R*h}else if(_<=i+r){let R=(_-i)/r;b=-u+R*t,w=e,y=0,A=h+R*d}else{let R=(_-i-r)/i,S=R*Math.PI/2;b=u+e*Math.sin(S),w=e*Math.cos(S),y=e*Math.sin(S),A=h+d+R*h}let v=Math.max(0,Math.min(1,A/f)),M=0;_===0?M=-.5/s:_===p&&(M=.5/s);for(let R=0;R<=s;R++){let S=R/s,T=S*Math.PI*2,P=Math.sin(T),C=Math.cos(T);m.x=-w*C,m.y=b,m.z=w*P,a.push(m.x,m.y,m.z),g.set(-w*C,y,w*P),g.normalize(),l.push(g.x,g.y,g.z),c.push(S+M,v)}if(_>0){let R=(_-1)*x;for(let S=0;S<s;S++){let T=R+S,P=R+S+1,C=_*x+S,U=_*x+S+1;o.push(T,P,C),o.push(P,U,C)}}}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ti=class n extends Ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,u=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},De=class n extends Ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=i/2,m=0;_(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function _(){let b=new O,w=new O,y=0,v=(t-e)/i;for(let M=0;M<=r;M++){let R=[],S=M/r,T=S*(t-e)+e;for(let P=0;P<=s;P++){let C=P/s,U=C*l+a,L=Math.sin(U),F=Math.cos(U);w.x=T*L,w.y=-S*i+g,w.z=T*F,h.push(w.x,w.y,w.z),b.set(L,v,F).normalize(),d.push(b.x,b.y,b.z),f.push(C,1-S),R.push(p++)}x.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let S=x[R][M],T=x[R+1][M],P=x[R+1][M+1],C=x[R][M+1];(e>0||R!==0)&&(u.push(S,T,C),y+=3),(t>0||R!==r-1)&&(u.push(T,P,C),y+=3)}c.addGroup(m,y,0),m+=y}function A(b){let w=p,y=new se,v=new O,M=0,R=b===!0?e:t,S=b===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;let T=p;for(let P=0;P<=s;P++){let U=P/s*l+a,L=Math.cos(U),F=Math.sin(U);v.x=R*F,v.y=g*S,v.z=R*L,h.push(v.x,v.y,v.z),d.push(0,S,0),y.x=L*.5+.5,y.y=F*.5*S+.5,f.push(y.x,y.y),p++}for(let P=0;P<s;P++){let C=w+P,U=T+P;b===!0?u.push(U,U+1,C):u.push(U+1,U,C),M+=3}c.addGroup(m,M,b===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_t=class n extends De{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},po=class n extends Ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let A=new O,b=new O,w=new O;for(let y=0;y<t.length;y+=3)f(t[y+0],A),f(t[y+1],b),f(t[y+2],w),l(A,b,w,_)}function l(_,A,b,w){let y=w+1,v=[];for(let M=0;M<=y;M++){v[M]=[];let R=_.clone().lerp(b,M/y),S=A.clone().lerp(b,M/y),T=y-M;for(let P=0;P<=T;P++)P===0&&M===y?v[M][P]=R:v[M][P]=R.clone().lerp(S,P/T)}for(let M=0;M<y;M++)for(let R=0;R<2*(y-M)-1;R++){let S=Math.floor(R/2);R%2===0?(d(v[M][S+1]),d(v[M+1][S]),d(v[M][S])):(d(v[M][S+1]),d(v[M+1][S+1]),d(v[M+1][S]))}}function c(_){let A=new O;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(_),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function u(){let _=new O;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let b=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;o.push(b,1-w)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let A=o[_+0],b=o[_+2],w=o[_+4],y=Math.max(A,b,w),v=Math.min(A,b,w);y>.9&&v<.1&&(A<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,A){let b=_*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function p(){let _=new O,A=new O,b=new O,w=new O,y=new se,v=new se,M=new se;for(let R=0,S=0;R<r.length;R+=9,S+=6){_.set(r[R+0],r[R+1],r[R+2]),A.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),y.set(o[S+0],o[S+1]),v.set(o[S+2],o[S+3]),M.set(o[S+4],o[S+5]),w.copy(_).add(A).add(b).divideScalar(3);let T=g(w);x(y,S+0,_,T),x(v,S+2,A,T),x(M,S+4,b,T)}}function x(_,A,b,w){w<0&&_.x===1&&(o[A]=_.x-1),b.x===0&&b.z===0&&(o[A]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ns=class n extends po{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Ct;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Yn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xa=class extends Mr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Jh=new O,jh=new O,Oc=new Tu,Bc=new Tu,zc=new Tu,vn=class extends Yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(jh.subVectors(s[0],s[1]).add(s[0]),c=jh);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Jh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Jh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Oc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),Bc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),zc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Bc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),zc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Oc.calc(l),Bc.calc(l),zc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function om(n,e){let t=1-n;return t*t*e}function am(n,e){return 2*(1-n)*n*e}function lm(n,e){return n*n*e}function eo(n,e,t,i){return om(n,e)+am(n,t)+lm(n,i)}function cm(n,e){let t=1-n;return t*t*t*e}function um(n,e){let t=1-n;return 3*t*t*n*e}function hm(n,e){return 3*(1-n)*n*n*e}function fm(n,e){return n*n*n*e}function to(n,e,t,i,s){return cm(n,e)+um(n,t)+hm(n,i)+fm(n,s)}var mo=class extends Yn{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends Yn{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y),to(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends Yn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Yn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Yn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zi=class extends Yn{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y),eo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},li=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Kh(a,l.x,c.x,u.x,h.x),Kh(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:vn,CubicBezierCurve:mo,CubicBezierCurve3:qa,EllipseCurve:Mr,LineCurve:go,LineCurve3:Ya,QuadraticBezierCurve:xo,QuadraticBezierCurve3:Zi,SplineCurve:li}),$a=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Za[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Us=class extends $a{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new go(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new xo(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new mo(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new li(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Mr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wt=class extends Us{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Us().fromJSON(s))}return this}};function dm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Zf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=vm(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return vo(r,o,t,a,l,c,0),o}function Zf(n,e,t,i,s){let r;if(s===Rm(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Qh(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Qh(o/i|0,n[o],n[o+1],r);return r&&Sr(r,r.next)&&(yo(r),r=r.next),r}function Fs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Sr(t,t.next)||on(t.prev,t,t.next)===0)){if(yo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function vo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Sm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?mm(n,i,s,r):pm(n)){e.push(l.i,n.i,c.i),yo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=gm(Fs(n),e),vo(n,e,t,i,s,r,2)):o===2&&xm(n,e,t,i,s,r):vo(Fs(n),e,t,i,s,r,1);break}}}function pm(n){let e=n.prev,t=n,i=n.next;if(on(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Qr(s,a,r,l,o,c,p.x,p.y)&&on(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(on(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),m=Xc(f,p,e,t,i),_=Xc(x,g,e,t,i),A=n.prevZ,b=n.nextZ;for(;A&&A.z>=m&&b&&b.z<=_;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=g&&A!==s&&A!==o&&Qr(a,u,l,h,c,d,A.x,A.y)&&on(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Qr(a,u,l,h,c,d,b.x,b.y)&&on(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=g&&A!==s&&A!==o&&Qr(a,u,l,h,c,d,A.x,A.y)&&on(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Qr(a,u,l,h,c,d,b.x,b.y)&&on(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Sr(i,s)&&Jf(i,t,t.next,s)&&_o(i,s)&&_o(s,i)&&(e.push(i.i,t.i,s.i),yo(t),yo(t.next),t=n=s),t=t.next}while(t!==n);return Fs(t)}function xm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Am(o,a)){let l=jf(o,a);o=Fs(o,o.next),l=Fs(l,l.next),vo(o,e,t,i,s,r,0),vo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function vm(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Zf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(wm(c))}s.sort(_m);for(let r=0;r<s.length;r++)t=ym(s[r],t);return t}function _m(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function ym(n,e){let t=bm(n,e);if(!t)return e;let i=jf(t,n);return Fs(i,i.next),Fs(t,t.next)}function bm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Sr(n,t))return t;do{if(Sr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&$f(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);_o(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Mm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Mm(n,e){return on(n.prev,n,e.prev)<0&&on(e.next,n,n.next)<0}function Sm(n,e,t,i){let s=n;do s.z===0&&(s.z=Xc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Xc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function wm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $f(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Qr(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&$f(n,e,t,i,s,r,o,a)}function Am(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Em(n,e)&&(_o(n,e)&&_o(e,n)&&Cm(n,e)&&(on(n.prev,n,e.prev)||on(n,e.prev,e))||Sr(n,e)&&on(n.prev,n,n.next)>0&&on(e.prev,e,e.next)>0)}function on(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Sr(n,e){return n.x===e.x&&n.y===e.y}function Jf(n,e,t,i){let s=ya(on(n,e,t)),r=ya(on(n,e,i)),o=ya(on(t,i,n)),a=ya(on(t,i,e));return!!(s!==r&&o!==a||s===0&&_a(n,t,e)||r===0&&_a(n,i,e)||o===0&&_a(t,n,i)||a===0&&_a(t,e,i))}function _a(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ya(n){return n>0?1:n<0?-1:0}function Em(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Jf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function _o(n,e){return on(n.prev,n,n.next)<0?on(n,e,n.next)>=0&&on(n,n.prev,e)>=0:on(n,e,n.prev)<0||on(n,n.next,e)<0}function Cm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function jf(n,e){let t=qc(n.i,n.x,n.y),i=qc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Qh(n,e,t,i){let s=qc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rm(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Yc=class{static triangulate(e,t,i=2){return dm(e,t,i)}},Li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ef(e),tf(i,e);let o=e.length;t.forEach(ef);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,tf(i,t[l]);let a=Yc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ef(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function tf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Gn=class n extends Ht{constructor(e=new Wt([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Pm,A,b=!1,w,y,v,M;if(m){A=m.getSpacedPoints(u),b=!0,d=!1;let le=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,le),y=new O,v=new O,M=new O}d||(g=0,f=0,p=0,x=0);let R=a.extractPoints(c),S=R.shape,T=R.holes;!Li.isClockWise(S)&&(S=S.reverse());for(let le=0,we=T.length;le<we;le++){let Me=T[le];Li.isClockWise(Me)&&(T[le]=Me.reverse())}function C(le){let Me=10000000000000001e-36,Be=le[0];for(let Ae=1;Ae<=le.length;Ae++){let at=Ae%le.length,We=le[at],pt=We.x-Be.x,ft=We.y-Be.y,It=pt*pt+ft*ft,X=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Be.x),Math.abs(Be.y)),nn=Me*X*X;if(It<=nn){le.splice(at,1),Ae--;continue}Be=We}}C(S),T.forEach(C);let U=T.length,L=S;for(let le=0;le<U;le++){let we=T[le];S=S.concat(we)}function F(le,we,Me){return we||nt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(we,Me)}let G=S.length;function B(le,we,Me){let Be,Ae,at,We=le.x-we.x,pt=le.y-we.y,ft=Me.x-le.x,It=Me.y-le.y,X=We*We+pt*pt,nn=We*It-pt*ft;if(Math.abs(nn)>Number.EPSILON){let ht=Math.sqrt(X),zt=Math.sqrt(ft*ft+It*It),Te=we.x-pt/ht,Kt=we.y+We/ht,Qe=Me.x-It/zt,$=Me.y+ft/zt,I=((Qe-Te)*It-($-Kt)*ft)/(We*It-pt*ft);Be=Te+We*I-le.x,Ae=Kt+pt*I-le.y;let E=Be*Be+Ae*Ae;if(E<=2)return new se(Be,Ae);at=Math.sqrt(E/2)}else{let ht=!1;We>Number.EPSILON?ft>Number.EPSILON&&(ht=!0):We<-Number.EPSILON?ft<-Number.EPSILON&&(ht=!0):Math.sign(pt)===Math.sign(It)&&(ht=!0),ht?(Be=-pt,Ae=We,at=Math.sqrt(X)):(Be=We,Ae=pt,at=Math.sqrt(X/2))}return new se(Be/at,Ae/at)}let z=[];for(let le=0,we=L.length,Me=we-1,Be=le+1;le<we;le++,Me++,Be++)Me===we&&(Me=0),Be===we&&(Be=0),z[le]=B(L[le],L[Me],L[Be]);let W=[],ee,he=z.concat();for(let le=0,we=U;le<we;le++){let Me=T[le];ee=[];for(let Be=0,Ae=Me.length,at=Ae-1,We=Be+1;Be<Ae;Be++,at++,We++)at===Ae&&(at=0),We===Ae&&(We=0),ee[Be]=B(Me[Be],Me[at],Me[We]);W.push(ee),he=he.concat(ee)}let _e;if(g===0)_e=Li.triangulateShape(L,T);else{let le=[],we=[];for(let Me=0;Me<g;Me++){let Be=Me/g,Ae=f*Math.cos(Be*Math.PI/2),at=p*Math.sin(Be*Math.PI/2)+x;for(let We=0,pt=L.length;We<pt;We++){let ft=F(L[We],z[We],at);$e(ft.x,ft.y,-Ae),Be===0&&le.push(ft)}for(let We=0,pt=U;We<pt;We++){let ft=T[We];ee=W[We];let It=[];for(let X=0,nn=ft.length;X<nn;X++){let ht=F(ft[X],ee[X],at);$e(ht.x,ht.y,-Ae),Be===0&&It.push(ht)}Be===0&&we.push(It)}}_e=Li.triangulateShape(le,we)}let j=_e.length,fe=p+x;for(let le=0;le<G;le++){let we=d?F(S[le],he[le],fe):S[le];b?(v.copy(w.normals[0]).multiplyScalar(we.x),y.copy(w.binormals[0]).multiplyScalar(we.y),M.copy(A[0]).add(v).add(y),$e(M.x,M.y,M.z)):$e(we.x,we.y,0)}for(let le=1;le<=u;le++)for(let we=0;we<G;we++){let Me=d?F(S[we],he[we],fe):S[we];b?(v.copy(w.normals[le]).multiplyScalar(Me.x),y.copy(w.binormals[le]).multiplyScalar(Me.y),M.copy(A[le]).add(v).add(y),$e(M.x,M.y,M.z)):$e(Me.x,Me.y,h/u*le)}for(let le=g-1;le>=0;le--){let we=le/g,Me=f*Math.cos(we*Math.PI/2),Be=p*Math.sin(we*Math.PI/2)+x;for(let Ae=0,at=L.length;Ae<at;Ae++){let We=F(L[Ae],z[Ae],Be);$e(We.x,We.y,h+Me)}for(let Ae=0,at=T.length;Ae<at;Ae++){let We=T[Ae];ee=W[Ae];for(let pt=0,ft=We.length;pt<ft;pt++){let It=F(We[pt],ee[pt],Be);b?$e(It.x,It.y+A[u-1].y,A[u-1].x+Me):$e(It.x,It.y,h+Me)}}}Ie(),be();function Ie(){let le=s.length/3;if(d){let we=0,Me=G*we;for(let Be=0;Be<j;Be++){let Ae=_e[Be];yt(Ae[2]+Me,Ae[1]+Me,Ae[0]+Me)}we=u+g*2,Me=G*we;for(let Be=0;Be<j;Be++){let Ae=_e[Be];yt(Ae[0]+Me,Ae[1]+Me,Ae[2]+Me)}}else{for(let we=0;we<j;we++){let Me=_e[we];yt(Me[2],Me[1],Me[0])}for(let we=0;we<j;we++){let Me=_e[we];yt(Me[0]+G*u,Me[1]+G*u,Me[2]+G*u)}}i.addGroup(le,s.length/3-le,0)}function be(){let le=s.length/3,we=0;ue(L,we),we+=L.length;for(let Me=0,Be=T.length;Me<Be;Me++){let Ae=T[Me];ue(Ae,we),we+=Ae.length}i.addGroup(le,s.length/3-le,1)}function ue(le,we){let Me=le.length;for(;--Me>=0;){let Be=Me,Ae=Me-1;Ae<0&&(Ae=le.length-1);for(let at=0,We=u+g*2;at<We;at++){let pt=G*at,ft=G*(at+1),It=we+Be+pt,X=we+Ae+pt,nn=we+Ae+ft,ht=we+Be+ft;Ne(It,X,nn,ht)}}}function $e(le,we,Me){l.push(le),l.push(we),l.push(Me)}function yt(le,we,Me){it(le),it(we),it(Me);let Be=s.length/3,Ae=_.generateTopUV(i,s,Be-3,Be-2,Be-1);vt(Ae[0]),vt(Ae[1]),vt(Ae[2])}function Ne(le,we,Me,Be){it(le),it(we),it(Be),it(we),it(Me),it(Be);let Ae=s.length/3,at=_.generateSideWallUV(i,s,Ae-6,Ae-3,Ae-2,Ae-1);vt(at[0]),vt(at[1]),vt(at[3]),vt(at[1]),vt(at[2]),vt(at[3])}function it(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function vt(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Im(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Za[s.type]().fromJSON(s)),new n(i,e.options)}},Pm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(d,1-p),new se(x,1-m)]:[new se(a,1-l),new se(u,1-h),new se(f,1-p),new se(g,1-m)]}};function Im(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tn=class n extends po{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Bt=class n extends Ht{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new O,d=new se,f=new O,p=new O,x=new O,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let A=i+_*u*s,b=Math.sin(A),w=Math.cos(A);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*b,h.y=e[y].y,h.z=e[y].x*w,o.push(h.x,h.y,h.z),d.x=_/t,d.y=y/(e.length-1),a.push(d.x,d.y);let v=l[3*y+0]*b,M=l[3*y+1],R=l[3*y+0]*w;c.push(v,M,R)}}for(let _=0;_<t;_++)for(let A=0;A<e.length-1;A++){let b=A+_*e.length,w=b,y=b+e.length,v=b+e.length+1,M=b+1;r.push(w,y,M),r.push(v,M,y)}this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Et=class n extends Ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*d-o;for(let A=0;A<c;A++){let b=A*h-r;p.push(b,-_,0),x.push(0,0,1),g.push(A/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let A=_+c*m,b=_+c*(m+1),w=_+1+c*(m+1),y=_+1+c*m;f.push(A,b,y),f.push(b,w,y)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},hs=class n extends Ht{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new O,p=new se;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let _=m+g,A=_,b=_+i+1,w=_+i+2,y=_+1;a.push(A,b,y),a.push(b,w,y)}}this.setIndex(a),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ci=class n extends Ht{constructor(e=new Wt([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(o,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;Li.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Li.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=Li.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],A=_[0]+h,b=_[1]+h,w=_[2]+h;i.push(A,b,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Lm(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Lm(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var me=class n extends Ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,d=new O,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],A=m/i,b=o+A*a,w=e*Math.cos(b),y=Math.sqrt(e*e-w*w),v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let R=M/t,S=s+R*r;h.x=-y*Math.cos(S),h.y=w,h.z=y*Math.sin(S),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(R+v,1-A),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let A=u[m][_+1],b=u[m][_],w=u[m+1][_],y=u[m+1][_+1];(m!==0||o>0)&&f.push(A,b,y),(m!==i-1||l<Math.PI)&&f.push(b,w,y)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Je=class n extends Ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new O,f=new O,p=new O;for(let x=0;x<=i;x++){let g=o+x/i*a;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,A=(s+1)*(x-1)+g,b=(s+1)*x+g;l.push(m,_,b),l.push(_,A,b)}this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var dn=class n extends Ht{constructor(e=new Zi(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new se,u=new O,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function x(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),_(),m()}function g(A){u=e.getPointAt(A/t,u);let b=o.normals[A],w=o.binormals[A];for(let y=0;y<=s;y++){let v=y/s*Math.PI*2,M=Math.sin(v),R=-Math.cos(v);l.x=R*b.x+M*w.x,l.y=R*b.y+M*w.y,l.z=R*b.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let A=1;A<=t;A++)for(let b=1;b<=s;b++){let w=(s+1)*(A-1)+(b-1),y=(s+1)*A+(b-1),v=(s+1)*A+b,M=(s+1)*(A-1)+b;p.push(w,y,M),p.push(y,v,M)}}function _(){for(let A=0;A<=t;A++)for(let b=0;b<=s;b++)c.x=A/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(nf(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(nf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=Ws(n[t]);for(let s in i)e[s]=i[s]}return e}function nf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Dm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Kf={clone:Ws,merge:Nn},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new xe().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ja=class extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Tr=class extends Mi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},bo=class extends Mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ja=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ba(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,a=2*t-i;break;case Wc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=e,l=2*i-t;break;case Wc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,A=(-1-f)*g+(1.5+f)*x+.5*p,b=f*g-f*x;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+_*o[c+w]+A*o[l+w]+b*o[h+w];return r}},el=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},tl=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends fs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=f*d+p*2,_=h[m],A=h[m+1],b=e*d+p*2,w=u[b],y=u[b+1],v=Om(i,t,_,w,s);r[p]=Qf(v,x,A,y,g)}return r}};function Qf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Fm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Om(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Qf(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Fm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ba(e.settings)&&(i.settings={inTangents:hr(e.settings.inTangents,Array),outTangents:hr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break;case kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ba(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ba(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){nt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Fp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function rf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Ua;var ds=class extends Zn{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=no;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="color";var sl=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};sl.prototype.ValueTypeName="number";var rl=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)oi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Zn{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=no;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};ol.prototype.ValueTypeName="vector";var al=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new al,ll=class{constructor(e){this.manager=e!==void 0?e:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},So=class extends wr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gc=new Ct,of=new O,af=new O,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;of.setFromMatrixPosition(e.matrixWorld),t.position.copy(of),af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(af),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===gr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ma=new O,Sa=new oi,Pi=new O,wo=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ma,Sa,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ma,Sa,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new O,lf=new se,cf=new se,Pn=class extends wo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,lf,cf),t.subVectors(cf,lf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zc=class extends To{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},Os=class extends wr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bs=class extends wo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$c=class extends To{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fr=-90,dr=1,Ar=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(fr,dr,e,t);s.layers=this.layers,this.add(s);let r=new Pn(fr,dr,e,t);r.layers=this.layers,this.add(r);let o=new Pn(fr,dr,e,t);o.layers=this.layers,this.add(o);let a=new Pn(fr,dr,e,t);a.layers=this.layers,this.add(a);let l=new Pn(fr,dr,e,t);l.layers=this.layers,this.add(l);let c=new Pn(fr,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},cl=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Au="\\[\\]\\.:\\/",Bm=new RegExp("["+Au+"]","g"),Eu="[^"+Au+"]",zm="[^"+Au.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",Eu),km=/(WCOD+)?/.source.replace("WCOD",zm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),Wm=new RegExp("^"+Gm+km+Vm+Hm+"$"),Xm=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"],Jc=class{constructor(e,t,i){let s=i||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},en=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(e){let t=Wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(i)||Ta.includes(t.objectIndex)||Ta.includes(s)||Ta.includes(r)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Jc;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);var jc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var Ao=class extends Wa{constructor(e=10,t=10,i=4473924,s=8947848){i=new xe(i),s=new xe(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=d===r?i:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new Ht;u.setAttribute("position",new Ze(l,3)),u.setAttribute("color",new Ze(c,3));let h=new co({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Cu(n,e,t,i){let s=qm(i);switch(t){case gu:return n*e;case ml:return n*e/s.components*s.byteLength;case gl:return n*e/s.components*s.byteLength;case vs:return n*e*2/s.components*s.byteLength;case xl:return n*e*2/s.components*s.byteLength;case xu:return n*e*3/s.components*s.byteLength;case wi:return n*e*4/s.components*s.byteLength;case vl:return n*e*4/s.components*s.byteLength;case Po:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:case Ml:return Math.max(n,16)*Math.max(e,8)/4;case _l:case bl:return Math.max(n,8)*Math.max(e,8)/2;case Sl:case Tl:case Al:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wl:case No:case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ql:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Uo:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qm(n){switch(n){case kn:case fu:return{byteLength:1,components:1};case Rr:case du:case Jn:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case $n:case fl:case Vn:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Md(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function e0(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];n.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var t0=`#ifdef USE_ALPHAHASH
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
}`,xt={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:u0,begin_vertex:h0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:y0,color_pars_fragment:b0,color_pars_vertex:M0,color_vertex:S0,common:T0,defaultnormal_vertex:w0,displacementmap_pars_vertex:A0,displacementmap_vertex:E0,emissivemap_fragment:C0,emissivemap_pars_fragment:R0,colorspace_fragment:P0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:N0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:q0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:z0,fog_pars_fragment:G0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:V0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:$0,lights_phong_pars_fragment:J0,lights_physical_fragment:j0,lights_physical_pars_fragment:K0,lights_fragment_begin:Q0,lights_fragment_maps:eg,lights_fragment_end:tg,lightprobes_pars_fragment:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:ug,metalnessmap_fragment:hg,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:vg,normal_fragment_maps:_g,normal_pars_fragment:yg,normal_pars_vertex:bg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Eg,opaque_fragment:Cg,packing:Rg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Gg,skinning_pars_vertex:kg,skinning_vertex:Vg,skinnormal_vertex:Hg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:$g,uv_pars_fragment:Jg,uv_pars_vertex:jg,uv_vertex:Kg,worldpos_vertex:Qg,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distance_vert:l1,distance_frag:c1,equirect_vert:u1,equirect_frag:h1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:_1,meshnormal_vert:y1,meshnormal_frag:b1,meshphong_vert:M1,meshphong_frag:S1,meshphysical_vert:T1,meshphysical_frag:w1,meshtoon_vert:A1,meshtoon_frag:E1,points_vert:C1,points_frag:R1,shadow_vert:P1,shadow_frag:I1,sprite_vert:L1,sprite_frag:D1},Bo=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rt(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Gs});r.uniforms.tEquirect.value=t;let o=new Xe(s,r),a=t.minFilter;return t.minFilter===Vs&&(t.minFilter=On),new Ar(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Kl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new Xe(new Rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===$i||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(n,e,t){return new Bo(n,{minFilter:Vs,generateMipmaps:e,type:Jn,colorSpace:Ps,depthBuffer:t})}function Nr(n,e,t){return new zn({name:n,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:mn,blending:Gs,depthTest:!1,depthWrite:!1})}function td(n){return Nr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nd(n){return Nr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N1=256,id=256,U1=512,Iu=class{constructor(e){this._cubeMapGenerator=new Kl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max($l(6/r),16),N1),a=Math.min(2*o,id),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ql(o,!1,!1),i.texture.minFilter=On);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=F1());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($l(s),id),U1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function F1(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Bi={basic:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Nn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Nn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new xe(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Nn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Nn([Oe.points,Oe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Nn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Nn([Oe.common,Oe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Nn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Nn([Oe.sprite,Oe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Nn([Oe.common,Oe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Nn([Oe.lights,Oe.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Bi.physical={uniforms:Nn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Jl={r:0,b:0,g:0},O1=new Ct,Sd=new ct;Sd.set(-1,0,0,0,1,0,0,0,1);function B1(n,e,t,i,s,r){let o=new xe(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let v=y.mapping;(v===$i||v===xs||v===Co||v===Ro)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(w):y=e.get(y)}return y}function g(w){let y=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let M=w.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==M){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Iu(n)),v.renderTarget=p.fromTexture(y,M,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function m(w){let y=!1,v=x(w);v===null?A(o,a):v&&v.isColor&&(A(v,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,y){let v=x(y);v&&v.isCubeTexture?(c===void 0&&(c=new Xe(new Rt(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ws(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sd),c.material.toneMapped=At.getTransfer(v.colorSpace)!==Gt,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Xe(new Et(2,2),new zn({name:"BackgroundMaterial",uniforms:Ws(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=At.getTransfer(v.colorSpace)!==Gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,y){w.getRGB(Jl,wu(n)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,A(o,a)},render:m,addToRenderList:_,dispose:b}}function z1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(T,P,C,U,L){let F=!1,G=h(T,U,C,P);r!==G&&(r=G,c(r.object)),F=f(T,U,C,L),F&&p(T,U,C,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,b(T,P,C,U),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,P,C,U){let L=U.wireframe===!0,F=i[P.id];F===void 0&&(F={},i[P.id]=F);let G=T.isInstancedMesh===!0?T.id:0,B=F[G];B===void 0&&(B={},F[G]=B);let z=B[C.id];z===void 0&&(z={},B[C.id]=z);let W=z[L];return W===void 0&&(W=d(l()),z[L]=W),W}function d(T){let P=[],C=[],U=[];for(let L=0;L<t;L++)P[L]=0,C[L]=0,U[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:U,object:T,attributes:{},index:null}}function f(T,P,C,U){let L=r.attributes,F=P.attributes,G=0,B=C.getAttributes();for(let z in B)if(B[z].location>=0){let ee=L[z],he=F[z];if(he===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(he=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(he=T.instanceColor)),ee===void 0||ee.attribute!==he||he&&ee.data!==he.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function p(T,P,C,U){let L={},F=P.attributes,G=0,B=C.getAttributes();for(let z in B)if(B[z].location>=0){let ee=F[z];ee===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor));let he={};he.attribute=ee,ee&&ee.data&&(he.data=ee.data),L[z]=he,G++}r.attributes=L,r.attributesNum=G,r.index=U}function x(){let T=r.newAttributes;for(let P=0,C=T.length;P<C;P++)T[P]=0}function g(T){m(T,0)}function m(T,P){let C=r.newAttributes,U=r.enabledAttributes,L=r.attributeDivisors;C[T]=1,U[T]===0&&(n.enableVertexAttribArray(T),U[T]=1),L[T]!==P&&(n.vertexAttribDivisor(T,P),L[T]=P)}function _(){let T=r.newAttributes,P=r.enabledAttributes;for(let C=0,U=P.length;C<U;C++)P[C]!==T[C]&&(n.disableVertexAttribArray(C),P[C]=0)}function A(T,P,C,U,L,F,G){G===!0?n.vertexAttribIPointer(T,P,C,L,F):n.vertexAttribPointer(T,P,C,U,L,F)}function b(T,P,C,U){x();let L=U.attributes,F=C.getAttributes(),G=P.defaultAttributeValues;for(let B in F){let z=F[B];if(z.location>=0){let W=L[B];if(W===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),W!==void 0){let ee=W.normalized,he=W.itemSize,_e=e.get(W);if(_e===void 0)continue;let j=_e.buffer,fe=_e.type,Ie=_e.bytesPerElement,be=fe===n.INT||fe===n.UNSIGNED_INT||W.gpuType===fl;if(W.isInterleavedBufferAttribute){let ue=W.data,$e=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,yt=W.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ne=0;Ne<z.locationSize;Ne++)m(z.location+Ne,ue.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ne=0;Ne<z.locationSize;Ne++)g(z.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ne=0;Ne<z.locationSize;Ne++)A(z.location+Ne,he/z.locationSize,fe,ee,$e*Ie,(yt+he/z.locationSize*Ne)*Ie,be)}else{if(W.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)m(z.location+ue,W.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ue=0;ue<z.locationSize;ue++)g(z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ue=0;ue<z.locationSize;ue++)A(z.location+ue,he/z.locationSize,fe,ee,he*Ie,he/z.locationSize*ue*Ie,be)}}else if(G!==void 0){let ee=G[B];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(z.location,ee);break;case 3:n.vertexAttrib3fv(z.location,ee);break;case 4:n.vertexAttrib4fv(z.location,ee);break;default:n.vertexAttrib1fv(z.location,ee)}}}}_()}function w(){R();for(let T in i){let P=i[T];for(let C in P){let U=P[C];for(let L in U){let F=U[L];for(let G in F)u(F[G].object),delete F[G];delete U[L]}}delete i[T]}}function y(T){if(i[T.id]===void 0)return;let P=i[T.id];for(let C in P){let U=P[C];for(let L in U){let F=U[L];for(let G in F)u(F[G].object),delete F[G];delete U[L]}}delete i[T.id]}function v(T){for(let P in i){let C=i[P];for(let U in C){let L=C[U];if(L[T.id]===void 0)continue;let F=L[T.id];for(let G in F)u(F[G].object),delete F[G];delete L[T.id]}}}function M(T){for(let P in i){let C=i[P],U=T.isInstancedMesh===!0?T.id:0,L=C[U];if(L!==void 0){for(let F in L){let G=L[F];for(let B in G)u(G[B].object),delete G[B];delete L[F]}delete C[U],Object.keys(C).length===0&&delete i[P]}}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function G1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==wi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==kn&&v!==Vn&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:b,maxSamples:w,samples:y}}function V1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new bi,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,A=_*4,b=m.clippingState||null;l.value=b,b=u(p,d,A,f);for(let w=0;w!==A;++w)b[w]=t[w];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,b=f;A!==x;++A,b+=4)o.copy(h[A]).applyMatrix4(_,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var sd=256,H1=3,W1=20,Td=256,wd=16,X1=3,q1=new O,Y1=new xe,Dr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=q1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Y1));let g=new Ar(i,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sd,$l(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===xs?this._setSize(e.image.length===0?sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ql(e,!1,!1),i=Math.log2(e)-H1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ql(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=$1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-X1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Td*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=J1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Z1(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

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
	`)}function $1(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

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
	`)}function J1(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function j1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Co||f===Ro)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Bo(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Co||f===Ro,x=f===$i||f===xs;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Dr(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Dr(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===Co?d.mapping=$i:f===Ro&&(d.mapping=xs),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function K1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ri("WebGLRenderer: "+i+" extension not supported."),s}}}function Q1(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,A=g.count>=65535?Ls:Is,b=new A(Math.ceil(_/3)*6,1),w=b.array;if(x!==null){let v=x.array;m=x.version;for(let M=0,R=0;M<_;M+=3){let S=v[M+0],T=v[M+1],P=v[M+2];w[R++]=S,w[R++]=T,w[R++]=T,w[R++]=P,w[R++]=P,w[R++]=S}}else{m=g.version;for(let v=0,M=0;v<_;v+=3){let R=v+0,S=v+1,T=v+2;w[M++]=R,w[M++]=S,w[M++]=S,w[M++]=T,w[M++]=T,w[M++]=R}}b.version=m;let y=r.get(p);y&&e.remove(y),r.set(p,b)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function ex(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function nx(n,e,t){let i=new WeakMap,s=new Yt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let R=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let b=a.attributes.position.count*A,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*w*4*h),v=new ro(y,b,w,h);v.type=Vn,v.needsUpdate=!0;let M=A*4;for(let S=0;S<h;S++){let T=g[S],P=m[S],C=_[S],U=b*w*4*S;for(let L=0;L<T.count;L++){let F=L*M;f===!0&&(s.fromBufferAttribute(T,L),y[U+F+0]=s.x,y[U+F+1]=s.y,y[U+F+2]=s.z,y[U+F+3]=0),p===!0&&(s.fromBufferAttribute(P,L),y[U+F+4]=s.x,y[U+F+5]=s.y,y[U+F+6]=s.z,y[U+F+7]=0),x===!0&&(s.fromBufferAttribute(C,L),y[U+F+8]=s.x,y[U+F+9]=s.y,y[U+F+10]=s.z,y[U+F+11]=C.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new se(b,w)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ix(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var sx={[iu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[ou]:"ACES_FILMIC_TONE_MAPPING",[lu]:"AGX_TONE_MAPPING",[cu]:"NEUTRAL_TONE_MAPPING",[au]:"CUSTOM_TONE_MAPPING"};function rx(n,e,t,i,s,r){let o=new fn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ht;u.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let h=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xe(u,h),f=new Bs(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,A=[],b=!1,w=performance.now();this.setSize=function(y,v){o.setSize(y,v),a!==null&&a.setSize(y,v),l!==null&&l.setSize(y,v);for(let M=0;M<A.length;M++){let R=A[M];R.setSize&&R.setSize(y,v)}},this.setEffects=function(y){A=y,b=A.length>0&&A[0].isRenderPass===!0;let v=o.width,M=o.height;A.length>0&&a===null&&(a=new fn(v,M,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(v,M,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&A.some(S=>S.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Si(v,M),r===!0&&(c.format=Fi,c.type=Hs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let S=0;S<A.length;S++){let T=A[S];T.setSize&&T.setSize(v,M),R&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(y,v){if(g||y.toneMapping===ui&&A.length===0)return!1;if(_=v,v!==null){let M=v.width,R=v.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return b===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=ui,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=m,g=!0;let v=performance.now(),M=(v-w)/1e3;w=v;let R=o,S=a;for(let T=0;T<A.length;T++){let P=A[T];P.enabled!==!1&&(P.render(y,S,R,M),P.needsSwap!==!1&&(R=S,S=S===a?l:a))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,h.defines={},At.getTransfer(p)===Gt&&(h.defines.SRGB_TRANSFER="");let T=sx[x];T&&(h.defines[T]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(_),y.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ad=new Bn,Ed=new Si(1,1),Cd=new ho(1),Rd=new ro,Pd=new za,Id=new uo,rd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function tc(n,e){let t=od[e];t===void 0&&(t=new Int32Array(e),od[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ox(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;cd.set(i),n.uniformMatrix2fv(this.addr,!1,cd),Sn(t,i)}}function hx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;ld.set(i),n.uniformMatrix3fv(this.addr,!1,ld),Sn(t,i)}}function fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;ad.set(i),n.uniformMatrix4fv(this.addr,!1,ad),Sn(t,i)}}function dx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function xx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function _x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function nc(n){return n.version===0&&(n.compareFunction=yu,n.needsUpdate=!0),n}function bx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nc(Ed):r=Ad,t.setTexture2D(e||r,s)}function Mx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pd,s)}function Sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nc(Cd):r=Id,t.setTextureCube(e||r,s)}function Tx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rd,s)}function wx(n){switch(n){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return ux;case 35675:return hx;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Tx}}function Ax(n,e){n.uniform1fv(this.addr,e)}function Ex(n,e){let t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function Cx(n,e){let t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function Rx(n,e){let t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function Px(n,e){let t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ix(n,e){let t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lx(n,e){let t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dx(n,e){n.uniform1iv(this.addr,e)}function Nx(n,e){n.uniform2iv(this.addr,e)}function Ux(n,e){n.uniform3iv(this.addr,e)}function Fx(n,e){n.uniform4iv(this.addr,e)}function Ox(n,e){n.uniform1uiv(this.addr,e)}function Bx(n,e){n.uniform2uiv(this.addr,e)}function zx(n,e){n.uniform3uiv(this.addr,e)}function Gx(n,e){n.uniform4uiv(this.addr,e)}function kx(n,e,t){let i=this.cache,s=e.length,r=tc(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nc(Ed):o=Ad;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Vx(n,e,t){let i=this.cache,s=e.length,r=tc(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pd,r[o])}function Hx(n,e,t){let i=this.cache,s=e.length,r=tc(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nc(Cd):o=Id;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Wx(n,e,t){let i=this.cache,s=e.length,r=tc(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rd,r[o])}function Xx(n){switch(n){case 5126:return Ax;case 35664:return Ex;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}var Lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wx(t.type)}},Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xx(t.type)}},Nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function ud(n,e){n.seq.push(e),n.map[e.id]=e}function qx(n,e,t){let i=n.name,s=i.length;for(Ru.lastIndex=0;;){let r=Ru.exec(i),o=Ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ud(t,c===void 0?new Lu(a,n,e):new Du(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Nu(a),ud(t,h)),t=h}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function hd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yx=37297,Zx=0;function $x(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var fd=new ct;function Jx(n){At._getMatrix(fd,At.workingColorSpace,n);let e=`mat3( ${fd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case io:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$x(n.getShaderSource(e),a)}else return r}function jx(n,e){let t=Jx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kx={[iu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[ou]:"ACESFilmic",[lu]:"AgX",[cu]:"Neutral",[au]:"Custom"};function Qx(n,e){let t=Kx[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new O;function e2(){At.getLuminanceCoefficients(jl);let n=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function n2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Oo(n){return n!==""}function pd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function md(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(n){return n.replace(s2,r2)}function r2(n,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uu(t)}var o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(n){return n.replace(o2,a2)}function a2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var l2={[zs]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function c2(n){return l2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u2={[xs]:"ENVMAP_MODE_REFRACTION"};function h2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":u2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f2={[ul]:"ENVMAP_BLENDING_MULTIPLY",[If]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function d2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":f2[n.combine]||"ENVMAP_BLENDING_NONE"}function p2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=c2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=h2(t),h=d2(t),d=t2(t),f=n2(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),g.length>0&&(g+=`
`)):(x=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),g=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?xt.tonemapping_pars_fragment:"",t.toneMapping!==ui?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),e2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Uu(o),o=pd(o,t),o=md(o,t),a=Uu(a),a=pd(a,t),a=md(a,t),o=gd(o),a=gd(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+o,A=m+g+a,b=hd(s,s.VERTEX_SHADER,_),w=hd(s,s.FRAGMENT_SHADER,A);s.attachShader(p,b),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(S){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(w)||"",U=T.trim(),L=P.trim(),F=C.trim(),G=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,w);else{let z=dd(s,b,"vertex"),W=dd(s,w,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+z+`
`+W)}else U!==""?tt("WebGLProgram: Program Info Log:",U):(L===""||F==="")&&(B=!1);B&&(S.diagnostics={runnable:G,programLog:U,vertexShader:{log:L,prefix:x},fragmentShader:{log:F,prefix:g}})}s.deleteShader(b),s.deleteShader(w),v=new Lr(s,p),M=i2(s,p)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Yx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var m2=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ou(e),t.set(e,i)),i}},Ou=class{constructor(e){this.id=m2++,this.code=e,this.usedTimes=0}};function g2(n){return n===vs||n===No||n===Uo}function x2(n,e,t,i,s,r){let o=new oo,a=new Fu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,R,S,T,P){let C=S.fog,U=T.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?S.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||L,F),B=d[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&tt("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ee=W!==void 0?W.length:0,he=0;U.morphAttributes.position!==void 0&&(he=1),U.morphAttributes.normal!==void 0&&(he=2),U.morphAttributes.color!==void 0&&(he=3);let _e,j,fe,Ie;if(B){let Fe=Bi[B];_e=Fe.vertexShader,j=Fe.fragmentShader}else{_e=v.vertexShader,j=v.fragmentShader;let Fe=a.getVertexShaderStage(v),mt=a.getFragmentShaderStage(v);a.update(v,Fe,mt),fe=Fe.id,Ie=mt.id}let be=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),$e=T.isInstancedMesh===!0,yt=T.isBatchedMesh===!0,Ne=!!v.map,it=!!v.matcap,vt=!!G,le=vt&&G.isPMREMTexture===!0,we=!!v.aoMap,Me=!!v.lightMap,Be=!!v.bumpMap&&v.wireframe===!1,Ae=!!v.normalMap,at=!!v.displacementMap,We=!!v.emissiveMap,pt=!!v.metalnessMap,ft=!!v.roughnessMap,It=v.anisotropy>0,X=v.clearcoat>0,nn=v.diffuseRoughness>0,ht=v.dispersion>0,zt=v.retroreflectivity>0,Te=v.iridescence>0,Kt=v.sheen>0,Qe=v.transmission>0,$=It&&!!v.anisotropyMap,I=X&&!!v.clearcoatMap,E=X&&!!v.clearcoatNormalMap,k=X&&!!v.clearcoatRoughnessMap,te=nn&&!!v.diffuseRoughnessMap,Q=Te&&!!v.iridescenceMap,ce=Te&&!!v.iridescenceThicknessMap,ge=Kt&&!!v.sheenColorMap,oe=Kt&&!!v.sheenRoughnessMap,ae=!!v.specularMap,Ee=!!v.specularColorMap,ke=!!v.specularIntensityMap,V=Qe&&!!v.transmissionMap,re=Qe&&!!v.thicknessMap,de=!!v.gradientMap,Se=!!v.alphaMap,Le=v.alphaTest>0,Ue=!!v.alphaHash,st=!!v.extensions,pe=ui;v.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(pe=n.toneMapping);let dt=le?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ye={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:_e,fragmentShader:j,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:Ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:yt,batchingColor:yt&&T._colorsTexture!==null,instancing:$e,instancingColor:$e&&T.instanceColor!==null,instancingMorph:$e&&T.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:it,envMap:vt,envMapMode:vt&&G.mapping,envMapPMREM:le,envMapMaxLod:le?dt.length-1:null,envMapSize:le?dt[0].width:null,aoMap:we,lightMap:Me,bumpMap:Be,normalMap:Ae,displacementMap:at,emissiveMap:We,normalMapObjectSpace:Ae&&v.normalMapType===Uf,normalMapTangentSpace:Ae&&v.normalMapType===Pr,packedNormalMap:Ae&&v.normalMapType===Pr&&g2(v.normalMap.format),metalnessMap:pt,roughnessMap:ft,anisotropy:It,anisotropyMap:$,clearcoat:X,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:k,diffuseRoughness:nn,diffuseRoughnessMap:te,dispersion:ht,retroreflection:zt,iridescence:Te,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:Kt,sheenColorMap:ge,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:Ee,specularIntensityMap:ke,transmission:Qe,transmissionMap:V,thicknessMap:re,gradientMap:de,opaque:v.transparent===!1&&v.blending===Cr&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:Le,alphaHash:Ue,combine:v.combine,mapUv:Ne&&f(v.map.channel),aoMapUv:we&&f(v.aoMap.channel),lightMapUv:Me&&f(v.lightMap.channel),bumpMapUv:Be&&f(v.bumpMap.channel),normalMapUv:Ae&&f(v.normalMap.channel),displacementMapUv:at&&f(v.displacementMap.channel),emissiveMapUv:We&&f(v.emissiveMap.channel),metalnessMapUv:pt&&f(v.metalnessMap.channel),roughnessMapUv:ft&&f(v.roughnessMap.channel),anisotropyMapUv:$&&f(v.anisotropyMap.channel),clearcoatMapUv:I&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(v.sheenRoughnessMap.channel),specularMapUv:ae&&f(v.specularMap.channel),specularColorMapUv:Ee&&f(v.specularColorMap.channel),specularIntensityMapUv:ke&&f(v.specularIntensityMap.channel),transmissionMapUv:V&&f(v.transmissionMap.channel),thicknessMapUv:re&&f(v.thicknessMap.channel),alphaMapUv:Se&&f(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ae||It),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!U.attributes.uv&&(Ne||Se),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&Ae===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:he,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&At.getTransfer(v.map.colorSpace)===Gt,decodeVideoTextureEmissive:We&&v.emissiveMap.isVideoTexture===!0&&At.getTransfer(v.emissiveMap.colorSpace)===Gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ut,flipSided:v.side===mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(M,v),m(M,v)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let M=d[v.type],R;if(M){let S=Bi[M];R=Kf.clone(S.uniforms)}else R=v.uniforms;return R}function A(v,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new p2(n,M,v,s),c.push(R),u.set(M,R)),R}function b(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:y}}function v2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _d(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,g,m){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function l(d,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let A=a(d,f,p,x,g,m);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,x,g,m){let _=a(d,f,p,x,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||_2),i.length>1&&i.sort(f||vd),s.length>1&&s.sort(f||vd)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function y2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new _d,n.set(i,[o])):s>=r.length?(o=new _d,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function b2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new xe};break;case"SpotLight":t={position:new O,direction:new O,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function M2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var S2=0;function T2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w2(n){let e=new b2,t=M2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ct,o=new Ct;function a(c){let u=0,h=0,d=0,f=0,p=0,x=0,g=0,m=0,_=0,A=0,b=0,w=0,y=0,v=0,M=0,R=0;c.sort(T2);for(let T=0,P=c.length;T<P;T++){let C=c[T],U=C.color,L=C.intensity,F=C.distance,G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===vs?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=U.r*L,h+=U.g*L,d+=U.b*L;else if(C.isSunLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,W=t.get(C);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=G;let ee=z.getViewportCount();for(let he=0;he<ee;he++)i.sunShadowMatrix[x+he]=z.getMatrix(he),i.sunShadowCascade[x+he]=z._cascadeData[he];x+=ee,p++}i.sun[f]=B,f++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,W=t.get(C);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=C.shadow.matrix,w++}i.directional[g]=B,g++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(U).multiplyScalar(L),B.distance=F,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[_]=B;let z=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,z.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[_]=z.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=G,v++}_++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(U).multiplyScalar(L),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=B,A++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let z=C.shadow,W=t.get(C);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,W.shadowCameraNear=z.camera.near,W.shadowCameraFar=z.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=B,m++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(L),B.groundColor.copy(C.groundColor).multiplyScalar(L),i.hemi[b]=B,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let S=i.hash;(S.sunLength!==f||S.directionalLength!==g||S.pointLength!==m||S.spotLength!==_||S.rectAreaLength!==A||S.hemiLength!==b||S.numSunShadows!==p||S.numDirectionalShadows!==w||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==M)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,S.sunLength=f,S.directionalLength=g,S.pointLength=m,S.spotLength=_,S.rectAreaLength=A,S.hemiLength=b,S.numSunShadows=p,S.numDirectionalShadows=w,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=M,i.version=S2++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let b=c[_];if(b.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),h++}else if(b.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(b.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function yd(n){let e=new w2(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function A2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new yd(n),e.set(s,[a])):r>=o.length?(a=new yd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var E2=`void main() {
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
}`,R2=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],P2=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],bd=new Ct,Fo=new O,Pu=new O;function I2(n,e,t){let i=new us,s=new se,r=new se,o=new Yt,a=new ja,l=new Ka,c={},u=t.maxTextureSize,h={[gs]:mn,[mn]:gs,[Ut]:Ut},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:E2,fragmentShader:C2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ht;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let m=this.type;this.render=function(y,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===ff&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let R=n.getRenderTarget(),S=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Gs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(L=>L.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,L=y.length;U<L;U++){let F=y[U],G=F.shadow;if(G===void 0){tt("WebGLShadowMap:",F,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let B=G.getFrameExtents();s.multiply(B),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,G.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||C===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Er){if(F.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new fn(s.x,s.y,{format:vs,type:Jn,minFilter:On,magFilter:On,generateMipmaps:!1}),G.map.texture.name=F.name+".shadowMap",G.map.depthTexture=new Si(s.x,s.y,Vn),G.map.depthTexture.name=F.name+".shadowMapDepth",G.map.depthTexture.format=Di,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Jt,G.map.depthTexture.magFilter=Jt}else F.isPointLight?(G.map=new Bo(s.x),G.map.depthTexture=new ho(s.x,$n)):(G.map=new fn(s.x,s.y),G.map.depthTexture=new Si(s.x,s.y,$n)),G.map.depthTexture.name=F.name+".shadowMap",G.map.depthTexture.format=Di,this.type===zs?(G.map.depthTexture.compareFunction=z?_u:vu,G.map.depthTexture.minFilter=On,G.map.depthTexture.magFilter=On):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Jt,G.map.depthTexture.magFilter=Jt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let W=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();F.isPointLight!==!0&&G.updateMatrices(F,M);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let he=0;he<W;he++){let _e=G.getCamera(he);if(F.isPointLight){let j=G.camera,fe=G.matrix,Ie=F.distance||j.far;Ie!==j.far&&(j.far=Ie,j.updateProjectionMatrix()),Fo.setFromMatrixPosition(F.matrixWorld),j.position.copy(Fo),Pu.copy(j.position),Pu.add(R2[he]),j.up.copy(P2[he]),j.lookAt(Pu),j.updateMatrixWorld(),fe.makeTranslation(-Fo.x,-Fo.y,-Fo.z),bd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(bd,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,he),n.clear();else{he===0&&(n.setRenderTarget(G.map),n.clear());let j=G.getViewport(he);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),P.viewport(o)}i=G.getFrustum(he),b(v,M,_e,F,ee,this.type)}G.isPointLightShadow!==!0&&this.type===Er&&_(G,M),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(R,S,T)};function _(y,v){let M=e.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new fn(s.x,s.y,{format:vs,type:Jn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(v,null,M,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(v,null,M,f,x,null)}function A(y,v,M,R){let S=null,T=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(T!==void 0)S=T;else if(S=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=S.uuid,C=v.uuid,U=c[P];U===void 0&&(U={},c[P]=U);let L=U[C];L===void 0&&(L=S.clone(),U[C]=L,v.addEventListener("dispose",w)),S=L}if(S.visible=v.visible,S.wireframe=v.wireframe,R===Er?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:h[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,M.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=n.properties.get(S);P.light=M}return S}function b(y,v,M,R,S,T){if(y.visible===!1)return;if(y.layers.test(S)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&T===Er)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let U=e.update(y),L=y.material;if(Array.isArray(L)){let F=U.groups;for(let G=0,B=F.length;G<B;G++){let z=F[G],W=L[z.materialIndex];if(W&&W.visible){let ee=A(y,W,R,T);y.onBeforeShadow(n,y,v,M,U,ee,z),n.renderBufferDirect(M,null,U,ee,y,z),y.onAfterShadow(n,y,v,M,U,ee,z)}}}else if(L.visible){let F=A(y,L,R,T);y.onBeforeShadow(n,y,v,M,U,F,null),n.renderBufferDirect(M,null,U,F,y,null),y.onAfterShadow(n,y,v,M,U,F,null)}}let C=y.children;for(let U=0,L=C.length;U<L;U++)b(C[U],v,M,R,S,T)}function w(y){y.target.removeEventListener("dispose",w);for(let M in c){let R=c[M],S=y.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}function L2(n,e){function t(){let V=!1,re=new Yt,de=null,Se=new Yt(0,0,0,0);return{setMask:function(Le){de!==Le&&!V&&(n.colorMask(Le,Le,Le,Le),de=Le)},setLocked:function(Le){V=Le},setClear:function(Le,Ue,st,pe,dt){dt===!0&&(Le*=pe,Ue*=pe,st*=pe),re.set(Le,Ue,st,pe),Se.equals(re)===!1&&(n.clearColor(Le,Ue,st,pe),Se.copy(re))},reset:function(){V=!1,de=null,Se.set(-1,0,0,0)}}}function i(){let V=!1,re=!1,de=null,Se=null,Le=null;return{setReversed:function(Ue){if(re!==Ue){let st=e.get("EXT_clip_control");Ue?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),re=Ue;let pe=Le;Le=null,this.setClear(pe)}},getReversed:function(){return re},setTest:function(Ue){Ue?ue(n.DEPTH_TEST):$e(n.DEPTH_TEST)},setMask:function(Ue){de!==Ue&&!V&&(n.depthMask(Ue),de=Ue)},setFunc:function(Ue){if(re&&(Ue=qf[Ue]),Se!==Ue){switch(Ue){case Ea:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=Ue}},setLocked:function(Ue){V=Ue},setClear:function(Ue){Le!==Ue&&(Le=Ue,re&&(Ue=1-Ue),n.clearDepth(Ue))},reset:function(){V=!1,de=null,Se=null,Le=null,re=!1}}}function s(){let V=!1,re=null,de=null,Se=null,Le=null,Ue=null,st=null,pe=null,dt=null;return{setTest:function(Ye){V||(Ye?ue(n.STENCIL_TEST):$e(n.STENCIL_TEST))},setMask:function(Ye){re!==Ye&&!V&&(n.stencilMask(Ye),re=Ye)},setFunc:function(Ye,Fe,mt){(de!==Ye||Se!==Fe||Le!==mt)&&(n.stencilFunc(Ye,Fe,mt),de=Ye,Se=Fe,Le=mt)},setOp:function(Ye,Fe,mt){(Ue!==Ye||st!==Fe||pe!==mt)&&(n.stencilOp(Ye,Fe,mt),Ue=Ye,st=Fe,pe=mt)},setLocked:function(Ye){V=Ye},setClear:function(Ye){dt!==Ye&&(n.clearStencil(Ye),dt=Ye)},reset:function(){V=!1,re=null,de=null,Se=null,Le=null,Ue=null,st=null,pe=null,dt=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,A=null,b=null,w=null,y=null,v=null,M=new xe(0,0,0),R=0,S=!1,T=null,P=null,C=null,U=null,L=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,B=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=B>=2);let W=null,ee={},he=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),j=new Yt().fromArray(he),fe=new Yt().fromArray(_e);function Ie(V,re,de,Se){let Le=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(V,Ue),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<de;st++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(re+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Ue}let be={};be[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(mr),Ae(!1),at(Kc),ue(n.CULL_FACE),Me(Gs);function ue(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function $e(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function yt(V,re){return V===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===re&&d[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),d[n.DRAW_FRAMEBUFFER]=re,d[n.READ_FRAMEBUFFER]=re,!0):d[V]===re?!1:(n.bindFramebuffer(V,re),d[V]=re,!0)}function Ne(V){return V===n.FRAMEBUFFER&&(V=n.DRAW_FRAMEBUFFER),d[V]||null}function it(V,re){let de=p,Se=!1;if(V){de=f.get(re),de===void 0&&(de=[],f.set(re,de));let Le=V.textures;if(de.length!==Le.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,st=Le.length;Ue<st;Ue++)de[Ue]=n.COLOR_ATTACHMENT0+Ue;de.length=Le.length,Se=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Se=!0);Se&&n.drawBuffers(de)}function vt(V){return x!==V?(n.useProgram(V),x=V,!0):!1}let le={[ks]:n.FUNC_ADD,[pf]:n.FUNC_SUBTRACT,[mf]:n.FUNC_REVERSE_SUBTRACT};le[gf]=n.MIN,le[xf]=n.MAX;let we={[vf]:n.ZERO,[_f]:n.ONE,[yf]:n.SRC_COLOR,[tu]:n.SRC_ALPHA,[Af]:n.SRC_ALPHA_SATURATE,[Tf]:n.DST_COLOR,[Mf]:n.DST_ALPHA,[bf]:n.ONE_MINUS_SRC_COLOR,[nu]:n.ONE_MINUS_SRC_ALPHA,[wf]:n.ONE_MINUS_DST_COLOR,[Sf]:n.ONE_MINUS_DST_ALPHA,[Ef]:n.CONSTANT_COLOR,[Cf]:n.ONE_MINUS_CONSTANT_COLOR,[Rf]:n.CONSTANT_ALPHA,[Pf]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(V,re,de,Se,Le,Ue,st,pe,dt,Ye){if(V===Gs){g===!0&&($e(n.BLEND),g=!1);return}if(g===!1&&(ue(n.BLEND),g=!0),V!==df){if(V!==m||Ye!==S){if((_!==ks||w!==ks)&&(n.blendEquation(n.FUNC_ADD),_=ks,w=ks),Ye)switch(V){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eo:n.blendFunc(n.ONE,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",V);break}else switch(V){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qc:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",V);break}A=null,b=null,y=null,v=null,M.set(0,0,0),R=0,m=V,S=Ye}return}Le=Le||re,Ue=Ue||de,st=st||Se,(re!==_||Le!==w)&&(n.blendEquationSeparate(le[re],le[Le]),_=re,w=Le),(de!==A||Se!==b||Ue!==y||st!==v)&&(n.blendFuncSeparate(we[de],we[Se],we[Ue],we[st]),A=de,b=Se,y=Ue,v=st),(pe.equals(M)===!1||dt!==R)&&(n.blendColor(pe.r,pe.g,pe.b,dt),M.copy(pe),R=dt),m=V,S=!1}function Be(V,re){V.side===Ut?$e(n.CULL_FACE):ue(n.CULL_FACE);let de=V.side===mn;re&&(de=!de),Ae(de),V.blending===Cr&&V.transparent===!1?Me(Gs):Me(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Se=V.stencilWrite;a.setTest(Se),Se&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):$e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(V){T!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),T=V)}function at(V){V!==uf?(ue(n.CULL_FACE),V!==P&&(V===Kc?n.cullFace(n.BACK):V===hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$e(n.CULL_FACE),P=V}function We(V){V!==C&&(G&&n.lineWidth(V),C=V)}function pt(V,re,de){V?(ue(n.POLYGON_OFFSET_FILL),(U!==re||L!==de)&&(U=re,L=de,o.getReversed()&&(re=-re,de=-de),n.polygonOffset(re,de))):$e(n.POLYGON_OFFSET_FILL)}function ft(V){V?ue(n.SCISSOR_TEST):$e(n.SCISSOR_TEST)}function It(V){V===void 0&&(V=n.TEXTURE0+F-1),W!==V&&(n.activeTexture(V),W=V)}function X(V,re,de){de===void 0&&(W===null?de=n.TEXTURE0+F-1:de=W);let Se=ee[de];Se===void 0&&(Se={type:void 0,texture:void 0},ee[de]=Se),(Se.type!==V||Se.texture!==re)&&(W!==de&&(n.activeTexture(de),W=de),n.bindTexture(V,re||be[V]),Se.type=V,Se.texture=re)}function nn(){let V=ee[W];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ht(){try{n.compressedTexImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function Te(){try{n.texSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function Kt(){try{n.texSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function Qe(){try{n.compressedTexSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function I(){try{n.texStorage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function E(){try{n.texStorage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function k(){try{n.texImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function te(){try{n.texImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function Q(V){return h[V]!==void 0?h[V]:n.getParameter(V)}function ce(V,re){h[V]!==re&&(n.pixelStorei(V,re),h[V]=re)}function ge(V){j.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),j.copy(V))}function oe(V){fe.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),fe.copy(V))}function ae(V,re){let de=c.get(re);de===void 0&&(de=new WeakMap,c.set(re,de));let Se=de.get(V);Se===void 0&&(Se=n.getUniformBlockIndex(re,V.name),n.uniformBlockBinding(re,Se,Se),de.set(V,Se))}function Ee(V,re,de){let Le=c.get(re).get(V);l[Le]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Le,de),l[Le]=de)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,ee={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,A=null,b=null,w=null,y=null,v=null,M=new xe(0,0,0),R=0,S=!1,T=null,P=null,C=null,U=null,L=null,j.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:$e,bindFramebuffer:yt,getBoundFramebuffer:Ne,drawBuffers:it,useProgram:vt,setBlending:Me,setMaterial:Be,setFlipSided:Ae,setCullFace:at,setLineWidth:We,setPolygonOffset:pt,setScissorTest:ft,activeTexture:It,bindTexture:X,unbindTexture:nn,compressedTexImage2D:ht,compressedTexImage3D:zt,texImage2D:k,texImage3D:te,pixelStorei:ce,getParameter:Q,updateUBOMapping:ae,uniformBlockBinding:Ee,texStorage2D:I,texStorage3D:E,texSubImage2D:Te,texSubImage3D:Kt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:$,scissor:ge,viewport:oe,reset:ke}}function D2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return g?new OffscreenCanvas(I,E):so("canvas")}function _(I,E,k){let te=1,Q=$(I);if((Q.width>k||Q.height>k)&&(te=k/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ce=Math.floor(te*Q.width),ge=Math.floor(te*Q.height);d===void 0&&(d=m(ce,ge));let oe=E?m(ce,ge):d;return oe.width=ce,oe.height=ge,oe.getContext("2d").drawImage(I,0,0,ce,ge),tt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+ge+")."),oe}else return"data"in I&&tt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function A(I){return I.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,E,k,te,Q,ce=!1){if(I!==null){if(n[I]!==void 0)return n[I];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ge;te&&(ge=e.get("EXT_texture_norm16"),ge||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=E;if(E===n.RED&&(k===n.FLOAT&&(oe=n.R32F),k===n.HALF_FLOAT&&(oe=n.R16F),k===n.UNSIGNED_BYTE&&(oe=n.R8),k===n.UNSIGNED_SHORT&&ge&&(oe=ge.R16_EXT),k===n.SHORT&&ge&&(oe=ge.R16_SNORM_EXT)),E===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(oe=n.R8UI),k===n.UNSIGNED_SHORT&&(oe=n.R16UI),k===n.UNSIGNED_INT&&(oe=n.R32UI),k===n.BYTE&&(oe=n.R8I),k===n.SHORT&&(oe=n.R16I),k===n.INT&&(oe=n.R32I)),E===n.RG&&(k===n.FLOAT&&(oe=n.RG32F),k===n.HALF_FLOAT&&(oe=n.RG16F),k===n.UNSIGNED_BYTE&&(oe=n.RG8),k===n.UNSIGNED_SHORT&&ge&&(oe=ge.RG16_EXT),k===n.SHORT&&ge&&(oe=ge.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(oe=n.RG8UI),k===n.UNSIGNED_SHORT&&(oe=n.RG16UI),k===n.UNSIGNED_INT&&(oe=n.RG32UI),k===n.BYTE&&(oe=n.RG8I),k===n.SHORT&&(oe=n.RG16I),k===n.INT&&(oe=n.RG32I)),E===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),k===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),k===n.UNSIGNED_INT&&(oe=n.RGB32UI),k===n.BYTE&&(oe=n.RGB8I),k===n.SHORT&&(oe=n.RGB16I),k===n.INT&&(oe=n.RGB32I)),E===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),k===n.UNSIGNED_INT&&(oe=n.RGBA32UI),k===n.BYTE&&(oe=n.RGBA8I),k===n.SHORT&&(oe=n.RGBA16I),k===n.INT&&(oe=n.RGBA32I)),E===n.RGB&&(k===n.UNSIGNED_SHORT&&ge&&(oe=ge.RGB16_EXT),k===n.SHORT&&ge&&(oe=ge.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),E===n.RGBA){let ae=ce?io:At.getTransfer(Q);k===n.FLOAT&&(oe=n.RGBA32F),k===n.HALF_FLOAT&&(oe=n.RGBA16F),k===n.UNSIGNED_BYTE&&(oe=ae===Gt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ge&&(oe=ge.RGBA16_EXT),k===n.SHORT&&ge&&(oe=ge.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(I,E){let k;return I?E===null||E===$n||E===Hs?k=n.DEPTH24_STENCIL8:E===Vn?k=n.DEPTH32F_STENCIL8:E===Rr&&(k=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$n||E===Hs?k=n.DEPTH_COMPONENT24:E===Vn?k=n.DEPTH_COMPONENT32F:E===Rr&&(k=n.DEPTH_COMPONENT16),k}function M(I,E){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==Jt&&I.minFilter!==On?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){let E=new WeakRef(I);i.get(I).__ref=E,p.add(E),x.register(I,E,E)}function S(I){let E=i.get(I).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function T(I){C(I.target)}function P(I){U(I.target)}function C(I){I.removeEventListener("dispose",T),S(I),F(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function U(I){I.removeEventListener("dispose",P),S(I),B(I)}function L(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):C(E))}p.clear(),h.clear()}function F(I){let E=i.get(I);if(E.__webglInit===void 0)return;let k=I.source,te=f.get(k);if(te){let Q=te[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(I),Object.keys(te).length===0&&f.delete(k)}i.remove(I)}function G(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let k=I.source,te=f.get(k);delete te[E.__cacheKey],o.memory.textures--}function B(I){let E=i.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let k=I.depthTexture;if(k&&k.renderTarget===I&&C(k),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ce=0;ce<E.__webglFramebuffer[Q].length;ce++)n.deleteFramebuffer(E.__webglFramebuffer[Q][ce]);else n.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[Q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let te=I.textures;for(let Q=0,ce=te.length;Q<ce;Q++){let ge=i.get(te[Q]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(te[Q])}i.remove(I)}let z=0;function W(){z=0}function ee(){return z}function he(I){z=I}function _e(){let I=z;return I>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function j(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function fe(I,E){let k=i.get(I);if(I.isVideoTexture&&Kt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let te=I.image;if(te===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(k,I,E);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+E)}function Ie(I,E){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){Me(k,I,E);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+E)}function be(I,E){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){Me(k,I,E);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+E)}function ue(I,E){let k=i.get(I);if(I.version>0&&k.__version!==I.version){Be(k,I,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+E)}let $e={[Ln]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},yt={[Jt]:n.NEAREST,[hl]:n.NEAREST_MIPMAP_NEAREST,[hu]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[Df]:n.LINEAR_MIPMAP_NEAREST,[Vs]:n.LINEAR_MIPMAP_LINEAR},Ne={[Of]:n.NEVER,[yu]:n.ALWAYS,[Bf]:n.LESS,[vu]:n.LEQUAL,[zf]:n.EQUAL,[_u]:n.GEQUAL,[Gf]:n.GREATER,[kf]:n.NOTEQUAL};function it(I,E){let k=E.magFilter,te=E.minFilter;if(E.type===Vn&&E.format!==Di&&E.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((k!==Jt||te!==Jt&&te!==hl)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Jt,te=te!==Jt&&te!==On&&E.mipmaps.length>0?hl:Jt),n.texParameteri(I,n.TEXTURE_WRAP_S,$e[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,$e[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,$e[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,yt[k]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,yt[te]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ne[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Jt||E.minFilter!==hu&&E.minFilter!==Vs||E.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function vt(I,E){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",T),R(E));let te=E.source,Q=f.get(te);Q===void 0&&(Q={},f.set(te,Q));let ce=j(E);if(ce!==I.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[ce].usedTimes++;let ge=Q[I.__cacheKey];ge!==void 0&&(Q[I.__cacheKey].usedTimes--,ge.usedTimes===0&&G(E)),I.__cacheKey=ce,I.__webglTexture=Q[ce].texture}return k}function le(I,E,k){return Math.floor(Math.floor(I/k)/E)}function we(I,E,k,te){let ce=I.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,k,te,E.data);else{ce.sort((ke,V)=>ke.start-V.start);let ge=0;for(let ke=1;ke<ce.length;ke++){let V=ce[ge],re=ce[ke],de=V.start+V.count,Se=le(re.start,E.width,4),Le=le(V.start,E.width,4);re.start<=de+1&&Se===Le&&le(re.start+re.count-1,E.width,4)===Se?V.count=Math.max(V.count,re.start+re.count-V.start):(++ge,ce[ge]=re)}ce.length=ge+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ke=0,V=ce.length;ke<V;ke++){let re=ce[ke],de=Math.floor(re.start/4),Se=Math.ceil(re.count/4),Le=de%E.width,Ue=Math.floor(de/E.width),st=Se,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(n.TEXTURE_2D,0,Le,Ue,st,pe,k,te,E.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function Me(I,E,k){let te=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=n.TEXTURE_3D);let Q=vt(I,E),ce=E.source;t.bindTexture(te,I.__webglTexture,n.TEXTURE0+k);let ge=i.get(ce);if(ce.version!==ge.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let pe=At.getPrimaries(At.workingColorSpace),dt=E.colorSpace===Ji?null:At.getPrimaries(E.colorSpace),Ye=E.colorSpace===Ji||pe===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ae=_(E.image,!1,s.maxTextureSize);ae=Qe(E,ae);let Ee=r.convert(E.format,E.colorSpace),ke=r.convert(E.type),V=y(E.internalFormat,Ee,ke,E.normalized,E.colorSpace,E.isVideoTexture);it(te,E);let re,de=E.mipmaps,Se=E.isVideoTexture!==!0,Le=ge.__version===void 0||Q===!0,Ue=ce.dataReady,st=M(E,ae);if(E.isDepthTexture)V=v(E.format===Fi,E.type),Le&&(Se?t.texStorage2D(n.TEXTURE_2D,1,V,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,V,ae.width,ae.height,0,Ee,ke,null));else if(E.isDataTexture)if(de.length>0){Se&&Le&&t.texStorage2D(n.TEXTURE_2D,st,V,de[0].width,de[0].height);for(let pe=0,dt=de.length;pe<dt;pe++)re=de[pe],Se?Ue&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,re.width,re.height,Ee,ke,re.data):t.texImage2D(n.TEXTURE_2D,pe,V,re.width,re.height,0,Ee,ke,re.data);E.generateMipmaps=!1}else Se?(Le&&t.texStorage2D(n.TEXTURE_2D,st,V,ae.width,ae.height),Ue&&we(E,ae,Ee,ke)):t.texImage2D(n.TEXTURE_2D,0,V,ae.width,ae.height,0,Ee,ke,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,V,de[0].width,de[0].height,ae.depth);for(let pe=0,dt=de.length;pe<dt;pe++)if(re=de[pe],E.format!==wi)if(Ee!==null)if(Se){if(Ue)if(E.layerUpdates.size>0){let Ye=Cu(re.width,re.height,E.format,E.type);for(let Fe of E.layerUpdates){let mt=re.data.subarray(Fe*Ye/re.data.BYTES_PER_ELEMENT,(Fe+1)*Ye/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Fe,re.width,re.height,1,Ee,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,ae.depth,Ee,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,V,re.width,re.height,ae.depth,0,re.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,ae.depth,Ee,ke,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,V,re.width,re.height,ae.depth,0,Ee,ke,re.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&Le&&t.texStorage2D(n.TEXTURE_2D,st,V,de[0].width,de[0].height);for(let pe=0,dt=de.length;pe<dt;pe++)re=de[pe],E.format!==wi?Ee!==null?Se?Ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,re.width,re.height,Ee,re.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,V,re.width,re.height,0,re.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ue&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,re.width,re.height,Ee,ke,re.data):t.texImage2D(n.TEXTURE_2D,pe,V,re.width,re.height,0,Ee,ke,re.data)}else if(E.isDataArrayTexture)if(Se){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,V,ae.width,ae.height,ae.depth),Ue)if(E.layerUpdates.size>0){let pe=Cu(ae.width,ae.height,E.format,E.type);for(let dt of E.layerUpdates){let Ye=ae.data.subarray(dt*pe/ae.data.BYTES_PER_ELEMENT,(dt+1)*pe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,ae.width,ae.height,1,Ee,ke,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ee,ke,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,ae.width,ae.height,ae.depth,0,Ee,ke,ae.data);else if(E.isData3DTexture)Se?(Le&&t.texStorage3D(n.TEXTURE_3D,st,V,ae.width,ae.height,ae.depth),Ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ee,ke,ae.data)):t.texImage3D(n.TEXTURE_3D,0,V,ae.width,ae.height,ae.depth,0,Ee,ke,ae.data);else if(E.isFramebufferTexture){if(Le)if(Se)t.texStorage2D(n.TEXTURE_2D,st,V,ae.width,ae.height);else{let pe=ae.width,dt=ae.height;for(let Ye=0;Ye<st;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,V,pe,dt,0,Ee,ke,null),pe>>=1,dt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let pe=n.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==pe){pe.appendChild(ae),h.add(E),pe.onpaint=mt=>{let gn=mt.changedElements;for(let mi of h)gn.includes(mi.image)&&(mi.needsUpdate=!0)},pe.requestPaint();return}let dt;try{dt=pe.getElementImageDefaultSize(ae)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;pe.requestPaint();return}let Ye=Math.ceil(dt.width),Fe=Math.ceil(dt.height);if(Ye===0||Fe===0)return;(Le||I.__width!==Ye||I.__height!==Fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ye,Fe,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Ye,I.__height=Fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:Ye,height:Fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(Se&&Le){let pe=$(de[0]);t.texStorage2D(n.TEXTURE_2D,st,V,pe.width,pe.height)}for(let pe=0,dt=de.length;pe<dt;pe++)re=de[pe],Se?Ue&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ee,ke,re):t.texImage2D(n.TEXTURE_2D,pe,V,Ee,ke,re);E.generateMipmaps=!1}else if(Se){if(Le){let pe=$(ae);t.texStorage2D(n.TEXTURE_2D,st,V,pe.width,pe.height)}Ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,ke,ae)}else t.texImage2D(n.TEXTURE_2D,0,V,Ee,ke,ae);A(E)&&E.mipmapsAutoUpdate===!0&&b(te),ge.__version=ce.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Be(I,E,k){if(E.image.length!==6)return;let te=vt(I,E),Q=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let ce=i.get(Q);if(Q.version!==ce.__version||te===!0){t.activeTexture(n.TEXTURE0+k);let ge=At.getPrimaries(At.workingColorSpace),oe=E.colorSpace===Ji?null:At.getPrimaries(E.colorSpace),ae=E.colorSpace===Ji||ge===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ee=E.isCompressedTexture||E.image[0].isCompressedTexture,ke=E.image[0]&&E.image[0].isDataTexture,V=[];for(let Fe=0;Fe<6;Fe++)!Ee&&!ke?V[Fe]=_(E.image[Fe],!0,s.maxCubemapSize):V[Fe]=ke?E.image[Fe].image:E.image[Fe],V[Fe]=Qe(E,V[Fe]);let re=V[0],de=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),Le=y(E.internalFormat,de,Se,E.normalized,E.colorSpace),Ue=E.isVideoTexture!==!0,st=ce.__version===void 0||te===!0,pe=Q.dataReady,dt=M(E,re);it(n.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(Le=v(E.format===Fi,E.type),st)if(Ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Le,re.width,re.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,re.width,re.height,0,de,Se,null)}else if(Ee){Ue&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Le,re.width,re.height);for(let Fe=0;Fe<6;Fe++){Ye=V[Fe].mipmaps;for(let mt=0;mt<Ye.length;mt++){let gn=Ye[mt];E.format!==wi?de!==null?Ue?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,mt,0,0,gn.width,gn.height,de,gn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,mt,Le,gn.width,gn.height,0,gn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,mt,0,0,gn.width,gn.height,de,Se,gn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,mt,Le,gn.width,gn.height,0,de,Se,gn.data)}}}else{if(Ye=E.mipmaps,Ue&&st){Ye.length>0&&dt++;let Fe=$(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Le,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(ke){Ue?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,V[Fe].width,V[Fe].height,de,Se,V[Fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,V[Fe].width,V[Fe].height,0,de,Se,V[Fe].data);for(let mt=0;mt<Ye.length;mt++){let mi=Ye[mt].image[Fe].image;Ue?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,mt+1,0,0,mi.width,mi.height,de,Se,mi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,mt+1,Le,mi.width,mi.height,0,de,Se,mi.data)}}else{Ue?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,de,Se,V[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,de,Se,V[Fe]);for(let mt=0;mt<Ye.length;mt++){let gn=Ye[mt];Ue?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,mt+1,0,0,de,Se,gn.image[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,mt+1,Le,de,Se,gn.image[Fe])}}}A(E)&&E.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ce.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ae(I,E,k,te,Q,ce){let ge=r.convert(k.format,k.colorSpace),oe=r.convert(k.type),ae=y(k.internalFormat,ge,oe,k.normalized,k.colorSpace),Ee=i.get(E),ke=i.get(k);if(ke.__renderTarget=E,!Ee.__hasExternalTextures){let V=Math.max(1,E.width>>ce),re=Math.max(1,E.height>>ce);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,ae,V,re,E.depth,0,ge,oe,null):t.texImage2D(Q,ce,ae,V,re,0,ge,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Te(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,ke.__webglTexture,0,zt(E)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,ke.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(I,E,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let te=E.depthTexture,Q=te&&te.isDepthTexture?te.type:null,ce=v(E.stencilBuffer,Q),ge=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(E),ce,E.width,E.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(E),ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ce,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,I)}else{let te=E.textures;for(let Q=0;Q<te.length;Q++){let ce=te[Q],ge=r.convert(ce.format,ce.colorSpace),oe=r.convert(ce.type),ae=y(ce.internalFormat,ge,oe,ce.normalized,ce.colorSpace);Te(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(E),ae,E.width,E.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(E),ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ae,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(I,E,k){let te=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(E.depthTexture);Q.__renderTarget=E;let ce=te?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||ce.width!==E.width||ce.height!==E.height)&&(ce.width=E.width,ce.height=E.height,E.depthTexture.needsUpdate=!0),te?ue(E.depthTexture,0):fe(E.depthTexture,0);let ge=Q.__webglTexture,oe=zt(E),ae=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,Ee=E.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Di)Te(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ae,ge,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ae,ge,0);else if(E.depthTexture.format===Fi)Te(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ae,ge,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ae,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(I){let E=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=te}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)We(E.__webglFramebuffer[te],I,te);else I.texture.mipmaps.length>0?We(E.__webglFramebuffer[0],I,0):We(E.__webglFramebuffer,I,0);else if(k){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=n.createRenderbuffer(),at(E.__webglDepthbuffer[te],I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),at(E.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(I,E,k){let te=i.get(I);E!==void 0&&Ae(te.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&pt(I)}function It(I){let E=I.texture,k=i.get(I),te=i.get(E);I.addEventListener("dispose",P),R(I);let Q=I.textures,ce=I.isWebGLCubeRenderTarget===!0,ge=Q.length>1;if(ge||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=E.version,o.memory.textures++),ce){k.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0){k.__webglFramebuffer[oe]=[];for(let ae=0;ae<E.mipmaps.length;ae++)k.__webglFramebuffer[oe][ae]=n.createFramebuffer()}else k.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(E.mipmaps.length>0){k.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)k.__webglFramebuffer[oe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ge)for(let oe=0,ae=Q.length;oe<ae;oe++){let Ee=i.get(Q[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Te(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let ae=Q[oe];k.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[oe]);let Ee=r.convert(ae.format,ae.colorSpace),ke=r.convert(ae.type),V=y(ae.internalFormat,Ee,ke,ae.normalized,ae.colorSpace,I.isXRRenderTarget===!0),re=zt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,V,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,k.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),at(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),it(n.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Ae(k.__webglFramebuffer[oe][ae],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else Ae(k.__webglFramebuffer[oe],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);A(E)?b(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let oe=0,ae=Q.length;oe<ae;oe++){let Ee=Q[oe],ke=i.get(Ee),V=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(V=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,ke.__webglTexture),it(V,Ee),Ae(k.__webglFramebuffer,I,Ee,n.COLOR_ATTACHMENT0+oe,V,0),A(Ee)&&b(V)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,te.__webglTexture),it(oe,E),E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Ae(k.__webglFramebuffer[ae],I,E,n.COLOR_ATTACHMENT0,oe,ae);else Ae(k.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,oe,0);A(E)?b(oe):E.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&pt(I)}function X(I){let E=I.textures;for(let k=0,te=E.length;k<te;k++){let Q=E[k];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let ce=w(I),ge=i.get(Q).__webglTexture;t.bindTexture(ce,ge),b(ce),t.unbindTexture()}}}let nn=[];function ht(I){if(I.samples>0){if(Te(I)===!1){let E=I.textures,k=I.width,te=I.height,Q=n.COLOR_BUFFER_BIT,ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(I),oe=E.length>1;if(oe)for(let Ee=0;Ee<E.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ee=0;Ee<E.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ee]);let ke=i.get(E[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,k,te,0,0,k,te,Q,n.NEAREST),l===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&nn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Ee=0;Ee<E.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ee]);let ke=i.get(E[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function zt(I){return Math.min(s.maxSamples,I.samples)}function Te(I){let E=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Kt(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Qe(I,E){let k=I.colorSpace,te=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Ps&&k!==Ji&&(At.getTransfer(k)===Gt?(te!==wi||Q!==kn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",k)),E}function $(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=W,this.getTextureUnits=ee,this.setTextureUnits=he,this.setTexture2D=fe,this.setTexture2DArray=Ie,this.setTexture3D=be,this.setTextureCube=ue,this.rebindTextures=ft,this.setupRenderTarget=It,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Te,this.dispose=L}function N2(n,e){function t(i,s=Ji){let r,o=At.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fu)return n.BYTE;if(i===du)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===xu)return n.RGB;if(i===wi)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===ml)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===Po||i===Io||i===Lo||i===Do)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===yl||i===bl||i===Ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===Tl||i===wl||i===Al||i===El||i===No||i===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sl||i===Tl)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return r.COMPRESSED_R11_EAC;if(i===El)return r.COMPRESSED_SIGNED_R11_EAC;if(i===No)return r.COMPRESSED_RG11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===Gl||i===kl||i===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Wl||i===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Hl)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Yl||i===Uo||i===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var U2=`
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

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zn({vertexShader:U2,fragmentShader:F2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Et(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends Ni{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Bu,m={},_=t.getContextAttributes(),A=null,b=null,w=[],y=[],v=new se,M=null,R=null,S=new Pn;S.viewport=new Yt;let T=new Pn;T.viewport=new Yt;let P=[S,T],C=new cl,U=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let fe=w[j];return fe===void 0&&(fe=new _r,w[j]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(j){let fe=w[j];return fe===void 0&&(fe=new _r,w[j]=fe),fe.getGripSpace()},this.getHand=function(j){let fe=w[j];return fe===void 0&&(fe=new _r,w[j]=fe),fe.getHandSpace()};function F(j){let fe=y.indexOf(j.inputSource);if(fe===-1)return;let Ie=w[fe];Ie!==void 0&&(Ie.update(j.inputSource,j.frame,c||o),Ie.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",B);for(let j=0;j<w.length;j++){let fe=y[j];fe!==null&&(y[j]=null,w[j].disconnect(fe))}U=null,L=null,g.reset();for(let j in m)delete m[j];if(e.setRenderTarget(A),f=null,d=null,h=null,s=null,b=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,be=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=_.stencil?Fi:Di,be=_.stencil?Hs:$n);let $e={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new fn(d.textureWidth,d.textureHeight,{format:wi,type:kn,depthTexture:new Si(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new fn(f.framebufferWidth,f.framebufferHeight,{format:wi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(j){for(let fe=0;fe<j.removed.length;fe++){let Ie=j.removed[fe],be=y.indexOf(Ie);be>=0&&(y[be]=null,w[be].disconnect(Ie))}for(let fe=0;fe<j.added.length;fe++){let Ie=j.added[fe],be=y.indexOf(Ie);if(be===-1){for(let $e=0;$e<w.length;$e++)if($e>=y.length){y.push(Ie),be=$e;break}else if(y[$e]===null){y[$e]=Ie,be=$e;break}if(be===-1)break}let ue=w[be];ue&&ue.connect(Ie)}}function z(j,fe){fe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(fe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let fe=j.near,Ie=j.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Ie=g.depthFar)),C.near=T.near=S.near=fe,C.far=T.far=S.far=Ie,(U!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,L=C.far),C.layers.mask=j.layers.mask|6,S.layers.mask=C.layers.mask&-5,T.layers.mask=C.layers.mask&-3;let be=j.parent,ue=C.cameras;z(C,be);for(let $e=0;$e<ue.length;$e++)z(ue[$e],be);C.projectionMatrix.copy(S.projectionMatrix),C.projectionMatrixInverse.copy(S.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),W(j,C,be)};function W(j,fe,Ie){Ie===null?j.matrix.copy(fe.matrixWorld):(j.matrix.copy(Ie.matrixWorld),j.matrix.invert(),j.matrix.multiply(fe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Fa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(j){return m[j]};let ee=null;function he(j,fe){if(u=fe.getViewerPose(c||o),p=fe,u!==null){let Ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let be=!1;Ie.length!==C.cameras.length&&(C.cameras.length=0,be=!0);for(let Ne=0;Ne<Ie.length;Ne++){let it=Ie[Ne],vt=null;if(f!==null)vt=f.getViewport(it);else{let we=h.getViewSubImage(d,it);vt=we.viewport,Ne===0&&(e.setRenderTargetTextures(b,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(b))}let le=P[Ne];le===void 0&&(le=new Pn,le.layers.enable(Ne),le.viewport=new Yt,P[Ne]=le),le.matrix.fromArray(it.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(it.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(vt.x,vt.y,vt.width,vt.height),Ne===0&&(C.matrix.copy(le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),be===!0&&C.cameras.push(le)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Ne=h.getDepthInformation(Ie[0]);Ne&&Ne.isValid&&Ne.texture&&g.init(Ne,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Ne=0;Ne<Ie.length;Ne++){let it=Ie[Ne].camera;if(it){let vt=m[it];vt||(vt=new fo,m[it]=vt);let le=h.getCameraImage(it);vt.sourceTexture=le}}}}for(let Ie=0;Ie<w.length;Ie++){let be=y[Ie],ue=w[Ie];be!==null&&ue!==void 0&&ue.update(be,fe,c||o)}ee&&ee(j,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),p=null}let _e=new Md;_e.setAnimationLoop(he),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}},O2=new Ct,Ld=new ct;Ld.set(-1,0,0,0,1,0,0,0,1);function B2(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,wu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),A=_.envMap,b=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(O2.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ld),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z2(n,e,t,i){let s={},r={};function o(_,A){let b=A.program;i.uniformBlockBinding(_,b,s[_.id])}function a(_,A){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));let w=A.program;i.updateUBOMapping(_,w);let y=e.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let A=n.createBuffer(),b=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],b=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,v=b.length;y<v;y++){let M=b[y];if(Array.isArray(M))for(let R=0,S=M.length;R<S;R++)u(M[R],y,R,w);else u(M,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,A,b,w){if(d(_,A,b,w)===!0){let y=_.__offset,v=_.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){let S=v[R],T=x(S,!0);h(S,_.__data,M),M+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,_.__data)}}function h(_,A,b){typeof _=="number"||typeof _=="boolean"?A[b]=_:_.isMatrix3?(A[b]=_.elements[0],A[b+1]=_.elements[1],A[b+2]=_.elements[2],A[b+3]=0,A[b+4]=_.elements[3],A[b+5]=_.elements[4],A[b+6]=_.elements[5],A[b+7]=0,A[b+8]=_.elements[6],A[b+9]=_.elements[7],A[b+10]=_.elements[8],A[b+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-b),b):_.toArray(A,b)}function d(_,A,b,w){let y=_.value,v=A+"_"+b;if(Array.isArray(y)){w[v]===void 0&&(w[v]=[]);let M=w[v],R=!1;for(let S=0;S<y.length;S++)f(y[S],M,S)===!0&&(R=!0);return R}return f(y,w,v)}function f(_,A,b){if(A[b]===void 0)return typeof _=="number"||typeof _=="boolean"?A[b]=_:ArrayBuffer.isView(_)?A[b]=_.slice():A[b]=_.clone(),!0;{let w=A[b];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return A[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let A=_.uniforms,b=0,w=16;for(let v=0,M=A.length;v<M;v++){let R=Array.isArray(A[v])?A[v]:[A[v]];for(let S=0,T=R.length;S<T;S++){let P=R[S],C=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(A[v])||Array.isArray(P.value),L=b;for(let G=0,B=C.length;G<B;G++){let z=C[G],W=x(z,U),ee=b%w,he=ee%W.boundary,_e=ee+he;b+=he,_e!==0&&w-_e<W.storage&&(b+=w-_e),G===0&&(L=b),b+=W.storage}let F=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new F((b-L)/Float32Array.BYTES_PER_ELEMENT),P.__offset=L}}let y=b%w;return y>0&&(b+=w-y),_.__size=b,_.__cache={},this}function x(_,A){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let A=_.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var G2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function k2(){return Oi===null&&(Oi=new Ds(G2,16,16,vs,Jn),Oi.name="DFG_LUT",Oi.minFilter=On,Oi.magFilter=On,Oi.wrapS=Ii,Oi.wrapT=Ii,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var ec=class{constructor(e={}){let{canvas:t=Hf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,g=new Set([vl,xl,gl]),m=new Set([kn,$n,Rr,Hs,dl,pl]),_=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,v=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,T=!1,P=null,C=null,U=null,L=null;this._outputColorSpace=Lt;let F=0,G=0,B=null,z=-1,W=null,ee=new Yt,he=new Yt,_e=null,j=new xe(0),fe=0,Ie=t.width,be=t.height,ue=1,$e=null,yt=null,Ne=new Yt(0,0,Ie,be),it=new Yt(0,0,Ie,be),vt=!1,le=new us,we=new Ga,Me=!1,Be=!1,Ae=new Ct,at=new O,We=new Yt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function It(){return B===null?ue:1}let X=i;function nn(D,q){return t.getContext(D,q)}let ht,zt,Te,Kt,Qe,$,I,E,k,te,Q,ce,ge,oe,ae,Ee,ke,V,re,de,Se,Le,Ue;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),X===null){let q="webgl2";if(X=nn(q,D),X===null)throw nn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(D){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),nt("WebGLRenderer: "+D.message),D}function st(){ht=new K1(X),ht.init(),Se=new N2(X,ht),zt=new k1(X,ht,e,Se),Te=new L2(X,ht),zt.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),C=X.createFramebuffer(),U=X.createFramebuffer(),L=X.createFramebuffer(),Kt=new tx(X),Qe=new v2,$=new D2(X,ht,Te,Qe,zt,Se,Kt),I=new j1(S),E=new e0(X),Le=new z1(X,E),k=new Q1(X,E,Kt,Le),te=new ix(X,k,E,Le,Kt),V=new nx(X,zt,$),ae=new V1(Qe),Q=new x2(S,I,ht,zt,Le,ae),ce=new B2(S,Qe),ge=new y2,oe=new A2(ht),ke=new B1(S,I,Te,te,p,l),Ee=new I2(S,te,zt),Ue=new z2(X,Kt,zt,Te),re=new G1(X,ht,Kt),de=new ex(X,ht,Kt),Kt.programs=Q.programs,S.capabilities=zt,S.extensions=ht,S.properties=Qe,S.renderLists=ge,S.shadowMap=Ee,S.state=Te,S.info=Kt}x!==kn&&(R=new rx(x,t.width,t.height,a,s,r));let pe=new zu(S,X);this.xr=pe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let D=ht.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ht.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(D){D===void 0||D===ue||(ue=D,this.setSize(Ie,be,!1))},this.getSize=function(D){return D.set(Ie,be)},this.setSize=function(D,q,ne=!0){if(pe.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=D,be=q,t.width=Math.floor(D*ue),t.height=Math.floor(q*ue),ne===!0&&(t.style.width=D+"px",t.style.height=q+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(Ie*ue,be*ue).floor()},this.setDrawingBufferSize=function(D,q,ne){Ie=D,be=q,ue=ne,t.width=Math.floor(D*ne),t.height=Math.floor(q*ne),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,D,q)},this.setEffects=function(D){if(x===kn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let q=0;q<D.length;q++)if(D[q].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(ee)},this.getViewport=function(D){return D.copy(Ne)},this.setViewport=function(D,q,ne,J){D.isVector4?Ne.set(D.x,D.y,D.z,D.w):Ne.set(D,q,ne,J),Te.viewport(ee.copy(Ne).multiplyScalar(It()).round())},this.getScissor=function(D){return D.copy(it)},this.setScissor=function(D,q,ne,J){D.isVector4?it.set(D.x,D.y,D.z,D.w):it.set(D,q,ne,J),Te.scissor(he.copy(it).multiplyScalar(It()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(D){Te.setScissorTest(vt=D)},this.setOpaqueSort=function(D){$e=D},this.setTransparentSort=function(D){yt=D},this.getClearColor=function(D){return D.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(D=!0,q=!0,ne=!0){let J=0;if(D){let K=!1;if(B!==null){let Ce=B.texture.format;K=g.has(Ce)}if(K){let Ce=B.texture.type,Ve=m.has(Ce),Re=ke.getClearColor(),ze=ke.getClearAlpha(),Ke=Re.r,lt=Re.g,wt=Re.b;Ve?(_[0]=Ke,_[1]=lt,_[2]=wt,_[3]=ze,X.clearBufferuiv(X.COLOR,0,_)):(A[0]=Ke,A[1]=lt,A[2]=wt,A[3]=ze,X.clearBufferiv(X.COLOR,0,A))}else J|=X.COLOR_BUFFER_BIT}q&&(J|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&X.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),P=D},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),R!==null&&R.dispose(),ke.dispose(),ge.dispose(),oe.dispose(),$.dispose(),Qe.dispose(),I.dispose(),te.dispose(),k.dispose(),Le.dispose(),Ue.dispose(),Q.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",mh),pe.removeEventListener("sessionend",gh),Ms.stop()};function dt(D){D.preventDefault(),Mu("WebGLRenderer: Context Lost."),T=!0}function Ye(){Mu("WebGLRenderer: Context Restored."),T=!1;let D=Kt.autoReset,q=Ee.enabled,ne=Ee.autoUpdate,J=Ee.needsUpdate,K=Ee.type;st(),Kt.autoReset=D,Ee.enabled=q,Ee.autoUpdate=ne,Ee.needsUpdate=J,Ee.type=K}function Fe(D){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function mt(D){let q=D.target;q.removeEventListener("dispose",mt),gn(q)}function gn(D){mi(D),Qe.remove(D)}function mi(D){let q=Qe.get(D).programs;q!==void 0&&(q.forEach(function(ne){Q.releaseProgram(ne)}),(D.isShaderMaterial||D.isNodeMaterial)&&Q.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,ne,J,K,Ce){q===null&&(q=pt);let Ve=K.isMesh&&K.matrixWorld.determinantAffine()<0,Re=Ip(D,q,ne,J,K);Te.setMaterial(J,Ve);let ze=ne.index,Ke=1;if(J.wireframe===!0){if(ze=k.getWireframeAttribute(ne),ze===void 0)return;Ke=2}let lt=ne.drawRange,wt=ne.attributes.position,qe=lt.start*Ke,bt=(lt.start+lt.count)*Ke;Ce!==null&&(qe=Math.max(qe,Ce.start*Ke),bt=Math.min(bt,(Ce.start+Ce.count)*Ke)),ze!==null?(qe=Math.max(qe,0),bt=Math.min(bt,ze.count)):wt!=null&&(qe=Math.max(qe,0),bt=Math.min(bt,wt.count));let cn=bt-qe;if(cn<0||cn===1/0)return;Le.setup(K,J,Re,ne,ze);let $t,qt=re;if(ze!==null&&($t=E.get(ze),qt=de,qt.setIndex($t)),K.isMesh)J.wireframe===!0?(Te.setLineWidth(J.wireframeLinewidth*It()),qt.setMode(X.LINES)):qt.setMode(X.TRIANGLES);else if(K.isLine){let An=J.linewidth;An===void 0&&(An=1),Te.setLineWidth(An*It()),K.isLineSegments?qt.setMode(X.LINES):K.isLineLoop?qt.setMode(X.LINE_LOOP):qt.setMode(X.LINE_STRIP)}else K.isPoints?qt.setMode(X.POINTS):K.isSprite&&qt.setMode(X.TRIANGLES);if(K.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))qt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let An=K._multiDrawStarts,He=K._multiDrawCounts,Fn=K._multiDrawCount,Ot=ze?E.get(ze).bytesPerElement:1,Ss=Qe.get(J).currentProgram.getUniforms();for(let En=0;En<Fn;En++)Ss.setValue(X,"_gl_DrawID",En),qt.render(An[En]/Ot,He[En])}else if(K.isInstancedMesh)qt.renderInstances(qe,cn,K.count);else if(ne.isInstancedBufferGeometry){let An=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,He=Math.min(ne.instanceCount,An);qt.renderInstances(qe,cn,He)}else qt.render(qe,cn)};function ph(D,q,ne,J){P!==null&&D.isNodeMaterial&&P.setObject(J,D),Me===!0&&ae.setState(D,ne,!1),D.transparent===!0&&D.side===Ut&&D.forceSinglePass===!1?(D.side=mn,D.needsUpdate=!0,Xr(D,q,J),D.side=gs,D.needsUpdate=!0,Xr(D,q,J),D.side=Ut):Xr(D,q,J)}this.compile=function(D,q,ne=null){ne===null&&(ne=D),P!==null&&P.renderStart(D,q,ne),y=oe.get(ne),y.init(q),M.push(y),ne.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),D!==ne&&D.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),Be=this.localClippingEnabled,Me=ae.init(this.clippingPlanes,Be),Me===!0&&ae.setGlobalState(this.clippingPlanes,q),P!==null&&Ee.render(y.state.shadowsArray,ne,q);let J=new Set;return D.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let Ve=0;Ve<Ce.length;Ve++){let Re=Ce[Ve];ph(Re,ne,q,K),J.add(Re)}else ph(Ce,ne,q,K),J.add(Ce)}),y=M.pop(),P!==null&&P.renderEnd(),J},this.compileAsync=function(D,q,ne=null){let J=this.compile(D,q,ne);return new Promise(K=>{function Ce(){if(J.forEach(function(Ve){let ze=Qe.get(Ve).currentProgram;(ze===void 0||ze.isReady())&&J.delete(Ve)}),J.size===0){K(D);return}setTimeout(Ce,10)}ht.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let hc=null;function Rp(D){hc&&hc(D)}function mh(){Ms.stop()}function gh(){Ms.start()}let Ms=new Md;Ms.setAnimationLoop(Rp),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(D){hc=D,pe.setAnimationLoop(D),D===null?Ms.stop():Ms.start()},pe.addEventListener("sessionstart",mh),pe.addEventListener("sessionend",gh),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;P!==null&&P.renderStart(D,q);let ne=pe.enabled===!0&&pe.isPresenting===!0,J=R!==null&&(B===null||ne)&&R.begin(S,B);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(q),q=pe.getCamera()),D.isScene===!0&&D.onBeforeRender(S,D,q,B),y=oe.get(D,M.length),y.init(q),y.state.textureUnits=$.getTextureUnits(),M.push(y),Ae.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?we.setFromArrayCamera(q):le.setFromProjectionMatrix(Ae,si,q.reversedDepth),Be=this.localClippingEnabled,Me=ae.init(this.clippingPlanes,Be),w=ge.get(D,v.length),w.init(),v.push(w),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ve=S.xr.getDepthSensingMesh();Ve!==null&&fc(Ve,q,-1/0,S.sortObjects)}fc(D,q,0,S.sortObjects),w.finish(),P!==null&&P.updateLights(y.state.lightsArray),S.sortObjects===!0&&w.sort($e,yt),ft=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ft&&ke.addToRenderList(w,D),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ae.beginShadows();let K=y.state.shadowsArray;if(Ee.render(K,D,q),Me===!0&&ae.endShadows(),(J&&R.hasRenderPass())===!1){let Ve=w.opaque,Re=w.transmissive;if(y.setupLights(),q.isArrayCamera){let ze=q.cameras;if(Re.length>0)for(let Ke=0,lt=ze.length;Ke<lt;Ke++){let wt=ze[Ke];vh(Ve,Re,D,wt)}ft&&ke.render(D);for(let Ke=0,lt=ze.length;Ke<lt;Ke++){let wt=ze[Ke];xh(w,D,wt,wt.viewport)}}else Re.length>0&&vh(Ve,Re,D,q),ft&&ke.render(D),xh(w,D,q)}B!==null&&G===0&&($.updateMultisampleRenderTarget(B),$.updateRenderTargetMipmap(B)),J&&R.end(S),D.isScene===!0&&D.onAfterRender(S,D,q),Le.resetDefaultState(),z=-1,W=null,M.pop(),M.length>0?(y=M[M.length-1],$.setTextureUnits(y.state.textureUnits),Me===!0&&ae.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,P!==null&&P.renderEnd()};function fc(D,q,ne,J){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)ne=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){let Ve=q.isArrayCamera?we:le;if(!D.frustumCulled||D.intersectsFrustum(Ve)){J&&We.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ae);let Re=te.update(D),ze=D.material;ze.visible&&w.push(D,Re,ze,ne,We.z,null,q)}}else if(D.isMesh||D.isLine||D.isPoints){let Ve=q.isArrayCamera?we:le;if(!D.frustumCulled||D.intersectsFrustum(Ve)){let Re=te.update(D),ze=D.material;if(J&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),We.copy(D.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),We.copy(Re.boundingSphere.center)),We.applyMatrix4(D.matrixWorld).applyMatrix4(Ae)),Array.isArray(ze)){let Ke=Re.groups;for(let lt=0,wt=Ke.length;lt<wt;lt++){let qe=Ke[lt],bt=ze[qe.materialIndex];bt&&bt.visible&&w.push(D,Re,bt,ne,We.z,qe,q)}}else ze.visible&&w.push(D,Re,ze,ne,We.z,null,q)}}}let Ce=D.children;for(let Ve=0,Re=Ce.length;Ve<Re;Ve++)fc(Ce[Ve],q,ne,J)}function xh(D,q,ne,J){let{opaque:K,transmissive:Ce,transparent:Ve}=D;y.setupLightsView(ne),Me===!0&&ae.setGlobalState(S.clippingPlanes,ne),J&&Te.viewport(ee.copy(J)),K.length>0&&Yo(K,q,ne),Ce.length>0&&Yo(Ce,q,ne),Ve.length>0&&Yo(Ve,q,ne),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function vh(D,q,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[J.id]===void 0){let qe=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[J.id]=new fn(1,1,{generateMipmaps:!0,type:qe?Jn:kn,minFilter:Vs,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Ce=y.state.transmissionRenderTarget[J.id],Ve=J.viewport||ee;Ce.setSize(Ve.z*S.transmissionResolutionScale,Ve.w*S.transmissionResolutionScale);let Re=S.getRenderTarget(),ze=S.getActiveCubeFace(),Ke=S.getActiveMipmapLevel();S.setRenderTarget(Ce),S.getClearColor(j),fe=S.getClearAlpha(),fe<1&&S.setClearColor(16777215,.5),S.clear(),ft&&ke.render(ne);let lt=S.toneMapping;S.toneMapping=ui;let wt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),y.setupLightsView(J),Me===!0&&ae.setGlobalState(S.clippingPlanes,J),Yo(D,ne,J),$.updateMultisampleRenderTarget(Ce),$.updateRenderTargetMipmap(Ce),ht.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let bt=0,cn=q.length;bt<cn;bt++){let $t=q[bt],{object:qt,geometry:An,material:He,group:Fn}=$t;if(He.side===Ut&&qt.layers.test(J.layers)){let Ot=He.side;He.side=mn,He.needsUpdate=!0,_h(qt,ne,J,An,He,Fn),He.side=Ot,He.needsUpdate=!0,qe=!0}}qe===!0&&($.updateMultisampleRenderTarget(Ce),$.updateRenderTargetMipmap(Ce))}S.setRenderTarget(Re,ze,Ke),S.setClearColor(j,fe),wt!==void 0&&(J.viewport=wt),S.toneMapping=lt}function Yo(D,q,ne){let J=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Ce=D.length;K<Ce;K++){let Ve=D[K],{object:Re,geometry:ze,group:Ke}=Ve,lt=Ve.material;lt.allowOverride===!0&&J!==null&&(lt=J),Re.layers.test(ne.layers)&&_h(Re,q,ne,ze,lt,Ke)}}function _h(D,q,ne,J,K,Ce){P!==null&&K.isNodeMaterial&&P.setObject(D,K),D.onBeforeRender(S,q,ne,J,K,Ce),D.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(S,q,ne,J,D,Ce),K.transparent===!0&&K.side===Ut&&K.forceSinglePass===!1?(K.side=mn,K.needsUpdate=!0,S.renderBufferDirect(ne,q,J,K,D,Ce),K.side=gs,K.needsUpdate=!0,S.renderBufferDirect(ne,q,J,K,D,Ce),K.side=Ut):S.renderBufferDirect(ne,q,J,K,D,Ce),D.onAfterRender(S,q,ne,J,K,Ce)}function yh(D){let q=0;for(let ne of D)ne.texture!==null&&q++;return q}function Xr(D,q,ne){q.isScene!==!0&&(q=pt);let J=Qe.get(D),K=y.state.lights,Ce=y.state.shadowsArray,Ve=K.state.version,Re=Q.getParameters(D,K.state,Ce,q,ne,y.state.lightProbeGridArray),ze=Q.getProgramCacheKey(Re),Ke=J.programs;J.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?q.environment:null,J.fog=q.fog;let lt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;J.envMap=I.get(D.envMap||J.environment,lt),J.envMapRotation=J.environment!==null&&D.envMap===null?q.environmentRotation:D.envMapRotation,Ke===void 0&&(D.addEventListener("dispose",mt),Ke=new Map,J.programs=Ke,J.programVariants=new Map);let wt=Ke.get(ze);if(wt!==void 0){if(J.currentProgram===wt&&J.lightsStateVersion===Ve)return Mh(D,Re),wt}else Re.uniforms=Q.getUniforms(D),P!==null&&D.isNodeMaterial&&P.build(D,ne,Re),D.onBeforeCompile(Re,S),wt=Q.acquireProgram(Re,ze),Ke.set(ze,wt),J.uniforms=Re.uniforms;let qe=J.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(qe.clippingPlanes=ae.uniform),Mh(D,Re),J.needsLights=Dp(D),J.lightsStateVersion=Ve,J.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.sunLights.value=K.state.sun,qe.sunLightShadows.value=K.state.sunShadow,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.sunShadowMatrix.value=K.state.sunShadowMatrix,qe.sunShadowCascade.value=K.state.sunShadowCascade,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=yh(y.state.lightProbeGridArray),J.currentProgram=wt,J.uniformsList=null,wt}function Pp(D,q,ne,J,K){let Ce=Qe.get(D),Ve=Ce.currentProgram.id+","+J+","+K,Re=Ce.programVariants.get(Ve);return Re===void 0?(Re=Xr(D,q,ne),Ce.programVariants.set(Ve,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=J,Ce.toneMapping=K),Re}function bh(D){if(D.uniformsList===null){let q=D.currentProgram.getUniforms();D.uniformsList=Lr.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function Mh(D,q){let ne=Qe.get(D);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function Ip(D,q,ne,J,K){q.isScene!==!0&&(q=pt),$.resetTextureUnits();let Ce=q.fog,Ve=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?q.environment:null,Re=B===null?S.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:At.workingColorSpace,ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ke=I.get(J.envMap||Ve,ze),lt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,wt=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qe=!!ne.morphAttributes.position,bt=!!ne.morphAttributes.normal,cn=!!ne.morphAttributes.color,$t=ui;J.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&($t=S.toneMapping);let qt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,An=qt!==void 0?qt.length:0,He=Qe.get(J),Fn=y.state.lights;if(Me===!0&&(Be===!0||D!==W)){let Qt=D===W&&J.id===z;ae.setState(J,D,Qt)}let Ot=!1,Ss=!1;J.version===He.__version?He.needsLights&&He.lightsStateVersion!==Fn.state.version||K.isBatchedMesh&&He.batching===!1||!K.isBatchedMesh&&He.batching===!0||K.isBatchedMesh&&He.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&He.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&He.instancing===!1||!K.isInstancedMesh&&He.instancing===!0||K.isSkinnedMesh&&He.skinning===!1||!K.isSkinnedMesh&&He.skinning===!0||K.isInstancedMesh&&He.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&He.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&He.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&He.instancingMorph===!1&&K.morphTexture!==null||He.envMap!==Ke||J.fog===!0&&He.fog!==Ce||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ae.numPlanes||He.numIntersection!==ae.numIntersection)||He.vertexAlphas!==lt||He.vertexTangents!==wt||He.morphTargets!==qe||He.morphNormals!==bt||He.morphColors!==cn||He.morphTargetsCount!==An||He.numLightProbeGrids!==yh(y.state.lightProbeGridArray)?Ot=!0:(He.outputColorSpace!==Re||He.toneMapping!==$t)&&(Ss=!0):(Ot=!0,He.__version=J.version);let En=He.currentProgram;(Ot===!0||Ss===!0)&&(En=Ss===!0?Pp(J,q,K,Re,$t):Xr(J,q,K),P&&J.isNodeMaterial&&P.onUpdateProgram(J,En,He));let Zo=!1,ss=!1,Ts=!1,Nt=En.getUniforms(),wn=He.uniforms;if(Te.useProgram(En.program)&&(Zo=!0,ss=!0,Ts=!0),J.id!==z&&(z=J.id,ss=!0),Zo||W!==D){Te.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Nt.setValue(X,"projectionMatrix",D.projectionMatrix),Nt.setValue(X,"viewMatrix",D.matrixWorldInverse);let bn=Nt.map.cameraPosition;bn!==void 0&&bn.setValue(X,at.setFromMatrixPosition(D.matrixWorld)),zt.logarithmicDepthBuffer&&Nt.setValue(X,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Nt.setValue(X,"isOrthographic",D.isOrthographicCamera===!0),W!==D&&(W=D,ss=!0,Ts=!0)}if(He.needsLights&&(Fn.state.sunShadowMap.length>0&&Nt.setValue(X,"sunShadowMap",Fn.state.sunShadowMap,$),Fn.state.directionalShadowMap.length>0&&Nt.setValue(X,"directionalShadowMap",Fn.state.directionalShadowMap,$),Fn.state.spotShadowMap.length>0&&Nt.setValue(X,"spotShadowMap",Fn.state.spotShadowMap,$),Fn.state.pointShadowMap.length>0&&Nt.setValue(X,"pointShadowMap",Fn.state.pointShadowMap,$)),K.isSkinnedMesh){Nt.setOptional(X,K,"bindMatrix"),Nt.setOptional(X,K,"bindMatrixInverse");let Qt=K.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Nt.setValue(X,"boneTexture",Qt.boneTexture,$))}K.isBatchedMesh&&(Nt.setOptional(X,K,"batchingTexture"),Nt.setValue(X,"batchingTexture",K._matricesTexture,$),Nt.setOptional(X,K,"batchingIdTexture"),Nt.setValue(X,"batchingIdTexture",K._indirectTexture,$),Nt.setOptional(X,K,"batchingColorTexture"),K._colorsTexture!==null&&Nt.setValue(X,"batchingColorTexture",K._colorsTexture,$));let gi=ne.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&V.update(K,ne,En),(ss||He.receiveShadow!==K.receiveShadow)&&(He.receiveShadow=K.receiveShadow,Nt.setValue(X,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&q.environment!==null&&(wn.envMapIntensity.value=q.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=k2()),ss){if(Nt.setValue(X,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&Lp(wn,Ts),Ce&&J.fog===!0&&ce.refreshFogUniforms(wn,Ce),ce.refreshMaterialUniforms(wn,J,ue,be,y.state.transmissionRenderTarget[D.id]),He.needsLights&&He.numLightProbeGrids>0){let Qt=b,bn=0;for(let Ci of y.state.lightProbeGridArray)Ci.texture!==null&&(Qt.textures[bn]=Ci.texture,Qt.min[bn]=Ci.boundingBox.min,Qt.max[bn]=Ci.boundingBox.max,Qt.resolution[bn]=Ci.resolution,Qt.intensity[bn]=Ci.intensity,bn++);for(let Ci in Qt)Qt[Ci].length=bn;wn.probesSH.value=Qt.textures,wn.probesMin.value=Qt.min,wn.probesMax.value=Qt.max,wn.probesResolution.value=Qt.resolution,wn.probesIntensity.value=Qt.intensity}Lr.upload(X,bh(He),wn,$)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Lr.upload(X,bh(He),wn,$),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Nt.setValue(X,"center",K.center),Nt.setValue(X,"modelViewMatrix",K.modelViewMatrix),Nt.setValue(X,"normalMatrix",K.normalMatrix),Nt.setValue(X,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Qt=J.uniformsGroups;for(let bn=0,Ci=Qt.length;bn<Ci;bn++){let Th=Qt[bn];Ue.update(Th,En),Ue.bind(Th,En)}}return En}function Lp(D,q){D.ambientLightColor.needsUpdate=q,D.sunLights.needsUpdate=q,D.sunLightShadows.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function Dp(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(D,q,ne){let J=Qe.get(D);J.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Qe.get(D.texture).__webglTexture=q,Qe.get(D.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,q){let ne=Qe.get(D);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(D,q=0,ne=0){B=D,F=q,G=ne;let J=null,K=!1,Ce=!1;if(D){let Re=Qe.get(D);if(Re.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(X.FRAMEBUFFER,Re.__webglFramebuffer),ee.copy(D.viewport),he.copy(D.scissor),_e=D.scissorTest,Te.viewport(ee),Te.scissor(he),Te.setScissorTest(_e),z=-1;return}else if(Re.__webglFramebuffer===void 0)$.setupRenderTarget(D);else if(Re.__hasExternalTextures)$.rebindTextures(D,Qe.get(D.texture).__webglTexture,Qe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let lt=D.depthTexture;if(Re.__boundDepthTexture!==lt){if(lt!==null&&Qe.has(lt)&&(D.width!==lt.image.width||D.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(D)}}let ze=D.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ce=!0);let Ke=Qe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ke[q])?J=Ke[q][ne]:J=Ke[q],K=!0):D.samples>0&&$.useMultisampledRTT(D)===!1?J=Qe.get(D).__webglMultisampledFramebuffer:Array.isArray(Ke)?J=Ke[ne]:J=Ke,ee.copy(D.viewport),he.copy(D.scissor),_e=D.scissorTest}else ee.copy(Ne).multiplyScalar(ue).round(),he.copy(it).multiplyScalar(ue).round(),_e=vt;if(ne!==0&&(J=C),Te.bindFramebuffer(X.FRAMEBUFFER,J)&&Te.drawBuffers(D,J),Te.viewport(ee),Te.scissor(he),Te.setScissorTest(_e),K){let Re=Qe.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Re.__webglTexture,ne)}else if(Ce){let Re=q;for(let ze=0;ze<D.textures.length;ze++){let Ke=Qe.get(D.textures[ze]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ze,Ke.__webglTexture,ne,Re)}}else if(D!==null&&ne!==0){let Re=Qe.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Re.__webglTexture,ne)}z=-1};function Sh(D){let q=Qe.get(D);return(q.__readFormat!==D.format||q.__readType!==D.type)&&(q.__readFormat=D.format,q.__readType=D.type,q.__formatReadable=zt.textureFormatReadable(D.format),q.__typeReadable=zt.textureTypeReadable(D.type)),q}this.readRenderTargetPixels=function(D,q,ne,J,K,Ce,Ve,Re=0){if(!(D&&D.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve]),Array.isArray(ze)&&(ze=ze[0]),ze){let Ke=Te.getBoundFramebuffer(X.READ_FRAMEBUFFER);Te.bindFramebuffer(X.READ_FRAMEBUFFER,ze);try{let lt=D.textures[Re],wt=lt.format,qe=lt.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Re);let bt=Sh(lt);if(bt.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-J&&ne>=0&&ne<=D.height-K&&X.readPixels(q,ne,J,K,Se.convert(wt),Se.convert(qe),Ce)}finally{Te.bindFramebuffer(X.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(D,q,ne,J,K,Ce,Ve,Re=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve]),Array.isArray(ze)&&(ze=ze[0]),ze)if(q>=0&&q<=D.width-J&&ne>=0&&ne<=D.height-K){let Ke=Te.getBoundFramebuffer(X.READ_FRAMEBUFFER);Te.bindFramebuffer(X.READ_FRAMEBUFFER,ze);let lt=D.textures[Re],wt=lt.format,qe=lt.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Re);let bt=Sh(lt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,cn),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(q,ne,J,K,Se.convert(wt),Se.convert(qe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(X.READ_FRAMEBUFFER,Ke);let $t=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Xf(X,$t,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,cn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(cn),X.deleteSync($t),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,q=null,ne=0){let J=Math.pow(2,-ne),K=Math.floor(D.image.width*J),Ce=Math.floor(D.image.height*J),Ve=q!==null?q.x:0,Re=q!==null?q.y:0;$.setTexture2D(D,0),Te.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ne,0,0,Ve,Re,K,Ce),Te.unbindTexture()},this.copyTextureToTexture=function(D,q,ne=null,J=null,K=0,Ce=0){let Ve,Re,ze,Ke,lt,wt,qe,bt,cn,$t=D.isCompressedTexture?D.mipmaps[Ce]:D.image;if(ne!==null)Ve=ne.max.x-ne.min.x,Re=ne.max.y-ne.min.y,ze=ne.isBox3?ne.max.z-ne.min.z:1,Ke=ne.min.x,lt=ne.min.y,wt=ne.isBox3?ne.min.z:0;else{let Nt=Math.pow(2,-K);Ve=Math.floor(D.width*Nt),Re=Math.floor(D.height*Nt),D.isDataArrayTexture?ze=$t.depth:D.isData3DTexture?ze=Math.floor($t.depth*Nt):ze=1,Ke=0,lt=0,wt=0}J!==null?(qe=J.x,bt=J.y,cn=J.z):(qe=0,bt=0,cn=0);let qt=Se.convert(q.format),An=Se.convert(q.type),He;q.isData3DTexture?($.setTexture3D(q,0),He=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?($.setTexture2DArray(q,0),He=X.TEXTURE_2D_ARRAY):($.setTexture2D(q,0),He=X.TEXTURE_2D),Te.activeTexture(X.TEXTURE0),Te.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Te.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Te.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let Fn=Te.getParameter(X.UNPACK_ROW_LENGTH),Ot=Te.getParameter(X.UNPACK_IMAGE_HEIGHT),Ss=Te.getParameter(X.UNPACK_SKIP_PIXELS),En=Te.getParameter(X.UNPACK_SKIP_ROWS),Zo=Te.getParameter(X.UNPACK_SKIP_IMAGES);Te.pixelStorei(X.UNPACK_ROW_LENGTH,$t.width),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,$t.height),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,Ke),Te.pixelStorei(X.UNPACK_SKIP_ROWS,lt),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,wt);let ss=D.isDataArrayTexture||D.isData3DTexture,Ts=q.isDataArrayTexture||q.isData3DTexture;if(D.isDepthTexture){let Nt=Qe.get(D),wn=Qe.get(q),gi=Qe.get(Nt.__renderTarget),Qt=Qe.get(wn.__renderTarget);Te.bindFramebuffer(X.READ_FRAMEBUFFER,gi.__webglFramebuffer),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let bn=0;bn<ze;bn++)ss&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qe.get(D).__webglTexture,K,wt+bn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qe.get(q).__webglTexture,Ce,cn+bn)),X.blitFramebuffer(Ke,lt,Ke+Ve,lt+Re,qe,bt,qe+Ve,bt+Re,X.DEPTH_BUFFER_BIT,X.NEAREST);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(K!==0||D.isRenderTargetTexture||Qe.has(D)){let Nt=Qe.get(D),wn=Qe.get(q);Te.bindFramebuffer(X.READ_FRAMEBUFFER,U),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,L);for(let gi=0;gi<ze;gi++)ss?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Nt.__webglTexture,K,wt+gi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Nt.__webglTexture,K),Ts?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wn.__webglTexture,Ce,cn+gi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wn.__webglTexture,Ce),K!==0?X.blitFramebuffer(Ke,lt,Ke+Ve,lt+Re,qe,bt,qe+Ve,bt+Re,X.COLOR_BUFFER_BIT,X.NEAREST):Ts?X.copyTexSubImage3D(He,Ce,qe,bt,cn+gi,Ke,lt,Ve,Re):X.copyTexSubImage2D(He,Ce,qe,bt,Ke,lt,Ve,Re);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ts?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(He,Ce,qe,bt,cn,Ve,Re,ze,qt,An,$t.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(He,Ce,qe,bt,cn,$t.width,$t.height,ze,qt,$t.data):X.texSubImage3D(He,Ce,qe,bt,cn,Ve,Re,ze,qt,An,$t):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ce,qe,bt,Ve,Re,qt,An,$t.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ce,qe,bt,$t.width,$t.height,qt,$t.data):X.texSubImage2D(X.TEXTURE_2D,Ce,qe,bt,Ve,Re,qt,An,$t);Te.pixelStorei(X.UNPACK_ROW_LENGTH,Fn),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ot),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,Ss),Te.pixelStorei(X.UNPACK_SKIP_ROWS,En),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,Zo),Ce===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(He),Te.unbindTexture()},this.initRenderTarget=function(D){Qe.get(D).__webglFramebuffer===void 0&&$.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?$.setTextureCube(D,0):D.isData3DTexture?$.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?$.setTexture2DArray(D,0):$.setTexture2D(D,0),Te.unbindTexture()},this.resetState=function(){F=0,G=0,B=null,Te.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var ic=class extends cs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Rt;e.deleteAttribute("uv");let t=new _n({side:mn}),i=new _n,s=new Os(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Dn(e,i,6),a=new jt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Xe(e,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Xe(e,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Xe(e,Fr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Xe(e,Fr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Xe(e,Fr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Xe(e,Fr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fr(n){return new bo({color:0,emissive:16777215,emissiveIntensity:n})}var Ud=new Float64Array(1),Dd=new Int32Array(Ud.buffer);function Fd(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let y of i)s+=y.itemSize;let r=i.length>0?i[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),h=0;for(let y of i){let v=y.itemSize;for(let M=0;M<r;M++)for(let R=0;R<v;R++){let S=Math.trunc(y.getComponent(M,R)*l+c)+0;u[M*s+h+R]=S===S?S:.5}h+=v}let d=1;for(;d<r*2;)d<<=1;let f=d-1,p=new Uint32Array(d).fill(4294967295),x=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),m=new Uint32Array(o),_=0;for(let y=0;y<o;y++){let v=t?t.getX(y):y,M=x[v];if(M===4294967295){let R=v*s,S=-2128831035;for(let P=0;P<s;P++)Ud[0]=u[R+P],S^=Dd[0]^Dd[1],S=Math.imul(S,2654435761),S^=S>>>16;S=Math.imul(S,2246822507),S^=S>>>13,S=Math.imul(S,3266489909),S^=S>>>16;let T=S&f;for(;;){let P=p[T];if(P===4294967295){g[_]=v,M=_++,p[T]=v;break}let C=P*s,U=!0;for(let L=0;L<s;L++)if(u[C+L]!==u[R+L]){U=!1;break}if(U){M=x[P];break}T=T+1&f}x[v]=M}m[y]=M}let A=g.subarray(0,_),b=new Map,w=n.clone();for(let y in n.attributes)w.setAttribute(y,Nd(n.attributes[y],A,b));for(let y in n.morphAttributes)w.morphAttributes[y]=n.morphAttributes[y].map(v=>Nd(v,A,b));return w.setIndex(_>65535?new Ls(m.buffer,1):new Is(m,1)),w}function Nd(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var zo=new O;function fi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;zo.copy(e),zo[i]=0,zo.normalize();let c=.5*o/(o+a),u=1-zo.angleTo(n)/l;return Math.sign(zo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var sc=class n extends Rt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,u=new O(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new O,g=.5/o;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[_+0]=fi(x,c,"z","y",r,i),f[_+1]=1-fi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[_+0]=1-fi(x,c,"z","y",r,i),f[_+1]=1-fi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[_+0]=1-fi(x,c,"x","z",r,e),f[_+1]=fi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[_+0]=1-fi(x,c,"x","z",r,e),f[_+1]=1-fi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[_+0]=1-fi(x,c,"x","y",r,e),f[_+1]=1-fi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[_+0]=fi(x,c,"x","y",r,e),f[_+1]=1-fi(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var an=n=>{let e=[...String(n)].reduce((t,i)=>Math.imul(t^i.codePointAt(0),16777619)>>>0,2166136261);return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},N=(n,{r:e=.8,m:t=0,e:i,ei:s=1,mapa:r,relieve:o,rep:a,dos:l,plano:c}={})=>{let u=new _n({color:n,roughness:e,metalness:t,...i&&{emissive:i,emissiveIntensity:s},...l&&{side:Ut},flatShading:!!c});return r&&(u.map=a?V2(r,a):r,o&&(u.bumpMap=u.map,u.bumpScale=o)),u},V2=(n,[e,t])=>{let i=n.clone();return i.wrapS=i.wrapT=Ln,i.repeat.set(e,t),i.needsUpdate=!0,i},Ge=(n,e="#cccccc")=>n==="metal"?N(e,{m:1,r:.24}):n==="oro"?N("#ffc53d",{m:.8,r:.24,e:"#a86400",ei:.4}):n==="cristal"?new pn({color:e,roughness:.06,metalness:0,transparent:!0,opacity:.34,clearcoat:1,envMapIntensity:1.8,side:Ut,depthWrite:!1}):n==="luz"?N(e,{e,ei:2.2}):n==="madera"?N("#ffffff",{mapa:Pt("madera"),r:.75,relieve:1}):n==="mate"?N(e,{r:1}):new pn({color:e,roughness:.38,clearcoat:.5,clearcoatRoughness:.3});function H(n,e,t,i,s=.02){let r=new Xe(s>.004?new sc(n,e,t,3,Math.min(s,n/2.01,e/2.01,t/2.01)):new Rt(n,e,t),i);return r.castShadow=r.receiveShadow=!0,r}var Z=(n,e,t=0,i=0,s=0)=>{let r=new Xe(n,e);return r.castShadow=r.receiveShadow=!0,r.position.set(t,i,s),r};function Zt(n,e,t,i=!0){let s=new Dn(n,e,t.length),r=new jt;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r??[0,0,0]),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix),o.c&&s.setColorAt(a,new xe(o.c))}),s.castShadow=i,s.receiveShadow=!0,s.frustumCulled=!1,s}var Gu=new Map;function Pt(n){if(Gu.has(n))return Gu.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),s=an(n),r=(a,l)=>{for(let c=0;c<a;c++){i.fillStyle=s()<.5?`rgba(0,0,0,${l*s()})`:`rgba(255,255,255,${l*s()})`;let u=1+s()*5;i.fillRect(s()*e,s()*e,u,u)}};if(n==="huellas"){i.fillStyle="#808080",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){let l=s()*e,c=s()*e;i.strokeStyle=`rgba(${s()<.5?60:190},${s()<.5?60:190},120,.3)`,i.lineWidth=3;for(let u=1;u<7;u++)i.beginPath(),i.ellipse(l,c,u*7,u*9,a,0,5),i.stroke()}for(let a=0;a<60;a++){let l=s()*e,c=s()*e,u=i.createRadialGradient(l,c,0,l,c,50);u.addColorStop(0,s()<.5?"rgba(20,20,20,.35)":"rgba(235,235,235,.35)"),u.addColorStop(1,"rgba(128,128,128,0)"),i.fillStyle=u,i.fillRect(l-50,c-50,100,100)}}if(n==="adoquin"){i.fillStyle="#4d525b",i.fillRect(0,0,e,e);for(let a=0;a<9;a++)for(let l=0;l<9;l++){let c=105+s()*60;i.fillStyle=`rgb(${c},${c+3},${c+10})`,i.beginPath(),i.roundRect(l*57+(a%2?28:0)-14+s()*4,a*57+3+s()*4,48+s()*5,48+s()*4,14),i.fill()}r(3e3,.12)}else if(n==="madera"){i.fillStyle="#9a6b3f",i.fillRect(0,0,e,e);for(let a=0;a<4;a++){let l=s()*20-10;i.fillStyle=`rgb(${154+l},${107+l},${63+l})`,i.fillRect(a*128,0,125,e),i.strokeStyle="#5b3a1d55";for(let c=0;c<16;c++){i.beginPath();let u=a*128+s()*122;i.moveTo(u,0),i.bezierCurveTo(u+8*s(),170,u-8*s(),340,u,e),i.lineWidth=.6+s()*1.6,i.stroke()}i.fillStyle="#3a2412",i.fillRect(a*128+125,0,3,e)}}else if(n==="ladrillo"){i.fillStyle="#c9bfae",i.fillRect(0,0,e,e);for(let a=0;a<16;a++)for(let l=-1;l<8;l++){let c=s()*34;i.fillStyle=`rgb(${228-c},${219-c},${200-c})`,i.fillRect(l*64+(a%2?32:0)+2,a*32+2,60,28)}r(2500,.08)}else if(n==="hierba"){i.fillStyle="#5aa236",i.fillRect(0,0,e,e);for(let a=0;a<7e3;a++)i.fillStyle=["#6bbb3e","#4c9230","#80cc4b","#589f38"][s()*4|0],i.fillRect(s()*e,s()*e,2,3+s()*7)}else if(n==="arena"){i.fillStyle="#ecd29a",i.fillRect(0,0,e,e),r(9e3,.1),i.strokeStyle="#c9a96a40";for(let a=0;a<26;a++){i.lineWidth=3,i.beginPath();let l=a*20;i.moveTo(0,l),i.bezierCurveTo(170,l+14,340,l-14,e,l),i.stroke()}}else if(n==="roca"){i.fillStyle="#8b8d92",i.fillRect(0,0,e,e),r(9e3,.16);for(let a=0;a<40;a++)i.fillStyle=`rgba(0,0,0,${s()*.1})`,i.beginPath(),i.ellipse(s()*e,s()*e,20+s()*60,10+s()*30,s()*3,0,7),i.fill()}else if(n==="asfalto")i.fillStyle="#4a4e56",i.fillRect(0,0,e,e),r(12e3,.13);else if(n==="baldosa"){i.fillStyle="#d9dde3",i.fillRect(0,0,e,e);for(let a=0;a<4;a++)for(let l=0;l<4;l++){let c=232+s()*14;i.fillStyle=`rgb(${c},${c},${c+3})`,i.fillRect(l*128+3,a*128+3,122,122)}}else if(n==="teja"){i.fillStyle="#ffffff",i.fillRect(0,0,e,e);for(let a=0;a<12;a++)for(let l=-1;l<12;l++){let c=190+s()*60;i.fillStyle=`rgb(${c},${c},${c})`,i.beginPath(),i.roundRect(l*43+(a%2?21:0),a*43,40,48,[0,0,18,18]),i.fill(),i.strokeStyle="#0005",i.lineWidth=3,i.stroke()}}else if(n==="ventanas"||n==="ventanas-luz"){let a=n!=="ventanas";i.fillStyle=a?"#000":"#cfd3da",i.fillRect(0,0,e,e);for(let l=0;l<8;l++)for(let c=0;c<8;c++){let u=s()<.5;i.fillStyle=a?u?["#ffd98a","#ffc66b","#fff0c4"][s()*3|0]:"#000":u?"#8fa5c0":"#6f86a3",i.fillRect(c*64+12,l*64+12,40,44),a||(i.fillStyle="#ffffff35",i.fillRect(c*64+12,l*64+12,40,10))}}else if(n==="planeta"){i.fillStyle="#2f6fc4",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){i.fillStyle=["#4fa04a","#6cb35a","#c9b27a"][s()*3|0];let l=s()*e,c=90+s()*330;for(let u=0;u<14;u++)i.beginPath(),i.ellipse(l+(s()-.5)*90,c+(s()-.5)*70,10+s()*26,8+s()*18,s()*3,0,7),i.fill()}i.fillStyle="#fff",i.fillRect(0,0,e,26),i.fillRect(0,e-26,e,26);for(let a=0;a<60;a++)i.fillStyle=`rgba(255,255,255,${.25+s()*.4})`,i.beginPath(),i.ellipse(s()*e,s()*e,20+s()*50,4+s()*9,0,0,7),i.fill()}else if(n==="crateres"){i.fillStyle="#b4b6bb",i.fillRect(0,0,e,e),r(9e3,.1);for(let a=0;a<46;a++){let l=s()*e,c=s()*e,u=5+s()*s()*50;i.fillStyle="#8d9097",i.beginPath(),i.arc(l,c,u,0,7),i.fill(),i.fillStyle="#c9cbd0",i.beginPath(),i.arc(l+u*.14,c+u*.16,u*.84,0,7),i.fill(),i.fillStyle="#a4a7ad",i.beginPath(),i.arc(l+u*.05,c+u*.06,u*.74,0,7),i.fill()}}let o=new un(t);return o.colorSpace=Lt,o.wrapS=o.wrapT=Ln,o.anisotropy=8,o.userData.n=n,Gu.set(n,o),o}function ji(n,{fondo:e="#ffffff",letra:t="#14181f",w:i=512,h:s=320,fuente:r="Montserrat"}={}){let o=new OffscreenCanvas(i,s),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,i,s),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle";let l=130,c;for(;l>16;l-=4){a.font=`800 ${l}px ${r}, sans-serif`,c=[];let h="";for(let d of String(n).split(/\s+/)){let f=h?h+" "+d:d;a.measureText(f).width>i*.88&&h?(c.push(h),h=d):h=f}if(c.push(h),c.length*l*1.12<s*.86&&c.every(d=>a.measureText(d).width<=i*.9))break}c.forEach((h,d)=>a.fillText(h,i/2,s/2+(d-(c.length-1)/2)*l*1.12));let u=new un(o);return u.colorSpace=Lt,u.anisotropy=8,u}function Od(n){let e=new OffscreenCanvas(256,256),t=e.getContext("2d");t.font='200px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(n,128,140);let i=new un(e);return i.colorSpace=Lt,i}var Xs=Math.sin,Or=Math.cos,ln=Math.PI,yn=(n,e,t=0,i=0,s=0,r)=>{let o=new Xe(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,s),r&&o.scale.set(...Array.isArray(r)?r:[r,r,r]),o.userData.hecho=!0,o},ku=(n,e)=>"#"+new xe(n).multiplyScalar(e).getHexString(),Bd={solapa:null,gola:!1,bufanda:!1,obi:!1,correa:null,cinto:!1,alambre:!1,sombrero:null,mono:!1,falda:null},qs=n=>!!(n.armadura||n.tunica||n.bata||n.traje);function H2(n,e,t,i,s,r,o,a=40,l=18){let c=new Ht,u=[],h=[];for(let d=0;d<=l;d++)for(let f=0;f<=a;f++){let p=d/l,x=ln+(f/a*2-1)*r*(1-.12*p),g=(e+(t-e)*p**.8)*(1+.075*p*Xs(f/a*ln*9));u.push(Xs(x)*g,i+(s-i)*p,Or(x)*g*o)}for(let d=0;d<l;d++)for(let f=0;f<a;f++){let p=d*(a+1)+f;h.push(p,p+a+1,p+1,p+1,p+a+1,p+a+2)}return c.setAttribute("position",new Ze(u,3)),c.setIndex(h),c.computeVertexNormals(),yn(c,n)}function Br(n,e,t,i){let s=i.mascara,r=ku(s,.42),o="#0c0d10";n.clearRect(0,0,256,256),n.lineCap="round",n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.moveTo(128,20),n.lineTo(128,74),n.stroke();for(let a of[-1,1]){n.save(),n.translate(128+a*46,110),n.scale(a,1),n.fillStyle=o,n.beginPath(),n.moveTo(-26,4),n.lineTo(26,e==="triste"||e==="miedo"?0:-16),n.lineTo(30,14),n.lineTo(-18,20),n.closePath(),n.fill(),t&&(n.fillStyle="#ffffff",n.beginPath(),n.ellipse(2,5,11,6,-.12,0,7),n.fill(),n.fillStyle=i.brillo??"#3a2a1c",n.beginPath(),n.arc(0,5,5.5,0,7),n.fill()),n.strokeStyle=r,n.lineWidth=7,n.beginPath(),n.moveTo(-32,-8),n.lineTo(32,e==="triste"?-16:-32),n.stroke(),n.lineWidth=4,n.beginPath(),n.moveTo(-14,40),n.lineTo(38,66),n.stroke(),n.fillStyle=r;for(let[l,c]of[[62,-36],[66,6],[58,52],[40,96]])n.beginPath(),n.arc(l,c,5,0,7),n.fill();n.restore()}n.fillStyle=o,n.beginPath(),n.roundRect(86,186,84,28,7),n.fill(),n.fillStyle=s;for(let a=1;a<6;a++)n.fillRect(86+a*14-2,186,4,28)}var W2=n=>{let e=new Wt;for(let t=0;t<10;t++){let i=ln/2+t*ln/5,s=t%2?n*.42:n;e[t?"lineTo":"moveTo"](Or(i)*s,Xs(i)*s)}return new Gn(e,{depth:n*.12,bevelEnabled:!1})};function zr(n,{K:e,tr:t,cab:i,cad:s,bra:r,pie:o,cy:a,P:l,M:c}){let[u,h,d]=e.cab,f=e.ez??.6,p=Math.max(...l.filter(b=>b[1]>e.hy*.5).map(b=>b[0]),.1),x=Math.max(e.sb+e.brazo[2],p),g=b=>(b.side=Ut,b),m=e.cad+e.hy,_=()=>Ge("oro"),A=b=>{for(let w=1;w<l.length;w++)if(l[w][1]>=b){let[y,v]=l[w-1],[M,R]=l[w];return(y+(M-y)*(b-v)/Math.max(.001,R-v))*f}return p*f};if(n.armadura){let b=c(n.armadura,{m:.72,r:.34}),w=c(ku(n.armadura,.5),{m:.6,r:.45});for(let y of[0,1]){let v=yn(new me(1,24,14,0,2*ln,0,ln*.56),b,0,-.01,0,[e.brazo[2]*1.75,e.brazo[2]*1.6,e.brazo[2]*1.75]),M=yn(new De(e.brazo[3]*1.65,e.brazo[3]*1.35,e.brazo[1]*.72,20),b,0,-e.brazo[1]*.52,0),R=yn(new Je(e.brazo[3]*1.55,e.brazo[3]*.2,8,24),w,0,-e.brazo[1]*.18,0);R.rotation.x=ln/2,r[y].add(v),r[y].b.add(M,R);let[,S,,T]=e.pierna,P=yn(new De(T*1.75,T*1.5,S*.74,20),b,0,-S*.5,0),C=yn(new me(T*1.7,18,12),w,0,0,T*.35);o[y].b.add(P,C)}for(let y of[.12,.3]){let v=yn(new Je(A(e.hy*y)/f*1.02,p*.035,8,40),w,0,e.hy*y,0);v.rotation.x=ln/2,v.scale.y=f,t.add(v)}}if(n.tunica){let b=g(c(n.tunica)),w=["sentado","cae","corre"].includes(n.hace),y=Math.max(l[2][0],.12)*1.08,v=Math.max(y*1.32,(e.sp+e.pierna[2])*1.3),M=e.cad*(w?.42:.9),R=yn(new Bt([[y,.12],[Math.max(y*1.1,v*.86),0],[v*.92,-M*.22],[v*.94,-M*.7],[v,-M]].reverse().map(T=>new se(...T)),36),b);R.scale.z=1,s.traverse(T=>{T.isMesh&&T!==R&&T.parent===s&&(T.visible=!1)});let S=yn(new Je(y*1.03,y*.13,8,36),c(n.cinturon??ku(n.tunica,.5)),0,e.cinto??.08,0);S.rotation.x=ln/2,S.scale.y=Math.max(f,.75),s.add(R,S)}if(n.pecho){let b=e.hy*.7,w=A(b)+.006,y=c(n.pecho_color??"#ffffff",{r:.5}),v=n.pecho==="estrella"?yn(W2(p*.42),y,0,b,w):n.pecho==="franjas"?new Y:yn(new De(p*.34,p*.34,.02,32),y,0,b,w);if(n.pecho==="circulo"?v.rotation.x=ln/2-.2:v.rotation.x=-.16,n.pecho==="franjas"){v.rotation.x=0;for(let M=-2;M<=2;M++){let R=M*.3,S=l[3]?l[3][0]*1.03:p*.9,T=yn(new kt(p*.055,e.hy*.26,4,8),y,Xs(R)*S,e.hy*.22,Or(R)*S*f);T.rotation.y=R,v.add(T)}}t.add(v)}if(n.capa){let b=g(c(n.capa,{r:.95})),w=new Y,y=e.hy+e.brazo[2]*.6;w.position.y=y,w.add(H2(b,x*1.02,x*1.5,0,-m*.93,ln*.4,.72)),t.add(w),w.userData.capa=!0;let v=yn(new Je(p*.72,e.brazo[2]*.75,12,36),b,0,Math.min(e.cuello,y+e.brazo[2]*.3),-.01);v.rotation.x=ln/2+.12,v.scale.y=Math.max(f,.7)*1.05,t.add(v);for(let M of[-1,1]){let R=yn(new De(p*.13,p*.13,p*.08,22),_(),M*p*.55,y-e.brazo[2]*.3,p*f*.86+.02);R.rotation.x=ln/2-.25,t.add(R)}}if(n.capucha){let b=g(c(n.capucha,{r:.95})),w=.86,y=yn(new me(1,40,24,ln/2+w,2*ln-2*w,0,ln*.86),b,0,a+h*.06,-d*.08,[u*1.27,h*1.27,d*1.34]);i.add(y);let v=[];for(let R=0;R<=24;R++){let S=.1+R/24*ln*.76,T=Xs(S);v.push([-Or(ln/2+w)*T*u*1.27,Or(S)*h*1.27,Xs(ln/2+w)*T*d*1.34])}let M=[...v].reverse().map(([R,S,T])=>new O(-R,S,T)).concat(v.map(R=>new O(...R)));i.add(yn(new dn(new vn(M),80,u*.13,10),b,0,a+h*.06,-d*.08)),i.add(yn(new me(1,28,14,0,2*ln,0,ln/2),b,0,a+h*.5,-d*.3,[u*1.1,h*.92,d*1.12]))}if(n.corona){let b=_(),w=a+h*.72,y=9;i.add(yn(new De(u*.98,u*.92,h*.26,36,1,!0),g(b),0,w,-d*.04));for(let v=0;v<y;v++){let M=v/y*2*ln;i.add(yn(new _t(u*.17,h*.42,8),b,Xs(M)*u*.97,w+h*.32,Or(M)*u*.97-d*.04))}}if(n.escudo){let b=new Y,w=e.brazo[1]*1.15;[[1,n.escudo],[.76,"#f1f1ee"],[.54,n.escudo],[.32,"#f1f1ee"]].forEach(([y,v],M)=>{let R=yn(new De(w*y,w*y,.03,48),c(v,{m:.35,r:.4}),0,M*.012,0);b.add(R)}),b.rotation.z=ln/2,b.position.set(-e.brazo[3]*1.8,-e.brazo[1]*.5,0),r[0].b.add(b)}}var Ft=Math.PI,Mt=Math.sin,Tn=Math.cos,Zs=(n,e)=>"#"+new xe(n).multiplyScalar(e).getHexString(),Vd=`float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.03)*.27+n3(p*4.1)*.15+n3(p*8.3)*.08;}`;function Kn(n,e="mundo",t=!1){if(n.userData.gastado||!n.isMeshStandardMaterial)return n;n.userData.gastado=e;let i=e==="mundo",s=n.onBeforeCompile;n.onBeforeCompile=(o,a)=>{s?.call(n,o,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${i?`vec4 gw=vec4(transformed,1.);
#ifdef USE_INSTANCING
gw=instanceMatrix*gw;
#endif
vGp=(modelMatrix*gw).xyz;`:"vGp=position;"}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGp;
`+Vd).replace("#include <color_fragment>",`#include <color_fragment>
`+(i?`float gA=fb(vGp*1.1),gB=fb(vec3(vGp.x*7.,vGp.y*.9,vGp.z*7.)),gC=n3(vGp*38.);diffuseColor.rgb*=${t?".85+.22":".66+.5"}*gA;diffuseColor.rgb*=1.-${t?".07":".3"}*smoothstep(.5,.78,gB);diffuseColor.rgb*=.93+.14*gC;diffuseColor.rgb*=mix(${t?".86":".62"},1.,smoothstep(-.05,.9,vGp.y+gA*.5));`:e==="tela"?"float gA=fb(vGp*7.),gC=n3(vGp*150.);diffuseColor.rgb*=.88+.22*gA;diffuseColor.rgb*=.96+.08*gC;":"float gA=fb(vGp*9.);diffuseColor.rgb*=.93+.13*gA;")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor*(${i?".72+.6*gB":".9+.2*gA"}),.05,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float gh=${i?"fb(vGp*9.)*.02+gC*.004":e==="tela"?"gC*.0005+fb(vGp*14.)*.004":"fb(vGp*40.)*.0008"};vec3 gx=dFdx(-vViewPosition),gy=dFdy(-vViewPosition);vec3 r1=cross(gy,normal),r2=cross(normal,gx);float dt=dot(gx,r1);vec3 gg=sign(dt)*(dFdx(gh)*r1+dFdy(gh)*r2);normal=normalize(abs(dt)*normal-gg);}`)};let r=n.customProgramCacheKey?.bind(n);return n.customProgramCacheKey=()=>"gastado"+e+t+(r?.()??""),n.needsUpdate=!0,n}var Ki=(n,e=.92)=>Kn(N(n,{r:e}),"tela"),zd=n=>Kn(N(n,{r:.55}),"piel"),Gd=new Map;function hn(n,e,t,i,{r:s=.035,arruga:r=.009,canale:o=0,s:a=0,baja:l=0}={}){let c=[n,e,t,s,r,o,a,l].join(),u=Gd.get(c);if(!u){u=new Rt(n,e,t,o?48:18,o?3:26,o?24:12),u.deleteAttribute("uv"),u.deleteAttribute("normal"),u=Fd(u,1e-5);let d=u.attributes.position,f=new O,p=new O,x=[n/2-s,e/2-s,t/2-s];for(let g=0;g<d.count;g++){f.fromBufferAttribute(d,g);let m=new O(...["x","y","z"].map((y,v)=>Math.max(-x[v],Math.min(x[v],f[y]))));p.copy(f).sub(m),p.lengthSq()>1e-10&&(p.normalize(),f.copy(m).addScaledVector(p,s));let _=Math.atan2(f.x/n,f.z/t),A=f.y/e,b=r*(Mt(A*23+1.7*Mt(_*2+a)+a)*.55+Mt(A*41+2.3*Mt(_*3+a*2)+a*3)*.3+Mt(_*5+A*9+a)*.35)*(.5+.8*Math.max(0,l?.5-A:.6)),w=new O(p.x,p.y*.3,p.z);f.addScaledVector(w,b+(o?o*Mt(Math.abs(p.z)>Math.abs(p.x)?f.x*190:f.z*190):0)),d.setXYZ(g,f.x,f.y,f.z)}u.computeVertexNormals(),Gd.set(c,u)}let h=new Xe(u,i);return h.castShadow=h.receiveShadow=!0,h.userData.hecho=!0,h}function X2(n,e,t,i,s){n.clearRect(0,0,256,256);let r="#17120f",o=124,a=e==="miedo"||e==="sorpresa";n.lineCap=n.lineJoin="round";for(let c of[-1,1]){let u=128+c*37;if(!t||e==="feliz"&&i>.5)n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.moveTo(u-12,o+3),n.quadraticCurveTo(u,o+(t?-11:9),u+12,o+3),n.stroke();else if(a&&(n.fillStyle="#f7f3ec",n.beginPath(),n.ellipse(u,o,17,23,0,0,7),n.fill(),n.strokeStyle=r,n.lineWidth=3,n.stroke()),n.fillStyle=r,n.beginPath(),n.ellipse(u,o,a?7:10.5,a?9:20,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(u-3,o-(a?4:8),a?2:3.2,a?2.4:4.6,0,0,7),n.fill(),e==="enfado"||e==="triste"){n.globalCompositeOperation="destination-out",n.beginPath();let p=e==="enfado"?1:-1;n.moveTo(u-c*20,o-8+p*8),n.lineTo(u+c*20,o-14-p*4),n.lineTo(u+c*20,o-32),n.lineTo(u-c*20,o-32),n.closePath(),n.fill(),n.globalCompositeOperation="source-over"}let[h,d]={enfado:[10,-7],triste:[-9,5],miedo:[-11,1],sorpresa:[-12,-12],duda:c<0?[2,2]:[-9,-12],feliz:[-3,-2]}[e]??[0,0],f=o-37;n.strokeStyle=Zs(s.pelo,.55),n.lineWidth=6,n.beginPath(),n.moveTo(u-c*14,f+h),n.lineTo(u+c*15,f+d),n.stroke(),n.strokeStyle="#d8574a88",n.lineWidth=3;for(let p=0;p<3;p++)n.beginPath(),n.moveTo(u+c*14+p*7,o+25),n.lineTo(u+c*14+p*7-4,o+36),n.stroke();s.gafas&&(n.strokeStyle="#1d2026",n.lineWidth=5,n.beginPath(),n.roundRect(u-26,o-25,52,50,14),n.stroke())}s.gafas&&(n.beginPath(),n.moveTo(117,o-3),n.lineTo(139,o-3),n.stroke());let l=171;if(n.strokeStyle=r,n.lineWidth=5,s.barba){let c=u=>190-46*Math.min(1,Math.abs(u-128)/128)**2.4*1;n.fillStyle=s.pelo,n.beginPath(),n.moveTo(0,256);for(let u=0;u<=256;u+=8)n.lineTo(u,c(u)+(u/8%2?5:-3));n.lineTo(256,256),n.closePath(),n.fill(),n.lineWidth=2;for(let u=0;u<190;u++){let h=u*61.8%256,d=c(h)+4+u*37%70;n.strokeStyle=u%2?"#ffffff2c":"#00000038",n.beginPath(),n.moveTo(h,d),n.lineTo(h+(h-128)*.03,d+13),n.stroke()}n.fillStyle=s.pelo,n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.ellipse(128,l-11,27,6,0,0,7),n.fill()}if(i>.15)n.fillStyle="#3a0f12",n.beginPath(),n.ellipse(128,l,a?9:13,3+10*i,0,0,7),n.fill(),i>.5&&(n.fillStyle="#b84a50",n.beginPath(),n.ellipse(128,l+6*i,7,3.4*i,0,0,7),n.fill());else{let c={feliz:11,triste:-9,enfado:-5,miedo:-4,sorpresa:0}[e]??1;n.beginPath(),n.moveTo(113,l-c*.3),n.quadraticCurveTo(128,l+c,143,l-c*.3-(e==="duda"?5:0)),n.stroke()}}var q2=(()=>{let n;return()=>{if(n)return n;n=new _t(1,1,6,7),n.translate(0,.5,0);let e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getY(t),s=(i<.35,1);e.setXYZ(t,e.getX(t)*s*(1.15-.15*i),i,e.getZ(t)*.42-.42*i*i*4)}return n.computeVertexNormals(),n}})(),jn=.272,rc=.25,Ys=.25;function Y2(n,e,t){let i=e.peinado??"revuelto",s=[],r=new xe(e.pelo),o=new O(0,1,0),a=(d,f)=>{let p=new O(Mt(f)*Mt(d),Tn(f),Mt(f)*Tn(d)),x=_=>{let A=new O(Mt(_)*Mt(d),Tn(_),Mt(_)*Tn(d)),b=((Math.abs(Mt(_))/jn)**4+(Math.abs(Tn(_))/rc)**4)**-.25;return A.multiplyScalar(b)},g=x(f),m=x(f+.05).sub(g).normalize();return{P:g,t:m,n:p}},l=(d,f,p,x,g,m=0)=>{let{P:_,t:A,n:b}=a(d,f),w=new O().crossVectors(b,A),y=A.clone().multiplyScalar(Tn(g)).addScaledVector(b,Mt(g)).addScaledVector(w,m).normalize(),v=new O().crossVectors(y,b).normalize(),M=new O().crossVectors(v,y),R=new Ct().makeBasis(v,y,M),S={};r.getHSL(S),s.push({q:new oi().setFromRotationMatrix(R),p:_.addScaledVector(b,-.012),s:[x,p,x],c:new xe().setHSL(S.h+(t()-.5)*.02,S.s*(.8+.3*t()),Math.min(.92,S.l*(.62+.75*t())))})},c=e.gorro,u=d=>Math.abs(Math.atan2(Mt(d),Tn(d)))<1.05,h=()=>{let d=[[jn+.012,.375],[jn+.012,.425]];for(let p=1;p<=8;p++)d.push([jn-.073+.085*Tn(p/8*Ft/2),.427+.085*Mt(p/8*Ft/2)]);d.push([.001,.515]),n.add(Z(new Bt(d.map(p=>new se(...p)),40),Kn(N(Zs(e.pelo,.7),{r:.85}),"piel")));let f=Z(new De(jn*1.02,jn*.98,.26,28,1,!0,Ft*.5+.5,Ft-1),Ki(Zs(e.pelo,.5)),0,Ys+.02,0);n.add(f)};if(i==="rizado"){h();let d=[];for(let f=0;f<230;f++){let p=t()*2*Ft,x=Math.abs(Math.atan2(Mt(p),Tn(p)))<1.35?t()*1.02:t()*1.62;if(c&&x<1)continue;let{P:g,n:m}=a(p,x);d.push({p:g.addScaledVector(m,.01+t()*.045).toArray().map((_,A)=>_+(A===1?Ys:0)),s:.03+t()*.032,c:r.clone().multiplyScalar(.6+.8*t())})}n.add(Zt(new tn(1,2),Kn(N("#ffffff",{r:.8}),"tela"),d))}else if(i!=="calvo"){let d=i==="corto"||i==="mono",f=i==="cresta",p=[[.12,10],[.38,16],[.66,22],[.95,26],[1.25,24],[1.55,20],[1.8,16]];for(let[m,_]of p)for(let A=0;A<_;A++){let b=A/_*2*Ft+t()*.3,w=m+(t()-.5)*.2;if(u(b)&&w>.8||c&&w<1.05)continue;if(f&&Math.abs(Mt(b))*Mt(w)>.42&&w<1.1){l(b,w,.09,.03,.1);continue}let v=i==="largo"&&w>.9?.42+t()*.18:f?.24+t()*.08:d?.13+t()*.05:.19+t()*.11,M=f?1.15:i==="largo"?.08+t()*.12:d?.12+t()*.2:w<.8?.35+t()*.6:.2+t()*.4;l(b,w,v,.062+t()*.034,M,(t()-.5)*(d||i==="largo"?.4:.9))}if(!f)for(let m=0;m<15;m++){let _=(m/14-.5)*2.3+(t()-.5)*.08;l(_,c?1:.82+t()*.12,(d?.09:.105)+t()*.065,.058+t()*.026,.12+t()*.16,(t()-.5)*.5)}let x=new Dn(q2(),Kn(N("#ffffff",{r:.7,dos:!0}),"piel"),s.length),g=new Ct;if(s.forEach((m,_)=>{g.compose(m.p.setY(m.p.y+Ys),m.q,new O(...m.s)),x.setMatrixAt(_,g),x.setColorAt(_,m.c)}),x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,n.add(x),h(),i==="mono"){let m=[];for(let _=0;_<60;_++){let A=t()*7,b=Math.acos(2*t()-1);m.push({p:[Mt(b)*Tn(A)*.1,.55+Tn(b)*.09,-.16+Mt(b)*Mt(A)*.1],s:[.035,.05,.035],r:[A,b,0],c:r.clone().multiplyScalar(.6+.7*t())})}n.add(Zt(new tn(1,1),Kn(N("#ffffff",{r:.7}),"tela"),m))}}if(c){let d=Ki(typeof e.gorro=="string"?e.gorro:Zs(e.ropa,.7)),f=new Bt([[.001,.3],[.1,.29],[.2,.25],[.275,.16],[.295,.04]].reverse().map(m=>new se(...m)),60),p=f.attributes.position;for(let m=0;m<p.count;m++){let _=Math.atan2(p.getX(m),p.getZ(m)),A=1+.014*Mt(_*34);p.setX(m,p.getX(m)*A),p.setZ(m,p.getZ(m)*A)}f.computeVertexNormals();let x=Z(f,d,0,Ys+.07,-.01),g=Z(new Je(.29,.034,10,60),d,0,Ys+.13,-.01);g.rotation.x=Ft/2,g.scale.z=1.7,n.add(x,g)}}var kd=["sudadera","chaqueta","sudadera","jersey","camiseta"];function Hd(n){let e=n,t=an(n.nombre+"barrio"),i=qs(n),s=new Y,r=[...String(n.nombre)].reduce((B,z)=>B*31+z.codePointAt(0)>>>0,7);i&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&Zs(n.armadura,.55))??n.pantalon});let o=i?n.traje&&!n.pecho&&!n.tunica&&!n.bata?"traje":"liso":kd.includes(n.prenda)?n.prenda:n.pecho?"jersey":n.nombre?.startsWith("Vecino")?kd[r%5]:"sudadera",a=n.armadura&&!n.tunica?Kn(N(n.ropa,{m:.7,r:.4}),"piel"):Ki(n.ropa),l=Ki(Zs(n.ropa,.74)),c=Ki(n.pantalon,.95),u=zd(n.mascara??n.piel),h=n.armadura?Kn(N(Zs(n.armadura,.55),{m:.6,r:.45}),"piel"):zd(n.piel),d=Ki("#e4ddd0"),f=new Y;f.position.y=.8,s.add(f);let p=new Y;f.add(p);let x=(B,z,W=0,ee=0,he=0,_e=0,j=0)=>(z.position.set(W,ee,he),z.rotation.set(_e,0,j),B.add(z),z);if(o==="chaqueta"||o==="traje"){x(p,hn(.76,.79,.38,o==="traje"?Ki("#e9e6de"):d,{s:r%7,arruga:.005}),0,.4,0);for(let B of[-1,1])x(p,hn(o==="traje"?.335:.3,.82,.44,a,{s:B+r%5,r:.04,arruga:o==="traje"?.003:.011}),B*(o==="traje"?.244:.262),.4,0),o==="traje"&&x(p,hn(.09,.44,.03,l,{r:.012,arruga:0}),B*.1,.56,.222,0,B*-.2);if(x(p,hn(.8,.82,.2,a,{s:3,arruga:.006}),0,.4,-.125),o==="traje"){let B=Kn(N("#8f2226",{r:.5}),"tela");x(p,hn(.085,.46,.02,B,{r:.008,arruga:0}),0,.47,.2),x(p,hn(.1,.07,.035,B,{r:.012,arruga:0}),0,.73,.2)}else{let B=Z(new Je(.235,.05,10,40,Ft*1.45),a,0,.8,-.02);B.rotation.set(Ft/2,0,Ft*.77+Ft/2+0),p.add(B);for(let z of[-1,1])for(let W=0;W<14;W++)x(p,H(.012,.02,.012,N("#b9b4a6",{m:.8,r:.35}),.002),z*.118,.04+W*.055,.226)}}else if(x(p,hn(.8,.8,.41,a,{s:r%7,r:.045,arruga:o==="camiseta"?.006:.011,baja:1}),0,.4,0),o!=="liso"&&o!=="camiseta"&&x(p,hn(.79,.085,.405,l,{canale:.004,arruga:0,r:.03}),0,.03,0),o==="sudadera"){let B=x(p,hn(.46,.2,.035,a,{r:.016,arruga:.003}),0,.2,.213);B.scale.y=1;for(let W of[-1,1])x(p,hn(.012,.17,.02,l,{r:.004,arruga:0}),W*.222,.215,.225,0,W*-.22);let z=Z(new Je(.235,.062,12,44),a,0,.8,-.015);z.rotation.x=Ft/2-.16,z.scale.set(1.12,.86,1.1),p.add(z),x(p,hn(.5,.3,.13,a,{r:.06,arruga:.012,s:2}),0,.67,-.25,.1);for(let W of[-1,1])x(p,Z(new De(.0095,.0095,.23,8),d),W*.085,.6,.222,-.02,W*.05),x(p,Z(new De(.013,.013,.035,8),N("#8d8a82",{m:.8,r:.3})),W*.091,.475,.224)}else if(o==="jersey"||o==="camiseta"){let B=Z(new Je(.225,.028,10,40),l,0,.8,0);if(B.rotation.x=Ft/2,B.scale.y=.78,p.add(B),o==="jersey"&&!n.pecho)for(let z of[.42,.5])x(p,hn(.808,.05,.42,z<.45?d:l,{r:.03,arruga:.006}),0,z,0)}let g=new Y;g.position.y=.8,p.add(g);let m=.085,_=[[.001,0],[jn-m,0]];for(let B=1;B<=8;B++)_.push([jn-m+m*Mt(B/8*Ft/2),m-m*Tn(B/8*Ft/2)]);for(let B=0;B<=8;B++)_.push([jn-m+m*Tn(B/8*Ft/2),rc*2-m+m*Mt(B/8*Ft/2)]);_.push([.001,rc*2]);let A=Z(new Bt(_.map(B=>new se(...B)),48),u);g.add(A);let b=new OffscreenCanvas(512,512),w=b.getContext("2d");w.scale(2,2);let y=new un(b);y.colorSpace=Lt,y.anisotropy=8;let v=1.86,M=new Xe(new De(jn+.002,jn+.002,.46,40,1,!0,-v/2,v),new _n({map:y,transparent:!0,depthWrite:!1,roughness:.6}));M.position.y=Ys,g.add(M),!n.capucha&&!n.mascara&&Y2(g,n,t);let R=(B,z)=>{let W=new Y,ee=new Y;return ee.position.y=-B,W.add(ee),W.b=ee,W},S=o==="camiseta",T=o==="traje"||S?.004:.013,P=[-1,1].map(B=>{let z=R(.2,.4);x(z,hn(.385,.44,.4,a,{s:B+3,r:.045,arruga:T}),0,-.02,0);let W=z.b;return S?x(W,hn(.35,.4,.365,h,{r:.045,arruga:0}),0,-.2,0):(x(W,hn(.375,.3,.39,a,{s:B+9,r:.045,arruga:T*1.2,baja:1}),0,-.125,0),x(W,hn(.35,.07,.365,l,{canale:o==="traje"?0:.004,r:.025,arruga:0}),0,-.285,0),x(W,hn(.325,.13,.34,h,{r:.045,arruga:0}),0,-.36,0)),z.position.set(B*.597,.6,0),p.add(z),z}),C=Ki(["#2b2a2c","#7a2a26","#3c4a63","#5a4532"][r%4],.7),U=Kn(N("#ded8ca",{r:.8}),"tela"),L=[-1,1].map(B=>{let z=R(.4,.4);return x(z,hn(.392,.43,.4,c,{s:B+5,r:.04,arruga:.008}),0,-.195,0),x(z.b,hn(.4,.31,.41,c,{s:B+11,r:.04,arruga:.015,baja:1}),0,-.14,0),x(z.b,hn(.37,.1,.46,C,{r:.04,arruga:0}),0,-.325,.03),x(z.b,hn(.385,.04,.48,U,{r:.012,arruga:0}),0,-.38,.03),z.position.set(B*.2,0,0),f.add(z),z});(i||n.pecho||n.capa||n.corona||n.escudo||n.capucha)&&zr({...e,traje:e.traje},{K:{cinto:.15,cab:[jn,rc,jn],cuello:.8,hy:.8,sb:.6,brazo:[.4,.4,.21,.2],pierna:[.4,.4,.2,.2],sp:.2,cad:.8,ez:.52},tr:p,cab:g,cad:f,bra:P,pie:L,cy:Ys,P:[[0,-.05],[.38,-.02],[.4,.05],[.4,.4],[.4,.74],[.24,.8],[0,.81]],M:(B,z={})=>Kn(N(B,{r:.85,...z}),"tela")}),n.mochila&&x(p,hn(.56,.6,.24,Ki("#8a6a3c"),{r:.07}),0,.4,-.33),n.ser==="nino"&&s.scale.setScalar(.74);let F="";return{g:s,cad:f,tr:p,cab:g,bra:P,pie:L,pinta:(B,z,W)=>{let ee=B+z+W.toFixed(1);ee!==F&&(F=ee,n.mascara?Br(w,B,z,n):X2(w,B,z,W,n),y.needsUpdate=!0)},alto:n.ser==="nino"?1.55:2.1}}var Vu=new Map;function Z2(n){if(Vu.has(n))return Vu.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),s=an(n),r=a=>`rgb(${a},${a},${a})`;if(n==="tablones")for(let a=0;a<16;a++){i.fillStyle=r(205+s()*40),i.fillRect(0,a*32,e,32);let l=i.createLinearGradient(0,a*32,0,a*32+32);l.addColorStop(0,"#0009"),l.addColorStop(.16,"#0000"),l.addColorStop(1,"#fff3"),i.fillStyle=l,i.fillRect(0,a*32,e,32);for(let c=0;c<12;c++)i.fillStyle=`rgba(0,0,0,${s()*.12})`,i.fillRect(s()*e,a*32+4+s()*26,40+s()*160,1)}if(n==="pizarras")for(let a=0;a<16;a++)for(let l=-1;l<12;l++)i.fillStyle=r(110+s()*110),i.fillRect(l*46+(a%2?23:0),a*32,45,31),i.fillStyle="#0007",i.fillRect(l*46+(a%2?23:0),a*32+27,45,5);if(n==="cesped"){i.fillStyle="#5a6a3a",i.fillRect(0,0,e,e);for(let a=0;a<15e3;a++)i.fillStyle=["#6f7c43","#4b5b30","#808a4e","#3f4c2a","#8d8a55"][s()*5|0],i.fillRect(s()*e,s()*e,1.4,3+s()*6)}if(n==="losas")for(let a=0;a<4;a++)for(let l=0;l<4;l++){i.fillStyle=r(165+s()*35),i.fillRect(l*128,a*128,128,128),i.strokeStyle="#0008",i.lineWidth=4,i.strokeRect(l*128,a*128,128,128);for(let c=0;c<160;c++)i.fillStyle=`rgba(0,0,0,${s()*.13})`,i.fillRect(l*128+s()*124,a*128+s()*124,2,2)}let o=new un(t);return o.colorSpace=Lt,o.wrapS=o.wrapT=Ln,o.anisotropy=8,Vu.set(n,o),o}var _s=(n,e,t,i,s=.9)=>{let r=Z2(e).clone();r.repeat.set(t,i),r.needsUpdate=!0;let o=N(n,{r:s});return o.map=o.bumpMap=r,o.bumpScale=2.4,o},Vt=(n,e,t=0,i=0,s=0,r=0)=>(e.position.set(t,i,s),e.rotation.y=r,n.add(e),e);function $2(n,e){let t=new Y,i=3.6+n()*1.2,s=2.9+(n()<.5?1.7:0),r=4.4+n(),o=1.5+n()*.7,a=["#8f9c8a","#a08a6a","#6f8590","#9a6a58","#b3aa94","#5f7468"][n()*6|0],l=_s(a,"tablones",1,s/2.2),c=N("#d6cfbf",{r:.85}),u=_s(["#5d4a44","#4a4f57","#7a4238"][n()*3|0],"pizarras",2,1.6);Vt(t,H(i,s,r,l,0),0,s/2,0),Vt(t,H(i+.12,.3,r+.12,N("#77736a",{r:1}),0),0,.15,0);for(let m of[-1,1])for(let _ of[-1,1])Vt(t,H(.12,s,.12,c,0),m*i/2,s/2,_*r/2);let h=new Wt;h.moveTo(-i/2,0),h.lineTo(i/2,0),h.lineTo(0,o),h.closePath();let d=new Xe(new Gn(h,{depth:r,bevelEnabled:!1}),_s(a,"tablones",.45,.45));d.castShadow=!0,Vt(t,d,0,s,-r/2);let f=Math.hypot(i/2+.3,o*(1+.6/i)),p=Math.atan2(o,i/2);for(let m of[-1,1]){let _=H(f,.1,r+.7,u,0);_.rotation.z=-m*p,_.position.set(m*(i/4+.06),s+o/2-.01,0),t.add(_)}let x=(m,_,A,b,w=1)=>{let y=new Y,v=e&&n()<.62,M=v?N("#ffcf85",{e:"#ff9d3a",ei:1.5+n()}):N("#26323c",{r:.12,m:.3});Vt(y,H(.72*w,.95*w,.05,M,0));for(let[R,S,T,P]of[[.86,.08,0,.5],[.92,.1,0,-.5],[.08,1.05,-.4,0],[.08,1.05,.4,0],[.72,.035,0,0],[.035,.95,0,0]])Vt(y,H(R*w,S*w,.1,c,0),T*w,P*w,.03);Vt(t,y,m,_,A,b)};for(let m of s>4?[1.55,3.7]:[1.55]){x(-i*.28,m,r/2+.02,0),x(i*.28,m,r/2+.02,0);for(let _ of[-r*.25,r*.2])x(i/2+.02,m,_,Ft/2),x(-i/2-.02,m,_,-Ft/2)}x(0,s+o*.36,r/2+.02,0,.62),Vt(t,H(.95,2,.08,N(["#5b2f24","#2f4a4a","#4a3a28"][n()*3|0],{r:.7}),.01),0,1.2,r/2+.04);for(let m of[-.54,.54])Vt(t,H(.1,2.1,.12,c,0),m,1.2,r/2+.06);Vt(t,H(2,.12,1.1,N("#8a8478",{r:1}),0),0,.2,r/2+.5);let g=H(2.2,.08,1.2,u,0);g.rotation.x=.18,g.position.set(0,2.55,r/2+.5),t.add(g);for(let m of[-.95,.95])Vt(t,H(.1,2.3,.1,c,0),m,1.35,r/2+.95);return Vt(t,H(.5,1.5,.5,_s("#8a5a48","pizarras",.5,1),0),i*.26,s+o*.75,-r*.2),t}function Hu(n){let e=new Y,t=1.5+n()*.8,i=Z(new De(.09,.17,t+.5,9),N("#4d3d2e",{r:1}),0,t/2,0),s=[],r=["#4a5f34","#5b6b35","#3f5531","#6d7038"][n()*4|0];e.add(i);let o=[...Array(6)].map(()=>[(n()-.5)*1.3,t+.5+n()*1.2,(n()-.5)*1.3,.55+n()*.4]);for(let a=0;a<620;a++){let l=o[a%6],c=n()*7,u=Math.acos(2*n()-1),h=l[3]*(.75+.3*n());s.push({p:[l[0]+Mt(u)*Tn(c)*h,l[1]+Tn(u)*h*.85,l[2]+Mt(u)*Mt(c)*h],r:[n()*6,n()*6,n()*6],s:.1+n()*.09,c:new xe(r).multiplyScalar(.55+.8*n())})}return e.add(Zt(new Ti(1,5),N("#ffffff",{r:1,dos:!0}),s)),e}function Wd(n,e,t){let i=new Y,s=[],r=e.noche,o=Z(new Et(160,160),_s("#a6a58e","cesped",40,40,1));o.rotation.x=-Ft/2,i.add(o);let a=Z(new Et(6.4,120),N("#d2d2d6",{mapa:Pt("asfalto"),rep:[2,38],r:e.clima==="lluvia"?.22:.8,relieve:1.5}),0,.012,-40);a.rotation.x=-Ft/2,i.add(a);let l=[];for(let _=0;_<16;_++)l.push({p:[0,.02,9-_*4.4]});i.add(Zt(new Rt(.13,.008,1.7),N("#b8b19c",{r:1}),l,!1));let c=[];for(let _ of[-1,1]){let A=H(1.7,.16,120,_s("#a9a59b","losas",1.3,90,1),0);Vt(i,A,_*4.05,.06,-40);for(let b=-2;b<7;b++){let w=2-b*6.6;Vt(i,$2(n,r),_*(9.2+n()*.8),0,w,-_*Ft/2),Vt(i,Hu(n),_*(5.7+n()*.5),0,w+3.3),b%2===0&&(Vt(i,t(r),_*3.5,.1,w+1.6),s.push([_*3.5,3.1,w+1.6]));for(let y=0;y<9;y++)Math.abs(y-4)>1&&c.push({p:[_*5.1,.5,w-2.2+y*.55],s:[.05,.8,.16]});for(let y of[.35,.68])for(let v of[-1.65,1.65])c.push({p:[_*5.13,y,w+v],s:[.04,.07,1.35]})}for(let b=0;b<5;b++){let w=4-b*9;Vt(i,Z(new De(.09,.12,6.4,8),N("#54483a",{r:1})),_*4.75,3.2,w),Vt(i,H(1.3,.1,.1,N("#54483a",{r:1}),0),_*4.75,6,w);for(let y of[-.5,.5])if(b<4){let v=new vn([[0,6.08,w],[0,5.5,w-4.5],[0,6.08,w-9]].map(M=>new O(_*4.75+y,M[1],M[2])));i.add(new Xe(new dn(v,14,.014,4),N("#15161a",{r:1})))}}}i.add(Zt(new Rt(1,1,1),N("#cfc8b8",{r:.95}),c));let u=new Y,h=_s("#a8a18c","losas",1.2,4),d=_s("#4d5560","pizarras",2,3),f=N("#8b8472",{r:1});Vt(u,H(3.2,11,3.2,h,0),0,5.5,0);for(let _ of[4.2,7.6,11])Vt(u,H(3.5,.28,3.5,f,0),0,_,0);for(let _ of[-1,1])for(let A of[-1,1])Vt(u,H(.42,11.4,.42,f,0),_*1.6,5.7,A*1.6),Vt(u,Z(new _t(.3,1.3,4),d),_*1.6,12,A*1.6,Ft/4);Vt(u,Z(new _t(2.05,6.2,4),d),0,14.2,0,Ft/4),Vt(u,H(.07,1.1,.07,N("#b99a4a",{m:.7,r:.4}),0),0,17.7,0),Vt(u,H(.55,.07,.07,N("#b99a4a",{m:.7,r:.4}),0),0,17.9,0);for(let _=0;_<6;_++)Vt(u,H(.95,.09,.1,N("#2a2622"),0),0,8.4+_*.3,1.66);let p=Z(new De(1.05,1.05,.12,48),N("#d9cfae",{r:.7,...r&&{e:"#ffc873",ei:.55}}),0,6,1.64);p.rotation.x=Ft/2,u.add(p);let x=Z(new Je(1.08,.1,10,48),N("#4b3b2a",{r:.8}),0,6,1.7);u.add(x);for(let _=0;_<12;_++){let A=_*Ft/6,b=H(.06,_%3?.16:.28,.04,N("#2a211a"),0);b.position.set(Mt(A)*.84,6+Tn(A)*.84,1.72),b.rotation.z=-A,u.add(b)}for(let[_,A]of[[.52,-.12],[.76,.02]]){let b=H(.07,_,.05,N("#1d1712"),0);b.position.set(Mt(A)*_/2,6+Tn(A)*_/2,1.76),b.rotation.z=-A,u.add(b)}Vt(u,H(1.3,2.5,.12,N("#4a3423",{r:.9}),0),0,1.25,1.64),Vt(u,H(5.4,4.6,8,h,0),0,2.3,-5);let g=new Wt;g.moveTo(-2.9,0),g.lineTo(2.9,0),g.lineTo(0,2.6),g.closePath();let m=new Xe(new Gn(g,{depth:8.4,bevelEnabled:!1}),d);return m.castShadow=!0,Vt(u,m,0,4.6,-9.2),Vt(i,u,0,0,-24),{g:i,luces:s,viejo:!0}}function Xd(n){let e=new Y,t={t:{value:0}},i=new zn({side:Ut,fog:!1,uniforms:t,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform float t;${Vd}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
float red(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=h2(n+g);o=.5+.45*sin(t*.55+6.28*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void main(){float d=length(w-cameraPosition);vec2 p=w.xz*.42+vec2(fb(vec3(w.xz*.35,t*.12)),fb(vec3(w.zx*.35,t*.1+9.)))*2.6;float r1=red(p),r2=red(p*2.3+4.),n=fb(vec3(w.xz*.22,t*.06)),fi=fb(vec3(w.xz*2.6,t*.3));vec3 c=mix(vec3(.012,.085,.115),vec3(.05,.27,.32),n*1.25);float l=smoothstep(.09,.0,r1)*smoothstep(.38,.7,n+.25*fi)+.38*smoothstep(.1,.0,r2)*smoothstep(.35,.7,fi);c+=vec3(.5,.82,.82)*l*.85+vec3(.05,.14,.15)*fi;c=mix(c,vec3(.03,.16,.2),smoothstep(14.,62.,d)*.92);gl_FragColor=vec4(c,1.);}`}),s=new Xe(new Et(170,170),i);s.rotation.x=Ft/2,s.position.set(0,n,-20),s.userData.cielo=!0,e.add(s);let r=new sn({color:"#0a2830",transparent:!0,opacity:.8,fog:!1}),o=new Y,a=new Xe(new Bt([[.001,-4.4],[.16,-4.2],[.22,-3.2],[.5,-2],[.95,-.4],[1.12,1.1],[.98,2.5],[.55,3.5],[.001,3.85]].map(p=>new se(...p)),30),r);a.rotation.x=Ft/2,a.scale.z=.55,o.add(a);let l=(p,x,g,m)=>{let _=new Wt;_.moveTo(0,.3),_.quadraticCurveTo(g*.6,.35,g,-.55),_.quadraticCurveTo(g*.5,-.35,0,-.35);let A=new Xe(new ci(_,12),r.clone());return A.material.side=Ut,A.rotation.set(Ft/2,0,0),A.position.set(p,0,x),m&&(A.scale.x=-1),o.add(A),A},c=[l(.85,1.3,2.5),l(-.85,1.3,2.5,1)],u=[l(.05,-4.2,1.35),l(-.05,-4.2,1.35,1)];e.add(o);let h=160,d=new Dn(new me(1,8,6),r,h),f=new jt;return d.frustumCulled=!1,e.add(d),e.traverse(p=>{p.castShadow=!1,p.userData.adorno=!0}),{g:e,pon(p){t.t.value=p,o.position.set(-6+p*.55,n-1.25+.15*Mt(p*.5),-15),o.rotation.set(.05*Mt(p*.7),Ft/2-.35,.12*Mt(p*.5)),c.forEach((x,g)=>{x.rotation.y=(g?-1:1)*.28*Mt(p*.9)}),u.forEach(x=>{x.rotation.x=Ft/2+.3*Mt(p*1.1)});for(let x=0;x<h;x++){let g=x*2.399,m=.4+2.6*Math.sqrt(x/h),_=p*.25+x%2*2.6;f.position.set(5+Mt(_)*3+Tn(g)*m,n-2.2+Mt(g*3+p)*.35,-22+Tn(_)*2+Mt(g)*m*.6),f.rotation.y=_+Ft/2,f.scale.set(.05,.06,.17),f.updateMatrix(),d.setMatrixAt(x,f.matrix)}d.instanceMatrix.needsUpdate=!0}}}var Qn=Math.sin,$s=Math.cos,St=Math.PI,Ai={ladrillos:"piezas",plastilina:"barro",dibujos:"toon",goma:"goma",comic:"heroe",anime:"anime",poligonos:"facetas",maqueta:"peon",papel:"recorte",riso:"recorte",vidriera:"recorte",sombras:"sombra",ukiyo:"kimono",acuarela:"cuento",oleo:"gola",grabado:"chistera",archivo:"abrigo",realista:"humano",cine:"humano",vhs:"humano",termica:"humano",holograma:"malla",retro:"consola",pizarra:"palo",linea:"palo",plano:"palo",boceto:"tubo",inflado:"globo",atleta:"atleta",arcade:"humano",nocturno:"humano",ilustrado:"lamina",soleado:"vecino",muneco:"alambre",manga:"manga"},$u=n=>{let e=new xe(n.ropa).getHSL({}).h;return e<.12||e>.9?"#1f56c4":"#d3222a"},Qi={cad:.98,pierna:[.45,.42,.095,.05],sp:.1,brazo:[.29,.27,.062,.038],sb:.25,hy:.53,cuello:.64,rc:.062,cab:[.135,.175,.155],cara:"humano",miembro:"capsula",torso:[[0,-.06],[.15,-.05],[.17,.03],[.155,.18],[.19,.38],[.225,.5],[.17,.58],[.06,.63],[0,.64]],ez:.62,mano:[.042,.075,.03],pie:[.1,.09,.27],ojos:1},qu={humano:Qi,malla:{...Qi,lados:7},abrigo:{...Qi,faldon:[.19,.31,.5],solapa:!0},chistera:{...Qi,faldon:[.19,.34,.56],solapa:!0,sombrero:"chistera"},gola:{...Qi,faldon:[.2,.4,.62],gola:!0},heroe:{...Qi,cad:1,pierna:[.47,.43,.125,.07],sp:.13,brazo:[.32,.3,.1,.065],sb:.39,hy:.58,cuello:.72,rc:.1,cab:[.155,.2,.17],cara:"heroe",torso:[[0,-.06],[.17,-.05],[.18,.04],[.19,.2],[.31,.42],[.38,.56],[.27,.67],[.1,.72],[0,.73]],ez:.56,mano:[.075,.095,.06],pie:[.14,.12,.34],botas:!0,cinto:!0,menton:1.12},atleta:{...Qi,cad:1,pierna:[.46,.44,.115,.05],sp:.125,brazo:[.31,.29,.08,.046],sb:.315,hy:.55,cuello:.69,rc:.082,cab:[.135,.178,.155],torso:[[0,-.06],[.165,-.05],[.17,.03],[.16,.16],[.225,.36],[.285,.5],[.2,.61],[.085,.68],[0,.69]],ez:.56,mano:[.05,.08,.038],pie:[.115,.1,.29],botas:!0,atleta:!0},anime:{cad:.84,pierna:[.4,.37,.075,.04],sp:.085,brazo:[.25,.25,.045,.032],sb:.185,hy:.4,cuello:.47,rc:.042,cab:[.29,.3,.28],cara:"anime",miembro:"capsula",torso:[[0,-.05],[.13,-.04],[.14,.02],[.1,.16],[.14,.34],[.155,.41],[.1,.46],[0,.47]],ez:.7,mano:[.04,.06,.035],pie:[.1,.08,.22],botas:!0,falda:!0,pelo:"puas",menton:.8},toon:{cad:.66,pierna:[.34,.3,.045,.04],sp:.12,brazo:[.3,.3,.04,.036],sb:.25,hy:.5,cuello:.58,rc:.05,cab:[.33,.38,.3],cara:"toon",miembro:"goma",torso:"vario",ez:.72,mano:[.085,.095,.06],pie:[.17,.11,.33],nariz:.06,orejas:!0,brio:1.5},goma:{cad:.66,pierna:[.34,.3,.048,.044],sp:.13,brazo:[.34,.32,.042,.04],sb:.22,hy:.44,cuello:.5,rc:.05,cab:[.37,.37,.34],cara:"goma",miembro:"goma",negro:!0,torso:[[0,-.16],[.22,-.13],[.31,0],[.3,.14],[.22,.34],[.12,.47],[0,.5]],ez:.85,mano:[.125,.12,.09],guante:!0,pie:[.24,.17,.44],orejas:!0,brio:2.2},barro:{cad:.5,pierna:[.24,.24,.105,.1],sp:.16,brazo:[.29,.27,.078,.07],sb:.3,hy:.42,cuello:.5,rc:.1,cab:[.4,.36,.36],cara:"barro",miembro:"goma",torso:[[0,-.14],[.26,-.12],[.36,.04],[.35,.2],[.26,.42],[.13,.52],[0,.54]],ez:.85,mano:[.11,.11,.09],dedos:!0,pie:[.27,.16,.36],nariz:.085,orejas:!0,brio:1.2},globo:{cad:.46,pierna:[.2,.22,.14,.13],sp:.19,brazo:[.24,.24,.115,.11],sb:.36,hy:.42,cuello:.5,rc:.12,cab:[.46,.43,.43],cara:"punto",gr:1.25,miembro:"goma",torso:[[0,-.2],[.27,-.17],[.41,0],[.44,.16],[.36,.36],[.2,.5],[0,.55]],ez:.95,mano:[.15,.15,.14],pie:[.28,.2,.36],brio:1.9},cuento:{cad:.56,pierna:[.27,.24,.06,.045],sp:.11,brazo:[.29,.26,.075,.055],sb:.2,hy:.6,cuello:.7,rc:.05,cab:[.27,.27,.26],cara:"punto",miembro:"capsula",torso:[[0,-.2],[.4,-.2],[.41,-.16],[.33,.1],[.22,.42],[.17,.6],[.1,.7],[0,.71]],ez:.86,mano:[.055,.065,.05],pie:[.13,.09,.24],bufanda:!0,nariz:.035},lamina:{cad:.52,pierna:[.24,.22,.1,.085],sp:.13,brazo:[.27,.24,.088,.07],sb:.235,hy:.47,cuello:.55,rc:.07,cab:[.36,.33,.32],cara:"punto",gr:1.45,miembro:"capsula",torso:[[0,-.2],[.3,-.2],[.315,-.16],[.27,.04],[.255,.2],[.25,.4],[.17,.52],[.08,.57],[0,.58]],ez:.8,mano:[.08,.085,.075],pie:[.18,.15,.29],nariz:.03,orejas:!0,fina:!0,correa:[.268,.06]},vecino:{cad:.9,pierna:[.43,.39,.1,.075],sp:.115,brazo:[.29,.27,.07,.05],sb:.265,hy:.5,cuello:.6,rc:.07,cab:[.2,.235,.2],cara:"punto",gr:1.1,miembro:"capsula",torso:[[0,-.08],[.19,-.08],[.2,.02],[.2,.2],[.225,.4],[.2,.53],[.08,.59],[0,.6]],ez:.72,mano:[.065,.085,.05],dedos:!0,pie:[.13,.11,.31],nariz:.05,orejas:!0,correa:[.2,.02]},alambre:{cad:.6,pierna:[.3,.28,.03,.028],sp:.1,brazo:[.29,.28,.028,.026],sb:.2,hy:.4,cuello:.47,rc:.05,cab:[.42,.38,.36],cara:"palo",miembro:"goma",torso:[[0,-.14],[.2,-.14],[.225,-.08],[.23,.16],[.2,.36],[.11,.46],[0,.48]],ez:.78,mano:[.05,.05,.05],pie:[.12,.08,.23],alambre:!0,blanca:!0,fina:!0,brio:1.6},peon:{cad:.5,pierna:[.2,.2,.05,.05],sp:.1,brazo:[.25,.22,.075,.065],sb:.235,hy:.62,cuello:.74,rc:.09,cab:[.28,.28,.28],cara:"punto",miembro:"capsula",torso:[[0,-.44],[.3,-.44],[.32,-.4],[.31,-.1],[.25,.4],[.2,.62],[.1,.74],[0,.75]],ez:1,mano:[.07,.07,.07],base:!0,sinPies:!0},facetas:{cad:.8,pierna:[.38,.34,.085,.05],sp:.13,brazo:[.32,.3,.075,.045],sb:.24,hy:.56,cuello:.66,rc:.07,cab:[.25,.3,.25],cara:"faceta",miembro:"capsula",lados:5,torso:[[0,-.06],[.2,-.06],[.21,.1],[.3,.5],[.12,.66],[0,.67]],ez:.8,mano:[.06,.08,.05],pie:[.13,.1,.28],pelo:"puas",facetas:!0},consola:{...Qi,cad:.92,pierna:[.42,.4,.12,.1],sp:.13,brazo:[.29,.28,.085,.075],sb:.33,hy:.52,cuello:.62,rc:.09,cab:[.19,.22,.19],lados:4,facetas:!0,torso:[[0,-.08],[.23,-.08],[.2,.12],[.35,.52],[.3,.6],[0,.62]],ez:.6,mano:[.085,.11,.08],pie:[.16,.13,.36],pelo:"puas",cara:"heroe"},piezas:{cad:.74,pierna:[.36,.3,.13,.13],sp:.165,brazo:[.29,.26,.085,.085],sb:.42,hy:.52,cuello:.62,rc:.12,cab:[.25,.25,.25],cara:"punto",miembro:"bloque",cubo:!0,torso:"cubo",mano:[.09,.08,.09],pie:[.29,.12,.36],rigido:!0},palo:{cad:.86,pierna:[.42,.4,.042,.04],sp:.05,brazo:[.33,.32,.038,.036],sb:.05,hy:.5,cuello:.56,rc:.035,cab:[.29,.29,.29],cara:"palo",miembro:"goma",torso:[[0,-.04],[.06,-.03],[.06,.2],[.06,.5],[.04,.56],[0,.57]],ez:1,mano:[.055,.055,.055],pie:[.09,.07,.2],hilo:!0,brio:1.3},tubo:{cad:.86,pierna:[.42,.4,.036,.036],sp:.09,brazo:[.33,.31,.034,.034],sb:.16,hy:.46,cuello:.56,rc:.034,cab:[.27,.3,.1],cara:"tubo",miembro:"goma",torso:"aro",ez:1,mano:[.05,.05,.05],pie:[.07,.06,.2],luz:!0,brio:1.2},recorte:{cad:.84,pierna:[.41,.38,.085,.045],sp:.12,brazo:[.32,.3,.07,.045],sb:.23,hy:.5,cuello:.6,rc:.06,cab:[.24,.27,.24],cara:"recorte",miembro:"capsula",torso:"geo",ez:.8,mano:[.06,.07,.06],pie:[.12,.09,.3],plano:.16,remaches:!0},sombra:{cad:.9,pierna:[.42,.4,.075,.035],sp:.09,brazo:[.36,.36,.055,.03],sb:.2,hy:.5,cuello:.64,rc:.045,cab:[.2,.24,.2],cara:"hueco",miembro:"capsula",torso:[[0,-.2],[.25,-.2],[.2,-.05],[.15,.1],[.26,.47],[.1,.6],[0,.62]],ez:.8,mano:[.045,.1,.045],pie:[.09,.08,.3],plano:.1,sombrero:"cono",varillas:!0},kimono:{cad:.78,pierna:[.36,.34,.06,.05],sp:.1,brazo:[.28,.26,.07,.05],sb:.2,hy:.56,cuello:.66,rc:.06,cab:[.19,.23,.2],cara:"ukiyo",miembro:"capsula",torso:[[0,-.52],[.3,-.52],[.27,-.2],[.23,.06],[.23,.34],[.22,.52],[.1,.66],[0,.67]],ez:.72,mano:[.045,.065,.035],pie:[.11,.07,.24],mangas:!0,obi:!0,mono:!0}},Yu={heroe:{sb:.275,brazo:[.32,.3,.068,.046],sp:.11,pierna:[.47,.43,.1,.055],menton:void 0,torso:[[0,-.06],[.19,-.05],[.2,.04],[.14,.2],[.21,.42],[.26,.56],[.18,.66],[.07,.72],[0,.73]]},sombra:{sombrero:null,mono:!0,torso:[[0,-.3],[.36,-.3],[.3,-.12],[.13,.12],[.22,.46],[.1,.6],[0,.62]]},atleta:{sb:.25,brazo:[.3,.28,.056,.036],sp:.11,pierna:[.46,.44,.1,.046],torso:[[0,-.06],[.175,-.05],[.18,.03],[.135,.18],[.18,.38],[.21,.5],[.15,.6],[.07,.67],[0,.69]]},facetas:{torso:[[0,-.3],[.4,-.3],[.17,.3],[.21,.52],[.09,.66],[0,.67]]}};qu.manga={...qu.heroe,sb:.34,brazo:[.31,.29,.082,.052],pierna:[.47,.43,.1,.056],cinto:!1,pelo:"puas"};Yu.manga=Yu.heroe;var J2={geo:[[[0,-.2],[.4,-.2],[.12,.56],[0,.58]],[[0,-.08],[.16,-.08],[.36,.5],[.3,.58],[0,.6]],[[0,-.2],[.26,-.16],[.37,.08],[.33,.34],[.16,.56],[0,.6]]],vario:[[[0,-.14],[.17,-.13],[.2,0],[.33,.42],[.28,.54],[.1,.6],[0,.61]],[[0,-.18],[.33,-.16],[.38,0],[.2,.44],[.1,.58],[0,.6]],[[0,-.16],[.24,-.15],[.27,0],[.27,.4],[.2,.55],[0,.6]]]},ye=(n,e,t=0,i=0,s=0,r)=>{let o=new Xe(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,s),r&&o.scale.set(...Array.isArray(r)?r:[r,r,r]),o.userData.hecho=!0,o},Wu=(n,e,t,i=1)=>{let s=n.map(([o,a])=>new se(Math.max(o,1e-4),a)),r=ye(new Bt(t>9?new li(s).getPoints(28).map(o=>new se(Math.max(o.x,1e-4),o.y)):s,t),e);return r.scale.z=i,t===4&&(r.rotation.y=St/4),r},Zu=(n,e,t,i,s)=>{let r=[];for(let o=0;o<=6;o++)r.push([e*Qn(o/6*St/2),e*$s(o/6*St/2)]);r.push([(e+t)/2,-n/2]);for(let o=0;o<=6;o++)r.push([t*$s(o/6*St/2),-n-t*Qn(o/6*St/2)]);return ye(new Bt(r.map(([o,a])=>new se(Math.max(o,1e-4),a)).reverse(),s),i)};function qd([n,e,t,i],s){let r=new Y,o=new Y,a=16,l=12,c=new Ht,u=new Float32Array((a+1)*(l+1)*3),h=new Float32Array(u.length),d=[];o.position.y=-n,r.add(o);for(let w=0;w<a;w++)for(let y=0;y<l;y++){let v=w*(l+1)+y;d.push(v,v+1,v+l+1,v+1,v+l+2,v+l+1)}c.setAttribute("position",new In(u,3)),c.setAttribute("normal",new In(h,3)),c.setAttribute("uv",new In(new Float32Array(u.length/3*2),2)),c.setIndex(d);let f=ye(c,s);f.frustumCulled=!1,r.add(f,ye(new me(t,14,10),s)),r.b=o;let p=new O,x=new O,g=new O,m=new O,_=new O,A=new O(1,0,0),b=new O;return r.dobla=()=>{p.set(0,-e,0).applyEuler(o.rotation),p.y-=n;let w=-n*1.12;for(let y=0;y<=a;y++){let v=y/a,M=1-v,R=t+(i-t)*v;x.set(p.x*v*v,2*v*M*w+p.y*v*v,p.z*v*v),g.set(2*v*p.x,2*(M-v)*w+2*v*p.y,2*v*p.z).normalize(),_.crossVectors(g,A).normalize(),m.crossVectors(_,g);for(let S=0;S<=l;S++){let T=S/l*2*St,P=(y*(l+1)+S)*3;b.copy(m).multiplyScalar($s(T)).addScaledVector(_,Qn(T)),u[P]=x.x+b.x*R,u[P+1]=x.y+b.y*R,u[P+2]=x.z+b.z*R,h[P]=b.x,h[P+1]=b.y,h[P+2]=b.z}}c.attributes.position.needsUpdate=c.attributes.normal.needsUpdate=!0},r.dobla(),r}function Yd([n,e,t,i],s,r,o,a){let l=new Y,c=new Y,u=(t+i)/2;if(c.position.y=-n,a){let h=H(t*2,n+t*.4,t*2,s,.015),d=H(i*1.96,e,i*1.96,r,.015);h.position.y=-n/2,d.position.y=-e/2,l.add(h),c.add(d)}else l.add(Zu(n,t,u,s,o)),c.add(Zu(e,u,i,r,o));return l.add(c),l.b=c,l}var Zd={enfado:[16,-10],triste:[-12,8],miedo:[-14,6],sorpresa:[-14,-14],duda:[-14,0],feliz:[-6,-6]},j2={feliz:22,triste:-17,enfado:-11,miedo:-8,sorpresa:0,duda:4};function K2(n,e,t,i,s,r,o){let a=e.cara,l=t==="sorpresa"||t==="miedo",c=a==="tubo"?"#eaffff":a==="hueco"?"#fff3d0":"#1b181d",u=(S,T,P,C,U,L)=>{n.beginPath(),n.ellipse(S,T,P,C,0,0,7),U&&(n.fillStyle=U,n.fill()),L&&(n.lineWidth=L,n.strokeStyle=c,n.stroke())},h=(S,T,P=c)=>{n.strokeStyle=P,n.lineWidth=T,n.beginPath(),n.moveTo(S[0],S[1]),S.length>4?n.quadraticCurveTo(S[2],S[3],S[4],S[5]):n.lineTo(S[2],S[3]),n.stroke()};n.clearRect(0,0,256,256),n.lineCap=n.lineJoin="round";let d=j2[t]??9,[f,p]=Zd[t]??[0,0],[x,g]={humano:[43,112],ukiyo:[44,112],heroe:[45,110],anime:[55,132],toon:[36,98],goma:[31,92],barro:[46,96],punto:[46,116],recorte:[44,108],palo:[40,108],tubo:[42,112],hueco:[44,112],faceta:[46,116]}[a],m={humano:187,ukiyo:188,heroe:188,anime:196,toon:176,goma:176,barro:182,punto:166,recorte:176,palo:166,tubo:176,hueco:182,faceta:176}[a],_=new xe(r.piel),A=S=>"#"+S.getHexString(),b=A(_.clone().multiplyScalar(.62)),w=A(_.clone().multiplyScalar(.72).lerp(new xe("#b0323a"),.35)),y=["tubo","hueco","palo"].includes(a)?c:r.pelo;if(r.barba&&(n.fillStyle=r.pelo,n.beginPath(),n.moveTo(26,128),n.quadraticCurveTo(44,160,84,158),n.quadraticCurveTo(128,142,172,158),n.quadraticCurveTo(212,160,230,128),n.lineTo(236,256),n.lineTo(20,256),n.fill()),["punto","toon","barro","anime"].includes(a))for(let S of[-1,1])u(128+S*(a==="anime"?78:80),a==="punto"?146:a==="anime"?172:150,a==="punto"?23:18,a==="punto"?17:10,a==="punto"?"#ff6f6f70":"#ff5a5a38");a==="recorte"&&(u(202,150,20,20,"#e8564a66"),u(54,150,20,20,"#e8564a66"));for(let S of[-1,1]){let T=128+S*x,P=g;if(a==="goma"||a==="toon"){let F=a==="goma"?32:33,G=(a==="goma"?46:38)*(l?1.12:1);if(!i)u(T,P,F,G,a==="goma"?"#fff":A(_),6),h([T-F+4,P+8,T,P+24,T+F-4,P+8],7);else{u(T,P,F,G,"#fff",6);let B=T-S*7,z=P+9,W=l?.62:1;u(B,z,13*W,(a==="goma"?24:15)*W,c),a==="goma"?(n.fillStyle="#fff",n.beginPath(),n.moveTo(B,z-2),n.lineTo(B+20,z-22),n.lineTo(B+22,z-4),n.fill()):u(B+4,z-5,4.5,4.5,"#fff")}}else if(a==="anime"){let G=l?45:41;if(!i)h([T-32,P+8,T,P+26,T+32,P+8],8);else{n.save(),u(T,P,32,G,"#fff"),n.clip();let B=r.ojo??["#2f8fe0","#7a4fd0","#d0603a","#2fa57a","#b8468a"][o],z=n.createLinearGradient(0,P-40,0,P+40);z.addColorStop(0,"#1a1430"),z.addColorStop(.45,B),z.addColorStop(1,"#f4f7ff"),n.fillStyle=z,n.beginPath(),n.ellipse(T-S*3,P+3,25,G-2,0,0,7),n.fill(),u(T-S*3,P+5,l?7:11,l?11:17,"#160f22"),n.restore(),u(T+8,P-16,10,12,"#fff"),u(T-10,P+18,5,6,"#ffffffdd"),h([T-32-2,P-14,T,P-G-14,T+32+2,P-14],9),h([T+S*32,P-14,T+S*42,P-22],7)}}else if(a==="humano"||a==="ukiyo"){let G=l?15:a==="ukiyo"?6:10.5;i?(n.save(),n.beginPath(),n.moveTo(T-21,P+1),n.quadraticCurveTo(T,P-G*1.7,T+21,P),n.quadraticCurveTo(T,P+G*1.35,T-21,P+1),n.fillStyle="#f7f4ef",n.fill(),n.clip(),u(T,P-1,10.5,10.5,r.ojo??["#5a3a22","#3f2a1a","#4a6b8a","#5d6b3a","#2d1f16"][o]),u(T,P-1,5,5,"#0d0a0a"),u(T+3.5,P-5,2.6,2.6,"#fff"),n.restore(),h([T-21-1,P,T,P-G*1.75,T+21+1,P-1],5),a==="humano"&&h([T-21+2,P-9,T,P-G*1.7-9,T+21-2,P-9],2,b)):h([T-21,P+1,T,P+8,T+21,P+1],4,b)}else if(a==="heroe")i?(n.fillStyle="#fff",n.beginPath(),n.moveTo(T-S*21,P+9),n.lineTo(T-S*19,P-4),n.lineTo(T+S*24,P-(l?18:11)),n.lineTo(T+S*14,P+13),n.closePath(),n.fill(),u(T,P+1,l?5:8,l?5:9,"#1d4fa0"),u(T,P+1,4,4,c),h([T-S*22,P-3,T+S*26,P-(l?21:13)],7)):h([T-22,P+4,T+22,P+4],7),h([T+S*34,150,T+S*22,176],3,b);else if(a!=="barro")if(a==="hueco")i?(n.fillStyle=c,n.beginPath(),n.moveTo(T-24,P),n.quadraticCurveTo(T,P-(l?40:22),T+24,P),n.quadraticCurveTo(T,P+(l?30:12),T-24,P),n.fill()):h([T-22,P,T+22,P],8);else if(a==="tubo")i?(n.lineWidth=11,n.strokeStyle=c,n.beginPath(),t==="feliz"?n.arc(T,P+10,19,St,2*St):n.ellipse(T,P,l?20:13,l?24:19,0,0,7),n.stroke()):h([T-20,P+4,T+20,P+4],11);else{let F=(e.gr??1)*(a==="palo"?1.25:a==="faceta"?1.2:1);i?(l&&u(T,P,21*F,25*F,"#fff",5),u(T,P,(l?8:11)*F,(l?8:a==="recorte"?11:14)*F,c),!l&&a!=="recorte"&&u(T+4*F,P-5*F,3.6*F,3.6*F,"#fff")):h([T-14*F,P,T,P+10,T+14*F,P],8)}let C={goma:60,toon:54,anime:66,humano:27,ukiyo:38,heroe:27,barro:66,tubo:44,hueco:42}[a]??38,U={heroe:13,humano:8,ukiyo:5,anime:5,goma:9,toon:11,barro:13,tubo:9}[a]??8,L=a==="anime"?24:21;if(Zd[t]||["humano","heroe","anime","toon","barro","ukiyo"].includes(a)){let F=a==="goma"?c:y;h([T-S*L,P-C+(t==="duda"&&S>0?2:f),T,P-C-6+(f+p)/2,T+S*L,P-C+(t==="duda"&&S>0?4:p)],U,F)}if(r.gafas){let F={goma:46,toon:46,anime:48,barro:50,humano:31,ukiyo:31,heroe:32}[a]??32;n.lineWidth=a==="humano"?5:8,n.strokeStyle=["tubo","hueco"].includes(a)?c:"#20242c",n.beginPath(),n.ellipse(T,P,Math.min(F,x+(F>40?6:-3)),F*.86,0,0,7),n.stroke(),S>0&&h([128-x+F*.9,P-4,128+x-F*.9,P-4],6)}}a==="goma"&&u(128,142,17,12,c),(a==="faceta"||a==="recorte")&&(n.fillStyle=b,n.beginPath(),n.moveTo(128,116),n.lineTo(146,152),n.lineTo(118,152),n.fill()),a==="anime"&&h([128,168,125,172],4,b),a==="ukiyo"&&h([134,108,140,152,124,156],4,b);let v={goma:58,toon:36,anime:15,humano:25,ukiyo:11,heroe:27,barro:42,punto:20,recorte:25,palo:27,tubo:30,hueco:28,faceta:24}[a],M=a==="tubo"||a==="hueco"?c:"#5b1420",R=l?Math.max(s,.55):s;if(R>.15){let S=(a==="goma"?40:a==="toon"||a==="barro"?30:a==="anime"?20:a==="humano"||a==="ukiyo"?14:20)*R,T=v*(l?.6:.9);n.fillStyle=M,n.beginPath(),["goma","toon","anime"].includes(a)&&!l?(n.moveTo(128-T,m-4),n.quadraticCurveTo(128,m+3,128+T,m-4),n.quadraticCurveTo(128+T*.7,m+S*1.25,128,m+S*1.25),n.quadraticCurveTo(128-T*.7,m+S*1.25,128-T,m-4)):n.ellipse(128,m,T,4+S*.8,0,0,7),n.fill(),M!==c&&(n.save(),n.clip(),u(128,m+S*1.1,T*.6,S*.5,"#e8616c"),["humano","heroe","toon"].includes(a)&&(n.fillStyle="#fff",n.fillRect(128-T*.8,m-4-S,T*1.6,S*.95)),n.restore()),a==="humano"&&(n.lineWidth=6,n.strokeStyle=w,n.stroke())}else{let S=d*(a==="goma"?1.7:a==="toon"||a==="barro"?1.25:a==="humano"||a==="heroe"?.5:a==="anime"||a==="ukiyo"?.45:1),T={humano:7,ukiyo:7,heroe:7,anime:5,tubo:11,hueco:9,palo:9}[a]??8;if(h([128-v,m-S*.4,128,m+S,128+v,m-S*.4-(t==="duda"?7:0)],T,["humano","ukiyo"].includes(a)?w:c),a==="goma"&&d>0)for(let P of[-1,1])h([128+P*v-8,m-S*.4-8,128+P*(v+8),m-S*.4+2],6);a==="humano"&&h([116,m+14,128,m+17,140,m+14],3,b)}}function $d(n,e,t,i,s,r){let[o,a,l]=e.cab,c=e.lados?Math.max(7,e.lados+2):28,u=e.pelo==="puas",h=(x,g,m,_)=>n.add(ye(e.facetas?new tn(1,0):new me(1,16,12),r,x*o,s+g*a,m*l,Array.isArray(_)?_:o*_)),d=(x,g,m,_,A,b,w)=>{let y=ye(new _t(A*o,_*a,e.facetas?4:10),r,x*o,s+g*a,m*l);y.rotation.set(b,0,w),n.add(y)};if(t.peinado==="calvo")return;let f=new Y;f.position.y=s,f.rotation.x=-.5;let p=ye(new me(1,c,14,0,2*St,0,1.42),r);if(p.scale.set(o*1.07,a*1.07,l*1.09),r.side=Ut,f.add(p),n.add(f),e.mono){h(0,1.12,-.35,[o*.34,a*.28,l*.34]),h(0,.98,-.3,o*.3);return}if(u){for(let x=0;x<7;x++){let g=(x-3)/3;d(g*.82,.62-Math.abs(g)*.22,.82-Math.abs(g)*.42,.62+i()*.3,.24,St+.32,g*.5+(i()-.5)*.3)}for(let x of[-1,1])d(x*1.02,.05,.3,1.15,.2,St,x*-.06);if(t.peinado!=="largo")for(let x=0;x<9;x++){let g=x/9*2*St;d($s(g)*.62,1+i()*.16,Qn(g)*.5-.18,.62+i()*.35,.3,Qn(g)*.7-.45,-$s(g)*.8)}}else if(t.peinado==="corto"||!t.peinado)for(let x=0;x<6;x++)h((x-2.5)*.27,.84-Math.abs(x-3.2)*.07+i()*.06,.62-Math.abs(x-2.5)*.1,[o*.27,a*.2,l*.3]);if(t.peinado==="largo"){let x=ye(new me(1,c,16),r,0,s-a*.62,-l*.42,e.fina?[o*1.03,a*1.12,l*.7]:[o*1.06,a*1.45,l*.72]);if(n.add(x),!u)for(let g of[-1,1])n.add(ye(new me(1,14,12),r,g*o*(e.fina?.99:.97),s-a*(e.fina?.22:.35),l*.06,e.fina?[o*.13,a*.82,l*.34]:[o*.2,a*1.05,l*.36]));if(!u){h(0,.84,.3,[o*.82,a*.26,l*.6]);for(let g=0;g<8;g++){let m=(g-3.5)*.25;h(m,.84-m*m*.42+(m>.2?.05:0),.62-Math.abs(m)*.34,[o*.24,a*.22,l*.3])}}}if(t.peinado==="cresta")for(let x=0;x<6;x++)d(0,1.12-Math.abs(x-2)*.1,.62-x*.28,.85,.24,.55-x*.32,0);if(t.peinado==="rizado")for(let x=0;x<34;x++){let g=i()*2*St,m=.22+i()*.8,_=Math.sqrt(Math.max(0,1.1-m*m)),A=Qn(g)*_;A>.45&&m<.62||h($s(g)*_,m,A-.05,.24+i()*.1)}}function Xu(n,e,t,i,s){let[r,o,a]=e.cab,l=(u,h,d,f,p=28)=>n.add(ye(new De(u,h,d,p),i,0,f,-a*.05)),c=t+o*.72;if(s==="chistera")l(r*1.8,r*1.8,.02,c),l(r*1.12,r*1.02,o*1.7,c+o*.85);else if(s==="cono")l(.004,r*2.1,o*.95,c+o*.3,32);else{let u=ye(new me(1,28,12,0,2*St,0,St/2),i,0,t+o*.3,-a*.04,[r*1.14,o*.92,a*1.16]),h=ye(new De(1,1,.16,24),i,0,t+o*.36,a*.9,[r*.85,o*.4,a*.75]);n.add(u,h)}}function es(n,e,t,i,s=1){let r=new li(t.map(([u,h])=>new se(h*s,-u*e))).getPoints(20).reverse(),[o,a]=t[0],[l,c]=t.at(-1);n.add(ye(new Bt(r,24),i),ye(new me(a*s,18,14),i,0,-o*e,0),ye(new me(c*s,18,14),i,0,-l*e,0))}var Q2=[[0,.058],[.14,.066],[.34,.055],[.6,.059],[.85,.045],[1,.042]],ev=[[0,.042],[.2,.052],[.45,.044],[.78,.031],[1,.027]],tv=[[0,.078],[.22,.088],[.55,.078],[.82,.061],[1,.056]],nv=[[0,.056],[.22,.067],[.42,.061],[.72,.041],[1,.034]];function iv(n,e){let t=new Y,i=(r,o,a,l,c,u,h=0)=>{let d=new Y,f=new Y;d.position.set(r,o,a),d.rotation.set(h,0,-n*u),d.add(ye(new kt(c,l*.5,4,8),e,0,-l*.27,0)),f.position.y=-l*.54,f.rotation.z=-n*u*1.3,f.add(ye(new kt(c*.88,l*.4,4,8),e,0,-l*.22,0)),d.add(f),t.add(d)},s=H(.03,.074,.07,e,.014);s.position.y=-.038,s.userData.hecho=!0,t.add(s);for(let r=0;r<4;r++)i(0,-.07,(r-1.5)*.0175,[.058,.07,.074,.066][3-r],.0092,.16+(3-r)*.03,(1.5-r)*.05);return i(-n*.008,-.018,.032,.058,.0112,.22,-.6),t}function sv([n,e],t,i,s){let r=new Y,o=new Y;return o.position.y=-n,es(r,n,Q2,t,s),es(o,e,ev,t,s),i?es(r,n,[[0,.064],[.14,.072],[.34,.062],[.55,.067]],i,s):r.add(ye(new me(1,18,14),t,0,-.035,0,[.064*s,.082*s,.062*s])),r.add(o),r.b=o,r}function rv([n,e],t,i,s,r){let o=new Y,a=new Y;return a.position.y=-n,s?(es(o,n,tv,t,r),es(a,e,nv,t,r),es(o,n,[[0,.095],[.3,.098],[.74,.083]],i,r),es(a,e,[[.56,.056],[.78,.043],[1,.041]],s,r)):(es(o,n,[[0,.098],[.25,.096],[.6,.08],[1,.064]],i,r),es(a,e,[[0,.064],[.3,.065],[.7,.053],[1,.046]],i,r)),o.add(a),o.b=a,o}function ov([n,e,t],i,s){let r=new Y,o=ye(new kt(n*.55,t*.5,8,16),i,0,0,0,[1,1,.78]);o.rotation.x=St/2;let a=H(n*1.04,e*.24,t*.9,s,e*.11);return a.position.y=-e*.34,a.userData.hecho=!0,r.add(o,a,ye(new De(n*.5,n*.56,e*.8,18),i,0,e*.42,-t*.18)),r}function av(n,e,t,i,s,r){let o=ye(new Je(e.rc*1.22,.013,8,32),s,0,.622,0);if(o.rotation.x=St/2,o.scale.y=.8,n.add(o),t.dorsal==null)return;let a=new OffscreenCanvas(256,256),l=a.getContext("2d");l.fillStyle="#"+s.color.getHexString(),l.font='900 190px "Arial Narrow", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(String(t.dorsal),128,140,236);let c=new un(a);c.colorSpace=Lt,c.anisotropy=4;let u=new _n({map:c,transparent:!0,depthWrite:!1,roughness:.85});for(let[h,d,f]of[[0,.17,.39],[St,.22,.38]]){let p=new Xe(new De(.23,.19,d,24,1,!0,h-.55,1.1),u);p.position.y=f,p.scale.z=e.ez*1.04,p.renderOrder=2,p.receiveShadow=!0,p.userData.hecho=!0,n.add(p)}}function Jd(n,e){let t=n.peinado==="largo"&&["persona","nino"].includes(n.ser),i={...qu[Ai[e]],...t&&Yu[Ai[e]],...qs(n)&&Bd,...n.bata&&{faldon:[.2,.32,.56],solapa:!0}},s=qs(n),r=an(n.nombre+e),o=Math.floor(an("forma"+n.nombre)()*3),a=n.ser==="robot",l=n.ser==="astronauta",c=i.lados??28,u=i.luz,h=($,I={})=>{i.varillas&&($="#0b0809");let E=u?N("#0c1220",{r:.4,e:new xe($).lerp(new xe("#ffffff"),.12),ei:1.7}):N($,{r:.85,...I});return i.facetas&&(E.flatShading=!0),i.plano&&(E.side=Ut),E};i.blanca&&(n={...n,piel:"#fdfcf8"});let d=l?"#eef0f3":a?"#c9d2dc":n.bata??n.tunica??n.traje??n.armadura??n.ropa,f=l?"#dfe3e8":a?"#8d99a8":n.traje??(n.armadura&&"#"+new xe(n.armadura).multiplyScalar(.55).getHexString())??n.pantalon,p=a||n.armadura&&!n.tunica?{m:.7,r:.35}:{},x=h(d,p),g=h(f,p),m=n.armadura?h("#"+new xe(n.armadura).multiplyScalar(.5).getHexString(),{m:.6,r:.4}):h(l?"#eef0f3":a?"#aeb9c6":n.piel,{r:.62,...a&&p}),_=n.mascara?h(n.mascara,{m:.72,r:.32}):h(a?"#aeb9c6":n.piel,{r:.62,...a&&p}),A=h(l?"#5a6470":a?"#59636f":i.negro?"#17151a":"#33291f",{r:.5}),b=h("#"+new xe(d).multiplyScalar(.68).getHexString()),w=h("#fbfaf6",{r:.7}),y=h("#17151a"),v=h(n.pelo,{r:.75}),M=new Y,R=new Y,S=new Y,T=new Y;R.position.y=i.cad,M.add(R),R.add(S),T.position.y=i.cuello,S.add(T);let[P,C,U]=i.cab.map(($,I)=>Ai[e]==="toon"?$*[[.92,1.14,.96],[1.12,.92,1.05],[1,1,1]][o][I]:$),L=J2[i.torso]?.[o]??i.torso,F=C*(i.miembro==="goma"||i.cubo?.92:.96);if(i.torso==="cubo"){let $=new Xe(new De(.4,.5,.6,4),x);$.rotation.y=St/4,$.scale.z=1;let I=new Y;I.add($),I.scale.z=.56,I.position.y=.3,$.castShadow=$.receiveShadow=!0,S.add(I);let E=H(.66,.12,.37,A,.01);E.position.y=.02,R.add(E);let k=H(.26,.2,.03,w,.01);k.position.set(0,.36,.185),k.rotation.x=-.07,S.add(k)}else if(i.torso==="aro"){let $=new vn([[0,-.02],[.13,.02],[.2,.44],[0,.52],[-.2,.44],[-.13,.02]].map(([I,E])=>new O(I,E,0)),!0);S.add(ye(new dn($,60,.034,10,!0),x)),S.add(ye(new De(.03,.03,.1,10),x,0,.54,0))}else S.add(Wu(L,x,c,i.ez)),!i.hilo&&!i.faldon&&!i.mangas&&!i.sinPies&&!i.varillas&&L[1][1]>-.17&&R.add(ye(new me(1,c,12),g,0,-.01,0,[Math.min(L[2][0],i.torso==="geo"?.19:9)*1.02,.11,Math.min(L[2][0],.4)*i.ez*1.04]));let G=i.rc&&!i.luz&&ye(new De(i.rc,i.rc*1.12,.16,c),m,0,i.cuello-.01,0);if(G&&S.add(G),i.faldon&&!l&&!a){let[$,I,E]=i.faldon,k=ye(new Bt([[$,.12],[($+I)/2,-E*.4],[I,-E]].map(([te,Q])=>new se(te,Q)),28,t?0:.42,t?2*St:2*St-.84),x);k.scale.z=.72,R.add(k),t||R.add(ye(new me(1,c,12),g,0,-.01,0,[.172,.11,.11])),x.side=Ut,R.add(ye(new Je($*.98,.018,8,28),b,0,.07,0,[1,1,1])),R.children.at(-1).rotation.x=St/2,R.children.at(-1).scale.y=.7}if(i.solapa&&!l&&!a){let $=ye(new _t(.075,.3,3),w,0,.42,.115);$.rotation.set(St+.12,0,0),$.scale.z=.35,S.add($),S.add(ye(new me(1,12,8),y,0,.54,.125,[.045,.025,.02]))}let B=Ai[e]==="humano"&&!l&&!a,z=B&&!s,W=z&&n.dorsal!=null,ee=t?.84:1,he=z&&(new xe(d).getHSL({}).l>.6?h("#1d2f6f"):h("#f6f3ec"));if(z){av(S,i,n,x,he,h);for(let E of[-1,1]){let k=ye(new kt(.038,.1,6,12),W?m:x,E*.085,.592,-.02);k.rotation.z=E*1.12,S.add(k)}let $=ye(new De(.163,.172,.08,40,1,!0),g,0,-.01,0);$.scale.z=i.ez*1.06,g.side=Ut;let I=ye(new Je(.163,.007,8,40),W?he:y,0,.03,0);I.rotation.x=St/2,I.scale.y=i.ez*1.06,S.add($,I),R.add(ye(new me(1,28,16),g,0,-.035,0,[.176,.12,.112]))}if(i.correa&&!l&&!a){let[$,I]=i.correa,E=ye(new Je($,.026,8,36),h("#4a2f1c",{r:.5}),0,I,0),k=ye(new Rt(.085,.075,.03),h("#e8b64c",{r:.35}),0,I,$*i.ez+.02);E.rotation.x=St/2,E.scale.set(1,i.ez,1.4),S.add(E,k)}if(i.alambre&&!l&&!a){let $=ye(new De(.243,.238,.25,36),g,0,-.03,0);$.scale.z=i.ez,S.add($);let I=ye(new Rt(.2,.17,.03),g,0,.16,.172);I.rotation.x=-.04,S.add(I);for(let E of[-1,1]){let k=ye(new kt(.021,.2,5,10),g,E*.095,.3,.148);k.rotation.set(-.3,0,E*.12),S.add(k,ye(new me(.02,12,10),h("#ffd34d",{r:.4}),E*.08,.215,.192))}}if(i.gola&&!l&&!a)for(let $=0;$<22;$++){let I=$/22*2*St;S.add(ye(new me(1,10,8),w,$s(I)*.13,.64,Qn(I)*.115,[.035,.04,.035]))}if(i.bufanda&&!l&&!a){let $=h("#"+new xe(d).offsetHSL(.45,.05,.06).getHexString()),I=ye(new Je(.15,.065,12,28),$,0,.66,.01);I.rotation.x=St/2+.12;let E=ye(new kt(.055,.26,6,12),$,.1,.47,.22);E.rotation.set(-.28,0,.12),S.add(I,E)}if(i.obi&&!l&&!a){let $=h("#"+new xe(d).offsetHSL(.5,0,.1).getHexString());S.add(Wu([[.232,.08],[.245,.1],[.245,.28],[.236,.3]],$,c,.76));for(let I of[-1,1]){let E=ye(new kt(.018,.28,4,8),w,I*.055,.48,.148);E.rotation.set(-.12,0,I*-.42),S.add(E)}}if(i.cinto&&!l&&!a){let $=ye(new Je(.185,.035,10,28),y,0,.03,0);$.rotation.x=St/2,$.scale.y=.62,S.add($,ye(new De(.05,.05,.03,20),h("#ffc53d"),0,.03,.13)),S.children.at(-1).rotation.x=St/2;let I=ye(new De(.1,.1,.02,5),w,0,.46,.19);I.rotation.x=St/2-.25,S.add(I)}if(i.negro&&!l&&!a)for(let $ of[.06,.2])S.add(ye(new me(.035,14,10),w,0,$,.262-$*.1));if(Ai[e]==="anime"&&!s&&!l&&!a){for(let $ of[-1,1]){let I=ye(new _t(.055,.16,4),w,$*.05,.4,.1);I.rotation.set(St,0,$*.5),S.add(I)}S.add(ye(new _t(.03,.2,4),h("#d8343f"),0,.3,.1)),S.children.at(-1).rotation.x=St}if(i.remaches)for(let $ of[-1,1])S.add(ye(new De(.018,.018,.02,12),y,$*i.sb,i.hy,.75));for(let $ of i.remaches?S.children.slice(-2):[])$.rotation.x=St/2;let _e=i.atleta&&!l&&!a,j=_e&&!t&&(n.hace==="boxea"||n.boxeador),fe=_e&&(j?h(d,{r:.5}):g),Ie=_e&&(j?w:x);if(_e){let $=j?m:x,I=S.children.length;if(S.traverse(k=>{j&&k.material===x&&(k.material=m)}),t)for(let k of[-1,1])S.add(ye(new me(1,18,14),x,k*.07,.4,.062,[.085,.085,.055]));else{for(let k of[-1,1]){let te=ye(new me(1,20,14),$,k*.1,.43,.098,j?[.112,.085,.058]:[.11,.085,.042]);te.rotation.z=k*.22,S.add(te);let Q=ye(new kt(.05,.13,6,12),m,k*.125,.625,-.015);Q.rotation.z=k*1.05,S.add(Q);let ce=ye(new me(1,16,12),$,k*.175,.3,-.01,[.062,.17,.09]);ce.rotation.z=k*-.28,S.add(ce)}if(j)for(let k of[-1,1])for(let te=0;te<3;te++)S.add(ye(new me(1,12,10),$,k*.042,.125+te*.08,.074+te*.013,[.046,.043,.026]))}for(let k of S.children.slice(I))k.userData.bulto=!0;let E=ye(new De(t?.165:.19,t?.205:.238,.11,32,1,!0),Ie,0,.085,0);Ie.side=Ut,E.scale.z=.74,R.add(E,ye(new me(1,28,16),fe,0,-.03,0,[t?.195:.213,.15,t?.14:.155]))}let be=i.cubo||a?null:i.facetas?new tn(1,1):new me(1,i.lados?10:36,i.lados?8:26);if(be&&i.menton&&!i.facetas){let $=be.attributes.position;for(let I=0;I<$.count;I++){let E=$.getY(I);if(E<0){let k=i.menton<1?1-.42*E*E:1+.16*-E*(1+E);$.setX(I,$.getX(I)*k),i.menton<1&&$.setZ(I,$.getZ(I)*(1-.15*E*E))}}be.computeVertexNormals()}let ue=i.cubo||a?H(P*2,C*2,U*2,_,a?.05:.02):ye(be,_,0,0,0,[P,C,U]);if(ue.position.y=F,ue.userData.hecho=!0,u&&!a){ue.geometry=new Ti(1,40),ue.material=new _n({color:"#070b14",roughness:1,side:Ut});let $=ye(new Je(1,.13,12,60),h(n.piel),0,F,0,[P,C,P]);T.add($)}T.add(ue);let $e=new OffscreenCanvas(256,256),yt=$e.getContext("2d"),Ne=new un($e);Ne.colorSpace=Lt,Ne.anisotropy=4;let it=i.cubo||a||u,vt=1.06,le=it?new Et(2*P*.92,2*P*.92):new me(1,28,24,St/2-vt,2*vt,St/2-vt*.92,2*vt*.92),we=u||i.cara==="hueco"||a,Me=new _n({map:Ne,transparent:!0,depthWrite:!1,roughness:.8,...we&&{emissive:"#ffffff",emissiveMap:Ne,emissiveIntensity:u?1.6:.8}}),Be=new Xe(le,Me);if(Be.renderOrder=2,Be.receiveShadow=!0,it)Be.position.set(0,F,u&&!a?.02:U+.006);else{Be.position.y=F;let $=i.facetas?1:1.012;if(Be.scale.set(P*$,C*$,U*(i.facetas?1.03:$)),be&&i.menton&&!i.facetas){let I=le.attributes.position;for(let E=0;E<I.count;E++){let k=I.getY(E);if(k<0){let te=i.menton<1?1-.42*k*k:1+.16*-k*(1+k);I.setX(E,I.getX(E)*te),i.menton<1&&I.setZ(E,I.getZ(E)*(1-.15*k*k))}}}}T.add(Be);let Ae=[];if(i.cara==="barro"&&!a&&(Ae=[-1,1].map($=>{let I=new Y;return I.position.set($*P*.36,F+C*.26,U*.86),I.add(ye(new me(P*.3,22,18),h("#fdfcf7",{r:.35})),ye(new me(P*.125,16,12),h("#141216",{r:.2}),-$*P*.05,0,P*.22)),T.add(I),I})),!a){if(i.ojos&&!i.lados&&Ai[e]!=="heroe"||Ai[e]==="heroe"){let $=ye(new _t(P*.17,C*.5,10),_,0,F-C*.02,U*.99);$.rotation.x=-.2,$.scale.z=.9,T.add($,ye(new me(P*.15,12,10),_,0,F-C*.22,U*1.06,[1.15,.8,1]))}else i.nariz&&T.add(ye(new me(i.nariz,18,14),h("#"+new xe(n.piel).lerp(new xe("#e0605a"),.3).getHexString()),0,F-C*(i.cara==="barro"?.12:.1),U*1.03,[1,.85,1]));if(i.ojos||i.orejas||i.cara==="heroe")for(let $ of[-1,1])T.add(ye(new me(1,14,12),_,$*P*.99,F-C*.02,-U*.02,i.orejas?[P*.2,C*.24,U*.14]:[P*.12,C*.26,U*.22]))}if(l){let $=Math.max(P,C,U)*1.42,I=new Xe(new me($,32,24),new pn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1})),E=ye(new Je($*.68,$*.14,12,32),A,0,F-$*.72,0);I.renderOrder=3,I.position.y=F,E.rotation.x=St/2,T.add(I,E)}else if(a){let $=ye(new De(.015,.015,.2),A,0,F+C+.08,0);T.add($,ye(new me(.05),N("#ff5a4f",{e:"#ff5a4f",ei:2}),0,F+C+.2,0))}else if(i.cubo){for(let[$,I]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])n.peinado==="calvo"&&T.add(ye(new De(.07,.07,.06,18),_,$*P,F+C+.03,I*U));if(n.peinado!=="calvo"){let $=(I,E,k,te,Q,ce)=>{let ge=H(I,E,k,n.gorro?b:v,.012);ge.position.set(te,Q,ce),T.add(ge)};$(P*2.12,.16,U*2.12,0,F+C,0),$(P*2.12,C*1.2,.1,0,F+C*.3,-U-.01);for(let I of[-1,1])$(.05,C*.7,U*1.3,I*(P+.015),F+C*.55,-U*.35);n.peinado==="largo"&&$(P*2.12,C*2.3,.14,0,F-C*.5,-U-.03);for(let I of[-.5,.5])for(let E of[-.5,.5])T.add(ye(new De(.07,.07,.06,18),n.gorro?b:v,I*P*1.05,F+C+.11,E*U*1.05));n.gorro&&$(P*1.9,.05,.24,0,F+C*.82,U+.1),n.peinado==="cresta"&&$(.12,.24,U*1.8,0,F+C+.16,0)}}else if(u){let $=h(n.pelo==="#1b1719"?"#ff4fd8":n.pelo),I=n.peinado==="calvo"?[]:n.peinado==="largo"?[[-1.1,-1.3],[-1.2,0],[-.8,.95],[0,1.25],[.8,.95],[1.2,0],[1.1,-1.3]]:n.peinado==="cresta"?[[-.5,.95],[-.3,1.6],[0,1.1],[.3,1.7],[.5,.95]]:[[-1.05,.3],[-.7,1.05],[-.3,.85],[0,1.25],[.4,.9],[.75,1.05],[1.05,.3]];I.length&&T.add(ye(new dn(new vn(I.map(([E,k])=>new O(E*P,F+k*C,.01))),50,.028,10),$))}else if(i.hilo){let $=h(n.gorro?d:n.pelo);if(n.gorro)Xu(T,i,F,$);else if(n.peinado!=="calvo"){let I=n.peinado==="largo"?9:5;for(let E=0;E<I;E++){let k=(E-(I-1)/2)/((I-1)/2),Q=n.peinado==="largo"?[[k*.5,.95,0],[k*1.2,.7,-.2],[k*1.35,-.6,-.2]]:[[k*.35,.92,.1],[k*.7,1.2,.1],[k*1.05+.12,1.32,.1]];T.add(ye(new dn(new vn(Q.map(([ce,ge,oe])=>new O(ce*P,F+ge*C,oe*U))),14,.022,8),$))}}}else i.sombrero&&!(i.sombrero==="chistera"&&n.peinado==="largo")?(i.sombrero==="chistera"&&$d(T,i,n,r,F,v),Xu(T,i,F,i.sombrero==="cono"?b:y,i.sombrero)):(n.capucha||$d(T,i,n,r,F,v),n.gorro&&Xu(T,i,F,b));let at=i.falda&&n.peinado==="largo"&&!l&&!a,We=i.cubo,pt=i.negro&&!a&&!l||i.hilo||i.alambre?y:x,ft=i.negro&&!a&&!l||i.hilo||i.alambre?y:u?h(f):at?m:g,It=!l&&!a&&!s&&["humano","malla","recorte","facetas","anime","consola","heroe"].includes(Ai[e])&&!at&&Ai[e]!=="heroe",X=$=>{if(B)return iv($,m);let[I,E,k]=i.mano,te=new Y,Q=i.guante&&!a?w:u?x:i.hilo||i.alambre?y:l?A:m;if(te.add(We?Object.assign(H(I*1.9,E*2,k*1.9,Q,.015)):ye(i.facetas?new tn(1,0):new me(1,16,12),Q,0,-E*.75,0,[I,E,k])),i.guante||i.dedos){for(let ge of[-1,0,1])te.add(ye(new kt(I*.3,E*.42,5,10),Q,ge*I*.58,-E*1.62,0));let ce=ye(new kt(I*.28,E*.35,5,10),Q,-$*I*.95,-E*.8,k*.4);ce.rotation.z=-$*.8,te.add(ce)}else if(i.ojos){let ce=ye(new kt(I*.32,E*.5,5,8),Q,-$*I*.8,-E*.6,k*.6);ce.rotation.z=-$*.4,te.add(ce)}if(i.guante){let ce=ye(new Je(I*.5,I*.24,10,20),Q,0,0,0);ce.rotation.x=St/2,te.add(ce)}return te},nn=[-1,1].map($=>{let I=i.brazo,E=i.miembro==="goma"?qd(I,pt):z?sv(I,m,W?null:x,ee):Yd(I,x,It?m:x,c,We);if(_e){let te=t?.72:1;E.traverse(Q=>{Q.material===x&&(Q.material=m)}),E.add(ye(new me(1,18,14),m,$*.012,-.03,0,[.1*te,.115*te,.098*te]),ye(new me(1,14,12),m,0,-.17,.026,[.064*te,.1*te,.064*te])),E.b.add(ye(new me(1,14,12),m,0,-.075,0,[.066*te,.1,.064*te]))}E.position.set($*i.sb,i.hy,0);let k=X($);if(k.position.y=-I[1],E.b.add(k),E.b.punta=k,n.hace==="boxea"&&!a){let[te,Q]=i.mano,ce=Math.max(te*1.9,.1),ge=h($u(n),{r:.35});k.add(ye(new me(1,20,16),ge,0,-Q*.85,ce*.12,[ce,ce*1.12,ce*1.08]),ye(new De(ce*.72,ce*.8,ce*.7,18),ge,0,ce*.42,0))}if(i.mangas&&!l&&!a){let te=ye(new De(.075,.17,.3,20,1,!0),x,0,-.1,0);x.side=Ut,te.scale.z=.5,E.b.add(te)}return S.add(E),E}),ht=[-1,1].map($=>{let I=i.pierna,E=i.miembro==="goma"?qd(I,ft):z?rv(I,m,g,W&&w,ee):Yd(I,_e?m:ft,_e?m:ft,c,We);if(E.position.set($*i.sp,0,0),_e){let[,,k]=I,te=ye(new Bt([[k*1.07,0],[k*1.2,-.08],[k*1.42,-.27],[k*1.38,-.275]].map(ce=>new se(...ce)),24),fe);fe.side=Ut;let Q=H(.012,.3,.05,Ie,.004);Q.position.set($*k*1.36,-.12,0),Q.rotation.z=$*.1,Q.userData.hecho=!0,E.add(te,Q,ye(new me(k*1.07,24,16),fe,0,0,0)),E.b.add(ye(new me(1,14,12),m,0,-.13,-.032,[.066,.12,.062]))}if(B){let[,k,te]=i.pie,Q=ov(i.pie,W?w:A,W?y:w);Q.position.set(0,-I[1]-k*.28,te*.2),E.b.add(Q),E.b.punta=Q}else if(i.sinPies)E.visible=!1;else{let[k,te,Q]=i.pie,ce=i.hilo?y:u?ft:A,ge=We?H(k,te,Q,ce,.012):ye(i.facetas?new Rt(1,1,1):new me(.5,20,14),ce,0,0,0,i.facetas?[k,te,Q]:[k*1.05,te*1.35,Q*1.05]);ge.position.set(0,-I[1]-te*.28,Q*.22),E.b.add(ge),E.b.punta=ge,i.botas&&E.b.add(Zu(I[1]*.45,I[3]*1.5,I[3]*1.45,ce,c).translateY(-I[1]*.5))}return R.add(E),E});if(at&&(R.add(Wu([[.135,.06],[.2,-.08],[.29,-.26],[.28,-.27]],g,28,.85)),g.side=Ut),i.base&&M.add(ye(new De(.42,.46,.06,40),h(d,{r:.5}),0,.03,0)),i.varillas&&M.add(ye(new De(.012,.012,1.2,8),y,.02,.3,-.4)),i.plano){for(let[$,I]of[[0,-1],[1,1]])nn[$].position.z=I*.5,ht[$].position.z=I*.22;T.position.z=.1}if(n.mochila||l){let $=i.brazo[2]+i.sb,I=H($*1.1,.46,.2,h(l?"#e3e7ec":"#c9964a",{r:.9}),.06);I.position.set(0,i.hy*.62,-(L[3]?.[0]??.2)*(i.ez??.6)-.1),S.add(I)}zr(n,{K:i,tr:S,cab:T,cad:R,bra:nn,pie:ht,cy:F,P:Array.isArray(L?.[0])&&L.length>3?L:Qi.torso,M:h});let zt=i.cad+i.cuello+F+C,Te=n.ser==="nino";Te&&(M.scale.setScalar(.72),T.scale.setScalar(1.18)),i.plano&&(M.scale.z*=i.plano);let Kt="";return{e:{g:M,cad:R,tr:S,cab:T,bra:nn,pie:ht,pinta:($,I,E)=>{let k=$+I+E.toFixed(1);if(k!==Kt){Kt=k,n.mascara&&!a?Br(yt,$,I,n):K2(yt,a?{cara:"tubo"}:i,$,I,E,n,Math.floor(an("ojo"+n.nombre)()*5)),a&&(yt.globalCompositeOperation="destination-over",yt.fillStyle="#10151d",yt.beginPath(),yt.roundRect(14,34,228,190,40),yt.fill(),yt.globalCompositeOperation="source-over"),Ne.needsUpdate=!0;for(let te of Ae)te.scale.set($==="sorpresa"||$==="miedo"?1.2:1,I?$==="sorpresa"||$==="miedo"?1.2:1:.12,1)}}},K:i,ca:Be,alto:Te?zt*.75:zt,libro:1.12*(i.cad+i.hy)/1.36-(i.cab[0]>.26&&!i.plano&&!i.rigido?.1:0)}}function jd({e:n,K:e,ca:t},i,s,r){let{g:o,cad:a,tr:l,cab:c,bra:u,pie:h}=n,d=i.hace,f=d==="camina"||d==="corre";if(e.cab[0]>.26&&["saluda","celebra"].includes(d)&&(u[1].rotation.z-=.62,d==="celebra"&&(u[0].rotation.z+=.62)),e.cab[0]>.26&&!e.plano&&!e.rigido&&d==="lee")for(let p of u)p.rotation.x+=.42;if(e.plano){let p=r||0,x=(g,m,_)=>{let A=f&&!p?-Math.abs(g.rotation.x)*.8:g.rotation.x;g.rotation.set(0,0,g.rotation.z-A*(p||-m*_))};for(let[g,m]of[[0,-1],[1,1]])x(u[g],m,-.8),x(u[g].b,m,-.8),x(h[g],m,-.45),x(h[g].b,m,-.5);x(l,0,0),x(c,0,0),x(a,0,0),o.rotation.set(0,0,o.rotation.z-o.rotation.x*(p||1)),t.position.x=p*e.cab[0]*.2,f&&(l.rotation.z+=.05*Qn(s*7))}if(e.rigido){for(let p of h)p.b.rotation.x=["sentado","escribe","trepa"].includes(d)?p.b.rotation.x:0;for(let p of u)p.b.rotation.set(-.35,0,0);f&&(a.rotation.z=.07*Qn(s*(d==="corre"?9.7:6)))}if(e.sinPies&&!["duerme","cae","flota"].includes(d))if(a.rotation.x=0,f){let p=s*(d==="corre"?9.7:6);o.position.y=.16*Math.abs(Qn(p)),o.rotation.z=.13*Qn(p)}else["sentado","escribe"].includes(d)&&(o.position.y=0);if(e.brio){let p=e.brio*(d==="corre"||d==="celebra"||d==="baila"||d==="salta"?1.4:1),x=f?s*(d==="corre"?19.5:11.9):s*5.2,g=d==="duerme"?.01:.022*p*Qn(x);l.scale.set(1-g*.7,1+g,1-g*.7),c.scale.set((1-g*.5)*(i.ser==="nino"?1.18:1),(1+g*.8)*(i.ser==="nino"?1.18:1),(1-g*.5)*(i.ser==="nino"?1.18:1)),c.rotation.z+=.035*p*Qn(x*.5),f&&(o.position.y*=1+.5*p)}for(let p of[...u,...h])p.dobla?.()}var ve=Math.sin,Gr=Math.cos,Hn=Math.PI,oc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Go=n=>(n=oc(n),n*n*(3-2*n));function lv(n,e,t,i,s){n.clearRect(0,0,256,256);let r=s.ser==="robot",o=r?"#7ef7e6":"#1d1a1f";r&&(n.fillStyle="#10151d",n.beginPath(),n.roundRect(18,34,220,180,40),n.fill()),n.strokeStyle=n.fillStyle=o,n.lineWidth=10,n.lineCap="round";let a=112,l=e==="sorpresa"||e==="miedo";for(let u of[-1,1]){let h=128+u*48;t?l?(n.fillStyle=r?o:"#fff",n.beginPath(),n.ellipse(h,a,24,30,0,0,7),n.fill(),n.lineWidth=5,n.stroke(),n.lineWidth=10,n.fillStyle=r?"#10151d":o,n.beginPath(),n.arc(h,a+2,9,0,7),n.fill()):(n.fillStyle=o,n.beginPath(),n.ellipse(h,a,13,20,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(h+4,a-8,5,0,7),n.fill()):(n.beginPath(),n.moveTo(h-17,a+2),n.quadraticCurveTo(h,a+12,h+17,a+2),n.stroke());let[d,f]={enfado:[10,-14],triste:[-12,8],miedo:[-14,6],sorpresa:[-12,-12],duda:u<0?[-14,-8]:[2,2],feliz:[-6,-6]}[e]??[0,0];n.strokeStyle=r?o:s.pelo,n.lineWidth=11,n.beginPath(),n.moveTo(h-u*22,a-40+f*-.2+(e==="enfado"?14:d*.6)),n.lineTo(h+u*22,a-40+(e==="enfado"?-6:f)),n.stroke(),n.strokeStyle=o,n.lineWidth=10}let c=176;if(i>.15)n.fillStyle=r?o:"#5b1820",n.beginPath(),n.ellipse(128,c,l?17:26,6+19*i,0,0,7),n.fill(),!r&&i>.5&&(n.fillStyle="#e8717a",n.beginPath(),n.ellipse(128,c+11*i,14,7*i,0,0,7),n.fill());else{let u={feliz:24,triste:-18,enfado:-12,miedo:-8,sorpresa:0,duda:4}[e]??12;l?(n.fillStyle=r?o:"#5b1820",n.beginPath(),n.ellipse(128,c,13,17,0,0,7),n.fill()):(n.beginPath(),n.moveTo(98,c-u*.2),n.quadraticCurveTo(128,c+u,158,c-u*.2-(e==="duda"?8:0)),n.stroke())}if(!r){n.fillStyle="#ff5a5a30";for(let u of[-1,1])n.beginPath(),n.ellipse(128+u*76,146,18,11,0,0,7),n.fill()}if(s.gafas){n.strokeStyle="#20242c",n.lineWidth=8;for(let u of[-1,1])n.beginPath(),n.roundRect(128+u*48-34,a-28,68,56,18),n.stroke();n.beginPath(),n.moveTo(114,a),n.lineTo(142,a),n.stroke()}s.barba&&(n.fillStyle=s.pelo,n.beginPath(),n.moveTo(128,154),n.quadraticCurveTo(176,150,172,168),n.quadraticCurveTo(128,160,84,168),n.quadraticCurveTo(80,150,128,154),n.fill(),n.beginPath(),n.ellipse(128,212,40,20,0,0,7),n.fill())}function Ku(n,e,t,i,s,r,o){let a=new Y,l=new Y,c=H(n,e+n*.3,n,i,n*.3),u=H(n*.94,t,n*.94,s,n*.3);if(c.position.y=-e/2,l.position.y=-e,u.position.y=-t/2,l.add(u),r){let h=H(...r,o,Math.min(...r)*.35);h.position.set(0,-t-r[1]*.1,r[2]>n*1.2?n*.3:0),l.add(h),l.punta=h}return a.add(c,l),a.b=l,a}function Qu(n,e){if(Ai[e]){let L=Jd(n,e),F=Ju(L.e,n),G={e:L.e,K:L.K,g:L.e.g,mano:L.e.bra[1].b,alto:L.alto,libro:L.libro,plano:!!L.K.plano,lado:0,pon:(B,z)=>{let W=F(B,z);return jd(L,n,B,G.lado),W}};return G}if(e==="barrio"&&!["robot","astronauta"].includes(n.ser)){let L=Hd(n);return{e:L,g:L.g,mano:L.bra[1].b,alto:L.alto,pon:Ju(L,n)}}let t=qs(n),i=L=>"#"+new xe(L).multiplyScalar(.55).getHexString(),s=n;t&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&i(n.armadura))??n.pantalon});let r=n.armadura&&!n.tunica,o=new Y,a=an(n.nombre),l=n.ser==="robot",c=n.ser==="astronauta",u=N(c?"#eef0f3":l?"#c9d2dc":n.ropa,l||r?{m:.7,r:.35}:{r:.85}),h=N(c?"#dfe3e8":l?"#8d99a8":n.pantalon,l?{m:.7,r:.4}:{r:.9}),d=N(c?"#eef0f3":l?"#aeb9c6":n.mascara??n.piel,n.mascara?{m:.7,r:.32}:{r:.7}),f=n.armadura?N(i(n.armadura),{m:.6,r:.4}):N(c||l?"#aeb9c6":n.piel,{r:.7}),p=N(c?"#5a6470":l?"#59636f":"#2a2422",{r:.7}),x=N(new xe(c?"#d5dae0":n.ropa).multiplyScalar(.72),{r:.9}),g=new Y;g.position.y=.76,o.add(g);let m=new Y;g.add(m);let _=H(.66,.66,.38,u,.09);_.position.y=.33,m.add(_);let A=H(.68,.1,.4,l||c?p:N("#4a3020"),.03);if(A.position.y=.05,m.add(A),s.traje&&!s.pecho&&!s.escudo&&!s.tunica&&!s.bata&&!s.armadura&&!l&&!c){let L=(G,B,z,W,ee,he,_e,j=0)=>{let fe=H(G,B,z,W,.012);fe.position.set(ee,he,_e),fe.rotation.z=j,m.add(fe)},F=N(i(s.traje),{r:.8});L(.24,.44,.02,N("#f4f1ea",{r:.9}),0,.43,.19),L(.075,.36,.025,N("#a5262c",{r:.6}),0,.4,.203),L(.1,.08,.035,N("#a5262c",{r:.6}),0,.6,.203);for(let G of[-1,1])L(.11,.46,.03,F,G*.145,.43,.2,G*-.16);for(let G of[.13,.05])L(.04,.04,.03,F,0,G+.08,.205)}else if(!(t&&!n.bata&&!l&&!c))if(!l&&!c){let L=H(.2,.56,.03,N("#f4f1ea"),.01);L.position.set(0,.37,.19),m.add(L);for(let F of[-1,1]){let G=H(.13,.13,.03,x,.02);G.position.set(F*.22,.42,.195),m.add(G)}}else{let L=H(.3,.18,.04,N(l?"#1b222c":"#2f6fd0",{e:l?"#27d7c4":0,ei:.8}),.03);L.position.set(0,.4,.2),m.add(L)}let b=new Y;b.position.y=.68,m.add(b);let w=H(.56,.54,.52,d,l?.06:.13);w.position.y=.28,b.add(w);let y=new OffscreenCanvas(256,256),v=y.getContext("2d"),M=new un(y);M.colorSpace=Lt;let R=new Xe(new Et(.5,.5),new _n({map:M,transparent:!0,depthWrite:!1,roughness:.8,...l&&{emissive:"#ffffff",emissiveMap:M,emissiveIntensity:.8}}));if(R.position.set(0,.28,.263),b.add(R),c){let L=new Xe(new me(.44,32,24),new pn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1}));L.renderOrder=3,L.position.y=.3;let F=new Xe(new Je(.3,.06,12,32),p);F.rotation.x=Hn/2,F.position.y=.02,b.add(L,F),w.material=N(n.piel,{r:.7})}else if(l){let L=new Xe(new De(.015,.015,.2),p),F=new Xe(new me(.05),N("#ff5a4f",{e:"#ff5a4f",ei:2}));L.position.y=.64,F.position.y=.76,b.add(L,F)}else{let L=N(n.pelo,{r:.95}),F=(B,z,W,ee,he,_e,j=0,fe=0)=>{let Ie=H(B,z,W,L,Math.min(B,z,W)*.35);Ie.position.set(ee,he,_e),Ie.rotation.set(fe,0,j),b.add(Ie)};if(n.capucha&&(n={...n,peinado:"calvo"}),n.peinado!=="calvo"){F(.6,.16,.56,0,.56,-.01),F(.6,.34,.12,0,.4,-.25);for(let B of[-1,1])F(.07,.2,.4,B*.285,.42,-.06);for(let B=0;B<6;B++)F(.16,.12+a()*.07,.17,-.24+B*.096,.56+a()*.03,.2+a()*.04,(a()-.5)*.5,.2)}if(n.peinado==="largo"){F(.62,.7,.14,0,.16,-.27);for(let B of[-1,1])F(.1,.52,.3,B*.3,.2,-.12)}if(n.peinado==="cresta")for(let B=0;B<7;B++)F(.15,.24,.15,(a()-.5)*.3,.66,.2-B*.075,(a()-.5)*.6,-.3);if(n.peinado==="rizado")for(let B=0;B<20;B++){let z=new Xe(new me(.09+a()*.04,10,8),L);z.castShadow=!0,z.position.set((a()-.5)*.56,.54+a()*.14,.24-a()*.54),b.add(z)}if(n.gorro){let B=N(x.color.clone().multiplyScalar(1.2),{r:.9}),z=H(.62,.2,.58,B,.09),W=H(.5,.05,.26,B,.02);z.position.y=.62,W.position.set(0,.55,.38),b.add(z,W)}let G=H(.07,.08,.06,d,.02);G.position.set(0,.23,.28),b.add(G)}let S=[-1,1].map(L=>{let F=Ku(.2,.33,.31,u,l||c?u:x,[.19,.17,.19],c?p:l?d:f);return F.position.set(L*.44,.6,0),m.add(F),F}),T=[-1,1].map(L=>{let F=Ku(.25,.37,.32,h,h,[.25,.13,.36],p);return F.position.set(L*.17,0,0),g.add(F),F});if(!l&&!c&&zr(s,{K:{cab:[.33,.33,.33],cuello:.68,hy:.6,sb:.44,brazo:[.33,.31,.13,.115],pierna:[.37,.32,.14,.14],sp:.17,cad:.76,ez:.6},tr:m,cab:b,cad:g,bra:S,pie:T,cy:.28,P:[[0,-.06],[.33,-.02],[.35,.05],[.35,.33],[.35,.56],[.2,.66],[0,.67]],M:(L,F={})=>N(L,{r:.85,...F})}),n.mochila||c){let L=H(.5,.56,.24,N(c?"#e3e7ec":"#c9964a",{r:.9}),.07);L.position.set(0,.38,-.32),m.add(L)}if(n.ser==="nino"&&o.scale.setScalar(.72),n.hace==="boxea"||n.boxeador)for(let L of S){let F=H(.29,.28,.3,N($u(n),{r:.45}),.11);F.position.set(0,-.34,.02),L.b.add(F)}let P="",U={g:o,cad:g,tr:m,cab:b,bra:S,pie:T,pinta:(L,F,G)=>{let B=L+F+G.toFixed(1);B!==P&&(P=B,n.mascara?Br(v,L,F,n):lv(v,L,F,G,n),M.needsUpdate=!0)}};return{e:U,g:o,mano:S[1].b,alto:n.ser==="nino"?1.45:2,pon:Ju(U,n)}}function Ju(n,e){let t=[[n.g,0],[n.cad,0],[n.tr,.02],[n.cab,.07],...n.bra.flatMap(o=>[[o,.03],[o.b,.08]]),...n.pie.flatMap(o=>[[o,0],[o.b,.01]])],i=[[-.075,.2],[-.035,.25],[0,.25],[.035,.2],[.07,.1]],s=()=>{},r=e.hace==="duerme";return(o,a)=>{if(r)return ju(n,e,o,a);let l=0,c=t.map(()=>[0,0,0]),u=[...new Set(t.flatMap(([,d])=>i.map(([f])=>+(f-d).toFixed(3))))];for(let d of u){let f=t.map(([,x],g)=>[g,i.find(([m])=>+(m-x).toFixed(3)===d)?.[1]]).filter(x=>x[1]);ju({...n,pinta:s},e,o+d,a);let p=i.find(([x])=>x===d)?.[1]??0;l+=n.g.position.y*p;for(let[x,g]of f){let m=t[x][0].rotation;c[x][0]+=m.x*g,c[x][1]+=m.y*g,c[x][2]+=m.z*g}}let h=ju(n,e,o,a);return n.g.position.y=l,t.forEach(([d],f)=>d.rotation.set(...c[f])),h}}function ju(n,e,t,i){let{g:s,cad:r,tr:o,cab:a,bra:[l,c],pie:[u,h]}=n,d=[...e.nombre].reduce((T,P)=>T+P.codePointAt(0),0)%17,f=t+d*.37,p=e.hace,x=0,g=0,m=0,_=e.cara,A=0,b=0,w=(T,P=0,C=0,U=0)=>T.rotation.set(P,C,U),y=(T,P)=>{T.b.rotation.set(-P,0,0)},v=(T,P)=>{T.b.rotation.set(P,0,0)};w(r),w(o,.02*ve(f*1.7),.04*ve(f*.6)),w(a,.05*ve(f*1.1),.16*ve(f*.7)+.08*ve(f*1.9),.03*ve(f*.9)),w(l,.05*ve(f*1.5),0,-.1),w(c,-.05*ve(f*1.5+1),0,.1),y(l,.22),y(c,.22),w(u,0,0,-.04),w(h,0,0,.04),v(u,0),v(h,0),o.scale.set(1,1+.008*ve(f*2.2),1),s.rotation.x=s.rotation.z=0;let M=["habla","explica","saluda","senala"].includes(p),R=M?oc(ve(f*13)*.5+ve(f*7.3)*.5+.25)*(ve(f*1.3)>-.86?1:0):p==="cae"||p==="asustado"?.8:p==="celebra"?.7:0;if(p==="camina"||p==="corre"){let T=p==="corre",P=f*2*Hn*(T?1.55:.95),C=T?.95:.55,U=(L,F)=>{w(L,-C*ve(P+F)),v(L,(T?1.5:.85)*Math.max(0,Gr(P+F))+.08)};U(u,0),U(h,Hn),w(l,C*ve(P),0,-.08),w(c,-C*ve(P),0,.08),y(l,T?1.5:.4),y(c,T?1.5:.4),w(o,T?.22:.06,.1*ve(P)),x=(T?.1:.04)*Math.abs(Gr(P)),g=t*(T?3.6:1.35),a.rotation.y*=.4}else if(p==="habla"||p==="explica"){let T=p==="explica"?1:.6;w(c,-.55*T-.4*T*ve(f*2.1),0,.25+.15*ve(f*1.3)),y(c,1.1+.45*ve(f*2.7)),w(l,-.45*T-.35*T*ve(f*1.7+2),0,-.22),y(l,1+.4*ve(f*2.3+1)),a.rotation.x+=.07*ve(f*3.1),r.rotation.y=.1*ve(f*.8)}else if(p==="saluda")w(c,-.2,0,2.55),c.b.rotation.set(0,0,.35+.5*ve(f*9)),a.rotation.z=.1;else if(p==="senala"){let T=Go(t/.35);w(c,-1.45*T,-.25,.35*T),y(c,.05),w(l,.1,0,-.35),y(l,1.2),o.rotation.y=-.15*T,c.rotation.x+=.05*ve(f*5)}else if(p==="piensa")w(c,-1,-.45,0),y(c,2.1),w(l,-.5,.5,0),y(l,1.5),a.rotation.set(-.12+.06*ve(f),.3*ve(f*.8),.14);else if(p==="celebra"){let T=f*2*Hn*1.6;x=.34*Math.abs(ve(T/2)),w(l,0,0,-2.7+.25*ve(T)),w(c,0,0,2.7-.25*ve(T)),y(l,.2),y(c,.2),v(u,.5*Math.abs(ve(T/2))),v(h,.5*Math.abs(ve(T/2)))}else if(p==="salta"){let T=(t%1.15+1.15)%1.15/1.15,P=oc((T-.22)/.56),C=4*P*(1-P);x=C*1.05-(T<.22?.16*ve(T/.22*Hn):T>.78?.16*ve((T-.78)/.22*Hn):0);let U=T<.22||T>.78?1:0;v(u,U*.7+C*.9),v(h,U*.7+C*.4),w(u,-U*.4-C*.5),w(h,-U*.4+C*.2),w(l,0,0,-.4-C*2),w(c,0,0,.4+C*2)}else if(p==="baila"){let T=f*2*Hn*.95;x=.09*ve(T)**2,w(r,0,.42*ve(T/2),.12*ve(T)),o.rotation.y+=.22*ve(T/2-.5),o.rotation.z=-.1*ve(T-.3),w(l,-1.2-.6*ve(T),0,-.5),w(c,-1.2+.6*ve(T),0,.5),y(l,1.3),y(c,1.3),v(u,.3+.3*ve(T)),v(h,.3-.3*ve(T)),w(u,-.15-.15*ve(T)),w(h,-.15+.15*ve(T)),a.rotation.z=.15*ve(T)}else if(p==="boxea"){let T=0,P=0,C=1;for(let z of[...e.golpea??[],...e.recibe??[]])C=Math.min(C,Go(Math.abs(t-z.c)/.3-.6));for(let z of e.golpea??[]){let W=t-z.c,ee=W<0?Go(1+W/.2):Go(1-(W-.08)/.3);ee>T&&(T=ee,P=z.zona==="cuerpo"?1:0)}let U=f*.62%1,L=(z,W)=>{let ee=(U-z)/W;return Math.abs(ee)<1?Go(1-Math.abs(ee)):0},F=Math.max(L(.2,.1),L(.42,.1))*C,G=Math.max(L(.62,.13)*C,T),B=ve(f*7.8);x=.035*Math.abs(B)-.05-.12*T*P,A=.24*T,w(o,.16+.08*G,.3-.28*F-.85*G,.03*B),w(a,-.02,-.22+.25*F+.7*G,.05*ve(f*3.9)),w(l,-.75-.82*F,-.1,-.12*(1-F)),y(l,2.05-1.95*F),w(c,-.7-(.87-.5*P)*G-.42*T*(1-P),.1,.14*(1-G)),y(c,2.15-(2.05-.75*P)*G),w(u,-.34-.1*F,0,-.1),v(u,.36+.1*B),w(h,.22+.12*G,0,.1),v(h,.3-.1*B)}else if(p==="cae")s.rotation.x=-.5+.25*ve(f*2),s.rotation.z=.5*ve(f*1.6),x=1.6+.2*ve(f*2),w(l,-.6+ve(f*11)*.7,0,-1.9),w(c,-.6+ve(f*11+2)*.7,0,1.9),w(u,.5*ve(f*9)),w(h,-.5*ve(f*9)),v(u,.8),v(h,.6);else if(p==="sentado"||p==="escribe")x=.52-r.position.y,w(u,-1.5,0,-.05),w(h,-1.5,0,.05),v(u,1.5),v(h,1.5),p==="escribe"&&(w(l,-.95+.05*ve(f*17),.15,0),w(c,-.95+.05*ve(f*19+1),-.15,0),y(l,.55+.1*ve(f*23)),y(c,.55+.1*ve(f*21)),o.rotation.x=.1,a.rotation.x=.1+.04*ve(f*2));else if(p==="trepa"){let T=f*2*Hn*.8;m=t*.75,w(l,-2.6+.35*ve(T),0,-.05),w(c,-2.6-.35*ve(T),0,.05),y(l,.5+.4*ve(T)),y(c,.5-.4*ve(T)),w(u,-.9+.4*ve(T+Hn)),w(h,-.9+.4*ve(T)),v(u,1.3-.3*ve(T)),v(h,1.3+.3*ve(T)),a.rotation.x=-.35}else if(p==="mira-arriba")w(a,(e.peinado==="largo"?-.14:-.5)+.04*ve(f),.12*ve(f*.7)),o.rotation.x=-.1,w(c,-2.1,-.5,.2),y(c,1.5);else if(p==="asustado"){let T=.022*ve(t*23)+.012*ve(t*37);s.rotation.z=T,w(l,-1.5,.3,-.2),w(c,-1.5,-.3,.2),y(l,1.9),y(c,1.9),o.rotation.x=-.12,v(u,.25),v(h,.25),w(u,-.15),w(h,-.12)}else if(p==="triste")o.rotation.x=.22,w(a,.42+.04*ve(f),.1*ve(f*.6)),w(l,-.12),w(c,-.12),y(l,.1),y(c,.1);else if(p==="empuja"){let T=f*5;w(o,.4),w(l,-1.75),w(c,-1.75),y(l,.25),y(c,.25),w(u,-.5*ve(T)),w(h,.5*ve(T)),v(u,.3+.4*Math.max(0,Gr(T))),v(h,.3+.4*Math.max(0,-Gr(T))),g=t*.5}else p==="lee"?(w(l,-.9,.3,0),w(c,-.9,-.3,0),y(l,1.1),y(c,1.1),w(a,.3+.03*ve(f),.12*ve(f*1.1))):p==="flota"?(x=.7+.18*ve(f*.9),s.rotation.z=.16*ve(f*.5),s.rotation.x=-.15+.12*ve(f*.7),w(l,-.3+.3*ve(f*.8),0,-.75),w(c,-.3+.3*ve(f*.8+2),0,.75),w(u,-.3+.2*ve(f)),w(h,.1+.2*ve(f+2)),v(u,.5),v(h,.7)):p==="duerme"&&(s.rotation.x=-Hn/2,x=.25,o.scale.z=1+.05*ve(f*1.6),a.rotation.set(0,0,0));for(let T of e.recibe??[]){let P=t-T.c;if(P<=0)continue;let C=(1-Math.exp(-P*26))*(T.que==="ko"?1:Math.exp(-P*2.3)),U=T.zona==="cuerpo";if(!(C<.01)){o.rotation.x+=(U?.6:-.5)*C,a.rotation.x+=(U?.35:-.85)*C,a.rotation.y+=.5*C,a.rotation.z+=.25*C,A-=(U?.16:.26)*C;for(let[L,F]of[[l,-1],[c,1]])L.rotation.z+=F*.75*C,L.rotation.x*=1-.4*C,L.b.rotation.x*=1-.6*C;if(_=P<.5||T.que==="ko"?"miedo":_,T.que==="ko"){let L=oc(P/.7),F=L*L;s.rotation.x=-Hn/2*F,x=.2*F+(P>.7?.12*Math.abs(ve((P-.7)*9))*Math.exp(-(P-.7)*5):0),o.rotation.x+=.42*F,a.rotation.x+=.5*F;for(let G of[u,h])G.rotation.x*=1-F,G.b.rotation.x*=1-F;b=L}}}r.position.z=A,s.position.y=x+m;let S=p==="duerme"||(t+d*.4)%3.1<.12;return n.pinta(_,!S&&b<.8,R),g}function Kd(n){let e=new Y,t=n.ser==="gato",i=N(n.pelo,{r:.95}),s=N(new xe(n.pelo).lerp(new xe("#fff"),.55),{r:.95}),r=N("#1b1719",{r:.4}),o=new Y;o.position.y=.46,e.add(o);let a=H(.36,.34,.82,i,.12);o.add(a);let l=new Y;l.position.set(0,.26,.46),o.add(l),l.add(H(.4,.36,.36,i,.12));let c=H(.2,.16,t?.1:.24,s,.06);c.position.set(0,-.07,t?.2:.25),l.add(c);let u=H(.08,.06,.05,r,.02);u.position.set(0,-.02,t?.26:.38),l.add(u);let h=[-1,1].map(x=>{let g=new Xe(new me(.036,12,10),r);g.position.set(x*.1,.05,.18),l.add(g);let m=t?new Xe(new _t(.08,.17,4),i):H(.1,.24,.06,i,.03);return m.position.set(x*(t?.13:.21),t?.24:.06,0),m.castShadow=!0,l.add(m),g}),d=new Y;d.position.set(0,.12,-.42);let f=H(.08,.42,.08,i,.035);f.position.y=.2,d.add(f),o.add(d);let p=[[-.12,.28],[.12,.28],[-.12,-.28],[.12,-.28]].map(([x,g])=>{let m=Ku(.12,.2,.2,i,s,[.13,.07,.17],s);return m.position.set(x,-.08,g),o.add(m),m});return{g:e,mano:l,alto:.95,pon(x){let g=n.hace,m=g==="corre",_=m||g==="camina",A=x*2*Hn*(m?2.2:1.2);p.forEach((w,y)=>{let v=[0,Hn,Hn,0][y];w.rotation.x=_?-(m?.9:.5)*ve(A+v):0,w.b.rotation.x=_?.9*Math.max(0,Gr(A+v)):0}),d.rotation.set(-.6,0,.5*ve(x*(t?2:9))),l.rotation.set(.06*ve(x*2),.25*ve(x*.9),.12*ve(x*1.3)),h.forEach(w=>{w.scale.y=x%2.9<.1?.1:1});let b=_?.05*Math.abs(Gr(A)):0;if(g==="salta"||g==="celebra"){let w=x%.8/.8;b=1.6*w*(1-w)}return o.rotation.x=0,g==="sentado"&&(o.rotation.x=-.5,p[2].rotation.x=p[3].rotation.x=-1),e.position.y=b,_?x*(m?3.6:1.35):0}}}var Dt=Math.PI,rn=Math.sin,ys=Math.cos,ac=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Js=n=>(n=ac(n),n*n*(3-2*n)),ko={piel:["#f0a9b4","#d9788d","celdas",.8,"Piel"],grasa:["#f6cf72","#e0a63c","bolas",.8,"Grasa"],musculo:["#c23a3a","#8f1f28","fibras",1.3,"M\xFAsculo"],sangre:["#a3121f","#e0404a","bolas",.55,"Sangre"],nervio:["#f3e2a0","#c79a3a","fibras",.35,"Nervio"],hueso:["#f1e8d2","#cdb98f","poros",1.1,"Hueso"],medula:["#8c2f36","#e9b44c","poros",.7,"M\xE9dula"],hierba:["#5fae3a","#3f8a2c","motas",.3,"Hierba"],tierra:["#7a5233","#563620","motas",1,"Tierra"],arena:["#e8cb8c","#c9a35c","motas",.9,"Arena"],arcilla:["#b5653e","#8f4526","fibras",.8,"Arcilla"],roca:["#80858e","#5b6069","celdas",1.2,"Roca"],agua:["#2c8fd1","#7fd0ff","ondas",1,"Agua"],petroleo:["#17161c","#4a4560","ondas",.7,"Petr\xF3leo"],lava:["#ff6a1f","#ffd34d","ondas",.9,"Lava"],hielo:["#bfe6f7","#ffffff","celdas",.8,"Hielo"],nieve:["#f4f8fc","#d3e0ec","motas",.5,"Nieve"],asfalto:["#454952","#2c2f36","motas",.5,"Asfalto"],hormigon:["#b4b5b3","#8e908f","motas",.8,"Hormig\xF3n"],ladrillo:["#b9553d","#e2cdb8","ladrillos",.9,"Ladrillo"],madera:["#b17a45","#80532b","fibras",.8,"Madera"],metal:["#aab4c0","#7a8592","liso",.5,"Metal"],plastico:["#3f7fe0","#2c62b8","liso",.5,"Pl\xE1stico"],cristal:["#a9dcea","#e9fbff","liso",.4,"Cristal"],cable:["#d98a3d","#a85f1f","fibras",.5,"Cobre"],pan:["#d99a4e","#b87530","poros",.7,"Pan"],queso:["#ffc93c","#eba61c","poros",.4,"Queso"],chocolate:["#5a3220","#7d4a30","liso",.6,"Chocolate"]},eh=new Map;function cv(n){if(eh.has(n))return eh.get(n);let[e,t,i]=ko[n],s=512,r=new OffscreenCanvas(s,s),o=r.getContext("2d"),a=an("capa"+n),l=u=>{for(let h of[-s,0,s])for(let d of[-s,0,s])o.save(),o.translate(h,d),u(),o.restore()};if(o.fillStyle=e,o.fillRect(0,0,s,s),o.strokeStyle=o.fillStyle=t,i==="celdas")for(let u=0;u<8;u++)for(let h=0;h<8;h++){let d=[h*64+(u%2?32:0)+a()*8,u*64+32+a()*8,24+a()*7,22+a()*7];l(()=>{o.globalAlpha=.55,o.lineWidth=6,o.beginPath(),o.ellipse(...d,0,0,7),o.stroke(),o.globalAlpha=.7,o.beginPath(),o.arc(d[0],d[1],7,0,7),o.fill()})}if(i==="bolas")for(let u=0;u<70;u++){let h=[a()*s,a()*s,16+a()*26];l(()=>{o.globalAlpha=.5,o.lineWidth=5,o.beginPath(),o.arc(...h,0,7),o.stroke(),o.globalAlpha=.28,o.beginPath(),o.arc(...h,0,7),o.fill(),o.globalAlpha=.5,o.save(),o.fillStyle="#fff",o.beginPath(),o.arc(h[0]-h[2]*.35,h[1]-h[2]*.35,h[2]*.18,0,7),o.fill(),o.restore()})}if(i==="fibras")for(let u=0;u<26;u++){let h=u/26*s;o.globalAlpha=.35+a()*.4,o.lineWidth=3+a()*6,o.beginPath();for(let d=0;d<=s;d+=16)o.lineTo(d,h+5*rn(d/s*Dt*4+u));o.stroke(),o.globalAlpha=.3;for(let d=a()*30;d<s;d+=26)o.fillRect(d,h+6,3,10)}if(i==="poros")for(let u=0;u<90;u++){let h=[a()*s,a()*s,5+a()*15,4+a()*10,a()*3];o.globalAlpha=.4+a()*.4,l(()=>{o.beginPath(),o.ellipse(...h,0,7),o.fill()})}if(i==="motas")for(let u=0;u<520;u++){o.globalAlpha=.25+a()*.5;let h=3+a()*a()*22;o.beginPath(),o.ellipse(a()*s,a()*s,h,h*.7,a()*3,0,7),o.fill()}if(i==="ondas")for(let u=0;u<12;u++){o.globalAlpha=.3+a()*.3,o.lineWidth=5+a()*5,o.beginPath();for(let h=0;h<=s;h+=8)o.lineTo(h,u/12*s+9*rn(h/s*Dt*6+u*2));o.stroke()}if(i==="ladrillos"){o.lineWidth=8;for(let u=0;u<8;u++){o.beginPath(),o.moveTo(0,u*64),o.lineTo(s,u*64);for(let h=0;h<5;h++)o.moveTo(h*128+(u%2?64:0),u*64),o.lineTo(h*128+(u%2?64:0),u*64+64);o.stroke()}}if(i==="liso"){o.globalAlpha=.35;for(let u=0;u<5;u++)o.fillRect(0,u*104+20,s,10+a()*20)}let c=new un(r);return c.colorSpace=Lt,c.wrapS=c.wrapT=Ln,c.repeat.set(.72,.72),c.anisotropy=8,eh.set(n,c),c}var Xt=(n,e,t,i,s=0,r=32)=>Z(new De(n,e,t,r),i,0,s,0),lc={flecha:()=>{let n=new Y,e=Z(new _t(.2,.55,4),Ge("metal","#dfe5ec"),0,.275,0);e.rotation.x=Dt,e.scale.z=.35,n.add(e,Xt(.06,.06,.16,N("#4a4f58",{m:.6,r:.4}),.6),Xt(.045,.045,2.6,N("#8a6239",{r:.8}),1.95));for(let t=0;t<3;t++){let i=new Y,s=H(.02,.55,.2,N("#d8353b",{r:.7}),.005);s.position.set(0,3,.12),i.add(s),i.rotation.y=t*Dt*2/3,n.add(i)}return n},aguja:()=>{let n=new Y,e=Ge("metal","#e3e9f0"),t=Z(new _t(.05,.4,20),e,0,.2,0);return t.rotation.x=Dt,n.add(t,Xt(.05,.05,1.2,e,1),Xt(.13,.1,.2,N("#2f8fe0"),1.68),Xt(.24,.24,1.3,new pn({color:"#dff3ff",roughness:.1,transparent:!0,opacity:.5}),2.4),Xt(.21,.21,.8,N("#58c8ff",{e:"#2a8fd0",ei:.5}),2.2)),n},clavo:()=>{let n=new Y,e=Ge("metal","#b9c2cc"),t=Z(new _t(.1,.35,24),e,0,.175,0);return t.rotation.x=Dt,n.add(t,Xt(.1,.1,1.7,e,1.2),Xt(.28,.28,.1,e,2.1)),n},taladro:()=>{let n=new Y,e=Ge("metal","#cfd7e0"),t=Z(new _t(.17,.3,28),e,0,.15,0);t.rotation.x=Dt,n.add(t,Xt(.1,.1,2,e,1.3));let i=[];for(let s=0;s<=90;s++)i.push(new O(ys(s/90*Dt*12)*.13,.3+s/90*1.9,rn(s/90*Dt*12)*.13));return n.add(Z(new dn(new vn(i),220,.05,8),e),Xt(.28,.2,.5,N("#2b2f38",{r:.5}),2.5),Xt(.42,.36,.7,N("#f5b81f",{r:.4}),3.1)),n.giro=16,n},raiz:()=>{let n=new Y,e=N("#8a6239",{r:1}),t=an("raiz");for(let i=0;i<9;i++){let s=i/9*Dt*2,r=i?.5+t()*.7:0,o=i?.5+t()*1.2:2.4;n.add(Z(new dn(new vn([new O(0,i?o+.5:2.6,0),new O(ys(s)*r*.5,o,rn(s)*.1),new O(ys(s)*r,i?o-.45:0,rn(s)*.1)]),24,i?.035:.09,8),e))}return n.add(Z(new tn(.6,1),N("#4c9a3c",{plano:!0}),0,3,0)),n},gota:()=>{let n=[];for(let t=0;t<=24;t++){let i=t/24;n.push(new se(rn(i*Dt)*.3*(1-i*.62)+.001,i))}let e=new Y;return e.add(Z(new Bt(n,32),N("#3aa9ff",{r:.1,e:"#1d6fc0",ei:.4}))),e},rayo:()=>{let n=new Y;return n.add(Xt(.05,.05,4,new sn({color:new xe("#ffd98a").multiplyScalar(4),toneMapped:!1}),2),Z(new me(.13,24,16),new sn({color:new xe("#fff0c0").multiplyScalar(5),toneMapped:!1}))),n}};function Qd(n){let e=new Y,t=3.3,i=.62,s=n.capas,r=2.9,o=s.reduce((p,x)=>p+ko[x.capa][3],0),a=(p,x)=>p===0?0:(p===s.length?.035:.055)*(rn(x*3.1+p*2.3)+.5*rn(x*7.3+p)),l=[],c=0;[...s].reverse().forEach((p,x)=>{let[g,,,m]=ko[p.capa],_=m/o*r,A=new Wt,b=40,w=S=>(S/b-.5)*t;for(let S=0;S<=b;S++)A[S?"lineTo":"moveTo"](w(S),c+a(x,w(S)));for(let S=b;S>=0;S--)A.lineTo(w(S),c+_+a(x+1,w(S)));let y=cv(p.capa),v=N("#ffffff",{mapa:y,r:["agua","sangre","petroleo","metal","cristal","plastico"].includes(p.capa)?.25:.75,...p.capa==="lava"&&{e:"#ff5a10",ei:.7}}),M=N(g,{r:.8}),R=new Xe(new Gn(A,{depth:i*2,bevelEnabled:!1}),[v,M]);R.position.z=-i,R.castShadow=R.receiveShadow=!0,e.add(R),l.push({...p,a:c,b:c+_}),c+=_}),e.marcas=[];let u=n.entra?l[Math.max(0,l.length-1-ac(Math.round(n.hasta??s.length-2),0,s.length-1))]:null,h=u?(u.a+u.b)/2:0,d=p=>Math.min(1.1,p*.3);if(u){let p=(lc[n.entra]??lc.flecha)(),x=new Y;x.add(p),x.position.z=i+.02,e.add(x);let g=new Wt;g.moveTo(-.3,0),g.bezierCurveTo(-.2,-.3,-.1,-.8,0,-1),g.bezierCurveTo(.1,-.8,.2,-.3,.3,0);let m=new Xe(new ci(g,16),new sn({color:s[0].capa==="piel"?"#4a0d18":"#1d1512"}));m.position.set(0,r+.03,i+.012),e.add(m);let _=s[0].capa==="piel"?"#c81e2d":ko[s[Math.min(1,s.length-1)].capa][0],A=new Dn(new tn(.045,0),N(_,{r:.4}),46),b=new jt;A.frustumCulled=!1,e.add(A);let w=n.fase??"entra",y=r-h,v=w==="entra"?null:["#d8323f","#f6f1ff","#ffb347"].map((R,S)=>{let T=[w==="limpia"?20:54,{dentro:12,limpia:46,tapa:6}[w]??22,{cura:40,tapa:150}[w]??14][S],P=new Dn(S?new me(S===1?.1:.055,16,12):new me(.07,14,10),N(R,{r:.4,e:R,ei:.15}),T);return P.frustumCulled=!1,e.add(P),P}),M=w==="cura"?[...Array(19)].map((R,S)=>{let T=h+(S+.5)/19*y,P=.08+.42*(S+.5)/19,C=Z(new dn(new Zi(new O(-P,T+.025*(S%2?1:-1),0),new O(0,T-.06,.05),new O(P,T+.025*(S%2?-1:1),0)),16,.066,8),N("#f7c1c6",{r:.6}),0,0,i+.03);return C.userData.i=S,e.add(C),C}):[];e.anima=(R,S)=>{let T=R-(w==="entra"?d(S):w==="sale"?n.sale??S*.42:0),P=w==="cura"?Js((R-.4)/Math.max(1,S-1.1)):0,C=w==="dentro"?h+.03*rn(R*6):w==="sale"?T<0?h:h+7*T*T:["cura","tapa","limpia"].includes(w)?99:T<0?r+2.6*Math.pow(-T/d(S),1.6):r-y*(1-Math.exp(-T*9));x.position.y=C,x.visible=C<9,p.giro&&(p.rotation.y=-R*p.giro);let U=w==="entra"?r-C:y*(1-P);if(m.scale.set(ac(U/1.4,.001,["sale","cura","tapa","limpia"].includes(w)?1.3:.72)*(1-P*.5),Math.max(.001,U),1),M.forEach(L=>{L.scale.x=Math.max(.001,Js((P*21-L.userData.i)/2))}),v?.forEach((L,F)=>{for(let G=0;G<L.count;G++){let B=_e=>{let j=rn(G*12.98+F*37.7+_e*78.2)*43758.5;return j-Math.floor(j)},z=(B(1)+R*(.12+.14*B(2))*(F===1?.6:1))%1,W=B(3)*y*.95,ee=(.06+.3*(1-W/y))*(1-P*.6),he=B(4)<.5?-1:1;if(w==="tapa"&&F===2){let _e=Js((R-B(1)*Math.max(1,S-1.6))/.7),j=(.05+.4*(1-W/y))*(B(6)*2-1);b.scale.setScalar(_e*(1.5+B(5))),b.position.set(j+he*1.3*(1-_e),r-W-.06,i+.06+.08*B(7)),b.updateMatrix(),L.setMatrixAt(G,b.matrix);continue}b.scale.setScalar((.6+.6*B(5))*rn(z*Dt)*(F===0?1-P*.85:1)),b.position.set(he*(1.2*(1-z)**2+ee*B(6)),r-W-.1+.06*rn(R*3+G),i+.05+.1*B(7)),b.updateMatrix(),L.setMatrixAt(G,b.matrix)}L.instanceMatrix.needsUpdate=!0}),!(w!=="entra"&&(A.visible=w==="sale"&&T>0,!A.visible))){e.position.x=T>0&&T<.5?.05*rn(T*80)*(1-T*2):0;for(let L=0;L<46;L++){let F=B=>{let z=rn(L*12.98+B*78.2)*43758.5;return z-Math.floor(z)},G=T-F(1)*.12;b.scale.setScalar(G<0||G>1.1?0:1.2-G),b.position.set((F(2)-.5)*3.4*G,r+(1.5+F(3)*2.6)*G-4.6*G*G,i+F(4)*.9*G),b.updateMatrix(),A.setMatrixAt(L,b.matrix)}A.instanceMatrix.needsUpdate=!0}},w==="entra"&&e.marcas.push({foco:.3,de:R=>d(R)+.1,dura:.7,en:()=>new O(0,x.position.y,i+.1)})}let f=l.length;return l.forEach((p,x)=>{let g=f-1-x;e.marcas.push({texto:p.etiqueta??ko[p.capa][4],de:m=>(u?d(m)+.25:.35)+g*Math.min(.45,m*.55/f),en:()=>new O((g%2?-1:1)*t*.33,(p.a+p.b)/2,i)})}),e.alto=r+(u?.75:.1),e.ancho=t,e}function ep(n){let e=new Y,t=N(n.color??"#e6a883",{r:.7}),i=[[.001,.3],[.2,.3],[.185,.5],[.2,.8],[.29,1.2],[.3,1.45],[.25,1.75],[.24,1.95],[.3,2.15],[.34,2.5],[.36,2.9]].map(p=>new se(...p)),s=N("#6d7a4a",{r:.95}),r=N("#2f3440",{r:.6}),o=n.fase??"dentro";e.add(Z(new Bt(new li(i).getPoints(60),48),t),Xt(.47,.43,1.1,s,2.85,40),Xt(.225,.215,.34,N("#f2f0ea",{r:.95}),.46));let a=H(.5,.3,.95,r,.13);a.position.set(0,.2,.2);let l=H(.54,.1,1,N("#f2f0ea"),.04);if(l.position.set(0,.05,.2),e.add(a,l),e.alto=2.9,e.ancho=2.6,e.marcas=[],o==="cura"){for(let p=0;p<5;p++){let x=Z(new Je(.262+.012*p,.05,10,48),N(p%2?"#f7f3ea":"#e9e2d3",{r:1}),0,1.12+p*.085,0);x.rotation.set(Dt/2+.08*(p%2?1:-1),0,0),e.add(x)}return e.anima=()=>{},e}let c=(lc[n.entra]??lc.flecha)(),u=new Y;c.scale.setScalar(.62),u.add(c),u.rotation.z=-Dt/2+.12,e.add(u);let h=Z(new me(.09,20,14),N("#8f1424",{r:.4}),.27,1.3,.06),d=new Dn(new me(.035,12,10),N("#c81e2d",{r:.25}),16),f=new jt;return h.scale.set(.4,1,1),d.frustumCulled=!1,e.add(h,d),e.anima=(p,x)=>{let g=o==="entra"?.45:-1,m=p-g;u.position.set(m<0?-.14+9*-m:-.14,1.3-.1*Math.max(0,-m),.04),u.rotation.y=m>0?.1*rn(m*40)*Math.exp(-m*2.2)+.012*rn(p*5):0,h.visible=m>0,e.rotation.y=.06*rn(p*.9);for(let _=0;_<16;_++){let A=rn(_*12.98)*43758.5,b=A-Math.floor(A),w=(b+p*.32)%1,y=m>b*1.2;f.scale.set(y?1:0,y?1.5:0,y?1:0),f.position.set(.3-.06*w+.02*b,1.24-.85*w*w,.1*(b-.3)),f.updateMatrix(),d.setMatrixAt(_,f.matrix)}d.instanceMatrix.needsUpdate=!0},e.marcas.push({foco:.34,de:()=>o==="entra"?.47:.25,dura:.7,en:()=>e.localToWorld(new O(.28,1.3,.1))}),e}var uv={carcasa:[.62,n=>{let e=new Y,t=N(n??"#f5b81f",{r:.4,dos:!0}),i=Z(new De(.62,.62,.62,48,1,!0,.5,Dt*2-1.5),t);e.add(i);for(let s of[-.31,.31]){let r=Z(new Je(.62,.035,10,60),t,0,s,0);r.rotation.x=Dt/2,e.add(r)}return e}],tapa:[.2,n=>{let e=new Y,t=N(n??"#2b2f38",{r:.45});e.add(Xt(.6,.64,.16,t,0,48));for(let i=0;i<6;i++)e.add(Z(new De(.05,.05,.05,16),Ge("metal"),ys(i*Dt/3)*.47,.1,rn(i*Dt/3)*.47));return e}],engranaje:[.24,n=>{let e=new Y,t=Ge("metal",n??"#e0803a");e.add(Xt(.44,.44,.2,t,0,48),Xt(.16,.16,.26,Ge("metal","#dfe5ec"),0));for(let i=0;i<16;i++){let s=new Y,r=H(.15,.2,.1,t,.015);r.position.x=.49,s.add(r),s.rotation.y=i*Dt/8,e.add(s)}return e.gira=1.6,e}],muelle:[.62,n=>{let e=[];for(let t=0;t<=160;t++)e.push(new O(ys(t/160*Dt*11)*.34,(t/160-.5)*.58,rn(t/160*Dt*11)*.34));return Z(new dn(new vn(e),320,.045,10),Ge("metal",n??"#cfd8e2"))}],iman:[.36,n=>{let e=new Y;for(let t=0;t<4;t++)e.add(Z(new De(.44,.44,.34,16,1,!1,t*Dt/2+.04,Dt/2-.08),N(t%2?"#2f6fe0":n??"#e0322b",{r:.35})));return e.gira=3.4,e}],bobina:[.5,n=>{let e=new Y,t=Ge("metal",n??"#d9803a");e.add(Xt(.2,.2,.5,N("#4a505b",{m:.5,r:.5})));for(let i=0;i<9;i++){let s=Z(new Je(.36,.036,10,48),t,0,-.2+i*.05,0);s.rotation.x=Dt/2,e.add(s)}return e}],eje:[.7,n=>Xt(.09,.09,.7,Ge("metal",n??"#dfe5ec"))],aro:[.14,n=>{let e=Z(new Je(.46,.07,14,56),Ge("metal",n??"#b9c4d0")),t=new Y;return e.rotation.x=Dt/2,t.add(e),t}],rodamiento:[.2,n=>{let e=new Y,t=Ge("metal",n??"#cfd8e2");for(let i of[.5,.26]){let s=Z(new Je(i,.05,12,56),t);s.rotation.x=Dt/2,e.add(s)}for(let i=0;i<9;i++)e.add(Z(new me(.085,20,14),Ge("metal","#ffffff"),ys(i*Dt/4.5)*.38,0,rn(i*Dt/4.5)*.38));return e.gira=2.2,e}],cilindro:[.5,n=>Xt(.42,.42,.5,Ge("plastico",n??"#4f8bff"))],piston:[.6,n=>{let e=new Y,t=Ge("metal",n??"#cfd8e2");e.add(Xt(.4,.4,.3,t,.14,40),Xt(.09,.09,.4,t,-.14));for(let i of[.08,.2]){let s=Z(new Je(.4,.02,8,48),N("#2b2f38"),0,i,0);s.rotation.x=Dt/2,e.add(s)}return e.bombea=.1,e}],ventilador:[.18,n=>{let e=new Y,t=N(n??"#39c0d8",{r:.4,dos:!0});e.add(Xt(.13,.13,.16,N("#2b2f38")));for(let i=0;i<7;i++){let s=new Y,r=H(.42,.02,.2,t,.005);r.position.x=.32,r.rotation.x=.5,s.add(r),s.rotation.y=i*Dt/3.5,e.add(s)}return e.gira=8,e}],pila:[.6,n=>{let e=new Y;return e.add(Xt(.3,.3,.5,N(n??"#2fae5a",{r:.35})),Xt(.305,.305,.14,Ge("oro"),.16),Xt(.1,.1,.08,Ge("metal"),.29)),e}],chip:[.12,n=>{let e=new Y;e.add(H(1,.06,1,N(n??"#1d6b46",{r:.5}),.02));let t=H(.42,.08,.42,N("#1c1f27",{r:.3}),.01);t.position.y=.06,e.add(t);for(let i=0;i<24;i++){let s=i>>2>>1,r=H(.03,.02,.12,Ge("oro"),.002),o=i%4*Dt/2;r.position.set(ys(o)*.28+rn(o)*(s-1)*.13,.05,rn(o)*.28-ys(o)*(s-1)*.13),r.rotation.y=Dt/2-o,e.add(r)}return e}],lente:[.16,n=>{let e=Z(new me(.48,48,24),new pn({color:n??"#a8dcff",roughness:.03,transparent:!0,opacity:.55,clearcoat:1,envMapIntensity:2}));e.scale.y=.17;let t=new Y,i=Z(new Je(.48,.04,12,56),N("#23262e",{r:.4}));return i.rotation.x=Dt/2,t.add(e,i),t}],pantalla:[.08,n=>{let e=new Y;e.add(H(.72,.05,1.2,N("#15171d",{r:.15}),.02));let t=H(.64,.01,1.1,N(n??"#2f7bff",{e:n??"#2f7bff",ei:.7}),.003);return t.position.y=.03,e.add(t),e}],punta:[.6,n=>{let e=new Y;return e.add(Z(new _t(.3,.5,40),Ge("metal",n??"#e6ebf1"),0,.05,0),Xt(.3,.3,.1,Ge("metal","#aab4c0"),-.25)),e}],bola:[.6,n=>Z(new me(.3,40,28),Ge("plastico",n??"#ff5a4f"))],caja:[.5,n=>H(.95,.5,.95,Ge("plastico",n??"#8a93a3"),.06)],tornillo:[.5,n=>{let e=new Y,t=Ge("metal",n??"#c4ccd6");e.add(Xt(.09,.09,.42,t,-.04),Z(new De(.2,.2,.1,6),t,0,.2,0));for(let i=0;i<6;i++){let s=Z(new Je(.095,.016,6,24),t,0,-.22+i*.06,0);s.rotation.x=Dt/2,e.add(s)}return e}]};function tp(n){let e=new Y,t=n.piezas.map(d=>{let[f,p]=uv[d.pieza],x=new Y,g=p(d.color);return x.add(g),e.add(x),{...d,h:f,q:x,x:g}}),i=t.reduce((d,f)=>d+f.h*.8,0),s=Math.min(1.35,2.1/i),r=Math.min(.34,1.7/t.length),o=t.length,a=(d,f)=>Js((d-Math.min(.7,f*.14))/.7)*(1-Js((d-f+.75)/.55));e.marcas=[];let l=(d,f)=>{let p=a(d,f),x=0;e.alto=i*s+p*r*(o-1)+.25,[...t].reverse().forEach((g,m)=>{let _=g.h*.8*s;g.q.position.y=x+_/2+.06,x+=_+p*r,g.q.scale.setScalar(s),g.x.gira&&(g.x.rotation.y=d*g.x.gira),g.x.bombea&&(g.x.position.y=g.x.bombea*rn(d*9)*p)}),t.forEach((g,m)=>{let _=h(m,d,f);g.q.position.z=_*.5,g.q.scale.setScalar(s*(1+_*.16))}),e.rotation.y=.5+d*.35,e.rotation.z=.07},c=d=>Math.max(.3,(d-2.1)/o),u=(d,f)=>Math.min(.7,f*.14)+.55+d*c(f),h=(d,f,p)=>Js((f-u(d,p))/.2)*(1-Js((f-u(d,p)-c(p))/.2))*a(f,p);return t.forEach((d,f)=>{let p=()=>d.q.getWorldPosition(new O);d.etiqueta&&e.marcas.push({texto:d.etiqueta,lado:f%2?-1:1,aparte:.62*s,de:x=>u(f,x),hasta:x=>x-.75,en:p}),e.marcas.push({foco:Math.max(.42,d.h*.7)*s,de:x=>u(f,x),dura:.55,en:p})}),e.anima=l,e.alto=i*s,e.ancho=1.9,l(0,4),e}var np=n=>{let e=new Y,t=.25+1.75*ac(n.alto??1),i=Ge(n.material??"plastico",n.color??"#ffb02e"),s=H(.62,t,.62,i,.07);return s.position.y=t/2,e.add(s),e};var rt=Math.PI,je=(...n)=>{let e=new Y;return e.add(...n.filter(Boolean)),e},ut=(n,e,t,i,s=0,r=0,o=0,a=28)=>Z(new De(n,e,t,a),i,s,r,o),ts=(n,e,t=0,i=0,s=0)=>Z(new me(n,32,24),e,t,i,s),Pe=(n,e,t,i)=>(n.position.set(e,t,i),n),di=n=>(n.castShadow=!1,n),js=(n,e,t,i=.03)=>{let s=new Gn(n,{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:3,curveSegments:24});return s.center(),Z(s,t)},ip={0:[[[0,1],[-.5,.8],[-.52,.25],[0,0],[.52,.25],[.5,.8],[0,1]]],1:[[[-.35,.74],[-.15,.88],[.05,1]],[[.05,1],[.05,.5],[.05,0]]],2:[[[-.45,.78],[-.1,1],[.4,.86],[.36,.55],[-.45,0]],[[-.45,0],[0,0],[.5,0]]],3:[[[-.42,.88],[0,1],[.42,.8],[.3,.58],[-.05,.52]],[[-.05,.52],[.38,.45],[.46,.2],[.05,0],[-.45,.12]]],4:[[[.2,0],[.2,.5],[.2,1]],[[.2,1],[-.2,.62],[-.52,.32]],[[-.52,.32],[0,.32],[.52,.32]]],5:[[[.42,1],[0,1],[-.38,1]],[[-.38,1],[-.42,.8],[-.42,.58]],[[-.42,.58],[.1,.66],[.48,.38],[.2,.03],[-.45,.08]]],6:[[[.34,.97],[-.15,.85],[-.48,.4],[-.2,.02],[.3,.06],[.46,.32],[.1,.54],[-.38,.38]]],7:[[[-.45,1],[0,1],[.46,1]],[[.46,1],[.12,.5],[-.12,0]]],8:[[[0,.53],[-.38,.74],[0,1],[.38,.74],[0,.53],[-.46,.26],[0,0],[.46,.26],[0,.53]]],9:[[[-.34,.03],[.15,.15],[.48,.6],[.2,.98],[-.3,.94],[-.46,.68],[-.1,.46],[.38,.62]]],"%":[[[.4,1],[0,.5],[-.4,0]],[[-.38,.88],[-.36,.87]],[[.38,.12],[.36,.13]]],"+":[[[0,.8],[0,.2]],[[-.42,.5],[.42,.5]]],"-":[[[-.38,.5],[.38,.5]]],x:[[[-.38,.75],[.38,.15]],[[.38,.75],[-.38,.15]]],".":[[[-.01,.01],[.01,0]]],",":[[[.02,.06],[-.06,-.12]]]},hv={cubos:"cubo",barrio:"hojas",papel:"disco",riso:"disco",vidriera:"disco",sombras:"disco",linea:"disco",pizarra:"disco",plastilina:"bola",inflado:"bola",goma:"bola",dibujos:"bola",maqueta:"bola",ladrillos:"cubo",pixel:"cubo",ukiyo:"capas",poligonos:"cono",retro:"cono"},ei,rp=n=>{ei=hv[n]};function Vo(n,e){if(ei==="hojas")return Hu(n);if(ei){let r=new Y,o=1+n()*.8,a=N(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:ei==="cono"}),l=N("#6f4a2c",{r:1}),c=(u,h,d,f,p)=>{let x=Z(u,a,h,d,f);p&&x.scale.set(...p),r.add(x)};if(r.add(ei==="cubo"?H(.26,o,.26,l,.01).translateY(o/2):ut(.07,ei==="bola"?.2:.11,o,l,0,o/2,0,ei==="cono"?5:14)),ei==="disco")c(new me(.78,32,22),0,o+.55,0,[1,1.12,1]);else if(ei==="bola")for(let[u,h,d,f]of[[0,.35,0,.66],[-.42,.15,.12,.44],[.44,.2,.05,.47],[.05,.85,0,.46]])c(new me(f,26,18),u,o+h,d);else if(ei==="cubo")for(let[u,h,d,f]of[[0,.4,0,1.25],[.12,1.15,0,.8],[-.62,.3,.15,.5]]){let p=H(f,f*.8,f,a,.01);p.position.set(u,o+h,d),r.add(p)}else if(ei==="capas")for(let u=0;u<4;u++)c(new me(1,24,14),(u%2?-.35:.3)*(1-u*.15),o*.75+u*.36,0,[.9-u*.15,.17,.62-u*.1]);else for(let u=0;u<2;u++)c(new _t(.82-u*.22,1.25,6),0,o+.4+u*.62,0);return r}let t=new Y,i=1+n()*.8,s=N(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:!0});t.add(ut(.09,.15,i,N("#6f4a2c",{r:1}),0,i/2,0,8));for(let r=0;r<6;r++){let o=Z(new tn(.45+n()*.3,1),s,(n()-.5)*.9,i+.25+n()*.7,(n()-.5)*.9);o.rotation.set(n()*3,n()*3,0),t.add(o)}return t}function nh(n){let e=new Y,t=N(["#2f6b41","#27593a","#397a48"][n()*3|0],{r:1,plano:!0}),i=.5;e.add(ut(.09,.13,i,N("#5a3c25"),0,i/2,0,8));for(let s=0;s<4;s++)e.add(ut(.02,.85-s*.17,.85,t,0,i+.3+s*.5,0,9));return e}function ih(n,e){let t=new Y,i=2.4+n()*.8,s=2.4+(n()*2|0)*1.3,r=2.6,o=N(e??["#f3ead8","#ead9bd","#f6f1e6","#d9c7e6","#e9cfae"][n()*5|0],{r:.95}),a=N("#5b3b22",{r:.9}),l=N(["#c0432f","#a8392c","#8f4a2a","#b65a34"][n()*4|0],{mapa:Pt("teja"),rep:[3,2],r:.9,relieve:2});t.add(Pe(H(i,s,r,o,0),0,s/2,0));let c=new Wt([[-i/2-.25,0],[i/2+.25,0],[0,1.5]].map(p=>new se(...p))),u=new Gn(c,{depth:r+.3,bevelEnabled:!1}),h=Z(u,o,0,s,-r/2-.15);h.scale.set(.96,.96,.98),t.add(h);let d=Math.hypot(i/2+.3,1.5);for(let p of[-1,1]){let x=H(d+.15,.14,r+.55,l,.02);x.position.set(p*(i/4+.07),s+.78,0),x.rotation.z=-p*Math.atan2(1.5,i/2+.25),t.add(x)}let f=(p,x,g)=>{if(t.add(Pe(H(.62,.8,.06,a,.01),p,x,r/2+.02),Pe(H(.5,.68,.07,N(g?"#ffd27a":"#86a5bf",g?{e:"#ffb84a",ei:1.1}:{r:.2,m:.3}),.01),p,x,r/2+.035),Pe(H(.04,.68,.08,a,0),p,x,r/2+.045)),n()<.6){t.add(Pe(H(.66,.14,.2,a,.02),p,x-.48,r/2+.12));for(let m=0;m<5;m++)t.add(ts(.07,N(["#ff5d8f","#ffd23f","#ff7a45"][m%3]),p-.24+m*.12,x-.36,r/2+.15))}};t.add(Pe(H(.7,1.35,.08,N("#6d4526",{mapa:Pt("madera")}),.02),-i*.22,.68,r/2+.03)),f(i*.24,1.15,n()<.7);for(let p=2.35;p<s;p+=1.3)f(-i*.22,p+.05,n()<.5),f(i*.24,p+.05,n()<.7);for(let p=1.85;p<s;p+=1.3)t.add(Pe(H(i+.04,.11,r+.04,a,.01),0,p,0));for(let p of[-i/2,i/2])t.add(Pe(H(.13,s,.13,a,.01),p,s/2,r/2));return t}function Ho(n,e=8+n()*14,t){let i=2.6+n()*1.8,s=new _n({color:["#dfe3ea","#c8cfda","#b7a998","#9fb0c4","#d8c6b0"][n()*5|0],roughness:.55,metalness:.15}),r=Math.round(i),o=Math.max(1,Math.round(e/4));s.map=Pt("ventanas").clone(),s.emissiveMap=Pt("ventanas-luz").clone();for(let l of[s.map,s.emissiveMap])l.wrapS=l.wrapT=Ln,l.repeat.set(r/3,o/2),l.offset.set((n()*8|0)/8,(n()*8|0)/8),l.needsUpdate=!0;s.emissive.set("#ffffff"),s.emissiveIntensity=t?1.25:.05;let a=je(Pe(H(i,e,i,s,0),0,e/2,0),Pe(H(i+.12,.24,i+.12,N("#8b93a0"),0),0,e,0));return n()<.5&&a.add(ut(.03,.03,1.6,N("#555c66"),0,e+.9,0,8)),a.add(Pe(H(.8,.5,.8,N("#7c8590"),.02),i*.2,e+.3,-i*.1)),a}function Wo(n){let e=N("#23272e",{m:.5,r:.5});return je(ut(.05,.08,3,e,0,1.5,0,10),Pe(H(.34,.06,.34,e,.01),0,3.35,0),di(Pe(H(.24,.36,.24,N("#ffe2a0",{e:"#ffb347",ei:n?3.2:.3}),.02),0,3.14,0)),ut(.14,.16,.1,e,0,.05,0,12))}function op(n,e,t){let i=new Y,s=14,r=["#e23c3c","#ffd23f","#3fae5a","#3f7fe0","#ffffff","#b23f8f"],o=new Wt([[-.17,0],[.17,0],[0,-.42]].map(l=>new se(...l))),a=new ci(o);for(let l=0;l<s;l++){let c=(l+.5)/s,u=Z(a,N(r[l%6],{dos:!0}));u.position.set(n[0]+(e[0]-n[0])*c,n[1]+(e[1]-n[1])*c-Math.sin(c*rt)*.8,n[2]+(e[2]-n[2])*c),u.userData.ond=l*.7,i.add(u)}return i}function Ks(n,e=9,t="#ffffff"){let i=[];for(let r=0;r<e;r++){let o=(n()-.5)*90,a=15+n()*12,l=-22-n()*45,c=1.6+n()*2.2;for(let u=0;u<11;u++)i.push({p:[o+(n()-.5)*8*c*.6,a+n()*1.3*c*.5,l+(n()-.5)*3],s:[c*(.7+n()*.7),c*(.55+n()*.4),c*.8]})}let s=Zt(ei==="cubo"?new Rt(1.7,1.3,1.7):ei==="cono"?new tn(1,0):new tn(1,2),N(t,{r:1,e:t,ei:.22}),i,!1);return s.receiveShadow=!1,s}var sp=(n=10,e=.7,t=.2)=>{let i=new Wt;for(let r=0;r<=n*4;r++){let o=r/(n*4)*2*rt,a=r%4<2?e+t:e;i[r?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let s=new Us;return s.absarc(0,0,e*.32,0,2*rt,!0),i.holes.push(s),i},fv=n=>{let e=new Y,t=ut(.5,.5,.1,n,0,0,0,48),i=Z(new Je(.46,.045,12,48),n);i.rotation.x=rt/2,t.castShadow=!0;let s=H(.12,.14,.44,n,.03);return e.add(t,i,s),e.rotation.x=rt/2,je(Pe(e,0,.55,0))};function dv(n,e){let t=new Y,i=[[0,0],[.62,0],[.66,.05],[.56,.1],[.42,1.12],[.34,1.24],[0,1.26]].map(u=>new se(Math.max(u[0],.001),u[1])),s=n.color??"#6a22b8",r=rt*.62,o=N(s,{m:.85,r:.22,dos:!0}),a=N("#d8dbe2",{m:.9,r:.25}),l=["#5a2f17","#7a4523","#3d1f10"].map(u=>N(u,{r:.9}));t.add(Z(new Bt(i,56,r/2,rt*2-r),o),Z(new Je(.65,.025,10,56),a,0,.02,0)),t.children[1].rotation.x=rt/2;let c=[[],[],[]];for(let u=0;u<900;u++){let h=.1+e()*.72,d=(.55-(h-.1)*.135)*Math.sqrt(e())*.98,f=e()*rt*2,p=.018+e()*.03;c[e()*3|0].push({p:[Math.cos(f)*d,h,Math.sin(f)*d],r:[e()*6,e()*6,e()*6],s:[p,p,p]})}c.forEach((u,h)=>t.add(Zt(new tn(1,0),l[h],u,!1)));for(let u=-3;u<=3;u++)for(let h=-3;h<=3;h++)u*u+h*h<=10&&t.add(Z(new Rt(.09,.06,.09),a,u*.15,-.05,h*.15));for(let u of[-.15,.15]){let h=Z(new _t(.045,.34,4),a,u,1.34,.05);h.rotation.x=rt,t.add(h)}return t.add(Z(new De(.34,.34,.16,48),N("#17181b",{r:.4,m:.5}),0,1.56,0)),t.position.y=.08,je(t)}var Tt={capsula:dv,arbol:(n,e)=>Vo(e,n.color),casa:(n,e)=>ih(e,n.color),edificio:(n,e,t)=>Ho(e,9,t.noche),farola:(n,e,t)=>Wo(t.noche),coche:(n,e)=>{let t=Ge("plastico",n.color??"#e0452f"),i=N("#1d2733",{r:.1,m:.4}),s=N("#17181b",{r:.9}),r=je(Pe(H(1.5,.5,3.4,t,.14),0,.62,0),Pe(H(1.3,.52,1.8,t,.16),0,1.06,-.15),Pe(H(1.32,.36,1.5,i,.08),0,1.08,-.15),Pe(H(1.16,.36,1.84,i,.08),0,1.08,-.15));r.ruedas=[];for(let o of[-.72,.72])for(let a of[-1.05,1.05]){let l=new Y,c=ut(.34,.34,.24,s),u=ut(.18,.18,.26,N("#c9ced6",{m:.8,r:.3}),0,0,0,6);c.rotation.z=u.rotation.z=rt/2,l.add(c,u),l.position.set(o,.34,a),r.add(l),r.ruedas.push(l)}for(let o of[-.5,.5])r.add(Pe(H(.3,.14,.06,N("#fff6d8",{e:"#ffe9ad",ei:1.5}),.02),o,.68,1.7),Pe(H(.3,.12,.06,N("#ff3b30",{e:"#ff2a1f",ei:1}),.02),o,.7,-1.7));return r},barco:n=>{let e=new Wt;e.moveTo(-.8,-1.8),e.lineTo(.8,-1.8),e.quadraticCurveTo(1,1,0,2.2),e.quadraticCurveTo(-1,1,-.8,-1.8);let t=js(e,.7,Ge("plastico",n.color??"#d9512c"),.06);t.rotation.x=-rt/2,t.rotation.z=rt,t.position.set(0,.3,0);let i=new Wt([[0,0],[1.5,0],[0,3]].map(r=>new se(...r))),s=Z(new ci(i),N("#fbf7ec",{dos:!0}),0,1,-.2);return s.rotation.y=rt/2,je(t,Pe(H(.9,.1,2.6,N("#b98a56"),.02),0,.68,0),ut(.05,.06,3.6,N("#6b4a2d"),0,2.3,.1,8),s)},avion:n=>{let e=Ge("plastico","#f4f6fa"),t=Ge("plastico",n.color??"#e0452f"),i=Z(new kt(.36,2.6,8,24),e,0,1,0);i.rotation.x=rt/2;let s=je(i,Pe(H(4.2,.07,.8,e,.03),0,.95,.1),Pe(H(1.5,.06,.42,e,.03),0,1.15,-1.45),Pe(H(.07,.8,.5,t,.03),0,1.6,-1.5),Pe(H(.5,.16,.4,N("#17202b",{r:.1}),.06),0,1.22,1.35));for(let r of[-1.1,1.1]){let o=ut(.17,.14,.6,t,r,.76,.3);o.rotation.x=rt/2,s.add(o)}return s},cohete:n=>{let e=Ge("plastico","#f2f4f8"),t=Ge("plastico",n.color??"#e0452f"),i=[[0,3.6],[.16,3.3],[.36,2.8],[.5,2.1],[.52,1.2],[.42,.5],[0,.5]].map(o=>new se(...o)),s=je(Z(new Bt(i.reverse(),36),e),Z(new me(.24,24,18),N("#5fc3ff",{r:.1,m:.3,e:"#1d6fa8",ei:.5}),0,2.1,.36),ut(.3,.4,.22,N("#545c68",{m:.8,r:.35}),0,.42,0));s.add(Z(new Bt([[0,3.62],[.17,3.31],[.38,2.78]].map(o=>new se(...o)).reverse(),36),t));for(let o=0;o<3;o++){let a=new Wt;a.moveTo(0,1.3),a.quadraticCurveTo(.7,.9,.72,0),a.lineTo(0,.45);let l=js(a,.06,t,.02),c=new Y;l.position.set(.72,.72,0),c.rotation.y=o*2*rt/3+rt/2,c.add(l),s.add(c)}let r=di(Z(new _t(.3,1.5,24),N("#ffb02e",{e:"#ff8a1f",ei:3}),0,-.35,0));return r.rotation.x=rt,s.llama=r,s.add(r),s},satelite:()=>{let n=N("#2b4fa8",{m:.5,r:.3,e:"#16337d",ei:.3}),e=je(Pe(H(.8,.9,.8,Ge("oro"),.05),0,1,0));for(let i of[-1,1]){e.add(Pe(H(.4,.06,.06,N("#ccd2da"),0),i*.6,1,0));for(let s=0;s<3;s++)e.add(Pe(H(.58,.8,.04,n,.01),i*(1.1+s*.62),1,0))}let t=Z(new me(.42,24,12,0,2*rt,0,1),N("#f1f3f6",{dos:!0,r:.4}),0,1.35,.4);return t.rotation.x=-2,e.add(t),e},planeta:n=>{let e=n.color?N(n.color,{r:.85,mapa:Pt("roca")}):N("#ffffff",{mapa:Pt("planeta"),r:.7}),t=di(Z(new me(1.06,48,32),new sn({color:n.color??"#7ec8ff",transparent:!0,opacity:.16,side:mn})));return je(Pe(je(ts(1,e),t),0,1,0))},sol:()=>je(di(ts(1,N("#ffd23f",{e:"#ffae1a",ei:2.4}),0,1,0))),luna:()=>je(ts(1,N("#ffffff",{mapa:Pt("crateres"),r:1,relieve:2}),0,1,0)),moneda:()=>fv(Ge("oro")),monedas:(n,e)=>{let t=Ge("oro"),i=new Y;for(let[s,r,o]of[[0,0,12],[-.62,.2,7],[.6,.1,9],[.1,.66,4],[-.3,-.6,14],[.5,-.55,6]])for(let a=0;a<o;a++){let l=ut(.29,.29,.07,t,s+(e()-.5)*.05,.036+a*.074,r+(e()-.5)*.05,32);i.add(l)}return i},billetes:(n,e)=>{let t=new Y,i=N("#6fae6a",{r:.9}),s=N("#f0ead2");for(let r=0;r<5;r++){let o=je(Pe(H(1.1,.15,.52,i,.02),0,0,0),Pe(H(.16,.16,.53,s,.01),0,0,0));o.position.set((e()-.5)*.12,.08+r*.155,0),o.rotation.y=(e()-.5)*.3,t.add(o)}return t},caja:n=>je(Pe(H(1,1,1,n.color?Ge(n.material??"plastico",n.color):N("#ffffff",{mapa:Pt("madera"),relieve:1}),.03),0,.5,0)),cofre:()=>{let n=N("#a8713f",{mapa:Pt("madera")}),e=Ge("oro"),t=new Y,i=ut(.5,.5,1.4,n);i.rotation.z=rt/2,i.scale.set(1,1,1);let s=Z(new De(.5,.5,1.4,24,1,!1,0,rt),n);s.rotation.z=rt/2,t.add(s,Pe(H(.2,.24,.1,e,.02),0,0,.5)),t.children[1].position.z=1,s.position.z=.5,t.position.set(0,.7,-.5);let r=je(Pe(H(1.4,.7,1,n,.02),0,.35,0),t,di(Pe(H(1.2,.1,.8,N("#ffd76a",{e:"#ffbf2e",ei:1.6}),.02),0,.68,0)));for(let o of[-.55,.55])r.add(Pe(H(.12,.72,1.03,e,.02),o,.36,0));return r.abre=t,r},movil:n=>th(je(Pe(H(.92,1.9,.1,N("#15171b",{r:.25,m:.6}),.05),0,1,0)),ji(n.texto??"\u2665",{fondo:n.color??"#7a3ff0",letra:"#ffffff",w:300,h:640}),.82,1.76,1,.056),pantalla:n=>th(je(Pe(H(2.9,1.75,.1,N("#1a1d23",{r:.4}),.04),0,1.9,0),Pe(H(.1,1.1,.1,N("#30353d"),0),0,.5,-.06),Pe(H(1.1,.06,.5,N("#30353d"),.02),0,.03,0)),ji(n.texto??"\u2582\u2584\u2586\u2588",{fondo:n.color??"#12305c",letra:"#ffffff"}),2.74,1.6,1.9,.06),trono:n=>{let e=N(n.color??"#565d5a",{r:.7}),t=N("#2e6b45",{r:.9}),i=je(Pe(H(1.3,.55,1.1,e,.04),0,.28,0),Pe(H(1.05,.1,.9,t,.04),0,.58,.04),Pe(H(1.3,2.3,.22,e,.04),0,1.4,-.5),Pe(H(.9,1.5,.06,t,.03),0,1.4,-.37));for(let s of[-1,1])i.add(Pe(H(.2,.5,1.1,e,.04),s*.62,.78,0),Pe(Z(new _t(.16,.7,4),e),s*.55,2.85,-.5));return i.add(Pe(Z(new _t(.2,.95,4),e),0,3,-.5)),i},pizarra:n=>{let e=N("#ffffff",{mapa:Pt("madera")}),t=je(Pe(H(2.5,1.55,.07,e,.02),0,1.75,0),Pe(Z(new Et(2.34,1.4),N("#ffffff",{r:1,mapa:ji(n.texto??"E = mc\xB2",{fondo:"#1f4a39",letra:"#f2f5ee",w:430,h:257,fuente:"Caveat"})})),0,1.75,.045));for(let i of[-1,1])t.add(Pe(H(.08,2.2,.08,e,0),i*1.05,1.1,-.06));return t},maquina:n=>{let e=Ge("metal","#6b7480"),t=N(n.color??"#5fe3ff",{e:n.color??"#5fe3ff",ei:2.2}),i=je(Pe(Z(new De(1.15,1.3,.3,36),e),0,.15,0),Pe(Z(new Je(1.05,.13,16,60),e),0,1.55,0),Pe(Z(new Je(.9,.035,10,60),t),0,1.55,.06),Pe(Z(new me(.34,32,20),t),0,1.55,0));for(let s=0;s<8;s++){let r=s/8*2*Math.PI,o=H(.26,.3,.34,N("#3b424c",{m:.5,r:.5}),.03);o.position.set(Math.cos(r)*1.05,1.55+Math.sin(r)*1.05,0),o.rotation.z=r,i.add(o)}for(let s of[-1,1])i.add(Pe(H(.2,1.2,.3,e,.03),s*1.02,.75,0));return i},cartel:n=>{let e=Pe(H(1.7,1.05,.08,N("#e8dcc0"),.02),0,1.75,0),t=Z(new Et(1.6,.95),N("#ffffff",{mapa:ji(n.texto??"!",{fondo:n.color??"#fff7e2",letra:n.color?"#ffffff":"#7a1f14"})}),0,1.75,.045),i=N("#ffffff",{mapa:Pt("madera")});return je(e,t,Pe(H(.12,1.4,.1,i,0),-.5,.6,-.05),Pe(H(.12,1.4,.1,i,0),.5,.6,-.05))},libro:(n,e)=>je(Pe(H(1,.2,1.3,N(n.color??"#b23a48"),.03),0,.12,0),Pe(H(.95,.15,1.24,N("#f5efdf"),.01),.04,.12,0)),libros:(n,e)=>{let t=new Y,i=0;for(let s of["#b23a48","#2f6fb0","#e0a72e","#3a8f5a","#7a4fb0"]){let r=.16+e()*.1,o=Tt.libro({color:s},e);o.scale.set(1,r/.2,1),o.position.set((e()-.5)*.2,i,0),o.rotation.y=(e()-.5)*.5,i+=r*1.15,t.add(o)}return t},bombilla:()=>{let n=[[0,1.9],[.32,1.82],[.52,1.5],[.5,1.2],[.3,.85],[.24,.6],[.24,.5]].map(i=>new se(...i)).reverse(),e=di(Z(new Bt(new li(n).getPoints(40),48),new pn({color:"#fff2c4",transparent:!0,opacity:.45,roughness:.05,emissive:"#ffcf5a",emissiveIntensity:.9}))),t=je(e,di(Z(new Je(.14,.025,8,24),N("#fff0b8",{e:"#ffc23a",ei:6}),0,1.35,0)));for(let i=0;i<4;i++)t.add(ut(.23-i*.015,.23-i*.015,.09,N("#aab1bb",{m:1,r:.3}),0,.46-i*.11,0));return t},reloj:()=>{let n=new Y,e=ut(.95,.95,.14,N("#ffffff",{r:.5}),0,0,0,56),t=Z(new Je(.95,.09,14,56),N("#2a2f38",{m:.6,r:.3}));e.rotation.x=rt/2,n.add(e,t);for(let r=0;r<12;r++){let o=H(.05,r%3?.1:.2,.03,N("#20242b"),.005),a=r*rt/6;o.position.set(Math.sin(a)*.76,Math.cos(a)*.76,.085),o.rotation.z=-a,n.add(o)}let i=(r,o,a)=>{let l=new Y;return l.add(Pe(H(o,r,.03,N(a),.01),0,r/2-.06,.11)),n.add(l),l},s=je(Pe(n,0,1.05,0));return s.agujas=[i(.72,.06,"#20242b"),i(.48,.09,"#20242b"),i(.8,.025,"#e0322b")],s},taza:n=>{let e=Ge("plastico",n.color??"#f5f1ea"),t=[[0,0],[.4,0],[.46,.1],[.5,.9],[.46,.9],[.4,.14],[0,.12]].map(s=>new se(...s)),i=Z(new Je(.24,.06,12,24,rt),e,.48,.5,0);return i.rotation.z=-rt/2,je(Z(new Bt(t,40),e),ut(.46,.46,.02,N("#4a2a17",{r:.15}),0,.8,0),i)},maceta:(n,e)=>{let t=je(ut(.36,.26,.5,N("#c9683d",{r:.9}),0,.25,0),ut(.32,.32,.04,N("#4a3222"),0,.5,0)),i=N(n.color??"#3f9a4a",{r:.7,dos:!0});for(let s=0;s<11;s++){let r=Z(new me(.5,12,8),i);r.scale.set(.16,.62+e()*.4,.05);let o=new Y,a=s/11*2*rt+e();r.position.y=.4,o.add(r),o.position.y=.5,o.rotation.set(Math.cos(a)*(.3+e()*.5),a,Math.sin(a)*(.3+e()*.5)),o.userData.ond=s,t.add(o)}return t},mesa:n=>{let e=N(n.color??"#ffffff",{mapa:Pt("madera")}),t=je(Pe(H(2,.1,.95,e,.02),0,.78,0));for(let i of[-.9,.9])for(let s of[-.38,.38])t.add(Pe(H(.1,.75,.1,e,.01),i,.37,s));return t},silla:n=>{let e=N(n.color??"#3d4657"),t=je(Pe(H(.6,.1,.6,e,.03),0,.48,0),Pe(H(.6,.75,.1,e,.03),0,.95,-.27));for(let i of[-.24,.24])for(let s of[-.24,.24])t.add(Pe(H(.07,.46,.07,e,0),i,.23,s));return t},flecha:n=>{let e=new Wt([[-.22,0],[.22,0],[.22,1],[.55,1],[0,1.75],[-.55,1],[-.22,1]].map(i=>new se(...i))),t=js(e,.2,Ge(n.material??"plastico",n.color??"#37c26b"),.05);return t.position.y=.95,je(t)},engranaje:n=>{let e=js(sp(),.22,Ge(n.material??"metal",n.color??"#aeb7c4"),.03),t=js(sp(8,.45,.16),.2,Ge("metal","#d99a3d"),.03);e.position.y=1,t.position.set(1.22,1.62,0);let i=je(e,t);return i.dientes=[e,t],i},nube:n=>{let e=new Y,t=N(n.color??"#ffffff",{r:1,e:n.color??"#ffffff",ei:.15});for(let[i,s,r]of[[0,.6,.6],[-.6,.45,.42],[.6,.48,.46],[-.25,.9,.42],[.3,.95,.4]])e.add(ts(r,t,i,s,0));return e},fuego:(n,e)=>{let t=new Y;t.fuego=[];for(let i=0;i<16;i++){let s=di(Z(new _t(.2+e()*.12,.9+e()*.6,7),N(["#ffd23f","#ff8a1f","#ff4a1f"][i%3],{e:["#ffc21f","#ff7a12","#ff3a10"][i%3],ei:1.1}),(e()-.5)*.8,.5,(e()-.5)*.5));t.fuego.push(s),t.add(s)}for(let i of[-.5,.5,1.6]){let s=ut(.09,.09,1.2,N("#4a2f1d"),0,.08,0,8);s.rotation.set(rt/2,i,0),t.add(s)}return t},volcan:(n,e)=>{let t=new De(.7,3,3.4,40,14,!0),i=t.attributes.position;for(let r=0;r<i.count;r++){let o=Math.atan2(i.getZ(r),i.getX(r)),a=1+.09*Math.sin(o*5+i.getY(r)*1.3)+.06*Math.sin(o*11-i.getY(r)*2.1);i.setX(r,i.getX(r)*a),i.setZ(r,i.getZ(r)*a)}t.computeVertexNormals();let s=je(Z(t,N("#5c4a44",{plano:!0,dos:!0}),0,1.7,0),di(ut(.62,.62,.05,N("#ff7a1f",{e:"#ff5a10",ei:3}),0,3.2,0)));for(let r=0;r<4;r++){let o=new Y,a=2+e()*1.6,l=di(H(.3,a,.22,N("#ff7a1f",{e:"#ff4a08",ei:1.8}),.09));l.position.set(.78+a*.28,3.28-a*.41,0),l.rotation.z=.595,o.rotation.y=r*1.7-1,o.add(l),s.add(o)}return s.chispas=3.4,s},servidor:(n,e)=>{let t=je(Pe(H(1,2.1,.9,N("#20252d",{r:.4,m:.5}),.03),0,1.05,0));t.leds=[];for(let i=0;i<9;i++){t.add(Pe(H(.86,.16,.04,N("#333b47",{m:.6,r:.4}),.01),0,.25+i*.21,.45));for(let s=0;s<4;s++){let r=di(Pe(H(.05,.05,.03,N("#3dff9a",{e:s%3?"#28e07d":"#3aa0ff",ei:2}),0),-.34+s*.11,.25+i*.21,.475));t.leds.push(r),t.add(r)}}return t},corazon:n=>{let e=new Wt;e.moveTo(0,-.75),e.bezierCurveTo(-1.35,.1,-.75,1.05,0,.42),e.bezierCurveTo(.75,1.05,1.35,.1,0,-.75);let t=js(e,.3,Ge(n.material??"plastico",n.color??"#ff3b5c"),.12);return t.position.y=1,je(t)},estrella:n=>{let e=new Wt;for(let i=0;i<10;i++){let s=rt/2+i*rt/5,r=i%2?.42:.95;e[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}let t=js(e,.22,Ge(n.material??"oro",n.color??"#ffd23f"),.06);return t.position.y=1,je(t)},ola:n=>{let e=new Wt;e.moveTo(-1.7,0),e.bezierCurveTo(-1.1,.5,-.9,1.9,.15,2.1),e.bezierCurveTo(.75,2.2,1.05,1.75,.95,1.35),e.bezierCurveTo(.8,1.7,.4,1.75,.2,1.35),e.bezierCurveTo(-.05,.8,.3,.25,1,0);let t=9,i=new Gn(e,{depth:t,steps:48,bevelEnabled:!1,curveSegments:18}),s=i.attributes.position,r=h=>1+.1*Math.sin(h*1.1)+.06*Math.sin(h*2.7+1);for(let h=0;h<s.count;h++){let d=s.getZ(h);s.setY(h,s.getY(h)*r(d)),s.setX(h,s.getX(h)+.16*Math.sin(d*.9))}i.computeVertexNormals();let o=new Y,a=Z(i,new pn({color:n.color??"#1f7fc0",roughness:.18,clearcoat:.7,emissive:"#0b4a7a",emissiveIntensity:.45,side:Ut})),l=[],c=[];for(let h=0;h<900;h++){let d=(h+.5)/900*t,f=h%3,p=.12*Math.sin(h*12.9),x=.12*Math.sin(h*7.7);l.push({p:[t/2-d,[2.1,1.98,1.5][f]*r(d)+p,[.25,.72,.95][f]+x+.16*Math.sin(d*.9)],s:.025+.075*Math.abs(Math.sin(h*7.3))**3}),f&&c.push({p:[t/2-d,.05+.1*Math.abs(p),1.05+.45*Math.sin(h*3.1)],s:.03+.08*Math.abs(Math.sin(h*5.1))**3})}a.rotation.y=-rt/2,a.position.x=t/2;let u=Zt(new me(1,12,9),N("#f4fbff",{r:.9,e:"#9fd4ee",ei:.25}),[...l,...c]);return o.add(a,u),o.anima=h=>{o.rotation.x=.035*Math.sin(h*1.6),u.position.y=.03*Math.sin(h*3.1)},o},charco:n=>{let e=n.material==="cristal",t=1.1,i=(s,r,o,a)=>{let l=Z(new De(t*s,t*s*1.02,r,40),N(o,a),0,r/2,0);return l.scale.z=.72,l};return je(i(1.12,.05,"#8a6a42",{r:1}),i(1,.075,n.color??(e?"#d8f3ff":"#3fa9d6"),{r:.06,m:.1,e:e?"#7fcdf0":"#1b6f96",ei:.35}))},agujero:n=>{let e=new Y,t=Z(new Je(.95,.2,10,40),N(n.color??"#a87a45",{r:1}),0,.06,0),i=Z(new Ti(.9,40),new sn({color:"#0c0705"}),0,.07,0);t.rotation.x=i.rotation.x=-rt/2,t.scale.z=.7,e.add(t,i);for(let s=0;s<16;s++){let r=s*2.4,o=1.05+.25*Math.abs(Math.sin(s*5.3));e.add(Z(new Ns(.07+.07*Math.abs(Math.sin(s*3.7)),0),N(n.color??"#a87a45",{r:1,plano:!0}),Math.cos(r)*o,.08,Math.sin(r)*o))}return e},globo:n=>{let e=Z(new me(.55,28,22),Ge("plastico",n.color??"#ff4d5e"),0,1.7,0);return e.scale.y=1.18,je(e,ut(.008,.008,1.1,N("#dddddd"),0,.5,0,5))},pez:n=>{let e=Ge("plastico",n.color??"#ff8a2b"),t=Z(new me(.4,24,18),e,0,1,0);t.scale.set(.5,.8,1.3);let i=Z(new _t(.3,.5,4),e,0,1,-.68);i.rotation.x=rt/2,i.scale.x=.25;let s=je(t,i);for(let r of[-.17,.17])s.add(ts(.06,N("#ffffff"),r,1.1,.32),ts(.035,N("#111111"),r*1.2,1.1,.36));return s.cola=i,s},roca:(n,e)=>{let t=new tn(.8,2),i=t.attributes.position;for(let s=0;s<i.count;s++){let r=new O().fromBufferAttribute(i,s),o=1+.18*Math.sin(r.x*5+1)*Math.sin(r.y*6)+.1*Math.sin(r.z*9);i.setXYZ(s,r.x*o,r.y*o*.75,r.z*o)}return t.computeVertexNormals(),je(Z(t,N(n.color??"#9a9ca2",{plano:!0,mapa:Pt("roca")}),0,.5,0))},muro:n=>je(Pe(H(3.4,2.4,.4,N(n.color??"#ffffff",{mapa:Pt("ladrillo"),rep:[2,1.4],relieve:2}),.01),0,1.2,0)),numero:n=>{let e=new Y,t=new pn({color:n.color??"#2f9bf0",roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3}),i=[...String(n.texto??"1").replace(/[^0-9%+x.,-]/gi,"")].slice(0,7),s=1.02,r=new me(.2,24,18),o=c=>/[.,]/.test(c)?.46:s,l=-(i.reduce((c,u)=>c+o(u),0)||s)/2;return(i.length?i:["1"]).forEach(c=>{let u=new Y;u.position.x=l+o(c)/2,l+=o(c);for(let h of ip[c.toLowerCase()]??ip[1]){let d=h.map(([p,x])=>new O(p*.62,.2+x*1.35,0)),f=new vn(d,!1,"centripetal");u.add(Z(new dn(f,48,.2,20),t));for(let p of[d[0],d.at(-1)])u.add(Z(r,t,p.x,p.y,0))}e.add(u)}),e},corte:Qd,despiece:tp,columna:np,pierna:ep,faro:(n,e,t)=>{let i=new Y,s=N("#f4efe6",{r:.6}),r=N(n.color??"#d33a35",{r:.6}),o=N("#2b2f38",{m:.4,r:.5}),a=3.6;i.add(Z(new De(1.15,1.5,.4,9),N("#6d6a69",{r:1,plano:!0}),0,.2,0));for(let c=0;c<6;c++){let u=c/6,h=d=>.62-.24*d;i.add(ut(h(u+1/6),h(u),a/6,c%2?r:s,0,.4+a*(u+1/12),0))}i.add(ut(.52,.52,.08,o,0,a+.44,0),ut(.25,.25,.5,N("#fff3c4",{e:"#ffd873",ei:t?.noche?4:1}),0,a+.72,0),Z(new _t(.42,.4,28),r,0,a+1.16,0));let l=i.haz=new Y;l.position.y=a+.72;for(let c of[-1,1]){let u=new _t(1.5,11,32,12,!0),h=u.attributes.position;u.setAttribute("color",new Ze([...Array(h.count)].flatMap((f,p)=>Array(3).fill(((h.getY(p)+5.5)/11)**1.6)),3));let d=new Xe(u,new sn({color:"#ffe9a8",vertexColors:!0,transparent:!0,opacity:t?.noche?.42:.08,blending:Eo,depthWrite:!1,side:Ut,fog:!1}));d.rotation.z=c*rt/2,d.position.x=c*5.5,d.userData.adorno=!0,l.add(d)}return i.add(l),i},torre:n=>{let e=new Y,t=N(n.color??"#8a5f3c",{m:.35,r:.6}),i=a=>1.75*Math.pow(1-a/10,2.1)+.1,s=(a,l,c)=>{let u=l.clone().sub(a),h=ut(c,c,u.length(),t,0,0,0,6);h.position.copy(a).addScaledVector(u,.5),h.quaternion.setFromUnitVectors(new O(0,1,0),u.normalize()),e.add(h)},r=[[1,1],[1,-1],[-1,-1],[-1,1]],o=(a,l)=>new O(r[a%4][0]*i(l),l,r[a%4][1]*i(l));for(let a=0;a<4;a++){e.add(Z(new dn(new vn([...Array(12)].map((d,f)=>o(a,f/11*9.4))),40,.1,8),t));let l=[1.9,2.7,3.5,4.4,5.4,6.5,7.7,9];for(let d=0;d<l.length-1;d++)s(o(a,l[d]),o(a+1,l[d+1]),.035),s(o(a+1,l[d]),o(a,l[d+1]),.035);let c=o(a,.25),u=o(a+1,.25),h=c.clone().add(u).multiplyScalar(.5);h.y=3.05,e.add(Z(new dn(new Zi(c,h,u),24,.06,6),t)),e.add(Pe(H(.62,.3,.62,N("#cbbfae"),.03),r[a][0]*i(0),.15,r[a][1]*i(0)))}for(let[a,l,c]of[[1.9,.3,.26],[4.4,.2,.2],[9.1,.14,.22]])e.add(Pe(H(i(a)*2+l,c,i(a)*2+l,t,.03),0,a,0));return e.add(ut(.02,.06,1.3,t,0,9.9,0,8)),e},escalera:()=>{let n=N("#d6a45c",{mapa:Pt("madera")}),e=new Y;for(let t of[-.36,.36])e.add(ut(.05,.05,9,n,t,4.5,0,10));for(let t=.35;t<9;t+=.42){let i=ut(.04,.04,.78,n,0,t,0,10);i.rotation.z=rt/2,e.add(i)}return e},gota:n=>{let e=[];for(let t=0;t<=24;t++){let i=t/24;e.push(new se(Math.sin(i*rt)*.55*(1-i*.62)+.001,i*1.7))}return je(Z(new Bt(e,32),new pn({color:n.color??"#2f9df0",roughness:.05,transparent:!0,opacity:.82,clearcoat:1,envMapIntensity:1.7}),0,.1,0))},atomo:n=>{let e=new Y,t=an("at");for(let i=0;i<9;i++)e.add(ts(.17,Ge("plastico",i%2?"#ff5a4f":"#4f8bff"),(t()-.5)*.34,(t()-.5)*.34,(t()-.5)*.34));e.orb=[];for(let i=0;i<3;i++){let s=new Y,r=Z(new Je(.95,.014,8,72),N("#9fd0ff",{e:"#6fb4ff",ei:1})),o=di(ts(.09,N("#ffe14a",{e:"#ffd21f",ei:2}),.95,0,0)),a=new Y;a.add(o),s.add(r,a),s.rotation.set(1.1,i*rt/3,i*1.05),e.orb.push(a),e.add(s)}return Object.assign(je(Pe(e,0,1.05,0)),{orb:e.orb})},iman:()=>{let n=Ge("plastico","#e0322b"),e=Ge("metal","#dfe4ea"),t=Z(new Je(.55,.2,18,36,rt),n,0,.95,0);return je(t,ut(.2,.2,.5,n,-.55,.72,0),ut(.2,.2,.5,n,.55,.72,0),ut(.205,.205,.26,e,-.55,.36,0),ut(.205,.205,.26,e,.55,.36,0))},pila:n=>je(ut(.42,.42,1.5,Ge("plastico","#22262e"),0,.75,0),ut(.425,.425,.5,Ge("oro"),0,1.25,0),ut(.15,.15,.14,Ge("metal"),0,1.57,0)),balon:n=>{let t=Ge("plastico",n.color??"#f7f8fa"),i=N("#1b1f28",{r:.5}),s=je(Z(new me(.42,48,32),t,0,.42,0)),r=(1+Math.sqrt(5))/2;for(let o of[-1,1])for(let a of[-1,1])for(let l of[[0,o,a*r],[o,a*r,0],[a*r,0,o]]){let c=new O(...l).normalize(),u=Z(new De(.15,.15,.02,5),i);u.position.copy(c).multiplyScalar(.42*.955).add(new O(0,.42,0)),u.quaternion.setFromUnitVectors(new O(0,1,0),c),u.scale.y=2,s.add(u)}return s},"balon-baloncesto":n=>{let t=je(Z(new me(.2,48,32),N(n.color??"#d2641e",{r:.6}),0,.2,0)),i=N("#1a0f0a",{r:.7});for(let[s,r,o,a]of[[0,0,.2,0],[0,rt/2,.2,0],[rt/2,0,.2,0],[0,rt/2,.2*.72,.2*.7],[0,rt/2,.2*.72,-.2*.7]]){let l=Z(new Je(o*1.002,.006,6,56),i,a,.2,0);l.rotation.set(s,r,0),t.add(l)}return t.rotation.set(.3,.5,.2),t},"balon-americano":n=>{let e=[];for(let r=0;r<=24;r++){let o=r/24*2-1;e.push(new se(.33*Math.pow(1-o*o,.72)+.001,o*.6))}let t=N(n.color??"#8a4a24",{r:.75}),i=N("#f6f1e6",{r:.8}),s=new Y;s.add(Z(new Bt(e,40),t));for(let r of[-.38,.38]){let o=Z(new Je(.225,.02,10,40),i,0,r,0);o.rotation.x=rt/2,s.add(o)}s.add(Pe(H(.03,.34,.03,i,.01),0,0,.335));for(let r=0;r<6;r++)s.add(Pe(H(.13,.025,.03,i,.01),0,-.14+r*.056,.335));return s.rotation.z=-rt/2+.35,s.position.y=.45,je(s)},porteria:n=>{let e=N(n.color??"#ffffff",{r:.4}),t=je(ut(.06,.06,2.4,e,-2.4,1.2,0,16),ut(.06,.06,2.4,e,2.4,1.2,0,16)),i=ut(.06,.06,4.92,e,0,2.4,0,16);i.rotation.z=rt/2,t.add(i);let s=N("#e9eef5",{r:1}),r=(a,l)=>{let c=l.clone().sub(a),u=Z(new De(.009,.009,c.length(),4),s);u.position.copy(a).add(l).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new O(0,1,0),c.normalize()),u.castShadow=!1,t.add(u)},o=(a,l,c)=>new O(a,l,c);for(let a=0;a<=16;a++){let l=-2.4+a*.3;r(o(l,2.4,0),o(l,0,-1.3))}for(let a=0;a<=8;a++){let l=a/8;r(o(-2.4,2.4*(1-l),-1.3*l),o(2.4,2.4*(1-l),-1.3*l));for(let c of[-2.4,2.4])r(o(c,2.4*(1-l),0),o(c,2.4*(1-l),-1.3*l))}return t},trofeo:n=>{let e=Ge("oro",n.color??"#f2b632"),t=[[.001,.62],[.12,.62],[.16,.7],[.34,.92],[.42,1.2],[.44,1.42],[.4,1.42],[.37,1.2],[.29,.96],[.001,.8]].map(s=>new se(...s)),i=je(Z(new Bt(t,48),e),ut(.07,.1,.34,e,0,.46,0,24),ut(.2,.26,.12,e,0,.27,0,32),Pe(H(.62,.22,.62,N("#2b2e38",{r:.4}),.03),0,.11,0));for(let s of[-1,1]){let r=Z(new Je(.2,.032,12,32,rt),e,s*.4,1.17,0);r.rotation.z=-s*rt/2,i.add(r)}return i},cubo:n=>je(Pe(H(1,1,1,Ge(n.material??"plastico",n.color??"#4f8bff"),.06),0,.5,0)),esfera:n=>je(Z(new me(.6,48,32),Ge(n.material??"plastico",n.color??"#ff6a4f"),0,.6,0)),cilindro:n=>je(ut(.5,.5,1.2,Ge(n.material??"plastico",n.color??"#37c26b"),0,.6,0,48)),cono:n=>je(Z(new _t(.6,1.3,48),Ge(n.material??"plastico",n.color??"#ffb02e"),0,.65,0)),aro:n=>je(Z(new Je(.6,.16,20,60),Ge(n.material??"metal",n.color??"#c9d2dc"),0,.8,0)),torno:n=>je(Z(new Bt(n.perfil.map(e=>new se(Math.abs(e[0]),e[1])),72),Object.assign(Ge(n.material??"plastico",n.color??"#7a3ff0"),{side:Ut}))),tubo:n=>je(Z(new dn(new vn(n.puntos.map(e=>new O(e[0],e[1]??0,e[2]??0))),120,.12,18),Ge(n.material??"plastico",n.color??"#4f8bff")))};function th(n,e,t,i,s,r){let o=Z(new Et(t,i),new sn({map:e,toneMapped:!1}));return o.castShadow=!1,o.position.set(0,s,r),n.add(o),n}Tt.ordenador=n=>{let e=N("#22262d",{r:.4,m:.3});return th(je(Pe(H(1.5,.95,.07,e,.03),0,.98,0),Pe(H(.12,.5,.08,e,.02),0,.3,-.05),Pe(H(.6,.05,.36,e,.02),0,.03,0)),ji(n.texto??"\u2582\u2584\u2586\u2588",{fondo:"#10233f",letra:"#7fe3ff",h:300}),1.4,.84,.98,.042)};function sh(n,e,t){let i=Tt[n.cosa];if(i)return i(n,e,t);let s=Od(n.cosa),r=new Y;for(let o=0;o<5;o++){let a=Z(new Et(1.5,1.5),new _n({map:s,alphaTest:.4,side:Ut,roughness:.6,color:o===4?"#ffffff":"#9a9aa2"}),0,.8,-.06+o*.02);a.userData.adorno=!0,r.add(a)}return r}function cc(n,e,t=0){n.haz&&(n.haz.rotation.y=e*.9+.5),n.agujas&&(n.agujas[0].rotation.z=-e*1.4,n.agujas[1].rotation.z=-e*.25-1,n.agujas[2].rotation.z=-Math.floor(e*4)*rt/15),n.dientes&&(n.dientes[0].rotation.z=e*.9,n.dientes[1].rotation.z=-e*1.18+.2),n.llama&&n.llama.scale.set(1+.12*Math.sin(e*41),1+.22*Math.sin(e*33),1),n.fuego?.forEach((i,s)=>{i.scale.y=.75+.4*Math.sin(e*9+s*2.1),i.position.y=.48*i.scale.y,i.rotation.z=.16*Math.sin(e*7+s)}),n.leds?.forEach((i,s)=>{i.visible=Math.sin(e*(5+s%7)+s*1.9)>-.3}),n.orb?.forEach((i,s)=>{i.rotation.z=e*(3+s*.6)+s}),n.ruedas?.forEach(i=>{i.rotation.x=t*2.9}),n.cola&&(n.cola.rotation.z=.5*Math.sin(e*9))}var ot=Math.PI,ie=(n,e,t,i,s=0)=>(n.position.set(e,t,i),n.rotation.y=s,n),pi=(n,e,t="#ffffff",i=160,s={})=>{let r=Z(new Et(i,i,s.seg??1,s.seg??1),N(t,{mapa:n&&Pt(n),rep:n&&[e,e],r:s.r??1,relieve:n&&1.5,m:s.m??0}));return r.rotation.x=-ot/2,r.castShadow=!1,r};function ap(n,e,t,i=["#6cc23a","#55a831","#86d44a","#4a9630"]){let s=new Ht;s.setAttribute("position",new Ze([-.035,0,0,.035,0,0,-.022,.5,.02,.022,.5,.02,0,1,.09],3)),s.setIndex([0,1,2,1,3,2,2,3,4]),s.setAttribute("normal",new Ze(Array(5).fill([0,1,0]).flat(),3));let r=N("#ffffff",{r:1,dos:!0}),o={value:0};r.onBeforeCompile=c=>{c.uniforms.uT=o,c.vertexShader=`uniform float uT;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float fx=instanceMatrix[3].x,fz=instanceMatrix[3].z;transformed.x+=position.y*position.y*(.22*sin(uT*2.1+fx*.7+fz*.4)+.1*sin(uT*5.+fx*2.));`)};let a=[];for(let c=0;c<e;c++){let u=n()*2*ot,h=Math.sqrt(n())*t,d=Math.cos(u)*h,f=Math.sin(u)*h-2,p=(.16+n()*.26)*(Math.hypot(d,f)<1.6?.5:1);a.push({p:[d,0,f],r:[0,n()*6,0],s:[1,p,1],c:i[n()*i.length|0]})}let l=Zt(s,r,a,!1);return l.userData.viento=o,l.userData.hierba=!0,l}function pv(n,e,t){let i=["#ff5d8f","#ffd23f","#ffffff","#b57bff","#ff8a45"],s=[],r=[];for(let a=0;a<e;a++){let l=n()*2*ot,c=1.8+n()*t,u=Math.cos(l)*c,h=Math.sin(l)*c-1;if(h>1&&Math.abs(u)<3.5)continue;let d=.28+n()*.2;s.push({p:[u,d/2,h],s:[1,d,1]}),r.push({p:[u,d,h],s:.07+n()*.04,c:i[n()*5|0]})}let o=new Y;return o.add(Zt(new De(.012,.012,1,5),N("#3f8a35"),s,!1),Zt(new tn(1,1),N("#ffffff",{r:.8}),r)),o}function lp(n,e,t=0){let i=new pn({color:n,roughness:.16,metalness:.05,clearcoat:.6,envMapIntensity:1.2}),s={value:0},r={value:new xe(e)};i.onBeforeCompile=a=>{a.uniforms.uT=s,a.uniforms.uK=r,a.vertexShader=`uniform float uT;varying float vH;float ola(vec2 p){return .16*sin(p.x*.55+uT*1.1)+.12*sin(p.y*.8-uT*1.5+p.x*.3)+.05*sin(p.x*2.1+p.y*1.7+uT*2.6)+.03*sin(p.y*4.3-uT*3.1);}
`+a.vertexShader.replace("#include <beginnormal_vertex>","float e=.12;float h0=ola(position.xy),hx=ola(position.xy+vec2(e,0.)),hy=ola(position.xy+vec2(0.,e));vec3 objectNormal=normalize(vec3(h0-hx,h0-hy,e));").replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,h0);vH=h0;"),a.fragmentShader=`uniform vec3 uK;varying float vH;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,uK,smoothstep(.1,.34,vH)*.6);`)};let o=Z(new Et(150,150,220,220),i,0,t,-40);return o.rotation.x=-ot/2,o.castShadow=!1,o.userData.viento=s,o}var bs=(n,e,t)=>{let i=-(e+40);return .16*Math.sin(n*.55+t*1.1)+.12*Math.sin(i*.8-t*1.5+n*.3)+.05*Math.sin(n*2.1+i*1.7+t*2.6)};function cp(n,e,t=9,i=45,s=7){let r=new Y;for(let o=0;o<t;o++){let a=-ot*(.08+.84*o/(t-1)),l=11+n()*10,c=Z(new me(1,28,16),N(e[o%e.length],{r:1}),Math.cos(a)*i,-1.5,Math.sin(a)*i);c.scale.set(l,s*(.6+n()*.7),l*.7),c.castShadow=!1,r.add(c)}return r}function mv(n,e,t,i=11,s=42,r=20){let o=new Y;for(let a=0;a<i;a++){let l=-ot*(.04+.92*a/(i-1)),c=r*(.55+n()*.7),u=new _t(c*.62,c,9,7),h=u.attributes.position,d=[],f=new xe(e),p=new xe(t);for(let m=0;m<h.count;m++){let _=h.getY(m)/c+.5,A=1+Math.sin(h.getX(m)*3.1+a)*Math.cos(h.getZ(m)*2.7)*.16;h.setX(m,h.getX(m)*A),h.setZ(m,h.getZ(m)*A);let b=f.clone().lerp(p,_>.52+.08*Math.sin(m*2.3)?1:0);d.push(b.r,b.g,b.b)}u.setAttribute("color",new Ze(d,3)),u.computeVertexNormals();let x=N("#ffffff",{r:1,plano:!0});x.vertexColors=!0;let g=Z(u,x,Math.cos(l)*s,c/2-1.5,Math.sin(l)*s-4);g.castShadow=!1,o.add(g)}return o}function Xo(n,e,t,i,s){let r=new Y,o=7.5,a=4.4,l=7,c=Z(new Et(o,14),N("#ffffff",{mapa:Pt(n),rep:[3,5],r:.7,relieve:1}),0,0,2.2);c.rotation.x=-ot/2;let u=N(e,{r:.95}),h=N(t,{r:.8});return r.add(c,ie(H(o,a,.1,u,0),0,a/2,-3.2),ie(H(.1,a,12,u,0),-o/2,a/2,2.2),ie(H(.1,a,12,u,0),o/2,a/2,2.2),...[[o,.1,0,-3.2],[.1,12,-o/2,2.2],[.1,12,o/2,2.2]].map(([d,f,p,x])=>{let g=ie(H(d,5,f,u,0),p,a+2.5,x);return g.castShadow=!1,g}),ie(H(o,.16,.16,h,.02),0,.08,-3.1),ie(H(.16,.16,12,h,.02),-o/2+.06,.08,2.2),ie(H(.16,.16,12,h,.02),o/2-.06,.08,2.2)),r}function rh(n,e=1.9,t=1.7){let i=new Y,s=new OffscreenCanvas(256,256),r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,256),[a,l]={noche:["#0c1638","#27407a"],atardecer:["#4f5fa8","#ffb27a"],gris:["#8d99a8","#c4ccd5"]}[n.hora]??["#69b7f5","#d5efff"];o.addColorStop(0,a),o.addColorStop(1,l),r.fillStyle=o,r.fillRect(0,0,256,256);let c=an("vent");for(let f=0;f<9;f++){let p=f*30,x=50+c()*110;r.fillStyle=n.noche?"#101a38":"#6f8fb8",r.fillRect(p,256-x,28,x);for(let g=0;g<14;g++)c()<.5&&(r.fillStyle=n.noche?"#ffd27a":"#dcebf8",r.fillRect(p+4+g%3*8,262-x+(g/3|0)*16,5,8))}let u=new un(s);u.colorSpace=Lt;let h=new Xe(new Et(e,t),new sn({map:u})),d=N("#f5f2ea");i.add(h);for(let[f,p,x,g]of[[0,t/2,e+.16,.1],[0,-t/2,e+.3,.12],[-e/2,0,.1,t],[e/2,0,.1,t],[0,0,.06,t],[0,.1,e,.06]])i.add(ie(H(x,g,.12,d,.01),f,p,.03));return i}var up=n=>{let e=new Y,t=N("#ffffff",{mapa:Pt("madera")}),i=["#d9483b","#3b7dd9","#f0b429","#3aa568","#8a56d6","#f2efe6","#e8763a"];for(let s of[-.72,.72])e.add(ie(H(.08,2.5,.38,t,.01),s,1.25,0));e.add(ie(H(1.44,2.5,.04,N("#5b3b22"),0),0,1.25,-.17));for(let s=0;s<5;s++)if(e.add(ie(H(1.44,.06,.38,t,.01),0,.05+s*.6,0)),s<4){let r=-.62;for(;r<.55;){let o=.06+n()*.07,a=.3+n()*.17,l=H(o,a,.26,N(i[n()*7|0]),.01);l.position.set(r+o/2,.08+s*.6+a/2,.02),n()<.12&&(l.rotation.z=.22,r+=.06),e.add(l),r+=o+.008,n()<.1&&(r+=.16)}}return e},oh=n=>{let e=new Y;e.add(ie(Z(new De(.012,.012,1.2),N("#222")),0,.75,0),Z(new De(.12,.42,.32,32,1,!0),N("#e04f38",{dos:!0,r:.5})));let t=Z(new me(.11),N("#fff1c9",{e:"#ffd98a",ei:3}),0,-.08,0);return t.castShadow=!1,e.add(t),e};var gv={pueblo(n,e){if(e.dibujo==="barrio")return Wd(n,e,Wo);let t=new Y,i=[],s=Ks(n);t.add(pi("hierba",40));let r=Z(new Et(7,90),N("#ffffff",{mapa:Pt("adoquin"),rep:[2,26],r:.85,relieve:3}),0,.012,-25);r.rotation.x=-ot/2,t.add(r,s);for(let u of[-1,1])for(let h=-5;h<8;h++)t.add(ie(ih(n),u*(5+n()*.4),0,1.5-h*3.6,-u*ot/2)),h%2&&(h>0&&i.push([u*3.1,3.1,-h*3.6+3]),t.add(ie(Wo(e.noche),u*3.1,0,-h*3.6+3)));for(let u=-3;u<4;u++)t.add(op([-3.7,4.6,-1.5-u*5],[3.7,4.6,-3.5-u*5],n));let o=N("#ffffff",{mapa:Pt("ladrillo"),rep:[1,5],relieve:2}),a=new Y;a.add(ie(H(3,13,3,o,0),0,6.5,0),ie(H(3.4,.4,3.4,N("#d8cdb8"),0),0,10,0),ie(Z(new _t(2.5,4.4,4),N("#2f9c84",{r:.6})),0,15.2,0,ot/4));let l=Tt.reloj();l.scale.setScalar(1.15),l.position.set(0,10.4,1.55),a.add(l),a.position.set(0,0,-29),t.add(a);let c=new Y;for(let[u,h,d]of[[-2.5,-5.5,"#d9483b"],[2.5,-8.5,"#3a9c68"]]){let f=new Y;for(let p of[-.75,.75])f.add(ie(H(.08,2,.08,N("#6d4526"),0),p,1,.4));f.add(ie(H(1.7,.8,.8,N("#ffffff",{mapa:Pt("madera")}),.02),0,.4,0));for(let p=0;p<6;p++){let x=H(.3,.05,1.2,N(p%2?"#ffffff":d),0);x.position.set(-.75+p*.3,2.05,.1),x.rotation.x=.3,f.add(x)}for(let p=0;p<9;p++)f.add(ie(Z(new me(.11,12,10),N(["#ff7a2f","#e0322b","#7ac23f"][p%3])),-.62+p%5*.31,.88,-.15+(p/5|0)*.3));c.add(ie(f,u,0,h,u<0?.7:-.7))}return t.add(c),{g:t,luces:i,nubes:s}},ciudad(n,e){let t=new Y,i=[],s=e.noche?null:Ks(n,7),r=N("#ffffff",{mapa:Pt("asfalto"),rep:[2,24],r:e.clima==="lluvia"?.25:.85}),o=Z(new Et(9,120),r,0,0,-40);o.rotation.x=-ot/2,t.add(pi("baldosa",60,"#b9bfc8"),ie(new Y,0,0,0)),o.position.y=.012,t.add(o);let a=[];for(let c=0;c<26;c++)for(let u of[-1.5,1.5])a.push({p:[u,.02,8-c*3.4]});t.add(Zt(new Rt(.13,.01,1.4),N("#f4f1e2"),a,!1));for(let c of[-1,1]){t.add(ie(H(3,.16,120,N("#c3c8cf",{r:1}),0),c*6,.08,-40));for(let u=-5;u<12;u++)t.add(ie(Ho(n,7+n()*17,e.noche),c*(9.2+n()),0,3-u*5));t.add(ie(Ho(n,16,e.noche),c*2.6,0,34));for(let u=-3;u<6;u++)t.add(ie(Wo(e.noche),c*4.9,.1,1-u*7)),u>=0&&i.push([c*4.9,3.2,1-u*7]),(!e.noche||u%2)&&t.add(ie(Vo(n),c*6.3,.1,-2.5-u*7))}for(let c=0;c<9;c++)t.add(ie(Ho(n,18+n()*24,e.noche),(c-4)*5.5,0,-62-n()*9));let l=[];for(let c=0;c<6;c++){let u=Tt.coche({color:["#e0452f","#f0b429","#3b7dd9","#f4f6fa","#2d3340","#37a868"][c]},n),h=c%2?1:-1;u.rotation.y=h>0?ot:0,u.userData.va={x:h*3,z0:-c*11,v:-h*(5+n()*3)},t.add(u),l.push(u)}return s&&t.add(s),{g:t,luces:i,coches:l,nubes:s}},campo(n,e){let t=new Y,i=Ks(n);t.add(pi("hierba",44),ap(n,14e3,17),pv(n,150,13),cp(n,["#6fae45","#5b9c3f","#83bd52"]),i);for(let r=0;r<16;r++){let o=-ot*n(),a=9+n()*22;t.add(ie(Vo(n),Math.cos(o)*a,0,Math.sin(o)*a-3))}let s=N("#ffffff",{mapa:Pt("madera")});for(let r=0;r<12;r++)if(t.add(ie(H(.13,1,.13,s,.02),-11+r*2,.5,-6)),r<11)for(let o of[.45,.8])t.add(ie(H(2,.11,.06,s,.01),-10+r*2,o,-6));return{g:t,nubes:i,pajaros:9}},bosque(n,e){let t=new Y;t.add(pi("hierba",44,"#9fbf8a"),ap(n,9e3,14,["#4b8f35","#3c7a30","#62a340"]));for(let i=0;i<90;i++){let s=n()*2*ot,r=4.4+n()*24,o=Math.cos(s)*r,a=Math.sin(s)*r-3;if(a>-1.2&&Math.abs(o)<6)continue;let l=n()<.72?nh(n):Vo(n);l.scale.setScalar(1.3+n()*1.4),t.add(ie(l,o,0,a,n()*6))}for(let i=0;i<14;i++){let s=new Y;s.add(ie(Z(new De(.05,.07,.22,10),N("#f3ead8")),0,.11,0),ie(Z(new me(.16,18,10,0,2*ot,0,ot/2),N("#e0322b",{r:.5})),0,.19,0)),t.add(ie(s,(n()-.5)*8,0,-1-n()*6))}for(let i=0;i<9;i++)t.add(ie(Tt.roca({},n),(n()-.5)*14,-.15,-3-n()*9,n()*6));return{g:t,niebla:1.3,pajaros:4,motas:"#fff3b0"}},playa(n){let e=new Y,t=Ks(n,7),i=lp("#1fa3c9","#d9fbff",-.12);i.position.z=-80,e.add(pi("arena",26),i,t),e.children[0].position.z=70;let s=Z(new Et(150,2.2),N("#ffffff",{r:1}),0,.03,-5.6);s.rotation.x=-ot/2,s.material.transparent=!0,s.material.opacity=.75,s.userData.espuma=!0,e.add(s);for(let[o,a,l]of[[-3.4,-2.5,1],[3.9,-3.6,1.2],[-6,-4,1.4],[6.8,-1,1]]){let c=new Y,u=N("#a87a4a",{r:1}),h=0;for(let d=0;d<9;d++)h+=.05*d*.5,c.add(ie(Z(new De(.13,.17,.52,10),u),h,.25+d*.47,0));for(let d=0;d<9;d++){let f=Z(new me(1,14,6),N("#3f9c42",{dos:!0,r:.8}));f.scale.set(1.15,.06,.24);let p=new Y;f.position.x=1,p.add(f),p.position.set(h,4.4,0),p.rotation.set(0,d*2*ot/9,-.42),p.userData.ond=d,c.add(p)}c.scale.setScalar(l),e.add(ie(c,o,0,a,n()*6))}let r=new Y;r.add(ie(Z(new De(.04,.04,2.6),N("#ffffff")),0,1.3,0));for(let o=0;o<8;o++)r.add(ie(Z(new _t(1.4,.6,5,1,!0,o*ot/4,ot/4),N(o%2?"#ffffff":"#ff5a4f",{dos:!0})),0,2.55,0));return e.add(ie(r,2.5,0,-2.2)),{g:e,nubes:t,pajaros:6}},mar(n,e){let t=new Y,i=lp("#0f63a8","#bfe9ff"),s=Ks(n,9),r=new Y;i.position.z+=22,t.add(i,s);for(let o=0;o<7;o++)r.add(ie(H(.42,.16,3,N("#ffffff",{mapa:Pt("madera")}),.04),-1.32+o*.44,0,0));return r.add(ie(H(3.2,.12,.2,N("#6d4526"),.02),0,.12,-1.1),ie(H(3.2,.12,.2,N("#6d4526"),.02),0,.12,1.1)),t.add(r),{g:t,nubes:s,balsa:r,pajaros:5}},submarino(n){let e=new Y;e.add(pi("arena",26,"#7fb7c4"));for(let i=0;i<26;i++){let s=Tt.roca({color:["#53707e","#6a5a7e","#4d6672"][i%3]},n);s.scale.setScalar(.6+n()*2.2);let r=-ot*n(),o=4+n()*20;e.add(ie(s,Math.cos(r)*o,-.2,Math.sin(r)*o-1,n()*6))}for(let i=0;i<60;i++){let s=new Y,r=1+n()*3,o=N(["#2f9c6a","#3fb87a","#c2477f","#e8763a"][n()*4|0],{dos:!0}),a=Z(new me(1,10,10),o,0,r/2,0);a.scale.set(.12,r/2,.05),s.add(a),s.userData.ond=n()*6;let l=n()*2*ot,c=2.2+n()*14;Math.sin(l)*c>2&&Math.abs(Math.cos(l)*c)<3||e.add(ie(s,Math.cos(l)*c,0,Math.sin(l)*c-2,n()*6))}let t=[];for(let i=0;i<16;i++){let s=Tt.pez({color:["#ff8a2b","#ffd23f","#4fc3ff","#ff5d8f"][i%4]});s.scale.setScalar(.35+n()*.5),s.userData.nada={r:2.5+n()*7,y:.6+n()*4,v:.25+n()*.3,f:n()*6},t.push(s),e.add(s)}return{g:e,peces:t,cielo:["#0a4f7a","#1f9fc0"],niebla:3.2,burbujas:!0,luz:"#9fe8ff"}},montana(n){let e=new Y,t=Ks(n,8);e.add(pi(null,1,"#eef4fb",160),mv(n,"#6f7888","#ffffff"),t);for(let i=0;i<40;i++){let s=-ot*n(),r=6+n()*24,o=nh(n);o.scale.setScalar(1+n()),o.children.forEach((a,l)=>{if(l){let c=a.clone();c.material=N("#f4f9ff"),c.scale.set(.82,.5,.82),c.position.y+=.24,o.add(c)}}),e.add(ie(o,Math.cos(s)*r,0,Math.sin(s)*r-3))}for(let i=0;i<9;i++)e.add(ie(Tt.roca({},n),(n()-.5)*15,-.1,-2-n()*9,n()*6));return{g:e,nubes:t,clima:"nieve"}},desierto(n){let e=new Y;e.add(pi("arena",30,"#ffdfae"),cp(n,["#e8b873","#dba75f","#f0c585"],9,38,5));for(let[t,i,s,r]of[[-14,-34,5,8],[-8.5,-38,2.6,11],[11,-40,7,7],[17,-44,3.4,12],[1,-54,9,5]]){let o=new Y,a=0;for(let l=0;l<5;l++){let c=r*(.12+n()*.16),u=s*(1-l*.07)*(.92+n()*.16);o.add(ie(Z(new De(u*.96,u,c,11),N(["#c9743f","#dd9055","#b8632f","#e6a468","#cf7d48"][l],{r:1,plano:!0})),0,a+c/2,0)),a+=c}e.add(ie(o,t,0,i,n()*6))}for(let t=0;t<12;t++){let i=new Y,s=N("#4d8f4a",{r:.9});i.add(ie(Z(new kt(.2,1.5,6,14),s),0,.9,0));for(let r of[-1,1])i.add(ie(Z(new kt(.12,.4,6,12),s),r*.42,1.25+n()*.3,0));e.add(ie(i,(n()<.5?-1:1)*(2.8+n()*11),0,-1-n()*15,n()*6))}return{g:e,luz:"#ffe2b0",motas:"#f0cf95"}},habitacion(n,e){let t=Xo("madera","#8fb7c9","#f5f2ea",n,e),i=N("#ffffff",{mapa:Pt("madera")}),s=oh(e);t.add(ie(rh(e),-1.3,2.3,-3.12),ie(up(n),2.6,0,-2.85),ie(s,0,3.35,-1.2));let r=new Y;r.add(ie(H(1.5,.35,2.3,i,.03),0,.25,0),ie(H(1.4,.25,2.2,N("#f4f1ea"),.1),0,.52,0),ie(H(1.46,.16,1.5,N("#d9534a"),.07),0,.63,.35),ie(H(1,.2,.5,N("#ffffff"),.09),0,.72,-.8),ie(H(1.5,1.1,.1,i,.03),0,.55,-1.15)),t.add(ie(r,-2.75,0,-1.5),ie(Tt.maceta({},n),1.4,0,-2.6));let o=Z(new De(1.3,1.3,.03,48),N("#f0b45a",{r:1}),0,.02,-.2);t.add(o);for(let[a,l,c]of[[.5,2.7,"#ff8a45"],[1.1,2.2,"#3f6fd9"]])t.add(ie(H(.5,.62,.04,N(c),.01),a,l,-3.12));return{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:s}},oficina(n,e){let t=Xo("baldosa","#5b4a9e","#3f3278",n,e),i=oh(e),s=new Y;t.add(ie(rh(e,2.3,1.8),-1.2,2.4,-3.12),ie(up(n),2.7,0,-2.85),ie(i,0,3.35,-1.2));let r=Tt.mesa({});r.scale.x=1.15;let o=Tt.ordenador({texto:e.pantalla});o.scale.setScalar(.72),s.add(r,ie(o,.1,.83,-.15),ie(H(.7,.03,.22,N("#e9ecf1"),.01),0,.85,.25));let a=Tt.taza({color:"#ff7a45"},n);a.scale.setScalar(.22),s.add(ie(a,.85,.83,.15)),t.add(ie(s,.3,0,-2.1),ie(Tt.maceta({},n),-3.1,0,-2.5),ie(Tt.silla({}),-1.3,0,-1.7,.6));let l=Tt.reloj();return l.scale.setScalar(.36),t.add(ie(l,1.1,2.75,-3.1)),{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:i}},aula(n,e){let t=Xo("madera","#f0e2c2","#8a5f38",n,e),i=new Y;i.add(H(4,1.9,.08,N("#8a5f38"),.02),ie(H(3.8,1.7,.1,N("#22543d",{r:1}),.01),0,0,.01),ie(Z(new Et(3.6,1.6),N("#ffffff",{r:1,mapa:ji(e.pantalla??"E = mc\xB2",{fondo:"#22543d",letra:"#f2f5ee",w:720,fuente:"Caveat"})})),0,0,.07)),t.add(ie(i,0,2.3,-3.1));for(let[r,o]of[[-2.4,1],[2.4,1],[-2.4,-.9],[2.4,-.9]]){let a=Tt.mesa({});a.scale.set(.6,.9,.7),t.add(ie(a,r,0,o),ie(Tt.silla({color:"#3f6fd9"}),r,0,o+.75,ot));let l=Tt.libros({},n);l.scale.setScalar(.3),t.add(ie(l,r+.2,.75,o))}let s=Tt.planeta({});return s.scale.setScalar(.32),t.add(ie(s,1.9,.85,-2.5),ie(Tt.mesa({}),2,0,-2.6)),{g:t,dentro:!0,luces:[[0,3.6,0]]}},laboratorio(n,e){let t=Xo("baldosa","#dfe9f0","#7fa3b8",n,e),i=N("#f7fafc",{r:.35});for(let[r,o,a]of[[0,-2.6,0],[-3.1,-.4,ot/2],[3.1,-.4,-ot/2]]){let l=new Y;l.add(ie(H(3.2,.1,.8,i,.02),0,.95,0),ie(H(3.1,.9,.7,N("#a8c3d2"),.02),0,.45,0));for(let c=0;c<6;c++){let u=["#ff4d6d","#3fd98a","#4fa8ff","#ffc53d","#b06bff","#2fe0d0"][c],h=c%2?[[0,0],[.17,0],[.17,.06],[.05,.32],[.05,.46]]:[[0,0],[.09,0],[.09,.5]],d=new Y;d.add(Z(new Bt(h.map(f=>new se(...f)),24),Ge("cristal","#e8f6ff")),ie(Z(new De(c%2?.1:.08,c%2?.155:.08,.16,20),N(u,{e:u,ei:.8})),0,.09,0)),l.add(ie(d,-1.3+c*.5,1,0))}t.add(ie(l,r,0,o,a))}let s=Tt.pantalla({texto:e.pantalla??"H\u2082O",color:"#0f3d4f"});return s.scale.setScalar(.8),t.add(ie(s,0,1.1,-3)),{g:t,dentro:!0,luces:[[0,3.7,0]]}},nubes(n,e){let t=new Y,i=[],s=new xe;for(let o=0;o<5200;o++){let a=n()*7,l=34*n()**.62,c=(o%5?.16+n()*.3:.5+n()*.7)+l*.03,u=Math.cos(a)*l,h=Math.sin(a)*l-6,d=l<3?0:Math.max(0,Math.sin(u*.5+1)*Math.cos(h*.42))*Math.min(2.2,l*.09);i.push({p:[u,d-c*(o%5?.45:.72),h],s:[c*1.25,c*.8,c],c:s.setScalar(.86+n()*.14).clone()})}let r=Zt(new tn(1,3),N("#ffffff",{r:1}),i);return r.userData.adorno=!0,t.add(r),{g:t,pajaros:5}},castillo(n,e){let t=new Y,i=N("#6d7470",{r:.95}),s=N("#4a504e",{r:.95}),r=N("#ffffff",{mapa:Pt("adoquin"),rep:[4,7],r:.55,relieve:2}),o=Z(new Et(14,26),r,0,0,1),a=Z(new Et(2.6,20),N("#2e6b45",{r:1}),0,.012,1.5);o.rotation.x=a.rotation.x=-ot/2,t.add(o,a,ie(H(14,11,.3,s,0),0,5.5,-8.2));for(let p of[-1,1]){t.add(ie(H(.3,11,26,s,0),p*7,5.5,1));for(let x=0;x<5;x++){let g=-6.4+x*3.4;t.add(ie(Z(new De(.42,.48,9,20),i),p*4.3,4.5,g),ie(H(1.3,.5,1.3,i,.04),p*4.3,.25,g),ie(H(1.2,.4,1.2,i,.04),p*4.3,7.6,g))}}let l=new OffscreenCanvas(384,768),c=l.getContext("2d"),u=["#1f8a4c","#2fbf6b","#0f5e38","#8fe3a4","#d8c65a","#176b52"];c.fillStyle="#0b1410",c.fillRect(0,0,384,768),c.beginPath(),c.moveTo(12,768),c.lineTo(12,230),c.quadraticCurveTo(30,70,192,10),c.quadraticCurveTo(354,70,372,230),c.lineTo(372,768),c.closePath(),c.clip();for(let p=0;p<14;p++)for(let x=0;x<7;x++){let g=x*56+p%2*28-28,m=p*56;c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(g+28,m),c.lineTo(g+56,m+28),c.lineTo(g+28,m+56),c.lineTo(g,m+28),c.closePath(),c.fill(),c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(g+56,m+28),c.lineTo(g+84,m+56),c.lineTo(g+56,m+84),c.lineTo(g+28,m+56),c.closePath(),c.fill()}c.strokeStyle="#0b1410",c.lineWidth=5;for(let p=-14;p<21;p++)c.beginPath(),c.moveTo(p*56,0),c.lineTo(p*56+768,768),c.moveTo(p*56+768,0),c.lineTo(p*56,768),c.stroke();c.lineWidth=14,c.beginPath(),c.moveTo(192,0),c.lineTo(192,768),c.moveTo(0,300),c.lineTo(384,300),c.stroke();let h=new un(l);h.colorSpace=Lt;let d=new sn({map:h,transparent:!0});for(let[p,x,g]of[[0,3.4,6.8],[-3.1,1.7,5],[3.1,1.7,5]])t.add(ie(new Xe(new Et(x,g),d),p,1.7+g/2,-8.02));for(let p=0;p<3;p++)t.add(ie(H(5.4-p*.8,.2,3-p*.5,i,.02),0,.1+p*.2,-6));t.add(ie(Tt.trono({}),0,.6,-6.1));let f=[];for(let[p,x]of[[-2.7,-4.3],[2.7,-4.3],[-3.3,.4],[3.3,.4]]){let g=Z(new _t(.13,.42,12),N("#ffb347",{e:"#ff8a2b",ei:3}),p,1.95,x);g.castShadow=!1,t.add(g,ie(Z(new De(.26,.1,.22,16),Ge("metal","#3a3d40")),p,1.68,x),ie(Z(new De(.04,.06,1.6,10),Ge("metal","#3a3d40")),p,.8,x)),f.push([p,2.1,x])}return{g:t,dentro:!0,luces:[[0,4.6,1.5],...f.slice(0,2)],motas:"#d9f5de"}},cocina(n,e){let t=Xo("baldosa","#f7dfb8","#d98a4a",n,e),i=N("#3f8f86",{r:.6}),s=N("#f5efe4",{r:.4});for(let a=0;a<6;a++)t.add(ie(H(1.16,.9,.8,i,.02),-3+a*1.2,.45,-2.7),ie(H(.4,.04,.05,Ge("metal"),.01),-3+a*1.2,.72,-2.28)),(a<2||a>3)&&t.add(ie(H(1.16,1,.5,i,.02),-3+a*1.2,2.9,-2.9));t.add(ie(H(7.3,.1,.9,s,.02),0,.95,-2.68),ie(rh(e,1.9,1.4),0,2.6,-3.12));let r=Tt.mesa({});t.add(ie(r,2.3,0,-.9));for(let a=0;a<6;a++)t.add(ie(Z(new me(.12,16,12),N(["#ff7a2f","#e0322b","#7ac23f"][a%3])),1.9+a%3*.24,.95,-1+(a/3|0)*.24));for(let[a,l]of[[-1.7,"#d9483b"],[-1,"#3f3f48"]])t.add(ie(Z(new De(.24,.22,.28,28),N(l,{m:.5,r:.35})),a,1.14,-2.6));let o=oh(e);return t.add(ie(o,0,3.35,-.9)),{g:t,dentro:!0,luces:[[0,3.1,-.9]],cuelga:o,vapor:[-1.35,1.3,-2.6]}},luna(n){let e=new Y,t=Z(new Et(160,160,120,120),N("#c3c5ca",{mapa:Pt("crateres"),rep:[9,9],r:1,relieve:5})),i=t.geometry.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=Math.hypot(o,a);i.setZ(r,l<5?0:(Math.sin(o*.22)*Math.cos(a*.19)*1.5+Math.sin(o*.6+a*.4)*.3)*Math.min(1,(l-5)/14))}t.geometry.computeVertexNormals(),t.rotation.x=-ot/2;let s=Tt.planeta({});s.scale.setScalar(5.5),e.add(t,ie(s,9,11,-46));for(let r=0;r<16;r++){let o=Tt.roca({color:"#a3a5aa"},n);o.scale.setScalar(.3+n()*1.1),e.add(ie(o,(n()-.5)*24,-.1,-2-n()*18,n()*6))}return{g:e,cielo:["#000004","#05070f"],estrellas:!0,dura:!0,gira:s}},espacio(n){let e=new Y,t=Tt.planeta({});t.scale.setScalar(9),e.add(ie(t,-7,-9,-30));let i=Tt.luna({});i.scale.setScalar(1.6),e.add(ie(i,9,8,-34));for(let s=0;s<26;s++){let r=Tt.roca({color:"#8a7f78"},n);r.scale.setScalar(.15+n()*.6),r.userData.rueda=.2+n(),e.add(ie(r,(n()-.5)*26,(n()-.3)*12,-5-n()*22))}return{g:e,cielo:["#02030b","#0a0f2c"],estrellas:!0,aire:!0,gira:t,dura:!0}},datos(n){let e=new Y;e.add(pi(null,1,"#0a1022",160,{r:.3,m:.4}));let t=new Ao(120,80,"#2fd6ff","#164a86");t.position.y=.01,t.material.transparent=!0,t.material.opacity=.7,e.add(t);let i=[],s=[];for(let r=0;r<170;r++){let o=n()*2*ot,a=5+n()*26,l=Math.cos(o)*a,c=Math.sin(o)*a-5;if(c>-1&&Math.abs(l)<5)continue;let u=.6+n()*n()*7;i.push({p:[l,u/2,c],s:[.9+n(),u,.9+n()]}),s.push({p:[l,u+.03,c],s:[.8,.05,.8],c:["#28e0ff","#7a5cff","#ff4fb0"][n()*3|0]})}return e.add(Zt(new Rt(1,1,1),N("#152244",{r:.35,m:.5}),i),Zt(new Rt(1,1,1),new sn({color:"#ffffff",toneMapped:!1}),s,!1)),{g:e,cielo:["#050716","#1b1550"],niebla:1.4,motas:"#5fe6ff",paquetes:26,luces:[[-3,3,-2],[3,3,-4]],colorLuz:["#28e0ff","#ff4fb0"]}},estadio(n,e){let t=new Y,i=[],s=N("#f4f7f2",{r:1}),r=(f,p,x,g)=>{let m=H(f,.012,p,s,0);m.castShadow=!1,t.add(ie(m,x,.012,g))};t.add(pi("hierba",40,"#cfe8c4"));for(let f=0;f<16;f+=2){let p=Z(new Et(36,3.4),N("#8fd05f",{mapa:Pt("hierba"),rep:[9,1],r:1}),0,.006,12-f*3.4);p.rotation.x=-ot/2,p.castShadow=!1,t.add(p)}r(.12,46,-17,-15),r(.12,46,17,-15),r(34,.12,0,-37),r(34,.12,0,-12),r(.12,8,-8,-33),r(.12,8,8,-33),r(16,.12,0,-29);let o=Z(new hs(4.4,4.52,64),s,0,.014,-12);o.rotation.x=-ot/2,o.castShadow=!1,t.add(o);let a=Tt.porteria({});a.scale.setScalar(1.5),t.add(ie(a,0,0,-37));let l=N("#5d6678",{r:1}),c=[],u=["#e0452f","#f0b429","#f4f6fa","#3b7dd9","#e8e2d2","#c23b5a","#2d3340"],h=(f,p,x,g)=>{let m=new Y;for(let b=0;b<9;b++)m.add(ie(H(g,.8,1.3,l,0),0,1.3+b*.8,-b*1.3));t.add(ie(m,f,0,p,x));let _=Math.cos(x),A=Math.sin(x);for(let b=0;b<9;b++)for(let w=-g/2+.4;w<g/2;w+=.75){if(n()<.1)continue;let y=-b*1.3+.1,v=w+n()*.2;c.push({p:[f+v*_+y*A,2.05+b*.8+n()*.12,p-v*A+y*_],r:[0,x,0],c:u[n()*u.length|0]})}};h(0,-42,0,46),h(-22,-15,ot/2,48),h(22,-15,-ot/2,48),t.add(Zt(new kt(.24,.42,3,8),N("#ffffff",{r:1}),c,!1),Zt(new me(.17,8,6),N("#ffffff",{r:1}),c.map(f=>({...f,p:[f.p[0],f.p[1]+.55,f.p[2]],c:["#f2c9a0","#a86b43","#7a4a2c","#ffd9b8"][n()*4|0]})),!1));let d=["#2f6fd0","#e8663d","#22a06b","#f0b429"];for(let f=0;f<12;f++)t.add(ie(H(3.6,.8,.12,N(d[f%4],{r:.5}),.02),-20.5+f*3.7,.42,-39.6));for(let[f,p]of[[-27,-46],[27,-46],[-29,2],[29,2]]){let x=new Y;x.add(ie(H(.5,16,.5,N("#aab2bf",{m:.5,r:.4}),.02),0,8,0),ie(H(4.6,2.4,.4,N("#39404d"),.03),0,16.6,0));for(let g=0;g<8;g++)x.add(ie(H(.8,.8,.1,N("#ffffff",{e:"#fff6dc",ei:e.noche?4:1.2}),.02),-1.65+g%4*1.1,16.1+(g>>2),.26));x.rotation.y=Math.atan2(-f,-12-p),x.position.set(f,0,p),t.add(x)}return i.push([-5,6,3],[5,6,3],[0,7,-9]),{g:t,luces:i,nubes:null}},cancha(n,e){let t=new Y,i=N("#f4f1e8",{r:.6}),s=(y,v,M,R)=>{let S=H(y,.008,v,i,0);S.castShadow=!1,t.add(ie(S,M,.012,R))},r=(y,v,M,R=0,S=2*ot)=>{let T=Z(new hs(y-.04,y+.04,72,1,R,S),i,v,.014,M);T.rotation.x=-ot/2,T.castShadow=!1,t.add(T)};t.add(pi(null,1,"#191c28"));let o=["#c98f52","#bd834a","#d39a5c","#b77d45"],a=[];for(let y=-31;y<=31;y++)for(let v=-10.5+n()*1.6;v<12;v+=2.6)a.push({p:[y*.24,.002,v],s:[.232,.004,2.57],c:o[n()*o.length|0]});t.add(Zt(new Rt(1,1,1),N("#ffffff",{r:.28}),a,!1));let l=Z(new Et(3.6,4.6),N("#24408f",{r:.35}),0,.008,-6.2);l.rotation.x=-ot/2,l.castShadow=!1,t.add(l),s(.08,4.6,-1.8,-6.2),s(.08,4.6,1.8,-6.2),s(3.68,.08,0,-3.9),s(15,.08,0,-8.5),s(.08,21,-7.4,1.8),s(.08,21,7.4,1.8),s(14.8,.08,0,5.2),r(1.8,0,-3.9),r(6,0,-8.2,ot,ot),r(1.8,0,5.2);let c=N("#2a3350",{m:.5,r:.4}),u=N("#ee5a1c",{r:.35}),h=N("#f4f4f4",{r:.9}),d=3.05,f=-7.2;t.add(ie(H(.24,3.3,.24,c,.04),0,1.65,f-.85),ie(H(.16,.16,.8,c,.03),0,3.3,f-.48),ie(H(.5,1.1,.5,N("#1c3f94",{r:.7}),.08),0,.55,f-.85));let p=ie(H(1.9,1.15,.05,new pn({color:"#dbeaff",roughness:.08,transparent:!0,opacity:.22,depthWrite:!1}),.01),0,d+.4,f-.08);p.castShadow=!1,t.add(p);for(let[y,v,M,R]of[[1.9,.07,0,.975],[1.9,.07,0,-.175],[.07,1.15,-.915,.4],[.07,1.15,.915,.4],[.66,.05,0,.5],[.66,.05,0,.06],[.05,.46,-.31,.28],[.05,.46,.31,.28]])t.add(ie(H(y,v,.04,i,.008),M,d+R,f-.04));let x=Z(new Je(.32,.028,10,48),u,0,d,f+.34);x.rotation.x=ot/2,t.add(x,ie(H(.14,.06,.12,u,.02),0,d-.01,f));let g=(y,v)=>{let M=v.clone().sub(y),R=Z(new De(.007,.007,M.length(),4),h);R.position.copy(y).add(v).multiplyScalar(.5),R.quaternion.setFromUnitVectors(new O(0,1,0),M.normalize()),t.add(R)};for(let y=0;y<12;y++)for(let v of[-1,1]){let M=R=>{let S=(y+v*R*.55)/12*2*ot,T=.31-R*.055;return new O(Math.cos(S)*T,d-R*.22,f+.34+Math.sin(S)*T)};for(let R=0;R<2;R++)g(M(R),M(R+1))}let m=N("#252a3b",{r:1}),_=[],A=["#a9413a","#c99a3a","#c4cad8","#3f66a8","#a39684","#8a3d5c","#343a4e"],b=(y,v,M,R)=>{let S=Math.cos(M),T=Math.sin(M),P=new Y;for(let C=0;C<10;C++)P.add(ie(H(R,.7,1.1,m,0),0,.35+C*.6,-C*1.05));t.add(ie(P,y,0,v,M));for(let C=0;C<10;C++)for(let U=-R/2+.3;U<R/2;U+=.66){if(n()<.08)continue;let L=-C*1.05+.1,F=U+n()*.2;_.push({p:[y+F*S+L*T,.98+C*.6+n()*.1,v-F*T+L*S],r:[0,M,0],c:A[n()*A.length|0]})}};b(0,-12.6,0,28),b(-10,-1,ot/2,22),b(10,-1,-ot/2,22),t.add(Zt(new kt(.21,.34,3,8),N("#ffffff",{r:1}),_,!1),Zt(new me(.15,8,6),N("#ffffff",{r:1}),_.map(y=>({...y,p:[y.p[0],y.p[1]+.46,y.p[2]],c:["#e8bd96","#a86b43","#7a4a2c","#f0cdae"][n()*4|0]})),!1));let w=["#1c3f94","#c9252c","#1f7a52","#d08a1e"];for(let y=0;y<8;y++)t.add(ie(H(1.9,.6,.1,N(w[y%4],{r:.5}),.02),-7+y*2,.3,-11.4));for(let y=0;y<7;y++)t.add(ie(H(.8,.25,.1,N("#ffffff",{e:"#fff1cf",ei:4}),.02),-7.2+y*2.4,7.8,-11));return{g:t,cielo:["#070912","#161b30"],luces:[[-3,5,2.5],[3,5,2],[0,5.5,-5]],colorLuz:["#ffe8c4","#fff4e0","#c4d6ff"],nubes:null}},ring(n,e){let t=new Y,i=4.3,s=N("#dfe6ee",{r:.95}),r=N("#1c3f94",{r:.7}),o=N("#c9252c",{r:.7}),a=N("#f3f5f8",{r:.6}),l=N("#10131d",{r:1});t.add(ie(H(i*2+.5,.1,i*2+.5,s,.02),0,-.05,0),ie(H(i*2+.5,1.1,i*2+.5,r,.02),0,-.66,0));let c=pi(null,1,"#1a1f30");c.position.y=-1.2,t.add(c);let u=(x,g,m)=>{let _=Z(x,N(g,{r:1}),0,m,0);_.rotation.x=-ot/2,_.castShadow=!1,t.add(_)};u(new Ti(1.95,64),"#c9d6ea",.004),u(new hs(1.95,2.07,64),"#c9252c",.006),u(new hs(2.2,2.26,64),"#1c3f94",.006);for(let[x,g,m]of[[-i,-i,o],[i,-i,r],[-i,i,a],[i,i,a]])t.add(ie(Z(new De(.07,.07,1.75,16),N("#3a4150",{m:.6,r:.35})),x,.85,g),ie(H(.24,1.15,.24,m,.06),x*.975,.82,g*.975));for(let[x,g]of[.45,.8,1.15,1.5].entries())for(let[m,_,A]of[[0,-i,0],[-i,0,ot/2],[i,0,ot/2]]){let b=Z(new De(.028,.028,i*2,10),[o,a,r,a][x]);b.rotation.set(0,A,ot/2,"YXZ"),b.position.set(m,g,_),t.add(b)}let h=[],d=["#8a3a35","#b98a35","#aab0c0","#3b5d99","#8f8674","#7c3550","#262b3a"],f=(x,g,m,_)=>{let A=Math.cos(m),b=Math.sin(m),w=new Y;for(let y=0;y<11;y++)w.add(ie(H(_,.75,1.1,l,0),0,-1+y*.62,-y*1.05));t.add(ie(w,x,0,g,m));for(let y=0;y<11;y++)for(let v=-_/2;v<_/2;v+=.62){if(n()<.06)continue;let M=-y*1.05,R=v+n()*.2;h.push({p:[x+R*A+M*b,-.28+y*.62+n()*.12,g-R*b+M*A],r:[0,m,0],c:d[n()*d.length|0]})}};f(0,-7.6,0,30),f(-8.4,0,ot/2,26),f(8.4,0,-ot/2,26),t.add(Zt(new kt(.22,.4,3,8),N("#ffffff",{r:1}),h,!1),Zt(new me(.155,8,6),N("#ffffff",{r:1}),h.map(x=>({...x,p:[x.p[0],x.p[1]+.5,x.p[2]],c:["#c79a74","#8a5736","#5f3a22","#d6b08e"][n()*4|0]})),!1));let p=Z(new Et(14,1),N("#ffffff",{r:.8,mapa:ji(e.pantalla??"\u2605  BOX  \u2605  BOX  \u2605",{fondo:"#141d3d",letra:"#ffd34d",w:1400})}),0,4.1,-11.6);p.castShadow=!1,t.add(p);for(let x=0;x<6;x++){let g=new Y;g.add(H(.9,.5,.3,l,.04),ie(H(.75,.36,.06,N("#ffffff",{e:"#fff1cf",ei:4}),.02),0,0,.17)),g.rotation.x=.6,g.position.set(-6.2+x*2.5,7.4,-7.5),t.add(g)}return{g:t,cielo:["#04050c","#10142a"],luces:[[-2.6,4.6,3.2],[2.8,4.8,2.6],[0,5.2,-3]],colorLuz:["#ffe2b0","#fff0d8","#9fc0ff"],nubes:null}},estudio(n,e){let t=new Y,i=new xe(e.color??["#2b3a67","#5b2a6e","#0f5a5a","#8a3b2a"][e.semilla%4]),s=[];for(let h=0;h<=20;h++){let d=h/20*ot/2;s.push([Math.sin(d)*5,5-Math.cos(d)*5])}new Wt().moveTo(14,0);let o=new Ht,a=[],l=[],c=[[22,0],[0,0],...s.map(([h,d])=>[-h-3,d]),[-8,30]];c.forEach(([h,d])=>a.push(-40,d,h,40,d,h));for(let h=0;h<c.length-1;h++)l.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);o.setAttribute("position",new Ze(a,3)),o.setIndex(l),o.computeVertexNormals();let u=Z(o,N(i,{r:1,dos:!0}));return u.castShadow=!1,t.add(u),{g:t,cielo:["#"+i.clone().multiplyScalar(.5).getHexString(),"#"+i.getHexString()],estudio:!0}}},hp=(n,e,t)=>gv[n](e,t);var Qs=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),kr="Montserrat, sans-serif",Vr="#ffd23f",ah=(n,e)=>{let[t,i]=n.toFixed(e).split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,".")+(i?","+i:"")};function fp(n,e,t,i,s,r,o,a){let l=Math.min(e,t)/1080,c=f=>{let p=f.clone().project(a);return p.z<1&&Math.abs(p.x)<1.15&&Math.abs(p.y)<1.15?[(p.x*.5+.5)*e,(.5-p.y*.5)*t]:null},u=[];n.save(),n.textBaseline="middle",n.lineJoin="round";for(let f of o.cosas){for(let p of f.g.marcas??[])u.push({...p,de:p.de(s),hasta:p.hasta?.(s)??s+1,radio:p.foco&&p.foco*f.o.tam});f.o.etiqueta&&u.push({texto:f.o.etiqueta,de:(f.o.cuando??.08+f.i*.16)+.25,hasta:s+1,encima:1,en:()=>f.w.position.clone().add(new O(0,f.alto*1.04,0))})}for(let f of u){if(!f.radio||i<f.de||i>f.de+f.dura)continue;let p=f.en(),x=c(p);if(!x)continue;let g=new O().setFromMatrixColumn(a.matrixWorld,0),m=c(p.clone().addScaledVector(g,f.radio))??x,_=Math.max(30*l,Math.abs(m[0]-x[0])),A=(i-f.de)/f.dura;n.globalAlpha=Qs((1-A)*2),n.strokeStyle=Vr,n.lineWidth=6*l,n.beginPath(),n.arc(...x,_*(1.7-.7*(1-(1-A)**4)),0,7),n.stroke()}let h=[],d=(e<t?40:34)*l;for(let f of u){if(!f.texto||i<f.de||i>f.hasta)continue;let p=f.en(),x=c(p);if(!x)continue;let g=Qs((i-f.de)/.22),m=1-(1-g)**3;n.font=`800 ${d}px ${kr}`;let _=n.measureText(f.texto).width+d*1.1,A=d*1.6,b=x[0],w=x[1]-(f.encima?d*1.6:0);if(f.lado){let y=new O().setFromMatrixColumn(a.matrixWorld,0);b=(c(p.clone().addScaledVector(y,f.lado*f.aparte))??x)[0]+f.lado*(_/2+34*l)}b=Qs(b,_/2+26*l,e-_/2-26*l);for(let y=0;y<6;y++){let v=h.find(M=>Math.abs(M[0]-b)<(M[2]+_)/2+8*l&&Math.abs(M[1]-w)<A+6*l);if(!v)break;w=v[1]-A-10*l}h.push([b,w,_]),n.globalAlpha=Qs(g*1.6),(f.lado||f.encima)&&(n.strokeStyle="#fff",n.lineWidth=4*l,n.beginPath(),n.moveTo(...x),n.lineTo(x[0]+(b-x[0])*m,x[1]+(w-x[1])*m),n.stroke(),n.fillStyle=Vr,n.beginPath(),n.arc(...x,8*l,0,7),n.fill()),n.save(),n.translate(b,e<t&&w>t*.67&&w<t*.79?t*.8:w),n.scale(.7+.3*m,.7+.3*m),n.fillStyle="rgba(13,16,28,.9)",n.beginPath(),n.roundRect(-_/2,-A/2,_,A,A*.28),n.fill(),n.strokeStyle=Vr,n.lineWidth=3*l,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.fillText(f.texto,0,d*.06),n.restore()}if(n.globalAlpha=1,r.progreso){let[f,p]=r.progreso,x=e*.08,g=e*.84,m=t*(e<t?.052:.035),_=10*l;n.fillStyle="rgba(255,255,255,.3)",n.beginPath(),n.roundRect(x,m,g,_,_/2),n.fill(),n.fillStyle=Vr,n.beginPath(),n.roundRect(x,m,Math.max(_,g*(f+(p-f)*Qs(i/s))),_,_/2),n.fill()}if(r.contador?.suya){let{de:f,a:p,unidad:x}=r.contador,g=Qs(i/s/.8),m=f+(p-f)*(1-(1-g)**2),_=(e<t?120:92)*l,A=t*(e<t?.098:.09),b=ah(m,r.contador.dec??0),w=ah(p,r.contador.dec??0);n.textAlign="left",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=20*l,n.font=`800 ${_}px ${kr}`;let y=n.measureText(w).width,v=x?16*l:0;n.font=`800 ${_*.5}px ${kr}`;let M=e/2-(y+v+(x?n.measureText(x).width:0))/2;x&&(n.fillStyle=Vr,n.fillText(x,M+y+v,A+_*.14)),n.textAlign="right",n.font=`800 ${_}px ${kr}`,n.fillStyle="#fff",n.fillText(b,M+y,A)}else if(r.contador){let{de:f,a:p,unidad:x}=r.contador,g=f+(p-f)*Qs(i/s),m=(e<t?78:64)*l,_=t*(e<t?.092:.085);n.textAlign="right",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=18*l;let A=e*.92;x&&(n.font=`800 ${m*.5}px ${kr}`,n.fillStyle=Vr,n.fillText(x,A,_+m*.14),A-=n.measureText(x).width+10*l),n.font=`800 ${m}px ${kr}`,n.fillStyle="#fff",n.fillText(ah(g,r.contador.dec??0),A,_)}n.restore()}var dp=Math.PI,pp={campo:"#3f8f35",bosque:"#2c6b3a",pueblo:"#4a8f3c",playa:"#3a9a58",ciudad:"#3c7d45",habitacion:"#3f8a4c",oficina:"#3f8a4c",submarino:"#1f8f72"},mp={desierto:"#b9793f",luna:"#8d9097",montana:"#7f8ea3"},xv=(n,e)=>{let t=new Wt;t.moveTo(0,0),t.quadraticCurveTo(e,n*.45,0,n),t.quadraticCurveTo(-e,n*.45,0,0);let i=new ci(t,10),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setZ(r,.35*s.getY(r)**2/n-Math.abs(s.getX(r))*.4);return i.computeVertexNormals(),i};function gp(n){if(n.encima||n.gris||n.dibujo==="barrio"&&!["campo","bosque"].includes(n.lugar)||n.semilla%3===2)return null;let e=an("cerca"+n.lugar+n.semilla),t=new Y,i=[],s=n.semilla%2?1:-1,r=(a,l,c=1)=>{let u=new Y;return u.userData.en=[a,l,c],t.add(u),i.push(u),u};if(pp[n.lugar])for(let a of[s,-s]){let l=r(a*1.02,-1.06,a===s?1:.7),c=7;for(let u=0;u<c;u++){let h=new xe(pp[n.lugar]).multiplyScalar(.6+.5*e()),d=Z(xv(.5+.35*e(),.1+.05*e()),N(h,{dos:!0,r:.7}));d.rotation.set(-.2+.5*e(),.6*(e()-.5),(u/(c-1)-.5)*2.1+a*.25),l.add(d)}}else if(mp[n.lugar])for(let a of[s,-s]){let l=r(a*1.05,-1.1,a===s?1:.6);for(let c=0;c<3;c++){let u=Z(new Ns(.2+.13*e(),0),N(new xe(mp[n.lugar]).multiplyScalar(.6+.3*e()),{r:1,plano:!0}),(c-1)*.22,.04*c,-.1*c);u.rotation.set(e()*3,e()*3,e()*3),l.add(u)}}else if(n.lugar==="estadio"||n.lugar==="cancha")for(let a of[-1,1]){let l=r(a*.82,-1.12),c=N(["#7a1f2b","#1f3a7a"][a>0?1:0]),u=N(["#8a5a3c","#d9a077"][a>0?1:0]),h=Z(new kt(.2,.2,6,16),c,0,-.1,0);h.scale.set(1.25,1,.8),l.add(h,Z(new me(.13,20,16),u,0,.24,0),Z(new me(.137,20,16,0,7,0,1.7),N("#2a1c16"),0,.255,.005))}else if(n.lugar==="ring"){let a=r(0,-.9),l=Z(new De(.045,.045,6,16),N("#c5252f",{r:.5}));l.rotation.z=dp/2+s*.035,a.add(l)}else return null;t.traverse(a=>{a.castShadow=a.receiveShadow=!1,a.frustumCulled=!1,a.userData.hecho=!0});let o=new O;return{g:t,pon(a,l){let u=Math.tan(a.fov*dp/360)*.8,h=u*a.aspect;a.updateMatrixWorld(),t.position.copy(a.position),t.quaternion.copy(a.quaternion),i.forEach((d,f)=>{let[p,x,g]=d.userData.en;o.set(p*h,x*u,-.8),d.position.copy(o),d.scale.setScalar(g*u*.95),d.rotation.z=.035*Math.sin(l*1.1+f*2)})}}}var ni=Math.sin,Hr=Math.cos,ns=Math.PI,_p=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ei=n=>1-(1-_p(n))**3,ti=n=>{let e=ni(n*127.1)*43758.5453;return e-Math.floor(e)},xp={golpe:[.06,.4,.34],radiografia:[.1,1.2,.1],ko:[.1,.85,.38],cristal:[.05,.25,.4]},vp={golpe:.2,radiografia:.34,ko:.1,cristal:0};function yp(n){let e=n.pasa.filter(r=>xp[r.que]).sort((r,o)=>r.cuando-o.cuando).map(r=>({...r})),t=n.quien,i=t.map((r,o)=>o).filter(r=>t[r].hace==="boxea");e.forEach((r,o)=>{let a=r.a?t.findIndex(f=>f.nombre===r.a):-1;r.v=r.que==="cristal"?-1:a>=0?a:i.length?i.at(-1):t.length-1,r.de=r.que==="cristal"?i[0]??(t.length?0:-1):i.find(f=>f!==r.v)??-1;let l=(e[o+1]?.cuando??1e9)-r.cuando,c=r.cuando-(e[o-1]?.cuando??-1e9),[u,h,d]=xp[r.que];r.h=Math.min(u,l*.15),r.l=l<.7?0:Math.min(h,l-.3),r.k=d,r.fuerte=c>.4});let s=r=>e.reduce((o,a)=>{let l=r-a.cuando;return l<=0?o:o-Math.min(l,a.h)-(1-a.k)*_p(l-a.h,0,a.l)},r);for(let r of e)r.c=s(r.cuando);return{L:e,tm:s}}function bp(n,e,{p:t,a:i},s,r,o){for(let a of n.L){let l=e-a.cuando,c=s(a);if(a.que==="cristal"){let u=r(a),h=Ei((l+.3)/.3)*(1-Ei((l-1)/.3));if(u&&h>0&&(t.lerp(u,h),i.lerp(c,h)),l>0){let d=.3*Math.exp(-l*5);i.y+=d*1.6,t.z+=d*.4}}else{let u=a.que==="radiografia"?vp.radiografia*Ei((l+.16)/.16)*(1-Ei((l-a.h-a.l)/.35)):l>0?vp[a.que]*(a.fuerte?1:.5)*Math.exp(-l*2.4):-.05*Ei((l+.2)/.2);u&&(t.lerp(c,u),i.lerp(c,Math.max(0,u)*1.1))}if(a.que==="ko"&&l>.35){let u=o(a).sub(i).multiplyScalar(.6*Ei((l-.35)/1.1));i.add(u),t.add(u.setY(u.y*.3))}if(l>0&&l<.7){let u=(a.fuerte?.13:.07)*Math.exp(-l*8);t.x+=u*ni(l*97),t.y+=u*ni(l*121+1),i.x+=u*.8*ni(l*88+2),i.y+=u*.8*ni(l*109)}}}function Mp(n,e){let t=0,i=0;for(let s of n.L){let r=e-s.cuando;s.fuerte&&r>=0&&r<.085&&(t=r<.04?2:1),s.que==="radiografia"&&(i=Math.max(i,Ei((r+.05)/.05)*(1-Ei((r-s.h-s.l)/.15))))}return{impacto:t,rayos:i}}function Sp(n,e){let t=v=>{let M=new sn({color:v,depthWrite:!1,transparent:!0,toneMapped:!1});return M.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 ce=vec4(mvPosition.xyz*(1.-.24/length(mvPosition.xyz)),1.);ce=projectionMatrix*ce;gl_Position.z=ce.z/ce.w*gl_Position.w;`)},M.customProgramCacheKey=()=>"hueso",M},i=t("#f3fbff"),s=t("#0d3f9e"),r=[],o=(v,M,R,S,T,P,C=i,U=6)=>{let L=new Xe(M,C);return L.position.set(R,S,T),P&&L.scale.set(...P),L.renderOrder=U,L.visible=!1,L.userData.hecho=L.userData.adorno=L.userData.hueso=!0,v.add(L),r.push(L),L},[a,l,c]=e?.cab??[.27,.27,.25],u=e?l*.96:.28,h=e?.hy??.6,d=e?.sb??.44,f=e?.sp??.17,p=e?.brazo??[.33,.31,.1,.1],x=e?.pierna??[.37,.32,.12,.12],g=new me(1,20,14),m=Math.min(.034,p[3]*.75);o(n.cab,g,0,u+l*.14,-c*.08,[a*.84,l*.78,c*.86]),o(n.cab,new Rt(1,1,1),0,u-l*.58,c*.22,[a*.92,l*.42,c*.8]);for(let v of[-1,1])o(n.cab,g,v*a*.36,u+l*.06,c*.62,[a*.23,l*.19,c*.2],s,7);o(n.cab,g,0,u-l*.2,c*.72,[a*.1,l*.13,c*.1],s,7);for(let v=-2;v<=2;v++)o(n.cab,new Rt(1,1,1),v*a*.16,u-l*.52,c*.64,[a*.03,l*.22,c*.06],s,7);let _=8;for(let v=0;v<_;v++)o(n.tr,new De(.03,.034,h/_*.72,10),0,h*(v+.5)/_,-.03);let A=[];for(let v=0;v<6;v++){let M=d*(.5+.22*ni((v+1)/6*ns)),R=o(n.tr,new Je(M,.0125,6,26,ns*1.82),0,h*(.42+v*.085),.005,[1,.62,1]);R.rotation.set(ns/2+.18,0,ns*.59),A.push(R)}let b=(v,M,R,S=0,T=m)=>{o(v,new kt(T*.62,M*.78,4,10),S,R-M/2,0);for(let P of[0,-M])o(v,g,S,R+P*.92-M*.04,0,[T*1.05,T*.95,T*1.05])};for(let v of[-1,1]){let M=o(n.tr,new kt(.016,d*.8,4,8),v*d*.5,h+.01,.04);M.rotation.z=ns/2+v*.12;let R=o(n.cad,new Je(f*.62,.026,8,20),v*f*.62,.02,0,[1,.85,1]);R.rotation.y=v*.5}n.bra.forEach(v=>{b(v,p[0],0,0,m*1.1),b(v.b,p[1],0,-m*.5,m*.72),b(v.b,p[1],0,m*.6,m*.72),o(v.b,g,0,-p[1]-.05,0,[m*1.7,m*2.1,m*1.3])}),n.pie.forEach(v=>{b(v,x[0],0,0,m*1.45),b(v.b,x[1],0,-m*.3,m*1.15),o(v.b,g,0,-x[1]-.03,.06,[m*1.4,m,m*3.2])});let w=t("#ff3a2f"),y={cabeza:r.slice(0,2),cuerpo:A.slice(0,4)};return(v,M,R)=>{for(let S of r)S.visible=v;for(let[S,T]of Object.entries(y))for(let P of T)P.material=v&&S===M?w:i;w.color.set("#ff3a2f").lerp(new xe("#ffffff"),.35+.35*ni(R*16))}}function Tp(n,e,t,i,s,r,o){let a=Math.min(e,t*.7);for(let l of s.L){let c=i-l.cuando;if(c<0||c>1.6)continue;let u=r(l);if(!u)continue;let h=u[0]*e,d=u[1]*t,f=Math.round(l.cuando*100)+3,p=l.fuerte?1:.6;if(n.save(),n.lineJoin=n.lineCap="round",c<.24){let x=1-c/.24;n.fillStyle=`rgba(255,255,255,${.5*x*p})`,n.beginPath();let g=34,m=Math.floor(i*24);for(let _=0;_<g;_++){let A=_/g*2*ns+ti(f+_+m)*.16,b=.008+.03*ti(_*3+m),w=a*(.3+.3*ti(_*7+m));n.moveTo(h+Hr(A)*w,d+ni(A)*w),n.lineTo(h+Hr(A-b)*(e+t),d+ni(A-b)*(e+t)),n.lineTo(h+Hr(A+b)*(e+t),d+ni(A+b)*(e+t))}n.fill()}if(l.fuerte&&c>.08&&c<.2&&(n.fillStyle=`rgba(255,250,238,${.5*(1-(c-.08)/.12)})`,n.fillRect(0,0,e,t)),c<.42){let x=a*(.05+.3*Ei(c/.42)),g=1-c/.42;n.strokeStyle=`rgba(255,255,255,${g})`,n.lineWidth=a*.014*g+1,n.beginPath(),n.arc(h,d,x,0,7),n.stroke()}if(c<.62)for(let x=0;x<13;x++){let g=-ns*ti(f+x*5)*1.1+.15,m=a*(.35+.75*ti(f+x*9)),_=h+Hr(g)*m*c,A=d+ni(g)*m*c+a*1.3*c*c,b=a*(.004+.009*ti(x+f))*(1-c/.62);n.fillStyle=o?"#fff":"#d9f1ff",n.beginPath(),n.arc(_,A,Math.max(.1,b),0,7),n.fill()}if(c<.3&&l.que!=="cristal"){let x=a*(l.fuerte?.15:.1)*(c<.05?.6+8*c:1-.7*Ei((c-.05)/.25)),g=(m,_=11)=>{n.beginPath();for(let A=0;A<_*2;A++){let b=A/_*ns+f+c*2,w=x*m*(A%2?.42:.8+.35*ti(f+A));n[A?"lineTo":"moveTo"](h+Hr(b)*w,d+ni(b)*w)}n.closePath()};g(1),n.lineWidth=a*.012,n.strokeStyle="#1c0f08",n.stroke(),n.fillStyle=o?"#fff":"#ffb800",n.fill(),g(.72),n.fillStyle=o?"#fff":"#fff27a",n.fill(),g(.4),n.fillStyle="#fff",n.fill()}if(l.que==="cristal"&&c<1.25){let x=c<1?1:1-(c-1)/.25,g=[];for(let m=0;m<15;m++){let _=m/15*2*ns+ti(f+m)*.3,A=a*.02,b=[[h,d]],w=(e+t)*(.22+.5*ti(f+m*4));for(;A<w*Ei((c+.03)/.07);)A+=a*(.05+.09*ti(f+A+m)),_+=(ti(f+A*3+m)-.5)*.2,b.push([h+Hr(_)*A,d+ni(_)*A]);g.push(b)}for(let[m,_]of[[`rgba(10,14,24,${.55*x})`,5],[`rgba(255,255,255,${.95*x})`,2]]){n.strokeStyle=m,n.lineWidth=Math.max(1,a/1080*_*1.6),n.beginPath();for(let A of g)A.forEach((b,w)=>n[w?"lineTo":"moveTo"](...b));for(let A=1;A<5;A++)g.forEach((b,w)=>{let y=b[A],v=g[(w+1)%g.length][A];y&&v&&ti(f+w*3+A)>.28&&(n.moveTo(...y),n.lineTo(...v))});n.stroke()}n.fillStyle=`rgba(255,255,255,${.35*x})`;for(let m=0;m<9;m++){let _=g[m][1+m%3],A=g[(m+1)%15][1+m%3];_&&A&&(n.beginPath(),n.moveTo(h,d),n.lineTo(..._),n.lineTo(...A),ti(m+f)>.6&&n.fill())}}n.restore()}}var is=Math.PI,et=Math.sin,Wn=Math.cos,Gi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),qo=n=>(n=Gi(n),n*n*(3-2*n)),Wr=n=>1-(1-Gi(n))**3,vv=n=>(n=Gi(n),n===0?0:n===1?1:2**(-9*n)*et((n*9-.75)*2*is/3)+1),uc=(n,e,t)=>n+(e-n)*t,_v={dia:["#2f8fe6","#c9ecff"],atardecer:["#4a5fae","#ffc08a"],noche:["#050a24","#1d2f66"],gris:["#8494a6","#cbd3db"]},wp={dia:["#fff4dc",3.1,[6,11,7]],atardecer:["#ffb070",3,[-9,5,6]],noche:["#8fb0ff",1.05,[-5,10,5]],gris:["#e6edf5",1.5,[4,12,5]]},yv={dia:1.05,atardecer:.85,noche:.55,gris:1.15},bv={general:1.9,medio:1.28,"primer-plano":.74,bajo:.95,orbita:1.15,dron:2.6,cenital:2.1,espalda:1.3,seguir:1.15,zambullida:1.1,revelar:1.9,lateral:1.2,detalle:.5},lh={"primer-plano":1,detalle:1,medio:.5,bajo:.45,espalda:.5,seguir:.35,orbita:.4,lateral:.3},Mv="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Sv="precision highp float;varying vec2 v;uniform sampler2D a;uniform vec2 d;uniform float corte;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/18.);vec3 c=texture2D(a,v+d*float(i)).rgb;if(corte>0.)c=max(vec3(0.),min(c,vec3(8.))-corte);s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}",Tv="precision highp float;varying vec2 v;uniform sampler2D a,z;uniform mat4 inv,antes;void main(){vec4 w=inv*vec4(v*2.-1.,texture2D(z,v).x*2.-1.,1.);vec4 q=antes*vec4(w.xyz/w.w,1.);vec2 d=q.w>0.?v-(q.xy/q.w*.5+.5):vec2(0.);float l=length(d);if(l>.2)d*=.2/l;float r=fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453)-.5;vec3 s=vec3(0.);for(int i=0;i<16;i++)s+=min(texture2D(a,clamp(v+d*((float(i)+.5+r)/16.-.5),0.,1.)).rgb,vec3(12.));gl_FragColor=vec4(s/16.,1.);}",Ap=new O(0,1,0),wv=`precision highp float;varying vec2 v;uniform sampler2D a,b,g,n,z;uniform vec2 px;uniform int modo;uniform float quieto,foco,nitido,cerca,lejos,exp_,t,destello,bloom,impacto,rayos,gris;uniform vec3 luzc;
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
`,""),Av={bloques:0,cine:1,comic:2,pizarra:3,boceto:4,linea:5,pixel:6,retro:7,maqueta:8,realista:9,plastilina:10,poligonos:11,ladrillos:12,dibujos:13,anime:14,acuarela:15,oleo:16,papel:17,archivo:18,vhs:19,grabado:20,plano:21,holograma:22,termica:23,riso:24,goma:25,sombras:26,vidriera:27,ukiyo:28,inflado:29,atleta:30,arcade:31,nocturno:32,ilustrado:33,soleado:34,muneco:35,cubos:36,manga:37,macro:38,barrio:39},Ev=[37,2,3,4,5,13,14,15,17,20,21,22,25,26,27,28,30,31],ch={},Ep=n=>(n.userData.media??=(()=>{let e=new OffscreenCanvas(1,1),t=e.getContext("2d");t.imageSmoothingQuality="high",t.drawImage(n.image,0,0,1,1);let[i,s,r]=t.getImageData(0,0,1,1).data;return[i/255,s/255,r/255]})(),new xe().setRGB(...n.userData.media,Lt)),Cv=(n,e)=>{let t=e!=="plastilina",i=e==="retro"?".04":e==="poligonos"?".0004":".12";n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",t?`vec3 transformed=sign(position)*floor(abs(position)/${i}+${e==="facetas"?".5":".02"})*${i};vLp=transformed;`:"vec3 transformed=position-normal*(.5+.5*sin(position.x*9.+position.y*5.)*cos(position.y*11.-position.z*7.))*.035;vLp=position;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`),["poligonos","facetas"].includes(e)&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fa=floor(normalize(cross(dFdx(vLp),dFdy(vLp))+1e-6)*5.+.5);diffuseColor.rgb*=.8+.4*fract(sin(dot(fa,vec3(12.98,78.23,37.71)))*437.5);`))},n.customProgramCacheKey=()=>"amasa"+e},Rv=n=>{let e=n.geometry;if(!e||n.isInstancedMesh)return!1;e.boundingBox??e.computeBoundingBox();let t=e.boundingBox;return Math.min(t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z)>.13&&t.min.distanceTo(t.max)>.32};function Pv(n,e,t,i){if(e==="barrio"){let r=new Set,o={};n.traverse(a=>{if(!(a.userData.cielo||a.userData.adorno))for(let l of[a.material].flat())!l?.isMeshStandardMaterial||r.has(l)||l.transparent||l.isMeshPhysicalMaterial||(r.add(l),!l.userData.gastado&&(l.vertexColors||(l.color.getHSL(o),l.color.setHSL(o.h,o.s*.74,o.l*.95)),l.roughness=Math.max(.35,l.roughness),Kn(l,"mundo",i)))});return}if(e==="cubos"&&Iv(n),e==="macro"){let r=new Set;n.traverse(o=>{for(let a of[o.material].flat())a?.isMeshStandardMaterial&&!r.has(a)&&!o.userData.cielo&&(r.add(a),a.envMapIntensity=1.6,a.roughness=Math.max(.08,a.roughness*.42),a.metalness=Math.min(1,a.metalness+.18))})}if(["plastilina","poligonos","retro"].includes(e)){let r=new Map;n.traverse(o=>{o.userData.cielo||o.userData.hecho||!o.material?.isMeshStandardMaterial||o.material.transparent||o.geometry?.type==="PlaneGeometry"||!Rv(o)||(r.has(o.material)||r.set(o.material,[e,"facetas"].map(a=>{let l=o.material.clone();return Cv(l,a),l})),o.material=r.get(o.material)[e==="poligonos"&&/Sphere|Icosa|Dodeca/.test(o.geometry.type)?1:0])})}if(!["plastilina","poligonos","dibujos","anime","papel","realista","ladrillos","inflado","goma","ukiyo","vidriera"].includes(e))return;let s=new Set;n.traverse(r=>{if(!r.userData.cielo)for(let o of[r.material].flat()){if(!o||s.has(o)||!o.isMeshStandardMaterial)continue;if(s.add(o),e==="realista"){if(o.envMapIntensity=1,o.roughness=Math.max(.12,o.roughness*(o.map&&t,.8)),o.color&&!o.map){let l={};o.color.getHSL(l),o.color.setHSL(l.h,l.s*.82,l.l*.96)}continue}let a=o.transparent&&o.map;if(e==="inflado"){if(a)continue;o.map&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja","crateres"].includes(o.map.userData.n)&&(o.color.multiply(Ep(o.map)),o.map=null),o.bumpMap=null,o.flatShading=!1,o.metalness=0,o.roughness=.3,o.envMapIntensity=1.5;let l={};o.color.getHSL(l),o.color.setHSL(l.h,Math.min(1,l.s*1.05),l.l+(.72-l.l)*.38),o.needsUpdate=!0;continue}["poligonos","dibujos","papel","goma","ukiyo","vidriera"].includes(e)&&o.map&&!a&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja"].includes(o.map.userData.n)&&(o.color.multiply(Ep(o.map)),o.map=null,o.bumpMap=null),e==="plastilina"?(o.roughness=.82,o.metalness*=.2,!a&&!o.map&&(o.bumpMap=Pt("huellas"),o.bumpScale=5)):e==="poligonos"?(o.flatShading=!0,o.roughness=1,o.map&&!a&&!o.emissiveMap&&(o.bumpMap=null)):(o.roughness=1,o.metalness=0,o.bumpMap=null,e!=="ladrillos"&&(o.envMapIntensity=.3)),o.needsUpdate=!0}})}var Cp,uh=new Map;function Iv(n){Cp??=(()=>{let i=an("grano"),s=8,r=new Uint8Array(s*s*4);for(let a=0;a<s*s;a++){let l=190+i()*65;r.set([l,l,l,255],a*4)}let o=new Ds(r,s,s);return o.colorSpace=Lt,o.magFilter=o.minFilter=Jt,o.wrapS=o.wrapT=Ln,o.needsUpdate=!0,o})();let e=i=>{if(!uh.has(i)){let s=new OffscreenCanvas(24,24);s.getContext("2d").drawImage(i.image,0,0,24,24);let r=new un(s);r.colorSpace=Lt,r.magFilter=r.minFilter=Jt,r.wrapS=r.wrapT=Ln,r.repeat.copy(i.repeat),uh.set(i,r)}return uh.get(i)};n.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||!i.geometry||i.material?.transparent||!/Rounded|Sphere|Icosa|Capsule|Lathe|Box/.test(i.geometry.type+i.geometry.constructor.name)||i.userData.cielo)return;let s=i.geometry;s.computeBoundingBox();let r=s.boundingBox,o=r.getSize(new O);if(o.length()>1.6)return;let a=r.getCenter(new O);i.geometry=new Rt(Math.max(o.x,.01),Math.max(o.y,.01),Math.max(o.z,.01)).translate(a.x,a.y,a.z)});let t=new Set;n.traverse(i=>{if(!i.userData.cielo)for(let s of[i.material].flat())!s?.isMeshStandardMaterial||t.has(s)||s.transparent||s.emissiveMap||(t.add(s),s.map?s.map.userData.n&&(s.map=e(s.map)):s.map=Cp,s.bumpMap=null,s.roughness=.9,s.metalness*=.3,s.needsUpdate=!0)})}function Lv(n){let e=an(n),t=new Y,i=new Rt(1,1,1),s={piel:[],rojo:[],azul:[],casco:[],palo:[],punta:[],pluma:[]};for(let o=0;o<9;o++)for(let a=-9;a<=9;a++){let l=a*.66+(e()-.5)*.2,c=-4.2-o*.9-(e()-.5)*.25,u=a<0?s.rojo:s.azul,h=e()*.06;u.push({p:[l,.62+h,c],s:[.34,.5,.22]},{p:[l-.09,.2,c],s:[.13,.4,.16]},{p:[l+.09,.2,c],s:[.13,.4,.16]},{p:[l-.2,.66+h,c+.17],s:[.3,.4,.06]}),s.piel.push({p:[l,1.03+h,c],s:[.3,.3,.3]}),s.casco.push({p:[l,1.2+h,c],s:[.35,.14,.35]}),s.pluma.push({p:[l,1.34+h,c],s:[.07,.2,.24]});let d=(e()-.5)*.5;s.palo.push({p:[l+.25,1.25,c],r:[d,0,(e()-.5)*.25],s:[.04,2,.04]}),s.punta.push({p:[l+.25,2.25,c+d],s:[.09,.18,.09]})}let r={piel:"#d89a6e",rojo:"#b3261e",azul:"#2456b8",casco:"#d79a2b",palo:"#6b4526",punta:"#c9ced6",pluma:"#e23c3c"};for(let[o,a]of Object.entries(s))t.add(Zt(i,N(r[o],{r:.9}),a,o!=="punta"));return t}function Un(n,e,t,i){let s=new Dn(e,t,n),r=new jt;return s.frustumCulled=!1,s.userData.adorno=!0,{o:s,pon(o,a){for(let l=0;l<n;l++)r.scale.setScalar(1),r.rotation.set(0,0,0),i(r,l,o,a),r.updateMatrix(),s.setMatrixAt(l,r.matrix);s.instanceMatrix.needsUpdate=!0}}}var zi=(n,e=1)=>new sn({color:new xe(n).multiplyScalar(e),toneMapped:!1,transparent:!0,opacity:.95}),hh=n=>n.scale.setScalar(0),fh=class{constructor(e,t,i){this.m=e,this.D=t,rp(e.dibujo);let s=an(e.lugar+e.semilla),r=this.sc=new cs,o=e.hora==="noche",a=this.st=hp(e.lugar,s,{...e,noche:o,clima:e.clima,pantalla:e.pantalla??e.cosas.find(M=>M.texto&&(M.cosa!=="pizarra"||e.lugar==="aula"))?.texto}),l=e.lugar==="espacio",c=!!a.dentro;l&&a.gira&&e.cosas.some(M=>M.cosa==="planeta")&&(a.gira.visible=!1),r.add(a.g);let[u,h]=a.cielo??_v[e.clima==="lluvia"&&!o?"gris":e.hora];this.hora=e.hora;let d=new Xe(new me(180,32,24),new zn({side:mn,depthWrite:!1,fog:!1,uniforms:{a:{value:new xe(u)},b:{value:new xe(h)},k:{value:a.estrellas||o&&!a.cielo?1:0},s:{value:new O(...wp[e.hora][2]).normalize()},q:{value:a.cielo||o?0:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,s;uniform float k,q;float h(vec3 x){return fract(sin(dot(x,vec3(12.98,78.23,37.71)))*43758.54);}void main(){vec3 d=normalize(p);float y=clamp(d.y*1.7+.04,0.,1.);vec3 c=mix(b,a,pow(y,.62));if(k>0.){vec3 g=floor(d*150.);float e=h(g);c+=k*step(.9965,e)*vec3(1.,.96,.9)*(.35+e*.9)*smoothstep(-.1,.2,d.y+(k>1.?1.:0.));}c+=q*vec3(1.,.8,.5)*(pow(max(dot(d,s),0.),260.)*3.+pow(max(dot(d,s),0.),9.)*.14);gl_FragColor=vec4(c,1.);}"}));d.userData.cielo=!0,r.add(d),this.cu=d,a.balsa&&!e.quien.length&&(a.balsa.visible=!1),!l&&!c&&!a.estudio&&e.lugar!=="luna"&&(r.fog=new yr(h,.0095*(a.niebla??1)*(e.clima==="niebla"?5:e.clima?1.7:1)));let[f,p,x]=wp[e.hora],g=this.sol=new ms(a.luz??f,c?o?.5:1.6:a.dura?3.6:p);this.lp=a.estudio?[4,8,6]:x,g.castShadow=!0,g.shadow.mapSize.set(2048,2048);let m=c?6:13;if(Object.assign(g.shadow.camera,{left:-m,right:m,top:m,bottom:-m,near:.5,far:60}),g.shadow.bias=-4e-4,g.shadow.normalBias=.035,g.shadow.radius=4,r.add(g,g.target),r.add(new So(a.dura?"#8fa3d6":o?"#4a62b5":"#dcefff",o?"#1a2040":"#b79f7c",a.dura?.3:c||o?.75:1.05)),r.environmentIntensity=a.estudio?.7:c?.32:o?.2:.42,a.estudio||a.dura){let M=new ms(a.estudio?"#ffb0e0":"#7fa8ff",a.estudio?2:1.1);M.position.set(-6,4,-6),r.add(M)}e.quien.length&&!a.colorLuz&&(this.relleno=new ms("#fff1e0",e.dibujo==="atleta"?c?2.3:o?1.7:1.1:e.dibujo==="barrio"?c?.9:o?.95:.5:c?.75:o?.4:.3),r.add(this.relleno,this.relleno.target)),(a.luces??[]).slice(0,5).forEach((M,R)=>{if(!o&&!c&&!a.colorLuz)return;let S=new Os(a.colorLuz?.[R]??"#ffc075",c?o?26:11:a.colorLuz?23:32,17,1.7);S.position.set(...M),r.add(S)});let _=this.G=yp(e);if(this.gente=e.quien.map((M,R)=>{let S={...M,ser:M.ser==="persona"&&(e.lugar==="luna"||l)?"astronauta":M.ser,boxeador:e.lugar==="ring"&&["cae","celebra","asustado","triste"].includes(M.hace),golpea:_.L.filter(ee=>ee.de===R),recibe:_.L.filter(ee=>ee.v===R)},T=["perro","gato"].includes(S.ser)?Kd(S):Qu(S,e.dibujo),P=["camina","corre","empuja"].includes(S.hace),C=new Y,U=S.hace==="sentado"&&e.cosas.some(ee=>ee.cosa==="trono"&&ee.en&&Math.hypot(ee.en[0]-S.en[0],ee.en[1]-S.en[1])<1),L=new Y;L.add(T.g),U&&L.position.set(0,.3,.22),C.add(L),r.add(C);let F=["pueblo","ciudad","bosque"].includes(e.lugar),G=S.hacia??(S.hace==="trepa"?"fondo":P?F?"camara":"derecha":null),B=G==="derecha"?1.2:G==="izquierda"?-1.2:G==="fondo"?is:G==="camara"?0:T.plano&&["escribe","sentado"].includes(S.hace)?S.en[0]>.1?-1.3:1.3:e.quien.length>1?-Math.sign(S.en[0]||.01)*(S.hace==="boxea"?1.25:.42):["escribe","sentado"].includes(S.hace)?.5:.16;T.plano&&(T.lado=S.hace==="empuja"?Math.sign(et(B))||1:Math.abs(et(B))>.6?Math.sign(et(B)):0),C.rotation.y=B;let z=P?T.pon(t,t):0,W=c&&z>4.4?4.4/z:1;if(S.lleva){let ee=sh({cosa:S.lleva,tam:1},s,{noche:o});ee.scale.setScalar(.34),ee.position.set(0,-.42,.16),T.mano.add(ee)}if(S.hace==="trepa"){let ee=Tt.escalera();ee.position.set(0,0,.5),C.add(ee)}if(["escribe","sentado"].includes(S.hace)&&(U||C.add(Tt.silla({})),S.hace==="escribe")){let ee=Tt.mesa({}),he=Tt.ordenador({});ee.scale.set(.8,.95,.72),ee.position.z=.92,he.scale.setScalar(.42),he.rotation.y=is,he.position.set(0,.8,1.02),C.add(ee,he)}if(S.hace==="lee"){let ee=Tt.libro({});ee.scale.set(.42,.3,.36),ee.rotation.x=-.7,ee.position.set(0,T.libro??1.12,.5),C.add(ee)}return S.talla&&(C.scale.setScalar(S.talla),T.alto*=S.talla),{q:S,p:T,w:C,dir:[et(B),Wn(B)],fre:W,tot:z*W,x:S.en[0],z:S.en[1],y:S.en[2]??(l?.4:0)}}),this.vecinos=(e.vecinos??[]).map((M,R)=>{let S=Qu(M,e.dibujo),T=new Y,P=M.hace==="camina",C=R%2?1:-1;return T.add(S.g),T.rotation.y=P?R%4<2?0:is:-C*(.9+.3*et(R*3)),T.position.set(M.en[0],0,M.en[1]),r.add(T),{p:S,w:T,z:M.en[1],an:P?R%4<2?1:-1:0,f:R*1.7}}),e.cielo==="mar")this.techo=Xd(e.lugar==="ciudad"?15:11.5),r.add(this.techo.g),r.fog&&(r.fog=new yr("#0f3e49",.022)),d.material.uniforms.a.value.set("#062028"),d.material.uniforms.b.value.set("#0f3e49"),d.material.uniforms.q.value=d.material.uniforms.k.value=0,a.nubes&&(a.nubes.visible=!1),this.sol.color.set("#8fd6dc"),this.sol.intensity*=o?1.6:.7;else if(e.cielo){let M=new xe(e.cielo);d.material.uniforms.a.value.copy(M).multiplyScalar(.5),d.material.uniforms.b.value.copy(M),r.fog&&r.fog.color.copy(M),this.sol.color.lerp(M,.4)}if(e.dibujo==="barrio"&&!a.estudio){let M=new ms(o||e.cielo==="mar"?"#6fa8c8":"#ffd9a0",o?1.1:.9);M.position.set(-5,5,-7),r.add(M),r.environmentIntensity*=o?.7:.8,this.sol.shadow.radius=7,a.nubes&&(a.nubes.visible=!1),r.fog&&e.cielo!=="mar"&&(r.fog.density*=o?2.4:1.7)}this.cosas=e.cosas.map((M,R)=>{let S=sh(M,s,{noche:o}),T=new Y;T.add(S),T.position.set(M.en[0],M.en[2]??0,M.en[1]),T.rotation.y=(M.giro??{coche:38,barco:60,avion:40,pez:65,caja:24,cubo:24,cofre:18,libro:20,servidor:18,casa:16}[M.cosa]??0)*is/180,r.add(T),S.anima?.(0,t);let P=new ai().setFromObject(S);S.ancho&&(P.min.set(-S.ancho/2,0,-.6),P.max.set(S.ancho/2,S.alto,.6));let C=["ola","charco","agujero","arbol","casa","edificio","farola","faro","mesa","silla","muro","roca","escalera","libros","maceta","ordenador","pantalla","cartel","servidor","volcan","fuego","coche","barco","avion","cohete","taza","caja","cofre","monedas","billetes","torno","tubo","corte","despiece","pierna"].includes(M.cosa);return{o:M,g:S,w:T,i:R,alto:Math.max(.3,P.max.y)*M.tam,ancho:Math.max(.3,P.max.x-P.min.x,(P.max.z-P.min.z)*.85)*M.tam,hondo:(P.max.z-P.min.z)*M.tam/2,mueve:M.mueve??(M.cosa==="avion"?"pasa":C?"quieto":"balancea")}}),this.nub=[];let A=[],b=new tn(1,1),w=new Rt(1,1,1),y=(M,R)=>{let S=et(M*12.9898+R*78.233)*43758.5453;return S-Math.floor(S)},v=e.clima??a.clima;v==="lluvia"&&A.push(Un(700,w,zi("#b9d6ff",.8),(M,R,S,T)=>{let P=9-(y(R,1)*9+S*13)%9;M.position.set(T.x+(y(R,2)-.5)*15-P*.08,P,T.z+(y(R,3)-.55)*15),M.scale.set(.011,.42,.011),M.rotation.z=.08}),Un(130,new Je(1,.06,4,18),zi("#cfe2ff",.5),(M,R,S,T)=>{let P=(S*1.9+y(R,4))%1,C=Math.floor(S*1.9+y(R,4));M.position.set(T.x+(y(R+C*7,5)-.5)*9,.03,T.z+(y(R+C*3,6)-.5)*9),M.rotation.x=is/2,M.scale.setScalar((c?0:.2)*P)})),v==="nieve"&&A.push(Un(520,b,zi("#ffffff"),(M,R,S,T)=>{M.position.set(T.x+(y(R,2)-.5)*16+et(S*.8+R)*.4,8-(y(R,1)*8+S*(.8+y(R,7)))%8,T.z+(y(R,3)-.55)*15),M.scale.setScalar(.022+y(R,9)*.035)})),v==="viento"&&A.push(Un(120,w,N("#e79a3a",{dos:!0}),(M,R,S,T)=>{M.position.set(T.x-9+(y(R,1)*18+S*(3+2*y(R,5)))%18,.3+y(R,2)*4+et(S*2+R)*.4,T.z+(y(R,3)-.5)*10),M.rotation.set(S*4+R,S*3+R,R),M.scale.set(.13,.01,.09)})),(v==="chispas"||a.motas)&&A.push(Un(110,b,zi(v==="chispas"?"#ffa53a":a.motas,v==="chispas"?3:1.4),(M,R,S,T)=>{let P=v==="chispas"?.9:.12;M.position.set(T.x+(y(R,1)-.5)*9+et(S*.6+R)*.4,.1+(y(R,2)*5+S*P*(.5+y(R,4)))%5,T.z+(y(R,3)-.5)*9),M.scale.setScalar((.009+.014*y(R,5))*(.6+.4*et(S*3+R)))})),a.burbujas&&A.push(Un(120,b,Object.assign(zi("#d8f8ff"),{opacity:.55}),(M,R,S,T)=>{M.position.set((y(R%9,1)-.5)*9+et(S*2+R)*.12,(y(R,2)*7+S*1.1)%7,-4+(y(R%9,3)-.5)*9),M.scale.setScalar(.02+y(R,5)*.05)})),a.pajaros&&!o&&A.push(Un(a.pajaros*2,w,N("#ffffff",{r:1}),(M,R,S)=>{let T=R>>1,P=R%2?1:-1,C=S*.22+T*.5,U=.55*et(S*9+T*2);M.position.set(Wn(C)*(9+T)+P*.17*Wn(U),7.4+T*.5+et(S+T)*.3+.17*et(U),-15+et(C)*6),M.rotation.set(0,0,P*U),M.scale.set(.36,.025,.13)})),a.paquetes&&A.push(Un(a.paquetes,w,zi("#5ff0ff",2.6),(M,R,S)=>{let T=R%2,P=(y(R,1)*50+S*(6+y(R,2)*8))%50-25,C=Math.round((y(R,3)-.5)*14)*1.5;M.position.set(T?P:C,.1,T?C-6:P-8),M.scale.set(T?.8:.08,.08,T?.08:.8)})),a.vapor&&A.push(Un(26,b,Object.assign(zi("#ffffff",.9),{opacity:.13}),(M,R,S)=>{let T=(y(R,1)+S*.35)%1;M.position.set(a.vapor[0]+et(S+R)*.1*T+(R%2-.5)*.7,a.vapor[1]+T*1.2,a.vapor[2]),M.scale.setScalar(.06+T*.2)})),e.cosas.forEach((M,R)=>{if(M.cosa==="volcan"||M.cosa==="fuego"){let S=M.cosa==="volcan";A.push(Un(S?90:34,b,zi("#ff9a2a",2.6),(T,P,C)=>{let U=(y(P,1)+C*(S?.55:.8))%1,L=y(P,2)*7,F=S?1.8*y(P,3):.35;T.position.set(M.en[0]+Wn(L)*F*U*M.tam,(S?3.2+4.5*U-5.5*U*U:.5+U*1.7)*M.tam,M.en[1]+et(L)*F*U*M.tam),T.scale.setScalar((S?.075:.03)*(1-U)*M.tam)}))}});for(let M of e.pasa){let R=this.gente[0]??this.cosas[0]?.w.position??{x:0,z:0},S=Math.min(0,...this.gente.map(T=>T.z-Math.max(0,T.dir[1])*T.tot/2))-(e.dibujo==="inflado"?2.6:1.7);if(M.que==="explosion"&&A.push(Un(90,new tn(1,0),N("#ff9a3a",{e:"#ff5a10",ei:2,plano:!0}),(T,P,C)=>{let U=C-M.cuando;if(U<0||U>1.8)return hh(T);let L=y(P,1)*7,F=2+y(P,2)*6;T.position.set(R.x+Wn(L)*F*U,Math.max(.05,.8+(2+y(P,3)*6)*U-5.5*U*U),S+et(L)*F*U),T.rotation.set(U*9,P,U*7),T.scale.setScalar((.05+y(P,4)*.17)*(1-U/1.8))})),(M.que==="humo"||M.que==="explosion")&&A.push(Un(40,b,N("#8b8f96",{r:1}),(T,P,C)=>{let U=C-M.cuando;if(U<0||U>2.6)return hh(T);let L=y(P,1)*7;T.position.set(R.x+Wn(L)*U*(.5+y(P,2)),.3+U*(.7+y(P,3)),S+et(L)*U*.7),T.scale.setScalar((.2+.55*Wr(U))*(1-U/2.6)*(.6+y(P,5)))})),M.que==="confeti"){let T=["#ff4d6d","#ffd23f","#3fd98a","#4fa8ff","#b06bff"].map((P,C)=>Un(60,w,N(P,{r:.6,dos:!0}),(U,L,F,G)=>{let B=F-M.cuando;if(B<0)return hh(U);L+=C*60;let z=y(L,1)*7,W=.8+y(L,2)*2.6;U.position.set(G.x+Wn(z)*W*Wr(B*.7),Math.max(.02,1.4+4.8*Wr(B*1.2)*(.5+y(L,3)*.5)-1.1*B*B*.7),G.z+et(z)*W*Wr(B*.7)+.4),U.rotation.set(B*7+L,B*5+L,L),U.scale.set(.07,.012,.045)}));A.push(...T)}}e.dibujo==="cubos"&&!a.dentro&&!a.estudio&&!l&&e.lugar!=="mar"&&e.lugar!=="luna"&&r.add(Lv(e.lugar+e.semilla)),e.dibujo==="manga"&&(A.push(Un(70,w,N("#7fbf3f",{r:1,dos:!0,e:"#2c5a18",ei:.6}),(M,R,S,T)=>{let P=5-(y(R,1)*5+S*(.5+y(R,6)*.6))%5;M.position.set(T.x+(y(R,2)-.5)*9+et(S*1.6+R)*.5,P,T.z+(y(R,3)-.45)*7),M.scale.set(.11,.012,.055),M.rotation.set(S*2+R,R,S*1.4)})),A.push(Un(60,b,zi("#c8fff0",1.6),(M,R,S,T)=>{M.position.set(T.x+(y(R,4)-.5)*10+et(S*.5+R)*.3,.2+y(R,5)*3.6,T.z-y(R,7)*6),M.scale.setScalar(.008+y(R,8)*.022)}))),e.dibujo==="macro"&&A.push(Un(90,b,zi("#ffd9a0",1.3),(M,R,S,T)=>{M.position.set(T.x+(y(R,4)-.5)*6+et(S*.4+R)*.2,.2+(y(R,5)*3+S*.12)%3,T.z+(y(R,7)-.5)*4),M.scale.setScalar(.004+y(R,8)*.012)})),this.e=A,A.forEach(M=>r.add(M.o)),this.ond=[],this.viento=[],r.traverse(M=>{M.userData.ond!=null&&this.ond.push([M,M.rotation.clone()]),M.userData.viento&&this.viento.push(M.userData.viento)}),this.marco=gp(e),this.marco&&r.add(this.marco.g),this.planos(i)}planos(e){let t=this.m,i=this.D,s=this.gente[0]?.q,r=t.camara;if(!r.length){let o=t.encima?Math.max(1,Math.round(i/4)):Math.max(1,Math.round(i/1.8)),a=t.semilla,l=s?.hace,c=t.encima?["medio","orbita","lateral"]:!s&&t.cosas[0]?.cosa==="numero"?["medio","orbita","bajo"]:!s&&t.cosas[0]?.cosa==="corte"?["medio"]:!s&&t.cosas[0]?.cosa==="despiece"?["medio","orbita"]:!s&&t.cosas[0]?.cosa==="pierna"?["detalle","detalle"]:t.cosas.some(u=>u.etiqueta||["corte","despiece"].includes(u.cosa))?["medio","medio","bajo"]:t.cosas.some(u=>u.cosa==="numero")?["medio","bajo","general"]:s?["camina","corre"].includes(l)?["seguir","bajo","espalda","primer-plano","lateral"]:l==="trepa"?["bajo","medio","dron"]:l==="mira-arriba"?[t.cosas.some(u=>u.texto)?"general":"espalda","primer-plano","bajo"]:l==="duerme"?["dron","orbita","general"]:["medio","primer-plano","bajo","general","orbita"]:["orbita","detalle","bajo","general","lateral"];r=[...Array(o)].map((u,h)=>c[(h+a)%c.length]),!a&&!t.encima&&t.cosas[0]?.cosa!=="pierna"&&(r[0]="zambullida"),t.pasa.some(u=>u.que==="explosion"||u.que==="confeti")&&o>1&&(r[o-1]="general")}t.cielo==="mar"&&!t.camara.length&&(r=r.map((o,a)=>a?{dron:"general",cenital:"bajo",orbita:"bajo",zambullida:"general"}[o]??o:"general")),t.gris&&(r=[r[0]==="zambullida"?"medio":r[0]]),this.L=r,this.asp=e}pon(e,t){let i=this.D,s=this.m,r=s.lugar==="mar";for(let C of this.viento)C.value=e;for(let[C,U]of this.ond){let L=C.userData.ond;C.rotation.z=U.z+.07*et(e*1.9+L*1.3),C.rotation.x=U.x+.05*et(e*1.5+L)}let o=this.st;o.nubes&&(o.nubes.position.x=e*.35),o.gira&&(o.gira.rotation.y=e*.05),o.cuelga&&(o.cuelga.rotation.z=.05*et(e*1.4)),o.coches?.forEach((C,U)=>{let L=C.userData.va;C.position.set(L.x,.02,((L.z0+L.v*e-14)%78-78)%78+10),Math.abs(C.position.x-(this.gente[0]?.x??99))<1.7&&(C.position.z-=22),cc(C,e,Math.abs(L.v)*e)}),o.peces?.forEach(C=>{let U=C.userData.nada,L=e*U.v+U.f;C.position.set(Wn(L)*U.r,U.y+.2*et(e+U.f),-3.5+et(L)*U.r*.6),C.rotation.y=-L,cc(C,e+U.f)}),this.st.g.children.forEach(C=>{C.userData.rueda&&C.rotation.set(e*C.userData.rueda,e*.3,0),C.userData.espuma&&(C.position.z=-5.6+.7*et(e*.8))}),o.balsa&&(o.balsa.position.y=bs(0,0,e)+.1,o.balsa.rotation.set((bs(0,1,e)-bs(0,-1,e))*.4,0,(bs(1,0,e)-bs(-1,0,e))*.4));for(let C of this.vecinos??[]){let U=C.p.pon(e+C.f,i);C.an&&(C.w.position.z=C.z+C.an*(U-C.f*1.35))}this.techo?.pon(e);let a=new O,l=9,c=-9,u=0,h=0;for(let C of this.gente){let U=C.p.pon(this.G.tm(e),i)*C.fre,L=C.x+C.dir[0]*(U-C.tot/2),F=C.z+C.dir[1]*(U-C.tot/2);if(C.w.position.set(L,C.y+(r?bs(L,F,e)+.2:0),F),Math.abs(C.z)<3||this.gente.length<2){a.x+=L,a.z+=F,a.y+=C.w.position.y+(C.q.hace==="trepa"?e*.75:C.q.hace==="cae"?1.4:C.q.hace==="flota"?.7:0);let G=s.dibujo==="inflado"?.72:.55;l=Math.min(l,L-G),c=Math.max(c,L+G),u=Math.max(u,C.p.alto*(C.q.hace==="duerme"?.7:1)),h++}}for(let C of this.cosas){let U=C.o,L=e-(U.cuando??(C.mueve==="crece"||C.mueve==="balancea"?.08+C.i*.16:0)),F=C.w,G=C.g,B=U.tam,z=0,W=0,ee=0,he=L;if((U.cuando!=null||C.mueve==="crece"||C.mueve==="balancea")&&(B*=Math.max(1e-4,vv(L/.8))),C.mueve==="gira")G.rotation.y=e*1.3;else if(C.mueve==="balancea")G.rotation.y=.5*et(e*1.3+C.i),z=.06+.06*et(e*2+C.i);else if(C.mueve==="flota")z=.35+.16*et(e*1.6+C.i),G.rotation.y=.4*et(e*.8+C.i);else if(C.mueve==="late")B*=1+.12*Math.max(0,et(e*7))**3;else if(C.mueve==="tiembla")W=.025*et(e*61),G.rotation.z=.03*et(e*53);else if(C.mueve==="rebota")z=1.1*Math.abs(et(e*3.4+C.i));else if(C.mueve==="cae"){let _e=6-9*Math.max(0,L)**2;z=_e>0?_e:.35*Math.abs(et((L-.816)*6))*Math.exp(-(L-.816)*3.5),G.rotation.x=_e>0?_e*.22:0}else if(C.mueve==="pasa"){let _e=13/i;W=-6.5+_e*e-U.en[0],he=Math.abs(_e)*e,F.rotation.y=is/2,U.cosa==="avion"&&(z=1.6+.1*et(e*2))}else if(C.mueve==="sube"){let _e=Math.max(0,e-.35);z=_e*_e*1.4,W=_e<.6?.015*et(e*70):0}else C.mueve==="se-abre"&&!G.abre&&G.children.forEach((_e,j)=>{_e.userData.p0??=_e.position.clone(),_e.position.copy(_e.userData.p0).add(new O((j%3-1)*.5,.18*j,j%2*.4).multiplyScalar(qo((L-.4)/1.2)))});G.abre&&(G.abre.rotation.x=C.mueve==="quieto"?0:-1.9*Wr((L-.5)/.7)),r&&(U.cosa==="barco"||C.mueve!=="pasa")&&(z+=bs(U.en[0]+W,U.en[1],e)),F.position.set(U.en[0]+W,(U.en[2]??0)+z,U.en[1]+ee),F.scale.setScalar(B),U.cosa==="barco"&&(F.rotation.z=.07*et(e*1.2)),G.llama&&(G.llama.visible=C.mueve==="sube"||C.mueve==="pasa"||C.mueve==="flota"),G.anima&&(G.anima(e,i),C.alto=G.alto*U.tam),cc(G,e+C.i,U.cosa==="coche"&&C.mueve!=="pasa"?0:he),this.gente.length?Math.abs(U.en[1])<2.2&&(C.ancho<2.6||["numero","corte","despiece"].includes(U.cosa))&&C.mueve!=="pasa"&&(l=Math.min(l,F.position.x-C.ancho/2),c=Math.max(c,F.position.x+C.ancho/2),G.anima&&(u=Math.max(u,C.alto))):(a.x+=F.position.x,a.z+=F.position.z,a.y+=Math.min(z,C.mueve==="cae"?0:99)*(C.mueve==="rebota"?.3:1),l=Math.min(l,F.position.x-C.ancho/2),c=Math.max(c,F.position.x+C.ancho/2),u=Math.max(u,C.alto),h++)}if(h)a.multiplyScalar(1/h);else{let C=this.cosas[0];u=2,c=C?.o.cosa==="numero"?(u=Math.max(1.4,C.alto),C.ancho/2+.15):1,l=-c}s.globo&&(u*=1.55);for(let C of this.e)C.pon(e,a);let d=this.L.length,f=this.asp<1?46:36,p=Math.tan(f*is/360),x=(C,U)=>{let L=this.L[C],F=uc(U,qo(U),.3),G=u/2/p*1.12,B=Math.max(a.x-l,c-a.x,.4)/(p*this.asp),z=["primer-plano","detalle"].includes(L),W=Math.max(G,z?0:B)*bv[L]*(s.encima?this.asp<1.05?1.62:1.4:1)+(this.gente.length?0:Math.max(0,...this.cosas.map(Ne=>Ne.hondo))),ee=u,he=this.gente[z?C%Math.max(1,this.gente.length):0],_e=z&&he?he.w.position.clone():a.clone(),j=he?.dir??[0,1],fe=(s.semilla+C)%2?-1:1;z&&he&&(_e.y=a.y);let Ie=_e.clone(),be=_e.clone(),ue=Ne=>{Ie.y+=Ne*ee*(s.globo?.84:1)},$e=this.gente.some(Ne=>Ne.tot>0),yt=s.cielo==="mar";if(L==="general")ue(yt?1.45:.62),be.add(new O(fe*(1-F*.7)*W*.3,ee*(yt?.34:.9-.2*F),W*(1.06-.14*F)));else if(L==="medio")ue(.6),be.add(new O(fe*W*(.24-.16*F),ee*.74,W*(1.05-.15*F)));else if(z){ue(he?.8:.55);let Ne=Math.atan2(j[0],j[1])*(he?.75:0)+fe*(.3-.16*F),it=Math.max(W,.95)*(1.08-.16*F);be.add(new O(et(Ne)*it,ee*(he?.84:.62),Wn(Ne)*it))}else if(L==="bajo")ue(yt?1.02:.66),be.add(new O(fe*W*(.42-.3*F),ee*.13,W*(.98-.08*F)));else if(L==="orbita"){ue(.55);let Ne=fe*(-.62+1.24*F);be.add(new O(et(Ne)*W,ee*(.8+.15*F),Wn(Ne)*W))}else if(L==="dron")ue(.3),be.add(new O(fe*W*.3*(1-F),W*(.5+.22*F),W*(.86+.12*F)));else if(L==="cenital")ue(.2),be.add(new O(.01,W*(1.05-.2*F),W*.32));else if(L==="espalda")be.add(new O(-j[0]*W+fe*.45,ee*1.05,-j[1]*W)),Ie.add(new O(j[0]*5,ee*(he?.q.hace==="mira-arriba"?1.6:.62),j[1]*5));else if(L==="seguir"){ue(.6);let Ne=Math.atan2(j[0],j[1])*.72+fe*.34;be.add(new O(et(Ne)*W,ee*(.72+.06*F),Wn(Ne)*W))}else if(L==="zambullida"){ue(.62);let Ne=1-Wr(U*1.25),it=this.st.dentro?.55:1;be.add(new O(fe*Ne*5*it,ee*.8+Ne*8*it,W+Ne*13*it))}else if(L==="revelar"){ue(.62);let Ne=uc(.32,1.25,qo(U));be.add(new O(fe*.3,ee*(.75+.7*F),W*Ne))}else ue(.58),be.add(new O(fe*W*(.62-1.24*F),ee*.68,W*.95));return this.st.dentro?(be.x=Gi(be.x,-3.4,3.4),be.z=Gi(be.z,-2.8,8),be.y=Math.min(be.y,L==="zambullida"||L==="dron"||L==="cenital"?9:4)):["pueblo","ciudad"].includes(s.lugar)&&be.y<6&&(be.x=Gi(be.x,-3.2,3.2)),be.y=Math.max(be.y,r?.7:["campo","bosque"].includes(s.lugar)?.62:.16),L==="espalda"&&he&&this.st.dentro&&(be.z=Math.max(be.z,-2.6)),{p:be,a:Ie,P:_e,q:L}},g=C=>{let U=Gi(C/i)*d,L=Math.min(d-1,Math.floor(U)),F=x(L,U-L),G=Math.min(.42,.3*i/d)*d/i,B=Math.round(U);if(B<1||B>=d||Math.abs(U-B)>=G)return F;let z=[B-1,B].map(ue=>ue===L?F:x(ue,U-ue)),W=qo((U-B+G)/(2*G)),ee=z.map(ue=>ue.p.clone().sub(ue.P)),he=ee.map(ue=>Math.atan2(ue.x,ue.z)),_e=Math.atan2(et(he[1]-he[0]),Wn(he[1]-he[0]));if(Math.abs(_e)>1.9||z.some(ue=>ue.q==="espalda"))return F;let j=ee.map(ue=>Math.hypot(ue.x,ue.z)),fe=j[0]**(1-W)*j[1]**W,Ie=he[0]+_e*W,be=z[0].P.clone().lerp(z[1].P,W);return{P:be,a:z[0].a.clone().lerp(z[1].a,W),p:be.clone().add(new O(et(Ie)*fe,uc(ee[0].y,ee[1].y,W),Wn(Ie)*fe)),q:z[W<.5?0:1].q,mezcla:[z[0].q,z[1].q,W]}},m=({p:C,a:U},L)=>{let[F,G]=s.enlace??[];for(let[B,z]of[[G,L>i-.28?((L-i+.28)/.28)**2.4:0],[F,L<.4?-((1-L/.4)**2.6):0]]){if(!z||!B||B==="corte")continue;let W=U.clone().sub(C);if(B==="empuje")C.addScaledVector(W,z>0?.62*z:.75*z);else{let ee=B==="sube"?0:B==="derecha"?-1.05:1.05;ee?W.applyAxisAngle(Ap,ee*z):W.applyAxisAngle(new O().crossVectors(W,Ap).normalize(),.75*z),U.copy(C).add(W)}}},_=0,A=({p:C,a:U},L)=>{let F=.012;_=0;for(let B of s.pasa){let z=L-B.cuando;z>=0&&(B.que==="temblor"&&(F+=.13*Math.exp(-z*1.4)),B.que==="explosion"&&(F+=.3*Math.exp(-z*3),_=Math.max(_,.85*Math.exp(-z*9))),B.que==="destello"&&(_=Math.max(_,Math.exp(-z*6))),B.que==="rayo"&&(_=Math.max(_,.75*Math.exp(-z*8)+.5*Math.exp(-Math.abs(z-.22)*26))))}let G=F>.03?31:1.3;C.x+=F*et(L*G),C.y+=F*et(L*G*1.3+1),U.x+=F*.6*et(L*G*.9+2),U.y+=F*.5*et(L*G*1.1)},b=C=>{if(s.gris)return{...x(0,.5),mezcla:null};let U=g(C);return A(U,C),this.G.L.length&&bp(this.G,C,U,L=>this.punto(L),L=>{let F=this.gente[L.de];return F&&new O(F.w.position.x+F.dir[0]*1.32,F.p.alto*.86,F.w.position.z+F.dir[1]*1.32)},L=>{let F=this.gente[L.v],G=this.gente[L.de];if(!F)return this.punto(L);let B=F.w.position.clone(),z=G?B.clone().sub(G.w.position).setY(0).normalize():new O(-F.dir[0],0,-F.dir[1]);return B.addScaledVector(z,.55).setY(B.y+.45)}),m(U,C),this.st.dentro&&(U.p.x=Gi(U.p.x,-3.4,3.4),U.p.z=Math.min(U.p.z,8)),r||(U.p.y=Math.max(U.p.y,.12)),U},w=({p:C,a:U})=>{let L=this.sc.fog;L&&s.lugar==="pueblo"&&s.clima!=="niebla"&&(this.fo_??=L.density,L.density=this.fo_*Math.min(1,Math.max(.3,11/C.distanceTo(U)))),t.position.copy(C),t.up.set(0,1,0),t.lookAt(U)},{p:y,a:v,P:M,q:R,mezcla:S}=b(e),T=b(e-.016),P=u;this.vista=()=>{w(T),t.updateMatrixWorld();let C=t.projectionMatrix.clone().multiply(t.matrixWorldInverse);return w({p:y,a:v}),t.updateMatrixWorld(),C};for(let C of this.gente)if(C.p.plano){let U=Math.atan2(y.x-C.w.position.x,y.z-C.w.position.z),L=et(U)*C.dir[0]+Wn(U)*C.dir[1]<-.5;C.p.g.rotation.order="YXZ",C.p.g.rotation.y=U+(L?is:0)-C.w.rotation.y}if(this.prisa=Math.max(y.distanceTo(T.p)/Math.max(.6,y.distanceTo(M)),v.clone().sub(y).angleTo(T.a.clone().sub(T.p))),t.fov=f,t.aspect=this.asp,w({p:y,a:v}),s.encima){let C=1e3*this.asp;this.asp>1.05?t.setViewOffset(C,1e3,-.235*C,0,C,1e3):t.setViewOffset(C,1e3,0,-240,C,1e3)}else t.clearViewOffset();return t.near=.08,t.far=260,t.updateProjectionMatrix(),this.marco?.pon(t,e),this.cu.position.copy(y),this.relleno&&(this.relleno.position.copy(y).setY(y.y+.6),this.relleno.target.position.copy(v)),this.sol.position.set(a.x+this.lp[0],this.lp[1],a.z+this.lp[2]),this.sol.target.position.set(a.x,0,a.z),{foco:y.distanceTo(M.clone().setY(M.y+P*.6)),nitido:s.dibujo==="cine"||s.dibujo==="macro"?1:s.dibujo==="realista"?.55:(S?uc(lh[S[0]]??.15,lh[S[1]]??.15,S[2]):lh[R]??.15)*.85,destello:_}}punto(e){let t=this.gente[e.que==="cristal"?e.de:e.v],i=t?.w.position??this.cosas[0]?.w.position??new O(0,1,0),s=this.gente[e.de]?.w.position;if(!t)return i.clone().setY(i.y+.8);let r=i.clone();if(r.y+=t.p.alto*(e.zona==="cuerpo"?.56:.85),e.que==="cristal")return r;let o=s?s.clone().sub(i).setY(0).normalize():new O(t.dir[0],0,t.dir[1]);return r.addScaledVector(o,.17)}radio(e){for(let t of this.G.L){if(t.que!=="radiografia")continue;let i=this.gente[t.v];if(!i?.p.e)continue;let s=e-t.cuando,r=s>-.02&&s<t.h+t.l+.06;if(i.hueso||(i.hueso=Sp(i.p.e,i.p.K),i.azul=new sn({color:"#0f4fc4"})),r!==!!i.radio&&(i.radio=r,i.p.g.traverse(o=>{!o.isMesh||o.userData.hueso||(r?(o.userData.suyo=o.material,o.material=i.azul,(o.userData.suyo.transparent||o.userData.bulto)&&(o.userData.veia=o.visible,o.visible=!1)):o.userData.suyo&&(o.material=o.userData.suyo,o.userData.veia!=null&&(o.visible=o.userData.veia),delete o.userData.suyo,delete o.userData.veia))})),i.hueso(r,t.zona,e),r)break}}fuera(){this.env?.dispose(),this.sc.traverse(e=>{e.geometry?.dispose(),e.dispose?.();for(let t of[e.material].flat())t?.dispose()})}},dh=class{constructor(){let e=this.r=new ec({canvas:new OffscreenCanvas(16,16),antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=zs,e.outputColorSpace=Ps,e.toneMapping=ui;let t=this.pm=new Dr(e);this.amb=t.fromScene(new ic,.04).texture,this.cam=new Pn,this.ya=new Map,this.sq=new cs,this.qc=new Bs(-1,1,1,-1,0,1),this.tri=new Xe(new Et(2,2)),this.tri.frustumCulled=!1,this.sq.add(this.tri);let i=(s,r)=>new zn({vertexShader:Mv,fragmentShader:s,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(r).map(([o,a])=>[o,{value:a}]))});this.mb=i(Sv,{a:null,d:new se,corte:0}),this.mf=i(wv,{a:null,b:null,g:null,n:null,z:null,px:new se,modo:0,quieto:1,foco:5,nitido:0,cerca:.08,lejos:260,exp_:1,t:0,destello:0,impacto:0,rayos:0,gris:0,bloom:.5,luzc:new xe("#fffdf4")}),this.mn=new Tr,this.me=i(Tv,{a:null,z:null,inv:new Ct,antes:new Ct})}medida(e,t){if(this.W===e&&this.H===t)return;this.W=e,this.H=t,this.r.setSize(e,t,!1);for(let r of["A","N","E","b1","b2","g1","g2"])this[r]?.dispose();let i={type:Jn};this.A=new fn(e,t,{...i,samples:4,depthTexture:new Si(e,t,$n)}),this.N=new fn(e,t,{samples:4}),this.E=new fn(e,t,i);let s=r=>[Math.max(8,e/r|0),Math.max(8,t/r|0)];this.b1=new fn(...s(5),i),this.b2=new fn(...s(5),i),this.g1=new fn(...s(2.5),i),this.g2=new fn(...s(2.5),i)}pasa(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.sq,this.qc)}pinta(e,t,i,s){let r=s.width,o=s.height,a=JSON.stringify([e,t,+(r/o).toFixed(3)]);this.medida(r,o);let l=this.ya.get(a);if(l)this.ya.delete(a);else{if(l=new fh(e,t,r/o),l.sc.environment=this.amb,Pv(l.sc,e.dibujo,e.hora==="noche"||e.clima==="lluvia"||l.st.dentro,!!l.st.dentro),e.dibujo==="realista"&&!l.st.estudio){for(let b of l.gente)b.w.visible=!1;l.env=this.pm.fromScene(l.sc,.012,.1,200,{position:new O(0,1.4,1)});for(let b of l.gente)b.w.visible=!0;l.sc.environment=l.env.texture,l.sc.environmentIntensity=l.st.dentro?.9:.8}if(this.ya.size>9){let[b,w]=this.ya.entries().next().value;w.fuera(),this.ya.delete(b)}}this.ya.set(a,l);let c=this.r,u=l.pon(ch[e.dibujo]?Math.floor(Gi(i,0,t)*ch[e.dibujo]+.001)/ch[e.dibujo]:Gi(i,0,t),this.cam),h=(l.radio(i),Av[e.dibujo]??0),d=this.mf.uniforms,f=Mp(l.G,i),p=Ev.includes(h);if(c.setClearColor("#000000",1),c.setRenderTarget(this.A),c.render(l.sc,this.cam),p){let b=[];l.sc.traverse(y=>{y.visible&&(y.userData.hierba||y.userData.adorno||y.userData.cielo)&&(y.visible=!1,b.push(y))});let w=l.sc.fog;l.sc.fog=null,l.sc.overrideMaterial=h===22?this.mf_??=new Tr({flatShading:!0}):this.mn,c.shadowMap.autoUpdate=!1,c.setRenderTarget(this.N),c.render(l.sc,this.cam),c.shadowMap.autoUpdate=!0,l.sc.overrideMaterial=null,l.sc.fog=w,b.forEach(y=>{y.visible=!0})}let x=this.mb.uniforms,g=(b,w,y,v,M)=>{x.a.value=b.texture,x.corte.value=v,x.d.value.set(M/w.width,0),this.pasa(this.mb,w),x.a.value=w.texture,x.corte.value=0,x.d.value.set(0,M/w.height),this.pasa(this.mb,y)},m=this.A,_=l.prisa;if(_>.0025){let b=this.me.uniforms;b.antes.value.copy(l.vista()),b.inv.value.copy(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse).invert(),b.a.value=this.A.texture,b.z.value=this.A.depthTexture,this.pasa(this.me,m=this.E)}d.quieto.value=1-qo((_-.01)/.05),g(m,this.b1,this.b2,1.7,1.5),g(m,this.g1,this.g2,0,.95),d.a.value=m.texture,d.z.value=this.A.depthTexture,d.b.value=this.b2.texture,d.g.value=this.g2.texture,d.n.value=this.N.texture,d.px.value.set(1/r,1/o),d.modo.value=h,d.foco.value=u.foco,d.nitido.value=e.encima?.7:u.nitido,d.t.value=i,d.destello.value=u.destello,d.impacto.value=f.impacto,d.rayos.value=f.rayos,d.gris.value=e.gris?.94:0,d.exp_.value=(yv[e.hora]??1)*(l.st.dentro?.95:l.st.dura||l.st.estudio?.8:1)*(e.hora==="noche"?1.75:.8),d.bloom.value=e.hora==="noche"||l.st.colorLuz?.6:.24,this.pasa(this.mf,null);let A=s.getContext("2d");A.drawImage(c.domElement,0,0),fp(A,r,o,i,t,e,l,this.cam),l.G.L.length&&Tp(A,r,o,i,l.G,b=>{if(b.que==="cristal")return[.5,.43];let w=l.punto(b).project(this.cam);return w.z<1&&[w.x*.5+.5,.5-w.y*.5]},["goma","archivo","grabado","sombras"].includes(e.dibujo))}},Dv,vM=()=>Dv??=new dh;export{dh as Mundo,vM as motor};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
